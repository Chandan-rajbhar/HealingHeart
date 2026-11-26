import React from 'react';

export default function TimeChip({
  time,
  isSelected,
  isDisabled,
  onClick,
}) {
  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onClick}
      className={`py-2.5 px-2 text-xs font-semibold rounded-xl border text-center transition-all ${
        isDisabled
          ? 'bg-[#F3F1F8] text-[#A5A3BA] border-[#E5E1F0] cursor-not-allowed opacity-60 line-through'
          : isSelected
          ? 'bg-[#6D5BFF] text-white border-[#6D5BFF] shadow-sm shadow-[#6D5BFF]/20 cursor-pointer'
          : 'bg-white text-[#1E1B3A] border-[#EAE6F8] hover:border-[#6D5BFF]/40 hover:bg-[#F9F8FF] cursor-pointer'
      }`}
    >
      {time}
    </button>
  );
}
