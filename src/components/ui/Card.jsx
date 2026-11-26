import React from 'react';

const elevationClasses = {
  flat: 'bg-white border border-[#F0EDFC]',
  card: 'bg-white shadow-[0_8px_24px_rgba(109,91,255,0.07)] border border-[#F3F0FC]',
  elevated: 'bg-white shadow-[0_12px_32px_rgba(109,91,255,0.12)] border border-[#EBE7FA]',
  soft: 'bg-[#F9F8FF] border border-[#ECE8FB]',
  purple: 'bg-gradient-to-br from-[#6D5BFF] to-[#8B7BFF] text-white',
};

const roundedClasses = {
  lg: 'rounded-2xl',
  xl: 'rounded-[20px]',
  '2xl': 'rounded-3xl',
  '3xl': 'rounded-[28px]',
};

export default function Card({
  children,
  elevation = 'card',
  rounded = '2xl',
  padding = 'p-4',
  className = '',
  onClick,
  ...props
}) {
  return (
    <div
      onClick={onClick}
      className={`relative transition-all duration-200 ${elevationClasses[elevation] || elevationClasses.card} ${
        roundedClasses[rounded] || roundedClasses['2xl']
      } ${padding} ${onClick ? 'cursor-pointer active:scale-[0.99]' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
