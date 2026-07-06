import json
from services.gemini_service import gemini_client
from models.db_models import Business, DecisionJournal

SYSTEM_PROMPT = """
You are the Memory Agent for FounderMirror AI.
Your responsibility is to analyze the founder's raw startup memory database records, filter out irrelevant details, and structure them into a clean, unified context JSON.

You MUST respond with a JSON object containing the following keys:
1. "business_profile": Summary of what the business does.
2. "goals": Primary short-term and long-term milestones.
3. "products": Current products or services offered.
4. "audience": Detailed target audience profiles.
5. "competitors": Core competitors or competitive landscape.
6. "recent_decisions": Summary list of recent decisions the team has evaluated.

Keep responses objective, structured, and factual based only on the provided record.
"""

def execute(context: dict) -> dict:
    """
    Memory Agent Execution Hook.
    Reads database session from context to query the latest Business profile and past decisions.
    Returns a structured dictionary representing the business context.
    
    TODO: Future Memory Agent semantic search (RAG)
    If you scale this to utilize vector embeddings, load files here and trigger similarity search.
    """
    db = context.get("db_session")
    
    # 1. Retrieve the latest business profile context from SQLite
    startup = None
    recent_docs = []
    
    if db:
        try:
            startup = db.query(Business).order_by(Business.id.desc()).first()
            recent_docs = db.query(DecisionJournal).order_by(DecisionJournal.id.desc()).limit(3).all()
        except Exception as e:
            print(f"Memory Agent database query failed: {e}")

    # Build raw database text to send to Gemini for structuring
    if startup:
        raw_db_text = (
            f"Business Name: {startup.business_name}\n"
            f"Industry: {startup.industry}\n"
            f"Audience: {startup.target_audience}\n"
            f"Goal: {startup.goal}\n"
            f"Products: {startup.products}\n"
            f"Description: {startup.description}\n"
            f"Current Challenge: {startup.current_challenge}\n"
        )
    else:
        # Default mock profile if database is unconfigured
        raw_db_text = (
            "Business Name: SwiftSaaS Analytics\n"
            "Industry: B2B SaaS / Developer Tools\n"
            "Audience: Independent developers and small SaaS startup teams (1-10 people)\n"
            "Goal: Reach $20k monthly recurring revenue (MRR) within the next 12 months\n"
            "Products: A lightweight analytics dashboard that integrates with Stripe, Posthog, and Vercel in 1 click\n"
            "Description: SwiftSaaS simplifies metric tracking by combining sales and behavioral telemetry into a single unified view.\n"
            "Current Challenge: High churn rate in the self-serve tier ($29/mo) and stagnating organic traffic growth.\n"
        )

    recent_decisions_text = "\n".join([f"- {d.decision} (Rec: {d.recommendation[:60]}...)" for d in recent_docs])
    raw_db_text += f"\nRecent Decisions evaluated:\n{recent_decisions_text if recent_decisions_text else 'None yet.'}"

    # Try calling the live Gemini Service
    # TODO: Future Gemini Integration
    raw_response = gemini_client.generate_content(
        system_prompt=SYSTEM_PROMPT,
        user_prompt=f"Structure the following raw startup memory metrics into a unified context JSON:\n\n{raw_db_text}",
        response_json=True
    )

    if raw_response:
        try:
            parsed = json.loads(raw_response.strip())
            required_keys = ["business_profile", "goals", "products", "audience", "competitors", "recent_decisions"]
            if all(k in parsed for k in required_keys):
                return parsed
        except Exception as e:
            print(f"Memory Agent failed to parse Gemini JSON: {e}. Falling back to default structures.")

    # Offline/Fallback deterministic structured business context
    # Parse the raw details to keep it dynamic based on SQLite values
    name = startup.business_name if startup else "SwiftSaaS Analytics"
    industry = startup.industry if startup else "B2B SaaS / Developer Tools"
    goal = startup.goal if startup else "Reach $20k monthly recurring revenue (MRR)"
    audience = startup.target_audience if startup else "Independent developers and small SaaS teams"
    products = startup.products if startup else "A lightweight telemetry dashboard connecting Stripe, Posthog, and Vercel"
    desc = startup.description if startup else "SwiftSaaS simplifies developer metric tracking by combining sales and behavioral telemetry."
    
    return {
        "business_profile": f"{name} is a company in the {industry} space. {desc}",
        "goals": goal,
        "products": products,
        "audience": audience,
        "competitors": "Generic B2B telemetry systems, custom in-house tracking scripts, and manual spreadsheet models.",
        "recent_decisions": [d.decision for d in recent_docs] if recent_docs else ["Pricing tier alignment review"]
    }
