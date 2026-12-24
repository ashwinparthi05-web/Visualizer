import React from 'react';

interface AlgoQuestLogoProps {
  isDark: boolean;
}

/**
 * Dual-mode animated vector recreation of the peeking-detective Algo.Quest logo.
 * Light mode: Sunday Print Comic Strip ink & newsprint.
 * Dark mode: Vintage Blueprint Lab navy & luminous cyan/amber accents.
 */
export const AlgoQuestLogo: React.FC<AlgoQuestLogoProps> = ({ isDark }) => {
  const ink = isDark ? '#0B1220' : '#1C2129';
  const hatOutline = isDark ? '#141A26' : '#1C2129';
  const plateFill = isDark ? '#0E1F38' : '#FFFDF8';
  const plateStroke = isDark ? '#7FD8FF' : '#1C2129';
  const plateText = isDark ? '#EAF4FF' : '#1C2129';
  const plateDot = isDark ? '#F2B84B' : '#1C2129';
  const lensGlass = isDark ? 'rgba(127, 216, 255, 0.28)' : 'url(#aq-logo-lens)';

  return (
    <svg
      viewBox="0 0 200 76"
      fill="none"
      className="h-[54px] sm:h-[56px] w-auto block overflow-visible shrink-0 select-none"
      role="img"
      aria-label="Algo.Quest"
    >
      <defs>
        <pattern
          id="aq-logo-plaid"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(14)"
        >
          <rect width="6" height="6" fill="#C49A68" />
          <line x1="0" y1="0" x2="0" y2="6" stroke="#6E4C2D" strokeWidth="1.2" opacity="0.6" />
          <line x1="0" y1="0" x2="6" y2="0" stroke="#6E4C2D" strokeWidth="1.1" opacity="0.52" />
        </pattern>

        <linearGradient id="aq-logo-skin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8D8B5" />
          <stop offset="65%" stopColor="#F5CFA6" />
          <stop offset="100%" stopColor="#E2B386" />
        </linearGradient>

        <linearGradient id="aq-logo-coat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C49C6F" />
          <stop offset="55%" stopColor="#B89062" />
          <stop offset="100%" stopColor="#9A7248" />
        </linearGradient>

        <linearGradient id="aq-logo-lens" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F4FAFC" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#C9DFE8" stopOpacity="0.82" />
        </linearGradient>

        <filter id="aq-logo-plate-glow" x="-10%" y="-20%" width="120%" height="140%">
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="2.4"
            floodColor="#7FD8FF"
            floodOpacity="0.38"
          />
        </filter>
      </defs>

      {/* Subtle nameplate offset shadow (light mode only) */}
      {!isDark && (
        <rect
          x="6.5"
          y="38.5"
          width="192"
          height="35"
          rx="11"
          fill="#1C2129"
          className="logo-nameplate-shadow"
        />
      )}

      {/* === 1. PEEKING VINTAGE COMIC DETECTIVE (behind nameplate top edge) === */}
      <g className="logo-detective-body">
        {/* Back trench coat shoulders peeking above plate */}
        <path
          d="M66 39 C67 28 73 24 84 22 L114 22 C123 24 128 28 130 39 Z"
          fill="url(#aq-logo-coat)"
          stroke={hatOutline}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Shoulder ink hatching */}
        <path
          d="M73 30 L79 27 M72 34 L79 31 M121 29 L126 32 M119 33 L125 36"
          stroke={ink}
          strokeWidth="0.95"
          opacity="0.45"
          strokeLinecap="round"
        />

        {/* Shirt V & dark tie peeking at throat */}
        <path
          d="M95 27 L101 37 L106 27 Z"
          fill="#FFFDF8"
          stroke={hatOutline}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <polygon
          points="99,29 102.5,29 101.8,37 99.6,37"
          fill="#5B3922"
          stroke={hatOutline}
          strokeWidth="0.8"
        />

        {/* Upturned trench coat lapels framing the neck */}
        <path
          d="M84 21 L95 31 L87 37 L77 25 Z"
          fill="#B08657"
          stroke={hatOutline}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M113 21 L106 31 L113 36 L120 26 Z"
          fill="#9A7248"
          stroke={hatOutline}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Right sleeve reaching slightly toward magnifying glass */}
        <path
          d="M114 29 L126 33 L129 39 L115 39 Z"
          fill="#9A7248"
          stroke={hatOutline}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Left ear */}
        <ellipse
          cx="86.5"
          cy="18.5"
          rx="3"
          ry="3.8"
          fill="url(#aq-logo-skin)"
          stroke={hatOutline}
          strokeWidth="1.7"
        />
        <path
          d="M86 17.2 C87.1 17.6 87.2 19.3 86 19.8"
          stroke="#9E6E47"
          strokeWidth="0.9"
          fill="none"
          strokeLinecap="round"
        />

        {/* 3/4-angled determined detective head */}
        <path
          d="M87 14 C87 9 96 6 105 8 C113 10 115 17 113 23.5 C111 29.2 104.5 31.5 98 30 C91.5 28.5 87 23.5 87 14 Z"
          fill="url(#aq-logo-skin)"
          stroke={hatOutline}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Warm jawline shading */}
        <path
          d="M90 23.5 C93.5 28.3 102.5 30 109.5 26"
          stroke="#D7A172"
          strokeWidth="1.8"
          fill="none"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Dark brown hair peeking under brim */}
        <path
          d="M87 15 L89.5 11.5 L92 14.5 L88 18 Z"
          fill="#4A2E1A"
          stroke={hatOutline}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />

        {/* Furrowed determined eyebrows */}
        <path
          d="M96 15.2 L101.6 16.5"
          stroke="#3E2514"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M105.5 16.3 L110.2 14.9"
          stroke="#3E2514"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Sharp eyes glancing right toward magnifying glass */}
        <ellipse cx="99.6" cy="18.3" rx="1.25" ry="1.6" fill={ink} />
        <ellipse cx="107.4" cy="18" rx="1.2" ry="1.55" fill={ink} />
        <circle cx="100" cy="17.8" r="0.45" fill="#FFFDF8" />
        <circle cx="107.8" cy="17.5" r="0.45" fill="#FFFDF8" />

        {/* Defined 3/4 nose */}
        <path
          d="M104 17.5 C106.5 20.3 106.8 22.3 103.5 22.7"
          stroke={hatOutline}
          strokeWidth="1.55"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Prominent bushy dark-brown mustache */}
        <path
          d="M94.5 25.4 C97 22.6 101.5 22.7 104 24.3 C106.5 22.6 110.5 22.9 112.2 25.5 C109.2 27.6 105.5 27.1 103.8 26 C101.6 27.5 97.2 27.6 94.5 25.4 Z"
          fill="#432A18"
          stroke={hatOutline}
          strokeWidth="1.35"
          strokeLinejoin="round"
        />
        {/* Subtle mustache bristle lines */}
        <path
          d="M97.6 24.8 L98.5 26.2 M100.8 24.5 L101.2 26.2 M106.2 24.4 L105.8 26.1 M109 24.7 L108.5 26.1"
          stroke="#6A462B"
          strokeWidth="0.8"
          strokeLinecap="round"
          opacity="0.7"
        />

        {/* Plaid Deerstalker Hat */}
        {/* Back visor */}
        <path
          d="M78 13.5 C80 9.8 87 9 91 12.2 C86 14 81 14.8 78 13.5 Z"
          fill="#9E7449"
          stroke={hatOutline}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Main plaid crown */}
        <path
          d="M84 12.5 C85 3.5 111 2.2 115 11.2 Z"
          fill="url(#aq-logo-plaid)"
          stroke={hatOutline}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Crown seam curve */}
        <path
          d="M99 4.5 C98 7 98 9.8 98.5 11.8"
          stroke="#6E4C2D"
          strokeWidth="1.15"
          opacity="0.65"
          fill="none"
        />
        {/* Front curved visor */}
        <path
          d="M92 12.2 C101 9.5 113.5 9.8 122 13.6 C115 16.5 103 16 92 12.2 Z"
          fill="#9E7449"
          stroke={hatOutline}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* Top button knot */}
        <ellipse
          cx="99.5"
          cy="4"
          rx="2.6"
          ry="1.6"
          fill="#8A613B"
          stroke={hatOutline}
          strokeWidth="1.4"
        />
      </g>

      {/* === 2. ROUNDED Algo.Quest NAMEPLATE === */}
      <g
        className="logo-nameplate"
        filter={isDark ? 'url(#aq-logo-plate-glow)' : undefined}
      >
        <rect
          x="4"
          y="36"
          width="192"
          height="35"
          rx="11"
          fill={plateFill}
          stroke={plateStroke}
          strokeWidth={isDark ? 2 : 2.6}
        />
        {isDark && (
          <>
            <path d="M12 40 H19 M181 40 H188" stroke="#F2B84B" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
            <path d="M12 67 H19 M181 67 H188" stroke="#F2B84B" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
          </>
        )}
        <text
          x="100"
          y="59.8"
          textAnchor="middle"
          fontSize="24"
          fontWeight="700"
          letterSpacing="-0.025em"
          fontFamily="var(--font-display)"
          fill={plateText}
        >
          Algo
          <tspan fill={plateDot}>.</tspan>
          Quest
        </text>
      </g>

      {/* === 3. FOREGROUND GLOVED HANDS & MAGNIFYING GLASS (overlapping top border) === */}
      {/* Left dark-brown gloved hand gripping top edge */}
      <g className="logo-detective-body">
        <path
          d="M67 34.5 C67.2 31.8 70.5 31 73 31.8 C75.2 31 78.3 31.4 79.8 32.8 C81.8 32.4 84 33.4 84 35.8 C84 38.2 82.4 39.8 79.8 39.8 L70.2 39.8 C67.8 39.8 66.8 37.8 67 34.5 Z"
          fill="#704B2D"
          stroke={hatOutline}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        {/* 4 distinct finger knuckles */}
        <path
          d="M71.4 32.2 L71.4 38.8 M75.3 32 L75.3 39 M79.2 32.7 L79.2 38.9"
          stroke={hatOutline}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path
          d="M69 34.2 H70.2 M72.8 34 H74.2 M76.7 34 H78.1 M80.6 34.6 H82"
          stroke="#9A6D46"
          strokeWidth="0.95"
          strokeLinecap="round"
          opacity="0.7"
        />
      </g>

      {/* Right magnifying glass + gripping gloved fist */}
      <g className="logo-detective-lens" style={{ transformOrigin: '128px 34px' }}>
        {/* Handle connecting fist to lens rim */}
        <line
          x1="128"
          y1="34"
          x2="135"
          y2="25"
          stroke={hatOutline}
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        <line
          x1="128"
          y1="34"
          x2="135"
          y2="25"
          stroke="#4F3420"
          strokeWidth="3.4"
          strokeLinecap="round"
        />

        {/* Ferrule collar */}
        <line
          x1="133.5"
          y1="26.5"
          x2="136.2"
          y2="23.2"
          stroke="#9AA7B2"
          strokeWidth="4.2"
          strokeLinecap="round"
        />

        {/* Tilted oval metallic magnifying glass */}
        <g transform="rotate(-14 140 17.5)">
          <ellipse
            cx="140"
            cy="17.5"
            rx="10.2"
            ry="12.2"
            fill={lensGlass}
            stroke="#9AA7B2"
            strokeWidth="3.4"
          />
          <ellipse
            cx="140"
            cy="17.5"
            rx="11.4"
            ry="13.4"
            fill="none"
            stroke={hatOutline}
            strokeWidth="1.8"
          />
          <ellipse
            cx="140"
            cy="17.5"
            rx="8.3"
            ry="10.2"
            fill="none"
            stroke={isDark ? '#7FD8FF' : '#6A7884'}
            strokeWidth="0.9"
            opacity={isDark ? 0.75 : 0.6}
          />
          {/* Curved glass reflection glint */}
          <g className="logo-lens-glint">
            <path
              d="M134.8 14 A7.5 9.2 0 0 1 141 9"
              stroke="#FFFFFF"
              strokeWidth="2.3"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="144.2" cy="11.8" r="1.1" fill="#FFFFFF" opacity="0.9" />
          </g>
        </g>

        {/* Right gloved fist overlapping top edge of nameplate */}
        <path
          d="M120 33.5 C120 30.2 123 29 126.5 29.4 C130 29.2 132.8 31 133 34.4 C133.2 38 131.2 40.5 127.4 40.6 C123 40.7 120 38.4 120 33.5 Z"
          fill="#704B2D"
          stroke={hatOutline}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M123.5 31.8 C126.5 32 129.5 32 131.6 32.8 M123.2 35 C126.4 35.2 129.6 35.2 131.8 35.8 M123.8 38 C126.6 38.2 129 38.2 130.8 38.4"
          stroke={hatOutline}
          strokeWidth="1.25"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
};
