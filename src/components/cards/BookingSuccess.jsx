import React from 'react';
import { Check, Calendar, Clock, MapPin, Video } from 'lucide-react';
import Avatar from '../ui/Avatar';

export default function BookingSuccess({
  service,
  therapist,
  date,
  time,
  format,
  price,
  onBackToHome,
  onViewAppointments,
}) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center animate-scaleUp my-auto">
      {/* Big purple check circle */}
      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#6D5BFF] to-[#8E7FFF] text-white flex items-center justify-center shadow-lg shadow-[#6D5BFF]/30 mb-3">
        <Check size={40} strokeWidth={3} />
      </div>

      <h3 className="text-xl font-extrabold text-[#1E1B3A] tracking-tight">
        Session Booked!
      </h3>
      <p className="text-xs text-[#7C7A99] mt-1 max-w-[260px] leading-relaxed">
        Your appointment is confirmed. We look forward to holding safe space for you.
      </p>

      {/* Summary Card */}
      <div className="w-full bg-white border border-[#EFEBF9] rounded-2xl p-4 shadow-card mt-5 text-left flex flex-col gap-3">
        {/* Service & Price */}
        <div className="flex items-center justify-between pb-2 border-b border-[#F2EEFB]">
          <span className="text-sm font-bold text-[#1E1B3A]">
            {service?.name || 'Therapy Session'}
          </span>
          <span className="text-sm font-extrabold text-[#6D5BFF]">
            {price || service?.price}
          </span>
        </div>

        {/* Therapist */}
        <div className="flex items-center gap-3">
          <Avatar src={therapist?.avatar} alt={therapist?.name} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-[#1E1B3A] truncate">
              {therapist?.name}
            </p>
            <p className="text-[10px] text-[#7C7A99] truncate">
              {therapist?.title}
            </p>
          </div>
        </div>

        {/* Date & Time */}
        <div className="flex items-center gap-2 text-xs text-[#1E1B3A] font-medium pt-0.5">
          <Calendar size={14} className="text-[#6D5BFF] shrink-0" />
          <span>{date}</span>
          <span className="text-[#9D9BB6]">·</span>
          <Clock size={14} className="text-[#6D5BFF] shrink-0" />
          <span>{time}</span>
        </div>

        {/* Format */}
        {format && (
          <div className="flex items-center gap-2 text-xs text-[#7C7A99]">
            {format.includes('Video') ? (
              <Video size={14} className="text-[#6D5BFF] shrink-0" />
            ) : (
              <MapPin size={14} className="text-[#6D5BFF] shrink-0" />
            )}
            <span>{format}</span>
          </div>
        )}
      </div>

      {/* Two Action Buttons */}
      <div className="w-full flex flex-col gap-2.5 mt-6">
        <button
          type="button"
          onClick={onBackToHome}
          className="w-full h-12 rounded-[14px] bg-gradient-to-r from-[#6D5BFF] to-[#8B7BFF] text-white text-sm font-bold shadow-md shadow-[#6D5BFF]/25 active:scale-98 transition-all cursor-pointer"
        >
          Back to Home
        </button>

        <button
          type="button"
          onClick={onViewAppointments}
          className="w-full h-12 rounded-[14px] border border-[#6D5BFF] text-[#6D5BFF] bg-white hover:bg-[#F2EEFF] text-sm font-bold active:scale-98 transition-all cursor-pointer"
        >
          View Appointments
        </button>
      </div>
    </div>
  );
}
