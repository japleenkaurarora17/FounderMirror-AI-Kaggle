import sys
from pathlib import Path
from sqlalchemy.orm import Session
from typing import Dict, Any

# Ensure registry folder path is in python path
current_dir = Path(__file__).resolve().parent
if str(current_dir) not in sys.path:
    sys.path.append(str(current_dir))

from registry import registry

def run_adk_orchestration(decision: str, db_session: Session = None) -> Dict[str, Any]:
    """
    Google ADK Sequential Execution Runner.
    
    Resolves agent modules from registry and runs them in pipeline order:
    Planner ➔ Memory ➔ Decision Coach ➔ Devil's Advocate ➔ Growth Coach ➔ Coordinator
    
    Returns:
    {
        "plan": str,
        "memory": dict,
        "analysis": str,
        "risks": str,
        "growth": str,
        "recommendation": dict
    }
    """
    print("[ADK Runner] Launching sequential pipeline execution...")

    # Global context shared across agent pipeline steps
    context = {
        "decision": decision,
        "db_session": db_session
    }

    # 1. Planner Agent
    planner = registry.get("planner")
    if not planner:
        raise ValueError("Planner agent not registered in ADK Registry")
    
    planner_output = planner.run(context)
    context["plan"] = planner_output.get("plan", "")
    execution_plan = planner_output.get("execution_plan", [])

    def should_run(agent_key: str) -> bool:
        return agent_key in execution_plan

    # 2. Memory Agent
    if should_run("memory"):
        memory_agent_wrapper = registry.get("memory")
        context["memory"] = memory_agent_wrapper.run(context)
    else:
        context["memory"] = {
            "business_profile": "General decision request.",
            "goals": "Not loaded.",
            "products": "Not loaded.",
            "audience": "Not loaded.",
            "competitors": "Not loaded.",
            "recent_decisions": []
        }

    # 3. Decision Coach
    if should_run("decision"):
        decision_agent_wrapper = registry.get("decision")
        decision_output = decision_agent_wrapper.run(context)
        context["analysis"] = decision_output.get("analysis", "")
    else:
        context["analysis"] = "Decision Coach analysis was excluded by the Planner."

    # 4. Devil's Advocate
    if should_run("devil"):
        devil_agent_wrapper = registry.get("devil")
        devil_output = devil_agent_wrapper.run(context)
        context["risks"] = devil_output.get("risks", "")
    else:
        context["risks"] = "Devil's Advocate review was excluded by the Planner."

    # 5. Growth Coach
    if should_run("growth"):
        growth_agent_wrapper = registry.get("growth")
        growth_output = growth_agent_wrapper.run(context)
        context["growth"] = growth_output.get("growth", "")
    else:
        context["growth"] = "Growth Coach analysis was excluded by the Planner."

    # 6. Coordinator
    if should_run("coordinator"):
        coordinator_agent_wrapper = registry.get("coordinator")
        context["coordinator"] = coordinator_agent_wrapper.run(context)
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

    # Structure final return format for response compatibility
    return {
        "plan": context["plan"],
        "memory": context["memory"],
        "analysis": context["analysis"],
        "risks": context["risks"],
        "growth": context["growth"],
        "recommendation": context["coordinator"]
    }
