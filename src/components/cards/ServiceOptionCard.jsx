import React from 'react';

export default function ServiceOptionCard({
  title,
  duration,
  price,
  isSelected,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-3 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between h-[76px] ${
        isSelected
          ? 'border-[#6D5BFF] bg-[#F2EEFF] text-[#1E1B3A] shadow-xs ring-1 ring-[#6D5BFF]'
          : 'border-[#EAE6F8] bg-white text-[#7C7A99] hover:border-[#D5CEF8] shadow-xs'
      }`}
    >
      {/* Row 1: Title (13px bold, can wrap to 2 lines, never truncated badly) */}
      <span className="text-[13px] font-bold text-[#1E1B3A] leading-tight line-clamp-2">
        {title}
      </span>

      {/* Row 2: Duration (11px muted) on left, Price (13px bold purple) on right */}
      <div className="flex items-center justify-between w-full mt-1">
        <span className="text-[11px] text-[#7C7A99] font-medium leading-none">
          {duration}
        </span>
        <span className="text-[13px] font-bold text-[#6D5BFF] leading-none">
          {price}
        </span>
      </div>
    </button>
  );
}
