import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function ServiceCard({
  title,
  subtitle,
  image,
  price,
  duration,
  onSelect,
  className = '',
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div
      onClick={onSelect}
      className={`w-[145px] shrink-0 bg-white rounded-2xl p-2.5 border border-[#F1EEFA] shadow-[0_4px_16px_rgba(109,91,255,0.06)] hover:shadow-[0_8px_24px_rgba(109,91,255,0.12)] transition-all duration-200 cursor-pointer active:scale-[0.98] flex flex-col justify-between ${className}`}
    >
      <div>
        {/* Card Image */}
        <div className="w-full h-24 rounded-xl overflow-hidden bg-gradient-to-br from-[#ECE8FF] to-[#DFD7FF] relative mb-2">
          {!imageError && image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-[#6D5BFF]/15 to-[#8B7BFF]/25">
              <span className="text-xs font-semibold text-[#6D5BFF]">{title?.slice(0, 3)}</span>
            </div>
          )}
          {price && (
            <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 text-[9px] font-bold bg-white/90 backdrop-blur-sm text-[#6D5BFF] rounded-md shadow-xs">
              {price}
            </span>
          )}
        </div>

        {/* Title & Subtitle */}
        <h4 className="text-xs font-bold text-[#1E1B3A] tracking-tight leading-snug line-clamp-1">
          {title}
        </h4>
        <p className="text-[10px] text-[#7C7A99] mt-0.5 line-clamp-1">
          {subtitle}
        </p>
      </div>

      {/* Bottom Action Icon (purple circle with right arrow) */}
      <div className="flex items-center justify-end mt-2 pt-1">
        <div className="w-6 h-6 rounded-full bg-[#F2EEFF] hover:bg-[#6D5BFF] text-[#6D5BFF] hover:text-white flex items-center justify-center transition-colors">
          <ArrowRight size={12} strokeWidth={2.4} />
        </div>
      </div>
    </div>
  );
}
