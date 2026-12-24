import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { DimensionCaliperSvg } from '../ThemeDecorations';
import { VisualizerProps } from './ArrayVisualizer';
import { VisualizerSvgDefs, getRolePalette } from './visualizerTheme';

function wrapLines(text: string, maxLen = 28): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxLen) {
      cur = (cur + ' ' + w).trim();
    } else {
      if (cur) lines.push(cur);
      cur = w;
    }
    if (lines.length === 2) break;
  }
  if (cur && lines.length < 2) lines.push(cur);
  if (lines.length === 2 && text.length > maxLen * 2 - 2) {
    lines[1] = lines[1].slice(0, maxLen - 3) + '…';
  }
  return lines;
}

export const LinkedListVisualizer: React.FC<VisualizerProps> = ({ frame, durationMs }) => {
  const { isDark } = useTheme();
  const graph = frame.graphState;
  if (!graph) return null;

  const nodeMap = new Map(graph.nodes.map((n) => [n.id, n]));
  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const ptrsByNode = new Map<string, string[]>();
  for (const [k, v] of Object.entries(frame.activePointers)) {
    const key = String(v);
    const list = ptrsByNode.get(key) ?? [];
    list.push(k);
    ptrsByNode.set(key, list);
  }

  // Pick anchor node for speech bubble / blueprint callout
  const anchorNode =
    graph.nodes.find((n) => highlightMap.get(n.id) === 'active' || highlightMap.get(n.id) === 'swap') ??
    graph.nodes.find((n) => (ptrsByNode.get(n.id) ?? []).includes('curr')) ??
    graph.nodes.find((n) => highlightMap.has(n.id)) ??
    graph.nodes[Math.floor(graph.nodes.length / 2)];

  const bubbleLines = wrapLines(frame.narration, 30);
  const bubbleWidth = 248;
  const bubbleHeight = 20 + bubbleLines.length * 17;
  const bubbleX = anchorNode
    ? Math.max(24, Math.min(1020 - bubbleWidth - 24, anchorNode.x - bubbleWidth / 2))
    : 390;
  const anchorY = anchorNode?.y ?? 280;
  const bubbleY = isDark ? Math.max(28, anchorY - 210) : Math.min(448, anchorY + 124);

  return (
    <div className="w-full h-full flex items-center justify-center p-3 sm:p-5 select-none">
      <svg viewBox="0 0 1040 525" className="w-full h-full max-h-[385px] overflow-visible">
        <VisualizerSvgDefs prefix="ll" isDark={isDark} />

        {/* Blueprint Lab Dimension Calipers spanning consecutive nodes */}
        {isDark &&
          graph.nodes.slice(0, -1).map((node, i) => {
            const next = graph.nodes[i + 1];
            if (!next || Math.abs(next.y - node.y) > 40) return null;
            return (
              <DimensionCaliperSvg
                key={`cal-${node.id}`}
                x1={node.x}
                x2={next.x}
                y={node.y - 98}
                color={i === 1 || i === 2 ? '#7FD8FF' : '#5A87A8'}
                tickHeight={14}
              />
            );
          })}

        {/* Edges */}
        {graph.edges.map((edge, idx) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const isReversed = to.x < from.x;
          const color = edge.active
            ? isDark
              ? '#7FD8FF'
              : '#D9533F'
            : edge.selected
            ? isDark
              ? '#5CE1C6'
              : '#5B8A8C'
            : isDark
            ? '#6FA4CC'
            : '#1C2129';
          const marker = edge.active
            ? isDark
              ? 'url(#ll-arrow-active)'
              : 'url(#ll-arrow-swap)'
            : edge.selected
            ? 'url(#ll-arrow-done)'
            : 'url(#ll-arrow-idle)';

          if (isReversed) {
            const padX = isDark ? 24 : 38;
            const padY = isDark ? 36 : 30;
            const x1 = from.x - padX;
            const y1 = from.y + padY;
            const x2 = to.x + padX;
            const y2 = to.y + padY;
            const cy = from.y + 106;
            return (
              <g key={idx}>
                <path
                  d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${cy} ${x2} ${y2}`}
                  fill="none"
                  stroke={color}
                  strokeWidth={edge.active ? 2.8 : 2.2}
                  strokeDasharray={isDark || edge.active ? '6 4' : undefined}
                  markerEnd={marker}
                  className={edge.active ? 'animate-edge-pulse' : ''}
                  style={{ transition: `stroke ${durationMs}ms ease` }}
                />
                {isDark && edge.active && (
                  <text
                    x={(x1 + x2) / 2}
                    y={cy - 12}
                    textAnchor="middle"
                    fontSize={12}
                    fontFamily="Architects Daughter, cursive"
                    fill="#7FD8FF"
                  >
                    curr.next = prev
                  </text>
                )}
              </g>
            );
          }

          const gap = isDark ? 42 : 56;
          return (
            <line
              key={idx}
              x1={from.x + gap}
              y1={from.y}
              x2={to.x - gap - 4}
              y2={to.y}
              stroke={color}
              strokeWidth={edge.active ? 2.8 : 2.2}
              strokeDasharray={isDark && !edge.selected ? '6 4' : undefined}
              markerEnd={marker}
              className={edge.active ? 'animate-edge-pulse' : ''}
              style={{ transition: `stroke ${durationMs}ms ease` }}
            />
          );
        })}

        {/* Nodes */}
        {graph.nodes.map((node) => {
          const role = highlightMap.get(node.id);
          const palette = getRolePalette(role, isDark);
          const ptrs = ptrsByNode.get(node.id) ?? [];
          const isFocused = role === 'active' || role === 'swap' || role === 'compare';

          if (isDark) {
            // Vintage Blueprint Double-Ring Hatched Circle
            return (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                {/* Compass-arc angular guide on focused node */}
                {isFocused && (
                  <g pointerEvents="none" opacity={0.75}>
                    <circle
                      r={48}
                      fill="none"
                      stroke="#7FD8FF"
                      strokeWidth={1.1}
                      strokeDasharray="4 3"
                    />
                    <path d="M 38 -26 A 48 48 0 0 1 54 10" fill="none" stroke="#7FD8FF" strokeWidth={1.2} />
                    <line x1={-56} y1={0} x2={-40} y2={0} stroke="#7FD8FF" strokeWidth={1} />
                    <line x1={40} y1={0} x2={56} y2={0} stroke="#7FD8FF" strokeWidth={1} />
                  </g>
                )}

                {/* Tilted blueprint pointer tag */}
                {ptrs.length > 0 && (
                  <g transform="translate(0, -68)">
                    <rect
                      x={-Math.max(36, ptrs.join('·').length * 5.2 + 12)}
                      y={-12}
                      width={Math.max(72, ptrs.join('·').length * 10.4 + 24)}
                      height={22}
                      rx={3}
                      fill="#0E1F38"
                      stroke={isFocused ? '#7FD8FF' : '#5A87A8'}
                      strokeWidth={1.4}
                    />
                    <text
                      textAnchor="middle"
                      dominantBaseline="central"
                      fontSize={11}
                      fontFamily="Architects Daughter, cursive"
                      fill={isFocused ? '#7FD8FF' : '#EAF4FF'}
                    >
                      {ptrs.join(' · ')}
                    </text>
                    <line
                      x1={0}
                      y1={10}
                      x2={0}
                      y2={28}
                      stroke={isFocused ? '#7FD8FF' : '#5A87A8'}
                      strokeWidth={1.3}
                      markerEnd="url(#ll-arrow-active)"
                    />
                  </g>
                )}

                {/* Outer Blueprint Ring */}
                <circle
                  r={38}
                  fill={`url(#ll-hatch-${palette.hatchPatternKey === 'none' ? 'blue' : palette.hatchPatternKey})`}
                  stroke={palette.stroke}
                  strokeWidth={isFocused ? 2.4 : 1.7}
                  filter={isFocused ? 'url(#ll-cyan-glow)' : undefined}
                  style={{ transition: `stroke ${durationMs}ms ease` }}
                />
                {/* Inner Ring */}
                <circle
                  r={31}
                  fill={palette.fill}
                  stroke={palette.stroke}
                  strokeWidth={1.2}
                  strokeOpacity={0.8}
                />
                <text
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={20}
                  fontWeight={700}
                  fontFamily="JetBrains Mono, monospace"
                  fill={palette.text}
                >
                  {node.label}
                </text>
              </g>
            );
          }

          // Sunday Comic Hand-Inked Box Node
          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              {/* Pointer badges above */}
              {ptrs.length > 0 && (
                <g transform="translate(0, -64)">
                  <text
                    y={-4}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={15}
                    fontWeight={700}
                    fontFamily="Patrick Hand, cursive"
                    fill="#1C2129"
                  >
                    {ptrs.join(' · ')}
                  </text>
                  <line x1={0} y1={8} x2={0} y2={29} stroke="#1C2129" strokeWidth={1.9} />
                  <polyline points="-4.5,24 0,30 4.5,24" fill="none" stroke="#1C2129" strokeWidth={1.9} strokeLinecap="round" />
                </g>
              )}

              {/* Crosshatch drop-shadow block */}
              <rect
                x={-48}
                y={-25}
                width={106}
                height={60}
                rx={11}
                fill="url(#ll-comic-hatch)"
              />
              {/* Main hand-inked node box */}
              <rect
                x={-52}
                y={-30}
                width={104}
                height={60}
                rx={10}
                fill={palette.fill}
                stroke={palette.stroke}
                strokeWidth={2.2}
                filter="url(#ll-shadow)"
                style={{ transition: `fill ${durationMs}ms ease, stroke ${durationMs}ms ease` }}
              />
              <line x1={20} y1={-30} x2={20} y2={30} stroke={palette.stroke} strokeWidth={1.6} />

              <text
                x={-16}
                y={1}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={20}
                fontWeight={700}
                fontFamily="JetBrains Mono, monospace"
                fill={palette.text}
              >
                {node.label}
              </text>
              <text
                x={36}
                y={1}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={9.5}
                fontWeight={700}
                fontFamily="JetBrains Mono, monospace"
                fill={palette.text}
                opacity={0.7}
              >
                NXT
              </text>
            </g>
          );
        })}

        {/* NULL terminator */}
        {graph.nodes.length > 0 && (
          <g transform={`translate(${Math.min(990, (graph.nodes[graph.nodes.length - 1]?.x ?? 860) + 106)}, ${graph.nodes[graph.nodes.length - 1]?.y ?? 280})`}>
            <rect
              x={-28}
              y={-15}
              width={56}
              height={30}
              rx={isDark ? 4 : 8}
              fill={isDark ? '#0E1F38' : '#EFE8D9'}
              stroke={isDark ? '#5A87A8' : '#1C2129'}
              strokeWidth={1.6}
              strokeDasharray="4 3"
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fontSize={10.5}
              fontWeight={700}
              fontFamily="JetBrains Mono, monospace"
              fill={isDark ? '#9FB9D3' : '#434A54'}
            >
              NULL
            </text>
          </g>
        )}

        {/* Integrated Callout: Speech Bubble (Light) or Blueprint Cloud Callout (Dark) */}
        {anchorNode && frame.narration && (
          <g pointerEvents="none">
            {isDark ? (
              <>
                <rect
                  x={bubbleX}
                  y={bubbleY}
                  width={bubbleWidth}
                  height={bubbleHeight}
                  rx={14}
                  fill="rgba(14, 31, 56, 0.94)"
                  stroke="#7FD8FF"
                  strokeWidth={1.5}
                  filter="url(#ll-cyan-glow)"
                />
                <path
                  d={`M ${Math.max(bubbleX + 26, Math.min(bubbleX + bubbleWidth - 26, anchorNode.x - 10))} ${bubbleY + bubbleHeight} L ${anchorNode.x} ${Math.min(anchorY - 90, bubbleY + bubbleHeight + 34)} L ${Math.max(bubbleX + 26, Math.min(bubbleX + bubbleWidth - 26, anchorNode.x + 12))} ${bubbleY + bubbleHeight}`}
                  fill="rgba(14, 31, 56, 0.94)"
                  stroke="#7FD8FF"
                  strokeWidth={1.5}
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                <rect
                  x={bubbleX + 3}
                  y={bubbleY + 3}
                  width={bubbleWidth}
                  height={bubbleHeight}
                  rx={11}
                  fill="#1C2129"
                />
                <rect
                  x={bubbleX}
                  y={bubbleY}
                  width={bubbleWidth}
                  height={bubbleHeight}
                  rx={11}
                  fill="#FFFDF8"
                  stroke="#1C2129"
                  strokeWidth={2}
                />
                <polygon
                  points={`${Math.max(bubbleX + 24, Math.min(bubbleX + bubbleWidth - 24, anchorNode.x - 10))},${bubbleY + 1} ${anchorNode.x},${Math.max(anchorY + 34, bubbleY - 26)} ${Math.max(bubbleX + 24, Math.min(bubbleX + bubbleWidth - 24, anchorNode.x + 10))},${bubbleY + 1}`}
                  fill="#FFFDF8"
                  stroke="#1C2129"
                  strokeWidth={2}
                  strokeLinejoin="round"
                />
                {/* Cover seam inside bubble */}
                <line
                  x1={Math.max(bubbleX + 22, Math.min(bubbleX + bubbleWidth - 22, anchorNode.x - 11))}
                  y1={bubbleY + 2}
                  x2={Math.max(bubbleX + 22, Math.min(bubbleX + bubbleWidth - 22, anchorNode.x + 11))}
                  y2={bubbleY + 2}
                  stroke="#FFFDF8"
                  strokeWidth={3.5}
                />
              </>
            )}
            {bubbleLines.map((ln, i) => (
              <text
                key={i}
                x={bubbleX + bubbleWidth / 2}
                y={bubbleY + 18 + i * 17}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={12.5}
                fontFamily={isDark ? 'Architects Daughter, cursive' : 'Patrick Hand, cursive'}
                fill={isDark ? '#EAF4FF' : '#1C2129'}
              >
                {ln}
              </text>
            ))}
          </g>
        )}
      </svg>
    </div>
  );
};
