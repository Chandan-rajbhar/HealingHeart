import React from 'react';
import { User, Users, Sparkles, Moon, Heart, Flame, Shield, BookOpen } from 'lucide-react';

const iconMap = {
  User,
  Users,
  Sparkles,
  Moon,
  Heart,
  Flame,
  Shield,
  BookOpen,
};

export default function IconTile({
  title,
  iconName = 'Heart',
  bgColor = '#F2EEFF',
  accentColor = '#6D5BFF',
  onClick,
  className = '',
}) {
  const IconComponent = iconMap[iconName] || Heart;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center justify-center px-1 py-2.5 rounded-2xl transition-all duration-200 cursor-pointer select-none active:scale-95 group w-full ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center mb-1 transition-transform group-hover:scale-105"
        style={{ color: accentColor }}
      >
        <IconComponent size={20} strokeWidth={2.2} />
      </div>
      <span className="text-[10px] font-bold text-[#1E1B3A] text-center tracking-tight leading-tight w-full">
        {title}
      </span>
    </button>
  );
}
