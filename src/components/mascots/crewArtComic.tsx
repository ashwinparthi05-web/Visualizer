import React from 'react';
import type { MascotKind } from '../CartoonCharacters';

const INK = '#1c2129';

/**
 * LIGHT MODE — "Explorer's Sunday Comic Crew"
 * Bold warm charcoal ink outlines, cel-shaded sunny pastels, cozy explorer gear,
 * rosy cheeks, blinking eyes, twitching ears, wagging tails & joyful bounce!
 */
export const ComicCrewArt: React.FC<{
  kind: MascotKind;
  crowned?: boolean;
  showDetailFx?: boolean;
}> = ({ kind, crowned = false, showDetailFx = true }) => {
  switch (kind) {
    /* 1. BYTEBOT — Cozy Brass Clockwork Adventurer Bot */
    case 'bytebot':
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Spinning brass wind-up key on left */}
          <g className="cm-part-spin" style={{ transformOrigin: '14px 55px' }}>
            <line x1="16" y1="55" x2="24" y2="55" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="11" cy="50" r="5" fill="#ffd84d" stroke={INK} strokeWidth="2.2" />
            <circle cx="11" cy="60" r="5" fill="#ffd84d" stroke={INK} strokeWidth="2.2" />
          </g>
          {/* Antenna coil + bouncing red bobble */}
          <path d="M48 25 Q44 19 50 16 Q54 13 48 10" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          <g className="cm-part-bob">
            <circle cx="48" cy="10" r="5" fill="#ff7a7a" stroke={INK} strokeWidth="2.1" />
            <circle cx="46.2" cy="8.4" r="1.6" fill="#fffdf8" opacity="0.85" />
          </g>
          {/* Tiny floating comic spark when spacious */}
          {showDetailFx && (
            <>
              <text x="16" y="24" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#0f8a5f" className="cm-bot-bit cm-bot-bit--2">0</text>
              <text x="74" y="22" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#d9533f" className="cm-bot-bit cm-bot-bit--1">1</text>
            </>
          )}
          {/* Side ear bolts */}
          <rect x="17" y="46" width="9" height="16" rx="4.5" fill="#8fb4c9" stroke={INK} strokeWidth="2.2" />
          <rect x="70" y="46" width="9" height="16" rx="4.5" fill="#8fb4c9" stroke={INK} strokeWidth="2.2" />
          {/* Little torso & explorer scarf */}
          <rect x="31" y="72" width="34" height="17" rx="8" fill="#8fb4c9" stroke={INK} strokeWidth="2.3" />
          <circle cx="48" cy="81" r="4.2" fill="#ffd84d" stroke={INK} strokeWidth="1.6" />
          <path d="M31 73 Q48 80 65 73 L63 80 Q48 85 33 80 Z" fill="#d9533f" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
          {/* Rounded sunlit yellow head */}
          <rect x="22" y="26" width="52" height="47" rx="18" fill="#ffd84d" stroke={INK} strokeWidth="2.6" />
          <ellipse cx="38" cy="33" rx="10" ry="3.6" fill="#fffdf8" opacity="0.58" />
          {/* Explorer brass goggles perched on forehead when uncrowned */}
          {crowned ? (
            <g className="cm-part-crown" style={{ transformOrigin: '48px 25px' }}>
              <path d="M27 28 L30 12 L40 20 L48 8 L56 20 L66 12 L69 28 Z" fill="#ffd84d" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
              <rect x="29" y="23" width="38" height="6" rx="2.5" fill="#e6a832" stroke={INK} strokeWidth="2" />
              <circle cx="48" cy="18" r="2.8" fill="#ff5a7a" stroke={INK} strokeWidth="1.2" />
            </g>
          ) : (
            <g>
              <rect x="24" y="27" width="48" height="5" rx="2.5" fill="#8c5a32" stroke={INK} strokeWidth="1.6" />
              <circle cx="38" cy="29" r="6.8" fill="#d3e3e3" stroke={INK} strokeWidth="2" />
              <circle cx="58" cy="29" r="6.8" fill="#d3e3e3" stroke={INK} strokeWidth="2" />
              <circle cx="36.2" cy="27" r="2" fill="#fffdf8" opacity="0.9" />
              <circle cx="56.2" cy="27" r="2" fill="#fffdf8" opacity="0.9" />
            </g>
          )}
          {/* Cozy smiling TV screen face */}
          <rect x="28" y="38" width="40" height="27" rx="10" fill="#1c2129" stroke={INK} strokeWidth="2" />
          <ellipse cx="36" cy="57" rx="3.4" ry="2" fill="#ff9ec4" opacity="0.6" />
          <ellipse cx="60" cy="57" rx="3.4" ry="2" fill="#ff9ec4" opacity="0.6" />
          <g className="cm-part-blink" style={{ transformOrigin: '48px 49px' }}>
            <ellipse cx="39" cy="49" rx="4.2" ry="5" fill="#7ff0a8" />
            <ellipse cx="57" cy="49" rx="4.2" ry="5" fill="#7ff0a8" />
            <circle cx="37.5" cy="47.2" r="1.6" fill="#fffdf8" />
            <circle cx="55.5" cy="47.2" r="1.6" fill="#fffdf8" />
          </g>
          <path d="M43 57 Q48 61.5 53 57" fill="none" stroke="#ffd84d" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );

    /* 2. NODEFOX — Scout Cartographer Fox */
    case 'nodefox':
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Wagging fluffy fox tail */}
          <g className="cm-part-tail" style={{ transformOrigin: '30px 76px' }}>
            <path d="M28 76 Q8 70 10 54 Q20 56 28 66 Z" fill="#e67a3e" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M10 54 Q15 55 18 61 L12 63 Q9 58 10 54 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
          </g>
          {/* Floating sunny graph constellation on upper right */}
          <g className="cm-part-bob">
            <line x1="68" y1="29" x2="84" y2="14" stroke={INK} strokeWidth="2" strokeDasharray="3 2.5" />
            {showDetailFx && <line x1="84" y1="14" x2="86" y2="33" stroke={INK} strokeWidth="1.8" strokeDasharray="3 2.5" />}
            <circle cx="68" cy="29" r="4.8" fill="#ffd84d" stroke={INK} strokeWidth="1.8" className="cm-fox-node cm-fox-node--a" />
            <circle cx="84" cy="14" r="5.5" fill="#8fe3a8" stroke={INK} strokeWidth="1.8" className="cm-fox-node cm-fox-node--b" />
            {showDetailFx && <circle cx="86" cy="33" r="4.2" fill="#8ecbff" stroke={INK} strokeWidth="1.8" className="cm-fox-node cm-fox-node--c" />}
          </g>
          {/* Torso & red scout neckerchief */}
          <path d="M32 68 Q48 64 64 68 L66 87 Q48 92 30 87 Z" fill="#e67a3e" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M40 72 Q48 85 56 72 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.6" />
          <path d="M30 66 Q48 74 66 66 L62 74 L48 79 L34 74 Z" fill="#d9533f" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="48" cy="74" r="3.4" fill="#ffd84d" stroke={INK} strokeWidth="1.4" />
          {/* Left twitching ear */}
          <g className="cm-part-ear-l" style={{ transformOrigin: '31px 32px' }}>
            <path d="M23 36 L20 12 L42 26 Z" fill="#e67a3e" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M26 31 L24 18 L36 27 Z" fill="#ffe1ee" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          </g>
          {/* Right twitching ear */}
          <g className="cm-part-ear-r" style={{ transformOrigin: '65px 32px' }}>
            <path d="M73 36 L76 12 L54 26 Z" fill="#e67a3e" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M70 31 L72 18 L60 27 Z" fill="#ffe1ee" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          </g>
          {/* Big rounded triangular fox head */}
          <path d="M18 46 Q20 24 48 24 Q76 24 78 46 Q74 64 48 69 Q22 64 18 46 Z" fill="#e67a3e" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          {/* Fluffy cream cheeks */}
          <path d="M19 46 Q32 45 48 54 Q64 45 77 46 Q73 64 48 69 Q23 64 19 46 Z" fill="#fffdf8" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Cheek blush */}
          <ellipse cx="32" cy="54" rx="4.2" ry="2.2" fill="#ff9ec4" opacity="0.65" />
          <ellipse cx="64" cy="54" rx="4.2" ry="2.2" fill="#ff9ec4" opacity="0.65" />
          {/* Sparkling scout eyes */}
          <g className="cm-part-blink" style={{ transformOrigin: '48px 44px' }}>
            <ellipse cx="36" cy="44" rx="4.4" ry="5" fill={INK} />
            <ellipse cx="60" cy="44" rx="4.4" ry="5" fill={INK} />
            <circle cx="34.6" cy="42" r="1.7" fill="#fffdf8" />
            <circle cx="58.6" cy="42" r="1.7" fill="#fffdf8" />
          </g>
          {/* Button nose & cheeky grin */}
          <ellipse cx="48" cy="54" rx="4.2" ry="3" fill={INK} />
          <ellipse cx="46.8" cy="53" rx="1.4" ry="0.9" fill="#fffdf8" opacity="0.65" />
          <path d="M42 59 Q48 63 54 59" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    /* 3. STACKCAT — Cozy Lilac Pancake-Balancing Tabby */
    case 'stackcat':
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Curled wagging cat tail */}
          <g className="cm-part-tail" style={{ transformOrigin: '68px 80px' }}>
            <path d="M68 82 Q88 78 86 62 Q82 54 76 58" fill="none" stroke="#b5a7c9" strokeWidth="9" strokeLinecap="round" />
            <path d="M68 82 Q88 78 86 62 Q82 54 76 58" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* 3 bouncy LIFO cartoon blocks balanced right on StackCat's head! */}
          <g className="cm-part-cat-stack" style={{ transformOrigin: '48px 34px' }}>
            <rect x="28" y="21" width="40" height="9" rx="4" fill="#ffd84d" stroke={INK} strokeWidth="2" />
            <rect x="31" y="12" width="34" height="9" rx="4" fill="#8ecbff" stroke={INK} strokeWidth="2" />
            <g className="cm-part-top-pop" style={{ transformOrigin: '48px 7px' }}>
              <rect x="34" y="3" width="28" height="9" rx="4" fill="#ff9ec4" stroke={INK} strokeWidth="2" />
            </g>
          </g>
          {/* Plump tabby body */}
          <rect x="28" y="67" width="40" height="22" rx="11" fill="#c3b1ff" stroke={INK} strokeWidth="2.5" />
          <ellipse cx="48" cy="79" rx="11" ry="8" fill="#fffdf8" stroke={INK} strokeWidth="1.5" />
          {/* Cozy mint scarf */}
          <rect x="28" y="66" width="40" height="7" rx="3.5" fill="#8fe3a8" stroke={INK} strokeWidth="2" />
          {/* Twitching cat ears */}
          <path d="M26 42 L24 25 L41 34 Z" fill="#c3b1ff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M29 39 L28 30 L36 35 Z" fill="#ffe1ee" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M70 42 L72 25 L55 34 Z" fill="#c3b1ff" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M67 39 L68 30 L60 35 Z" fill="#ffe1ee" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
          {/* Round fluffy cat head */}
          <ellipse cx="48" cy="51" rx="25" ry="20" fill="#c3b1ff" stroke={INK} strokeWidth="2.5" />
          {/* Forehead tabby stripes */}
          <path d="M44 33 L44 38 M48 32 L48 39 M52 33 L52 38" stroke="#7f6aa8" strokeWidth="2.3" strokeLinecap="round" />
          {/* Rosy cheeks */}
          <ellipse cx="31" cy="55" rx="4" ry="2.2" fill="#ff9ec4" opacity="0.65" />
          <ellipse cx="65" cy="55" rx="4" ry="2.2" fill="#ff9ec4" opacity="0.65" />
          {/* Whiskers */}
          <g stroke={INK} strokeWidth="1.5" strokeLinecap="round">
            <line x1="26" y1="53" x2="17" y2="51" />
            <line x1="26" y1="57" x2="17" y2="59" />
            <line x1="70" y1="53" x2="79" y2="51" />
            <line x1="70" y1="57" x2="79" y2="59" />
          </g>
          {/* Chill blinking emerald eyes */}
          <g className="cm-part-blink" style={{ transformOrigin: '48px 50px' }}>
            <ellipse cx="38" cy="49" rx="4.2" ry="4.5" fill="#4f9c88" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="58" cy="49" rx="4.2" ry="4.5" fill="#4f9c88" stroke={INK} strokeWidth="1.4" />
            <circle cx="38" cy="49" r="2.1" fill={INK} />
            <circle cx="58" cy="49" r="2.1" fill={INK} />
            <circle cx="36.8" cy="47.5" r="1.2" fill="#fffdf8" />
            <circle cx="56.8" cy="47.5" r="1.2" fill="#fffdf8" />
          </g>
          {/* Pink nose & cat mouth */}
          <polygon points="45.5,54 50.5,54 48,57" fill="#ff7aa8" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M44 58.5 Q46 61.5 48 58 Q50 61.5 52 58.5" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    /* 4. BIG-O OWL — Cheerful Storyteller Professor Owl */
    case 'bigoowl':
    default:
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Floating parchment Big-O glyphs */}
          {showDetailFx && (
            <>
              <g className="cm-owl-glyph-svg cm-owl-glyph--1">
                <rect x="70" y="16" width="22" height="12" rx="4" fill="#fff4c2" stroke={INK} strokeWidth="1.4" />
                <text x="81" y="22.5" textAnchor="middle" dominantBaseline="central" fontSize="6.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={INK}>O(1)</text>
              </g>
              <g className="cm-owl-glyph-svg cm-owl-glyph--2">
                <rect x="2" y="28" width="23" height="12" rx="4" fill="#dcf8e5" stroke={INK} strokeWidth="1.4" />
                <text x="13.5" y="34.5" textAnchor="middle" dominantBaseline="central" fontSize="6.2" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={INK}>log n</text>
              </g>
            </>
          )}
          {/* Flapping side wings */}
          <path d="M26 52 Q12 58 20 75 Q27 72 30 62 Z" fill="#5e8ec2" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" className="cm-part-wing-l" style={{ transformOrigin: '28px 56px' }} />
          <path d="M70 52 Q84 58 76 75 Q69 72 66 62 Z" fill="#5e8ec2" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" className="cm-part-wing-r" style={{ transformOrigin: '68px 56px' }} />
          {/* Little orange owl feet */}
          <path d="M35 84 L32 90 M39 84 L39 91 M43 84 L45 90" stroke="#e68a2e" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M53 84 L51 90 M57 84 L57 91 M61 84 L64 90" stroke="#e68a2e" strokeWidth="3.2" strokeLinecap="round" />
          {/* Plump owl body */}
          <ellipse cx="48" cy="56" rx="25" ry="30" fill="#7aa8d9" stroke={INK} strokeWidth="2.6" />
          {/* Scalloped cozy cream belly */}
          <ellipse cx="48" cy="67" rx="16" ry="16" fill="#fffdf8" stroke={INK} strokeWidth="1.7" />
          <path d="M40 62 Q43 65 46 62 M48 62 Q51 65 54 62 M44 70 Q47 73 50 70" fill="none" stroke="#9dbbd6" strokeWidth="1.6" strokeLinecap="round" />
          {/* Cute ear feather tufts */}
          <path d="M27 36 L25 22 L38 30 Z" fill="#5e8ec2" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M69 36 L71 22 L58 30 Z" fill="#5e8ec2" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
          {/* Jaunty professor mortarboard cap + tassel */}
          <g className="cm-part-crown" style={{ transformOrigin: '48px 25px' }}>
            <polygon points="22,22 48,11 74,22 48,31" fill="#2c3342" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="34" y="24" width="28" height="7" rx="2" fill="#3d4659" stroke={INK} strokeWidth="1.7" />
            <path d="M66 22 Q71 28 70 36" fill="none" stroke="#ffd84d" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="70" cy="37" r="2.8" fill="#ffd84d" stroke={INK} strokeWidth="1.3" />
          </g>
          {/* Oversized round golden spectacles */}
          <circle cx="38" cy="46" r="10.5" fill="#fffdf8" stroke="#e6a832" strokeWidth="3.2" />
          <circle cx="58" cy="46" r="10.5" fill="#fffdf8" stroke="#e6a832" strokeWidth="3.2" />
          <circle cx="38" cy="46" r="10.5" fill="none" stroke={INK} strokeWidth="1.5" />
          <circle cx="58" cy="46" r="10.5" fill="none" stroke={INK} strokeWidth="1.5" />
          <line x1="48" y1="45" x2="48" y2="47" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          {/* Wise blinking owl eyes */}
          <g className="cm-part-blink" style={{ transformOrigin: '48px 46px' }}>
            <circle cx="38" cy="46" r="4.6" fill={INK} />
            <circle cx="58" cy="46" r="4.6" fill={INK} />
            <circle cx="36.2" cy="44.2" r="1.7" fill="#fffdf8" />
            <circle cx="56.2" cy="44.2" r="1.7" fill="#fffdf8" />
          </g>
          {/* Little orange beak */}
          <polygon points="44.5,51 51.5,51 48,59" fill="#f59e0b" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
  }
};
