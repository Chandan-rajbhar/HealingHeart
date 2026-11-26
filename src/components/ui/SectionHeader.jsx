import React from 'react';

export default function SectionHeader({
  title,
  actionText = 'See All',
  onActionClick,
  className = '',
}) {
  return (
    <div className={`flex items-center justify-between w-full mb-3 px-0.5 ${className}`}>
      <h3 className="text-base font-bold text-[#1E1B3A] tracking-tight">{title}</h3>
      {actionText && (
        <button
          type="button"
          onClick={onActionClick}
          className="text-xs font-semibold text-[#6D5BFF] hover:text-[#5844E3] transition-colors cursor-pointer select-none py-1 px-1 -mr-1"
        >
          {actionText}
        </button>
      )}
    </div>
  );
}
