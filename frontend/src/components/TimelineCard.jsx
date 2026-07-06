import React from 'react';
import DecisionCard from './DecisionCard';

export default function TimelineCard({
  decisionData
}) {
  return (
    <div className="relative pl-8 md:pl-10 pb-6 group">
      {/* Timeline Node line */}
      <div className="absolute left-[11px] top-4 bottom-0 w-0.5 bg-border-dark group-last:bg-transparent" />
      
      {/* Timeline Dot Indicator */}
      <div className="absolute left-[3px] top-[14px] w-[18px] h-[18px] rounded-full border-2 border-primary bg-bg-dark flex items-center justify-center transition-all duration-300 group-hover:border-secondary shadow-lg">
        <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover:bg-secondary transition-colors" />
      </div>
      
      {/* Target card */}
      <div className="w-full">
        <DecisionCard {...decisionData} />
      </div>
    </div>
  );
}
