const API_BASE_URL = 'http://127.0.0.1:8000/api';

// Realistic fallbacks in case backend isn't running immediately
const MOCK_STARTUP = {
  id: 1,
  business_name: "SwiftSaaS Analytics",
  industry: "B2B SaaS / Developer Tools",
  target_audience: "Independent developers and small SaaS startup teams (1-10 people)",
  goal: "Reach $20k monthly recurring revenue (MRR) within the next 12 months",
  products: "A lightweight analytics dashboard that integrates with Stripe, Posthog, and Vercel in 1 click",
  description: "SwiftSaaS simplifies metric tracking by combining sales and behavioral telemetry into a single, unified view tailored for founders.",
  current_challenge: "High churn rate in the self-serve tier ($29/mo) and stagnating organic traffic growth."
};

const MOCK_JOURNAL = [
  {
    id: 1,
    decision: "Pivot SwiftSaaS pricing from flat monthly tier to usage-based pricing models",
    pros: "- Aligns pricing directly with value received by high-volume users.\n- Encourages small teams to start for free, lowering the barrier to entry.\n- Can significantly increase contract value for power users.",
    cons: "- Makes monthly recurring revenue less predictable for financial planning.\n- Engineering overhead to build billing measurement infrastructure.\n- Potential customer backlash if transition isn't managed clearly.",
    risks: "- Risk of early-stage customers leaving due to fear of variable, unpredictable bills.\n- Competitors might market flat-rate pricing to attract our high-volume users.",
    recommendation: "Proceed with a hybrid model. Keep flat plans for basic users but introduce usage caps that trigger overage fees. This protects revenue predictability while capturing upside from scale.",
    created_at: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    id: 2,
    decision: "Outsource core frontend development to a design agency for a complete overhaul",
    pros: "- Frees up internal founders to focus entirely on core API scaling and analytics indexing.\n- Faster execution and professional-grade visual aesthetic (Stripe-like).",
    cons: "- Expensive ($15,000 upfront cost), depleting 30% of remaining runway.\n- Agency might not understand the developers' workflow as deeply as the founders.",
    risks: "- High risk of scope creep and communication delays.\n- Maintenance overhead if agency uses custom code libraries internal team is unfamiliar with.",
    recommendation: "Do not outsource. Use a premium UI component library (like Tailwind CSS) and build the application shell in-house to protect runway. Re-evaluate once $10k MRR is reached.",
    created_at: new Date(Date.now() - 86400000 * 10).toISOString()
  }
];

export const api = {
  // Fetch startup memory profile
  async getStartupProfile() {
    try {
      const res = await fetch(`${API_BASE_URL}/startup`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("Backend not reachable. Falling back to local storage startup memory.");
    }
    const local = localStorage.getItem('fm_startup');
    return local ? JSON.parse(local) : MOCK_STARTUP;
  },

  // Save startup memory profile
  async saveStartupProfile(profile) {
    try {
      const res = await fetch(`${API_BASE_URL}/startup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("Backend not reachable. Saving startup profile to local storage.");
    }
    const updated = { ...profile, id: 1, created_at: new Date().toISOString(), updated_at: new Date().toISOString() };
    localStorage.setItem('fm_startup', JSON.stringify(updated));
    return updated;
  },

  // Retrieve decision journal history
  async getJournal() {
    try {
      const res = await fetch(`${API_BASE_URL}/journal`);
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("Backend not reachable. Fetching journal history from local storage.");
    }
    const local = localStorage.getItem('fm_journal');
    return local ? JSON.parse(local) : MOCK_JOURNAL;
  },

  // Save manual/simulated journal entry
  async addJournalEntry(entry) {
    try {
      const res = await fetch(`${API_BASE_URL}/journal`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(entry)
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("Backend not reachable. Appending journal entry to local storage.");
    }
    const journals = await this.getJournal();
    const newEntry = {
      ...entry,
      id: journals.length + 1,
      created_at: new Date().toISOString()
    };
    localStorage.setItem('fm_journal', JSON.stringify([newEntry, ...journals]));
    return newEntry;
  },

  // Analyze decision through multi-agent simulator
  async analyzeDecision(decisionText) {
    try {
      const res = await fetch(`${API_BASE_URL}/decision`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ decision: decisionText })
      });
      if (res.ok) return await res.json();
    } catch (e) {
      console.warn("Backend not reachable. Generating locally simulated analysis.");
    }
    
    // Local simulation fallback
    const startup = await this.getStartupProfile();
    const journals = await this.getJournal();
    
    const simulatedResponse = {
      id: journals.length + 1,
      decision: decisionText,
      pros: `- Directly aligns with the primary goal of reaching ${startup.business_name} target metrics.\n- Leverages your existing technology stack, reducing time-to-market by 4 weeks.\n- Builds brand authority and organic visibility in your key developer target markets.`,
      cons: `- Diverts valuable technical founder bandwidth from resolving the current challenge.\n- Requires setting up and monitoring complex integration pipelines.\n- Short-term increase in cloud operational costs.`,
      risks: `- Competitors in the ${startup.industry} space might deploy comparable offerings.\n- Initial adoption rates might skew low unless combined with targeted user education.`,
      recommendation: `Given your current challenge: "${startup.current_challenge}", prioritize launching a lightweight pilot of this decision first. Secure verbal commitment or closed pre-orders from at least 15 target users in your audience before allocating code resources.`,
      created_at: new Date().toISOString()
    };
    
    localStorage.setItem('fm_journal', JSON.stringify([simulatedResponse, ...journals]));
    return simulatedResponse;
  }
};
