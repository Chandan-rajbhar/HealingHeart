import React, { useRef, useEffect } from 'react';
import StatusBar from './StatusBar';
import AppHeader from './AppHeader';
import BottomNav from './BottomNav';

export default function AppShell({
  children,
  activeTab = 'home',
  onTabChange,
  onOpenBooking,
  user,
  onNotificationClick,
  onProfileClick,
  onSettingsClick,
  isDesktop = false,
  className = '',
}) {
  const scrollRef = useRef(null);

  // Scroll area resets to top when switching screens
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [activeTab]);

  return (
    <div
      className={`w-full h-full flex flex-col bg-[#F7F5FF] overflow-hidden select-none relative ${className}`}
    >
      {/* 1. Fake status bar (desktop only) */}
      {isDesktop && (
        <StatusBar
          isDarkText={activeTab !== 'profile'}
          className={
            activeTab === 'profile'
              ? 'bg-transparent text-white absolute top-0 left-0 right-0 z-40'
              : 'bg-[#F7F5FF]'
          }
        />
      )}

      {/* 2. AppHeader (flex-none) */}
      <AppHeader
        activeTab={activeTab}
        user={user}
        onNotificationClick={onNotificationClick}
        onProfileClick={onProfileClick}
        onSettingsClick={onSettingsClick}
        className={activeTab === 'profile' ? 'absolute top-0 left-0 right-0 z-30 bg-transparent' : ''}
      />

      {/* 3. Middle scroll area: ONLY this area scrolls (flex-1, min-height 0) */}
      <main
        ref={scrollRef}
        className={`flex-1 min-h-0 w-full ${
          activeTab === 'chat'
            ? 'overflow-hidden flex flex-col'
            : 'overflow-y-auto overflow-x-hidden no-scrollbar overscroll-contain'
        } relative z-10`}
        style={{
          WebkitOverflowScrolling: 'touch',
          paddingBottom: activeTab === 'chat' ? '0px' : '32px',
        }}
      >
        <div
          className={`w-full ${
            activeTab === 'chat' ? 'h-full flex flex-col flex-1' : 'h-auto'
          } animate-fadeIn transition-opacity duration-200`}
        >
          {children}
        </div>
      </main>

      {/* 4. BottomNav (flex-none, normal flex item) */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={onTabChange}
        onOpenBooking={onOpenBooking}
      />
    </div>
  );
}
