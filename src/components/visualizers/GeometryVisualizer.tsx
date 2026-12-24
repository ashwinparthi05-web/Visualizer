import React from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

const POINT_COLOR: Record<HighlightRole, { fill: string; stroke: string }> = {
  active: { fill: '#8ecbff', stroke: '#1f1d2b' },
  pivot: { fill: '#8ecbff', stroke: '#1f1d2b' },
  compare: { fill: '#ffd84d', stroke: '#1f1d2b' },
  swap: { fill: '#ff8c8c', stroke: '#1f1d2b' },
  sorted: { fill: '#8fe3a8', stroke: '#1f1d2b' },
  visited: { fill: '#c3b1ff', stroke: '#1f1d2b' },
  frontier: { fill: '#ffb37a', stroke: '#1f1d2b' },
  error: { fill: '#ff7a7a', stroke: '#b91c1c' },
};

export const GeometryVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  onTargetClick,
}) => {
  const graph = frame.graphState;
  if (!graph) return null;

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const sweepX =
    typeof frame.activePointers.sweepX === 'number' ? frame.activePointers.sweepX : null;

  return (
    <div className="w-full h-full flex items-center justify-center p-4 select-none">
      <div className="w-full max-w-4xl rounded-xl border-2 border-[#1f1d2b] bg-white shadow-[3px_3px_0_#1f1d2b] p-2">
        <svg viewBox="0 0 1000 540" className="w-full h-full max-h-[380px]">
          <defs>
            <pattern id="geo-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(31,29,43,0.08)" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1000" height="540" fill="url(#geo-grid)" rx="8" />

          {/* Axes */}
          <line x1="50" y1="490" x2="960" y2="490" stroke="#4a4760" strokeWidth="2" />
          <line x1="50" y1="30" x2="50" y2="490" stroke="#4a4760" strokeWidth="2" />

          {/* Optional Sweep Line */}
          {sweepX !== null && (
            <line
              x1={sweepX}
              y1={30}
              x2={sweepX}
              y2={490}
              stroke="#2563eb"
              strokeWidth={2.5}
              strokeDasharray="6 4"
              style={{ transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
            />
          )}

          {/* Hull Edges & Segments */}
          {graph.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const stroke = edge.active ? '#d97706' : edge.selected ? '#0f8a5f' : '#94a3b8';
            return (
              <line
                key={idx}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={stroke}
                strokeWidth={edge.selected ? 3.5 : edge.active ? 3 : 2}
                strokeLinecap="round"
                style={{ transition: `all ${durationMs}ms ease` }}
              />
            );
          })}

          {/* Points */}
          {graph.nodes.map((node) => {
            const role = highlightMap.get(node.id);
            const palette = role ? POINT_COLOR[role] : { fill: '#ece6ff', stroke: '#1f1d2b' };
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => interactive && onTargetClick?.(node.id)}
                className={interactive ? 'cursor-pointer' : 'cursor-default'}
              >
                <circle
                  r={role === 'active' || role === 'pivot' || role === 'error' ? 12 : 9}
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth={2.5}
                  style={{ transition: `all ${durationMs}ms ease` }}
                />
                <text
                  x={14}
                  y={-12}
                  fontSize={12}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                  fill="#1f1d2b"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};
