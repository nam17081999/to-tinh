export function CourtArt() {
  return (
    <svg
      viewBox="0 0 400 500"
      role="img"
      aria-label="Khung tranh pastel với hai cây vợt, quả cầu và những bông hoa"
    >
      <defs>
        <linearGradient id="court-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#efe3fb" />
          <stop offset="55%" stopColor="#fff8f2" />
          <stop offset="100%" stopColor="#fbe4ea" />
        </linearGradient>
        <linearGradient id="court-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8d7f5" />
          <stop offset="100%" stopColor="#d5bde8" />
        </linearGradient>
        <linearGradient id="court-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5dfb8" />
          <stop offset="50%" stopColor="#d9b382" />
          <stop offset="100%" stopColor="#b8864e" />
        </linearGradient>
        <radialGradient id="court-sun" cx="50%" cy="20%" r="50%">
          <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#fff6d8" stopOpacity="0" />
        </radialGradient>
        <pattern id="court-net" width="9" height="9" patternUnits="userSpaceOnUse">
          <path d="M0 0H9M0 0V9" stroke="#b79ad6" strokeWidth="0.7" opacity="0.55" />
        </pattern>
        <g id="court-flower">
          <circle cx="0" cy="-5.5" r="4.6" fill="#e8b7c8" />
          <circle cx="5.2" cy="-1.7" r="4.6" fill="#e8b7c8" />
          <circle cx="3.2" cy="4.5" r="4.6" fill="#e8b7c8" />
          <circle cx="-3.2" cy="4.5" r="4.6" fill="#e8b7c8" />
          <circle cx="-5.2" cy="-1.7" r="4.6" fill="#e8b7c8" />
          <circle cx="0" cy="0" r="2.9" fill="#d9b382" />
        </g>
        <g id="court-leaf">
          <path d="M0 0 Q10 -8 18 0 Q8 9 0 0Z" fill="#b9d3c1" opacity="0.8" />
        </g>
      </defs>

      <rect width="400" height="500" fill="url(#court-sky)" />
      <circle cx="200" cy="116" r="126" fill="url(#court-sun)" />

      <path
        d="M26 331 Q120 310 200 316 Q286 321 374 338 L374 424 Q286 408 200 408 Q112 408 26 424Z"
        fill="url(#court-floor)"
        opacity="0.95"
      />
      <path d="M34 426 L366 426 L338 500 L62 500Z" fill="#e3d1f2" opacity="0.86" />
      <path
        d="M48 438 H352 M66 464 H334 M86 490 H314"
        stroke="#fffaf4"
        strokeWidth="1.5"
        opacity="0.72"
      />
      <path
        d="M126 424 L110 500 M274 424 L290 500 M200 414 V500"
        stroke="#fffaf4"
        strokeWidth="1.2"
        opacity="0.58"
      />

      <path d="M200 176 V398" stroke="#8f6fa8" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M200 201 H336 M200 201 V366 M200 366 H336"
        stroke="#8f6fa8"
        strokeWidth="2"
        opacity="0.65"
      />
      <rect x="200" y="201" width="136" height="165" fill="url(#court-net)" opacity="0.78" />
      <path
        d="M200 198 L336 198"
        stroke="#fffaf4"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.9"
      />

      <g transform="rotate(-18 121 300)">
        <ellipse
          cx="121"
          cy="276"
          rx="39"
          ry="54"
          fill="#fffaf4"
          fillOpacity="0.42"
          stroke="url(#court-gold)"
          strokeWidth="5"
        />
        <path d="M121 330 V424" stroke="#6b4a7a" strokeWidth="7" strokeLinecap="round" />
        <path d="M104 411 H138" stroke="#6b4a7a" strokeWidth="7" strokeLinecap="round" />
        <path
          d="M104 255 L138 297 M138 255 L104 297 M121 234 V318 M102 276 H140"
          stroke="#d8c2ea"
          strokeWidth="0.9"
          opacity="0.7"
        />
      </g>

      <g transform="rotate(15 291 314)">
        <ellipse
          cx="291"
          cy="292"
          rx="35"
          ry="49"
          fill="#fffaf4"
          fillOpacity="0.38"
          stroke="url(#court-gold)"
          strokeWidth="5"
        />
        <path d="M291 341 V426" stroke="#6b4a7a" strokeWidth="7" strokeLinecap="round" />
        <path d="M275 414 H307" stroke="#6b4a7a" strokeWidth="7" strokeLinecap="round" />
        <path
          d="M277 273 L305 311 M305 273 L277 311 M291 254 V330"
          stroke="#d8c2ea"
          strokeWidth="0.9"
          opacity="0.7"
        />
      </g>

      <g transform="translate(160 397) rotate(-12)">
        <path d="M20 0 L4 38 H36Z" fill="#fffaf4" stroke="#cbb7e8" strokeWidth="1.5" />
        <path
          d="M20 1 L12 38 M20 1 L20 38 M20 1 L28 38"
          stroke="#d9b382"
          strokeWidth="1"
          opacity="0.8"
        />
        <path
          d="M10 38 H30 L34 48 H6Z"
          fill="#f6d6de"
          stroke="#c94f5c"
          strokeWidth="1.5"
        />
        <path d="M12 52 H28" stroke="#c94f5c" strokeWidth="2" strokeLinecap="round" />
      </g>

      <path
        d="M42 214 Q34 252 45 276"
        stroke="#9b7dbb"
        strokeWidth="1.4"
        fill="none"
        opacity="0.55"
      />
      <use href="#court-flower" transform="translate(42 205) scale(1.05)" />
      <use href="#court-leaf" transform="translate(46 235) rotate(-24) scale(0.8)" />
      <use href="#court-leaf" transform="translate(35 252) rotate(196) scale(0.7)" />

      <path
        d="M356 268 Q365 306 351 330"
        stroke="#9b7dbb"
        strokeWidth="1.4"
        fill="none"
        opacity="0.5"
      />
      <use href="#court-flower" transform="translate(357 258) scale(0.92)" />
      <use href="#court-leaf" transform="translate(352 292) rotate(28) scale(0.72)" />

      <use href="#court-flower" transform="translate(105 156) scale(0.6)" opacity="0.75" />
      <use href="#court-flower" transform="translate(310 150) scale(0.72)" opacity="0.7" />
      <use href="#court-flower" transform="translate(72 340) scale(0.58)" opacity="0.6" />

      <g fill="#e8a5b4" opacity="0.65">
        <path d="M84 110 q7 -6 12 0 q-5 7 -12 0Z" />
        <path d="M326 200 q7 -6 12 0 q-5 7 -12 0Z" />
        <path d="M250 118 q5 -5 9 0 q-4 6 -9 0Z" />
      </g>
      <g fill="#cbb7e8" opacity="0.55">
        <path d="M140 96 q5 -5 9 0 q-4 6 -9 0Z" />
        <path d="M302 340 q5 -5 9 0 q-4 6 -9 0Z" />
        <path d="M92 286 q5 -5 9 0 q-4 6 -9 0Z" />
      </g>
    </svg>
  );
}

export function RingSVG() {
  return (
    <svg
      viewBox="0 0 200 200"
      role="img"
      aria-label="Chiếc nhẫn vàng với viên đá tím"
    >
      <defs>
        <linearGradient id="ring-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f8e7c6" />
          <stop offset="32%" stopColor="#d9b382" />
          <stop offset="64%" stopColor="#b8864e" />
          <stop offset="100%" stopColor="#f0d9b5" />
        </linearGradient>
        <radialGradient id="ring-gem" cx="34%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#f4e8ff" />
          <stop offset="32%" stopColor="#cba7ef" />
          <stop offset="68%" stopColor="#8d5fc0" />
          <stop offset="100%" stopColor="#5f3f6e" />
        </radialGradient>
        <filter id="ring-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <ellipse cx="100" cy="151" rx="43" ry="9" fill="#5f3f6e" opacity="0.12" />
      <circle
        cx="100"
        cy="115"
        r="45"
        fill="none"
        stroke="url(#ring-gold)"
        strokeWidth="12"
      />
      <circle
        cx="100"
        cy="115"
        r="45"
        fill="none"
        stroke="#fff6e4"
        strokeWidth="1.8"
        opacity="0.72"
      />
      <path
        d="M100 47 L72 76 L100 102 L128 76Z"
        fill="url(#ring-gem)"
        stroke="#f0d9b5"
        strokeWidth="2"
        filter="url(#ring-glow)"
      />
      <path d="M100 47 L100 102 M72 76 L128 76" stroke="#f5e9ff" strokeWidth="0.9" opacity="0.6" />
      <path d="M100 47 L86 76 L100 102 L114 76Z" fill="#fff" opacity="0.12" />
      <circle cx="100" cy="115" r="2.8" fill="#fff6e4" opacity="0.85" />
      <g fill="#fff6d8">
        <path
          d="M100 15 l2.4 7.6 7.6 2.4-7.6 2.4-2.4 7.6-2.4-7.6-7.6-2.4 7.6-2.4Z"
          opacity="0.95"
        />
        <path
          d="M35 58 l1.6 5 5 1.6-5 1.6-1.6 5-1.6-5-5-1.6 5-1.6Z"
          opacity="0.7"
        />
        <path
          d="M164 66 l1.4 4.4 4.4 1.4-4.4 1.4-1.4 4.4-1.4-4.4-4.4-1.4 4.4-1.4Z"
          opacity="0.65"
        />
      </g>
    </svg>
  );
}

export function Flower({ className = "" }) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      <path d="M40 54 Q36 66 42 78" stroke="#9b7dbb" strokeWidth="1.4" fill="none" opacity="0.55" />
      <path d="M42 63 Q52 58 58 64 Q50 70 42 63Z" fill="#b9d3c1" opacity="0.8" />
      <g transform="translate(40 38)">
        <ellipse cx="0" cy="-14" rx="9" ry="14" fill="#e8b7c8" opacity="0.9" />
        <ellipse cx="13" cy="-4" rx="9" ry="14" fill="#d9c7f2" opacity="0.9" transform="rotate(72)" />
        <ellipse cx="8" cy="12" rx="9" ry="14" fill="#e8b7c8" opacity="0.9" transform="rotate(144)" />
        <ellipse cx="-8" cy="12" rx="9" ry="14" fill="#d9c7f2" opacity="0.9" transform="rotate(216)" />
        <ellipse cx="-13" cy="-4" rx="9" ry="14" fill="#e8b7c8" opacity="0.9" transform="rotate(288)" />
        <circle cx="0" cy="0" r="5.5" fill="#d9b382" />
        <circle cx="-1.5" cy="-1.5" r="2" fill="#f0d9b5" />
      </g>
    </svg>
  );
}

export function Shuttlecock({ size = 22, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 3.2 7.2 13.2h9.6L12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M7.2 13.2 4.8 6.6M9.6 13.2 8.4 4.8M14.4 13.2l1.2-8.4M16.8 13.2l2.4-6.6"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <path
        d="M8.4 13.2h7.2l1.5 3.3c.3.7-.2 1.5-1 1.5H7.9c-.8 0-1.3-.8-1-1.5l1.5-3.3Z"
        fill="currentColor"
        opacity="0.14"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path d="M9.2 18h5.6M10 20.2h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowDown({ className = "" }) {
  return (
    <svg
      viewBox="0 0 20 30"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path d="M10 2v23" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="m4 19 6 7 6-7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
