import React, { useState } from 'react';
import TherapyRoomHero from '../../illustrations/TherapyRoomHero';

export default function HeroCard({
  greeting = 'Good Morning,',
  name = 'Sarah',
  tagline = 'Safe space. Real healing.',
  image = '/src/assets/hero-therapy.jpg',
  sessionText = 'Your session: Today, 2:00 PM',
  className = '',
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`w-full h-[168px] rounded-[24px] overflow-hidden relative shadow-[0_8px_24px_rgba(109,91,255,0.18)] bg-[#56479C] select-none ${className}`}
    >
      {/* 1. Underlying Image / Fallback SVG (Edge-to-edge, cover, right-aligned) */}
      <TherapyRoomHero className="w-full h-full object-cover object-right absolute inset-0 pointer-events-none" />

      {!imgError && image && (
        <img
          src={image}
          alt="Calm therapy room"
          className="w-full h-full object-cover object-[right_center] absolute inset-0 pointer-events-none"
          onError={() => setImgError(true)}
          loading="eager"
        />
      )}

      {/* 2. Gradient Overlay for optimal text contrast & readability */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(40, 28, 110, 0.78) 0%, rgba(40, 28, 110, 0.45) 55%, rgba(40, 28, 110, 0) 100%)',
        }}
      />

      {/* 3. Text Content on Top (left-aligned, padding 20px, max-width ~62-64%) */}
      <div className="relative z-20 h-full flex flex-col justify-center pl-5 py-4 pr-1 max-w-[64%]">
        <span className="text-[13px] text-white/85 font-medium leading-none tracking-tight">
          {greeting}
        </span>
        <h2 className="text-[28px] font-bold text-white tracking-[-0.5px] leading-tight mt-1 truncate">
          {name}!
        </h2>
        <p className="text-[12px] text-white/85 font-medium leading-snug mt-1 truncate">
          {tagline}
        </p>

        {/* Small Glass Pill */}
        <div className="mt-2.5 flex items-center min-w-0">
          <span
            className="text-[11px] text-white font-medium px-[10px] py-[6px] rounded-full backdrop-blur-[6px] tracking-tight truncate max-w-full inline-block shadow-xs border border-white/10"
            style={{ background: 'rgba(255, 255, 255, 0.18)' }}
          >
            {sessionText}
          </span>
        </div>
      </div>
    </div>
  );
}
