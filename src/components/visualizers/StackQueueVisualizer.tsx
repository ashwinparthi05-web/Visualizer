import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { getRolePalette } from './visualizerTheme';

export const StackQueueVisualizer: React.FC<VisualizerProps> = ({ frame, durationMs }) => {
  const { isDark } = useTheme();
  const stream = String(frame.variables.stream ?? '');
  const tokens = stream.includes(' ') ? stream.trim().split(/\s+/).filter(Boolean) : stream.split('');
  const stack = frame.graphState?.queueOrStack ?? [];
  const activeIdx = typeof frame.activePointers.i === 'number' ? frame.activePointers.i : -1;

  const highlightMap = new Map<number, HighlightRole>();
  for (const h of frame.highlights) {
    if (typeof h.id === 'number') highlightMap.set(h.id, h.role);
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-8 px-4 py-6 select-none">
      {/* Input Token Tape */}
      <div className="w-full max-w-2xl flex flex-col items-center gap-2">
        <span
          className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
            isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'
          }`}
        >
          Expression Stream
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {tokens.map((ch, idx) => {
            const role = highlightMap.get(idx);
            const isPast = activeIdx >= 0 && idx < activeIdx;
            const palette = getRolePalette(role ?? (isPast ? 'sorted' : 'idle'), isDark);

            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  style={{
                    backgroundColor: palette.fill,
                    borderColor: palette.stroke,
                    color: palette.text,
                    boxShadow: palette.shadow,
                    transform: palette.lift ? 'translateY(-6px)' : 'none',
                    transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                  className={`min-w-[44px] h-12 px-2 border-2 font-mono text-lg font-bold flex items-center justify-center ${
                    isDark ? 'rounded-[4px] bp-hatch-fill' : 'rounded-[10px]'
                  }`}
                >
                  {ch}
                </div>
                <span
                  className={`text-[10px] font-mono font-bold tabular-nums ${
                    idx === activeIdx
                      ? isDark
                        ? 'text-[#7FD8FF]'
                        : 'text-[#D16A4C]'
                      : isDark
                      ? 'text-[#6C89A8]'
                      : 'text-[#434A54]'
                  }`}
                >
                  {idx === activeIdx ? '▲' : idx}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Vertical LIFO Stack Chamber */}
      <div className="flex flex-col items-center gap-2">
        <span
          className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
            isDark ? 'text-[#7FD8FF]' : 'text-[#5B8A8C]'
          }`}
        >
          LIFO Stack Chamber (depth: {stack.length})
        </span>
        <div
          className={`w-48 min-h-[210px] p-3 flex flex-col-reverse items-center gap-2 relative ${
            isDark
              ? 'rounded-b-[6px] border-x-[1.5px] border-b-[1.5px] border-[#7FD8FF] bg-[#0E1F38]/85 shadow-[0_0_20px_rgba(127,216,255,0.1)]'
              : 'rounded-b-[16px] border-x-[2.5px] border-b-[2.5px] border-[#1C2129] bg-[#F7E5BC]/55 shadow-[3.5px_3.5px_0_#1C2129]'
          }`}
        >
          {/* Ruler ticks in dark blueprint mode */}
          {isDark && (
            <div className="absolute -left-3 inset-y-2 flex flex-col justify-between pointer-events-none">
              {[0, 1, 2, 3, 4].map((t) => (
                <span key={t} className="w-2.5 h-[1px] bg-[#5A87A8]" />
              ))}
            </div>
          )}

          {stack.length === 0 ? (
            <div
              className={`my-auto text-xs font-mono font-bold ${
                isDark ? 'text-[#6C89A8]' : 'text-[#727780]'
              }`}
            >
              EMPTY
            </div>
          ) : (
            stack.map((item, idx) => {
              const isTop = idx === stack.length - 1;
              const palette = getRolePalette(isTop ? 'active' : 'visited', isDark);
              return (
                <div
                  key={`${item}-${idx}`}
                  style={{
                    backgroundColor: palette.fill,
                    borderColor: palette.stroke,
                    color: palette.text,
                    boxShadow: palette.shadow,
                    transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                  }}
                  className={`w-full py-2.5 border-2 font-mono text-lg font-bold text-center relative animate-fade-in ${
                    isDark ? 'rounded-[4px] bp-hatch-fill' : 'rounded-[9px]'
                  }`}
                >
                  {item}
                  {isTop && (
                    <span
                      className={`absolute -right-14 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-bold ${
                        isDark
                          ? 'rounded-[3px] bg-[#0E1F38] text-[#7FD8FF] border border-[#7FD8FF]'
                          : 'rounded-[6px] bg-[#E6A832] text-[#1C2129] border-[1.75px] border-[#1C2129] shadow-[1.5px_1.5px_0_#1C2129]'
                      }`}
                    >
                      TOP
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
