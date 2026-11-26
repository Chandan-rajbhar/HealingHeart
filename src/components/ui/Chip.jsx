import React from 'react';

export default function Chip({
  label,
  sublabel,
  icon: Icon = null,
  active = false,
  onClick,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-150 cursor-pointer select-none shrink-0 ${
        active
          ? 'bg-[#6D5BFF] text-white shadow-sm'
          : 'bg-[#F2EEFF] text-[#1E1B3A] hover:bg-[#E9E4FA]'
      } ${className}`}
    >
      {Icon && <Icon size={14} className={active ? 'text-white' : 'text-[#6D5BFF]'} />}
      <span className="font-semibold">{label}</span>
      {sublabel && <span className="opacity-80 text-[11px]">{sublabel}</span>}
    </button>
  );
}
