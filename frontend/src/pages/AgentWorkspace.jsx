import React, { useState, useEffect } from 'react';
import PageHeader from '../components/PageHeader';
import AgentCard from '../components/AgentCard';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { 
  Play, 
  RotateCcw, 
  BrainCircuit, 
  Database, 
  Compass, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  Terminal,
  Sparkles,
  ArrowRight
} from 'lucide-react';

export default function AgentWorkspace() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeStep, setActiveStep] = useState(null); // 'planner' | 'memory' | 'decision' | 'devil' | 'growth' | 'coordinator' | null
  const [decisionInput, setDecisionInput] = useState("Pivot SwiftSaaS pricing from flat monthly tier to usage-based pricing models");

  // Agent execution states
  const [agentStates, setAgentStates] = useState({
    planner: { status: 'idle', logs: [], stream: '' },
    memory: { status: 'idle', logs: [], stream: '' },
    decision: { status: 'idle', logs: [], stream: '' },
    devil: { status: 'idle', logs: [], stream: '' },
    growth: { status: 'idle', logs: [], stream: '' },
    coordinator: { status: 'idle', logs: [], stream: '' }
  });

  const resetSimulation = () => {
    setIsPlaying(false);
    setActiveStep(null);
    setAgentStates({
      planner: { status: 'idle', logs: [], stream: '' },
      memory: { status: 'idle', logs: [], stream: '' },
      decision: { status: 'idle', logs: [], stream: '' },
      devil: { status: 'idle', logs: [], stream: '' },
      growth: { status: 'idle', logs: [], stream: '' },
      coordinator: { status: 'idle', logs: [], stream: '' }
    });
  };

  const runSimulation = async () => {
    resetSimulation();
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying) return;

    // Simulation timing sequencer
    const steps = [
      {
        key: 'planner',
        logs: [
          "Initiating multi-agent graph...",
          "Parsing user strategic decision prompt...",
          "Validating parameters against execution templates...",
          "Strategy defined: Fetch context, review tradeoffs, critique growth."
        ],
        stream: "Planner active: Orchestrating agent sequence. Strategy maps successfully generated. Memory retrieval requested.",
        duration: 2500
      },
      {
        key: 'memory',
        logs: [
          "Retrieving latest Startup Memory context...",
          "SQL Database query -> Fetching 'SwiftSaaS Analytics' profile...",
          "Retrieved: Developer audience, Goal: $20k MRR, Challenge: high churn.",
          "Embedding retrieved features into general workspace prompt context..."
        ],
        stream: "Memory context loaded. Business: SwiftSaaS Analytics. Target audience: independent developers. Current challenge: high churn in self-serve tier ($29/mo).",
        duration: 3000
      },
      {
        key: 'decision',
        logs: [
          "Evaluating strategic pricing alternatives...",
          "Modeling flat-rate monthly vs hybrid usage metrics...",
          "Analyzing gross margin calculations (projected 85%)...",
          "Formulating primary tradeoffs: predicting churn vs capturing scale."
        ],
        stream: "Decision Coach findings: Transition to hybrid model offers best upside. Captures power users while keeping developer entry barrier low.",
        duration: 3500
      },
      {
        key: 'devil',
        logs: [
          "Launching Devil's Advocate warning loops...",
          "Scanning for internal cognitive confirmation biases...",
          "Exposing risks: variable billing complexity, unpredictable costs.",
          "Analyzing competitor counter-moves (e.g. advertising flat rates)."
        ],
        stream: "Devil's Advocate warning: Usage-based billing exposes us to variable pricing fear. High risk of increasing short-term customer churn if telemetry is confusing.",
        duration: 3500
      },
      {
        key: 'growth',
        logs: [
          "Calculating LTV:CAC ratios under usage model...",
          "Modeling viral growth expansion loops...",
          "Reviewing conversion funnels for developer tiers...",
          "Projecting MRR scale path to hit $20k goal."
        ],
        stream: "Growth Coach analysis: Overages will increase overall LTV by 28%. Expanded utility integrations (Stripe, Vercel) create strong viral product loops.",
        duration: 3000
      },
      {
        key: 'coordinator',
        logs: [
          "Reading dialogue records from all agent consoles...",
          "Synthesizing trade-offs, risks, and growth loops...",
          "Formulating consensus recommendation...",
          "Writing final decision journal report..."
        ],
        stream: "Coordinator synthesis: Proceed with a hybrid model. Maintain flat base plans for basic users but introduce usage thresholds. Run closed pilot with top 10% active teams.",
        duration: 3500
      }
    ];

    let currentStepIndex = 0;

    const runNextStep = () => {
      if (currentStepIndex >= steps.length) {
        setIsPlaying(false);
        setActiveStep(null);
        return;
      }

      const step = steps[currentStepIndex];
      setActiveStep(step.key);

      // Update current agent status to 'running'
      setAgentStates(prev => ({
        ...prev,
        [step.key]: {
          ...prev[step.key],
          status: 'running',
          logs: [step.logs[0]]
        }
      }));

      // Print logs step-by-step
      let logIndex = 1;
      const logInterval = setInterval(() => {
        if (logIndex < step.logs.length) {
          setAgentStates(prev => ({
            ...prev,
            [step.key]: {
              ...prev[step.key],
              logs: [...prev[step.key].logs, step.logs[logIndex]]
            }
          }));
          logIndex++;
        } else {
          clearInterval(logInterval);
        }
      }, step.duration / 3.5);

      // Stream content chunk-by-chunk
      let charIndex = 0;
      const streamInterval = setInterval(() => {
        if (charIndex <= step.stream.length) {
          setAgentStates(prev => ({
            ...prev,
            [step.key]: {
              ...prev[step.key],
              stream: step.stream.slice(0, charIndex)
            }
          }));
          charIndex += 4;
        } else {
          clearInterval(streamInterval);
        }
      }, 50);

      // Timeout to move to next agent
      setTimeout(() => {
        clearInterval(logInterval);
        clearInterval(streamInterval);
        
        // Mark current agent completed, save final logs/stream
        setAgentStates(prev => ({
          ...prev,
          [step.key]: {
            status: 'completed',
            logs: step.logs,
            stream: step.stream
          }
        }));

        currentStepIndex++;
        runNextStep();
      }, step.duration);
    };

    runNextStep();

    return () => {
      // Cleanup timers if unmounted
    };
  }, [isPlaying]);

  return (
    <div className="flex-grow p-6 sm:p-8 animate-fade-in">
      {/* Page Header */}
      <PageHeader
        title="Agent Workspace"
        subtitle="Live visualization of the collaborative multi-agent execution framework."
        actions={
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="md"
              onClick={resetSimulation}
              icon={RotateCcw}
              disabled={!isPlaying && activeStep === null}
            >
              Reset Graph
            </Button>
            <Button
              variant={isPlaying ? "outline" : "secondary"}
              size="md"
              onClick={runSimulation}
              icon={Play}
              disabled={isPlaying}
            >
              {isPlaying ? "Simulating Live..." : "Run Agent Simulation"}
            </Button>
          </div>
        }
      />

      {/* Demo Description Bar */}
      <div className="glass-panel p-5 border-secondary/20 bg-secondary/5 mb-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <Sparkles className="text-secondary shrink-0 mt-0.5" size={18} />
          <div>
            <h4 className="text-sm font-bold text-white">Live Execution Demo Dashboard</h4>
            <p className="text-xs text-gray-400 mt-0.5 leading-relaxed max-w-2xl">
              This workspace visualizes how our multi-agent architecture operates. When you request a decision review, the agents communicate sequentially. The Coordinator collects all execution logs and streams a structured decision journal.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-gray-500 bg-bg-dark border border-border-dark/80 px-3 py-1.5 rounded-xl uppercase tracking-wider">
          <Terminal size={12} />
          <span>Pipeline State: {isPlaying ? "Active" : "Idle"}</span>
        </div>
      </div>

      {/* Target Decision Preview Input */}
      <div className="glass-panel p-5 border-border-dark/50 mb-8">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-widest block mb-2 font-mono">Simulated Decision Request</label>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={decisionInput}
            onChange={(e) => setDecisionInput(e.target.value)}
            disabled={isPlaying}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#080B16] border border-border-dark text-xs text-white focus:outline-none focus:border-primary/50 disabled:opacity-60 transition"
          />
          <Button
            variant="primary"
            onClick={runSimulation}
            disabled={isPlaying}
            size="sm"
            className="text-xs py-2 px-5 shrink-0"
          >
            Launch Team
          </Button>
        </div>
      </div>

      {/* Graphical Flow Visualizer */}
      <div className="relative mb-12">
        <div className="absolute inset-y-1/2 left-4 right-4 h-0.5 bg-border-dark/60 -z-10 hidden lg:block" />
        
        {/* Agent Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
          <AgentCard
            agentKey="planner"
            name="Planner Agent"
            description="Maps the analytical strategy and determines execution pathways."
            status={agentStates.planner.status}
            logs={agentStates.planner.logs}
            streamContent={agentStates.planner.stream}
            icon={Compass}
          />
          
          <AgentCard
            agentKey="memory"
            name="Memory Agent"
            description="Retrieves startup context and target metrics from SQLite database."
            status={agentStates.memory.status}
            logs={agentStates.memory.logs}
            streamContent={agentStates.memory.stream}
            icon={Database}
          />
          
          <AgentCard
            agentKey="decision"
            name="Decision Coach"
            description="Identifies core tradeoffs, structures alternatives, and evaluates variables."
            status={agentStates.decision.status}
            logs={agentStates.decision.logs}
            streamContent={agentStates.decision.stream}
            icon={BrainCircuit}
          />

          <AgentCard
            agentKey="devil"
            name="Devil's Advocate"
            description="Exposes confirmation bias, warns of worst-case scenarios, and details risks."
            status={agentStates.devil.status}
            logs={agentStates.devil.logs}
            streamContent={agentStates.devil.stream}
            icon={AlertTriangle}
          />

          <AgentCard
            agentKey="growth"
            name="Growth Coach"
            description="Validates market scale, CAC/LTV ratios, and growth metrics."
            status={agentStates.growth.status}
            logs={agentStates.growth.logs}
            streamContent={agentStates.growth.stream}
            icon={TrendingUp}
          />

          <AgentCard
            agentKey="coordinator"
            name="Coordinator"
            description="Synthesizes consensus recommendation and outputs decision journal."
            status={agentStates.coordinator.status}
            logs={agentStates.coordinator.logs}
            streamContent={agentStates.coordinator.stream}
            icon={Users}
          />
        </div>
      </div>
    </div>
  );
}
