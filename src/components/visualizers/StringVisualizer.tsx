import React from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

const CHAR_STYLE: Record<HighlightRole, string> = {
  active: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] -translate-y-1 shadow-[3px_3px_0_#1f1d2b]',
  pivot: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  compare: 'bg-[#ffd84d] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  swap: 'bg-[#ff8c8c] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  sorted: 'bg-[#8fe3a8] border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]',
  visited: 'bg-[#ece6ff] border-[#1f1d2b] text-[#4a4760]',
  frontier: 'bg-[#ffb37a] border-[#1f1d2b] text-[#1f1d2b]',
  error: 'bg-[#ff7a7a] border-[#b91c1c] text-[#1f1d2b] animate-shake-error',
};

export const StringVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const text = String(frame.variables.text ?? '');
  const pattern = String(frame.variables.pattern ?? '');
  const offset = typeof frame.variables.offset === 'number' ? frame.variables.offset : Number(frame.activePointers.i ?? 0);
  const auxArr = frame.arrayState;
  const auxLabel = String(frame.variables.auxLabel ?? 'Auxiliary Table (LPS / Z / LCP / Radii)');

  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 px-4 sm:px-8 py-6 overflow-x-auto select-none">
      {/* Text Tape */}
      <div className="flex flex-col items-start gap-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4a4760]">
          Text Stream (len={text.length})
        </span>
        <div className="flex items-center gap-1.5">
          {text.split('').map((ch, idx) => {
            const isErr = errorTargetId === idx || errorTargetId === String(idx);
            const role = isErr ? 'error' : highlightMap.get(String(idx));
            const cls = role ? CHAR_STYLE[role] : 'bg-white border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]';
            return (
              <button
                key={idx}
                type="button"
                disabled={!interactive}
                onClick={() => interactive && onTargetClick?.(idx)}
                className={`flex flex-col items-center gap-1 focus:outline-none ${interactive ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div
                  style={{ transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                  className={`w-10 h-11 rounded-lg border-2 font-mono text-base font-bold flex items-center justify-center ${cls}`}
                >
                  {ch}
                </div>
                <span className="text-[10px] font-mono font-bold text-[#4a4760] tabular-nums">{idx}</span>
              </button>
            );
          })}
        </div>

        {/* Aligned Pattern Tape */}
        {pattern.length > 0 && (
          <div className="mt-2 flex flex-col items-start gap-1.5">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563eb]">
              Pattern Alignment (shift={Math.max(0, Number.isFinite(offset) ? offset : 0)})
            </span>
            <div
              className="flex items-center gap-1.5"
              style={{
                transform: `translateX(${Math.max(0, Number.isFinite(offset) ? offset : 0) * 46}px)`,
                transition: `transform ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
              }}
            >
              {pattern.split('').map((ch, j) => {
                const role = highlightMap.get(`p${j}`);
                const cls = role
                  ? CHAR_STYLE[role]
                  : 'bg-[#ddf0ff] border-[#1f1d2b] text-[#1f1d2b]';
                return (
                  <div key={j} className="flex flex-col items-center gap-1">
                    <div
                      className={`w-10 h-10 rounded-lg border-2 font-mono text-base font-bold flex items-center justify-center ${cls}`}
                    >
                      {ch}
                    </div>
                    <span className="text-[10px] font-mono font-bold text-[#2563eb] tabular-nums">p[{j}]</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Optional Auxiliary Array (LPS, Z-values, Suffix Array, Manacher Radii, etc.) */}
      {auxArr && auxArr.length > 0 && (
        <div className="w-full max-w-3xl rounded-xl bg-white border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] px-4 py-3">
          <div className="text-[10px] font-mono uppercase tracking-wider text-[#b45309] font-bold mb-2">
            {auxLabel}
          </div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {auxArr.map((v, idx) => {
              const role = highlightMap.get(`a${idx}`) ?? highlightMap.get(String(idx));
              const cls = role
                ? CHAR_STYLE[role]
                : 'bg-[#fffdf7] border-[#1f1d2b] text-[#1f1d2b]';
              return (
                <div key={idx} className="flex flex-col items-center shrink-0">
                  <div
                    className={`w-10 h-9 rounded-md border-2 font-mono text-sm font-bold tabular-nums flex items-center justify-center ${cls}`}
                  >
                    {v}
                  </div>
                  <span className="mt-1 text-[10px] font-mono font-bold text-[#4a4760] tabular-nums">[{idx}]</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Optional Output / Encoded Banner */}
      {frame.variables.output !== undefined && (
        <div className="px-4 py-2 rounded-lg bg-[#dcf8e5] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] font-mono text-xs text-[#1f1d2b]">
          Output: <span className="font-bold">{String(frame.variables.output)}</span>
        </div>
      )}
    </div>
  );
};
