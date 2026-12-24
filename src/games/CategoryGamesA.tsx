import React, { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import {
  playErrorBuzz,
  playPointerTick,
  playSuccessFanfare,
  playSwapChord,
} from '../utils/audio';
import { MiniGameProps } from './DsaQuestGamesA';

// =========================================================================
// 11. SWAP REFEREE (Sorting Mechanics)
// =========================================================================
export const SwapRefereeGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [arr, setArr] = useState([38, 19, 44, 12, 29, 7]);
  const [i, setI] = useState(0);
  const [j, setJ] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  const reset = () => {
    setArr([38, 19, 44, 12, 29, 7]);
    setI(0);
    setJ(0);
    setMistakes(0);
    setDone(false);
    playPointerTick();
  };

  const step = (decision: 'swap' | 'keep') => {
    if (done) return;
    const needSwap = arr[j] > arr[j + 1];
    if ((decision === 'swap') !== needSwap) {
      setMistakes((m) => m + 1);
      playErrorBuzz();
      return;
    }
    const next = [...arr];
    if (needSwap) {
      [next[j], next[j + 1]] = [next[j + 1], next[j]];
      playSwapChord();
    } else {
      playPointerTick();
    }
    setArr(next);

    const n = next.length;
    let nj = j + 1;
    let ni = i;
    if (nj >= n - 1 - ni) {
      ni += 1;
      nj = 0;
    }
    if (ni >= n - 1) {
      setDone(true);
      playSuccessFanfare();
      onWin(Math.max(40, 110 - mistakes * 12), mistakes === 0);
    } else {
      setI(ni);
      setJ(nj);
    }
  };

  const maxV = Math.max(...arr);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">Bubble Sort Pass {i + 1} · Comparing indices [{j}] vs [{j + 1}]</span>
        <span className="text-[#0f8a5f] tabular-nums">Mistakes: {mistakes}</span>
      </div>

      <div className="h-[190px] rounded-[6px] bg-white border border-[#1f1d2b]/30 p-5 flex items-end justify-center gap-3">
        {arr.map((v, idx) => {
          const isCmp = !done && (idx === j || idx === j + 1);
          const isSorted = done || idx >= arr.length - i;
          return (
            <div key={idx} className="flex flex-col items-center gap-1.5 flex-1 max-w-[68px]">
              <span className={`font-mono text-xs font-bold tabular-nums ${isCmp ? 'text-[#b45309]' : 'text-[#4a4760]'}`}>{v}</span>
              <div
                className="w-full rounded-t-[3px] transition-all duration-200"
                style={{
                  height: `${Math.max(24, (v / maxV) * 128)}px`,
                  backgroundColor: isSorted ? '#8fe3a8' : isCmp ? '#ffd84d' : '#ddf0ff',
                }}
              />
              <span className="text-[10px] font-mono text-[#77738c]">[{idx}]</span>
            </div>
          );
        })}
      </div>

      {!done ? (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={() => step('swap')} className="px-5 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] text-[#1f1d2b] font-mono text-xs uppercase tracking-[0.08em] font-semibold">
            Swap ({arr[j]} ↔ {arr[j + 1]})
          </button>
          <button type="button" onClick={() => step('keep')} className="px-5 py-2.5 rounded-[4px] bg-white hover:bg-[#fff4c2] border border-[#1f1d2b] text-[#1f1d2b] font-mono text-xs uppercase tracking-[0.08em]">
            Keep Order
          </button>
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 px-3 py-2.5 rounded-[4px] bg-white border border-[#1f1d2b]/30 text-xs font-mono text-[#77738c]">
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      ) : (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f] flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> Array fully sorted! ({mistakes} mistakes)</span>
          <button type="button" onClick={reset} className="px-3 py-1.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b] font-mono text-[11px] font-semibold uppercase">Replay</button>
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 12. QUICKSELECT HUNTER (Find k-th Smallest)
// =========================================================================
export const QuickselectHunterGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [pool, setPool] = useState<number[]>([41, 12, 78, 25, 56, 9, 63, 34]);
  const [targetK, setTargetK] = useState(3); // 1-indexed k-th smallest
  const [offset, setOffset] = useState(0);
  const [steps, setSteps] = useState(0);
  const [found, setFound] = useState<number | null>(null);

  const reset = () => {
    setPool([41, 12, 78, 25, 56, 9, 63, 34]);
    setTargetK(3);
    setOffset(0);
    setSteps(0);
    setFound(null);
    playPointerTick();
  };

  const pickPivot = (pivot: number) => {
    if (found !== null) return;
    const left = pool.filter((x) => x < pivot);
    const right = pool.filter((x) => x > pivot);
    const pivotRank = offset + left.length + 1;
    setSteps((s) => s + 1);

    if (pivotRank === targetK) {
      setFound(pivot);
      playSuccessFanfare();
      onWin(Math.max(50, 120 - steps * 15), steps <= 3);
    } else if (targetK < pivotRank) {
      setPool(left);
      playPointerTick();
    } else {
      setPool(right);
      setOffset(pivotRank);
      playPointerTick();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">
          Hunt the <b className="text-[#b45309]">{targetK}rd smallest</b> element overall · Discarded on left: {offset}
        </span>
        <span className="text-[#0f8a5f] tabular-nums">Partitions: {steps}</span>
      </div>

      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-6 text-center space-y-4">
        <div className="text-xs font-mono text-[#77738c]">
          {found !== null ? 'Target Isolated!' : 'Click any element to use it as the partition pivot'}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {pool.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => pickPivot(v)}
              className={`w-14 h-14 rounded-[4px] border font-mono text-lg font-bold tabular-nums transition-all ${
                found === v
                  ? 'bg-[#8fe3a8] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b] scale-110'
                  : 'bg-[#fffdf7] border-[#1f1d2b] text-[#1f1d2b] hover:border-[#2563eb] hover:text-[#2563eb]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-xs font-mono text-[#77738c]">
          Each pivot discards one entire half in expected O(n) total time.
        </span>
        <button type="button" onClick={reset} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#4a4760]">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>
    </div>
  );
};

// =========================================================================
// 13. WINDOW SLIDER (Shortest Subarray Sum >= Target)
// =========================================================================
const WIN_ARR = [4, 2, 7, 1, 8, 5, 3, 6, 2];
const WIN_TARGET = 13;

export const WindowSliderGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [l, setL] = useState(0);
  const [r, setR] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const curSum = WIN_ARR.slice(l, r + 1).reduce((a, b) => a + b, 0);
  const len = r - l + 1;
  const optimalLen = 2; // [8, 5] = 13

  const check = () => {
    if (curSum < WIN_TARGET) {
      playErrorBuzz();
      return;
    }
    setSubmitted(true);
    if (len === optimalLen) {
      playSuccessFanfare();
      onWin(120, true);
    } else {
      playSwapChord();
      onWin(60, false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between text-xs font-mono tabular-nums">
        <span className="text-[#4a4760]">Goal: Shortest window with sum ≥ <b className="text-[#b45309]">{WIN_TARGET}</b></span>
        <span className={curSum >= WIN_TARGET ? 'text-[#0f8a5f]' : 'text-[#4a4760]'}>
          Window [{l}..{r}] · Sum: <b>{curSum}</b> · Len: <b>{len}</b>
        </span>
      </div>

      <div className="flex items-center justify-center gap-2 py-4 overflow-x-auto">
        {WIN_ARR.map((v, idx) => {
          const inside = idx >= l && idx <= r;
          return (
            <div
              key={idx}
              className={`w-12 h-14 rounded-[4px] border flex flex-col items-center justify-center font-mono transition-all ${
                inside
                  ? 'bg-[#dcf8e5] border-[#0f8a5f] text-[#1f1d2b] -translate-y-1'
                  : 'bg-white border-[#1f1d2b]/30 text-[#77738c]'
              }`}
            >
              <span className="text-base font-bold">{v}</span>
              <span className="text-[9px] text-[#77738c]">
                {idx === l && idx === r ? 'L,R' : idx === l ? 'L' : idx === r ? 'R' : idx}
              </span>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <button type="button" onClick={() => { if (l < r) { setL(l + 1); setSubmitted(false); playPointerTick(); } }} className="px-3.5 py-2 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#b45309]">Shrink Left (+L)</button>
        <button type="button" onClick={() => { if (l > 0) { setL(l - 1); setSubmitted(false); playPointerTick(); } }} className="px-3.5 py-2 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#4a4760]">Expand Left (−L)</button>
        <button type="button" onClick={() => { if (r < WIN_ARR.length - 1) { setR(r + 1); setSubmitted(false); playPointerTick(); } }} className="px-3.5 py-2 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#0f8a5f]">Expand Right (+R)</button>
        <button type="button" onClick={() => { if (r > l) { setR(r - 1); setSubmitted(false); playPointerTick(); } }} className="px-3.5 py-2 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#4a4760]">Shrink Right (−R)</button>
        <button type="button" onClick={check} disabled={curSum < WIN_TARGET} className="px-4 py-2 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] disabled:opacity-35 text-[#1f1d2b] font-mono text-xs uppercase font-semibold">Lock Window</button>
      </div>

      {submitted && (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f]">
          {len === optimalLen
            ? 'Perfect! [8, 5] hits sum 13 in the minimum length 2!'
            : `Valid window (len ${len}), but [8, 5] reaches 13 in just 2 elements.`}
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 14. LRU CACHE BOUNCER (Capacity 3 Eviction)
// =========================================================================
const LRU_REQUESTS = ['A', 'B', 'C', 'A', 'D', 'B', 'E', 'A'];

export const LruCacheBouncerGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [step, setStep] = useState(0);
  const [cache, setCache] = useState<string[]>([]); // index 0 = LRU, last = MRU
  const [mistakes, setMistakes] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const req = LRU_REQUESTS[step];
  const isHit = cache.includes(req);

  const advance = (nextCache: string[]) => {
    setCache(nextCache);
    if (step + 1 >= LRU_REQUESTS.length) {
      setDone(true);
      playSuccessFanfare();
      onWin(Math.max(45, 115 - mistakes * 12), mistakes === 0);
    } else {
      setStep(step + 1);
    }
  };

  const reset = () => {
    setStep(0);
    setCache([]);
    setMistakes(0);
    setMsg(null);
    setDone(false);
    playPointerTick();
  };

  const insertMiss = () => {
    if (done || isHit || cache.length >= 3) {
      setMistakes((m) => m + 1);
      playErrorBuzz();
      return;
    }
    setMsg(`Loaded '${req}' into open slot.`);
    playPointerTick();
    advance([...cache, req]);
  };

  const promoteHit = () => {
    if (done || !isHit) {
      setMistakes((m) => m + 1);
      setMsg(`'${req}' is NOT in cache — handle the miss!`);
      playErrorBuzz();
      return;
    }
    setMsg(`Cache HIT! Promoted '${req}' to MRU.`);
    playSwapChord();
    advance([...cache.filter((k) => k !== req), req]);
  };

  const evictSlot = (key: string) => {
    if (done || isHit || cache.length < 3) return;
    if (key !== cache[0]) {
      setMistakes((m) => m + 1);
      setMsg(`Wrong slot! '${cache[0]}' is Least Recently Used.`);
      playErrorBuzz();
      return;
    }
    setMsg(`Evicted LRU '${key}', inserted '${req}' at MRU.`);
    playSwapChord();
    advance([...cache.slice(1), req]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">Request {Math.min(step + 1, LRU_REQUESTS.length)} / {LRU_REQUESTS.length} · Capacity: 3</span>
        <span className="text-[#b91c1c] tabular-nums">Mistakes: {mistakes}</span>
      </div>

      {/* Request Stream */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {LRU_REQUESTS.map((k, i) => (
          <span
            key={i}
            className={`w-10 h-10 rounded-[4px] border flex items-center justify-center font-mono font-bold ${
              i < step ? 'bg-white border-[#e7e4f0] text-[#9ca3af]' : i === step && !done ? 'bg-[#ffe0e0] border-[#b91c1c] text-[#b91c1c]' : 'bg-white border-[#1f1d2b] text-[#4a4760]'
            }`}
          >
            {k}
          </span>
        ))}
      </div>

      {/* LRU -> MRU Doubly Linked List View */}
      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-5 space-y-3">
        <div className="flex justify-between text-[10px] font-mono uppercase tracking-[0.12em] text-[#77738c]">
          <span>← LRU (Evict First)</span>
          <span>MRU (Most Recent) →</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[0, 1, 2].map((slot) => {
            const k = cache[slot];
            return (
              <button
                key={slot}
                type="button"
                disabled={!k || isHit || cache.length < 3 || done}
                onClick={() => k && evictSlot(k)}
                className={`h-20 rounded-[4px] border font-mono text-2xl font-bold transition-all ${
                  k
                    ? 'bg-[#fffdf7] border-[#1f1d2b] text-[#1f1d2b] hover:border-[#b91c1c]'
                    : 'bg-[#f4f1fa] border-dashed border-[#1f1d2b] text-[#9ca3af]'
                }`}
              >
                {k ?? 'EMPTY'}
              </button>
            );
          })}
        </div>
      </div>

      {!done ? (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" onClick={promoteHit} className="px-4 py-2.5 rounded-[4px] bg-[#dcf8e5] border border-[#1f1d2b] text-[#0f8a5f] font-mono text-xs uppercase font-semibold">
            Serve HIT (Promote ‘{req}’)
          </button>
          <button type="button" onClick={insertMiss} className="px-4 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b] font-mono text-xs uppercase font-semibold">
            Insert Miss (‘{req}’)
          </button>
          <span className="text-xs font-mono text-[#77738c]">(If full &amp; miss, click the LRU slot above!)</span>
        </div>
      ) : (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f] flex items-center justify-between">
          <span>All cache requests served cleanly!</span>
          <button type="button" onClick={reset} className="px-3 py-1.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b] font-mono text-[11px] font-semibold uppercase">Replay</button>
        </div>
      )}
      {msg && <div className="text-center text-xs font-mono text-[#b45309]">{msg}</div>}
    </div>
  );
};

// =========================================================================
// 15. SKYLINE HISTOGRAM (Largest Rectangle)
// =========================================================================
const HIST = [2, 1, 5, 6, 2, 3]; // optimal = [2..3] height 5 => area 10

export const SkylineHistogramGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [start, setStart] = useState<number | null>(null);
  const [end, setEnd] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);

  const l = start !== null && end !== null ? Math.min(start, end) : start;
  const r = start !== null && end !== null ? Math.max(start, end) : start;
  const area = useMemo(() => {
    if (l === null || r === null) return 0;
    const minH = Math.min(...HIST.slice(l, r + 1));
    return minH * (r - l + 1);
  }, [l, r]);

  const optimal = 10;

  const clickBar = (idx: number) => {
    setChecked(false);
    if (start === null || (start !== null && end !== null)) {
      setStart(idx);
      setEnd(null);
    } else {
      setEnd(idx);
    }
    playPointerTick();
  };

  const submit = () => {
    if (l === null || r === null) return;
    setChecked(true);
    if (area === optimal) {
      playSuccessFanfare();
      onWin(125, true);
    } else {
      playSwapChord();
      onWin(50, false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">Click start &amp; end bars to bound the largest rectangle</span>
        <span className="text-[#6d28d9] tabular-nums">Selected Area: <b>{area}</b></span>
      </div>

      <div className="h-[220px] rounded-[6px] bg-white border border-[#1f1d2b]/30 p-5 flex items-end justify-center gap-3">
        {HIST.map((h, i) => {
          const inSel = l !== null && r !== null && i >= l && i <= r;
          return (
            <button
              key={i}
              type="button"
              onClick={() => clickBar(i)}
              className="flex flex-col items-center gap-1.5 flex-1 max-w-[74px] focus:outline-none group"
            >
              <span className="font-mono text-xs text-[#4a4760]">{h}</span>
              <div
                className={`w-full rounded-t-[3px] transition-all ${
                  inSel ? 'bg-[#c3b1ff] shadow-[3px_3px_0_#1f1d2b]' : 'bg-[#ddf0ff] group-hover:bg-[#8ecbff]'
                }`}
                style={{ height: `${h * 24}px` }}
              />
              <span className="text-[10px] font-mono text-[#77738c]">[{i}]</span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-3">
        <button type="button" onClick={submit} disabled={l === null} className="px-5 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] hover:bg-[#ffcf26] disabled:opacity-35 text-[#1f1d2b] font-mono text-xs uppercase font-semibold">
          Submit Rectangle ({area})
        </button>
        <button type="button" onClick={() => { setStart(null); setEnd(null); setChecked(false); }} className="px-3 py-2.5 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#4a4760]">
          Reset
        </button>
      </div>

      {checked && (
        <div className="px-4 py-3 rounded-[6px] bg-[#ece6ff] border border-[#1f1d2b] text-sm text-[#1f1d2b]">
          {area === optimal
            ? 'Nailed it! Bars [2..3] form height 5 × width 2 = 10 — the monotonic stack maximum!'
            : `Your area is ${area}. Optimal monotonic stack rectangle is bars [2..3] → area 10.`}
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 16. PROBING ARCADE (Linear & Quadratic Open Addressing)
// =========================================================================
const HASH_M = 7;

export const ProbingArcadeGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [mode, setMode] = useState<'linear' | 'quadratic'>('linear');
  const [table, setTable] = useState<Array<number | null>>([14, 15, null, null, 18, null, 20]);
  const [incoming, setIncoming] = useState<number>(21);
  const [msg, setMsg] = useState<string | null>(null);

  const expectedSlot = useMemo(() => {
    const h = incoming % HASH_M;
    for (let i = 0; i < HASH_M; i++) {
      const idx = mode === 'linear' ? (h + i) % HASH_M : (h + i * i) % HASH_M;
      if (table[idx] === null) return idx;
    }
    return -1;
  }, [incoming, mode, table]);

  const clickSlot = (idx: number) => {
    if (idx === expectedSlot) {
      const next = [...table];
      next[idx] = incoming;
      setTable(next);
      setMsg(`Correct! Key ${incoming} landed at slot ${idx}.`);
      playSuccessFanfare();
      onWin(80, true);
      const emptyCount = next.filter((x) => x === null).length;
      if (emptyCount === 0) {
        setTable([14, 15, null, null, 18, null, 20]);
        setIncoming(21);
      } else {
        setIncoming(incoming + 7);
      }
    } else {
      setMsg(`Not slot ${idx}. Compute (${incoming} % 7 + ${mode === 'linear' ? 'i' : 'i²'}) % 7 until an empty slot!`);
      playErrorBuzz();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 bg-white p-1 rounded-[4px] border border-[#1f1d2b]/30">
          <button type="button" onClick={() => setMode('linear')} className={`px-3 py-1 rounded-[2px] text-[11px] font-mono ${mode === 'linear' ? 'bg-[#dcf8e5] text-[#0f8a5f]' : 'text-[#77738c]'}`}>Linear (+i)</button>
          <button type="button" onClick={() => setMode('quadratic')} className={`px-3 py-1 rounded-[2px] text-[11px] font-mono ${mode === 'quadratic' ? 'bg-[#dcf8e5] text-[#0f8a5f]' : 'text-[#77738c]'}`}>Quadratic (+i²)</button>
        </div>
        <div className="font-mono text-sm text-[#1f1d2b]">
          Insert key <b className="text-[#0f8a5f]">{incoming}</b> (h = {incoming} mod 7 = {incoming % 7})
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2.5">
        {table.map((v, i) => (
          <button
            key={i}
            type="button"
            onClick={() => clickSlot(i)}
            className={`h-20 rounded-[4px] border flex flex-col items-center justify-center font-mono transition-all ${
              v !== null
                ? 'bg-[#fffdf7] border-[#1f1d2b] text-[#4a4760]'
                : 'bg-white border-[#0f8a5f] text-[#0f8a5f] hover:bg-[#dcf8e5]'
            }`}
          >
            <span className="text-[10px] text-[#77738c]">[{i}]</span>
            <span className="text-base font-bold mt-1">{v ?? 'OPEN'}</span>
          </button>
        ))}
      </div>

      {msg && <div className="text-xs font-mono text-[#b45309]">{msg}</div>}
    </div>
  );
};

// =========================================================================
// 17. AVL BALANCE ARCHITECT (LL / RR / LR / RL Rotations)
// =========================================================================
interface AvlCase {
  name: string;
  nodes: Array<{ id: number; x: number; y: number; bf: number }>;
  edges: Array<[number, number]>;
  badId: number;
  rotation: 'LL' | 'RR' | 'LR' | 'RL';
  explain: string;
}

const AVL_CASES: AvlCase[] = [
  {
    name: 'Left-Left Imbalance',
    nodes: [
      { id: 30, x: 300, y: 46, bf: 2 },
      { id: 20, x: 200, y: 120, bf: 1 },
      { id: 10, x: 110, y: 194, bf: 0 },
    ],
    edges: [[30, 20], [20, 10]],
    badId: 30,
    rotation: 'LL',
    explain: 'Single Right Rotation lifts 20 to the root.',
  },
  {
    name: 'Right-Right Imbalance',
    nodes: [
      { id: 10, x: 180, y: 46, bf: -2 },
      { id: 20, x: 290, y: 120, bf: -1 },
      { id: 30, x: 390, y: 194, bf: 0 },
    ],
    edges: [[10, 20], [20, 30]],
    badId: 10,
    rotation: 'RR',
    explain: 'Single Left Rotation lifts 20 to the root.',
  },
  {
    name: 'Left-Right Imbalance',
    nodes: [
      { id: 30, x: 300, y: 46, bf: 2 },
      { id: 10, x: 180, y: 120, bf: -1 },
      { id: 20, x: 260, y: 194, bf: 0 },
    ],
    edges: [[30, 10], [10, 20]],
    badId: 30,
    rotation: 'LR',
    explain: 'Rotate left at 10, then rotate right at 30.',
  },
  {
    name: 'Right-Left Imbalance',
    nodes: [
      { id: 10, x: 190, y: 46, bf: -2 },
      { id: 30, x: 320, y: 120, bf: 1 },
      { id: 20, x: 240, y: 194, bf: 0 },
    ],
    edges: [[10, 30], [30, 20]],
    badId: 10,
    rotation: 'RL',
    explain: 'Rotate right at 30, then rotate left at 10.',
  },
];

export const AvlArchitectGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [idx, setIdx] = useState(0);
  const [pickedNode, setPickedNode] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const c = AVL_CASES[idx];
  const nodeMap = new Map(c.nodes.map((n) => [n.id, n]));

  const selectNode = (id: number) => {
    if (id === c.badId) {
      setPickedNode(id);
      setMsg(`Correct! Node ${id} has |bf| = 2. Now choose the rotation.`);
      playSwapChord();
    } else {
      setMsg(`Node ${id} is balanced (|bf| ≤ 1). Find |bf| > 1.`);
      playErrorBuzz();
    }
  };

  const selectRotation = (rot: 'LL' | 'RR' | 'LR' | 'RL') => {
    if (pickedNode !== c.badId) return;
    if (rot === c.rotation) {
      setSolved(true);
      setMsg(`${rot} rotation applied! ${c.explain}`);
      playSuccessFanfare();
      onWin(110, true);
    } else {
      setMsg(`Not ${rot} — trace the heavy path from node ${c.badId}.`);
      playErrorBuzz();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-1.5">
        {AVL_CASES.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => {
              setIdx(i);
              setPickedNode(null);
              setSolved(false);
              setMsg(null);
            }}
            className={`px-2.5 py-1 rounded-[3px] text-[11px] font-mono border ${
              i === idx ? 'border-[#1f1d2b] bg-[#dcf8e5] text-[#0f8a5f]' : 'border-[#1f1d2b]/30 bg-white text-[#77738c]'
            }`}
          >
            Case {i + 1}
          </button>
        ))}
      </div>

      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-3">
        <svg viewBox="0 0 500 240" className="w-full h-auto select-none">
          {c.edges.map(([u, v]) => {
            const a = nodeMap.get(u)!;
            const b = nodeMap.get(v)!;
            return <line key={`${u}-${v}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#4a4760" strokeWidth={1.6} />;
          })}
          {c.nodes.map((n) => {
            const isSel = pickedNode === n.id;
            return (
              <g key={n.id} onClick={() => selectNode(n.id)} className="cursor-pointer">
                <circle cx={n.x} cy={n.y} r={22} fill={isSel ? '#8fe3a8' : '#ffffff'} stroke={isSel ? '#1f1d2b' : Math.abs(n.bf) > 1 ? '#F43F5E' : '#1f1d2b'} strokeWidth={2} />
                <text x={n.x} y={n.y + 5} textAnchor="middle" className="font-mono text-[13px] font-bold" fill={isSel ? '#1f1d2b' : '#1f1d2b'}>{n.id}</text>
                <text x={n.x + 30} y={n.y - 12} className="font-mono text-[10px]" fill={Math.abs(n.bf) > 1 ? '#F43F5E' : '#4a4760'}>bf={n.bf}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {(['LL', 'RR', 'LR', 'RL'] as const).map((rot) => (
          <button
            key={rot}
            type="button"
            disabled={pickedNode !== c.badId || solved}
            onClick={() => selectRotation(rot)}
            className="px-4 py-2 rounded-[4px] bg-white hover:bg-[#dcf8e5] disabled:opacity-35 border border-[#1f1d2b] hover:border-[#0f8a5f] font-mono text-xs font-semibold text-[#1f1d2b]"
          >
            {rot} Rotation
          </button>
        ))}
      </div>

      {msg && <div className={`text-xs font-mono ${solved ? 'text-[#0f8a5f]' : 'text-[#b45309]'}`}>{msg}</div>}
    </div>
  );
};
