import React from 'react';

const variantClasses = {
  primary: 'bg-[#6D5BFF]/10 text-[#6D5BFF] border-[#6D5BFF]/20',
  success: 'bg-emerald-50 text-emerald-600 border-emerald-100',
  warning: 'bg-amber-50 text-amber-700 border-amber-100',
  danger: 'bg-rose-50 text-rose-600 border-rose-100',
  subtle: 'bg-slate-100 text-slate-600 border-slate-200',
  purple: 'bg-[#F2EEFF] text-[#6D5BFF] border-transparent font-medium',
};

export default function Badge({
  children,
  variant = 'primary',
  size = 'sm',
  className = '',
  icon: Icon = null,
}) {
  const sizeClass = size === 'xs' ? 'text-[10px] px-2 py-0.5' : 'text-xs px-2.5 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full border transition-all ${sizeClass} ${
        variantClasses[variant] || variantClasses.primary
      } ${className}`}
    >
      {Icon && <Icon size={12} className="shrink-0" />}
      <span>{children}</span>
    </span>
  );
}
