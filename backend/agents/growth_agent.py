from services.gemini_service import gemini_client

SYSTEM_PROMPT = """
You are the Growth Coach for FounderMirror AI.
Your responsibility is to analyze the strategic decisions, identify scalability factors, suggest acquisition loops, design viral hooks, and formulate quick, low-cost marketing experiments.

Focus on actionable distribution channels, conversion optimization, and key metric improvements.
"""

def execute(context: dict) -> dict:
    """
    Growth Coach Execution Hook.
    Takes context dict containing:
    - "decision": decision under review.
    - "memory": startup context dict.
    - "analysis": output from the Decision Coach.
    - "risks": output from the Devil's Advocate.
    
    Returns:
    {
        "growth": str (actionable suggestions for growth hacks, marketing distribution, and experiments)
    }
    """
    decision = context.get("decision", "")
    memory = context.get("memory", {})
    analysis = context.get("analysis", "")
    risks = context.get("risks", "")
    
    user_prompt = (
        f"Design growth opportunities for this decision: '{decision}'\n\n"
        f"Startup Context:\n"
        f"- Target Audience: {memory.get('audience')}\n"
        f"- Product: {memory.get('products')}\n"
        f"- Goal: {memory.get('goals')}\n\n"
        f"Advisor Trade-offs:\n{analysis}\n\n"
        f"Identified Risks:\n{risks}"
    )

    # Try calling the live Gemini Service
    # TODO: Future Gemini Integration
    raw_response = gemini_client.generate_content(
        system_prompt=SYSTEM_PROMPT,
        user_prompt=user_prompt
    )

    if raw_response:
        return {
            "growth": raw_response.strip()
        }

    # Offline/Fallback deterministic mock response
    # Varies slightly based on keywords
    is_pricing = "price" in decision.lower() or "pricing" in decision.lower() or "billing" in decision.lower()
    
    if is_pricing:
        growth = (
            "Growth Coach Actionable Marketing Loop:\n"
            "1. Referral Virality: Introduce a 'Powered by SwiftSaaS' badge on the free tier analytics dashboards. "
            "Clicking it gives referrals 10,000 free monthly tracked events, building a developer-to-developer growth loop.\n"
            "2. Low-Cost Experiment: Run a closed beta for 15 existing high-volume developers. Offer them the usage-based "
            "model early in exchange for feedback. Measure if this stabilizes their user retention prior to global rollout.\n"
            "3. Distribution Channel: Share your billing infrastructure journey on 'Build in Public' Twitter (X) and Indie Hackers."
        )
    else:
        growth = (
            "Growth Coach Actionable Marketing Loop:\n"
            "1. Side Project Marketing: Build a free, single-utility micro-tool (e.g. 'Stripe Churn Calculator') and launch "
            "it on Product Hunt. Direct traffic from this free utility to your primary service funnel.\n"
            "2. Low-Cost Experiment: Create a landing page mockup outlining the new feature set. Spend $100 on Google Search ads "
            "targeting specific developer search queries. Measure click-through conversion rates before writing a single line of backend code.\n"
            "3. Distribution Channel: Target developer communities on Discord, Reddit subreddits, and Hacker News."
        )

    return {
        "growth": growth
    }
