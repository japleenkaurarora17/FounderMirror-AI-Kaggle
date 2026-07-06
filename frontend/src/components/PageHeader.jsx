import React from 'react';

export default function PageHeader({
  title,
  subtitle,
  actions,
  className = ''
}) {
  return (
    <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 ${className}`}>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight m-0 mb-1.5">{title}</h1>
        {subtitle && <p className="text-sm text-gray-400 max-w-2xl leading-relaxed">{subtitle}</p>}
      </div>
      {actions && (
        <div className="flex items-center gap-3 shrink-0">
          {actions}
        </div>
      )}
    </div>
  );
}
