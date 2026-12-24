import React, { useState } from 'react';

const MAP_CLUES = ['X=O(1)', 'BFS→★', 'DP MAP', 'LOOT!', 'GOTO #1'];

/**
 * Full-screen ambient Cartoon Traveler's Map on a Sunlit Wooden Table (pointer-events: none).
 */
export const ClassicDayMapCanvas: React.FC = () => (
  <>
    <div className="ib-surface--light" />
    <div className="ib-fold--light" />
    <div className="ib-sunbeam" />
    <div className="ib-desk-frame" />

    {/* Pinning masking-tape corners holding parchment map to desk */}
    <span className="ib-tape-pin ib-tape-pin--light top-14 -left-3 -rotate-[32deg]" />
    <span className="ib-tape-pin ib-tape-pin--light top-14 -right-3 rotate-[32deg]" />
    <span className="ib-tape-pin ib-tape-pin--light bottom-3 -left-3 rotate-[32deg]" />
    <span className="ib-tape-pin ib-tape-pin--light bottom-3 -right-3 -rotate-[32deg]" />

    {/* Faint parallax hand-inked parchment map layer */}
    <div className="ib-parallax">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-[0.44]"
        aria-hidden="true"
      >
        {/* Subtle parchment coastline islands in corners */}
        <path
          d="M-30 140 Q70 110 110 185 Q148 250 96 310 Q42 365 88 430 Q120 475 62 530 Q10 580 -30 560 Z"
          fill="#d7c299"
          fillOpacity="0.34"
          stroke="#7b5832"
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />
        <path
          d="M1470 120 Q1350 150 1320 230 Q1285 320 1365 375 Q1430 420 1470 390 Z"
          fill="#d7c299"
          fillOpacity="0.32"
          stroke="#7b5832"
          strokeWidth="1.5"
          strokeDasharray="6 4"
        />
        <path
          d="M1470 610 Q1365 620 1315 695 Q1260 775 1335 840 Q1410 895 1470 865 Z"
          fill="#c4d6b8"
          fillOpacity="0.32"
          stroke="#6b5838"
          strokeWidth="1.4"
        />

        {/* Winding dotted explorer treasure trails with gentle animated march */}
        <path
          d="M65 245 Q130 330 82 415 T145 595 T75 765"
          fill="none"
          stroke="#b05626"
          strokeWidth="2.2"
          strokeLinecap="round"
          className="ib-dash-slow"
          opacity="0.58"
        />
        <path
          d="M1370 215 Q1295 325 1348 435 T1315 655 T1375 795"
          fill="none"
          stroke="#3b6e6c"
          strokeWidth="2"
          strokeLinecap="round"
          className="ib-dash-slow"
          opacity="0.5"
        />

        {/* Cute inked mountain peaks & tiny pine tree doodles */}
        <g stroke="#6e5234" fill="#efe2c4" strokeWidth="1.5" opacity="0.55" strokeLinejoin="round">
          <polygon points="48,370 68,334 88,370" />
          <polygon points="74,370 90,344 106,370" />
          <polygon points="1340,340 1362,300 1384,340" />
          <polygon points="1368,340 1386,312 1404,340" />
        </g>

        {/* Faint compass rose watermark */}
        <g transform="translate(136 740)" opacity="0.34" stroke="#6e5234" fill="none" strokeWidth="1.3">
          <circle cx="0" cy="0" r="46" strokeDasharray="3 4" />
          <circle cx="0" cy="0" r="32" />
          <polygon points="0,-42 7,0 0,42 -7,0" fill="#d9a441" fillOpacity="0.32" />
          <polygon points="-42,0 0,-7 42,0 0,7" fill="#6e5234" fillOpacity="0.2" />
        </g>

        {/* Faint X-marks-the-spot treasure doodle */}
        <g transform="translate(1352 720)" stroke="#b05626" strokeWidth="3.2" strokeLinecap="round" opacity="0.46">
          <line x1="-10" y1="-10" x2="10" y2="10" />
          <line x1="10" y1="-10" x2="-10" y2="10" />
        </g>

        {/* Subtle paper coffee-cup ring stain */}
        <circle cx="1295" cy="145" r="34" fill="none" stroke="#9f7245" strokeWidth="3.2" opacity="0.14" />
        <circle cx="1297" cy="143" r="31" fill="none" stroke="#9f7245" strokeWidth="1.2" opacity="0.1" />

        {/* Map legend script along edges */}
        <g fill="#7a5b38" fontFamily="Patrick Hand, Caveat, cursive" opacity="0.58">
          <text x="32" y="135" fontSize="16" transform="rotate(-6 32 135)">Here Be Algorithms</text>
          <text x="1285" y="495" fontSize="15" transform="rotate(6 1285 495)">Sea of Graphs</text>
          <text x="1272" y="838" fontSize="14">Scale: 1 step = O(1)</text>
        </g>

        {/* Floating golden sunlit dust motes */}
        <g fill="#e6a832">
          <circle cx="195" cy="175" r="2.4" className="ib-twinkle" />
          <circle cx="1250" cy="215" r="2.2" className="ib-twinkle-delay" />
          <circle cx="170" cy="520" r="2" className="ib-twinkle-delay" />
          <circle cx="1390" cy="560" r="2.5" className="ib-twinkle" />
        </g>
      </svg>
    </div>
  </>
);

/**
 * 5 Interactive Cartoon Traveler's Tabletop margin props!
 * Click any prop for a bouncy cartoon reaction + speech pop!
 */
export const ClassicDayMapProps: React.FC = () => {
  const [compassNonce, setCompassNonce] = useState(0);
  const [balloonNonce, setBalloonNonce] = useState(0);
  const [lensNonce, setLensNonce] = useState(0);
  const [mugNonce, setMugNonce] = useState(0);
  const [clueIdx, setClueIdx] = useState(0);
  const [clueNonce, setClueNonce] = useState(0);

  return (
    <div className="ib-props-layer" aria-label="Interactive map table props">
      {/* 1. Cartoon Hot-Air Explorer Balloon (Mid-Left Edge) */}
      <button
        type="button"
        onClick={() => setBalloonNonce((n) => n + 1)}
        title="Click to puff the explorer balloon!"
        aria-label="Float hot-air balloon"
        className="ib-prop hidden min-[1360px]:inline-flex left-3 top-[28%] w-[64px] h-[82px]"
      >
        <span key={`b-${balloonNonce}`} className={balloonNonce > 0 ? 'ib-react-hop block' : 'ib-float-a block'}>
          <svg viewBox="0 0 64 82" className="w-[62px] h-[78px] overflow-visible">
            {/* Balloon envelope */}
            <path
              d="M32 8 C12 8 8 28 16 42 C21 50 25 54 26 57 H38 C39 54 43 50 48 42 C56 28 52 8 32 8 Z"
              fill="#ffd84d"
              stroke="#1c2129"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M32 8 C23 8 21 30 29 57 M32 8 C41 8 43 30 35 57" fill="none" stroke="#d9533f" strokeWidth="4.5" strokeLinecap="round" opacity="0.82" />
            <path
              d="M32 8 C12 8 8 28 16 42 C21 50 25 54 26 57 H38 C39 54 43 50 48 42 C56 28 52 8 32 8 Z"
              fill="none"
              stroke="#1c2129"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            {/* Smiling balloon eyes! */}
            <circle cx="27" cy="29" r="2" fill="#1c2129" />
            <circle cx="37" cy="29" r="2" fill="#1c2129" />
            <path d="M28.5 34 Q32 37.5 35.5 34" fill="none" stroke="#1c2129" strokeWidth="1.6" strokeLinecap="round" />
            {/* Ropes & wicker basket */}
            <line x1="27" y1="57" x2="26" y2="65" stroke="#1c2129" strokeWidth="1.6" />
            <line x1="37" y1="57" x2="38" y2="65" stroke="#1c2129" strokeWidth="1.6" />
            <rect x="24" y="65" width="16" height="10" rx="3" fill="#c98842" stroke="#1c2129" strokeWidth="1.9" />
          </svg>
        </span>
        {balloonNonce > 0 && (
          <span key={`bp-${balloonNonce}`} className="ib-prop-pop ib-prop-pop--light">
            WHOOSH!
          </span>
        )}
      </button>

      {/* 2. Spinning Brass Traveler's Compass (Bottom-Left Corner) */}
      <button
        type="button"
        onClick={() => setCompassNonce((n) => n + 1)}
        title="Click to spin the compass!"
        aria-label="Spin brass compass"
        className="ib-prop hidden xl:inline-flex left-4 bottom-6 w-[68px] h-[68px]"
      >
        <span className="block">
          <svg viewBox="0 0 68 68" className="w-[64px] h-[64px] overflow-visible drop-shadow-[2px_3px_0_rgba(28,33,41,0.3)]">
            <circle cx="34" cy="34" r="27" fill="#e6a832" stroke="#1c2129" strokeWidth="2.4" />
            <circle cx="34" cy="34" r="22" fill="#fffaf0" stroke="#1c2129" strokeWidth="1.8" />
            <text x="34" y="19" textAnchor="middle" fontSize="7.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#d9533f">N</text>
            <text x="34" y="53" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#434a54">S</text>
            <text x="16" y="36.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#434a54">W</text>
            <text x="52" y="36.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#434a54">E</text>
            <g key={`c-${compassNonce}`} className={compassNonce > 0 ? 'ib-react-compass' : ''}>
              <polygon points="34,19 38,34 34,37 30,34" fill="#d9533f" stroke="#1c2129" strokeWidth="1.2" strokeLinejoin="round" />
              <polygon points="34,49 38,34 34,31 30,34" fill="#4a5568" stroke="#1c2129" strokeWidth="1.2" strokeLinejoin="round" />
            </g>
            <circle cx="34" cy="34" r="3" fill="#ffd84d" stroke="#1c2129" strokeWidth="1.5" />
          </svg>
        </span>
        {compassNonce > 0 && (
          <span key={`cp-${compassNonce}`} className="ib-prop-pop ib-prop-pop--light">
            NORTH!
          </span>
        )}
      </button>

      {/* 3. Wax-Sealed Treasure Clue Note (Top-Right Margin) */}
      <button
        type="button"
        onClick={() => {
          setClueIdx((i) => (i + 1) % MAP_CLUES.length);
          setClueNonce((n) => n + 1);
        }}
        title="Click to inspect map clue!"
        aria-label="Flip treasure map clue"
        className="ib-prop hidden min-[1360px]:inline-flex right-5 top-[16%]"
      >
        <span
          key={`cl-${clueNonce}`}
          className={`relative px-3 py-2 rounded-[8px] border-2 border-[#1c2129] bg-[#fff8dc] shadow-[2.5px_2.5px_0_#1c2129] rotate-3 ${
            clueNonce > 0 ? 'ib-react-flip' : 'ib-float-b'
          }`}
        >
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#d9533f] border-[1.6px] border-[#1c2129] shadow-[1px_1px_0_#1c2129]" />
          <span className="block font-hand font-bold text-[14px] text-[#1c2129] whitespace-nowrap leading-none pt-0.5">
            {MAP_CLUES[clueIdx]}
          </span>
        </span>
      </button>

      {/* 4. Explorer's Magnifying Glass (Mid-Right Edge) */}
      <button
        type="button"
        onClick={() => setLensNonce((n) => n + 1)}
        title="Click to peek through the lens!"
        aria-label="Zoom magnifying glass"
        className="ib-prop hidden min-[1360px]:inline-flex right-4 top-[48%] w-[64px] h-[66px]"
      >
        <span key={`l-${lensNonce}`} className={lensNonce > 0 ? 'ib-react-hop block' : 'ib-float-b block'}>
          <svg viewBox="0 0 64 66" className="w-[60px] h-[62px] overflow-visible drop-shadow-[2px_3px_0_rgba(28,33,41,0.28)]">
            <line x1="38" y1="38" x2="56" y2="57" stroke="#1c2129" strokeWidth="9" strokeLinecap="round" />
            <line x1="38" y1="38" x2="56" y2="57" stroke="#b5743c" strokeWidth="4.8" strokeLinecap="round" />
            <circle cx="27" cy="27" r="18" fill="rgba(184,226,255,0.62)" stroke="#1c2129" strokeWidth="2.8" />
            <circle cx="27" cy="27" r="13" fill="none" stroke="#ffffff" strokeWidth="2" strokeDasharray="14 26" opacity="0.85" />
            <text x="27" y="28" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#b05626">
              {lensNonce > 0 ? 'X!' : '🔍'}
            </text>
          </svg>
        </span>
        {lensNonce > 0 && (
          <span key={`lp-${lensNonce}`} className="ib-prop-pop ib-prop-pop--light">
            FOUND!
          </span>
        )}
      </button>

      {/* 5. Cozy Steaming Traveler's Coffee Mug (Bottom-Right Corner) */}
      <button
        type="button"
        onClick={() => setMugNonce((n) => n + 1)}
        title="Click to take a sip!"
        aria-label="Sip traveler coffee mug"
        className="ib-prop hidden xl:inline-flex right-5 bottom-6 w-[64px] h-[70px]"
      >
        <span key={`m-${mugNonce}`} className={mugNonce > 0 ? 'ib-react-fizz block' : 'block'}>
          <svg viewBox="0 0 64 70" className="w-[60px] h-[66px] overflow-visible drop-shadow-[2px_3px_0_rgba(28,33,41,0.28)]">
            {/* Rising cartoon steam curls */}
            <path d="M22 20 Q18 13 24 8" fill="none" stroke="#8b7355" strokeWidth="2" strokeLinecap="round" className="ib-steam-1" />
            <path d="M32 18 Q28 11 34 6" fill="none" stroke="#8b7355" strokeWidth="2" strokeLinecap="round" className="ib-steam-2" />
            <path d="M41 21 Q37 14 43 9" fill="none" stroke="#8b7355" strokeWidth="2" strokeLinecap="round" className="ib-steam-3" />
            {/* Handle */}
            <path d="M46 34 C57 34 57 52 46 52" fill="none" stroke="#1c2129" strokeWidth="6" strokeLinecap="round" />
            <path d="M46 34 C56 34 56 52 46 52" fill="none" stroke="#fffdf8" strokeWidth="2.8" strokeLinecap="round" />
            {/* Mug body */}
            <rect x="14" y="26" width="34" height="34" rx="7" fill="#fffdf8" stroke="#1c2129" strokeWidth="2.4" />
            <rect x="16" y="26" width="30" height="7" rx="3" fill="#8b5a2b" stroke="#1c2129" strokeWidth="1.4" />
            {/* Happy mug eyes */}
            <circle cx="25" cy="44" r="2.1" fill="#1c2129" />
            <circle cx="37" cy="44" r="2.1" fill="#1c2129" />
            <path d="M27.5 49 Q31 52.5 34.5 49" fill="none" stroke="#1c2129" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </span>
        {mugNonce > 0 && (
          <span key={`mp-${mugNonce}`} className="ib-prop-pop ib-prop-pop--light">
            SIP!
          </span>
        )}
      </button>
    </div>
  );
};
