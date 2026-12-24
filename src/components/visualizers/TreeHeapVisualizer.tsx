import React from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

const TREE_PALETTE: Record<HighlightRole, { fill: string; stroke: string; text: string }> = {
  active: { fill: '#8ecbff', stroke: '#1f1d2b', text: '#1f1d2b' },
  pivot: { fill: '#8ecbff', stroke: '#1f1d2b', text: '#1f1d2b' },
  compare: { fill: '#ffd84d', stroke: '#1f1d2b', text: '#1f1d2b' },
  swap: { fill: '#ff8c8c', stroke: '#1f1d2b', text: '#1f1d2b' },
  sorted: { fill: '#8fe3a8', stroke: '#1f1d2b', text: '#1f1d2b' },
  visited: { fill: '#c3b1ff', stroke: '#1f1d2b', text: '#1f1d2b' },
  frontier: { fill: '#ffb37a', stroke: '#1f1d2b', text: '#1f1d2b' },
  error: { fill: '#ff7a7a', stroke: '#b91c1c', text: '#1f1d2b' },
};

const IDLE_TREE = { fill: '#ffffff', stroke: '#1f1d2b', text: '#1f1d2b' };

export const TreeHeapVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const tree = frame.treeState;
  if (!tree) return null;

  const nodeById = new Map(tree.nodes.map((n) => [n.id, n]));
  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const edges: Array<{ from: (typeof tree.nodes)[0]; to: (typeof tree.nodes)[0] }> = [];
  for (const node of tree.nodes) {
    if (node.leftId && nodeById.has(node.leftId)) {
      edges.push({ from: node, to: nodeById.get(node.leftId)! });
    }
    if (node.rightId && nodeById.has(node.rightId)) {
      edges.push({ from: node, to: nodeById.get(node.rightId)! });
    }
  }

  const hasHeapArray = Array.isArray(tree.heapArray);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between gap-2 px-3 py-2 select-none">
      <div className="w-full flex-1 min-h-[290px] flex items-center justify-center">
        {tree.nodes.length === 0 ? (
          <div className="rounded-xl bg-white border-2 border-dashed border-[#1f1d2b]/35 px-8 py-10 text-center">
            <p className="font-mono text-sm text-[#4a4760]">Empty Tree — step forward to insert the first node</p>
          </div>
        ) : (
          <svg viewBox="0 0 1000 540" className="w-full h-full max-h-[360px] overflow-visible">
            <defs>
              <filter id="tree-comic-shadow" x="-20%" y="-20%" width="150%" height="150%">
                <feDropShadow dx="3" dy="3" stdDeviation="0" floodColor="#1f1d2b" floodOpacity="1" />
              </filter>
            </defs>

            {/* Cubic Bezier Edges */}
            {edges.map(({ from, to }) => {
              const midY = (from.y + to.y) / 2;
              const d = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
              return (
                <path
                  key={`${from.id}-${to.id}`}
                  d={d}
                  fill="none"
                  stroke="#4a4760"
                  strokeWidth={2.5}
                  strokeLinecap="round"
                  style={{ transition: `d ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                />
              );
            })}

            {/* Nodes */}
            {tree.nodes.map((node) => {
              const isError = errorTargetId === node.id;
              const role = isError ? 'error' : highlightMap.get(node.id);
              const palette = role ? TREE_PALETTE[role] : IDLE_TREE;
              const bf = node.balanceFactor;
              const isUnbalanced = bf !== undefined && Math.abs(bf) > 1;

              return (
                <g
                  key={node.id}
                  style={{
                    transform: `translate(${node.x}px, ${node.y}px)`,
                    transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                  onClick={() => interactive && onTargetClick?.(node.id)}
                  className={interactive ? 'cursor-pointer' : 'cursor-default'}
                >
                  <circle
                    r={27}
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth={2.6}
                    filter="url(#tree-comic-shadow)"
                    style={{ transition: `fill ${durationMs}ms ease, stroke ${durationMs}ms ease` }}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={16}
                    fontWeight={700}
                    fontFamily="JetBrains Mono, monospace"
                    fill={palette.text}
                  >
                    {node.value}
                  </text>

                  {/* AVL balance factor pill */}
                  {bf !== undefined && (
                    <g transform="translate(24, -22)">
                      <rect
                        x={-20}
                        y={-10}
                        width={40}
                        height={20}
                        rx={8}
                        fill={isUnbalanced ? '#ffe0e0' : bf === 0 ? '#dcf8e5' : '#ddf0ff'}
                        stroke={isUnbalanced ? '#b91c1c' : '#1f1d2b'}
                        strokeWidth={1.6}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill={isUnbalanced ? '#b91c1c' : '#1f1d2b'}
                      >
                        bf:{bf > 0 ? `+${bf}` : bf}
                      </text>
                    </g>
                  )}

                  {/* Heap 0-based index pill */}
                  {bf === undefined && hasHeapArray && (
                    <g transform="translate(0, 39)">
                      <rect x={-18} y={-9} width={36} height={18} rx={6} fill="#fffdf7" stroke="#1f1d2b" strokeWidth={1.4} />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill="#4a4760"
                      >
                        [{node.id}]
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {/* Synchronized Backing Array for Min-Heap */}
      {hasHeapArray && (
        <div className="w-full max-w-3xl rounded-xl bg-white border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] px-3 py-2.5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-[#2563eb] font-bold">
              Backing Array (0-Indexed)
            </span>
            <span className="text-[10px] font-mono text-[#77738c]">parent = ⌊(i-1)/2⌋ · left = 2i+1 · right = 2i+2</span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(tree.heapArray ?? []).length === 0 ? (
              <span className="text-xs font-mono text-[#77738c]">[ empty ]</span>
            ) : (
              (tree.heapArray ?? []).map((val, idx) => {
                const role = highlightMap.get(String(idx));
                const palette = role ? TREE_PALETTE[role] : IDLE_TREE;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center shrink-0"
                    style={{ transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                  >
                    <div
                      className="w-11 h-10 rounded-lg border-2 flex items-center justify-center font-mono text-sm font-bold tabular-nums shadow-[1.5px_1.5px_0_#1f1d2b]"
                      style={{
                        backgroundColor: palette.fill,
                        borderColor: palette.stroke,
                        color: palette.text,
                      }}
                    >
                      {val}
                    </div>
                    <span className="mt-1 text-[10px] font-mono font-bold text-[#4a4760] tabular-nums">[{idx}]</span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
