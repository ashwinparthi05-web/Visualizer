import { PlaygroundDifficulty, PlaygroundLang, PlaygroundTestCase } from '../utils/playgroundRunner';

export interface PlaygroundTopic {
  id: string;
  order: number;
  title: string;
  icon: string;
  bg: string;
  summary: string;
  studioAlgoId: string;
  conceptGuide: {
    intuition: string;
    whenToUse: string[];
    template: string;
    pitfalls: string[];
  };
}

export interface PlaygroundProblem {
  slug: string;
  title: string;
  topicId: string;
  difficulty: PlaygroundDifficulty;
  functionName: string;
  signatureLabel: string;
  timeComplexity: string;
  spaceComplexity: string;
  xpReward: number;
  studioAlgoId: string;
  unorderedOutput?: boolean;
  isCustom?: boolean;
  summary: string;
  constraints: string[];
  hints: [string, string];
  examples: Array<{ input: string; output: string; explanation?: string }>;
  testCases: PlaygroundTestCase[];
  starterCode: Record<PlaygroundLang, string>;
  solutionCode: Record<PlaygroundLang, string>;
}

export const PLAYGROUND_TOPICS: PlaygroundTopic[] = [
  {
    id: 'arrays',
    order: 1,
    title: 'Arrays',
    icon: '📦',
    bg: '#fff4c2',
    summary: 'Contiguous memory, running state, prefix sums, and single-pass scans.',
    studioAlgoId: 'kadane-max-subarray',
    conceptGuide: {
      intuition: 'Most array problems avoid O(n²) loops by keeping a compact running summary (prefix sum, running max, or min so far) as you walk once left to right.',
      whenToUse: ['Subarray sum or max queries', 'Range updates or running totals', 'In-place partitioning / rotation'],
      template: 'let best = -Infinity, cur = 0;\nfor (const x of nums) {\n  cur = Math.max(x, cur + x);\n  best = Math.max(best, cur);\n}',
      pitfalls: ['Initializing max to 0 instead of nums[0] when all numbers are negative', 'Off-by-one errors on empty or 1-element arrays'],
    },
  },
  {
    id: 'hash-maps',
    order: 2,
    title: 'Hash Maps',
    icon: '🗺️',
    bg: '#dcf8e5',
    summary: 'Trade O(n) space for O(1) complement lookups, counting, and grouping.',
    studioAlgoId: 'separate-chaining',
    conceptGuide: {
      intuition: 'Whenever a brute-force loop asks "have I seen the partner or key before?", a HashMap answers it in constant expected time.',
      whenToUse: ['Complement pair lookup (Two Sum)', 'Frequency counting & anagrams', 'Deduplication or memo keys'],
      template: 'const seen = new Map();\nfor (let i = 0; i < nums.length; i++) {\n  const need = target - nums[i];\n  if (seen.has(need)) return [seen.get(need), i];\n  seen.set(nums[i], i);\n}',
      pitfalls: ['Checking the map after inserting current index (reusing the same element twice)', 'Forgetting negative numbers or zero counts'],
    },
  },
  {
    id: 'two-pointers',
    order: 3,
    title: 'Two Pointers and Windows',
    icon: '👉',
    bg: '#ddf0ff',
    summary: 'Converge from both ends or slide a valid contiguous window in linear time.',
    studioAlgoId: 'variable-sliding-window',
    conceptGuide: {
      intuition: 'Two pointers prune impossible pairs monotonically instead of checking every (i, j). Sliding windows expand right and shrink left to keep an invariant valid.',
      whenToUse: ['Sorted pair/triple sums', 'Longest/shortest valid substring or subarray', 'Container/area maximization'],
      template: 'let l = 0, r = nums.length - 1;\nwhile (l < r) {\n  const sum = nums[l] + nums[r];\n  if (sum === target) return [nums[l], nums[r]];\n  if (sum < target) l++; else r--;\n}',
      pitfalls: ['Shrinking with `if` instead of `while` in variable windows', 'Using opposite-end pointers on unsorted input without sorting first'],
    },
  },
  {
    id: 'strings',
    order: 4,
    title: 'Strings',
    icon: '🔤',
    bg: '#ffe1ee',
    summary: 'Palindromes, normalization, rolling hashes, and KMP prefix tables.',
    studioAlgoId: 'kmp-search',
    conceptGuide: {
      intuition: 'Treat strings as immutable character arrays. For repeated pattern matching, precompute LPS/prefix information so mismatches never rewind the text cursor.',
      whenToUse: ['Palindrome checks & expansions', 'Substring pattern matching', 'Character frequency / parsing'],
      template: 'let l = 0, r = s.length - 1;\nwhile (l < r) {\n  if (s[l] !== s[r]) return false;\n  l++; r--;\n}',
      pitfalls: ['Ignoring case/non-alphanumeric filters when specified', 'Repeated string concatenation inside tight loops'],
    },
  },
  {
    id: 'sorting',
    order: 5,
    title: 'Sorting',
    icon: '📶',
    bg: '#ece6ff',
    summary: 'Divide-and-conquer merges, Lomuto/Hoare partitions, and 3-way Dutch Flag.',
    studioAlgoId: 'quick-sort-lomuto',
    conceptGuide: {
      intuition: 'Sorting brings order so adjacent duplicates, medians, intervals, and greedy choices fall out in O(n) afterward.',
      whenToUse: ['Grouping duplicates or 3-way colors (0/1/2)', 'Divide-and-conquer stable ordering', 'Pre-processing before two pointers or greedy'],
      template: 'let lo = 0, mid = 0, hi = nums.length - 1;\nwhile (mid <= hi) {\n  if (nums[mid] === 0) swap(lo++, mid++);\n  else if (nums[mid] === 1) mid++;\n  else swap(mid, hi--);\n}',
      pitfalls: ['Advancing `mid` after swapping with `hi` (uninspected element!)', 'Forgetting JS `.sort()` sorts lexicographically without `(a, b) => a - b`'],
    },
  },
  {
    id: 'intervals',
    order: 6,
    title: 'Intervals',
    icon: '📅',
    bg: '#ffe8d6',
    summary: 'Sort by start to merge overlaps, or sort by end to maximize non-overlapping picks.',
    studioAlgoId: 'activity-selection',
    conceptGuide: {
      intuition: 'Intervals become trivial once sorted: merge by comparing `start <= lastEnd`, or pick maximum non-overlapping meetings by earliest `end` time.',
      whenToUse: ['Calendar merges & busy ranges', 'Minimum removals to eliminate overlap', 'Meeting rooms / sweep line'],
      template: 'intervals.sort((a, b) => a[0] - b[0]);\nconst out = [intervals[0]];\nfor (const [s, e] of intervals.slice(1)) {\n  const last = out[out.length - 1];\n  if (s <= last[1]) last[1] = Math.max(last[1], e);\n  else out.push([s, e]);\n}',
      pitfalls: ['Mutating caller input arrays unintentionally', 'Confusing start-sort (merge) with end-sort (max non-overlapping)'],
    },
  },
  {
    id: 'binary-search',
    order: 7,
    title: 'Binary Search',
    icon: '🎯',
    bg: '#ddf0ff',
    summary: 'Cut any monotonic search space in half every step in O(log n).',
    studioAlgoId: 'binary-search-iterative',
    conceptGuide: {
      intuition: 'Binary search works not only on sorted arrays, but on any boolean predicate that flips from false to true once (binary search on answer).',
      whenToUse: ['Exact lookup in sorted array', 'First/last true boundary (lower/upper bound)', 'Minimize maximum / maximize minimum answer'],
      template: 'let lo = 0, hi = nums.length - 1;\nwhile (lo <= hi) {\n  const mid = lo + Math.floor((hi - lo) / 2);\n  if (nums[mid] === target) return mid;\n  if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;\n}',
      pitfalls: ['Infinite loops when `lo = mid` instead of `lo = mid + 1`', 'Integer overflow in `(lo + hi) / 2` in typed languages'],
    },
  },
  {
    id: 'stacks',
    order: 8,
    title: 'Stacks',
    icon: '🥞',
    bg: '#fff4c2',
    summary: 'LIFO matching and monotonic stacks for next-greater / span queries.',
    studioAlgoId: 'balanced-parentheses',
    conceptGuide: {
      intuition: 'A stack remembers unresolved elements in reverse order. A monotonic stack pops elements once a better/warmer/greater bar arrives.',
      whenToUse: ['Balanced brackets & nested expressions', 'Next greater element / daily temperatures', 'Largest rectangle in histogram'],
      template: 'const st = [];\nfor (let i = 0; i < arr.length; i++) {\n  while (st.length && arr[i] > arr[st[st.length - 1]]) {\n    const idx = st.pop();\n    ans[idx] = i - idx;\n  }\n  st.push(i);\n}',
      pitfalls: ['Storing values instead of indices when distances are needed', 'Forgetting to check `!stack.length` at the end of bracket validation'],
    },
  },
  {
    id: 'linked-lists',
    order: 9,
    title: 'Linked Lists',
    icon: '🔗',
    bg: '#dcf8e5',
    summary: 'Pointer rewiring, reversals, and Floyd fast/slow cycle entry detection.',
    studioAlgoId: 'reverse-linked-list',
    conceptGuide: {
      intuition: 'Track `prev`, `cur`, and `next` cleanly when reversing links. For cycles on functional graphs/lists, tortoise & hare meet inside the loop and reset to find the entry.',
      whenToUse: ['Reversing or splicing lists in-place', 'Detecting cycles & middle nodes', 'Array-encoded next pointers / LRU cache'],
      template: 'let slow = nums[0], fast = nums[0];\ndo { slow = nums[slow]; fast = nums[nums[fast]]; } while (slow !== fast);\nslow = nums[0];\nwhile (slow !== fast) { slow = nums[slow]; fast = nums[fast]; }',
      pitfalls: ['Losing the reference to `cur.next` before rewriting it', 'Forgetting single-node or empty-list edge cases'],
    },
  },
  {
    id: 'recursion',
    order: 10,
    title: 'Recursion',
    icon: '🔁',
    bg: '#ece6ff',
    summary: 'Base cases, shrinking subproblems, and binary exponentiation.',
    studioAlgoId: 'fibonacci-dp',
    conceptGuide: {
      intuition: 'Every recursive function needs a crystal-clear base case and a smaller subproblem that strictly moves toward it. Halving `n` gives O(log n) depth.',
      whenToUse: ['Divide & conquer (power, merge, trees)', 'State transitions expressed naturally as f(n)', 'Call-stack DFS explorations'],
      template: 'function pow(x, n) {\n  if (n === 0) return 1;\n  const half = pow(x, Math.floor(n / 2));\n  return n % 2 === 0 ? half * half : half * half * x;\n}',
      pitfalls: ['Missing base case causing stack overflow', 'Negative exponents or odd-exponent flooring issues'],
    },
  },
  {
    id: 'backtracking',
    order: 11,
    title: 'Backtracking',
    icon: '👑',
    bg: '#ffe1ee',
    summary: 'Choose → explore → undo to enumerate valid subsets, permutations, and queens.',
    studioAlgoId: 'n-queens',
    conceptGuide: {
      intuition: 'Backtracking walks a decision tree. Prune branches early using constraint sets (columns, diagonals) and always undo your state change on return.',
      whenToUse: ['All subsets / combinations / permutations', 'Constraint satisfaction (N-Queens, Sudoku)', 'Counting valid placements'],
      template: 'function dfs(row) {\n  if (row === n) { count++; return; }\n  for (let c = 0; c < n; c++) {\n    if (cols.has(c)) continue;\n    cols.add(c); dfs(row + 1); cols.delete(c);\n  }\n}',
      pitfalls: ['Forgetting to delete/pop state when backtracking', 'Mutating a shared path array without cloning when saving a result'],
    },
  },
  {
    id: 'grids',
    order: 12,
    title: 'Grids',
    icon: '🧱',
    bg: '#ffe8d6',
    summary: '4-directional DFS flood fills and BFS shortest paths through mazes.',
    studioAlgoId: 'flood-fill',
    conceptGuide: {
      intuition: 'A 2D grid is an implicit graph where each cell connects to up/down/left/right neighbors. Use DFS to count islands and BFS for shortest unweighted steps.',
      whenToUse: ['Counting connected islands or regions', 'Shortest path in an unweighted grid', 'Flood fill / multi-source spread'],
      template: 'const dirs = [[1,0],[-1,0],[0,1],[0,-1]];\nfor (const [dr, dc] of dirs) {\n  const nr = r + dr, nc = c + dc;\n  if (nr >= 0 && nc >= 0 && nr < R && nc < C) visit(nr, nc);\n}',
      pitfalls: ['Marking cells visited when popped instead of when enqueued (causes duplicates)', 'Swapping row/column bounds R and C'],
    },
  },
  {
    id: 'binary-trees',
    order: 13,
    title: 'Binary Trees',
    icon: '🌳',
    bg: '#dcf8e5',
    summary: 'Level-order BFS, post-order subtree heights, and tree diameter.',
    studioAlgoId: 'diameter-binary-tree',
    conceptGuide: {
      intuition: 'Most tree metrics compute a value bottom-up in post-order (height) while updating a global best (diameter = leftHeight + rightHeight).',
      whenToUse: ['Level-by-level maxima or views', 'Path sums, depth, and diameter', 'Subtree symmetry / serialization'],
      template: 'function height(idx) {\n  if (idx >= arr.length || arr[idx] === null) return 0;\n  const l = height(2 * idx + 1), r = height(2 * idx + 2);\n  best = Math.max(best, l + r);\n  return 1 + Math.max(l, r);\n}',
      pitfalls: ['Confusing node count vs edge count for diameter', 'Not checking `null` holes in level-order array representations'],
    },
  },
  {
    id: 'bst',
    order: 14,
    title: 'Binary Search Trees',
    icon: '🏛️',
    bg: '#ece6ff',
    summary: 'Strict left < node < right bounds and sorted in-order traversal.',
    studioAlgoId: 'bst-operations',
    conceptGuide: {
      intuition: 'BSTs obey a global min/max range invariant at every node — and their in-order traversal always yields values in strictly ascending order.',
      whenToUse: ['Validating BST ordering invariants', 'K-th smallest/largest element queries', 'Fast lowest common ancestor (LCA)'],
      template: 'function valid(i, lo, hi) {\n  if (i >= a.length || a[i] === null) return true;\n  if (a[i] <= lo || a[i] >= hi) return false;\n  return valid(2*i+1, lo, a[i]) && valid(2*i+2, a[i], hi);\n}',
      pitfalls: ['Only checking direct children instead of propagating (lo, hi) bounds', 'Using `>=` / `<=` loosely when strict BST ordering is required'],
    },
  },
  {
    id: 'heaps',
    order: 15,
    title: 'Heaps',
    icon: '⛰️',
    bg: '#ffe8d6',
    summary: 'Priority queues for Top-K selection and streaming k-th largest queries.',
    studioAlgoId: 'binary-min-heap',
    conceptGuide: {
      intuition: 'To find the Top-K largest items without sorting all n, maintain a min-heap of size K so the smallest survivor sits at the root ready to evict.',
      whenToUse: ['K-th largest/smallest element', 'Top-K frequent items', 'K-way merge & scheduling'],
      template: 'const heap = []; // min-heap of size k\n// push x, sift up; if heap.length > k pop min\n// root heap[0] is the k-th largest!',
      pitfalls: ['Using a max-heap when you want to evict the smallest of the top K', 'Forgetting tie-breaking rules for equal frequencies'],
    },
  },
  {
    id: 'tries',
    order: 16,
    title: 'Tries',
    icon: '🌿',
    bg: '#dcf8e5',
    summary: 'Character prefix trees for instant autocomplete and prefix counting.',
    studioAlgoId: 'standard-trie',
    conceptGuide: {
      intuition: 'A Trie shares common string prefixes along root-to-node paths, making prefix lookup O(len(prefix)) independent of dictionary size.',
      whenToUse: ['Autocomplete / prefix match counts', 'Longest common prefix queries', 'Word search pruning'],
      template: 'const root = { ch: {}, count: 0 };\nfor (const w of words) {\n  let cur = root;\n  for (const c of w) { cur = (cur.ch[c] ??= { ch: {}, count: 0 }); cur.count++; }\n}',
      pitfalls: ['Confusing `isEnd` (exact word) with `count` (words passing through prefix)', 'Forgetting duplicate words vs unique prefixes'],
    },
  },
  {
    id: 'graphs',
    order: 17,
    title: 'Graphs',
    icon: '🕸️',
    bg: '#ddf0ff',
    summary: 'Adjacency lists, connected components, cycles, and Kahn topological sort.',
    studioAlgoId: 'kahns-topological-sort',
    conceptGuide: {
      intuition: 'Build adjacency lists first, then match the problem: BFS for unweighted distances, Union-Find/DFS for components, Kahn in-degree queue for DAG ordering.',
      whenToUse: ['Course prerequisites & cycle detection', 'Counting connected components', 'Bipartite coloring & reachability'],
      template: 'const q = [];\nfor (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);\nwhile (q.length) {\n  const u = q.shift(); seen++;\n  for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);\n}',
      pitfalls: ['Treating directed edges as undirected or vice versa', 'Assuming node labels start at 1 when they start at 0'],
    },
  },
  {
    id: 'weighted-graphs',
    order: 18,
    title: 'Weighted Graphs',
    icon: '🧭',
    bg: '#fff4c2',
    summary: 'Shortest paths with Dijkstra and Minimum Spanning Trees with Kruskal.',
    studioAlgoId: 'dijkstra',
    conceptGuide: {
      intuition: 'Dijkstra greedily finalizes the closest unsettled node to guarantee shortest paths with non-negative weights. Kruskal sorts edges and uses Union-Find to skip cycles.',
      whenToUse: ['Single-source shortest path (weights ≥ 0)', 'Connecting all stations at minimum total cost (MST)', 'Network delay / routing'],
      template: 'edges.sort((a, b) => a[2] - b[2]);\nfor (const [u, v, w] of edges) {\n  if (union(u, v)) cost += w;\n}',
      pitfalls: ['Running Dijkstra on negative edge weights', 'Forgetting to verify the MST actually connected all n - 1 edges'],
    },
  },
  {
    id: 'greedy',
    order: 19,
    title: 'Greedy',
    icon: '⚡',
    bg: '#ffe1ee',
    summary: 'Commit to the locally optimal choice when the exchange argument holds.',
    studioAlgoId: 'jump-game',
    conceptGuide: {
      intuition: 'Greedy shines when one crisp metric (farthest reach, earliest finish time) strictly dominates every alternative choice without needing backtracking.',
      whenToUse: ['Jump Game reachability', 'Maximum non-overlapping activities', 'Gas station / interval scheduling'],
      template: 'let reach = 0;\nfor (let i = 0; i < nums.length; i++) {\n  if (i > reach) return false;\n  reach = Math.max(reach, i + nums[i]);\n}\nreturn true;',
      pitfalls: ['Applying greedy to Coin Change or 0/1 Knapsack where DP is required', 'Forgetting to check if `i > reach` before updating reach'],
    },
  },
  {
    id: 'dp',
    order: 20,
    title: 'Dynamic Programming',
    icon: '🧠',
    bg: '#ece6ff',
    summary: 'Cache overlapping subproblems with 1D/2D tabulation and clean base cases.',
    studioAlgoId: 'coin-change-min',
    conceptGuide: {
      intuition: 'Define the state clearly (`dp[a]` = min coins for amount `a`, `dp[i][j]` = LCS length of prefixes). Fill from smallest base cases upward.',
      whenToUse: ['Min/max cost or number of ways', 'Optimal substructure with overlapping calls', 'Two-string alignment (LCS, Edit Distance)'],
      template: 'const dp = new Array(amount + 1).fill(Infinity);\ndp[0] = 0;\nfor (let a = 1; a <= amount; a++)\n  for (const c of coins)\n    if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);',
      pitfalls: ['Returning `Infinity` instead of `-1` when target is unreachable', 'Iterating knapsack capacity forward instead of backward for 0/1 reuse'],
    },
  },
  {
    id: 'bit-manipulation',
    order: 21,
    title: 'Bit Manipulation',
    icon: '💡',
    bg: '#dcf8e5',
    summary: 'XOR cancellation and Brian Kernighan n & (n − 1) bit tricks.',
    studioAlgoId: 'kernighan-gray-code',
    conceptGuide: {
      intuition: 'Bits operate in parallel: `a ^ a = 0` cancels pairs instantly, and `n & (n - 1)` strips the lowest set 1-bit in a single CPU instruction.',
      whenToUse: ['Finding unique element among pairs', 'Counting set bits (popcount)', 'Power-of-two checks & bitmask subsets'],
      template: 'let x = 0;\nfor (const n of nums) x ^= n;\nreturn x;',
      pitfalls: ['Operator precedence: wrap `(n & 1)` in parentheses before `===`', 'Signed 32-bit shift bugs (prefer `>>>` in JS for unsigned shifts)'],
    },
  },
];

export const PLAYGROUND_TOPIC_MAP = new Map<string, PlaygroundTopic>(
  PLAYGROUND_TOPICS.map((t) => [t.id, t])
);

export function getPlaygroundTopic(id: string): PlaygroundTopic | undefined {
  return PLAYGROUND_TOPIC_MAP.get(id);
}
