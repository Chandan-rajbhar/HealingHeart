import React, { useState } from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { CloudRain, Frown, Meh, Smile, Sparkles, Check } from 'lucide-react';
import { moodOptions } from '../../data/home';

const iconMap = {
  CloudRain,
  Frown,
  Meh,
  Smile,
  Sparkles,
};

export default function MoodCheckInCard({ className = '' }) {
  const [selectedMood, setSelectedMood] = useState(null);

  const handleSelect = (id) => {
    setSelectedMood(id);
  };

  return (
    <Card
      elevation="card"
      rounded="3xl"
      padding="p-4"
      className={`border border-[#EFEBF9] bg-white ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div>
          <h3 className="text-sm font-bold text-[#1E1B3A] tracking-tight">
            How are you feeling today?
          </h3>
          <p className="text-[11px] text-[#7C7A99] font-medium mt-0.5">
            Tap to check in
          </p>
        </div>

        {selectedMood && (
          <Badge variant="success" size="xs" icon={Check} className="animate-fadeIn">
            Mood saved for today
          </Badge>
        )}
      </div>

      {/* Row of 5 circular mood buttons */}
      <div className="flex items-center justify-between gap-1 w-full pt-1">
        {moodOptions.map((mood) => {
          const IconComponent = iconMap[mood.iconName] || Smile;
          const isSelected = selectedMood === mood.id;

          return (
            <button
              key={mood.id}
              type="button"
              onClick={() => handleSelect(mood.id)}
              className="flex flex-col items-center justify-center cursor-pointer select-none group min-w-[48px] focus:outline-none"
            >
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center transition-all duration-200 ${
                  isSelected
                    ? 'ring-2 ring-[#6D5BFF] ring-offset-2 scale-[1.08] shadow-md shadow-[#6D5BFF]/20'
                    : 'hover:scale-105 active:scale-95'
                }`}
                style={{ backgroundColor: mood.bgColor, color: mood.accentColor }}
              >
                <IconComponent size={21} strokeWidth={2.3} />
              </div>

              <span
                className={`text-[10px] mt-1.5 transition-colors tracking-tight ${
                  isSelected
                    ? 'font-bold text-[#6D5BFF]'
                    : 'font-medium text-[#7C7A99] group-hover:text-[#1E1B3A]'
                }`}
              >
                {mood.label}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
