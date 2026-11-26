import React, { useState } from 'react';
import PhoneFrame from './components/layout/PhoneFrame';
import AppShell from './components/layout/AppShell';
import HomeScreen from './screens/HomeScreen';
import ServicesScreen from './screens/ServicesScreen';
import ChatScreen from './screens/ChatScreen';
import ProfileScreen from './screens/ProfileScreen';
import BookSessionScreen from './screens/BookSessionScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import { userProfile } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [initialBookingService, setInitialBookingService] = useState('ind');
  const [notificationToast, setNotificationToast] = useState(null);

  const showToast = (message) => {
    setNotificationToast(message);
    setTimeout(() => {
      setNotificationToast(null);
    }, 3000);
  };

  const handleSelectService = (serviceId) => {
    if (serviceId === 'individual' || serviceId === 'individual-therapy') {
      setInitialBookingService('ind');
    } else if (serviceId === 'couples' || serviceId === 'couples-therapy') {
      setInitialBookingService('cou');
    } else if (serviceId === 'intensives' || serviceId === 'trauma-intensives') {
      setInitialBookingService('int');
    } else if (serviceId === 'workshops' || serviceId === 'workshops-community') {
      setInitialBookingService('wks');
    }
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = (bookingDetails) => {
    showToast(`Booked ${bookingDetails.service} with ${bookingDetails.therapist}!`);
  };

  return (
    <PhoneFrame>
      {({ isDesktop }) => (
        <div className="w-full h-full relative overflow-hidden flex flex-col">
          {/* Main Tab-based App Shell with Sticky Header & Bottom Nav */}
          <AppShell
            activeTab={activeTab}
            onTabChange={(tab) => setActiveTab(tab)}
            onOpenBooking={() => setIsBookingOpen(true)}
            user={userProfile}
            onNotificationClick={() => setIsNotificationsOpen(true)}
            onProfileClick={() => setActiveTab('profile')}
            onSettingsClick={() => showToast('Settings preferences saved.')}
            isDesktop={isDesktop}
          >
            {/* Toast Notification inside App */}
            {notificationToast && (
              <div className="absolute top-3 left-4 right-4 z-50 bg-[#1E1B3A] text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl flex items-center justify-between animate-slideDown">
                <span className="truncate">{notificationToast}</span>
                <button
                  onClick={() => setNotificationToast(null)}
                  className="text-white/70 hover:text-white ml-2 text-sm font-bold cursor-pointer"
                >
                  ×
                </button>
              </div>
            )}

            {activeTab === 'home' && (
              <HomeScreen
                onNavigateToServices={() => setActiveTab('services')}
                onOpenBooking={() => setIsBookingOpen(true)}
                onSelectService={handleSelectService}
                onNavigateToChat={() => setActiveTab('chat')}
              />
            )}

            {activeTab === 'services' && (
              <ServicesScreen
                onSelectService={handleSelectService}
                onOpenBooking={() => setIsBookingOpen(true)}
              />
            )}

            {activeTab === 'chat' && <ChatScreen />}

            {activeTab === 'profile' && (
              <ProfileScreen onSettingsClick={() => showToast('Settings opened')} />
            )}
          </AppShell>

          {/* Dedicated Full Page Screen: Book a Session (Slide in from right, NO BottomNav) */}
          {isBookingOpen && (
            <BookSessionScreen
              initialServiceId={initialBookingService}
              onBack={() => setIsBookingOpen(false)}
              onNavigateToTab={(tab) => {
                setActiveTab(tab);
                setIsBookingOpen(false);
              }}
              onConfirmBooking={handleConfirmBooking}
              isDesktop={isDesktop}
            />
          )}

          {/* Dedicated Full Page Screen: Notifications (Slide in from right, NO BottomNav) */}
          {isNotificationsOpen && (
            <NotificationsScreen
              onBack={() => setIsNotificationsOpen(false)}
              onNavigate={(tab) => {
                setActiveTab(tab);
                setIsNotificationsOpen(false);
              }}
              onOpenBooking={() => {
                setIsNotificationsOpen(false);
                setIsBookingOpen(true);
              }}
              isDesktop={isDesktop}
            />
          )}
        </div>
      )}
    </PhoneFrame>
  );
}
