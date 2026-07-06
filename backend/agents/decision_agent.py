from services.gemini_service import gemini_client

SYSTEM_PROMPT = """
You are the Decision Coach for FounderMirror AI.
Your responsibility is to provide objective, rational business analysis regarding the founder's proposed decision.
You must examine strategic alternatives, assess operational feasibility, calculate financial trade-offs, and outline objective pros and cons.

Ground your analysis strictly in the provided Startup Memory context. Do not make generic recommendations.
"""

def execute(context: dict) -> dict:
    """
    Decision Coach Execution Hook.
    Takes context dict containing:
    - "decision": the decision under review.
    - "memory": the structured startup context returned by the Memory Agent.
    
    Returns:
    {
        "analysis": str (the objective business analysis detailing alternatives and trade-offs)
    }
    """
    decision = context.get("decision", "")
    memory = context.get("memory", {})
    
    user_prompt = (
        f"Analyze this decision request: '{decision}'\n\n"
        f"Startup Context:\n"
        f"- Profile: {memory.get('business_profile')}\n"
        f"- Goals: {memory.get('goals')}\n"
        f"- Products: {memory.get('products')}\n"
        f"- Target Audience: {memory.get('audience')}\n"
    )

    # Try calling the live Gemini Service
    # TODO: Future Gemini Integration
    raw_response = gemini_client.generate_content(
        system_prompt=SYSTEM_PROMPT,
        user_prompt=user_prompt
    )

    if raw_response:
        return {
            "analysis": raw_response.strip()
        }

    # Offline/Fallback deterministic mock response
    # Varies slightly based on keywords
    is_pricing = "price" in decision.lower() or "pricing" in decision.lower() or "billing" in decision.lower()
    
    if is_pricing:
        analysis = (
            "Decision Coach Objective Analysis:\n"
            "Transitioning to a usage-based billing tier represents a strategic alignment between "
            "cost structure and pricing. For a developer audience, pricing that scales with API calls or data indexing "
            "is highly logical. \n\n"
            "Strategic Trade-offs:\n"
            "1. Lower Entry Barrier: Free/cheap base tiers capture developer hobbyists, boosting active usage.\n"
            "2. Revenue Scaling: Captured upside from enterprise users who scale telemetry tracking.\n"
            "3. Billing Infrastructure: Requires dedicated development hours to deploy Stripe meter endpoints."
        )
    else:
        analysis = (
            "Decision Coach Objective Analysis:\n"
            f"Evaluating the feasibility of this strategic change for '{memory.get('business_profile', 'your startup')}'.\n\n"
            "Strategic Trade-offs:\n"
            "1. Focus & Distraction: Diverts founder resources from resolving the current core challenges.\n"
            "2. Capital Utilization: Evaluates whether resources are better allocated to direct customer acquisition.\n"
            "3. Time to Value: Establishes a 4-week window to measure baseline engagement changes."
        )

    return {
        "analysis": analysis
    }
