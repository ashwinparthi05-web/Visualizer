import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

type TraversalMode = 'preorder' | 'inorder' | 'postorder';

interface TreeNodePos {
  val: number;
  x: number;
  y: number;
}

const BST_NODES: Record<number, TreeNodePos> = {
  8: { val: 8, x: 250, y: 42 },
  3: { val: 3, x: 120, y: 112 },
  10: { val: 10, x: 300, y: 112 },
  1: { val: 1, x: 64, y: 186 },
  6: { val: 6, x: 190, y: 186 },
  14: { val: 14, x: 360, y: 186 },
  4: { val: 4, x: 142, y: 258 },
  7: { val: 7, x: 236, y: 258 },
  13: { val: 13, x: 320, y: 258 },
};

const BST_EDGES: Array<[number, number]> = [
  [8, 3],
  [8, 10],
  [3, 1],
  [3, 6],
  [6, 4],
  [6, 7],
  [10, 14],
  [14, 13],
];

const TRAVERSAL_META: Record<
  TraversalMode,
  { title: string; rule: string; order: number[]; captions: string[] }
> = {
  preorder: {
    title: 'Pre-order',
    rule: 'NODE — LEFT — RIGHT',
    order: [8, 3, 1, 6, 4, 7, 10, 14, 13],
    captions: [
      'Record the node first.',
      'Recurse into the left subtree (3).',
      'Visit leaf 1 on the far left.',
      'Backtrack, step right to 6.',
      'Visit left child 4.',
      'Visit right child 7.',
      'Left side done — visit 10.',
      'Descend right to 14.',
      'Finish at leaf 13.',
    ],
  },
  inorder: {
    title: 'In-order',
    rule: 'LEFT — NODE — RIGHT',
    order: [1, 3, 4, 6, 7, 8, 10, 13, 14],
    captions: [
      'Dive left until 1 has no left child.',
      'Record parent 3 (sorted order!).',
      'Dive left of 6 to record 4.',
      'Now record 6.',
      'Record right child 7.',
      'Record root 8 right in the middle.',
      'Record 10 (no left child).',
      'Dive left of 14 to record 13.',
      'Finish with the max node 14.',
    ],
  },
  postorder: {
    title: 'Post-order',
    rule: 'LEFT — RIGHT — NODE',
    order: [1, 4, 7, 6, 3, 13, 14, 10, 8],
    captions: [
      'Start at deepest left leaf 1.',
      'Next leaf: 4 (under 6).',
      'Right sibling leaf: 7.',
      'Both children done — record 6.',
      'Both children done — record 3.',
      'Dive right side to leaf 13.',
      'Child done — record 14.',
      'Child done — record 10.',
      'Record root 8 last (great for delete!).',
    ],
  },
};

const MODES: TraversalMode[] = ['preorder', 'inorder', 'postorder'];

export const TreeTraversalHeroCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [mode, setMode] = useState<TraversalMode>('preorder');
  const [step, setStep] = useState<number>(2);
  const [playing, setPlaying] = useState<boolean>(true);

  const info = TRAVERSAL_META[mode];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStep((prev) => (prev + 1 >= info.order.length ? 0 : prev + 1));
    }, 1050);
    return () => window.clearInterval(timer);
  }, [playing, info.order.length, mode]);

  const visitedSet = new Set(info.order.slice(0, step));
  const activeNode = info.order[step];

  const handleModeChange = (next: TraversalMode) => {
    setMode(next);
    setStep(0);
    setPlaying(true);
  };

  return (
    <div
      className={`card overflow-hidden bg-[#fffdf7] text-[#1f1d2b] p-5 sm:p-6 flex flex-col justify-between gap-4 ${className}`}
    >
      {/* Top Bar */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-mono font-bold uppercase tracking-[0.18em] text-[#0f8a5f]">
            Tree Traversals
          </div>
          <h3 className="text-2xl font-bold text-[#1f1d2b] tracking-tight mt-0.5 leading-none">
            {info.title}
          </h3>
          <div className="text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#4a4760] mt-1.5">
            {info.rule}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModeChange(m)}
              title={TRAVERSAL_META[m].title}
              aria-label={`Switch to ${TRAVERSAL_META[m].title}`}
              className={`h-2 rounded-full border border-[#1f1d2b] transition-all ${
                mode === m ? 'w-6 bg-[#ffd84d]' : 'w-3 bg-[#ece6ff] hover:bg-[#d7ccff]'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Mode Quick Tabs */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1 rounded-xl bg-[#f4f1fa] border-2 border-[#1f1d2b] p-0.5">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => handleModeChange(m)}
              className={`px-2.5 py-1 rounded-[8px] text-[10px] font-mono font-bold transition-colors ${
                mode === m
                  ? 'bg-[#ffd84d] text-[#1f1d2b] border border-[#1f1d2b]'
                  : 'text-[#4a4760] hover:text-[#1f1d2b]'
              }`}
            >
              {TRAVERSAL_META[m].title}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause traversal' : 'Play traversal'}
            className="btn btn-sm bg-white p-1.5"
          >
            {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(0);
              setPlaying(true);
            }}
            aria-label="Restart traversal"
            className="btn btn-sm bg-white p-1.5"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Interactive BST SVG */}
      <div className="rounded-xl bg-white border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] p-2">
        <svg viewBox="0 0 420 290" className="w-full h-[215px] sm:h-[238px] select-none">
          {BST_EDGES.map(([u, v]) => {
            const nu = BST_NODES[u];
            const nv = BST_NODES[v];
            const active =
              (visitedSet.has(u) && (visitedSet.has(v) || v === activeNode)) ||
              (u === activeNode && visitedSet.has(v));
            return (
              <line
                key={`${u}-${v}`}
                x1={nu.x}
                y1={nu.y}
                x2={nv.x}
                y2={nv.y}
                stroke={active ? '#0f8a5f' : '#cbd5e1'}
                strokeWidth={active ? 3 : 2}
                className="transition-all duration-500"
              />
            );
          })}

          {Object.values(BST_NODES).map((node) => {
            const isActive = node.val === activeNode;
            const isVisited = visitedSet.has(node.val);
            return (
              <g
                key={node.val}
                className="cursor-pointer"
                onClick={() => {
                  const idx = info.order.indexOf(node.val);
                  if (idx >= 0) {
                    setStep(idx);
                    setPlaying(false);
                  }
                }}
              >
                {isActive && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={25}
                    fill="#fff4c2"
                    stroke="#1f1d2b"
                    strokeWidth={1.6}
                    strokeDasharray="4 3"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={18}
                  fill={isVisited ? '#8fe3a8' : isActive ? '#ffd84d' : '#ffffff'}
                  stroke="#1f1d2b"
                  strokeWidth={isActive ? 2.8 : 2}
                  className="transition-all duration-300"
                />
                <text
                  x={node.x}
                  y={node.y + 4}
                  textAnchor="middle"
                  className="font-mono text-[12px] font-bold"
                  fill="#1f1d2b"
                >
                  {node.val}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Sequence Strip */}
      <div className="pt-3 border-t-2 border-dashed border-[#d5cfe8] space-y-2">
        <div className="text-[10px] font-mono font-bold uppercase tracking-[0.16em] text-[#77738c]">
          {info.title} Sequence
        </div>
        <div className="flex items-center gap-2 sm:gap-3 font-mono text-sm">
          {info.order.map((val, idx) => {
            const seen = idx < step;
            const cur = idx === step;
            return (
              <span
                key={`${mode}-${val}`}
                className={`min-w-[20px] text-center transition-all tabular-nums ${
                  cur
                    ? 'text-[#0f8a5f] font-bold border-b-2 border-[#0f8a5f] pb-0.5'
                    : seen
                    ? 'text-[#1f1d2b] font-bold'
                    : 'text-[#b6afc9]'
                }`}
              >
                {seen || cur ? val : '·'}
              </span>
            );
          })}
        </div>
        <p className="text-xs italic text-[#4a4760]">{info.captions[step]}</p>
      </div>
    </div>
  );
};
