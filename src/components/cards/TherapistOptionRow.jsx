import React from 'react';
import { Check } from 'lucide-react';
import Avatar from '../ui/Avatar';

export default function TherapistOptionRow({
  name,
  role,
  avatar,
  isSelected,
  onClick,
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-3 p-3 rounded-2xl border transition-all cursor-pointer text-left w-full ${
        isSelected
          ? 'border-[#6D5BFF] bg-[#F5F2FF] shadow-xs ring-1 ring-[#6D5BFF]'
          : 'border-[#EAE6F8] bg-white hover:border-[#D8D2F8] shadow-xs'
      }`}
    >
      <Avatar src={avatar} alt={name} size="md" />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold text-[#1E1B3A] truncate">
          {name}
        </p>
        <p className="text-[11px] text-[#7C7A99] truncate mt-0.5">
          {role}
        </p>
      </div>
      <div
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
          isSelected
            ? 'bg-[#6D5BFF] text-white'
            : 'border border-[#D5CEF8] bg-white'
        }`}
      >
        {isSelected && <Check size={12} strokeWidth={3} />}
      </div>
    </button>
  );
}
