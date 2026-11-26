import React from 'react';
import { Wifi } from 'lucide-react';

export default function StatusBar({ isDarkText = true, className = '' }) {
  const textColor = isDarkText ? 'text-[#1E1B3A]' : 'text-white';

  return (
    <div
      className={`w-full h-7 px-5 pt-1.5 flex items-center justify-between select-none shrink-0 z-40 ${textColor} ${className}`}
    >
      {/* Time */}
      <span className="text-[12px] font-bold tracking-tight">9:41</span>

      {/* Signal, Wifi, Battery */}
      <div className="flex items-center gap-1.5">
        {/* Cellular Signal Icon */}
        <svg
          className="w-3.5 h-3"
          viewBox="0 0 17 12"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="0.5" y="8.5" width="2.5" height="3" rx="0.75" />
          <rect x="4.5" y="6" width="2.5" height="5.5" rx="0.75" />
          <rect x="8.5" y="3.5" width="2.5" height="8" rx="0.75" />
          <rect x="12.5" y="0.5" width="2.5" height="11" rx="0.75" />
        </svg>

        {/* Wifi Icon */}
        <Wifi size={13} strokeWidth={2.5} className="shrink-0" />

        {/* Battery Icon */}
        <div className="flex items-center gap-0.5">
          <div className="w-4.5 h-2.5 border-[1.5px] border-current rounded-[3px] p-[1px] flex items-center">
            <div className="h-full w-3 bg-current rounded-[1px]" />
          </div>
          <div className="w-[1px] h-1 bg-current rounded-r-xs" />
        </div>
      </div>
    </div>
  );
}
