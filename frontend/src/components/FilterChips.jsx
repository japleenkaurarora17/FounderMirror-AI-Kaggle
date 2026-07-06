import React from 'react';

export default function FilterChips({
  options = [],
  selectedOption,
  onSelect,
  className = ""
}) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {options.map((option) => {
        const isSelected = selectedOption === option.value;
        return (
          <button
            key={option.value}
            onClick={() => onSelect(option.value)}
            className={`px-3 py-1 text-xs font-semibold rounded-full border transition-all duration-200 uppercase tracking-wider ${
              isSelected
                ? 'bg-primary/20 border-primary text-secondary'
                : 'bg-card-dark/40 border-border-dark text-gray-400 hover:text-white hover:border-gray-600'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
