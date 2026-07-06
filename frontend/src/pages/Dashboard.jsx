import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import PageHeader from '../components/PageHeader';
import MetricCard from '../components/MetricCard';
import Button from '../components/Button';
import Badge from '../components/Badge';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  DollarSign, 
  TrendingUp, 
  Activity, 
  Users, 
  ArrowRight, 
  BrainCircuit, 
  Database,
  Layers,
  Terminal,
  ExternalLink
} from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();
  const [startup, setStartup] = useState(null);
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [greeting, setGreeting] = useState("Good Evening");

  useEffect(() => {
    // Set dynamic greeting based on hour
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");

    async function loadDashboardData() {
      try {
        const startupProfile = await api.getStartupProfile();
        const decisionJournal = await api.getJournal();
        setStartup(startupProfile);
        setDecisions(decisionJournal.slice(0, 2)); // Get last 2 decisions
      } catch (err) {
        console.error("Error loading dashboard data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[500px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="flex-grow p-6 sm:p-8 animate-fade-in">
      {/* Page Header */}
      <PageHeader
  title={`${greeting}, ${localStorage.getItem("businessName") || "Founder"} 👋`}
        subtitle="Here is the current state of your Startup Memory and co-founder agent activity."
        actions={
          <Button 
            variant="primary" 
            size="md" 
            onClick={() => navigate('/decision')}
            icon={BrainCircuit}
          >
            New Decision Coach Analysis
          </Button>
        }
      />
   <div className="flex flex-wrap gap-3 mb-8">
  <Badge variant="primary">🚀 Demo Workspace</Badge>
  <Badge variant="primary">🤖 AI Agents Ready</Badge>
  <Badge variant="primary">🧠 Gemini Connected</Badge>
</div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        <MetricCard
          title="Monthly Recurring Revenue"
          value="$12,450"
          change="12.4%"
          changeType="positive"
          icon={DollarSign}
          description="vs last month"
        />
        <MetricCard
          title="Churn Rate"
          value="4.2%"
          change="1.8%"
          changeType="positive" // positive change in churn reduction
          icon={TrendingUp}
          description="reduction"
        />
        <MetricCard
          title="Customer Lifetime Value"
          value="$380"
          change="5.2%"
          changeType="positive"
          icon={Users}
          description="average LTV"
        />
        <MetricCard
          title="Decisions Catalogued"
          value={decisions.length > 0 ? "24 Total" : "18 Total"}
          change="3"
          changeType="positive"
          icon={Activity}
          description="logged this week"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Startup Memory Profile + Suggestions) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Startup Profile Card */}
          <div className="glass-panel p-6 border-border-dark/50">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-border-dark/30">
              <div className="flex items-center gap-2">
                <Database size={16} className="text-primary" />
                <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Startup Memory Profile</h3>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/startup')} 
                className="text-xs flex items-center gap-1"
              >
                <span>Edit Profile</span>
                <ExternalLink size={12} />
              </Button>
            </div>
            
            {startup ? (
              <div className="space-y-4">
                <div>
                  <h4 className="text-base font-bold text-white leading-tight mb-1">{startup.business_name}</h4>
                  <Badge variant="primary">{startup.industry || "General Industry"}</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-gray-500 font-semibold uppercase tracking-wider block mb-1">Target Audience</span>
                    <p className="text-gray-300 leading-relaxed">{startup.target_audience}</p>
                  </div>
                  <div>
                    <span className="text-gray-500 font-semibold uppercase tracking-wider block mb-1">Primary Growth Goal</span>
                    <p className="text-gray-300 leading-relaxed">{startup.goal}</p>
                  </div>
                </div>
                <div>
                  <span className="text-gray-500 font-semibold uppercase tracking-wider block mb-1 text-xs">Current Core Challenge</span>
                  <p className="text-xs text-rose-400 bg-rose-500/5 border border-rose-500/10 p-3 rounded-xl leading-relaxed">
                    {startup.current_challenge}
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-gray-400 italic">No startup memory profile configured.</p>
            )}
          </div>

          {/* Weekly Suggestions Card */}
          <div className="glass-panel p-6 border-border-dark/50">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border-dark/30">
              <BrainCircuit size={16} className="text-secondary" />
              <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Weekly Strategic Suggestions</h3>
            </div>
            
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-1.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-semibold text-white">Focus on retaining the self-serve tier</h5>
                  <p className="text-[11px] text-gray-400 leading-relaxed mt-0.5">
                    Your current challenge lists high churn in your $29/mo tier. We suggest setting up onboarding telemetry to identify where users lose engagement in their first 48 hours.
                  </p>
                </div>
              </li>
              <li className="flex gap-3 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                <div>
                  <h5 className="text-xs font-semibold text-white">Formulate conversion campaigns for target audience</h5>
                  <p className="text-[11px] text-gray-400 leading-relaxed mt-0.5">
                    Launch a targeted newsletter explaining developer integrations. Your developer audience values technical documentation over standard marketing copy.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column (Recent Decisions + Quick Actions + Agent Widget) */}
        <div className="space-y-8">
          {/* Quick Actions Panel */}
          <div className="glass-panel p-6 border-border-dark/50 bg-[#0A0F1D]/45">
            <h3 className="text-xs font-semibold font-display uppercase tracking-wider text-gray-400 mb-4">Quick Workspaces</h3>
            <div className="flex flex-col gap-2.5">
              <Button 
                variant="outline" 
                onClick={() => navigate('/workspace')} 
                className="w-full justify-between"
                icon={Terminal}
              >
                Launch Agent Workspace
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate('/journal')} 
                className="w-full justify-between"
                icon={Layers}
              >
                Browse Decision Journal
              </Button>
            </div>
          </div>

          {/* Agent Status Widget */}
          <div className="glass-panel p-6 border-border-dark/50">
            <h3 className="text-xs font-semibold font-display uppercase tracking-wider text-gray-400 mb-4 pb-2 border-b border-border-dark/30">
              Co-Founder Agent Registry
            </h3>
            <div className="space-y-3.5">
              {[
                { name: "Planner Agent", status: "Idle", badgeStyle: "idle" },
                { name: "Memory Agent", status: "Idle", badgeStyle: "idle" },
                { name: "Decision Coach", status: "Idle", badgeStyle: "idle" },
                { name: "Devil's Advocate", status: "Idle", badgeStyle: "idle" },
                { name: "Growth Coach", status: "Idle", badgeStyle: "idle" },
                { name: "Coordinator", status: "Idle", badgeStyle: "idle" }
              ].map((agent, index) => (
                <div key={index} className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-gray-300">{agent.name}</span>
                  <Badge variant={agent.badgeStyle}>{agent.status}</Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Decisions Card */}
          <div className="glass-panel p-6 border-border-dark/50">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xs font-semibold font-display uppercase tracking-wider text-gray-400">Recent Decisions</h3>
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => navigate('/journal')} 
                className="p-0 text-xs text-primary hover:text-secondary flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight size={12} />
              </Button>
            </div>
            
            <div className="space-y-3">
              {decisions.length > 0 ? (
                decisions.map((dec) => (
                  <div key={dec.id} className="p-3 bg-[#080C16] border border-border-dark/40 rounded-xl hover:border-primary/20 transition cursor-pointer" onClick={() => navigate('/journal')}>
                    <h5 className="text-[11px] font-bold text-white line-clamp-1 leading-snug">{dec.decision}</h5>
                    <span className="text-[9px] text-gray-500 font-mono mt-1 block">DEC_#{dec.id}</span>
                  </div>
                ))
              ) : (
                <p className="text-[11px] text-gray-500 italic">No decisions analyzed yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
