import React from 'react';

export default function MetricCard({
  title,
  value,
  change,
  changeType = 'positive', // positive, negative, neutral
  icon: Icon,
  description,
  className = ''
}) {
  const isPositive = changeType === 'positive';
  const isNegative = changeType === 'negative';

  return (
    <div className={`glass-panel glass-panel-hover p-6 flex flex-col justify-between ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{title}</span>
          <h3 className="text-2xl font-bold font-display mt-2 text-white">{value}</h3>
        </div>
        {Icon && (
          <div className="p-2.5 bg-border-dark/30 rounded-xl border border-border-dark/60 text-secondary">
            <Icon size={18} />
          </div>
        )}
      </div>
      
      {(change || description) && (
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-border-dark/30 text-xs">
          {change && (
            <span 
              className={`font-semibold px-1.5 py-0.5 rounded ${
                isPositive ? 'bg-emerald-500/10 text-emerald-400' :
                isNegative ? 'bg-rose-500/10 text-rose-400' :
                'bg-gray-500/10 text-gray-400'
              }`}
            >
              {isPositive ? '+' : ''}{change}
            </span>
          )}
          {description && <span className="text-gray-500">{description}</span>}
        </div>
      )}
    </div>
  );
}
