import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import Button from './Button';

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md'
}) {
  // Prevent body scrolling when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-xl',
    lg: 'max-w-3xl'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#060810]/70 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Content wrapper */}
      <div className={`relative w-full ${sizes[size]} bg-card-dark border border-border-dark shadow-2xl rounded-2xl overflow-hidden z-10 animate-fade-in`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border-dark/60">
          <h3 className="text-base font-bold font-display text-white">{title}</h3>
          <button 
            onClick={onClose} 
            className="p-1.5 text-gray-400 hover:text-white rounded-xl hover:bg-card-dark transition"
          >
            <X size={16} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="flex items-center justify-end gap-3 px-6 py-4 bg-[#080B15] border-t border-border-dark/60">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
