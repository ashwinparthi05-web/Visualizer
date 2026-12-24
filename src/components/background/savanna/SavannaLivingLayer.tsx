import React, { useEffect, useRef } from 'react';
import {
  GRASS_TUFTS,
  GrassTuft,
  HIPPO_POOL,
  OBSTACLES,
  TRUCK_PATROL_ROUTE,
  WILDLIFE_SPECS,
  WORLD_H,
  WORLD_W,
  WildlifeSpec,
  clampToMap,
  clientToWorld,
  computeAvoidanceForce,
  getDepthScale,
  getElevation,
  getGrassDensity,
  getWaterDepth,
  getZoneName,
  pushOutOfObstacles,
} from './savannaWorld';

export type MapDriveMode = 'follow' | 'patrol' | 'manual';

export interface MapTelemetry {
  zone: string;
  terrain: 'DRY TRAIL' | 'TALL GRASS' | 'FORDING WATER';
  speedKmh: number;
  x: number;
  y: number;
  depthPct: number;
}

export interface MapControlState {
  driveMode: MapDriveMode;
  showTrail: boolean;
  showPhysics: boolean;
  dispatchSignal?: { x: number; y: number; nonce: number } | null;
  honkNonce: number;
  resetNonce: number;
  onTelemetry?: (t: MapTelemetry) => void;
}

interface SavannaLivingLayerProps {
  interactive?: boolean;
  nightMode?: boolean;
  controls?: MapControlState;
}

interface Particle {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  r: number;
  color: string;
  isRing: boolean;
}

interface AnimalState {
  spec: WildlifeSpec;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: number;
  targetX: number;
  targetY: number;
  timer: number;
  wakeTimer: number;
}

interface GrassSpring {
  angle: number;
  vel: number;
  inFront: boolean;
}

const PARTICLE_POOL_SIZE = 30;
const MAX_TRAIL_POINTS = 140;

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'button, a, input, textarea, select, [role="button"], .card, .oop-hero-card, .btn, .pill, header, nav, pre, code, .ib-prop, .cm-wrap, .sv-hud-card'
    )
  );
}

/** Multi-blade watercolor savanna grass clump with sunlit golden tips & seed plumes. */
const GrassClumpGraphic: React.FC<{ t: GrassTuft }> = ({ t }) => {
  const hw = t.w * 0.55;
  return (
    <g>
      <ellipse cx="2" cy="1.8" rx={hw * 1.15} ry="2.8" fill="#3c341d" opacity="0.22" />
      <path
        d={`M${-hw * 0.7} 0 Q${-hw * 1.05} ${-t.h * 0.55} ${-hw * 1.3} ${-t.h * 0.85} M${-hw * 0.15} 0 Q${-hw * 0.25} ${-t.h * 0.65} ${-hw * 0.1} ${-t.h * 0.96} M${hw * 0.45} 0 Q${hw * 0.8} ${-t.h * 0.58} ${hw * 1.15} ${-t.h * 0.84}`}
        fill="none"
        stroke="#4f5f2d"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.72"
      />
      <path
        d={`M${-hw * 0.5} 0 Q${-hw * 0.75} ${-t.h * 0.62} ${-hw * 0.95} ${-t.h * 0.98} M0 0 Q${hw * 0.08} ${-t.h * 0.7} ${hw * 0.18} ${-t.h * 1.1} M${hw * 0.35} 0 Q${hw * 0.65} ${-t.h * 0.64} ${hw * 0.9} ${-t.h * 0.94} M${hw * 0.75} 0 Q${hw * 1.15} ${-t.h * 0.45} ${hw * 1.35} ${-t.h * 0.7}`}
        fill="none"
        stroke={t.tone}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <path
        d={`M${-hw * 0.72} ${-t.h * 0.55} L${-hw * 0.96} ${-t.h * 0.98} M${hw * 0.08} ${-t.h * 0.62} L${hw * 0.18} ${-t.h * 1.1} M${hw * 0.62} ${-t.h * 0.54} L${hw * 0.9} ${-t.h * 0.94}`}
        fill="none"
        stroke={t.tipTone}
        strokeWidth="1.15"
        strokeLinecap="round"
        opacity="0.88"
      />
      {t.seedHead && (
        <g fill="#e5d38e" opacity="0.86">
          <ellipse cx={hw * 0.18} cy={-t.h * 1.12} rx="1.6" ry="3.2" transform={`rotate(8 ${hw * 0.18} ${-t.h * 1.12})`} />
          <ellipse cx={-hw * 0.96} cy={-t.h * 1.0} rx="1.3" ry="2.6" transform={`rotate(-14 ${-hw * 0.96} ${-t.h * 1.0})`} />
        </g>
      )}
    </g>
  );
};

/** Small vertical offset above each species' head for floating night-time zZz letters. */
function getZzzOffset(kind: WildlifeSpec['kind']): { x: number; y: number } {
  switch (kind) {
    case 'giraffe':
      return { x: 10, y: -32 };
    case 'elephant':
      return { x: 14, y: -15 };
    case 'zebra':
      return { x: 11, y: -14 };
    case 'flamingo':
      return { x: 10, y: -16 };
    case 'gazelle':
      return { x: 9, y: -14 };
    case 'hippo':
      return { x: 10, y: -9 };
    case 'warthog':
      return { x: 10, y: -10 };
    case 'croc':
      return { x: 12, y: -6 };
    default:
      return { x: 6, y: -10 };
  }
}

/**
 * 2.5D Volumetric Watercolor Wildlife Models (all 9 species):
 * Built with directional NW-to-SE 3D body gradients, darker far-side legs behind
 * sunlit near-side legs, and contact AO shadows.
 */
const WildlifeModel25D: React.FC<{ kind: WildlifeSpec['kind']; sleeping?: boolean }> = ({
  kind,
  sleeping = false,
}) => {
  switch (kind) {
    case 'elephant':
      return (
        <g className={sleeping ? 'sv-sleep-breathe' : ''}>
          <ellipse cx="6.5" cy="11.5" rx="19.5" ry="4.6" fill="#3a301e" opacity="0.22" />
          <path d="M-7.2 2.4 L-7 10.8 H-3.4 L-3.2 2.6 Z" fill="#5e5a54" />
          <path d="M2.2 2.4 L2.6 10.8 H6.2 L6 2.4 Z" fill="#5e5a54" />
          <path d="M-14.4 -1 Q-17.4 3 -16.8 6.8" fill="none" stroke="#4f4941" strokeWidth="0.9" strokeLinecap="round" />
          <path
            d="M-14.8 2.4 C-15.6 -6.2 -10 -13 -1.4 -11.8 C5.8 -10.8 10.8 -12.2 14.2 -7.4 C15.6 -3.8 14.4 1.8 11.8 3 C4.8 4.4 -9.2 5 -14.8 2.4 Z"
            fill="url(#sv-ele-body)"
          />
          <path d="M-9 -6 Q-7 -2 -8 2.4 M-3 -7.5 Q-2 -2 -3 2.6 M3.5 -6 Q4.2 -2 3.2 2.6" fill="none" stroke="#534e47" strokeWidth="0.5" opacity="0.45" />
          <path d="M-12.4 1.6 L-12.8 11 H-8.4 L-8 2 Z" fill="url(#sv-ele-leg)" />
          <path d="M6.8 1.6 L7 11 H11.2 L11 1.6 Z" fill="url(#sv-ele-leg)" />
          <path
            d="M8.5 -8.8 C11.6 -12.8 17.6 -10.8 18 -4.4 C18.3 0.2 19 5.4 17.4 9.6 C16.2 11.6 13.8 10.6 14.6 7.4 C15.3 4.2 14 1.4 11 1.4 C8.2 1.4 6.2 -4 8.5 -8.8 Z"
            fill="url(#sv-ele-body)"
          />
          <path d="M14.8 0.4 Q20.4 3.2 23.8 -0.6" fill="none" stroke="#c8bc9e" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M14.8 0.1 Q20.4 2.7 23.7 -0.9" fill="none" stroke="#fbf5e4" strokeWidth="1.2" strokeLinecap="round" />
          <g className={sleeping ? '' : 'sv-ear-flap'}>
            <path d="M9.6 -9 C3.4 -10.5 1.2 -3.2 4.8 1.6 C8.4 2.8 11.6 -2.2 9.6 -9 Z" fill="#77726b" />
            <path d="M8.4 -7.8 C4.6 -8.6 3.2 -3.2 5.4 0.4 C7.6 1 9.6 -2.6 8.4 -7.8 Z" fill="#928d85" opacity="0.7" />
          </g>
          {sleeping ? (
            <path d="M12.6 -5.8 Q13.8 -4.8 15 -5.8" fill="none" stroke="#1e1914" strokeWidth="0.9" strokeLinecap="round" />
          ) : (
            <circle cx="13.8" cy="-5.8" r="0.85" fill="#211c17" />
          )}
        </g>
      );

    case 'giraffe':
      return (
        <g className={sleeping ? 'sv-sleep-breathe' : ''}>
          <ellipse cx="5.5" cy="15.2" rx="14.5" ry="3.4" fill="#3a301e" opacity="0.2" />
          <line x1="-2.8" y1="2" x2="-1.6" y2="14.8" stroke="#996b30" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="5.6" y1="0.5" x2="6.4" y2="14.8" stroke="#996b30" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M-9.2 0 Q-12.4 3.4 -11.6 8" fill="none" stroke="#5a3b1f" strokeWidth="0.8" strokeLinecap="round" />
          <path d="M-9.6 1.4 C-9.4 -3.4 -1 -8.2 7 -5.6 C9.8 -4.2 9.2 1.8 4.8 2.6 L-7.4 2.6 Z" fill="url(#sv-gir-body)" />
          <path d="M-6 -2.4 l3 -1.3 l1.4 2.4 l-2.4 1.2 z M-0.8 -3.8 l3 -1.1 l0.8 2.3 l-2.6 1 z M3.8 -2.8 l2.2 -0.8 l0.6 1.8 l-2 0.7 z M-3 0.2 l2.6 -0.8 l0.6 1.6 l-2.4 0.7 z" fill="#7d461a" opacity="0.76" />
          <line x1="-6.8" y1="0.8" x2="-8" y2="15" stroke="#d49e4f" strokeWidth="1.45" strokeLinecap="round" />
          <line x1="2.8" y1="0" x2="3.4" y2="15" stroke="#d49e4f" strokeWidth="1.45" strokeLinecap="round" />
          <g className={sleeping ? '' : 'sv-giraffe-neck'} transform={sleeping ? 'rotate(18 6 -4)' : undefined}>
            <path d="M4.2 -4.2 L9.2 -26 L12.8 -26 L8.4 -3 Z" fill="url(#sv-gir-body)" />
            <line x1="4.4" y1="-6" x2="8.8" y2="-25" stroke="#5b3414" strokeWidth="1.05" strokeDasharray="1.8 1.5" />
            <rect x="7" y="-11.5" width="2.4" height="2.6" rx="0.5" fill="#7d461a" opacity="0.76" />
            <rect x="8" y="-16.5" width="2.2" height="2.5" rx="0.5" fill="#7d461a" opacity="0.76" />
            <path d="M9 -26.4 L17 -25.8 L16 -22.8 L9 -23.6 Z" fill="#e5ba66" />
            <line x1="10.2" y1="-26.8" x2="9.6" y2="-30.6" stroke="#452f1b" strokeWidth="0.8" strokeLinecap="round" />
            <line x1="11.8" y1="-26.8" x2="11.5" y2="-30.6" stroke="#452f1b" strokeWidth="0.8" strokeLinecap="round" />
            {sleeping ? (
              <path d="M12.6 -25 Q13.8 -24.1 15 -25" fill="none" stroke="#1e1914" strokeWidth="0.8" strokeLinecap="round" />
            ) : (
              <circle cx="13.8" cy="-25" r="0.75" fill="#1e1914" />
            )}
          </g>
        </g>
      );

    case 'zebra':
      return (
        <g className={sleeping ? 'sv-sleep-breathe' : ''}>
          <ellipse cx="4.5" cy="10.2" rx="13" ry="3.1" fill="#3a301e" opacity="0.2" />
          <line x1="-3.6" y1="2" x2="-3.4" y2="9.8" stroke="#bab3a6" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="5" y1="2" x2="5.6" y2="9.8" stroke="#bab3a6" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M-9.6 -1 C-9.6 -6.6 1 -8 8.6 -4.4 C10.4 -2.2 9.2 2.4 4.2 2.8 L-7.4 2.6 Z" fill="url(#sv-zeb-body)" />
          <path d="M-6.4 -5.4 L-5 2.2 M-3.6 -6.4 L-2.4 2.3 M-0.8 -6.6 L0 2.4 M2.2 -6.2 L2.6 2.3 M5 -5.2 L5 1.9 M7.2 -3.8 L7 1.1" stroke="#2c2620" strokeWidth="1.15" strokeLinecap="round" />
          <line x1="-6.8" y1="1.2" x2="-7.4" y2="10" stroke="#36302a" strokeWidth="1.35" strokeLinecap="round" />
          <line x1="2.4" y1="1" x2="3" y2="10" stroke="#36302a" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M6.2 -4 L10.6 -11.8 L15.6 -9.6 L14.4 -7.2 L10 -8.2 L9 -1 Z" fill="url(#sv-zeb-body)" />
          <line x1="6.4" y1="-4.5" x2="10.4" y2="-11.4" stroke="#2a241e" strokeWidth="1.5" strokeLinecap="round" />
          {sleeping ? (
            <path d="M11.4 -9.2 Q12.4 -8.4 13.4 -9.2" fill="none" stroke="#181512" strokeWidth="0.75" strokeLinecap="round" />
          ) : (
            <circle cx="12.4" cy="-9.2" r="0.65" fill="#181512" />
          )}
        </g>
      );

    case 'flamingo':
      return (
        <g className={sleeping ? 'sv-sleep-breathe' : ''}>
          <ellipse cx="0" cy="10.2" rx="7.5" ry="2.4" fill="none" stroke="#d8f2f7" strokeWidth="0.9" className="sv-ripple" />
          <ellipse cx="3" cy="10.4" rx="5.5" ry="1.8" fill="#2c4e46" opacity="0.24" />
          <line x1="-1" y1="2" x2="-1.5" y2="10.2" stroke="#c86b72" strokeWidth="1.05" strokeLinecap="round" />
          <line x1="1.6" y1="2" x2="2.5" y2="6.2" stroke="#b25860" strokeWidth="0.95" strokeLinecap="round" />
          <line x1="2.5" y1="6.2" x2="0.4" y2="8.2" stroke="#b25860" strokeWidth="0.9" strokeLinecap="round" />
          <ellipse cx="0" cy="0" rx="6.4" ry="3.9" fill="url(#sv-flm-body)" />
          <path d="M4.5 -1 C8 -4 7 -11 10 -12.5 C12 -13 13 -11.5 11.5 -10.5" fill="none" stroke="#f29aa4" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M11 -11.2 L14.2 -9.8 L12 -8.6 Z" fill="#2d2624" />
        </g>
      );

    case 'warthog':
      return (
        <g className={sleeping ? 'sv-sleep-breathe' : ''}>
          <ellipse cx="3" cy="7.6" rx="9.5" ry="2.8" fill="#3a301e" opacity="0.22" />
          <line x1="-1.5" y1="2" x2="-1.2" y2="7.4" stroke="#4d3d32" strokeWidth="1.35" strokeLinecap="round" />
          <path d="M-8 -1 Q-10 -6 -9 -10" fill="none" stroke="#36281f" strokeWidth="1" strokeLinecap="round" />
          <circle cx="-9" cy="-10.5" r="1.2" fill="#2c2018" />
          <ellipse cx="0" cy="-0.6" rx="8.4" ry="4.5" fill="url(#sv-wth-body)" />
          <line x1="-5" y1="2" x2="-5.4" y2="7.6" stroke="#634f42" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="3" y1="2" x2="3.4" y2="7.6" stroke="#634f42" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M-5 -4.9 L6 -5.1" stroke="#34261c" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="1.5 1.2" />
          <path d="M6 -3.8 L12.8 -1.4 L11.8 2.6 L6 2.2 Z" fill="url(#sv-wth-body)" />
          <path d="M10.5 0.6 Q14.4 -1 14.2 -3.4" fill="none" stroke="#faf2de" strokeWidth="1.35" strokeLinecap="round" />
          {sleeping ? (
            <path d="M8.2 -1.6 Q9.2 -0.8 10.2 -1.6" fill="none" stroke="#1b1511" strokeWidth="0.8" strokeLinecap="round" />
          ) : (
            <circle cx="9.2" cy="-1.6" r="0.8" fill="#1b1511" />
          )}
        </g>
      );

    case 'croc':
      return (
        <g>
          <ellipse cx="0" cy="2.6" rx="20" ry="4.8" fill="#213c3e" opacity="0.32" />
          <ellipse cx="0" cy="1.8" rx="18" ry="4.4" fill="none" stroke="#cfeef6" strokeWidth="0.9" className="sv-ripple" />
          <path d="M-19 1 Q-12 -1.2 -6 0.6 L6 -0.8 Q14 -1.4 18.5 1.2 Q10 3.4 -4 3 Q-12 2.8 -19 1 Z" fill="url(#sv-crc-body)" />
          <path d="M-13 0.2 l2 -1.2 l2 1.2 M-7 0 l2 -1.2 l2 1.2 M-1 -0.2 l2 -1.2 l2 1.2 M5 -0.4 l2 -1.1 l1.8 1" fill="none" stroke="#24301c" strokeWidth="0.8" />
          <circle cx="11.2" cy="-0.8" r="1.15" fill="#d9c66c" />
          <circle cx="15.8" cy="0.3" r="0.7" fill="#1f2818" />
        </g>
      );

    case 'hippo':
      return (
        <g className={sleeping ? 'sv-sleep-breathe' : ''}>
          <ellipse cx="1" cy="4.2" rx="16.5" ry="6.4" fill="#234850" opacity="0.34" />
          <ellipse cx="0" cy="3" rx="17" ry="6.8" fill="none" stroke="#e4f5fa" strokeWidth="1.1" className="sv-ripple" />
          <ellipse cx="0" cy="3" rx="13" ry="5.2" fill="none" stroke="#cceef7" strokeWidth="0.9" className="sv-ripple-b" />
          <path d="M-14.5 3 C-14.5 -3.8 -3 -5.4 5 -2.6 C8.2 -1.6 14.4 -3.2 16.4 3 Z" fill="url(#sv-hip-body)" />
          <ellipse cx="-4" cy="-2.6" rx="5.5" ry="1.3" fill="#c7bccb" opacity="0.48" />
          <circle cx="6.2" cy="-3.6" r="1.4" fill="#77687a" />
          <circle cx="9.2" cy="-3.8" r="1.3" fill="#77687a" />
          <circle cx="13.2" cy="0.2" r="0.95" fill="#2c222e" />
          {sleeping ? (
            <path d="M9.1 -0.8 Q10.2 0 11.3 -0.8" fill="none" stroke="#181512" strokeWidth="0.85" strokeLinecap="round" />
          ) : (
            <circle cx="10.2" cy="-0.8" r="0.85" fill="#181512" />
          )}
          <path d="M-16 3 Q-7 5 1 3 Q9 5 18 3" fill="none" stroke="#d5f2fa" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      );

    case 'gazelle':
      return (
        <g className={sleeping ? 'sv-sleep-breathe' : ''}>
          <ellipse cx="3" cy="9" rx="9" ry="2.6" fill="#3a301e" opacity="0.2" />
          <line x1="-2.2" y1="1.5" x2="-1.8" y2="8.8" stroke="#9e6d36" strokeWidth="1.1" strokeLinecap="round" />
          <ellipse cx="0" cy="-1" rx="7.8" ry="3.9" fill="url(#sv-gaz-body)" />
          <ellipse cx="0" cy="1.4" rx="5.4" ry="1.5" fill="#faf0d8" />
          <line x1="-5" y1="0" x2="4.5" y2="0" stroke="#4f331b" strokeWidth="1.05" opacity="0.68" />
          <line x1="-4.5" y1="1" x2="-5.4" y2="9" stroke="#ba8242" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="2.4" y1="1" x2="3.2" y2="9" stroke="#ba8242" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M5 -2.5 L8 -9.8 L12.2 -8 L8.5 0 Z" fill="url(#sv-gaz-body)" />
          <path d="M8 -9.4 Q6.6 -14.4 4.5 -15.2 M9.4 -9.4 Q8.5 -14.6 6.8 -15.4" fill="none" stroke="#2d2015" strokeWidth="0.95" strokeLinecap="round" />
        </g>
      );

    case 'bird':
    default:
      return (
        <g opacity={sleeping ? 0.25 : 1}>
          <ellipse cx="14" cy="26" rx="7.5" ry="2.2" fill="#2c3a28" opacity="0.18" />
          <g className={sleeping ? '' : 'sv-wing-flap'}>
            <path d="M-10 2 Q-5 -5 0 -0.6 Q5 -5 10 2 Q4.5 -0.8 0 1.4 Q-4.5 -0.8 -10 2 Z" fill="#fbf5e6" stroke="#4d3d2c" strokeWidth="0.45" strokeLinejoin="round" />
          </g>
        </g>
      );
  }
};

/**
 * 60fps 2.5D Living Ecosystem Layer:
 * - True perspective FOV & depth scaling (`getDepthScale(y)`) matching savanna-watercolor-map.jpg:
 *   the expedition Jeep, wildlife, grass tufts, speed, and particles scale smoothly from
 *   far Great Plains (~0.46x) to foreground River Bend Camp (~1.2x).
 * - Hand-inked 2.5D Safari Expedition Jeep with distance-driven spinning wheels, terrain slope
 *   pitch, semi-submerged river crossings, depth-split parting grass, and heading-aimed
 *   volumetric halogen headlights in Night Mode.
 * - Night Mode wildlife settles peacefully to sleep with floating `zZz` (briefly startled if
 *   honked at or illuminated close-up by the Jeep's headlights!).
 */
export const SavannaLivingLayer: React.FC<SavannaLivingLayerProps> = ({
  interactive = true,
  nightMode = false,
  controls,
}) => {
  const controlsRef = useRef<MapControlState | undefined>(controls);
  controlsRef.current = controls;
  const nightModeRef = useRef<boolean>(nightMode);
  nightModeRef.current = nightMode;

  const truckGroupRef = useRef<SVGGElement | null>(null);
  const truckBodyRef = useRef<SVGGElement | null>(null);
  const truckShadowRef = useRef<SVGEllipseElement | null>(null);
  const truckWaterlineRef = useRef<SVGGElement | null>(null);
  const truckWake1Ref = useRef<SVGEllipseElement | null>(null);
  const truckWake2Ref = useRef<SVGEllipseElement | null>(null);
  const truckClipRectRef = useRef<SVGRectElement | null>(null);
  const truckBeamGroupRef = useRef<SVGGElement | null>(null);
  const wheelRearRef = useRef<SVGGElement | null>(null);
  const wheelFrontRef = useRef<SVGGElement | null>(null);
  const comicTagGroupRef = useRef<SVGGElement | null>(null);
  const comicTagTextRef = useRef<SVGTextElement | null>(null);
  const trailPathRef = useRef<SVGPolylineElement | null>(null);
  const dispatchLineRef = useRef<SVGLineElement | null>(null);
  const animalRefs = useRef<Array<SVGGElement | null>>([]);
  const animalZzzRefs = useRef<Array<SVGGElement | null>>([]);
  const backTuftRefs = useRef<Array<SVGGElement | null>>([]);
  const frontTuftRefs = useRef<Array<SVGGElement | null>>([]);
  const particleRefs = useRef<Array<SVGCircleElement | null>>([]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const truck = {
      x: 486,
      y: 742,
      vx: 0,
      vy: 0,
      facing: 1,
      pitch: 0,
      beamPitch: 0,
      wheelAngle: 0,
      submerge: 0,
      bobPhase: 0,
      targetX: 486,
      targetY: 742,
      hoverActive: false,
      lastHoverTs: 0,
      patrolIdx: 0,
      spawnTimer: 0,
      hop: 0,
      wasWet: false,
      tagText: '',
      tagTimer: 0,
      tagCooldown: 0,
      lastDispatchNonce: 0,
      lastHonkNonce: 0,
      lastResetNonce: 0,
      trailTimer: 0,
      telemetryTimer: 0,
    };

    const trailPts: Array<[number, number]> = [];
    const pressedKeys = new Set<string>();
    const grassSprings: GrassSpring[] = GRASS_TUFTS.map((t) => ({
      angle: 0,
      vel: 0,
      inFront: t.y > truck.y + 4,
    }));

    const showTag = (label: string, duration = 1.0, ignoreCooldown = false) => {
      if (!ignoreCooldown && truck.tagCooldown > 0) return;
      truck.tagText = label;
      truck.tagTimer = duration;
      truck.tagCooldown = 1.85;
      if (comicTagTextRef.current) comicTagTextRef.current.textContent = label;
    };

    const animals: AnimalState[] = WILDLIFE_SPECS.map((spec) => ({
      spec,
      x: spec.homeX,
      y: spec.homeY,
      vx: 0,
      vy: 0,
      facing: spec.facing,
      targetX: spec.homeX,
      targetY: spec.homeY,
      timer: spec.phase,
      wakeTimer: 0,
    }));

    const particles: Particle[] = Array.from({ length: PARTICLE_POOL_SIZE }, () => ({
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      r: 3,
      color: '#d9ba86',
      isRing: false,
    }));
    let particleCursor = 0;

    const spawnParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      r: number,
      maxLife: number,
      color: string,
      isRing = false
    ) => {
      const p = particles[particleCursor];
      particleCursor = (particleCursor + 1) % PARTICLE_POOL_SIZE;
      p.active = true;
      p.x = x;
      p.y = y;
      p.vx = vx;
      p.vy = vy;
      p.r = r;
      p.life = 0;
      p.maxLife = maxLife;
      p.color = color;
      p.isRing = isRing;
    };

    const burstAtTruck = (label: string) => {
      truck.hop = 1;
      const dScale = getDepthScale(truck.y);
      const wDepth = getWaterDepth(truck.x, truck.y);
      showTag(wDepth > 0.1 ? 'FORDING' : label, 0.95, true);
      for (let i = 0; i < 6; i += 1) {
        const ang = (Math.PI * 2 * i) / 6;
        spawnParticle(
          truck.x,
          truck.y + 4 * dScale,
          Math.cos(ang) * 28 * dScale,
          Math.sin(ang) * 16 * dScale - 9 * dScale,
          (wDepth > 0.1 ? 3.2 : 3.6) * dScale,
          0.7,
          wDepth > 0.1 ? '#e2f7fc' : '#d6b27c',
          i % 2 === 0
        );
      }
      for (const a of animals) {
        const d = Math.hypot(a.x - truck.x, a.y - truck.y);
        if (d < 175 && a.spec.kind !== 'hippo' && a.spec.kind !== 'bird') {
          const ang = Math.atan2(a.y - truck.y, a.x - truck.x);
          a.vx += Math.cos(ang) * 42;
          a.vy += Math.sin(ang) * 42;
          a.wakeTimer = 3.2; // briefly wakes sleeping animal at night!
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const mode = controlsRef.current?.driveMode ?? 'follow';
      if (mode !== 'follow') return;
      if (isInteractiveTarget(e.target)) return;
      const world = clientToWorld(e.clientX, e.clientY, window.innerWidth || 1, window.innerHeight || 1);
      const safe = clampToMap(world.x, world.y, 48);
      truck.targetX = safe.x;
      truck.targetY = safe.y;
      truck.hoverActive = true;
      truck.lastHoverTs = performance.now();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      if (isInteractiveTarget(e.target)) return;
      const world = clientToWorld(e.clientX, e.clientY, window.innerWidth || 1, window.innerHeight || 1);
      const safe = clampToMap(world.x, world.y, 48);
      const mode = controlsRef.current?.driveMode ?? 'follow';
      if (mode === 'follow' || mode === 'patrol') {
        truck.targetX = safe.x;
        truck.targetY = safe.y;
        truck.hoverActive = true;
        truck.lastHoverTs = performance.now();
      }
      burstAtTruck('HONK');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (controlsRef.current?.driveMode !== 'manual') return;
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        pressedKeys.add(k);
        e.preventDefault();
      } else if (k === ' ') {
        burstAtTruck('HONK');
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      pressedKeys.delete(e.key.toLowerCase());
    };

    if (interactive) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('keyup', onKeyUp);
    }

    let rafId = 0;
    let prev = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      const tSec = now / 1000;
      const ctrl = controlsRef.current;
      const isNight = nightModeRef.current;
      const activeMode: MapDriveMode = ctrl?.driveMode ?? 'follow';

      if (ctrl?.dispatchSignal && ctrl.dispatchSignal.nonce !== truck.lastDispatchNonce) {
        truck.lastDispatchNonce = ctrl.dispatchSignal.nonce;
        truck.targetX = ctrl.dispatchSignal.x;
        truck.targetY = ctrl.dispatchSignal.y;
        truck.hoverActive = true;
        truck.lastHoverTs = now + 8000;
        showTag('EN ROUTE', 0.9, true);
      }
      if (ctrl && ctrl.honkNonce !== truck.lastHonkNonce) {
        truck.lastHonkNonce = ctrl.honkNonce;
        if (ctrl.honkNonce > 0) burstAtTruck('HONK');
      }
      if (ctrl && ctrl.resetNonce !== truck.lastResetNonce) {
        truck.lastResetNonce = ctrl.resetNonce;
        if (ctrl.resetNonce > 0) {
          truck.x = 486;
          truck.y = 742;
          truck.vx = 0;
          truck.vy = 0;
          truck.targetX = 486;
          truck.targetY = 742;
          trailPts.length = 0;
          showTag('BASE HQ', 0.95, true);
        }
      }

      if (truck.tagTimer > 0) truck.tagTimer = Math.max(0, truck.tagTimer - dt);
      if (truck.tagCooldown > 0) truck.tagCooldown = Math.max(0, truck.tagCooldown - dt);

      const depthScale = getDepthScale(truck.y);
      const waterDepth = getWaterDepth(truck.x, truck.y);
      const grassDensity = getGrassDensity(truck.x, truck.y);
      truck.submerge += (waterDepth - truck.submerge) * Math.min(1, dt * 6);

      const isWet = waterDepth > 0.22;
      if (isWet && !truck.wasWet) showTag('FORDING', 0.9);
      truck.wasWet = isWet;

      // Perspective-scaled speed: slower in distant plains, crisp in foreground!
      const baseMaxSpeed = activeMode === 'manual' ? 196 : activeMode === 'follow' && truck.hoverActive ? 186 : 68;
      const terrainFactor = waterDepth > 0.08 ? 0.56 : grassDensity > 0.18 ? 0.78 : 1;
      const fovSpeedFactor = 0.45 + depthScale * 0.62;
      const maxSpeed = baseMaxSpeed * terrainFactor * fovSpeedFactor;
      const truckRadius = 19 * depthScale;

      let ax = 0;
      let ay = 0;

      if (activeMode === 'manual') {
        let kx = 0;
        let ky = 0;
        if (pressedKeys.has('a') || pressedKeys.has('arrowleft')) kx -= 1;
        if (pressedKeys.has('d') || pressedKeys.has('arrowright')) kx += 1;
        if (pressedKeys.has('w') || pressedKeys.has('arrowup')) ky -= 0.76; // oblique ground foreshortening
        if (pressedKeys.has('s') || pressedKeys.has('arrowdown')) ky += 0.76;
        const km = Math.hypot(kx, ky);
        if (km > 0) {
          ax = ((kx / km) * maxSpeed - truck.vx) * 6.5;
          ay = ((ky / km) * maxSpeed - truck.vy) * 6.5;
          const avoid = computeAvoidanceForce(truck.x, truck.y, kx, ky, truckRadius);
          ax += avoid.x * 165;
          ay += avoid.y * 165;
        } else {
          ax = -truck.vx * 6;
          ay = -truck.vy * 6;
        }
        truck.targetX = truck.x;
        truck.targetY = truck.y;
      } else {
        if (activeMode === 'patrol' || !interactive || (truck.hoverActive && now - truck.lastHoverTs > 4800)) {
          truck.hoverActive = false;
        }
        if (!truck.hoverActive) {
          const wp = TRUCK_PATROL_ROUTE[truck.patrolIdx];
          truck.targetX = wp.x;
          truck.targetY = wp.y;
          if (Math.hypot(wp.x - truck.x, wp.y - truck.y) < 34 * Math.max(0.75, depthScale)) {
            truck.patrolIdx = (truck.patrolIdx + 1) % TRUCK_PATROL_ROUTE.length;
          }
        }
        const dx = truck.targetX - truck.x;
        const dy = truck.targetY - truck.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 14 * depthScale) {
          const desireStrength = Math.min(1, dist / (58 * depthScale)) * maxSpeed;
          // Slightly foreshorten vertical speed to match the 3/4 oblique camera angle
          ax = ((dx / dist) * desireStrength - truck.vx) * 5.2;
          ay = ((dy / dist) * desireStrength * 0.84 - truck.vy) * 5.2;
          const avoid = computeAvoidanceForce(truck.x, truck.y, dx, dy, truckRadius);
          ax += avoid.x * 230;
          ay += avoid.y * 230;
        } else {
          ax = -truck.vx * 6;
          ay = -truck.vy * 6;
        }
      }

      truck.vx += ax * dt;
      truck.vy += ay * dt;
      const spd = Math.hypot(truck.vx, truck.vy);
      if (spd > maxSpeed) {
        truck.vx = (truck.vx / spd) * maxSpeed;
        truck.vy = (truck.vy / spd) * maxSpeed;
      }

      const resolved = pushOutOfObstacles(truck.x + truck.vx * dt, truck.y + truck.vy * dt, truckRadius);
      truck.x = resolved.x;
      truck.y = resolved.y;

      const nextDepthScale = getDepthScale(truck.y);
      if (Math.abs(truck.vx) > 5) truck.facing = truck.vx >= 0 ? 1 : -1;

      // Distance-driven tire rotation (stops cleanly when parked, spins faster at high speed!)
      if (spd > 1.5) {
        truck.wheelAngle = (truck.wheelAngle + (spd / Math.max(0.45, nextDepthScale)) * dt * 6.2) % 360;
      }

      // Combine terrain slope elevation gradient + oblique driving climb/descent pitch
      const elevAhead = getElevation(truck.x + truck.facing * 18, truck.y);
      const elevBehind = getElevation(truck.x - truck.facing * 18, truck.y);
      const slopeTilt = -(elevAhead - elevBehind) * 44;
      const movePitch = (truck.vy / Math.max(36, maxSpeed)) * 11 * truck.facing;
      const targetPitch = Math.max(-16, Math.min(16, movePitch + slopeTilt));
      truck.pitch += (targetPitch - truck.pitch) * Math.min(1, dt * 8);

      // Smoothly aim the headlight beam along the Jeep's true 2D travel heading
      const targetBeamPitch =
        spd > 6
          ? Math.max(-34, Math.min(34, (Math.atan2(truck.vy, Math.abs(truck.vx) + 18) * 180) / Math.PI))
          : 0;
      truck.beamPitch += (targetBeamPitch - truck.beamPitch) * Math.min(1, dt * 6.5);

      truck.hop = Math.max(0, truck.hop - dt * 3.8);
      truck.bobPhase += dt * (spd > 8 ? 8.5 + (spd / Math.max(0.5, nextDepthScale)) * 0.08 : 1.8);

      if (ctrl?.showTrail) {
        truck.trailTimer += dt;
        if (truck.trailTimer > 0.14 && spd > 9) {
          truck.trailTimer = 0;
          trailPts.push([Math.round(truck.x), Math.round(truck.y + 8 * nextDepthScale)]);
          if (trailPts.length > MAX_TRAIL_POINTS) trailPts.shift();
          if (trailPathRef.current) {
            trailPathRef.current.setAttribute('points', trailPts.map(([px, py]) => `${px},${py}`).join(' '));
            trailPathRef.current.setAttribute('opacity', isNight ? '0.52' : '0.68');
          }
        }
      } else if (trailPathRef.current) {
        trailPathRef.current.setAttribute('opacity', '0');
      }

      if (dispatchLineRef.current) {
        const dGoal = Math.hypot(truck.targetX - truck.x, truck.targetY - truck.y);
        if (ctrl?.showTrail && activeMode !== 'manual' && dGoal > 30 * nextDepthScale) {
          dispatchLineRef.current.setAttribute('x1', truck.x.toFixed(1));
          dispatchLineRef.current.setAttribute('y1', (truck.y + 8 * nextDepthScale).toFixed(1));
          dispatchLineRef.current.setAttribute('x2', truck.targetX.toFixed(1));
          dispatchLineRef.current.setAttribute('y2', truck.targetY.toFixed(1));
          dispatchLineRef.current.setAttribute('opacity', isNight ? '0.42' : '0.48');
        } else {
          dispatchLineRef.current.setAttribute('opacity', '0');
        }
      }

      if (ctrl?.onTelemetry) {
        truck.telemetryTimer += dt;
        if (truck.telemetryTimer >= 0.16) {
          truck.telemetryTimer = 0;
          // Report depth-normalized ground speed in km/h
          const normSpd = spd / Math.max(0.45, fovSpeedFactor);
          ctrl.onTelemetry({
            zone: getZoneName(truck.x, truck.y, waterDepth),
            terrain: waterDepth > 0.08 ? 'FORDING WATER' : grassDensity > 0.18 ? 'TALL GRASS' : 'DRY TRAIL',
            speedKmh: Math.round(normSpd * 0.24),
            x: Math.round(truck.x),
            y: Math.round(truck.y),
            depthPct: Math.round(truck.submerge * 100),
          });
        }
      }

      // Depth-scaled dust / golden grass flecks / turquoise water splashes
      truck.spawnTimer += dt;
      const spawnInterval = waterDepth > 0.08 ? 0.08 : grassDensity > 0.18 ? 0.095 : spd > 14 ? 0.13 : 0.9;
      if (truck.spawnTimer >= spawnInterval && (spd > 10 || waterDepth > 0.08)) {
        truck.spawnTimer = 0;
        const backX = truck.x - truck.facing * 23 * nextDepthScale;
        const backY = truck.y + 8 * nextDepthScale;
        if (waterDepth > 0.08) {
          spawnParticle(
            truck.x + (Math.random() - 0.5) * 18 * nextDepthScale,
            truck.y + 6 * nextDepthScale,
            -truck.vx * 0.25 + (Math.random() - 0.5) * 16 * nextDepthScale,
            (-12 - Math.random() * 14) * nextDepthScale,
            (2.8 + Math.random() * 2.2) * nextDepthScale,
            0.72,
            isNight ? '#a7d7f5' : Math.random() > 0.4 ? '#e6f9ff' : '#8ed6e8',
            Math.random() > 0.52
          );
        } else if (grassDensity > 0.18) {
          spawnParticle(
            truck.x + (Math.random() - 0.5) * 20 * nextDepthScale,
            truck.y + 4 * nextDepthScale,
            -truck.vx * 0.22 + (Math.random() - 0.5) * 24 * nextDepthScale,
            (-14 - Math.random() * 16) * nextDepthScale,
            (1.8 + Math.random() * 1.9) * nextDepthScale,
            0.65,
            isNight ? '#82996a' : Math.random() > 0.45 ? '#dcc872' : '#7b9446',
            false
          );
        } else if (spd > 14) {
          spawnParticle(
            backX + (Math.random() - 0.5) * 8 * nextDepthScale,
            backY,
            -truck.vx * 0.16 + (Math.random() - 0.5) * 12 * nextDepthScale,
            (-6 - Math.random() * 9) * nextDepthScale,
            (2.8 + Math.random() * 3.0) * nextDepthScale,
            0.74,
            isNight ? '#6d7b91' : '#d9ba86',
            false
          );
        }
      }

      const bobY =
        (spd > 8 ? Math.sin(truck.bobPhase) * 1.45 : Math.sin(truck.bobPhase) * 0.3) -
        Math.sin(truck.hop * Math.PI) * 8.5;
      const sinkY = truck.submerge * 7.8 * nextDepthScale;

      if (truckGroupRef.current) {
        truckGroupRef.current.setAttribute(
          'transform',
          `translate(${truck.x.toFixed(1)} ${(truck.y + sinkY).toFixed(1)}) scale(${nextDepthScale.toFixed(3)})`
        );
      }
      if (truckBodyRef.current) {
        truckBodyRef.current.setAttribute(
          'transform',
          `translate(0 ${bobY.toFixed(1)}) scale(${truck.facing} 1) rotate(${truck.pitch.toFixed(1)})`
        );
      }
      if (wheelRearRef.current) {
        wheelRearRef.current.setAttribute('transform', `rotate(${truck.wheelAngle.toFixed(1)})`);
      }
      if (wheelFrontRef.current) {
        wheelFrontRef.current.setAttribute('transform', `rotate(${truck.wheelAngle.toFixed(1)})`);
      }
      if (truckClipRectRef.current) {
        truckClipRectRef.current.setAttribute('height', (52 - truck.submerge * 16).toFixed(1));
      }
      if (truckShadowRef.current) {
        truckShadowRef.current.setAttribute('opacity', ((isNight ? 0.44 : 0.28) * (1 - truck.submerge * 0.9)).toFixed(2));
      }
      if (truckWaterlineRef.current) {
        truckWaterlineRef.current.setAttribute('opacity', Math.min(1, truck.submerge * 2.1).toFixed(2));
        truckWaterlineRef.current.setAttribute('transform', `translate(0 ${(9 - truck.submerge * 7).toFixed(1)})`);
      }
      if (truckWake1Ref.current && truckWake2Ref.current) {
        const wakeAlpha = truck.submerge > 0.08 ? Math.min(0.75, truck.submerge * 1.55) : 0;
        const p1 = (tSec * 2.2) % 1;
        const p2 = (tSec * 2.2 + 0.5) % 1;
        truckWake1Ref.current.setAttribute('opacity', (wakeAlpha * (1 - p1)).toFixed(2));
        truckWake1Ref.current.setAttribute('rx', (19 + p1 * 27).toFixed(1));
        truckWake1Ref.current.setAttribute('ry', (6.5 + p1 * 9.5).toFixed(1));
        truckWake2Ref.current.setAttribute('opacity', (wakeAlpha * (1 - p2)).toFixed(2));
        truckWake2Ref.current.setAttribute('rx', (17 + p2 * 27).toFixed(1));
        truckWake2Ref.current.setAttribute('ry', (5.5 + p2 * 9.5).toFixed(1));
      }
      if (truckBeamGroupRef.current) {
        const beamOpacity = isNight ? 1 : activeMode === 'manual' || truck.hoverActive ? 0.16 : 0.05;
        truckBeamGroupRef.current.setAttribute('opacity', beamOpacity.toFixed(2));
        truckBeamGroupRef.current.setAttribute(
          'transform',
          `scale(${truck.facing} 1) translate(25 -1) rotate(${(truck.beamPitch - truck.pitch * 0.4).toFixed(1)})`
        );
      }
      if (comicTagGroupRef.current) {
        const alpha = truck.tagTimer > 0 ? Math.min(1, truck.tagTimer * 3.5) : 0;
        const lift = -35 - (1 - Math.min(1, truck.tagTimer)) * 8;
        comicTagGroupRef.current.setAttribute('opacity', alpha.toFixed(2));
        comicTagGroupRef.current.setAttribute('transform', `translate(0 ${lift.toFixed(1)})`);
      }

      // Spring-physics depth-split grass: scales by FOV depth & parts cleanly around Jeep!
      const grassInteractR = 68 * nextDepthScale;
      for (let i = 0; i < GRASS_TUFTS.length; i += 1) {
        const tuft = GRASS_TUFTS[i];
        const sp = grassSprings[i];
        const backEl = backTuftRefs.current[i];
        const frontEl = frontTuftRefs.current[i];
        const tuftDepth = getDepthScale(tuft.y) * 0.94;

        const shouldBeFront = tuft.y > truck.y + 4 * nextDepthScale;
        if (shouldBeFront !== sp.inFront) {
          sp.inFront = shouldBeFront;
          if (backEl) backEl.setAttribute('display', shouldBeFront ? 'none' : '');
          if (frontEl) frontEl.setAttribute('display', shouldBeFront ? '' : 'none');
        }

        const breeze = Math.sin(tSec * 1.9 + tuft.phase) * 4.2;
        const tdx = tuft.x - truck.x;
        const tdy = tuft.y - (truck.y + 4 * nextDepthScale);
        const td = Math.hypot(tdx, tdy);

        let targetAngle = breeze;
        let squashY = 1;
        if (td < grassInteractR) {
          const proximity = 1 - td / grassInteractR;
          const side = tdx >= 0 ? 1 : -1;
          const rustle = Math.sin(tSec * 22 + tuft.phase) * (spd > 12 ? 8 * proximity : 1.5);
          targetAngle = breeze + side * proximity * 52 + rustle;
          squashY = 1 - proximity * 0.16;
          if (spd > 12 && td < grassInteractR * 0.65) {
            sp.vel += side * proximity * spd * 0.42 * dt;
          }
        }

        const accel = (targetAngle - sp.angle) * 34 - sp.vel * 5.8;
        sp.vel += accel * dt;
        sp.angle += sp.vel * dt;

        const activeEl = sp.inFront ? frontEl : backEl;
        if (activeEl) {
          activeEl.setAttribute(
            'transform',
            `translate(${tuft.x} ${tuft.y}) rotate(${sp.angle.toFixed(1)}) scale(${tuftDepth.toFixed(2)} ${(tuftDepth * squashY).toFixed(2)})`
          );
        }
      }

      // 2.5D Wildlife ecosystem — sleeps peacefully with floating zZz in Night Mode!
      for (let i = 0; i < animals.length; i += 1) {
        const a = animals[i];
        const el = animalRefs.current[i];
        const zzzEl = animalZzzRefs.current[i];
        if (!el) continue;
        a.timer += dt;
        if (a.wakeTimer > 0) a.wakeTimer = Math.max(0, a.wakeTimer - dt);

        const aDepth = 0.56 + getDepthScale(a.y) * 0.52;
        const finalScale = a.spec.scale * aDepth;

        // If Jeep drives very close at night with bright headlights, briefly wake animal
        const truckDist = Math.hypot(a.x - truck.x, a.y - truck.y);
        if (isNight && truckDist < 85 && spd > 18 && a.spec.kind !== 'bird') {
          a.wakeTimer = Math.max(a.wakeTimer, 2.2);
        }

        const isSleepingNow = isNight && a.wakeTimer <= 0 && a.spec.kind !== 'croc';

        if (a.spec.kind === 'bird') {
          if (isSleepingNow) {
            // Birds roost quietly at night
            a.x += (a.spec.homeX - a.x) * Math.min(1, dt * 1.5);
            a.y += (a.spec.homeY - a.y) * Math.min(1, dt * 1.5);
            el.setAttribute(
              'transform',
              `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) scale(${(a.facing * finalScale * 0.72).toFixed(2)} ${(finalScale * 0.72).toFixed(2)})`
            );
            if (zzzEl) zzzEl.setAttribute('opacity', '0');
            continue;
          }
          const ang = tSec * (0.5 + (i % 3) * 0.11) + a.spec.phase;
          const nx = a.spec.homeX + Math.cos(ang) * a.spec.patrolR;
          const ny = a.spec.homeY + Math.sin(ang * 2) * (a.spec.patrolR * 0.36);
          const fleeing = truckDist < 110;
          a.facing = nx >= a.x ? 1 : -1;
          a.x = nx;
          a.y = ny - (fleeing ? 15 : 0);
          el.setAttribute(
            'transform',
            `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) scale(${(a.facing * finalScale).toFixed(2)} ${finalScale.toFixed(2)})`
          );
          if (zzzEl) zzzEl.setAttribute('opacity', '0');
          continue;
        }

        if (isSleepingNow) {
          // Smoothly come to a peaceful rest & display floating zZz!
          a.vx *= Math.max(0, 1 - dt * 5);
          a.vy *= Math.max(0, 1 - dt * 5);
          a.x += a.vx * dt;
          a.y += a.vy * dt;
          el.setAttribute(
            'transform',
            `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) scale(${(a.facing * finalScale).toFixed(2)} ${finalScale.toFixed(2)})`
          );
          if (zzzEl) {
            const zOff = getZzzOffset(a.spec.kind);
            zzzEl.setAttribute(
              'transform',
              `translate(${(a.x + zOff.x * a.facing * finalScale).toFixed(1)} ${(a.y + zOff.y * finalScale).toFixed(1)}) scale(${Math.max(0.68, finalScale * 0.9).toFixed(2)})`
            );
            zzzEl.setAttribute('opacity', '1');
          }
          continue;
        }

        if (zzzEl) zzzEl.setAttribute('opacity', '0');

        if (a.timer > 3.6 + (i % 3) * 1.4 || Math.hypot(a.targetX - a.x, a.targetY - a.y) < 12) {
          a.timer = 0;
          const ang = Math.random() * Math.PI * 2;
          const rad = Math.random() * a.spec.patrolR;
          if (a.spec.kind === 'hippo') {
            a.targetX = HIPPO_POOL.cx + Math.cos(ang) * Math.min(rad + 18, HIPPO_POOL.rx - 28);
            a.targetY = HIPPO_POOL.cy + Math.sin(ang) * Math.min(rad + 10, HIPPO_POOL.ry - 26);
          } else if (a.spec.kind === 'croc' || a.spec.kind === 'flamingo') {
            a.targetX = a.spec.homeX + Math.cos(ang) * (rad * 0.72);
            a.targetY = a.spec.homeY + Math.sin(ang) * (rad * 0.55);
          } else {
            const p = clampToMap(a.spec.homeX + Math.cos(ang) * rad, a.spec.homeY + Math.sin(ang) * rad, 70);
            a.targetX = p.x;
            a.targetY = p.y;
          }
        }

        const adx = a.targetX - a.x;
        const ady = a.targetY - a.y;
        const ad = Math.hypot(adx, ady) || 1;
        let desiredVx = (adx / ad) * a.spec.speed * aDepth;
        let desiredVy = (ady / ad) * a.spec.speed * aDepth * 0.85;

        if (a.spec.kind !== 'hippo' && a.spec.kind !== 'croc' && a.spec.kind !== 'flamingo') {
          const avoid = computeAvoidanceForce(
            a.x,
            a.y,
            adx,
            ady,
            14 * aDepth,
            truckDist < 120 ? { x: truck.x, y: truck.y, r: 54 * nextDepthScale } : null
          );
          desiredVx += avoid.x * (a.spec.speed * 1.85);
          desiredVy += avoid.y * (a.spec.speed * 1.85);
        }

        a.vx += (desiredVx - a.vx) * Math.min(1, dt * 3.5);
        a.vy += (desiredVy - a.vy) * Math.min(1, dt * 3.5);
        a.x += a.vx * dt;
        a.y += a.vy * dt;

        if (a.spec.kind !== 'hippo' && a.spec.kind !== 'croc' && a.spec.kind !== 'flamingo') {
          const fixed = pushOutOfObstacles(a.x, a.y, 14 * aDepth);
          a.x = fixed.x;
          a.y = fixed.y;
        }
        if (Math.abs(a.vx) > 2.0) a.facing = a.vx >= 0 ? 1 : -1;

        const hopOffset =
          a.spec.kind === 'gazelle' && Math.hypot(a.vx, a.vy) > 10
            ? Math.abs(Math.sin(tSec * 7 + a.spec.phase)) * -5 * aDepth
            : Math.sin(tSec * 2 + a.spec.phase) * 0.65;

        el.setAttribute(
          'transform',
          `translate(${a.x.toFixed(1)} ${(a.y + hopOffset).toFixed(1)}) scale(${(a.facing * finalScale).toFixed(2)} ${finalScale.toFixed(2)})`
        );
      }

      for (let i = 0; i < PARTICLE_POOL_SIZE; i += 1) {
        const p = particles[i];
        const el = particleRefs.current[i];
        if (!el) continue;
        if (!p.active) {
          el.setAttribute('opacity', '0');
          continue;
        }
        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          el.setAttribute('opacity', '0');
          continue;
        }
        const frac = p.life / p.maxLife;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.isRing) {
          el.setAttribute('cx', p.x.toFixed(1));
          el.setAttribute('cy', p.y.toFixed(1));
          el.setAttribute('r', (p.r + frac * 14).toFixed(1));
          el.setAttribute('fill', 'none');
          el.setAttribute('stroke', p.color);
          el.setAttribute('stroke-width', '1.3');
          el.setAttribute('opacity', (0.65 * (1 - frac)).toFixed(2));
        } else {
          el.setAttribute('cx', p.x.toFixed(1));
          el.setAttribute('cy', p.y.toFixed(1));
          el.setAttribute('r', (p.r * (0.8 + frac * 0.7)).toFixed(1));
          el.setAttribute('fill', p.color);
          el.setAttribute('stroke', 'none');
          el.setAttribute('opacity', (0.64 * (1 - frac)).toFixed(2));
        }
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      if (interactive) {
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('keyup', onKeyUp);
      }
    };
  }, [interactive]);

  return (
    <svg
      viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id="sv-truck-waterline">
          <rect ref={truckClipRectRef} x="-46" y="-38" width="92" height="54" />
        </clipPath>

        {/* Volumetric Night Headlight Beam Gradients */}
        <linearGradient id="sv-headlight-outer" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#fff7c2" stopOpacity="0.88" />
          <stop offset="32%" stopColor="#ffe58a" stopOpacity="0.44" />
          <stop offset="72%" stopColor="#ffd36b" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#ffd36b" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sv-headlight-core" x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.96" />
          <stop offset="45%" stopColor="#fff3b0" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#ffe184" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="sv-headlight-ground" cx="30%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#fff2b0" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#ffd978" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffd978" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="sv-taillight-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff5442" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#ff3b28" stopOpacity="0" />
        </radialGradient>

        {/* 2.5D Volumetric Wildlife & Safari Jeep Gradients */}
        <linearGradient id="sv-ele-body" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#bab6ae" />
          <stop offset="48%" stopColor="#949089" />
          <stop offset="100%" stopColor="#65615b" />
        </linearGradient>
        <linearGradient id="sv-ele-leg" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0%" stopColor="#9c9790" />
          <stop offset="100%" stopColor="#6c6862" />
        </linearGradient>
        <linearGradient id="sv-gir-body" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#f0ca78" />
          <stop offset="55%" stopColor="#dba952" />
          <stop offset="100%" stopColor="#a8752e" />
        </linearGradient>
        <linearGradient id="sv-zeb-body" x1="0.2" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#fdfaf0" />
          <stop offset="65%" stopColor="#eae4d6" />
          <stop offset="100%" stopColor="#b8b2a6" />
        </linearGradient>
        <linearGradient id="sv-hip-body" x1="0.2" y1="0" x2="0.7" y2="1">
          <stop offset="0%" stopColor="#9c8f9e" />
          <stop offset="55%" stopColor="#77697a" />
          <stop offset="100%" stopColor="#4f4352" />
        </linearGradient>
        <linearGradient id="sv-gaz-body" x1="0.2" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#e5b470" />
          <stop offset="60%" stopColor="#cc924c" />
          <stop offset="100%" stopColor="#96632d" />
        </linearGradient>
        <linearGradient id="sv-flm-body" x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#fcb8bf" />
          <stop offset="60%" stopColor="#ec8e99" />
          <stop offset="100%" stopColor="#ba5d68" />
        </linearGradient>
        <linearGradient id="sv-wth-body" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#9c816d" />
          <stop offset="60%" stopColor="#755c4b" />
          <stop offset="100%" stopColor="#4e3b2e" />
        </linearGradient>
        <linearGradient id="sv-crc-body" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#6c8056" />
          <stop offset="60%" stopColor="#4c5e3e" />
          <stop offset="100%" stopColor="#313f28" />
        </linearGradient>
        <linearGradient id="sv-jeep-body" x1="0.1" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#8ba46f" />
          <stop offset="48%" stopColor="#637b4b" />
          <stop offset="100%" stopColor="#3f5230" />
        </linearGradient>
        <linearGradient id="sv-jeep-hood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9cb57f" />
          <stop offset="100%" stopColor="#698150" />
        </linearGradient>
        <linearGradient id="sv-jeep-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f5ecd4" />
          <stop offset="100%" stopColor="#d1c19b" />
        </linearGradient>
        <linearGradient id="sv-jeep-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={nightMode ? '#ffd88a' : '#d8ecf5'} />
          <stop offset="100%" stopColor={nightMode ? '#8a6838' : '#8fb5c7'} />
        </linearGradient>
      </defs>

      {controls?.showPhysics && (
        <g opacity="0.62">
          {Array.from({ length: 13 }).map((_, i) => (
            <line
              key={`vx-${i}`}
              x1={(i + 1) * 100}
              y1="24"
              x2={(i + 1) * 100}
              y2={WORLD_H - 24}
              stroke={nightMode ? '#7fb4e8' : '#5a452d'}
              strokeWidth="0.65"
              strokeDasharray="3 6"
            />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line
              key={`hy-${i}`}
              x1="26"
              y1={(i + 1) * 100}
              x2={WORLD_W - 26}
              y2={(i + 1) * 100}
              stroke={nightMode ? '#7fb4e8' : '#5a452d'}
              strokeWidth="0.65"
              strokeDasharray="3 6"
            />
          ))}
          {OBSTACLES.map((obs) => (
            <g key={obs.id}>
              <circle
                cx={obs.x}
                cy={obs.y}
                r={obs.r}
                fill={nightMode ? 'rgba(127, 198, 255, 0.14)' : 'rgba(180, 72, 46, 0.16)'}
                stroke={nightMode ? '#7fc6ff' : '#9c3824'}
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />
              <circle cx={obs.x} cy={obs.y} r="2.2" fill={nightMode ? '#7fc6ff' : '#9c3824'} />
            </g>
          ))}
        </g>
      )}

      <polyline
        ref={trailPathRef}
        points=""
        fill="none"
        stroke={nightMode ? '#9cc8f5' : '#6f4e2a'}
        strokeWidth="2"
        strokeDasharray="6 5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0"
      />
      <line
        ref={dispatchLineRef}
        x1="0"
        y1="0"
        x2="0"
        y2="0"
        stroke={nightMode ? '#cfe6ff' : '#362415'}
        strokeWidth="1.2"
        strokeDasharray="5 5"
        opacity="0"
      />

      {/* BACK GRASS LAYER (clumps with y <= truck.y + 4 render BEHIND the Jeep) */}
      <g style={nightMode ? { filter: 'brightness(0.58) saturate(0.72) hue-rotate(-14deg)' } : undefined}>
        {GRASS_TUFTS.map((t, idx) => (
          <g
            key={`bg-${idx}`}
            ref={(el) => {
              backTuftRefs.current[idx] = el;
            }}
            transform={`translate(${t.x} ${t.y})`}
            display={t.y > 746 ? 'none' : ''}
          >
            <GrassClumpGraphic t={t} />
          </g>
        ))}
      </g>

      {/* Dust, golden pollen flecks & water splash particles */}
      <g>
        {Array.from({ length: PARTICLE_POOL_SIZE }).map((_, idx) => (
          <circle
            key={idx}
            ref={(el) => {
              particleRefs.current[idx] = el;
            }}
            cx="0"
            cy="0"
            r="3"
            opacity="0"
          />
        ))}
      </g>

      {/* 2.5D Volumetric Wildlife Ecosystem (sleeps peacefully in Night Mode!) */}
      <g style={nightMode ? { filter: 'brightness(0.66) saturate(0.76) hue-rotate(-12deg)' } : undefined}>
        {WILDLIFE_SPECS.map((spec, idx) => (
          <g
            key={spec.id}
            ref={(el) => {
              animalRefs.current[idx] = el;
            }}
            transform={`translate(${spec.homeX} ${spec.homeY}) scale(${spec.facing * spec.scale} ${spec.scale})`}
          >
            <WildlifeModel25D kind={spec.kind} sleeping={nightMode && spec.kind !== 'croc'} />
          </g>
        ))}
      </g>

      {/* Floating Moonlit `zZz` Sleep Letters above each resting animal at Night */}
      <g>
        {WILDLIFE_SPECS.map((spec, idx) => (
          <g
            key={`zzz-${spec.id}`}
            ref={(el) => {
              animalZzzRefs.current[idx] = el;
            }}
            opacity="0"
            fontFamily="Georgia, serif"
            fontStyle="italic"
            fontWeight="700"
            fill="#e4f0ff"
            stroke="#0d1b36"
            strokeWidth="0.45"
          >
            <text
              x="0"
              y="0"
              fontSize="7"
              className="sv-zzz-1"
              style={{ animationDelay: `${(idx * 0.37) % 2.4}s` }}
            >
              z
            </text>
            <text
              x="4.5"
              y="-4"
              fontSize="8.8"
              className="sv-zzz-2"
              style={{ animationDelay: `${((idx * 0.37) + 0.9) % 2.4}s` }}
            >
              z
            </text>
            <text
              x="9.5"
              y="-8.5"
              fontSize="10.8"
              className="sv-zzz-3"
              style={{ animationDelay: `${((idx * 0.37) + 1.8) % 2.4}s` }}
            >
              Z
            </text>
          </g>
        ))}
      </g>

      {/* 2.5D Hand-Inked Watercolor Safari Expedition Jeep (FOV-depth scaled) */}
      <g ref={truckGroupRef} transform="translate(486 742)">
        <ellipse ref={truckWake1Ref} cx="0" cy="10" rx="20" ry="7.5" fill="none" stroke={nightMode ? '#a8d9ff' : '#e8f9ff'} strokeWidth="1.8" opacity="0" />
        <ellipse ref={truckWake2Ref} cx="0" cy="10" rx="20" ry="7.5" fill="none" stroke={nightMode ? '#6eaee0' : '#b3e7f5'} strokeWidth="1.3" opacity="0" />

        {/* Dynamic Heading-Aimed Volumetric Headlight Beams (bright & glowing at night!) */}
        <g ref={truckBeamGroupRef} opacity={nightMode ? '1' : '0.08'} style={{ mixBlendMode: 'screen' }}>
          {/* Ground illumination pool cast ahead of front bumper */}
          <ellipse cx="62" cy="5" rx="68" ry="26" fill="url(#sv-headlight-ground)" />
          {/* Wide soft outer halogen cone */}
          <polygon points="0,-2 152,-42 152,38 0,6" fill="url(#sv-headlight-outer)" />
          {/* Crisp bright inner high-beam core */}
          <polygon points="0,-0.5 112,-19 112,21 0,4.5" fill="url(#sv-headlight-core)" />
        </g>

        {/* Soft directional ground shadow */}
        <ellipse ref={truckShadowRef} cx="3.5" cy="15.5" rx="30" ry="6.8" fill={nightMode ? '#040814' : '#3a2d18'} opacity="0.28" />

        {/* Subtle field-note status whisper */}
        <g ref={comicTagGroupRef} transform="translate(0 -36)" opacity="0" className="sv-comic-tag">
          <rect
            x="-25"
            y="-7.5"
            width="50"
            height="13.5"
            rx="2.2"
            fill={nightMode ? '#0b1c36' : '#f7edd4'}
            fillOpacity="0.94"
            stroke={nightMode ? '#90c6ff' : '#4f3b24'}
            strokeWidth="0.75"
          />
          <text
            ref={comicTagTextRef}
            x="0"
            y="-0.5"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="6"
            fontWeight="700"
            letterSpacing="0.1em"
            fontFamily="JetBrains Mono, monospace"
            fill={nightMode ? '#e6f2ff' : '#3b2918'}
          >
            EN ROUTE
          </text>
        </g>

        <g clipPath="url(#sv-truck-waterline)">
          <g ref={truckBodyRef}>
            {/* Whipping HF radio antenna */}
            <line x1="-22.5" y1="-8" x2="-25" y2="-27" stroke="#2c2117" strokeWidth="0.85" strokeLinecap="round" className="sv-antenna-whip" />

            {/* Expedition Roof Rack + Strapped Canvas Roll, Wooden Supply Crate & Amber Roof Lamps */}
            <path d="M-20.5 -16.8 H10.5 V-18.6 H-20.5 Z" fill="#3a3026" stroke="#241b13" strokeWidth="0.6" />
            <line x1="-15" y1="-15" x2="-15" y2="-17" stroke="#2c231b" strokeWidth="1.2" />
            <line x1="-3" y1="-15" x2="-3" y2="-17" stroke="#2c231b" strokeWidth="1.2" />
            <line x1="7.5" y1="-15" x2="7.5" y2="-17" stroke="#2c231b" strokeWidth="1.2" />
            {/* 3D Wooden Supply Crate */}
            <polygon points="-18.5,-23.8 -6,-23.8 -3.5,-21.4 -16,-21.4" fill="#dcb072" stroke="#2e2116" strokeWidth="0.65" strokeLinejoin="round" />
            <rect x="-18.5" y="-21.4" width="12.5" height="4.8" rx="0.5" fill="#b37c42" stroke="#2e2116" strokeWidth="0.65" />
            <line x1="-18.5" y1="-19" x2="-6" y2="-19" stroke="#5e3e1e" strokeWidth="0.55" />
            {/* Rolled Safari Canvas Awning */}
            <ellipse cx="2.5" cy="-20.4" rx="6.5" ry="3.2" fill="#e5d7b4" stroke="#2e2116" strokeWidth="0.65" />
            <line x1="-0.5" y1="-23.2" x2="-0.5" y2="-17.4" stroke="#6d4c2c" strokeWidth="0.85" />
            <line x1="5.2" y1="-23.2" x2="5.2" y2="-17.4" stroke="#6d4c2c" strokeWidth="0.85" />
            {/* Roof-rack amber floodlight */}
            <rect x="8.8" y="-21" width="3" height="2.6" rx="0.6" fill="#2c2722" />
            <circle cx="11.8" cy="-19.7" r="1.4" fill={nightMode ? '#ffe478' : '#d8c88e'} />
            {nightMode && <circle cx="12.5" cy="-19.7" r="5" fill="#ffd966" opacity="0.38" />}

            {/* Raised Safari Snorkel along A-pillar */}
            <path d="M13 -4.5 V-17.2 H15.8" fill="none" stroke="#28231e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="16.2" cy="-17.2" r="1.1" fill="#3a332c" />

            {/* 2.5D Sunlit Safari Canvas Roof Deck & Hood Top Plane */}
            <polygon points="-20.5,-15.8 9.2,-15.8 12,-13.2 -17.5,-13.2" fill="url(#sv-jeep-roof)" stroke="#2b2016" strokeWidth="0.8" strokeLinejoin="round" />
            <polygon points="13.5,-6.6 25,-4.4 23,-2.8 11.8,-5" fill="url(#sv-jeep-hood)" stroke="#2b2016" strokeWidth="0.7" strokeLinejoin="round" />

            {/* Main Sculpted Hand-Inked Safari 4x4 Jeep Chassis */}
            <path
              d="M-23.5 8.2 V-6.2 L-20 -15.4 H9.2 L14.2 -6.2 L25.2 -4.2 V8.2 Z"
              fill="url(#sv-jeep-body)"
              stroke="#2a1f16"
              strokeWidth="0.95"
              strokeLinejoin="round"
            />
            {/* Lower rocker armor sill & crisp side body beltline */}
            <rect x="-22.6" y="3.4" width="47" height="4.4" fill="#2b3a20" opacity="0.54" />
            <line x1="-22.8" y1="-2" x2="24.6" y2="-2" stroke="#2f3f24" strokeWidth="0.8" />
            {/* Hood intake louver vents */}
            <line x1="16.2" y1="-3.4" x2="16.2" y2="-0.8" stroke="#2d3b22" strokeWidth="0.65" />
            <line x1="18.2" y1="-3.2" x2="18.2" y2="-0.8" stroke="#2d3b22" strokeWidth="0.65" />
            <line x1="20.2" y1="-3.0" x2="20.2" y2="-0.8" stroke="#2d3b22" strokeWidth="0.65" />

            {/* Door seams, hinges & metallic handles */}
            <line x1="-6.2" y1="-5.8" x2="-6.2" y2="7.2" stroke="#2a1f16" strokeWidth="0.65" opacity="0.75" />
            <line x1="6.8" y1="-5.8" x2="6.8" y2="7.2" stroke="#2a1f16" strokeWidth="0.65" opacity="0.75" />
            <rect x="-4.4" y="-0.6" width="2.8" height="1" rx="0.4" fill="#2a241d" />
            <rect x="3.2" y="-0.6" width="2.8" height="1" rx="0.4" fill="#2a241d" />

            {/* Red expedition fuel jerry-can strapped to rear quarter */}
            <rect x="-21" y="-1.4" width="5.4" height="6.8" rx="0.7" fill="#b34430" stroke="#2b1e16" strokeWidth="0.65" />
            <path d="M-20.2 0 L-16.4 4.2 M-16.4 0 L-20.2 4.2" stroke="#7d2c1e" strokeWidth="0.6" />

            {/* Cab Side Windows & Angled Windshield (warm dash glow at night!) */}
            <rect x="-17" y="-11.6" width="9.4" height="5.8" rx="0.7" fill="url(#sv-jeep-glass)" stroke="#2a1f16" strokeWidth="0.75" />
            <path d="M-4.6 -11.6 H7.2 L10.8 -5.8 H-4.6 Z" fill="url(#sv-jeep-glass)" stroke="#2a1f16" strokeWidth="0.75" strokeLinejoin="round" />
            {/* Windshield specular streak */}
            <line x1="1.2" y1="-10.8" x2="-1.2" y2="-6.6" stroke="#ffffff" strokeWidth="0.9" opacity={nightMode ? '0.35' : '0.78'} />
            {/* Side wing mirror */}
            <rect x="8.8" y="-7.6" width="2.4" height="3.2" rx="0.5" fill="#2d2722" />

            {/* Rear Tailgate Mounted Spare Tire + Glowing Red Taillight */}
            <rect x="-27.2" y="-8.2" width="4.2" height="11.4" rx="1.2" fill="#26221e" stroke="#181512" strokeWidth="0.6" />
            <line x1="-26.2" y1="-6.4" x2="-24" y2="-6.4" stroke="#47413b" strokeWidth="0.7" />
            <line x1="-26.2" y1="-2.5" x2="-24" y2="-2.5" stroke="#47413b" strokeWidth="0.7" />
            <line x1="-26.2" y1="1.4" x2="-24" y2="1.4" stroke="#47413b" strokeWidth="0.7" />
            <rect x="-23.8" y="-0.4" width="1.6" height="3.4" rx="0.5" fill={nightMode ? '#ff4a38' : '#a83328'} />
            {nightMode && <circle cx="-24.2" cy="1.3" r="6.5" fill="url(#sv-taillight-glow)" />}

            {/* Front Bull-Bar Brush Guard, Winch Bumper & Halogen Headlight */}
            <path d="M23.5 -3.6 H26.8 V4.2 H23.5" fill="none" stroke="#282420" strokeWidth="1.25" strokeLinejoin="round" />
            <rect x="22.4" y="4.2" width="5.4" height="3.4" rx="0.7" fill="#2c2823" stroke="#191613" strokeWidth="0.6" />
            <circle cx="24.6" cy="-0.8" r="2.1" fill={nightMode ? '#fffbe0' : '#f7e69b'} stroke="#2a231c" strokeWidth="0.6" />
            {nightMode && <circle cx="25.2" cy="-0.8" r="6.8" fill="#ffe885" opacity="0.62" />}

            {/* Flared Fender Wheel Arches */}
            <path d="M-20.4 8.2 A7.2 7.2 0 0 1 -6.2 8.2 M6.8 8.2 A7.2 7.2 0 0 1 21 8.2" fill="none" stroke="#262f1e" strokeWidth="2" strokeLinecap="round" />

            {/* Distance-Driven Lugged Off-Road Wheels */}
            <g transform="translate(-13.3 9.4)">
              <g ref={wheelRearRef}>
                <circle cx="0" cy="0" r="6.4" fill="#25221e" stroke="#151310" strokeWidth="0.7" />
                <circle cx="0" cy="0" r="5.6" fill="none" stroke="#4a443d" strokeWidth="1.15" strokeDasharray="2.1 1.7" />
                <circle cx="0" cy="0" r="3" fill="#d3c4a6" stroke="#3c3329" strokeWidth="0.6" />
                <line x1="-2.4" y1="0" x2="2.4" y2="0" stroke="#4f4436" strokeWidth="0.85" />
                <line x1="0" y1="-2.4" x2="0" y2="2.4" stroke="#4f4436" strokeWidth="0.85" />
                <circle cx="0" cy="0" r="1" fill="#3a3228" />
              </g>
            </g>
            <g transform="translate(13.9 9.4)">
              <g ref={wheelFrontRef}>
                <circle cx="0" cy="0" r="6.4" fill="#25221e" stroke="#151310" strokeWidth="0.7" />
                <circle cx="0" cy="0" r="5.6" fill="none" stroke="#4a443d" strokeWidth="1.15" strokeDasharray="2.1 1.7" />
                <circle cx="0" cy="0" r="3" fill="#d3c4a6" stroke="#3c3329" strokeWidth="0.6" />
                <line x1="-2.4" y1="0" x2="2.4" y2="0" stroke="#4f4436" strokeWidth="0.85" />
                <line x1="0" y1="-2.4" x2="0" y2="2.4" stroke="#4f4436" strokeWidth="0.85" />
                <circle cx="0" cy="0" r="1" fill="#3a3228" />
              </g>
            </g>
          </g>
        </g>

        <g ref={truckWaterlineRef} opacity="0">
          <path d="M-28 6.5 Q-18 2.5 -9 6.5 Q0 2.5 9 6.5 Q18 2.5 28 6.5" fill="none" stroke={nightMode ? '#b5e2ff' : '#e8f9ff'} strokeWidth="2.4" strokeLinecap="round" className="sv-truck-water-wave" />
          <path d="M-21 9.5 Q-10 6.5 0 9.5 Q10 6.5 21 9.5" fill="none" stroke={nightMode ? '#6eb5e6' : '#9be0ef'} strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </g>

      {/* FRONT GRASS LAYER (clumps with y > truck.y + 4 physically overlap the Jeep as it drives INTO grass!) */}
      <g style={nightMode ? { filter: 'brightness(0.58) saturate(0.72) hue-rotate(-14deg)' } : undefined}>
        {GRASS_TUFTS.map((t, idx) => (
          <g
            key={`fg-${idx}`}
            ref={(el) => {
              frontTuftRefs.current[idx] = el;
            }}
            transform={`translate(${t.x} ${t.y})`}
            display={t.y > 746 ? '' : 'none'}
          >
            <GrassClumpGraphic t={t} />
          </g>
        ))}
      </g>
    </svg>
  );
};
