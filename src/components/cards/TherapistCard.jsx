import React, { useState } from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { MessageCircle, Calendar } from 'lucide-react';
import { therapistInfo } from '../../data/home';

export default function TherapistCard({
  onMessage,
  onBook,
  className = '',
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <Card
      elevation="card"
      rounded="3xl"
      padding="p-4"
      className={`border border-[#EFEBF9] bg-white ${className}`}
    >
      {/* Top Profile Info: 72px photo on left, details on right */}
      <div className="flex items-center gap-3.5">
        {/* Round photo (72px) with graceful fallback */}
        <div className="w-[72px] h-[72px] rounded-full shrink-0 overflow-hidden relative ring-3 ring-[#F2EEFF] shadow-xs">
          {!imgError ? (
            <img
              src={therapistInfo.photoPath}
              alt={therapistInfo.name}
              className="w-full h-full object-cover object-top"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-tr from-[#6D5BFF] to-[#9E86FF] flex items-center justify-center text-white font-extrabold text-xl tracking-tight">
              {therapistInfo.fallbackInitials}
            </div>
          )}
        </div>

        {/* Right Info: Name, Role, Credential pills */}
        <div className="min-w-0 flex-1">
          <h4 className="text-base font-extrabold text-[#1E1B3A] tracking-tight leading-tight truncate">
            {therapistInfo.name}
          </h4>
          <p className="text-xs text-[#7C7A99] font-medium mt-0.5 leading-snug">
            {therapistInfo.role}
          </p>

          {/* 3 Credential pills: LICSW, CSAT, CCPS (11px, purple style) */}
          <div className="flex items-center gap-1.5 mt-2 flex-wrap">
            {therapistInfo.credentials.map((cred) => (
              <Badge
                key={cred}
                variant="purple"
                size="xs"
                className="text-[10px] px-2 py-0.5 font-bold"
              >
                {cred}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Button Row: Message (primary) + Book Session (secondary outline) */}
      <div className="grid grid-cols-2 gap-2 w-full mt-4">
        {/* Primary Message button */}
        <button
          type="button"
          onClick={onMessage}
          className="h-11 rounded-[14px] bg-gradient-to-r from-[#6D5BFF] to-[#8B7BFF] text-white flex items-center justify-center gap-1.5 text-xs font-bold shadow-md shadow-[#6D5BFF]/20 active:scale-95 transition-all cursor-pointer"
        >
          <MessageCircle size={15} strokeWidth={2.4} />
          <span>Message</span>
        </button>

        {/* Secondary Outline Book Session button */}
        <button
          type="button"
          onClick={onBook}
          className="h-11 rounded-[14px] border border-[#6D5BFF] text-[#6D5BFF] bg-white hover:bg-[#F2EEFF] flex items-center justify-center gap-1.5 text-xs font-bold active:scale-95 transition-all cursor-pointer"
        >
          <Calendar size={15} strokeWidth={2.4} />
          <span>Book Session</span>
        </button>
      </div>

      {/* Muted experience note under buttons */}
      <p className="text-[11px] text-[#7C7A99] font-medium text-center mt-3 leading-relaxed">
        {therapistInfo.experienceNote}
      </p>
    </Card>
  );
}
