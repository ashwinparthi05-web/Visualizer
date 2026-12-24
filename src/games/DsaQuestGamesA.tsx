import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
  Undo2,
  XCircle,
} from 'lucide-react';
import {
  playErrorBuzz,
  playPointerTick,
  playSuccessFanfare,
  playSwapChord,
} from '../utils/audio';

export interface MiniGameProps {
  onWin: (score: number, optimal?: boolean) => void;
}

// =========================================================================
// 1. COIN CASHIER (Greedy vs DP)
// =========================================================================
interface CoinLevel {
  name: string;
  coins: number[];
  target: number;
  trapNote: string;
}

const COIN_LEVELS: CoinLevel[] = [
  {
    name: 'Classic Greedy Trap',
    coins: [1, 3, 4],
    target: 6,
    trapNote: 'Greedy picks 4 + 1 + 1 (3 coins), while DP finds 3 + 3 (2 coins)!',
  },
  {
    name: 'Merchant Coin Pouch',
    coins: [1, 5, 6, 9],
    target: 11,
    trapNote: 'Greedy picks 9 + 1 + 1 (3 coins), while DP finds 6 + 5 (2 coins)!',
  },
  {
    name: 'Bazaar Denomination',
    coins: [1, 4, 5],
    target: 8,
    trapNote: 'Greedy picks 5 + 1 + 1 + 1 (4 coins), while DP finds 4 + 4 (2 coins)!',
  },
  {
    name: 'Canonical US-Style',
    coins: [2, 5, 10],
    target: 18,
    trapNote: 'Careful — you cannot make 18 starting with 10 + 5 + 2!',
  },
  {
    name: 'Royal Mint Vault',
    coins: [1, 3, 7, 10],
    target: 14,
    trapNote: 'Greedy takes 10 + 3 + 1 (3 coins), while DP nails 7 + 7 (2 coins)!',
  },
];

function solveCoinDP(coins: number[], target: number): { count: number; path: number[]; dp: number[] } {
  const INF = 1e9;
  const dp = Array(target + 1).fill(INF);
  const parent = Array(target + 1).fill(-1);
  dp[0] = 0;
  for (let a = 1; a <= target; a++) {
    for (const c of coins) {
      if (a >= c && dp[a - c] + 1 < dp[a]) {
        dp[a] = dp[a - c] + 1;
        parent[a] = c;
      }
    }
  }
  const path: number[] = [];
  if (dp[target] < INF) {
    let cur = target;
    while (cur > 0 && parent[cur] > 0) {
      path.push(parent[cur]);
      cur -= parent[cur];
    }
  }
  return { count: dp[target] < INF ? dp[target] : -1, path, dp };
}

function solveCoinGreedy(coins: number[], target: number): { ok: boolean; path: number[] } {
  const sorted = [...coins].sort((a, b) => b - a);
  let rem = target;
  const path: number[] = [];
  for (const c of sorted) {
    while (rem >= c) {
      path.push(c);
      rem -= c;
    }
  }
  return { ok: rem === 0, path };
}

export const CoinCashierGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [levelIdx, setLevelIdx] = useState(0);
  const [customLevel, setCustomLevel] = useState<CoinLevel | null>(null);
  const [tray, setTray] = useState<number[]>([]);
  const [checked, setChecked] = useState(false);
  const [showDpTable, setShowDpTable] = useState(true);

  const level = customLevel ?? COIN_LEVELS[levelIdx];
  const dpRes = useMemo(() => solveCoinDP(level.coins, level.target), [level]);
  const greedyRes = useMemo(() => solveCoinGreedy(level.coins, level.target), [level]);

  const currentSum = tray.reduce((a, b) => a + b, 0);
  const remaining = level.target - currentSum;

  const loadLevel = (idx: number) => {
    setCustomLevel(null);
    setLevelIdx(idx);
    setTray([]);
    setChecked(false);
    playPointerTick();
  };

  const randomLevel = () => {
    const sets = [
      [1, 3, 4],
      [1, 4, 5],
      [1, 3, 5, 8],
      [1, 5, 6, 9],
      [2, 3, 7],
    ];
    const coins = sets[Math.floor(Math.random() * sets.length)];
    const target = 6 + Math.floor(Math.random() * 14);
    setCustomLevel({
      name: 'Random Register',
      coins,
      target,
      trapNote: 'Check whether taking the largest coin first truly minimizes total coins.',
    });
    setTray([]);
    setChecked(false);
    playPointerTick();
  };

  const addCoin = (c: number) => {
    if (remaining < c) {
      playErrorBuzz();
      return;
    }
    setTray((prev) => [...prev, c]);
    setChecked(false);
    playPointerTick();
  };

  const removeAt = (idx: number) => {
    setTray((prev) => prev.filter((_, i) => i !== idx));
    setChecked(false);
    playPointerTick();
  };

  const handleCheck = () => {
    if (remaining !== 0) {
      playErrorBuzz();
      return;
    }
    setChecked(true);
    const isOptimal = tray.length === dpRes.count;
    if (isOptimal) {
      playSuccessFanfare();
      onWin(120, true);
    } else {
      playSwapChord();
      onWin(55, false);
    }
  };

  const isOptimal = checked && tray.length === dpRes.count;

  return (
    <div className="space-y-6">
      {/* Level Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {COIN_LEVELS.map((lv, idx) => (
            <button
              key={lv.name}
              type="button"
              onClick={() => loadLevel(idx)}
              className={`px-2.5 py-1 rounded-[3px] text-[11px] font-mono border transition-colors ${
                !customLevel && levelIdx === idx
                  ? 'bg-[#fff4c2] border-[#1f1d2b] text-[#b45309]'
                  : 'bg-white border-[#1f1d2b]/30 text-[#77738c] hover:text-[#1f1d2b]'
              }`}
            >
              L{idx + 1}: {lv.target}
            </button>
          ))}
          <button
            type="button"
            onClick={randomLevel}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[3px] bg-white hover:bg-[#fff4c2] border border-[#1f1d2b] text-[11px] font-mono text-[#4a4760]"
          >
            <Shuffle className="w-3 h-3" /> Random
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowDpTable((p) => !p)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[3px] bg-white border border-[#1f1d2b] text-[11px] font-mono text-[#0f8a5f]"
        >
          <Eye className="w-3 h-3" /> {showDpTable ? 'Hide' : 'Show'} DP Table
        </button>
      </div>

      {/* Register Display */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#77738c]">Target Change</div>
          <div className="font-serif text-[36px] text-[#b45309] leading-tight tabular-nums mt-1">{level.target}</div>
          <div className="text-[11px] font-mono text-[#77738c]">{level.name}</div>
        </div>
        <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#77738c]">Remaining</div>
          <div className={`font-serif text-[36px] leading-tight tabular-nums mt-1 ${remaining === 0 ? 'text-[#0f8a5f]' : 'text-[#1f1d2b]'}`}>
            {remaining}
          </div>
          <div className="text-[11px] font-mono text-[#77738c]">Current sum: {currentSum}</div>
        </div>
        <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-4">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#77738c]">Coins Used</div>
          <div className="font-serif text-[36px] text-[#1f1d2b] leading-tight tabular-nums mt-1">{tray.length}</div>
          <div className="text-[11px] font-mono text-[#77738c]">
            Optimal goal: {checked ? `${dpRes.count} coins` : '???'}
          </div>
        </div>
      </div>

      {/* Clickable Coins Drawer */}
      <div className="space-y-2.5">
        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#77738c]">
          Cash Drawer — tap to add coin
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {level.coins.map((c) => {
            const disabled = remaining < c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => addCoin(c)}
                disabled={disabled}
                className={`w-16 h-16 rounded-full border-2 font-mono font-bold text-lg tabular-nums transition-all flex items-center justify-center shadow-lg ${
                  disabled
                    ? 'bg-white border-[#e7e4f0] text-[#9ca3af] cursor-not-allowed'
                    : 'bg-gradient-to-br from-[#ffe57f] to-[#ffd84d] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] hover:scale-105 active:scale-95'
                }`}
              >
                {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Coin Tray */}
      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-4 min-h-[82px] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 min-h-[44px]">
          {tray.length === 0 ? (
            <span className="text-xs font-mono text-[#77738c]">Tray is empty — click coins above to make {level.target}.</span>
          ) : (
            tray.map((c, idx) => (
              <button
                key={`${c}-${idx}`}
                type="button"
                onClick={() => removeAt(idx)}
                title="Click to remove coin"
                className="w-11 h-11 rounded-full bg-[#fff4c2] border border-[#1f1d2b] text-[#b45309] font-mono font-bold text-sm hover:bg-[#ffe0e0] hover:border-[#b91c1c] hover:text-[#991b1b] transition-colors"
              >
                {c}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setTray((prev) => prev.slice(0, -1));
              setChecked(false);
            }}
            disabled={tray.length === 0}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-[4px] bg-[#fffdf7] disabled:opacity-35 border border-[#1f1d2b] text-xs font-mono text-[#4a4760]"
          >
            <Undo2 className="w-3.5 h-3.5" /> Undo
          </button>
          <button
            type="button"
            onClick={() => {
              setTray([]);
              setChecked(false);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-2 rounded-[4px] bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#4a4760]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Clear
          </button>
          <button
            type="button"
            onClick={handleCheck}
            disabled={remaining !== 0}
            className="px-4 py-2 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] disabled:opacity-35 text-[#1f1d2b] font-mono text-[11px] font-semibold uppercase tracking-[0.08em]"
          >
            Check Exact Change
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison After Submit */}
      {checked && (
        <div className="space-y-3 animate-fade-in">
          <div
            className={`px-4 py-3 rounded-[6px] border text-sm flex items-start gap-2.5 ${
              isOptimal
                ? 'bg-[#dcf8e5] border-[#1f1d2b] text-[#0f8a5f]'
                : 'bg-[#fff4c2] border-[#1f1d2b] text-[#b45309]'
            }`}
          >
            {isOptimal ? (
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <div>
              <div className="font-semibold">
                {isOptimal
                  ? `Optimal! You beat the register in ${tray.length} coins (+120 XP).`
                  : `Exact change, but DP can do it in ${dpRes.count} coin${dpRes.count === 1 ? '' : 's'} (+55 XP).`}
              </div>
              <div className="text-xs opacity-85 mt-0.5">{level.trapNote}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs font-mono">
            <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-3.5">
              <div className="text-[10px] uppercase text-[#77738c]">Your Coins ({tray.length})</div>
              <div className="mt-1.5 text-[#1f1d2b]">[{tray.join(', ')}]</div>
            </div>
            <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-3.5">
              <div className="text-[10px] uppercase text-[#77738c]">
                Greedy Bot ({greedyRes.ok ? greedyRes.path.length : 'FAILED'})
              </div>
              <div className={`mt-1.5 ${greedyRes.ok && greedyRes.path.length === dpRes.count ? 'text-[#0f8a5f]' : 'text-[#b91c1c]'}`}>
                {greedyRes.ok ? `[${greedyRes.path.join(', ')}]` : `Stuck! [${greedyRes.path.join(', ')}]`}
              </div>
            </div>
            <div className="rounded-[6px] bg-white border border-[#1f1d2b] p-3.5">
              <div className="text-[10px] uppercase text-[#0f8a5f]">Optimal DP ({dpRes.count})</div>
              <div className="mt-1.5 text-[#0f8a5f] font-semibold">[{dpRes.path.join(', ')}]</div>
            </div>
          </div>
        </div>
      )}

      {/* Live Bottom-Up DP Table */}
      {showDpTable && (
        <div className="space-y-2 pt-2 border-t border-[#1f1d2b]/30">
          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#77738c]">
            Live DP Recurrence: dp[a] = min(dp[a], dp[a − coin] + 1)
          </div>
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-1 font-mono text-[11px] tabular-nums">
              {dpRes.dp.map((val, amt) => {
                const isCur = amt === currentSum;
                const isTgt = amt === level.target;
                return (
                  <div
                    key={amt}
                    className={`w-10 rounded-[3px] border text-center py-1.5 ${
                      isCur
                        ? 'bg-[#fff4c2] border-[#1f1d2b] text-[#b45309]'
                        : isTgt
                        ? 'bg-[#dcf8e5] border-[#1f1d2b] text-[#0f8a5f]'
                        : 'bg-white border-[#d5cfe8] text-[#4a4760]'
                    }`}
                  >
                    <div className="text-[9px] text-[#77738c]">{amt}</div>
                    <div className="font-semibold">{val >= 1e8 ? '∞' : val}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 2. BIG-O BATTLE (Timed Complexity Duel)
// =========================================================================
interface BigOQuestion {
  code: string;
  answer: string;
  explain: string;
}

const BIG_O_QUESTIONS: BigOQuestion[] = [
  { code: 'return arr[0] + arr[arr.length - 1];', answer: 'O(1)', explain: 'Direct array index lookup takes constant time regardless of n.' },
  { code: 'while (lo <= hi) {\n  mid = (lo + hi) >> 1;\n  if (arr[mid] < target) lo = mid + 1;\n  else hi = mid - 1;\n}', answer: 'O(log n)', explain: 'Search space halves every iteration → logarithmic time.' },
  { code: 'for (let i = 0; i < n; i++)\n  sum += arr[i];', answer: 'O(n)', explain: 'Single linear pass visiting each element once.' },
  { code: 'for (let i = 0; i < n; i++)\n  for (let j = i + 1; j < n; j++)\n    pairs.push([i, j]);', answer: 'O(n²)', explain: 'Nested loop enumerates n(n−1)/2 pairs → quadratic.' },
  { code: 'function f(n) {\n  if (n <= 1) return n;\n  return f(n - 1) + f(n - 2);\n}', answer: 'O(2^n)', explain: 'Each call branches into two overlapping recursive calls.' },
  { code: 'function mergeSort(arr) {\n  // split in half, sort both, merge O(n)\n}', answer: 'O(n log n)', explain: 'log₂ n levels of recursion, each performing O(n) merge work.' },
  { code: 'for (let i = 1; i < n; i *= 2)\n  console.log(i);', answer: 'O(log n)', explain: 'Loop counter doubles each step → log₂ n iterations.' },
  { code: 'for (let i = 0; i < n; i++)\n  for (let j = 1; j < n; j *= 2)\n    count++;', answer: 'O(n log n)', explain: 'Outer loop runs n times; inner doubles up to n in log₂ n steps.' },
  { code: 'const seen = new Set(arr);\nreturn seen.has(target);', answer: 'O(n)', explain: 'Building the hash set takes O(n), lookup itself is O(1).' },
  { code: 'let i = 0, j = n - 1;\nwhile (i < j) {\n  if (a[i] + a[j] < t) i++;\n  else j--;\n}', answer: 'O(n)', explain: 'Two pointers only move inward; at most n steps total.' },
];

const BIG_O_OPTIONS = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(2^n)'];

export const BigOBattleGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(12);
  const [picked, setPicked] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  const q = BIG_O_QUESTIONS[round];

  useEffect(() => {
    if (finished || picked !== null) return;
    if (timeLeft <= 0) {
      setPicked('TIMEOUT');
      setStreak(0);
      playErrorBuzz();
      return;
    }
    const t = window.setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [timeLeft, picked, finished]);

  const choose = (opt: string) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === q.answer) {
      const bonus = 10 + timeLeft * 2 + streak * 5;
      setScore((s) => s + bonus);
      setStreak((st) => st + 1);
      playSwapChord();
    } else {
      setStreak(0);
      playErrorBuzz();
    }
  };

  const next = () => {
    if (round + 1 >= BIG_O_QUESTIONS.length) {
      setFinished(true);
      playSuccessFanfare();
      onWin(score, score >= 200);
      return;
    }
    setRound((r) => r + 1);
    setPicked(null);
    setTimeLeft(12);
    playPointerTick();
  };

  const restart = () => {
    setRound(0);
    setScore(0);
    setStreak(0);
    setTimeLeft(12);
    setPicked(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="text-center py-8 space-y-5">
        <div className="font-serif text-[36px] text-[#1f1d2b]">Battle Complete</div>
        <div className="font-mono text-2xl text-[#0f8a5f] tabular-nums">{score} PTS</div>
        <p className="text-sm text-[#4a4760]">Cleared all {BIG_O_QUESTIONS.length} complexity duels.</p>
        <button
          type="button"
          onClick={restart}
          className="px-5 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] text-[#1f1d2b] font-mono text-xs uppercase tracking-[0.1em] font-semibold"
        >
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <span className="text-[#4a4760] tabular-nums">Round {round + 1} / {BIG_O_QUESTIONS.length}</span>
        <div className="flex items-center gap-4 tabular-nums">
          <span className="text-[#b45309]">Streak: {streak}</span>
          <span className="text-[#0f8a5f]">Score: {score}</span>
          <span className={timeLeft <= 4 ? 'text-[#b91c1c] font-bold' : 'text-[#1f1d2b]'}>{timeLeft}s</span>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="h-[3px] w-full bg-[#ece6ff] overflow-hidden">
        <div
          className="h-full transition-all duration-1000 linear"
          style={{
            width: `${(timeLeft / 12) * 100}%`,
            backgroundColor: timeLeft <= 4 ? '#F43F5E' : '#8fe3a8',
          }}
        />
      </div>

      {/* Code Snippet */}
      <pre className="rounded-[6px] bg-[#f8f6fc] border border-[#1f1d2b]/30 p-5 font-mono text-[13px] leading-relaxed text-[#1f1d2b] overflow-x-auto">
        {q.code}
      </pre>

      {/* Options */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {BIG_O_OPTIONS.map((opt) => {
          const isCorrect = opt === q.answer;
          const isPicked = opt === picked;
          let cls = 'bg-white border-[#1f1d2b] text-[#1f1d2b] hover:border-[#1f1d2b]';
          if (picked !== null) {
            if (isCorrect) cls = 'bg-[#dcf8e5] border-[#0f8a5f] text-[#0f8a5f]';
            else if (isPicked) cls = 'bg-[#ffe0e0] border-[#b91c1c] text-[#991b1b]';
            else cls = 'bg-white border-[#e7e4f0] text-[#77738c]';
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => choose(opt)}
              disabled={picked !== null}
              className={`py-3 rounded-[4px] border font-mono text-sm font-semibold transition-all ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="rounded-[6px] bg-white border border-[#1f1d2b] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
          <div className="flex items-start gap-2.5 text-sm">
            {picked === q.answer ? (
              <CheckCircle2 className="w-4 h-4 text-[#0f8a5f] shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-[#b91c1c] shrink-0 mt-0.5" />
            )}
            <div>
              <span className="font-semibold text-[#1f1d2b]">Answer: {q.answer}</span>
              <span className="text-[#4a4760]"> — {q.explain}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={next}
            className="shrink-0 px-4 py-2 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] text-[#1f1d2b] font-mono text-[11px] uppercase tracking-[0.08em] font-semibold"
          >
            {round + 1 >= BIG_O_QUESTIONS.length ? 'Finish' : 'Next →'}
          </button>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 3. PATTERN DETECTIVE
// =========================================================================
interface PatternCase {
  prompt: string;
  answer: string;
  options: string[];
  why: string;
}

const PATTERN_CASES: PatternCase[] = [
  {
    prompt: 'Find the length of the longest substring without repeating characters.',
    answer: 'Sliding Window',
    options: ['Sliding Window', 'Union-Find', 'Topological Sort', 'Backtracking'],
    why: 'Maintain a contiguous [L, R] window expanding R and shrinking L on duplicates in O(n).',
  },
  {
    prompt: 'Given a sorted array, find two numbers whose sum equals target in O(1) extra space.',
    answer: 'Two Pointers',
    options: ['Two Pointers', 'Dijkstra', 'Trie', '0/1 Knapsack'],
    why: 'Sorted order lets left/right pointers pinch inward deterministically in O(n).',
  },
  {
    prompt: 'For each day’s temperature, compute how many days until a warmer temperature occurs.',
    answer: 'Monotonic Stack',
    options: ['Monotonic Stack', 'Binary Search', 'Union-Find', 'Floyd-Warshall'],
    why: 'A decreasing monotonic stack resolves every cooler day in O(1) amortized time.',
  },
  {
    prompt: 'Determine if you can finish all courses given prerequisite pairs [course, prereq].',
    answer: 'Topological Sort',
    options: ['Topological Sort', 'Sliding Window', 'Heap', 'Kadane’s Algorithm'],
    why: 'Course dependencies form a DAG; Kahn’s BFS detects cycles if fewer than V courses peel.',
  },
  {
    prompt: 'Find the minimum shipping capacity to deliver packages within D days.',
    answer: 'Binary Search on Answer',
    options: ['Binary Search on Answer', 'Monotonic Stack', 'Trie', 'DFS Cycle Check'],
    why: 'Feasibility is monotonic in capacity, so binary search over [maxWeight, sumWeights].',
  },
  {
    prompt: 'Find the shortest travel time from server 1 to all servers with positive edge weights.',
    answer: 'Dijkstra’s Algorithm',
    options: ['Dijkstra’s Algorithm', 'BFS', 'Kruskal MST', 'Backtracking'],
    why: 'Non-negative weighted shortest paths are solved greedily with a min-priority queue.',
  },
  {
    prompt: 'Track dynamically how many connected friend groups exist as pairs merge.',
    answer: 'Union-Find (DSU)',
    options: ['Union-Find (DSU)', 'Two Pointers', 'Prefix Sum', 'Kadane’s Algorithm'],
    why: 'Path compression + union by rank handles connectivity merges in near-O(1) α(n).',
  },
  {
    prompt: 'Return the k largest elements continuously arriving in a live telemetry stream.',
    answer: 'Min-Heap (Size k)',
    options: ['Min-Heap (Size k)', 'Topological Sort', 'Two Pointers', 'Bitmask DP'],
    why: 'Keep a min-heap capped at size k; evicting the smallest keeps top-k in O(log k) per event.',
  },
  {
    prompt: 'Pick items with weights and values to maximize value without exceeding capacity W.',
    answer: '0/1 Knapsack DP',
    options: ['0/1 Knapsack DP', 'Greedy Ratio', 'Sliding Window', 'Trie'],
    why: 'Discrete items cannot be split, so DP over (index, capacity) avoids greedy traps.',
  },
  {
    prompt: 'Implement fast autocomplete returning all words starting with a typed prefix.',
    answer: 'Trie (Prefix Tree)',
    options: ['Trie (Prefix Tree)', 'Heap', 'Union-Find', 'Binary Search'],
    why: 'Shared character edges answer prefix queries in O(prefix length).',
  },
];

export const PatternDetectiveGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [idx, setIdx] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const c = PATTERN_CASES[idx];

  const handlePick = (opt: string) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === c.answer) {
      setCorrect((x) => x + 1);
      playSwapChord();
    } else {
      playErrorBuzz();
    }
  };

  const next = () => {
    if (idx + 1 >= PATTERN_CASES.length) {
      setDone(true);
      playSuccessFanfare();
      onWin(correct * 15, correct >= 8);
      return;
    }
    setIdx((i) => i + 1);
    setPicked(null);
    playPointerTick();
  };

  if (done) {
    return (
      <div className="text-center py-8 space-y-5">
        <div className="font-serif text-[36px] text-[#1f1d2b]">Casebook Closed</div>
        <div className="font-mono text-2xl text-[#6d28d9] tabular-nums">
          {correct} / {PATTERN_CASES.length} Solved
        </div>
        <button
          type="button"
          onClick={() => {
            setIdx(0);
            setCorrect(0);
            setPicked(null);
            setDone(false);
          }}
          className="px-5 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] text-[#1f1d2b] font-mono text-xs uppercase tracking-[0.1em] font-semibold"
        >
          Investigate Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">Case {idx + 1} / {PATTERN_CASES.length}</span>
        <span className="text-[#0f8a5f] tabular-nums">Accuracy: {correct}/{idx + (picked ? 1 : 0)}</span>
      </div>

      <div className="rounded-[6px] bg-white border border-[#1f1d2b] p-6">
        <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#6d28d9] mb-2">
          Interview Brief
        </div>
        <p className="font-serif text-[23px] leading-snug text-[#1f1d2b]">{c.prompt}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {c.options.map((opt) => {
          let cls = 'bg-white border-[#1f1d2b] text-[#1f1d2b] hover:border-[#1f1d2b]';
          if (picked !== null) {
            if (opt === c.answer) cls = 'bg-[#dcf8e5] border-[#0f8a5f] text-[#0f8a5f]';
            else if (opt === picked) cls = 'bg-[#ffe0e0] border-[#b91c1c] text-[#991b1b]';
            else cls = 'bg-white border-[#e7e4f0] text-[#77738c]';
          }
          return (
            <button
              key={opt}
              type="button"
              onClick={() => handlePick(opt)}
              disabled={picked !== null}
              className={`px-4 py-3.5 rounded-[4px] border text-left font-mono text-xs sm:text-sm font-medium transition-all ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="rounded-[6px] bg-white border border-[#1f1d2b] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in">
          <p className="text-xs sm:text-sm text-[#4a4760]">
            <b className="text-[#0f8a5f]">{c.answer}:</b> {c.why}
          </p>
          <button
            type="button"
            onClick={next}
            className="shrink-0 px-4 py-2 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] text-[#1f1d2b] font-mono text-[11px] uppercase tracking-[0.08em] font-semibold"
          >
            {idx + 1 >= PATTERN_CASES.length ? 'Summary' : 'Next Case →'}
          </button>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 4. BINARY SEARCH BOT (Dual Mode)
// =========================================================================
export const BinarySearchBotGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [mode, setMode] = useState<'human' | 'bot'>('human');
  const [maxVal, setMaxVal] = useState(100);
  const [secret, setSecret] = useState(() => 1 + Math.floor(Math.random() * 100));
  const [lo, setLo] = useState(1);
  const [hi, setHi] = useState(100);
  const [guessInput, setGuessInput] = useState('');
  const [tries, setTries] = useState<Array<{ val: number; dir: 'low' | 'high' | 'exact' }>>([]);
  const [status, setStatus] = useState<'playing' | 'won'>('playing');

  const budget = Math.ceil(Math.log2(maxVal));
  const botMid = Math.floor((lo + hi) / 2);

  const reset = (nextMode = mode, nextMax = maxVal) => {
    setMode(nextMode);
    setMaxVal(nextMax);
    setSecret(1 + Math.floor(Math.random() * nextMax));
    setLo(1);
    setHi(nextMax);
    setGuessInput('');
    setTries([]);
    setStatus('playing');
    playPointerTick();
  };

  const submitHumanGuess = (e: React.FormEvent) => {
    e.preventDefault();
    if (status !== 'playing') return;
    const g = Number(guessInput);
    if (!Number.isFinite(g) || g < 1 || g > maxVal) return;
    setGuessInput('');
    if (g === secret) {
      setTries((t) => [...t, { val: g, dir: 'exact' }]);
      setLo(g);
      setHi(g);
      setStatus('won');
      playSuccessFanfare();
      onWin(tries.length + 1 <= budget ? 110 : 60, tries.length + 1 <= budget);
    } else if (g < secret) {
      setTries((t) => [...t, { val: g, dir: 'low' }]);
      setLo((prev) => Math.max(prev, g + 1));
      playPointerTick();
    } else {
      setTries((t) => [...t, { val: g, dir: 'high' }]);
      setHi((prev) => Math.min(prev, g - 1));
      playPointerTick();
    }
  };

  const botRespond = (dir: 'high' | 'low' | 'exact') => {
    if (status !== 'playing') return;
    setTries((t) => [...t, { val: botMid, dir }]);
    if (dir === 'exact') {
      setStatus('won');
      playSuccessFanfare();
      onWin(80, true);
    } else if (dir === 'high') {
      setHi(Math.max(lo, botMid - 1));
      playPointerTick();
    } else {
      setLo(Math.min(hi, botMid + 1));
      playPointerTick();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-white p-1 rounded-[4px] border border-[#1f1d2b]/30">
          <button
            type="button"
            onClick={() => reset('human', maxVal)}
            className={`px-3 py-1.5 rounded-[2px] text-[11px] font-mono transition-colors ${
              mode === 'human' ? 'bg-[#dcf8e5] text-[#0f8a5f]' : 'text-[#77738c]'
            }`}
          >
            You Guess Bot’s
          </button>
          <button
            type="button"
            onClick={() => reset('bot', maxVal)}
            className={`px-3 py-1.5 rounded-[2px] text-[11px] font-mono transition-colors ${
              mode === 'bot' ? 'bg-[#dcf8e5] text-[#0f8a5f]' : 'text-[#77738c]'
            }`}
          >
            Bot Guesses Yours
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {[100, 1000].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => reset(mode, m)}
              className={`px-2.5 py-1 rounded-[3px] text-[11px] font-mono border ${
                maxVal === m
                  ? 'border-[#1f1d2b] text-[#0f8a5f] bg-[#dcf8e5]'
                  : 'border-[#1f1d2b]/30 text-[#77738c] bg-white'
              }`}
            >
              1..{m}
            </button>
          ))}
        </div>
      </div>

      {/* Visual [lo..hi] Search Space Bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-mono tabular-nums">
          <span className="text-[#4a4760]">Active Window: [{lo} .. {hi}]</span>
          <span className="text-[#0f8a5f]">
            Tries: {tries.length} / ⌈log₂ {maxVal}⌉ = {budget}
          </span>
        </div>
        <div className="relative h-8 rounded-[4px] bg-white border border-[#1f1d2b]/30 overflow-hidden">
          <div
            className="absolute top-0 bottom-0 bg-[#8fe3a8] border-x border-[#0f8a5f] transition-all duration-300"
            style={{
              left: `${((lo - 1) / maxVal) * 100}%`,
              width: `${Math.max(1.5, ((hi - lo + 1) / maxVal) * 100)}%`,
            }}
          />
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-[#ffd84d]"
            style={{ left: `${((botMid - 1) / maxVal) * 100}%` }}
            title={`Midpoint: ${botMid}`}
          />
        </div>
      </div>

      {mode === 'human' ? (
        <form onSubmit={submitHumanGuess} className="flex flex-wrap items-center gap-3">
          <input
            type="number"
            min={1}
            max={maxVal}
            value={guessInput}
            onChange={(e) => setGuessInput(e.target.value)}
            placeholder={`Enter guess (1..${maxVal})`}
            disabled={status === 'won'}
            className="w-52 px-3 py-2.5 rounded-[4px] bg-white border border-[#1f1d2b] focus:border-[#2563eb] focus:outline-none font-mono text-sm text-[#1f1d2b] tabular-nums"
          />
          <button
            type="submit"
            disabled={status === 'won'}
            className="px-4 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] disabled:opacity-40 text-[#1f1d2b] font-mono text-xs uppercase tracking-[0.08em] font-semibold"
          >
            Guess
          </button>
          <button
            type="button"
            onClick={() => setGuessInput(String(botMid))}
            disabled={status === 'won'}
            className="px-3 py-2.5 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#0f8a5f]"
          >
            Use Mid ({botMid})
          </button>
          <button
            type="button"
            onClick={() => reset('human', maxVal)}
            className="inline-flex items-center gap-1 px-3 py-2.5 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#4a4760]"
          >
            <RotateCcw className="w-3.5 h-3.5" /> New Secret
          </button>
        </form>
      ) : (
        <div className="rounded-[6px] bg-white border border-[#1f1d2b] p-5 text-center space-y-4">
          <div className="text-xs font-mono text-[#77738c]">
            Think of a number between 1 and {maxVal}. Bot asks:
          </div>
          <div className="font-serif text-[44px] text-[#0f8a5f] tabular-nums leading-none">
            Is it {botMid}?
          </div>
          <div className="flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={() => botRespond('high')}
              disabled={status === 'won'}
              className="px-4 py-2 rounded-[4px] bg-[#fffdf7] hover:bg-[#fff4c2] border border-[#1f1d2b] text-xs font-mono text-[#b45309]"
            >
              Too High (↓)
            </button>
            <button
              type="button"
              onClick={() => botRespond('exact')}
              disabled={status === 'won'}
              className="px-5 py-2 rounded-[4px] bg-[#8fe3a8] border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-mono font-bold uppercase tracking-wider"
            >
              Exact Match!
            </button>
            <button
              type="button"
              onClick={() => botRespond('low')}
              disabled={status === 'won'}
              className="px-4 py-2 rounded-[4px] bg-[#fffdf7] hover:bg-[#fff4c2] border border-[#1f1d2b] text-xs font-mono text-[#6d28d9]"
            >
              Too Low (↑)
            </button>
          </div>
        </div>
      )}

      {/* History Pills */}
      {tries.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tries.map((t, i) => (
            <span
              key={i}
              className={`px-2.5 py-1 rounded-[3px] border font-mono text-xs tabular-nums ${
                t.dir === 'exact'
                  ? 'bg-[#dcf8e5] border-[#0f8a5f] text-[#0f8a5f]'
                  : t.dir === 'low'
                  ? 'bg-white border-[#6d28d9] text-[#6d28d9]'
                  : 'bg-white border-[#b45309] text-[#b45309]'
              }`}
            >
              #{i + 1}: {t.val} {t.dir === 'exact' ? '✓' : t.dir === 'low' ? '↑ higher' : '↓ lower'}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 5. BRACKET RUSH (Stack Push/Pop Puzzle)
// =========================================================================
const BRACKET_WAVES = [
  '({[]})',
  '[{()()}][]',
  '{[()[]]()}{}',
  '(([{[]}]))()',
];
const MATCH_MAP: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

export const BracketRushGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [waveIdx, setWaveIdx] = useState(0);
  const [cursor, setCursor] = useState(0);
  const [stack, setStack] = useState<string[]>([]);
  const [mistakes, setMistakes] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const expr = BRACKET_WAVES[waveIdx];
  const token = expr[cursor];

  const resetWave = (nextIdx = waveIdx) => {
    setWaveIdx(nextIdx);
    setCursor(0);
    setStack([]);
    setMistakes(0);
    setMsg(null);
    setDone(false);
    playPointerTick();
  };

  const act = (action: 'push' | 'pop') => {
    if (done || !token) return;
    const isOpen = token === '(' || token === '[' || token === '{';
    if (action === 'push') {
      if (!isOpen) {
        setMistakes((m) => m + 1);
        setMsg(`'${token}' is a closer — pop matching '${MATCH_MAP[token]}' instead!`);
        playErrorBuzz();
        return;
      }
      setStack((s) => [...s, token]);
      setCursor((c) => c + 1);
      setMsg(null);
      playPointerTick();
    } else {
      if (isOpen) {
        setMistakes((m) => m + 1);
        setMsg(`'${token}' is an opener — push it onto the stack!`);
        playErrorBuzz();
        return;
      }
      const top = stack[stack.length - 1];
      if (top !== MATCH_MAP[token]) {
        setMistakes((m) => m + 1);
        setMsg(`Mismatch! Top is '${top ?? 'empty'}', expected '${MATCH_MAP[token]}'.`);
        playErrorBuzz();
        return;
      }
      setStack((s) => s.slice(0, -1));
      setCursor((c) => c + 1);
      setMsg(`Matched ${top}${token}!`);
      playSwapChord();

      if (cursor + 1 >= expr.length && stack.length === 1) {
        setDone(true);
        playSuccessFanfare();
        onWin(Math.max(40, 100 - mistakes * 15), mistakes === 0);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {BRACKET_WAVES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => resetWave(i)}
              className={`px-2.5 py-1 rounded-[3px] text-[11px] font-mono border ${
                i === waveIdx
                  ? 'border-[#1f1d2b] bg-[#fff4c2] text-[#b45309]'
                  : 'border-[#1f1d2b]/30 bg-white text-[#77738c]'
              }`}
            >
              Wave {i + 1}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-[#4a4760] tabular-nums">
          Mistakes: <b className={mistakes > 0 ? 'text-[#b91c1c]' : 'text-[#0f8a5f]'}>{mistakes}</b>
        </span>
      </div>

      {/* Token Tape */}
      <div className="flex flex-wrap items-center justify-center gap-2 py-2">
        {expr.split('').map((ch, i) => (
          <div
            key={i}
            className={`w-11 h-12 rounded-[4px] border flex items-center justify-center font-mono text-xl font-bold transition-all ${
              i < cursor
                ? 'bg-white border-[#e7e4f0] text-[#9ca3af]'
                : i === cursor && !done
                ? 'bg-[#fff4c2] border-[#b45309] text-[#b45309] scale-110 shadow-[3px_3px_0_#1f1d2b]'
                : 'bg-white border-[#1f1d2b] text-[#1f1d2b]'
            }`}
          >
            {ch}
          </div>
        ))}
      </div>

      {/* Visual LIFO Stack + Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        <div className="rounded-[14px] bg-[#fff4c2]/60 border-[2.5px] border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] p-4 min-h-[210px] flex flex-col justify-end items-center gap-2">
          <div className="text-[10px] font-mono font-bold uppercase tracking-[0.14em] text-[#4a4760] mb-auto">
            LIFO Pancake Stack ({stack.length})
          </div>
          {stack.length === 0 ? (
            <span className="text-xs font-mono font-bold text-[#77738c] pb-6">Stack Empty</span>
          ) : (
            stack.map((item, i) => (
              <div
                key={`${item}-${i}`}
                className={`w-44 py-2 rounded-[10px] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-center font-mono text-lg font-bold text-[#1f1d2b] ${
                  i === stack.length - 1
                    ? 'bg-[#8fe3a8]'
                    : 'bg-[#ffe8d6]'
                }`}
              >
                {item} {i === stack.length - 1 ? '← top' : ''}
              </div>
            ))
          )}
        </div>

        <div className="space-y-3">
          {!done ? (
            <>
              <p className="text-sm text-[#4a4760]">
                Current token: <b className="font-mono text-[#b45309] text-lg">{token}</b>
              </p>
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => act('push')}
                  className="btn w-full py-3 bg-[#ffd84d] hover:bg-[#ffcf26] text-[#1f1d2b] font-mono text-xs uppercase tracking-[0.08em] font-bold"
                >
                  Push onto Stack (Opener)
                </button>
                <button
                  type="button"
                  onClick={() => act('pop')}
                  className="btn w-full py-3 bg-[#8fe3a8] hover:bg-[#77d893] text-[#1f1d2b] font-mono text-xs uppercase tracking-[0.08em] font-bold"
                >
                  Pop &amp; Match Top (Closer)
                </button>
              </div>
            </>
          ) : (
            <div className="rounded-[14px] bg-[#dcf8e5] border-2 border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] p-5 text-center space-y-3">
              <div className="font-serif text-[26px] text-[#0f8a5f]">Wave Cleared!</div>
              <button
                type="button"
                onClick={() => resetWave((waveIdx + 1) % BRACKET_WAVES.length)}
                className="btn bg-[#ffd84d] text-[#1f1d2b] font-mono text-xs font-bold uppercase"
              >
                <Play className="w-3.5 h-3.5 fill-current" /> Next Wave
              </button>
            </div>
          )}

          {msg && <div className="text-xs font-mono font-bold text-[#b45309]">{msg}</div>}
        </div>
      </div>
    </div>
  );
};
