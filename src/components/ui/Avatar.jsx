import React, { useState } from 'react';
import { Pencil } from 'lucide-react';

const sizeMap = {
  xs: 'w-7 h-7 text-xs',
  sm: 'w-9 h-9 text-xs',
  md: 'w-11 h-11 text-sm',
  lg: 'w-14 h-14 text-base',
  xl: 'w-24 h-24 text-xl',
};

export default function Avatar({
  src,
  alt = 'Avatar',
  size = 'md',
  editBadge = false,
  status = null,
  border = false,
  className = '',
  onClick,
}) {
  const [hasError, setHasError] = useState(false);
  const initials = alt ? alt.slice(0, 2).toUpperCase() : 'HH';

  return (
    <div
      className={`relative inline-block select-none shrink-0 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      <div
        className={`${sizeMap[size] || sizeMap.md} rounded-full overflow-hidden ${
          border ? 'ring-4 ring-white shadow-md' : ''
        } relative bg-gradient-to-tr from-[#6D5BFF]/20 to-[#9E86FF]/20 flex items-center justify-center`}
      >
        {!hasError && src ? (
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover"
            onError={() => setHasError(true)}
            loading="lazy"
          />
        ) : (
          <span className="font-semibold text-[#6D5BFF] flex items-center justify-center w-full h-full bg-gradient-to-br from-[#ECE8FF] to-[#D5CBFF]">
            {initials}
          </span>
        )}
      </div>

      {/* Online indicator */}
      {status === 'online' && (
        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full" />
      )}

      {/* Profile Edit Badge */}
      {editBadge && (
        <button
          type="button"
          aria-label="Edit photo"
          className="absolute -bottom-1 -right-1 w-7 h-7 bg-[#6D5BFF] hover:bg-[#5844E3] text-white rounded-full flex items-center justify-center border-2 border-white shadow-md transition-transform active:scale-95"
        >
          <Pencil size={12} strokeWidth={2.5} />
        </button>
      )}
    </div>
  );
}
