import React from 'react';
import {
  Calendar,
  MessageCircle,
  Sparkles,
  Smile,
  Users,
  Wind,
  Bell,
  Heart,
  Clock,
  X,
  ChevronRight,
} from 'lucide-react';

const iconMap = {
  Calendar,
  MessageCircle,
  Sparkles,
  Smile,
  Users,
  Wind,
  Bell,
  Heart,
  Clock,
};

export default function NotificationCard({
  notification,
  onAction,
  onDismiss,
  className = '',
}) {
  const IconComponent = iconMap[notification.iconName] || Bell;

  return (
    <div
      className={`w-full rounded-2xl border transition-all duration-150 p-3.5 shadow-xs relative flex flex-col gap-2.5 ${
        notification.unread
          ? 'bg-[#FAF8FF] border-[#E5DEFA] shadow-[0_2px_12px_rgba(109,91,255,0.06)]'
          : 'bg-white border-[#F1EEFA] hover:border-[#E5E0F5]'
      } ${className}`}
    >
      {/* Top Row: Icon + Title + Timestamp + Dismiss */}
      <div className="flex items-start gap-3 w-full">
        {/* Pastel Icon Circle */}
        <div
          className="w-10 h-10 rounded-xl shrink-0 flex items-center justify-center relative shadow-xs"
          style={{ backgroundColor: notification.bgColor }}
        >
          <IconComponent
            size={18}
            style={{ color: notification.iconColor }}
            strokeWidth={2.4}
          />
          {notification.unread && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#6D5BFF] rounded-full ring-2 ring-white" />
          )}
        </div>

        {/* Content Details */}
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="flex items-center justify-between gap-1">
            <h4 className="text-[13px] font-bold text-[#1E1B3A] tracking-tight truncate leading-tight">
              {notification.title}
            </h4>
            <span className="text-[10px] text-[#9D9BB6] font-medium shrink-0">
              {notification.time}
            </span>
          </div>

          <p className="text-xs text-[#7C7A99] font-normal leading-relaxed mt-1">
            {notification.message}
          </p>
        </div>

        {/* Dismiss Button */}
        {onDismiss && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss(notification.id);
            }}
            aria-label="Dismiss notification"
            className="w-6 h-6 rounded-lg text-[#B5B3CB] hover:text-[#1E1B3A] hover:bg-[#F2EEFF] flex items-center justify-center transition-colors cursor-pointer shrink-0 -mt-0.5 -mr-1"
          >
            <X size={13} strokeWidth={2.4} />
          </button>
        )}
      </div>

      {/* Action Footer (if provided) */}
      {notification.actionText && onAction && (
        <div className="flex items-center justify-end pt-1 border-t border-[#F5F2FC]">
          <button
            type="button"
            onClick={() => onAction(notification)}
            className="inline-flex items-center gap-1 text-[11px] font-bold text-[#6D5BFF] hover:text-[#5844E3] py-1 px-2.5 rounded-lg hover:bg-[#F2EEFF] transition-all cursor-pointer"
          >
            <span>{notification.actionText}</span>
            <ChevronRight size={12} strokeWidth={2.6} />
          </button>
        </div>
      )}
    </div>
  );
}
