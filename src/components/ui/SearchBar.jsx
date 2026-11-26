import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

export default function SearchBar({
  value = '',
  onChange,
  placeholder = 'Search services, therapists, or workshops',
  onFilterClick,
  className = '',
}) {
  return (
    <div className={`relative flex items-center w-full ${className}`}>
      <div className="absolute left-4 pointer-events-none text-[#7C7A99]">
        <Search size={18} strokeWidth={2.2} />
      </div>

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full h-12 pl-11 pr-12 text-sm bg-white border border-[#EAE6F8] rounded-2xl text-[#1E1B3A] placeholder-[#9D9BB6] shadow-[0_4px_16px_rgba(109,91,255,0.04)] focus:outline-none focus:border-[#6D5BFF] focus:ring-2 focus:ring-[#6D5BFF]/15 transition-all"
      />

      <button
        type="button"
        onClick={onFilterClick}
        aria-label="Filter options"
        className="absolute right-3.5 p-1.5 text-[#1E1B3A] hover:text-[#6D5BFF] hover:bg-[#F2EEFF] rounded-xl transition-colors cursor-pointer"
      >
        <SlidersHorizontal size={17} strokeWidth={2} />
      </button>
    </div>
  );
}
