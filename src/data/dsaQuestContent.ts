export type TopicWeek =
  | 'Week 1–2 · Foundations'
  | 'Week 3–4 · Structures'
  | 'Week 5 · Advanced'
  | 'Week 6 · Extras + Mocks';

export interface DsaTopic {
  slug: string;
  num: number;
  priority: 'MUST' | 'STRONG';
  week: TopicWeek;
  icon: string;
  title: string;
  summary: string;
  analogy: string;
  signals: string[];
  thoughtSteps: string[];
  accentBg: string;
  studioAlgoId: string;
  labSlug?: string;
  gameSlug?: string;
  code: {
    java: string;
    cpp: string;
    python: string;
  };
}

export const TOPIC_WEEKS: TopicWeek[] = [
  'Week 1–2 · Foundations',
  'Week 3–4 · Structures',
  'Week 5 · Advanced',
  'Week 6 · Extras + Mocks',
];

export const DSA_TOPICS: DsaTopic[] = [
  {
    slug: 'big-o',
    num: 1,
    priority: 'MUST',
    week: 'Week 1–2 · Foundations',
    icon: '⏱️',
    title: 'Time & Space Complexity',
    summary: 'How slow does my code get when the input grows?',
    analogy: 'Think of finding a page in a 1,000-page book: flipping page-by-page is O(n), tearing it in half every time is O(log n)!',
    signals: ['constraints n ≤ 10^5', 'optimize', 'TLE', 'complexity'],
    thoughtSteps: [
      'Count how many times the innermost statement runs as n doubles.',
      'Drop constants (2n → n) and smaller terms (n² + n → n²).',
      'Check constraint n first: n ≤ 20 hints O(2^n), n ≤ 10⁵ hints O(n log n) or O(n).',
    ],
    accentBg: '#fff4c2',
    studioAlgoId: 'binary-search-iterative',
    labSlug: 'search-sorted',
    gameSlug: 'big-o-battle',
    code: {
      java: 'int lo = 0, hi = arr.length - 1;\nwhile (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n}',
      cpp: 'int lo = 0, hi = (int)arr.size() - 1;\nwhile (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n}',
      python: 'lo, hi = 0, len(arr) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if arr[mid] == target: return mid\n    if arr[mid] < target: lo = mid + 1\n    else: hi = mid - 1',
    },
  },
  {
    slug: 'two-pointers',
    num: 2,
    priority: 'MUST',
    week: 'Week 1–2 · Foundations',
    icon: '👉',
    title: 'Arrays & Two Pointers',
    summary: 'Two fingers walking on an array turn O(n²) into O(n).',
    analogy: 'Imagine two friends starting at opposite ends of a bookshelf sorted by height, stepping inward until their two books match your target height.',
    signals: ['sorted', 'pair', 'two numbers', 'palindrome'],
    thoughtSteps: [
      'Check if sorted order (or a monotonic condition) lets you eliminate a whole side.',
      'Start l = 0, r = n - 1 for opposite-ends problems, or slow/fast for in-place filtering.',
      'Move only the pointer that cannot participate in a better answer.',
    ],
    accentBg: '#ddf0ff',
    studioAlgoId: 'two-pointers-two-sum',
    labSlug: 'two-sum',
    gameSlug: 'pattern-detective',
    code: {
      java: 'int l = 0, r = a.length - 1;\nwhile (l < r) {\n    int sum = a[l] + a[r];\n    if (sum == target) return new int[]{l, r};\n    if (sum < target) l++; else r--;\n}',
      cpp: 'int l = 0, r = (int)a.size() - 1;\nwhile (l < r) {\n    int sum = a[l] + a[r];\n    if (sum == target) return {l, r};\n    if (sum < target) l++; else r--;\n}',
      python: 'l, r = 0, len(a) - 1\nwhile l < r:\n    s = a[l] + a[r]\n    if s == target: return (l, r)\n    if s < target: l += 1\n    else: r -= 1',
    },
  },
  {
    slug: 'sliding-window',
    num: 3,
    priority: 'MUST',
    week: 'Week 1–2 · Foundations',
    icon: '🪟',
    title: 'Sliding Window',
    summary: 'Grow on the right, shrink on the left — each element touched at most twice.',
    analogy: 'A train window gliding past scenery: you only see the new tree entering on the right and wave goodbye to the one leaving on the left.',
    signals: ['contiguous', 'subarray', 'substring', 'window'],
    thoughtSteps: [
      'Expand r to include a new element into window state (sum, freq map, set).',
      'While the window violates the rule (or satisfies for min-length), shrink l.',
      'Record best window answer every step in O(n) total time.',
    ],
    accentBg: '#dcf8e5',
    studioAlgoId: 'variable-sliding-window',
    gameSlug: 'window-slider',
    code: {
      java: 'int l = 0, sum = 0, best = Integer.MAX_VALUE;\nfor (int r = 0; r < a.length; r++) {\n    sum += a[r];\n    while (sum >= target) {\n        best = Math.min(best, r - l + 1);\n        sum -= a[l++];\n    }\n}',
      cpp: 'int l = 0, sum = 0, best = INT_MAX;\nfor (int r = 0; r < (int)a.size(); r++) {\n    sum += a[r];\n    while (sum >= target) {\n        best = min(best, r - l + 1);\n        sum -= a[l++];\n    }\n}',
      python: 'l = s = 0; best = float("inf")\nfor r, x in enumerate(a):\n    s += x\n    while s >= target:\n        best = min(best, r - l + 1)\n        s -= a[l]; l += 1',
    },
  },
  {
    slug: 'hashing',
    num: 4,
    priority: 'MUST',
    week: 'Week 1–2 · Foundations',
    icon: '🗂️',
    title: 'Hashing (HashMap / HashSet)',
    summary: '"Have I seen this before?" — answered in O(1) average time.',
    analogy: 'A cloakroom token counter: hand your ticket number, get your exact jacket back immediately without checking every hanger.',
    signals: ['count', 'frequency', 'duplicate', 'seen before'],
    thoughtSteps: [
      'Ask: what inner loop lookup can I trade for O(n) memory?',
      'Store value → index (Two Sum) or value → count (anagrams/duplicates).',
      'Handle collisions with chaining or open addressing under high load factors.',
    ],
    accentBg: '#ece6ff',
    studioAlgoId: 'separate-chaining',
    labSlug: 'two-sum',
    gameSlug: 'probing-arcade',
    code: {
      java: 'Map<Integer, Integer> seen = new HashMap<>();\nfor (int i = 0; i < nums.length; i++) {\n    int need = target - nums[i];\n    if (seen.containsKey(need)) return new int[]{seen.get(need), i};\n    seen.put(nums[i], i);\n}',
      cpp: 'unordered_map<int, int> seen;\nfor (int i = 0; i < (int)nums.size(); i++) {\n    int need = target - nums[i];\n    if (seen.count(need)) return {seen[need], i};\n    seen[nums[i]] = i;\n}',
      python: 'seen = {}\nfor i, x in enumerate(nums):\n    if target - x in seen:\n        return [seen[target - x], i]\n    seen[x] = i',
    },
  },
  {
    slug: 'prefix-sum',
    num: 5,
    priority: 'MUST',
    week: 'Week 1–2 · Foundations',
    icon: '➕',
    title: 'Prefix Sum',
    summary: 'Pre-compute once, answer any range sum query in O(1).',
    analogy: 'Your car odometer: distance between mile 40 and mile 95 is simply 95 − 40 = 55 without re-driving the road.',
    signals: ['range sum', 'sum between', 'subarray sum equals', 'queries'],
    thoughtSteps: [
      'Build pref[i + 1] = pref[i] + nums[i] with pref[0] = 0.',
      'Query any sum(l..r) = pref[r + 1] - pref[l] in O(1).',
      'Combine with HashMap(prefSum → count) to handle negative numbers!',
    ],
    accentBg: '#ffe8d6',
    studioAlgoId: 'prefix-sum',
    code: {
      java: 'int[] p = new int[a.length + 1];\nfor (int i = 0; i < a.length; i++) p[i + 1] = p[i] + a[i];\nint rangeSum = p[r + 1] - p[l];',
      cpp: 'vector<int> p(a.size() + 1, 0);\nfor (int i = 0; i < (int)a.size(); i++) p[i + 1] = p[i] + a[i];\nint rangeSum = p[r + 1] - p[l];',
      python: 'p = [0]\nfor x in a: p.append(p[-1] + x)\nrange_sum = p[r + 1] - p[l]',
    },
  },
  {
    slug: 'binary-search',
    num: 6,
    priority: 'MUST',
    week: 'Week 1–2 · Foundations',
    icon: '🔍',
    title: 'Binary Search',
    summary: 'Cut the search space in half every single step.',
    analogy: 'Guessing a number from 1 to 1,000 by always picking the middle — guaranteed to nail it in at most 10 tries.',
    signals: ['sorted', 'minimum possible', 'maximum possible', 'at least'],
    thoughtSteps: [
      'Verify monotonicity (false, false, ..., true, true).',
      'Use mid = lo + (hi - lo) / 2 to avoid integer overflow.',
      'Even on unsorted problems, binary search on the answer range!',
    ],
    accentBg: '#ddf0ff',
    studioAlgoId: 'binary-search-iterative',
    labSlug: 'search-sorted',
    gameSlug: 'number-guess',
    code: {
      java: 'int lo = 0, hi = a.length;\nwhile (lo < hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid;\n}\nreturn lo;',
      cpp: 'int lo = 0, hi = (int)a.size();\nwhile (lo < hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid;\n}\nreturn lo;',
      python: 'lo, hi = 0, len(a)\nwhile lo < hi:\n    mid = (lo + hi) // 2\n    if a[mid] < target: lo = mid + 1\n    else: hi = mid\nreturn lo',
    },
  },
  {
    slug: 'strings',
    num: 7,
    priority: 'STRONG',
    week: 'Week 1–2 · Foundations',
    icon: '🧵',
    title: 'Strings & Pattern Matching',
    summary: 'Character counting, palindromes, and zero-backtrack KMP searching.',
    analogy: 'Sliding a cutout stencil across a newspaper — KMP remembers the overlapping prefix so you never re-read letters.',
    signals: ['palindrome', 'anagram', 'substring', 'pattern'],
    thoughtSteps: [
      'Fixed 26-letter alphabet lets you use int[26] instead of a HashMap.',
      'For palindromes, expand around center or use two pointers.',
      'For fast pattern search, build the KMP LPS prefix array in O(m).',
    ],
    accentBg: '#ffe1ee',
    studioAlgoId: 'kmp-search',
    gameSlug: 'kmp-sniper',
    code: {
      java: 'int[] lps = new int[p.length()];\nfor (int i = 1, len = 0; i < p.length(); ) {\n    if (p.charAt(i) == p.charAt(len)) lps[i++] = ++len;\n    else if (len > 0) len = lps[len - 1];\n    else lps[i++] = 0;\n}',
      cpp: 'vector<int> lps(p.size(), 0);\nfor (int i = 1, len = 0; i < (int)p.size(); ) {\n    if (p[i] == p[len]) lps[i++] = ++len;\n    else if (len > 0) len = lps[len - 1];\n    else lps[i++] = 0;\n}',
      python: 'lps = [0] * len(p)\ni, length = 1, 0\nwhile i < len(p):\n    if p[i] == p[length]: length += 1; lps[i] = length; i += 1\n    elif length: length = lps[length - 1]\n    else: i += 1',
    },
  },
  {
    slug: 'sorting',
    num: 8,
    priority: 'STRONG',
    week: 'Week 3–4 · Structures',
    icon: '📶',
    title: 'Sorting',
    summary: 'Sorting first often makes the rest of the problem trivially easy.',
    analogy: 'Sorting playing cards in your hand (Insertion Sort) vs organizing a tournament bracket (Merge Sort).',
    signals: ['order', 'arrange', 'kth largest', 'merge intervals'],
    thoughtSteps: [
      'O(n²): Bubble, Selection, Insertion — tiny n or nearly-sorted.',
      'O(n log n): Merge (stable), Quick (fast in-place), Heap (O(1) space).',
      'O(n + k): Counting / Radix when keys fall in a small integer range.',
    ],
    accentBg: '#dcf8e5',
    studioAlgoId: 'quick-sort-lomuto',
    labSlug: 'sorting-race',
    gameSlug: 'swap-referee',
    code: {
      java: 'Arrays.sort(nums);\n// Custom comparator (by start time):\nArrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));',
      cpp: 'sort(nums.begin(), nums.end());\nsort(intervals.begin(), intervals.end(), [](auto& a, auto& b) {\n    return a[0] < b[0];\n});',
      python: 'nums.sort()\nintervals.sort(key=lambda x: x[0])',
    },
  },
  {
    slug: 'linked-list',
    num: 9,
    priority: 'MUST',
    week: 'Week 3–4 · Structures',
    icon: '🔗',
    title: 'Linked List',
    summary: 'A chain of nodes — master pointer rewiring and fast/slow runners.',
    analogy: 'A scavenger hunt where each clue envelope only tells you where the next envelope is hidden.',
    signals: ['node', 'reverse', 'cycle', 'LRU cache'],
    thoughtSteps: [
      'Always use a dummy head node to avoid null edge cases on head changes.',
      'Save next = curr.next BEFORE overwriting curr.next = prev.',
      'Use Floyd’s tortoise & hare (1× vs 2× speed) to find midpoints or cycles.',
    ],
    accentBg: '#ffe0e0',
    studioAlgoId: 'reverse-linked-list',
    gameSlug: 'lru-cache-bouncer',
    code: {
      java: 'ListNode prev = null, curr = head;\nwhile (curr != null) {\n    ListNode nxt = curr.next;\n    curr.next = prev;\n    prev = curr;\n    curr = nxt;\n}',
      cpp: 'ListNode *prev = nullptr, *curr = head;\nwhile (curr) {\n    ListNode* nxt = curr->next;\n    curr->next = prev;\n    prev = curr;\n    curr = nxt;\n}',
      python: 'prev, curr = None, head\nwhile curr:\n    nxt = curr.next\n    curr.next = prev\n    prev, curr = curr, nxt',
    },
  },
  {
    slug: 'stack-queue',
    num: 10,
    priority: 'MUST',
    week: 'Week 3–4 · Structures',
    icon: '🥞',
    title: 'Stack & Queue',
    summary: 'LIFO pancake stacks, FIFO ticket lines, and monotonic structures.',
    analogy: 'Plates stacked at a buffet (last in, first out) vs a coffee shop queue (first in, first out).',
    signals: ['parentheses', 'next greater', 'undo', 'BFS queue'],
    thoughtSteps: [
      'Use a Stack for nested matching, backtracking, and monotonic next-greater.',
      'Use a Queue for level-order BFS and FIFO scheduling.',
      'Use a Deque for Sliding Window Maximum in O(n).',
    ],
    accentBg: '#fff4c2',
    studioAlgoId: 'balanced-parentheses',
    gameSlug: 'bracket-rush',
    code: {
      java: 'Deque<Integer> st = new ArrayDeque<>();\nfor (int i = 0; i < h.length; i++) {\n    while (!st.isEmpty() && h[st.peek()] > h[i]) {\n        int top = st.pop();\n        ans[top] = i;\n    }\n    st.push(i);\n}',
      cpp: 'stack<int> st;\nfor (int i = 0; i < (int)h.size(); i++) {\n    while (!st.empty() && h[st.top()] > h[i]) {\n        ans[st.top()] = i;\n        st.pop();\n    }\n    st.push(i);\n}',
      python: 'st = []\nfor i, x in enumerate(h):\n    while st and h[st[-1]] > x:\n        ans[st.pop()] = i\n    st.append(i)',
    },
  },
  {
    slug: 'trees',
    num: 11,
    priority: 'MUST',
    week: 'Week 3–4 · Structures',
    icon: '🌳',
    title: 'Trees (Binary Tree & BST)',
    summary: 'Hierarchical branching where almost every solution is clean recursion.',
    analogy: 'A family tree or company org chart — solve the problem for left and right teams, then combine at the boss.',
    signals: ['root', 'leaf', 'depth', 'inorder', 'BST'],
    thoughtSteps: [
      'Define what dfs(node) returns (height, sum, valid BST bounds).',
      'Write base case: if (node == null) return neutral value.',
      'Inorder traversal of a BST ALWAYS yields sorted order.',
    ],
    accentBg: '#dcf8e5',
    studioAlgoId: 'avl-tree',
    gameSlug: 'avl-architect',
    code: {
      java: 'int height(TreeNode root) {\n    if (root == null) return 0;\n    return 1 + Math.max(height(root.left), height(root.right));\n}',
      cpp: 'int height(TreeNode* root) {\n    if (!root) return 0;\n    return 1 + max(height(root->left), height(root->right));\n}',
      python: 'def height(root):\n    if not root: return 0\n    return 1 + max(height(root.left), height(root.right))',
    },
  },
  {
    slug: 'recursion-backtracking',
    num: 12,
    priority: 'MUST',
    week: 'Week 3–4 · Structures',
    icon: '🌀',
    title: 'Recursion & Backtracking',
    summary: 'Choose → Explore → Unchoose to enumerate or prune search trees.',
    analogy: 'Exploring a maze with chalk: draw a line down a corridor, and erase it cleanly when you hit a dead end.',
    signals: ['all subsets', 'permutations', 'combinations', 'N-Queens', 'Sudoku'],
    thoughtSteps: [
      'Decide the exact state carried down (index, path, used set).',
      'Add a pruning condition to skip dead branches early.',
      'Always undo your mutation after the recursive call returns.',
    ],
    accentBg: '#ffe1ee',
    studioAlgoId: 'n-queens',
    gameSlug: 'n-queens',
    code: {
      java: 'void bt(int i, List<Integer> path) {\n    if (i == n) { res.add(new ArrayList<>(path)); return; }\n    path.add(nums[i]); bt(i + 1, path);\n    path.remove(path.size() - 1); bt(i + 1, path);\n}',
      cpp: 'void bt(int i, vector<int>& path) {\n    if (i == n) { res.push_back(path); return; }\n    path.push_back(nums[i]); bt(i + 1, path);\n    path.pop_back(); bt(i + 1, path);\n}',
      python: 'def bt(i, path):\n    if i == n: res.append(path[:]); return\n    path.append(nums[i]); bt(i + 1, path)\n    path.pop(); bt(i + 1, path)',
    },
  },
  {
    slug: 'dynamic-programming',
    num: 13,
    priority: 'MUST',
    week: 'Week 5 · Advanced',
    icon: '🧠',
    title: 'Dynamic Programming',
    summary: 'Remember past sub-answers so you never solve the same subproblem twice.',
    analogy: 'Writing "2+2+2+2 = 8" on a sticky note — when someone adds another +2, just glance at the note and say 10!',
    signals: ['number of ways', 'minimum coins', 'longest common', 'knapsack'],
    thoughtSteps: [
      'Start with plain recursion defining the state cleanly.',
      'Add a memo cache (top-down) to kill exponential repeats.',
      'Flip into a bottom-up dp table and optimize space if only last row matters.',
    ],
    accentBg: '#ece6ff',
    studioAlgoId: 'coin-change-min',
    labSlug: 'coin-change',
    gameSlug: 'coin-change',
    code: {
      java: 'int[] dp = new int[amount + 1];\nArrays.fill(dp, amount + 1); dp[0] = 0;\nfor (int a = 1; a <= amount; a++)\n    for (int c : coins)\n        if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);',
      cpp: 'vector<int> dp(amount + 1, amount + 1); dp[0] = 0;\nfor (int a = 1; a <= amount; a++)\n    for (int c : coins)\n        if (a >= c) dp[a] = min(dp[a], dp[a - c] + 1);',
      python: 'dp = [amount + 1] * (amount + 1)\ndp[0] = 0\nfor a in range(1, amount + 1):\n    for c in coins:\n        if a >= c: dp[a] = min(dp[a], dp[a - c] + 1)',
    },
  },
  {
    slug: 'heap',
    num: 14,
    priority: 'MUST',
    week: 'Week 5 · Advanced',
    icon: '⛰️',
    title: 'Heap / Priority Queue',
    summary: 'Grab the smallest or largest item instantly while data streams in.',
    analogy: 'An ER triage desk where critical patients jump ahead of minor scratches automatically.',
    signals: ['k largest', 'top k', 'median stream', 'merge k sorted'],
    thoughtSteps: [
      'For top-k largest, keep a MIN-heap of size k (evict smallest).',
      'Building a heap with Floyd’s heapify is O(n), not O(n log n)!',
      'Heaps power Dijkstra’s algorithm and Huffman coding.',
    ],
    accentBg: '#ffe8d6',
    studioAlgoId: 'binary-min-heap',
    gameSlug: 'heap-builder',
    code: {
      java: 'PriorityQueue<Integer> pq = new PriorityQueue<>(); // min-heap\nfor (int x : nums) {\n    pq.offer(x);\n    if (pq.size() > k) pq.poll();\n}\nreturn pq.peek();',
      cpp: 'priority_queue<int, vector<int>, greater<int>> pq;\nfor (int x : nums) {\n    pq.push(x);\n    if ((int)pq.size() > k) pq.pop();\n}\nreturn pq.top();',
      python: 'import heapq\npq = []\nfor x in nums:\n    heapq.heappush(pq, x)\n    if len(pq) > k: heapq.heappop(pq)\nreturn pq[0]',
    },
  },
  {
    slug: 'graphs',
    num: 15,
    priority: 'MUST',
    week: 'Week 5 · Advanced',
    icon: '🕸️',
    title: 'Graphs (BFS, DFS, Topo, Dijkstra)',
    summary: 'Model cities, prerequisites, grids, and networks with vertices and edges.',
    analogy: 'Ripples on a pond (BFS) find the shortest unweighted hops; a cave diver (DFS) explores every tunnel deeply.',
    signals: ['grid', 'shortest path', 'islands', 'prerequisites', 'network'],
    thoughtSteps: [
      'Always track visited[] immediately upon enqueueing/entering.',
      'Unweighted shortest path → BFS. Weighted (≥ 0) → Dijkstra.',
      'Directed dependency order → Kahn’s Topological Sort (in-degree).',
    ],
    accentBg: '#ddf0ff',
    studioAlgoId: 'dijkstra',
    labSlug: 'islands',
    gameSlug: 'maze-race',
    code: {
      java: 'Queue<Integer> q = new ArrayDeque<>();\nq.offer(src); vis[src] = true;\nwhile (!q.isEmpty()) {\n    int u = q.poll();\n    for (int v : adj[u]) if (!vis[v]) { vis[v] = true; q.offer(v); }\n}',
      cpp: 'queue<int> q; q.push(src); vis[src] = 1;\nwhile (!q.empty()) {\n    int u = q.front(); q.pop();\n    for (int v : adj[u]) if (!vis[v]) { vis[v] = 1; q.push(v); }\n}',
      python: 'from collections import deque\nq = deque([src]); vis = {src}\nwhile q:\n    u = q.popleft()\n    for v in adj[u]:\n        if v not in vis: vis.add(v); q.append(v)',
    },
  },
  {
    slug: 'greedy',
    num: 16,
    priority: 'STRONG',
    week: 'Week 5 · Advanced',
    icon: '🤑',
    title: 'Greedy Algorithms',
    summary: 'Pick the best local choice — and prove why you never regret it.',
    analogy: 'Grabbing the earliest-ending concert so you leave the maximum evening free to attend more shows!',
    signals: ['maximize count', 'earliest finish', 'jump game', 'fractional'],
    thoughtSteps: [
      'Always test a counterexample (like coins [1, 3, 4] → 6)!',
      'Sort by the key metric (finish time, deadline, value/weight ratio).',
      'If a counterexample breaks greedy, switch to DP.',
    ],
    accentBg: '#fff4c2',
    studioAlgoId: 'activity-selection',
    labSlug: 'coin-change',
    gameSlug: 'meeting-scheduler',
    code: {
      java: 'Arrays.sort(jobs, (a, b) -> Integer.compare(a[1], b[1]));\nint count = 0, lastEnd = -1;\nfor (int[] j : jobs) if (j[0] >= lastEnd) { count++; lastEnd = j[1]; }',
      cpp: 'sort(jobs.begin(), jobs.end(), [](auto& a, auto& b){ return a[1] < b[1]; });\nint count = 0, lastEnd = -1;\nfor (auto& j : jobs) if (j[0] >= lastEnd) { count++; lastEnd = j[1]; }',
      python: 'jobs.sort(key=lambda x: x[1])\ncount, last_end = 0, -1\nfor s, e in jobs:\n    if s >= last_end: count += 1; last_end = e',
    },
  },
  {
    slug: 'intervals',
    num: 17,
    priority: 'STRONG',
    week: 'Week 5 · Advanced',
    icon: '📅',
    title: 'Intervals',
    summary: 'Sort by start time to merge overlaps; sort by end time to schedule max.',
    analogy: 'Coloring sticky notes onto a day planner wall — overlapping blocks stand out immediately once sorted left to right.',
    signals: ['meeting rooms', 'merge intervals', 'overlap', 'calendar'],
    thoughtSteps: [
      'Check overlap condition: a.start < b.end && b.start < a.end.',
      'Merging: sort by start, extend prev.end = max(prev.end, curr.end).',
      'Scheduling: sort by end, greedily pick next non-overlapping.',
    ],
    accentBg: '#dcf8e5',
    studioAlgoId: 'activity-selection',
    gameSlug: 'meeting-scheduler',
    code: {
      java: 'Arrays.sort(iv, (a, b) -> a[0] - b[0]);\nList<int[]> out = new ArrayList<>();\nfor (int[] x : iv) {\n    if (out.isEmpty() || out.get(out.size()-1)[1] < x[0]) out.add(x);\n    else out.get(out.size()-1)[1] = Math.max(out.get(out.size()-1)[1], x[1]);\n}',
      cpp: 'sort(iv.begin(), iv.end());\nvector<vector<int>> out;\nfor (auto& x : iv) {\n    if (out.empty() || out.back()[1] < x[0]) out.push_back(x);\n    else out.back()[1] = max(out.back()[1], x[1]);\n}',
      python: 'iv.sort()\nout = []\nfor s, e in iv:\n    if not out or out[-1][1] < s: out.append([s, e])\n    else: out[-1][1] = max(out[-1][1], e)',
    },
  },
  {
    slug: 'union-find',
    num: 18,
    priority: 'STRONG',
    week: 'Week 6 · Extras + Mocks',
    icon: '🤝',
    title: 'Union-Find (Disjoint Set)',
    summary: 'Merge groups and check connectivity in near-constant O(α(n)) time.',
    analogy: 'Club presidents: instead of listing every member twice, just elect one boss to represent the entire group.',
    signals: ['connected components', 'redundant edge', 'MST', 'accounts merge'],
    thoughtSteps: [
      'Path compression: parent[x] = find(parent[x]).',
      'Union by rank/size keeps the tree ultra-flat.',
      'Powers Kruskal’s Minimum Spanning Tree cycle detection.',
    ],
    accentBg: '#ece6ff',
    studioAlgoId: 'disjoint-set-union',
    gameSlug: 'kruskal-builder',
    code: {
      java: 'int find(int x) {\n    return parent[x] == x ? x : (parent[x] = find(parent[x]));\n}\nboolean union(int a, int b) {\n    a = find(a); b = find(b); if (a == b) return false;\n    parent[a] = b; return true;\n}',
      cpp: 'int find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\nbool unite(int a, int b) {\n    a = find(a); b = find(b); if (a == b) return false;\n    p[a] = b; return true;\n}',
      python: 'def find(x):\n    if p[x] != x: p[x] = find(p[x])\n    return p[x]\ndef union(a, b):\n    ra, rb = find(a), find(b)\n    if ra == rb: return False\n    p[ra] = rb; return True',
    },
  },
  {
    slug: 'trie',
    num: 19,
    priority: 'STRONG',
    week: 'Week 6 · Extras + Mocks',
    icon: '🔤',
    title: 'Trie (Prefix Tree)',
    summary: 'Share common prefixes so autocomplete & word search fly in O(L).',
    analogy: 'A dictionary index tab where "CAT", "CAR", and "CARD" all travel down C → A before splitting.',
    signals: ['prefix', 'autocomplete', 'startsWith', 'dictionary'],
    thoughtSteps: [
      'Each node holds children[26] (or map) and an isEnd boolean flag.',
      'Insert and search take O(length of word) independent of dictionary size.',
      'Combine with DFS for wildcard matching and word boards.',
    ],
    accentBg: '#ffe1ee',
    studioAlgoId: 'standard-trie',
    code: {
      java: 'class TrieNode {\n    TrieNode[] next = new TrieNode[26];\n    boolean end;\n}',
      cpp: 'struct TrieNode {\n    TrieNode* next[26] = {};\n    bool end = false;\n};',
      python: 'class TrieNode:\n    def __init__(self):\n        self.next = {}\n        self.end = False',
    },
  },
  {
    slug: 'bit-manipulation',
    num: 20,
    priority: 'STRONG',
    week: 'Week 6 · Extras + Mocks',
    icon: '💡',
    title: 'Bit Manipulation',
    summary: 'Flip switches directly with XOR, shifts, and n & (n − 1) tricks.',
    analogy: 'A row of 8 light switches on a wall: XOR flips the switch, AND tests if the light is glowing.',
    signals: ['single number', 'power of two', 'XOR', 'bitmask'],
    thoughtSteps: [
      'x ^ x == 0 and x ^ 0 == x cancels duplicate pairs instantly.',
      'n & (n - 1) clears the lowest set 1-bit (Brian Kernighan’s trick).',
      'Use bitmasks for DP subsets when n ≤ 18.',
    ],
    accentBg: '#ddf0ff',
    studioAlgoId: 'kernighan-gray-code',
    gameSlug: 'bit-flipper',
    code: {
      java: 'int single = 0;\nfor (int x : nums) single ^= x;\n// Clear lowest set bit:\nint cleared = n & (n - 1);',
      cpp: 'int single = 0;\nfor (int x : nums) single ^= x;\nint cleared = n & (n - 1);',
      python: 'single = 0\nfor x in nums: single ^= x\ncleared = n & (n - 1)',
    },
  },
  {
    slug: 'math',
    num: 21,
    priority: 'STRONG',
    week: 'Week 6 · Extras + Mocks',
    icon: '🧮',
    title: 'Math & Number Theory',
    summary: 'GCD, Sieve of Eratosthenes, and fast binary exponentiation.',
    analogy: 'Finding all primes with a stamp pad: circle 2, cross out every multiple of 2; circle 3, cross out every multiple of 3.',
    signals: ['prime', 'GCD', 'modulo 10^9+7', 'power'],
    thoughtSteps: [
      'Euclidean GCD(a, b) = GCD(b, a % b) runs in O(log min(a, b)).',
      'Binary exponentiation computes a^b mod M in O(log b).',
      'Sieve marks composites up to n in O(n log log n).',
    ],
    accentBg: '#ffe8d6',
    studioAlgoId: 'sieve-of-eratosthenes',
    code: {
      java: 'int gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}',
      cpp: 'int gcd(int a, int b) {\n    return b == 0 ? a : gcd(b, a % b);\n}',
      python: 'def gcd(a, b):\n    while b: a, b = b, a % b\n    return a',
    },
  },
  {
    slug: 'segment-fenwick',
    num: 22,
    priority: 'STRONG',
    week: 'Week 6 · Extras + Mocks',
    icon: '🏗️',
    title: 'Segment Tree & Fenwick Tree',
    summary: 'Both point updates and range queries in blazing O(log n).',
    analogy: 'A sports scoreboard storing quarter totals, half totals, and full-game totals so updating one play only refreshes 3 boxes.',
    signals: ['range query + update', 'mutable range sum', 'lazy propagation'],
    thoughtSteps: [
      'Prefix sums break if the array changes dynamically; trees fix it!',
      'Fenwick (BIT) takes just 10 lines using i & -i for prefix sums.',
      'Segment Tree generalizes to min, max, gcd, and lazy range updates.',
    ],
    accentBg: '#dcf8e5',
    studioAlgoId: 'segment-tree',
    gameSlug: 'segment-tree-sniper',
    code: {
      java: 'void update(int i, int delta) {\n    for (; i <= n; i += i & -i) bit[i] += delta;\n}\nint query(int i) {\n    int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s;\n}',
      cpp: 'void update(int i, int delta) {\n    for (; i <= n; i += i & -i) bit[i] += delta;\n}\nint query(int i) {\n    int s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s;\n}',
      python: 'def update(i, delta):\n    while i <= n: bit[i] += delta; i += i & -i\ndef query(i):\n    s = 0\n    while i > 0: s += bit[i]; i -= i & -i\n    return s',
    },
  },
];

export const DSA_TOPIC_MAP = new Map<string, DsaTopic>(
  DSA_TOPICS.map((t) => [t.slug, t])
);

const TOPICS_KEY = 'algovista_topics_done_v1';

export function loadCompletedTopics(): string[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(TOPICS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveCompletedTopics(slugs: string[]): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(TOPICS_KEY, JSON.stringify(slugs));
    }
  } catch {
    // ignore storage errors
  }
}
