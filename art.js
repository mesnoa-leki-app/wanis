/* Original vector illustrations in the mockup's style. No third-party art. */
const ART = {
  logo(size = 120, light = false) {
    const stroke = light ? "#ffffff" : "#9cc0ff";
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${light ? "#ffffff" : "#cfe2ff"}"/>
          <stop offset="100%" stop-color="${light ? "#9cc0ff" : "#5b8cff"}"/>
        </linearGradient>
        <filter id="lgGlow"><feGaussianBlur stdDeviation="2.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      </defs>
      <g filter="url(#lgGlow)" stroke="url(#lg1)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M78 96c0-10-6-15-6-24 0-6 4-8 4-14 0-14-11-24-25-24S26 44 26 58c0 12 7 15 7 22v16"/>
        <path d="M33 96h45"/>
        <path d="M60 46c-4-4-11-2-11 4 0 5 6 9 11 13 5-4 11-8 11-13 0-6-7-8-11-4z" fill="url(#lg1)" fill-opacity=".18"/>
      </g>
    </svg>`;
  },
  boy(size = 200) {
    return `<svg width="${size}" height="${size * 0.92}" viewBox="0 0 200 184" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3f6fe0" stop-opacity=".55"/><stop offset="100%" stop-color="#1b2f6b" stop-opacity=".15"/></linearGradient>
        <linearGradient id="hood" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2b3f74"/><stop offset="100%" stop-color="#16224a"/></linearGradient>
        <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f3c9a6"/><stop offset="100%" stop-color="#dcae8a"/></linearGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1d2540"/><stop offset="100%" stop-color="#0e1428"/></linearGradient>
      </defs>
      <circle cx="100" cy="92" r="84" fill="url(#bg1)"/>
      <path d="M28 184c6-30 34-46 72-46s66 16 72 46z" fill="url(#hood)"/>
      <path d="M74 128h52v18c0 10-52 10-52 0z" fill="#0f1730" opacity=".6"/>
      <ellipse cx="100" cy="92" rx="42" ry="46" fill="url(#skin)"/>
      <path d="M58 88c-2-30 16-46 42-46s44 16 42 46c-6-14-14-20-24-20-8 0-12 6-18 6s-10-6-18-6c-10 0-18 6-24 20z" fill="url(#hair)"/>
      <path d="M76 96c4-4 10-4 14 0M110 96c4-4 10-4 14 0" stroke="#3b2a22" stroke-width="3" stroke-linecap="round"/>
      <path d="M88 114c8 6 16 6 24 0" stroke="#3b2a22" stroke-width="3" stroke-linecap="round"/>
      <path d="M56 84c0-14 4-24 4-24" stroke="#0e1428" stroke-width="10" stroke-linecap="round" opacity=".9"/>
      <path d="M144 84c0-14-4-24-4-24" stroke="#0e1428" stroke-width="10" stroke-linecap="round" opacity=".9"/>
      <path d="M46 82c0-22 24-34 54-34s54 12 54 34" stroke="#e6efff" stroke-width="6" stroke-linecap="round" fill="none" opacity=".85"/>
      <rect x="34" y="76" width="22" height="34" rx="11" fill="#e6efff" opacity=".9"/>
      <rect x="144" y="76" width="22" height="34" rx="11" fill="#e6efff" opacity=".9"/>
      <circle cx="170" cy="40" r="5" fill="#9cc0ff" opacity=".8"/>
      <circle cx="26" cy="52" r="3.5" fill="#9cc0ff" opacity=".6"/>
    </svg>`;
  },
  plant(size = 170) {
    return `<svg width="${size}" height="${size * 0.8}" viewBox="0 0 170 136" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7fe3b0"/><stop offset="100%" stop-color="#2f9e7a"/></linearGradient>
        <linearGradient id="pot" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2f4a8f"/><stop offset="100%" stop-color="#16224a"/></linearGradient>
        <radialGradient id="pglow"><stop offset="0%" stop-color="#7aa8ff" stop-opacity=".45"/><stop offset="100%" stop-color="#7aa8ff" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="85" cy="112" rx="62" ry="16" fill="url(#pglow)"/>
      <path d="M85 96c0-26 10-44 30-56-4 26-14 42-30 56z" fill="url(#leaf)"/>
      <path d="M85 96c0-26-10-44-30-56 4 26 14 42 30 56z" fill="url(#leaf)" opacity=".85"/>
      <path d="M85 100c0-30 6-52 6-52" stroke="#1f6b52" stroke-width="3" stroke-linecap="round"/>
      <path d="M56 96h58l-7 32a8 8 0 0 1-8 7H71a8 8 0 0 1-8-7z" fill="url(#pot)"/>
      <path d="M52 92h66v10a4 4 0 0 1-4 4H56a4 4 0 0 1-4-4z" fill="#3a5aa8"/>
      <path d="M136 54c-5-5-13-2-13 5 0 6 7 10 13 15 6-5 13-9 13-15 0-7-8-10-13-5z" fill="#9cc0ff" opacity=".8"/>
    </svg>`;
  },
  bubbles(size = 170) {
    return `<svg width="${size}" height="${size * 0.82}" viewBox="0 0 170 140" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="b1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8fb8ff"/><stop offset="100%" stop-color="#3f6fe0"/></linearGradient>
        <linearGradient id="b2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#dbe7ff"/><stop offset="100%" stop-color="#a8c4ff"/></linearGradient>
      </defs>
      <rect x="14" y="18" width="86" height="56" rx="20" fill="url(#b2)"/>
      <path d="M30 74l-6 14 18-8z" fill="#b7cdff"/>
      <rect x="58" y="46" width="96" height="62" rx="22" fill="url(#b1)"/>
      <path d="M138 108l8 14-20-8z" fill="#3f6fe0"/>
      <path d="M106 66c-4-4-11-2-11 4 0 5 6 9 11 12 5-3 11-7 11-12 0-6-7-8-11-4z" fill="#ffffff" opacity=".95"/>
      <circle cx="78" cy="40" r="3" fill="#3f6fe0" opacity=".5"/>
      <circle cx="90" cy="40" r="3" fill="#3f6fe0" opacity=".35"/>
      <circle cx="102" cy="40" r="3" fill="#3f6fe0" opacity=".25"/>
    </svg>`;
  },
  podium(size = 170) {
    return `<svg width="${size}" height="${size * 0.8}" viewBox="0 0 170 136" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="pod" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3f6fe0"/><stop offset="100%" stop-color="#16224a"/></linearGradient>
        <radialGradient id="podglow"><stop offset="0%" stop-color="#7aa8ff" stop-opacity=".4"/><stop offset="100%" stop-color="#7aa8ff" stop-opacity="0"/></radialGradient>
      </defs>
      <ellipse cx="85" cy="116" rx="66" ry="14" fill="url(#podglow)"/>
      <rect x="18" y="82" width="34" height="34" rx="6" fill="url(#pod)" opacity=".75"/>
      <rect x="56" y="64" width="34" height="52" rx="6" fill="url(#pod)"/>
      <rect x="94" y="46" width="34" height="70" rx="6" fill="url(#pod)" opacity=".9"/>
      <path d="M128 46v-30" stroke="#9cc0ff" stroke-width="3" stroke-linecap="round"/>
      <path d="M128 16l22 8-22 8z" fill="#8fb8ff"/>
      <path d="M73 82l4 8 9 1-6 6 2 9-9-5-9 5 2-9-6-6 9-1z" fill="#ffd479"/>
      <path d="M18 116h120" stroke="#9cc0ff" stroke-width="2" opacity=".3"/>
    </svg>`;
  },
  bot(size = 40) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <defs><linearGradient id="botg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7aa8ff"/><stop offset="100%" stop-color="#3f6fe0"/></linearGradient></defs>
      <rect x="4" y="10" width="32" height="26" rx="10" fill="url(#botg)"/>
      <circle cx="15" cy="22" r="3.2" fill="#0b1330"/>
      <circle cx="25" cy="22" r="3.2" fill="#0b1330"/>
      <path d="M17 30c2 1.6 4 1.6 6 0" stroke="#0b1330" stroke-width="2" stroke-linecap="round"/>
      <path d="M20 10V5" stroke="#9cc0ff" stroke-width="2" stroke-linecap="round"/>
      <circle cx="20" cy="4" r="2.4" fill="#9cc0ff"/>
    </svg>`;
  },
  avatar(size = 96) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <defs><linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#6f9bff"/><stop offset="100%" stop-color="#2b4a9e"/></linearGradient></defs>
      <circle cx="48" cy="48" r="46" fill="url(#avg)" opacity=".9"/>
      <circle cx="48" cy="40" r="15" fill="#0b1330" opacity=".55"/>
      <path d="M20 82c4-16 16-24 28-24s24 8 28 24z" fill="#0b1330" opacity=".55"/>
    </svg>`;
  },
};
ART.ico = {
  home: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/></svg>`,
  chat: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16v10H9l-5 4z"/></svg>`,
  bulb: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3 11h6a6 6 0 0 0-3-11z"/></svg>`,
  user: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c2-4 5-6 8-6s6 2 8 6"/></svg>`,
  bell: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 19a2 2 0 0 0 4 0"/></svg>`,
  menu: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  target: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/></svg>`,
  chart: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>`,
  smile: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="8"/><path d="M9 10h.01M15 10h.01M9 15c1 1.4 2 2 3 2s2-.6 3-2"/></svg>`,
  heart: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 20s-7-4.6-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.4-7 9-7 9z"/></svg>`,
  plus: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
  send: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l16-8-6 16-3-7z"/></svg>`,
  back: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>`,
  sun: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19"/></svg>`,
  moon: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 14a8 8 0 1 1-9-10 6.5 6.5 0 0 0 9 10z"/></svg>`,
  users: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M3 20c1.6-3.4 3.9-5 6-5s4.4 1.6 6 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 15c2.4.2 4.2 1.8 5 5"/></svg>`,
  shield: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.2-2.8 7.4-7 9-4.2-1.6-7-4.8-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>`,
  check: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>`,
  logout: (s = 20) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4h4v16h-4"/><path d="M10 8l-4 4 4 4"/><path d="M6 12h9"/></svg>`,
};
ART.face = (kind, s = 34) => {
  const fills = { low: "#f7c948", anxious: "#f7c948", ok: "#f7c948", good: "#f7c948", great: "#f7c948" };
  const eye = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="2.4" fill="#2a2418"/>`;
  const feats = {
    low: `${eye(15, 20)}${eye(25, 20)}<path d="M16 30c3-3 6-3 9 0" stroke="#2a2418" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M11 15c2-2 4-2 6 0M23 15c2-2 4-2 6 0" stroke="#2a2418" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    anxious: `${eye(15, 20)}${eye(25, 20)}<path d="M15 31c4-2 7-2 10 0" stroke="#2a2418" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M12 14c2-3 5-3 7-1M21 13c2-2 5-2 7 1" stroke="#2a2418" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    ok: `${eye(15, 20)}${eye(25, 20)}<path d="M16 29h8" stroke="#2a2418" stroke-width="2" stroke-linecap="round"/>`,
    good: `${eye(15, 20)}${eye(25, 20)}<path d="M15 27c2 4 8 4 10 0" stroke="#2a2418" stroke-width="2" stroke-linecap="round" fill="none"/>`,
    great: `<path d="M12 21l3-2 3 2M22 21l3-2 3 2" stroke="#2a2418" stroke-width="2" stroke-linecap="round" fill="none"/><path d="M14 27c3 5 9 5 12 0" stroke="#2a2418" stroke-width="2" stroke-linecap="round" fill="none"/>`,
  };
  return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="${fills[kind] || "#f7c948"}"/>${feats[kind] || feats.ok}</svg>`;
};
