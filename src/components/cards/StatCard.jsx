import React from 'react';
import { Flame, CheckCircle2, Award, Calendar, Heart } from 'lucide-react';

const iconMap = {
  Flame,
  CheckCircle2,
  Award,
  Calendar,
  Heart,
};

export default function StatCard({
  value,
  label,
  iconName = 'Flame',
  iconColor = '#6D5BFF',
  bgColor = '#F2EEFF',
  className = '',
}) {
  const IconComponent = iconMap[iconName] || Award;

  return (
    <div
      className={`flex flex-col items-center justify-center p-3 bg-white rounded-2xl border border-[#F1EEFA] shadow-[0_4px_16px_rgba(109,91,255,0.04)] w-full text-center ${className}`}
    >
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center mb-1.5"
        style={{ backgroundColor: bgColor, color: iconColor }}
      >
        <IconComponent size={16} strokeWidth={2.4} />
      </div>
      <span className="text-base font-extrabold text-[#1E1B3A] tracking-tight">
        {value}
      </span>
      <span className="text-[10px] text-[#7C7A99] font-medium tracking-tight mt-0.5 truncate w-full">
        {label}
      </span>
    </div>
  );
}
