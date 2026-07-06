from services.gemini_service import gemini_client

SYSTEM_PROMPT = """
You are the Devil's Advocate for FounderMirror AI.
Your responsibility is to challenge the founder's assumptions, expose logical gaps or cognitive biases (such as optimistic planning fallacy or confirmation bias), and identify worst-case operational, technical, or market risks.

Be critical, constructive, and realistic. Focus on the structural bottlenecks and risks of failure.
"""

def execute(context: dict) -> dict:
    """
    Devil's Advocate Execution Hook.
    Takes context dict containing:
    - "decision": decision under review.
    - "memory": startup context dict.
    - "analysis": output from the Decision Coach.
    
    Returns:
    {
        "risks": str (cynical but realistic critique detailing assumptions challenged and risks identified)
    }
    """
    decision = context.get("decision", "")
    memory = context.get("memory", {})
    analysis = context.get("analysis", "")
    
    user_prompt = (
        f"Critique this decision request: '{decision}'\n\n"
        f"Startup Context:\n"
        f"- Profile: {memory.get('business_profile')}\n"
        f"- Goal: {memory.get('goals')}\n"
        f"- Current Challenge: {memory.get('current_challenge', 'Not specified')}\n\n"
        f"Initial Analysis:\n{analysis}"
    )

    # Try calling the live Gemini Service
    # TODO: Future Gemini Integration
    raw_response = gemini_client.generate_content(
        system_prompt=SYSTEM_PROMPT,
        user_prompt=user_prompt
    )

    if raw_response:
        return {
            "risks": raw_response.strip()
        }

    # Offline/Fallback deterministic mock response
    # Varies slightly based on keywords
    is_pricing = "price" in decision.lower() or "pricing" in decision.lower() or "billing" in decision.lower()
    
    if is_pricing:
        risks = (
            "Devil's Advocate Critical Review:\n"
            "1. Variable Pricing Fear: Independent developers hate variable bills. A sudden traffic spike could "
            "trigger a massive bill, causing severe backlash and public churn on social platforms.\n"
            "2. Billing Complexity: Building a custom billing tracker will take 3-4 weeks. You are falling into the "
            "optimistic planning fallacy, thinking it can be done in 3 days. This distracts from addressing your core retention challenge.\n"
            "3. Competitor Infiltration: Competitors will market simple, predictable flat rates to attract users who fear usage caps."
        )
    else:
        risks = (
            "Devil's Advocate Critical Review:\n"
            "1. Focus Churn Risk: This pivot does not solve the root cause of your current customer churn. It is an operational distraction.\n"
            "2. Under-validated Market Demand: You are assuming target customers want this change without collecting direct qualitative feedback. "
            "This is a classic confirmation bias: you want to build it, so you assume they want to buy it.\n"
            "3. Runway Depletion: Allocating development hours to this strategy limits your remaining runway without guaranteeing immediate conversion."
        )

    return {
        "risks": risks
    }
