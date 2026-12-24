import React, { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { getRolePalette } from './visualizerTheme';

interface ArrowGeom {
  d: string;
  labelX: number;
  labelY: number;
  label?: string;
  isSkip: boolean;
}

interface CellBox {
  left: number;
  top: number;
  right: number;
  bottom: number;
  cx: number;
  cy: number;
}

function isSkipLabel(label?: string): boolean {
  if (!label) return false;
  const low = label.toLowerCase();
  return low === 'skip' || low === 'copy' || low === 'top' || low === 'left';
}

function clipRayToBoxEdge(
  ox: number,
  oy: number,
  dx: number,
  dy: number,
  box: CellBox,
  pad = 2
): { x: number; y: number } {
  const hw = (box.right - box.left) / 2 + pad;
  const hh = (box.bottom - box.top) / 2 + pad;
  const tx = Math.abs(dx) > 1e-4 ? hw / Math.abs(dx) : Infinity;
  const ty = Math.abs(dy) > 1e-4 ? hh / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty);
  return { x: ox + dx * t, y: oy + dy * t };
}

export const MatrixVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const { isDark } = useTheme();
  const uid = useId().replace(/:/g, '');
  const matrix = frame.matrixState;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [arrows, setArrows] = useState<ArrowGeom[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  const isCompact =
    !!matrix && matrix.cells.length <= 6 && matrix.colHeaders.length <= 8;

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

    const boxFor = (r: number, c: number): CellBox | null => {
      const el = cellRefs.current.get(`${r},${c}`);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      const left = rect.left - cRect.left;
      const top = rect.top - cRect.top;
      const right = left + rect.width;
      const bottom = top + rect.height;
      return {
        left,
        top,
        right,
        bottom,
        cx: left + rect.width / 2,
        cy: top + rect.height / 2,
      };
    };

    // Track cells receiving multiple adjacent-row dependencies so arrowheads never pile up
    const incomingCounts = new Map<string, { vertical: number; diag: number }>();
    for (const dep of deps) {
      const key = `${dep.to[0]},${dep.to[1]}`;
      const entry = incomingCounts.get(key) ?? { vertical: 0, diag: 0 };
      if (dep.from[0] === dep.to[0] - 1) {
        if (dep.from[1] === dep.to[1]) entry.vertical += 1;
        else entry.diag += 1;
      }
      incomingCounts.set(key, entry);
    }

    for (const dep of deps) {
      const [fr, fc] = dep.from;
      const [tr, tc] = dep.to;
      const f = boxFor(fr, fc);
      const t = boxFor(tr, tc);
      if (!f || !t) continue;

      const skip = isSkipLabel(dep.label);
      const counts = incomingCounts.get(`${tr},${tc}`) ?? { vertical: 0, diag: 0 };
      const sharedTarget = counts.vertical > 0 && counts.diag > 0;

      // Case 1: Adjacent row, straight vertical (skip / copy) — sits cleanly inside the gutter!
      if (fr === tr - 1 && fc === tc) {
        const x = t.cx + (sharedTarget ? 10 : 0);
        const y1 = f.bottom + 1;
        const y2 = t.top - 2;
        const gy = (f.bottom + t.top) / 2;
        nextArrows.push({
          d: `M ${x} ${y1} L ${x} ${y2}`,
          labelX: x + 22,
          labelY: gy,
          label: dep.label,
          isSkip: skip,
        });
        continue;
      }

      // Case 2: Adjacent row, multi-column diagonal (e.g. +$9) — glides horizontally through the row gutter
      // so zero digits in intermediate cells are ever crossed or obscured!
      if (fr === tr - 1 && fc !== tc) {
        const startX = f.cx;
        const startY = f.bottom + 1;
        const endX = t.cx + (sharedTarget ? (fc < tc ? -10 : 10) : 0);
        const endY = t.top - 2;
        const gy = (f.bottom + t.top) / 2;
        const dir = endX >= startX ? 1 : -1;
        const rad = Math.max(2, Math.min(6, Math.abs(endX - startX) / 2, Math.abs(gy - startY)));
        const d =
          `M ${startX} ${startY} ` +
          `L ${startX} ${gy - rad} ` +
          `Q ${startX} ${gy} ${startX + dir * rad} ${gy} ` +
          `L ${endX - dir * rad} ${gy} ` +
          `Q ${endX} ${gy} ${endX} ${gy + rad} ` +
          `L ${endX} ${endY}`;
        const span = Math.abs(endX - startX);
        const labelX = span > 70 ? (startX + endX) / 2 : startX + dir * Math.max(14, span * 0.45);
        nextArrows.push({
          d,
          labelX,
          labelY: gy,
          label: dep.label,
          isSkip: skip,
        });
        continue;
      }

      // Case 3: Same-row dependency — smooth arc curving cleanly above the row
      if (fr === tr && fc !== tc) {
        const startX = f.cx;
        const startY = f.top - 1;
        const endX = t.cx;
        const endY = t.top - 2;
        const mx = (startX + endX) / 2;
        const arcHeight = Math.min(34, 16 + Math.abs(endX - startX) * 0.08);
        const cy = Math.min(startY, endY) - arcHeight;
        nextArrows.push({
          d: `M ${startX} ${startY} Q ${mx} ${cy} ${endX} ${endY}`,
          labelX: mx,
          labelY: (startY + endY) / 4 + cy / 2,
          label: dep.label,
          isSkip: skip,
        });
        continue;
      }

      // Case 4: General multi-row jump — clip strictly to outer cell borders (never cover digits)
      const dx = t.cx - f.cx;
      const dy = t.cy - f.cy;
      const start = clipRayToBoxEdge(f.cx, f.cy, dx, dy, f, 2);
      const end = clipRayToBoxEdge(t.cx, t.cy, -dx, -dy, t, 3);
      nextArrows.push({
        d: `M ${start.x} ${start.y} L ${end.x} ${end.y}`,
        labelX: (start.x + end.x) / 2,
        labelY: (start.y + end.y) / 2,
        label: dep.label,
        isSkip: skip,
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

  const skipColor = isDark ? '#7FD8FF' : '#5B8A8C';
  const takeColor = isDark ? '#F2B84B' : '#D16A4C';
  const skipMarkerId = `dp-arrow-skip-${uid}`;
  const takeMarkerId = `dp-arrow-take-${uid}`;

  return (
    <div className="w-full h-full flex items-center justify-center px-8 py-6 overflow-auto select-none">
      <div ref={containerRef} className="relative inline-block">
        {/* Non-overlapping DP Dependency Arrows routed strictly through gutters & box edges */}
        {arrows.length > 0 && size.w > 0 && (
          <svg
            width={size.w}
            height={size.h}
            className="absolute inset-0 pointer-events-none z-20 overflow-visible"
          >
            <defs>
              <marker id={skipMarkerId} markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
                <path d="M0,0.4 L6.2,3.25 L0,6.1 Z" fill={skipColor} />
              </marker>
              <marker id={takeMarkerId} markerWidth="6.5" markerHeight="6.5" refX="5.5" refY="3.25" orient="auto">
                <path d="M0,0.4 L6.2,3.25 L0,6.1 Z" fill={takeColor} />
              </marker>
            </defs>
            {arrows.map((a, idx) => {
              const stroke = a.isSkip ? skipColor : takeColor;
              const markerId = a.isSkip ? skipMarkerId : takeMarkerId;
              const pillW = a.label ? Math.max(26, a.label.length * 5.6 + 8) : 0;
              return (
                <g key={idx}>
                  <path
                    d={a.d}
                    fill="none"
                    stroke={stroke}
                    strokeWidth={a.isSkip ? 1.9 : 2.1}
                    strokeDasharray={a.isSkip ? '3 2.5' : 'none'}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    markerEnd={`url(#${markerId})`}
                  />
                  {a.label && (
                    <g transform={`translate(${a.labelX}, ${a.labelY})`}>
                      <rect
                        x={-pillW / 2}
                        y={-6.5}
                        width={pillW}
                        height={13}
                        rx={isDark ? 3 : 5}
                        fill={isDark ? '#0B172A' : a.isSkip ? '#E9F2F2' : '#FBF0D9'}
                        stroke={stroke}
                        strokeWidth={1.2}
                      />
                      <text
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize={8.5}
                        fontWeight={700}
                        fontFamily="JetBrains Mono, monospace"
                        fill={isDark ? stroke : '#1C2129'}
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

        <table
          className={`border-separate relative z-10 ${
            isCompact ? 'border-spacing-x-2 border-spacing-y-4' : 'border-spacing-1.5'
          }`}
        >
          <thead>
            <tr>
              <th className={`p-2 text-[11px] font-mono font-bold ${isDark ? 'text-[#7FD8FF]' : 'text-[#727780]'}`}>
                {matrix.rowHeaders[0] === 'r0' || matrix.rowHeaders[0] === 's0' ? 'r\\c' : 'dp'}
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
                        className={`w-full min-w-[48px] h-[42px] border-2 font-mono text-sm font-bold tabular-nums flex items-center justify-center ${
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
