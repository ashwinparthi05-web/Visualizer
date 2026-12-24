import { AdventureWorldId } from '../arena/adventureData';
import { Difficulty } from '../types/trace';

export type MiniGameSlug =
  | 'coin-change'
  | 'big-o-battle'
  | 'pattern-detective'
  | 'number-guess'
  | 'bracket-rush'
  | 'hanoi'
  | 'n-queens'
  | 'maze-race'
  | 'bit-flipper'
  | 'heap-builder'
  | 'world-array'
  | 'world-stack'
  | 'world-queue'
  | 'world-tree'
  | 'world-graph'
  | 'world-sort'
  | 'world-recursion'
  | 'world-hash'
  | 'world-heap'
  | 'world-dp'
  | 'swap-referee'
  | 'quickselect-hunter'
  | 'window-slider'
  | 'lru-cache-bouncer'
  | 'skyline-histogram'
  | 'probing-arcade'
  | 'avl-architect'
  | 'segment-tree-sniper'
  | 'course-scheduler'
  | 'dijkstra-dispatch'
  | 'kruskal-builder'
  | 'knapsack-vault'
  | 'meeting-scheduler'
  | 'kmp-sniper';

export type MiniGameOrigin = 'DSA Quest' | 'Game of DSA' | 'Algovista Original';

export interface MiniGameMeta {
  slug: MiniGameSlug;
  title: string;
  tagline: string;
  icon: string;
  skill: string;
  category: string;
  difficulty: Difficulty;
  origin: MiniGameOrigin;
  studioAlgoId: string;
  learnLabel: string;
  accent: string;
  howToPlay: string;
  worldId?: AdventureWorldId;
}

export const MINI_GAMES: MiniGameMeta[] = [
  // ---- 10 DSA Quest Classics ----
  {
    slug: 'coin-change',
    title: 'Coin Cashier',
    tagline: 'Make change with the fewest coins. Is greedy enough, or do you need DP?',
    icon: '🪙',
    skill: 'Greedy vs DP',
    category: 'Dynamic Programming',
    difficulty: 'Intermediate',
    origin: 'DSA Quest',
    studioAlgoId: 'coin-change-min',
    learnLabel: 'Coin Change DP',
    accent: '#E6C88A',
    howToPlay:
      'Tap coins to reach the exact target using as few coins as possible. Watch for greedy traps like [1, 3, 4] → 6 where DP beats greedy, and toggle the live dp[0..target] table to see every subproblem.',
  },
  {
    slug: 'big-o-battle',
    title: 'Big-O Battle',
    tagline: 'Read the snippet and pick its time complexity before the timer drains.',
    icon: '⏱️',
    skill: 'Complexity Analysis',
    category: 'Number Theory, Bit Manipulation & Computational Geometry',
    difficulty: 'Beginner',
    origin: 'DSA Quest',
    studioAlgoId: 'binary-search-iterative',
    learnLabel: 'Binary Search O(log n)',
    accent: '#7DD3C0',
    howToPlay:
      'Analyze 10 short algorithm snippets against a 12-second clock. Build streaks to multiply your score and review the exact complexity proof after every pick.',
  },
  {
    slug: 'pattern-detective',
    title: 'Pattern Detective',
    tagline: 'Read an interview prompt and lock in the right technique instantaneously.',
    icon: '🕵️',
    skill: 'Choosing the Algorithm',
    category: 'String Matching, Alignment & Compression',
    difficulty: 'Intermediate',
    origin: 'DSA Quest',
    studioAlgoId: 'two-pointers-two-sum',
    learnLabel: 'Two Pointers',
    accent: '#C4B5FD',
    howToPlay:
      'Each case describes constraints from a real interview problem. Choose the optimal algorithmic pattern (Sliding Window, Monotonic Stack, Dijkstra, Union-Find, etc.) to train your reflex.',
  },
  {
    slug: 'number-guess',
    title: 'Binary Search Bot',
    tagline: 'Beat the bot in ⌈log₂ n⌉ guesses — or let it hunt your secret number.',
    icon: '🔢',
    skill: 'Binary Search',
    category: 'Searching & Selection',
    difficulty: 'Beginner',
    origin: 'DSA Quest',
    studioAlgoId: 'binary-search-iterative',
    learnLabel: 'Binary Search',
    accent: '#7DD3C0',
    howToPlay:
      'Switch between guessing the bot’s hidden number within the optimal log₂ budget, or think of a number and guide the bot with Too High / Too Low / Exact.',
  },
  {
    slug: 'bracket-rush',
    title: 'Bracket Rush',
    tagline: 'Push and pop the stack quickly to keep (), [], {} balanced.',
    icon: '🥞',
    skill: 'Stacks & LIFO',
    category: 'Stacks, Queues & Monotonic Structures',
    difficulty: 'Beginner',
    origin: 'DSA Quest',
    studioAlgoId: 'balanced-parentheses',
    learnLabel: 'Balanced Parentheses',
    accent: '#F59E0B',
    howToPlay:
      'Inspect the incoming bracket token. Push opening brackets onto the stack, or pop the matching top when a closing bracket arrives. Zero mismatches clears the wave!',
  },
  {
    slug: 'hanoi',
    title: 'Tower of Hanoi',
    tagline: 'The classic recursion puzzle. Can you hit the exact 2ⁿ − 1 moves?',
    icon: '🗼',
    skill: 'Recursion',
    category: 'Greedy & Backtracking',
    difficulty: 'Intermediate',
    origin: 'DSA Quest',
    studioAlgoId: 'fibonacci-dp',
    learnLabel: 'Recursion & DP',
    accent: '#EC4899',
    howToPlay:
      'Click a source peg and then a destination peg to move all disks to Peg C. You may never place a larger disk on top of a smaller one. Try Auto-Solve to watch the recursive sequence.',
  },
  {
    slug: 'n-queens',
    title: 'N-Queens',
    tagline: 'Place N non-attacking queens — then watch backtracking solve the board.',
    icon: '👑',
    skill: 'Backtracking',
    category: 'Greedy & Backtracking',
    difficulty: 'Intermediate',
    origin: 'DSA Quest',
    studioAlgoId: 'n-queens',
    learnLabel: 'N-Queens Backtracking',
    accent: '#E6C88A',
    howToPlay:
      'Click squares to place or remove queens on a 4×4, 5×5, 6×6, or 8×8 board. Attacked lines light up red immediately. Hit Watch Solve to animate recursive backtracking.',
  },
  {
    slug: 'maze-race',
    title: 'Maze Race: BFS vs DFS',
    tagline: 'Draw walls on the grid and race BFS against DFS to the finish.',
    icon: '🌀',
    skill: 'Graph Traversal',
    category: 'Graph Traversal & Connectivity',
    difficulty: 'Beginner',
    origin: 'DSA Quest',
    studioAlgoId: 'bfs',
    learnLabel: 'Breadth-First Search',
    accent: '#7DD3C0',
    howToPlay:
      'Click or drag cells to toggle walls (or load a preset maze), then press Race. Compare visited cell counts and final path length between BFS (guaranteed shortest) and DFS.',
  },
  {
    slug: 'bit-flipper',
    title: 'Bit Flipper',
    tagline: 'Flip binary switches to match targets and crack XOR mask puzzles.',
    icon: '💡',
    skill: 'Bit Manipulation',
    category: 'Number Theory, Bit Manipulation & Computational Geometry',
    difficulty: 'Beginner',
    origin: 'DSA Quest',
    studioAlgoId: 'kernighan-gray-code',
    learnLabel: 'Bit Manipulation',
    accent: '#A3E6CB',
    howToPlay:
      'Toggle the 8 bit switches (128 down to 1) to build the exact decimal/hex target, solve A ^ B = Target XOR locks, or apply bit-shift masks.',
  },
  {
    slug: 'heap-builder',
    title: 'Heap Hero',
    tagline: 'Swap parent-child nodes until the entire Min/Max-Heap invariant holds.',
    icon: '⛰️',
    skill: 'Binary Heaps',
    category: 'Heaps, Tries & Range Query Structures',
    difficulty: 'Intermediate',
    origin: 'DSA Quest',
    studioAlgoId: 'binary-min-heap',
    learnLabel: 'Binary Min Heap',
    accent: '#FB923C',
    howToPlay:
      'Violated parent-child edges glow coral. Click two connected nodes (or any pair) to swap them until every parent beats its children, matching Min- or Max-Heap order.',
  },

  // ---- 10 Game of DSA Interactive Worlds ----
  {
    slug: 'world-array',
    title: 'Array Forest',
    tagline: 'Insert, remove, sort, and hunt values across a glowing living grove of indexed elements.',
    icon: '🌲',
    skill: 'Arrays & Searching',
    category: 'Arrays, Two Pointers & Sliding Window',
    difficulty: 'Beginner',
    origin: 'Game of DSA',
    studioAlgoId: 'binary-search-iterative',
    learnLabel: 'Binary Search',
    accent: '#10B981',
    worldId: 'array',
    howToPlay:
      'Enter values to insert, run Linear or Binary Search, sort the grove ascending, and prune elements to complete all 5 Array Forest quests and defeat The Unsorted Colossus.',
  },
  {
    slug: 'world-stack',
    title: 'Stack Volcano',
    tagline: 'Push glowing lava blocks, launch pops upward, peek the top, and survive stack overflows.',
    icon: '🌋',
    skill: 'Stacks & LIFO',
    category: 'Stacks, Queues & Monotonic Structures',
    difficulty: 'Beginner',
    origin: 'Game of DSA',
    studioAlgoId: 'stack-operations',
    learnLabel: 'Stack Operations',
    accent: '#F97316',
    worldId: 'stack',
    howToPlay:
      'Use Push, Pop, Peek Top, and Erupt Clear obeying strict LIFO order. Push past capacity 9 to trigger a Stack Overflow and complete all volcanic quests.',
  },
  {
    slug: 'world-queue',
    title: 'Queue Railway',
    tagline: 'Dispatch colorful passenger cars along neon rails obeying strict First-In First-Out scheduling.',
    icon: '🚂',
    skill: 'Queues & FIFO',
    category: 'Stacks, Queues & Monotonic Structures',
    difficulty: 'Beginner',
    origin: 'Game of DSA',
    studioAlgoId: 'circular-queue',
    learnLabel: 'Circular Queue',
    accent: '#3B82F6',
    worldId: 'queue',
    howToPlay:
      'Enqueue new cars at the rear, dequeue departing cars from the front, peek the next passenger, and clear the yard to defeat The Deadlock Train.',
  },
  {
    slug: 'world-tree',
    title: 'Tree Kingdom',
    tagline: 'Grow a royal Binary Search Tree, trace search paths, and parade through four traversals.',
    icon: '🏰',
    skill: 'BST & Traversals',
    category: 'Binary Trees & Balanced Trees',
    difficulty: 'Intermediate',
    origin: 'Game of DSA',
    studioAlgoId: 'avl-tree',
    learnLabel: 'BST & AVL Trees',
    accent: '#A855F7',
    worldId: 'tree',
    howToPlay:
      'Insert keys into the royal BST, search efficiently using left/right comparisons, and run Inorder, Preorder, Postorder, and Level-Order BFS parades.',
  },
  {
    slug: 'world-graph',
    title: 'Graph City',
    tagline: 'Drag glowing city districts freely across the skyline and run live BFS, DFS, and Dijkstra.',
    icon: '🌆',
    skill: 'Graphs & Pathfinding',
    category: 'Shortest Paths, MST & Network Flow',
    difficulty: 'Advanced',
    origin: 'Game of DSA',
    studioAlgoId: 'dijkstra',
    learnLabel: "Dijkstra's Algorithm",
    accent: '#F59E0B',
    worldId: 'graph',
    howToPlay:
      'Drag city nodes directly on the canvas to rearrange districts, add new nodes, and launch BFS Wave, DFS Dive, or Dijkstra shortest-path scans.',
  },
  {
    slug: 'world-sort',
    title: 'Sorting Colosseum',
    tagline: 'Pit Bubble, Selection, Insertion, and Quick Sort head-to-head with live comparisons and swaps.',
    icon: '⚔️',
    skill: 'Sorting Algorithms',
    category: 'Sorting Algorithms',
    difficulty: 'Intermediate',
    origin: 'Game of DSA',
    studioAlgoId: 'quick-sort-lomuto',
    learnLabel: 'Quick Sort',
    accent: '#06B6D4',
    worldId: 'sort',
    howToPlay:
      'Select Bubble, Selection, Insertion, or Quick Sort, toggle Play/Pause, crank up Faster speed, and shuffle bars to defeat The Algorithm Titan.',
  },
  {
    slug: 'world-recursion',
    title: 'Recursion Temple',
    tagline: 'Watch call stacks rise and unwind across Fibonacci, Factorial, and Tower of Hanoi disks.',
    icon: '🏛️',
    skill: 'Recursion & Hanoi',
    category: 'Greedy & Backtracking',
    difficulty: 'Advanced',
    origin: 'Game of DSA',
    studioAlgoId: 'merge-sort-top-down',
    learnLabel: 'Recursion & Merge Sort',
    accent: '#EC4899',
    worldId: 'recursion',
    howToPlay:
      'Pick N, then trace Fibonacci and Factorial call stacks or set up, step through, and auto-solve the ancient Tower of Hanoi inside the temple.',
  },
  {
    slug: 'world-hash',
    title: 'Hash Cyber Arena',
    tagline: 'Hash keys mod 11 into glowing chained buckets, handle collisions, and track load factor.',
    icon: '💻',
    skill: 'Hash Maps & Collisions',
    category: 'Hashing & Probabilistic Data Structures',
    difficulty: 'Intermediate',
    origin: 'Game of DSA',
    studioAlgoId: 'separate-chaining',
    learnLabel: 'Separate Chaining',
    accent: '#22C55E',
    worldId: 'hash',
    howToPlay:
      'Insert key-value pairs mod 11, intentionally trigger bucket collisions to watch chaining grow, search existing keys, and prune entries cleanly.',
  },
  {
    slug: 'world-heap',
    title: 'Heap Mountain',
    tagline: 'Climb the priority summit with synchronized tree & array views—flip live Min/Max Heap.',
    icon: '⛰️',
    skill: 'Heaps & Priority Queues',
    category: 'Heaps, Tries & Range Query Structures',
    difficulty: 'Advanced',
    origin: 'Game of DSA',
    studioAlgoId: 'binary-min-heap',
    learnLabel: 'Binary Min Heap',
    accent: '#FB923C',
    worldId: 'heap',
    howToPlay:
      "Push values, extract the root min/max, flip heap polarity live, and run Floyd's O(n) Heapify to conquer The Avalanche Engine.",
  },
  {
    slug: 'world-dp',
    title: 'DP Time Realm',
    tagline: 'Fill Coin Change, LCS, and 0/1 Knapsack tables cell-by-cell with optimal substructure.',
    icon: '⏳',
    skill: 'Dynamic Programming',
    category: 'Dynamic Programming',
    difficulty: 'Expert',
    origin: 'Game of DSA',
    studioAlgoId: 'longest-common-subsequence',
    learnLabel: 'LCS Dynamic Programming',
    accent: '#38BDF8',
    worldId: 'dp',
    howToPlay:
      'Choose Coin Change, LCS Matrix, or 0/1 Knapsack, then step cell-by-cell or hit Play/Pause to watch the DP tabulation fill across the timeline.',
  },

  // ---- 14 ALGOVISTA Category Originals ----
  {
    slug: 'swap-referee',
    title: 'Swap Referee',
    tagline: 'Play the role of the sorting loop and execute every swap in order.',
    icon: '⚖️',
    skill: 'Sorting Mechanics',
    category: 'Sorting Algorithms',
    difficulty: 'Beginner',
    origin: 'Algovista Original',
    studioAlgoId: 'bubble-sort',
    learnLabel: 'Bubble Sort',
    accent: '#7DD3C0',
    howToPlay:
      'Choose Bubble Sort or Selection Sort. Two highlighted candidate indices show the exact comparison step—click the two bars to swap them, or press Keep Order when already ordered.',
  },
  {
    slug: 'quickselect-hunter',
    title: 'Quickselect Hunter',
    tagline: 'Pick a pivot and discard half the array to catch the k-th smallest item.',
    icon: '🎯',
    skill: 'Partition & Selection',
    category: 'Searching & Selection',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'quickselect',
    learnLabel: 'Quickselect',
    accent: '#38BDF8',
    howToPlay:
      'Click any element to partition the active subarray into < Pivot, = Pivot, and > Pivot. Then pick the correct half containing rank k until you isolate the exact element.',
  },
  {
    slug: 'window-slider',
    title: 'Window Slider',
    tagline: 'Expand right and shrink left to trap the optimal contiguous subarray.',
    icon: '🪟',
    skill: 'Sliding Window',
    category: 'Arrays, Two Pointers & Sliding Window',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'variable-sliding-window',
    learnLabel: 'Sliding Window',
    accent: '#7DD3C0',
    howToPlay:
      'Use Expand Right (+R) and Shrink Left (+L) to maintain the window constraint (budget ≤ B or sum ≥ T). Submit when your window matches the optimal length or sum.',
  },
  {
    slug: 'lru-cache-bouncer',
    title: 'LRU Cache Bouncer',
    tagline: 'Handle live requests: promote hits to MRU and evict the oldest on a miss.',
    icon: '🚪',
    skill: 'LRU Eviction & Lists',
    category: 'Linked Lists',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'lru-cache',
    learnLabel: 'LRU Cache',
    accent: '#F43F5E',
    howToPlay:
      'A stream of page keys arrives one by one. If the key is already cached, click Promote HIT. On a miss when full, click the Least Recently Used slot to evict it.',
  },
  {
    slug: 'skyline-histogram',
    title: 'Skyline Histogram',
    tagline: 'Lock the widest rectangle hidden inside the bars before checking the stack.',
    icon: '🏙️',
    skill: 'Monotonic Stack',
    category: 'Stacks, Queues & Monotonic Structures',
    difficulty: 'Advanced',
    origin: 'Algovista Original',
    studioAlgoId: 'largest-rectangle-histogram',
    learnLabel: 'Largest Rectangle',
    accent: '#C4B5FD',
    howToPlay:
      'Click a start bar and an end bar to form a contiguous rectangle (bounded by the shortest bar inside). Submit to compare your area against the Monotonic Stack optimal answer.',
  },
  {
    slug: 'probing-arcade',
    title: 'Probing Arcade',
    tagline: 'Resolve hash collisions with Linear or Quadratic Probing into open slots.',
    icon: '🎰',
    skill: 'Open Addressing Hash',
    category: 'Hashing & Probabilistic Data Structures',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'linear-probing',
    learnLabel: 'Linear Probing',
    accent: '#A3E6CB',
    howToPlay:
      'Given incoming key k and table size m, compute h(k) = k mod m and follow the probe sequence (linear +i or quadratic +i²) to click the exact empty bucket where k lands.',
  },
  {
    slug: 'avl-architect',
    title: 'AVL Balance Architect',
    tagline: 'Spot unbalanced nodes (|bf| > 1) and trigger the right LL/RR/LR/RL rotation.',
    icon: '🌳',
    skill: 'Tree Rotations',
    category: 'Binary Trees & Balanced Trees',
    difficulty: 'Advanced',
    origin: 'Algovista Original',
    studioAlgoId: 'avl-tree',
    learnLabel: 'AVL Tree',
    accent: '#7DD3C0',
    howToPlay:
      'Inspect the balance factor badge on every node. First click the node whose |bf| exceeds 1, then select the exact rotation (LL, RR, LR, or RL) to rebalance the tree.',
  },
  {
    slug: 'segment-tree-sniper',
    title: 'Segment Tree Sniper',
    tagline: 'Pick the minimal O(log n) tree nodes covering query range [L, R].',
    icon: '📡',
    skill: 'Range Query Trees',
    category: 'Heaps, Tries & Range Query Structures',
    difficulty: 'Advanced',
    origin: 'Algovista Original',
    studioAlgoId: 'segment-tree',
    learnLabel: 'Segment Tree',
    accent: '#E6C88A',
    howToPlay:
      'Given query range [L, R], click the fewest non-overlapping segment tree nodes whose combined ranges equal [L, R] exactly to compute the range sum.',
  },
  {
    slug: 'course-scheduler',
    title: 'Course Scheduler',
    tagline: 'Peel zero-indegree prerequisites to discover a valid topological order.',
    icon: '🎓',
    skill: 'Topological Sort',
    category: 'Graph Traversal & Connectivity',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'kahns-topological-sort',
    learnLabel: "Kahn's Algorithm",
    accent: '#7DD3C0',
    howToPlay:
      'Every course shows its remaining prerequisite count (in-degree). Click only unlocked courses with in-degree 0 until every node joins your topological schedule.',
  },
  {
    slug: 'dijkstra-dispatch',
    title: 'Dijkstra Route Dispatch',
    tagline: 'Select the closest unvisited node and relax edges to find the shortest path.',
    icon: '🧭',
    skill: 'Shortest Paths',
    category: 'Shortest Paths, MST & Network Flow',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'dijkstra',
    learnLabel: "Dijkstra's Algorithm",
    accent: '#7DD3C0',
    howToPlay:
      'At each round, click the unvisited node with the smallest tentative distance dist[u]. Its outgoing edges relax automatically—guide the frontier all the way from S to every node.',
  },
  {
    slug: 'kruskal-builder',
    title: 'Kruskal Cable Builder',
    tagline: 'Wire every station at minimum total cost while Union-Find blocks cycles.',
    icon: '🔌',
    skill: 'Minimum Spanning Tree',
    category: 'Shortest Paths, MST & Network Flow',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'kruskals-mst',
    learnLabel: "Kruskal's MST",
    accent: '#F59E0B',
    howToPlay:
      'Click edges in ascending weight order to connect all vertices with zero cycles. Cycle-forming edges are flagged by Union-Find; match the exact optimal MST weight to win.',
  },
  {
    slug: 'knapsack-vault',
    title: 'Vault Knapsack Packer',
    tagline: 'Outsmart greedy value/weight traps with exact 0/1 Knapsack optimization.',
    icon: '🎒',
    skill: '0/1 Knapsack DP',
    category: 'Dynamic Programming',
    difficulty: 'Intermediate',
    origin: 'Algovista Original',
    studioAlgoId: 'knapsack-01',
    learnLabel: '0/1 Knapsack',
    accent: '#E6C88A',
    howToPlay:
      'Toggle treasure artifacts without exceeding the vault weight limit. Submit to compare your total value against both Greedy ratio packing and the optimal 0/1 DP solution.',
  },
  {
    slug: 'meeting-scheduler',
    title: 'Meeting Scheduler',
    tagline: 'Pack the maximum non-overlapping intervals using Earliest Finish Time.',
    icon: '📅',
    skill: 'Interval Greedy',
    category: 'Greedy & Backtracking',
    difficulty: 'Beginner',
    origin: 'Algovista Original',
    studioAlgoId: 'activity-selection',
    learnLabel: 'Activity Selection',
    accent: '#A3E6CB',
    howToPlay:
      'Click meeting bars on the timeline to build a conflict-free schedule. Overlaps are blocked automatically—try to match the maximum count found by Earliest Finish Time greedy.',
  },
  {
    slug: 'kmp-sniper',
    title: 'KMP Shift Sniper',
    tagline: 'Use the LPS prefix table to jump past mismatches without backtracking.',
    icon: '🔍',
    skill: 'Prefix Function (LPS)',
    category: 'String Matching, Alignment & Compression',
    difficulty: 'Advanced',
    origin: 'Algovista Original',
    studioAlgoId: 'kmp-search',
    learnLabel: 'KMP String Search',
    accent: '#C4B5FD',
    howToPlay:
      'When a mismatch occurs at pattern index j, check the LPS table and pick the exact next pattern index lps[j − 1] (or shift by 1 if j = 0) instead of restarting from scratch.',
  },
];

export const MINI_GAME_MAP = new Map<string, MiniGameMeta>(
  MINI_GAMES.map((g) => [g.slug, g])
);

export function getMiniGameMeta(slug: string): MiniGameMeta | undefined {
  return MINI_GAME_MAP.get(slug);
}

// ---- Persistence ----
const STORAGE_KEY = 'algovista_minigames_v1';

export interface MiniGameRecord {
  wins: number;
  bestScore: number;
  optimalWins: number;
  totalXpEarned?: number;
}

export interface MiniGameSaveState {
  totalXp: number;
  records: Record<string, MiniGameRecord>;
}

const DEFAULT_SAVE: MiniGameSaveState = {
  totalXp: 0,
  records: {},
};

export function loadMiniGameSave(): MiniGameSaveState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_SAVE;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SAVE;
    const parsed = JSON.parse(raw) as Partial<MiniGameSaveState>;
    return {
      totalXp: typeof parsed.totalXp === 'number' ? parsed.totalXp : 0,
      records: parsed.records && typeof parsed.records === 'object' ? parsed.records : {},
    };
  } catch {
    return DEFAULT_SAVE;
  }
}

export function saveMiniGameSave(state: MiniGameSaveState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage errors
  }
}

export function recordMiniGameWin(
  prev: MiniGameSaveState,
  slug: MiniGameSlug,
  score: number,
  optimal = true
): MiniGameSaveState {
  const existing = prev.records[slug] ?? { wins: 0, bestScore: 0, optimalWins: 0, totalXpEarned: 0 };
  const xpGain = Math.max(25, Math.round(score));
  const prevTotalEarned = existing.totalXpEarned ?? existing.bestScore;
  const next: MiniGameSaveState = {
    totalXp: prev.totalXp + xpGain,
    records: {
      ...prev.records,
      [slug]: {
        wins: existing.wins + 1,
        bestScore: Math.max(existing.bestScore, xpGain),
        optimalWins: existing.optimalWins + (optimal ? 1 : 0),
        totalXpEarned: prevTotalEarned + xpGain,
      },
    },
  };
  saveMiniGameSave(next);
  return next;
}
