import React, { useMemo } from 'react';
import savannaMapImg from '../../../assets/savanna-watercolor-map.jpg';
import {
  RIVER_CENTERLINE,
  WORLD_H,
  WORLD_W,
  buildSmoothPath,
} from './savannaWorld';

interface SavannaMapArtworkProps {
  nightMode?: boolean;
}

const NIGHT_STARS: Array<{ x: number; y: number; r: number; delay: string }> = [
  { x: 112, y: 82, r: 1.4, delay: '0s' },
  { x: 178, y: 118, r: 1.1, delay: '1.1s' },
  { x: 245, y: 72, r: 1.5, delay: '2.3s' },
  { x: 318, y: 138, r: 1.0, delay: '0.6s' },
  { x: 386, y: 162, r: 1.2, delay: '1.9s' },
  { x: 964, y: 86, r: 1.3, delay: '0.4s' },
  { x: 1022, y: 144, r: 1.1, delay: '2.7s' },
  { x: 1068, y: 74, r: 1.4, delay: '1.4s' },
  { x: 1184, y: 92, r: 1.2, delay: '0.9s' },
  { x: 1216, y: 158, r: 1.0, delay: '2.1s' },
  { x: 1358, y: 112, r: 1.3, delay: '1.6s' },
  { x: 84, y: 154, r: 1.0, delay: '2.9s' },
];

const NIGHT_FIREFLIES: Array<{ x: number; y: number; delay: string; dur: string }> = [
  { x: 262, y: 520, delay: '0s', dur: '4.2s' },
  { x: 312, y: 575, delay: '1.3s', dur: '5.1s' },
  { x: 422, y: 662, delay: '0.7s', dur: '4.6s' },
  { x: 938, y: 576, delay: '1.9s', dur: '4.8s' },
  { x: 1028, y: 612, delay: '0.4s', dur: '5.4s' },
  { x: 1142, y: 664, delay: '2.4s', dur: '4.3s' },
  { x: 822, y: 718, delay: '1.1s', dur: '5.0s' },
  { x: 562, y: 688, delay: '2.8s', dur: '4.5s' },
];

/**
 * Realistic Hand-Drawn Pen-and-Ink & Watercolor Expedition Map ("SAVANNA WILDLIFE PRESERVE").
 * Uses the full-bleed painted natural-history illustration as the base canvas, paired with
 * live atmospheric overlays:
 * - Day: river shimmer, campfire glow & rising smoke, and dynamic drifting cloud shadows.
 * - Night (Dark Mode): deep moonlit savanna grading, glowing crescent moon & stars,
 *   silver moonlight wash, moonlit river reflections, warm fireflies, bright campfire pool,
 *   and synced drifting moonlit cloud shadows sweeping across the plains.
 */
export const SavannaMapArtwork: React.FC<SavannaMapArtworkProps> = ({ nightMode = false }) => {
  const riverPath = useMemo(() => buildSmoothPath(RIVER_CENTERLINE), []);

  return (
    <svg
      viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="sv-camp-ember-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffbb52" stopOpacity={nightMode ? '0.88' : '0.48'} />
          <stop offset="42%" stopColor="#f07e28" stopOpacity={nightMode ? '0.48' : '0.18'} />
          <stop offset="100%" stopColor="#d95c16" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="sv-moon-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#eef6ff" stopOpacity="0.92" />
          <stop offset="22%" stopColor="#bddcff" stopOpacity="0.46" />
          <stop offset="56%" stopColor="#6ea4e8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#3c6ab0" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="sv-moonlight-wash" cx="76%" cy="16%" r="78%">
          <stop offset="0%" stopColor="#b5d8ff" stopOpacity="0.22" />
          <stop offset="42%" stopColor="#4c78b8" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#050b1c" stopOpacity="0.42" />
        </radialGradient>

        <linearGradient id="sv-night-sky-veil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#071128" stopOpacity="0.72" />
          <stop offset="28%" stopColor="#0d1d3f" stopOpacity="0.48" />
          <stop offset="68%" stopColor="#0a1630" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#060d1f" stopOpacity="0.54" />
        </linearGradient>

        <filter id="sv-cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* Full-bleed hand-drawn pen-and-ink + warm watercolor expedition painting */}
      <image
        href={savannaMapImg}
        x="0"
        y="0"
        width={WORLD_W}
        height={WORLD_H}
        preserveAspectRatio="xMidYMid slice"
        className={nightMode ? 'sv-map-img-night' : 'sv-map-img-day'}
      />

      {/* Nocturnal indigo atmosphere + moonlit sky wash when Dark Mode is active */}
      {nightMode && (
        <g>
          <rect x="0" y="0" width={WORLD_W} height={WORLD_H} fill="url(#sv-night-sky-veil)" style={{ mixBlendMode: 'multiply' }} />
          <rect x="0" y="0" width={WORLD_W} height={WORLD_H} fill="url(#sv-moonlight-wash)" />

          {/* Twinkling savanna night stars above distant hills */}
          <g>
            {NIGHT_STARS.map((s, idx) => (
              <circle
                key={idx}
                cx={s.x}
                cy={s.y}
                r={s.r}
                fill="#eef6ff"
                className="sv-star-twinkle"
                style={{ animationDelay: s.delay }}
              />
            ))}
          </g>

          {/* Glowing Moon in upper-right sky (clear of title ribbon & compass rose) */}
          <g transform="translate(1118 122)">
            <circle cx="0" cy="0" r="108" fill="url(#sv-moon-halo)" className="sv-moon-pulse" />
            <circle cx="0" cy="0" r="24" fill="#f2f7ff" />
            {/* Subtle lunar mare craters */}
            <circle cx="-6" cy="-5" r="4.8" fill="#d3e2f5" opacity="0.55" />
            <circle cx="7" cy="4" r="6.2" fill="#c9dbf0" opacity="0.45" />
            <circle cx="-2" cy="9" r="3.4" fill="#d3e2f5" opacity="0.4" />
            {/* Gentle silver moonlight rays angling down across savanna */}
            <polygon points="-26,12 -320,440 -140,470 18,22" fill="#b7d9ff" opacity="0.06" />
            <polygon points="-10,20 -110,490 60,510 24,18" fill="#cfe6ff" opacity="0.05" />
          </g>
        </g>
      )}

      {/* Animated water shimmer gliding down the painted meandering river (silver-blue at night) */}
      <path
        d={riverPath}
        fill="none"
        stroke={nightMode ? '#c8e6ff' : '#eef9fc'}
        strokeWidth={nightMode ? '2.4' : '2.1'}
        strokeLinecap="round"
        opacity={nightMode ? '0.58' : '0.46'}
        className="sv-river-flow"
      />
      <path
        d={riverPath}
        fill="none"
        stroke={nightMode ? '#7fb4e8' : '#c2e8f2'}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity={nightMode ? '0.44' : '0.34'}
        className="sv-river-flow-slow"
        transform="translate(-9 5)"
      />

      {/* Live campfire flicker, warm ember halo & rising smoke at River Bend Camp (678, 756) */}
      <g transform="translate(678 756)">
        <ellipse
          cx="0"
          cy="4"
          rx={nightMode ? '118' : '38'}
          ry={nightMode ? '56' : '18'}
          fill="url(#sv-camp-ember-glow)"
          className={nightMode ? 'sv-camp-glow-pulse' : ''}
        />
        <g className="sv-fire-flame">
          <path d="M-5.5 1 Q-4.5 -8.5 0 -13.5 Q4.5 -8.5 5.5 1 Z" fill="#f06f26" opacity="0.94" />
          <path d="M-2.8 1 Q-1.2 -5 0 -8.5 Q2 -5 2.8 1 Z" fill="#ffe16e" opacity="0.98" />
        </g>
        <circle cx="0" cy="-20" r="3.8" fill={nightMode ? '#8d9cb5' : '#dfd5c3'} className="sv-smoke-1" />
        <circle cx="4" cy="-23" r="4.8" fill={nightMode ? '#9eb0cc' : '#ece4d3'} className="sv-smoke-2" />
        <circle cx="-2" cy="-18" r="3.4" fill={nightMode ? '#8d9cb5' : '#dfd5c3'} className="sv-smoke-3" />
      </g>

      {/* Warm pulsing savanna fireflies drifting at night */}
      {nightMode && (
        <g>
          {NIGHT_FIREFLIES.map((f, idx) => (
            <g key={idx} transform={`translate(${f.x} ${f.y})`}>
              <circle
                cx="0"
                cy="0"
                r="5.5"
                fill="#ffe57f"
                opacity="0.22"
                className="sv-firefly"
                style={{ animationDelay: f.delay, animationDuration: f.dur }}
              />
              <circle
                cx="0"
                cy="0"
                r="1.7"
                fill="#fff4ad"
                className="sv-firefly"
                style={{ animationDelay: f.delay, animationDuration: f.dur }}
              />
            </g>
          ))}
        </g>
      )}

      {/* Dynamic Multi-Layer Drifting Clouds & Ground-Projected Moving Cloud Shadows */}
      <g filter="url(#sv-cloud-blur)" pointerEvents="none">
        {/* Layer A: Broad high-altitude cloud shadows gliding slowly across plains & river */}
        <g
          className="sv-cloud-shadow-a"
          fill={nightMode ? '#030816' : '#3a3220'}
          opacity={nightMode ? '0.46' : '0.11'}
        >
          <ellipse cx="260" cy="310" rx="215" ry="56" />
          <ellipse cx="340" cy="332" rx="145" ry="42" />
          <ellipse cx="940" cy="485" rx="240" ry="64" />
          <ellipse cx="1030" cy="512" rx="150" ry="44" />
        </g>

        {/* Layer B: Mid-altitude faster cloud shadows sweeping across woodlands & wetlands */}
        <g
          className="sv-cloud-shadow-b"
          fill={nightMode ? '#040a1c' : '#403624'}
          opacity={nightMode ? '0.38' : '0.09'}
        >
          <ellipse cx="620" cy="370" rx="185" ry="48" />
          <ellipse cx="520" cy="635" rx="220" ry="62" />
          <ellipse cx="1220" cy="625" rx="195" ry="52" />
        </g>
      </g>

      {/* Wispy moonlit clouds drifting across the upper sky band (synced with shadow drift) */}
      {nightMode && (
        <g className="sv-cloud-sky-drift" opacity="0.24" fill="#8cb4e6" filter="url(#sv-cloud-blur)">
          <ellipse cx="320" cy="145" rx="135" ry="20" />
          <ellipse cx="1040" cy="138" rx="148" ry="22" />
          <ellipse cx="1165" cy="152" rx="105" ry="16" />
        </g>
      )}
    </svg>
  );
};
