import React from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

const CARD_STYLE: Record<HighlightRole, { bg: string; border: string; text: string }> = {
  active: { bg: '#8ecbff', border: '#1f1d2b', text: '#1f1d2b' },
  pivot: { bg: '#8ecbff', border: '#1f1d2b', text: '#1f1d2b' },
  compare: { bg: '#ffd84d', border: '#1f1d2b', text: '#1f1d2b' },
  swap: { bg: '#ff8c8c', border: '#1f1d2b', text: '#1f1d2b' },
  sorted: { bg: '#8fe3a8', border: '#1f1d2b', text: '#1f1d2b' },
  visited: { bg: '#c3b1ff', border: '#1f1d2b', text: '#1f1d2b' },
  frontier: { bg: '#ffb37a', border: '#1f1d2b', text: '#1f1d2b' },
  error: { bg: '#ff7a7a', border: '#b91c1c', text: '#1f1d2b' },
};

const IDLE_CARD = { bg: '#ffffff', border: '#1f1d2b', text: '#1f1d2b' };

export const LinkedListVisualizer: React.FC<VisualizerProps> = ({ frame, durationMs }) => {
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

  return (
    <div className="w-full h-full flex items-center justify-center p-4 select-none">
      <svg viewBox="0 0 1000 500" className="w-full h-full max-h-[360px] overflow-visible">
        <defs>
          <filter id="ll-comic-shadow" x="-15%" y="-15%" width="140%" height="140%">
            <feDropShadow dx="3" dy="3" stdDeviation="0" floodColor="#1f1d2b" floodOpacity="1" />
          </filter>
          <marker id="ll-arrow-fwd" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill="#4a4760" />
          </marker>
          <marker id="ll-arrow-rev" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill="#0f8a5f" />
          </marker>
          <marker id="ll-arrow-act" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
            <path d="M0,1 L9,5 L0,9 Z" fill="#2563eb" />
          </marker>
        </defs>

        {/* Edges */}
        {graph.edges.map((edge, idx) => {
          const from = nodeMap.get(edge.from);
          const to = nodeMap.get(edge.to);
          if (!from || !to) return null;

          const isReversed = to.x < from.x;
          const color = edge.active ? '#2563eb' : edge.selected ? '#0f8a5f' : '#4a4760';
          const marker = edge.active
            ? 'url(#ll-arrow-act)'
            : edge.selected
            ? 'url(#ll-arrow-rev)'
            : 'url(#ll-arrow-fwd)';

          if (isReversed) {
            const x1 = from.x - 42;
            const y1 = from.y + 30;
            const x2 = to.x + 42;
            const y2 = to.y + 30;
            const cy = from.y + 108;
            return (
              <path
                key={idx}
                d={`M ${x1} ${y1} Q ${(x1 + x2) / 2} ${cy} ${x2} ${y2}`}
                fill="none"
                stroke={color}
                strokeWidth={edge.active ? 3.5 : 3}
                markerEnd={marker}
                className={edge.active ? 'animate-edge-pulse' : ''}
                style={{ transition: `stroke ${durationMs}ms ease` }}
              />
            );
          }

          return (
            <line
              key={idx}
              x1={from.x + 56}
              y1={from.y}
              x2={to.x - 58}
              y2={to.y}
              stroke={color}
              strokeWidth={3}
              markerEnd={marker}
              style={{ transition: `stroke ${durationMs}ms ease` }}
            />
          );
        })}

        {/* Memory Cards (DATA | NEXT) */}
        {graph.nodes.map((node) => {
          const role = highlightMap.get(node.id);
          const palette = role ? CARD_STYLE[role] : IDLE_CARD;
          const ptrs = ptrsByNode.get(node.id) ?? [];

          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              {/* Pointer badges above */}
              {ptrs.length > 0 && (
                <g transform="translate(0, -60)">
                  <rect
                    x={-48}
                    y={-12}
                    width={96}
                    height={24}
                    rx={6}
                    fill="#ffd84d"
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
                    {ptrs.join(' · ')}
                  </text>
                  <line x1={0} y1={12} x2={0} y2={26} stroke="#1f1d2b" strokeWidth={2} />
                </g>
              )}

              <rect
                x={-54}
                y={-30}
                width={108}
                height={60}
                rx={12}
                fill={palette.bg}
                stroke={palette.border}
                strokeWidth={2.5}
                filter="url(#ll-comic-shadow)"
                style={{ transition: `fill ${durationMs}ms ease, stroke ${durationMs}ms ease` }}
              />
              <line x1={18} y1={-30} x2={18} y2={30} stroke={palette.border} strokeWidth={1.8} />

              <text
                x={-18}
                y={0}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={19}
                fontWeight={700}
                fontFamily="JetBrains Mono, monospace"
                fill={palette.text}
              >
                {node.label}
              </text>
              <text
                x={36}
                y={0}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={11}
                fontWeight={700}
                fontFamily="JetBrains Mono, monospace"
                fill="#4a4760"
              >
                NXT
              </text>
            </g>
          );
        })}

        {/* NULL indicator */}
        <g transform="translate(935, 300)">
          <rect x={-32} y={-16} width={64} height={32} rx={8} fill="#f4f1fa" stroke="#1f1d2b" strokeWidth={1.8} strokeDasharray="4 3" />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize={11}
            fontWeight={700}
            fontFamily="JetBrains Mono, monospace"
            fill="#4a4760"
          >
            NULL
          </text>
        </g>
      </svg>
    </div>
  );
};
