import React from 'react';

export default function Badge({
  children,
  variant = 'default',
  className = ''
}) {
  const styles = {
    default: 'bg-card-dark text-gray-300 border border-border-dark',
    primary: 'bg-primary/10 text-primary border border-primary/20',
    secondary: 'bg-secondary/15 text-secondary border border-secondary/20',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
    warning: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    danger: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
    
    // Agent status variants
    idle: 'bg-gray-500/10 text-gray-400 border border-gray-500/25',
    running: 'bg-secondary/20 text-secondary border border-secondary/40 animate-pulse',
    completed: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
  };

  const currentStyle = styles[variant.toLowerCase()] || styles.default;

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium tracking-wide ${currentStyle} ${className}`}>
      {variant.toLowerCase() === 'running' && (
        <span className="w-1.5 h-1.5 rounded-full bg-secondary mr-1.5 animate-ping" />
      )}
      {children}
    </span>
  );
}
