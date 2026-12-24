import React from 'react';
import { useTheme } from '../context/ThemeContext';

/** Four realistic translucent beige masking tape strips on panel corners (Dark Blueprint mode only) */
export const BlueprintTapeCorners: React.FC<{ small?: boolean; className?: string }> = ({
  small = false,
  className = '',
}) => {
  const { isDark } = useTheme();
  if (!isDark) return null;

  const sizeCls = small ? 'w-[30px] h-[10px]' : 'w-[44px] h-[13px]';
  const offset = small ? '-top-1 -left-2' : '-top-1.5 -left-3';
  const offsetTR = small ? '-top-1 -right-2' : '-top-1.5 -right-3';
  const offsetBL = small ? '-bottom-1 -left-2' : '-bottom-1.5 -left-3';
  const offsetBR = small ? '-bottom-1 -right-2' : '-bottom-1.5 -right-3';

  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <span className={`bp-tape ${sizeCls} ${offset} -rotate-[38deg]`} />
      <span className={`bp-tape ${sizeCls} ${offsetTR} rotate-[38deg]`} />
      <span className={`bp-tape ${sizeCls} ${offsetBL} rotate-[38deg]`} />
      <span className={`bp-tape ${sizeCls} ${offsetBR} -rotate-[38deg]`} />
    </div>
  );
};

/** Technical corner crosshair reticle (Dark Blueprint mode only) */
export const BlueprintCrosshair: React.FC<{ className?: string; size?: number }> = ({
  className = 'top-3 right-3',
  size = 28,
}) => {
  const { isDark } = useTheme();
  if (!isDark) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute opacity-65 ${className}`}
    >
      <circle cx="18" cy="18" r="9" stroke="#7FD8FF" strokeWidth="1.2" />
      <circle cx="18" cy="18" r="4" stroke="#5A87A8" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="18" y1="2" x2="18" y2="34" stroke="#7FD8FF" strokeWidth="1" />
      <line x1="2" y1="18" x2="34" y2="18" stroke="#7FD8FF" strokeWidth="1" />
    </svg>
  );
};

/** Subtle drafting compass-arc and coordinate axis doodle (Dark Blueprint mode only) */
export const BlueprintCompassSketch: React.FC<{ className?: string }> = ({
  className = 'bottom-3 left-3',
}) => {
  const { isDark } = useTheme();
  if (!isDark) return null;
  return (
    <svg
      width="68"
      height="58"
      viewBox="0 0 68 58"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute opacity-45 ${className}`}
    >
      <line x1="10" y1="50" x2="62" y2="50" stroke="#7FD8FF" strokeWidth="1" />
      <line x1="10" y1="50" x2="10" y2="6" stroke="#7FD8FF" strokeWidth="1" />
      <path d="M10 18 A32 32 0 0 1 42 50" stroke="#5A87A8" strokeWidth="1" strokeDasharray="3 3" />
      <path d="M10 30 A20 20 0 0 1 30 50" stroke="#7FD8FF" strokeWidth="0.9" />
      <line x1="10" y1="50" x2="40" y2="20" stroke="#5A87A8" strokeWidth="1" strokeDasharray="2 2" />
      <circle cx="28" cy="32" r="2" fill="#7FD8FF" />
      <polyline points="59,47 63,50 59,53" stroke="#7FD8FF" strokeWidth="1" fill="none" />
      <polyline points="7,9 10,5 13,9" stroke="#7FD8FF" strokeWidth="1" fill="none" />
    </svg>
  );
};

/** Subtle hand-inked diagonal pen crosshatch corner accents (Light Sunday Comic mode only) */
export const ComicCornerHatch: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { isDark } = useTheme();
  if (isDark) return null;
  return (
    <svg
      className={`pointer-events-none select-none absolute inset-0 w-full h-full opacity-[0.22] ${className}`}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id="comic-stage-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#1C2129" strokeWidth="0.9" />
        </pattern>
      </defs>
      <polygon points="0,0 56,0 0,56" fill="url(#comic-stage-hatch)" />
      <polygon points="100%,100% calc(100% - 56px),100% 100%,calc(100% - 56px)" fill="url(#comic-stage-hatch)" />
    </svg>
  );
};

/** Reusable SVG Dimension Caliper (|<----->|) for Blueprint Lab spans/windows */
export const DimensionCaliperSvg: React.FC<{
  x1: number;
  x2: number;
  y: number;
  label?: string;
  color?: string;
  tickHeight?: number;
}> = ({ x1, x2, y, label, color = '#7FD8FF', tickHeight = 14 }) => {
  const left = Math.min(x1, x2);
  const right = Math.max(x1, x2);
  const mid = (left + right) / 2;
  if (right - left < 12) return null;

  return (
    <g pointerEvents="none" className="select-none">
      {/* Vertical extension ticks */}
      <line x1={left} y1={y - tickHeight / 2} x2={left} y2={y + tickHeight / 2} stroke={color} strokeWidth={1.2} />
      <line x1={right} y1={y - tickHeight / 2} x2={right} y2={y + tickHeight / 2} stroke={color} strokeWidth={1.2} />
      {/* Horizontal caliper line */}
      <line x1={left + 2} y1={y} x2={right - 2} y2={y} stroke={color} strokeWidth={1.2} />
      {/* Arrowheads */}
      <polyline points={`${left + 6},${y - 3.5} ${left + 1},${y} ${left + 6},${y + 3.5}`} fill="none" stroke={color} strokeWidth={1.2} />
      <polyline points={`${right - 6},${y - 3.5} ${right - 1},${y} ${right - 6},${y + 3.5}`} fill="none" stroke={color} strokeWidth={1.2} />
      {label && (
        <g transform={`translate(${mid}, ${y - 9})`}>
          <rect
            x={-Math.max(18, label.length * 3.8 + 6)}
            y={-8}
            width={Math.max(36, label.length * 7.6 + 12)}
            height={15}
            rx={3}
            fill="#0B172A"
            stroke={color}
            strokeWidth={0.9}
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={9.5}
            fontFamily="JetBrains Mono, monospace"
            fill={color}
          >
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

/** Hand-inked speech bubble (Light) or chalk-cyan blueprint callout box (Dark) for HTML narration */
export const ThemeCalloutBubble: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const { isDark } = useTheme();
  return (
    <div
      className={`relative px-4 py-2 ${
        isDark
          ? 'bg-[#0F2440]/95 border border-[#7FD8FF]/70 rounded-[6px] text-[#EAF4FF] shadow-[0_0_12px_rgba(127,216,255,0.12)]'
          : 'bg-[#FFFDF8] border-2 border-[#1C2129] rounded-[14px_16px_13px_15px] text-[#1C2129] shadow-[2.5px_2.5px_0_#1C2129]'
      } ${className}`}
    >
      <p className="font-hand text-[19px] leading-snug tracking-wide">{text}</p>
    </div>
  );
};
