import React, { useEffect, useRef } from 'react';
import {
  GRASS_TUFTS,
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
}

const PARTICLE_POOL_SIZE = 24;
const MAX_TRAIL_POINTS = 140;

function isInteractiveTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest(
      'button, a, input, textarea, select, [role="button"], .card, .oop-hero-card, .btn, .pill, header, nav, pre, code, .ib-prop, .cm-wrap, .sv-hud-card'
    )
  );
}

/** Refined colored ligne-claire illustrated wildlife sprites matching the watercolor atlas. */
const WildlifeSprite: React.FC<{ kind: WildlifeSpec['kind'] }> = ({ kind }) => {
  switch (kind) {
    case 'elephant':
      return (
        <g>
          <ellipse cx="4" cy="11" rx="18" ry="4.1" fill="#4f4024" opacity="0.18" />
          <path d="M-12.2 1.8 L-12.6 10.6 H-8.4 L-8 2.2 Z" fill="#7c7872" stroke="#3a2f24" strokeWidth="0.6" />
          <path d="M-7 2.8 L-6.8 10.8 H-3.2 L-3 3 Z" fill="#6b6761" stroke="#3a2f24" strokeWidth="0.55" />
          <path d="M2.2 2.8 L2.6 10.8 H6.2 L6 2.8 Z" fill="#6b6761" stroke="#3a2f24" strokeWidth="0.55" />
          <path d="M6.8 1.8 L7 10.6 H11 L10.8 1.8 Z" fill="#89857f" stroke="#3a2f24" strokeWidth="0.6" />
          <path d="M-14.2 -1 Q-17.2 3 -16.6 6.4" fill="none" stroke="#42362a" strokeWidth="0.75" strokeLinecap="round" />
          <path
            d="M-14.5 2.2 C-15.2 -6 -9.8 -12.6 -1.5 -11.4 C5.5 -10.4 10.5 -11.8 13.8 -7.2 C15.2 -3.8 14.2 1.5 11.8 2.8 C5 4.2 -9 4.8 -14.5 2.2 Z"
            fill="#98948d"
            stroke="#3a2f24"
            strokeWidth="0.68"
            strokeLinejoin="round"
          />
          <path d="M-10 -8 C-3 -12 6 -11 11 -7 C4 -9 -4 -9 -10 -8 Z" fill="#bbb7af" opacity="0.52" />
          <path d="M-9 -6 Q-7 -2 -8 2.2 M-3 -7.5 Q-2 -2.2 -3 2.4 M3.5 -6.2 Q4.2 -2 3.2 2.4" fill="none" stroke="#57524b" strokeWidth="0.5" opacity="0.52" />
          <path
            d="M8.5 -8.5 C11.5 -12.5 17.4 -10.6 17.8 -4.4 C18.1 0 18.8 5.2 17.2 9.4 C16 11.4 13.8 10.4 14.5 7.2 C15.2 4 14 1.2 11 1.2 C8.2 1.2 6.2 -4 8.5 -8.5 Z"
            fill="#a19d96"
            stroke="#3a2f24"
            strokeWidth="0.65"
            strokeLinejoin="round"
          />
          <path d="M14.8 0.2 Q20.4 2.8 23.6 -0.8" fill="none" stroke="#faf3e2" strokeWidth="1.6" strokeLinecap="round" />
          <g className="sv-ear-flap">
            <path d="M9.4 -8.8 C3.6 -10.2 1.4 -3.2 4.8 1.4 C8.2 2.6 11.4 -2.2 9.4 -8.8 Z" fill="#827e77" stroke="#3a2f24" strokeWidth="0.6" />
          </g>
          <circle cx="13.6" cy="-5.8" r="0.8" fill="#1e1914" />
        </g>
      );

    case 'giraffe':
      return (
        <g>
          <ellipse cx="3" cy="14.8" rx="13" ry="3" fill="#4f4024" opacity="0.16" />
          <line x1="-6.8" y1="0.8" x2="-8" y2="14.6" stroke="#5e4124" strokeWidth="1.35" strokeLinecap="round" />
          <line x1="-2.8" y1="2" x2="-1.6" y2="14.6" stroke="#c89347" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="2.8" y1="0" x2="3.4" y2="14.6" stroke="#5e4124" strokeWidth="1.35" strokeLinecap="round" />
          <line x1="5.6" y1="0.5" x2="6.4" y2="14.6" stroke="#c89347" strokeWidth="1.25" strokeLinecap="round" />
          <path d="M-9.2 0 Q-12.4 3.4 -11.6 7.8" fill="none" stroke="#5a3b1f" strokeWidth="0.75" strokeLinecap="round" />
          <path d="M-9.4 1.2 C-9.2 -3.2 -1 -8 6.8 -5.4 C9.6 -4 9 1.6 4.8 2.4 L-7.2 2.4 Z" fill="#e2b561" stroke="#452f1b" strokeWidth="0.65" strokeLinejoin="round" />
          <path d="M-5.8 -2.4 l3 -1.3 l1.4 2.4 l-2.4 1.2 z M-0.8 -3.8 l3 -1.1 l0.8 2.3 l-2.6 1 z M3.8 -2.8 l2.2 -0.8 l0.6 1.8 l-2 0.7 z M-3 0.2 l2.6 -0.8 l0.6 1.6 l-2.4 0.7 z" fill="#824b1d" opacity="0.78" />
          <g className="sv-giraffe-neck">
            <path d="M4.2 -4.2 L9.2 -25.6 L12.6 -25.6 L8.2 -3 Z" fill="#e7bd6a" stroke="#452f1b" strokeWidth="0.6" strokeLinejoin="round" />
            <line x1="4.4" y1="-6" x2="8.8" y2="-24.6" stroke="#5b3414" strokeWidth="0.95" strokeDasharray="1.8 1.5" />
            <rect x="7" y="-11.5" width="2.4" height="2.6" rx="0.5" fill="#824b1d" opacity="0.78" />
            <rect x="8" y="-16.5" width="2.2" height="2.5" rx="0.5" fill="#824b1d" opacity="0.78" />
            <path d="M9 -26.2 L16.8 -25.6 L15.8 -22.8 L9 -23.6 Z" fill="#e2b561" stroke="#452f1b" strokeWidth="0.6" strokeLinejoin="round" />
            <line x1="10.2" y1="-26.6" x2="9.6" y2="-30.4" stroke="#452f1b" strokeWidth="0.75" strokeLinecap="round" />
            <line x1="11.8" y1="-26.6" x2="11.5" y2="-30.4" stroke="#452f1b" strokeWidth="0.75" strokeLinecap="round" />
            <circle cx="13.6" cy="-25" r="0.75" fill="#1e1914" />
          </g>
        </g>
      );

    case 'zebra':
      return (
        <g>
          <ellipse cx="2.5" cy="9.8" rx="12" ry="2.8" fill="#4f4024" opacity="0.16" />
          <line x1="-6.8" y1="1.2" x2="-7.4" y2="9.6" stroke="#2c2621" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="-3.6" y1="2" x2="-3.4" y2="9.6" stroke="#ebe6da" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="2.4" y1="1" x2="3" y2="9.6" stroke="#2c2621" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="5" y1="2" x2="5.6" y2="9.6" stroke="#f5f1e6" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M-9.4 -1 C-9.4 -6.4 1 -7.8 8.4 -4.2 C10.2 -2.2 9 2.2 4.2 2.6 L-7.2 2.4 Z" fill="#f7f3e8" stroke="#362f29" strokeWidth="0.65" strokeLinejoin="round" />
          <path d="M-6.4 -5.2 L-5 2.1 M-3.6 -6.2 L-2.4 2.2 M-0.8 -6.4 L0 2.3 M2.2 -6 L2.6 2.2 M5 -5 L5 1.8 M7.2 -3.8 L7 1" stroke="#2d2620" strokeWidth="1.05" strokeLinecap="round" />
          <path d="M6.2 -4 L10.5 -11.5 L15.4 -9.4 L14.2 -7.2 L10 -8.2 L9 -1 Z" fill="#f7f3e8" stroke="#362f29" strokeWidth="0.6" strokeLinejoin="round" />
          <line x1="6.4" y1="-4.5" x2="10.2" y2="-11.2" stroke="#2d2620" strokeWidth="1.45" strokeLinecap="round" />
          <circle cx="12.2" cy="-9.2" r="0.65" fill="#181512" />
        </g>
      );

    case 'flamingo':
      return (
        <g>
          <ellipse cx="0" cy="10" rx="7" ry="2.2" fill="none" stroke="#d8f2f7" strokeWidth="0.9" className="sv-ripple" />
          <line x1="-1" y1="2" x2="-1.5" y2="10" stroke="#c86b72" strokeWidth="1.05" strokeLinecap="round" />
          <line x1="1.6" y1="2" x2="2.5" y2="6.2" stroke="#c86b72" strokeWidth="1.0" strokeLinecap="round" />
          <line x1="2.5" y1="6.2" x2="0.4" y2="8.2" stroke="#c86b72" strokeWidth="0.95" strokeLinecap="round" />
          <ellipse cx="0" cy="0" rx="6.2" ry="3.8" fill="#f29aa4" stroke="#633036" strokeWidth="0.9" />
          <path d="M4.5 -1 C8 -4 7 -11 10 -12.5 C12 -13 13 -11.5 11.5 -10.5" fill="none" stroke="#f5aab3" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M11 -11.2 L14 -9.8 L12 -8.6 Z" fill="#2d2624" />
        </g>
      );

    case 'warthog':
      return (
        <g>
          <ellipse cx="0" cy="7.2" rx="9" ry="2.6" fill="#594728" opacity="0.2" />
          <line x1="-5" y1="2" x2="-5.4" y2="7.2" stroke="#42332a" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="-1.5" y1="2" x2="-1.2" y2="7.2" stroke="#5a473a" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="3" y1="2" x2="3.4" y2="7.2" stroke="#42332a" strokeWidth="1.5" strokeLinecap="round" />
          {/* Comical stiff upright flagged tail! */}
          <path d="M-8 -1 Q-10 -6 -9 -10" fill="none" stroke="#36281f" strokeWidth="1.05" strokeLinecap="round" />
          <circle cx="-9" cy="-10.5" r="1.2" fill="#2c2018" />
          {/* Barrel body & bristled dorsal mane */}
          <ellipse cx="0" cy="-0.5" rx="8.2" ry="4.4" fill="#7c6352" stroke="#2d2018" strokeWidth="1.05" />
          <path d="M-5 -4.8 L6 -5" stroke="#2d2018" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1.5 1.2" />
          <path d="M6 -3.6 L12.5 -1.4 L11.6 2.6 L6 2 Z" fill="#856a58" stroke="#2d2018" strokeWidth="1" strokeLinejoin="round" />
          <path d="M10.5 0.6 Q14.2 -1 14 -3.2" fill="none" stroke="#faf2de" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="9.2" cy="-1.6" r="0.8" fill="#1b1511" />
        </g>
      );

    case 'croc':
      return (
        <g>
          <ellipse cx="0" cy="1.8" rx="18" ry="4.4" fill="none" stroke="#cfeef6" strokeWidth="1" className="sv-ripple" />
          {/* Camouflaged low-profile armored back & ridged tail drifting near water surface */}
          <path d="M-19 1 Q-12 -1 -6 0.6 L6 -0.8 Q14 -1.4 18 1.2 Q10 3.2 -4 2.8 Q-12 2.6 -19 1 Z" fill="#526444" stroke="#24301e" strokeWidth="1.0" strokeLinejoin="round" />
          <path d="M-13 0.2 l2 -1.2 l2 1.2 M-7 0 l2 -1.2 l2 1.2 M-1 -0.2 l2 -1.2 l2 1.2 M5 -0.4 l2 -1.1 l1.8 1" fill="none" stroke="#2a3622" strokeWidth="0.8" />
          <circle cx="11.2" cy="-0.8" r="1.15" fill="#d9c66c" stroke="#24301e" strokeWidth="0.6" />
          <circle cx="15.8" cy="0.3" r="0.7" fill="#1f2818" />
        </g>
      );

    case 'hippo':
      return (
        <g>
          <ellipse cx="0" cy="3" rx="17" ry="6.8" fill="none" stroke="#e4f5fa" strokeWidth="1.2" className="sv-ripple" />
          <ellipse cx="0" cy="3" rx="13" ry="5.2" fill="none" stroke="#cceef7" strokeWidth="1.0" className="sv-ripple-b" />
          <path d="M-14 3 C-14 -3.5 -3 -5 5 -2.5 C8 -1.5 14 -3 16 3 Z" fill="#827484" stroke="#2c242e" strokeWidth="1.15" strokeLinejoin="round" />
          <circle cx="6.2" cy="-3.6" r="1.4" fill="#827484" stroke="#2c242e" strokeWidth="0.85" />
          <circle cx="9.2" cy="-3.8" r="1.3" fill="#827484" stroke="#2c242e" strokeWidth="0.85" />
          <circle cx="13.2" cy="0.2" r="0.95" fill="#2c222e" />
          <circle cx="10.2" cy="-0.8" r="0.85" fill="#181512" />
          <path d="M-16 3 Q-7 5 1 3 Q9 5 18 3" fill="none" stroke="#d5f2fa" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );

    case 'gazelle':
      return (
        <g>
          <ellipse cx="0" cy="8.5" rx="8" ry="2.4" fill="#594728" opacity="0.18" />
          <line x1="-4.5" y1="1" x2="-5.4" y2="8.5" stroke="#573c22" strokeWidth="1.25" strokeLinecap="round" />
          <line x1="-2.2" y1="1.5" x2="-1.8" y2="8.5" stroke="#c79050" strokeWidth="1.15" strokeLinecap="round" />
          <line x1="2.4" y1="1" x2="3.2" y2="8.5" stroke="#573c22" strokeWidth="1.25" strokeLinecap="round" />
          <ellipse cx="0" cy="-1" rx="7.6" ry="3.8" fill="#d59f5b" stroke="#362415" strokeWidth="1.0" />
          <ellipse cx="0" cy="1.2" rx="5.2" ry="1.4" fill="#faf0d8" />
          <line x1="-5" y1="0" x2="4.5" y2="0" stroke="#4f331b" strokeWidth="1.1" opacity="0.72" />
          <path d="M5 -2.5 L8 -9.5 L12 -8 L8.5 0 Z" fill="#d59f5b" stroke="#362415" strokeWidth="0.95" strokeLinejoin="round" />
          <path d="M8 -9.2 Q6.6 -14.2 4.5 -15 M9.4 -9.2 Q8.5 -14.5 6.8 -15.2" fill="none" stroke="#2d2015" strokeWidth="0.95" strokeLinecap="round" />
        </g>
      );

    case 'bird':
    default:
      return (
        <g className="sv-wing-flap">
          <path d="M-9.5 2 Q-5 -4.5 0 -0.5 Q5 -4.5 9.5 2 Q4.5 -0.8 0 1.4 Q-4.5 -0.8 -9.5 2 Z" fill="#fbf5e6" stroke="#2e2217" strokeWidth="0.95" strokeLinejoin="round" />
        </g>
      );
  }
};

/**
 * Live 60fps SVG layer driving:
 * - Colored Land Rover Defender 4x4 (snorkel, winch, jerry can, luggage rack, whipping antenna)
 *   supporting Follow Mouse, Auto Patrol, AND WASD/Arrows manual drive via Map module!
 * - Tire-track trail history, optional surveyor obstacle-avoidance overlay, telemetry readout
 * - Semi-submerged river crossings with foaming turquoise waterline & comic ink tags
 * - Living animated savanna wildlife ecosystem
 */
export const SavannaLivingLayer: React.FC<SavannaLivingLayerProps> = ({
  interactive = true,
  controls,
}) => {
  const controlsRef = useRef<MapControlState | undefined>(controls);
  controlsRef.current = controls;

  const truckGroupRef = useRef<SVGGElement | null>(null);
  const truckBodyRef = useRef<SVGGElement | null>(null);
  const truckShadowRef = useRef<SVGEllipseElement | null>(null);
  const truckWaterlineRef = useRef<SVGGElement | null>(null);
  const truckWake1Ref = useRef<SVGEllipseElement | null>(null);
  const truckWake2Ref = useRef<SVGEllipseElement | null>(null);
  const truckClipRectRef = useRef<SVGRectElement | null>(null);
  const truckHeadlightRef = useRef<SVGPolygonElement | null>(null);
  const comicTagGroupRef = useRef<SVGGElement | null>(null);
  const comicTagTextRef = useRef<SVGTextElement | null>(null);
  const trailPathRef = useRef<SVGPolylineElement | null>(null);
  const dispatchLineRef = useRef<SVGLineElement | null>(null);
  const animalRefs = useRef<Array<SVGGElement | null>>([]);
  const tuftRefs = useRef<Array<SVGGElement | null>>([]);
  const particleRefs = useRef<Array<SVGCircleElement | null>>([]);

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const truck = {
      x: 684,
      y: 668,
      vx: 0,
      vy: 0,
      facing: 1,
      pitch: 0,
      submerge: 0,
      bobPhase: 0,
      targetX: 684,
      targetY: 668,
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
      const wDepth = getWaterDepth(truck.x, truck.y);
      showTag(wDepth > 0.1 ? 'SPLASH!' : label, 0.95, true);
      for (let i = 0; i < 6; i += 1) {
        const ang = (Math.PI * 2 * i) / 6;
        spawnParticle(
          truck.x,
          truck.y + 4,
          Math.cos(ang) * 30,
          Math.sin(ang) * 18 - 10,
          wDepth > 0.1 ? 3.2 : 3.8,
          0.7,
          wDepth > 0.1 ? '#e2f7fc' : '#d6b27c',
          i % 2 === 0
        );
      }
      for (const a of animals) {
        const d = Math.hypot(a.x - truck.x, a.y - truck.y);
        if (d < 165 && a.spec.kind !== 'hippo' && a.spec.kind !== 'bird') {
          const ang = Math.atan2(a.y - truck.y, a.x - truck.x);
          a.vx += Math.cos(ang) * 42;
          a.vy += Math.sin(ang) * 42;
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
      burstAtTruck('HONK!');
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (controlsRef.current?.driveMode !== 'manual') return;
      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        pressedKeys.add(k);
        e.preventDefault();
      } else if (k === ' ') {
        burstAtTruck('HONK!');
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
      const activeMode: MapDriveMode = ctrl?.driveMode ?? 'follow';

      if (ctrl?.dispatchSignal && ctrl.dispatchSignal.nonce !== truck.lastDispatchNonce) {
        truck.lastDispatchNonce = ctrl.dispatchSignal.nonce;
        truck.targetX = ctrl.dispatchSignal.x;
        truck.targetY = ctrl.dispatchSignal.y;
        truck.hoverActive = true;
        truck.lastHoverTs = now + 8000;
        showTag('EN ROUTE!', 0.9, true);
      }
      if (ctrl && ctrl.honkNonce !== truck.lastHonkNonce) {
        truck.lastHonkNonce = ctrl.honkNonce;
        if (ctrl.honkNonce > 0) burstAtTruck('HONK!');
      }
      if (ctrl && ctrl.resetNonce !== truck.lastResetNonce) {
        truck.lastResetNonce = ctrl.resetNonce;
        if (ctrl.resetNonce > 0) {
          truck.x = 684;
          truck.y = 668;
          truck.vx = 0;
          truck.vy = 0;
          truck.targetX = 684;
          truck.targetY = 668;
          trailPts.length = 0;
          showTag('BASE HQ', 0.95, true);
        }
      }

      if (truck.tagTimer > 0) truck.tagTimer = Math.max(0, truck.tagTimer - dt);
      if (truck.tagCooldown > 0) truck.tagCooldown = Math.max(0, truck.tagCooldown - dt);

      const waterDepth = getWaterDepth(truck.x, truck.y);
      const grassDensity = getGrassDensity(truck.x, truck.y);
      truck.submerge += (waterDepth - truck.submerge) * Math.min(1, dt * 6);

      const isWet = waterDepth > 0.22;
      if (isWet && !truck.wasWet) showTag('SPLASH!', 1.0);
      truck.wasWet = isWet;

      const baseMaxSpeed = activeMode === 'manual' ? 190 : activeMode === 'follow' && truck.hoverActive ? 180 : 64;
      const terrainFactor = waterDepth > 0.08 ? 0.56 : grassDensity > 0.2 ? 0.84 : 1;
      const maxSpeed = baseMaxSpeed * terrainFactor;

      let ax = 0;
      let ay = 0;

      if (activeMode === 'manual') {
        let kx = 0;
        let ky = 0;
        if (pressedKeys.has('a') || pressedKeys.has('arrowleft')) kx -= 1;
        if (pressedKeys.has('d') || pressedKeys.has('arrowright')) kx += 1;
        if (pressedKeys.has('w') || pressedKeys.has('arrowup')) ky -= 1;
        if (pressedKeys.has('s') || pressedKeys.has('arrowdown')) ky += 1;
        const km = Math.hypot(kx, ky);
        if (km > 0) {
          ax = ((kx / km) * maxSpeed - truck.vx) * 6.5;
          ay = ((ky / km) * maxSpeed - truck.vy) * 6.5;
          const avoid = computeAvoidanceForce(truck.x, truck.y, kx, ky, 20);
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
          if (Math.hypot(wp.x - truck.x, wp.y - truck.y) < 36) {
            truck.patrolIdx = (truck.patrolIdx + 1) % TRUCK_PATROL_ROUTE.length;
          }
        }
        const dx = truck.targetX - truck.x;
        const dy = truck.targetY - truck.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 14) {
          const desireStrength = Math.min(1, dist / 60) * maxSpeed;
          ax = ((dx / dist) * desireStrength - truck.vx) * 5.2;
          ay = ((dy / dist) * desireStrength - truck.vy) * 5.2;
          const avoid = computeAvoidanceForce(truck.x, truck.y, dx, dy, 20);
          if (Math.hypot(avoid.x, avoid.y) > 1.8 && Math.hypot(truck.vx, truck.vy) > 55) {
            showTag('WHOA!', 0.85);
          }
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

      const resolved = pushOutOfObstacles(truck.x + truck.vx * dt, truck.y + truck.vy * dt, 20);
      truck.x = resolved.x;
      truck.y = resolved.y;

      if (Math.abs(truck.vx) > 6) truck.facing = truck.vx >= 0 ? 1 : -1;
      const targetPitch = Math.max(-13, Math.min(13, (truck.vy / Math.max(40, maxSpeed)) * 10 * truck.facing));
      truck.pitch += (targetPitch - truck.pitch) * Math.min(1, dt * 8);

      truck.hop = Math.max(0, truck.hop - dt * 3.8);
      truck.bobPhase += dt * (spd > 10 ? 8 + spd * 0.08 : 1.8);

      if (ctrl?.showTrail) {
        truck.trailTimer += dt;
        if (truck.trailTimer > 0.14 && spd > 10) {
          truck.trailTimer = 0;
          trailPts.push([Math.round(truck.x), Math.round(truck.y + 8)]);
          if (trailPts.length > MAX_TRAIL_POINTS) trailPts.shift();
          if (trailPathRef.current) {
            trailPathRef.current.setAttribute('points', trailPts.map(([px, py]) => `${px},${py}`).join(' '));
            trailPathRef.current.setAttribute('opacity', '0.72');
          }
        }
      } else if (trailPathRef.current) {
        trailPathRef.current.setAttribute('opacity', '0');
      }

      if (dispatchLineRef.current) {
        const dGoal = Math.hypot(truck.targetX - truck.x, truck.targetY - truck.y);
        if (ctrl?.showTrail && activeMode !== 'manual' && dGoal > 30) {
          dispatchLineRef.current.setAttribute('x1', truck.x.toFixed(1));
          dispatchLineRef.current.setAttribute('y1', (truck.y + 8).toFixed(1));
          dispatchLineRef.current.setAttribute('x2', truck.targetX.toFixed(1));
          dispatchLineRef.current.setAttribute('y2', truck.targetY.toFixed(1));
          dispatchLineRef.current.setAttribute('opacity', '0.52');
        } else {
          dispatchLineRef.current.setAttribute('opacity', '0');
        }
      }

      if (ctrl?.onTelemetry) {
        truck.telemetryTimer += dt;
        if (truck.telemetryTimer >= 0.16) {
          truck.telemetryTimer = 0;
          ctrl.onTelemetry({
            zone: getZoneName(truck.x, truck.y, waterDepth),
            terrain: waterDepth > 0.08 ? 'FORDING WATER' : grassDensity > 0.2 ? 'TALL GRASS' : 'DRY TRAIL',
            speedKmh: Math.round(spd * 0.24),
            x: Math.round(truck.x),
            y: Math.round(truck.y),
            depthPct: Math.round(truck.submerge * 100),
          });
        }
      }

      // Terrain-aware dust / grass flecks / turquoise water splashes
      truck.spawnTimer += dt;
      const spawnInterval = waterDepth > 0.08 ? 0.085 : spd > 18 ? 0.13 : 0.9;
      if (truck.spawnTimer >= spawnInterval && (spd > 14 || waterDepth > 0.08)) {
        truck.spawnTimer = 0;
        const backX = truck.x - truck.facing * 22;
        const backY = truck.y + 8;
        if (waterDepth > 0.08) {
          spawnParticle(
            truck.x + (Math.random() - 0.5) * 18,
            truck.y + 6,
            -truck.vx * 0.25 + (Math.random() - 0.5) * 18,
            -12 - Math.random() * 14,
            2.8 + Math.random() * 2.2,
            0.72,
            Math.random() > 0.4 ? '#e6f9ff' : '#8ed6e8',
            Math.random() > 0.52
          );
        } else if (grassDensity > 0.22) {
          spawnParticle(
            backX + (Math.random() - 0.5) * 8,
            backY,
            -truck.vx * 0.2 + (Math.random() - 0.5) * 18,
            -9 - Math.random() * 12,
            2.3 + Math.random() * 1.8,
            0.55,
            '#7f9d4c',
            false
          );
        } else if (spd > 20) {
          spawnParticle(
            backX + (Math.random() - 0.5) * 8,
            backY,
            -truck.vx * 0.16 + (Math.random() - 0.5) * 12,
            -6 - Math.random() * 9,
            2.8 + Math.random() * 3.0,
            0.74,
            '#d9ba86',
            false
          );
        }
      }

      const bobY = (spd > 10 ? Math.sin(truck.bobPhase) * 1.3 : Math.sin(truck.bobPhase) * 0.3) - Math.sin(truck.hop * Math.PI) * 8.5;
      const sinkY = truck.submerge * 7.5;
      if (truckGroupRef.current) {
        truckGroupRef.current.setAttribute('transform', `translate(${truck.x.toFixed(1)} ${(truck.y + sinkY).toFixed(1)})`);
      }
      if (truckBodyRef.current) {
        truckBodyRef.current.setAttribute(
          'transform',
          `translate(0 ${bobY.toFixed(1)}) scale(${truck.facing} 1) rotate(${truck.pitch.toFixed(1)})`
        );
      }
      if (truckClipRectRef.current) {
        truckClipRectRef.current.setAttribute('height', (46 - truck.submerge * 14.5).toFixed(1));
      }
      if (truckShadowRef.current) {
        truckShadowRef.current.setAttribute('opacity', (0.26 * (1 - truck.submerge * 0.9)).toFixed(2));
      }
      if (truckWaterlineRef.current) {
        truckWaterlineRef.current.setAttribute('opacity', Math.min(1, truck.submerge * 2.1).toFixed(2));
        truckWaterlineRef.current.setAttribute('transform', `translate(0 ${(8 - truck.submerge * 6.5).toFixed(1)})`);
      }
      if (truckWake1Ref.current && truckWake2Ref.current) {
        const wakeAlpha = truck.submerge > 0.08 ? Math.min(0.75, truck.submerge * 1.55) : 0;
        const p1 = (tSec * 2.2) % 1;
        const p2 = (tSec * 2.2 + 0.5) % 1;
        truckWake1Ref.current.setAttribute('opacity', (wakeAlpha * (1 - p1)).toFixed(2));
        truckWake1Ref.current.setAttribute('rx', (18 + p1 * 26).toFixed(1));
        truckWake1Ref.current.setAttribute('ry', (6.5 + p1 * 9.5).toFixed(1));
        truckWake2Ref.current.setAttribute('opacity', (wakeAlpha * (1 - p2)).toFixed(2));
        truckWake2Ref.current.setAttribute('rx', (16 + p2 * 26).toFixed(1));
        truckWake2Ref.current.setAttribute('ry', (5.5 + p2 * 9.5).toFixed(1));
      }
      if (truckHeadlightRef.current) {
        truckHeadlightRef.current.setAttribute('opacity', activeMode === 'manual' || truck.hoverActive ? '0.38' : '0.14');
      }
      if (comicTagGroupRef.current) {
        const alpha = truck.tagTimer > 0 ? Math.min(1, truck.tagTimer * 3.5) : 0;
        const lift = -32 - (1 - Math.min(1, truck.tagTimer)) * 8;
        comicTagGroupRef.current.setAttribute('opacity', alpha.toFixed(2));
        comicTagGroupRef.current.setAttribute('transform', `translate(0 ${lift.toFixed(1)})`);
      }

      for (let i = 0; i < GRASS_TUFTS.length; i += 1) {
        const tuft = GRASS_TUFTS[i];
        const el = tuftRefs.current[i];
        if (!el) continue;
        const breeze = Math.sin(tSec * 1.85 + tuft.phase) * 4.5;
        const tdx = tuft.x - truck.x;
        const tdy = tuft.y - truck.y;
        const td = Math.hypot(tdx, tdy);
        let bend = breeze;
        if (td < 50) bend += (tdx >= 0 ? 1 : -1) * (1 - td / 50) * 34;
        el.setAttribute('transform', `translate(${tuft.x} ${tuft.y}) rotate(${bend.toFixed(1)})`);
      }

      for (let i = 0; i < animals.length; i += 1) {
        const a = animals[i];
        const el = animalRefs.current[i];
        if (!el) continue;
        a.timer += dt;

        if (a.spec.kind === 'bird') {
          const ang = tSec * (0.5 + (i % 3) * 0.11) + a.spec.phase;
          const nx = a.spec.homeX + Math.cos(ang) * a.spec.patrolR;
          const ny = a.spec.homeY + Math.sin(ang * 2) * (a.spec.patrolR * 0.36);
          const fleeing = Math.hypot(a.x - truck.x, a.y - truck.y) < 110;
          a.facing = nx >= a.x ? 1 : -1;
          a.x = nx;
          a.y = ny - (fleeing ? 15 : 0);
          el.setAttribute(
            'transform',
            `translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) scale(${(a.facing * a.spec.scale).toFixed(2)} ${a.spec.scale.toFixed(2)})`
          );
          continue;
        }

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
        let desiredVx = (adx / ad) * a.spec.speed;
        let desiredVy = (ady / ad) * a.spec.speed;

        if (a.spec.kind !== 'hippo' && a.spec.kind !== 'croc' && a.spec.kind !== 'flamingo') {
          const truckDist = Math.hypot(a.x - truck.x, a.y - truck.y);
          const avoid = computeAvoidanceForce(
            a.x,
            a.y,
            adx,
            ady,
            14,
            truckDist < 120 ? { x: truck.x, y: truck.y, r: 58 } : null
          );
          desiredVx += avoid.x * (a.spec.speed * 1.85);
          desiredVy += avoid.y * (a.spec.speed * 1.85);
        }

        a.vx += (desiredVx - a.vx) * Math.min(1, dt * 3.5);
        a.vy += (desiredVy - a.vy) * Math.min(1, dt * 3.5);
        a.x += a.vx * dt;
        a.y += a.vy * dt;

        if (a.spec.kind !== 'hippo' && a.spec.kind !== 'croc' && a.spec.kind !== 'flamingo') {
          const fixed = pushOutOfObstacles(a.x, a.y, 14);
          a.x = fixed.x;
          a.y = fixed.y;
        }
        if (Math.abs(a.vx) > 2.2) a.facing = a.vx >= 0 ? 1 : -1;

        const hopOffset =
          a.spec.kind === 'gazelle' && Math.hypot(a.vx, a.vy) > 12
            ? Math.abs(Math.sin(tSec * 7 + a.spec.phase)) * -5
            : Math.sin(tSec * 2 + a.spec.phase) * 0.7;

        el.setAttribute(
          'transform',
          `translate(${a.x.toFixed(1)} ${(a.y + hopOffset).toFixed(1)}) scale(${(a.facing * a.spec.scale).toFixed(2)} ${a.spec.scale.toFixed(2)})`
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
          el.setAttribute('stroke-width', '1.4');
          el.setAttribute('opacity', (0.68 * (1 - frac)).toFixed(2));
        } else {
          el.setAttribute('cx', p.x.toFixed(1));
          el.setAttribute('cy', p.y.toFixed(1));
          el.setAttribute('r', (p.r * (0.8 + frac * 0.75)).toFixed(1));
          el.setAttribute('fill', p.color);
          el.setAttribute('stroke', 'none');
          el.setAttribute('opacity', (0.66 * (1 - frac)).toFixed(2));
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
          <rect ref={truckClipRectRef} x="-36" y="-30" width="72" height="46" />
        </clipPath>
      </defs>

      {controls?.showPhysics && (
        <g opacity="0.62">
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`vx-${i}`} x1={(i + 1) * 100} y1="24" x2={(i + 1) * 100} y2={WORLD_H - 24} stroke="#5a452d" strokeWidth="0.65" strokeDasharray="3 6" />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={`hy-${i}`} x1="26" y1={(i + 1) * 100} x2={WORLD_W - 26} y2={(i + 1) * 100} stroke="#5a452d" strokeWidth="0.65" strokeDasharray="3 6" />
          ))}
          {OBSTACLES.map((obs) => (
            <g key={obs.id}>
              <circle cx={obs.x} cy={obs.y} r={obs.r} fill="rgba(180, 72, 46, 0.16)" stroke="#9c3824" strokeWidth="1.25" strokeDasharray="4 3" />
              <circle cx={obs.x} cy={obs.y} r="2.2" fill="#9c3824" />
            </g>
          ))}
        </g>
      )}

      <polyline
        ref={trailPathRef}
        points=""
        fill="none"
        stroke="#6f4e2a"
        strokeWidth="2.2"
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
        stroke="#362415"
        strokeWidth="1.35"
        strokeDasharray="5 5"
        opacity="0"
      />

      <g>
        {GRASS_TUFTS.map((t, idx) => (
          <g
            key={idx}
            ref={(el) => {
              tuftRefs.current[idx] = el;
            }}
            transform={`translate(${t.x} ${t.y})`}
          >
            <path
              d={`M-5.5 0 Q-7 ${-t.h * 0.6} -8.5 ${-t.h} M-1 0 Q-0.5 ${-t.h * 0.68} 0.5 ${-t.h * 1.08} M3.5 0 Q5 ${-t.h * 0.62} 6.5 ${-t.h * 0.92} M7 0 Q9 ${-t.h * 0.45} 10 ${-t.h * 0.65}`}
              fill="none"
              stroke={t.tone}
              strokeWidth="1.65"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>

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

      <g>
        {WILDLIFE_SPECS.map((spec, idx) => (
          <g
            key={spec.id}
            ref={(el) => {
              animalRefs.current[idx] = el;
            }}
            transform={`translate(${spec.homeX} ${spec.homeY}) scale(${spec.facing * spec.scale} ${spec.scale})`}
          >
            <WildlifeSprite kind={spec.kind} />
          </g>
        ))}
      </g>

      {/* Colored Vintage Land Rover Defender 4x4 Expedition Truck */}
      <g ref={truckGroupRef} transform="translate(684 668)">
        <ellipse ref={truckWake1Ref} cx="0" cy="9" rx="20" ry="7.5" fill="none" stroke="#e8f9ff" strokeWidth="1.9" opacity="0" />
        <ellipse ref={truckWake2Ref} cx="0" cy="9" rx="20" ry="7.5" fill="none" stroke="#b3e7f5" strokeWidth="1.4" opacity="0" />
        <ellipse ref={truckShadowRef} cx="0" cy="14" rx="25" ry="5.6" fill="#543e20" opacity="0.26" />

        <g ref={comicTagGroupRef} transform="translate(0 -34)" opacity="0" className="sv-comic-tag">
          <rect x="-25" y="-8" width="50" height="14" rx="3" fill="#faf0d4" stroke="#2f2217" strokeWidth="1.2" />
          <polygon points="-3,6 3,6 0,10" fill="#faf0d4" stroke="#2f2217" strokeWidth="1" />
          <line x1="-2.5" y1="6" x2="2.5" y2="6" stroke="#faf0d4" strokeWidth="1.4" />
          <text
            ref={comicTagTextRef}
            x="0"
            y="-0.8"
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="6.4"
            fontWeight="900"
            letterSpacing="0.06em"
            fontFamily="JetBrains Mono, monospace"
            fill="#362415"
          >
            HONK!
          </text>
        </g>

        <g clipPath="url(#sv-truck-waterline)">
          <g ref={truckBodyRef}>
            <polygon ref={truckHeadlightRef} points="24,-1 68,-13 68,14 24,5" fill="#fff2aa" opacity="0.14" />
            <line x1="-21" y1="-8" x2="-23" y2="-24" stroke="#2e241b" strokeWidth="0.95" strokeLinecap="round" className="sv-antenna-whip" />
            <path d="M-19 -15.5 H11 V-17.5 H-19 Z" fill="#463a2f" stroke="#231b14" strokeWidth="0.8" />
            <rect x="-17" y="-22.2" width="12" height="6" rx="1" fill="#c08a4c" stroke="#2b1e12" strokeWidth="1.05" />
            <line x1="-17" y1="-19.2" x2="-5" y2="-19.2" stroke="#6a4522" strokeWidth="0.7" />
            <ellipse cx="2.5" cy="-19.4" rx="6" ry="3.2" fill="#d8c399" stroke="#2b1e12" strokeWidth="1.0" />
            <line x1="0" y1="-22.2" x2="0" y2="-16.5" stroke="#5a432b" strokeWidth="0.9" />
            <line x1="5" y1="-22.2" x2="5" y2="-16.5" stroke="#5a432b" strokeWidth="0.9" />
            <path d="M12 -4 V-15.5 H14.5" fill="none" stroke="#2c2824" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <path
              d="M-22 7.2 V-6.5 L-18.5 -14.8 H9.5 L14 -6 L23.5 -4.2 V7.2 Z"
              fill="#5d7b49"
              stroke="#2d3924"
              strokeWidth="0.85"
              strokeLinejoin="round"
            />
            <rect x="-18.5" y="-14.6" width="27.5" height="2.6" rx="0.5" fill="#ded2b0" stroke="#363228" strokeWidth="0.55" />
            <rect x="-21" y="2.6" width="44" height="4.2" fill="#465e36" opacity="0.45" />
            <line x1="-21" y1="-2" x2="23" y2="-2" stroke="#3f5532" strokeWidth="0.75" />
            <rect x="-19.5" y="-1.2" width="5.2" height="6.2" rx="0.6" fill="#ae4935" stroke="#3c1e16" strokeWidth="0.5" />
            <line x1="-5" y1="-5.5" x2="-5" y2="6.5" stroke="#2d3b24" strokeWidth="0.65" />
            <line x1="7" y1="-5.5" x2="7" y2="6.5" stroke="#2d3b24" strokeWidth="0.65" />
            <line x1="-1.5" y1="-0.8" x2="1.2" y2="-0.8" stroke="#23201b" strokeWidth="0.95" strokeLinecap="round" />
            <rect x="-15.5" y="-10.8" width="9" height="5.2" rx="0.7" fill="#c8dce6" stroke="#2c3828" strokeWidth="0.65" />
            <path d="M-3.2 -10.8 H6.8 L10.2 -5.6 H-3.2 Z" fill="#c8dce6" stroke="#2c3828" strokeWidth="0.65" strokeLinejoin="round" />
            <line x1="1" y1="-10" x2="-1" y2="-6.5" stroke="#f7fcff" strokeWidth="0.75" opacity="0.72" />
            <rect x="-25.5" y="-7.5" width="4" height="10.5" rx="1" fill="#2c2925" stroke="#181613" strokeWidth="0.6" />
            <circle cx="22.8" cy="-1.2" r="1.9" fill="#fff099" stroke="#362a18" strokeWidth="0.55" />
            <rect x="21" y="3.5" width="4.8" height="3.2" rx="0.6" fill="#322e2a" stroke="#181613" strokeWidth="0.55" />
            <path d="M-19 7 A6.5 6.5 0 0 1 -6 7 M6.5 7 A6.5 6.5 0 0 1 19.5 7" fill="none" stroke="#2b3624" strokeWidth="1.5" />

            {[-12.5, 13].map((wx) => (
              <g key={wx} transform={`translate(${wx} 8.6)`}>
                <g className="sv-wheel-spin">
                  <circle cx="0" cy="0" r="6" fill="#2a2722" stroke="#141210" strokeWidth="1.1" />
                  <circle cx="0" cy="0" r="5.4" fill="none" stroke="#45403a" strokeWidth="1" strokeDasharray="2 1.8" />
                  <circle cx="0" cy="0" r="2.7" fill="#d4c7ab" stroke="#2d261d" strokeWidth="0.7" />
                  <line x1="-2.2" y1="0" x2="2.2" y2="0" stroke="#4f4436" strokeWidth="0.85" />
                  <line x1="0" y1="-2.2" x2="0" y2="2.2" stroke="#4f4436" strokeWidth="0.85" />
                </g>
              </g>
            ))}
          </g>
        </g>

        <g ref={truckWaterlineRef} opacity="0">
          <path
            d="M-26 6 Q-17 2 -9 6 Q0 2 9 6 Q17 2 26 6"
            fill="none"
            stroke="#e8f9ff"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="sv-truck-water-wave"
          />
          <path d="M-20 9 Q-10 6 0 9 Q10 6 20 9" fill="none" stroke="#9be0ef" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
};
