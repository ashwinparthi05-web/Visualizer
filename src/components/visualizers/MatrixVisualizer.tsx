import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

interface ArrowGeom {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
}

const CELL_STYLES: Record<HighlightRole, string> = {
  active: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]',
  pivot: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]',
  compare: 'bg-[#ffd84d] border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]',
  swap: 'bg-[#ff8c8c] border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]',
  sorted: 'bg-[#8fe3a8] border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]',
  visited: 'bg-[#ece6ff] border-[#1f1d2b] text-[#4a4760]',
  frontier: 'bg-[#ffb37a] border-[#1f1d2b] text-[#1f1d2b]',
  error: 'bg-[#ff7a7a] border-[#b91c1c] text-[#1f1d2b] animate-shake-error',
};

export const MatrixVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const matrix = frame.matrixState;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [arrows, setArrows] = useState<ArrowGeom[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const measureArrows = () => {
    const container = containerRef.current;
    if (!container || !matrix) {
      setArrows([]);
      return;
    }
    const cRect = container.getBoundingClientRect();
    setSize({ w: cRect.width, h: cRect.height });
    const deps = matrix.dependencies ?? [];
    const nextArrows: ArrowGeom[] = [];

    for (const dep of deps) {
      const fromEl = cellRefs.current.get(`${dep.from[0]},${dep.from[1]}`);
      const toEl = cellRefs.current.get(`${dep.to[0]},${dep.to[1]}`);
      if (!fromEl || !toEl) continue;
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();
      nextArrows.push({
        x1: fRect.left - cRect.left + fRect.width / 2,
        y1: fRect.top - cRect.top + fRect.height / 2,
        x2: tRect.left - cRect.left + tRect.width / 2,
        y2: tRect.top - cRect.top + tRect.height / 2,
        label: dep.label,
      });
    }
    setArrows(nextArrows);
  };

  useLayoutEffect(() => {
    measureArrows();
  }, [frame]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measureArrows());
    ro.observe(container);
    return () => ro.disconnect();
  }, [frame]);

  if (!matrix) return null;

  return (
    <div className="w-full h-full flex items-center justify-center p-4 overflow-auto select-none">
      <div ref={containerRef} className="relative inline-block">
        {/* DP Dependency Arrows Overlay */}
        {arrows.length > 0 && size.w > 0 && (
          <svg
            width={size.w}
            height={size.h}
            className="absolute inset-0 pointer-events-none z-20 overflow-visible"
          >
            <defs>
              <marker
                id="dp-arrow-head"
                markerWidth="8"
                markerHeight="8"
                refX="6.5"
                refY="4"
                orient="auto"
              >
                <path d="M0,0 L8,4 L0,8 Z" fill="#2563eb" />
              </marker>
            </defs>
            {arrows.map((a, idx) => {
              const mx = (a.x1 + a.x2) / 2;
              const my = (a.y1 + a.y2) / 2;
              return (
                <g key={idx}>
                  <line
                    x1={a.x1}
                    y1={a.y1}
                    x2={a.x2}
                    y2={a.y2}
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    strokeDasharray="5 3"
                    markerEnd="url(#dp-arrow-head)"
                  />
                  {a.label && (
                    <g transform={`translate(${mx}, ${my})`}>
                      <rect x={-18} y={-9} width={36} height={18} rx={6} fill="#fff4c2" stroke="#1f1d2b" strokeWidth={1.5} />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill="#1f1d2b"
                      >
                        {a.label}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        )}

        <table className="border-separate border-spacing-1.5 relative z-10">
          <thead>
            <tr>
              <th className="p-2 text-[11px] font-mono text-[#77738c] font-bold">dp</th>
              {matrix.colHeaders.map((col, j) => (
                <th
                  key={`${col}-${j}`}
                  className="min-w-[48px] px-2.5 py-1.5 rounded-lg bg-[#ddf0ff] border-2 border-[#1f1d2b] text-xs font-mono font-bold text-[#1f1d2b] whitespace-nowrap"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.cells.map((row, i) => (
              <tr key={i}>
                <th className="px-3 py-1.5 rounded-lg bg-[#fff4c2] border-2 border-[#1f1d2b] text-xs font-mono font-bold text-[#1f1d2b] text-right whitespace-nowrap">
                  {matrix.rowHeaders[i] ?? i}
                </th>
                {row.map((cell, j) => {
                  const key = `${i},${j}`;
                  const isError = errorTargetId === key;
                  const role = isError ? 'error' : highlightMap.get(key);
                  const cls = role
                    ? CELL_STYLES[role]
                    : cell === null
                    ? 'bg-[#f4f1fa] border-[#d5cfe8] text-[#77738c]'
                    : 'bg-white border-[#1f1d2b] text-[#1f1d2b]';

                  return (
                    <td key={j} className="p-0">
                      <button
                        ref={(el) => {
                          if (el) cellRefs.current.set(key, el);
                          else cellRefs.current.delete(key);
                        }}
                        type="button"
                        disabled={!interactive}
                        onClick={() => interactive && onTargetClick?.(key)}
                        style={{ transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                        className={`w-full min-w-[48px] h-[44px] rounded-lg border-2 font-mono text-sm font-bold tabular-nums flex items-center justify-center ${cls} ${
                          interactive ? 'cursor-pointer hover:bg-[#fff4c2]' : 'cursor-default'
                        }`}
                      >
                        {cell === null ? '·' : cell}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
