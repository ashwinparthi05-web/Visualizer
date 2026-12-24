import React, { useId } from 'react';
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
  const uid = useId().replace(/:/g, '');
  const graph = frame.graphState;
  if (!graph) return null;

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const sweepX = typeof frame.activePointers.sweepX === 'number' ? frame.activePointers.sweepX : null;
  const closedHull = frame.activePointers.closedHull === 1;
  const gridId = `geo-grid-${uid}`;

  // When closedHull is set, reconstruct the closed polygon fill from the selected edge cycle
  let hullPointsAttr = '';
  if (closedHull && graph.edges.length >= 3) {
    const ordered: string[] = [];
    const nextMap = new Map<string, string>();
    for (const e of graph.edges) {
      if (e.selected) nextMap.set(e.from, e.to);
    }
    const startId = graph.edges.find((e) => e.selected)?.from;
    if (startId) {
      let cur: string | undefined = startId;
      for (let i = 0; i < nextMap.size && cur; i++) {
        ordered.push(cur);
        cur = nextMap.get(cur);
        if (cur === startId) break;
      }
      hullPointsAttr = ordered
        .map((id) => nodeMap.get(id))
        .filter((n): n is NonNullable<typeof n> => Boolean(n))
        .map((n) => `${n.x},${n.y}`)
        .join(' ');
    }
  }

  const xTicks = [100, 200, 300, 400, 500, 600, 700, 800, 900];
  const yTicks = [100, 200, 300, 400];

  return (
    <div className="w-full h-full flex items-center justify-center p-4 select-none">
      <div
        className={`w-full max-w-4xl p-2 ${
          isDark
            ? 'rounded-[6px] border-[1.5px] border-[#5A87A8] bg-[#0B172A]'
            : 'rounded-[12px] border-2 border-[#1C2129] bg-[#FFFDF8] shadow-[3px_3px_0_#1C2129]'
        }`}
      >
        <svg viewBox="0 0 1000 540" className="w-full h-full max-h-[380px] overflow-visible">
          <defs>
            <pattern id={gridId} width="50" height="50" patternUnits="userSpaceOnUse">
              <path
                d="M 50 0 L 0 0 0 50"
                fill="none"
                stroke={isDark ? 'rgba(90,135,168,0.22)' : 'rgba(28,33,41,0.09)'}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1000" height="540" fill={`url(#${gridId})`} rx={isDark ? '4' : '8'} />

          {/* Axes + subtle coordinate ticks */}
          <line x1="50" y1="490" x2="960" y2="490" stroke={isDark ? '#7FD8FF' : '#1C2129'} strokeWidth="1.8" />
          <line x1="50" y1="30" x2="50" y2="490" stroke={isDark ? '#7FD8FF' : '#1C2129'} strokeWidth="1.8" />
          {xTicks.map((tx) => (
            <g key={`xt-${tx}`} opacity="0.6">
              <line x1={tx} y1="486" x2={tx} y2="494" stroke={isDark ? '#7FD8FF' : '#1C2129'} strokeWidth="1.1" />
              <text
                x={tx}
                y="510"
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill={isDark ? '#9FB9D3' : '#52565C'}
              >
                {tx}
              </text>
            </g>
          ))}
          {yTicks.map((ty) => (
            <g key={`yt-${ty}`} opacity="0.6">
              <line x1="46" y1={ty} x2="54" y2={ty} stroke={isDark ? '#7FD8FF' : '#1C2129'} strokeWidth="1.1" />
              <text
                x="40"
                y={ty + 3}
                textAnchor="end"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fill={isDark ? '#9FB9D3' : '#52565C'}
              >
                {ty}
              </text>
            </g>
          ))}

          {/* Shaded Convex Hull Interior Polygon */}
          {hullPointsAttr && (
            <polygon
              points={hullPointsAttr}
              fill={isDark ? 'rgba(92, 225, 198, 0.14)' : 'rgba(91, 138, 140, 0.16)'}
              stroke="none"
            />
          )}

          {/* Sweep Line with x-coordinate pill badge */}
          {sweepX !== null && (
            <g style={{ transform: `translateX(${sweepX}px)`, transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}>
              <line
                x1={0}
                y1={28}
                x2={0}
                y2={490}
                stroke={isDark ? '#7FD8FF' : '#D16A4C'}
                strokeWidth={2.2}
                strokeDasharray="6 4"
              />
              <rect
                x={-28}
                y={8}
                width={56}
                height={18}
                rx={isDark ? 3 : 6}
                fill={isDark ? '#0B172A' : '#F7E5BC'}
                stroke={isDark ? '#7FD8FF' : '#D16A4C'}
                strokeWidth={1.3}
              />
              <text
                x={0}
                y={17}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="10"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
                fill={isDark ? '#7FD8FF' : '#1C2129'}
              >
                x={Math.round(sweepX)}
              </text>
            </g>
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
                strokeWidth={edge.selected ? 3.2 : edge.active ? 2.8 : 1.9}
                strokeDasharray={isDark && edge.active ? '6 3' : undefined}
                strokeLinecap="round"
                style={{ transition: `all ${durationMs}ms ease` }}
              />
            );
          })}

          {/* Points & Hit Markers (right-edge labels flip left so nothing ever clips) */}
          {graph.nodes.map((node) => {
            const role = highlightMap.get(node.id);
            const palette = getRolePalette(role, isDark);
            const active = role === 'active' || role === 'pivot' || role === 'error';
            const isHit = node.id.startsWith('X');
            const flipLeft = node.x > 820;
            const flipDown = node.y < 70;
            const labelX = flipLeft ? -14 : 14;
            const labelY = flipDown ? 20 : -13;
            const anchor = flipLeft ? 'end' : 'start';

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => interactive && onTargetClick?.(node.id)}
                className={interactive ? 'cursor-pointer' : 'cursor-default'}
              >
                {isDark && active && (
                  <circle r={isHit ? 19 : 17} fill="none" stroke={palette.stroke} strokeWidth={1.2} strokeDasharray="3 2" />
                )}
                <circle
                  r={active ? (isHit ? 11 : 10.5) : 8.5}
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth={2}
                  style={{ transition: `all ${durationMs}ms ease` }}
                />
                {isHit && (
                  <path d="M-4,-4 L4,4 M4,-4 L-4,4" stroke={palette.text} strokeWidth={2} strokeLinecap="round" />
                )}
                <text
                  x={labelX}
                  y={labelY}
                  textAnchor={anchor}
                  fontSize={12}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                  fill={isHit ? (isDark ? '#F2B84B' : '#C93B2B') : isDark ? '#EAF4FF' : '#1C2129'}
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
