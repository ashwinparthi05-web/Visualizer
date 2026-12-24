export type AdventureWorldId =
  | 'array'
  | 'stack'
  | 'queue'
  | 'tree'
  | 'graph'
  | 'sort'
  | 'recursion'
  | 'hash'
  | 'heap'
  | 'dp';

export interface AdventureMission {
  id: number;
  name: string;
  objective: string;
  trigger: string;
  targetCount: number;
  xp: number;
}

export interface AdventureWorldMeta {
  id: AdventureWorldId;
  order: number;
  name: string;
  icon: string;
  concept: string;
  description: string;
  accent: string;
  difficulty: 1 | 2 | 3 | 4;
  studioAlgoId: string;
  tags: string[];
  missions: AdventureMission[];
  boss: {
    name: string;
    objective: string;
    trigger: string;
    targetCount: number;
    xp: number;
  };
}

export interface AchievementMeta {
  id: string;
  name: string;
  desc: string;
  xp: number;
  icon: string;
}

export interface DailyChallengeMeta {
  id: number;
  worldId: AdventureWorldId;
  title: string;
  prompt: string;
  xp: number;
}

export interface AdventureSaveState {
  adventureXp: number;
  worldScores: Record<string, number>;
  worldOps: Record<string, number>;
  missionProgress: Record<string, Record<string, number>>;
  completedMissions: Record<string, number[]>;
  bossDefeated: Record<string, boolean>;
  unlockedAchievements: string[];
  completedDailies: number[];
}

export const ADVENTURE_WORLDS: AdventureWorldMeta[] = [
  {
    id: 'array',
    order: 1,
    name: 'Array Forest',
    icon: '🌲',
    concept: 'Arrays & Searching',
    description: 'Insert, remove, sort, and hunt values across a glowing living grove of indexed elements.',
    accent: '#10B981',
    difficulty: 1,
    studioAlgoId: 'binary-search-iterative',
    tags: ['Insert', 'Delete', 'Linear Search', 'Binary Search', 'Sort'],
    missions: [
      { id: 1, name: 'First Steps', objective: 'Insert 3 elements into the grove', trigger: 'array:insert', targetCount: 3, xp: 50 },
      { id: 2, name: 'The Linear Hunt', objective: 'Run Linear Search twice', trigger: 'array:linear', targetCount: 2, xp: 75 },
      { id: 3, name: 'Order Restored', objective: 'Sort the forest ascending', trigger: 'array:sort', targetCount: 1, xp: 100 },
      { id: 4, name: 'Binary Precision', objective: 'Locate a value using Binary Search', trigger: 'array:binary', targetCount: 1, xp: 150 },
      { id: 5, name: 'Clean Pruning', objective: 'Remove an element from the array', trigger: 'array:delete', targetCount: 1, xp: 80 },
    ],
    boss: { name: 'The Unsorted Colossus', objective: 'Complete 3 sorts or binary hunts', trigger: 'array:boss', targetCount: 3, xp: 300 },
  },
  {
    id: 'stack',
    order: 2,
    name: 'Stack Volcano',
    icon: '🌋',
    concept: 'Stacks & LIFO',
    description: 'Push glowing lava blocks, launch pops upward, peek the top, and survive stack overflows.',
    accent: '#F97316',
    difficulty: 1,
    studioAlgoId: 'stack-operations',
    tags: ['PUSH', 'POP', 'PEEK', 'LIFO', 'Overflow'],
    missions: [
      { id: 1, name: 'First Magma', objective: 'PUSH 3 blocks onto the stack', trigger: 'stack:push', targetCount: 3, xp: 50 },
      { id: 2, name: 'Eruption Pop', objective: 'POP 2 blocks from the top', trigger: 'stack:pop', targetCount: 2, xp: 75 },
      { id: 3, name: 'Crater Peek', objective: 'PEEK the top element', trigger: 'stack:peek', targetCount: 1, xp: 60 },
      { id: 4, name: 'Thermal Surge', objective: 'Trigger a Stack Overflow (cap 9)', trigger: 'stack:overflow', targetCount: 1, xp: 150 },
      { id: 5, name: 'Total Eruption', objective: 'CLEAR the entire volcano', trigger: 'stack:clear', targetCount: 1, xp: 120 },
    ],
    boss: { name: 'Stack Overflow Dragon', objective: 'Push 6 blocks without crashing', trigger: 'stack:push', targetCount: 6, xp: 300 },
  },
  {
    id: 'queue',
    order: 3,
    name: 'Queue Railway',
    icon: '🚂',
    concept: 'Queues & FIFO',
    description: 'Dispatch colorful passenger cars along neon rails obeying strict First-In First-Out scheduling.',
    accent: '#3B82F6',
    difficulty: 1,
    studioAlgoId: 'circular-queue',
    tags: ['ENQUEUE', 'DEQUEUE', 'PEEK', 'FIFO', 'O(1)'],
    missions: [
      { id: 1, name: 'All Aboard', objective: 'ENQUEUE 3 passenger cars', trigger: 'queue:enqueue', targetCount: 3, xp: 50 },
      { id: 2, name: 'Express Departure', objective: 'DEQUEUE 2 cars from the front', trigger: 'queue:dequeue', targetCount: 2, xp: 75 },
      { id: 3, name: 'Ticket Check', objective: 'PEEK the front passenger', trigger: 'queue:peek', targetCount: 1, xp: 60 },
      { id: 4, name: 'Full Platform', objective: 'Enqueue 6 total cars', trigger: 'queue:enqueue', targetCount: 6, xp: 120 },
      { id: 5, name: 'Night Yard Clear', objective: 'Clear all cars from the track', trigger: 'queue:clear', targetCount: 1, xp: 100 },
    ],
    boss: { name: 'The Deadlock Train', objective: 'Dequeue 4 cars cleanly in FIFO order', trigger: 'queue:dequeue', targetCount: 4, xp: 300 },
  },
  {
    id: 'tree',
    order: 4,
    name: 'Tree Kingdom',
    icon: '🏰',
    concept: 'BST & Traversals',
    description: 'Grow a royal Binary Search Tree, trace search paths, and parade through all four traversal orders.',
    accent: '#A855F7',
    difficulty: 2,
    studioAlgoId: 'avl-tree',
    tags: ['BST', 'Inorder', 'Preorder', 'Postorder', 'Level-Order'],
    missions: [
      { id: 1, name: 'Planting Seeds', objective: 'Insert 2 new BST nodes', trigger: 'tree:insert', targetCount: 2, xp: 75 },
      { id: 2, name: 'Royal Search', objective: 'Search for a key in the BST', trigger: 'tree:search', targetCount: 1, xp: 80 },
      { id: 3, name: 'Inorder Parade', objective: 'Run Inorder (sorted) traversal', trigger: 'tree:inorder', targetCount: 1, xp: 120 },
      { id: 4, name: 'Pre & Post Walks', objective: 'Run Preorder or Postorder twice', trigger: 'tree:dfstrav', targetCount: 2, xp: 150 },
      { id: 5, name: 'Castle Levels', objective: 'Run Level-Order BFS traversal', trigger: 'tree:level', targetCount: 1, xp: 120 },
    ],
    boss: { name: 'The Unbalanced Tyrant', objective: 'Run all 3 traversal runs (In/Pre/Post)', trigger: 'tree:trav_any', targetCount: 3, xp: 350 },
  },
  {
    id: 'graph',
    order: 5,
    name: 'Graph City',
    icon: '🌆',
    concept: 'Graphs & Pathfinding',
    description: 'Drag glowing city districts freely across the skyline and run live BFS, DFS, and Dijkstra pathfinding.',
    accent: '#F59E0B',
    difficulty: 3,
    studioAlgoId: 'dijkstra',
    tags: ['BFS', 'DFS', 'Dijkstra', 'Draggable', 'O(V+E)'],
    missions: [
      { id: 1, name: 'Urban Expansion', objective: 'Add a new city node', trigger: 'graph:addnode', targetCount: 1, xp: 75 },
      { id: 2, name: 'Wavefront Scan', objective: 'Run BFS across the city', trigger: 'graph:bfs', targetCount: 1, xp: 120 },
      { id: 3, name: 'Deep Explorer', objective: 'Run DFS through all districts', trigger: 'graph:dfs', targetCount: 1, xp: 120 },
      { id: 4, name: 'Golden Route', objective: 'Find shortest path with Dijkstra', trigger: 'graph:dijkstra', targetCount: 1, xp: 180 },
      { id: 5, name: 'City Architect', objective: 'Reposition nodes via mouse drag', trigger: 'graph:drag', targetCount: 1, xp: 60 },
    ],
    boss: { name: 'The Traffic Overlord', objective: 'Run 3 total graph algorithms', trigger: 'graph:algo', targetCount: 3, xp: 400 },
  },
  {
    id: 'sort',
    order: 6,
    name: 'Sorting Colosseum',
    icon: '⚔️',
    concept: 'Sorting Algorithms',
    description: 'Pit Bubble, Selection, Insertion, and Quick Sort head-to-head watching live comparisons and swaps.',
    accent: '#06B6D4',
    difficulty: 2,
    studioAlgoId: 'quick-sort-lomuto',
    tags: ['Bubble', 'Selection', 'Insertion', 'Quick', 'Race'],
    missions: [
      { id: 1, name: 'Bubble Brawl', objective: 'Complete a Bubble Sort run', trigger: 'sort:bubble', targetCount: 1, xp: 100 },
      { id: 2, name: 'Selection Showdown', objective: 'Prepare & run Selection Sort', trigger: 'sort:selection', targetCount: 1, xp: 100 },
      { id: 3, name: 'Insertion Trial', objective: 'Prepare & run Insertion Sort', trigger: 'sort:insertion', targetCount: 1, xp: 120 },
      { id: 4, name: 'Quick Champion', objective: 'Prepare & run Quick Sort', trigger: 'sort:quick', targetCount: 1, xp: 160 },
      { id: 5, name: 'Fresh Arena', objective: 'Randomize the bars and re-race', trigger: 'sort:shuffle', targetCount: 1, xp: 60 },
    ],
    boss: { name: 'The Algorithm Titan', objective: 'Finish 2 full sorting battles', trigger: 'sort:done', targetCount: 2, xp: 400 },
  },
  {
    id: 'recursion',
    order: 7,
    name: 'Recursion Temple',
    icon: '🏛️',
    concept: 'Recursion & Hanoi',
    description: 'Watch call stacks rise and unwind across Fibonacci, Factorial, and animated Tower of Hanoi disks.',
    accent: '#EC4899',
    difficulty: 3,
    studioAlgoId: 'merge-sort-top-down',
    tags: ['Fibonacci', 'Factorial', 'Hanoi', 'Call Stack'],
    missions: [
      { id: 1, name: 'Base Case Echo', objective: 'Trace Fibonacci recursion', trigger: 'rec:fib', targetCount: 1, xp: 100 },
      { id: 2, name: 'Factorial Descent', objective: 'Run Factorial call stack trace', trigger: 'rec:fact', targetCount: 1, xp: 100 },
      { id: 3, name: 'Peg Setup', objective: 'Initialize Tower of Hanoi', trigger: 'rec:hanoi_init', targetCount: 1, xp: 75 },
      { id: 4, name: 'Single Move', objective: 'Step a Hanoi disk manually', trigger: 'rec:hanoi_step', targetCount: 2, xp: 80 },
      { id: 5, name: 'Ancient Architect', objective: 'Auto-solve Tower of Hanoi', trigger: 'rec:hanoi_done', targetCount: 1, xp: 200 },
    ],
    boss: { name: 'The Infinite Regress', objective: 'Complete both Fibonacci and Hanoi', trigger: 'rec:boss', targetCount: 2, xp: 420 },
  },
  {
    id: 'hash',
    order: 8,
    name: 'Hash Cyber Arena',
    icon: '💻',
    concept: 'Hash Maps & Collisions',
    description: 'Hash keys mod 11 into glowing chained buckets, handle live collisions, and monitor load factor.',
    accent: '#22C55E',
    difficulty: 2,
    studioAlgoId: 'separate-chaining',
    tags: ['hash mod 11', 'Chaining', 'Collision', 'Load Factor'],
    missions: [
      { id: 1, name: 'First Hash', objective: 'Insert 3 keys into the table', trigger: 'hash:insert', targetCount: 3, xp: 60 },
      { id: 2, name: 'Collision Course', objective: 'Trigger a bucket collision', trigger: 'hash:collision', targetCount: 1, xp: 120 },
      { id: 3, name: 'Direct Lookup', objective: 'Search for an existing key', trigger: 'hash:search', targetCount: 1, xp: 80 },
      { id: 4, name: 'Chain Pruning', objective: 'Delete a key from a chain', trigger: 'hash:delete', targetCount: 1, xp: 80 },
      { id: 5, name: 'Wipe Slate', objective: 'Clear all hash buckets', trigger: 'hash:clear', targetCount: 1, xp: 60 },
    ],
    boss: { name: 'Hash Collision Storm', objective: 'Trigger 2 collisions and resolve cleanly', trigger: 'hash:collision', targetCount: 2, xp: 350 },
  },
  {
    id: 'heap',
    order: 9,
    name: 'Heap Mountain',
    icon: '⛰️',
    concept: 'Heaps & Priority Queues',
    description: 'Climb the priority summit with synchronized tree & array views—flip live between Min-Heap and Max-Heap.',
    accent: '#FB923C',
    difficulty: 3,
    studioAlgoId: 'binary-min-heap',
    tags: ['Min-Heap', 'Max-Heap', 'Sift-Up', 'Extract', 'Heapify'],
    missions: [
      { id: 1, name: 'Base Camp Push', objective: 'Insert 2 values into the heap', trigger: 'heap:insert', targetCount: 2, xp: 75 },
      { id: 2, name: 'Summit Extract', objective: 'Extract the root min/max twice', trigger: 'heap:extract', targetCount: 2, xp: 120 },
      { id: 3, name: 'Polarity Flip', objective: 'Toggle between Min & Max Heap', trigger: 'heap:toggle', targetCount: 1, xp: 100 },
      { id: 4, name: 'Linear Build', objective: "Run Floyd's O(n) Heapify", trigger: 'heap:heapify', targetCount: 1, xp: 140 },
      { id: 5, name: 'Ridge Runner', objective: 'Insert 4 total values', trigger: 'heap:insert', targetCount: 4, xp: 120 },
    ],
    boss: { name: 'The Avalanche Engine', objective: 'Perform 3 root extractions', trigger: 'heap:extract', targetCount: 3, xp: 420 },
  },
  {
    id: 'dp',
    order: 10,
    name: 'DP Time Realm',
    icon: '⏳',
    concept: 'Dynamic Programming',
    description: 'Fill Coin Change, LCS, and 0/1 Knapsack tables cell-by-cell witnessing optimal substructure unfold.',
    accent: '#38BDF8',
    difficulty: 4,
    studioAlgoId: 'longest-common-subsequence',
    tags: ['Coin Change', 'LCS', '0/1 Knapsack', 'Tabulation'],
    missions: [
      { id: 1, name: 'Coin Timeline', objective: 'Run Coin Change DP table', trigger: 'dp:coin', targetCount: 1, xp: 120 },
      { id: 2, name: 'Common Thread', objective: 'Solve LCS matrix animation', trigger: 'dp:lcs', targetCount: 1, xp: 150 },
      { id: 3, name: 'Vault Matrix', objective: 'Solve 0/1 Knapsack DP', trigger: 'dp:knapsack', targetCount: 1, xp: 180 },
      { id: 4, name: 'Step Chronometer', objective: 'Advance 3 cells manually', trigger: 'dp:step', targetCount: 3, xp: 100 },
      { id: 5, name: 'Full Solution', objective: 'Finish filling any DP matrix', trigger: 'dp:done', targetCount: 1, xp: 160 },
    ],
    boss: { name: 'The Temporal Optimizer', objective: 'Complete 2 full DP table solves', trigger: 'dp:done', targetCount: 2, xp: 500 },
  },
];

export const ACHIEVEMENTS: AchievementMeta[] = [
  { id: 'first_insert', name: 'First Element', desc: 'Insert your first element in Array Forest', xp: 25, icon: '🌱' },
  { id: 'first_sort', name: 'Sorter', desc: 'Complete a sort battle in Sorting Colosseum', xp: 50, icon: '⚔️' },
  { id: 'bfs_master', name: 'BFS Navigator', desc: 'Run Breadth-First Search in Graph City', xp: 100, icon: '🌊' },
  { id: 'stack_overflow', name: 'Overflow Survivor', desc: 'Trigger a Stack Overflow in Stack Volcano', xp: 75, icon: '🌋' },
  { id: 'hanoi_solver', name: 'Ancient Architect', desc: 'Complete Tower of Hanoi in Recursion Temple', xp: 150, icon: '🏛️' },
  { id: 'tree_walker', name: 'Royal Chronicler', desc: 'Run any BST traversal in Tree Kingdom', xp: 100, icon: '👑' },
  { id: 'hash_collider', name: 'Collision Handler', desc: 'Trigger and chain a collision in Hash Arena', xp: 120, icon: '💥' },
  { id: 'heap_master', name: 'Summit Climber', desc: 'Flip between Min-Heap and Max-Heap', xp: 100, icon: '⛰️' },
  { id: 'dp_legend', name: 'DP Legend', desc: 'Complete a full DP table in DP Time Realm', xp: 250, icon: '⏳' },
  { id: 'world_explorer', name: 'World Conqueror', desc: 'Earn score across 5+ Adventure Worlds', xp: 400, icon: '🏆' },
];

export const DAILY_CHALLENGES: DailyChallengeMeta[] = [
  { id: 1, worldId: 'array', title: 'Forest Binary Sprint', prompt: 'Sort Array Forest then find any element via Binary Search.', xp: 100 },
  { id: 2, worldId: 'stack', title: 'Magma Overflow Test', prompt: 'Push blocks until Stack Volcano triggers overflow warning.', xp: 90 },
  { id: 3, worldId: 'graph', title: 'Shortest City Route', prompt: 'Drag a node in Graph City and run Dijkstra shortest path.', xp: 120 },
  { id: 4, worldId: 'recursion', title: 'Tower of Hanoi Trial', prompt: 'Auto-solve or step through Tower of Hanoi in Recursion Temple.', xp: 140 },
  { id: 5, worldId: 'dp', title: 'Knapsack Time Fill', prompt: 'Solve the 0/1 Knapsack DP matrix in DP Time Realm.', xp: 150 },
];

const SAVE_KEY = 'algovista_adventure_v1';

export const EMPTY_ADVENTURE_SAVE: AdventureSaveState = {
  adventureXp: 0,
  worldScores: {},
  worldOps: {},
  missionProgress: {},
  completedMissions: {},
  bossDefeated: {},
  unlockedAchievements: [],
  completedDailies: [],
};

export function loadAdventureSave(): AdventureSaveState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return EMPTY_ADVENTURE_SAVE;
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return EMPTY_ADVENTURE_SAVE;
    const parsed = JSON.parse(raw) as Partial<AdventureSaveState>;
    return {
      adventureXp: typeof parsed.adventureXp === 'number' ? parsed.adventureXp : 0,
      worldScores: parsed.worldScores ?? {},
      worldOps: parsed.worldOps ?? {},
      missionProgress: parsed.missionProgress ?? {},
      completedMissions: parsed.completedMissions ?? {},
      bossDefeated: parsed.bossDefeated ?? {},
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      completedDailies: Array.isArray(parsed.completedDailies) ? parsed.completedDailies : [],
    };
  } catch {
    return EMPTY_ADVENTURE_SAVE;
  }
}

export function saveAdventureSave(state: AdventureSaveState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore restricted storage
  }
}

/**
 * Game of DSA level formula: XP required for level L is L * 150.
 */
export function getPlayerLevelInfo(totalXp: number): {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  pct: number;
} {
  let level = 1;
  let remaining = Math.max(0, totalXp);
  while (remaining >= level * 150 && level < 99) {
    remaining -= level * 150;
    level++;
  }
  const need = level * 150;
  return {
    level,
    currentLevelXp: remaining,
    nextLevelXp: need,
    pct: Math.min(100, Math.round((remaining / need) * 100)),
  };
}

export function getWorldMeta(id: AdventureWorldId): AdventureWorldMeta {
  return ADVENTURE_WORLDS.find((w) => w.id === id) ?? ADVENTURE_WORLDS[0];
}
