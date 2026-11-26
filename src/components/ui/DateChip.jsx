import React from 'react';

export default function DateChip({
  day,
  date,
  isSelected,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center justify-center min-w-[56px] py-2 px-1 rounded-2xl border transition-all cursor-pointer select-none ${
        isSelected
          ? 'bg-[#6D5BFF] text-white border-[#6D5BFF] shadow-md shadow-[#6D5BFF]/20'
          : 'bg-[#F9F8FF] text-[#1E1B3A] border-[#EAE6F8] hover:bg-[#F2EEFF]'
      }`}
    >
      <span className="text-[10px] font-medium opacity-80">{day}</span>
      <span className="text-sm font-extrabold mt-0.5">{date}</span>
    </button>
  );
}
