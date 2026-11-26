import React from 'react';

export default function SegmentedTabs({
  tabs = ['Week', 'Month', 'Year'],
  activeTab = 'Month',
  onTabChange,
  className = '',
}) {
  return (
    <div
      className={`flex items-center p-1 bg-[#ECE9F8] rounded-2xl w-full select-none ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab;
        return (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange && onTabChange(tab)}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all duration-200 cursor-pointer text-center ${
              isActive
                ? 'bg-[#6D5BFF] text-white shadow-[0_2px_8px_rgba(109,91,255,0.3)]'
                : 'text-[#7C7A99] hover:text-[#1E1B3A]'
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
