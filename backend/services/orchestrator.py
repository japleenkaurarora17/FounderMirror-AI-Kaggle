from sqlalchemy.orm import Session
from typing import Dict, Any

# Import modular agents
from agents import (
    planner_agent,
    memory_agent,
    decision_agent,
    devils_advocate_agent,
    growth_agent,
    coordinator_agent
)

def run_orchestration(decision: str, db_session: Session = None) -> Dict[str, Any]:
    """
    Executes the modular FounderMirror AI agents in sequential order.
    Planner -> Memory -> Decision Coach -> Devil's Advocate -> Growth Coach -> Coordinator
    
    Ensures every agent exposes the execute(context) interface.
    Returns:
    {
        "plan": str,
        "memory": dict (structured context),
        "analysis": str,
        "risks": str,
        "growth": str,
        "recommendation": dict (structured coordinator output)
    }
    """
    # Initialize the global execution context
    context = {
        "decision": decision,
        "db_session": db_session
    }

    # 1. Planner Agent Execution
    # Determines plan description and which agents are in the execution_plan array
    planner_output = planner_agent.execute(context)
    context["plan"] = planner_output.get("plan", "")
    execution_plan = planner_output.get("execution_plan", [])
    
    print(f"[Orchestrator] Planner execution finished. Plan: {context['plan']}")
    print(f"[Orchestrator] Active execution graph pipeline: {execution_plan}")

    # Helper function to conditionally run agents if they are in the planner's pipeline
    def should_run(agent_key: str) -> bool:
        return agent_key in execution_plan

    # 2. Memory Agent Execution
    if should_run("memory"):
        print("[Orchestrator] Invoking Memory Agent...")
        context["memory"] = memory_agent.execute(context)
    else:
        # Default empty structures if excluded by planner
        context["memory"] = {
            "business_profile": "General business decision context.",
            "goals": "Not loaded.",
            "products": "Not loaded.",
            "audience": "Not loaded.",
            "competitors": "Not loaded.",
            "recent_decisions": []
        }

    # 3. Decision Coach Agent Execution
    if should_run("decision"):
        print("[Orchestrator] Invoking Decision Coach Agent...")
        decision_output = decision_agent.execute(context)
        context["analysis"] = decision_output.get("analysis", "")
    else:
        context["analysis"] = "Decision Coach analysis was excluded by the Planner."

    # 4. Devil's Advocate Agent Execution
    if should_run("devil"):
        print("[Orchestrator] Invoking Devil's Advocate Agent...")
        devil_output = devils_advocate_agent.execute(context)
        context["risks"] = devil_output.get("risks", "")
    else:
        context["risks"] = "Devil's Advocate review was excluded by the Planner."

    # 5. Growth Coach Agent Execution
    if should_run("growth"):
        print("[Orchestrator] Invoking Growth Coach Agent...")
        growth_output = growth_agent.execute(context)
        context["growth"] = growth_output.get("growth", "")
    else:
        context["growth"] = "Growth Coach analysis was excluded by the Planner."

    # 6. Coordinator Agent Execution
    if should_run("coordinator"):
        print("[Orchestrator] Invoking Coordinator Agent...")
        context["coordinator"] = coordinator_agent.execute(context)
    else:
        context["coordinator"] = {
            "summary": "Coordinator was excluded from the execution graph.",
            "recommendation": "Review individual agent outputs above.",
            "confidence": "N/A",
            "pros": "",
            "cons": "",
            "risks": "",
            "next_steps": ""
        }

    # Compile the final result dictionary as requested
    return {
        "plan": context["plan"],
        "memory": context["memory"],
        "analysis": context["analysis"],
        "risks": context["risks"],
        "growth": context["growth"],
        "recommendation": context["coordinator"]
    }
