import React from 'react';
import { Crown, Droplet, Heart, Apple, Sparkles, Sun, Shield, Award } from 'lucide-react';

const iconMap = {
  Crown,
  Droplet,
  Heart,
  Apple,
  Sparkles,
  Sun,
  Shield,
  Award,
};

export default function AchievementCard({
  title,
  subtitle,
  iconName = 'Award',
  bgColor = '#EAF8F0',
  iconColor = '#16A34A',
  textColor = '#15803D',
  className = '',
  onClick,
}) {
  const IconComponent = iconMap[iconName] || Award;

  return (
    <div
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-2.5 rounded-2xl w-full min-w-[70px] transition-transform duration-150 cursor-pointer select-none active:scale-95 ${className}`}
      style={{ backgroundColor: bgColor }}
    >
      <div
        className="w-8 h-8 rounded-xl flex items-center justify-center mb-1.5"
        style={{ color: iconColor }}
      >
        <IconComponent size={18} strokeWidth={2.4} />
      </div>
      <span
        className="text-[10px] font-bold text-center leading-tight tracking-tight line-clamp-1 w-full"
        style={{ color: textColor }}
      >
        {title}
      </span>
      {subtitle && (
        <span
          className="text-[9px] font-semibold text-center leading-tight tracking-tight opacity-90 line-clamp-1 w-full"
          style={{ color: textColor }}
        >
          {subtitle}
        </span>
      )}
    </div>
  );
}
