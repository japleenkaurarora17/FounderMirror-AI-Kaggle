import React from 'react';
import LoadingSpinner from './LoadingSpinner';

export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  className = '',
  icon: Icon = null,
  iconPosition = 'left',
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-dark active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-primary hover:bg-primary/95 text-white shadow-lg shadow-primary/20 focus:ring-primary',
    secondary: 'bg-secondary hover:bg-secondary/95 text-bg-dark font-semibold shadow-lg shadow-secondary/15 focus:ring-secondary',
    outline: 'border border-border-dark bg-transparent hover:bg-card-dark/40 text-gray-300 hover:text-white focus:ring-primary',
    ghost: 'bg-transparent hover:bg-card-dark/60 text-gray-400 hover:text-white focus:ring-primary',
    danger: 'bg-rose-600 hover:bg-rose-500 text-white focus:ring-rose-500'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-4 py-2 text-sm gap-2',
    lg: 'px-6 py-3 text-base gap-2.5'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading && <LoadingSpinner size="sm" />}
      {!loading && Icon && iconPosition === 'left' && <Icon size={16} className="shrink-0" />}
      <span>{children}</span>
      {!loading && Icon && iconPosition === 'right' && <Icon size={16} className="shrink-0" />}
    </button>
  );
}
