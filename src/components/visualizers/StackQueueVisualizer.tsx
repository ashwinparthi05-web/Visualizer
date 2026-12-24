import React from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

const TOKEN_STYLE: Record<HighlightRole, string> = {
  active: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] -translate-y-1.5 shadow-[3px_3px_0_#1f1d2b]',
  pivot: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  compare: 'bg-[#ffd84d] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  swap: 'bg-[#ff8c8c] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  sorted: 'bg-[#8fe3a8] border-[#1f1d2b] text-[#1f1d2b]',
  visited: 'bg-[#c3b1ff] border-[#1f1d2b] text-[#1f1d2b]',
  frontier: 'bg-[#ffb37a] border-[#1f1d2b] text-[#1f1d2b]',
  error: 'bg-[#ff7a7a] border-[#b91c1c] text-[#1f1d2b] animate-shake-error',
};

export const StackQueueVisualizer: React.FC<VisualizerProps> = ({ frame, durationMs }) => {
  const stream = String(frame.variables.stream ?? '');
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
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4a4760]">
          Expression Stream
        </span>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {stream.split('').map((ch, idx) => {
            const role = highlightMap.get(idx);
            const isPast = activeIdx >= 0 && idx < activeIdx;
            const cls = role
              ? TOKEN_STYLE[role]
              : isPast
              ? 'bg-[#dcf8e5] border-[#1f1d2b] text-[#0f8a5f]'
              : 'bg-white border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]';

            return (
              <div key={idx} className="flex flex-col items-center gap-1">
                <div
                  style={{ transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                  className={`w-12 h-12 rounded-xl border-2 font-mono text-xl font-bold flex items-center justify-center ${cls}`}
                >
                  {ch}
                </div>
                <span className="text-[10px] font-mono font-bold text-[#4a4760] tabular-nums">
                  {idx === activeIdx ? '▲' : idx}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Vertical LIFO Stack Chamber */}
      <div className="flex flex-col items-center gap-2">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2563eb]">
          LIFO Stack Chamber (depth: {stack.length})
        </span>
        <div className="w-44 min-h-[210px] rounded-b-2xl border-x-[2.5px] border-b-[2.5px] border-[#1f1d2b] bg-[#fff4c2]/55 shadow-[4px_4px_0_#1f1d2b] p-3 flex flex-col-reverse items-center gap-2 relative">
          {stack.length === 0 ? (
            <div className="my-auto text-xs font-mono font-bold text-[#77738c]">EMPTY</div>
          ) : (
            stack.map((item, idx) => {
              const isTop = idx === stack.length - 1;
              return (
                <div
                  key={`${item}-${idx}`}
                  style={{ transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                  className={`w-full py-2.5 rounded-lg border-2 border-[#1f1d2b] font-mono text-lg font-bold text-center text-[#1f1d2b] relative animate-fade-in shadow-[2px_2px_0_#1f1d2b] ${
                    isTop ? 'bg-[#8ecbff]' : 'bg-[#ece6ff]'
                  }`}
                >
                  {item}
                  {isTop && (
                    <span className="absolute -right-14 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded-md text-[10px] font-mono font-bold bg-[#ffd84d] text-[#1f1d2b] border-2 border-[#1f1d2b] shadow-[1.5px_1.5px_0_#1f1d2b]">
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
