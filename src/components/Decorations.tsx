import React from 'react';

export const RedRibbonBow: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] select-none pointer-events-none`}
  >
    {/* Ribbon Tails */}
    <path
      d="M38 48 C 30 65, 20 80, 15 92 C 22 88, 28 89, 32 94 C 38 78, 44 62, 45 49 Z"
      fill="#880816"
    />
    <path
      d="M38 48 C 30 65, 20 80, 15 92 C 22 88, 28 89, 32 94 C 38 78, 44 62, 45 49 Z"
      fill="url(#tailGradLeft)"
    />
    <path
      d="M62 48 C 70 65, 80 80, 85 92 C 78 88, 72 89, 68 94 C 62 78, 56 62, 55 49 Z"
      fill="#880816"
    />
    <path
      d="M62 48 C 70 65, 80 80, 85 92 C 78 88, 72 89, 68 94 C 62 78, 56 62, 55 49 Z"
      fill="url(#tailGradRight)"
    />

    {/* Left Loop */}
    <path
      d="M48 46 C 30 38, 10 30, 8 18 C 6 8, 24 10, 42 35 C 46 41, 48 44, 48 46 Z"
      fill="url(#loopGradLeft)"
      stroke="#5a040d"
      strokeWidth="0.8"
    />
    {/* Left Inner fold */}
    <path
      d="M45 42 C 34 33, 20 22, 16 16 C 14 12, 26 12, 40 32 Z"
      fill="#50040c"
      opacity="0.75"
    />

    {/* Right Loop */}
    <path
      d="M52 46 C 70 38, 90 30, 92 18 C 94 8, 76 10, 58 35 C 54 41, 52 44, 52 46 Z"
      fill="url(#loopGradRight)"
      stroke="#5a040d"
      strokeWidth="0.8"
    />
    {/* Right Inner fold */}
    <path
      d="M55 42 C 66 33, 80 22, 84 16 C 86 12, 74 12, 60 32 Z"
      fill="#50040c"
      opacity="0.75"
    />

    {/* Center Knot */}
    <ellipse cx="50" cy="46" rx="7" ry="6" fill="url(#knotGrad)" stroke="#4a040b" strokeWidth="0.8" />
    <path d="M47 43 Q 50 45 53 43" stroke="#ff8090" strokeWidth="0.8" fill="none" opacity="0.6" />

    <defs>
      <linearGradient id="loopGradLeft" x1="8" y1="18" x2="48" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#bf1226" />
        <stop offset="50%" stopColor="#8d0918" />
        <stop offset="100%" stopColor="#55030c" />
      </linearGradient>
      <linearGradient id="loopGradRight" x1="92" y1="18" x2="52" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#bf1226" />
        <stop offset="50%" stopColor="#8d0918" />
        <stop offset="100%" stopColor="#55030c" />
      </linearGradient>
      <linearGradient id="knotGrad" x1="45" y1="40" x2="55" y2="52" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#d31a30" />
        <stop offset="50%" stopColor="#880816" />
        <stop offset="100%" stopColor="#3d0107" />
      </linearGradient>
      <linearGradient id="tailGradLeft" x1="15" y1="92" x2="45" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#400208" />
        <stop offset="100%" stopColor="#9e0c1e" />
      </linearGradient>
      <linearGradient id="tailGradRight" x1="85" y1="92" x2="55" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#400208" />
        <stop offset="100%" stopColor="#9e0c1e" />
      </linearGradient>
    </defs>
  </svg>
);

export const VintageCamera: React.FC<{ className?: string }> = ({ className = 'w-24 h-16' }) => (
  <div className={`${className} relative select-none pointer-events-none drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]`}>
    <svg viewBox="0 0 140 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Top Plate */}
      <rect x="10" y="8" width="120" height="24" rx="4" fill="url(#metalGrad)" stroke="#444" strokeWidth="0.8" />
      {/* Shutter Button */}
      <rect x="25" y="2" width="14" height="7" rx="2" fill="#d1d5db" stroke="#555" strokeWidth="0.6" />
      {/* Dial Knob */}
      <rect x="100" y="4" width="16" height="5" rx="1.5" fill="#bbb" stroke="#555" strokeWidth="0.6" />
      {/* Viewfinder Window */}
      <rect x="92" y="14" width="18" height="12" rx="2" fill="#1e293b" stroke="#64748b" strokeWidth="0.8" />
      <rect x="94" y="16" width="14" height="8" rx="1" fill="#38bdf8" opacity="0.6" />

      {/* Red Dot Leica Logo */}
      <circle cx="28" cy="20" r="4.5" fill="#dc2626" />
      <text x="28" y="21.5" fontSize="4" fill="#fff" textAnchor="middle" fontFamily="sans-serif" fontWeight="bold">L</text>

      {/* Main Body (Leatherette) */}
      <rect x="10" y="28" width="120" height="56" rx="4" fill="url(#leatherGrad)" stroke="#222" strokeWidth="0.8" />
      {/* Leather texture grain lines */}
      <line x1="12" y1="36" x2="128" y2="36" stroke="#451216" strokeWidth="0.5" strokeDasharray="2 2" />
      <line x1="12" y1="46" x2="128" y2="46" stroke="#451216" strokeWidth="0.5" strokeDasharray="2 2" />
      <line x1="12" y1="64" x2="128" y2="64" stroke="#451216" strokeWidth="0.5" strokeDasharray="2 2" />
      <line x1="12" y1="74" x2="128" y2="74" stroke="#451216" strokeWidth="0.5" strokeDasharray="2 2" />

      {/* Bottom Plate */}
      <rect x="10" y="80" width="120" height="6" rx="2" fill="url(#metalGrad)" stroke="#444" strokeWidth="0.5" />

      {/* Central Lens Outer Ring */}
      <circle cx="70" cy="52" r="28" fill="#111" stroke="#888" strokeWidth="2.5" />
      <circle cx="70" cy="52" r="24" fill="#1a1a1a" stroke="#d4d4d8" strokeWidth="1" />
      <circle cx="70" cy="52" r="19" fill="#0f172a" stroke="#475569" strokeWidth="1" />
      {/* Inner Lens Glass & Reflection */}
      <circle cx="70" cy="52" r="14" fill="url(#glassGrad)" />
      <ellipse cx="64" cy="46" rx="6" ry="3" fill="#ffffff" opacity="0.4" transform="rotate(-30 64 46)" />
      <ellipse cx="76" cy="58" rx="3" ry="1.5" fill="#38bdf8" opacity="0.5" />

      {/* Lens Text */}
      <text x="70" y="30" fontSize="3" fill="#d1d5db" textAnchor="middle" fontFamily="sans-serif">F=50mm 1:1.4</text>

      <defs>
        <linearGradient id="metalGrad" x1="10" y1="8" x2="130" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3f4f6" />
          <stop offset="30%" stopColor="#d1d5db" />
          <stop offset="70%" stopColor="#e5e7eb" />
          <stop offset="100%" stopColor="#9ca3af" />
        </linearGradient>
        <linearGradient id="leatherGrad" x1="10" y1="28" x2="130" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#5c151a" />
          <stop offset="50%" stopColor="#3d0c10" />
          <stop offset="100%" stopColor="#250508" />
        </linearGradient>
        <linearGradient id="glassGrad" x1="56" y1="38" x2="84" y2="66" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e1b4b" />
          <stop offset="40%" stopColor="#0f172a" />
          <stop offset="70%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export const RedLilyFlower: React.FC<{ className?: string; flipped?: boolean }> = ({
  className = 'w-20 h-20',
  flipped = false
}) => (
  <div
    className={`${className} select-none pointer-events-none drop-shadow-[0_6px_14px_rgba(0,0,0,0.6)] ${
      flipped ? '-scale-x-100' : ''
    }`}
  >
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Flower Petals */}
      {/* Bottom Petal */}
      <path
        d="M50 50 Q 42 75 48 94 Q 54 75 50 50"
        fill="url(#petalGrad1)"
        stroke="#4a0409"
        strokeWidth="0.6"
      />
      {/* Bottom Left Petal */}
      <path
        d="M50 50 Q 25 70 8 72 Q 28 52 50 50"
        fill="url(#petalGrad2)"
        stroke="#4a0409"
        strokeWidth="0.6"
      />
      {/* Bottom Right Petal */}
      <path
        d="M50 50 Q 75 70 92 72 Q 72 52 50 50"
        fill="url(#petalGrad2)"
        stroke="#4a0409"
        strokeWidth="0.6"
      />
      {/* Top Left Petal */}
      <path
        d="M50 50 Q 20 35 12 18 Q 38 30 50 50"
        fill="url(#petalGrad3)"
        stroke="#4a0409"
        strokeWidth="0.6"
      />
      {/* Top Right Petal */}
      <path
        d="M50 50 Q 80 35 88 18 Q 62 30 50 50"
        fill="url(#petalGrad3)"
        stroke="#4a0409"
        strokeWidth="0.6"
      />
      {/* Top Center Petal */}
      <path
        d="M50 50 Q 40 25 50 6 Q 60 25 50 50"
        fill="url(#petalGrad1)"
        stroke="#4a0409"
        strokeWidth="0.6"
      />

      {/* Stamens / Pistil */}
      <path d="M50 50 Q 45 42 42 34" stroke="#fcd34d" strokeWidth="1" strokeLinecap="round" />
      <circle cx="42" cy="33" r="1.6" fill="#b45309" />

      <path d="M50 50 Q 55 42 58 34" stroke="#fcd34d" strokeWidth="1" strokeLinecap="round" />
      <circle cx="58" cy="33" r="1.6" fill="#b45309" />

      <path d="M50 50 Q 50 40 50 30" stroke="#fef08a" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="50" cy="29" r="2" fill="#78350f" />

      {/* Center Dark Core */}
      <circle cx="50" cy="50" r="4.5" fill="#2d0205" />

      <defs>
        <linearGradient id="petalGrad1" x1="50" y1="6" x2="50" y2="94" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="40%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </linearGradient>
        <linearGradient id="petalGrad2" x1="8" y1="72" x2="92" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#b91c1c" />
          <stop offset="50%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#3f0708" />
        </linearGradient>
        <linearGradient id="petalGrad3" x1="12" y1="18" x2="88" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="50%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </linearGradient>
      </defs>
    </svg>
  </div>
);

export const BurgundyStar: React.FC<{ className?: string; size?: number }> = ({
  className = '',
  size = 28
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${className} drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] select-none pointer-events-none`}
  >
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
      fill="#880816"
      stroke="#55040d"
      strokeWidth="0.8"
    />
    <path
      d="M12 2L15.09 8.26L22 9.27L17 14.14L12 17.77V2Z"
      fill="#b81424"
      opacity="0.85"
    />
  </svg>
);

export const VintagePostageStamp: React.FC<{
  className?: string;
  dateText?: string;
}> = ({ className = 'w-24 h-24', dateText = 'AUG 2024' }) => (
  <div
    className={`${className} relative select-none p-1.5 bg-[#f5ede2] shadow-[0_4px_12px_rgba(0,0,0,0.25)] rotate-[-6deg] border border-[#d6c4b2]`}
    style={{
      backgroundImage: `radial-gradient(circle, transparent 2px, #f5ede2 2.5px)`,
      backgroundSize: '8px 8px'
    }}
  >
    {/* Inner Stamp Border */}
    <div className="w-full h-full border-2 border-dashed border-[#a88a72] p-1.5 flex flex-col items-center justify-between bg-[#fbf7f0]/80">
      <div className="w-full flex justify-between items-center text-[8px] font-mono tracking-widest text-[#735a44] font-bold">
        <span>PADATI</span>
        <span>43</span>
      </div>

      {/* Heart Center Illustration */}
      <div className="relative my-0.5">
        <svg viewBox="0 0 40 36" fill="none" className="w-9 h-8">
          <path
            d="M20 34 C 10 24, 2 18, 2 10 C 2 4, 7 0, 13 0 C 17 0, 19 3, 20 5 C 21 3, 23 0, 27 0 C 33 0, 38 4, 38 10 C 38 18, 30 24, 20 34 Z"
            fill="#d9828d"
            stroke="#9f3a46"
            strokeWidth="1.2"
            strokeDasharray="2 1"
          />
          {/* Sketchy inner lines */}
          <path
            d="M10 10 Q 15 15 20 25"
            stroke="#7f1d1d"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M30 10 Q 25 15 20 25"
            stroke="#7f1d1d"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.6"
          />
        </svg>
      </div>

      <div className="text-[7px] font-serif font-bold text-[#8c232f] tracking-wider uppercase">
        {dateText}
      </div>
    </div>

    {/* Postmark Cancellation Stamp Overlay */}
    <div className="absolute -right-4 -top-3 pointer-events-none opacity-80 rotate-12">
      <svg viewBox="0 0 60 60" fill="none" className="w-14 h-14">
        <circle cx="30" cy="30" r="26" stroke="#422006" strokeWidth="1.2" strokeDasharray="3 2" />
        <circle cx="30" cy="30" r="18" stroke="#422006" strokeWidth="0.8" />
        <text x="30" y="24" fontSize="5" fill="#422006" textAnchor="middle" fontFamily="monospace" fontWeight="bold">PKKBN</text>
        <text x="30" y="32" fontSize="6" fill="#422006" textAnchor="middle" fontFamily="serif" fontWeight="bold">KAJANG</text>
        <text x="30" y="39" fontSize="4.5" fill="#422006" textAnchor="middle" fontFamily="monospace">GUGUS 43</text>
        {/* Wavy lines */}
        <path d="M48 20 Q 55 18 62 20" stroke="#422006" strokeWidth="1" />
        <path d="M48 26 Q 55 24 62 26" stroke="#422006" strokeWidth="1" />
        <path d="M48 32 Q 55 30 62 32" stroke="#422006" strokeWidth="1" />
      </svg>
    </div>
  </div>
);

export const RedTagSticker: React.FC<{ text: string; className?: string }> = ({
  text,
  className = ''
}) => (
  <div
    className={`inline-block px-3 py-0.5 bg-[#8b141f] text-white font-serif tracking-wider text-xs md:text-sm font-semibold shadow-[0_2px_6px_rgba(0,0,0,0.4)] border border-[#5e0910] ${className}`}
  >
    {text}
  </div>
);
