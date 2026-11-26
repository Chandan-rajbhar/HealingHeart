import React, { useState } from 'react';
import { ArrowLeft, CheckCheck, BellOff, Sparkles } from 'lucide-react';
import StatusBar from '../components/layout/StatusBar';
import NotificationCard from '../components/cards/NotificationCard';
import Chip from '../components/ui/Chip';
import { initialNotifications } from '../data/notifications';

export default function NotificationsScreen({
  onBack,
  onNavigate,
  onOpenBooking,
  isDesktop = false,
}) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isExiting, setIsExiting] = useState(false);

  const categories = ['All', 'Reminders', 'Therapy', 'Milestones'];

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      onBack && onBack();
    }, 180);
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const handleDismiss = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const handleAction = (notification) => {
    // Mark as read upon clicking
    setNotifications((prev) =>
      prev.map((n) => (n.id === notification.id ? { ...n, unread: false } : n))
    );

    if (notification.actionTarget === 'book') {
      onOpenBooking && onOpenBooking();
    } else if (notification.actionTarget && onNavigate) {
      onNavigate(notification.actionTarget);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (selectedCategory === 'All') return true;
    return n.category === selectedCategory;
  });

  return (
    <div
      className={`absolute inset-0 z-50 flex flex-col bg-[#F7F5FF] overflow-hidden select-none ${
        isExiting ? 'animate-slideOutRight' : 'animate-slideInRight'
      }`}
    >
      {/* 1. Fake Status Bar (desktop only) */}
      {isDesktop && <StatusBar isDarkText={true} className="bg-white" />}

      {/* 2. Header: Back Arrow + Title + Unread Count + Mark All Read */}
      <header className="w-full px-5 pt-3 pb-3 flex items-center justify-between bg-white border-b border-[#F0EDFC] z-30 shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            className="w-9 h-9 rounded-xl bg-[#F4F1FD] text-[#1E1B3A] hover:text-[#6D5BFF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft size={18} strokeWidth={2.4} />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base font-extrabold text-[#1E1B3A] tracking-tight leading-tight">
                Notifications
              </h2>
              {unreadCount > 0 && (
                <span className="text-[10px] font-bold text-white bg-[#6D5BFF] px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#7C7A99] font-medium leading-none mt-0.5">
              Care reminders and clinical updates
            </p>
          </div>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="flex items-center gap-1 text-[11px] font-bold text-[#6D5BFF] hover:text-[#5844E3] py-1 px-2 rounded-lg hover:bg-[#F2EEFF] transition-colors cursor-pointer"
          >
            <CheckCheck size={13} strokeWidth={2.4} />
            <span>Read all</span>
          </button>
        )}
      </header>

      {/* 3. Filter Pills */}
      <div className="px-5 py-3 bg-[#F7F5FF] shrink-0 border-b border-[#EFEBF9]">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {categories.map((cat) => (
            <Chip
              key={cat}
              label={cat}
              active={selectedCategory === cat}
              onClick={() => setSelectedCategory(cat)}
            />
          ))}
        </div>
      </div>

      {/* 4. Scroll Area */}
      <main
        className="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden no-scrollbar overscroll-contain px-5 pt-3 flex flex-col gap-3"
        style={{ WebkitOverflowScrolling: 'touch', paddingBottom: '24px' }}
      >
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notif) => (
            <NotificationCard
              key={notif.id}
              notification={notif}
              onAction={handleAction}
              onDismiss={handleDismiss}
            />
          ))
        ) : (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 my-auto">
            <div className="w-16 h-16 rounded-full bg-[#F0EDFF] text-[#6D5BFF] flex items-center justify-center mb-3 shadow-xs">
              <BellOff size={28} strokeWidth={2.2} />
            </div>
            <h4 className="text-base font-extrabold text-[#1E1B3A] tracking-tight">
              You’re all caught up!
            </h4>
            <p className="text-xs text-[#7C7A99] mt-1 max-w-[220px] leading-relaxed">
              No new updates right now. Take a deep, gentle breath and enjoy your day.
            </p>
            <button
              type="button"
              onClick={handleBack}
              className="mt-5 text-xs font-bold text-[#6D5BFF] bg-white border border-[#EBE7FA] px-4 py-2 rounded-xl shadow-xs hover:bg-[#F5F2FF] transition-all cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
