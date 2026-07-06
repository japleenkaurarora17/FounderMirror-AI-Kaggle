import json
from services.gemini_service import gemini_client

SYSTEM_PROMPT = """
You are the Planner Agent for FounderMirror AI.
Your responsibility is to analyze the founder's business decision request, determine which downstream agents are required to participate in the analysis, and compile a structured execution plan.

Downstream Agents available:
- memory: Retrieves business profile history and metrics.
- decision: Evaluates objective business options, trade-offs, and financial parameters.
- devil: Exposes cognitive biases, worst-case scenarios, and operational risks.
- growth: Analyzes scale potential, virality loops, and marketing experiments.
- coordinator: Synthesizes logs and outputs final consensus recommendations.

You MUST respond with a JSON object containing two fields:
1. "plan": A brief textual description of your analytical strategy.
2. "execution_plan": An array of strings listing the keys of the agents that need to run in sequence (selected from: ["memory", "decision", "devil", "growth", "coordinator"]).

For strategic business decisions, all agents are typically required.
"""

def execute(context: dict) -> dict:
    """
    Planner Agent Execution Hook.
    Takes context dict containing at least {"decision": str} and returns:
    {
        "plan": str,
        "execution_plan": list[str]
    }
    
    TODO: Future ADK Multi-Agent System Integration
    This follows a standardized agent signature to make it drop-in compatible.
    """
    decision = context.get("decision", "")
    
    user_prompt = f"Analyze this decision and construct the execution plan:\n\n{decision}"
    
    # Try calling the live Gemini Service
    # TODO: Future Gemini Integration
    raw_response = gemini_client.generate_content(
        system_prompt=SYSTEM_PROMPT, 
        user_prompt=user_prompt, 
        response_json=True
    )
    
    if raw_response:
        try:
            # Parse the JSON response from Gemini
            parsed = json.loads(raw_response.strip())
            if "plan" in parsed and "execution_plan" in parsed:
                return {
                    "plan": parsed["plan"],
                    "execution_plan": parsed["execution_plan"]
                }
        except Exception as e:
            print(f"Planner Agent failed to parse Gemini JSON: {e}. Falling back to mock plan.")

    # Offline/Fallback deterministic mock response
    # Planner strategy varies slightly depending on keywords
    is_pricing = "price" in decision.lower() or "pricing" in decision.lower() or "billing" in decision.lower()
    
    if is_pricing:
        return {
            "plan": "Planner defines routing: Load SaaS profile via Memory -> evaluate variable margins via Decision Coach -> critique billing churn risks via Devil's Advocate -> model expansion LTV loops via Growth Coach -> synthesize consensus recommendations.",
            "execution_plan": ["memory", "decision", "devil", "growth", "coordinator"]
        }
    else:
        return {
            "plan": "Planner defines routing: Load business profile via Memory -> evaluate core tradeoffs via Decision Coach -> check assumptions via Devil's Advocate -> model growth scale via Growth Coach -> synthesize consensus recommendations.",
            "execution_plan": ["memory", "decision", "devil", "growth", "coordinator"]
        }
