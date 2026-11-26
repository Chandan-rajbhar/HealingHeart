import React from 'react';

export default function TherapyRoomHero({
  className = '',
  width = '100%',
  height = '100%',
}) {
  return (
    <svg
      viewBox="0 0 360 168"
      preserveAspectRatio="xMidYMid slice"
      width={width}
      height={height}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Calm therapy room"
    >
      <defs>
        {/* Lavender / Deep Periwinkle Wall Gradient */}
        <linearGradient id="therapyWallGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7B6DC4" />
          <stop offset="50%" stopColor="#6758B2" />
          <stop offset="100%" stopColor="#50419D" />
        </linearGradient>

        {/* Sunrise Window Gradient */}
        <linearGradient id="sunriseSky" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFC6A8" />
          <stop offset="45%" stopColor="#FFDFCD" />
          <stop offset="100%" stopColor="#FFF3E9" />
        </linearGradient>

        {/* Warm Sunrise Sun Radial Gradient */}
        <radialGradient id="sunriseSunGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF9F2" />
          <stop offset="60%" stopColor="#FFE0CB" />
          <stop offset="100%" stopColor="#FFC6A5" stopOpacity="0" />
        </radialGradient>

        {/* Lamp Light Halo */}
        <radialGradient id="lampHaloGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#FFE79A" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#FFD369" stopOpacity="0" />
        </radialGradient>

        {/* Scandinavian Wood Floor Gradient */}
        <linearGradient id="scandiWoodFloor" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#EAE1D5" />
          <stop offset="100%" stopColor="#DBD0BF" />
        </linearGradient>

        {/* Purple Armchair Gradient */}
        <linearGradient id="chairPurpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7E6EF2" />
          <stop offset="100%" stopColor="#5845D8" />
        </linearGradient>

        {/* Soft Pink Armchair Gradient */}
        <linearGradient id="chairPinkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F7B2C5" />
          <stop offset="100%" stopColor="#E2849E" />
        </linearGradient>

        {/* Planter Ceramic Gradient */}
        <linearGradient id="ceramicPotGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E8DFD3" />
          <stop offset="50%" stopColor="#FAF6F0" />
          <stop offset="100%" stopColor="#DFD3C2" />
        </linearGradient>

        {/* Arch Window Clip Path */}
        <clipPath id="archWindowClip">
          <rect x="224" y="14" width="74" height="96" rx="37" ry="37" />
        </clipPath>
      </defs>

      {/* 1. Wall Background */}
      <rect width="360" height="168" fill="url(#therapyWallGrad)" />

      {/* 2. Abstract Framed Art on Left Wall */}
      <g opacity="0.85">
        {/* Birch Wood Frame */}
        <rect
          x="38"
          y="26"
          width="34"
          height="46"
          rx="4"
          fill="#FAF8F5"
          stroke="#E5DAC9"
          strokeWidth="2.5"
        />
        {/* Minimalist Art Content: arch, sun circle, abstract wave */}
        <path
          d="M 45 54 A 9 9 0 0 1 65 54 Z"
          fill="#E07A5F"
          opacity="0.9"
        />
        <circle cx="55" cy="38" r="5.5" fill="#F4A261" />
        <path
          d="M 44 62 Q 55 58 66 63"
          stroke="#2A9D8F"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* 3. Tiny Ambient Wall Sparkles */}
      <g fill="#FFEEDB" opacity="0.65">
        <path d="M 104 34 Q 104 38 100 38 Q 104 38 104 42 Q 104 38 108 38 Q 104 38 104 34 Z" />
        <circle cx="140" cy="48" r="1.5" />
        <circle cx="124" cy="22" r="1.2" />
      </g>

      {/* 4. Arched Sunrise Window (Right Side: x = 224 to 298) */}
      <g>
        {/* Window Content inside Arch Clip */}
        <g clipPath="url(#archWindowClip)">
          {/* Sunrise Sky */}
          <rect x="224" y="14" width="74" height="96" fill="url(#sunriseSky)" />

          {/* Sunrise Sun Glow */}
          <circle cx="261" cy="58" r="28" fill="url(#sunriseSunGlow)" />
          {/* Sun Disc */}
          <circle cx="261" cy="58" r="14" fill="#FFFDF8" />

          {/* Distant Layered Mountains / Hills in Mauve */}
          <path
            d="M 218 110 Q 242 78 268 92 Q 288 102 305 86 L 305 115 L 218 115 Z"
            fill="#8E80C2"
            opacity="0.8"
          />
          <path
            d="M 220 110 Q 250 88 282 100 Q 295 105 305 98 L 305 115 L 220 115 Z"
            fill="#796BAF"
          />
        </g>

        {/* Window Architectural Outer Frame */}
        <rect
          x="224"
          y="14"
          width="74"
          height="96"
          rx="37"
          ry="37"
          fill="none"
          stroke="#F8F4EE"
          strokeWidth="3.5"
        />
        {/* Window Transom Bars */}
        <line
          x1="224"
          y1="64"
          x2="298"
          y2="64"
          stroke="#F8F4EE"
          strokeWidth="2"
        />
        <line
          x1="261"
          y1="14"
          x2="261"
          y2="110"
          stroke="#F8F4EE"
          strokeWidth="2"
        />
        {/* Window Sill */}
        <rect
          x="220"
          y="108"
          width="82"
          height="4.5"
          rx="2"
          fill="#FAF6F0"
          stroke="#EBE1D3"
          strokeWidth="1"
        />
      </g>

      {/* 5. Baseboard and Light Wood Floor */}
      <rect x="0" y="133" width="360" height="4" fill="#F2EDFC" />
      <rect x="0" y="137" width="360" height="31" fill="url(#scandiWoodFloor)" />
      <line x1="0" y1="147" x2="360" y2="147" stroke="#D3C7B5" strokeWidth="0.75" />
      <line x1="0" y1="158" x2="360" y2="158" stroke="#D3C7B5" strokeWidth="0.75" />

      {/* 6. Soft Woven Circular Rug under Chairs */}
      <ellipse
        cx="256"
        cy="142"
        rx="62"
        ry="13"
        fill="#DFD7F5"
        stroke="#C9BFE8"
        strokeWidth="1.5"
        strokeDasharray="3 2"
      />

      {/* 7. Warm Floor Lamp (Positioned at x = 188) */}
      <g>
        {/* Lamp Ambient Glow */}
        <ellipse cx="188" cy="56" rx="24" ry="18" fill="url(#lampHaloGlow)" />

        {/* Lamp Base on Floor */}
        <ellipse cx="188" cy="142" rx="7" ry="2.5" fill="#3D345C" />

        {/* Brass Stem */}
        <line
          x1="188"
          y1="142"
          x2="188"
          y2="50"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Flared Lampshade */}
        <polygon
          points="179,54 197,54 193,39 183,39"
          fill="#FFF9E8"
          stroke="#E8D5B0"
          strokeWidth="1"
        />
        {/* Inner Warm Bulb Glow Accent */}
        <ellipse cx="188" cy="54" rx="6.5" ry="2" fill="#FFE28A" />
      </g>

      {/* 8. Purple Cozy Armchair (Left Chair, x = 198 to 236) */}
      <g>
        {/* Tapered Wooden Legs */}
        <line x1="203" y1="126" x2="200" y2="142" stroke="#6F5133" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="210" y1="126" x2="208" y2="142" stroke="#523B24" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="225" y1="126" x2="223" y2="142" stroke="#6F5133" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="232" y1="126" x2="235" y2="142" stroke="#523B24" strokeWidth="2.5" strokeLinecap="round" />

        {/* Chair Backrest */}
        <rect
          x="197"
          y="74"
          width="33"
          height="38"
          rx="10"
          fill="url(#chairPurpleGrad)"
        />
        {/* Backrest Cushion Crease */}
        <line x1="213" y1="78" x2="213" y2="108" stroke="#4836BA" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Thick Seat Cushion */}
        <rect
          x="197"
          y="108"
          width="37"
          height="18"
          rx="7"
          fill="url(#chairPurpleGrad)"
        />

        {/* Left Armrest */}
        <rect
          x="195"
          y="92"
          width="9"
          height="26"
          rx="4.5"
          fill="#5340C7"
        />
        {/* Right Armrest (Foreground) */}
        <rect
          x="226"
          y="94"
          width="9"
          height="24"
          rx="4.5"
          fill="#7866EE"
        />

        {/* Peach Throw Cushion */}
        <rect
          x="203"
          y="95"
          width="13.5"
          height="13.5"
          rx="4"
          transform="rotate(14 210 102)"
          fill="#FFDFD3"
        />
      </g>

      {/* 9. Small Round Side Table with Calming Tea (Center, x ~ 251) */}
      <g>
        {/* Slender Wooden Tripod Legs */}
        <line x1="245" y1="117" x2="242" y2="141" stroke="#A88A64" strokeWidth="2" strokeLinecap="round" />
        <line x1="258" y1="117" x2="261" y2="141" stroke="#A88A64" strokeWidth="2" strokeLinecap="round" />
        <line x1="251" y1="118" x2="251" y2="140" stroke="#876E4D" strokeWidth="2" strokeLinecap="round" />

        {/* Light Oak Tabletop */}
        <ellipse
          cx="251"
          cy="116"
          rx="12.5"
          ry="4"
          fill="#F2E8D8"
          stroke="#DFD0BD"
          strokeWidth="1.2"
        />

        {/* Ceramic Saucer & Teacup */}
        <ellipse cx="251" cy="114" rx="4.5" ry="1.4" fill="#FFFFFF" />
        <rect x="249" y="108.5" width="4.5" height="4.5" rx="1.2" fill="#FFFFFF" />
        {/* Tea Liquid surface */}
        <ellipse cx="251.2" cy="109" rx="1.8" ry="0.6" fill="#7C9A5D" />
        {/* Tiny Steam Wisp */}
        <path
          d="M 251 106.5 Q 249.5 103 252 100 Q 253.5 97 251 94.5"
          stroke="#FFFFFF"
          strokeWidth="0.8"
          fill="none"
          strokeLinecap="round"
          opacity="0.75"
        />
      </g>

      {/* 10. Soft Pink Cozy Armchair (Right Chair, x = 270 to 308) */}
      <g>
        {/* Tapered Wooden Legs */}
        <line x1="275" y1="126" x2="272" y2="142" stroke="#6F5133" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="282" y1="126" x2="280" y2="142" stroke="#523B24" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="297" y1="126" x2="295" y2="142" stroke="#6F5133" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="304" y1="126" x2="307" y2="142" stroke="#523B24" strokeWidth="2.5" strokeLinecap="round" />

        {/* Chair Backrest */}
        <rect
          x="274"
          y="74"
          width="33"
          height="38"
          rx="10"
          fill="url(#chairPinkGrad)"
        />
        {/* Backrest Cushion Crease */}
        <line x1="290" y1="78" x2="290" y2="108" stroke="#D8728C" strokeWidth="1.5" strokeDasharray="3 3" />

        {/* Thick Seat Cushion */}
        <rect
          x="270"
          y="108"
          width="37"
          height="18"
          rx="7"
          fill="url(#chairPinkGrad)"
        />

        {/* Left Armrest (Foreground) */}
        <rect
          x="268"
          y="94"
          width="9"
          height="24"
          rx="4.5"
          fill="#F7B2C5"
        />
        {/* Right Armrest */}
        <rect
          x="299"
          y="92"
          width="9"
          height="26"
          rx="4.5"
          fill="#D96E88"
        />

        {/* Lavender Throw Cushion */}
        <rect
          x="283"
          y="95"
          width="13.5"
          height="13.5"
          rx="4"
          transform="rotate(-14 290 102)"
          fill="#7C6CE6"
        />
      </g>

      {/* 11. Lush Tall Leafy Plant in Fluted Pot on Far Right (x ~ 326 to 356) */}
      <g>
        {/* Ceramic Planter Pot */}
        <polygon
          points="329,142 349,142 353,118 325,118"
          fill="url(#ceramicPotGrad)"
          stroke="#D5C7B4"
          strokeWidth="1"
        />
        {/* Pot Rim */}
        <ellipse
          cx="339"
          cy="118"
          rx="14.5"
          ry="3.8"
          fill="#FAF6F0"
          stroke="#D5C7B4"
          strokeWidth="1"
        />
        {/* Rich Soil */}
        <ellipse cx="339" cy="118.5" rx="12.5" ry="2.8" fill="#4B3A2C" />

        {/* Plant Stems */}
        <path d="M 339 118 Q 337 95 335 76" stroke="#2D7A50" strokeWidth="2" fill="none" />
        <path d="M 339 118 Q 345 100 349 84" stroke="#2D7A50" strokeWidth="1.8" fill="none" />
        <path d="M 339 118 Q 329 104 323 88" stroke="#2D7A50" strokeWidth="1.8" fill="none" />

        {/* Sculptural Fiddle-leaf Leaves with Delicate Veins */}
        {/* Leaf 1 (Left lower) */}
        <path
          d="M 336 106 Q 319 102 319 90 Q 327 86 335 98 Z"
          fill="#2A8754"
        />
        <line x1="336" y1="106" x2="323" y2="92" stroke="#50B07A" strokeWidth="0.8" />

        {/* Leaf 2 (Right lower) */}
        <path
          d="M 340 104 Q 355 102 357 90 Q 347 86 339 96 Z"
          fill="#319960"
        />
        <line x1="340" y1="104" x2="353" y2="92" stroke="#60C88E" strokeWidth="0.8" />

        {/* Leaf 3 (Middle left) */}
        <path
          d="M 336 90 Q 317 82 321 68 Q 331 68 336 80 Z"
          fill="#257A4B"
        />
        <line x1="336" y1="90" x2="323" y2="72" stroke="#48A870" strokeWidth="0.8" />

        {/* Leaf 4 (Middle right) */}
        <path
          d="M 338 88 Q 356 80 355 66 Q 343 66 337 78 Z"
          fill="#3DB372"
        />
        <line x1="338" y1="88" x2="351" y2="70" stroke="#72DFA2" strokeWidth="0.8" />

        {/* Leaf 5 (Top arching leaf) */}
        <path
          d="M 335 76 Q 327 56 337 44 Q 347 54 337 72 Z"
          fill="#44C27C"
        />
        <line x1="336" y1="74" x2="336" y2="48" stroke="#84EBB0" strokeWidth="0.8" />

        {/* Leaf 6 (Top right tip) */}
        <path
          d="M 338 74 Q 349 58 356 52 Q 355 64 341 73 Z"
          fill="#2D8F58"
        />
      </g>
    </svg>
  );
}
