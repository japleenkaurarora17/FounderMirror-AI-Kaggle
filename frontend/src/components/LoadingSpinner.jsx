import React from 'react';

export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-3',
    lg: 'w-12 h-12 border-4'
  };

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <div 
        className={`${sizes[size]} rounded-full border-t-primary border-r-secondary border-b-transparent border-l-transparent animate-spin`}
      />
    </div>
  );
}
