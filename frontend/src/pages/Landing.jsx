import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  ArrowRight, 
  Terminal, 
  BrainCircuit, 
  Database, 
  AlertTriangle, 
  CheckCircle,
  Users,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import Button from '../components/Button';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-bg-dark text-white selection:bg-primary/20 selection:text-secondary flex flex-col">
      {/* Header */}
      <header className="h-20 border-b border-border-dark/30 bg-[#0B1020]/75 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8 max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white shadow-lg shadow-primary/20">
            FM
          </div>
          <div>
            <h1 className="text-sm font-bold font-display tracking-wider m-0 leading-none">FounderMirror</h1>
            <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">AI Co-founder</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" onClick={() => navigate('/dashboard')} size="sm">
            Sign In
          </Button>
          <Button variant="secondary" onClick={() => navigate('/dashboard')} size="sm">
            Launch Platform
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-24 pb-20 px-6 max-w-5xl mx-auto text-center flex-1 flex flex-col justify-center items-center">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none z-0" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-secondary mb-6 tracking-wide uppercase">
            <Sparkles size={14} className="animate-pulse" />
            <span>Kaggle Special Edition MVP</span>
          </div>
          
          <h2 className="text-4xl sm:text-6xl font-extrabold font-display leading-[1.1] tracking-tight max-w-4xl text-white">
            The AI Co-founder <br className="hidden sm:inline" />
            <span className="text-gradient-primary">That Thinks With You.</span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mt-6 leading-relaxed font-sans">
            FounderMirror AI is a collaborative multi-agent platform designed for solo founders. 
            Instead of interacting with a single generic chat assistant, you work with an executive team 
            of specialized agents—from the Devil's Advocate exposing risks, to the Growth Coach projecting scale. 
            Align your strategy, save to startup memory, and mirror your path to success.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10 w-full sm:w-auto">
            <Button 
              variant="primary" 
              onClick={() => navigate('/dashboard')} 
              size="lg"
              icon={ArrowRight}
              iconPosition="right"
            >
              Start Building
            </Button>
            <Button 
              variant="outline" 
              onClick={() => navigate('/workspace')} 
              size="lg"
              icon={Terminal}
            >
              Watch Agent Workspace Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Problem & Solution Grid */}
      <section className="py-20 px-6 max-w-7xl w-full mx-auto border-t border-border-dark/30 bg-[#090D18]/40 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest">The Solo Founder Dilemma</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white mt-2 mb-6">
              Why Building Alone Leads to Blindspots.
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Solo founders have to wear every hat. They act as CEO, CTO, CMO, and CFO. Because of this, it's easy to rush decisions, fall prey to cognitive biases, and fail to validate assumptions. Traditional AI chatbots only answer questions in isolation, failing to simulate a real board of advisors.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-gray-300"><span className="font-semibold text-white">Confirmation Bias:</span> Chatbots agree with whatever option you describe.</p>
              </div>
              <div className="flex gap-3">
                <AlertTriangle className="text-rose-500 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-gray-300"><span className="font-semibold text-white">Lack of Memory:</span> Standard assistants forget the customer segments or pricing models you chose yesterday.</p>
              </div>
            </div>
          </div>

          <div className="glass-panel p-8 border-primary/10 relative overflow-hidden bg-card-dark/40">
            <span className="text-xs font-semibold text-secondary uppercase tracking-widest">Our Solution</span>
            <h3 className="text-2xl font-bold font-display text-white mt-2 mb-6">
              A Virtual Boardroom for Solo Builders.
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              FounderMirror introduces an environment where six specialized AI agents debate your decision in real time. They reference a shared database representing your Startup Memory, guaranteeing all analysis is tailored to your business structure.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <CheckCircle className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-gray-300"><span className="font-semibold text-white">Collaborative Output:</span> The Coordinator synthesizes pros, cons, and risks from all agents into a unified strategic plan.</p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-gray-300"><span className="font-semibold text-white">Persistent Profile:</span> Agents read and save startup metrics directly from the central database schema.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it Works / The Agent Team */}
      <section className="py-20 px-6 max-w-7xl w-full mx-auto border-t border-border-dark/30">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-secondary uppercase tracking-widest">Collaborative Framework</span>
          <h3 className="text-3xl font-bold font-display mt-2 text-white">Meet Your Executive Co-Founding Team</h3>
          <p className="text-sm text-gray-400 max-w-xl mx-auto mt-4 leading-relaxed">
            Six specialized agents work in a predefined execution sequence to evaluate trade-offs and build recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Planner Agent", desc: "Maps the analytical strategy and delegates tasks depending on the decision complexity.", icon: BrainCircuit, color: "text-[#6D5DFB]" },
            { title: "Memory Agent", desc: "Injects startup context (goals, audience, products, core challenges) into the conversation graph.", icon: Database, color: "text-amber-400" },
            { title: "Decision Coach", desc: "Identifies core trade-offs, structures analytical matrices, and evaluates strategic alternatives.", icon: Sparkles, color: "text-secondary" },
            { title: "Devil's Advocate", desc: "Exposes cognitive biases, evaluates worst-case risk factors, and critiques underlying assumptions.", icon: AlertTriangle, color: "text-rose-500" },
            { title: "Growth Coach", desc: "Validates target market growth loops, CAC implications, virality factors, and scaling pathways.", icon: TrendingUp, color: "text-emerald-400" },
            { title: "Coordinator Agent", desc: "Synthesizes agent logs, extracts consensus metrics, and outputs the final recommendation.", icon: Users, color: "text-purple-400" }
          ].map((agent, index) => (
            <div key={index} className="glass-panel glass-panel-hover p-6 border-border-dark/40 bg-card-dark/30">
              <div className={`p-3 bg-border-dark/20 rounded-xl border border-border-dark/50 w-fit ${agent.color} mb-4`}>
                <agent.icon size={20} />
              </div>
              <h4 className="text-base font-bold font-display text-white mb-2">{agent.title}</h4>
              <p className="text-xs text-gray-400 leading-relaxed">{agent.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials grid placeholder */}
      <section className="py-20 px-6 max-w-7xl w-full mx-auto border-t border-border-dark/30 bg-[#090D18]/20">
        <div className="text-center mb-16">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">Proof of Value</span>
          <h3 className="text-3xl font-bold font-display mt-2 text-white">Loved by Solo Builders Worldwide</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { quote: "FounderMirror feels like having a Board of Directors as a solo hacker. The Devil's Advocate agent saved me from wasting 2 months building a feature nobody wanted.", author: "Alex Rivers", role: "Founder, APIKit" },
            { quote: "The Startup Memory module ensures the AI actually understands my business, rather than me pasting context over and over again in ChatGPT.", author: "Sarah Jenkins", role: "Founder, PeakDesign" },
            { quote: "Our weekly dashboard metrics became crystal clear once the Coordinator began synthesizing growth loops. An absolute game-changer for B2B founders.", author: "Li Wei", role: "CEO, ShipSimple" }
          ].map((t, idx) => (
            <div key={idx} className="glass-panel p-6 border-border-dark/30 bg-card-dark/10 flex flex-col justify-between">
              <p className="text-xs text-gray-300 italic leading-relaxed mb-6">"{t.quote}"</p>
              <div>
                <h5 className="text-xs font-bold text-white leading-none">{t.author}</h5>
                <span className="text-[10px] text-gray-500 mt-1 block">{t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-border-dark/30 bg-[#060810] py-10 px-8 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-white text-[10px]">
              FM
            </div>
            <span className="font-semibold text-white">FounderMirror AI</span>
          </div>
          <p>© 2026 FounderMirror AI. Crafted for the Kaggle SaaS Challenge. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
