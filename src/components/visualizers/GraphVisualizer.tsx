import React from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

const NODE_COLORS: Record<HighlightRole, { fill: string; stroke: string; text: string }> = {
  active: { fill: '#8ecbff', stroke: '#1f1d2b', text: '#1f1d2b' },
  pivot: { fill: '#8ecbff', stroke: '#1f1d2b', text: '#1f1d2b' },
  compare: { fill: '#ffd84d', stroke: '#1f1d2b', text: '#1f1d2b' },
  swap: { fill: '#ff8c8c', stroke: '#1f1d2b', text: '#1f1d2b' },
  sorted: { fill: '#8fe3a8', stroke: '#1f1d2b', text: '#1f1d2b' },
  visited: { fill: '#c3b1ff', stroke: '#1f1d2b', text: '#1f1d2b' },
  frontier: { fill: '#ffb37a', stroke: '#1f1d2b', text: '#1f1d2b' },
  error: { fill: '#ff7a7a', stroke: '#b91c1c', text: '#1f1d2b' },
};

const IDLE_NODE = { fill: '#ffffff', stroke: '#1f1d2b', text: '#1f1d2b' };

export const GraphVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  selectedIds = [],
  errorTargetId = null,
  onTargetClick,
}) => {
  const graph = frame.graphState;
  if (!graph) return null;

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const pointerLabelsByNode = new Map<string, string[]>();
  for (const [k, v] of Object.entries(frame.activePointers)) {
    const key = String(v);
    const list = pointerLabelsByNode.get(key) ?? [];
    list.push(k);
    pointerLabelsByNode.set(key, list);
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-between gap-3 px-2 py-2 select-none">
      <div className="w-full flex-1 min-h-[300px] flex items-center justify-center">
        <svg viewBox="0 0 1000 560" className="w-full h-full max-h-[380px] overflow-visible">
          <defs>
            <filter id="comic-shadow" x="-20%" y="-20%" width="150%" height="150%">
              <feDropShadow dx="3" dy="3" stdDeviation="0" floodColor="#1f1d2b" floodOpacity="1" />
            </filter>
            <marker id="g-arrow-idle" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
            </marker>
            <marker id="g-arrow-active" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#2563eb" />
            </marker>
            <marker id="g-arrow-sel" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#0f8a5f" />
            </marker>
          </defs>

          {/* Edges */}
          {graph.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;

            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const distLen = Math.hypot(dx, dy) || 1;
            const pad = edge.directed ? 32 : 0;
            const x1 = from.x + (dx / distLen) * (edge.directed ? 28 : 0);
            const y1 = from.y + (dy / distLen) * (edge.directed ? 28 : 0);
            const x2 = to.x - (dx / distLen) * pad;
            const y2 = to.y - (dy / distLen) * pad;

            const mx = (from.x + to.x) / 2;
            const my = (from.y + to.y) / 2;
            const stroke = edge.active ? '#2563eb' : edge.selected ? '#0f8a5f' : '#94a3b8';
            const strokeWidth = edge.active ? 4 : edge.selected ? 3.5 : 2.2;
            const edgeText = edge.label ?? (edge.weight !== undefined ? String(edge.weight) : null);

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={stroke}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  markerEnd={
                    edge.directed
                      ? edge.active
                        ? 'url(#g-arrow-active)'
                        : edge.selected
                        ? 'url(#g-arrow-sel)'
                        : 'url(#g-arrow-idle)'
                      : undefined
                  }
                  className={edge.active ? 'animate-edge-pulse' : ''}
                  style={{ transition: `stroke ${durationMs}ms ease, stroke-width ${durationMs}ms ease` }}
                />
                {edgeText !== null && (
                  <g transform={`translate(${mx}, ${my})`}>
                    <rect
                      x={-Math.max(16, edgeText.length * 5 + 8)}
                      y={-12}
                      width={Math.max(32, edgeText.length * 10 + 16)}
                      height={24}
                      rx={8}
                      fill={edge.active ? '#ddf0ff' : edge.selected ? '#dcf8e5' : '#ffffff'}
                      stroke="#1f1d2b"
                      strokeWidth={1.8}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={11}
                      fontWeight={700}
                      fontFamily="JetBrains Mono, monospace"
                      fill="#1f1d2b"
                    >
                      {edgeText}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {graph.nodes.map((node) => {
            const isError = errorTargetId === node.id;
            const isSelected = selectedIds.includes(node.id);
            const role = isError ? 'error' : highlightMap.get(node.id);
            const palette = role ? NODE_COLORS[role] : IDLE_NODE;
            const isActivePop = role === 'active' || role === 'swap' || role === 'compare';
            const isFrontier = role === 'frontier';
            const ptrLabels = pointerLabelsByNode.get(node.id) ?? [];

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => interactive && onTargetClick?.(node.id)}
                className={`${interactive ? 'cursor-pointer' : 'cursor-default'} ${isError ? 'animate-shake-error' : ''}`}
              >
                {/* Pulsing frontier ring */}
                {isFrontier && (
                  <circle
                    r={35}
                    fill="none"
                    stroke="#f97316"
                    strokeWidth={3}
                    className="animate-frontier-ring"
                  />
                )}

                {/* Selection ring */}
                {isSelected && (
                  <circle r={38} fill="none" stroke="#2563eb" strokeWidth={2.5} strokeDasharray="5 4" />
                )}

                {/* Main node circle */}
                <g
                  style={{
                    transform: isActivePop ? 'scale(1.12)' : 'scale(1)',
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                >
                  <circle
                    r={30}
                    fill={palette.fill}
                    stroke={palette.stroke}
                    strokeWidth={2.8}
                    filter="url(#comic-shadow)"
                    style={{ transition: `fill ${durationMs}ms ease, stroke ${durationMs}ms ease` }}
                  />
                  <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={18}
                    fontWeight={700}
                    fontFamily="JetBrains Mono, monospace"
                    fill={palette.text}
                  >
                    {node.label}
                  </text>
                </g>

                {/* Distance badge */}
                {node.dist !== undefined && (
                  <g transform="translate(0, 44)">
                    <rect
                      x={-28}
                      y={-11}
                      width={56}
                      height={22}
                      rx={11}
                      fill={node.dist === '∞' ? '#f4f1fa' : '#ddf0ff'}
                      stroke="#1f1d2b"
                      strokeWidth={1.6}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={11}
                      fontWeight={700}
                      fontFamily="JetBrains Mono, monospace"
                      fill="#1f1d2b"
                    >
                      d:{node.dist}
                    </text>
                  </g>
                )}

                {/* Node status badge (e.g. RB color, SCC low, degree) */}
                {node.badge !== undefined && (
                  <g transform="translate(26, -24)">
                    <rect
                      x={-18}
                      y={-10}
                      width={36}
                      height={20}
                      rx={7}
                      fill="#fff4c2"
                      stroke="#1f1d2b"
                      strokeWidth={1.6}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={10}
                      fontWeight={700}
                      fontFamily="JetBrains Mono, monospace"
                      fill="#1f1d2b"
                    >
                      {node.badge}
                    </text>
                  </g>
                )}

                {/* Pointer label pill */}
                {ptrLabels.length > 0 && (
                  <g transform="translate(0, -45)">
                    <rect x={-34} y={-10} width={68} height={20} rx={6} fill="#ffd84d" stroke="#1f1d2b" strokeWidth={1.6} />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={10}
                      fontWeight={700}
                      fontFamily="JetBrains Mono, monospace"
                      fill="#1f1d2b"
                    >
                      {ptrLabels.join(',')}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Queue / PQ & Visited Strip */}
      <div className="w-full max-w-4xl grid grid-cols-1 sm:grid-cols-2 gap-2.5 px-2 pb-1">
        <div className="rounded-xl bg-white border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] px-3 py-2 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#6d28d9] font-bold shrink-0">
            Frontier / PQ
          </span>
          <div className="flex items-center gap-1.5 min-h-[22px]">
            {(graph.queueOrStack ?? []).length > 0 ? (
              (graph.queueOrStack ?? []).map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className={`px-2 py-0.5 rounded-md text-xs font-mono font-bold tabular-nums border-2 border-[#1f1d2b] text-[#1f1d2b] ${
                    idx === 0 ? 'bg-[#8ecbff]' : 'bg-[#ece6ff]'
                  }`}
                >
                  {item}
                </span>
              ))
            ) : (
              <span className="text-xs font-mono text-[#77738c]">empty</span>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-white border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] px-3 py-2 flex items-center gap-2 overflow-x-auto">
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#0f8a5f] font-bold shrink-0">
            Visited
          </span>
          <div className="flex items-center gap-1.5 min-h-[22px]">
            {(graph.visited ?? []).length > 0 ? (
              (graph.visited ?? []).map((item) => (
                <span
                  key={item}
                  className="px-2 py-0.5 rounded-md text-xs font-mono font-bold bg-[#dcf8e5] text-[#1f1d2b] border-2 border-[#1f1d2b]"
                >
                  {item}
                </span>
              ))
            ) : (
              <span className="text-xs font-mono text-[#77738c]">none yet</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
