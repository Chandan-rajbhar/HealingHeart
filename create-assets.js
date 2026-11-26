import fs from 'fs';
import path from 'path';

const assetsDir = path.resolve('src/assets');

const svgFiles = {
  'hero-meditation.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <defs>
    <radialGradient id="skyGlow" cx="60%" cy="45%" r="65%">
      <stop offset="0%" stop-color="#E2D9FC"/>
      <stop offset="50%" stop-color="#EDE8FF" stop-opacity="0.8"/>
      <stop offset="100%" stop-color="#F8F7FF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="fogGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#8B7BFF" stop-opacity="0.25"/>
      <stop offset="100%" stop-color="#F8F7FF" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5544DB"/>
      <stop offset="100%" stop-color="#7B68FF"/>
    </linearGradient>
    <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAD9C5"/>
      <stop offset="100%" stop-color="#F1BD9E"/>
    </linearGradient>
  </defs>

  <!-- Soft ethereal background aura -->
  <circle cx="120" cy="100" r="85" fill="url(#skyGlow)"/>

  <!-- Distant mountain silhouette -->
  <path d="M10 160 Q60 115 110 140 Q150 120 195 155 L195 200 L10 200 Z" fill="#DDD6FE" opacity="0.45"/>

  <!-- Peaceful Meditating Figure sitting on rock from behind stretching arms up in peaceful yoga mudra -->
  <!-- Rock base -->
  <path d="M55 175 C85 160 145 160 175 175 C185 195 165 205 115 200 C65 205 45 195 55 175 Z" fill="#D3C7FC" opacity="0.6"/>

  <!-- Body Torso (seen from back/side) -->
  <path d="M104 100 C101 120 102 142 98 158 C110 160 126 160 136 158 C132 142 133 120 130 100 Z" fill="url(#bodyGrad)"/>

  <!-- Cross-legged meditation base -->
  <path d="M80 168 C82 152 100 148 116 152 C132 148 150 152 152 168 C153 178 138 183 116 182 C94 183 79 178 80 168 Z" fill="url(#bodyGrad)"/>

  <!-- Head with hair bun -->
  <circle cx="117" cy="86" r="10.5" fill="url(#skinGrad)"/>
  <!-- Hair -->
  <path d="M108 84 C108 75 114 74 122 74 C128 74 128 82 126 88 C124 93 110 93 108 84 Z" fill="#3D291E"/>
  <!-- Top hair bun -->
  <circle cx="117" cy="72" r="5" fill="#3D291E"/>

  <!-- Arms gracefully raised upward in prayer / stretch -->
  <!-- Left arm -->
  <path d="M106 102 C103 84 108 65 114 52 C115 50 118 50 119 52 C120 62 114 82 110 102 Z" fill="url(#bodyGrad)"/>
  <!-- Right arm -->
  <path d="M128 102 C131 84 126 65 120 52 C119 50 116 50 115 52 C114 62 120 82 124 102 Z" fill="url(#bodyGrad)"/>
  <!-- Hands touching at apex -->
  <path d="M114 52 C115 47 119 47 120 52 Z" fill="url(#skinGrad)"/>

  <!-- Subtle sparkle stars -->
  <path d="M72 70 Q75 60 78 70 Q88 73 78 76 Q75 86 72 76 Q62 73 72 70 Z" fill="#A78BFA" opacity="0.6"/>
  <circle cx="165" cy="85" r="2.5" fill="#8B5CF6" opacity="0.5"/>
  <circle cx="150" cy="50" r="2" fill="#A78BFA" opacity="0.5"/>
</svg>`,

  'avatar-sarah.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="sBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EBE5FF"/>
      <stop offset="100%" stop-color="#CFBFFF"/>
    </linearGradient>
    <linearGradient id="sHair" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4A3022"/>
      <stop offset="100%" stop-color="#2D1A10"/>
    </linearGradient>
    <linearGradient id="sSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FEE2D5"/>
      <stop offset="100%" stop-color="#F6C4B0"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="60" fill="url(#sBg)"/>
  <!-- Hair back -->
  <ellipse cx="60" cy="58" rx="30" ry="34" fill="url(#sHair)"/>
  <path d="M34 60 C32 95 44 110 60 112 C76 110 88 95 86 60 Z" fill="url(#sHair)"/>
  <!-- Lavender Top -->
  <path d="M22 120 C24 94 60 94 98 120 Z" fill="#6D5BFF"/>
  <!-- Neck -->
  <rect x="52" y="72" width="16" height="20" rx="6" fill="url(#sSkin)"/>
  <!-- Head -->
  <ellipse cx="60" cy="58" rx="22" ry="25" fill="url(#sSkin)"/>
  <!-- Front hair styling -->
  <path d="M38 52 C45 36 75 36 82 52 C74 42 46 42 38 52 Z" fill="url(#sHair)"/>
  <path d="M38 50 C36 68 39 80 43 75 C41 62 42 54 38 50 Z" fill="url(#sHair)"/>
  <path d="M82 50 C84 68 81 80 77 75 C79 62 78 54 82 50 Z" fill="url(#sHair)"/>
  <!-- Eyes -->
  <circle cx="51" cy="57" r="2.2" fill="#2E1C14"/>
  <circle cx="69" cy="57" r="2.2" fill="#2E1C14"/>
  <!-- Soft Blushing -->
  <ellipse cx="46" cy="65" rx="4" ry="2.5" fill="#F87171" opacity="0.35"/>
  <ellipse cx="74" cy="65" rx="4" ry="2.5" fill="#F87171" opacity="0.35"/>
  <!-- Smile -->
  <path d="M54 67 Q60 73 66 67" stroke="#A84343" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`,

  'avatar-aliki.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="aBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EDE9FE"/>
      <stop offset="100%" stop-color="#DDD6FE"/>
    </linearGradient>
    <linearGradient id="aHair" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3A2518"/>
      <stop offset="100%" stop-color="#1E120A"/>
    </linearGradient>
    <linearGradient id="aSkin" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FFE0D4"/>
      <stop offset="100%" stop-color="#F5C3AE"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="60" fill="url(#aBg)"/>
  <ellipse cx="60" cy="56" rx="32" ry="36" fill="url(#aHair)"/>
  <!-- Professional Blazer & Blouse -->
  <path d="M22 120 C24 92 60 92 98 120 Z" fill="#4338CA"/>
  <path d="M48 94 L60 115 L72 94 Z" fill="#F8F7FF"/>
  <!-- Neck -->
  <rect x="52" y="70" width="16" height="22" rx="6" fill="url(#aSkin)"/>
  <!-- Face -->
  <ellipse cx="60" cy="56" rx="22" ry="25" fill="url(#aSkin)"/>
  <!-- Front Hair -->
  <path d="M38 50 C46 36 74 36 82 50 C76 40 44 40 38 50 Z" fill="url(#aHair)"/>
  <!-- Glasses -->
  <rect x="42" y="49" width="15" height="12" rx="3.5" fill="none" stroke="#312E81" stroke-width="1.8"/>
  <rect x="63" y="49" width="15" height="12" rx="3.5" fill="none" stroke="#312E81" stroke-width="1.8"/>
  <line x1="57" y1="55" x2="63" y2="55" stroke="#312E81" stroke-width="1.8"/>
  <!-- Eyes -->
  <circle cx="49.5" cy="55" r="2.2" fill="#1E1B4B"/>
  <circle cx="70.5" cy="55" r="2.2" fill="#1E1B4B"/>
  <!-- Smile -->
  <path d="M54 67 Q60 73 66 67" stroke="#9F1239" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`,

  'avatar-emily.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="eBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFE4E6"/>
      <stop offset="100%" stop-color="#FECDD3"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="60" fill="url(#eBg)"/>
  <ellipse cx="60" cy="55" rx="31" ry="34" fill="#6B3B1F"/>
  <path d="M22 120 C24 94 60 94 98 120 Z" fill="#0D9488"/>
  <rect x="52" y="70" width="16" height="20" rx="6" fill="#FDE2D4"/>
  <ellipse cx="60" cy="57" rx="21" ry="24" fill="#FDE2D4"/>
  <circle cx="51" cy="56" r="2.2" fill="#36220F"/>
  <circle cx="69" cy="56" r="2.2" fill="#36220F"/>
  <path d="M54 67 Q60 72 66 67" stroke="#A84343" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`,

  'avatar-sarah-lee.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <defs>
    <linearGradient id="slBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
  </defs>
  <circle cx="60" cy="60" r="60" fill="url(#slBg)"/>
  <ellipse cx="60" cy="54" rx="30" ry="33" fill="#1E293B"/>
  <path d="M24 120 C26 94 60 94 96 120 Z" fill="#6366F1"/>
  <rect x="52" y="68" width="16" height="20" rx="6" fill="#FCD9BD"/>
  <ellipse cx="60" cy="56" rx="20" ry="23" fill="#FCD9BD"/>
  <circle cx="51" cy="55" r="2.2" fill="#0F172A"/>
  <circle cx="69" cy="55" r="2.2" fill="#0F172A"/>
  <path d="M54 65 Q60 71 66 65" stroke="#9A3412" stroke-width="2" fill="none" stroke-linecap="round"/>
</svg>`,

  'service-individual.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" width="200" height="140">
  <defs>
    <linearGradient id="siG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EEF2FF"/>
      <stop offset="100%" stop-color="#E0E7FF"/>
    </linearGradient>
  </defs>
  <rect width="200" height="140" rx="16" fill="url(#siG)"/>
  <circle cx="100" cy="70" r="48" fill="#6366F1" opacity="0.12"/>
  <!-- Cozy armchair -->
  <path d="M55 110 L55 85 Q55 65 80 65 L120 65 Q145 65 145 85 L145 110 Z" fill="#6D5BFF" opacity="0.9"/>
  <path d="M68 85 L132 85 Q136 105 132 115 L68 115 Q64 105 68 85 Z" fill="#8B7BFF"/>
  <!-- Floating heart -->
  <path d="M152 42 C152 35 144 32 139 37 C134 32 126 35 126 42 C126 52 139 60 139 60 C139 60 152 52 152 42 Z" fill="#EC4899"/>
</svg>`,

  'service-couples.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" width="200" height="140">
  <defs>
    <linearGradient id="scG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FFF1F2"/>
      <stop offset="100%" stop-color="#FFE4E6"/>
    </linearGradient>
  </defs>
  <rect width="200" height="140" rx="16" fill="url(#scG)"/>
  <circle cx="72" cy="55" r="16" fill="#F43F5E" opacity="0.85"/>
  <circle cx="128" cy="55" r="16" fill="#6366F1" opacity="0.85"/>
  <path d="M48 110 C48 85 96 85 96 110 Z" fill="#FB7185"/>
  <path d="M104 110 C104 85 152 85 152 110 Z" fill="#818CF8"/>
  <path d="M100 48 C100 38 88 32 80 40 C72 32 60 38 60 48 C60 62 80 74 80 74 C80 74 100 62 100 48 Z" transform="translate(20, -10) scale(0.75)" fill="#F43F5E"/>
</svg>`,

  'service-intensives.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" width="200" height="140">
  <defs>
    <linearGradient id="sintG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FAF5FF"/>
      <stop offset="100%" stop-color="#F3E8FF"/>
    </linearGradient>
  </defs>
  <rect width="200" height="140" rx="16" fill="url(#sintG)"/>
  <path d="M30 70 Q65 40 100 70 T170 70" stroke="#9333EA" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="100" cy="70" r="10" fill="#7E22CE"/>
  <circle cx="100" cy="70" r="24" stroke="#A855F7" stroke-width="2" fill="none" opacity="0.45"/>
  <circle cx="100" cy="70" r="38" stroke="#C084FC" stroke-width="1.5" fill="none" opacity="0.3"/>
</svg>`,

  'service-workshops.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 140" width="200" height="140">
  <defs>
    <linearGradient id="swkG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F0FDF4"/>
      <stop offset="100%" stop-color="#DCFCE7"/>
    </linearGradient>
  </defs>
  <rect width="200" height="140" rx="16" fill="url(#swkG)"/>
  <circle cx="65" cy="50" r="13" fill="#059669"/>
  <circle cx="135" cy="50" r="13" fill="#0D9488"/>
  <circle cx="100" cy="95" r="13" fill="#10B981"/>
  <path d="M65 64 Q100 80 135 64" stroke="#34D399" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="100" cy="62" r="6" fill="#F59E0B"/>
</svg>`,

  'plan-morning.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
  <defs>
    <linearGradient id="pmG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FEF3C7"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
  </defs>
  <rect width="80" height="80" rx="16" fill="url(#pmG)"/>
  <circle cx="40" cy="36" r="14" fill="#F59E0B"/>
  <path d="M12 56 Q40 44 68 56 L68 74 L12 74 Z" fill="#D97706" opacity="0.35"/>
  <circle cx="40" cy="35" r="4.5" fill="#78350F"/>
  <path d="M34 52 C35 44 45 44 46 52 Z" fill="#78350F"/>
</svg>`,

  'plan-journal.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
  <defs>
    <linearGradient id="pjG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#EDE9FE"/>
      <stop offset="100%" stop-color="#DDD6FE"/>
    </linearGradient>
  </defs>
  <rect width="80" height="80" rx="16" fill="url(#pjG)"/>
  <rect x="22" y="16" width="36" height="46" rx="6" fill="#6D5BFF"/>
  <rect x="28" y="22" width="24" height="34" rx="3" fill="#FFFFFF"/>
  <line x1="32" y1="28" x2="48" y2="28" stroke="#DDD6FE" stroke-width="2" stroke-linecap="round"/>
  <line x1="32" y1="34" x2="48" y2="34" stroke="#DDD6FE" stroke-width="2" stroke-linecap="round"/>
  <line x1="32" y1="40" x2="42" y2="40" stroke="#DDD6FE" stroke-width="2" stroke-linecap="round"/>
  <circle cx="40" cy="48" r="2.5" fill="#EC4899"/>
</svg>`,

  'plan-water.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
  <defs>
    <linearGradient id="pwG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
  </defs>
  <rect width="80" height="80" rx="16" fill="url(#pwG)"/>
  <rect x="30" y="22" width="20" height="40" rx="6" fill="#0284C7" opacity="0.85"/>
  <rect x="34" y="16" width="12" height="7" rx="2" fill="#0369A1"/>
  <path d="M30 40 Q40 36 50 40 L50 56 Q50 62 44 62 L36 62 Q30 62 30 56 Z" fill="#38BDF8"/>
  <circle cx="40" cy="48" r="2" fill="#FFFFFF" opacity="0.7"/>
</svg>`,

  'plan-evening.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
  <defs>
    <linearGradient id="peG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCE7F3"/>
      <stop offset="100%" stop-color="#FBCFE8"/>
    </linearGradient>
  </defs>
  <rect width="80" height="80" rx="16" fill="url(#peG)"/>
  <path d="M52 24 A10 10 0 0 0 46 36 A10 10 0 0 1 52 24" fill="#9333EA"/>
  <path d="M12 60 Q40 48 68 60 L68 74 L12 74 Z" fill="#BE185D" opacity="0.3"/>
  <path d="M36 52 Q40 58 44 66" stroke="#DB2777" stroke-width="2" stroke-linecap="round" fill="none"/>
</svg>`
};

for (const [filename, content] of Object.entries(svgFiles)) {
  fs.writeFileSync(path.join(assetsDir, filename), content.trim());
}
console.log('Successfully updated assets with refined vector graphics!');
