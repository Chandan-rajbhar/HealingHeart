import React from 'react';
import { Check } from 'lucide-react';

export default function StepNode({
  title,
  status = 'upcoming', // 'completed' | 'current' | 'upcoming'
  stepNumber = 1,
  className = '',
}) {
  return (
    <div className={`flex flex-col items-center select-none shrink-0 ${className}`}>
      {/* Step Circle */}
      <div className="relative flex items-center justify-center">
        {status === 'completed' && (
          <div className="w-7 h-7 rounded-full bg-[#6D5BFF] text-white flex items-center justify-center shadow-xs">
            <Check size={14} strokeWidth={3} />
          </div>
        )}

        {status === 'current' && (
          <div className="w-7 h-7 rounded-full border-2 border-[#6D5BFF] bg-white flex items-center justify-center shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6D5BFF] animate-pulse" />
          </div>
        )}

        {status === 'upcoming' && (
          <div className="w-7 h-7 rounded-full border-2 border-[#D8D4EE] bg-white flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#D8D4EE]" />
          </div>
        )}
      </div>

      {/* Label under circle (11px) */}
      <span
        className={`text-[11px] mt-1.5 tracking-tight text-center ${
          status === 'current'
            ? 'font-bold text-[#6D5BFF]'
            : status === 'completed'
            ? 'font-semibold text-[#1E1B3A]'
            : 'font-medium text-[#9D9BB6]'
        }`}
      >
        {title}
      </span>
    </div>
  );
}
