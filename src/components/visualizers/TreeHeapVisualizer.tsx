import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { VisualizerSvgDefs, getRolePalette } from './visualizerTheme';

export const TreeHeapVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const { isDark } = useTheme();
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
      <div className="w-full flex-1 min-h-[285px] flex items-center justify-center">
        {tree.nodes.length === 0 ? (
          <div
            className={`px-8 py-10 text-center ${
              isDark
                ? 'rounded-[6px] bg-[#0E1F38] border border-dashed border-[#5A87A8]'
                : 'rounded-[12px] bg-[#FFFDF8] border-2 border-dashed border-[#1C2129]/45'
            }`}
          >
            <p className={`font-mono text-sm ${isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'}`}>
              Empty Tree — step forward to insert the first node
            </p>
          </div>
        ) : (
          <svg viewBox="0 0 1000 540" className="w-full h-full max-h-[360px] overflow-visible">
            <VisualizerSvgDefs prefix="tree" isDark={isDark} />

            {/* Cubic Bezier Edges */}
            {edges.map(({ from, to }) => {
              const midY = (from.y + to.y) / 2;
              const d = `M ${from.x} ${from.y} C ${from.x} ${midY}, ${to.x} ${midY}, ${to.x} ${to.y}`;
              const activeEdge = highlightMap.has(from.id) && highlightMap.has(to.id);
              return (
                <path
                  key={`${from.id}-${to.id}`}
                  d={d}
                  fill="none"
                  stroke={isDark ? (activeEdge ? '#7FD8FF' : '#5A87A8') : '#1C2129'}
                  strokeWidth={activeEdge ? 2.6 : 2.1}
                  strokeDasharray={isDark && activeEdge ? '6 4' : undefined}
                  strokeLinecap="round"
                  style={{ transition: `d ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                />
              );
            })}

            {/* Nodes */}
            {tree.nodes.map((node) => {
              const isError = errorTargetId === node.id;
              const role = isError ? 'error' : highlightMap.get(node.id);
              const palette = getRolePalette(role, isDark);
              const bf = node.balanceFactor;
              const isUnbalanced = bf !== undefined && Math.abs(bf) > 1;
              const isFocused = role === 'active' || role === 'pivot' || role === 'compare' || role === 'swap';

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
                  {isDark ? (
                    <>
                      {isFocused && (
                        <circle
                          r={36}
                          fill="none"
                          stroke={palette.stroke}
                          strokeWidth={1}
                          strokeDasharray="3 3"
                          opacity={0.75}
                        />
                      )}
                      <circle
                        r={29}
                        fill={`url(#tree-hatch-${palette.hatchPatternKey === 'none' ? 'blue' : palette.hatchPatternKey})`}
                        stroke={palette.stroke}
                        strokeWidth={isFocused ? 2.2 : 1.7}
                        filter={isFocused ? 'url(#tree-cyan-glow)' : undefined}
                      />
                      <circle r={23} fill={palette.fill} stroke={palette.stroke} strokeWidth={1.1} strokeOpacity={0.75} />
                    </>
                  ) : (
                    <circle
                      r={27}
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth={2.2}
                      filter="url(#tree-shadow)"
                      style={{ transition: `fill ${durationMs}ms ease, stroke ${durationMs}ms ease` }}
                    />
                  )}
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
                    <g transform="translate(26, -24)">
                      <rect
                        x={-21}
                        y={-10}
                        width={42}
                        height={20}
                        rx={isDark ? 3 : 7}
                        fill={
                          isDark
                            ? isUnbalanced
                              ? '#451D24'
                              : bf === 0
                              ? '#133B3B'
                              : '#102442'
                            : isUnbalanced
                            ? '#F6CFC7'
                            : bf === 0
                            ? '#D3E3E3'
                            : '#F7E5BC'
                        }
                        stroke={isUnbalanced ? (isDark ? '#FF6B6B' : '#7A1C12') : isDark ? '#5A87A8' : '#1C2129'}
                        strokeWidth={1.4}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill={isUnbalanced ? (isDark ? '#FF9494' : '#7A1C12') : isDark ? '#EAF4FF' : '#1C2129'}
                      >
                        bf:{bf > 0 ? `+${bf}` : bf}
                      </text>
                    </g>
                  )}

                  {/* Heap 0-based index pill */}
                  {bf === undefined && hasHeapArray && (
                    <g transform="translate(0, 41)">
                      <rect
                        x={-18}
                        y={-9}
                        width={36}
                        height={18}
                        rx={isDark ? 3 : 6}
                        fill={isDark ? '#0E1F38' : '#FFFDF8'}
                        stroke={isDark ? '#5A87A8' : '#1C2129'}
                        strokeWidth={1.3}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill={isDark ? '#9FB9D3' : '#434A54'}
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
        <div
          className={`w-full max-w-3xl px-3 py-2.5 ${
            isDark
              ? 'rounded-[5px] bg-[#0E1F38] border border-[#5A87A8]'
              : 'rounded-[11px] bg-[#FFFDF8] border-2 border-[#1C2129] shadow-[2px_2px_0_#1C2129]'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span
              className={`text-[10px] font-mono uppercase tracking-wider font-bold ${
                isDark ? 'text-[#7FD8FF]' : 'text-[#5B8A8C]'
              }`}
            >
              Backing Array (0-Indexed)
            </span>
            <span className={`text-[10px] font-mono ${isDark ? 'text-[#6C89A8]' : 'text-[#727780]'}`}>
              parent = ⌊(i-1)/2⌋ · left = 2i+1 · right = 2i+2
            </span>
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(tree.heapArray ?? []).length === 0 ? (
              <span className={`text-xs font-mono ${isDark ? 'text-[#6C89A8]' : 'text-[#727780]'}`}>[ empty ]</span>
            ) : (
              (tree.heapArray ?? []).map((val, idx) => {
                const role = highlightMap.get(String(idx));
                const palette = getRolePalette(role, isDark);
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center shrink-0"
                    style={{ transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                  >
                    <div
                      className={`w-11 h-10 flex items-center justify-center font-mono text-sm font-bold tabular-nums ${
                        isDark ? 'rounded-[4px] bp-hatch-fill' : 'rounded-[8px]'
                      }`}
                      style={{
                        backgroundColor: palette.fill,
                        border: `1.75px solid ${palette.stroke}`,
                        color: palette.text,
                        boxShadow: palette.shadow,
                      }}
                    >
                      {val}
                    </div>
                    <span
                      className={`mt-1 text-[10px] font-mono font-bold tabular-nums ${
                        isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'
                      }`}
                    >
                      [{idx}]
                    </span>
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
