import React from 'react';

export function ProjectArtwork({ id }: { id: string }) {
  switch (id) {
    case 'zen-cafe':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="zenBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B2314" />
              <stop offset="55%" stopColor="#1F120A" />
              <stop offset="100%" stopColor="#0C0806" />
            </linearGradient>
            <radialGradient id="zenGlow" cx="55%" cy="35%" r="55%">
              <stop offset="0%" stopColor="#D97706" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#zenBg)" />
          <rect width="320" height="200" fill="url(#zenGlow)" />
          {/* Wooden table surface */}
          <path d="M0 135 Q160 120 320 135 V200 H0 Z" fill="#2A170D" />
          {/* Saucer */}
          <ellipse cx="176" cy="126" rx="52" ry="13" fill="#D6D3D1" />
          <ellipse cx="176" cy="123" rx="44" ry="10" fill="#E7E5E4" />
          {/* Coffee Cup */}
          <path d="M138 72 H214 L206 116 C204 123 192 127 176 127 C160 127 148 123 146 116 Z" fill="#F5F5F4" />
          <path d="M214 82 C230 82 232 106 211 108" stroke="#E7E5E4" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* Espresso Crema */}
          <ellipse cx="176" cy="72" rx="38" ry="10" fill="#78350F" />
          <ellipse cx="176" cy="72" rx="28" ry="6.5" fill="#B45309" />
          <path d="M166 72 Q176 66 186 72 Q176 78 166 72" fill="#FDE68A" fillOpacity="0.7" />
          {/* Steam Wisps */}
          <path d="M162 54 C156 42 168 34 162 22" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <path d="M180 50 C186 38 174 28 182 16" stroke="#FDE68A" strokeOpacity="0.32" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          {/* Roasted Beans */}
          <g fill="#451A03" stroke="#78350F" strokeWidth="1">
            <ellipse cx="86" cy="144" rx="11" ry="7" transform="rotate(-20 86 144)" />
            <ellipse cx="108" cy="152" rx="10" ry="6.5" transform="rotate(15 108 152)" />
            <ellipse cx="70" cy="156" rx="9.5" ry="6" transform="rotate(35 70 156)" />
            <ellipse cx="238" cy="145" rx="10" ry="6.5" transform="rotate(-30 238 145)" />
          </g>
        </svg>
      );

    case 'zala3ba':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="zalaBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3B0764" />
              <stop offset="55%" stopColor="#1E1B4B" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
            <radialGradient id="zalaNeon" cx="48%" cy="42%" r="52%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#zalaBg)" />
          <rect width="320" height="200" fill="url(#zalaNeon)" />
          {/* Glowing Streaming Display */}
          <g transform="translate(88, 26) rotate(-6)">
            <rect x="0" y="0" width="136" height="86" rx="10" fill="#0F172A" stroke="#C084FC" strokeWidth="2" />
            <rect x="6" y="6" width="124" height="74" rx="6" fill="#4C1D95" fillOpacity="0.7" />
            <circle cx="68" cy="43" r="18" fill="#E9D5FF" fillOpacity="0.22" stroke="#F3E8FF" strokeWidth="1.5" />
            <polygon points="63,34 79,43 63,52" fill="#FFFFFF" />
          </g>
          {/* Gaming Headset */}
          <g transform="translate(178, 48)">
            <path d="M18 48 C18 16, 76 16, 76 48" stroke="#1E1B4B" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M18 48 C18 16, 76 16, 76 48" stroke="#A855F7" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <rect x="8" y="44" width="16" height="28" rx="7" fill="#0F172A" stroke="#C084FC" strokeWidth="2" />
            <rect x="70" y="44" width="16" height="28" rx="7" fill="#0F172A" stroke="#C084FC" strokeWidth="2" />
          </g>
          {/* Neon Controller Silhouette */}
          <g transform="translate(76, 102)">
            <path d="M22 10 H68 C78 10 85 24 82 36 C79 44 70 42 64 34 H26 C20 42 11 44 8 36 C5 24 12 10 22 10 Z" fill="#18181B" stroke="#A855F7" strokeWidth="1.6" />
            <circle cx="62" cy="21" r="3" fill="#C084FC" />
            <circle cx="69" cy="25" r="3" fill="#38BDF8" />
            <path d="M24 18 V28 M19 23 H29" stroke="#E9D5FF" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'gefco':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="gefcoSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#gefcoSky)" />
          {/* Clouds */}
          <ellipse cx="75" cy="48" rx="46" ry="14" fill="#FFFFFF" fillOpacity="0.45" />
          <ellipse cx="255" cy="36" rx="52" ry="16" fill="#FFFFFF" fillOpacity="0.35" />
          {/* Highway Asphalt */}
          <path d="M0 132 L320 116 V200 H0 Z" fill="#1E293B" />
          <path d="M0 156 L320 144" stroke="#FACC15" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="16 12" />
          {/* Cargo Trailer */}
          <path d="M52 54 L208 42 V118 L52 126 Z" fill="#F8FAFC" />
          <path d="M52 110 L208 102 V118 L52 126 Z" fill="#0F172A" fillOpacity="0.12" />
          {/* Yellow Brand Stripe */}
          <path d="M72 78 L188 70 V86 L72 94 Z" fill="#F59E0B" />
          {/* Truck Cab */}
          <path d="M210 64 H256 L272 90 V120 H210 Z" fill="#F59E0B" />
          <path d="M218 72 H250 L260 90 H218 Z" fill="#0F172A" fillOpacity="0.85" />
          {/* Grille & Headlight */}
          <rect x="252" y="96" width="18" height="14" rx="2" fill="#1E293B" />
          <rect x="262" y="109" width="8" height="5" rx="1.5" fill="#FEF08A" />
          {/* Wheels */}
          <circle cx="94" cy="128" r="14" fill="#0F172A" stroke="#475569" strokeWidth="3" />
          <circle cx="94" cy="128" r="5" fill="#94A3B8" />
          <circle cx="176" cy="124" r="14" fill="#0F172A" stroke="#475569" strokeWidth="3" />
          <circle cx="176" cy="124" r="5" fill="#94A3B8" />
          <circle cx="238" cy="122" r="15" fill="#0F172A" stroke="#475569" strokeWidth="3" />
          <circle cx="238" cy="122" r="6" fill="#94A3B8" />
        </svg>
      );

    case 'faz-an':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="fazanSky" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0C4A6E" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#fazanSky)" />
          {/* Left Skyscraper Looking Up */}
          <polygon points="30,200 72,38 148,54 126,200" fill="#0F172A" />
          <polygon points="148,54 176,72 152,200 126,200" fill="#1E293B" />
          {/* Center Tower */}
          <polygon points="134,200 162,18 228,32 214,200" fill="#1E3A5F" />
          <polygon points="228,32 258,56 244,200 214,200" fill="#0F172A" />
          {/* Right Tower */}
          <polygon points="236,200 264,46 312,68 298,200" fill="#334155" />
          {/* Glass Curtain Grid Reflections */}
          <g stroke="#7DD3FC" strokeOpacity="0.45" strokeWidth="1">
            <line x1="88" y1="42" x2="62" y2="200" />
            <line x1="112" y1="47" x2="88" y2="200" />
            <line x1="134" y1="51" x2="112" y2="200" />
            <line x1="182" y1="22" x2="160" y2="200" />
            <line x1="205" y1="27" x2="186" y2="200" />
            <line x1="65" y1="76" x2="144" y2="90" />
            <line x1="55" y1="108" x2="139" y2="122" />
            <line x1="154" y1="64" x2="225" y2="78" />
            <line x1="148" y1="98" x2="222" y2="112" />
          </g>
        </svg>
      );

    case 'quran-com':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="quranBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#064E3B" />
              <stop offset="60%" stopColor="#022C22" />
              <stop offset="100%" stopColor="#041510" />
            </linearGradient>
            <radialGradient id="quranGoldGlow" cx="52%" cy="42%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="320" height="200" fill="url(#quranBg)" />
          <rect width="320" height="200" fill="url(#quranGoldGlow)" />
          {/* Ornate Hardcover Mushaf Volume */}
          <g transform="translate(86, 36) rotate(-14)">
            <rect x="0" y="12" width="128" height="106" rx="8" fill="#065F46" stroke="#FBBF24" strokeWidth="2.2" />
            <rect x="10" y="22" width="108" height="86" rx="4" fill="none" stroke="#F59E0B" strokeOpacity="0.7" strokeWidth="1.2" />
            {/* Gold Geometric Medallion */}
            <circle cx="64" cy="65" r="22" fill="#022C22" stroke="#FBBF24" strokeWidth="1.6" />
            <rect x="50" y="51" width="28" height="28" fill="none" stroke="#FCD34D" strokeWidth="1.2" transform="rotate(45 64 65)" />
            <circle cx="64" cy="65" r="8" fill="#FBBF24" fillOpacity="0.85" />
          </g>
          {/* Second Layered Volume */}
          <g transform="translate(154, 72) rotate(-14)">
            <rect x="0" y="0" width="106" height="88" rx="6" fill="#064E3B" stroke="#FBBF24" strokeWidth="1.8" />
            <rect x="8" y="8" width="90" height="72" rx="3" fill="none" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1" />
            <circle cx="53" cy="44" r="14" fill="#022C22" stroke="#FBBF24" strokeWidth="1.4" />
          </g>
        </svg>
      );

    case 'taswaq':
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="taswaqBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#92400E" />
              <stop offset="45%" stopColor="#4C1D95" />
              <stop offset="100%" stopColor="#09090B" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#taswaqBg)" />
          {/* Wireframe Shopping Cart */}
          <g transform="translate(42, 42)" stroke="#E5E7EB" strokeOpacity="0.7" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 10 H24 L42 82 H118 L134 30 H32" />
            <line x1="48" y1="54" x2="124" y2="54" strokeOpacity="0.4" />
            <circle cx="52" cy="96" r="7" fill="#18181B" />
            <circle cx="108" cy="96" r="7" fill="#18181B" />
          </g>
          {/* Vibrant Shopping Bags */}
          <g transform="translate(158, 34)">
            {/* Amber Bag */}
            <rect x="0" y="24" width="44" height="62" rx="4" fill="#F59E0B" />
            <path d="M12 24 C12 10, 32 10, 32 24" stroke="#FDE68A" strokeWidth="2.5" fill="none" />
            {/* Purple Bag */}
            <rect x="34" y="14" width="52" height="76" rx="4" fill="#9333EA" />
            <path d="M48 14 C48 -2, 72 -2, 72 14" stroke="#E9D5FF" strokeWidth="2.5" fill="none" />
            {/* Coral Bag */}
            <rect x="74" y="30" width="42" height="58" rx="4" fill="#EC4899" />
            <path d="M85 30 C85 16, 105 16, 105 30" stroke="#FBCFE8" strokeWidth="2.5" fill="none" />
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 200" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="defaultProjBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1B1918" />
              <stop offset="100%" stopColor="#0A0A0B" />
            </linearGradient>
          </defs>
          <rect width="320" height="200" fill="url(#defaultProjBg)" />
          <g stroke="#F7F5F0" strokeOpacity="0.06" strokeWidth="1">
            <line x1="0" y1="50" x2="320" y2="50" />
            <line x1="0" y1="100" x2="320" y2="100" />
            <line x1="0" y1="150" x2="320" y2="150" />
            <line x1="80" y1="0" x2="80" y2="200" />
            <line x1="160" y1="0" x2="160" y2="200" />
            <line x1="240" y1="0" x2="240" y2="200" />
          </g>
          <rect x="86" y="38" width="148" height="96" rx="10" fill="#161514" stroke="#D63A2E" strokeOpacity="0.5" strokeWidth="1.4" />
          <rect x="98" y="54" width="60" height="6" rx="3" fill="#D63A2E" fillOpacity="0.9" />
          <rect x="98" y="68" width="112" height="5" rx="2.5" fill="#9E9C96" fillOpacity="0.45" />
          <rect x="98" y="80" width="90" height="5" rx="2.5" fill="#9E9C96" fillOpacity="0.28" />
          <rect x="98" y="96" width="44" height="16" rx="4" fill="#D63A2E" fillOpacity="0.18" stroke="#D63A2E" strokeOpacity="0.55" strokeWidth="1" />
        </svg>
      );
  }
}
