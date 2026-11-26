import React from 'react';
import { CalendarCheck, Flame, Moon, Heart, Smile, Activity } from 'lucide-react';
import ProgressBar from '../ui/ProgressBar';

const iconMap = {
  CalendarCheck,
  Flame,
  Moon,
  Heart,
  Smile,
  Activity,
};

export default function MetricCard({
  title,
  current,
  subtitle,
  percentage = 50,
  iconName = 'Heart',
  iconColor = '#6D5BFF',
  iconBg = '#F0EDFF',
  barColor = 'from-[#6D5BFF] to-[#8B7BFF]',
  className = '',
}) {
  const IconComponent = iconMap[iconName] || Activity;

  return (
    <div
      className={`bg-white rounded-2xl p-3 border border-[#F1EEFA] shadow-[0_4px_16px_rgba(109,91,255,0.04)] flex flex-col justify-between gap-2.5 w-full ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          <IconComponent size={16} strokeWidth={2.4} />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-medium text-[#7C7A99] truncate">
            {title}
          </p>
          <p className="text-sm font-extrabold text-[#1E1B3A] tracking-tight truncate leading-tight mt-0.5">
            {current}
          </p>
          {subtitle && (
            <p className="text-[9px] text-[#9D9BB6] truncate mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Progress Bar at bottom */}
      <ProgressBar
        percentage={percentage}
        height="h-1.5"
        barGradient={`bg-gradient-to-r ${barColor}`}
      />
    </div>
  );
}
