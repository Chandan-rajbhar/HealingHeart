import React from 'react';

export default function ProgressBar({
  percentage = 50,
  height = 'h-2',
  trackColor = 'bg-[#EDEAF8]',
  barGradient = 'bg-gradient-to-r from-[#6D5BFF] to-[#8B7BFF]',
  className = '',
}) {
  const clamped = Math.min(100, Math.max(0, percentage));

  return (
    <div className={`w-full overflow-hidden rounded-full ${trackColor} ${height} ${className}`}>
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${barGradient}`}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
