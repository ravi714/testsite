from fastapi import APIRouter, HTTPException, status
import logging
import os
from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime
import sys
from pathlib import Path

# Add the backend directory to Python path
backend_dir = Path(__file__).parent.parent
sys.path.insert(0, str(backend_dir))

from models.stats import CompanyStats, StatsResponse

# Setup logging
logger = logging.getLogger(__name__)

# Database connection
mongo_url = os.environ.get('MONGO_URL')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'designcraft_db')]

router = APIRouter(prefix="/stats", tags=["stats"])

@router.get("/", response_model=StatsResponse)
async def get_company_stats():
    """Get company statistics"""
    try:
        # Try to fetch existing stats from database
        stats_doc = await db.company_stats.find_one({"id": "company_stats"})
        
        if stats_doc:
            # Convert MongoDB document to CompanyStats model
            stats_doc.pop('_id', None)  # Remove MongoDB ObjectId
            stats = CompanyStats(**stats_doc)
        else:
            # Create default stats if none exist
            default_stats = CompanyStats(
                clients=150,
                projects=200,
                success_rate=98,
                experience=5
            )
            
            # Insert default stats into database
            await db.company_stats.insert_one(default_stats.dict())
            stats = default_stats
            logger.info("Created default company stats")
        
        return StatsResponse(data=stats)
        
    except Exception as e:
        logger.error(f"Error fetching company stats: {str(e)}")
        # Return default stats in case of error
        default_stats = CompanyStats(
            clients=150,
            projects=200,
            success_rate=98,
            experience=5
        )
        return StatsResponse(data=default_stats)

@router.put("/", response_model=StatsResponse)
async def update_company_stats(stats_update: CompanyStats):
    """Update company statistics (Admin endpoint)"""
    try:
        stats_update.updated_at = datetime.utcnow()
        
        # Upsert the stats document
        result = await db.company_stats.update_one(
            {"id": "company_stats"},
            {"$set": stats_update.dict()},
            upsert=True
        )
        
        if result.upserted_id or result.modified_count > 0:
            logger.info("Company stats updated successfully")
            return StatsResponse(data=stats_update)
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to update company stats"
            )
            
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating company stats: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update company stats"
        )