import React from 'react';
import { Wind, ShieldCheck, BookOpen, Sparkles, ArrowUpRight } from 'lucide-react';

const iconMap = {
  Wind,
  ShieldCheck,
  BookOpen,
  Sparkles,
};

export default function ToolTile({
  title,
  duration,
  iconName = 'Sparkles',
  bgColor = '#F5ECFF',
  iconColor = '#8B5CF6',
  onClick,
  className = '',
}) {
  const IconComponent = iconMap[iconName] || Sparkles;

  return (
    <div
      onClick={onClick}
      className={`relative p-3 rounded-2xl border border-[#F1EEFA] bg-white shadow-[0_4px_16px_rgba(109,91,255,0.05)] hover:shadow-[0_8px_24px_rgba(109,91,255,0.1)] transition-all duration-150 cursor-pointer select-none active:scale-[0.97] flex flex-col justify-between h-[106px] group ${className}`}
    >
      {/* Top row: Colored icon square & small arrow in corner */}
      <div className="flex items-start justify-between w-full">
        <div
          className="w-8.5 h-8.5 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
          style={{ backgroundColor: bgColor, color: iconColor }}
        >
          <IconComponent size={17} strokeWidth={2.4} />
        </div>

        <div className="w-5 h-5 rounded-full bg-[#F5F3FF] text-[#7C7A99] group-hover:text-[#6D5BFF] group-hover:bg-[#EAE4FF] flex items-center justify-center transition-colors">
          <ArrowUpRight size={11} strokeWidth={2.5} />
        </div>
      </div>

      {/* Bottom details: Title & one-line duration */}
      <div className="min-w-0 mt-2">
        <h4 className="text-xs font-bold text-[#1E1B3A] tracking-tight truncate leading-tight">
          {title}
        </h4>
        <p className="text-[10px] text-[#7C7A99] font-medium truncate mt-0.5">
          {duration}
        </p>
      </div>
    </div>
  );
}
