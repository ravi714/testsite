from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class CompanyStats(BaseModel):
    id: str = "company_stats"
    clients: int = Field(..., ge=0, description="Number of happy clients")
    projects: int = Field(..., ge=0, description="Number of completed projects")
    success_rate: int = Field(..., ge=0, le=100, description="Success rate percentage")
    experience: int = Field(..., ge=0, description="Years of experience")
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {
            datetime: lambda v: v.isoformat()
        }

class StatsResponse(BaseModel):
    success: bool = True
    data: CompanyStats