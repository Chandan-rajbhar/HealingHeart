import React from 'react';
import { Home, Calendar, Plus, MessageCircle, User } from 'lucide-react';

export default function BottomNav({
  activeTab = 'home',
  onTabChange,
  onOpenBooking,
  className = '',
}) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'services', label: 'Services', icon: Calendar },
    { id: 'book', label: '', isAction: true },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav
      className={`w-full bg-white/98 backdrop-blur-lg border-t border-[#F0EDFC] px-3 z-30 shrink-0 shadow-[0_-8px_24px_rgba(109,91,255,0.06)] relative overflow-visible ${className}`}
      style={{ paddingBottom: 'calc(8px + env(safe-area-inset-bottom, 0px))', paddingTop: '6px' }}
    >
      <div className="flex items-center justify-around w-full max-w-md mx-auto relative overflow-visible">
        {navItems.map((item) => {
          if (item.isAction) {
            return (
              <div
                key="action-book"
                className="relative -mt-7 flex flex-col items-center overflow-visible z-40"
              >
                <button
                  type="button"
                  onClick={onOpenBooking}
                  aria-label="Book a session"
                  className="w-[52px] h-[52px] rounded-full bg-gradient-to-tr from-[#6D5BFF] via-[#7B68FF] to-[#9B8BFF] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(109,91,255,0.45)] ring-[3px] ring-white hover:scale-105 active:scale-95 transition-all cursor-pointer group shrink-0"
                >
                  <Plus
                    size={26}
                    strokeWidth={2.6}
                    className="group-hover:rotate-90 transition-transform duration-300"
                  />
                </button>
              </div>
            );
          }

          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange && onTabChange(item.id)}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all duration-150 cursor-pointer select-none group min-w-[50px] ${
                isActive ? 'text-[#6D5BFF]' : 'text-[#9D9BB6] hover:text-[#1E1B3A]'
              }`}
            >
              <IconComponent
                size={19}
                strokeWidth={isActive ? 2.5 : 2}
                className={`transition-transform duration-200 ${
                  isActive ? 'scale-110' : 'group-hover:scale-105'
                }`}
              />
              <span
                className={`text-[10px] mt-0.5 font-semibold tracking-tight transition-colors ${
                  isActive ? 'text-[#6D5BFF]' : 'text-[#7C7A99]'
                }`}
              >
                {item.label}
              </span>
              {/* Active tab indicator dot placed cleanly underneath label - zero collision */}
              <span
                className={`w-1 h-1 rounded-full mt-0.5 transition-all ${
                  isActive ? 'bg-[#6D5BFF] opacity-100 scale-100' : 'opacity-0 scale-50'
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
