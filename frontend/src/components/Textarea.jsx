import React from 'react';

export default function Textarea({
  label,
  name,
  value,
  onChange,
  placeholder,
  error,
  rows = 4,
  required = false,
  className = '',
  ...props
}) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className={`px-4 py-2.5 rounded-xl bg-card-dark/50 border border-border-dark/60 text-white placeholder-gray-500 focus:outline-none focus:border-primary/80 focus:ring-1 focus:ring-primary/40 focus:bg-card-dark/80 transition-all duration-200 resize-none ${
          error ? 'border-rose-500/80 focus:ring-rose-500/30' : ''
        }`}
        {...props}
      />
      {error && <span className="text-xs text-rose-400 mt-0.5">{error}</span>}
    </div>
  );
}
