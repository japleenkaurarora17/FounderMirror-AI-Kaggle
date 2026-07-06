import React, { useState } from 'react';
import Badge from './Badge';
import { Calendar, ChevronDown, ChevronUp, AlertTriangle, ArrowRight } from 'lucide-react';

export default function DecisionCard({
  id,
  decision,
  pros = '',
  cons = '',
  risks = '',
  recommendation = '',
  created_at,
  tags = ['Strategic', 'Growth']
}) {
  const [isOpen, setIsOpen] = useState(false);

  const formattedDate = new Date(created_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className={`glass-panel border-border-dark/50 ${isOpen ? 'bg-card-dark/70 border-primary/20' : 'glass-panel-hover'}`}>
      <div 
        className="p-5 flex items-center justify-between cursor-pointer select-none"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex-1 pr-4">
          <div className="flex items-center gap-3 mb-2 flex-wrap">
            <span className="text-gray-500 font-mono text-[10px]">DEC_#{id}</span>
            <div className="flex items-center gap-1 text-[11px] text-gray-400">
              <Calendar size={12} />
              <span>{formattedDate}</span>
            </div>
            {tags.map((tag, idx) => (
              <Badge key={idx} variant="primary">{tag}</Badge>
            ))}
          </div>
          <h4 className="text-base font-semibold text-white leading-snug">{decision}</h4>
        </div>
        
        <div className="text-gray-400 p-1 hover:text-white shrink-0">
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </div>

      {isOpen && (
        <div className="px-5 pb-5 pt-3 border-t border-border-dark/30 animate-fade-in">
          {/* Analysis Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="bg-[#090D18] p-4 rounded-xl border border-emerald-500/10">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-2">Analyzed Pros</h5>
              <div className="text-xs text-gray-300 whitespace-pre-line leading-relaxed space-y-1">
                {pros || "No advantages analyzed."}
              </div>
            </div>

            <div className="bg-[#090D18] p-4 rounded-xl border border-rose-500/10">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-rose-400 mb-2">Analyzed Cons</h5>
              <div className="text-xs text-gray-300 whitespace-pre-line leading-relaxed space-y-1">
                {cons || "No disadvantages analyzed."}
              </div>
            </div>
          </div>

          {/* Risks warning card */}
          {risks && (
            <div className="bg-[#0F1424] border border-amber-500/20 p-4 rounded-xl flex items-start gap-3 mb-4">
              <AlertTriangle size={16} className="text-amber-400 mt-0.5 shrink-0" />
              <div>
                <h5 className="text-xs font-semibold uppercase tracking-wider text-amber-400">Devil's Advocate Warning & Risks</h5>
                <div className="text-xs text-gray-300 whitespace-pre-line leading-relaxed mt-1">{risks}</div>
              </div>
            </div>
          )}

          {/* Synthesised Recommendation */}
          {recommendation && (
            <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2 flex items-center gap-1.5">
                <ArrowRight size={14} />
                <span>Coordinator Consensus Recommendation</span>
              </h5>
              <p className="text-xs text-gray-300 leading-relaxed">{recommendation}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
