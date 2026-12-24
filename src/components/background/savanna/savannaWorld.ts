/**
 * Savanna Wildlife Preserve — Shared 1440×900 World Geometry & Terrain Queries
 * Single source of truth used by both SVG artwork and the 60fps rAF simulation.
 */

export const WORLD_W = 1440;
export const WORLD_H = 900;
/** Horizon line in savanna-watercolor-map.jpg where sky/distant hills meet walkable Great Plains. */
export const HORIZON_Y = 242;

/**
 * Perspective depth scale factor matching the oblique 3/4 bird's-eye FOV of savanna-watercolor-map.jpg.
 * Near the horizon (y ≈ 242, Great Plains) objects appear ~0.44x; in the foreground (y ≈ 840, Camp HQ) ~1.24x.
 */
export function getDepthScale(y: number): number {
  const t = Math.max(0, Math.min(1, (y - (HORIZON_Y - 12)) / (845 - (HORIZON_Y - 12))));
  return 0.44 + Math.pow(t, 1.06) * 0.8;
}

export interface Vec2 {
  x: number;
  y: number;
}

export interface Obstacle {
  id: string;
  x: number;
  y: number;
  r: number;
  kind: 'rock' | 'bluff' | 'termite' | 'tree' | 'tent' | 'camp' | 'woodland';
}

export interface GrassPatch {
  x: number;
  y: number;
  r: number;
  tufts: number;
}

export interface WildlifeSpec {
  id: string;
  kind: 'elephant' | 'giraffe' | 'zebra' | 'hippo' | 'gazelle' | 'bird' | 'flamingo' | 'warthog' | 'croc';
  homeX: number;
  homeY: number;
  patrolR: number;
  scale: number;
  speed: number;
  phase: number;
  facing: 1 | -1;
}

/** Meandering river centerline aligned pixel-accurately to savanna-watercolor-map.jpg. */
export const RIVER_CENTERLINE: Vec2[] = [
  { x: 650, y: 238 },
  { x: 688, y: 278 },
  { x: 500, y: 332 },
  { x: 560, y: 386 },
  { x: 758, y: 446 },
  { x: 774, y: 502 },
  { x: 582, y: 566 },
  { x: 552, y: 632 },
  { x: 678, y: 688 },
  { x: 892, y: 742 },
  { x: 1034, y: 822 },
  { x: 1055, y: 920 },
];

/** River half-width profile roughly matching each centerline node. */
export const RIVER_HALF_WIDTH = 44;

/** Wetlands & Hippo Pool marshy ellipse (middle-right of painting). */
export const HIPPO_POOL = { cx: 1105, cy: 618, rx: 162, ry: 88 };

/** Shallow sandbar crossing points where water looks extra bright & fordable. */
export const SAND_BARS: Vec2[] = [
  { x: 615, y: 405 },
  { x: 632, y: 545 },
  { x: 850, y: 735 },
];

/** Solid obstacles aligned directly to painted bluffs, mound, tents & key trees. */
export const OBSTACLES: Obstacle[] = [
  // Top-right & mid-right Red Rock Bluffs & Escarpment
  { id: 'bluff-nw', x: 940, y: 248, r: 86, kind: 'bluff' },
  { id: 'bluff-ne', x: 1196, y: 348, r: 102, kind: 'bluff' },
  { id: 'bluff-se', x: 1358, y: 398, r: 92, kind: 'bluff' },

  // Bottom-left Termite Mound Outcrop
  { id: 'termite-main', x: 196, y: 748, r: 84, kind: 'termite' },
  { id: 'outcrop-sw', x: 92, y: 832, r: 78, kind: 'rock' },
  { id: 'outcrop-se', x: 332, y: 848, r: 62, kind: 'rock' },

  // Dense Acacia Woodlands core clumps (middle-left)
  { id: 'wood-1', x: 116, y: 492, r: 66, kind: 'woodland' },
  { id: 'wood-2', x: 238, y: 446, r: 46, kind: 'woodland' },

  // River Bend Camp (HQ) tents & campfire (bottom-center)
  { id: 'tent-1', x: 582, y: 726, r: 30, kind: 'tent' },
  { id: 'campfire', x: 678, y: 748, r: 28, kind: 'camp' },
  { id: 'tent-2', x: 774, y: 726, r: 30, kind: 'tent' },

  // Key Acacia tree trunks & boulders
  { id: 'tree-plains', x: 386, y: 316, r: 22, kind: 'tree' },
  { id: 'tree-mid', x: 566, y: 440, r: 20, kind: 'tree' },
  { id: 'tree-bluff', x: 862, y: 368, r: 22, kind: 'tree' },
  { id: 'tree-wetland', x: 950, y: 502, r: 24, kind: 'tree' },
];

/** Tall golden savanna grass patches where the 4x4 plunges INTO swaying grass! */
export const GRASS_PATCHES: GrassPatch[] = [
  { x: 280, y: 355, r: 82, tufts: 5 },
  { x: 462, y: 508, r: 76, tufts: 5 },
  { x: 782, y: 432, r: 74, tufts: 5 },
  { x: 958, y: 540, r: 72, tufts: 5 },
  { x: 438, y: 716, r: 76, tufts: 5 },
  { x: 878, y: 624, r: 70, tufts: 4 },
  { x: 332, y: 626, r: 74, tufts: 5 },
];

/** Pre-placed reactive grass tufts (bend radially with spring physics when truck enters). */
export interface GrassTuft {
  x: number;
  y: number;
  h: number;
  w: number;
  phase: number;
  tone: string;
  tipTone: string;
  seedHead: boolean;
}

const GRASS_TONES: Array<[string, string]> = [
  ['#7c8a41', '#c7b86e'],
  ['#6d7e39', '#bda95e'],
  ['#889448', '#d4c57a'],
  ['#61763a', '#a8b062'],
  ['#75843f', '#c9b66b'],
  ['#55703f', '#92a85f'],
];

/** Deterministically generate ~70 lush, multi-blade tall grass clumps across every grass patch. */
function generateGrassTufts(): GrassTuft[] {
  const out: GrassTuft[] = [];
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (const patch of GRASS_PATCHES) {
    const count = patch.tufts * 2;
    for (let i = 0; i < count; i += 1) {
      const ang = (Math.PI * 2 * i) / count + (rand() - 0.5) * 0.55;
      const dist = Math.sqrt(rand()) * (patch.r * 0.88);
      const gx = Math.round(patch.x + Math.cos(ang) * dist);
      const gy = Math.round(patch.y + Math.sin(ang) * dist * 0.78);
      const [tone, tipTone] = GRASS_TONES[Math.floor(rand() * GRASS_TONES.length)];
      out.push({
        x: gx,
        y: gy,
        h: Math.round(19 + rand() * 13),
        w: Math.round(10 + rand() * 7),
        phase: rand() * Math.PI * 2,
        tone,
        tipTone,
        seedHead: rand() > 0.42,
      });
    }
  }

  // Extra riverside reed-grass clumps along banks & open trails
  const extras: Array<[number, number, number]> = [
    [355, 442, 24], [382, 468, 22], [492, 535, 25], [648, 412, 23],
    [846, 466, 24], [912, 508, 26], [1048, 562, 25], [516, 682, 23],
    [392, 578, 22], [692, 318, 24], [818, 376, 22], [295, 368, 23],
  ];
  for (let i = 0; i < extras.length; i += 1) {
    const [x, y, h] = extras[i];
    const [tone, tipTone] = GRASS_TONES[(i + 2) % GRASS_TONES.length];
    out.push({ x, y, h, w: 13, phase: i * 0.73, tone, tipTone, seedHead: i % 2 === 0 });
  }

  // Sort back-to-front by Y for natural painter's depth order
  out.sort((a, b) => a.y - b.y);
  return out;
}

export const GRASS_TUFTS: GrassTuft[] = generateGrassTufts();

/** Scenic acacia tree positions for watercolor artwork (matching OBSTACLES trunks). */
export const ACACIA_TREES: Array<{ x: number; y: number; s: number }> = [
  { x: 136, y: 158, s: 1.05 },
  { x: 214, y: 204, s: 0.85 },
  { x: 68, y: 256, s: 0.78 },
  { x: 644, y: 236, s: 1.1 },
  { x: 862, y: 262, s: 0.92 },
  { x: 656, y: 632, s: 0.95 },
  { x: 926, y: 616, s: 0.82 },
  { x: 1148, y: 344, s: 0.92 },
  { x: 472, y: 786, s: 0.98 },
  // Woodlands cluster
  { x: 118, y: 442, s: 1.15 },
  { x: 186, y: 484, s: 1.05 },
  { x: 248, y: 452, s: 0.95 },
  { x: 102, y: 526, s: 1.0 },
  { x: 222, y: 536, s: 1.1 },
  { x: 294, y: 520, s: 0.85 },
];

/** Living wildlife herd initial positions aligned to painted savanna zones. */
export const WILDLIFE_SPECS: WildlifeSpec[] = [
  // Elephants — roaming The Great Plains (top-left)
  { id: 'ele-1', kind: 'elephant', homeX: 282, homeY: 298, patrolR: 54, scale: 1.0, speed: 12, phase: 0.0, facing: 1 },
  { id: 'ele-2', kind: 'elephant', homeX: 332, homeY: 318, patrolR: 46, scale: 0.88, speed: 11, phase: 1.7, facing: -1 },
  { id: 'ele-3', kind: 'elephant', homeX: 236, homeY: 322, patrolR: 42, scale: 0.72, speed: 14, phase: 3.1, facing: 1 },
  { id: 'ele-4', kind: 'elephant', homeX: 432, homeY: 288, patrolR: 40, scale: 0.84, speed: 10, phase: 4.5, facing: 1 },

  // Giraffes — browsing central-east savanna near acacias
  { id: 'gir-1', kind: 'giraffe', homeX: 808, homeY: 418, patrolR: 44, scale: 0.98, speed: 10, phase: 0.4, facing: 1 },
  { id: 'gir-2', kind: 'giraffe', homeX: 862, homeY: 436, patrolR: 44, scale: 0.92, speed: 11, phase: 2.3, facing: -1 },
  { id: 'gir-3', kind: 'giraffe', homeX: 742, homeY: 356, patrolR: 40, scale: 0.8, speed: 12, phase: 4.1, facing: -1 },

  // Zebras — grazing near Red Rock Bluffs approach
  { id: 'zeb-1', kind: 'zebra', homeX: 966, homeY: 462, patrolR: 48, scale: 0.94, speed: 18, phase: 0.9, facing: 1 },
  { id: 'zeb-2', kind: 'zebra', homeX: 1028, homeY: 486, patrolR: 44, scale: 0.88, speed: 20, phase: 3.4, facing: -1 },

  // Hippos — wading inside the painted Wetlands & Hippo Pool
  { id: 'hip-1', kind: 'hippo', homeX: 1068, homeY: 618, patrolR: 30, scale: 0.98, speed: 7, phase: 0.3, facing: 1 },
  { id: 'hip-2', kind: 'hippo', homeX: 1152, homeY: 638, patrolR: 28, scale: 0.9, speed: 6, phase: 2.8, facing: -1 },

  // Gazelles / Antelope — grazing pairs in open terrain
  { id: 'gaz-1', kind: 'gazelle', homeX: 625, homeY: 326, patrolR: 46, scale: 0.82, speed: 22, phase: 0.6, facing: 1 },
  { id: 'gaz-2', kind: 'gazelle', homeX: 668, homeY: 344, patrolR: 44, scale: 0.78, speed: 24, phase: 2.1, facing: -1 },
  { id: 'gaz-3', kind: 'gazelle', homeX: 468, homeY: 486, patrolR: 42, scale: 0.88, speed: 20, phase: 3.8, facing: -1 },
  { id: 'gaz-4', kind: 'gazelle', homeX: 834, homeY: 576, patrolR: 38, scale: 0.88, speed: 21, phase: 5.0, facing: 1 },

  // Birds — soaring at altitude over the wetlands & river bend
  { id: 'brd-1', kind: 'bird', homeX: 1098, homeY: 540, patrolR: 76, scale: 0.95, speed: 48, phase: 0.0, facing: 1 },
  { id: 'brd-2', kind: 'bird', homeX: 1188, homeY: 518, patrolR: 70, scale: 0.82, speed: 52, phase: 1.4, facing: 1 },
  { id: 'brd-3', kind: 'bird', homeX: 1030, homeY: 586, patrolR: 64, scale: 0.78, speed: 44, phase: 2.8, facing: -1 },
  { id: 'brd-4', kind: 'bird', homeX: 860, homeY: 540, patrolR: 58, scale: 0.72, speed: 42, phase: 4.1, facing: 1 },
  { id: 'brd-5', kind: 'bird', homeX: 1236, homeY: 562, patrolR: 54, scale: 0.8, speed: 46, phase: 5.2, facing: -1 },

  // Greater Flamingos — wading gracefully along shallow wetland edge
  { id: 'flm-1', kind: 'flamingo', homeX: 984, homeY: 626, patrolR: 18, scale: 0.92, speed: 8, phase: 0.5, facing: 1 },
  { id: 'flm-2', kind: 'flamingo', homeX: 1014, homeY: 652, patrolR: 16, scale: 0.86, speed: 7, phase: 2.4, facing: -1 },

  // Warthogs — trotting near Acacia Woodlands & termite mound trail
  { id: 'wth-1', kind: 'warthog', homeX: 332, homeY: 608, patrolR: 38, scale: 0.94, speed: 19, phase: 1.1, facing: 1 },
  { id: 'wth-2', kind: 'warthog', homeX: 368, homeY: 632, patrolR: 34, scale: 0.78, speed: 21, phase: 3.3, facing: 1 },

  // Nile Crocodile — stealthily drifting near lower river bend
  { id: 'crc-1', kind: 'croc', homeX: 942, homeY: 742, patrolR: 22, scale: 0.96, speed: 6, phase: 0.8, facing: -1 },
];

/** Default idle patrol waypoints around River Bend Camp, trails, tall grass & river fords. */
export const TRUCK_PATROL_ROUTE: Vec2[] = [
  { x: 486, y: 742 },
  { x: 358, y: 644 },
  { x: 454, y: 522 },
  { x: 632, y: 545 }, // river crossing!
  { x: 786, y: 452 },
  { x: 892, y: 542 },
  { x: 850, y: 735 }, // lower river ford!
  { x: 688, y: 690 },
  { x: 518, y: 716 },
];

export interface ZoneWaypoint {
  id: string;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
  dsaTag: string;
  note: string;
}

export const ZONE_WAYPOINTS: ZoneWaypoint[] = [
  {
    id: 'hq',
    label: 'River Bend Camp (HQ)',
    shortLabel: 'Camp HQ',
    x: 486,
    y: 742,
    dsaTag: 'State Hub · Stack',
    note: 'Base camp tents, tripod cooking rack, wooden crates & glowing campfire.',
  },
  {
    id: 'plains',
    label: 'The Great Plains',
    shortLabel: 'Great Plains',
    x: 318,
    y: 326,
    dsaTag: 'BFS · Floodplain',
    note: 'Wide sunlit northern grasslands where the elephant herd roams.',
  },
  {
    id: 'woodlands',
    label: 'Acacia Woodlands',
    shortLabel: 'Woodlands',
    x: 332,
    y: 598,
    dsaTag: 'DFS · Winding Trail',
    note: 'Dense multi-trunk acacias, tall parting grasses & termite mound outcrop.',
  },
  {
    id: 'ford',
    label: 'Sandbar River Crossing',
    shortLabel: 'River Ford',
    x: 632,
    y: 545,
    dsaTag: 'Weighted Edge · Drag',
    note: 'Drive across to watch the Defender 4×4 semi-submerge with rippling wakes!',
  },
  {
    id: 'bluffs',
    label: 'Red Rock Bluffs',
    shortLabel: 'Red Bluffs',
    x: 968,
    y: 446,
    dsaTag: 'A* · Avoidance',
    note: 'Towering cross-hatched sandstone cliffs — steering slides smoothly around!',
  },
  {
    id: 'hippo',
    label: 'Wetlands & Hippo Pool',
    shortLabel: 'Hippo Pool',
    x: 980,
    y: 650,
    dsaTag: 'Wave · Propagation',
    note: 'Lily pads, cattail reeds, wading hippos, flamingos & soaring birds.',
  },
];

export function getZoneName(x: number, y: number, waterDepth: number): string {
  if (waterDepth > 0.14) {
    return Math.hypot(x - HIPPO_POOL.cx, y - HIPPO_POOL.cy) < 130
      ? 'Wetlands & Hippo Pool'
      : 'Meandering River Crossing';
  }
  if (x < 420 && y < 340) return 'The Great Plains';
  if (x < 420 && y >= 340) return 'Acacia Woodlands';
  if (x > 960 && y < 440) return 'Red Rock Bluffs';
  if (x > 960 && y >= 440) return 'Wetlands & Hippo Pool';
  if (y > 570 && x > 490 && x < 920) return 'River Bend Camp (HQ)';
  return 'Central Savanna Trail';
}

/** Smooth shortest distance from point P to segment AB. */
function distToSegment(px: number, py: number, ax: number, ay: number, bx: number, by: number): number {
  const vx = bx - ax;
  const vy = by - ay;
  const wx = px - ax;
  const wy = py - ay;
  const lenSq = vx * vx + vy * vy || 1;
  const t = Math.max(0, Math.min(1, (wx * vx + wy * vy) / lenSq));
  const dx = px - (ax + t * vx);
  const dy = py - (ay + t * vy);
  return Math.hypot(dx, dy);
}

/**
 * Water depth query in [0, 1]:
 * 0 = dry ground, (0..1] = river or hippo pool crossing (truck semi-submerges!).
 */
export function getWaterDepth(x: number, y: number): number {
  let minD = Infinity;
  for (let i = 0; i < RIVER_CENTERLINE.length - 1; i += 1) {
    const a = RIVER_CENTERLINE[i];
    const b = RIVER_CENTERLINE[i + 1];
    const d = distToSegment(x, y, a.x, a.y, b.x, b.y);
    if (d < minD) minD = d;
  }

  // Shallow sandbar check makes river feel slightly gentler right at crossings
  let depth = Math.max(0, 1 - minD / RIVER_HALF_WIDTH);
  if (depth > 0) {
    for (const bar of SAND_BARS) {
      const bd = Math.hypot(x - bar.x, y - bar.y);
      if (bd < 34) {
        depth = Math.min(depth, 0.42 + (bd / 34) * 0.25);
      }
    }
  }

  // Marshy wetlands hippo pool
  const hx = (x - HIPPO_POOL.cx) / HIPPO_POOL.rx;
  const hy = (y - HIPPO_POOL.cy) / HIPPO_POOL.ry;
  const hd = Math.hypot(hx, hy);
  if (hd < 1) {
    depth = Math.max(depth, Math.min(1, (1 - hd) * 1.45));
  }

  return Math.max(0, Math.min(1, depth));
}

/** Returns grass density [0, 1] at world point (x, y). */
export function getGrassDensity(x: number, y: number): number {
  let d = 0;
  for (const p of GRASS_PATCHES) {
    const dist = Math.hypot(x - p.x, y - p.y);
    if (dist < p.r) {
      d = Math.max(d, 1 - dist / p.r);
    }
  }
  return d;
}

/**
 * Smooth terrain elevation query in [0, 1] (maps roughly to 1020m river valley → 1260m escarpment).
 * Used to tilt the 2.5D truck naturally over hills, dips, and carved riverbanks.
 */
export function getElevation(x: number, y: number): number {
  let h = 0.42;
  // Northern foothills rise gently
  h += Math.max(0, (220 - y) / 220) * 0.24;
  // Red Rock Bluffs plateau (top-right)
  const bluffDist = Math.hypot((x - 1220) / 250, (y - 290) / 170);
  if (bluffDist < 1.25) h += (1 - bluffDist / 1.25) * 0.42;
  // Southwest outcrop mound
  const swDist = Math.hypot((x - 120) / 180, (y - 780) / 140);
  if (swDist < 1.2) h += (1 - swDist / 1.2) * 0.28;
  // Gentle central savanna rise around camp
  const campDist = Math.hypot((x - 760) / 220, (y - 660) / 130);
  if (campDist < 1) h += (1 - campDist) * 0.12;
  // Carved river valley depression
  const water = getWaterDepth(x, y);
  h -= water * 0.34;
  return Math.max(0, Math.min(1, h));
}

/** Clamp a target inside safe playable map bounds (strictly below horizon & inside parchment border). */
export function clampToMap(x: number, y: number, pad = 42): Vec2 {
  return {
    x: Math.max(pad, Math.min(WORLD_W - pad, x)),
    y: Math.max(HORIZON_Y + 8, Math.min(WORLD_H - pad, y)),
  };
}

/** Map viewport client (x, y) to SVG world (x, y) using preserveAspectRatio="xMidYMid slice". */
export function clientToWorld(clientX: number, clientY: number, vw: number, vh: number): Vec2 {
  const scale = Math.max(vw / WORLD_W, vh / WORLD_H);
  const offsetX = (vw - WORLD_W * scale) / 2;
  const offsetY = (vh - WORLD_H * scale) / 2;
  return {
    x: (clientX - offsetX) / scale,
    y: (clientY - offsetY) / scale,
  };
}

/** Smooth obstacle-avoiding steering vector toward `goal` from `pos`. */
export function computeAvoidanceForce(
  px: number,
  py: number,
  desiredDx: number,
  desiredDy: number,
  entityRadius: number,
  extraBlocker?: { x: number; y: number; r: number } | null
): Vec2 {
  let fx = 0;
  let fy = 0;
  const mag = Math.hypot(desiredDx, desiredDy) || 1;
  const dirX = desiredDx / mag;
  const dirY = desiredDy / mag;

  const checkObstacle = (ox: number, oy: number, or: number, weight = 1) => {
    const dx = px - ox;
    const dy = py - oy;
    const dist = Math.hypot(dx, dy) || 0.001;
    const safeDist = or + entityRadius + 30;
    if (dist < safeDist) {
      const strength = ((safeDist - dist) / safeDist) * 2.4 * weight;
      const nx = dx / dist;
      const ny = dy / dist;
      // Direct push away
      fx += nx * strength;
      fy += ny * strength;

      // Tangential slide force when obstacle sits directly ahead along desired path
      const approach = -(nx * dirX + ny * dirY);
      if (approach > 0.15) {
        const tx = -ny;
        const ty = nx;
        const side = tx * dirX + ty * dirY >= 0 ? 1 : -1;
        fx += tx * side * strength * 1.45;
        fy += ty * side * strength * 1.45;
      }
    }
  };

  for (const obs of OBSTACLES) {
    checkObstacle(obs.x, obs.y, obs.r, obs.kind === 'bluff' || obs.kind === 'termite' ? 1.35 : 1);
  }
  if (extraBlocker) {
    checkObstacle(extraBlocker.x, extraBlocker.y, extraBlocker.r, 1.5);
  }

  return { x: fx, y: fy };
}

/** Resolve hard circle overlap so entities never clip inside solid rocks/bluffs/tents. */
export function pushOutOfObstacles(x: number, y: number, entityRadius: number): Vec2 {
  let rx = x;
  let ry = y;
  for (let pass = 0; pass < 2; pass += 1) {
    for (const obs of OBSTACLES) {
      const dx = rx - obs.x;
      const dy = ry - obs.y;
      const dist = Math.hypot(dx, dy) || 0.001;
      const minD = obs.r + entityRadius;
      if (dist < minD) {
        rx = obs.x + (dx / dist) * minD;
        ry = obs.y + (dy / dist) * minD;
      }
    }
  }
  return clampToMap(rx, ry, 42);
}

/** Build smooth SVG quadratic path string for the river centerline. */
export function buildSmoothPath(pts: Vec2[]): string {
  if (pts.length === 0) return '';
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i += 1) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    const my = (pts[i].y + pts[i + 1].y) / 2;
    d += ` Q ${pts[i].x} ${pts[i].y} ${mx} ${my}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}
