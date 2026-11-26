import React from 'react';

export default function LotusHero({ className = '', width = 128, height = 102 }) {
  return (
    <div
      className={`relative shrink-0 flex items-center justify-end select-none pointer-events-none ${className}`}
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <svg
        viewBox="0 0 128 102"
        width={width}
        height={height}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Soft Peach Sun with Radial Glow */}
          <radialGradient id="lotusSunRadial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#FED7AA" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#FED7AA" stopOpacity="0" />
          </radialGradient>

          {/* Layered Lavender Hills Gradient */}
          <linearGradient id="hillBackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E2D9FC" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#EDE8FF" stopOpacity="0.85" />
          </linearGradient>

          <linearGradient id="hillFrontGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D5C8FA" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#E5DBFF" stopOpacity="0.95" />
          </linearGradient>

          {/* Symmetrical Five-Petal Lotus Gradients */}
          {/* Center Petal (deepest purple to indigo) */}
          <linearGradient id="petalCenter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6D5BFF" />
            <stop offset="100%" stopColor="#9283FF" />
          </linearGradient>

          {/* Inner Mid Petals */}
          <linearGradient id="petalMid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#7E6EFF" />
            <stop offset="100%" stopColor="#A294FF" />
          </linearGradient>

          {/* Outer Side Petals */}
          <linearGradient id="petalOuter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9183FF" />
            <stop offset="100%" stopColor="#B6AAFF" />
          </linearGradient>
        </defs>

        {/* Soft Peach Sun with Radial Glow */}
        <circle cx="84" cy="46" r="28" fill="url(#lotusSunRadial)" />

        {/* Floating Sparkle Dots */}
        <circle cx="56" cy="28" r="2" fill="#8B7BFF" opacity="0.8" />
        <circle cx="112" cy="22" r="2" fill="#8B7BFF" opacity="0.8" />
        <circle cx="108" cy="44" r="1.5" fill="#F59E0B" opacity="0.75" />

        {/* Layered Lavender Hills */}
        <path
          d="M32 76 C55 68 85 78 128 70 L128 102 L32 102 Z"
          fill="url(#hillBackGrad)"
        />

        {/* Symmetrical Five-Petal Lotus Flower (Center at x=84, base y=68) */}
        {/* Outer Left Petal */}
        <path
          d="M84 68 C66 66 52 61 55 53 C58 45 72 56 84 66 Z"
          fill="url(#petalOuter)"
        />
        {/* Outer Right Petal */}
        <path
          d="M84 68 C102 66 116 61 113 53 C110 45 96 56 84 66 Z"
          fill="url(#petalOuter)"
        />

        {/* Mid Left Petal */}
        <path
          d="M84 68 C69 55 60 38 68 33 C75 28 82 48 84 66 Z"
          fill="url(#petalMid)"
        />
        {/* Mid Right Petal */}
        <path
          d="M84 68 C99 55 108 38 100 33 C93 28 86 48 84 66 Z"
          fill="url(#petalMid)"
        />

        {/* Symmetrical Tall Center Petal */}
        <path
          d="M84 68 C75 52 75 30 84 22 C93 30 93 52 84 68 Z"
          fill="url(#petalCenter)"
        />

        {/* Foreground Lavender Wave */}
        <path
          d="M44 72 C62 66 84 75 106 68 C118 64 125 66 128 68 L128 102 L44 102 Z"
          fill="url(#hillFrontGrad)"
        />
      </svg>
    </div>
  );
}
