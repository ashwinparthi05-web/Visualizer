import React, { useState } from 'react';

const LAB_NOTES = ['O(1)??', '☕→BUG', '2ⁿ! RUN', 'E=O(n²)', 'SHIP IT!'];

/**
 * Full-screen ambient Mad Scientist Blueprint chalk schematic layer (pointer-events: none).
 */
export const NightLabCanvas: React.FC = () => (
  <>
    <div className="ib-surface--dark" />
    <div className="ib-fold--dark" />
    <div className="ib-bp-sweep" />
    <div className="ib-bp-frame" />

    {/* Pinning masking-tape corners */}
    <span className="ib-tape-pin ib-tape-pin--dark top-14 -left-3 -rotate-[32deg]" />
    <span className="ib-tape-pin ib-tape-pin--dark top-14 -right-3 rotate-[32deg]" />
    <span className="ib-tape-pin ib-tape-pin--dark bottom-3 -left-3 rotate-[32deg]" />
    <span className="ib-tape-pin ib-tape-pin--dark bottom-3 -right-3 -rotate-[32deg]" />

    {/* Faint parallax chalk schematics */}
    <div className="ib-parallax">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-[0.42]"
        aria-hidden="true"
      >
        {/* Top-left rotating atomic orbit schematic */}
        <g transform="translate(115 190)" opacity="0.55">
          <circle cx="0" cy="0" r="6" fill="#7fd8ff" opacity="0.6" />
          <g className="ib-spin-slow">
            <ellipse cx="0" cy="0" rx="56" ry="20" fill="none" stroke="#7fd8ff" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="56" cy="0" r="3.5" fill="#f2b84b" />
          </g>
          <g className="ib-spin-rev">
            <ellipse cx="0" cy="0" rx="56" ry="20" fill="none" stroke="#5ce1c6" strokeWidth="1.2" transform="rotate(60)" />
            <circle cx="-28" cy="48" r="3" fill="#ff9466" />
          </g>
          <g className="ib-spin-med">
            <ellipse cx="0" cy="0" rx="56" ry="20" fill="none" stroke="#7fd8ff" strokeWidth="1" transform="rotate(-60)" strokeDasharray="3 5" />
          </g>
        </g>

        {/* Subtle sine wave trace spanning bottom edge */}
        <path
          d="M-20 790 Q80 730 180 790 T380 790 T580 790 T780 790 T980 790 T1180 790 T1380 790 T1580 790"
          fill="none"
          stroke="#5ce1c6"
          strokeWidth="1.4"
          opacity="0.34"
          className="ib-dash-slow"
        />

        {/* Chalk blueprint formula annotations tucked near margins */}
        <g fill="#7fd8ff" fontFamily="Architects Daughter, JetBrains Mono, monospace" opacity="0.45">
          <text x="58" y="315" fontSize="14" transform="rotate(-6 58 315)">T(n) = 2T(n/2) + n</text>
          <text x="48" y="610" fontSize="13" transform="rotate(5 48 610)">h(k) = k mod m</text>
          <text x="1290" y="255" fontSize="14" transform="rotate(6 1290 255)">O(log n) ≪ O(n²)</text>
          <text x="1275" y="545" fontSize="13" transform="rotate(-5 1275 545)">Σ deg(v) = 2|E|</text>
          <text x="1280" y="742" fontSize="12">FIG. 42 — LAB REV. B</text>
        </g>

        {/* Giant faint drafting gear silhouette top-right */}
        <g transform="translate(1360 140)" opacity="0.22" className="ib-spin-slow">
          <circle cx="0" cy="0" r="64" fill="none" stroke="#7fd8ff" strokeWidth="1.6" strokeDasharray="10 6" />
          <circle cx="0" cy="0" r="46" fill="none" stroke="#f2b84b" strokeWidth="1.2" />
          <circle cx="0" cy="0" r="18" fill="none" stroke="#7fd8ff" strokeWidth="1.4" />
        </g>

        {/* Subtle hex benzene / graph cluster bottom-left */}
        <g transform="translate(88 730)" opacity="0.35" stroke="#7fd8ff" fill="none" strokeWidth="1.3">
          <polygon points="0,-24 21,-12 21,12 0,24 -21,12 -21,-12" />
          <line x1="21" y1="-12" x2="48" y2="-28" className="ib-dash-med" />
          <circle cx="48" cy="-28" r="6" fill="#0d2240" stroke="#5ce1c6" />
          <circle cx="0" cy="-24" r="4" fill="#f2b84b" stroke="none" />
        </g>

        {/* Drafting crosshairs & caliper lines */}
        <g stroke="#7fd8ff" strokeWidth="0.9" opacity="0.3">
          <circle cx="1370" cy="810" r="36" fill="none" strokeDasharray="4 4" />
          <line x1="1370" y1="762" x2="1370" y2="858" />
          <line x1="1322" y1="810" x2="1418" y2="810" />
          <line x1="36" y1="100" x2="140" y2="100" />
          <line x1="36" y1="94" x2="36" y2="106" />
          <line x1="140" y1="94" x2="140" y2="106" />
        </g>

        {/* Twinkling chalk blueprint stars */}
        <g fill="#f2b84b">
          <circle cx="190" cy="120" r="2.2" className="ib-twinkle" />
          <circle cx="1260" cy="160" r="2.4" className="ib-twinkle-delay" />
          <circle cx="165" cy="480" r="1.9" className="ib-twinkle-delay" />
          <circle cx="1385" cy="420" r="2.2" className="ib-twinkle" />
          <circle cx="1310" cy="680" r="2.1" className="ib-twinkle" />
        </g>
      </svg>
    </div>
  </>
);

/**
 * 5 Interactive Cartoon Mad-Scientist Blueprint margin props!
 * Click any prop for a bouncy reaction + witty comic pop!
 */
export const NightLabProps: React.FC = () => {
  const [zapNonce, setZapNonce] = useState(0);
  const [fizzNonce, setFizzNonce] = useState(0);
  const [gearTurbo, setGearTurbo] = useState(false);
  const [radarNonce, setRadarNonce] = useState(0);
  const [noteIdx, setNoteIdx] = useState(0);
  const [noteNonce, setNoteNonce] = useState(0);

  const fireGear = () => {
    setGearTurbo(true);
    window.setTimeout(() => setGearTurbo(false), 1400);
  };

  return (
    <div className="ib-props-layer" aria-label="Interactive lab props">
      {/* 1. Tesla Coil (Mid-Left Margin) */}
      <button
        type="button"
        onClick={() => setZapNonce((n) => n + 1)}
        title="Click to fire Tesla Coil!"
        aria-label="Fire Tesla Coil"
        className="ib-prop hidden min-[1360px]:inline-flex left-3 top-[28%] w-[64px] h-[84px]"
      >
        <span key={`z-${zapNonce}`} className={zapNonce > 0 ? 'ib-react-zap block' : 'ib-float-a block'}>
          <svg viewBox="0 0 64 84" className="w-[62px] h-[82px] overflow-visible">
            {zapNonce > 0 && (
              <circle cx="32" cy="20" r="16" fill="none" stroke="#f2b84b" strokeWidth="2.2" className="ib-pulse-ring" />
            )}
            {/* Lightning arcs */}
            <path d="M12 18 L20 12 L18 22 L26 16" fill="none" stroke="#7fd8ff" strokeWidth="1.8" strokeLinecap="round" className="ib-twinkle" />
            <path d="M52 14 L44 20 L48 26 L38 22" fill="none" stroke="#f2b84b" strokeWidth="1.8" strokeLinecap="round" className="ib-twinkle-delay" />
            {/* Coil torus */}
            <ellipse cx="32" cy="20" rx="16" ry="7" fill="#0d2644" stroke="#7fd8ff" strokeWidth="2" />
            <circle cx="32" cy="18" r="5" fill="#f2b84b" />
            {/* Stacked copper rings */}
            <rect x="24" y="27" width="16" height="34" rx="3" fill="#0c2038" stroke="#5a87a8" strokeWidth="1.7" />
            {[33, 40, 47, 54].map((ry) => (
              <line key={ry} x1="22" y1={ry} x2="42" y2={ry} stroke="#f2b84b" strokeWidth="2" strokeLinecap="round" />
            ))}
            {/* Pedestal */}
            <rect x="14" y="61" width="36" height="10" rx="4" fill="#102949" stroke="#7fd8ff" strokeWidth="1.8" />
            <circle cx="26" cy="66" r="2" fill="#5ce1c6" />
            <circle cx="38" cy="66" r="2" fill="#ff9466" />
          </svg>
        </span>
        {zapNonce > 0 && (
          <span key={`zp-${zapNonce}`} className="ib-prop-pop ib-prop-pop--dark">
            ZAP! {zapNonce}
          </span>
        )}
      </button>

      {/* 2. Bubbling Cartoon Lab Flask (Bottom-Left Corner) */}
      <button
        type="button"
        onClick={() => setFizzNonce((n) => n + 1)}
        title="Click to shake the potion flask!"
        aria-label="Shake bubbling flask"
        className="ib-prop hidden xl:inline-flex left-4 bottom-6 w-[66px] h-[78px]"
      >
        <span key={`f-${fizzNonce}`} className={fizzNonce > 0 ? 'ib-react-fizz block' : 'block'}>
          <svg viewBox="0 0 68 78" className="w-[64px] h-[74px] overflow-visible">
            {/* Rising bubbles */}
            <circle cx="30" cy="20" r="4.5" fill="none" stroke="#5ce1c6" strokeWidth="1.6" className="ib-bubble-rise-1" />
            <circle cx="38" cy="18" r="3.4" fill="#7fd8ff" fillOpacity="0.45" stroke="#7fd8ff" strokeWidth="1.3" className="ib-bubble-rise-2" />
            <circle cx="34" cy="22" r="2.8" fill="#f2b84b" fillOpacity="0.55" className="ib-bubble-rise-3" />
            {/* Flask outline */}
            <path d="M24 22 H44" stroke="#7fd8ff" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M28 22 V36 L12 64 C10 68 13 72 18 72 H50 C55 72 58 68 56 64 L40 36 V22" fill="rgba(10,29,54,0.86)" stroke="#7fd8ff" strokeWidth="2" strokeLinejoin="round" />
            {/* Glowing potion liquid */}
            <path d="M18 54 H50 L54 64 C55 67 53 70 49 70 H19 C15 70 13 67 14 64 Z" fill="#5ce1c6" fillOpacity="0.34" stroke="#5ce1c6" strokeWidth="1.4" />
            {/* Cute blinking eyes inside flask! */}
            <circle cx="28" cy="61" r="2.1" fill="#eaf4ff" />
            <circle cx="40" cy="61" r="2.1" fill="#eaf4ff" />
            <path d="M31 65 Q34 68 37 65" fill="none" stroke="#eaf4ff" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        {fizzNonce > 0 && (
          <span key={`fp-${fizzNonce}`} className="ib-prop-pop ib-prop-pop--dark">
            FIZZ!
          </span>
        )}
      </button>

      {/* 3. Radar Scope (Top-Right Margin) */}
      <button
        type="button"
        onClick={() => setRadarNonce((n) => n + 1)}
        title="Click to ping the radar!"
        aria-label="Ping radar scope"
        className="ib-prop hidden min-[1360px]:inline-flex right-5 top-[15%] w-[70px] h-[70px]"
      >
        <span key={`r-${radarNonce}`} className={radarNonce > 0 ? 'ib-react-radar block' : 'block'}>
          <svg viewBox="0 0 70 70" className="w-[66px] h-[66px] overflow-visible">
            {radarNonce > 0 && (
              <circle cx="35" cy="35" r="26" fill="none" stroke="#5ce1c6" strokeWidth="2" className="ib-pulse-ring" />
            )}
            <circle cx="35" cy="35" r="28" fill="rgba(8,22,42,0.88)" stroke="#7fd8ff" strokeWidth="2" />
            <circle cx="35" cy="35" r="18" fill="none" stroke="#5a87a8" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="35" cy="35" r="9" fill="none" stroke="#5a87a8" strokeWidth="0.9" />
            <line x1="7" y1="35" x2="63" y2="35" stroke="#5a87a8" strokeWidth="0.8" opacity="0.6" />
            <line x1="35" y1="7" x2="35" y2="63" stroke="#5a87a8" strokeWidth="0.8" opacity="0.6" />
            {/* Rotating sweep beam */}
            <g className="ib-spin-med">
              <path d="M35 35 L35 7 A28 28 0 0 1 59 21 Z" fill="#5ce1c6" opacity="0.28" />
              <line x1="35" y1="35" x2="35" y2="8" stroke="#5ce1c6" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            {/* Glowing blip */}
            <circle cx="48" cy="24" r="3" fill="#f2b84b" className="ib-twinkle" />
            <circle cx="35" cy="35" r="2.5" fill="#7fd8ff" />
          </svg>
        </span>
        {radarNonce > 0 && (
          <span key={`rp-${radarNonce}`} className="ib-prop-pop ib-prop-pop--dark">
            PING!
          </span>
        )}
      </button>

      {/* 4. Interlocking Chalk Gears (Mid-Right Margin) */}
      <button
        type="button"
        onClick={fireGear}
        title="Click to turbo-spin lab gears!"
        aria-label="Spin blueprint gears"
        className="ib-prop hidden min-[1360px]:inline-flex right-3 top-[48%] w-[74px] h-[74px]"
      >
        <svg viewBox="0 0 74 74" className="w-[70px] h-[70px] overflow-visible">
          <g className={gearTurbo ? 'ib-spin-fast' : 'ib-spin-slow'}>
            <circle cx="28" cy="40" r="18" fill="rgba(13,34,64,0.85)" stroke="#f2b84b" strokeWidth="2.2" strokeDasharray="7 4" />
            <circle cx="28" cy="40" r="11" fill="none" stroke="#f2b84b" strokeWidth="1.3" />
            <circle cx="28" cy="40" r="4" fill="#071427" stroke="#f2b84b" strokeWidth="1.6" />
          </g>
          <g className={gearTurbo ? 'ib-spin-fast' : 'ib-spin-rev'}>
            <circle cx="54" cy="24" r="12" fill="rgba(13,34,64,0.85)" stroke="#7fd8ff" strokeWidth="2" strokeDasharray="5 3" />
            <circle cx="54" cy="24" r="4" fill="#071427" stroke="#7fd8ff" strokeWidth="1.5" />
          </g>
        </svg>
        {gearTurbo && (
          <span className="ib-prop-pop ib-prop-pop--dark">
            CLANK!
          </span>
        )}
      </button>

      {/* 5. Pinned Mad Scientist Formula Note (Bottom-Right Corner) */}
      <button
        type="button"
        onClick={() => {
          setNoteIdx((i) => (i + 1) % LAB_NOTES.length);
          setNoteNonce((n) => n + 1);
        }}
        title="Click to flip blueprint note!"
        aria-label="Flip blueprint sticky note"
        className="ib-prop hidden xl:inline-flex right-5 bottom-6"
      >
        <span
          key={`n-${noteNonce}`}
          className={`relative px-2.5 py-2 rounded-[4px] border border-[#f2b84b]/80 bg-[#0d2240]/92 shadow-[0_0_14px_rgba(242,184,75,0.22)] -rotate-3 ${
            noteNonce > 0 ? 'ib-react-flip' : 'ib-float-b'
          }`}
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#ff9466] border border-[#eaf4ff]/70" />
          <span className="block font-mono font-black text-[10px] text-[#f2b84b] whitespace-nowrap">
            {LAB_NOTES[noteIdx]}
          </span>
        </span>
      </button>
    </div>
  );
};
