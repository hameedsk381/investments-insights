from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from pydantic import BaseModel
import os
from groq import AsyncGroq
from dotenv import load_dotenv
from typing import List, Optional
from datetime import timedelta

from sqlalchemy.orm import Session
from database import get_db, AuditLog, User, engine, Base
from auth import create_access_token, get_password_hash, verify_password, ACCESS_TOKEN_EXPIRE_MINUTES, SECRET_KEY, ALGORITHM
from jose import JWTError, jwt

# Create tables
Base.metadata.create_all(bind=engine)

# Load environment variables
load_dotenv()

app = FastAPI(title="Investment Insights AI API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:3000"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Async Groq Client
api_key = os.getenv("GROQ_API_KEY")
client = None
if api_key:
    client = AsyncGroq(api_key=api_key) # Use AsyncGroq
else:
    print("Warning: GROQ_API_KEY not found. API will return mock data.")

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise credentials_exception
    except JWTError:
        raise credentials_exception
    user = db.query(User).filter(User.username == username).first()
    if user is None:
        raise credentials_exception
    return user

@app.on_event("startup")
def create_default_user():
    # Helper to create a default admin user if not exists
    db = next(get_db())
    if not db.query(User).filter(User.username == "admin").first():
        user = User(username="admin", hashed_password=get_password_hash("admin"))
        db.add(user)
        db.commit()
    pass

@app.post("/token")
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(User).filter(User.username == form_data.username).first()
    if not user or not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}


class InsightRequest(BaseModel):
    context: str

class Insight(BaseModel):
    headline: str
    whyThisMatters: str
    whatChanged: str
    actions: List[str]
    disclaimer: str
    type: str # 'risk' | 'sector' | 'performance' | 'tax' | 'other'
    confidence: str # 'low' | 'medium' | 'high'

class InsightsResponse(BaseModel):
    insights: List[Insight]

@app.get("/")
def read_root():
    return {"status": "online", "message": "Investment Insights AI Backend is running"}

from sqlalchemy.orm import Session
from database import get_db, AuditLog, InsightModel
from fastapi import Depends

# ... (Previous imports and models)

class AuditLogCreate(BaseModel):
    action: str
    user: str
    detail: str

class AuditLogResponse(BaseModel):
    id: int
    action: str
    user: str
    detail: str
    timestamp: str 
    
    class Config:
        from_attributes = True

@app.get("/api/logs", response_model=List[AuditLogResponse])
def get_audit_logs(skip: int = 0, limit: int = 50, db: Session = Depends(get_db)):
    logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).offset(skip).limit(limit).all()
    # Convert datetime to string for simpler frontend handling
    return [
        {
            "id": log.id,
            "action": log.action,
            "user": log.user,
            "detail": log.detail,
            "timestamp": log.timestamp.strftime("%I:%M %p") 
        } 
        for log in logs
    ]

@app.post("/api/logs", response_model=AuditLogResponse)
def create_audit_log(log: AuditLogCreate, db: Session = Depends(get_db)):
    db_log = AuditLog(action=log.action, user=log.user, detail=log.detail)
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return {
            "id": db_log.id,
            "action": db_log.action,
            "user": db_log.user,
            "detail": db_log.detail,
            "timestamp": db_log.timestamp.strftime("%I:%M %p") 
    }

@app.post("/api/insights", response_model=List[Insight])
async def generate_insights(request: InsightRequest, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    # Simple Mock for now if no API key
    if not client:
        return [
            {
                "headline": "Tech Sector Overexposure Warning",
                "whyThisMatters": "Your portfolio has 45% allocation in Tech, which exposes you to sector-specific volatility.",
                "whatChanged": "Tech sector volatility has increased by 15% in the last month.",
                "actions": ["Rebalance 10% into Healthcare", "Consider defensive ETFs"],
                "disclaimer": "This is AI-generated for informational purposes.",
                "type": "risk",
                "confidence": "high"
            },
            {
                "headline": "Bond Yields Opportunity",
                "whyThisMatters": "Rising interest rates have made short-term bonds more attractive.",
                "whatChanged": "Yields on 2-year treasuries are up 0.5%.",
                "actions": ["Shift 5% cash to short-term bonds"],
                "disclaimer": "Consult a financial advisor.",
                "type": "performance",
                "confidence": "medium"
            }
        ]

    prompt = f"""
    Analyze the following portfolio context and generate personalized investment insights.
    Focus on risk alignment, sector concentration, and performance.
    
    Context: {request.context}

    Output valid JSON array of objects matching this schema:
    {{
      "headline": string,
      "whyThisMatters": string (short paragraph),
      "whatChanged": string (before vs after),
      "actions": string[] (2-3 options),
      "disclaimer": string,
      "type": "risk" | "sector" | "performance" | "tax" | "other",
      "confidence": "low" | "medium" | "high"
    }}
    """

    try:
        completion = await client.chat.completions.create(
            messages=[
                { "role": "system", "content": "You are an expert investment analyst AI. You provide descriptive, compliant, and explains insights. You never give direct financial advice or guarantees. Return ONLY the JSON object, no preamble." },
                { "role": "user", "content": prompt }
            ],
            model="llama-3.3-70b-versatile",
            temperature=0.5,
            response_format={ "type": "json_object" }
        )

        content = completion.choices[0].message.content
        if not content:
            return []
            
        import json
        result = json.loads(content)
        
        insights_data = []
        if "insights" in result:
            insights_data = result["insights"]
        elif isinstance(result, list):
            insights_data = result
        else:
            insights_data = [result]
            
        # Log the generation event automatically
        db_log = AuditLog(
            action='generate', 
            user=current_user.username if current_user else 'System (AI)', 
            detail=f"Generated {len(insights_data)} insights"
        )
        db.add(db_log)
        db.commit()

        return insights_data

    except Exception as e:
        print(f"Error generating insights: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/logs", response_model=List[AuditLogResponse])
def get_audit_logs(skip: int = 0, limit: int = 50, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    logs = db.query(AuditLog).order_by(AuditLog.timestamp.desc()).offset(skip).limit(limit).all()
    return [
        {
            "id": log.id,
            "action": log.action,
            "user": log.user,
            "detail": log.detail,
            "timestamp": log.timestamp.strftime("%I:%M %p") 
        } 
        for log in logs
    ]

@app.post("/api/logs", response_model=AuditLogResponse)
def create_audit_log(log: AuditLogCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    db_log = AuditLog(action=log.action, user=log.user, detail=log.detail)
    db.add(db_log)
    db.commit()
    db.refresh(db_log)
    return {
            "id": db_log.id,
            "action": db_log.action,
            "user": db_log.user,
            "detail": db_log.detail,
            "timestamp": db_log.timestamp.strftime("%I:%M %p") 
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
