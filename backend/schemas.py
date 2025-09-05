from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    username: str
    email: str
    role: str = "user"

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[str] = None
    role: Optional[str] = None
    is_active: Optional[bool] = None

class User(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Project Schemas
class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = None
    status: str = "pending"
    priority: str = "medium"
    progress: float = 0.0
    start_date: datetime
    due_date: datetime
    assignee_id: Optional[int] = None

class ProjectCreate(ProjectBase):
    pass

class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    progress: Optional[float] = None
    start_date: Optional[datetime] = None
    due_date: Optional[datetime] = None
    assignee_id: Optional[int] = None
    completed_date: Optional[datetime] = None

class Project(ProjectBase):
    id: int
    owner_id: int
    completed_date: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    owner: User
    assignee: Optional[User] = None
    
    class Config:
        from_attributes = True

# Task Schemas
class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    status: str = "pending"
    priority: str = "medium"
    progress: float = 0.0
    due_date: Optional[datetime] = None
    assignee_id: Optional[int] = None

class TaskCreate(TaskBase):
    project_id: int

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    progress: Optional[float] = None
    due_date: Optional[datetime] = None
    assignee_id: Optional[int] = None
    completed_date: Optional[datetime] = None

class Task(TaskBase):
    id: int
    project_id: int
    completed_date: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    assignee: Optional[User] = None
    
    class Config:
        from_attributes = True

# AI Suggestion Schemas
class AISuggestionBase(BaseModel):
    suggestion_type: str
    content: str
    confidence_score: float = 0.0
    ai_model: str
    is_applied: bool = False

class AISuggestionCreate(AISuggestionBase):
    project_id: int

class AISuggestion(AISuggestionBase):
    id: int
    project_id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

# Notification Schemas
class NotificationBase(BaseModel):
    title: str
    message: str
    notification_type: str = "info"
    related_project_id: Optional[int] = None

class NotificationCreate(NotificationBase):
    user_id: int

class Notification(NotificationBase):
    id: int
    user_id: int
    is_read: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

# AI Request Schemas
class ProjectPlanRequest(BaseModel):
    project_name: str
    description: str
    requirements: str
    timeline: str

class TaskSuggestionRequest(BaseModel):
    project_context: str
    current_progress: float
    goals: str

class RiskAssessmentRequest(BaseModel):
    project_details: str
    team_size: int
    timeline: str
    budget: str

class ProgressAnalysisRequest(BaseModel):
    project_data: str
    team_performance: str
    timeline: str

class SmartScheduleRequest(BaseModel):
    tasks: str
    team_availability: str
    deadlines: str
    dependencies: str

# Response Schemas
class AIResponse(BaseModel):
    success: bool
    data: Optional[dict] = None
    error: Optional[str] = None
    model: str

class ProjectStats(BaseModel):
    total_projects: int
    ongoing_projects: int
    completed_projects: int
    overdue_projects: int
    due_soon_projects: int
    average_progress: float

class DashboardData(BaseModel):
    stats: ProjectStats
    recent_projects: List[Project]
    notifications: List[Notification]
    ai_suggestions: List[AISuggestion]
