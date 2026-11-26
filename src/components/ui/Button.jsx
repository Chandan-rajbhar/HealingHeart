import React from 'react';

const variantClasses = {
  primary:
    'bg-gradient-to-r from-[#6D5BFF] to-[#8B7BFF] text-white hover:opacity-95 shadow-md shadow-[#6D5BFF]/25 active:scale-[0.98]',
  secondary:
    'bg-[#F2EEFF] text-[#6D5BFF] hover:bg-[#E9E3FF] active:scale-[0.98]',
  outline:
    'border border-[#E2DEFA] text-[#1E1B3A] hover:bg-slate-50 active:scale-[0.98]',
  ghost:
    'text-[#7C7A99] hover:text-[#1E1B3A] hover:bg-slate-100/60 active:scale-[0.98]',
  icon:
    'p-2 rounded-full text-[#1E1B3A] hover:bg-[#F2EEFF] hover:text-[#6D5BFF] active:scale-95',
  circleAction:
    'w-8 h-8 rounded-full bg-[#6D5BFF] text-white flex items-center justify-center hover:bg-[#5844E3] active:scale-95 shadow-sm',
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs rounded-xl font-medium',
  md: 'px-4 py-2.5 text-sm rounded-2xl font-semibold',
  lg: 'px-5 py-3.5 text-base rounded-2xl font-semibold',
  icon: 'p-2 rounded-full',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon: Icon = null,
  iconPosition = 'left',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  const isIconOnly = variant === 'icon' || variant === 'circleAction';

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 cursor-pointer transition-all duration-150 select-none ${
        isIconOnly ? variantClasses[variant] : `${variantClasses[variant]} ${sizeClasses[size]}`
      } ${fullWidth ? 'w-full' : ''} ${
        disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
      } ${className}`}
      {...props}
    >
      {Icon && iconPosition === 'left' && <Icon size={16} className="shrink-0" />}
      {children && <span>{children}</span>}
      {Icon && iconPosition === 'right' && <Icon size={16} className="shrink-0" />}
    </button>
  );
}
