import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { VisualizerSvgDefs, getEdgeStroke, getRolePalette } from './visualizerTheme';

export const GraphVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  selectedIds = [],
  errorTargetId = null,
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

  const pointerLabelsByNode = new Map<string, string[]>();
  for (const [k, v] of Object.entries(frame.activePointers)) {
    const key = String(v);
    const list = pointerLabelsByNode.get(key) ?? [];
    list.push(k);
    pointerLabelsByNode.set(key, list);
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-between gap-3 px-2 py-2 select-none">
      <div className="w-full flex-1 min-h-[295px] flex items-center justify-center">
        <svg viewBox="0 0 1000 560" className="w-full h-full max-h-[380px] overflow-visible">
          <VisualizerSvgDefs prefix="g" isDark={isDark} />

          {/* Edges */}
          {(() => {
            const hasDirectedAnswer = graph.edges.some((e) => e.selected && e.directed && !e.active);
            return graph.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;

              const dx = to.x - from.x;
              const dy = to.y - from.y;
              const distLen = Math.hypot(dx, dy) || 1;
              const pad = edge.directed ? 36 : 0;
              const x1 = from.x + (dx / distLen) * (edge.directed ? 31 : 0);
              const y1 = from.y + (dy / distLen) * (edge.directed ? 31 : 0);
              const x2 = to.x - (dx / distLen) * pad;
              const y2 = to.y - (dy / distLen) * pad;

              const mx = (from.x + to.x) / 2;
              const my = (from.y + to.y) / 2;
              const { stroke, marker } = getEdgeStroke(edge, isDark);
              const isAnswerEdge = Boolean(edge.selected && edge.directed && !edge.active);
              const isDimmed = hasDirectedAnswer && !edge.selected && !edge.active;
              const strokeWidth = isAnswerEdge ? 4.5 : edge.active ? 3.5 : edge.selected ? 3.2 : 2;
              const edgeText = edge.label ?? (edge.weight !== undefined ? String(edge.weight) : null);

              return (
                <g key={`${edge.from}-${edge.to}-${idx}`} opacity={isDimmed ? 0.34 : 1}>
                  {isDark && isAnswerEdge && (
                    <line
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={stroke}
                      strokeWidth={11}
                      strokeOpacity={0.24}
                      strokeLinecap="round"
                    />
                  )}
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={stroke}
                    strokeWidth={strokeWidth}
                    strokeDasharray={isDark && !edge.selected ? '6 4' : undefined}
                    strokeLinecap="round"
                    markerEnd={edge.directed ? `url(#g-arrow-${marker})` : undefined}
                    className={edge.active ? 'animate-edge-pulse' : ''}
                    style={{ transition: `stroke ${durationMs}ms ease, stroke-width ${durationMs}ms ease, opacity ${durationMs}ms ease` }}
                  />
                  {edgeText !== null && (
                    <g transform={`translate(${mx}, ${my})`}>
                      <rect
                        x={-Math.max(16, edgeText.length * 5 + 8)}
                        y={-12}
                        width={Math.max(32, edgeText.length * 10 + 16)}
                        height={24}
                        rx={isDark ? 4 : 8}
                        fill={
                          isDark
                            ? edge.active
                              ? '#133154'
                              : edge.selected
                              ? '#133B3B'
                              : '#0E1F38'
                            : edge.active
                            ? '#F2D2C6'
                            : edge.selected
                            ? '#D3E3E3'
                            : '#FFFDF8'
                        }
                        stroke={stroke}
                        strokeWidth={isAnswerEdge ? 2.2 : 1.6}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={11}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill={isDark ? '#EAF4FF' : '#1C2129'}
                      >
                        {edgeText}
                      </text>
                    </g>
                  )}
                </g>
              );
            });
          })()}

          {/* Nodes */}
          {graph.nodes.map((node) => {
            const isError = errorTargetId === node.id;
            const isSelected = selectedIds.includes(node.id);
            const role = isError ? 'error' : highlightMap.get(node.id);
            const palette = getRolePalette(role, isDark);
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
                {isFrontier && (
                  <circle
                    r={37}
                    fill="none"
                    stroke={isDark ? '#7FD8FF' : '#D16A4C'}
                    strokeWidth={2.5}
                    strokeDasharray="5 3"
                    className="animate-frontier-ring"
                  />
                )}

                {isSelected && (
                  <circle
                    r={41}
                    fill="none"
                    stroke={isDark ? '#7FD8FF' : '#5B8A8C'}
                    strokeWidth={2.2}
                    strokeDasharray="5 4"
                  />
                )}

                <g
                  style={{
                    transform: isActivePop ? 'scale(1.1)' : 'scale(1)',
                    transformBox: 'fill-box',
                    transformOrigin: 'center',
                    transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                >
                  {isDark ? (
                    <>
                      {isActivePop && (
                        <>
                          <line x1={-46} y1={0} x2={-35} y2={0} stroke={palette.stroke} strokeWidth={1.2} />
                          <line x1={35} y1={0} x2={46} y2={0} stroke={palette.stroke} strokeWidth={1.2} />
                          <line x1={0} y1={-46} x2={0} y2={-35} stroke={palette.stroke} strokeWidth={1.2} />
                          <line x1={0} y1={35} x2={0} y2={46} stroke={palette.stroke} strokeWidth={1.2} />
                        </>
                      )}
                      <circle
                        r={32}
                        fill={`url(#g-hatch-${palette.hatchPatternKey === 'none' ? 'blue' : palette.hatchPatternKey})`}
                        stroke={palette.stroke}
                        strokeWidth={isActivePop ? 2.2 : 1.7}
                        filter={isActivePop ? 'url(#g-cyan-glow)' : undefined}
                      />
                      <circle r={26} fill={palette.fill} stroke={palette.stroke} strokeWidth={1.1} strokeOpacity={0.75} />
                    </>
                  ) : (
                    <circle
                      r={30}
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth={2.4}
                      filter="url(#g-shadow)"
                      style={{ transition: `fill ${durationMs}ms ease, stroke ${durationMs}ms ease` }}
                    />
                  )}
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

                {node.dist !== undefined && (
                  <g transform="translate(0, 45)">
                    <rect
                      x={-28}
                      y={-11}
                      width={56}
                      height={22}
                      rx={isDark ? 4 : 10}
                      fill={
                        isDark
                          ? node.dist === '∞'
                            ? '#0E1F38'
                            : '#133154'
                          : node.dist === '∞'
                          ? '#EFE8D9'
                          : '#F7E5BC'
                      }
                      stroke={isDark ? '#5A87A8' : '#1C2129'}
                      strokeWidth={1.4}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={11}
                      fontWeight={700}
                      fontFamily="JetBrains Mono, monospace"
                      fill={isDark ? '#EAF4FF' : '#1C2129'}
                    >
                      d:{node.dist}
                    </text>
                  </g>
                )}

                {node.badge !== undefined && (
                  <g transform="translate(27, -25)">
                    <rect
                      x={-18}
                      y={-10}
                      width={36}
                      height={20}
                      rx={isDark ? 3 : 6}
                      fill={isDark ? '#2B2414' : '#F7E5BC'}
                      stroke={isDark ? '#F2B84B' : '#1C2129'}
                      strokeWidth={1.4}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={10}
                      fontWeight={700}
                      fontFamily="JetBrains Mono, monospace"
                      fill={isDark ? '#F2B84B' : '#1C2129'}
                    >
                      {node.badge}
                    </text>
                  </g>
                )}

                {ptrLabels.length > 0 && (
                  <g transform="translate(0, -47)">
                    <rect
                      x={-34}
                      y={-10}
                      width={68}
                      height={20}
                      rx={isDark ? 3 : 6}
                      fill={isDark ? '#0E1F38' : '#E6A832'}
                      stroke={isDark ? '#7FD8FF' : '#1C2129'}
                      strokeWidth={1.5}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={10}
                      fontWeight={700}
                      fontFamily="JetBrains Mono, monospace"
                      fill={isDark ? '#7FD8FF' : '#1C2129'}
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
        <div
          className={`px-3 py-2 flex items-center gap-2 overflow-x-auto ${
            isDark
              ? 'rounded-[5px] bg-[#0E1F38] border border-[#5A87A8]'
              : 'rounded-[10px] bg-[#FFFDF8] border-2 border-[#1C2129] shadow-[2px_2px_0_#1C2129]'
          }`}
        >
          <span
            className={`text-[10px] font-mono uppercase tracking-wider font-bold shrink-0 ${
              isDark ? 'text-[#7FD8FF]' : 'text-[#D16A4C]'
            }`}
          >
            Frontier / PQ
          </span>
          <div className="flex items-center gap-1.5 min-h-[22px]">
            {(graph.queueOrStack ?? []).length > 0 ? (
              (graph.queueOrStack ?? []).map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className={`px-2 py-0.5 text-xs font-mono font-bold tabular-nums ${
                    isDark
                      ? idx === 0
                        ? 'rounded-[3px] bg-[#133154] border border-[#7FD8FF] text-[#7FD8FF]'
                        : 'rounded-[3px] bg-[#102442] border border-[#5A87A8] text-[#EAF4FF]'
                      : idx === 0
                      ? 'rounded-[6px] bg-[#E6A832] border-[1.5px] border-[#1C2129] text-[#1C2129]'
                      : 'rounded-[6px] bg-[#EFE8D9] border-[1.5px] border-[#1C2129] text-[#1C2129]'
                  }`}
                >
                  {item}
                </span>
              ))
            ) : (
              <span className={`text-xs font-mono ${isDark ? 'text-[#6C89A8]' : 'text-[#727780]'}`}>empty</span>
            )}
          </div>
        </div>

        <div
          className={`px-3 py-2 flex items-center gap-2 overflow-x-auto ${
            isDark
              ? 'rounded-[5px] bg-[#0E1F38] border border-[#5A87A8]'
              : 'rounded-[10px] bg-[#FFFDF8] border-2 border-[#1C2129] shadow-[2px_2px_0_#1C2129]'
          }`}
        >
          <span
            className={`text-[10px] font-mono uppercase tracking-wider font-bold shrink-0 ${
              isDark ? 'text-[#5CE1C6]' : 'text-[#5B8A8C]'
            }`}
          >
            Visited
          </span>
          <div className="flex items-center gap-1.5 min-h-[22px]">
            {(graph.visited ?? []).length > 0 ? (
              (graph.visited ?? []).map((item) => (
                <span
                  key={item}
                  className={`px-2 py-0.5 text-xs font-mono font-bold ${
                    isDark
                      ? 'rounded-[3px] bg-[#133B3B] border border-[#5CE1C6] text-[#5CE1C6]'
                      : 'rounded-[6px] bg-[#D3E3E3] border-[1.5px] border-[#1C2129] text-[#1C2129]'
                  }`}
                >
                  {item}
                </span>
              ))
            ) : (
              <span className={`text-xs font-mono ${isDark ? 'text-[#6C89A8]' : 'text-[#727780]'}`}>none yet</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
