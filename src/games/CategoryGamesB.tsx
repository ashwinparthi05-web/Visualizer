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
// 18. SEGMENT TREE SNIPER (Minimal O(log n) Range Cover)
// =========================================================================
interface SegNode {
  id: string;
  l: number;
  r: number;
  sum: number;
  x: number;
  y: number;
}

const SEG_NODES: SegNode[] = [
  { id: '0-7', l: 0, r: 7, sum: 36, x: 300, y: 38 },
  { id: '0-3', l: 0, r: 3, sum: 10, x: 160, y: 108 },
  { id: '4-7', l: 4, r: 7, sum: 26, x: 440, y: 108 },
  { id: '0-1', l: 0, r: 1, sum: 3, x: 90, y: 178 },
  { id: '2-3', l: 2, r: 3, sum: 7, x: 230, y: 178 },
  { id: '4-5', l: 4, r: 5, sum: 11, x: 370, y: 178 },
  { id: '6-7', l: 6, r: 7, sum: 15, x: 510, y: 178 },
];
const SEG_EDGES: Array<[string, string]> = [
  ['0-7', '0-3'], ['0-7', '4-7'],
  ['0-3', '0-1'], ['0-3', '2-3'],
  ['4-7', '4-5'], ['4-7', '6-7'],
];
const SEG_MAP = new Map(SEG_NODES.map((n) => [n.id, n]));

export const SegmentTreeSniperGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [selected, setSelected] = useState<string[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const queryL = 2;
  const queryR = 5;
  const optimal = ['2-3', '4-5'];

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
    setMsg(null);
    playPointerTick();
  };

  const check = () => {
    const exact = selected.length === optimal.length && optimal.every((x) => selected.includes(x));
    if (exact) {
      setMsg('Exact O(log n) cover! sum([2..5]) = 7 + 11 = 18.');
      playSuccessFanfare();
      onWin(120, true);
    } else {
      setMsg('Pick the fewest disjoint nodes whose union equals [2..5] exactly.');
      playErrorBuzz();
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">Query Sum Range: <b className="text-[#b45309]">[{queryL} .. {queryR}]</b></span>
        <span className="text-[#0f8a5f]">Selected: {selected.join(', ') || 'none'}</span>
      </div>

      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-3">
        <svg viewBox="0 0 600 220" className="w-full h-auto select-none">
          {SEG_EDGES.map(([u, v]) => {
            const a = SEG_MAP.get(u)!;
            const b = SEG_MAP.get(v)!;
            return <line key={`${u}-${v}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#4a4760" strokeWidth={1.4} />;
          })}
          {SEG_NODES.map((n) => {
            const isSel = selected.includes(n.id);
            return (
              <g key={n.id} onClick={() => toggle(n.id)} className="cursor-pointer">
                <rect x={n.x - 38} y={n.y - 20} width={76} height={40} rx={4} fill={isSel ? '#ffd84d' : '#ffffff'} stroke={isSel ? '#1f1d2b' : '#1f1d2b'} strokeWidth={1.5} />
                <text x={n.x} y={n.y - 3} textAnchor="middle" className="font-mono text-[10px]" fill={isSel ? '#1f1d2b' : '#4a4760'}>[{n.l}..{n.r}]</text>
                <text x={n.x} y={n.y + 13} textAnchor="middle" className="font-mono text-[13px] font-bold" fill={isSel ? '#1f1d2b' : '#1f1d2b'}>Σ {n.sum}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex items-center justify-center gap-3">
        <button type="button" onClick={check} className="px-5 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b] font-mono text-xs uppercase font-semibold">Verify Cover</button>
        <button type="button" onClick={() => { setSelected([]); setMsg(null); }} className="px-3 py-2.5 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#4a4760]">Reset</button>
      </div>
      {msg && <div className="text-xs font-mono text-[#0f8a5f]">{msg}</div>}
    </div>
  );
};

// =========================================================================
// 19. COURSE SCHEDULER (Kahn's Topological Sort)
// =========================================================================
const DAG_NODES = ['CS101', 'MATH', 'DSA', 'OS', 'ALGO', 'CAP'];
const DAG_EDGES: Array<[string, string]> = [
  ['CS101', 'DSA'], ['MATH', 'DSA'], ['DSA', 'OS'], ['DSA', 'ALGO'], ['OS', 'CAP'], ['ALGO', 'CAP'],
];

export const CourseSchedulerGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [taken, setTaken] = useState<string[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const indegree = useMemo(() => {
    const map: Record<string, number> = {};
    for (const n of DAG_NODES) map[n] = 0;
    for (const [u, v] of DAG_EDGES) {
      if (!taken.includes(u)) map[v]++;
    }
    return map;
  }, [taken]);

  const pick = (course: string) => {
    if (taken.includes(course)) return;
    if (indegree[course] > 0) {
      setMsg(`${course} still has ${indegree[course]} unmet prerequisite(s)!`);
      playErrorBuzz();
      return;
    }
    const next = [...taken, course];
    setTaken(next);
    setMsg(`Unlocked ${course} (in-degree 0)!`);
    playSwapChord();
    if (next.length === DAG_NODES.length) {
      playSuccessFanfare();
      onWin(110, true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {DAG_NODES.map((n) => {
          const isDone = taken.includes(n);
          const ready = !isDone && indegree[n] === 0;
          return (
            <button
              key={n}
              type="button"
              onClick={() => pick(n)}
              disabled={isDone}
              className={`rounded-[6px] border p-4 text-left font-mono transition-all ${
                isDone
                  ? 'bg-[#dcf8e5] border-[#1f1d2b] text-[#0f8a5f]'
                  : ready
                  ? 'bg-[#fffdf7] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2]'
                  : 'bg-white border-[#1f1d2b]/30 text-[#77738c]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{n}</span>
                <span className="text-[10px]">
                  {isDone ? 'DONE' : `in: ${indegree[n]}`}
                </span>
              </div>
              <div className="text-[10px] mt-1 opacity-75">
                {DAG_EDGES.filter(([, v]) => v === n).map(([u]) => u).join(', ') || 'No prerequisites'}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-[#4a4760]">Order: <b className="text-[#0f8a5f]">{taken.join(' → ') || '(empty)'}</b></span>
        <button type="button" onClick={() => { setTaken([]); setMsg(null); }} className="inline-flex items-center gap-1 text-[#4a4760] hover:text-[#1f1d2b]"><RotateCcw className="w-3 h-3" /> Reset</button>
      </div>
      {msg && <div className="text-xs font-mono text-[#b45309]">{msg}</div>}
    </div>
  );
};

// =========================================================================
// 20. DIJKSTRA ROUTE DISPATCH (Pick Minimum Frontier Node)
// =========================================================================
const DIJ_NODES = [
  { id: 'S', x: 90, y: 120 },
  { id: 'A', x: 240, y: 55 },
  { id: 'B', x: 240, y: 185 },
  { id: 'C', x: 400, y: 120 },
  { id: 'T', x: 520, y: 120 },
];
const DIJ_EDGES = [
  { u: 'S', v: 'A', w: 4 }, { u: 'S', v: 'B', w: 2 },
  { u: 'B', v: 'A', w: 1 }, { u: 'A', v: 'C', w: 3 },
  { u: 'B', v: 'C', w: 7 }, { u: 'C', v: 'T', w: 2 },
];
const DIJ_MAP = new Map(DIJ_NODES.map((n) => [n.id, n]));

export const DijkstraDispatchGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [dist, setDist] = useState<Record<string, number>>({ S: 0, A: Infinity, B: Infinity, C: Infinity, T: Infinity });
  const [visited, setVisited] = useState<string[]>([]);
  const [msg, setMsg] = useState<string | null>('Start by picking S (distance 0).');

  const pickNode = (id: string) => {
    if (visited.includes(id)) return;
    const unvisited = DIJ_NODES.map((n) => n.id).filter((x) => !visited.includes(x));
    const minDist = Math.min(...unvisited.map((x) => dist[x]));
    if (dist[id] !== minDist) {
      setMsg(`Wrong pick! Choose the unvisited node with smallest dist (${minDist}).`);
      playErrorBuzz();
      return;
    }
    const nextDist = { ...dist };
    for (const e of DIJ_EDGES) {
      if (e.u === id && nextDist[id] + e.w < nextDist[e.v]) {
        nextDist[e.v] = nextDist[id] + e.w;
      }
    }
    const nextVis = [...visited, id];
    setDist(nextDist);
    setVisited(nextVis);
    setMsg(`Settled ${id} (dist ${dist[id]}) and relaxed outgoing edges.`);
    playSwapChord();
    if (nextVis.length === DIJ_NODES.length) {
      playSuccessFanfare();
      onWin(125, true);
    }
  };

  return (
    <div className="space-y-5">
      <div className="rounded-[6px] bg-white border border-[#1f1d2b]/30 p-3">
        <svg viewBox="0 0 600 240" className="w-full h-auto select-none">
          {DIJ_EDGES.map((e) => {
            const a = DIJ_MAP.get(e.u)!;
            const b = DIJ_MAP.get(e.v)!;
            const mx = (a.x + b.x) / 2;
            const my = (a.y + b.y) / 2;
            return (
              <g key={`${e.u}-${e.v}`}>
                <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={visited.includes(e.u) ? '#0f8a5f' : '#94a3b8'} strokeWidth={1.6} />
                <text x={mx} y={my - 6} textAnchor="middle" className="font-mono text-[11px] font-bold" fill="#b45309">{e.w}</text>
              </g>
            );
          })}
          {DIJ_NODES.map((n) => {
            const done = visited.includes(n.id);
            const d = dist[n.id];
            return (
              <g key={n.id} onClick={() => pickNode(n.id)} className="cursor-pointer">
                <circle cx={n.x} cy={n.y} r={24} fill={done ? '#8fe3a8' : '#ffffff'} stroke={done ? '#8fe3a8' : d < Infinity ? '#ffd84d' : '#1f1d2b'} strokeWidth={2} />
                <text x={n.x} y={n.y + 4} textAnchor="middle" className="font-mono text-[13px] font-bold" fill={done ? '#1f1d2b' : '#1f1d2b'}>{n.id}</text>
                <text x={n.x} y={n.y + 39} textAnchor="middle" className="font-mono text-[11px]" fill="#0f8a5f">{d === Infinity ? '∞' : `d=${d}`}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-[#b45309]">{msg}</span>
        <button type="button" onClick={() => { setDist({ S: 0, A: Infinity, B: Infinity, C: Infinity, T: Infinity }); setVisited([]); setMsg('Start by picking S (distance 0).'); }} className="inline-flex items-center gap-1 text-[#4a4760]"><RotateCcw className="w-3 h-3" /> Reset</button>
      </div>
    </div>
  );
};

// =========================================================================
// 21. KRUSKAL CABLE BUILDER (Minimum Spanning Tree)
// =========================================================================
const MST_EDGES = [
  { id: 'A-B', u: 'A', v: 'B', w: 2 },
  { id: 'B-C', u: 'B', v: 'C', w: 3 },
  { id: 'A-C', u: 'A', v: 'C', w: 5 },
  { id: 'C-D', u: 'C', v: 'D', w: 4 },
  { id: 'B-D', u: 'B', v: 'D', w: 6 },
];
const MST_OPT = 9; // A-B(2) + B-C(3) + C-D(4)

export const KruskalBuilderGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [chosen, setChosen] = useState<string[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const hasCycle = (edges: string[]): boolean => {
    const parent: Record<string, string> = { A: 'A', B: 'B', C: 'C', D: 'D' };
    const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    for (const id of edges) {
      const e = MST_EDGES.find((x) => x.id === id)!;
      const ra = find(e.u);
      const rb = find(e.v);
      if (ra === rb) return true;
      parent[ra] = rb;
    }
    return false;
  };

  const toggle = (id: string) => {
    if (chosen.includes(id)) {
      setChosen(chosen.filter((x) => x !== id));
      setMsg(null);
      return;
    }
    const trial = [...chosen, id];
    if (hasCycle(trial)) {
      setMsg(`Union-Find blocked edge ${id} — it creates a cycle!`);
      playErrorBuzz();
      return;
    }
    setChosen(trial);
    playSwapChord();
    if (trial.length === 3) {
      const total = trial.reduce((acc, eid) => acc + MST_EDGES.find((x) => x.id === eid)!.w, 0);
      if (total === MST_OPT) {
        setMsg(`Optimal MST built! Total cable cost = ${total}.`);
        playSuccessFanfare();
        onWin(120, true);
      } else {
        setMsg(`Spanning tree cost is ${total} — can you beat it down to ${MST_OPT}?`);
      }
    }
  };

  const totalCost = chosen.reduce((acc, eid) => acc + MST_EDGES.find((x) => x.id === eid)!.w, 0);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">Pick 3 cycle-free edges to connect A, B, C, D</span>
        <span className="text-[#b45309] tabular-nums">Edges: {chosen.length}/3 · Cost: {totalCost}</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {MST_EDGES.map((e) => {
          const active = chosen.includes(e.id);
          return (
            <button
              key={e.id}
              type="button"
              onClick={() => toggle(e.id)}
              className={`px-4 py-3 rounded-[4px] border font-mono text-sm flex items-center justify-between transition-all ${
                active ? 'bg-[#ffd84d] border-[#b45309] text-[#b45309]' : 'bg-white border-[#1f1d2b] text-[#1f1d2b] hover:border-[#1f1d2b]'
              }`}
            >
              <span>{e.u} — {e.v}</span>
              <span className="font-bold">w={e.w}</span>
            </button>
          );
        })}
      </div>
      {msg && <div className="text-xs font-mono text-[#0f8a5f]">{msg}</div>}
    </div>
  );
};

// =========================================================================
// 22. VAULT KNAPSACK PACKER (0/1 Knapsack vs Greedy Trap)
// =========================================================================
const KS_CAP = 50;
const KS_ITEMS = [
  { name: 'Crown Relic', w: 10, v: 60 },   // ratio 6.0
  { name: 'Emerald Orb', w: 20, v: 100 },  // ratio 5.0
  { name: 'Obsidian Bar', w: 30, v: 120 }, // ratio 4.0 -> Optimal = 20+30 = 220!
  { name: 'Amber Idol', w: 35, v: 140 },   // trap
];

export const KnapsackVaultGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [picked, setPicked] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const totalW = KS_ITEMS.filter((i) => picked.includes(i.name)).reduce((a, b) => a + b.w, 0);
  const totalV = KS_ITEMS.filter((i) => picked.includes(i.name)).reduce((a, b) => a + b.v, 0);
  const optimalV = 220;

  const toggle = (name: string) => {
    setChecked(false);
    setPicked((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
    playPointerTick();
  };

  const submit = () => {
    if (totalW > KS_CAP) {
      playErrorBuzz();
      return;
    }
    setChecked(true);
    if (totalV === optimalV) {
      playSuccessFanfare();
      onWin(130, true);
    } else {
      playSwapChord();
      onWin(60, false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between text-xs font-mono tabular-nums">
        <span className={totalW > KS_CAP ? 'text-[#b91c1c] font-bold' : 'text-[#4a4760]'}>
          Weight: {totalW} / {KS_CAP} kg
        </span>
        <span className="text-[#b45309]">Value: <b>${totalV}</b></span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {KS_ITEMS.map((item) => {
          const on = picked.includes(item.name);
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => toggle(item.name)}
              className={`rounded-[6px] border p-4 text-left font-mono transition-all ${
                on ? 'bg-[#fff4c2] border-[#b45309] text-[#1f1d2b]' : 'bg-white border-[#1f1d2b] text-[#4a4760] hover:border-[#1f1d2b]'
              }`}
            >
              <div className="font-serif text-[20px] text-[#1f1d2b]">{item.name}</div>
              <div className="text-xs mt-1">Weight: {item.w} kg · Value: ${item.v}</div>
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button type="button" onClick={submit} disabled={totalW > KS_CAP} className="px-5 py-2.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] disabled:opacity-35 text-[#1f1d2b] font-mono text-xs uppercase font-semibold">
          Seal Vault
        </button>
        <button type="button" onClick={() => { setPicked([]); setChecked(false); }} className="px-3 py-2.5 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono text-[#4a4760]">Clear</button>
      </div>

      {checked && (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f]">
          {totalV === optimalV
            ? 'Optimal 0/1 DP haul ($220)! Emerald Orb + Obsidian Bar beats greedy Crown + Emerald ($160).'
            : `Your vault holds $${totalV}. Optimal 0/1 DP reaches $220 (Emerald Orb + Obsidian Bar).`}
        </div>
      )}
    </div>
  );
};

// =========================================================================
// 23. MEETING SCHEDULER (Greedy Activity Selection)
// =========================================================================
const MEETINGS = [
  { id: 'M1', start: 0, end: 6 },
  { id: 'M2', start: 1, end: 3 },
  { id: 'M3', start: 3, end: 5 },
  { id: 'M4', start: 4, end: 8 },
  { id: 'M5', start: 5, end: 7 },
  { id: 'M6', start: 7, end: 10 },
];
const OPT_COUNT = 4; // M2(1-3), M3(3-5), M5(5-7), M6(7-10)

export const MeetingSchedulerGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [chosen, setChosen] = useState<string[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const toggle = (id: string) => {
    if (chosen.includes(id)) {
      setChosen(chosen.filter((x) => x !== id));
      setMsg(null);
      return;
    }
    const m = MEETINGS.find((x) => x.id === id)!;
    const clash = chosen.some((cid) => {
      const c = MEETINGS.find((x) => x.id === cid)!;
      return Math.max(c.start, m.start) < Math.min(c.end, m.end);
    });
    if (clash) {
      setMsg(`${id} overlaps an already booked meeting!`);
      playErrorBuzz();
      return;
    }
    const next = [...chosen, id];
    setChosen(next);
    setMsg(`Booked ${id} [${m.start}, ${m.end}).`);
    playPointerTick();
    if (next.length >= OPT_COUNT) {
      setMsg(`Optimal! Booked ${next.length} non-overlapping meetings via Earliest Finish Time.`);
      playSuccessFanfare();
      onWin(115, true);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-[#4a4760]">Pack maximum non-overlapping meetings (goal: {OPT_COUNT})</span>
        <span className="text-[#0f8a5f] tabular-nums">Booked: {chosen.length}</span>
      </div>
      <div className="space-y-2.5 bg-white border border-[#1f1d2b]/30 rounded-[6px] p-4">
        {MEETINGS.map((m) => {
          const active = chosen.includes(m.id);
          return (
            <div key={m.id} className="relative h-9 bg-[#f4f1fa] rounded-[3px]">
              <button
                type="button"
                onClick={() => toggle(m.id)}
                className={`absolute top-1 bottom-1 rounded-[3px] px-2 font-mono text-[11px] font-semibold border transition-all ${
                  active ? 'bg-[#8fe3a8] border-[#0f8a5f] text-[#1f1d2b]' : 'bg-[#fffdf7] border-[#1f1d2b] text-[#1f1d2b] hover:border-[#0f8a5f]'
                }`}
                style={{ left: `${m.start * 10}%`, width: `${(m.end - m.start) * 10}%` }}
              >
                {m.id} ({m.start}–{m.end})
              </button>
            </div>
          );
        })}
      </div>
      {msg && <div className="text-xs font-mono text-[#0f8a5f]">{msg}</div>}
    </div>
  );
};

// =========================================================================
// 24. KMP SHIFT SNIPER (LPS Prefix Jump)
// =========================================================================
const KMP_PAT = 'ABABAC';
const KMP_LPS = [0, 0, 1, 2, 3, 0];

export const KmpSniperGame: React.FC<MiniGameProps> = ({ onWin }) => {
  const [idx, setIdx] = useState(0);
  const [msg, setMsg] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const prompts = [
    { j: 5, text: 'Mismatch at pattern[5] = C. Where does KMP jump j next? (lps[4])', ans: 3 },
    { j: 4, text: 'Mismatch at pattern[4] = A. Where does KMP jump j next? (lps[3])', ans: 2 },
    { j: 2, text: 'Mismatch at pattern[2] = A. Where does KMP jump j next? (lps[1])', ans: 0 },
  ];
  const cur = prompts[idx];

  const pick = (val: number) => {
    if (done) return;
    if (val === cur.ans) {
      playSwapChord();
      if (idx + 1 >= prompts.length) {
        setDone(true);
        setMsg('All KMP jumps nailed! Zero redundant backtracking.');
        playSuccessFanfare();
        onWin(120, true);
      } else {
        setIdx(idx + 1);
        setMsg(`Exact jump! j ← lps[${cur.j - 1}] = ${cur.ans}.`);
      }
    } else {
      setMsg(`Check lps[${cur.j - 1}] in the table above!`);
      playErrorBuzz();
    }
  };

  return (
    <div className="space-y-6">
      <div className="overflow-x-auto">
        <div className="inline-grid grid-cols-6 gap-2 font-mono text-center">
          {KMP_PAT.split('').map((ch, i) => (
            <div
              key={i}
              className={`w-14 rounded-[4px] border p-2 ${
                !done && i === cur.j - 1
                  ? 'bg-[#ece6ff] border-[#6d28d9] text-[#1f1d2b]'
                  : 'bg-white border-[#1f1d2b] text-[#4a4760]'
              }`}
            >
              <div className="text-[10px] text-[#77738c]">[{i}]</div>
              <div className="text-lg font-bold text-[#1f1d2b]">{ch}</div>
              <div className="text-[11px] text-[#6d28d9]">lps={KMP_LPS[i]}</div>
            </div>
          ))}
        </div>
      </div>

      {!done ? (
        <div className="space-y-4">
          <p className="font-serif text-[22px] text-[#1f1d2b]">{cur.text}</p>
          <div className="flex flex-wrap gap-2.5">
            {[0, 1, 2, 3, 4].map((v) => (
              <button key={v} type="button" onClick={() => pick(v)} className="px-5 py-2.5 rounded-[4px] bg-white hover:bg-[#ece6ff] border border-[#1f1d2b] hover:border-[#6d28d9] font-mono text-sm font-bold text-[#1f1d2b]">
                j = {v}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="px-4 py-3 rounded-[6px] bg-[#dcf8e5] border border-[#1f1d2b] text-sm text-[#0f8a5f] flex items-center justify-between">
          <span className="inline-flex items-center gap-2"><CheckCircle2 className="w-4 h-4" /> KMP Sniper cleared!</span>
          <button type="button" onClick={() => { setIdx(0); setDone(false); setMsg(null); }} className="px-3 py-1.5 rounded-[4px] bg-[#ffd84d] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b] font-mono text-[11px] font-semibold uppercase">Replay</button>
        </div>
      )}
      {msg && <div className="text-xs font-mono text-[#b45309]">{msg}</div>}
    </div>
  );
};
