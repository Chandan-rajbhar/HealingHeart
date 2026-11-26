import React, { useState } from 'react';
import { Play, Check } from 'lucide-react';

export default function PlanItem({
  title,
  subtitle,
  time,
  duration,
  status = 'pending', // 'play' | 'completed' | 'pending'
  image,
  progress = null,
  onAction,
  className = '',
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      onClick={onAction}
      className={`w-full bg-white rounded-2xl p-2.5 border border-[#F1EEFA] shadow-[0_2px_12px_rgba(109,91,255,0.04)] flex items-center justify-between gap-3 transition-all duration-150 active:scale-[0.99] cursor-pointer ${className}`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {/* Left Thumbnail (Rounded rectangle) */}
        <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-gradient-to-br from-[#ECE8FF] to-[#DFD7FF] relative">
          {!imageError && image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-[#6D5BFF]/10 to-[#9E86FF]/20 text-xs font-bold text-[#6D5BFF]">
              {title?.slice(0, 2)}
            </div>
          )}
        </div>

        {/* Center Details */}
        <div className="min-w-0 flex-1">
          <h4 className="text-xs font-bold text-[#1E1B3A] tracking-tight truncate">
            {title}
          </h4>
          <p className="text-[11px] text-[#7C7A99] font-medium truncate mt-0.5">
            {subtitle || (duration ? `${time} • ${duration}` : time)}
          </p>

          {/* Optional progress track if specified (like water glasses in reference) */}
          {progress && (
            <div className="w-24 h-1 bg-[#ECE9F8] rounded-full overflow-hidden mt-1.5">
              <div className="w-3/8 h-full bg-[#6D5BFF] rounded-full" />
            </div>
          )}
        </div>
      </div>

      {/* Right Action / Status Indicator */}
      <div className="shrink-0 flex items-center justify-center">
        {status === 'play' && (
          <div className="w-8 h-8 rounded-full bg-[#6D5BFF] text-white flex items-center justify-center shadow-[0_2px_8px_rgba(109,91,255,0.35)] transition-transform active:scale-90">
            <Play size={13} fill="currentColor" className="ml-0.5" />
          </div>
        )}

        {status === 'completed' && (
          <div className="w-8 h-8 rounded-full bg-[#6D5BFF] text-white flex items-center justify-center shadow-[0_2px_8px_rgba(109,91,255,0.35)]">
            <Check size={14} strokeWidth={2.8} />
          </div>
        )}

        {status === 'pending' && (
          <div className="w-7 h-7 rounded-full border-2 border-[#D8D4EE] bg-transparent hover:border-[#6D5BFF] transition-colors" />
        )}
      </div>
    </div>
  );
}
