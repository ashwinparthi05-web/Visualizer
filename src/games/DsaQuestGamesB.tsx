import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import {
  playErrorBuzz,
  playPointerTick,
  playSuccessFanfare,
  playSwapChord,
} from '../utils/audio';
import { MiniGameProps } from './DsaQuestGamesA';

// =========================================================================
// 6. TOWER OF HANOI (Recursion Puzzle)
// =========================================================================
function buildHanoiMoves(n: number, from: number, to: number, aux: number, out: Array<[number, number]>) {
  if (n === 0) return;
  buildHanoiMoves(n - 1, from, aux, to, out);
  out.push([from, to]);
  buildHanoiMoves(n - 1, aux, to, from, out);
}

export const TowerOfHanoiGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [diskCount, setDiskCount] = useState(4);
  const [pegs, setPegs] = useState<number[][]>(() => [[4, 3, 2, 1], [], []]);
  const [selectedPeg, setSelectedPeg] = useState<number | null>(null);
  const [moves, setMoves] = useState(0);
  const [solving, setSolving] = useState(false);
  const [errMsg, setErrMsg] = useState<string | null>(null);
  const solveTimer = useRef<number | null>(null);

  const optimal = Math.pow(2, diskCount) - 1;
  const won = pegs[2].length === diskCount;

  const stopTimer = () => {
    if (solveTimer.current !== null) {
      window.clearInterval(solveTimer.current);
      solveTimer.current = null;
    }
    setSolving(false);
  };

  useEffect(() => () => stopTimer(), []);

  const reset = (n = diskCount) => {
    stopTimer();
    setDiskCount(n);
    setPegs([Array.from({ length: n }, (_, i) => n - i), [], []]);
    setSelectedPeg(null);
    setMoves(0);
    setErrMsg(null);
  };

  const clickPeg = (idx: number) => {
    if (solving || won) return;
    setErrMsg(null);
    if (selectedPeg === null) {
      if (pegs[idx].length === 0) return;
      setSelectedPeg(idx);
      playPointerTick();
      return;
    }
    if (selectedPeg === idx) {
      setSelectedPeg(null);
      return;
    }
    const src = pegs[selectedPeg];
    const dst = pegs[idx];
    const disk = src[src.length - 1];
    if (dst.length > 0 && dst[dst.length - 1] < disk) {
      setErrMsg('Cannot place a larger disk on top of a smaller disk!');
      playErrorBuzz();
      setSelectedPeg(null);
      return;
    }
    const next = pegs.map((p, i) => {
      if (i === selectedPeg) return p.slice(0, -1);
      if (i === idx) return [...p, disk];
      return p;
    });
    setPegs(next);
    setSelectedPeg(null);
    const nextMoves = moves + 1;
    setMoves(nextMoves);
    playSwapChord();
    if (next[2].length === diskCount) {
      playSuccessFanfare();
      onWin(nextMoves === optimal ? 130 : 75, nextMoves === optimal);
    }
  };

  const autoSolve = () => {
    reset(diskCount);
    const seq: Array<[number, number]> = [];
    buildHanoiMoves(diskCount, 0, 2, 1, seq);
    setSolving(true);
    let step = 0;
    solveTimer.current = window.setInterval(() => {
      const [from, to] = seq[step];
      setPegs((prev) => {
        const next = prev.map((p) => [...p]);
        const d = next[from].pop();
        if (d !== undefined) next[to].push(d);
        return next;
      });
      setMoves(step + 1);
      playPointerTick();
      step++;
      if (step >= seq.length) {
        stopTimer();
        playSuccessFanfare();
      }
    }, 340);
  };

  const diskColors = ['#8fe3a8', '#ffd84d', '#c3b1ff', '#FB923C', '#F43F5E'];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {[3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => reset(n)}
              className={`px-2.5 py-1 rounded-[3px] text-[11px] font-mono border ${
                diskCount === n
                  ? 'border-[#1f1d2b] bg-[#ffe1ee] text-[#be185d]'
                  : 'border-[#1f1d2b]/30 bg-white text-[#77738c]'
              }`}
            >
              {n} Disks
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
          <span className="text-[#4a4760]">Moves: <b className="text-[#1f1d2b]">{moves}</b></span>
          <span className="text-[#0f8a5f]">Optimal: {optimal}</span>
          <button type="button" onClick={autoSolve} disabled={solving} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-[#0f8a5f] disabled:opacity-40">
            <Play className="w-3 h-3 fill-current" /> Auto-Solve
          </button>
          <button type="button" onClick={() => reset(diskCount)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-[#4a4760]">
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>
      </div>

      {/* 3 Pegs */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5 pt-4">
        {['Peg A', 'Peg B (Aux)', 'Peg C (Goal)'].map((label, pegIdx) => {
          const isSel = selectedPeg === pegIdx;
          const stack = pegs[pegIdx];
          return (
            <button
              key={label}
              type="button"
              onClick={() => clickPeg(pegIdx)}
              className={`relative h-[220px] rounded-[6px] bg-white border p-3 flex flex-col justify-end items-center transition-all ${
                isSel ? 'border-[#0f8a5f] shadow-[3px_3px_0_#1f1d2b]' : 'border-[#1f1d2b]/30 hover:border-[#1f1d2b]'
              }`}
            >
              {/* Vertical rod */}
              <div className="absolute bottom-8 top-6 w-1.5 rounded-full bg-[#d5cfe8]" />
              {/* Disks */}
              <div className="relative z-10 w-full flex flex-col-reverse items-center gap-1.5 mb-2">
                {stack.map((d, i) => {
                  const isTop = i === stack.length - 1 && isSel;
                  return (
                    <div
                      key={d}
                      className="h-6 rounded-[3px] flex items-center justify-center font-mono text-[11px] font-bold text-[#1f1d2b] transition-transform"
                      style={{
                        width: `${28 + d * (68 / diskCount)}%`,
                        backgroundColor: diskColors[(d - 1) % diskColors.length],
                        transform: isTop ? 'translateY(-14px)' : undefined,
                      }}
                    >
                      {d}
                    </div>
                  );
                })}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#77738c]">{label}</div>
            </button>
          );
        })}
      </div>

      {errMsg && <div className="text-xs font-mono text-[#b91c1c]">{errMsg}</div>}
      {won && !solving && (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Solved in {moves} moves ({moves === optimal ? 'Exact 2ⁿ − 1 optimal!' : `Optimal is ${optimal}`}).
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 7. N-QUEENS (Backtracking Puzzle)
// =========================================================================
function solveNQueens(n: number): number[] | null {
  const cols = new Set<number>();
  const d1 = new Set<number>();
  const d2 = new Set<number>();
  const pos = Array(n).fill(-1);
  const bt = (r: number): boolean => {
    if (r === n) return true;
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
      pos[r] = c;
      cols.add(c);
      d1.add(r - c);
      d2.add(r + c);
      if (bt(r + 1)) return true;
      cols.delete(c);
      d1.delete(r - c);
      d2.delete(r + c);
    }
    return false;
  };
  return bt(0) ? pos : null;
}

export const NQueensGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [n, setN] = useState(4);
  const [queens, setQueens] = useState<Array<[number, number]>>([]);
  const [autoSolved, setAutoSolved] = useState(false);

  const conflicts = useMemo(() => {
    const bad = new Set<string>();
    for (let i = 0; i < queens.length; i++) {
      for (let j = i + 1; j < queens.length; j++) {
        const [r1, c1] = queens[i];
        const [r2, c2] = queens[j];
        if (r1 === r2 || c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2)) {
          bad.add(`${r1},${c1}`);
          bad.add(`${r2},${c2}`);
        }
      }
    }
    return bad;
  }, [queens]);

  const solved = queens.length === n && conflicts.size === 0;

  const toggleCell = (r: number, c: number) => {
    setAutoSolved(false);
    const exists = queens.some(([qr, qc]) => qr === r && qc === c);
    let next: Array<[number, number]>;
    if (exists) {
      next = queens.filter(([qr, qc]) => !(qr === r && qc === c));
      playPointerTick();
    } else {
      if (queens.length >= n) {
        playErrorBuzz();
        return;
      }
      next = [...queens, [r, c]];
      const hasHit = queens.some(([qr, qc]) => qr === r || qc === c || Math.abs(qr - r) === Math.abs(qc - c));
      if (hasHit) playErrorBuzz();
      else playSwapChord();
    }
    setQueens(next);
    if (next.length === n) {
      const anyConflict = next.some(([r1, c1], i) =>
        next.some(([r2, c2], j) => i !== j && (r1 === r2 || c1 === c2 || Math.abs(r1 - r2) === Math.abs(c1 - c2)))
      );
      if (!anyConflict) {
        playSuccessFanfare();
        onWin(n * 25, true);
      }
    }
  };

  const watchSolve = () => {
    const sol = solveNQueens(n);
    if (!sol) return;
    setAutoSolved(true);
    setQueens(sol.map((c, r) => [r, c]));
    playSuccessFanfare();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {[4, 5, 6, 8].map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => {
                setN(sz);
                setQueens([]);
                setAutoSolved(false);
              }}
              className={`px-2.5 py-1 rounded-[3px] text-[11px] font-mono border ${
                n === sz
                  ? 'border-[#1f1d2b] bg-[#fff4c2] text-[#b45309]'
                  : 'border-[#1f1d2b]/30 bg-white text-[#77738c]'
              }`}
            >
              {sz}×{sz}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-[#4a4760] tabular-nums">
            Queens: <b className="text-[#b45309]">{queens.length}/{n}</b>
          </span>
          <span className={conflicts.size > 0 ? 'text-[#b91c1c]' : 'text-[#0f8a5f]'}>
            Conflicts: {conflicts.size}
          </span>
          <button type="button" onClick={watchSolve} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-[#0f8a5f]">
            <Sparkles className="w-3 h-3" /> Watch Solve
          </button>
          <button type="button" onClick={() => { setQueens([]); setAutoSolved(false); }} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-[#4a4760]">
            <RotateCcw className="w-3 h-3" /> Clear
          </button>
        </div>
      </div>

      <div className="flex justify-center">
        <div
          className="inline-grid border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] rounded-[12px] overflow-hidden"
          style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: n * n }, (_, idx) => {
            const r = Math.floor(idx / n);
            const c = idx % n;
            const hasQ = queens.some(([qr, qc]) => qr === r && qc === c);
            const isBad = conflicts.has(`${r},${c}`);
            const dark = (r + c) % 2 === 1;
            const sizeCls = n === 8 ? 'w-10 h-10 sm:w-11 sm:h-11 text-xl' : 'w-12 h-12 sm:w-14 sm:h-14 text-2xl';
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => toggleCell(r, c)}
                className={`${sizeCls} flex items-center justify-center transition-colors border border-[#d5cfe8] ${
                  isBad
                    ? 'bg-[#ff7a7a] text-[#1f1d2b]'
                    : hasQ
                    ? 'bg-[#8fe3a8] text-[#1f1d2b]'
                    : dark
                    ? 'bg-[#ece6ff] hover:bg-[#d7ccff]'
                    : 'bg-[#fffdf7] hover:bg-[#fff4c2]'
                }`}
              >
                {hasQ ? '♛' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {solved && (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          {autoSolved
            ? `Backtracking found a valid ${n}-Queens placement!`
            : `Valid ${n}-Queens solution discovered (+${n * 25} XP)!`}
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 8. MAZE RACE: BFS vs DFS
// =========================================================================
const ROWS = 9;
const COLS = 15;
const START: [number, number] = [1, 1];
const END: [number, number] = [7, 13];
const cellKey = (r: number, c: number) => `${r},${c}`;

function runMazeSearch(walls: Set<string>, kind: 'bfs' | 'dfs'): { visited: string[]; path: string[] } {
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  const startK = cellKey(START[0], START[1]);
  const endK = cellKey(END[0], END[1]);
  const seen = new Set<string>([startK]);
  const parent = new Map<string, string>();
  const frontier: Array<[number, number]> = [START];
  const visited: string[] = [];

  while (frontier.length > 0) {
    const [r, c] = kind === 'bfs' ? frontier.shift()! : frontier.pop()!;
    const k = cellKey(r, c);
    visited.push(k);
    if (k === endK) break;
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      const nk = cellKey(nr, nc);
      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS || walls.has(nk) || seen.has(nk)) continue;
      seen.add(nk);
      parent.set(nk, k);
      frontier.push([nr, nc]);
    }
  }

  const path: string[] = [];
  if (parent.has(endK) || startK === endK) {
    let cur: string | undefined = endK;
    while (cur) {
      path.unshift(cur);
      cur = parent.get(cur);
    }
  }
  return { visited, path };
}

export const MazeRaceGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [walls, setWalls] = useState<Set<string>>(() => new Set(['2,5', '3,5', '4,5', '5,5', '6,5', '1,9', '2,9', '3,9', '4,9', '5,9']));
  const [bfsVis, setBfsVis] = useState<Set<string>>(new Set());
  const [dfsVis, setDfsVis] = useState<Set<string>>(new Set());
  const [bfsPath, setBfsPath] = useState<Set<string>>(new Set());
  const [dfsPath, setDfsPath] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<{ bfsV: number; bfsP: number; dfsV: number; dfsP: number } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => () => { if (timerRef.current) window.clearInterval(timerRef.current); }, []);

  const toggleWall = (r: number, c: number) => {
    const k = cellKey(r, c);
    if (k === cellKey(START[0], START[1]) || k === cellKey(END[0], END[1])) return;
    setWalls((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });
    setBfsVis(new Set());
    setDfsVis(new Set());
    setBfsPath(new Set());
    setDfsPath(new Set());
    setStats(null);
  };

  const race = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    const bfs = runMazeSearch(walls, 'bfs');
    const dfs = runMazeSearch(walls, 'dfs');
    let step = 0;
    const maxLen = Math.max(bfs.visited.length, dfs.visited.length);
    setBfsVis(new Set());
    setDfsVis(new Set());
    setBfsPath(new Set());
    setDfsPath(new Set());

    timerRef.current = window.setInterval(() => {
      step += 2;
      setBfsVis(new Set(bfs.visited.slice(0, step)));
      setDfsVis(new Set(dfs.visited.slice(0, step)));
      if (step >= maxLen) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        setBfsPath(new Set(bfs.path));
        setDfsPath(new Set(dfs.path));
        setStats({ bfsV: bfs.visited.length, bfsP: bfs.path.length, dfsV: dfs.visited.length, dfsP: dfs.path.length });
        playSuccessFanfare();
        onWin(85, true);
      }
    }, 30);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <span className="inline-flex items-center gap-1.5 text-[#0f8a5f]"><span className="w-2.5 h-2.5 rounded-[2px] bg-[#8fe3a8] border-2 border-[#1f1d2b]" /> BFS Shortest</span>
          <span className="inline-flex items-center gap-1.5 text-[#6d28d9]"><span className="w-2.5 h-2.5 rounded-[2px] bg-[#c3b1ff]" /> DFS Dive</span>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setWalls(new Set(['2,5', '3,5', '4,5', '5,5', '6,5', '1,9', '2,9', '3,9', '4,9', '5,9']))} className="px-2.5 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-[11px] font-mono text-[#4a4760]">Chambers</button>
          <button type="button" onClick={() => { setWalls(new Set()); setStats(null); setBfsVis(new Set()); setDfsVis(new Set()); setBfsPath(new Set()); setDfsPath(new Set()); }} className="px-2.5 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-[11px] font-mono text-[#4a4760]">Clear Walls</button>
          <button type="button" onClick={race} className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] text-[#1f1d2b] font-mono text-[11px] uppercase tracking-[0.08em] font-semibold">
            <Play className="w-3 h-3 fill-current" /> Race BFS vs DFS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {([
          { title: 'BFS (Queue — Shortest Path)', vis: bfsVis, path: bfsPath, accent: '#8fe3a8' },
          { title: 'DFS (Stack — Deep Dive)', vis: dfsVis, path: dfsPath, accent: '#c3b1ff' },
        ] as const).map((panel) => (
          <div key={panel.title} className="space-y-2">
            <div className="text-[11px] font-mono text-[#4a4760]">{panel.title}</div>
            <div className="grid gap-[2px] p-2 rounded-[6px] bg-white border border-[#1f1d2b]/30" style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}>
              {Array.from({ length: ROWS * COLS }, (_, idx) => {
                const r = Math.floor(idx / COLS);
                const c = idx % COLS;
                const k = cellKey(r, c);
                const isS = k === cellKey(START[0], START[1]);
                const isE = k === cellKey(END[0], END[1]);
                const isW = walls.has(k);
                const isP = panel.path.has(k);
                const isV = panel.vis.has(k);
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => toggleWall(r, c)}
                    className="aspect-square rounded-[2px] transition-colors flex items-center justify-center text-[9px] font-bold"
                    style={{
                      backgroundColor: isS
                        ? '#10B981'
                        : isE
                        ? '#ffd84d'
                        : isW
                        ? '#1f1d2b'
                        : isP
                        ? panel.accent
                        : isV
                        ? `${panel.accent}40`
                        : '#ffffff',
                    }}
                    title="Click to toggle wall"
                  >
                    {isS ? 'S' : isE ? '★' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {stats && (
        <div className="grid grid-cols-2 gap-3 font-mono text-xs animate-fade-in">
          <div className="rounded-[6px] bg-white border border-[#1f1d2b] p-3.5 text-[#0f8a5f] tabular-nums">
            BFS: visited <b>{stats.bfsV}</b> cells · path length <b>{stats.bfsP || 'blocked'}</b>
          </div>
          <div className="rounded-[6px] bg-white border border-[#1f1d2b] p-3.5 text-[#6d28d9] tabular-nums">
            DFS: visited <b>{stats.dfsV}</b> cells · path length <b>{stats.dfsP || 'blocked'}</b>
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 9. BIT FLIPPER (Binary & XOR Puzzles)
// =========================================================================
interface BitLevel {
  mode: 'binary' | 'xor';
  label: string;
  mask?: number;
  target: number;
}

const BIT_LEVELS: BitLevel[] = [
  { mode: 'binary', label: 'Build Decimal 42', target: 42 },
  { mode: 'binary', label: 'Build Hex 0xB5 (181)', target: 181 },
  { mode: 'xor', label: 'XOR Unlock: 0b01011010 ^ X = 0b11001100', mask: 0b01011010, target: 0b11001100 },
  { mode: 'binary', label: 'Build Power Mask 129', target: 129 },
  { mode: 'xor', label: 'XOR Lock: 170 ^ X = 255', mask: 170, target: 255 },
  { mode: 'binary', label: 'Build Decimal 214', target: 214 },
];

export const BitFlipperGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [idx, setIdx] = useState(0);
  const [bits, setBits] = useState<number[]>(Array(8).fill(0));
  const [won, setWon] = useState(false);

  const level = BIT_LEVELS[idx];
  const value = bits.reduce((acc, b, i) => acc + (b << (7 - i)), 0);
  const effective = level.mode === 'xor' && level.mask !== undefined ? value ^ level.mask : value;

  const flip = (i: number) => {
    const next = bits.map((b, j) => (j === i ? 1 - b : b));
    setBits(next);
    const val = next.reduce((acc, b, j) => acc + (b << (7 - j)), 0);
    const eff = level.mode === 'xor' && level.mask !== undefined ? val ^ level.mask : val;
    if (eff === level.target) {
      setWon(true);
      playSuccessFanfare();
      onWin(90, true);
    } else {
      setWon(false);
      playPointerTick();
    }
  };

  const load = (nextIdx: number) => {
    setIdx(nextIdx);
    setBits(Array(8).fill(0));
    setWon(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-1.5">
        {BIT_LEVELS.map((lv, i) => (
          <button
            key={lv.label}
            type="button"
            onClick={() => load(i)}
            className={`px-2.5 py-1 rounded-[3px] text-[11px] font-mono border ${
              i === idx ? 'border-[#1f1d2b] bg-[#dcf8e5] text-[#0f8a5f]' : 'border-[#1f1d2b]/30 bg-white text-[#77738c]'
            }`}
          >
            L{i + 1} ({lv.mode.toUpperCase()})
          </button>
        ))}
      </div>

      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#0f8a5f]">{level.mode} puzzle</div>
          <div className="font-serif text-[26px] text-[#1f1d2b] mt-1">{level.label}</div>
        </div>
        <div className="text-right font-mono tabular-nums">
          <div className="text-[11px] text-[#77738c]">Current Output</div>
          <div className={`text-3xl font-bold ${won ? 'text-[#0f8a5f]' : 'text-[#1f1d2b]'}`}>{effective}</div>
          <div className="text-[11px] text-[#b45309]">0x{effective.toString(16).toUpperCase().padStart(2, '0')}</div>
        </div>
      </div>

      {/* 8 Bit Switches */}
      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
        {bits.map((b, i) => {
          const weight = 1 << (7 - i);
          return (
            <button
              key={i}
              type="button"
              onClick={() => flip(i)}
              className={`rounded-[6px] border py-4 flex flex-col items-center gap-2 font-mono transition-all ${
                b === 1
                  ? 'bg-[#dcf8e5] border-[#0f8a5f] text-[#0f8a5f] shadow-[3px_3px_0_#1f1d2b]'
                  : 'bg-white border-[#1f1d2b] text-[#77738c] hover:border-[#1f1d2b]'
              }`}
            >
              <span className="text-[10px] text-[#77738c]">{weight}</span>
              <span className="text-2xl font-bold">{b}</span>
              <span className="text-[9px] uppercase tracking-wider">{b === 1 ? 'ON' : 'OFF'}</span>
            </button>
          );
        })}
      </div>

      {won && (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f] flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Exact match! Bit mask solved (+90 XP).</span>
          <button type="button" onClick={() => load((idx + 1) % BIT_LEVELS.length)} className="px-3 py-1.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b] font-mono text-[11px] font-semibold uppercase">Next →</button>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 10. HEAP HERO (Restore Min/Max-Heap Invariant)
// =========================================================================
const HEAP_COORDS = [
  { x: 300, y: 46 },
  { x: 160, y: 124 },
  { x: 440, y: 124 },
  { x: 90, y: 204 },
  { x: 230, y: 204 },
  { x: 370, y: 204 },
  { x: 510, y: 204 },
];

export const HeapHeroGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [isMin, setIsMin] = useState(true);
  const [heap, setHeap] = useState<number[]>([42, 18, 65, 9, 25, 12, 33]);
  const [selected, setSelected] = useState<number | null>(null);
  const [swaps, setSwaps] = useState(0);

  const violations = useMemo(() => {
    const set = new Set<string>();
    for (let i = 1; i < heap.length; i++) {
      const p = Math.floor((i - 1) / 2);
      const bad = isMin ? heap[i] < heap[p] : heap[i] > heap[p];
      if (bad) set.add(`${p}-${i}`);
    }
    return set;
  }, [heap, isMin]);

  const valid = violations.size === 0;

  const clickNode = (i: number) => {
    if (selected === null) {
      setSelected(i);
      playPointerTick();
      return;
    }
    if (selected === i) {
      setSelected(null);
      return;
    }
    const next = [...heap];
    [next[selected], next[i]] = [next[i], next[selected]];
    setHeap(next);
    setSelected(null);
    setSwaps((s) => s + 1);
    playSwapChord();

    const stillBad = next.some((v, idx) => {
      if (idx === 0) return false;
      const p = Math.floor((idx - 1) / 2);
      return isMin ? v < next[p] : v > next[p];
    });
    if (!stillBad) {
      playSuccessFanfare();
      onWin(Math.max(45, 110 - swaps * 10), true);
    }
  };

  const shuffleHeap = () => {
    const base = [9, 12, 18, 25, 33, 42, 65];
    for (let i = base.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [base[i], base[j]] = [base[j], base[i]];
    }
    setHeap(base);
    setSelected(null);
    setSwaps(0);
    playPointerTick();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-white p-1 rounded-[4px] border border-[#1f1d2b]/30">
          <button type="button" onClick={() => { setIsMin(true); setSwaps(0); }} className={`px-3 py-1 rounded-[2px] text-[11px] font-mono ${isMin ? 'bg-[#ffe8d6] text-[#c2410c]' : 'text-[#77738c]'}`}>Min-Heap</button>
          <button type="button" onClick={() => { setIsMin(false); setSwaps(0); }} className={`px-3 py-1 rounded-[2px] text-[11px] font-mono ${!isMin ? 'bg-[#ffe8d6] text-[#c2410c]' : 'text-[#77738c]'}`}>Max-Heap</button>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
          <span className={valid ? 'text-[#0f8a5f]' : 'text-[#b91c1c]'}>Violations: {violations.size}</span>
          <span className="text-[#4a4760]">Swaps: {swaps}</span>
          <button type="button" onClick={shuffleHeap} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-[#4a4760]"><RotateCcw className="w-3 h-3" /> Shuffle</button>
        </div>
      </div>

      {/* Synchronized SVG Heap Tree */}
      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-3">
        <svg viewBox="0 0 600 250" className="w-full h-auto select-none">
          {heap.map((_, i) => {
            if (i === 0) return null;
            const p = Math.floor((i - 1) / 2);
            const bad = violations.has(`${p}-${i}`);
            return (
              <line
                key={`e-${p}-${i}`}
                x1={HEAP_COORDS[p].x}
                y1={HEAP_COORDS[p].y}
                x2={HEAP_COORDS[i].x}
                y2={HEAP_COORDS[i].y}
                stroke={bad ? '#F43F5E' : '#0f8a5f'}
                strokeWidth={bad ? 2.5 : 1.4}
              />
            );
          })}
          {heap.map((v, i) => {
            const isSel = selected === i;
            return (
              <g key={`n-${i}`} onClick={() => clickNode(i)} className="cursor-pointer">
                <circle
                  cx={HEAP_COORDS[i].x}
                  cy={HEAP_COORDS[i].y}
                  r={22}
                  fill={isSel ? '#FB923C' : valid ? '#8fe3a8' : '#ffffff'}
                  stroke={isSel ? '#1f1d2b' : valid ? '#8fe3a8' : '#1f1d2b'}
                  strokeWidth={isSel ? 2.2 : 1.4}
                />
                <text
                  x={HEAP_COORDS[i].x}
                  y={HEAP_COORDS[i].y + 5}
                  textAnchor="middle"
                  className="font-mono text-[13px] font-bold tabular-nums"
                  fill={isSel || valid ? '#1f1d2b' : '#1f1d2b'}
                >
                  {v}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Array View */}
      <div className="flex items-center justify-center gap-2 font-mono text-xs tabular-nums">
        {heap.map((v, i) => (
          <button
            key={i}
            type="button"
            onClick={() => clickNode(i)}
            className={`w-11 py-2 rounded-[4px] border text-center transition-colors ${
              selected === i ? 'bg-[#ffe8d6] border-[#c2410c] text-[#c2410c]' : 'bg-white border-[#1f1d2b] text-[#1f1d2b]'
            }`}
          >
            <div className="text-[9px] text-[#77738c]">[{i}]</div>
            <div className="font-bold">{v}</div>
          </button>
        ))}
      </div>

      {valid && (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          Valid {isMin ? 'Min-Heap' : 'Max-Heap'} restored in {swaps} swap{swaps === 1 ? '' : 's'}!
        </div>
      )}
    </div>
  );
};
