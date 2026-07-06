from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

# Business / Startup Memory schemas
class BusinessBase(BaseModel):
    business_name: str
    industry: Optional[str] = None
    target_audience: Optional[str] = None
    goal: Optional[str] = None
    products: Optional[str] = None
    description: Optional[str] = None
    current_challenge: Optional[str] = None

class BusinessCreate(BusinessBase):
    pass

class BusinessResponse(BusinessBase):
    id: int
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


# Decision Journal schemas
class DecisionJournalBase(BaseModel):
    decision: str
    pros: Optional[str] = None
    cons: Optional[str] = None
    risks: Optional[str] = None
    recommendation: Optional[str] = None

class DecisionJournalCreate(DecisionJournalBase):
    pass

class DecisionRequest(BaseModel):
    decision: str
    
    # Optional parameters for future agent configurations
    # TODO: Future Antigravity Workflow parameter bindings
    agent_parameters: Optional[dict] = None

class DecisionResponse(BaseModel):
    id: int
    decision: str
    pros: Optional[str] = None
    cons: Optional[str] = None
    risks: Optional[str] = None
    recommendation: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True


# Schema for simulated agent execution logs (for Agent Workspace / live execution)
class AgentStepLog(BaseModel):
    agent_name: str
    status: str  # idle, running, completed
    message: str
    timestamp: datetime
    stream_content: Optional[str] = None
