import React, { useState } from 'react';
import { ArrowRight, BookOpen, Cpu, HardDrive, Layers, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getRelatedEngineForCategory } from '../../engines/registry';
import { AlgorithmMeta } from '../../types/trace';
import { BlueprintTapeCorners } from '../ThemeDecorations';

interface BlueprintViewProps {
  meta: AlgorithmMeta;
  onLaunchEngine: (algorithmId: string) => void;
}

const DIFF_STYLES: Record<AlgorithmMeta['difficulty'], { light: string; dark: string }> = {
  Beginner: {
    light: 'bg-[#D3E3E3] text-[#1C2129] border-[#1C2129]',
    dark: 'bg-[#133B3B] text-[#5CE1C6] border-[#5CE1C6]',
  },
  Intermediate: {
    light: 'bg-[#DFE9EE] text-[#1C2129] border-[#1C2129]',
    dark: 'bg-[#133154] text-[#7FD8FF] border-[#7FD8FF]',
  },
  Advanced: {
    light: 'bg-[#F7E5BC] text-[#1C2129] border-[#1C2129]',
    dark: 'bg-[#2B2414] text-[#F2B84B] border-[#F2B84B]',
  },
  Expert: {
    light: 'bg-[#F2D2C6] text-[#1C2129] border-[#1C2129]',
    dark: 'bg-[#402620] text-[#FF9466] border-[#FF9466]',
  },
};

export const BlueprintView: React.FC<BlueprintViewProps> = ({ meta, onLaunchEngine }) => {
  const { isDark } = useTheme();
  const [activePseudoLine, setActivePseudoLine] = useState(0);
  const related = getRelatedEngineForCategory(meta.category);

  return (
    <div className="w-full h-full stage-dot-grid overflow-y-auto p-6 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        {/* Header Card */}
        <div className="card relative p-6 sm:p-8">
          <BlueprintTapeCorners />
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="pill px-2.5 py-1 text-xs font-mono font-bold bg-[#ece6ff] text-[#1f1d2b] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Blueprint Spec
            </span>
            <span
              className={`pill px-2.5 py-1 text-xs font-mono font-bold ${
                isDark ? DIFF_STYLES[meta.difficulty].dark : DIFF_STYLES[meta.difficulty].light
              }`}
            >
              {meta.difficulty}
            </span>
            <span className="pill px-2.5 py-1 text-xs font-mono text-[#4a4760] bg-[#fffdf7]">
              {meta.category}
            </span>
          </div>

          <h1 className={`text-2xl sm:text-3xl font-bold tracking-tight mb-3 ${isDark ? 'text-[#EAF4FF] font-hand' : 'text-[#1C2129]'}`}>
            {meta.name}
          </h1>
          <p className="text-[#4a4760] text-sm sm:text-base leading-relaxed max-w-2xl">
            {meta.summary}
          </p>

          <div className="flex flex-wrap gap-2 mt-5">
            {meta.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-xs font-mono font-bold text-[#1f1d2b] bg-[#ddf0ff] border-2 border-[#1f1d2b]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Complexity Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Best Time', value: meta.timeComplexity.best, icon: Cpu, bg: 'bg-[#dcf8e5]', accent: 'text-[#0f8a5f]' },
            { label: 'Average Time', value: meta.timeComplexity.average, icon: Cpu, bg: 'bg-[#ddf0ff]', accent: 'text-[#2563eb]' },
            { label: 'Worst Time', value: meta.timeComplexity.worst, icon: Cpu, bg: 'bg-[#fff4c2]', accent: 'text-[#b45309]' },
            { label: 'Space', value: meta.spaceComplexity, icon: HardDrive, bg: 'bg-[#ece6ff]', accent: 'text-[#6d28d9]' },
          ].map((stat) => (
            <div key={stat.label} className={`card-flat ${stat.bg} p-4 flex flex-col gap-1.5`}>
              <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-[#4a4760]">
                <stat.icon className="w-3.5 h-3.5" />
                {stat.label}
              </div>
              <div className={`text-lg font-mono font-bold tabular-nums ${stat.accent}`}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Pseudocode Stepper */}
        <div className="card relative overflow-hidden">
          <BlueprintTapeCorners small />
          <div className="px-5 py-3 border-b-2 border-[#1f1d2b] bg-[#ece6ff] flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#1f1d2b]">
              <BookOpen className="w-4 h-4 text-[#2563eb]" />
              Canonical Pseudocode (Click any line to inspect)
            </div>
            <span className="text-[11px] font-mono font-bold text-[#4a4760]">
              Line {activePseudoLine + 1} / {meta.pseudocode.length}
            </span>
          </div>
          <div className="p-3 font-mono text-sm space-y-1">
            {meta.pseudocode.map((line, idx) => {
              const active = idx === activePseudoLine;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActivePseudoLine(idx)}
                  className={`w-full text-left flex items-center gap-4 px-3 py-2 rounded-lg transition-colors ${
                    active
                      ? isDark
                        ? 'bg-[#7FD8FF]/15 border-l-4 border-[#7FD8FF] text-[#EAF4FF] font-bold'
                        : 'bg-[#F7E5BC] border-l-4 border-[#1C2129] text-[#1C2129] font-bold'
                      : 'text-[#4a4760] hover:bg-[#ece6ff]/40 border-l-4 border-transparent'
                  }`}
                >
                  <span className="w-5 text-right text-xs text-[#77738c] tabular-nums select-none">
                    {idx + 1}
                  </span>
                  <span className="whitespace-pre">{line}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Launch Related Interactive Engine CTA */}
        <div className="card bg-[#fff4c2] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#b45309]">
              <Sparkles className="w-3.5 h-3.5" />
              Interactive Companion Available
            </div>
            <p className="text-sm text-[#4a4760]">
              Explore live 5-language step execution and play Game Arena challenges with{' '}
              <span className="text-[#1f1d2b] font-bold">{related.meta.name}</span>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onLaunchEngine(related.meta.id)}
            className="btn bg-[#ffd84d] shrink-0"
          >
            Launch {related.meta.name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
