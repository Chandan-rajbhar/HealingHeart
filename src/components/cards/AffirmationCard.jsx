import React, { useState } from 'react';
import Card from '../ui/Card';
import { Heart, Share2, Quote } from 'lucide-react';
import { affirmationsList } from '../../data/home';

export default function AffirmationCard({ className = '' }) {
  const [isLiked, setIsLiked] = useState(false);
  const [copied, setCopied] = useState(false);

  // Pick affirmation by day of year so it stays stable throughout the day
  const dayOfYear = Math.floor(
    (new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24
  );
  const affirmationText = affirmationsList[dayOfYear % affirmationsList.length];

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`"${affirmationText}" — Healing Hearts`);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card
      elevation="flat"
      rounded="3xl"
      padding="p-4"
      className={`bg-gradient-to-br from-[#EEEAFF] to-[#DCD3FF] border border-[#D5CBFF] shadow-sm relative overflow-hidden ${className}`}
    >
      {/* Large faint quote watermark in corner */}
      <div className="absolute -top-1 -right-1 text-[#6D5BFF]/15 pointer-events-none select-none">
        <Quote size={84} strokeWidth={1.5} />
      </div>

      <div className="relative z-10">
        {/* Small caps label */}
        <span className="text-[10px] font-extrabold tracking-widest text-[#6D5BFF] uppercase">
          DAILY AFFIRMATION
        </span>

        {/* Quote in 16px semi-bold */}
        <p className="text-base font-semibold text-[#1E1B3A] leading-relaxed mt-2 pr-6">
          “{affirmationText}”
        </p>

        {/* Bottom row: Heart like toggle & Share button */}
        <div className="flex items-center justify-between mt-4 pt-2 border-t border-[#6D5BFF]/10">
          <span className="text-[11px] font-semibold text-[#6D5BFF]/80">
            {copied ? 'Copied to clipboard' : 'Safe space • Daily reflection'}
          </span>

          <div className="flex items-center gap-2">
            {/* Heart like toggle */}
            <button
              type="button"
              onClick={() => setIsLiked(!isLiked)}
              aria-label="Like affirmation"
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isLiked
                  ? 'bg-[#FF6B8B]/15 text-[#FF6B8B] scale-110 shadow-xs'
                  : 'bg-white/60 text-[#7C7A99] hover:bg-white hover:text-[#6D5BFF]'
              }`}
            >
              <Heart
                size={16}
                strokeWidth={2.4}
                fill={isLiked ? 'currentColor' : 'none'}
                className="transition-transform duration-200 active:scale-125"
              />
            </button>

            {/* Share icon button */}
            <button
              type="button"
              onClick={handleShare}
              aria-label="Share affirmation"
              className="w-8 h-8 rounded-full bg-white/60 hover:bg-white text-[#7C7A99] hover:text-[#6D5BFF] flex items-center justify-center transition-all cursor-pointer shadow-xs active:scale-95"
            >
              <Share2 size={15} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </Card>
  );
}
