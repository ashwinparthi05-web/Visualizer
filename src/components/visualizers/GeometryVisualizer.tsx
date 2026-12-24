import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { getRolePalette } from './visualizerTheme';

export const GeometryVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  onTargetClick,
}) => {
  const { isDark } = useTheme();
  const graph = frame.graphState;
  if (!graph) return null;

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const sweepX = typeof frame.activePointers.sweepX === 'number' ? frame.activePointers.sweepX : null;

  return (
    <div className="w-full h-full flex items-center justify-center p-4 select-none">
      <div
        className={`w-full max-w-4xl p-2 ${
          isDark
            ? 'rounded-[6px] border-[1.5px] border-[#5A87A8] bg-[#0B172A]'
            : 'rounded-[12px] border-2 border-[#1C2129] bg-[#FFFDF8] shadow-[3px_3px_0_#1C2129]'
        }`}
      >
        <svg viewBox="0 0 1000 540" className="w-full h-full max-h-[380px]">
          <defs>
            <pattern id="geo-grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke={isDark ? 'rgba(90,135,168,0.22)' : 'rgba(28,33,41,0.09)'}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1000" height="540" fill="url(#geo-grid)" rx={isDark ? '4' : '8'} />

          {/* Axes */}
          <line x1="50" y1="490" x2="960" y2="490" stroke={isDark ? '#7FD8FF' : '#1C2129'} strokeWidth="1.8" />
          <line x1="50" y1="30" x2="50" y2="490" stroke={isDark ? '#7FD8FF' : '#1C2129'} strokeWidth="1.8" />

          {/* Sweep Line */}
          {sweepX !== null && (
            <line
              x1={sweepX}
              y1={30}
              x2={sweepX}
              y2={490}
              stroke={isDark ? '#7FD8FF' : '#D16A4C'}
              strokeWidth={2.2}
              strokeDasharray="6 4"
              style={{ transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
            />
          )}

          {/* Hull Edges & Segments */}
          {graph.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const stroke = edge.active
              ? isDark
                ? '#F2B84B'
                : '#D16A4C'
              : edge.selected
              ? isDark
                ? '#5CE1C6'
                : '#5B8A8C'
              : isDark
              ? '#5A87A8'
              : '#727780';
            return (
              <line
                key={idx}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={stroke}
                strokeWidth={edge.selected ? 3.2 : edge.active ? 2.6 : 1.8}
                strokeDasharray={isDark && edge.active ? '5 3' : undefined}
                strokeLinecap="round"
                style={{ transition: `all ${durationMs}ms ease` }}
              />
            );
          })}

          {/* Points */}
          {graph.nodes.map((node) => {
            const role = highlightMap.get(node.id);
            const palette = getRolePalette(role, isDark);
            const active = role === 'active' || role === 'pivot' || role === 'error';
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => interactive && onTargetClick?.(node.id)}
                className={interactive ? 'cursor-pointer' : 'cursor-default'}
              >
                {isDark && active && (
                  <circle r={17} fill="none" stroke={palette.stroke} strokeWidth={1} strokeDasharray="3 2" />
                )}
                <circle
                  r={active ? 11 : 8.5}
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth={2}
                  style={{ transition: `all ${durationMs}ms ease` }}
                />
                <text
                  x={14}
                  y={-12}
                  fontSize={12}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                  fill={isDark ? '#EAF4FF' : '#1C2129'}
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
