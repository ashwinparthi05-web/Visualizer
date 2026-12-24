import React from 'react';
import type { MascotKind } from '../CartoonCharacters';

const CYAN = '#7fd8ff';
const MINT = '#5ce1c6';
const AMBER = '#f2b84b';
const CORAL = '#ff9466';
const VIOLET = '#b9a8ff';
const ROSE = '#ff7b9a';
const NAVY = '#0b1e38';
const DEEP = '#061224';
const WHITE = '#eaf4ff';

/**
 * DARK MODE — "Mad Scientist Blueprint Lab Crew"
 * Luminous neon-chalk drafting silhouettes on deep navy chassis, Tesla arcs,
 * plasma levitation rings, circuit stitches, mismatched lab goggles & radar eyes —
 * still 100% adorably cartoonish & expressive!
 */
export const BlueprintCrewArt: React.FC<{
  kind: MascotKind;
  crowned?: boolean;
  showDetailFx?: boolean;
}> = ({ kind, crowned = false, showDetailFx = true }) => {
  switch (kind) {
    /* 1. BYTEBOT — Cyber-Coil Prototype Lab Bot */
    case 'bytebot':
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Glowing magnetic hover beam underneath */}
          <ellipse cx="48" cy="91" rx="20" ry="3.5" fill={CYAN} opacity="0.28" className="cm-part-glow" />
          {/* Sparking mini Tesla coil antenna */}
          <path d="M44 26 L48 16 L52 26" fill="none" stroke={CYAN} strokeWidth="2.1" strokeLinejoin="round" />
          <line x1="42" y1="21" x2="54" y2="21" stroke={AMBER} strokeWidth="1.8" />
          <circle cx="48" cy="12" r="5" fill={NAVY} stroke={AMBER} strokeWidth="2.2" className="cm-part-glow" />
          <circle cx="48" cy="12" r="2.2" fill={AMBER} />
          <path d="M36 9 L41 13 M60 9 L55 13" stroke={CYAN} strokeWidth="1.8" strokeLinecap="round" className="cm-part-spark" />
          {showDetailFx && (
            <>
              <text x="14" y="24" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={MINT} className="cm-bot-bit cm-bot-bit--2">0</text>
              <text x="74" y="22" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={AMBER} className="cm-bot-bit cm-bot-bit--1">1</text>
            </>
          )}
          {/* Glowing ear-diodes */}
          <rect x="15" y="45" width="9" height="17" rx="3" fill={NAVY} stroke={AMBER} strokeWidth="2" />
          <rect x="72" y="45" width="9" height="17" rx="3" fill={NAVY} stroke={AMBER} strokeWidth="2" />
          {/* Blueprint torso with voltage bars */}
          <rect x="30" y="72" width="36" height="16" rx="5" fill={NAVY} stroke={CYAN} strokeWidth="2" />
          <rect x="37" y="77" width="6" height="6" rx="1" fill={MINT} />
          <rect x="45" y="77" width="6" height="6" rx="1" fill={AMBER} />
          <rect x="53" y="77" width="6" height="6" rx="1" fill={CORAL} />
          {/* Sleek beveled neon robot head */}
          <rect x="22" y="27" width="52" height="45" rx="13" fill={NAVY} stroke={CYAN} strokeWidth="2.4" />
          <rect x="24.5" y="29.5" width="47" height="40" rx="11" fill="none" stroke={CYAN} strokeWidth="0.8" strokeDasharray="3 3" opacity="0.5" />
          {/* Hologram crown when leveled up */}
          {crowned && (
            <g className="cm-part-crown" style={{ transformOrigin: '48px 25px' }}>
              <path d="M29 27 L31 12 L41 20 L48 8 L55 20 L65 12 L67 27 Z" fill={AMBER} fillOpacity="0.22" stroke={AMBER} strokeWidth="2" strokeLinejoin="round" />
              <circle cx="48" cy="18" r="2.6" fill={MINT} />
            </g>
          )}
          {/* Deep oscilloscope visor */}
          <rect x="28" y="36" width="40" height="28" rx="7" fill={DEEP} stroke={MINT} strokeWidth="1.9" />
          <line x1="30" y1="50" x2="66" y2="50" stroke={MINT} strokeWidth="0.7" opacity="0.28" />
          {/* Glowing blinking cyber eyes */}
          <g className="cm-part-blink" style={{ transformOrigin: '48px 47px' }}>
            <rect x="34" y="42" width="10" height="10" rx="3" fill={MINT} />
            <rect x="52" y="42" width="10" height="10" rx="3" fill={MINT} />
            <circle cx="37" cy="45" r="1.5" fill={WHITE} />
            <circle cx="55" cy="45" r="1.5" fill={WHITE} />
          </g>
          {/* Oscilloscope smile wave */}
          <path d="M36 58 Q40 55 44 58 T52 58 T60 58" fill="none" stroke={AMBER} strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );

    /* 2. NODEFOX — Hologram Telemetry Fox */
    case 'nodefox':
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Glowing wireframe tail */}
          <g className="cm-part-tail" style={{ transformOrigin: '30px 76px' }}>
            <path d="M28 76 Q8 70 10 52 Q21 55 29 66 Z" fill={NAVY} stroke={CORAL} strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="12" cy="54" r="3.6" fill={CYAN} className="cm-part-glow" />
          </g>
          {/* Orbiting neon graph nodes */}
          <g className="cm-part-bob">
            <line x1="68" y1="29" x2="84" y2="14" stroke={CYAN} strokeWidth="1.8" strokeDasharray="3 2.5" />
            {showDetailFx && <line x1="84" y1="14" x2="86" y2="33" stroke={MINT} strokeWidth="1.6" strokeDasharray="3 2.5" />}
            <circle cx="68" cy="29" r="4.8" fill={DEEP} stroke={AMBER} strokeWidth="2" className="cm-fox-node cm-fox-node--a" />
            <circle cx="84" cy="14" r="5.4" fill={DEEP} stroke={MINT} strokeWidth="2" className="cm-fox-node cm-fox-node--b" />
            {showDetailFx && <circle cx="86" cy="33" r="4.2" fill={DEEP} stroke={CYAN} strokeWidth="1.8" className="cm-fox-node cm-fox-node--c" />}
          </g>
          {/* Blueprint body & circuit scarf */}
          <path d="M32 68 Q48 64 64 68 L66 87 Q48 92 30 87 Z" fill={NAVY} stroke={CORAL} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M30 66 Q48 74 66 66 L62 74 L48 79 L34 74 Z" fill={DEEP} stroke={CYAN} strokeWidth="1.9" strokeLinejoin="round" />
          <circle cx="48" cy="74" r="3.2" fill={AMBER} />
          {/* Wireframe twitching radar ears */}
          <g className="cm-part-ear-l" style={{ transformOrigin: '31px 32px' }}>
            <path d="M23 36 L19 12 L42 26 Z" fill={NAVY} stroke={CORAL} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M26 31 L24 19 L36 27 Z" fill={CYAN} fillOpacity="0.18" stroke={CYAN} strokeWidth="1.2" strokeLinejoin="round" />
          </g>
          <g className="cm-part-ear-r" style={{ transformOrigin: '65px 32px' }}>
            <path d="M73 36 L77 12 L54 26 Z" fill={NAVY} stroke={CORAL} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M70 31 L72 19 L60 27 Z" fill={CYAN} fillOpacity="0.18" stroke={CYAN} strokeWidth="1.2" strokeLinejoin="round" />
          </g>
          {/* Sleek angular hologram fox head */}
          <path d="M18 46 L26 26 L48 24 L70 26 L78 46 L48 69 Z" fill={NAVY} stroke={CORAL} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M20 46 L48 53 L76 46 L48 69 Z" fill={DEEP} stroke={CYAN} strokeWidth="1.4" strokeLinejoin="round" opacity="0.92" />
          {/* Asymmetrical cyber scout visor goggles! */}
          <rect x="27" y="38" width="42" height="12" rx="6" fill={DEEP} stroke={CYAN} strokeWidth="1.8" />
          <g className="cm-part-blink" style={{ transformOrigin: '48px 44px' }}>
            <circle cx="37" cy="44" r="4.2" fill={MINT} />
            <circle cx="59" cy="44" r="3.6" fill={AMBER} />
            <circle cx="37" cy="44" r="1.6" fill={WHITE} />
          </g>
          {/* Glowing diamond nose & grin */}
          <polygon points="44,54 52,54 48,58" fill={CYAN} />
          <path d="M42 60 Q48 64 54 60" fill="none" stroke={MINT} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    /* 3. STACKCAT — Quantum Lab Blueprint Cat */
    case 'stackcat':
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Glowing wireframe coil tail */}
          <g className="cm-part-tail" style={{ transformOrigin: '68px 80px' }}>
            <path d="M68 82 Q88 78 86 62 Q82 54 76 58" fill="none" stroke={VIOLET} strokeWidth="3.2" strokeLinecap="round" strokeDasharray="5 3" />
            <circle cx="76" cy="58" r="3.2" fill={MINT} className="cm-part-glow" />
          </g>
          {/* 3 hovering quantum plasma data slabs with levitation gap */}
          <g className="cm-part-cat-stack" style={{ transformOrigin: '48px 34px' }}>
            <rect x="27" y="21" width="42" height="7.5" rx="3" fill="#2c2410" stroke={AMBER} strokeWidth="1.8" />
            <rect x="30" y="12" width="36" height="7.5" rx="3" fill="#0d2a47" stroke={CYAN} strokeWidth="1.8" />
            <g className="cm-part-top-pop" style={{ transformOrigin: '48px 6px' }}>
              <rect x="34" y="3" width="28" height="7.5" rx="3" fill="#2e1828" stroke={ROSE} strokeWidth="1.8" />
            </g>
          </g>
          {/* Midnight blueprint body + reactor collar */}
          <rect x="28" y="67" width="40" height="22" rx="8" fill={NAVY} stroke={VIOLET} strokeWidth="2.3" />
          <rect x="36" y="75" width="24" height="10" rx="3" fill={DEEP} stroke={CYAN} strokeWidth="1.1" strokeDasharray="3 2" />
          <line x1="28" y1="68" x2="68" y2="68" stroke={MINT} strokeWidth="2.6" />
          <circle cx="48" cy="71" r="4" fill={AMBER} stroke={WHITE} strokeWidth="1.2" className="cm-part-glow" />
          {/* Glowing cat ears */}
          <path d="M26 42 L24 25 L41 34 Z" fill={NAVY} stroke={VIOLET} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M29 39 L28 30 L36 35 Z" fill={ROSE} fillOpacity="0.3" stroke={ROSE} strokeWidth="1.1" />
          <path d="M70 42 L72 25 L55 34 Z" fill={NAVY} stroke={VIOLET} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M67 39 L68 30 L60 35 Z" fill={ROSE} fillOpacity="0.3" stroke={ROSE} strokeWidth="1.1" />
          {/* Blueprint cat head */}
          <ellipse cx="48" cy="51" rx="25" ry="19" fill={NAVY} stroke={VIOLET} strokeWidth="2.3" />
          {/* Glowing circuit whiskers */}
          <g stroke={CYAN} strokeWidth="1.5" strokeLinecap="round">
            <line x1="25" y1="53" x2="15" y2="51" />
            <line x1="25" y1="57" x2="15" y2="59" />
            <line x1="71" y1="53" x2="81" y2="51" />
            <line x1="71" y1="57" x2="81" y2="59" />
            <circle cx="14" cy="51" r="1.4" fill={MINT} stroke="none" />
            <circle cx="82" cy="59" r="1.4" fill={MINT} stroke="none" />
          </g>
          {/* Luminous neon slit cat eyes */}
          <g className="cm-part-blink" style={{ transformOrigin: '48px 49px' }}>
            <ellipse cx="38" cy="49" rx="5.2" ry="4.5" fill={MINT} />
            <ellipse cx="58" cy="49" rx="5.2" ry="4.5" fill={MINT} />
            <ellipse cx="38" cy="49" rx="1.6" ry="3.8" fill={DEEP} />
            <ellipse cx="58" cy="49" rx="1.6" ry="3.8" fill={DEEP} />
          </g>
          <polygon points="45.5,54 50.5,54 48,57" fill={ROSE} />
          <path d="M44 59 Q46 61.5 48 58.5 Q50 61.5 52 59" fill="none" stroke={MINT} strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    /* 4. BIG-O OWL — Mad-Professor Optical Owl */
    case 'bigoowl':
    default:
      return (
        <svg viewBox="0 0 96 96" className="cm-crew-svg" aria-hidden="true">
          {/* Glowing telemetry tags */}
          {showDetailFx && (
            <>
              <g className="cm-owl-glyph-svg cm-owl-glyph--1">
                <rect x="69" y="16" width="23" height="12" rx="3" fill={DEEP} stroke={AMBER} strokeWidth="1.3" />
                <text x="80.5" y="22.5" textAnchor="middle" dominantBaseline="central" fontSize="6.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={AMBER}>O(1)</text>
              </g>
              <g className="cm-owl-glyph-svg cm-owl-glyph--2">
                <rect x="2" y="28" width="23" height="12" rx="3" fill={DEEP} stroke={CYAN} strokeWidth="1.3" />
                <text x="13.5" y="34.5" textAnchor="middle" dominantBaseline="central" fontSize="6.2" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={CYAN}>log n</text>
              </g>
            </>
          )}
          {/* Blueprint wing fins */}
          <path d="M26 52 Q12 58 20 75 Q27 72 30 62 Z" fill={NAVY} stroke={CYAN} strokeWidth="2" strokeLinejoin="round" className="cm-part-wing-l" style={{ transformOrigin: '28px 56px' }} />
          <path d="M70 52 Q84 58 76 75 Q69 72 66 62 Z" fill={NAVY} stroke={CYAN} strokeWidth="2" strokeLinejoin="round" className="cm-part-wing-r" style={{ transformOrigin: '68px 56px' }} />
          {/* Little glowing claws */}
          <path d="M35 84 L32 90 M39 84 L39 91 M43 84 L45 90" stroke={AMBER} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M53 84 L51 90 M57 84 L57 91 M61 84 L64 90" stroke={AMBER} strokeWidth="2.8" strokeLinecap="round" />
          {/* Midnight blueprint owl chassis */}
          <ellipse cx="48" cy="56" rx="25" ry="30" fill={NAVY} stroke={CYAN} strokeWidth="2.4" />
          <ellipse cx="48" cy="67" rx="16" ry="15" fill={DEEP} stroke={AMBER} strokeWidth="1.3" strokeDasharray="3 3" />
          {/* Circuit chest glyph */}
          <path d="M40 66 H56 M48 60 V74" stroke={CYAN} strokeWidth="1.3" opacity="0.7" />
          <circle cx="48" cy="66" r="3" fill={MINT} />
          {/* Wireframe ear tufts */}
          <path d="M27 36 L25 22 L38 30 Z" fill={NAVY} stroke={CYAN} strokeWidth="2" strokeLinejoin="round" />
          <path d="M69 36 L71 22 L58 30 Z" fill={NAVY} stroke={CYAN} strokeWidth="2" strokeLinejoin="round" />
          {/* Hologram mortarboard */}
          <g className="cm-part-crown" style={{ transformOrigin: '48px 25px' }}>
            <polygon points="22,22 48,11 74,22 48,31" fill="#102949" stroke={CYAN} strokeWidth="2" strokeLinejoin="round" />
            <rect x="34" y="24" width="28" height="7" rx="2" fill={DEEP} stroke={AMBER} strokeWidth="1.5" />
            <path d="M66 22 Q71 28 70 36" fill="none" stroke={AMBER} strokeWidth="2" strokeLinecap="round" />
            <circle cx="70" cy="37" r="2.8" fill={AMBER} className="cm-part-glow" />
          </g>
          {/* Mismatched mad-scientist magnifier goggles! */}
          <circle cx="37" cy="46" r="11.5" fill={DEEP} stroke={CYAN} strokeWidth="2.6" />
          <circle cx="59" cy="46" r="9.5" fill={DEEP} stroke={AMBER} strokeWidth="2.6" />
          <line x1="48" y1="45" x2="50" y2="46" stroke={WHITE} strokeWidth="2.4" />
          <g className="cm-part-blink" style={{ transformOrigin: '48px 46px' }}>
            <circle cx="37" cy="46" r="5" fill={CYAN} />
            <circle cx="37" cy="46" r="2" fill={DEEP} />
            <circle cx="59" cy="46" r="4" fill={AMBER} />
            <circle cx="59" cy="46" r="1.6" fill={DEEP} />
          </g>
          {/* Glowing diamond beak */}
          <polygon points="44.5,52 51.5,52 48,60" fill={CORAL} stroke={WHITE} strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
  }
};
