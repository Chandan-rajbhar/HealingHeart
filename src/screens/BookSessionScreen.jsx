import React, { useState } from 'react';
import { ArrowLeft, Video, MapPin } from 'lucide-react';
import StatusBar from '../components/layout/StatusBar';
import ServiceOptionCard from '../components/cards/ServiceOptionCard';
import TherapistOptionRow from '../components/cards/TherapistOptionRow';
import DateChip from '../components/ui/DateChip';
import TimeChip from '../components/ui/TimeChip';
import BookingFooter from '../components/cards/BookingFooter';
import BookingSuccess from '../components/cards/BookingSuccess';
import { bookingData } from '../data/mockData';

export default function BookSessionScreen({
  initialServiceId = 'ind',
  onBack,
  onNavigateToTab,
  onConfirmBooking,
  isDesktop = false,
}) {
  const [selectedService, setSelectedService] = useState(initialServiceId);
  const [selectedTherapist, setSelectedTherapist] = useState(bookingData.therapists[0].id);
  const [selectedDate, setSelectedDate] = useState(bookingData.dates[0].full);
  const [selectedTime, setSelectedTime] = useState(null); // start unselected so Confirm is disabled until selected
  const [selectedFormat, setSelectedFormat] = useState(bookingData.formats[0]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const currentServiceObj =
    bookingData.services.find((s) => s.id === selectedService) || bookingData.services[0];
  const currentTherapistObj =
    bookingData.therapists.find((t) => t.id === selectedTherapist) || bookingData.therapists[0];

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      onBack && onBack();
    }, 180);
  };

  const handleConfirm = () => {
    if (!selectedTime) return;

    if (onConfirmBooking) {
      onConfirmBooking({
        service: currentServiceObj.name,
        therapist: currentTherapistObj.name,
        date: selectedDate,
        time: selectedTime,
        format: selectedFormat,
        price: currentServiceObj.price,
      });
    }

    setIsSuccess(true);
  };

  const selectedDateObj = bookingData.dates.find((d) => d.full === selectedDate) || bookingData.dates[0];
  const dateShort = `${selectedDateObj.day} ${selectedDateObj.date}`;

  return (
    <div
      className={`absolute inset-0 z-50 flex flex-col bg-[#F7F5FF] overflow-hidden select-none ${
        isExiting ? 'animate-slideOutRight' : 'animate-slideInRight'
      }`}
    >
      {/* 1. Fake Status Bar (desktop only) */}
      {isDesktop && <StatusBar isDarkText={true} className="bg-white" />}

      {isSuccess ? (
        /* Full-page Success Confirmation */
        <BookingSuccess
          service={currentServiceObj}
          therapist={currentTherapistObj}
          date={selectedDate}
          time={selectedTime}
          format={selectedFormat}
          price={currentServiceObj.price}
          onBackToHome={() => {
            onNavigateToTab && onNavigateToTab('home');
            onBack && onBack();
          }}
          onViewAppointments={() => {
            onNavigateToTab && onNavigateToTab('services');
            onBack && onBack();
          }}
        />
      ) : (
        <>
          {/* 2. Page Header: Back arrow + Title + Subtitle */}
          <header className="w-full px-5 pt-3 pb-3 flex items-center gap-3 bg-white border-b border-[#F0EDFC] z-30 shrink-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Back"
              className="w-9 h-9 rounded-xl bg-[#F4F1FD] text-[#1E1B3A] hover:text-[#6D5BFF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft size={18} strokeWidth={2.4} />
            </button>
            <div className="min-w-0 flex-1">
              <h2 className="text-base font-extrabold text-[#1E1B3A] tracking-tight leading-tight">
                Book a Session
              </h2>
              <p className="text-[11px] text-[#7C7A99] font-medium leading-none mt-0.5">
                Personalized, confidential healing
              </p>
            </div>
          </header>

          {/* 3. Middle Scroll Area: NO BottomNav, padding-bottom 24px */}
          <main
            className="flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden no-scrollbar overscroll-contain px-5 pt-4 flex flex-col gap-5"
            style={{ WebkitOverflowScrolling: 'touch', paddingBottom: '24px' }}
          >
            {/* a. Select Service: 2x2 grid of selectable cards */}
            <div>
              <label className="text-xs font-bold text-[#1E1B3A] mb-2.5 block tracking-tight">
                Select Service
              </label>
              <div className="grid grid-cols-2 gap-3">
                {bookingData.services.map((srv) => (
                  <ServiceOptionCard
                    key={srv.id}
                    title={srv.name}
                    duration={srv.duration}
                    price={srv.price}
                    isSelected={selectedService === srv.id}
                    onClick={() => setSelectedService(srv.id)}
                  />
                ))}
              </div>
            </div>

            {/* b. Choose Therapist: 3 selectable rows */}
            <div>
              <label className="text-xs font-bold text-[#1E1B3A] mb-2.5 block tracking-tight">
                Choose Therapist
              </label>
              <div className="flex flex-col gap-2.5">
                {bookingData.therapists.map((therapist) => (
                  <TherapistOptionRow
                    key={therapist.id}
                    name={therapist.name}
                    role={therapist.title}
                    avatar={therapist.avatar}
                    isSelected={selectedTherapist === therapist.id}
                    onClick={() => setSelectedTherapist(therapist.id)}
                  />
                ))}
              </div>
            </div>

            {/* c. Select Date: horizontal row of 5 chips */}
            <div>
              <label className="text-xs font-bold text-[#1E1B3A] mb-2.5 block tracking-tight">
                Select Date
              </label>
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                {bookingData.dates.map((d) => (
                  <DateChip
                    key={d.full}
                    day={d.day}
                    date={d.date}
                    isSelected={selectedDate === d.full}
                    onClick={() => setSelectedDate(d.full)}
                  />
                ))}
              </div>
            </div>

            {/* d. Select Time Slot: grid of 3 columns, single select, one disabled */}
            <div>
              <label className="text-xs font-bold text-[#1E1B3A] mb-2.5 block tracking-tight">
                Select Time Slot
              </label>
              <div className="grid grid-cols-3 gap-2">
                {bookingData.timeSlots.map((slot) => {
                  const slotTime = typeof slot === 'string' ? slot : slot.time;
                  const isDisabled = typeof slot === 'object' ? slot.disabled : false;
                  return (
                    <TimeChip
                      key={slotTime}
                      time={slotTime}
                      isDisabled={isDisabled}
                      isSelected={selectedTime === slotTime}
                      onClick={() => setSelectedTime(slotTime)}
                    />
                  );
                })}
              </div>
            </div>

            {/* e. Session Format */}
            <div>
              <label className="text-xs font-bold text-[#1E1B3A] mb-2.5 block tracking-tight">
                Session Format
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                {bookingData.formats.map((fmt) => {
                  const isSelected = selectedFormat === fmt;
                  const isVideo = fmt.includes('Video');
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setSelectedFormat(fmt)}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#6D5BFF] text-white border-[#6D5BFF] shadow-xs'
                          : 'bg-white text-[#1E1B3A] border-[#EAE6F8] hover:border-[#6D5BFF]/30'
                      }`}
                    >
                      {isVideo ? <Video size={14} /> : <MapPin size={14} />}
                      <span className="truncate">{fmt}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </main>

          {/* 4. Sticky Footer: Summary + Price + Confirm Button */}
          <BookingFooter
            serviceName={currentServiceObj.name}
            dateFormatted={dateShort}
            time={selectedTime}
            price={currentServiceObj.price}
            isReady={Boolean(selectedTime)}
            onConfirm={handleConfirm}
          />
        </>
      )}
    </div>
  );
}
