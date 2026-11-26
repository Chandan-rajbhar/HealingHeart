import React from 'react';

export default function BookingFooter({
  serviceName,
  dateFormatted,
  time,
  price,
  isReady,
  onConfirm,
}) {
  const summaryParts = [];
  if (serviceName) summaryParts.push(serviceName);
  if (dateFormatted) summaryParts.push(dateFormatted);
  if (time) summaryParts.push(time);

  const summary = summaryParts.join(' · ');

  return (
    <footer
      className="w-full bg-white border-t border-[#F0EDFC] px-5 pt-3 z-30 shrink-0 shadow-[0_-8px_24px_rgba(109,91,255,0.06)]"
      style={{ paddingBottom: 'calc(14px + env(safe-area-inset-bottom, 0px))' }}
    >
      {/* Summary Row */}
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-[#7C7A99] font-medium truncate flex-1">
          {summary || 'Select a time slot to continue'}
        </span>
        <span className="text-sm font-extrabold text-[#6D5BFF] shrink-0">
          {price}
        </span>
      </div>

      {/* Confirm Booking Button */}
      <button
        type="button"
        disabled={!isReady}
        onClick={onConfirm}
        className={`w-full h-12 rounded-[14px] mt-2.5 flex items-center justify-center text-sm font-bold transition-all ${
          isReady
            ? 'bg-gradient-to-r from-[#6D5BFF] to-[#8B7BFF] text-white shadow-md shadow-[#6D5BFF]/25 active:scale-98 cursor-pointer'
            : 'bg-[#E5E1F2] text-[#9D9BB6] cursor-not-allowed'
        }`}
      >
        Confirm Booking
      </button>
    </footer>
  );
}
