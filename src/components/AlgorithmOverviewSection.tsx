import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Info, Play, Sparkles } from 'lucide-react';
import { getAlgorithmOverview } from '../data/algorithmOverviews';
import { AlgorithmEngine, AlgorithmInputValues } from '../types/trace';
import { playPointerTick } from '../utils/audio';
import { renderInlineCode } from '../utils/formatInlineCode';

interface AlgorithmOverviewSectionProps {
  engine: AlgorithmEngine;
  onApplyInput?: (next: AlgorithmInputValues) => void;
  arenaMode?: boolean;
}

const DIFFICULTY_BADGE: Record<string, string> = {
  Beginner: 'bg-[#dcf8e5] text-[#1f1d2b]',
  Intermediate: 'bg-[#ddf0ff] text-[#1f1d2b]',
  Advanced: 'bg-[#ece6ff] text-[#1f1d2b]',
  Expert: 'bg-[#ffe8d6] text-[#1f1d2b]',
};

export const AlgorithmOverviewSection: React.FC<AlgorithmOverviewSectionProps> = ({
  engine,
  onApplyInput,
  arenaMode = false,
}) => {
  const overview = useMemo(() => getAlgorithmOverview(engine), [engine]);
  const [edgeOpen, setEdgeOpen] = useState(true);
  const [loadedIdx, setLoadedIdx] = useState<number | null>(null);

  useEffect(() => {
    setLoadedIdx(null);
  }, [engine.meta.id]);

  const handleLoadEdgeCase = (idx: number, input: AlgorithmInputValues) => {
    if (!onApplyInput || arenaMode) return;
    onApplyInput(input);
    playPointerTick();
    setLoadedIdx(idx);
    window.setTimeout(() => {
      setLoadedIdx((cur) => (cur === idx ? null : cur));
    }, 1400);
  };

  const complexityRows: Array<{ label: string; value: string; note: string; bg: string }> = [
    {
      label: 'Best Case',
      value: engine.meta.timeComplexity.best,
      note: overview.complexityDetails.best,
      bg: 'bg-[#dcf8e5]',
    },
    {
      label: 'Average Case',
      value: engine.meta.timeComplexity.average,
      note: overview.complexityDetails.average,
      bg: 'bg-[#ddf0ff]',
    },
    {
      label: 'Worst Case',
      value: engine.meta.timeComplexity.worst,
      note: overview.complexityDetails.worst,
      bg: 'bg-[#ffe8d6]',
    },
    {
      label: 'Space Complexity',
      value: engine.meta.spaceComplexity,
      note: overview.complexityDetails.space,
      bg: 'bg-[#ece6ff]',
    },
  ];

  return (
    <div className="space-y-3 select-text">
      {/* Card 1: Algorithm Overview */}
      <div className="bg-white border-2 border-[#1f1d2b] rounded-[12px] p-3.5 shadow-[3px_3px_0_#1f1d2b] space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-[15px] leading-snug text-[#1f1d2b]">
              Algorithm Overview
            </h3>
            <p className="text-[10px] font-mono text-[#77738c] mt-0.5 truncate">
              {engine.meta.catalogNumber ? `#${String(engine.meta.catalogNumber).padStart(3, '0')} · ` : ''}
              {engine.meta.name}
            </p>
          </div>
          <span
            className={`shrink-0 px-2 py-0.5 rounded-full border-[1.5px] border-[#1f1d2b] text-[9px] font-mono font-bold uppercase ${
              DIFFICULTY_BADGE[engine.meta.difficulty] ?? 'bg-[#fff4c2] text-[#1f1d2b]'
            }`}
          >
            {engine.meta.difficulty}
          </span>
        </div>

        <p className="text-xs text-[#4a4760] leading-relaxed">{renderInlineCode(overview.intro)}</p>

        {/* How it works */}
        <div className="space-y-1.5">
          <h4 className="font-display font-bold text-xs text-[#1f1d2b]">How it works:</h4>
          <ol className="space-y-1.5">
            {overview.howItWorks.map((step, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-[#4a4760] leading-snug">
                <span className="shrink-0 w-4 h-4 mt-0.5 rounded-[5px] bg-[#fff4c2] border border-[#1f1d2b] text-[#1f1d2b] font-mono text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {i + 1}
                </span>
                <span>{renderInlineCode(step)}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Why / Core Intuition Callout */}
        <div className="bg-[#fff8cc] border-[1.5px] border-[#1f1d2b] rounded-[10px] p-2.5 space-y-1">
          <div className="flex items-center gap-1.5 font-display font-bold text-xs text-[#1f1d2b]">
            <Sparkles className="w-3.5 h-3.5 text-[#b45309] shrink-0" />
            <span>{overview.whyHeading}</span>
          </div>
          <p className="text-[11.5px] text-[#4a4760] leading-relaxed">{renderInlineCode(overview.whyBody)}</p>
        </div>

        {/* Complexity Analysis */}
        <div className="space-y-1.5">
          <h4 className="font-display font-bold text-xs text-[#1f1d2b]">Complexity Analysis:</h4>
          <ul className="space-y-1.5">
            {complexityRows.map((row) => (
              <li key={row.label} className="flex items-baseline gap-1.5 flex-wrap text-[11.5px] leading-snug">
                <span className="font-bold text-[#1f1d2b] shrink-0">• {row.label}:</span>
                <span
                  className={`px-1.5 py-0.5 rounded-[5px] border border-[#1f1d2b] font-mono text-[10px] font-bold text-[#1f1d2b] tabular-nums shrink-0 ${row.bg}`}
                >
                  {row.value}
                </span>
                <span className="text-[#4a4760]">— {row.note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Card 2: Collapsible Edge Cases & Examples */}
      <div className="bg-white border-2 border-[#1f1d2b] rounded-[12px] shadow-[3px_3px_0_#1f1d2b] overflow-hidden">
        <button
          type="button"
          onClick={() => setEdgeOpen((prev) => !prev)}
          className="w-full px-3.5 py-2.5 bg-[#fffdf7] hover:bg-[#fff4c2]/60 flex items-center justify-between gap-2 transition-colors border-b-2 border-[#1f1d2b]"
          style={{ borderBottomWidth: edgeOpen ? 2 : 0 }}
        >
          <span className="flex items-center gap-1.5 font-display font-bold text-xs text-[#1f1d2b]">
            <Info className="w-3.5 h-3.5 text-[#1f1d2b] shrink-0" />
            <span>Edge Cases &amp; Examples</span>
          </span>
          {edgeOpen ? (
            <ChevronUp className="w-4 h-4 text-[#4a4760] shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 text-[#4a4760] shrink-0" />
          )}
        </button>

        {edgeOpen && (
          <div className="p-3.5 space-y-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display font-bold text-xs text-[#1f1d2b]">Test These Edge Cases:</h4>
                {!arenaMode && onApplyInput && (
                  <span className="text-[10px] font-mono text-[#77738c]">Click to load</span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {overview.edgeCases.map((ec, idx) => {
                  const canLoad = Boolean(ec.input && onApplyInput && !arenaMode);
                  const isLoaded = loadedIdx === idx;

                  const content = (
                    <>
                      <div className="flex items-start justify-between gap-1.5">
                        <div className="min-w-0">
                          <span className="font-display font-bold text-[11px] text-[#1f1d2b]">
                            {ec.title}:
                          </span>{' '}
                          <span className="font-mono text-[10.5px] font-semibold text-[#4a4760] break-words">
                            {ec.example}
                          </span>
                        </div>
                        {canLoad && (
                          <span
                            className={`shrink-0 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-[5px] border border-[#1f1d2b] text-[9px] font-mono font-bold uppercase ${
                              isLoaded ? 'bg-[#8fe3a8] text-[#1f1d2b]' : 'bg-[#ffd84d] text-[#1f1d2b]'
                            }`}
                          >
                            {isLoaded ? (
                              <>
                                <Check className="w-2.5 h-2.5" /> Loaded
                              </>
                            ) : (
                              <>
                                <Play className="w-2 h-2 fill-current" /> Try
                              </>
                            )}
                          </span>
                        )}
                      </div>
                      <p className="text-[10.5px] text-[#77738c] leading-snug mt-1">
                        {ec.description}
                      </p>
                    </>
                  );

                  if (canLoad && ec.input) {
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleLoadEdgeCase(idx, ec.input!)}
                        className={`text-left rounded-[10px] border-[1.5px] border-[#1f1d2b] p-2.5 transition-all shadow-[1.5px_1.5px_0_#1f1d2b] hover:-translate-y-[1px] active:translate-y-0 ${
                          isLoaded ? 'bg-[#dcf8e5]' : 'bg-[#fffdf7] hover:bg-[#fff4c2]'
                        }`}
                      >
                        {content}
                      </button>
                    );
                  }

                  return (
                    <div
                      key={idx}
                      className="rounded-[10px] border-[1.5px] border-[#e7e4f0] bg-[#fffdf7] p-2.5"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Performance Tips */}
            <div className="space-y-1.5 pt-2 border-t border-[#e7e4f0]">
              <h4 className="font-display font-bold text-xs text-[#1f1d2b]">Performance Tips:</h4>
              <ul className="space-y-1">
                {overview.performanceTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-[11px] text-[#4a4760] leading-snug">
                    <span
                      className={`shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 border border-[#1f1d2b] ${
                        i % 2 === 0 ? 'bg-[#8fe3a8]' : 'bg-[#ffd84d]'
                      }`}
                    />
                    <span>{renderInlineCode(tip)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
