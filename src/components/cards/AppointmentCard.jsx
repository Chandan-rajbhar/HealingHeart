import React from 'react';
import { Calendar, Clock, ChevronRight } from 'lucide-react';
import Avatar from '../ui/Avatar';

export default function AppointmentCard({
  title,
  withWhom,
  date,
  time,
  avatar,
  onClick,
  className = '',
}) {
  return (
    <div
      onClick={onClick}
      className={`w-full bg-white rounded-2xl p-3.5 border border-[#F1EEFA] shadow-[0_4px_16px_rgba(109,91,255,0.05)] hover:shadow-[0_8px_24px_rgba(109,91,255,0.1)] transition-all duration-200 cursor-pointer active:scale-[0.99] flex items-center justify-between gap-3 ${className}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <Avatar src={avatar} alt={withWhom} size="md" />

        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-bold text-[#1E1B3A] tracking-tight truncate">
            {title}
          </h4>
          <p className="text-[11px] text-[#7C7A99] font-medium truncate mb-1">
            {withWhom}
          </p>

          <div className="flex flex-col gap-0.5 text-[10px] text-[#7C7A99]">
            <div className="flex items-center gap-1.5 truncate">
              <Calendar size={11} className="text-[#6D5BFF] shrink-0" />
              <span className="truncate">{date}</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <Clock size={11} className="text-[#6D5BFF] shrink-0" />
              <span className="truncate">{time}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-[#7C7A99] hover:text-[#6D5BFF] transition-colors shrink-0">
        <ChevronRight size={18} strokeWidth={2} />
      </div>
    </div>
  );
}
