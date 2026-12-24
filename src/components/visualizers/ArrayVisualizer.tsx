import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { ExecutionFrame, HighlightRole } from '../../types/trace';
import { getRolePalette } from './visualizerTheme';

export interface VisualizerProps {
  frame: ExecutionFrame;
  durationMs: number;
  interactive?: boolean;
  selectedIds?: Array<string | number>;
  errorTargetId?: string | number | null;
  onTargetClick?: (id: string | number) => void;
}

function findWindowRange(ptrs: Record<string, number | string>, len: number): [number, number] | null {
  const pairs: Array<[string, string]> = [
    ['l', 'r'],
    ['left', 'right'],
    ['lo', 'hi'],
    ['low', 'high'],
    ['start', 'end'],
  ];
  for (const [a, b] of pairs) {
    const va = ptrs[a];
    const vb = ptrs[b];
    if (typeof va === 'number' && typeof vb === 'number' && va >= 0 && vb < len && va <= vb) {
      return [va, vb];
    }
  }
  return null;
}

export const ArrayVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  selectedIds = [],
  errorTargetId = null,
  onTargetClick,
}) => {
  const { isDark } = useTheme();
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

  const windowRange = findWindowRange(frame.activePointers, arr.length);

  return (
    <div className="w-full h-full flex flex-col justify-end px-4 sm:px-8 pt-12 pb-6 select-none">
      {/* Subtle window span badge when sliding window / two-pointer bounds exist */}
      {windowRange && (
        <div className="w-full max-w-4xl mx-auto mb-2 flex justify-center">
          <div
            className={`inline-flex items-center gap-2 px-3 py-0.5 text-[11px] font-mono font-bold ${
              isDark
                ? 'rounded-[4px] bg-[#0E1F38] border border-dashed border-[#7FD8FF] text-[#7FD8FF]'
                : 'rounded-full bg-[#C9D9C8] border-[1.75px] border-[#1C2129] text-[#1C2129] shadow-[1.5px_1.5px_0_#1C2129]'
            }`}
          >
            <span>Window</span>
            <span>
              [{windowRange[0]} .. {windowRange[1]}]
            </span>
            <span className="opacity-70">len={windowRange[1] - windowRange[0] + 1}</span>
          </div>
        </div>
      )}

      <div className="w-full max-w-4xl mx-auto flex items-end justify-center gap-2 sm:gap-3 h-[285px] sm:h-[315px] relative">
        {/* Drafting baseline tick ruler in Dark Mode */}
        {isDark && (
          <div className="absolute left-0 right-0 bottom-[26px] h-[1px] bg-[#5A87A8]/60 pointer-events-none" />
        )}

        {arr.map((value, idx) => {
          const isErrorTarget = errorTargetId === idx;
          const isSelected = selectedIds.includes(idx);
          const role = isErrorTarget ? 'error' : highlightByIndex.get(idx);
          const palette = getRolePalette(role, isDark);
          const inWindow = windowRange !== null && idx >= windowRange[0] && idx <= windowRange[1];
          const isFocused = role === 'active' || role === 'pivot';
          const isCompared = role === 'compare';
          const heightPct = Math.max(
            14,
            Math.round(((hasNegative ? Math.abs(value) : Math.max(0, value)) / maxAbs) * 82)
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
              {/* Soft sage window wash (Light) or dashed cyan bay (Dark) */}
              {inWindow && (
                <div
                  className={`absolute -inset-x-1 -top-2 bottom-[26px] pointer-events-none transition-all ${
                    isDark
                      ? 'bg-[#7FD8FF]/[0.07] border-t border-dashed border-[#7FD8FF]/60'
                      : 'bg-[#C9D9C8]/45 rounded-t-[8px] border-t-2 border-dashed border-[#5B8A8C]/60'
                  }`}
                />
              )}

              {/* Floating pointer tags */}
              {ptrLabels.length > 0 && (
                <div
                  className="absolute -top-8 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 pointer-events-none"
                  style={{ transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                >
                  <div className="flex items-center gap-1">
                    {ptrLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className={`px-1.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wide whitespace-nowrap ${
                          isDark
                            ? 'rounded-[3px] bg-[#0E1F38] text-[#7FD8FF] border border-[#7FD8FF] shadow-[0_0_8px_rgba(127,216,255,0.3)]'
                            : 'rounded-[6px] bg-[#E6A832] text-[#1C2129] border-[1.75px] border-[#1C2129] shadow-[1.5px_1.5px_0_#1C2129]'
                        }`}
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                  <span
                    className="text-[10px] leading-none mt-0.5"
                    style={{ color: isDark ? '#7FD8FF' : '#1C2129' }}
                  >
                    ▼
                  </span>
                </div>
              )}

              {/* Value label above bar */}
              <span
                className="relative z-[2] mb-1.5 text-xs sm:text-sm font-mono font-bold tabular-nums"
                style={{
                  color: isDark
                    ? role === 'compare'
                      ? '#F2B84B'
                      : role === 'sorted'
                      ? '#5CE1C6'
                      : role === 'active' || role === 'pivot'
                      ? '#7FD8FF'
                      : '#EAF4FF'
                    : role === 'visited'
                    ? '#434A54'
                    : '#1C2129',
                  transform: palette.lift ? 'translateY(-8px)' : 'translateY(0)',
                  transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), color ${durationMs}ms ease`,
                }}
              >
                {value}
              </span>

              {/* Bar body */}
              <div
                className={`relative z-[2] w-full ${
                  isDark ? 'rounded-t-[3px] bp-hatch-fill' : 'rounded-t-[9px_11px_0_0]'
                } ${interactive ? 'group-hover:brightness-95' : ''} ${
                  isSelected
                    ? isDark
                      ? 'ring-2 ring-[#7FD8FF] ring-offset-2 ring-offset-[#0B172A]'
                      : 'ring-2 ring-[#5B8A8C] ring-offset-2 ring-offset-[#FFFDF8]'
                    : ''
                }`}
                style={{
                  height: `${heightPct}%`,
                  backgroundColor: palette.fill,
                  border: `${isDark ? '1.6px' : '2px'} solid ${palette.stroke}`,
                  borderBottomWidth: isDark ? '1.6px' : '2px',
                  boxShadow: palette.shadow,
                  transform: palette.lift ? 'translateY(-8px)' : 'translateY(0)',
                  transition: `height ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1), background-color ${durationMs}ms ease, box-shadow ${durationMs}ms ease, border-color ${durationMs}ms ease`,
                }}
              >
                {/* Blueprint corner crosshair ticks on active bars */}
                {isDark && isFocused && (
                  <>
                    <span className="absolute -top-1.5 -left-1.5 w-2.5 h-2.5 border-t border-l border-[#7FD8FF]" />
                    <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 border-t border-r border-[#7FD8FF]" />
                  </>
                )}
                {/* Blueprint amber chalk brackets on compare bars */}
                {isDark && isCompared && (
                  <>
                    <span className="absolute -top-2 inset-x-0 h-[1.5px] bg-[#F2B84B]" />
                    <span className="absolute -top-2 left-0 w-[1.5px] h-2 bg-[#F2B84B]" />
                    <span className="absolute -top-2 right-0 w-[1.5px] h-2 bg-[#F2B84B]" />
                  </>
                )}
                {/* Comic ink crosshatch side shading in light mode */}
                {!isDark && (
                  <div
                    className="absolute inset-y-0 right-0 w-[20%] pointer-events-none opacity-[0.12]"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(-45deg, transparent, transparent 3px, #1C2129 3px, #1C2129 4px)',
                    }}
                  />
                )}
              </div>

              {/* Index footer */}
              <span
                className={`relative z-[2] mt-2 text-[11px] font-mono font-bold tabular-nums px-1.5 py-0.5 ${
                  interactive
                    ? isDark
                      ? 'rounded-[3px] text-[#EAF4FF] bg-[#0E1F38] border border-[#5A87A8] group-hover:border-[#7FD8FF]'
                      : 'rounded-[5px] text-[#1C2129] bg-[#FFFDF8] border-[1.5px] border-[#1C2129] shadow-[1.5px_1.5px_0_#1C2129] group-hover:bg-[#F7E5BC]'
                    : isDark
                    ? 'text-[#6C89A8]'
                    : 'text-[#434A54]'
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
