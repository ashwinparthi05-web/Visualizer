/**
 * Savanna Wildlife Preserve — Shared 1440×900 World Geometry & Terrain Queries
 * Single source of truth used by both SVG artwork and the 60fps rAF simulation.
 */

export const WORLD_W = 1440;
export const WORLD_H = 900;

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

/** Meandering river centerline from northern hills to southern wetlands. */
export const RIVER_CENTERLINE: Vec2[] = [
  { x: 350, y: -30 },
  { x: 392, y: 78 },
  { x: 472, y: 168 },
  { x: 486, y: 244 },
  { x: 386, y: 312 },
  { x: 405, y: 392 },
  { x: 545, y: 458 },
  { x: 745, y: 500 },
  { x: 960, y: 552 },
  { x: 1098, y: 650 },
  { x: 1085, y: 775 },
  { x: 998, y: 930 },
];

/** River half-width profile roughly matching each centerline node. */
export const RIVER_HALF_WIDTH = 42;

/** Wetlands & Hippo Pool marshy ellipse (middle-right). */
export const HIPPO_POOL = { cx: 1230, cy: 525, rx: 132, ry: 88 };

/** Shallow sandbar crossing points where water looks extra bright & fordable. */
export const SAND_BARS: Vec2[] = [
  { x: 432, y: 280 },
  { x: 640, y: 482 },
  { x: 1072, y: 660 },
];

/** Solid obstacles the truck & animals actively steer around. */
export const OBSTACLES: Obstacle[] = [
  // Top-right Rocky Bluffs & Sandstone Escarpment
  { id: 'bluff-nw', x: 1068, y: 244, r: 74, kind: 'bluff' },
  { id: 'bluff-ne', x: 1265, y: 256, r: 80, kind: 'bluff' },
  { id: 'bluff-se', x: 1345, y: 378, r: 66, kind: 'bluff' },

  // Bottom-left Termite Mound & Red Rock Outcrop
  { id: 'termite-main', x: 132, y: 748, r: 58, kind: 'termite' },
  { id: 'outcrop-sw', x: 72, y: 818, r: 58, kind: 'rock' },

  // Dense Acacia Woodlands core clumps (middle-left)
  { id: 'wood-1', x: 145, y: 472, r: 52, kind: 'woodland' },
  { id: 'wood-2', x: 256, y: 512, r: 44, kind: 'woodland' },

  // River Bend Camp props (bottom-center)
  { id: 'tent-1', x: 726, y: 616, r: 28, kind: 'tent' },
  { id: 'tent-2', x: 834, y: 634, r: 28, kind: 'tent' },
  { id: 'campfire', x: 760, y: 686, r: 19, kind: 'camp' },
  { id: 'solar', x: 858, y: 702, r: 21, kind: 'camp' },
  { id: 'crates', x: 794, y: 716, r: 16, kind: 'camp' },

  // Large standalone boulders scattered around plains/trails
  { id: 'rock-plains', x: 294, y: 254, r: 25, kind: 'rock' },
  { id: 'rock-mid', x: 590, y: 326, r: 24, kind: 'rock' },
  { id: 'rock-east', x: 938, y: 372, r: 28, kind: 'rock' },
  { id: 'rock-south-w', x: 326, y: 642, r: 26, kind: 'rock' },
  { id: 'rock-south-e', x: 922, y: 782, r: 24, kind: 'rock' },
  { id: 'rock-north', x: 564, y: 128, r: 22, kind: 'rock' },

  // Key Acacia tree trunks
  { id: 'tree-p1', x: 136, y: 158, r: 16, kind: 'tree' },
  { id: 'tree-p2', x: 214, y: 204, r: 14, kind: 'tree' },
  { id: 'tree-c1', x: 644, y: 236, r: 18, kind: 'tree' },
  { id: 'tree-c2', x: 862, y: 262, r: 16, kind: 'tree' },
  { id: 'tree-camp', x: 656, y: 632, r: 15, kind: 'tree' },
  { id: 'tree-se', x: 1148, y: 344, r: 15, kind: 'tree' },
];

/** Tall golden savanna grass patches that rustle & slow the truck gently. */
export const GRASS_PATCHES: GrassPatch[] = [
  { x: 215, y: 318, r: 78, tufts: 5 },
  { x: 568, y: 268, r: 72, tufts: 4 },
  { x: 742, y: 365, r: 85, tufts: 5 },
  { x: 465, y: 625, r: 74, tufts: 4 },
  { x: 582, y: 742, r: 68, tufts: 4 },
  { x: 988, y: 462, r: 62, tufts: 4 },
  { x: 1140, y: 718, r: 68, tufts: 4 },
];

/** Pre-placed reactive grass tufts (bend radially when truck passes near). */
export interface GrassTuft {
  x: number;
  y: number;
  h: number;
  phase: number;
  tone: string;
}

export const GRASS_TUFTS: GrassTuft[] = [
  { x: 192, y: 302, h: 16, phase: 0.2, tone: '#8d9b4d' },
  { x: 238, y: 332, h: 18, phase: 1.4, tone: '#7c8d43' },
  { x: 264, y: 294, h: 14, phase: 2.3, tone: '#9aa454' },
  { x: 540, y: 256, h: 17, phase: 0.7, tone: '#88984c' },
  { x: 584, y: 282, h: 15, phase: 2.9, tone: '#98a052' },
  { x: 694, y: 356, h: 18, phase: 1.1, tone: '#7e9045' },
  { x: 748, y: 382, h: 16, phase: 3.7, tone: '#8b9c4d' },
  { x: 786, y: 344, h: 15, phase: 0.4, tone: '#9ca457' },
  { x: 444, y: 612, h: 17, phase: 2.1, tone: '#7f9144' },
  { x: 486, y: 644, h: 19, phase: 4.0, tone: '#6f8440' },
  { x: 548, y: 734, h: 16, phase: 1.7, tone: '#8d9b4c' },
  { x: 602, y: 758, h: 18, phase: 3.2, tone: '#7a8e43' },
  { x: 964, y: 454, h: 15, phase: 0.9, tone: '#85964b' },
  { x: 1004, y: 486, h: 17, phase: 2.6, tone: '#6e8442' },
  { x: 1126, y: 696, h: 19, phase: 1.2, tone: '#5c7c48' },
  { x: 1168, y: 738, h: 17, phase: 3.5, tone: '#64834b' },
  { x: 355, y: 442, h: 18, phase: 0.5, tone: '#65804a' },
  { x: 912, y: 508, h: 17, phase: 2.0, tone: '#5f7e48' },
];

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

/** Living wildlife herd initial positions and gentle patrol ranges. */
export const WILDLIFE_SPECS: WildlifeSpec[] = [
  // Elephants — roaming Great Plains (top-left)
  { id: 'ele-1', kind: 'elephant', homeX: 252, homeY: 162, patrolR: 52, scale: 1.05, speed: 12, phase: 0.0, facing: 1 },
  { id: 'ele-2', kind: 'elephant', homeX: 294, homeY: 186, patrolR: 46, scale: 0.92, speed: 11, phase: 1.7, facing: -1 },
  { id: 'ele-3', kind: 'elephant', homeX: 332, homeY: 158, patrolR: 42, scale: 0.72, speed: 14, phase: 3.1, facing: 1 },
  { id: 'ele-4', kind: 'elephant', homeX: 214, homeY: 196, patrolR: 38, scale: 0.84, speed: 10, phase: 4.5, facing: 1 },

  // Giraffes — central savanna browsing near acacias
  { id: 'gir-1', kind: 'giraffe', homeX: 708, homeY: 288, patrolR: 42, scale: 1.0, speed: 10, phase: 0.4, facing: 1 },
  { id: 'gir-2', kind: 'giraffe', homeX: 760, homeY: 274, patrolR: 44, scale: 0.95, speed: 11, phase: 2.3, facing: -1 },
  { id: 'gir-3', kind: 'giraffe', homeX: 806, homeY: 312, patrolR: 40, scale: 0.82, speed: 12, phase: 4.1, facing: -1 },

  // Zebras — near eastern canyon approach
  { id: 'zeb-1', kind: 'zebra', homeX: 938, homeY: 262, patrolR: 48, scale: 0.96, speed: 18, phase: 0.9, facing: 1 },
  { id: 'zeb-2', kind: 'zebra', homeX: 992, homeY: 280, patrolR: 44, scale: 0.9, speed: 20, phase: 3.4, facing: -1 },

  // Hippos — wading inside the middle-right marshy pool
  { id: 'hip-1', kind: 'hippo', homeX: 1196, homeY: 516, patrolR: 28, scale: 1.0, speed: 7, phase: 0.3, facing: 1 },
  { id: 'hip-2', kind: 'hippo', homeX: 1272, homeY: 534, patrolR: 26, scale: 0.92, speed: 6, phase: 2.8, facing: -1 },

  // Gazelles / Antelope — grazing pairs in open terrain
  { id: 'gaz-1', kind: 'gazelle', homeX: 678, homeY: 162, patrolR: 46, scale: 0.86, speed: 22, phase: 0.6, facing: 1 },
  { id: 'gaz-2', kind: 'gazelle', homeX: 718, homeY: 178, patrolR: 44, scale: 0.82, speed: 24, phase: 2.1, facing: -1 },
  { id: 'gaz-3', kind: 'gazelle', homeX: 1190, homeY: 398, patrolR: 42, scale: 0.9, speed: 20, phase: 3.8, facing: -1 },
  { id: 'gaz-4', kind: 'gazelle', homeX: 1142, homeY: 792, patrolR: 38, scale: 0.92, speed: 21, phase: 5.0, facing: 1 },

  // Birds — soaring over the wetlands & river bend
  { id: 'brd-1', kind: 'bird', homeX: 1148, homeY: 468, patrolR: 72, scale: 0.95, speed: 48, phase: 0.0, facing: 1 },
  { id: 'brd-2', kind: 'bird', homeX: 1228, homeY: 442, patrolR: 68, scale: 0.82, speed: 52, phase: 1.4, facing: 1 },
  { id: 'brd-3', kind: 'bird', homeX: 1082, homeY: 520, patrolR: 64, scale: 0.78, speed: 44, phase: 2.8, facing: -1 },
  { id: 'brd-4', kind: 'bird', homeX: 892, homeY: 492, patrolR: 58, scale: 0.72, speed: 42, phase: 4.1, facing: 1 },
  { id: 'brd-5', kind: 'bird', homeX: 1280, homeY: 490, patrolR: 54, scale: 0.8, speed: 46, phase: 5.2, facing: -1 },

  // Greater Flamingos — wading gracefully along shallow wetland edge
  { id: 'flm-1', kind: 'flamingo', homeX: 1144, homeY: 542, patrolR: 18, scale: 0.95, speed: 8, phase: 0.5, facing: 1 },
  { id: 'flm-2', kind: 'flamingo', homeX: 1170, homeY: 572, patrolR: 16, scale: 0.88, speed: 7, phase: 2.4, facing: -1 },

  // Warthogs — comical trotting duo near Acacia Woodlands & termite mound
  { id: 'wth-1', kind: 'warthog', homeX: 342, homeY: 572, patrolR: 38, scale: 0.96, speed: 19, phase: 1.1, facing: 1 },
  { id: 'wth-2', kind: 'warthog', homeX: 378, homeY: 590, patrolR: 34, scale: 0.78, speed: 21, phase: 3.3, facing: 1 },

  // Nile Crocodile — stealthily drifting near lower river bend sandbar
  { id: 'crc-1', kind: 'croc', homeX: 1088, homeY: 730, patrolR: 22, scale: 1.0, speed: 6, phase: 0.8, facing: -1 },
];

/** Default idle patrol waypoints around River Bend Camp, ford, plains & east trail. */
export const TRUCK_PATROL_ROUTE: Vec2[] = [
  { x: 548, y: 716 },
  { x: 468, y: 632 },
  { x: 416, y: 500 },
  { x: 432, y: 298 }, // river crossing!
  { x: 356, y: 312 },
  { x: 446, y: 256 },
  { x: 598, y: 406 },
  { x: 640, y: 484 }, // river ford #2!
  { x: 648, y: 602 },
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
    x: 560,
    y: 720,
    dsaTag: 'State Hub · Stack',
    note: 'Base camp tents, laundry line, tripod cooking rack & campfire embers.',
  },
  {
    id: 'plains',
    label: 'The Great Plains',
    shortLabel: 'Great Plains',
    x: 312,
    y: 204,
    dsaTag: 'BFS · Floodplain',
    note: 'Wide open northern grasslands where the sketched elephant herd roams.',
  },
  {
    id: 'woodlands',
    label: 'Acacia Woodlands',
    shortLabel: 'Woodlands',
    x: 326,
    y: 536,
    dsaTag: 'DFS · Winding Trail',
    note: 'Dense multi-trunk acacias, scrub bushes & foreground ridged termite mound.',
  },
  {
    id: 'ford',
    label: 'Sandbar River Crossing',
    shortLabel: 'River Ford',
    x: 640,
    y: 482,
    dsaTag: 'Weighted Edge · Drag',
    note: 'Drive across to watch the Defender 4×4 semi-submerge with rippling wakes!',
  },
  {
    id: 'bluffs',
    label: 'Red Rock Bluffs',
    shortLabel: 'Red Bluffs',
    x: 990,
    y: 392,
    dsaTag: 'A* · Avoidance',
    note: 'Towering cross-hatched cliffs — steering tangentially slides cleanly around!',
  },
  {
    id: 'hippo',
    label: 'Wetlands & Hippo Pool',
    shortLabel: 'Hippo Pool',
    x: 1098,
    y: 616,
    dsaTag: 'Wave · Propagation',
    note: 'Lily pads, cattail reeds, wading hippos & soaring flock of wetland birds.',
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

/** Clamp a target inside safe playable map bounds (keeping off wood frame). */
export function clampToMap(x: number, y: number, pad = 42): Vec2 {
  return {
    x: Math.max(pad, Math.min(WORLD_W - pad, x)),
    y: Math.max(pad + 54, Math.min(WORLD_H - pad, y)),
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
