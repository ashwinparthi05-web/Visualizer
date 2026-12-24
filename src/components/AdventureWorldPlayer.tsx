import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Crown,
  FlaskConical,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  AdventureSaveState,
  AdventureWorldId,
  AdventureWorldMeta,
} from '../arena/adventureData';
import {
  FeedbackCallback,
  WorldActionFeedback,
  WorldController,
  WorldStatItem,
} from '../arena/worlds/WorldCanvasEngine';
import {
  createArrayForest,
  createQueueRailway,
  createSortingColosseum,
  createStackVolcano,
} from '../arena/worlds/worldsLinear';
import {
  createDpTimeRealm,
  createGraphCity,
  createHashArena,
  createHeapMountain,
  createRecursionTemple,
  createTreeKingdom,
} from '../arena/worlds/worldsNonlinear';
import { playErrorBuzz, playPointerTick, playSuccessFanfare, playSwapChord, playValueTone } from '../utils/audio';

interface AdventureWorldPlayerProps {
  world: AdventureWorldMeta;
  saveState: AdventureSaveState;
  onFeedback: (worldId: AdventureWorldId, fb: WorldActionFeedback) => void;
  onBack: () => void;
  backLabel?: string;
  onOpenStudio: (algoId: string) => void;
}

interface ToastItem {
  id: number;
  text: string;
  color: string;
}

function createController(id: AdventureWorldId, emit: FeedbackCallback): WorldController {
  switch (id) {
    case 'array': return createArrayForest(emit);
    case 'stack': return createStackVolcano(emit);
    case 'queue': return createQueueRailway(emit);
    case 'sort': return createSortingColosseum(emit);
    case 'tree': return createTreeKingdom(emit);
    case 'graph': return createGraphCity(emit);
    case 'recursion': return createRecursionTemple(emit);
    case 'hash': return createHashArena(emit);
    case 'heap': return createHeapMountain(emit);
    case 'dp': return createDpTimeRealm(emit);
  }
}

export const AdventureWorldPlayer: React.FC<AdventureWorldPlayerProps> = ({
  world,
  saveState,
  onFeedback,
  onBack,
  backLabel = 'Worlds',
  onOpenStudio,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const controllerRef = useRef<WorldController | null>(null);
  const sizeRef = useRef({ w: 860, h: 390 });
  const toastIdRef = useRef(0);

  const [valueInput, setValueInput] = useState('42');
  const [keyInput, setKeyInput] = useState('23');
  const [val2Input, setVal2Input] = useState('500');
  const [recN, setRecN] = useState('4');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [stats, setStats] = useState<WorldStatItem[]>([]);
  const [complexity, setComplexity] = useState({ time: '—', space: '—', op: 'READY' });
  const [mobileTab, setMobileTab] = useState<'controls' | 'quests'>('controls');

  const feedbackRef = useRef(onFeedback);
  feedbackRef.current = onFeedback;

  useEffect(() => {
    const emit: FeedbackCallback = (fb) => {
      if (fb.sound === 'tick') playPointerTick();
      else if (fb.sound === 'swap') playSwapChord();
      else if (fb.sound === 'value') playValueTone(48, 0, 100, 100);
      else if (fb.sound === 'success') playSuccessFanfare();
      else if (fb.sound === 'error') playErrorBuzz();

      if (fb.toast) {
        const id = ++toastIdRef.current;
        setToasts((prev) => [...prev.slice(-2), { id, text: fb.toast!, color: fb.toastColor ?? world.accent }]);
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, 2600);
      }
      feedbackRef.current(world.id, fb);
    };

    const ctrl = createController(world.id, emit);
    controllerRef.current = ctrl;

    const resize = () => {
      const wrap = wrapRef.current;
      const canvas = canvasRef.current;
      if (!wrap || !canvas) return;
      const rect = wrap.getBoundingClientRect();
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(310, Math.min(430, Math.floor(rect.height)));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      const ctx = canvas.getContext('2d');
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
      sizeRef.current = { w, h };
    };

    resize();
    ctrl.init(sizeRef.current.w, sizeRef.current.h);
    setStats(ctrl.getQuickStats());
    setComplexity(ctrl.getComplexity());

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (ro && wrapRef.current) ro.observe(wrapRef.current);

    let raf = 0;
    let last = performance.now();
    let hudTimer = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { w, h } = sizeRef.current;
      ctrl.update(dt, w, h);
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) ctrl.draw(ctx, w, h);
      hudTimer += dt;
      if (hudTimer >= 0.14) {
        hudTimer = 0;
        setStats(ctrl.getQuickStats());
        setComplexity(ctrl.getComplexity());
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
    };
  }, [world.id, world.accent]);

  const act = (action: string, payload?: Record<string, number | string>) => {
    controllerRef.current?.runAction(action, payload);
    if (controllerRef.current) {
      setStats(controllerRef.current.getQuickStats());
      setComplexity(controllerRef.current.getComplexity());
    }
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const wProgress = saveState.missionProgress[world.id] ?? {};
  const wCompleted = new Set(saveState.completedMissions[world.id] ?? []);
  const bossDone = Boolean(saveState.bossDefeated[world.id]);
  const worldScore = saveState.worldScores[world.id] ?? 0;
  const worldOps = saveState.worldOps[world.id] ?? 0;
  const bossCount = wProgress[world.boss.trigger] ?? 0;

  const btnCls = (tone: string) =>
    `px-3.5 py-2 rounded-lg text-xs font-mono font-semibold border transition-all active:scale-95 whitespace-nowrap ${tone}`;

  const renderControls = () => {
    const numVal = Number(valueInput) || 42;
    switch (world.id) {
      case 'array':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <input type="number" value={valueInput} onChange={(e) => setValueInput(e.target.value)} aria-label="Value" className="w-20 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-emerald-400 focus:outline-none" />
            <button type="button" onClick={() => act('insert', { value: numVal })} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>+ Insert</button>
            <button type="button" onClick={() => act('linearSearch', { value: numVal })} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>Linear Search</button>
            <button type="button" onClick={() => act('binarySearch', { value: numVal })} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Binary Search</button>
            <button type="button" onClick={() => act('bubbleSort')} className={btnCls('bg-[#ece6ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#c3b1ff]')}>Sort ↑</button>
            <button type="button" onClick={() => act('delete')} className={btnCls('bg-[#ffe0e0] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff7a7a]')}>Delete</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
      case 'stack':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <input type="number" value={valueInput} onChange={(e) => setValueInput(e.target.value)} aria-label="Value" className="w-20 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-orange-400 focus:outline-none" />
            <button type="button" onClick={() => act('push', { value: numVal })} className={btnCls('bg-[#ffe8d6] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffb37a]')}>Push</button>
            <button type="button" onClick={() => act('pop')} className={btnCls('bg-[#ffe0e0] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff7a7a]')}>Pop</button>
            <button type="button" onClick={() => act('peek')} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Peek Top</button>
            <button type="button" onClick={() => act('clear')} className={btnCls('bg-[#ffe0e0] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff7a7a]')}>Erupt Clear</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
      case 'queue':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <input type="number" value={valueInput} onChange={(e) => setValueInput(e.target.value)} aria-label="Value" className="w-20 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-blue-400 focus:outline-none" />
            <button type="button" onClick={() => act('enqueue', { value: numVal })} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>Enqueue Rear</button>
            <button type="button" onClick={() => act('dequeue')} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Dequeue Front</button>
            <button type="button" onClick={() => act('peek')} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Peek</button>
            <button type="button" onClick={() => act('clear')} className={btnCls('bg-[#ffe0e0] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff7a7a]')}>Clear</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
      case 'sort':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => act('prepareBubble')} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>Bubble</button>
            <button type="button" onClick={() => act('prepareSelection')} className={btnCls('bg-[#ece6ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#c3b1ff]')}>Selection</button>
            <button type="button" onClick={() => act('prepareInsertion')} className={btnCls('bg-[#ffe1ee] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff9ec4]')}>Insertion</button>
            <button type="button" onClick={() => act('prepareQuick')} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Quick Sort</button>
            <button type="button" onClick={() => act('togglePlay')} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d] inline-flex items-center gap-1')}><Play className="w-3.5 h-3.5" /> Play/Pause</button>
            <button type="button" onClick={() => act('faster')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:border-cyan-400')}>Faster ⚡</button>
            <button type="button" onClick={() => act('randomize')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b] inline-flex items-center gap-1')}><RotateCcw className="w-3.5 h-3.5" /> Shuffle</button>
          </div>
        );
      case 'tree':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <input type="number" value={valueInput} onChange={(e) => setValueInput(e.target.value)} aria-label="BST Key" className="w-20 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-purple-400 focus:outline-none" />
            <button type="button" onClick={() => act('insert', { value: numVal })} className={btnCls('bg-[#ece6ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#c3b1ff]')}>+ Insert</button>
            <button type="button" onClick={() => act('search', { value: numVal })} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Search</button>
            <button type="button" onClick={() => act('inorder')} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Inorder</button>
            <button type="button" onClick={() => act('preorder')} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>Preorder</button>
            <button type="button" onClick={() => act('postorder')} className={btnCls('bg-[#ffe1ee] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff9ec4]')}>Postorder</button>
            <button type="button" onClick={() => act('levelorder')} className={btnCls('bg-[#ece6ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#c3b1ff]')}>Level BFS</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
      case 'graph':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => act('bfs')} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>BFS Wave</button>
            <button type="button" onClick={() => act('dfs')} className={btnCls('bg-[#ece6ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#c3b1ff]')}>DFS Dive</button>
            <button type="button" onClick={() => act('dijkstra')} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Dijkstra Path</button>
            <button type="button" onClick={() => act('addNode')} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>+ Add Node</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
      case 'recursion':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <input type="number" min={2} max={8} value={recN} onChange={(e) => setRecN(e.target.value)} aria-label="N" className="w-16 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-pink-400 focus:outline-none" />
            <button type="button" onClick={() => act('fibonacci', { value: Number(recN) || 5 })} className={btnCls('bg-[#ffe1ee] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff9ec4]')}>Fibonacci</button>
            <button type="button" onClick={() => act('factorial', { value: Number(recN) || 5 })} className={btnCls('bg-[#ece6ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#c3b1ff]')}>Factorial</button>
            <button type="button" onClick={() => act('hanoiInit', { value: Number(recN) || 4 })} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>Setup Hanoi</button>
            <button type="button" onClick={() => act('hanoiStep')} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Step Move</button>
            <button type="button" onClick={() => act('hanoiRun')} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Auto-Solve</button>
          </div>
        );
      case 'hash':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <input type="number" value={keyInput} onChange={(e) => setKeyInput(e.target.value)} placeholder="key" aria-label="Hash key" className="w-20 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-emerald-400 focus:outline-none" />
            <input type="number" value={val2Input} onChange={(e) => setVal2Input(e.target.value)} placeholder="val" aria-label="Hash value" className="w-20 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-emerald-400 focus:outline-none" />
            <button type="button" onClick={() => act('insert', { key: Number(keyInput) || 23, value: Number(val2Input) || 500 })} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Insert</button>
            <button type="button" onClick={() => act('search', { key: Number(keyInput) || 23 })} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Search</button>
            <button type="button" onClick={() => act('delete', { key: Number(keyInput) || 23 })} className={btnCls('bg-[#ffe0e0] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff7a7a]')}>Delete</button>
            <button type="button" onClick={() => act('clear')} className={btnCls('bg-[#ffe0e0] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ff7a7a]')}>Clear</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
      case 'heap':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <input type="number" value={valueInput} onChange={(e) => setValueInput(e.target.value)} aria-label="Heap value" className="w-20 px-2.5 py-2 rounded-lg bg-[#fffdf7] border border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] text-center tabular-nums focus:border-orange-400 focus:outline-none" />
            <button type="button" onClick={() => act('insert', { value: numVal })} className={btnCls('bg-[#ffe8d6] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffb37a]')}>+ Push</button>
            <button type="button" onClick={() => act('extract')} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Extract Root</button>
            <button type="button" onClick={() => act('toggleMode')} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>Toggle Min/Max</button>
            <button type="button" onClick={() => act('heapify')} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Floyd Heapify</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
      case 'dp':
        return (
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => act('coin')} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>Coin Change</button>
            <button type="button" onClick={() => act('lcs')} className={btnCls('bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8ecbff]')}>LCS Matrix</button>
            <button type="button" onClick={() => act('knapsack')} className={btnCls('bg-[#ece6ff] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#c3b1ff]')}>0/1 Knapsack</button>
            <button type="button" onClick={() => act('step')} className={btnCls('bg-[#fff4c2] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#ffd84d]')}>Step Cell</button>
            <button type="button" onClick={() => act('togglePlay')} className={btnCls('bg-[#dcf8e5] border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#8fe3a8]')}>Play/Pause</button>
            <button type="button" onClick={() => act('reset')} className={btnCls('bg-white border-[#1f1d2b] text-[#1f1d2b] hover:bg-[#fff4c2] hover:text-[#1f1d2b]')}>Reset</button>
          </div>
        );
    }
  };

  const questsPanel = (
    <aside className="w-full lg:w-[300px] bg-white border-t lg:border-t-0 lg:border-l border-[#1f1d2b] flex flex-col shrink-0 overflow-y-auto">
      <div className="p-4 border-b border-[#1f1d2b] flex items-center justify-between">
        <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#4a4760]">
          <Trophy className="w-3.5 h-3.5 text-[#c2410c]" />
          World Quests
        </div>
        <span className="text-[11px] font-mono text-[#0f8a5f] tabular-nums">
          {wCompleted.size}/{world.missions.length}
        </span>
      </div>

      <div className="p-3.5 space-y-2.5 flex-1">
        {world.missions.map((m) => {
          const cur = Math.min(m.targetCount, wProgress[m.trigger] ?? 0);
          const done = wCompleted.has(m.id);
          const pct = Math.round((cur / m.targetCount) * 100);
          return (
            <div
              key={m.id}
              className={`rounded-xl border p-3 transition-all ${
                done
                  ? 'bg-[#dcf8e5] border-[#1f1d2b]'
                  : 'bg-[#fffdf7] border-[#1f1d2b]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {done ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0f8a5f] shrink-0" />
                    ) : (
                      <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: world.accent }} />
                    )}
                    <span className={`text-xs font-semibold truncate ${done ? 'text-[#0f8a5f]' : 'text-[#1f1d2b]'}`}>
                      {m.name}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#4a4760] mt-1 leading-snug">{m.objective}</p>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-[#fff4c2] border border-[#1f1d2b] text-[10px] font-mono font-bold text-[#c2410c] shrink-0 tabular-nums">
                  +{m.xp}
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 rounded-full bg-[#ece6ff] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: done ? '#10B981' : world.accent }}
                  />
                </div>
                <span className="text-[10px] font-mono text-[#77738c] tabular-nums">
                  {cur}/{m.targetCount}
                </span>
              </div>
            </div>
          );
        })}

        {/* Boss Mission Card */}
        <div
          className={`rounded-xl border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] p-3.5 mt-3 ${
            bossDone ? 'bg-[#fff4c2]' : 'bg-[#ffe0e0]'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#b91c1c]">
              <Crown className="w-3.5 h-3.5 text-[#c2410c]" />
              Boss Encounter
            </span>
            <span className="text-[10px] font-mono font-bold text-[#c2410c] tabular-nums">+{world.boss.xp} XP</span>
          </div>
          <div className="text-xs font-bold text-[#1f1d2b]">{world.boss.name}</div>
          <p className="text-[11px] text-[#4a4760] mt-0.5 leading-snug">{world.boss.objective}</p>
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 rounded-full bg-white border border-[#1f1d2b]/30 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#c2410c] transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((bossCount / world.boss.targetCount) * 100))}%` }}
              />
            </div>
            <span className="text-[10px] font-mono font-bold text-[#c2410c] tabular-nums">
              {bossDone ? 'DONE' : `${Math.min(bossCount, world.boss.targetCount)}/${world.boss.targetCount}`}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#fffdf7]">
      {/* Top World HUD */}
      <div className="px-4 sm:px-5 py-2.5 bg-white border-b border-[#1f1d2b] flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] bg-[#fffdf7] hover:bg-[#fff4c2] border border-[#1f1d2b] text-xs font-mono text-[#4a4760] hover:text-[#1f1d2b] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {backLabel}
          </button>
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-xl leading-none">{world.icon}</span>
            <div className="min-w-0">
              <div className="font-serif text-[20px] leading-tight text-[#1f1d2b] truncate flex items-center gap-2">
                {world.name}
                <span className="hidden sm:inline px-1.5 py-0.5 rounded-[2px] text-[10px] font-mono uppercase tracking-wider border border-[#1f1d2b] text-[#4a4760]">
                  {world.concept}
                </span>
              </div>
              <div className="text-[10px] font-mono text-[#4a4760] tabular-nums">
                Score <b className="text-[#c2410c]">{worldScore}</b> · Ops <b className="text-[#0f8a5f]">{worldOps}</b>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#fffdf7] border border-[#1f1d2b] text-[11px] font-mono tabular-nums">
            <span className="text-[#77738c]">Time</span>
            <span className="text-[#0f8a5f]">{complexity.time}</span>
            <span className="text-white/[0.15]">|</span>
            <span className="text-[#77738c]">Space</span>
            <span className="text-[#8b3fd9]">{complexity.space}</span>
          </div>

          <button
            type="button"
            onClick={() => onOpenStudio(world.studioAlgoId)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#ffd84d] hover:bg-[#ffcf26] text-[#1f1d2b] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[11px] font-mono uppercase tracking-[0.08em] font-semibold transition-colors"
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Studio Code</span>
          </button>
        </div>
      </div>

      {/* Main Content Split */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden min-h-0">
        {/* Left: Live HiDPI Canvas + Action Dock */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          <div ref={wrapRef} className="flex-1 relative p-3 sm:p-4 flex items-center justify-center min-h-[320px]">
            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                const pt = getCanvasPoint(e);
                controllerRef.current?.onPointerDown?.(pt.x, pt.y);
              }}
              onPointerMove={(e) => {
                const pt = getCanvasPoint(e);
                controllerRef.current?.onPointerMove?.(pt.x, pt.y);
              }}
              onPointerUp={() => controllerRef.current?.onPointerUp?.()}
              onPointerLeave={() => controllerRef.current?.onPointerUp?.()}
              className="rounded-[18px] border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] cursor-crosshair block bg-[#fffdf7]"
            />

            {/* Quick Stats Overlay (top-left, crisp light comic badges) */}
            <div className="absolute top-6 left-6 flex flex-wrap items-center gap-1.5 pointer-events-none">
              {stats.map((st) => (
                <div
                  key={st.label}
                  className="px-2.5 py-1 rounded-lg bg-white/95 border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[10px] font-mono tabular-nums inline-flex items-center gap-1.5"
                >
                  <span
                    className="w-2 h-2 rounded-full border border-[#1f1d2b]"
                    style={{ backgroundColor: st.accent ?? '#ffd84d' }}
                  />
                  <span className="text-[#4a4760] font-semibold">{st.label}</span>
                  <span className="font-bold text-[#1f1d2b]">
                    {st.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Subtle Floating Toasts (top-right) */}
            <div className="absolute top-6 right-6 flex flex-col items-end gap-1.5 pointer-events-none max-w-[260px]">
              {toasts.map((t) => (
                <div
                  key={t.id}
                  className="px-3 py-1.5 rounded-lg bg-[#fff4c2] border-2 border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] text-xs font-mono font-bold text-[#1f1d2b] animate-fade-in"
                >
                  {t.text}
                </div>
              ))}
            </div>
          </div>

          {/* Mobile Tab Toggle */}
          <div className="lg:hidden flex border-t border-[#1f1d2b] bg-white text-xs font-mono">
            <button type="button" onClick={() => setMobileTab('controls')} className={`flex-1 py-2 font-semibold ${mobileTab === 'controls' ? 'bg-[#fff4c2] text-[#1f1d2b] border-b-2 border-[#1f1d2b]' : 'text-[#4a4760]'}`}>Controls</button>
            <button type="button" onClick={() => setMobileTab('quests')} className={`flex-1 py-2 font-semibold ${mobileTab === 'quests' ? 'bg-[#fff4c2] text-[#1f1d2b] border-b-2 border-[#1f1d2b]' : 'text-[#4a4760]'}`}>Quests ({wCompleted.size}/{world.missions.length})</button>
          </div>

          {/* Neat Action Control Deck */}
          <div className={`${mobileTab === 'controls' ? 'block' : 'hidden lg:block'} border-t border-[#1f1d2b] bg-white px-4 sm:px-5 py-3 shrink-0`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              {renderControls()}
              <span className="hidden xl:inline-flex items-center gap-1.5 text-[11px] font-mono text-[#77738c]">
                <Sparkles className="w-3 h-3" style={{ color: world.accent }} />
                {complexity.op}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Desktop Quests Panel */}
        <div className="hidden lg:flex">{questsPanel}</div>
        {mobileTab === 'quests' && <div className="lg:hidden max-h-[260px] overflow-y-auto">{questsPanel}</div>}
      </div>
    </div>
  );
};
