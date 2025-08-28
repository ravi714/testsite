from fastapi import APIRouter, HTTPException, status
from typing import List
import logging
import os
from datetime import datetime
from motor.motor_asyncio import AsyncIOMotorClient
import sys
from pathlib import Path

# Add the backend directory to Python path
backend_dir = Path(__file__).parent.parent
sys.path.insert(0, str(backend_dir))

from models.contact import ContactSubmission, ContactSubmissionCreate

# Setup logging
logger = logging.getLogger(__name__)

# Database connection
mongo_url = os.environ.get('MONGO_URL')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'designcraft_db')]

router = APIRouter(prefix="/contact", tags=["contact"])

@router.post("/submit")
async def submit_contact_form(submission: ContactSubmissionCreate):
    """Submit a new contact form"""
    try:
        # Create contact submission object
        contact_data = ContactSubmission(**submission.dict())
        
        # Insert into database
        result = await db.contact_submissions.insert_one(contact_data.dict())
        
        if result.inserted_id:
            logger.info(f"New contact submission created with ID: {contact_data.id}")
            return {
                "success": True,
                "message": "Thank you for your message! We'll get back to you within 24 hours.",
                "id": contact_data.id
            }
        else:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail="Failed to save contact submission"
            )
            
    except Exception as e:
        logger.error(f"Error submitting contact form: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while processing your request. Please try again later."
        )

@router.get("/submissions")
async def get_contact_submissions():
    """Get all contact submissions (Admin endpoint)"""
    try:
        # Fetch all submissions, sorted by creation date (newest first)
        cursor = db.contact_submissions.find().sort("created_at", -1).limit(100)
        submissions = await cursor.to_list(length=100)
        
        # Convert ObjectId to string and format response
        formatted_submissions = []
        for submission in submissions:
            submission['_id'] = str(submission['_id'])
            formatted_submissions.append(submission)
        
        return {
            "success": True,
            "data": formatted_submissions,
            "count": len(formatted_submissions)
        }
        
    except Exception as e:
        logger.error(f"Error fetching contact submissions: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to retrieve contact submissions"
        )

@router.patch("/submissions/{submission_id}/status")
async def update_submission_status(submission_id: str, status: str):
    """Update the status of a contact submission"""
    try:
        if status not in ["new", "read", "replied"]:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid status. Must be 'new', 'read', or 'replied'"
            )
        
        result = await db.contact_submissions.update_one(
            {"id": submission_id},
            {"$set": {"status": status, "updated_at": datetime.utcnow()}}
        )
        
        if result.modified_count == 0:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Contact submission not found"
            )
        
        return {
            "success": True,
            "message": f"Status updated to {status}"
        }
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating submission status: {str(e)}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update submission status"
        )