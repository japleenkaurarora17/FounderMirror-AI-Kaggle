import React from 'react';
import { Search, X } from 'lucide-react';

export default function SearchBar({
  value,
  onChange,
  onClear,
  placeholder = "Search...",
  className = ""
}) {
  return (
    <div className={`relative w-full max-w-md ${className}`}>
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
        <Search size={16} />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full pl-10 pr-10 py-2 rounded-xl bg-card-dark/40 border border-border-dark/60 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/80 focus:ring-1 focus:ring-primary/30 transition-all duration-200"
      />
      {value && onClear && (
        <button
          onClick={onClear}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-white"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
