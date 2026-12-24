import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { getRolePalette } from './visualizerTheme';

interface ArrowGeom {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  label?: string;
}

export const MatrixVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const { isDark } = useTheme();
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

  const arrowColor = isDark ? '#7FD8FF' : '#D16A4C';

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
              <marker id="dp-arrow-head" markerWidth="8" markerHeight="8" refX="6.5" refY="4" orient="auto">
                <path d="M0,0 L8,4 L0,8 Z" fill={arrowColor} />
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
                    stroke={arrowColor}
                    strokeWidth={2.2}
                    strokeDasharray="5 3"
                    markerEnd="url(#dp-arrow-head)"
                  />
                  {a.label && (
                    <g transform={`translate(${mx}, ${my})`}>
                      <rect
                        x={-18}
                        y={-9}
                        width={36}
                        height={18}
                        rx={isDark ? 3 : 6}
                        fill={isDark ? '#0B172A' : '#F7E5BC'}
                        stroke={isDark ? '#F2B84B' : '#1C2129'}
                        strokeWidth={1.3}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={10}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill={isDark ? '#F2B84B' : '#1C2129'}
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
              <th className={`p-2 text-[11px] font-mono font-bold ${isDark ? 'text-[#7FD8FF]' : 'text-[#727780]'}`}>
                dp
              </th>
              {matrix.colHeaders.map((col, j) => (
                <th
                  key={`${col}-${j}`}
                  className={`min-w-[48px] px-2.5 py-1.5 text-xs font-mono font-bold whitespace-nowrap ${
                    isDark
                      ? 'rounded-[4px] bg-[#133154] border border-[#5A87A8] text-[#7FD8FF]'
                      : 'rounded-[8px] bg-[#D3E3E3] border-2 border-[#1C2129] text-[#1C2129]'
                  }`}
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.cells.map((row, i) => (
              <tr key={i}>
                <th
                  className={`px-3 py-1.5 text-xs font-mono font-bold text-right whitespace-nowrap ${
                    isDark
                      ? 'rounded-[4px] bg-[#132A4A] border border-[#5A87A8] text-[#F2B84B]'
                      : 'rounded-[8px] bg-[#F7E5BC] border-2 border-[#1C2129] text-[#1C2129]'
                  }`}
                >
                  {matrix.rowHeaders[i] ?? i}
                </th>
                {row.map((cell, j) => {
                  const key = `${i},${j}`;
                  const isError = errorTargetId === key;
                  const role = isError ? 'error' : highlightMap.get(key);
                  const palette = getRolePalette(role, isDark);
                  const isEmpty = cell === null;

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
                        style={{
                          backgroundColor: role ? palette.fill : isEmpty ? (isDark ? '#0B172A' : '#EFE8D9') : palette.fill,
                          borderColor: role ? palette.stroke : isEmpty ? (isDark ? '#214069' : '#CFC4B0') : palette.stroke,
                          color: role ? palette.text : isEmpty ? (isDark ? '#4F6E90' : '#8F8A7E') : palette.text,
                          boxShadow: role ? palette.shadow : 'none',
                          transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                        }}
                        className={`w-full min-w-[48px] h-[44px] border-2 font-mono text-sm font-bold tabular-nums flex items-center justify-center ${
                          isDark ? 'rounded-[4px]' : 'rounded-[8px]'
                        } ${role && isDark ? 'bp-hatch-fill' : ''} ${
                          isError ? 'animate-shake-error' : ''
                        } ${interactive ? 'cursor-pointer hover:brightness-95' : 'cursor-default'}`}
                      >
                        {isEmpty ? '·' : cell}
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
