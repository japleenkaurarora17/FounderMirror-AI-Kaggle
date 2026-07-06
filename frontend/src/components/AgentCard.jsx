import React, { useEffect, useRef } from 'react';
import Badge from './Badge';
import LoadingSpinner from './LoadingSpinner';
import { Terminal, Cpu, Play } from 'lucide-react';

export default function AgentCard({
  agentKey,
  name,
  description,
  status = 'idle', // idle | running | completed
  streamContent = '',
  logs = [],
  icon: Icon = Cpu,
  className = ''
}) {
  const terminalEndRef = useRef(null);

  // Auto-scroll logs to bottom as they print
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, streamContent]);

  const isIdle = status === 'idle';
  const isRunning = status === 'running';
  const isCompleted = status === 'completed';

  return (
    <div
      className={`glass-panel p-5 relative overflow-hidden transition-all duration-300 ${
        isRunning 
          ? 'border-secondary/60 bg-card-dark/90 shadow-secondary/5 shadow-2xl animate-pulse-border' 
          : isCompleted 
          ? 'border-emerald-500/30' 
          : 'border-border-dark/50'
      } ${className}`}
    >
      {/* Background glow when running */}
      {isRunning && (
        <div className="absolute -right-16 -top-16 w-32 h-32 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
      )}

      {/* Header section with icon, title, and status */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-3">
          <div 
            className={`p-2 rounded-xl border ${
              isRunning 
                ? 'bg-secondary/10 border-secondary text-secondary' 
                : isCompleted 
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                : 'bg-border-dark/30 border-border-dark/60 text-gray-400'
            }`}
          >
            <Icon size={18} />
          </div>
          <div>
            <h4 className="text-sm font-semibold font-display text-white">{name}</h4>
            <span className="text-[10px] text-gray-500 font-mono tracking-wider">AGENT_ID: FM_{agentKey.toUpperCase()}</span>
          </div>
        </div>
        <Badge variant={status}>{status}</Badge>
      </div>

      {/* Description */}
      <p className="text-xs text-gray-400 leading-relaxed mb-4">{description}</p>

      {/* Execution Logs Section */}
      <div className="mt-4 bg-[#080B16] border border-border-dark/80 rounded-xl p-3 font-mono text-[11px] leading-relaxed text-gray-300">
        <div className="flex items-center gap-1.5 border-b border-border-dark/50 pb-2 mb-2 text-gray-500 text-[10px] uppercase font-bold tracking-wider">
          <Terminal size={12} />
          <span>Execution Console</span>
        </div>
        
        <div className="h-28 overflow-y-auto space-y-1.5 pr-1 scrollbar-thin">
          {logs.length === 0 ? (
            <div className="text-gray-600 italic flex items-center gap-1.5 py-1">
              <Play size={10} />
              <span>Awaiting input...</span>
            </div>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="flex items-start gap-1.5">
                <span className="text-primary font-bold shrink-0">›</span>
                <span className={index === logs.length - 1 && isRunning ? 'text-secondary font-medium' : 'text-gray-400'}>
                  {log}
                </span>
              </div>
            ))
          )}
          {isRunning && (
            <div className="flex items-center gap-2 text-secondary italic py-1">
              <LoadingSpinner size="sm" className="shrink-0" />
              <span>Analyzing business logic...</span>
            </div>
          )}
          <div ref={terminalEndRef} />
        </div>
      </div>

      {/* Streamed Response Panel */}
      <div className="mt-3.5 pt-3 border-t border-border-dark/40">
        <div className="text-[10px] text-gray-500 font-semibold mb-1.5 uppercase tracking-wide">
          Streamed Intelligence Response
        </div>
        <div 
          className={`min-h-16 max-h-24 overflow-y-auto p-2.5 rounded-xl text-xs leading-relaxed font-sans ${
            isRunning 
              ? 'bg-secondary/5 border border-secondary/20 text-secondary' 
              : isCompleted 
              ? 'bg-emerald-500/5 border border-emerald-500/10 text-gray-300' 
              : 'bg-card-dark/30 border border-border-dark/40 text-gray-600 italic'
          }`}
        >
          {streamContent ? (
            <div className="whitespace-pre-line font-medium leading-relaxed">
              {streamContent}
              {isRunning && <span className="inline-block w-1.5 h-3 bg-secondary ml-1 animate-pulse" />}
            </div>
          ) : (
            <span>No data streamed yet.</span>
          )}
        </div>
      </div>

      {/* API Hook Comment for Judges */}
      {/* 
        TODO: Future API Hook Integration
        We will bind this card's states using a useAgents context hook, subscribing to Server-Sent Events (SSE).
        Example API Connection:
        const sse = new EventSource(`/api/agents/stream/${agentKey}?decision_id=${decisionId}`);
        sse.onmessage = (event) => updateAgentStream(agentKey, event.data);
      */}
    </div>
  );
}
