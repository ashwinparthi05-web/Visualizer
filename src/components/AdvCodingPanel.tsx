import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDown, Code2, Eye, Layers, Sparkles } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { AlgorithmEngine, ExecutionFrame, LanguageKey } from '../types/trace';
import { renderInlineCode } from '../utils/formatInlineCode';
import { explainExecutionStep } from '../utils/stepCodeExplainer';
import { TOKEN_COLOR_CLASSES, tokenizeLine } from '../utils/syntaxHighlight';
import { themeSurface } from '../utils/themeColor';

interface AdvCodingPanelProps {
  engine: AlgorithmEngine;
  frames: ExecutionFrame[];
  recordedStepIndices: number[];
  currentStepIndex: number;
  language: LanguageKey;
  isPlaying?: boolean;
  onSelectStep?: (stepIndex: number) => void;
}

function formatLineBadge(lines: number[]): string {
  if (lines.length === 0) return 'L—';
  if (lines.length === 1) return `L${lines[0]}`;
  const first = lines[0];
  const last = lines[lines.length - 1];
  return last - first === lines.length - 1 ? `L${first}–${last}` : `L${lines.slice(0, 3).join(',')}`;
}

export const AdvCodingPanel: React.FC<AdvCodingPanelProps> = ({
  engine,
  frames,
  recordedStepIndices,
  currentStepIndex,
  language,
  isPlaying = false,
  onSelectStep,
}) => {
  const { isDark } = useTheme();
  const [autoFollow, setAutoFollow] = useState(true);
  const activeCardRef = useRef<HTMLDivElement | null>(null);

  const explanations = useMemo(() => {
    const total = frames.length;
    return recordedStepIndices
      .map((idx) => {
        const frame = frames[idx];
        if (!frame) return null;
        const prevFrame = idx > 0 ? frames[idx - 1] : undefined;
        return explainExecutionStep(engine, frame, prevFrame, language, total);
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [engine, frames, recordedStepIndices, language]);

  useEffect(() => {
    if (!autoFollow) return;
    activeCardRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [currentStepIndex, explanations.length, autoFollow]);

  return (
    <div className="flex flex-col gap-2.5 select-text">
      {/* Sticky Summary & Auto-Follow Bar */}
      <div className="sticky top-0 z-10 -mx-3.5 -mt-3.5 px-3.5 py-2 bg-[#fffdf7]/95 backdrop-blur-sm border-b-2 border-[#e7e4f0] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 min-w-0 flex-wrap">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ece6ff] border border-[#1f1d2b] text-[10px] font-mono font-bold text-[#1f1d2b] tabular-nums">
            <Code2 className="w-3 h-3 shrink-0" />
            {explanations.length} / {Math.max(1, frames.length)} steps logged
          </span>
          <span
            className={`px-2 py-0.5 rounded-full border text-[9.5px] font-mono font-bold ${
              isPlaying
                ? 'bg-[#dcf8e5] border-[#0f8a5f] text-[#0f8a5f]'
                : 'bg-[#fff4c2] border-[#1f1d2b]/40 text-[#4a4760]'
            }`}
          >
            {isPlaying ? '● Live recording' : 'Kept until next Play'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setAutoFollow((prev) => !prev)}
          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-[7px] border-[1.5px] border-[#1f1d2b] text-[10px] font-mono font-bold transition-colors ${
            autoFollow ? 'bg-[#ffd84d] text-[#1f1d2b]' : 'bg-white text-[#77738c]'
          }`}
          title="Auto-scroll to active step"
        >
          <ArrowDown className="w-3 h-3" />
          Auto-follow
        </button>
      </div>

      {/* Empty Fallback */}
      {explanations.length === 0 ? (
        <div className="rounded-[12px] border-2 border-dashed border-[#d5d0e3] bg-[#fffdf7] p-4 text-center space-y-1">
          <Sparkles className="w-4 h-4 mx-auto text-[#77738c]" />
          <p className="text-xs font-mono text-[#77738c]">
            Press Play or Step to record live step-by-step code explanations.
          </p>
        </div>
      ) : (
        <div className="space-y-2.5 pt-0.5">
          {explanations.map((exp) => {
            const isActive = exp.stepIndex === currentStepIndex;
            const clickable = Boolean(onSelectStep);
            const hasDeltas =
              exp.variableDiffs.length > 0 ||
              Boolean(exp.stackDelta) ||
              exp.metricsDelta.cmp > 0 ||
              exp.metricsDelta.swp > 0;

            return (
              <div
                key={exp.stepIndex}
                ref={isActive ? activeCardRef : undefined}
                role={clickable ? 'button' : undefined}
                tabIndex={clickable ? 0 : undefined}
                onClick={clickable ? () => onSelectStep?.(exp.stepIndex) : undefined}
                onKeyDown={
                  clickable
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectStep?.(exp.stepIndex);
                        }
                      }
                    : undefined
                }
                className={`rounded-[12px] border-2 p-3 space-y-2 transition-all ${
                  isActive
                    ? 'bg-[#fff8cc] border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b]'
                    : 'bg-white border-[#d5d0e3] hover:border-[#1f1d2b] hover:bg-[#fffdf7]'
                } ${clickable ? 'cursor-pointer' : ''}`}
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span
                      className={`px-2 py-0.5 rounded-[6px] border border-[#1f1d2b] text-[10px] font-mono font-bold tabular-nums ${
                        isActive ? 'bg-[#ffd84d] text-[#1f1d2b]' : 'bg-[#f4f1fa] text-[#1f1d2b]'
                      }`}
                    >
                      Step {exp.stepIndex + 1}
                    </span>
                    <span
                      className="px-2 py-0.5 rounded-[6px] border border-[#1f1d2b] text-[9.5px] font-mono font-bold uppercase text-[#1f1d2b]"
                      style={{ backgroundColor: themeSurface(exp.phaseBg, isDark) }}
                    >
                      {exp.phase}
                    </span>
                    <span className="px-1.5 py-0.5 rounded-[6px] bg-white border border-[#1f1d2b]/30 text-[9.5px] font-mono font-semibold text-[#4a4760] tabular-nums">
                      {formatLineBadge(exp.activeLines)}
                    </span>
                  </div>

                  {isActive && (
                    <span className="px-2 py-0.5 rounded-full bg-[#8fe3a8] border border-[#1f1d2b] text-[9px] font-mono font-bold uppercase text-[#1f1d2b]">
                      Active
                    </span>
                  )}
                </div>

                {/* Exact Executing Code Snippet */}
                {exp.snippetLines.length > 0 && (
                  <div className="rounded-[8px] border-[1.5px] border-[#1f1d2b]/70 bg-[#fffdf7] px-2 py-1.5 font-mono text-[11px] leading-snug overflow-x-auto">
                    {exp.snippetLines.map((sl) => (
                      <div key={sl.lineNum} className="flex items-start gap-2">
                        <span className="text-[#8f8aa3] select-none tabular-nums w-5 text-right shrink-0">
                          {sl.lineNum}
                        </span>
                        <code className="whitespace-pre">
                          {tokenizeLine(sl.text, language).map((tok, ti) => (
                            <span key={ti} className={TOKEN_COLOR_CLASSES[tok.type]}>
                              {tok.text}
                            </span>
                          ))}
                        </code>
                      </div>
                    ))}
                  </div>
                )}

                {/* In Code Explanation */}
                <div className="text-[11.5px] leading-snug text-[#1f1d2b]">
                  <span className="inline-flex items-center gap-1 font-mono font-bold text-[10px] uppercase text-[#6d28d9] mr-1.5">
                    <Code2 className="w-3 h-3 shrink-0" /> In Code:
                  </span>
                  <span className="text-[#312e42]">{renderInlineCode(exp.codeExplanation)}</span>
                </div>

                {/* In Visualizer Explanation */}
                <div className="text-[11.5px] leading-snug text-[#1f1d2b]">
                  <span className="inline-flex items-center gap-1 font-mono font-bold text-[10px] uppercase text-[#0f8a5f] mr-1.5">
                    <Eye className="w-3 h-3 shrink-0" /> In Visualizer:
                  </span>
                  <span className="text-[#4a4760]">{renderInlineCode(exp.visualizerExplanation)}</span>
                </div>

                {/* Changes Strip */}
                {hasDeltas && (
                  <div className="flex flex-wrap items-center gap-1 pt-1 border-t border-dashed border-[#e7e4f0]">
                    {exp.variableDiffs.slice(0, 5).map((diff) => (
                      <span
                        key={diff.key}
                        className={`px-1.5 py-0.5 rounded-[5px] border border-[#1f1d2b]/30 text-[9.5px] font-mono tabular-nums ${
                          diff.kind === 'changed'
                            ? 'bg-[#ece6ff] text-[#6d28d9] font-bold'
                            : 'bg-[#f4f1fa] text-[#4a4760] font-semibold'
                        }`}
                      >
                        {diff.kind === 'changed'
                          ? `${diff.key}: ${diff.prevValue}→${diff.nextValue}`
                          : `${diff.key}=${diff.nextValue}`}
                      </span>
                    ))}
                    {exp.stackDelta && (
                      <span
                        className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[5px] border border-[#1f1d2b]/40 text-[9.5px] font-mono font-bold ${
                          exp.stackDelta.action === 'push'
                            ? 'bg-[#ddf0ff] text-[#2251c7]'
                            : 'bg-[#ffe8d6] text-[#c2410c]'
                        }`}
                      >
                        <Layers className="w-2.5 h-2.5" />
                        {exp.stackDelta.action === 'push' ? 'push' : 'pop'} {exp.stackDelta.entry}
                      </span>
                    )}
                    {exp.metricsDelta.cmp > 0 && (
                      <span className="px-1.5 py-0.5 rounded-[5px] bg-[#fff4c2] border border-[#1f1d2b]/40 text-[9.5px] font-mono font-bold text-[#1f1d2b] tabular-nums">
                        +{exp.metricsDelta.cmp} CMP
                      </span>
                    )}
                    {exp.metricsDelta.swp > 0 && (
                      <span className="px-1.5 py-0.5 rounded-[5px] bg-[#ffe0e0] border border-[#1f1d2b]/40 text-[9.5px] font-mono font-bold text-[#b91c1c] tabular-nums">
                        +{exp.metricsDelta.swp} SWP
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
