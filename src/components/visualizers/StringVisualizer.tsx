import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { getRolePalette } from './visualizerTheme';

export const StringVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const { isDark } = useTheme();
  const text = String(frame.variables.text ?? '');
  const pattern = String(frame.variables.pattern ?? '');
  const offset = typeof frame.variables.offset === 'number' ? frame.variables.offset : Number(frame.activePointers.i ?? 0);
  const auxArr = frame.arrayState;
  const auxLabel = String(frame.variables.auxLabel ?? 'Auxiliary Table (LPS / Z / LCP / Radii)');

  const highlightMap = new Map<string, HighlightRole>();
  let hasAuxHighlights = false;
  for (const h of frame.highlights) {
    const key = String(h.id);
    highlightMap.set(key, h.role);
    if (key.startsWith('a')) hasAuxHighlights = true;
  }

  const pointerLabelsByIdx = new Map<number, string[]>();
  for (const [k, v] of Object.entries(frame.activePointers)) {
    if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < text.length) {
      const list = pointerLabelsByIdx.get(v) ?? [];
      list.push(k);
      pointerLabelsByIdx.set(v, list);
    }
  }

  const safeOffset = Math.max(0, Number.isFinite(offset) ? offset : 0);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 px-4 sm:px-8 py-6 overflow-x-auto select-none">
      {/* Text Tape */}
      <div className="flex flex-col items-start gap-2">
        <span
          className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
            isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'
          }`}
        >
          Text Stream (len={text.length})
        </span>
        <div className="flex items-end gap-1.5 pt-6">
          {text.split('').map((ch, idx) => {
            const isErr = errorTargetId === idx || errorTargetId === String(idx);
            const role = isErr ? 'error' : highlightMap.get(String(idx));
            const palette = getRolePalette(role, isDark);
            const ptrLabels = pointerLabelsByIdx.get(idx) ?? [];
            return (
              <button
                key={idx}
                type="button"
                disabled={!interactive}
                onClick={() => interactive && onTargetClick?.(idx)}
                className={`relative flex flex-col items-center gap-1 focus:outline-none ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
              >
                {ptrLabels.length > 0 && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-0.5 pointer-events-none z-10">
                    {ptrLabels.map((lbl) => (
                      <span
                        key={lbl}
                        className={`px-1 py-0.25 text-[9px] font-mono font-bold leading-tight whitespace-nowrap ${
                          isDark
                            ? 'rounded-[3px] bg-[#0E1F38] text-[#7FD8FF] border border-[#7FD8FF]'
                            : 'rounded-[4px] bg-[#E6A832] text-[#1C2129] border border-[#1C2129]'
                        }`}
                      >
                        {lbl}
                      </span>
                    ))}
                  </div>
                )}
                <div
                  style={{
                    backgroundColor: palette.fill,
                    borderColor: palette.stroke,
                    color: palette.text,
                    boxShadow: palette.shadow,
                    transform: palette.lift ? 'translateY(-4px)' : 'none',
                    transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                  className={`w-10 h-11 border-2 font-mono text-base font-bold flex items-center justify-center ${
                    isDark ? 'rounded-[4px] bp-hatch-fill' : 'rounded-[8px]'
                  }`}
                >
                  {ch}
                </div>
                <span className={`text-[10px] font-mono font-bold tabular-nums ${isDark ? 'text-[#6C89A8]' : 'text-[#434A54]'}`}>
                  {idx}
                </span>
              </button>
            );
          })}
        </div>

        {/* Aligned Pattern Tape */}
        {pattern.length > 0 && (
          <div className="mt-2 flex flex-col items-start gap-1.5">
            <span
              className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                isDark ? 'text-[#7FD8FF]' : 'text-[#5B8A8C]'
              }`}
            >
              Pattern Alignment (shift={safeOffset})
            </span>
            <div
              className={`flex items-center gap-1.5 ${
                isDark ? 'pt-1 border-t border-dashed border-[#7FD8FF]/70' : ''
              }`}
              style={{
                marginLeft: `${safeOffset * 46}px`,
                transition: `margin-left ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
              }}
            >
              {pattern.split('').map((ch, j) => {
                const role = highlightMap.get(`p${j}`);
                const palette = getRolePalette(role ?? 'visited', isDark);
                return (
                  <div key={j} className="flex flex-col items-center gap-1">
                    <div
                      style={{
                        backgroundColor: palette.fill,
                        borderColor: palette.stroke,
                        color: palette.text,
                        boxShadow: palette.shadow,
                      }}
                      className={`w-10 h-10 border-2 font-mono text-base font-bold flex items-center justify-center ${
                        isDark ? 'rounded-[4px] bp-hatch-fill' : 'rounded-[8px]'
                      }`}
                    >
                      {ch}
                    </div>
                    <span className={`text-[10px] font-mono font-bold tabular-nums ${isDark ? 'text-[#7FD8FF]' : 'text-[#5B8A8C]'}`}>
                      p[{j}]
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Optional Auxiliary Array */}
      {auxArr && auxArr.length > 0 && (
        <div
          className={`w-full max-w-3xl px-4 py-3 ${
            isDark
              ? 'rounded-[5px] bg-[#0E1F38] border border-[#5A87A8]'
              : 'rounded-[11px] bg-[#FFFDF8] border-2 border-[#1C2129] shadow-[2.5px_2.5px_0_#1C2129]'
          }`}
        >
          <div
            className={`text-[10px] font-mono uppercase tracking-wider font-bold mb-2 ${
              isDark ? 'text-[#F2B84B]' : 'text-[#D16A4C]'
            }`}
          >
            {auxLabel}
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {auxArr.map((v, idx) => {
              const role = hasAuxHighlights
                ? highlightMap.get(`a${idx}`)
                : highlightMap.get(`a${idx}`) ?? highlightMap.get(String(idx));
              const palette = getRolePalette(role, isDark);
              return (
                <div key={idx} className="flex flex-col items-center shrink-0">
                  <div
                    style={{
                      backgroundColor: palette.fill,
                      borderColor: palette.stroke,
                      color: palette.text,
                    }}
                    className={`w-10 h-9 border-2 font-mono text-sm font-bold tabular-nums flex items-center justify-center ${
                      isDark ? 'rounded-[3px]' : 'rounded-[6px]'
                    }`}
                  >
                    {v}
                  </div>
                  <span className={`mt-1 text-[10px] font-mono font-bold tabular-nums ${isDark ? 'text-[#6C89A8]' : 'text-[#434A54]'}`}>
                    [{idx}]
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Output Banner */}
      {frame.variables.output !== undefined && (
        <div
          className={`px-4 py-2 font-mono text-xs ${
            isDark
              ? 'rounded-[5px] bg-[#133B3B] border border-[#5CE1C6] text-[#5CE1C6]'
              : 'rounded-[9px] bg-[#D3E3E3] border-2 border-[#1C2129] shadow-[2px_2px_0_#1C2129] text-[#1C2129]'
          }`}
        >
          Output: <span className="font-bold">{String(frame.variables.output)}</span>
        </div>
      )}
    </div>
  );
};
