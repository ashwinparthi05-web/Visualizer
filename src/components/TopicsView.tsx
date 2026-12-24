import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Compass,
  Copy,
  FlaskConical,
  Gamepad2,
  Search,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  DSA_TOPICS,
  DSA_TOPIC_MAP,
  TOPIC_WEEKS,
} from '../data/dsaQuestContent';
import { TOKEN_COLOR_CLASSES, tokenizeLine } from '../utils/syntaxHighlight';
import { themeSurface } from '../utils/themeColor';
import { BlueprintCrosshair, BlueprintTapeCorners } from './ThemeDecorations';

interface TopicsViewProps {
  activeTopicSlug: string | null;
  completedSlugs: string[];
  onToggleComplete: (slug: string) => void;
  onSelectTopic: (slug: string | null) => void;
  onOpenStudio: (algoId: string) => void;
  onOpenLab: (labSlug: string) => void;
  onOpenGame: (gameSlug: string) => void;
}

export const TopicsView: React.FC<TopicsViewProps> = ({
  activeTopicSlug,
  completedSlugs,
  onToggleComplete,
  onSelectTopic,
  onOpenStudio,
  onOpenLab,
  onOpenGame,
}) => {
  const { isDark } = useTheme();
  const [query, setQuery] = useState('');
  const [codeLang, setCodeLang] = useState<'java' | 'cpp' | 'python'>('java');
  const [copied, setCopied] = useState(false);

  const doneSet = useMemo(() => new Set(completedSlugs), [completedSlugs]);
  const activeTopic = activeTopicSlug ? DSA_TOPIC_MAP.get(activeTopicSlug) : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DSA_TOPICS;
    return DSA_TOPICS.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.signals.some((s) => s.toLowerCase().includes(q))
    );
  }, [query]);

  if (activeTopic) {
    const isDone = doneSet.has(activeTopic.slug);
    const idx = DSA_TOPICS.findIndex((t) => t.slug === activeTopic.slug);
    const prev = DSA_TOPICS[(idx - 1 + DSA_TOPICS.length) % DSA_TOPICS.length];
    const next = DSA_TOPICS[(idx + 1) % DSA_TOPICS.length];
    const codeText = activeTopic.code[codeLang];
    const syntaxLang = codeLang === 'python' ? 'python' : codeLang === 'java' ? 'java' : 'c';

    const copyCode = async () => {
      try {
        await navigator.clipboard.writeText(codeText);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1200);
      } catch {
        // ignore
      }
    };

    return (
      <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectTopic(null)}
              className="btn btn-sm bg-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> All 22 Topics
            </button>

            <button
              type="button"
              onClick={() => onToggleComplete(activeTopic.slug)}
              className={`btn btn-sm ${isDone ? 'bg-[#8fe3a8]' : 'bg-[#ffd84d]'}`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              {isDone ? 'Completed!' : 'Mark Complete'}
            </button>
          </div>

          {/* Header Card */}
          <div
            className="card relative p-6 sm:p-8"
            style={{ backgroundColor: themeSurface(activeTopic.accentBg, isDark) }}
          >
            <BlueprintTapeCorners />
            <BlueprintCrosshair className="top-3 right-3" size={28} />
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="pill bg-white px-2.5 py-0.5 text-[11px] font-mono">
                #{activeTopic.num}
              </span>
              <span
                className={`pill px-2.5 py-0.5 text-[11px] font-mono ${
                  activeTopic.priority === 'MUST' ? 'bg-[#ff9ec4]' : 'bg-[#ddf0ff]'
                }`}
              >
                {activeTopic.priority}
              </span>
              <span className="text-xs font-mono text-[#4a4760]">{activeTopic.week}</span>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-5xl leading-none">{activeTopic.icon}</span>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#1f1d2b] leading-tight">
                  {activeTopic.title}
                </h1>
                <p className="text-lg text-[#4a4760] mt-2">{activeTopic.summary}</p>
              </div>
            </div>
          </div>

          {/* Cartoon Analogy */}
          <div className="card p-6 bg-[#fffdf7] space-y-2">
            <div className="text-xs font-mono uppercase tracking-wider text-[#77738c]">
              🎨 Cartoon Analogy
            </div>
            <p className="font-hand text-2xl text-[#1f1d2b] leading-snug">
              “{activeTopic.analogy}”
            </p>
          </div>

          {/* Signals + Thought Process */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="card p-5 space-y-3">
              <h2 className="text-lg font-bold text-[#1f1d2b]">🔔 When to use it</h2>
              <div className="flex flex-wrap gap-2">
                {activeTopic.signals.map((sig) => (
                  <span
                    key={sig}
                    className="pill px-3 py-1 text-xs font-mono bg-[#fff4c2] text-[#1f1d2b]"
                  >
                    {sig}
                  </span>
                ))}
              </div>
            </div>

            <div className="card p-5 space-y-3">
              <h2 className="text-lg font-bold text-[#1f1d2b]">🧠 Thought process</h2>
              <ol className="space-y-2 text-sm text-[#4a4760]">
                {activeTopic.thoughtSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#ffd84d] border-2 border-[#1f1d2b] text-[10px] font-bold text-[#1f1d2b] flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Code Template Card */}
          <div className="card overflow-hidden bg-[#fffdf7]">
            <div className="px-4 py-3 border-b-2 border-[#1f1d2b] bg-[#ece6ff] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {([
                  { id: 'java', label: '☕ Java' },
                  { id: 'cpp', label: '⚡ C++' },
                  { id: 'python', label: '🐍 Python' },
                ] as const).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setCodeLang(tab.id)}
                    className={`btn btn-sm ${codeLang === tab.id ? 'bg-[#ffd84d]' : 'bg-white'}`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <button type="button" onClick={copyCode} className="btn btn-sm bg-white">
                {copied ? <Check className="w-3.5 h-3.5 text-[#0f8a5f]" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <div className="p-5 overflow-x-auto font-mono text-[13px] leading-[1.7] bg-[#fffdf7]">
              {codeText.split('\n').map((line, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="w-7 pr-3 text-right text-[#8f8aa3] select-none tabular-nums shrink-0">
                    {idx + 1}
                  </span>
                  <code className="whitespace-pre">
                    {tokenizeLine(line, syntaxLang).map((tok, tIdx) => (
                      <span key={tIdx} className={TOKEN_COLOR_CLASSES[tok.type]}>
                        {tok.text}
                      </span>
                    ))}
                  </code>
                </div>
              ))}
            </div>
          </div>

          {/* Action Bridges */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenStudio(activeTopic.studioAlgoId)}
              className="btn bg-[#8ecbff]"
            >
              <FlaskConical className="w-4 h-4" /> Open in Visualizer Studio
            </button>
            {activeTopic.labSlug && (
              <button
                type="button"
                onClick={() => onOpenLab(activeTopic.labSlug!)}
                className="btn bg-[#8fe3a8]"
              >
                🧪 Race in Algo Lab
              </button>
            )}
            {activeTopic.gameSlug && (
              <button
                type="button"
                onClick={() => onOpenGame(activeTopic.gameSlug!)}
                className="btn bg-[#ffd84d]"
              >
                <Gamepad2 className="w-4 h-4" /> Play Related Game
              </button>
            )}
          </div>

          {/* Prev / Next Topic */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-[#d5d0e3]">
            <button type="button" onClick={() => onSelectTopic(prev.slug)} className="btn btn-sm bg-white">
              <ArrowLeft className="w-3.5 h-3.5" /> {prev.icon} {prev.title}
            </button>
            <button type="button" onClick={() => onSelectTopic(next.slug)} className="btn btn-sm bg-white">
              {next.icon} {next.title} <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const pct = Math.round((doneSet.size / DSA_TOPICS.length) * 100);

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
        {/* Hero Roadmap Banner */}
        <div
          className={`card relative p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
            isDark ? 'bp-hatch-fill' : 'comic-watercolor-card'
          }`}
        >
          <BlueprintTapeCorners />
          <BlueprintCrosshair className="top-3 right-3" size={30} />
          <div className="space-y-2.5 max-w-2xl relative z-[2]">
            <span
              className={`pill px-3 py-1 text-xs font-mono inline-flex items-center gap-1.5 ${
                isDark
                  ? 'bg-[#133154] border-[#5A87A8] text-[#7FD8FF]'
                  : 'bg-[#FFFDF8] border-[#1C2129] text-[#1C2129]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              6-WEEK ROADMAP
            </span>
            <h1
              className={`text-3xl sm:text-5xl font-bold leading-tight ${
                isDark ? 'text-[#EAF4FF] font-hand tracking-wide' : 'text-[#1C2129]'
              }`}
            >
              {isDark
                ? 'All 22 DSA topics, one blueprint at a time'
                : 'All 22 DSA topics, one cartoon at a time'}
            </h1>
            <p className={`text-base ${isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'}`}>
              Every topic has a real-life analogy, thought process, when-to-use signals, and
              Java / C++ / Python code — linked straight to our 200 visualizers &amp; 24 games.
            </p>
          </div>

          <div
            className={`card-flat relative z-[2] p-4 min-w-[220px] space-y-2 shrink-0 ${
              isDark ? 'bg-[#0E1F38]/95 border-[#5A87A8]' : 'bg-[#FFFDF8] shadow-[2.5px_2.5px_0_#1C2129]'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono font-bold">
              <span>Progress:</span>
              <span className={isDark ? 'text-[#7FD8FF]' : 'text-[#1C2129]'}>
                {doneSet.size} / {DSA_TOPICS.length}
              </span>
            </div>
            <div
              className={`h-3.5 overflow-hidden ${
                isDark
                  ? 'rounded-[3px] bg-[#0B172A] border border-[#5A87A8]'
                  : 'rounded-full bg-[#EFE8D9] border-2 border-[#1C2129]'
              }`}
            >
              <div
                className={`h-full transition-all duration-300 ${
                  isDark ? 'bg-[#5CE1C6]' : 'bg-[#5B8A8C]'
                }`}
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#77738c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics or signals (sorted, dp, bfs...)"
            className="w-full pl-10 pr-4 py-2.5 rounded-[12px] border-[2.5px] border-[#1f1d2b] bg-white text-sm font-medium text-[#1f1d2b] placeholder:text-[#77738c] focus:outline-none focus:shadow-[3px_3px_0_#1f1d2b]"
          />
        </div>

        {/* Grouped by Week */}
        {TOPIC_WEEKS.map((week) => {
          const items = filtered.filter((t) => t.week === week);
          if (items.length === 0) return null;
          return (
            <section key={week} className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1f1d2b] flex items-center gap-2">
                <span className="pill bg-[#ffd84d] px-3 py-0.5 text-xs font-mono">{items.length}</span>
                {week}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((t) => {
                  const done = doneSet.has(t.slug);
                  return (
                    <div
                      key={t.slug}
                      className="card card-hover p-5 flex flex-col justify-between gap-4 cursor-pointer overflow-hidden"
                      style={{
                        backgroundColor: isDark
                          ? done
                            ? 'rgba(19, 59, 59, 0.78)'
                            : 'rgba(14, 31, 56, 0.88)'
                          : done
                          ? '#D3E3E3'
                          : '#FFFDF8',
                      }}
                      onClick={() => onSelectTopic(t.slug)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && onSelectTopic(t.slug)}
                    >
                      {/* Subtle blueprint corner hatching */}
                      {isDark && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute bottom-0 right-0 w-16 h-16 opacity-25"
                          style={{
                            backgroundImage:
                              'repeating-linear-gradient(-45deg, transparent, transparent 4px, #7FD8FF 4px, #7FD8FF 5px)',
                            clipPath: 'polygon(100% 0, 100% 100%, 0 100%)',
                          }}
                        />
                      )}
                      <div className="space-y-2.5 relative z-[1]">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`w-9 h-9 rounded-[9px] flex items-center justify-center text-xl leading-none shrink-0 ${
                                isDark
                                  ? 'bg-[#133154] border border-[#5A87A8]'
                                  : 'bg-[#F7E5BC] border-[1.75px] border-[#1C2129]'
                              }`}
                            >
                              {t.icon}
                            </span>
                            <span
                              className={`px-2 py-0.5 text-[10px] font-mono font-bold ${
                                isDark
                                  ? 'rounded-[3px] bg-[#132A4A] border border-[#5A87A8] text-[#7FD8FF]'
                                  : t.priority === 'MUST'
                                  ? 'rounded-[6px] bg-[#E6A832] border-[1.5px] border-[#1C2129] text-[#1C2129]'
                                  : 'rounded-[6px] bg-[#EFE8D9] border-[1.5px] border-[#1C2129] text-[#1C2129]'
                              }`}
                            >
                              #{t.num} {t.priority}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleComplete(t.slug);
                            }}
                            title={done ? 'Mark incomplete' : 'Mark complete'}
                            className={`w-7 h-7 flex items-center justify-center shrink-0 transition-colors ${
                              isDark
                                ? done
                                  ? 'rounded-[4px] bg-[#5CE1C6]/25 border border-[#5CE1C6] text-[#5CE1C6]'
                                  : 'rounded-[4px] bg-[#0B172A] border border-[#5A87A8] hover:border-[#7FD8FF]'
                                : done
                                ? 'rounded-[7px] bg-[#5B8A8C] border-2 border-[#1C2129] text-[#FFFDF8]'
                                : 'rounded-[7px] bg-[#FFFDF8] border-2 border-[#1C2129] hover:bg-[#F7E5BC]'
                            }`}
                          >
                            {done && <Check className="w-4 h-4 stroke-[3]" />}
                          </button>
                        </div>

                        <h3 className={`text-lg font-bold leading-snug ${isDark ? 'text-[#EAF4FF]' : 'text-[#1C2129]'}`}>
                          {t.title}
                        </h3>
                        <p className={`text-sm ${isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'}`}>{t.summary}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 relative z-[1]">
                        {t.signals.slice(0, 3).map((sig) => (
                          <span
                            key={sig}
                            className={`px-2 py-0.5 text-[10px] font-mono font-semibold ${
                              isDark
                                ? 'rounded-[3px] bg-[#0B172A]/80 border border-[#5A87A8]/80 text-[#9FB9D3]'
                                : 'rounded-[6px] bg-[#EFE8D9] border border-[#1C2129]/75 text-[#1C2129]'
                            }`}
                          >
                            {sig}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
