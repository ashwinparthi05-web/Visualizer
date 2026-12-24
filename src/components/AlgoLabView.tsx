import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, FlaskConical, Play } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { playPointerTick, playSuccessFanfare } from '../utils/audio';
import { themeSurface } from '../utils/themeColor';
import { PatternFinderView } from './PatternFinderView';
import { BlueprintTapeCorners } from './ThemeDecorations';

export type LabSubTab = 'experiments' | 'patterns';

export interface LabApproachMeta {
  name: string;
  bigO: string;
  color: string;
}

export interface AlgoLabMeta {
  slug: string;
  icon: string;
  title: string;
  difficulty: 'Easy' | 'Medium';
  topic: string;
  prompt: string;
  bg: string;
  studioAlgoId: string;
  approaches: LabApproachMeta[];
}

export const ALGO_LABS: AlgoLabMeta[] = [
  {
    slug: 'two-sum',
    icon: '🎯',
    title: 'Two Sum',
    difficulty: 'Easy',
    topic: 'Hashing / Two Pointers',
    prompt: 'Given an array nums and a target, return indices of two numbers that add up to target.',
    bg: '#fff4c2',
    studioAlgoId: 'two-pointers-two-sum',
    approaches: [
      { name: 'Check every pair', bigO: 'O(n²)', color: '#ff7a7a' },
      { name: 'Sort + two pointers', bigO: 'O(n log n)', color: '#ffd84d' },
      { name: 'HashMap of seen values', bigO: 'O(n)', color: '#8fe3a8' },
    ],
  },
  {
    slug: 'coin-change',
    icon: '🪙',
    title: 'Coin Change (Greedy vs DP)',
    difficulty: 'Medium',
    topic: 'Dynamic Programming',
    prompt: 'Make an exact amount using the fewest coins — see when Greedy breaks vs DP!',
    bg: '#ffe8d6',
    studioAlgoId: 'coin-change-min',
    approaches: [
      { name: 'Biggest coin first (Greedy)', bigO: 'O(c log c)', color: '#ff7a7a' },
      { name: 'Bottom-up DP table', bigO: 'O(amount · c)', color: '#8fe3a8' },
    ],
  },
  {
    slug: 'sorting-race',
    icon: '🏁',
    title: 'Sorting Race',
    difficulty: 'Easy',
    topic: 'Sorting',
    prompt: 'Race Bubble, Selection, Insertion, Merge, and Quick Sort on the exact same input array!',
    bg: '#ddf0ff',
    studioAlgoId: 'quick-sort-lomuto',
    approaches: [
      { name: 'Bubble Sort', bigO: 'O(n²)', color: '#ff7a7a' },
      { name: 'Selection Sort', bigO: 'O(n²)', color: '#ffb37a' },
      { name: 'Insertion Sort', bigO: 'O(n²)', color: '#ffd84d' },
      { name: 'Merge Sort', bigO: 'O(n log n)', color: '#8ecbff' },
      { name: 'Quick Sort', bigO: 'O(n log n)', color: '#8fe3a8' },
    ],
  },
  {
    slug: 'climbing-stairs',
    icon: '🪜',
    title: 'Climbing Stairs (Fibonacci)',
    difficulty: 'Easy',
    topic: 'Dynamic Programming',
    prompt: 'Count distinct ways to climb n stairs taking 1 or 2 steps at a time.',
    bg: '#ece6ff',
    studioAlgoId: 'climbing-stairs',
    approaches: [
      { name: 'Plain recursion', bigO: 'O(2ⁿ)', color: '#ff7a7a' },
      { name: 'Recursion + memo', bigO: 'O(n)', color: '#8ecbff' },
      { name: 'Two variables (O(1) space)', bigO: 'O(n)', color: '#8fe3a8' },
    ],
  },
  {
    slug: 'search-sorted',
    icon: '🔍',
    title: 'Search in a Sorted Array',
    difficulty: 'Easy',
    topic: 'Binary Search',
    prompt: 'Find target inside a sorted array — linear scan vs cutting in half each step.',
    bg: '#dcf8e5',
    studioAlgoId: 'binary-search-iterative',
    approaches: [
      { name: 'Linear scan', bigO: 'O(n)', color: '#ff7a7a' },
      { name: 'Binary search', bigO: 'O(log n)', color: '#8fe3a8' },
    ],
  },
  {
    slug: 'islands',
    icon: '🏝️',
    title: 'Number of Islands',
    difficulty: 'Medium',
    topic: 'Graph Traversal',
    prompt: 'Toggle land & water tiles on a grid, then race DFS vs BFS flood-fill.',
    bg: '#ffe1ee',
    studioAlgoId: 'bfs',
    approaches: [
      { name: 'DFS (sink the island)', bigO: 'O(R·C)', color: '#c3b1ff' },
      { name: 'BFS (flood with queue)', bigO: 'O(R·C)', color: '#8fe3a8' },
    ],
  },
];

interface RaceResult {
  name: string;
  bigO: string;
  color: string;
  ops: number;
  answer: string;
}

function runLabRace(slug: string, param: number, grid: number[][]): RaceResult[] {
  if (slug === 'two-sum') {
    const n = Math.max(8, Math.min(200, param));
    const arr = Array.from({ length: n }, (_, i) => i + 1);
    const target = arr[n - 2] + arr[n - 1];
    let ops1 = 0;
    let ans1 = 'none';
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        ops1++;
        if (arr[i] + arr[j] === target) { ans1 = `[${i}, ${j}]`; break; }
      }
      if (ans1 !== 'none') break;
    }
    let ops2 = Math.round(n * Math.log2(n));
    let l = 0, r = n - 1, ans2 = 'none';
    while (l < r) {
      ops2++;
      const s = arr[l] + arr[r];
      if (s === target) { ans2 = `[${l}, ${r}]`; break; }
      if (s < target) l++; else r--;
    }
    let ops3 = 0, ans3 = 'none';
    const map = new Map<number, number>();
    for (let i = 0; i < n; i++) {
      ops3++;
      if (map.has(target - arr[i])) { ans3 = `[${map.get(target - arr[i])}, ${i}]`; break; }
      map.set(arr[i], i);
    }
    return [
      { name: 'Check every pair', bigO: 'O(n²)', color: '#ff7a7a', ops: ops1, answer: ans1 },
      { name: 'Sort + two pointers', bigO: 'O(n log n)', color: '#ffd84d', ops: ops2, answer: ans2 },
      { name: 'HashMap of seen values', bigO: 'O(n)', color: '#8fe3a8', ops: ops3, answer: ans3 },
    ];
  }

  if (slug === 'coin-change') {
    const coins = [1, 3, 4];
    const target = Math.max(4, Math.min(40, param));
    let gOps = 0, gRem = target;
    const gPath: number[] = [];
    for (const c of [...coins].sort((a, b) => b - a)) {
      while (gRem >= c) { gOps++; gPath.push(c); gRem -= c; }
    }
    let dpOps = 0;
    const dp = Array(target + 1).fill(1e9);
    dp[0] = 0;
    for (let a = 1; a <= target; a++) {
      for (const c of coins) {
        dpOps++;
        if (a >= c && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;
      }
    }
    return [
      { name: 'Biggest coin first (Greedy)', bigO: 'O(c log c)', color: '#ff7a7a', ops: gOps, answer: `${gPath.length} coins (${gPath.join('+')})` },
      { name: 'Bottom-up DP table', bigO: 'O(amount · c)', color: '#8fe3a8', ops: dpOps, answer: `${dp[target]} coins optimal!` },
    ];
  }

  if (slug === 'sorting-race') {
    const n = Math.max(10, Math.min(120, param));
    const base = Array.from({ length: n }, (_, i) => ((i * 37 + 19) % n) + 1);
    let bOps = 0;
    const b = [...base];
    for (let i = 0; i < n; i++) for (let j = 0; j < n - 1 - i; j++) { bOps++; if (b[j] > b[j + 1]) [b[j], b[j + 1]] = [b[j + 1], b[j]]; }
    let sOps = 0;
    const s = [...base];
    for (let i = 0; i < n; i++) { let m = i; for (let j = i + 1; j < n; j++) { sOps++; if (s[j] < s[m]) m = j; } [s[i], s[m]] = [s[m], s[i]]; }
    let iOps = 0;
    const ins = [...base];
    for (let i = 1; i < n; i++) { const key = ins[i]; let j = i - 1; while (j >= 0 && (++iOps > 0) && ins[j] > key) { ins[j + 1] = ins[j]; j--; } ins[j + 1] = key; }
    let mOps = 0;
    const msort = (a: number[]): number[] => {
      if (a.length <= 1) return a;
      const mid = a.length >> 1;
      const L = msort(a.slice(0, mid)), R = msort(a.slice(mid));
      const out: number[] = [];
      let x = 0, y = 0;
      while (x < L.length && y < R.length) { mOps++; out.push(L[x] <= R[y] ? L[x++] : R[y++]); }
      return [...out, ...L.slice(x), ...R.slice(y)];
    };
    msort(base);
    let qOps = 0;
    const q = [...base];
    const qs = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const p = q[hi]; let idx = lo;
      for (let j = lo; j < hi; j++) { qOps++; if (q[j] <= p) { [q[idx], q[j]] = [q[j], q[idx]]; idx++; } }
      [q[idx], q[hi]] = [q[hi], q[idx]];
      qs(lo, idx - 1); qs(idx + 1, hi);
    };
    qs(0, n - 1);
    return [
      { name: 'Bubble Sort', bigO: 'O(n²)', color: '#ff7a7a', ops: bOps, answer: 'sorted' },
      { name: 'Selection Sort', bigO: 'O(n²)', color: '#ffb37a', ops: sOps, answer: 'sorted' },
      { name: 'Insertion Sort', bigO: 'O(n²)', color: '#ffd84d', ops: iOps, answer: 'sorted' },
      { name: 'Merge Sort', bigO: 'O(n log n)', color: '#8ecbff', ops: mOps, answer: 'sorted' },
      { name: 'Quick Sort', bigO: 'O(n log n)', color: '#8fe3a8', ops: qOps, answer: 'sorted' },
    ];
  }

  if (slug === 'climbing-stairs') {
    const n = Math.max(4, Math.min(20, param));
    let rOps = 0;
    const fib = (k: number): number => { rOps++; return k <= 1 ? 1 : fib(k - 1) + fib(k - 2); };
    const ans = fib(n);
    let mOps = 0;
    const memo = new Map<number, number>();
    const mfib = (k: number): number => {
      mOps++;
      if (k <= 1) return 1;
      if (memo.has(k)) return memo.get(k)!;
      const v = mfib(k - 1) + mfib(k - 2);
      memo.set(k, v);
      return v;
    };
    mfib(n);
    return [
      { name: 'Plain recursion', bigO: 'O(2ⁿ)', color: '#ff7a7a', ops: rOps, answer: `${ans} ways` },
      { name: 'Recursion + memo', bigO: 'O(n)', color: '#8ecbff', ops: mOps, answer: `${ans} ways` },
      { name: 'Two variables (O(1) space)', bigO: 'O(n)', color: '#8fe3a8', ops: n, answer: `${ans} ways` },
    ];
  }

  if (slug === 'search-sorted') {
    const n = Math.max(10, Math.min(1000, param));
    const target = n - 1;
    let linOps = 0;
    for (let i = 0; i < n; i++) { linOps++; if (i === target) break; }
    let binOps = 0, lo = 0, hi = n - 1;
    while (lo <= hi) {
      binOps++;
      const mid = (lo + hi) >> 1;
      if (mid === target) break;
      if (mid < target) lo = mid + 1; else hi = mid - 1;
    }
    return [
      { name: 'Linear scan', bigO: 'O(n)', color: '#ff7a7a', ops: linOps, answer: `idx ${target}` },
      { name: 'Binary search', bigO: 'O(log n)', color: '#8fe3a8', ops: binOps, answer: `idx ${target}` },
    ];
  }

  // islands
  const R = grid.length, C = grid[0].length;
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  let dfsOps = 0, dfsIslands = 0;
  const seenD = grid.map((r) => r.map(() => false));
  const dfs = (r: number, c: number) => {
    dfsOps++;
    seenD[r][c] = true;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1 && !seenD[nr][nc]) dfs(nr, nc);
    }
  };
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) { dfsOps++; if (grid[r][c] === 1 && !seenD[r][c]) { dfsIslands++; dfs(r, c); } }

  let bfsOps = 0, bfsIslands = 0;
  const seenB = grid.map((r) => r.map(() => false));
  for (let r = 0; r < R; r++) {
    for (let c = 0; c < C; c++) {
      bfsOps++;
      if (grid[r][c] === 1 && !seenB[r][c]) {
        bfsIslands++;
        const q: Array<[number, number]> = [[r, c]];
        seenB[r][c] = true;
        while (q.length) {
          const [cr, cc] = q.shift()!;
          bfsOps++;
          for (const [dr, dc] of dirs) {
            const nr = cr + dr, nc = cc + dc;
            if (nr >= 0 && nr < R && nc >= 0 && nc < C && grid[nr][nc] === 1 && !seenB[nr][nc]) {
              seenB[nr][nc] = true;
              q.push([nr, nc]);
            }
          }
        }
      }
    }
  }
  return [
    { name: 'DFS (sink the island)', bigO: 'O(R·C)', color: '#c3b1ff', ops: dfsOps, answer: `${dfsIslands} islands` },
    { name: 'BFS (flood with queue)', bigO: 'O(R·C)', color: '#8fe3a8', ops: bfsOps, answer: `${bfsIslands} islands` },
  ];
}

interface AlgoLabViewProps {
  activeSubTab: LabSubTab;
  onSelectSubTab: (tab: LabSubTab) => void;
  activeLabSlug: string | null;
  onSelectLab: (slug: string | null) => void;
  onOpenStudio: (algoId: string) => void;
  onOpenTopic: (slug: string) => void;
  onOpenGame: (gameSlug: string) => void;
}

export const AlgoLabView: React.FC<AlgoLabViewProps> = ({
  activeSubTab,
  onSelectSubTab,
  activeLabSlug,
  onSelectLab,
  onOpenStudio,
  onOpenTopic,
  onOpenGame,
}) => {
  const { isDark } = useTheme();
  const [param, setParam] = useState(40);
  const [grid, setGrid] = useState<number[][]>([
    [1, 1, 0, 0, 0, 1, 1],
    [1, 0, 0, 1, 0, 0, 1],
    [0, 0, 1, 1, 0, 0, 0],
    [1, 0, 0, 0, 0, 1, 0],
    [1, 1, 0, 1, 1, 1, 0],
  ]);

  const activeLab = ALGO_LABS.find((l) => l.slug === activeLabSlug);

  const effectiveParam = activeLab?.slug === 'climbing-stairs'
    ? Math.min(18, Math.max(4, param))
    : activeLab?.slug === 'coin-change'
    ? Math.min(30, Math.max(6, param))
    : activeLab?.slug === 'sorting-race'
    ? Math.min(90, Math.max(12, param))
    : activeLab?.slug === 'search-sorted'
    ? Math.min(500, Math.max(20, param))
    : Math.min(120, Math.max(10, param));

  const results = useMemo(
    () => (activeLab ? runLabRace(activeLab.slug, effectiveParam, grid) : []),
    [activeLab, effectiveParam, grid]
  );

  if (activeLab) {
    const maxOps = Math.max(1, ...results.map((r) => r.ops));
    const minOps = Math.min(...results.map((r) => r.ops));

    const toggleCell = (r: number, c: number) => {
      setGrid((prev) => prev.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? 1 - v : v))));
      playPointerTick();
    };

    return (
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => onSelectLab(null)} className="btn btn-sm bg-white">
              <ArrowLeft className="w-3.5 h-3.5" /> All Labs
            </button>
            <button type="button" onClick={() => onOpenStudio(activeLab.studioAlgoId)} className="btn btn-sm bg-[#8ecbff]">
              <FlaskConical className="w-3.5 h-3.5" /> Watch Step-by-Step in Studio
            </button>
          </div>

          <div className="card relative p-6 sm:p-7" style={{ backgroundColor: themeSurface(activeLab.bg, isDark) }}>
            <BlueprintTapeCorners />
            <div className="flex items-center gap-3 mb-2">
              <span className="text-4xl">{activeLab.icon}</span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="pill bg-white px-2.5 py-0.5 text-[10px] font-mono">{activeLab.difficulty}</span>
                  <span className="text-xs font-mono text-[#4a4760]">{activeLab.topic}</span>
                </div>
                <h1 className="text-3xl font-bold text-[#1f1d2b]">{activeLab.title}</h1>
              </div>
            </div>
            <p className="text-[#4a4760]">{activeLab.prompt}</p>
          </div>

          {/* Interactive Controls */}
          <div className="card p-5 bg-[#fffdf7] space-y-4">
            {activeLab.slug === 'islands' ? (
              <div className="space-y-2.5">
                <div className="text-xs font-mono uppercase tracking-wider text-[#77738c]">
                  Click cells to paint Land (green) or Water (blue)
                </div>
                <div className="inline-grid grid-cols-7 gap-1.5">
                  {grid.map((row, r) =>
                    row.map((val, c) => (
                      <button
                        key={`${r}-${c}`}
                        type="button"
                        onClick={() => toggleCell(r, c)}
                        className={`w-10 h-10 rounded-[8px] border-2 border-[#1f1d2b] font-bold text-xs transition-colors ${
                          val === 1 ? 'bg-[#8fe3a8]' : 'bg-[#ddf0ff]'
                        }`}
                      >
                        {val === 1 ? '🌿' : '🌊'}
                      </button>
                    ))
                  )}
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-4">
                <label className="text-sm font-bold text-[#1f1d2b]">
                  {activeLab.slug === 'coin-change'
                    ? `Target amount: ${effectiveParam}`
                    : `Input size n = ${effectiveParam}`}
                </label>
                <input
                  type="range"
                  min={
                    activeLab.slug === 'climbing-stairs' ? 4
                      : activeLab.slug === 'coin-change' ? 6
                      : activeLab.slug === 'sorting-race' ? 12
                      : activeLab.slug === 'search-sorted' ? 20 : 10
                  }
                  max={
                    activeLab.slug === 'climbing-stairs' ? 18
                      : activeLab.slug === 'coin-change' ? 30
                      : activeLab.slug === 'sorting-race' ? 90
                      : activeLab.slug === 'search-sorted' ? 500 : 120
                  }
                  value={effectiveParam}
                  onChange={(e) => { setParam(Number(e.target.value)); playPointerTick(); }}
                  className="algo-scrubber flex-1 min-w-[180px]"
                />
                <button type="button" onClick={() => playSuccessFanfare()} className="btn btn-sm bg-[#ffd84d]">
                  <Play className="w-3.5 h-3.5 fill-current" /> Race Measured
                </button>
              </div>
            )}
          </div>

          {/* Live Operation Race Chart */}
          <div className="card p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#1f1d2b]">📈 Live Operation Race</h2>
            <div className="space-y-4">
              {results.map((r) => {
                const winner = r.ops === minOps;
                return (
                  <div key={r.name} className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
                      <div className="flex items-center gap-2">
                        <span>{r.name}</span>
                        <span className="pill px-2 py-0.5 text-[10px] font-mono bg-[#fffdf7]">{r.bigO}</span>
                        {winner && <span className="pill px-2 py-0.5 text-[10px] font-mono bg-[#8fe3a8]">🏆 FASTEST</span>}
                      </div>
                      <span className="font-mono text-xs tabular-nums">
                        <b>{r.ops.toLocaleString()}</b> ops · <span className="text-[#4a4760]">{r.answer}</span>
                      </span>
                    </div>
                    <div className="h-6 rounded-full bg-[#f4f2fa] border-2 border-[#1f1d2b] overflow-hidden">
                      <div
                        className="h-full transition-all duration-300 border-r-2 border-[#1f1d2b]"
                        style={{
                          width: `${Math.max(4, (r.ops / maxOps) * 100)}%`,
                          backgroundColor: r.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8">
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        {/* Sub-tab Switcher: Approach Labs vs Pattern Finder */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl border-2 border-[#1f1d2b] bg-[#fffdf7] shadow-[3px_3px_0_#1f1d2b]">
            <button
              type="button"
              onClick={() => onSelectSubTab('experiments')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeSubTab === 'experiments'
                  ? 'bg-[#ffd84d] text-[#1f1d2b] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]'
                  : 'text-[#4a4760] border-2 border-transparent hover:bg-[#f4f1ea]'
              }`}
            >
              <FlaskConical className="w-4 h-4" />
              Approach Labs
              <span className="pill bg-white px-2 py-0.5 text-[10px] font-mono">
                {ALGO_LABS.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onSelectSubTab('patterns')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                activeSubTab === 'patterns'
                  ? 'bg-[#ece6ff] text-[#1f1d2b] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]'
                  : 'text-[#4a4760] border-2 border-transparent hover:bg-[#f4f1ea]'
              }`}
            >
              <Compass className="w-4 h-4" />
              Pattern Finder
            </button>
          </div>
          <span className="text-xs font-mono text-[#6e6a82] hidden sm:inline">
            {activeSubTab === 'experiments'
              ? 'Compare brute force vs optimal live'
              : 'Identify the right algorithm in 2 clicks'}
          </span>
        </div>

        {activeSubTab === 'patterns' ? (
          <PatternFinderView
            embedded
            onOpenTopic={onOpenTopic}
            onOpenStudio={onOpenStudio}
            onOpenGame={onOpenGame}
          />
        ) : (
          <div className="space-y-8 animate-fade-in">
            <div className="card relative p-6 sm:p-8 bg-[#ddf0ff] space-y-3">
              <BlueprintTapeCorners />
              <span className="pill bg-white px-3 py-1 text-xs font-mono inline-block">
                🧪 THE ALGO LAB
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold text-[#1f1d2b] leading-tight">
                Same problem, different algorithms
              </h1>
              <p className="text-base text-[#4a4760] max-w-2xl">
                Run every approach on the exact same input, watch real operation counts explode for
                brute force vs optimal, and jump straight into the 5-language Visualizer Studio.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {ALGO_LABS.map((lab) => (
                <button
                  key={lab.slug}
                  type="button"
                  onClick={() => {
                    setParam(lab.slug === 'climbing-stairs' ? 12 : lab.slug === 'coin-change' ? 14 : 40);
                    onSelectLab(lab.slug);
                  }}
                  className="card card-hover p-5 text-left flex flex-col justify-between gap-4"
                  style={{ backgroundColor: themeSurface(lab.bg, isDark) }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{lab.icon}</span>
                      <span className="pill bg-white px-2.5 py-0.5 text-[10px] font-mono">{lab.difficulty}</span>
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-[#1f1d2b]">{lab.title}</h2>
                      <p className="text-xs font-mono text-[#4a4760] mt-0.5">{lab.topic}</p>
                    </div>
                    <p className="text-sm text-[#4a4760]">{lab.prompt}</p>
                    <div className="space-y-1.5">
                      {lab.approaches.map((a) => (
                        <div key={a.name} className="flex items-center justify-between text-xs bg-white/85 border border-[#1f1d2b] rounded-lg px-2.5 py-1">
                          <span className="font-medium truncate">{a.name}</span>
                          <span className="font-mono font-bold shrink-0 ml-2">{a.bigO}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1f1d2b]">
                    Open Lab <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
