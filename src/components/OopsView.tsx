import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  FlaskConical,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { BigOOwl } from './CartoonCharacters';
import { OopCardAnimationPreview } from './OopCardMiniAnimations';
import { OopExecutionWireDiagram } from './OopExecutionWireDiagram';
import { OopWireVisualizer } from './OopWireVisualizer';
import { RichText, stripMarkdown } from './RichText';
import {
  OOP_LANGUAGES,
  OOP_TIERS,
  OOP_TOPICS,
  OOP_TOPIC_MAP,
  OopLanguageKey,
  OopTierId,
  TOTAL_OOP_SUBTYPES,
  loadOopExplored,
  loadOopUserNotes,
  saveOopExplored,
  saveOopUserNote,
} from '../data/oopTopics';
import { LanguageKey } from '../types/trace';
import { TOKEN_COLOR_CLASSES, tokenizeLine } from '../utils/syntaxHighlight';

interface OopsViewProps {
  activeTopicSlug: string | null;
  onSelectTopic: (slug: string | null) => void;
  preferredLanguage: LanguageKey;
  onOpenStudio: (algoId: string) => void;
}

const DESIGN_CLASSICS = [
  { name: 'LRU Cache', icon: '🚪', algoId: 'lru-cache', desc: 'Doubly Linked List + HashMap achieving O(1) `get` & `put`.' },
  { name: 'Min Stack', icon: '🥞', algoId: 'min-max-stack', desc: 'Track running minimum at every stack frame in O(1).' },
  { name: 'Trie (Prefix Tree)', icon: '🔤', algoId: 'standard-trie', desc: 'Encapsulated tree nodes answering autocomplete in O(L).' },
  { name: 'Binary Min Heap', icon: '⛰️', algoId: 'binary-min-heap', desc: 'Array-backed priority queue with `siftUp` / `siftDown` invariants.' },
];

const TAKEAWAY_DOODLES = ['⭐', '✏️', '⚡', '💡', '🎯'];
const TAKEAWAY_DOODLE_BG = ['#FFF4C2', '#C5E4FF', '#C3F5D5', '#EFEAFF', '#FFD8BE'];
const SPIRAL_RINGS = Array.from({ length: 12 }, (_, i) => i);
const OOP_DARK_ACCENTS = ['#7fd8ff', '#f2b84b', '#5ce1c6', '#b9a8ff', '#ff9466', '#ff7b9a'];

const TIER_MAP = new Map(OOP_TIERS.map((t) => [t.id, t]));

export const OopsView: React.FC<OopsViewProps> = ({
  activeTopicSlug,
  onSelectTopic,
  preferredLanguage,
  onOpenStudio,
}) => {
  const { isDark } = useTheme();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [exploredSlugs, setExploredSlugs] = useState<string[]>(() => loadOopExplored());
  const [userNotes, setUserNotes] = useState<Record<string, string>>(() => loadOopUserNotes());
  const [oopLang, setOopLang] = useState<OopLanguageKey>(() => preferredLanguage);
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<'all' | OopTierId>('all');
  const [activeSubTypeIndex, setActiveSubTypeIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [mobilePane, setMobilePane] = useState<'both' | 'viz' | 'code'>('both');

  const activeTopic = activeTopicSlug ? OOP_TOPIC_MAP.get(activeTopicSlug) ?? null : null;

  useEffect(() => {
    setActiveSubTypeIndex(0);
    setStepIndex(0);
    setCopied(false);
    setFlippedCards({});
    setMobilePane('both');
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTopicSlug]);

  const handleSelectSubType = (idx: number) => {
    setActiveSubTypeIndex(idx);
    setStepIndex(0);
    setCopied(false);
  };

  const handleToggleExplored = (slug: string) => {
    setExploredSlugs((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      saveOopExplored(next);
      return next;
    });
  };

  const handleNoteChange = (slug: string, value: string) => {
    setUserNotes((prev) => ({ ...prev, [slug]: value }));
    saveOopUserNote(slug, value);
  };

  const filteredTopics = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OOP_TOPICS.filter((topic) => {
      if (tierFilter !== 'all' && topic.tier !== tierFilter) return false;
      if (!q) return true;
      return (
        topic.title.toLowerCase().includes(q) ||
        topic.shortDesc.toLowerCase().includes(q) ||
        topic.summary.toLowerCase().includes(q) ||
        topic.tier.toLowerCase().includes(q) ||
        topic.subTypes.some(
          (st) =>
            st.title.toLowerCase().includes(q) ||
            st.shortLabel.toLowerCase().includes(q) ||
            st.tagline.toLowerCase().includes(q)
        )
      );
    });
  }, [searchQuery, tierFilter]);

  const exploredSet = useMemo(() => new Set(exploredSlugs), [exploredSlugs]);
  const exploredPct = OOP_TOPICS.length > 0 ? Math.round((exploredSlugs.length / OOP_TOPICS.length) * 100) : 0;

  // ================= VIEW 2: TOPIC VISUALIZER & NOTES PAGE =================
  if (activeTopic) {
    const tier = TIER_MAP.get(activeTopic.tier)!;
    const topicPos = OOP_TOPICS.findIndex((t) => t.slug === activeTopic.slug);
    const prevTopic = topicPos > 0 ? OOP_TOPICS[topicPos - 1] : null;
    const nextTopic = topicPos >= 0 && topicPos < OOP_TOPICS.length - 1 ? OOP_TOPICS[topicPos + 1] : null;
    const safeSubIdx = Math.min(activeSubTypeIndex, Math.max(0, activeTopic.subTypes.length - 1));
    const activeSubType = activeTopic.subTypes[safeSubIdx];
    const safeStep = Math.min(stepIndex, Math.max(0, activeSubType.steps.length - 1));
    const currentStep = activeSubType.steps[safeStep];
    const highlightedLines = new Set(currentStep?.lineMap[oopLang] ?? []);
    const activeLangMeta = OOP_LANGUAGES.find((l) => l.id === oopLang)!;
    const isExplored = exploredSet.has(activeTopic.slug);
    const noteText = userNotes[activeTopic.slug] ?? '';
    const { deepNotes } = activeSubType;

    const handleCopyCode = async () => {
      try {
        await navigator.clipboard.writeText(activeSubType.code[oopLang]);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1400);
      } catch {
        setCopied(false);
      }
    };

    return (
      <div ref={scrollContainerRef} className="flex-1 overflow-y-auto oop-graph-paper">
        {/* Sticky Sub-Header */}
        <div className="sticky top-0 z-20 glass-panel border-b-2 border-[#1E1B24] px-4 sm:px-6 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => onSelectTopic(null)}
                className="btn btn-sm bg-white shrink-0"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to All Topics
              </button>
              <span
                className="hidden sm:inline-flex w-9 h-9 rounded-[11px] border-2 border-[#1E1B24] items-center justify-center text-lg shrink-0"
                style={{ backgroundColor: themeSurface(tier.badgeBg, isDark) }}
              >
                {activeTopic.badge}
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="text-base sm:text-lg font-bold text-[#1E1B24] truncate leading-tight">
                    <RichText text={activeTopic.title} />
                  </h2>
                  <span
                    className="hidden md:inline-block px-2 py-0.5 rounded-full border-[1.5px] border-[#1E1B24] text-[10px] font-mono font-bold text-[#1E1B24]"
                    style={{ backgroundColor: themeSurface(tier.pillBg, isDark) }}
                  >
                    {tier.label} · {activeTopic.subTypes.length} sub-types
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => handleToggleExplored(activeTopic.slug)}
                className={`btn btn-sm ${isExplored ? 'bg-[#C3F5D5]' : 'bg-white'}`}
              >
                <Check className="w-3.5 h-3.5" />
                {isExplored ? 'Explored' : 'Mark Explored'}
              </button>
              {prevTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(prevTopic.slug)}
                  className="btn btn-sm bg-white"
                  title={stripMarkdown(prevTopic.title)}
                >
                  ← Prev Topic
                </button>
              )}
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(nextTopic.slug)}
                  className="btn btn-sm bg-[#FFE047]"
                  title={stripMarkdown(nextTopic.title)}
                >
                  Next Topic →
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 animate-fade-in">
          {/* Analogy / Concept Intro Card */}
          <section className="relative rounded-[20px] border-2 border-[#1E1B24] shadow-[4px_4px_0_#1E1B24] bg-[#FFF8CC] p-5 sm:p-6 flex flex-col md:flex-row gap-5 items-start justify-between">
            <span
              aria-hidden="true"
              className="oop-masking-tape hidden sm:block absolute -top-2.5 right-8 w-20 h-5 rounded-[3px] bg-[#C3F5D5]/90 rotate-3 pointer-events-none"
            />
            <div className="flex items-start gap-4 flex-1 min-w-0">
              <div
                className="w-14 h-14 rounded-[16px] border-2 border-[#1E1B24] shadow-[2px_2px_0_#1E1B24] flex items-center justify-center text-3xl shrink-0"
                style={{ backgroundColor: themeSurface(tier.badgeBg, isDark) }}
              >
                {activeTopic.badge}
              </div>
              <div className="space-y-2 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="px-2.5 py-0.5 rounded-full border-[1.5px] border-[#1E1B24] text-[10px] font-mono font-bold uppercase text-[#1E1B24]"
                    style={{ backgroundColor: themeSurface(tier.badgeBg, isDark) }}
                  >
                    {tier.emoji} {tier.label} · Topic {topicPos + 1}/{OOP_TOPICS.length}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full border-[1.5px] border-[#1E1B24] bg-white text-[10px] font-mono font-bold text-[#6d28d9]">
                    {activeTopic.subTypes.length} deep sub-types
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#1E1B24] leading-tight">
                  <span className="oop-highlight-title"><RichText text={activeTopic.title} /></span>
                </h1>
                <p className="font-hand text-xl sm:text-2xl text-[#1E1B24] leading-snug">
                  “<RichText text={activeTopic.analogy} />”
                </p>
                <p className="text-sm text-[#4a4760] leading-relaxed max-w-3xl">
                  <RichText text={activeTopic.summary} />
                </p>
                <div className="pt-1 flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1.5 flex-wrap px-3 py-1 rounded-full bg-white border-[1.5px] border-[#1E1B24] text-xs text-[#1E1B24]">
                    <Sparkles className="w-3.5 h-3.5 text-[#8b3fd9] shrink-0" />
                    <strong className="font-semibold">DSA &amp; Interview Link:</strong>
                    <span><RichText text={activeTopic.dsaConnection} /></span>
                  </span>
                </div>
              </div>
            </div>

            {activeTopic.studioAlgoId && (
              <button
                type="button"
                onClick={() => onOpenStudio(activeTopic.studioAlgoId!)}
                className="btn bg-[#C5E4FF] text-sm shrink-0"
              >
                <FlaskConical className="w-4 h-4" />
                {activeTopic.studioAlgoLabel ?? 'Inspect in Studio'}
              </button>
            )}
          </section>

          {/* Sub-Type Switcher Pill Bar (Directly below Topic Intro Card) */}
          <section className="rounded-[18px] border-2 border-[#1E1B24] shadow-[4px_4px_0_#1E1B24] bg-white p-4 space-y-3">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2 flex-wrap min-w-0">
                <span className="px-2.5 py-0.5 rounded-full border-[1.5px] border-[#1E1B24] bg-[#EFEAFF] text-[11px] font-mono font-bold text-[#6d28d9] tabular-nums">
                  📌 Sub-Types ({safeSubIdx + 1} / {activeTopic.subTypes.length})
                </span>
                <span className="text-xs sm:text-sm font-bold text-[#1E1B24]">
                  <RichText text={activeSubType.title} />
                </span>
                <span className="text-xs text-[#4a4760] hidden md:inline">
                  — <RichText text={activeSubType.tagline} />
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleSelectSubType(Math.max(0, safeSubIdx - 1))}
                  disabled={safeSubIdx === 0}
                  className="btn btn-sm bg-white"
                  aria-label="Previous sub-type"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSelectSubType(Math.min(activeTopic.subTypes.length - 1, safeSubIdx + 1))
                  }
                  disabled={safeSubIdx >= activeTopic.subTypes.length - 1}
                  className="btn btn-sm bg-white"
                  aria-label="Next sub-type"
                >
                  →
                </button>
              </div>
            </div>

            <div className="overflow-x-auto pb-1.5 flex items-center gap-2">
              {activeTopic.subTypes.map((st, idx) => {
                const isActive = idx === safeSubIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => handleSelectSubType(idx)}
                    className={`shrink-0 px-3.5 py-2 rounded-[14px] border-2 text-xs sm:text-[13px] font-bold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#FFE047] border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] text-[#1E1B24] -translate-y-0.5'
                        : 'bg-[#FDFCF9] border-[#1E1B24] shadow-[1.5px_1.5px_0_#1E1B24] text-[#4a4760] hover:bg-[#EFEAFF] hover:text-[#1E1B24]'
                    }`}
                  >
                    {stripMarkdown(st.shortLabel)}
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#4a4760] md:hidden leading-snug">
              <RichText text={activeSubType.tagline} />
            </p>
          </section>

          {/* Mobile Pane Switcher (below lg) */}
          <div className="flex lg:hidden items-center gap-2">
            {(
              [
                { id: 'both', label: 'Stacked' },
                { id: 'viz', label: 'Visualizer' },
                { id: 'code', label: 'Code' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMobilePane(opt.id)}
                className={`btn btn-sm flex-1 ${mobilePane === opt.id ? 'bg-[#FFE047]' : 'bg-white'}`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* 2-Column Side-by-Side Workspace (Desktop) */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            {/* Left Column: Unified Interactive Visualizer Card */}
            <div className={mobilePane === 'code' ? 'hidden lg:flex lg:flex-col' : 'flex flex-col'}>
              <OopWireVisualizer
                topicTitle={activeTopic.title}
                cacheKey={`${activeTopic.slug}-${activeSubType.id}`}
                subType={activeSubType}
                stepIndex={safeStep}
                onStepChange={setStepIndex}
              />
            </div>

            {/* Right Column: macOS-Style 5-Language Code Window */}
            <div
              className={`rounded-[20px] border-2 border-[#1E1B24] shadow-[4px_4px_0_#1E1B24] bg-white overflow-hidden flex-col h-full ${
                mobilePane === 'viz' ? 'hidden lg:flex' : 'flex'
              }`}
            >
              {/* macOS Top Bar */}
              <div className="px-3.5 py-2.5 border-b-2 border-[#1E1B24] bg-[#F7F5EE] flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                    <span className="w-3 h-3 rounded-full bg-[#FF6B6B] border-[1.5px] border-[#1E1B24]" />
                    <span className="w-3 h-3 rounded-full bg-[#FFE047] border-[1.5px] border-[#1E1B24]" />
                    <span className="w-3 h-3 rounded-full bg-[#8FE3A8] border-[1.5px] border-[#1E1B24]" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#1E1B24] truncate">
                    {activeSubType.id}
                    {activeLangMeta.fileExt}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E4FBE9] border-[1.5px] border-[#1E1B24] text-[10.5px] font-mono font-bold text-[#0f8a5f] tabular-nums">
                    Synced · Step {safeStep + 1}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="btn btn-sm bg-white"
                    title="Copy code"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#0f8a5f]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* 5-Language Switcher: Python, C, C#, Java, Rust */}
              <div className="px-3 py-2 border-b-2 border-[#1E1B24] bg-[#EFEAFF] flex items-center gap-1.5 flex-wrap">
                {OOP_LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => setOopLang(lang.id)}
                    className={`px-2.5 py-1 rounded-[10px] text-xs font-semibold border-2 transition-all flex items-center gap-1 ${
                      oopLang === lang.id
                        ? 'bg-[#FFE047] border-[#1E1B24] shadow-[2px_2px_0_#1E1B24] text-[#1E1B24]'
                        : 'bg-white border-transparent text-[#4a4760] hover:border-[#1E1B24] hover:text-[#1E1B24]'
                    }`}
                  >
                    <span>{lang.icon}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>

              {/* Highlighted Code Body */}
              <div className="flex-1 bg-[#FFFDF7] font-mono text-xs sm:text-[12.5px] leading-relaxed overflow-x-auto py-3.5 min-h-[260px]">
                {activeSubType.code[oopLang].split('\n').map((line, i) => {
                  const lineNo = i + 1;
                  const isActive = highlightedLines.has(lineNo);
                  return (
                    <div
                      key={i}
                      className={`flex px-2 py-0.5 transition-colors ${
                        isActive
                          ? 'bg-[#FFF4C2] border-l-4 border-[#1E1B24] pl-1.5'
                          : 'border-l-4 border-transparent'
                      }`}
                    >
                      <span
                        className={`w-7 pr-2.5 text-right select-none shrink-0 tabular-nums ${
                          isActive ? 'text-[#1E1B24] font-bold' : 'text-[#8f8aa3]'
                        }`}
                      >
                        {lineNo}
                      </span>
                      <code className="whitespace-pre">
                        {tokenizeLine(line, oopLang).map((tok, ti) => (
                          <span key={ti} className={TOKEN_COLOR_CLASSES[tok.type]}>
                            {tok.text}
                          </span>
                        ))}
                      </code>
                    </div>
                  );
                })}
              </div>

              {/* Language Idiom Footer */}
              <div className="px-4 py-3 border-t-2 border-[#1E1B24] bg-[#E5F3FF] space-y-1">
                <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#2251c7]">
                  {activeLangMeta.icon} {activeLangMeta.label} Idiom Note · {stripMarkdown(activeSubType.shortLabel)}
                </div>
                <p className="text-xs text-[#1E1B24] leading-relaxed">
                  <RichText text={activeSubType.idiomNotes[oopLang]} />
                </p>
              </div>
            </div>
          </section>

          {/* Full-Width Spiral-Bound Handwritten Study Notes Page */}
          <section className="relative pt-3">
            {/* Two Angled Pastel Masking-Tape Strips on Top Corners */}
            <span
              aria-hidden="true"
              className="oop-masking-tape absolute top-0.5 left-7 sm:left-10 w-24 h-6 rounded-[3px] bg-[#FFE88A]/90 -rotate-12 z-10 pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="oop-masking-tape absolute top-0.5 right-7 sm:right-10 w-24 h-6 rounded-[3px] bg-[#C3F5D5]/90 rotate-12 z-10 pointer-events-none"
            />

            <div className="oop-spiral-notebook relative overflow-hidden p-5 sm:p-7 md:pl-14 space-y-6">
              {/* Left-Edge Spiral Binding Rings & Punch Holes */}
              <div
                aria-hidden="true"
                className="hidden md:flex flex-col justify-between items-center absolute left-2 top-8 bottom-8 w-7 pointer-events-none z-10"
              >
                {SPIRAL_RINGS.map((ring) => (
                  <div key={ring} className="relative flex items-center">
                    <span className="w-5 h-2 rounded-full bg-gradient-to-b from-[#e2e8f0] via-[#cbd5e1] to-[#64748b] border border-[#1E1B24] -ml-3 shadow-sm" />
                    <span className="w-3 h-3 rounded-full bg-[#FDFCF9] border-[1.5px] border-[#1E1B24] -ml-1.5" />
                  </div>
                ))}
              </div>
              {/* Subtle Notebook Pink Margin Rule */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-11 top-0 bottom-0 w-[1.5px] bg-[#F5A8B8]/70 pointer-events-none"
              />

              {/* Highlighter-Underlined Heading */}
              <div className="flex items-center justify-between gap-3 flex-wrap pt-1">
                <h2 className="text-xl sm:text-2xl font-bold text-[#1E1B24] leading-snug">
                  <span className="mr-1.5">📓</span>
                  <span className="oop-highlight-title">
                    Handwritten Study Notes &amp; Execution Wire Diagram
                  </span>
                </h2>
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="pill px-3 py-1 text-[11px] font-mono font-bold text-[#1E1B24]"
                    style={{ backgroundColor: themeSurface(tier.pillBg, isDark) }}
                  >
                    {stripMarkdown(activeSubType.shortLabel)}
                  </span>
                  <span className="pill bg-white px-3 py-1 text-[11px] font-mono font-bold text-[#4a4760]">
                    {activeLangMeta.icon} {activeLangMeta.label} synced
                  </span>
                </div>
              </div>

              {/* 1. Dedicated Full-Width Execution Wire Diagram (ABOVE Key Takeaways) */}
              <OopExecutionWireDiagram
                subType={activeSubType}
                language={oopLang}
                stepIndex={safeStep}
              />

              {/* 2. Deep Concept Breakdown (What / Why / Under the Hood + Syntax + Pros/Cons) */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-[#1E1B24] flex items-center gap-2">
                  <span>🔬</span>
                  <span className="oop-highlight-title">Deep Concept Breakdown</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#FFFDF7] p-4 space-y-1.5">
                    <div className="text-xs font-mono font-bold uppercase text-[#2251c7] flex items-center gap-1.5">
                      <span>🔍</span> What It Is
                    </div>
                    <p className="text-[13px] text-[#1E1B24] leading-relaxed">
                      <RichText text={deepNotes.what} />
                    </p>
                  </div>
                  <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#FFF8CC] p-4 space-y-1.5">
                    <div className="text-xs font-mono font-bold uppercase text-[#c2410c] flex items-center gap-1.5">
                      <span>🎯</span> Why It Matters
                    </div>
                    <p className="text-[13px] text-[#1E1B24] leading-relaxed">
                      <RichText text={deepNotes.why} />
                    </p>
                  </div>
                  <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#EFEAFF] p-4 space-y-1.5">
                    <div className="text-xs font-mono font-bold uppercase text-[#6d28d9] flex items-center gap-1.5">
                      <span>⚙️</span> Under the Hood
                    </div>
                    <p className="text-[13px] text-[#1E1B24] leading-relaxed">
                      <RichText text={deepNotes.underTheHood} />
                    </p>
                  </div>
                </div>

                {/* Syntax Rules + Pros & Cons */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                  <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-white p-4 space-y-2">
                    <div className="text-xs font-mono font-bold uppercase text-[#1E1B24] flex items-center gap-1.5 border-b border-dashed border-[#d8d4e6] pb-1.5">
                      <span>📐</span> Syntax &amp; Rules
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1E1B24]">
                      {deepNotes.syntaxRules.map((rule, i) => (
                        <li key={i} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[#2251c7] font-bold shrink-0">▸</span>
                          <span><RichText text={rule} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#E4FBE9] p-4 space-y-2">
                    <div className="text-xs font-mono font-bold uppercase text-[#0f8a5f] flex items-center gap-1.5 border-b border-dashed border-[#0f8a5f]/30 pb-1.5">
                      <span>👍</span> Pros &amp; Strengths
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1E1B24]">
                      {deepNotes.pros.map((pro, i) => (
                        <li key={i} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[#0f8a5f] font-bold shrink-0">✓</span>
                          <span><RichText text={pro} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#FFF0E4] p-4 space-y-2">
                    <div className="text-xs font-mono font-bold uppercase text-[#c2410c] flex items-center gap-1.5 border-b border-dashed border-[#c2410c]/30 pb-1.5">
                      <span>⚖️</span> Cons &amp; Trade-Offs
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1E1B24]">
                      {deepNotes.cons.map((con, i) => (
                        <li key={i} className="flex items-start gap-2 leading-relaxed">
                          <span className="text-[#c2410c] font-bold shrink-0">!</span>
                          <span><RichText text={con} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 3. 5-Language Comparison Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="text-lg font-bold text-[#1E1B24] flex items-center gap-2">
                    <span>🌐</span>
                    <span className="oop-highlight-title">5-Language Comparison Matrix</span>
                  </h3>
                  <span className="text-[11px] font-mono text-[#4a4760]">
                    Click any column header to switch the Code Window
                  </span>
                </div>
                <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-white overflow-x-auto">
                  <table className="w-full min-w-[700px] border-collapse text-left">
                    <thead>
                      <tr className="border-b-2 border-[#1E1B24]">
                        {OOP_LANGUAGES.map((lang) => {
                          const isSelected = oopLang === lang.id;
                          return (
                            <th
                              key={lang.id}
                              className={`p-0 border-r last:border-r-0 border-[#1E1B24] w-1/5 ${
                                isSelected ? 'bg-[#FFE047]' : 'bg-[#F7F5EE]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => setOopLang(lang.id)}
                                className={`w-full px-3 py-2.5 text-left flex items-center justify-between gap-1 text-xs font-bold text-[#1E1B24] transition-colors ${
                                  isSelected ? '' : 'hover:bg-[#FFF4C2]'
                                }`}
                              >
                                <span className="flex items-center gap-1.5">
                                  <span>{lang.icon}</span>
                                  <span>{lang.label}</span>
                                </span>
                                {isSelected && (
                                  <span
                                    className={`text-[9px] font-mono border rounded-full px-1.5 py-0.5 ${
                                      isDark
                                        ? 'bg-[#0b172a] text-[#f2b84b] border-[#0b172a]'
                                        : 'bg-white text-[#1E1B24] border-[#1E1B24]'
                                    }`}
                                  >
                                    ACTIVE
                                  </span>
                                )}
                              </button>
                            </th>
                          );
                        })}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {OOP_LANGUAGES.map((lang) => (
                          <td
                            key={lang.id}
                            className={`px-3 py-3 text-xs leading-relaxed text-[#1E1B24] align-top border-r last:border-r-0 border-[#1E1B24]/25 ${
                              oopLang === lang.id ? 'bg-[#FFF8CC]/70' : 'bg-white'
                            }`}
                          >
                            <RichText text={deepNotes.languageMatrix[lang.id]} />
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 4. Handwritten Notes 3-Column Row: Key Takeaways | Real-World Use Cases | Watch Out! Sticky */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Key Takeaways */}
                <div className="lg:col-span-5 rounded-[18px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#FFFFFF]/95 p-4 sm:p-5 space-y-3.5">
                  <h3 className="text-base sm:text-lg font-bold text-[#1E1B24] flex items-center gap-2 border-b-2 border-dashed border-[#d8d4e6] pb-2">
                    <span>📝</span>
                    <span>Key Takeaways</span>
                  </h3>
                  <ul className="space-y-3">
                    {deepNotes.takeaways.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span
                          className="w-7 h-7 rounded-[9px] border-[1.5px] border-[#1E1B24] flex items-center justify-center text-sm shrink-0 mt-0.5 shadow-[1.5px_1.5px_0_#1E1B24]"
                          style={{ backgroundColor: themeSurface(TAKEAWAY_DOODLE_BG[i % TAKEAWAY_DOODLE_BG.length], isDark) }}
                          aria-hidden="true"
                        >
                          {TAKEAWAY_DOODLES[i % TAKEAWAY_DOODLES.length]}
                        </span>
                        <span className="font-hand text-[19px] leading-snug text-[#1E1B24]">
                          <RichText text={item} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Real-World Use Cases */}
                <div className="lg:col-span-4 rounded-[18px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#E5F3FF] p-4 sm:p-5 space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-[#1E1B24] flex items-center gap-2 border-b-2 border-dashed border-[#2251c7]/30 pb-2">
                    <span>🌍</span>
                    <span>Real-World Use Cases</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {deepNotes.useCases.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-[13.5px] leading-snug text-[#1E1B24]">
                        <span className="px-1.5 py-0.5 rounded bg-white border border-[#1E1B24] text-[10px] font-mono font-bold text-[#2251c7] shrink-0 mt-0.5">
                          0{i + 1}
                        </span>
                        <span><RichText text={item} /></span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tilted Coral-Pink "Watch Out!" Sticky Note */}
                <div className="lg:col-span-3 relative pt-2.5">
                  <span
                    aria-hidden="true"
                    className="oop-masking-tape absolute top-0 left-1/2 -translate-x-1/2 w-16 h-5 rounded-[3px] bg-[#FFE88A]/95 -rotate-3 z-10 pointer-events-none"
                  />
                  <div className="oop-sticky-coral p-4 sm:p-5 space-y-3 lg:rotate-[1.5deg] hover:rotate-0 transition-transform duration-200">
                    <h3 className="text-base sm:text-lg font-bold text-[#1E1B24] flex items-center gap-1.5">
                      <span>⚠️</span>
                      <span>Watch Out!</span>
                    </h3>
                    <ul className="space-y-2.5">
                      {deepNotes.pitfalls.map((item, i) => (
                        <li key={i} className="font-hand text-[18px] leading-snug text-[#1E1B24] flex gap-2">
                          <span className="font-bold text-[#9f1239] shrink-0">•</span>
                          <span><RichText text={item} /></span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* 5. Dashed Divider + Interview Flip Cards + Personal Sticky Note */}
              <div className="border-t-2 border-dashed border-[#d8d4e6] pt-6 space-y-5">
                <div className="space-y-3">
                  <h3 className="text-lg font-bold text-[#1E1B24]">
                    🎯 Quick Interview Q&amp;A Flip Cards
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeTopic.flashcards.map((fc, idx) => {
                      const key = `${activeTopic.slug}-${idx}`;
                      const revealed = Boolean(flippedCards[key]);
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() =>
                            setFlippedCards((prev) => ({ ...prev, [key]: !prev[key] }))
                          }
                          className={`text-left rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] p-4 transition-all hover:-translate-y-0.5 ${
                            revealed ? 'bg-[#E5F3FF]' : 'bg-white hover:bg-[#FFF8CC]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span className="text-[10px] font-mono font-bold uppercase text-[#6d28d9]">
                              {revealed ? 'ANSWER' : `CARD ${idx + 1} · QUESTION`}
                            </span>
                            <span className="text-[10px] font-mono font-semibold text-[#4a4760]">
                              {revealed ? 'Tap to hide' : 'Tap to reveal →'}
                            </span>
                          </div>
                          {revealed ? (
                            <p className="font-hand text-xl text-[#1E1B24] leading-snug">
                              <RichText text={fc.a} />
                            </p>
                          ) : (
                            <p className="text-sm font-bold text-[#1E1B24] leading-snug">
                              <RichText text={fc.q} />
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Personal Sticky Note */}
                <div className="rounded-[16px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-[#FFF4C2] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <label
                      htmlFor={`oop-note-${activeTopic.slug}`}
                      className="text-sm font-bold text-[#1E1B24]"
                    >
                      ✏️ My Personal Sticky Note
                    </label>
                    {noteText.length > 0 && (
                      <span className="text-[10px] font-mono font-bold text-[#0f8a5f]">
                        Saved locally ✓
                      </span>
                    )}
                  </div>
                  <textarea
                    id={`oop-note-${activeTopic.slug}`}
                    value={noteText}
                    onChange={(e) => handleNoteChange(activeTopic.slug, e.target.value)}
                    rows={3}
                    placeholder={`Write your own analogy, exam reminder, or snippet idea for ${stripMarkdown(activeTopic.title)}...`}
                    className="w-full rounded-[12px] border-2 border-[#1E1B24] bg-[#FFFDF7] px-3.5 py-2.5 font-hand text-lg text-[#1E1B24] placeholder:text-[#8f8aa3] focus:outline-none focus:ring-2 focus:ring-[#FFE047]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Topic Navigation Footer */}
          <div className="flex items-center justify-between gap-3 flex-wrap pb-6">
            <button
              type="button"
              onClick={() => onSelectTopic(null)}
              className="btn bg-white"
            >
              <ArrowLeft className="w-4 h-4" /> All {OOP_TOPICS.length} OOP Topics
            </button>
            <div className="flex items-center gap-2 flex-wrap">
              {prevTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(prevTopic.slug)}
                  className="btn bg-white"
                >
                  ← {stripMarkdown(prevTopic.title)}
                </button>
              )}
              {nextTopic && (
                <button
                  type="button"
                  onClick={() => onSelectTopic(nextTopic.slug)}
                  className="btn bg-[#FFE047]"
                >
                  {stripMarkdown(nextTopic.title)} <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ================= VIEW 1: MAIN HUB PAGE (HERO CARD GRID) =================
  return (
    <div ref={scrollContainerRef} className="flex-1 overflow-y-auto oop-graph-paper px-4 sm:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-10 animate-fade-in">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-[24px] border-2 border-[#1E1B24] shadow-[4px_4px_0_#1E1B24] bg-[#FFF8CC] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <span
            aria-hidden="true"
            className="oop-masking-tape hidden sm:block absolute -top-2.5 left-10 w-24 h-5 rounded-[3px] bg-[#C5E4FF]/90 -rotate-6 pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="oop-masking-tape hidden sm:block absolute -top-2.5 right-12 w-24 h-5 rounded-[3px] bg-[#FFD1D6]/90 rotate-6 pointer-events-none"
          />
          {/* Floating Sparkle Doodles */}
          <span
            aria-hidden="true"
            className="hero-sparkle pointer-events-none absolute top-4 right-[38%] text-lg select-none hidden lg:inline-block"
          >
            ✨
          </span>
          <span
            aria-hidden="true"
            className="hero-sparkle pointer-events-none absolute bottom-3 left-[44%] text-base select-none hidden lg:inline-block"
            style={{ animationDelay: '0.9s' }}
          >
            ⭐
          </span>
          <span
            aria-hidden="true"
            className="animate-gentle-float pointer-events-none absolute top-6 left-[58%] text-sm select-none hidden sm:inline-block opacity-80"
            style={{ animationDelay: '0.5s' }}
          >
            🧩
          </span>

          <div className="space-y-3 max-w-2xl relative z-10">
            <span className="pill bg-white px-3 py-1 text-xs font-mono font-bold inline-block text-[#1E1B24]">
              📓 BEGINNER → MASTER · {OOP_TOPICS.length} TOPICS · {TOTAL_OOP_SUBTYPES} SUB-TYPES
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#1E1B24] leading-tight">
              <span className="oop-highlight-title">OOP Sketchbook</span>
            </h1>
            <p className="text-base text-[#4a4760] leading-relaxed">
              Every topic unpacks into textbook-level interactive sub-types—step through
              cartoonish memory diagrams, compare <strong>Python, C, C#, Java, and Rust</strong>{' '}
              side-by-side, inspect execution wire circuits, and master deep handwritten notes.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-4 rounded-[18px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-white px-4 py-3.5 shrink-0 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#1E1B24] transition-all group">
            <div className="group-hover:scale-105 group-hover:-rotate-3 transition-transform">
              <BigOOwl size={66} />
            </div>
            <div className="space-y-1.5 min-w-[165px]">
              <div className="text-[11px] font-mono font-bold uppercase text-[#6d28d9]">
                Study Progress
              </div>
              <div className="text-xl font-bold text-[#1E1B24] tabular-nums leading-none">
                {exploredSlugs.length} / {OOP_TOPICS.length} Explored
              </div>
              <div className="w-full h-3 rounded-full bg-[#EFEAFF] border-[1.5px] border-[#1E1B24] overflow-hidden">
                <div
                  className="h-full bg-[#8fe3a8] hero-bar-sheen transition-all duration-300"
                  style={{ width: `${exploredPct}%` }}
                />
              </div>
              <div className="text-[11px] font-mono text-[#77738c]">
                {exploredPct}% complete · {TOTAL_OOP_SUBTYPES} deep lessons
              </div>
            </div>
          </div>
        </section>

        {/* Search & Tier Filter Bar */}
        <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#77738c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics or sub-types (diamond, vtable, SOLID, proxy...)"
              className="w-full rounded-[14px] border-2 border-[#1E1B24] bg-white shadow-[2px_2px_0_#1E1B24] pl-10 pr-9 py-2 text-sm text-[#1E1B24] placeholder:text-[#8f8aa3] focus:outline-none focus:ring-2 focus:ring-[#FFE047]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#EFEAFF]"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5 text-[#4a4760]" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => setTierFilter('all')}
              className={`btn btn-sm ${tierFilter === 'all' ? 'bg-[#FFE047]' : 'bg-white'}`}
            >
              All ({OOP_TOPICS.length})
            </button>
            {OOP_TIERS.map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setTierFilter(tier.id)}
                className="btn btn-sm"
                style={{
                  backgroundColor: tierFilter === tier.id ? themeSurface(tier.badgeBg, isDark) : themeSurface('#FFFFFF', isDark),
                }}
              >
                {tier.emoji} {tier.label}
              </button>
            ))}
          </div>
        </section>

        {/* Grouped Tier Sections */}
        {OOP_TIERS.map((tier) => {
          const tierTopics = filteredTopics.filter((t) => t.tier === tier.id);
          if (tierTopics.length === 0) return null;

          return (
            <section key={tier.id} className="space-y-4">
              <div className="flex items-end justify-between gap-3 flex-wrap">
                <div className="space-y-1">
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#1E1B24] flex items-center gap-2">
                    <span>{tier.emoji}</span>
                    <span className="oop-highlight-title">{tier.sectionTitle}</span>
                  </h2>
                  <p className="text-sm text-[#4a4760]">{tier.subtitle}</p>
                </div>
                <span
                  className="pill px-3 py-1 text-xs font-mono font-bold text-[#1E1B24]"
                  style={{ backgroundColor: themeSurface(tier.pillBg, isDark) }}
                >
                  {tierTopics.length} topics · {tierTopics.reduce((a, b) => a + b.subTypes.length, 0)} sub-types
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
                {tierTopics.map((topic, cardIdx) => {
                  const isExplored = exploredSet.has(topic.slug);
                  const previewSubs = topic.subTypes.slice(0, 2);
                  const extraCount = Math.max(0, topic.subTypes.length - previewSubs.length);
                  const darkAccent = OOP_DARK_ACCENTS[cardIdx % OOP_DARK_ACCENTS.length];

                  return (
                    <button
                      key={topic.slug}
                      type="button"
                      onClick={() => onSelectTopic(topic.slug)}
                      className={`oop-hero-card oc-card ${isDark ? 'oc-card--dark' : 'oc-card--light'} overflow-hidden p-0 text-left flex flex-col justify-between group focus:outline-none`}
                      style={isDark ? ({ '--oc-accent': darkAccent } as React.CSSProperties) : undefined}
                    >
                      {/* Clean Header Strip ABOVE the SVG Stage (zero badge/animation overlap!) */}
                      <div
                        className={`oc-head ${isDark ? 'oc-head--dark' : ''}`}
                        style={{ backgroundColor: themeSurface(tier.pillBg, isDark) }}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="oc-badge w-8 h-8 rounded-[10px] border-[1.8px] border-[#1E1B24] shadow-[1.5px_1.5px_0_#1E1B24] flex items-center justify-center text-base shrink-0"
                            style={{ backgroundColor: themeSurface(tier.badgeBg, isDark) }}
                          >
                            {topic.badge}
                          </span>
                          <span
                            className="text-[10.5px] font-mono font-bold tracking-tight text-[#1E1B24] truncate"
                            title={stripMarkdown(topic.title)}
                          >
                            {stripMarkdown(topic.title)}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {isExplored && (
                            <span
                              className="w-5 h-5 rounded-full bg-[#C3F5D5] border-[1.5px] border-[#1E1B24] flex items-center justify-center shadow-[1px_1px_0_#1E1B24]"
                              title="Explored"
                            >
                              <Check className="w-3 h-3 text-[#0f8a5f]" />
                            </span>
                          )}
                          <span className="px-2 py-0.5 rounded-full border-[1.5px] border-[#1E1B24] text-[9.5px] font-mono font-bold text-[#1E1B24] bg-white/95 shadow-[1px_1px_0_#1E1B24]">
                            {tier.label}
                          </span>
                        </div>
                      </div>

                      {/* Top Dual-Mode Animated Cartoon Stage */}
                      <div className={`oc-stage ${isDark ? 'oc-stage--dark' : 'oc-stage--light'}`}>
                        {isDark && (
                          <>
                            <span className="oc-bp-tick oc-bp-tick--tl" aria-hidden="true" />
                            <span className="oc-bp-tick oc-bp-tick--tr" aria-hidden="true" />
                            <span className="oc-bp-tick oc-bp-tick--bl" aria-hidden="true" />
                            <span className="oc-bp-tick oc-bp-tick--br" aria-hidden="true" />
                          </>
                        )}
                        <span className={`oc-mode-pip ${isDark ? 'oc-mode-pip--dark' : 'oc-mode-pip--light'}`} aria-hidden="true">
                          {isDark ? 'NIGHT LAB' : 'COMIC'}
                        </span>
                        <OopCardAnimationPreview slug={topic.slug} />
                      </div>

                      {/* Bottom Content Body */}
                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                        <div className="space-y-2.5">
                          <div className="space-y-1.5">
                            <h3 className="text-lg font-extrabold text-[#1E1B24] leading-snug group-hover:text-[#6d28d9] transition-colors">
                              <RichText text={topic.title} />
                            </h3>
                            <p className="text-xs sm:text-[13px] text-[#4a4760] leading-relaxed line-clamp-3">
                              <RichText text={topic.shortDesc} />
                            </p>
                          </div>

                          {/* Sub-type Preview Pills */}
                          <div className="flex flex-wrap gap-1">
                            {previewSubs.map((st) => (
                              <span
                                key={st.id}
                                className="px-2 py-0.5 rounded-md bg-[#F3F1EC] border border-[#D5D0C5] text-[10px] font-mono font-semibold text-[#1E1B24] max-w-full truncate"
                              >
                                {stripMarkdown(st.shortLabel.replace(/^\d+\.\s*/, ''))}
                              </span>
                            ))}
                            {extraCount > 0 && (
                              <span className="px-1.5 py-0.5 rounded-md bg-[#FFF8CC] border border-[#1E1B24]/25 text-[10px] font-mono font-bold text-[#4a4760]">
                                +{extraCount} more
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Subtle Bottom Cue */}
                        <div className="pt-2 border-t border-dashed border-[#d8d4e6] flex items-center justify-between gap-2 text-[11px] font-mono font-bold">
                          <span className="text-[#2251c7] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            Open Visualizer &amp; Notes →
                          </span>
                          <span className="text-[#77738c] tabular-nums shrink-0">
                            {topic.subTypes.length} sub-types
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}

        {filteredTopics.length === 0 && (
          <div className="oop-hero-card p-8 text-center space-y-2">
            <div className="text-3xl">🔍</div>
            <div className="text-lg font-bold text-[#1E1B24]">No OOP topics matched “{searchQuery}”</div>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setTierFilter('all');
              }}
              className="btn btn-sm bg-[#FFE047]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Quick Interview Decision Guide */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="relative rounded-[20px] border-2 border-[#1E1B24] shadow-[4px_4px_0_#1E1B24] p-5 bg-[#dcf8e5] space-y-2.5">
            <span
              aria-hidden="true"
              className="oop-masking-tape absolute -top-2 right-6 w-16 h-4 rounded-[3px] bg-[#FFE88A]/90 rotate-6 pointer-events-none"
            />
            <h2 className="text-lg font-bold text-[#1E1B24]">✅ Use OOP when…</h2>
            <ul className="space-y-1.5 text-sm text-[#4a4760]">
              <li>• The prompt says “Design …” (LRU Cache, Min Stack, Trie).</li>
              <li>• A data structure must protect its own invariants.</li>
              <li>• You need custom comparators for heaps / sorting.</li>
              <li>• Low-Level Design (LLD) rounds: parking lot, elevator, library.</li>
            </ul>
          </div>
          <div className="relative rounded-[20px] border-2 border-[#1E1B24] shadow-[4px_4px_0_#1E1B24] p-5 bg-[#fff4c2] space-y-2.5">
            <span
              aria-hidden="true"
              className="oop-masking-tape absolute -top-2 right-6 w-16 h-4 rounded-[3px] bg-[#C5E4FF]/90 -rotate-3 pointer-events-none"
            />
            <h2 className="text-lg font-bold text-[#1E1B24]">🤷 Skip heavy OOP when…</h2>
            <ul className="space-y-1.5 text-sm text-[#4a4760]">
              <li>• It’s a single function problem (Two Sum, Binary Search).</li>
              <li>• <RichText text="A tiny helper class/struct (`Node`, `Pair`) is enough." /></li>
              <li>• Interviewers want the core algorithm, not class diagrams.</li>
            </ul>
          </div>
        </section>

        {/* Interview Design Classics */}
        <section className="space-y-4 pb-4">
          <h2 className="text-2xl font-bold text-[#1E1B24]">
            🛠️ <span className="oop-highlight-title">Classic Design Problems in Studio</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {DESIGN_CLASSICS.map((d) => (
              <button
                key={d.algoId}
                type="button"
                onClick={() => onOpenStudio(d.algoId)}
                className="oop-hero-card p-4 text-left flex flex-col justify-between gap-3 group"
              >
                <div>
                  <div className="text-3xl mb-2 inline-block transition-transform group-hover:scale-110 group-hover:-rotate-6">{d.icon}</div>
                  <div className="font-bold text-[#1E1B24]">{d.name}</div>
                  <p className="text-xs text-[#4a4760] mt-1"><RichText text={d.desc} /></p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#2251c7] group-hover:translate-x-0.5 transition-transform">
                  <FlaskConical className="w-3.5 h-3.5" /> Inspect →
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
