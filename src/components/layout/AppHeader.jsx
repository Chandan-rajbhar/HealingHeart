import React from 'react';
import { Bell, Settings, MoreVertical } from 'lucide-react';
import Avatar from '../ui/Avatar';

export default function AppHeader({
  activeTab = 'home',
  user,
  onNotificationClick,
  onProfileClick,
  onSettingsClick,
  className = '',
}) {
  if (activeTab === 'home') {
    return (
      <header
        className={`w-full px-5 pt-3 pb-2 flex items-center justify-between bg-[#F7F5FF] z-30 shrink-0 ${className}`}
        style={{ paddingTop: 'calc(12px + env(safe-area-inset-top, 0px))' }}
      >
        {/* Heart logo tile + "Healing Hearts" */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#6D5BFF] to-[#8B7BFF] flex items-center justify-center text-white shadow-sm shadow-[#6D5BFF]/30">
            <svg
              viewBox="0 0 24 24"
              width="17"
              height="17"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </div>
          <span className="text-base font-extrabold text-[#1E1B3A] tracking-tight">
            Healing Hearts
          </span>
        </div>

        {/* Right Actions: Notification bell with red dot + User avatar */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onNotificationClick}
            aria-label="Notifications"
            className="w-8.5 h-8.5 rounded-full bg-white border border-[#EAE6F8] text-[#1E1B3A] hover:text-[#6D5BFF] flex items-center justify-center shadow-xs transition-colors cursor-pointer relative"
          >
            <Bell size={16} strokeWidth={2.2} />
            {/* Red alert dot */}
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4444] rounded-full ring-2 ring-white" />
          </button>

          <Avatar
            src={user?.avatar}
            alt={user?.name}
            size="sm"
            onClick={onProfileClick}
            className="cursor-pointer"
          />
        </div>
      </header>
    );
  }

  if (activeTab === 'services') {
    return (
      <header
        className={`w-full px-5 pt-3 pb-2 flex items-center justify-between bg-[#F7F5FF] z-30 shrink-0 ${className}`}
        style={{ paddingTop: 'calc(12px + env(safe-area-inset-top, 0px))' }}
      >
        <h1 className="text-xl font-extrabold text-[#1E1B3A] tracking-tight">
          Services
        </h1>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onNotificationClick}
            aria-label="Notifications"
            className="w-8.5 h-8.5 rounded-full bg-white border border-[#EAE6F8] text-[#1E1B3A] hover:text-[#6D5BFF] flex items-center justify-center shadow-xs transition-colors cursor-pointer relative"
          >
            <Bell size={16} strokeWidth={2.2} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#EF4444] rounded-full ring-2 ring-white" />
          </button>
          <Avatar
            src={user?.avatar}
            alt={user?.name}
            size="sm"
            onClick={onProfileClick}
            className="cursor-pointer"
          />
        </div>
      </header>
    );
  }

  if (activeTab === 'chat') {
    return (
      <header
        className={`w-full px-5 pt-3 pb-2.5 flex items-center justify-between bg-white border-b border-[#F0EDFC] z-30 shrink-0 ${className}`}
        style={{ paddingTop: 'calc(12px + env(safe-area-inset-top, 0px))' }}
      >
        <div className="flex items-center gap-2.5">
          <Avatar
            src={user?.therapistAvatar || '/src/assets/avatar-aliki.jpg'}
            alt="Aliki Pishev, LICSW"
            size="sm"
            status="online"
          />
          <div>
            <h2 className="text-xs font-bold text-[#1E1B3A] leading-tight">
              Aliki Pishev, LICSW
            </h2>
            <p className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Active Now • Safe Space
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Chat options"
          className="w-8 h-8 rounded-full text-[#7C7A99] hover:text-[#1E1B3A] hover:bg-slate-100 flex items-center justify-center transition-colors"
        >
          <MoreVertical size={18} />
        </button>
      </header>
    );
  }

  if (activeTab === 'profile') {
    return (
      <header
        className={`w-full px-5 pt-3 pb-1 flex items-center justify-end z-30 shrink-0 bg-transparent text-white ${className}`}
        style={{ paddingTop: 'calc(12px + env(safe-area-inset-top, 0px))' }}
      >
        <button
          type="button"
          onClick={onSettingsClick}
          aria-label="Settings"
          className="w-8.5 h-8.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-95"
        >
          <Settings size={17} strokeWidth={2.2} />
        </button>
      </header>
    );
  }

  return null;
}
