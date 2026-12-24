import React, { useState } from 'react';
import { MapControlState, SavannaLivingLayer } from './savanna/SavannaLivingLayer';
import { SavannaMapArtwork } from './savanna/SavannaMapArtwork';
import './savanna/savanna.css';

const MAP_CLUES = ['X=O(1)', 'BFS→★', 'DP MAP', '4×4 GO!', 'GOTO #1'];

interface DayMapCanvasProps {
  interactive?: boolean;
  paperTint?: 'sketch' | 'sepia';
  hideVeil?: boolean;
  nightMode?: boolean;
  controls?: MapControlState;
}

/**
 * Full-screen Hand-Drawn Watercolor Savanna Wildlife Preserve Map on Weathered Oak Desk.
 * Toggling Dark Mode transforms the savanna into a moonlit night expedition with glowing
 * headlights, sleeping wildlife (zZz), moonlight, fireflies & dynamic drifting cloud shadows.
 */
export const DayMapCanvas: React.FC<DayMapCanvasProps> = ({
  interactive = true,
  paperTint = 'sketch',
  hideVeil = false,
  nightMode = false,
  controls,
}) => (
  <>
    <div className={nightMode ? 'sv-table-bg sv-table-bg--night' : 'sv-table-bg'} />
    {!nightMode && <div className="sv-paper-under" />}
    <div
      className={`sv-map-wrap ${
        nightMode ? 'sv-map-wrap--night' : paperTint === 'sepia' ? 'sv-map-wrap--sepia' : ''
      }`}
    >
      <div className="ib-parallax" style={{ inset: '-10px' }}>
        <SavannaMapArtwork nightMode={nightMode} />
        <SavannaLivingLayer interactive={interactive} nightMode={nightMode} controls={controls} />
      </div>
      <div className={nightMode ? 'sv-folds sv-folds--night' : 'sv-folds'} />
      {!nightMode && <div className="sv-sunwash" />}
      {!hideVeil && !nightMode && <div className="sv-readability-veil" />}
    </div>
  </>
);

/**
 * 5 Interactive Vintage Expedition Tabletop props resting cleanly along the open margins
 * (matching the detailed sepia-ink watercolor atlas style; clear of Compass Rose & Legend).
 */
export const DayMapProps: React.FC = () => {
  const [compassNonce, setCompassNonce] = useState(0);
  const [balloonNonce, setBalloonNonce] = useState(0);
  const [lensNonce, setLensNonce] = useState(0);
  const [mugNonce, setMugNonce] = useState(0);
  const [clueIdx, setClueIdx] = useState(0);
  const [clueNonce, setClueNonce] = useState(0);

  return (
    <div className="ib-props-layer" aria-label="Interactive map table props">
      {/* 1. Vintage Striped Observation Hot-Air Balloon (Upper-Left Sky Margin) */}
      <button
        type="button"
        onClick={() => setBalloonNonce((n) => n + 1)}
        title="Click to puff the survey balloon!"
        aria-label="Float survey balloon"
        className="ib-prop hidden min-[1360px]:inline-flex left-3 top-[28%] w-[58px] h-[74px]"
      >
        <span key={`b-${balloonNonce}`} className={balloonNonce > 0 ? 'ib-react-hop block' : 'ib-float-a block'}>
          <svg viewBox="0 0 64 82" className="w-[54px] h-[70px] overflow-visible drop-shadow-[1px_3px_4px_rgba(52,32,12,0.28)]">
            <path
              d="M32 8 C13 8 9 28 17 42 C21 50 25 54 26 57 H38 C39 54 43 50 47 42 C55 28 51 8 32 8 Z"
              fill="#e9cf8f"
              stroke="#2f2217"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M32 8 C23 8 21 30 29 57 M32 8 C41 8 43 30 35 57" fill="none" stroke="#b95638" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
            <path d="M32 8 V57" fill="none" stroke="#607f6e" strokeWidth="2.4" opacity="0.72" />
            <path d="M14 26 Q32 32 50 26" fill="none" stroke="#2f2217" strokeWidth="1" opacity="0.5" />
            <path
              d="M32 8 C13 8 9 28 17 42 C21 50 25 54 26 57 H38 C39 54 43 50 47 42 C55 28 51 8 32 8 Z"
              fill="none"
              stroke="#2f2217"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <line x1="27" y1="57" x2="26" y2="65" stroke="#3b2b1d" strokeWidth="1.2" />
            <line x1="37" y1="57" x2="38" y2="65" stroke="#3b2b1d" strokeWidth="1.2" />
            <rect x="24" y="65" width="16" height="10" rx="2" fill="#b4804a" stroke="#2f2217" strokeWidth="1.4" />
            <line x1="24" y1="70" x2="40" y2="70" stroke="#5d3f22" strokeWidth="0.9" />
            <circle cx="24" cy="70" r="1.8" fill="#d9c69e" stroke="#2f2217" strokeWidth="0.8" />
            <circle cx="40" cy="70" r="1.8" fill="#d9c69e" stroke="#2f2217" strokeWidth="0.8" />
          </svg>
        </span>
        {balloonNonce > 0 && (
          <span key={`bp-${balloonNonce}`} className="ib-prop-pop ib-prop-pop--light">
            UP &amp; AWAY!
          </span>
        )}
      </button>

      {/* 2. Engraved Antique Brass Pocket Compass (Bottom-Left Oak Desk Corner) */}
      <button
        type="button"
        onClick={() => setCompassNonce((n) => n + 1)}
        title="Click to spin the brass pocket compass!"
        aria-label="Spin brass compass"
        className="ib-prop hidden xl:inline-flex left-3.5 bottom-3.5 w-[60px] h-[60px]"
      >
        <span className="block">
          <svg viewBox="0 0 68 68" className="w-[58px] h-[58px] overflow-visible drop-shadow-[2px_4px_5px_rgba(32,18,6,0.42)]">
            <circle cx="34" cy="34" r="27" fill="#c9953b" stroke="#2b1e11" strokeWidth="1.8" />
            <circle cx="34" cy="34" r="23.5" fill="none" stroke="#f1d386" strokeWidth="0.9" opacity="0.65" />
            <circle cx="34" cy="34" r="21" fill="#f7edd2" stroke="#2b1e11" strokeWidth="1.4" />
            <circle cx="34" cy="34" r="18" fill="none" stroke="#7d5c33" strokeWidth="0.8" strokeDasharray="1.5 2.5" />
            <text x="34" y="19" textAnchor="middle" fontSize="7.2" fontWeight="900" fontFamily="Georgia, serif" fill="#9c3820">N</text>
            <text x="34" y="52.5" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="Georgia, serif" fill="#3a291a">S</text>
            <text x="16.5" y="36.2" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="Georgia, serif" fill="#3a291a">W</text>
            <text x="51.5" y="36.2" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="Georgia, serif" fill="#3a291a">E</text>
            <g key={`c-${compassNonce}`} className={compassNonce > 0 ? 'ib-react-compass' : ''}>
              <polygon points="34,19 37.5,34 34,37 30.5,34" fill="#a83b24" stroke="#2b1e11" strokeWidth="1" strokeLinejoin="round" />
              <polygon points="34,49 37.5,34 34,31 30.5,34" fill="#4f5459" stroke="#2b1e11" strokeWidth="1" strokeLinejoin="round" />
            </g>
            <circle cx="34" cy="34" r="2.8" fill="#e5be5c" stroke="#2b1e11" strokeWidth="1.1" />
          </svg>
        </span>
        {compassNonce > 0 && (
          <span key={`cp-${compassNonce}`} className="ib-prop-pop ib-prop-pop--light">
            NORTH!
          </span>
        )}
      </button>

      {/* 3. Aged Wax-Sealed Field Dispatch Note (Upper-Left Margin) */}
      <button
        type="button"
        onClick={() => {
          setClueIdx((i) => (i + 1) % MAP_CLUES.length);
          setClueNonce((n) => n + 1);
        }}
        title="Click to flip savanna field note!"
        aria-label="Flip treasure map clue"
        className="ib-prop hidden min-[1360px]:inline-flex left-4 top-[13%]"
      >
        <span
          key={`cl-${clueNonce}`}
          className={`relative px-2.5 py-1.5 rounded-[4px] border border-[#3a2818] bg-[#f7edd2] shadow-[1.5px_2.5px_4px_rgba(44,28,12,0.28)] -rotate-3 ${
            clueNonce > 0 ? 'ib-react-flip' : 'ib-float-b'
          }`}
        >
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#9e3828] border border-[#2f1a12] shadow-[0_1px_2px_rgba(0,0,0,0.3)]" />
          <span className="block font-hand font-bold text-[12.5px] text-[#322214] whitespace-nowrap leading-none pt-0.5 tracking-wide">
            {MAP_CLUES[clueIdx]}
          </span>
        </span>
      </button>

      {/* 4. Brass Field Magnifying Loupe (Right Margin above Map Legend) */}
      <button
        type="button"
        onClick={() => setLensNonce((n) => n + 1)}
        title="Click to inspect the savanna!"
        aria-label="Zoom magnifying glass"
        className="ib-prop hidden min-[1360px]:inline-flex right-3.5 top-[64%] w-[54px] h-[56px]"
      >
        <span key={`l-${lensNonce}`} className={lensNonce > 0 ? 'ib-react-hop block' : 'ib-float-b block'}>
          <svg viewBox="0 0 64 66" className="w-[52px] h-[54px] overflow-visible drop-shadow-[1px_3px_4px_rgba(42,26,10,0.32)]">
            <line x1="38" y1="38" x2="56" y2="57" stroke="#2f2014" strokeWidth="7.8" strokeLinecap="round" />
            <line x1="38" y1="38" x2="56" y2="57" stroke="#8f5d32" strokeWidth="4" strokeLinecap="round" />
            <circle cx="27" cy="27" r="17.5" fill="rgba(218,236,244,0.48)" stroke="#2f2014" strokeWidth="4.2" />
            <circle cx="27" cy="27" r="17.5" fill="none" stroke="#c09248" strokeWidth="2" />
            <path d="M18 19 Q22 14 28 14" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.82" />
            <text x="27" y="28" textAnchor="middle" dominantBaseline="central" fontSize="8.8" fontWeight="900" fontFamily="Georgia, serif" fill="#8f3c20">
              {lensNonce > 0 ? 'X!' : 'N°1'}
            </text>
          </svg>
        </span>
        {lensNonce > 0 && (
          <span key={`lp-${lensNonce}`} className="ib-prop-pop ib-prop-pop--light">
            FOUND!
          </span>
        )}
      </button>

      {/* 5. Speckled Enamel Camp Tin Mug (Far Bottom-Right Wood Edge) */}
      <button
        type="button"
        onClick={() => setMugNonce((n) => n + 1)}
        title="Click to take a sip!"
        aria-label="Sip camp tin mug"
        className="ib-prop hidden xl:inline-flex right-2.5 bottom-3 w-[52px] h-[58px]"
      >
        <span key={`m-${mugNonce}`} className={mugNonce > 0 ? 'ib-react-fizz block' : 'block'}>
          <svg viewBox="0 0 64 70" className="w-[48px] h-[54px] overflow-visible drop-shadow-[2px_3px_4px_rgba(32,18,6,0.38)]">
            <path d="M22 20 Q18 13 24 8" fill="none" stroke="#857158" strokeWidth="1.6" strokeLinecap="round" className="ib-steam-1" />
            <path d="M32 18 Q28 11 34 6" fill="none" stroke="#857158" strokeWidth="1.6" strokeLinecap="round" className="ib-steam-2" />
            <path d="M41 21 Q37 14 43 9" fill="none" stroke="#857158" strokeWidth="1.6" strokeLinecap="round" className="ib-steam-3" />
            <path d="M46 34 C56 34 56 52 46 52" fill="none" stroke="#2f2217" strokeWidth="4.6" strokeLinecap="round" />
            <path d="M46 34 C55 34 55 52 46 52" fill="none" stroke="#d8cdb4" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="14" y="26" width="34" height="33" rx="4" fill="#efe6cf" stroke="#2f2217" strokeWidth="1.7" />
            <rect x="14" y="25.5" width="34" height="5" rx="2" fill="#465e6b" stroke="#2f2217" strokeWidth="1.2" />
            <ellipse cx="31" cy="29.5" rx="14" ry="2.2" fill="#6b4426" />
            <circle cx="22" cy="40" r="1" fill="#6b5c48" opacity="0.55" />
            <circle cx="38" cy="47" r="1.2" fill="#6b5c48" opacity="0.55" />
            <circle cx="31" cy="52" r="0.9" fill="#6b5c48" opacity="0.5" />
            <text x="31" y="45" textAnchor="middle" fontSize="6.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#4a3826" opacity="0.72">
              CAMP
            </text>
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
