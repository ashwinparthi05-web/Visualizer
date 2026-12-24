import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { HighlightRole } from '../../types/trace';
import { VisualizerProps } from './ArrayVisualizer';
import { getRolePalette } from './visualizerTheme';

export const BitMathVisualizer: React.FC<VisualizerProps> = ({
  frame,
  durationMs,
  interactive = false,
  errorTargetId = null,
  onTargetClick,
}) => {
  const { isDark } = useTheme();
  const arr = frame.arrayState ?? [];
  const matrix = frame.matrixState;
  const formula = frame.variables.formula ? String(frame.variables.formula) : null;
  const binary = frame.variables.binary ? String(frame.variables.binary) : null;
  const arrayLabels =
    typeof frame.variables.arrayLabels === 'string'
      ? frame.variables.arrayLabels.split(',').map((s) => s.trim())
      : null;

  const highlightMap = new Map<string, HighlightRole>();
  for (const h of frame.highlights) {
    highlightMap.set(String(h.id), h.role);
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-6 px-4 sm:px-8 py-6 overflow-auto select-none">
      {/* Formula / Equation Banner */}
      {formula && (
        <div
          className={`px-5 py-2.5 font-mono text-sm sm:text-base font-bold tabular-nums ${
            isDark
              ? 'rounded-[5px] bg-[#102642] border border-[#7FD8FF] text-[#7FD8FF] shadow-[0_0_14px_rgba(127,216,255,0.2)]'
              : 'rounded-[11px] bg-[#F7E5BC] border-2 border-[#1C2129] shadow-[3px_3px_0_#1C2129] text-[#1C2129]'
          }`}
        >
          {formula}
        </div>
      )}

      {/* Binary Bit Strip */}
      {binary && (
        <div className="flex flex-col items-center gap-2">
          <span
            className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
              isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'
            }`}
          >
            Binary Register
          </span>
          <div className="flex items-center gap-1.5">
            {binary.split('').map((bit, idx) => {
              const isOne = bit === '1';
              const customRole = highlightMap.get(`b${idx}`);
              const palette = getRolePalette(customRole ?? (isOne ? 'sorted' : 'idle'), isDark);
              const bitPos = binary.length - 1 - idx;
              return (
                <div key={idx} className="flex flex-col items-center gap-1">
                  <div
                    style={{
                      backgroundColor: palette.fill,
                      borderColor: palette.stroke,
                      color: palette.text,
                      boxShadow: customRole || isOne ? palette.shadow : 'none',
                      transform: palette.lift ? 'translateY(-3px)' : 'none',
                      transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                    }}
                    className={`w-10 h-11 border-2 font-mono text-lg font-bold flex items-center justify-center tabular-nums ${
                      isDark ? 'rounded-[4px] bp-hatch-fill' : 'rounded-[8px]'
                    }`}
                  >
                    {bit}
                  </div>
                  <span className={`text-[9px] font-mono font-bold tabular-nums ${isDark ? 'text-[#6C89A8]' : 'text-[#434A54]'}`}>
                    b{bitPos}
                  </span>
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
            const palette = getRolePalette(role, isDark);
            return (
              <button
                key={idx}
                type="button"
                disabled={!interactive}
                onClick={() => interactive && onTargetClick?.(idx)}
                style={{
                  backgroundColor: palette.fill,
                  borderColor: palette.stroke,
                  color: palette.text,
                  boxShadow: palette.shadow,
                  transform: palette.lift ? 'scale(1.05)' : 'none',
                  transition: `all ${durationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`,
                }}
                className={`min-w-[52px] h-14 px-2 border-2 flex flex-col items-center justify-center font-mono tabular-nums ${
                  isDark ? 'rounded-[4px] bp-hatch-fill' : 'rounded-[10px]'
                } ${role === 'visited' ? 'line-through opacity-75' : ''} ${
                  interactive ? 'cursor-pointer hover:brightness-95' : 'cursor-default'
                }`}
              >
                <span className="text-sm font-bold leading-none">{val}</span>
                <span className="text-[9px] mt-1 font-bold opacity-75">
                  {arrayLabels && arrayLabels[idx] ? arrayLabels[idx] : `[${idx}]`}
                </span>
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
                <th className={`p-1.5 text-[10px] font-mono font-bold ${isDark ? 'text-[#7FD8FF]' : 'text-[#727780]'}`}>
                  idx
                </th>
                {matrix.colHeaders.map((c, j) => (
                  <th
                    key={j}
                    className={`px-2.5 py-1 text-[11px] font-mono font-bold ${
                      isDark
                        ? 'rounded-[3px] bg-[#133154] border border-[#5A87A8] text-[#7FD8FF]'
                        : 'rounded-[6px] bg-[#D3E3E3] border-2 border-[#1C2129] text-[#1C2129]'
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {matrix.cells.map((row, i) => (
                <tr key={i}>
                  <th
                    className={`px-2.5 py-1 text-[11px] font-mono font-bold whitespace-nowrap ${
                      isDark
                        ? 'rounded-[3px] bg-[#132A4A] border border-[#5A87A8] text-[#F2B84B]'
                        : 'rounded-[6px] bg-[#F7E5BC] border-2 border-[#1C2129] text-[#1C2129]'
                    }`}
                  >
                    {matrix.rowHeaders[i] ?? i}
                  </th>
                  {row.map((cell, j) => {
                    const role = highlightMap.get(`${i},${j}`);
                    const palette = getRolePalette(role, isDark);
                    return (
                      <td
                        key={j}
                        style={{
                          backgroundColor: palette.fill,
                          borderColor: palette.stroke,
                          color: palette.text,
                        }}
                        className={`min-w-[56px] px-2.5 py-2 border-2 text-center font-mono text-xs font-bold tabular-nums ${
                          isDark ? 'rounded-[3px]' : 'rounded-[7px]'
                        }`}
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
