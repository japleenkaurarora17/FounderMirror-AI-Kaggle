from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import datetime

from database.connection import get_db
from models import db_models, schemas
from services.orchestrator import run_orchestration

router = APIRouter()

@router.get("/")
def get_root():
    return {
        "app": "FounderMirror AI API",
        "tagline": "The AI Co-founder That Thinks With You",
        "status": "ready"
    }

@router.get("/health")
def get_health():
    return {
        "status": "healthy",
        "timestamp": datetime.datetime.utcnow().isoformat(),
        "database": "connected"
    }

@router.post("/decision", response_model=schemas.DecisionResponse)
def analyze_decision(payload: schemas.DecisionRequest, db: Session = Depends(get_db)):
    """
    Prepare APIs for future AI integration.
    
    This endpoint initiates the collaborative multi-agent execution pipeline:
    1. Planner Agent - Defines analytical route
    2. Memory Agent - Fetches Startup Memory context
    3. Decision Coach - Evaluates primary tradeoffs
    4. Devil's Advocate - Critiques risks and assumptions
    5. Growth Coach - Examines scale potential and growth factors
    6. Coordinator - Aggregates outputs and drafts final recommendations
    
    TODO: Future ADK Multi-Agent System Integration
    TODO: Future Gemini Integration (for LLM reasoning & structured JSON generation)
    TODO: Future Antigravity Workflow (for long-running background tasks & event loop)
    """
    # Trigger modular sequential agent pipeline
    results = run_orchestration(payload.decision, db)
    
    coordinator_output = results.get("recommendation", {})
    
    # Structure combined recommendation format
    rec_text = (
        f"{coordinator_output.get('recommendation', '')}\n\n"
        f"Confidence Score: {coordinator_output.get('confidence', 'N/A')}\n\n"
        f"Next Action Steps:\n{coordinator_output.get('next_steps', '')}"
    )

    # Create database entry
    db_journal = db_models.DecisionJournal(
        decision=payload.decision,
        pros=coordinator_output.get("pros", ""),
        cons=coordinator_output.get("cons", ""),
        risks=coordinator_output.get("risks", ""),
        recommendation=rec_text
    )
    db.add(db_journal)
    db.commit()
    db.refresh(db_journal)
    
    return db_journal

@router.get("/journal", response_model=List[schemas.DecisionResponse])
def get_journal(db: Session = Depends(get_db)):
    """
    Retrieve past analyzed decisions from the database journal.
    """
    journals = db.query(db_models.DecisionJournal).order_by(db_models.DecisionJournal.id.desc()).all()
    return journals

@router.post("/journal", response_model=schemas.DecisionResponse)
def add_journal_entry(payload: schemas.DecisionJournalCreate, db: Session = Depends(get_db)):
    """
    Directly insert a decision analysis into the journal (for manual records).
    """
    db_journal = db_models.DecisionJournal(
        decision=payload.decision,
        pros=payload.pros,
        cons=payload.cons,
        risks=payload.risks,
        recommendation=payload.recommendation
    )
    db.add(db_journal)
    db.commit()
    db.refresh(db_journal)
    return db_journal

@router.get("/startup", response_model=schemas.BusinessResponse)
def get_startup_profile(db: Session = Depends(get_db)):
    """
    Retrieve the startup profile context.
    """
    startup = db.query(db_models.Business).order_by(
        db_models.Business.id.desc()
    ).first()

    if not startup:
        now = datetime.datetime.utcnow()

        return {
            "id": 0,
            "business_name": "Unconfigured Startup",
            "industry": "Not specified",
            "target_audience": "Not specified",
            "goal": "Not specified",
            "products": "Not specified",
            "description": "Go to Startup Memory to configure your profile.",
            "current_challenge": "Not specified",
            "created_at": now,
            "updated_at": now,
        }

    return startup@router.get("/startup", response_model=schemas.BusinessResponse)
def get_startup_profile(db: Session = Depends(get_db)):
    """
    Retrieve the startup profile context.
    """
    startup = db.query(db_models.Business).order_by(
        db_models.Business.id.desc()
    ).first()

    if not startup:
        now = datetime.datetime.utcnow()

        return {
            "id": 0,
            "business_name": "Unconfigured Startup",
            "industry": "Not specified",
            "target_audience": "Not specified",
            "goal": "Not specified",
            "products": "Not specified",
            "description": "Go to Startup Memory to configure your profile.",
            "current_challenge": "Not specified",
            "created_at": now,
            "updated_at": now,
        }

    return startup

@router.post("/startup", response_model=schemas.BusinessResponse)
def save_startup_profile(payload: schemas.BusinessCreate, db: Session = Depends(get_db)):
    """
    Save or update the startup profile (Startup Memory).
    """
    # Fetch existing or create a new profile (single-tenant style)
    existing = db.query(db_models.Business).first()
    if existing:
        existing.business_name = payload.business_name
        existing.industry = payload.industry
        existing.target_audience = payload.target_audience
        existing.goal = payload.goal
        existing.products = payload.products
        existing.description = payload.description
        existing.current_challenge = payload.current_challenge
        db.commit()
        db.refresh(existing)
        return existing
    else:
        new_profile = db_models.Business(**payload.model_dump())
        db.add(new_profile)
        db.commit()
        db.refresh(new_profile)
        return new_profile
