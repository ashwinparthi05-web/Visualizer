import React from 'react';
import { ExecutionFrame, HighlightRole } from '../../types/trace';

export interface VisualizerProps {
  frame: ExecutionFrame;
  durationMs: number;
  interactive?: boolean;
  selectedIds?: Array<string | number>;
  errorTargetId?: string | number | null;
  onTargetClick?: (id: string | number) => void;
}

const ROLE_STYLES: Record<HighlightRole, { fill: string; stroke: string; glow: string; lift: boolean }> = {
  active: { fill: '#8ecbff', stroke: '#1f1d2b', glow: '4px 4px 0 #1f1d2b', lift: true },
  pivot: { fill: '#8ecbff', stroke: '#1f1d2b', glow: '4px 4px 0 #1f1d2b', lift: true },
  compare: { fill: '#ffd84d', stroke: '#1f1d2b', glow: '4px 4px 0 #1f1d2b', lift: true },
  swap: { fill: '#ff8c8c', stroke: '#1f1d2b', glow: '4px 4px 0 #1f1d2b', lift: true },
  sorted: { fill: '#8fe3a8', stroke: '#1f1d2b', glow: '3px 3px 0 #1f1d2b', lift: false },
  visited: { fill: '#ece6ff', stroke: '#1f1d2b', glow: '2px 2px 0 #1f1d2b', lift: false },
  frontier: { fill: '#ffb37a', stroke: '#1f1d2b', glow: '3px 3px 0 #1f1d2b', lift: false },
  error: { fill: '#ff7a7a', stroke: '#b91c1c', glow: '4px 4px 0 #b91c1c', lift: true },
};

const IDLE_STYLE = { fill: '#ddf0ff', stroke: '#1f1d2b', glow: '3px 3px 0 #1f1d2b', lift: false };

export const ArrayVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  selectedIds = [],
  errorTargetId = null,
  onTargetClick,
}) => {
  const arr = frame.arrayState ?? [];
  const maxAbs = Math.max(...arr.map((v) => Math.abs(v)), 1);
  const hasNegative = arr.some((v) => v < 0);

  const highlightByIndex = new Map<number, HighlightRole>();
  for (const h of frame.highlights) {
    if (typeof h.id === 'number') highlightByIndex.set(h.id, h.role);
  }

  const pointersByIndex = new Map<number, string[]>();
  for (const [label, pos] of Object.entries(frame.activePointers)) {
    if (typeof pos === 'number') {
      const list = pointersByIndex.get(pos) ?? [];
      list.push(label);
      pointersByIndex.set(pos, list);
    }
  }

  return (
    <div className="w-full h-full flex flex-col justify-end px-4 sm:px-8 pt-10 pb-6 select-none">
      <div className="w-full max-w-4xl mx-auto flex items-end justify-center gap-2 sm:gap-3 h-[300px] sm:h-[330px]">
        {arr.map((value, idx) => {
          const isErrorTarget = errorTargetId === idx;
          const isSelected = selectedIds.includes(idx);
          const role = isErrorTarget ? 'error' : highlightByIndex.get(idx);
          const style = role ? ROLE_STYLES[role] : IDLE_STYLE;
          const heightPct = Math.max(
            12,
            Math.round(((hasNegative ? Math.abs(value) : Math.max(0, value)) / maxAbs) * 84)
          );
          const ptrLabels = pointersByIndex.get(idx) ?? [];

          return (
            <button
              key={idx}
              type="button"
              disabled={!interactive}
              onClick={() => interactive && onTargetClick?.(idx)}
              className={`group relative flex-1 min-w-[28px] max-w-[78px] h-full flex flex-col justify-end items-center focus:outline-none ${
                interactive ? 'cursor-pointer' : 'cursor-default'
              } ${isErrorTarget ? 'animate-shake-error' : ''}`}
              aria-label={`Index ${idx}, value ${value}`}
            >
              {/* Floating pointer tags */}
              {ptrLabels.length > 0 && (
                <div
                  className="absolute -top-7 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10 pointer-events-none"
                  style={{ transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                >
                  {ptrLabels.map((lbl) => (
                    <span
                      key={lbl}
                      className="px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase tracking-wide bg-[#ffd84d] text-[#1f1d2b] border-2 border-[#1f1d2b] shadow-[1.5px_1.5px_0_#1f1d2b] whitespace-nowrap"
                    >
                      {lbl}
                    </span>
                  ))}
                </div>
              )}

              {/* Value label above bar */}
              <span
                className="mb-1.5 text-xs sm:text-sm font-mono font-bold tabular-nums"
                style={{
                  color: role === 'visited' ? '#77738c' : value < 0 ? '#b91c1c' : '#1f1d2b',
                  transform: style.lift ? 'translateY(-8px)' : 'translateY(0)',
                  transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), color ${durationMs}ms ease`,
                }}
              >
                {value}
              </span>

              {/* Bar body */}
              <div
                className={`w-full rounded-t-[10px] border-2 ${
                  interactive ? 'group-hover:brightness-95 group-hover:-translate-y-0.5' : ''
                } ${isSelected ? 'ring-2 ring-[#2563eb] ring-offset-2 ring-offset-[#fffdf7]' : ''}`}
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: style.fill,
                  borderColor: style.stroke,
                  boxShadow: style.glow,
                  transform: style.lift ? 'translateY(-8px)' : 'translateY(0)',
                  transition: `height ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), background-color ${durationMs}ms ease, box-shadow ${durationMs}ms ease, border-color ${durationMs}ms ease`,
                }}
              />

              {/* Index footer */}
              <span
                className={`mt-2 text-[11px] font-mono font-bold tabular-nums px-1.5 py-0.5 rounded-md ${
                  interactive
                    ? 'text-[#1f1d2b] bg-white border-2 border-[#1f1d2b] shadow-[1.5px_1.5px_0_#1f1d2b] group-hover:bg-[#fff4c2]'
                    : 'text-[#4a4760]'
                }`}
              >
                [{idx}]
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
