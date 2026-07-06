import React from 'react';
import Button from './Button';

export default function EmptyState({
  title,
  description,
  icon: Icon,
  actionText,
  onAction,
  className = ''
}) {
  return (
    <div className={`flex flex-col items-center justify-center text-center p-8 border border-dashed border-border-dark/60 rounded-2xl bg-card-dark/20 ${className}`}>
      {Icon && (
        <div className="p-3 bg-card-dark/80 rounded-2xl border border-border-dark text-primary mb-4">
          <Icon size={24} />
        </div>
      )}
      <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
      <p className="text-sm text-gray-400 max-w-sm mb-5 leading-relaxed">{description}</p>
      {actionText && onAction && (
        <Button onClick={onAction} variant="outline" size="sm">
          {actionText}
        </Button>
      )}
    </div>
  );
}
