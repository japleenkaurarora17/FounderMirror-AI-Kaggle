import sys
import json
from pathlib import Path
from typing import Optional

# Ensure correct path bindings
current_dir = Path(__file__).resolve().parent
if str(current_dir) not in sys.path:
    sys.path.append(str(current_dir))

backend_dir = current_dir.parent
if str(backend_dir) not in sys.path:
    sys.path.append(str(backend_dir))

from registry import mcp
from database.connection import SessionLocal
from models import db_models
from services.orchestrator import run_orchestration

# ==========================================
# Startup Memory Tools
# ==========================================

@mcp.tool()
def read_startup_profile() -> str:
    """
    Reads the latest configured Startup Memory profile from the database.
    This profile contains the company name, industry, goals, audience, and challenges.
    
    Returns:
        A JSON string containing the startup profile parameters.
    """
    with SessionLocal() as db:
        startup = db.query(db_models.Business).order_by(db_models.Business.id.desc()).first()
        if not startup:
            return json.dumps({"status": "error", "message": "No startup profile has been configured yet."})
        
        return json.dumps({
            "id": startup.id,
            "business_name": startup.business_name,
            "industry": startup.industry,
            "target_audience": startup.target_audience,
            "goal": startup.goal,
            "products": startup.products,
            "description": startup.description,
            "current_challenge": startup.current_challenge
        }, indent=2)


@mcp.tool()
def update_startup_profile(
    business_name: str,
    industry: Optional[str] = None,
    target_audience: Optional[str] = None,
    goal: Optional[str] = None,
    products: Optional[str] = None,
    description: Optional[str] = None,
    current_challenge: Optional[str] = None
) -> str:
    """
    Creates or updates the Startup Memory profile in the database.
    
    Args:
        business_name: The name of the startup (required).
        industry: The market sector or segment (e.g. B2B SaaS).
        target_audience: The core target customer profiles.
        goal: The primary metrics or milestones to reach.
        products: Descriptions of core products or services.
        description: General description of value propositions.
        current_challenge: Main bottleneck currently faced (e.g. high churn).
        
    Returns:
        A JSON string confirming the update status and returning the updated profile.
    """
    with SessionLocal() as db:
        existing = db.query(db_models.Business).first()
        if existing:
            existing.business_name = business_name
            if industry is not None: existing.industry = industry
            if target_audience is not None: existing.target_audience = target_audience
            if goal is not None: existing.goal = goal
            if products is not None: existing.products = products
            if description is not None: existing.description = description
            if current_challenge is not None: existing.current_challenge = current_challenge
            db.commit()
            db.refresh(existing)
            target_profile = existing
        else:
            new_profile = db_models.Business(
                business_name=business_name,
                industry=industry,
                target_audience=target_audience,
                goal=goal,
                products=products,
                description=description,
                current_challenge=current_challenge
            )
            db.add(new_profile)
            db.commit()
            db.refresh(new_profile)
            target_profile = new_profile
            
        return json.dumps({
            "status": "success",
            "message": "Startup profile updated successfully.",
            "profile": {
                "business_name": target_profile.business_name,
                "industry": target_profile.industry,
                "goal": target_profile.goal
            }
        }, indent=2)


# ==========================================
# Decision Journal Tools
# ==========================================

@mcp.tool()
def list_journal_entries() -> str:
    """
    Retrieves the chronological list of past business decisions and recommendations from the journal.
    
    Returns:
        A JSON string containing the list of journaled decisions.
    """
    with SessionLocal() as db:
        journals = db.query(db_models.DecisionJournal).order_by(db_models.DecisionJournal.id.desc()).all()
        if not journals:
            return json.dumps([])
        
        entries = []
        for j in journals:
            entries.append({
                "id": j.id,
                "decision": j.decision,
                "pros": j.pros,
                "cons": j.cons,
                "risks": j.risks,
                "recommendation": j.recommendation,
                "created_at": j.created_at.isoformat()
            })
            
        return json.dumps(entries, indent=2)


@mcp.tool()
def add_journal_entry(
    decision: str,
    pros: Optional[str] = "",
    cons: Optional[str] = "",
    risks: Optional[str] = "",
    recommendation: Optional[str] = ""
) -> str:
    """
    Manually logs a strategic decision analysis directly to the database journal.
    
    Args:
        decision: The decision prompt or statement under review.
        pros: Bulleted advantages analyzed.
        cons: Bulleted costs or challenges.
        risks: Critical warnings or assumptions exposed.
        recommendation: Consensus advice.
        
    Returns:
        A JSON string confirming the creation status.
    """
    with SessionLocal() as db:
        db_journal = db_models.DecisionJournal(
            decision=decision,
            pros=pros,
            cons=cons,
            risks=risks,
            recommendation=recommendation
        )
        db.add(db_journal)
        db.commit()
        db.refresh(db_journal)
        
        return json.dumps({
            "status": "success",
            "message": "Manual journal entry recorded.",
            "entry_id": db_journal.id
        }, indent=2)


# ==========================================
# Decision Analysis Tool
# ==========================================

@mcp.tool()
def analyze_decision_pipeline(decision: str) -> str:
    """
    Triggers the sequential multi-agent execution pipeline (Planner -> Memory -> Decision Coach -> Devil's Advocate -> Growth Coach -> Coordinator).
    The Coordinator compiles all trade-offs, and logs the consensus to the database journal automatically.
    
    Args:
        decision: The business decision prompt you are trying to evaluate.
        
    Returns:
        A JSON string containing the full analysis logs and structured recommendation payload.
    """
    print(f"[MCP Tool] Triggering decision analysis pipeline for: '{decision}'")
    
    with SessionLocal() as db:
        # Call the existing central orchestrator to run the modular pipeline
        results = run_orchestration(decision, db)
        
        # Structure the response payload
        coordinator_output = results.get("recommendation", {})
        rec_text = (
            f"{coordinator_output.get('recommendation', '')}\n\n"
            f"Confidence Score: {coordinator_output.get('confidence', 'N/A')}\n\n"
            f"Next Action Steps:\n{coordinator_output.get('next_steps', '')}"
        )

        # Log automatically to SQLite
        db_journal = db_models.DecisionJournal(
            decision=decision,
            pros=coordinator_output.get("pros", ""),
            cons=coordinator_output.get("cons", ""),
            risks=coordinator_output.get("risks", ""),
            recommendation=rec_text
        )
        db.add(db_journal)
        db.commit()
        db.refresh(db_journal)

        return json.dumps({
            "status": "success",
            "decision": decision,
            "pipeline_plan": results.get("plan"),
            "tradeoffs": results.get("analysis"),
            "devil_advocate_risks": results.get("risks"),
            "growth_experiments": results.get("growth"),
            "recommendation_summary": coordinator_output.get("summary"),
            "consensus_recommendation": coordinator_output.get("recommendation"),
            "confidence": coordinator_output.get("confidence"),
            "next_steps": coordinator_output.get("next_steps"),
            "journal_id": db_journal.id
        }, indent=2)


# ==========================================
# External Tools Placeholders (TODO Integration)
# ==========================================

# TODO: Future Google Workspace Integration
# @mcp.tool()
# def schedule_calendar_event(summary: str, start_time: str, end_time: str) -> str:
#     """
#     Schedules an executive board follow-up meeting in Google Calendar.
#     """
#     pass

# TODO: Future GitHub Integration
# @mcp.tool()
# def create_github_issue(repo: str, title: str, body: str) -> str:
#     """
#     Creates a GitHub issue to track tasks decided by the agent board (e.g. implementing Stripe Metering).
#     """
#     pass

# TODO: Future Google Drive Integration
# @mcp.tool()
# def export_decision_doc(decision_id: int, folder_id: str) -> str:
#     """
#     Exports the synthesized agent review as a Google Doc to the company's shared drive.
#     """
#     pass
