import React, { useState } from 'react';
import { ArrowRight, BookOpen, Cpu, HardDrive, Layers, Sparkles } from 'lucide-react';
import { getRelatedEngineForCategory } from '../../engines/registry';
import { AlgorithmMeta } from '../../types/trace';

interface BlueprintViewProps {
  meta: AlgorithmMeta;
  onLaunchEngine: (algorithmId: string) => void;
}

const DIFF_COLORS: Record<AlgorithmMeta['difficulty'], string> = {
  Beginner: 'bg-[#dcf8e5] text-[#0f8a5f] border-[#1f1d2b]',
  Intermediate: 'bg-[#ddf0ff] text-[#2563eb] border-[#1f1d2b]',
  Advanced: 'bg-[#fff4c2] text-[#b45309] border-[#1f1d2b]',
  Expert: 'bg-[#ffe0e0] text-[#b91c1c] border-[#1f1d2b]',
};

export const BlueprintView: React.FC<BlueprintViewProps> = ({ meta, onLaunchEngine }) => {
  const [activePseudoLine, setActivePseudoLine] = useState(0);
  const related = getRelatedEngineForCategory(meta.category);

  return (
    <div className="w-full h-full stage-dot-grid overflow-y-auto p-6 sm:p-10">
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        {/* Header Card */}
        <div className="card bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="pill px-2.5 py-1 text-xs font-mono font-bold bg-[#ece6ff] text-[#1f1d2b] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              Blueprint Spec
            </span>
            <span className={`pill px-2.5 py-1 text-xs font-mono font-bold ${DIFF_COLORS[meta.difficulty]}`}>
              {meta.difficulty}
            </span>
            <span className="pill px-2.5 py-1 text-xs font-mono text-[#4a4760] bg-[#fffdf7]">
              {meta.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#1f1d2b] tracking-tight mb-3">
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
            <div
              key={stat.label}
              className={`card-flat ${stat.bg} shadow-[3px_3px_0_#1f1d2b] p-4 flex flex-col gap-1.5`}
            >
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
        <div className="card bg-[#fffdf7] overflow-hidden">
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
                      ? 'bg-[#fff4c2] border-l-4 border-[#1f1d2b] text-[#1f1d2b] font-bold'
                      : 'text-[#4a4760] hover:bg-[#f4f1fa] border-l-4 border-transparent'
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
            className="btn bg-[#8fe3a8] shrink-0"
          >
            Launch {related.meta.name}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
