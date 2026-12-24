import React, { useMemo } from 'react';
import {
  ACACIA_TREES,
  HIPPO_POOL,
  RIVER_CENTERLINE,
  SAND_BARS,
  WORLD_H,
  WORLD_W,
  buildSmoothPath,
} from './savannaWorld';

/**
 * Painted botanical Umbrella Thorn Acacia:
 * Fine sepia pen linework (0.55-0.8px), multi-layered watercolor canopy washes,
 * sunlit upper foliage vs hatched olive belly, and directional down-right cast shadow.
 */
const AcaciaTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* Directional warm umber cast shadow (light from upper-left) */}
    <ellipse cx="10" cy="6.5" rx="31" ry="6.2" fill="#4f4024" opacity="0.16" />
    <ellipse cx="-2" cy="5.5" rx="16" ry="3.8" fill="#4f4024" opacity="0.12" />
    {/* Fine dry grass root skirt */}
    <path d="M-12 5 l-3 -6 M-7 5.5 l-1 -7.5 M-2 5.5 l1 -5.5 M5 5.5 l2 -6.5 M10 5 l3 -5" stroke="#6c6f3b" strokeWidth="0.7" strokeLinecap="round" opacity="0.65" />
    {/* Gnarled multi-stem bark trunk & spreading branching boughs */}
    <path
      d="M-3.5 5 Q-3 -6 -1.8 -16 Q-5 -23 -19 -29 M-1.4 -17 Q0 -26 -2 -34 M0.6 -16 Q8 -24 21 -28 M-9 -24 Q-18 -26 -26 -28 M10 -25 Q18 -27 26 -29"
      fill="none"
      stroke="#4a3520"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <path
      d="M-2.9 5 Q-2.3 -7 -1 -17 M1.2 5 Q0.6 -8 -0.2 -18 M-1.5 -17 L-17 -28 M0.4 -16 L18 -27"
      fill="none"
      stroke="#2e2014"
      strokeWidth="0.6"
      strokeLinecap="round"
      opacity="0.75"
    />
    {/* Lower shaded rear sub-canopies */}
    <ellipse cx="-21" cy="-29" rx="15" ry="5.6" fill="#55703d" stroke="#342619" strokeWidth="0.55" strokeOpacity="0.6" />
    <ellipse cx="20" cy="-29" rx="15.5" ry="5.8" fill="#516c3a" stroke="#342619" strokeWidth="0.55" strokeOpacity="0.6" />
    {/* Irregular painterly main crown + sepia hatch underside */}
    <path
      d="M-29 -32 C-30 -38 -20 -43 -11 -41 C-6 -48 6 -49 13 -42 C22 -44 30 -39 29 -32 C27 -27 16 -27 8 -29 C2 -26 -8 -26 -16 -29 C-23 -27 -28 -29 -29 -32 Z"
      fill="#6d8c4a"
      stroke="#36281b"
      strokeWidth="0.65"
      strokeOpacity="0.68"
      strokeLinejoin="round"
    />
    <path
      d="M-27 -30 C-18 -26 -6 -26 4 -27 C14 -26 24 -27 28 -31 C20 -33 8 -34 -4 -33 C-14 -34 -22 -33 -27 -30 Z"
      fill="url(#sv-sepia-hatch)"
      opacity="0.45"
    />
    {/* Layered sunlit watercolor bough washes */}
    <ellipse cx="-12" cy="-37" rx="11.5" ry="4.4" fill="#8ea95f" opacity="0.82" />
    <ellipse cx="10" cy="-37.5" rx="12" ry="4.6" fill="#87a258" opacity="0.78" />
    <ellipse cx="-1" cy="-41.5" rx="9.5" ry="3.8" fill="#b4c878" opacity="0.76" />
    <ellipse cx="-21" cy="-31" rx="8.5" ry="3.0" fill="#809b52" opacity="0.65" />
    <ellipse cx="21" cy="-31" rx="9" ry="3.0" fill="#78944d" opacity="0.65" />
    {/* Delicate fine pen foliage stipples */}
    <path
      d="M-24 -30 q4 -2 8 0 M-10 -29 q7 -2 14 0 M10 -29 q6 -2 12 0 M-17 -35 q3 -1.6 6 0 M2 -38 q3 -1.6 6 0 M15 -34 q3 -1.6 5 0"
      fill="none"
      stroke="#2e3f1d"
      strokeWidth="0.55"
      strokeLinecap="round"
      opacity="0.55"
    />
  </g>
);

/** Natural-history watercolor African Baobab with pleated bark shading & fine ink hatching. */
const BaobabTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="10" cy="6.5" rx="30" ry="7" fill="#4f4024" opacity="0.16" />
    <path
      d="M-11.5 6 C-10.5 -5 -9.5 -16 -7.5 -24 L7.2 -23 C9.2 -16 10.2 -5 11.2 6 Z"
      fill="#947d64"
      stroke="#38291b"
      strokeWidth="0.7"
      strokeOpacity="0.72"
    />
    {/* Shaded right cylinder bark wash */}
    <path d="M1 -23 C3 -15 4 -4 5 6 H11 C10 -5 9 -16 7 -23 Z" fill="#6f5a44" opacity="0.55" />
    <path d="M2 -22 C4 -14 5 -5 6 5 M-3 -22 C-4 -14 -4 -5 -4 5 M7 -20 C8.5 -13 9 -4 9.2 5" fill="none" stroke="#453525" strokeWidth="0.55" opacity="0.58" />
    <path d="M-7 -23 Q-15 -29 -22 -32 M-3 -24 Q-5 -33 -8 -39 M3 -24 Q5 -33 7 -38 M7 -22 Q15 -29 22 -31" fill="none" stroke="#5d4935" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M-7 -23 Q-15 -29 -22 -32 M-3 -24 Q-5 -33 -8 -39 M3 -24 Q5 -33 7 -38 M7 -22 Q15 -29 22 -31" fill="none" stroke="#36281b" strokeWidth="0.55" strokeLinecap="round" opacity="0.7" />
    {[
      [-22, -33, 9, 4.2, '#6c894e'],
      [-9, -40, 10, 4.6, '#84a25c'],
      [7, -39, 10.5, 4.4, '#759252'],
      [22, -32, 9.2, 4.2, '#658148'],
      [-1, -35, 8, 3.6, '#9cb568'],
    ].map(([cx, cy, rx, ry, col], i) => (
      <ellipse key={i} cx={cx as number} cy={cy as number} rx={rx as number} ry={ry as number} fill={col as string} stroke="#36281b" strokeWidth="0.5" strokeOpacity="0.58" />
    ))}
  </g>
);

/** Wild Wetland Date / Doum Palm with arching delicate feathered fronds. */
const WetlandPalm: React.FC<{ x: number; y: number; lean?: number; s?: number }> = ({
  x,
  y,
  lean = 1,
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={lean * 10} cy="4.5" rx="15" ry="3.8" fill="#42502f" opacity="0.18" />
    <path d={`M0 4 Q${lean * 8} -16 ${lean * 12} -34`} fill="none" stroke="#755a3e" strokeWidth="3.2" strokeLinecap="round" />
    <path d={`M0 4 Q${lean * 8} -16 ${lean * 12} -34`} fill="none" stroke="#3b2b1d" strokeWidth="0.75" strokeDasharray="1.8 2.8" opacity="0.65" />
    <g transform={`translate(${lean * 12} -34)`} className="sv-reed-sway-b">
      {[-155, -120, -75, -25, 18, 52].map((ang, i) => (
        <path
          key={i}
          transform={`rotate(${ang})`}
          d="M0 0 Q12 -5.5 24 4 Q12 -0.5 0 0 Z"
          fill={i % 2 === 0 ? '#587e46' : '#709652'}
          stroke="#2d3e22"
          strokeWidth="0.45"
          strokeOpacity="0.62"
          strokeLinejoin="round"
        />
      ))}
      <circle cx="0" cy="1" r="2.2" fill="#8f6432" stroke="#3b2614" strokeWidth="0.45" />
    </g>
  </g>
);

/** Papyrus umbrella sedge with feather-fine radiating stems. */
const PapyrusClump: React.FC<{ x: number; y: number; s?: number; alt?: boolean }> = ({
  x,
  y,
  s = 1,
  alt = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className={alt ? 'sv-reed-sway-b' : 'sv-reed-sway'}>
    {[
      [-7, -26, -3], [0, -34, 0], [6, -29, 4], [12, -22, 6],
    ].map(([tx, ty, bend], i) => (
      <g key={i}>
        <path d={`M${tx * 0.45} 0 Q${tx * 0.8 + bend * 0.4} ${ty * 0.55} ${tx} ${ty}`} fill="none" stroke="#426332" strokeWidth="1.15" strokeLinecap="round" />
        <g transform={`translate(${tx} ${ty})`} stroke="#547a3b" strokeWidth="0.68" strokeLinecap="round" opacity="0.88">
          <line x1="0" y1="0" x2="-7" y2="-4" />
          <line x1="0" y1="0" x2="-5" y2="-7" />
          <line x1="0" y1="0" x2="0" y2="-8" />
          <line x1="0" y1="0" x2="5" y2="-7" />
          <line x1="0" y1="0" x2="7" y2="-3" />
          <line x1="0" y1="0" x2="5" y2="2" />
          <line x1="0" y1="0" x2="-5" y2="2" />
        </g>
      </g>
    ))}
  </g>
);

/** Natural watercolor savanna scrub thicket (no heavy cartoon outlines). */
const ScrubBush: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx="4" cy="4.5" rx="18" ry="4.2" fill="#4f4224" opacity="0.16" />
    <path
      d="M-16 3 C-16 -4 -10 -8 -5 -6 C-2 -12 7 -13 11 -6 C16 -8 19 -2 16 4 Z"
      fill="#658046"
      stroke="#362c1e"
      strokeWidth="0.55"
      strokeOpacity="0.62"
      strokeLinejoin="round"
    />
    <ellipse cx="-6" cy="-3" rx="6" ry="3.6" fill="#849d56" opacity="0.78" />
    <ellipse cx="5" cy="-4.5" rx="6.5" ry="3.8" fill="#99ae64" opacity="0.74" />
    <path d="M-11 2 q4 -2 9 0 M2 1 q5 -2 10 0" stroke="#364722" strokeWidth="0.55" fill="none" opacity="0.55" />
  </g>
);

/** Delicate rocky-slope aloe rosette with fine coral bloom spike. */
const AloePlant: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1="0" y1="-2" x2="0" y2="-15" stroke="#4a6534" strokeWidth="0.95" />
    <ellipse cx="0" cy="-15.5" rx="1.6" ry="3.8" fill="#d16438" stroke="#5c2412" strokeWidth="0.45" />
    <path d="M0 0 Q-9 -4 -12 -11 Q-5 -5 0 -1 Z" fill="#597842" stroke="#2c3a20" strokeWidth="0.5" strokeOpacity="0.65" />
    <path d="M0 0 Q9 -4 12 -11 Q5 -5 0 -1 Z" fill="#65874a" stroke="#2c3a20" strokeWidth="0.5" strokeOpacity="0.65" />
    <path d="M0 0 Q-5 -7 -6 -13 Q-1 -7 0 -1 Z" fill="#779a58" stroke="#2c3a20" strokeWidth="0.5" strokeOpacity="0.65" />
    <path d="M0 0 Q5 -7 6 -13 Q1 -7 0 -1 Z" fill="#779a58" stroke="#2c3a20" strokeWidth="0.5" strokeOpacity="0.65" />
  </g>
);

/** Realistic faceted sandstone boulder with fine sepia pen-hatching & directional shadow. */
const Boulder: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="6" cy={r * 0.44} rx={r * 1.08} ry={r * 0.34} fill="#523e22" opacity="0.18" />
    <path
      d={`M ${-r * 0.94} ${r * 0.26} L ${-r * 0.88} ${-r * 0.24} L ${-r * 0.42} ${-r * 0.68} L ${r * 0.22} ${-r * 0.72} L ${r * 0.78} ${-r * 0.32} L ${r * 0.94} ${r * 0.16} L ${r * 0.64} ${r * 0.46} L ${-r * 0.34} ${r * 0.52} Z`}
      fill="#c49c70"
      stroke="#3b2b1d"
      strokeWidth="0.7"
      strokeOpacity="0.72"
      strokeLinejoin="round"
    />
    <path
      d={`M ${-r * 0.76} ${-r * 0.2} L ${-r * 0.4} ${-r * 0.64} L ${r * 0.2} ${-r * 0.68} L ${r * 0.68} ${-r * 0.28} L ${r * 0.12} ${-r * 0.12} L ${-r * 0.42} ${-r * 0.16} Z`}
      fill="#e0c29a"
      opacity="0.88"
    />
    <path
      d={`M ${r * 0.12} ${-r * 0.12} L ${r * 0.68} ${-r * 0.28} L ${r * 0.9} ${r * 0.16} L ${r * 0.6} ${r * 0.43} L ${r * 0.04} ${r * 0.44} Z`}
      fill="#946a45"
      opacity="0.72"
    />
    <path
      d={`M ${r * 0.12} ${-r * 0.12} L ${r * 0.68} ${-r * 0.28} L ${r * 0.9} ${r * 0.16} L ${r * 0.6} ${r * 0.43} L ${r * 0.04} ${r * 0.44} Z`}
      fill="url(#sv-sepia-hatch)"
      opacity="0.52"
    />
    <ellipse cx={-r * 0.3} cy={-r * 0.36} rx={r * 0.18} ry={r * 0.08} fill="#849656" opacity="0.38" />
    <path
      d={`M ${-r * 0.18} ${-r * 0.46} L ${-r * 0.06} ${-r * 0.1} L ${r * 0.08} ${r * 0.26}`}
      fill="none"
      stroke="#452f1d"
      strokeWidth="0.55"
      strokeLinecap="round"
      opacity="0.6"
    />
    <circle cx={-r * 0.82} cy={r * 0.48} r="2" fill="#ae865e" stroke="#3b2b1d" strokeWidth="0.45" />
    <path d={`M ${-r * 0.68} ${r * 0.48} l-2 -6 M ${-r * 0.62} ${r * 0.48} l1 -5`} stroke="#586936" strokeWidth="0.75" strokeLinecap="round" opacity="0.7" />
  </g>
);

/** Refined engraved 1930s atlas scroll banner (razor-sharp, outside watercolor wobble). */
const ScrollBanner: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  text: string;
  subtext?: string;
  fontSize?: number;
}> = ({ x, y, w, h = 25, text, subtext, fontSize = 10.5 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={`M ${-w / 2 - 15} ${-h / 2 + 7} L ${-w / 2 + 4} ${-h / 2 + 7} L ${-w / 2 + 4} ${h / 2 + 3.5} L ${-w / 2 - 15} ${h / 2 + 3.5} L ${-w / 2 - 7} ${5} Z`}
      fill="#d8bf8c"
      stroke="#42301e"
      strokeWidth="0.85"
      strokeLinejoin="round"
    />
    <path
      d={`M ${w / 2 + 15} ${-h / 2 + 7} L ${w / 2 - 4} ${-h / 2 + 7} L ${w / 2 - 4} ${h / 2 + 3.5} L ${w / 2 + 15} ${h / 2 + 3.5} L ${w / 2 + 7} ${5} Z`}
      fill="#d8bf8c"
      stroke="#42301e"
      strokeWidth="0.85"
      strokeLinejoin="round"
    />
    <polygon points={`${-w / 2},${h / 2} ${-w / 2 + 6},${h / 2 + 3.5} ${-w / 2 + 6},${h / 2}`} fill="#6b4e2b" opacity="0.48" />
    <polygon points={`${w / 2},${h / 2} ${w / 2 - 6},${h / 2 + 3.5} ${w / 2 - 6},${h / 2}`} fill="#6b4e2b" opacity="0.48" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="1.8" fill="#f7edd4" fillOpacity="0.96" stroke="#42301e" strokeWidth="0.95" />
    <rect x={-w / 2 + 2.8} y={-h / 2 + 2.8} width={w - 5.6} height={h - 5.6} rx="1" fill="none" stroke="#8a683f" strokeWidth="0.55" opacity="0.72" />
    <text
      x="0"
      y={subtext ? -3.2 : 0.6}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={fontSize}
      fontWeight="700"
      letterSpacing="0.14em"
      fontFamily="Georgia, serif"
      fill="#352517"
    >
      {text}
    </text>
    {subtext && (
      <text
        x="0"
        y="9.2"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="6.4"
        fontWeight="600"
        letterSpacing="0.16em"
        fontFamily="JetBrains Mono, monospace"
        fill="#6b4f32"
      >
        {subtext}
      </text>
    )}
  </g>
);

const ReedCluster: React.FC<{ x: number; y: number; s?: number; alt?: boolean }> = ({
  x,
  y,
  s = 1,
  alt = false,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className={alt ? 'sv-reed-sway-b' : 'sv-reed-sway'}>
    <path d="M-9 0 Q-13 -16 -12 -27" fill="none" stroke="#445e31" strokeWidth="1.05" strokeLinecap="round" />
    <path d="M-4 0 Q-6 -22 -2 -34" fill="none" stroke="#53703d" strokeWidth="1.15" strokeLinecap="round" />
    <path d="M1 0 Q2 -20 4 -30" fill="none" stroke="#3c562c" strokeWidth="1.05" strokeLinecap="round" />
    <path d="M6 0 Q9 -18 12 -26" fill="none" stroke="#587442" strokeWidth="0.95" strokeLinecap="round" />
    <rect x="-3.1" y="-33" width="2.4" height="7.5" rx="1.2" fill="#633c1e" stroke="#2f1c0e" strokeWidth="0.35" />
    <rect x="2.9" y="-29" width="2.2" height="6.5" rx="1.1" fill="#633c1e" stroke="#2f1c0e" strokeWidth="0.35" />
  </g>
);

/** Painterly stitched canvas safari tent with soft diagonal shadow & fine sepia lines. */
const SafariTent: React.FC<{ x: number; y: number; flip?: boolean }> = ({ x, y, flip = false }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
    <ellipse cx={flip ? -4 : 5} cy="15" rx="31" ry="7" fill="#4f3e22" opacity="0.18" />
    <path d="M-24 12 L-8 -18 L24 -12 L21 14 Z" fill="#e9d4a8" stroke="#3c2b1c" strokeWidth="0.8" strokeLinejoin="round" />
    <path d="M2 -16 L5 13.5 M12 -14 L14 13.8" stroke="#9a7d50" strokeWidth="0.55" opacity="0.6" />
    <path d="M-24 12 L-8 -18 L4 14 Z" fill="#c7ab78" stroke="#3c2b1c" strokeWidth="0.8" strokeLinejoin="round" />
    <path d="M-22 11 L-8 -16 L2 13 Z" fill="url(#sv-sepia-hatch)" opacity="0.34" />
    <path d="M-15 13 L-8 -6 L-1 13 Z" fill="#322519" />
    <path d="M-16 12 Q-12 2 -8 -6" fill="none" stroke="#9e7f50" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M-1 12 Q-4 2 -8 -6" fill="none" stroke="#9e7f50" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="-24" y1="12" x2="-32" y2="17" stroke="#5a432b" strokeWidth="0.65" />
    <line x1="21" y1="14" x2="30" y2="18" stroke="#5a432b" strokeWidth="0.65" />
  </g>
);

/** Subtle weathered timber field marker post (no loud cartoon borders). */
const FieldMarker: React.FC<{ x: number; y: number; text: string; rot?: number }> = ({
  x,
  y,
  text,
  rot = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity="0.86">
    <line x1="0" y1="0" x2="0" y2="13" stroke="#4a3520" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M-21 -7.5 H17 L22 -2.8 L17 1.8 H-21 Z" fill="#d9bb84" stroke="#42301e" strokeWidth="0.7" strokeLinejoin="round" />
    <text x="-1" y="-2.7" textAnchor="middle" dominantBaseline="central" fontSize="5" fontWeight="700" letterSpacing="0.06em" fontFamily="JetBrains Mono, monospace" fill="#3e2c1b">
      {text}
    </text>
  </g>
);

/**
 * Hand-Drawn Natural-History Watercolor Atlas ("SAVANNA WILDLIFE PRESERVE").
 * Uses a gentle static SVG <feDisplacementMap> paper-bleed filter on the illustrated
 * terrain/flora/river layer, warm sepia pen cross-hatching patterns, ultra-fine
 * 0.45–0.85px outlines, directional sunlit lighting & drifting cloud shadows — keeping
 * the exact beloved golden/sage/terracotta/aqua palette while eliminating cartoon flatness!
 */
export const SavannaMapArtwork: React.FC = () => {
  const riverPath = useMemo(() => buildSmoothPath(RIVER_CENTERLINE), []);

  return (
    <svg
      viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        {/* Subtle watercolor paper tooth & pigment granulation */}
        <filter id="sv-paper-grain" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.78" numOctaves="2" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="gray" />
          <feComponentTransfer in="gray" result="soft">
            <feFuncA type="linear" slope="0.075" />
          </feComponentTransfer>
        </filter>

        {/* Hand-drawn organic paper-edge pen wobble (applied ONCE to static art layer!) */}
        <filter id="sv-watercolor-edge" x="-2%" y="-2%" width="104%" height="104%">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="7" result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale="2.1" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Fine warm sepia pen-hatching patterns */}
        <pattern id="sv-sepia-hatch" width="5.5" height="5.5" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <line x1="0" y1="0" x2="0" y2="5.5" stroke="#4f3720" strokeWidth="0.52" opacity="0.58" />
        </pattern>
        <pattern id="sv-sepia-cliff" width="5" height="8" patternUnits="userSpaceOnUse">
          <line x1="1.2" y1="0" x2="1.2" y2="8" stroke="#5c2f17" strokeWidth="0.6" opacity="0.62" />
          <line x1="3.6" y1="0" x2="3.9" y2="8" stroke="#783e1f" strokeWidth="0.45" opacity="0.48" />
        </pattern>

        {/* Beloved warm watercolor palette gradients */}
        <linearGradient id="sv-plains-grad" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stopColor="#ecdda8" />
          <stop offset="56%" stopColor="#f1e4bc" />
          <stop offset="100%" stopColor="#e5d19b" />
        </linearGradient>
        <radialGradient id="sv-woodland-wash" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8ba560" stopOpacity="0.68" />
          <stop offset="68%" stopColor="#adc07c" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#d9cfa0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sv-bluff-wash" cx="55%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#d49368" stopOpacity="0.64" />
          <stop offset="70%" stopColor="#e3bc91" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#f0dcba" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sv-wetland-wash" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#72a382" stopOpacity="0.68" />
          <stop offset="72%" stopColor="#99c099" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#d6e2c2" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sv-pigment-mottle" cx="30%" cy="35%" r="48%">
          <stop offset="0%" stopColor="#d9b878" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#d9b878" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sv-river-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7eb4c7" />
          <stop offset="48%" stopColor="#5e9eb5" />
          <stop offset="100%" stopColor="#4c89a0" />
        </linearGradient>
      </defs>

      {/* Base golden watercolor parchment + mottled pigment variation */}
      <rect width={WORLD_W} height={WORLD_H} fill="url(#sv-plains-grad)" />
      <rect width={WORLD_W} height={WORLD_H} fill="url(#sv-pigment-mottle)" />

      {/* ===== STATIC WATERCOLOR ART LAYER (with subtle hand-drawn organic wobble!) ===== */}
      <g filter="url(#sv-watercolor-edge)">
        {/* Distant misty layered mountain ridge */}
        <path
          d="M-20 158 Q120 96 260 128 Q420 74 600 118 Q760 88 940 124 Q1120 78 1280 118 Q1390 92 1460 128 L1460 -20 L-20 -20 Z"
          fill="#dbd09f"
          stroke="#6b563a"
          strokeWidth="0.65"
          opacity="0.64"
        />
        <path
          d="M-20 120 Q150 68 320 98 Q540 54 780 96 Q1040 58 1240 94 Q1380 72 1460 100 L1460 -20 L-20 -20 Z"
          fill="#cfc18e"
          opacity="0.54"
        />
        <g fill="#757e50" opacity="0.38">
          {[[94, 122], [176, 118], [520, 108], [848, 112], [1062, 106], [1202, 102]].map(([hx, hy], i) => (
            <g key={i} transform={`translate(${hx} ${hy}) scale(0.55)`}>
              <line x1="0" y1="6" x2="0" y2="-10" stroke="#666847" strokeWidth="2.2" />
              <ellipse cx="0" cy="-12" rx="18" ry="4.5" />
            </g>
          ))}
        </g>

        {/* Fine topographic elevation contour arcs */}
        <g fill="none" stroke="#85683d" strokeWidth="0.65" strokeDasharray="4 3" opacity="0.34">
          <path d="M28 196 Q140 150 280 184 Q340 202 365 248" />
          <path d="M40 232 Q155 190 278 220 Q320 234 335 268" />
          <path d="M56 322 Q165 288 262 316" />
          <path d="M982 292 Q1080 342 1210 348 Q1300 355 1385 304" />
          <path d="M962 322 Q1068 378 1215 390 Q1315 398 1405 348" />
          <path d="M568 648 Q640 580 770 572 Q900 576 958 660 Q940 755 770 772 Q608 758 568 648 Z" />
          <path d="M18 696 Q128 664 218 730 Q268 784 228 872" />
        </g>

        {/* Layered Watercolor Biome Washes */}
        <ellipse cx="185" cy="495" rx="236" ry="166" fill="url(#sv-woodland-wash)" />
        <ellipse cx="1220" cy="300" rx="260" ry="175" fill="url(#sv-bluff-wash)" />
        <ellipse cx={HIPPO_POOL.cx} cy={HIPPO_POOL.cy} rx="220" ry="152" fill="url(#sv-wetland-wash)" />
        <ellipse cx="770" cy="656" rx="174" ry="88" fill="#ebd9ad" opacity="0.86" />
        <ellipse cx="770" cy="656" rx="174" ry="88" fill="none" stroke="#b08e58" strokeWidth="1" strokeDasharray="8 9" opacity="0.44" />

        {/* Subtle pigment coffee-ring patina */}
        <g opacity="0.12" stroke="#8b5e32" fill="none">
          <circle cx="988" cy="146" r="30" strokeWidth="2.4" />
          <circle cx="990" cy="144" r="27" strokeWidth="0.8" />
        </g>

        {/* Dense fine golden elephant-grass brush strokes */}
        <g strokeLinecap="round">
          {[
            [92, 200], [186, 260], [278, 340], [520, 196], [620, 305], [750, 212],
            [855, 342], [975, 224], [1085, 396], [420, 560], [542, 650], [640, 795],
            [898, 725], [1010, 822], [1165, 655], [340, 738], [260, 622], [128, 340],
            [682, 346], [790, 410], [898, 204], [1018, 434], [516, 742], [386, 804],
            [56, 386], [298, 398], [728, 428], [942, 426], [1156, 396], [596, 562],
            [688, 798], [858, 796], [978, 720], [1120, 768], [398, 208], [608, 174],
            [154, 314], [472, 250], [662, 186], [834, 214], [912, 308], [1064, 426],
          ].map(([gx, gy], idx) => (
            <path
              key={idx}
              d={`M${gx} ${gy} q-2 -5 -4 -9 M${gx + 3} ${gy} q0 -6 1 -11 M${gx + 6} ${gy} q2 -5 4 -8`}
              stroke={idx % 3 === 0 ? '#6f7c3a' : '#8e7740'}
              strokeWidth="0.78"
              opacity="0.58"
              fill="none"
            />
          ))}
          {[[1112, 464], [1062, 514], [1032, 608], [522, 488], [348, 378], [492, 616]].map(([fx, fy], i) => (
            <g key={i}>
              <circle cx={fx} cy={fy} r="1.4" fill="#fff5cc" />
              <circle cx={fx + 5} cy={fy + 3} r="1.15" fill="#eab07a" />
            </g>
          ))}
        </g>

        {/* Winding dirt safari trails with soft watercolor wash & faint ruts */}
        <g fill="none" strokeLinecap="round">
          <path d="M180 280 Q290 360 355 440 Q420 530 560 618 Q655 660 726 675" stroke="#d8b882" strokeWidth="26" opacity="0.58" />
          <path d="M770 620 Q850 530 915 440 Q980 355 1125 320 Q1245 310 1320 355" stroke="#d8b882" strokeWidth="24" opacity="0.54" />
          <path d="M295 520 Q365 440 440 290 Q535 235 680 285" stroke="#d8b882" strokeWidth="20" opacity="0.5" />
          <path d="M178 276 Q288 356 353 436 Q418 526 558 614 Q653 656 724 671" stroke="#856236" strokeWidth="0.7" strokeDasharray="6 8" opacity="0.44" />
          <path d="M184 284 Q294 364 359 444 Q424 534 564 622 Q659 664 730 679" stroke="#856236" strokeWidth="0.7" strokeDasharray="6 8" opacity="0.38" />
          <path d="M768 617 Q848 527 913 437 Q978 352 1123 317 Q1243 307 1318 352" stroke="#856236" strokeWidth="0.7" strokeDasharray="6 8" opacity="0.42" />
        </g>

        {/* Fallen weathered deadwood snag */}
        <g transform="translate(1038 354)" stroke="#4c3825" fill="none" strokeLinecap="round">
          <path d="M-12 6 Q-4 0 8 4 L20 2" strokeWidth="2.8" stroke="#967e64" />
          <path d="M-12 6 Q-4 0 8 4 L20 2 M4 3 L10 -6 M10 -6 L16 -8" strokeWidth="0.75" opacity="0.72" />
          <circle cx="-1" cy="2" r="2" fill="#77904f" stroke="none" opacity="0.65" />
        </g>

        {/* ===== MEANDERING RIVER & WETLANDS (Graduated watercolor washes!) ===== */}
        <g>
          <path d={riverPath} fill="none" stroke="#c3ae7e" strokeWidth="108" strokeLinecap="round" strokeLinejoin="round" />
          <path d={riverPath} fill="none" stroke="#3c5040" strokeWidth="90" strokeLinecap="round" strokeLinejoin="round" opacity="0.54" />
          <path d={riverPath} fill="none" stroke="#9ec9d2" strokeWidth="82" strokeLinecap="round" strokeLinejoin="round" />
          <path d={riverPath} fill="none" stroke="url(#sv-river-blue)" strokeWidth="62" strokeLinecap="round" strokeLinejoin="round" />
          <path d={riverPath} fill="none" stroke="#3a7288" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" opacity="0.34" />

          <ellipse cx={HIPPO_POOL.cx} cy={HIPPO_POOL.cy} rx={HIPPO_POOL.rx + 14} ry={HIPPO_POOL.ry + 10} fill="#729f88" opacity="0.48" />
          <ellipse cx={HIPPO_POOL.cx} cy={HIPPO_POOL.cy} rx={HIPPO_POOL.rx} ry={HIPPO_POOL.ry} fill="#6ea5b3" stroke="#3b5246" strokeWidth="1.0" strokeOpacity="0.72" opacity="0.92" />
          <ellipse cx={HIPPO_POOL.cx - 10} cy={HIPPO_POOL.cy - 6} rx={HIPPO_POOL.rx - 28} ry={HIPPO_POOL.ry - 24} fill="#84bcc7" opacity="0.5" />

          {/* Sandbar shoals & worn dark stones */}
          {SAND_BARS.map((bar, idx) => (
            <g key={idx} transform={`translate(${bar.x} ${bar.y})`}>
              <ellipse cx="0" cy="0" rx="29" ry="12.5" fill="#e2cb96" stroke="#6d5a3b" strokeWidth="0.6" opacity="0.9" />
              <ellipse cx="-5" cy="-2" rx="14" ry="5" fill="#f1e1b6" opacity="0.72" />
              <circle cx="-12" cy="3" r="2.4" fill="#9a8b76" stroke="#453a2a" strokeWidth="0.45" />
              <circle cx="10" cy="-2" r="1.9" fill="#ab9b82" stroke="#453a2a" strokeWidth="0.45" />
            </g>
          ))}
          {[[408, 360], [508, 444], [790, 512], [1038, 600], [1082, 760]].map(([rx, ry], i) => (
            <g key={i} transform={`translate(${rx} ${ry})`}>
              <ellipse cx="0" cy="2" rx="10" ry="3.4" fill="none" stroke="#e4f5fa" strokeWidth="0.85" opacity="0.6" />
              <ellipse cx="0" cy="0" rx="5.2" ry="3" fill="#6b6962" stroke="#35342e" strokeWidth="0.5" />
            </g>
          ))}

          {/* Veined lily pads & multi-petal lotus blooms */}
          {[
            [1168, 488, 12.5], [1192, 470, 9.5], [1282, 482, 13.5], [1310, 512, 10.5],
            [1248, 578, 13.5], [1166, 560, 11.5], [1222, 588, 9.5], [1318, 560, 12.5],
            [1140, 520, 9], [1295, 538, 10.5],
          ].map(([lx, ly, lr], idx) => (
            <g key={idx} transform={`translate(${lx} ${ly})`}>
              <ellipse cx="1.2" cy="2.2" rx={lr} ry={lr * 0.65} fill="#3d5e3a" opacity="0.28" />
              <path
                d={`M0 0 L${lr} ${-lr * 0.25} A${lr} ${lr * 0.65} 0 1 0 ${lr * 0.85} ${lr * 0.35} Z`}
                fill="#59874a"
                stroke="#2c4125"
                strokeWidth="0.55"
                strokeOpacity="0.65"
              />
              <line x1="0" y1="0" x2={-lr * 0.65} y2={-lr * 0.1} stroke="#36542b" strokeWidth="0.45" />
              {idx % 3 === 0 && (
                <g transform={`translate(${-lr * 0.25} -2)`}>
                  <circle r="3.9" fill="#f3c4cd" stroke="#7d3b4b" strokeWidth="0.4" />
                  <circle r="2.3" fill="#e88fa2" />
                  <circle r="1" fill="#f7d86c" />
                </g>
              )}
            </g>
          ))}
        </g>

        {/* ===== RED ROCK BLUFFS (Stratified sepia-hatched cliff walls!) ===== */}
        <g>
          <path d="M998 258 L1018 206 L1088 188 L1144 214 L1140 272 L1068 292 L1006 278 Z" fill="#cf8c5f" stroke="#42291a" strokeWidth="0.75" strokeOpacity="0.75" strokeLinejoin="round" />
          <path d="M1018 206 L1088 188 L1132 212 L1076 226 L1022 218 Z" fill="#e6b58b" stroke="#42291a" strokeWidth="0.55" strokeOpacity="0.6" />
          <path d="M1006 224 L1076 226 L1138 214 L1140 272 L1068 292 L1006 278 Z" fill="url(#sv-sepia-cliff)" opacity="0.65" />
          <path d="M1008 238 Q1074 250 1140 234" fill="none" stroke="#8f4c28" strokeWidth="4.5" opacity="0.34" />

          <path d="M1190 250 L1222 192 L1312 178 L1378 214 L1388 308 L1310 330 L1214 300 Z" fill="#c27b4f" stroke="#42291a" strokeWidth="0.8" strokeOpacity="0.75" strokeLinejoin="round" />
          <path d="M1222 192 L1312 178 L1366 212 L1304 232 L1224 220 Z" fill="#e2a87c" stroke="#42291a" strokeWidth="0.55" strokeOpacity="0.6" />
          <path d="M1214 222 L1304 232 L1378 214 L1388 308 L1310 330 L1214 300 Z" fill="url(#sv-sepia-cliff)" opacity="0.68" />
          <path d="M1206 248 Q1298 264 1384 242" fill="none" stroke="#854422" strokeWidth="5.5" opacity="0.34" />
          <circle cx="1220" cy="308" r="3.2" fill="#c6895f" stroke="#42291a" strokeWidth="0.45" />
          <circle cx="1256" cy="322" r="2.6" fill="#b8794e" stroke="#42291a" strokeWidth="0.45" />
          <circle cx="1318" cy="336" r="3.6" fill="#c28156" stroke="#42291a" strokeWidth="0.45" />

          <path d="M1284 368 L1316 322 L1392 318 L1428 386 L1368 430 L1292 414 Z" fill="#c88458" stroke="#42291a" strokeWidth="0.75" strokeOpacity="0.75" strokeLinejoin="round" />
          <path d="M1316 322 L1384 322 L1404 358 L1336 356 Z" fill="#e4b186" stroke="#42291a" strokeWidth="0.55" strokeOpacity="0.6" />
          <path d="M1292 362 L1336 356 L1406 358 L1428 386 L1368 430 L1292 414 Z" fill="url(#sv-sepia-cliff)" opacity="0.65" />
          <path d="M1344 330 L1352 292 L1362 292 L1368 330 Z" fill="#b26940" stroke="#42291a" strokeWidth="0.7" strokeLinejoin="round" />

          <AloePlant x={1032} y={286} s={0.95} />
          <AloePlant x={1272} y={322} s={1.0} />
          <AloePlant x={1312} y={422} s={0.9} />
        </g>

        {/* ===== BOTTOM-LEFT TERMITE MOUND & RED ROCK OUTCROP ===== */}
        <g>
          <path d="M-10 742 L58 728 L145 748 L196 798 L168 890 L-10 890 Z" fill="#ca8459" stroke="#42291a" strokeWidth="0.85" strokeOpacity="0.72" strokeLinejoin="round" />
          <path d="M22 764 Q86 742 152 768 L128 806 L34 804 Z" fill="#e0a77c" opacity="0.7" />
          <path d="M96 786 Q104 718 118 672 Q125 654 134 658 Q140 676 148 708 Q162 740 168 786 Z" fill="#b26b42" stroke="#3b2214" strokeWidth="0.85" strokeLinejoin="round" />
          <path d="M128 656 Q142 710 152 762 Q162 780 168 786 L124 786 Q128 730 128 656 Z" fill="url(#sv-sepia-cliff)" opacity="0.6" />
          <path d="M118 684 Q126 728 122 778 M136 692 Q144 736 146 778" fill="none" stroke="#522c16" strokeWidth="0.65" opacity="0.6" />
          <AloePlant x={62} y={760} s={1.05} />
          <AloePlant x={176} y={818} s={0.9} />
        </g>

        {/* Boulders & botanical scrub thickets */}
        <Boulder x={294} y={254} r={24} />
        <Boulder x={590} y={326} r={22} />
        <Boulder x={938} y={372} r={26} />
        <Boulder x={326} y={642} r={25} />
        <Boulder x={922} y={782} r={22} />
        <Boulder x={564} y={128} r={20} />

        <ScrubBush x={162} y={556} s={1.15} />
        <ScrubBush x={282} y={482} s={0.95} />
        <ScrubBush x={604} y={704} s={0.9} />
        <ScrubBush x={436} y={662} s={0.85} />
        <ScrubBush x={888} y={654} s={0.84} />
        <ScrubBush x={78} y={412} s={1.0} />
        <ScrubBush x={988} y={404} s={0.85} />

        {/* Multi-species painted savanna trees */}
        {ACACIA_TREES.map((t, idx) => (
          <AcaciaTree key={idx} x={t.x} y={t.y} s={t.s} />
        ))}
        <BaobabTree x={428} y={206} s={0.96} />
        <BaobabTree x={984} y={332} s={0.86} />
      </g>

      {/* ===== ANIMATED WATER / FLORA / CAMP / SUBTLE CLOUD SHADOW LAYER (Unfiltered for crisp 60fps!) ===== */}
      <path d={riverPath} fill="none" stroke="#e8f6fa" strokeWidth="1.9" strokeLinecap="round" opacity="0.62" className="sv-river-flow" />
      <path d={riverPath} fill="none" stroke="#c2e8f2" strokeWidth="1.25" strokeLinecap="round" opacity="0.48" className="sv-river-flow-slow" transform="translate(-8 5)" />

      {/* Delicate swaying reeds, papyrus & wetland palms */}
      <ReedCluster x={442} y={210} s={0.78} />
      <ReedCluster x={364} y={360} s={0.85} alt />
      <ReedCluster x={558} y={422} s={0.92} />
      <ReedCluster x={868} y={502} s={0.86} alt />
      <ReedCluster x={1020} y={625} s={0.96} />
      <ReedCluster x={1035} y={762} s={0.9} />
      <PapyrusClump x={1114} y={518} s={1.0} alt />
      <PapyrusClump x={1330} y={472} s={0.9} />
      <PapyrusClump x={1162} y={612} s={0.95} alt />
      <PapyrusClump x={1326} y={596} s={0.95} />
      <WetlandPalm x={1156} y={466} lean={1} s={0.96} />
      <WetlandPalm x={1354} y={502} lean={-1} s={1.0} />
      <WetlandPalm x={1316} y={616} lean={-1} s={0.82} />

      {/* Soft translucent cloud shadows drifting gracefully across plains */}
      <g className="sv-cloud-shadow" opacity="0.09" fill="#4f4632">
        <ellipse cx="380" cy="240" rx="150" ry="48" />
        <ellipse cx="910" cy="390" rx="180" ry="52" />
      </g>

      {/* Subtle lookout meerkat, snoozing lion, dung beetle & wooden field markers */}
      <g transform="translate(1357 292)" className="sv-meerkat-peek">
        <path d="M-2.8 0 Q-2.8 -9.5 0 -10.5 Q2.8 -9.5 2.8 0 Z" fill="#b48c60" stroke="#362416" strokeWidth="0.55" />
        <circle cx="0" cy="-11.5" r="2.6" fill="#c29a6e" stroke="#362416" strokeWidth="0.55" />
        <rect x="-3.1" y="-12.4" width="3.4" height="1.7" rx="0.6" fill="#3a332d" />
      </g>
      <g transform="translate(278 352)" className="sv-beetle-roll">
        <circle cx="7.5" cy="1" r="3.8" fill="#8b6639" stroke="#342314" strokeWidth="0.55" />
        <ellipse cx="0" cy="2" rx="3" ry="1.9" fill="#3a332a" stroke="#1e1a15" strokeWidth="0.5" />
      </g>
      <g transform="translate(652 252)">
        <ellipse cx="0" cy="4" rx="11" ry="3.2" fill="#4f4024" opacity="0.18" />
        <ellipse cx="0" cy="2" rx="8.6" ry="3.6" fill="#d4a454" stroke="#3f2c1a" strokeWidth="0.6" />
        <circle cx="-7.8" cy="1" r="3.8" fill="#985d28" stroke="#3f2c1a" strokeWidth="0.55" />
        <circle cx="-8.6" cy="1" r="2" fill="#dca95a" />
        <text x="-4" y="-6" fontSize="6" fontWeight="700" fontFamily="Georgia, serif" fill="#5e4226" className="sv-zzz-float">z</text>
      </g>
      <FieldMarker x={468} y={324} text="FORD O(1)" rot={-3} />
      <FieldMarker x={1118} y={562} text="HIPPO POOL" rot={4} />
      <FieldMarker x={210} y={718} text="MOUND #4" rot={-5} />

      {/* ===== RIVER BEND CAMP (Painterly expedition hub!) ===== */}
      <g>
        <path d="M726 600 Q780 618 834 618" fill="none" stroke="#523d28" strokeWidth="0.7" opacity="0.65" />
        {[[744, 608, '#c2583d'], [762, 613, '#dbb048'], [780, 616, '#58826d'], [798, 616, '#c2583d'], [816, 616, '#dbb048']].map(([bx, by, bc], i) => (
          <polygon key={i} points={`${Number(bx) - 2.6},${by} ${Number(bx) + 2.6},${by} ${bx},${Number(by) + 5.2}`} fill={String(bc)} opacity="0.76" />
        ))}
        <SafariTent x={726} y={616} />
        <SafariTent x={834} y={634} flip />
        <g transform="translate(700 604)">
          <line x1="0" y1="22" x2="0" y2="-16" stroke="#3c2a1b" strokeWidth="1.6" strokeLinecap="round" />
          <g className="sv-flag-wave">
            <polygon points="0,-16 19,-11 0,-6" fill="#c2563a" stroke="#3b2016" strokeWidth="0.55" />
          </g>
        </g>
        <g transform="translate(794 716)">
          <rect x="-13" y="-10" width="16" height="14" rx="0.8" fill="#b47f47" stroke="#382515" strokeWidth="0.75" />
          <line x1="-13" y1="-3" x2="3" y2="-3" stroke="#5e3e20" strokeWidth="0.6" />
          <rect x="0" y="-4" width="14" height="12" rx="0.8" fill="#c9985e" stroke="#382515" strokeWidth="0.75" />
          <line x1="0" y1="2" x2="14" y2="2" stroke="#5e3e20" strokeWidth="0.6" />
        </g>
        <g transform="translate(858 702)">
          <line x1="0" y1="2" x2="0" y2="18" stroke="#382a1e" strokeWidth="1.8" />
          <line x1="-10" y1="18" x2="10" y2="18" stroke="#382a1e" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="-20,-10 14,-14 20,6 -14,10" fill="#2b5a80" stroke="#1f2d3c" strokeWidth="0.8" strokeLinejoin="round" />
          <line x1="-8" y1="-11" x2="-2" y2="9" stroke="#8fc7ec" strokeWidth="0.65" opacity="0.62" />
          <line x1="4" y1="-12" x2="10" y2="7" stroke="#8fc7ec" strokeWidth="0.65" opacity="0.62" />
          <line x1="-17" y1="0" x2="17" y2="-4" stroke="#8fc7ec" strokeWidth="0.65" opacity="0.62" />
          <polygon points="-14,-8 2,-10 -2,4 -12,6" fill="#e0f4ff" className="sv-solar-glint" />
        </g>
        <g transform="translate(760 686)">
          <ellipse cx="0" cy="4" rx="18" ry="7.5" fill="#d1af78" opacity="0.72" />
          {[-14, -9, -2, 6, 13, 10, 2, -6].map((sx, i) => (
            <circle key={i} cx={sx} cy={i < 5 ? 6 - Math.abs(sx) * 0.14 : 1 + Math.abs(sx) * 0.08} r="3" fill="#9f8b73" stroke="#3f2f20" strokeWidth="0.55" />
          ))}
          <line x1="-9" y1="3" x2="9" y2="0" stroke="#57371d" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="-7" y1="0" x2="8" y2="4" stroke="#452b17" strokeWidth="2.2" strokeLinecap="round" />
          <g className="sv-fire-flame">
            <path d="M-6.5 2 Q-5.5 -9.5 0 -15 Q5.5 -9.5 6.5 2 Z" fill="#dc6228" stroke="#54200e" strokeWidth="0.5" />
            <path d="M-3.5 2 Q-1.5 -5.5 0 -9.5 Q2.5 -5.5 3.5 2 Z" fill="#ffd046" />
          </g>
          <circle cx="0" cy="-22" r="3.6" fill="#d9d0c0" className="sv-smoke-1" />
          <circle cx="4" cy="-24" r="4.6" fill="#e6decb" className="sv-smoke-2" />
          <circle cx="-2" cy="-20" r="3.4" fill="#d9d0c0" className="sv-smoke-3" />
        </g>
        <circle cx="126" cy="650" r="1.9" fill="#d9a574" className="sv-dust-mote" />
        <circle cx="136" cy="642" r="1.5" fill="#e6b98d" className="sv-dust-mote" style={{ animationDelay: '2.2s' }} />
      </g>

      {/* ===== SHARP ENGRAVED CARTOGRAPHIC BANNERS, COMPASS & LEGEND ===== */}
      <ScrollBanner x={720} y={116} w={352} h={36} text="SAVANNA WILDLIFE PRESERVE" subtext="LAT 02°18'S · LON 34°52'E" fontSize={12.5} />
      <ScrollBanner x={198} y={248} w={174} h={23} text="THE GREAT PLAINS" fontSize={9.2} />
      <ScrollBanner x={215} y={606} w={184} h={23} text="ACACIA WOODLANDS" fontSize={9.2} />
      <ScrollBanner x={772} y={760} w={168} h={23} text="RIVER BEND CAMP" fontSize={9.2} />

      <g transform="translate(1322 146)">
        <circle cx="0" cy="0" r="45" fill="#f5e9cb" fillOpacity="0.88" stroke="#3c2b1a" strokeWidth="1.05" />
        <circle cx="0" cy="0" r="39" fill="none" stroke="#6f5334" strokeWidth="0.65" strokeDasharray="2 3" />
        <circle cx="0" cy="0" r="33" fill="none" stroke="#3c2b1a" strokeWidth="0.65" />
        <g opacity="0.68" stroke="#3c2b1a" strokeWidth="0.6">
          <polygon points="-21,-21 0,-5 21,21 0,5" fill="#d9c090" />
          <polygon points="21,-21 5,0 -21,21 -5,0" fill="#a88350" />
        </g>
        <g className="sv-compass-needle">
          <polygon points="0,-35 6.5,0 0,35 -6.5,0" fill="#c97d42" stroke="#3c2b1a" strokeWidth="0.7" strokeLinejoin="round" />
          <polygon points="-35,0 0,-6.5 35,0 0,6.5" fill="#e5c894" stroke="#3c2b1a" strokeWidth="0.7" strokeLinejoin="round" />
          <polygon points="0,-35 6.5,0 0,0" fill="#8f3820" />
          <polygon points="0,35 -6.5,0 0,0" fill="#6b4e2b" />
        </g>
        <circle cx="0" cy="0" r="3.4" fill="#e6be5a" stroke="#3c2b1a" strokeWidth="0.75" />
        <text x="0" y="-49" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="Georgia, serif" fill="#352517">N</text>
        <text x="0" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Georgia, serif" fill="#352517">S</text>
        <text x="-53" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Georgia, serif" fill="#352517">W</text>
        <text x="53" y="4" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Georgia, serif" fill="#352517">E</text>
      </g>

      <g transform="translate(1196 676)">
        <rect x="0" y="0" width="148" height="162" rx="2" fill="#f6ebd0" fillOpacity="0.93" stroke="#3c2b1a" strokeWidth="1.05" />
        <rect x="4" y="4" width="140" height="154" rx="1" fill="none" stroke="#85633c" strokeWidth="0.6" strokeDasharray="3 2" />
        <text x="74" y="19" textAnchor="middle" fontSize="9.5" fontWeight="700" letterSpacing="0.18em" fontFamily="Georgia, serif" fill="#352517">
          MAP LEGEND
        </text>
        <line x1="16" y1="26" x2="132" y2="26" stroke="#85633c" strokeWidth="0.65" />

        <g transform="translate(28 45) scale(0.3)">
          <line x1="0" y1="16" x2="0" y2="-10" stroke="#523a25" strokeWidth="5.5" />
          <ellipse cx="0" cy="-18" rx="34" ry="14" fill="#6d8c4a" stroke="#36281b" strokeWidth="2.5" />
        </g>
        <text x="48" y="48" fontSize="9.5" fontWeight="600" fontFamily="Georgia, serif" fill="#3a291a">Acacia / Baobab</text>

        <path d="M18 72 L26 60 L36 72 Z" fill="#c27b4f" stroke="#42291a" strokeWidth="0.7" />
        <text x="48" y="70" fontSize="9.5" fontWeight="600" fontFamily="Georgia, serif" fill="#3a291a">Sandstone Bluff</text>

        <path d="M17 94 L27 81 L37 94 Z" fill="#ead6ac" stroke="#3c2b1c" strokeWidth="0.7" />
        <path d="M24 94 L27 87 L30 94 Z" fill="#322519" />
        <text x="48" y="92" fontSize="9.5" fontWeight="600" fontFamily="Georgia, serif" fill="#3a291a">Expedition Camp</text>

        <path d="M22 115 Q24 105 27 103 Q30 105 32 115 Z" fill="#dc6228" stroke="#54200e" strokeWidth="0.55" />
        <text x="48" y="114" fontSize="9.5" fontWeight="600" fontFamily="Georgia, serif" fill="#3a291a">Campfire Circle</text>

        <g transform="translate(27 130)">
          <rect x="-10" y="-5" width="18" height="8" rx="1.2" fill="#5e7f4e" stroke="#283520" strokeWidth="0.65" />
          <circle cx="-6" cy="4" r="2.1" fill="#2c2a27" />
          <circle cx="5" cy="4" r="2.1" fill="#2c2a27" />
        </g>
        <text x="48" y="133" fontSize="9.5" fontWeight="600" fontFamily="Georgia, serif" fill="#3a291a">Drive 4×4 (Hover!)</text>

        <g transform="translate(20 148)">
          <rect x="0" y="0" width="26" height="3.5" fill="#3c2b1a" />
          <rect x="26" y="0" width="26" height="3.5" fill="none" stroke="#3c2b1a" strokeWidth="0.65" />
          <rect x="52" y="0" width="26" height="3.5" fill="#3c2b1a" />
          <text x="86" y="3.5" fontSize="6.4" fontWeight="600" fontFamily="JetBrains Mono, monospace" fill="#4f3b26">0 — 2 km</text>
        </g>
      </g>

      {/* Ornate engraved neatline border */}
      <rect x="20" y="20" width={WORLD_W - 40} height={WORLD_H - 40} fill="none" stroke="#42301e" strokeWidth="1.6" opacity="0.72" />
      <rect x="26" y="26" width={WORLD_W - 52} height={WORLD_H - 52} fill="none" stroke="#6d5033" strokeWidth="0.75" opacity="0.58" />
      <g stroke="#4a3520" strokeWidth="0.85" opacity="0.52">
        {Array.from({ length: 12 }).map((_, i) => (
          <React.Fragment key={i}>
            <line x1={120 + i * 110} y1="20" x2={120 + i * 110} y2="26" />
            <line x1={120 + i * 110} y1={WORLD_H - 26} x2={120 + i * 110} y2={WORLD_H - 20} />
          </React.Fragment>
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <React.Fragment key={i}>
            <line x1="20" y1={130 + i * 105} x2="26" y2={130 + i * 105} />
            <line x1={WORLD_W - 26} y1={130 + i * 105} x2={WORLD_W - 20} y2={130 + i * 105} />
          </React.Fragment>
        ))}
      </g>

      {/* Wooden tabletop drafting pencil & leather journal corner */}
      <g transform="translate(296 878) rotate(-1.1)">
        <rect x="0" y="-4" width="176" height="8" rx="1" fill="#d4a336" stroke="#3c2614" strokeWidth="0.8" />
        <line x1="0" y1="0" x2="176" y2="0" stroke="#aa7e20" strokeWidth="0.7" />
        <polygon points="176,-4 192,0 176,4" fill="#ead0aa" stroke="#3c2614" strokeWidth="0.8" />
        <polygon points="186,-1.5 192,0 186,1.5" fill="#262422" />
        <rect x="-12" y="-4" width="12" height="8" rx="1.6" fill="#d27a74" stroke="#3c2614" strokeWidth="0.8" />
        <rect x="-4" y="-4" width="6" height="8" fill="#bdb5a4" stroke="#3c2614" strokeWidth="0.65" />
      </g>
      <g transform="translate(1395 852) rotate(-18)">
        <rect x="-42" y="-26" width="84" height="58" rx="3" fill="#613a1f" stroke="#2c170a" strokeWidth="1.2" />
        <rect x="-36" y="-20" width="72" height="46" rx="1.5" fill="none" stroke="#cf9e60" strokeWidth="0.75" strokeDasharray="3 3" opacity="0.65" />
      </g>
      {[[36, 94], [1404, 94], [36, 864], [1404, 864]].map(([px, py], i) => (
        <g key={i} transform={`translate(${px} ${py})`}>
          <circle r="4.8" fill="#cc9636" stroke="#3a2310" strokeWidth="0.85" />
          <circle cx="-1.4" cy="-1.4" r="1.2" fill="#f7e29a" />
        </g>
      ))}

      {/* Subtle cotton paper tooth overlay */}
      <rect width={WORLD_W} height={WORLD_H} filter="url(#sv-paper-grain)" opacity="0.78" pointerEvents="none" />
    </svg>
  );
};
