from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
import jwt
from passlib.context import CryptContext

from database import get_db, create_tables
from models import User, Project, Task, AISuggestion, Notification
from schemas import (
    UserCreate, UserUpdate, User as UserSchema,
    ProjectCreate, ProjectUpdate, Project as ProjectSchema,
    TaskCreate, TaskUpdate, Task as TaskSchema,
    AISuggestion as AISuggestionSchema,
    Notification as NotificationSchema,
    ProjectPlanRequest, TaskSuggestionRequest, RiskAssessmentRequest,
    ProgressAnalysisRequest, SmartScheduleRequest, AIResponse,
    DashboardData, ProjectStats
)
from langchain_integration import langchain_integration
from config import JWT_SECRET_KEY, JWT_ALGORITHM, JWT_ACCESS_TOKEN_EXPIRE_MINUTES, FRONTEND_URL

# Initialize FastAPI app
app = FastAPI(
    title="Project Management System API",
    description="AI-powered project management system with LangChain integration",
    version="1.0.0"
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Create tables on startup
@app.on_event("startup")
async def startup_event():
    create_tables()

# Authentication functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.utcnow() + timedelta(minutes=JWT_ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, JWT_SECRET_KEY, algorithm=JWT_ALGORITHM)
    return encoded_jwt

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET_KEY, algorithms=[JWT_ALGORITHM])
        user_id: int = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    
    user = db.query(User).filter(User.id == user_id).first()
    if user is None:
        raise HTTPException(status_code=401, detail="User not found")
    return user

# Auth endpoints
@app.post("/auth/register", response_model=UserSchema)
async def register(user: UserCreate, db: Session = Depends(get_db)):
    # Check if user already exists
    db_user = db.query(User).filter(User.username == user.username).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Username already registered")
    
    db_user = db.query(User).filter(User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = User(
        username=user.username,
        email=user.email,
        hashed_password=hashed_password,
        role=user.role
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@app.post("/auth/login")
async def login(username: str, password: str, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == username).first()
    if not user or not verify_password(password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect username or password")
    
    access_token = create_access_token(data={"sub": user.id})
    return {"access_token": access_token, "token_type": "bearer", "user": user}

# Project endpoints
@app.get("/projects", response_model=List[ProjectSchema])
async def get_projects(
    skip: int = 0,
    limit: int = 100,
    status: Optional[str] = None,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    query = db.query(Project)
    
    # Filter by user role
    if current_user.role == "user":
        query = query.filter(Project.assignee_id == current_user.id)
    
    if status:
        query = query.filter(Project.status == status)
    
    projects = query.offset(skip).limit(limit).all()
    return projects

@app.post("/projects", response_model=ProjectSchema)
async def create_project(
    project: ProjectCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    db_project = Project(**project.dict(), owner_id=current_user.id)
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project

@app.get("/projects/{project_id}", response_model=ProjectSchema)
async def get_project(
    project_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # Check permissions
    if current_user.role == "user" and project.assignee_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    return project

@app.put("/projects/{project_id}", response_model=ProjectSchema)
async def update_project(
    project_id: int,
    project_update: ProjectUpdate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    # Check permissions
    if current_user.role == "user" and project.assignee_id != current_user.id:
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    update_data = project_update.dict(exclude_unset=True)
    for field, value in update_data.items():
        setattr(project, field, value)
    
    db.commit()
    db.refresh(project)
    return project

@app.delete("/projects/{project_id}")
async def delete_project(
    project_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not enough permissions")
    
    project = db.query(Project).filter(Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    
    db.delete(project)
    db.commit()
    return {"message": "Project deleted successfully"}

# AI Integration endpoints
@app.post("/ai/project-plan", response_model=AIResponse)
async def get_project_plan(request: ProjectPlanRequest):
    result = langchain_integration.get_project_plan(
        request.project_name,
        request.description,
        request.requirements,
        request.timeline
    )
    return AIResponse(**result)

@app.post("/ai/task-suggestions", response_model=AIResponse)
async def get_task_suggestions(request: TaskSuggestionRequest):
    result = langchain_integration.get_task_suggestions(
        request.project_context,
        request.current_progress,
        request.goals
    )
    return AIResponse(**result)

@app.post("/ai/risk-assessment", response_model=AIResponse)
async def assess_risks(request: RiskAssessmentRequest):
    result = langchain_integration.assess_risks(
        request.project_details,
        request.team_size,
        request.timeline,
        request.budget
    )
    return AIResponse(**result)

@app.post("/ai/progress-analysis", response_model=AIResponse)
async def analyze_progress(request: ProgressAnalysisRequest):
    result = langchain_integration.analyze_progress(
        request.project_data,
        request.team_performance,
        request.timeline
    )
    return AIResponse(**result)

@app.post("/ai/smart-schedule", response_model=AIResponse)
async def create_smart_schedule(request: SmartScheduleRequest):
    result = langchain_integration.create_smart_schedule(
        request.tasks,
        request.team_availability,
        request.deadlines,
        request.dependencies
    )
    return AIResponse(**result)

@app.get("/ai/grok-suggestions")
async def get_grok_suggestions(query: str):
    result = langchain_integration.get_grok_suggestions(query)
    return AIResponse(**result)

@app.get("/ai/openai-insights")
async def get_openai_insights(project_data: str):
    result = langchain_integration.get_openai_insights(project_data)
    return AIResponse(**result)

# Dashboard endpoint
@app.get("/dashboard", response_model=DashboardData)
async def get_dashboard_data(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    # Get project statistics
    total_projects = db.query(Project).count()
    ongoing_projects = db.query(Project).filter(Project.status == "ongoing").count()
    completed_projects = db.query(Project).filter(Project.status == "completed").count()
    
    # Calculate overdue and due soon projects
    today = datetime.utcnow()
    overdue_projects = db.query(Project).filter(
        Project.due_date < today,
        Project.status != "completed"
    ).count()
    
    due_soon = today + timedelta(days=3)
    due_soon_projects = db.query(Project).filter(
        Project.due_date <= due_soon,
        Project.due_date >= today,
        Project.status != "completed"
    ).count()
    
    # Calculate average progress
    projects = db.query(Project).all()
    average_progress = sum(p.progress for p in projects) / len(projects) if projects else 0
    
    stats = ProjectStats(
        total_projects=total_projects,
        ongoing_projects=ongoing_projects,
        completed_projects=completed_projects,
        overdue_projects=overdue_projects,
        due_soon_projects=due_soon_projects,
        average_progress=average_progress
    )
    
    # Get recent projects
    recent_projects = db.query(Project).order_by(Project.created_at.desc()).limit(5).all()
    
    # Get notifications
    notifications = db.query(Notification).filter(
        Notification.user_id == current_user.id
    ).order_by(Notification.created_at.desc()).limit(10).all()
    
    # Get AI suggestions
    ai_suggestions = db.query(AISuggestion).order_by(
        AISuggestion.created_at.desc()
    ).limit(5).all()
    
    return DashboardData(
        stats=stats,
        recent_projects=recent_projects,
        notifications=notifications,
        ai_suggestions=ai_suggestions
    )

# Health check
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
