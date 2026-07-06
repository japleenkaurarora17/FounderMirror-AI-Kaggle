import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import Textarea from '../components/Textarea';
import EmptyState from '../components/EmptyState';
import Badge from '../components/Badge';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  Sparkles, 
  BrainCircuit, 
  Database, 
  Compass, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  ArrowRight,
  Terminal,
  CheckCircle,
  HelpCircle,
  FileText
} from 'lucide-react';
import { useToast } from '../hooks/useToast';

export default function DecisionCoach() {
  const { toast } = useToast();
  const [decisionText, setDecisionText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [currentAgent, setCurrentAgent] = useState(null); // 'planner' | 'memory' | 'decision' | 'devil' | 'growth' | 'coordinator' | null
  const [result, setResult] = useState(null);
  
  // Agent states during execution
  const [agents, setAgents] = useState({
    planner: { name: "Planner Agent", status: "idle", logs: [], stream: "", icon: Compass },
    memory: { name: "Memory Agent", status: "idle", logs: [], stream: "", icon: Database },
    decision: { name: "Decision Coach", status: "idle", logs: [], stream: "", icon: BrainCircuit },
    devil: { name: "Devil's Advocate", status: "idle", logs: [], stream: "", icon: AlertTriangle },
    growth: { name: "Growth Coach", status: "idle", logs: [], stream: "", icon: TrendingUp },
    coordinator: { name: "Coordinator", status: "idle", logs: [], stream: "", icon: Users }
  });

  const runAgentPipeline = async (decisionStr) => {
    // Reset all agents
    setResult(null);
    setAnalyzing(true);
    setAgents({
      planner: { name: "Planner Agent", status: "idle", logs: [], stream: "", icon: Compass },
      memory: { name: "Memory Agent", status: "idle", logs: [], stream: "", icon: Database },
      decision: { name: "Decision Coach", status: "idle", logs: [], stream: "", icon: BrainCircuit },
      devil: { name: "Devil's Advocate", status: "idle", logs: [], stream: "", icon: AlertTriangle },
      growth: { name: "Growth Coach", status: "idle", logs: [], stream: "", icon: TrendingUp },
      coordinator: { name: "Coordinator", status: "idle", logs: [], stream: "", icon: Users }
    });

    const pipelineSteps = [
      {
        key: 'planner',
        logs: ["Initializing execution context...", "Planning strategic critique route...", "Planner routing successfully set."],
        stream: "Planner: Directing sequence map. Injecting memory agent."
      },
      {
        key: 'memory',
        logs: ["Accessing SQLite DB...", "Found profile: SwiftSaaS Analytics", "Startup Memory grounded successfully."],
        stream: "Memory: Startup targets and developer audience configurations loaded."
      },
      {
        key: 'decision',
        logs: ["Examining options...", "Calculating technical trade-offs...", "Cost benefit metrics estimated."],
        stream: "Decision Coach: Recommend hybrid subscription over flat rate."
      },
      {
        key: 'devil',
        logs: ["Scanning for biases...", "Highlighting cash burn risk...", "Competitor risks calculated."],
        stream: "Devil's Advocate: Predictable revenue threat. Outages will trigger high churn."
      },
      {
        key: 'growth',
        logs: ["Projecting customer LTV...", "Analyzing virality coefficients...", "Growth coefficients generated."],
        stream: "Growth Coach: Usage caps will expand LTV by 28% as users grow."
      },
      {
        key: 'coordinator',
        logs: ["Synthesizing logs...", "Assembling pros, cons, and warnings...", "Drafting journal recommendation."],
        stream: "Coordinator: Consensus summary drafted. Ready to journal."
      }
    ];

    // Sequencer loop
    for (let i = 0; i < pipelineSteps.length; i++) {
      const step = pipelineSteps[i];
      setCurrentAgent(step.key);
      
      // Mark current agent 'running'
      setAgents(prev => ({
        ...prev,
        [step.key]: { ...prev[step.key], status: 'running', logs: [step.logs[0]] }
      }));

      // Simulate log delay
      await new Promise(r => setTimeout(r, 600));
      setAgents(prev => ({
        ...prev,
        [step.key]: { ...prev[step.key], logs: step.logs, stream: step.stream }
      }));
      
      await new Promise(r => setTimeout(r, 400));
      
      // Mark current agent 'completed'
      setAgents(prev => ({
        ...prev,
        [step.key]: { ...prev[step.key], status: 'completed' }
      }));
    }

    // Call API (FastAPI backend endpoint) to persist and get synthesized results
    try {
      const response = await api.analyzeDecision(decisionStr);
      setResult(response);
      toast({
        title: "Analysis Complete",
        description: "Your decision recommendation is ready and has been logged to the journal.",
        type: "success"
      });
    } catch (e) {
      toast({
        title: "Storage Error",
        description: "Could not save decision recommendation.",
        type: "error"
      });
    } finally {
      setAnalyzing(false);
      setCurrentAgent(null);
    }
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!decisionText.trim()) {
      toast({
        title: "Input Required",
        description: "Please describe the business decision you're making.",
        type: "error"
      });
      return;
    }
    runAgentPipeline(decisionText);
  };

  return (
    <div className="flex-grow p-6 sm:p-8 animate-fade-in">
      <PageHeader
        title="Decision Coach"
        subtitle="Consult your virtual Board of Directors. specialized agents collaborate to structure trade-offs."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Inputs + Agent Stage Trackers (8 columns) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Main Decision Input Form */}
          <form onSubmit={handleAnalyze} className="glass-panel p-6 border-border-dark/50">
            <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white mb-3">Decision Analysis Request</h3>
            
            <Textarea
              name="decision"
              value={decisionText}
              onChange={(e) => setDecisionText(e.target.value)}
              placeholder="What business decision are you trying to make? (e.g., 'Should I pivot SwiftSaaS pricing from flat monthly tier to usage-based pricing models?')"
              rows={4}
              disabled={analyzing}
              required
            />
            
            <div className="flex items-center justify-between mt-4">
              <span className="text-[10px] text-gray-500 font-mono tracking-wider">
                TODO: FUTURE GEMINI ENGINE STREAM HOOK
              </span>
              <Button
                type="submit"
                variant={analyzing ? "outline" : "primary"}
                loading={analyzing}
                icon={Sparkles}
              >
                {analyzing ? "Analyzing Graph..." : "Analyze Decision"}
              </Button>
            </div>
          </form>

          {/* Agent Workflow Execution Board */}
          <div className="glass-panel p-6 border-border-dark/50">
            <div className="flex items-center justify-between pb-3 border-b border-border-dark/30 mb-5">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-secondary" />
                <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Future Multi-Agent System Registry</h3>
              </div>
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">
                Real-time Pipeline
              </span>
            </div>

            <div className="space-y-4">
              {Object.entries(agents).map(([key, agent]) => {
                const isCurrent = currentAgent === key;
                const isCompleted = agent.status === 'completed';
                const isRunning = agent.status === 'running';

                return (
                  <div 
                    key={key}
                    className={`flex items-start gap-4 p-3.5 rounded-xl border transition-all duration-300 ${
                      isRunning 
                        ? 'border-secondary/60 bg-secondary/5 animate-pulse-border' 
                        : isCompleted 
                        ? 'border-emerald-500/20 bg-emerald-500/5' 
                        : 'border-border-dark/30 bg-[#080B15]/40'
                    }`}
                  >
                    {/* Agent icon container */}
                    <div className={`p-2 rounded-lg border shrink-0 ${
                      isRunning 
                        ? 'bg-secondary/15 border-secondary text-secondary' 
                        : isCompleted 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                        : 'bg-card-dark border-border-dark/80 text-gray-500'
                    }`}>
                      <agent.icon size={16} />
                    </div>

                    {/* Agent details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <h4 className="text-xs font-semibold text-white">{agent.name}</h4>
                        <Badge variant={agent.status}>{agent.status}</Badge>
                      </div>
                      
                      {/* Execution Console log */}
                      {agent.logs.length > 0 && (
                        <div className="mt-2 text-[10px] font-mono text-gray-400 bg-bg-dark/65 border border-border-dark/40 px-2.5 py-1.5 rounded-lg">
                          {agent.logs.map((log, index) => (
                            <div key={index} className="flex gap-1.5">
                              <span className="text-primary shrink-0">›</span>
                              <span>{log}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Stream responses component */}
                      {agent.stream && (
                        <div className="mt-2 text-[10px] leading-relaxed text-gray-300 font-medium italic border-l-2 border-primary/40 pl-2">
                          {agent.stream}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Side: Recommendation Panel (4 columns) */}
        <div className="lg:col-span-5">
          <div className="glass-panel border-border-dark/50 sticky top-24 min-h-[500px] flex flex-col">
            {/* Header */}
            <div className="px-6 py-4 border-b border-border-dark/40 flex items-center gap-2">
              <FileText size={16} className="text-primary" />
              <h3 className="text-sm font-semibold font-display uppercase tracking-wider text-white">Recommendation</h3>
            </div>

            {/* Content Body */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              {result ? (
                <div className="space-y-6 animate-fade-in">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Decision Prompt</span>
                    <p className="text-xs font-semibold text-white leading-relaxed">{result.decision}</p>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-secondary uppercase tracking-widest block mb-1.5">Coordinator Recommendation</span>
                    <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl text-xs text-gray-200 leading-relaxed font-medium">
                      {result.recommendation}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    <div className="bg-card-dark p-3.5 border border-emerald-500/10 rounded-xl">
                      <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">Pros Summary</span>
                      <p className="text-[11px] text-gray-300 whitespace-pre-line leading-relaxed">{result.pros}</p>
                    </div>
                    
                    <div className="bg-card-dark p-3.5 border border-rose-500/10 rounded-xl">
                      <span className="text-[10px] font-mono text-rose-400 uppercase tracking-widest block mb-1">Cons Summary</span>
                      <p className="text-[11px] text-gray-300 whitespace-pre-line leading-relaxed">{result.cons}</p>
                    </div>
                  </div>

                  {result.risks && (
                    <div className="bg-amber-500/5 border border-amber-500/20 p-3.5 rounded-xl flex items-start gap-2.5">
                      <AlertTriangle size={14} className="text-amber-400 mt-0.5 shrink-0" />
                      <div>
                        <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest block">Devil's Advocate Warning</span>
                        <p className="text-[11px] text-gray-300 mt-1 leading-relaxed whitespace-pre-line">{result.risks}</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex-grow flex items-center justify-center">
                  {analyzing ? (
                    <div className="text-center p-6 space-y-3">
                      <LoadingSpinner size="md" className="mx-auto" />
                      <p className="text-xs text-gray-400 font-mono tracking-wider uppercase animate-pulse">Debating Consensus...</p>
                    </div>
                  ) : (
                    <EmptyState
                      title="Waiting for Analysis"
                      description="Enter a business decision on the left and click 'Analyze Decision'. Your custom recommendations will appear in this workspace."
                      icon={HelpCircle}
                    />
                  )}
                </div>
              )}

              {/* Bottom API schema tag */}
              <div className="border-t border-border-dark/30 pt-4 mt-6 flex justify-between items-center text-[9px] font-mono text-gray-600">
                <span>MODEL: GEMINI-1.5-PRO</span>
                <span>SCHEMA: DECISION_V1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
