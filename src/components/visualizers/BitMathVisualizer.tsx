import React from 'react';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';

const CELL_COLORS: Record<HighlightRole, string> = {
  active: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] scale-105',
  pivot: 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  compare: 'bg-[#ffd84d] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  swap: 'bg-[#ff8c8c] border-[#1f1d2b] text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]',
  sorted: 'bg-[#8fe3a8] border-[#1f1d2b] text-[#1f1d2b]',
  visited: 'bg-[#ece6ff] border-[#1f1d2b]/60 text-[#77738c] line-through',
  frontier: 'bg-[#ffb37a] border-[#1f1d2b] text-[#1f1d2b]',
  error: 'bg-[#ff7a7a] border-[#b91c1c] text-[#1f1d2b] animate-shake-error',
};

export const BitMathVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const arr = frame.arrayState ?? [];
  const matrix = frame.matrixState;
  const formula = frame.variables.formula ? String(frame.variables.formula) : null;
  const binary = frame.variables.binary ? String(frame.variables.binary) : null;

  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 px-4 sm:px-8 py-6 overflow-auto select-none">
      {/* Formula / Equation Banner */}
      {formula && (
        <div className="px-5 py-2.5 rounded-xl bg-[#fff4c2] border-2 border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] font-mono text-sm sm:text-base font-bold text-[#1f1d2b] tabular-nums">
          {formula}
        </div>
      )}

      {/* Binary Bit Strip */}
      {binary && (
        <div className="flex flex-col items-center gap-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#4a4760]">
            Binary Register
          </span>
          <div className="flex items-center gap-1.5">
            {binary.split('').map((bit, idx) => {
              const isOne = bit === '1';
              return (
                <div
                  key={idx}
                  className={`w-10 h-11 rounded-lg border-2 border-[#1f1d2b] font-mono text-lg font-bold flex items-center justify-center tabular-nums transition-all ${
                    isOne
                      ? 'bg-[#8fe3a8] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]'
                      : 'bg-white text-[#77738c]'
                  }`}
                >
                  {bit}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Grid / Buckets / Sieve Array */}
      {arr.length > 0 && (
        <div className="w-full max-w-4xl flex flex-wrap items-center justify-center gap-2">
          {arr.map((val, idx) => {
            const isErr = errorTargetId === idx || errorTargetId === String(idx);
            const role = isErr ? 'error' : highlightMap.get(String(idx));
            const cls = role ? CELL_COLORS[role] : 'bg-white border-[#1f1d2b] text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b]';
            return (
              <button
                key={idx}
                type="button"
                disabled={!interactive}
                onClick={() => interactive && onTargetClick?.(idx)}
                style={{ transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)` }}
                className={`min-w-[52px] h-14 px-2 rounded-xl border-2 flex flex-col items-center justify-center font-mono tabular-nums ${cls} ${
                  interactive ? 'cursor-pointer hover:bg-[#fff4c2]' : 'cursor-default'
                }`}
              >
                <span className="text-sm font-bold leading-none">{val}</span>
                <span className="text-[9px] text-[#4a4760] mt-1 font-bold">[{idx}]</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Optional Bucket / Sketch Table */}
      {matrix && (
        <div className="overflow-x-auto max-w-full">
          <table className="border-separate border-spacing-1.5">
            <thead>
              <tr>
                <th className="p-1.5 text-[10px] font-mono font-bold text-[#77738c]">idx</th>
                {matrix.colHeaders.map((c, j) => (
                  <th
                    key={j}
                    className="px-2.5 py-1 rounded-md bg-[#ddf0ff] border-2 border-[#1f1d2b] text-[11px] font-mono font-bold text-[#1f1d2b]"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.cells.map((row, i) => (
                <tr key={i}>
                  <th className="px-2.5 py-1 rounded-md bg-[#fff4c2] border-2 border-[#1f1d2b] text-[11px] font-mono font-bold text-[#1f1d2b] whitespace-nowrap">
                    {matrix.rowHeaders[i] ?? i}
                  </th>
                  {row.map((cell, j) => {
                    const role = highlightMap.get(`${i},${j}`);
                    const cls = role
                      ? CELL_COLORS[role]
                      : 'bg-white border-[#1f1d2b] text-[#1f1d2b]';
                    return (
                      <td
                        key={j}
                        className={`min-w-[56px] px-2.5 py-2 rounded-lg border-2 text-center font-mono text-xs font-bold tabular-nums ${cls}`}
                      >
                        {cell === null ? '—' : cell}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
