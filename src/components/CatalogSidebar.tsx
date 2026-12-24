import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronRight, ChevronsDownUp, ChevronsUpDown, Search, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ALL_ALGORITHMS, CATEGORIES } from '../engines/registry';
import { AlgorithmMeta, ArenaProgress, Difficulty } from '../types/trace';
import { CATEGORY_CARD_META, CategoryAnimationPreview } from './CategoryMiniAnimations';

interface CatalogSidebarProps {
  selectedId: string;
  onSelectAlgorithm: (id: string) => void;
  arenaProgress: ArenaProgress;
  searchInputRef: React.RefObject<HTMLInputElement>;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

type DiffFilter = 'All' | Difficulty;

const DIFF_DOT: Record<Difficulty, string> = {
  Beginner: 'bg-[#5B8A8C]',
  Intermediate: 'bg-[#7FD8FF]',
  Advanced: 'bg-[#E6A832]',
  Expert: 'bg-[#D9533F]',
};

export const CatalogSidebar: React.FC<CatalogSidebarProps> = ({
  selectedId,
  onSelectAlgorithm,
  arenaProgress,
  searchInputRef,
  isOpenMobile,
  onCloseMobile,
}) => {
  const { isDark } = useTheme();
  const [query, setQuery] = useState('');
  const [diffFilter, setDiffFilter] = useState<DiffFilter>('All');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const grouped = useMemo(() => {
    const raw = query.trim().toLowerCase();
    const numQuery = raw.replace(/^#/, '');
    const isNumSearch = /^\d+$/.test(numQuery);
    const map = new Map<string, AlgorithmMeta[]>();
    for (const cat of CATEGORIES) map.set(cat, []);

    for (const algo of ALL_ALGORITHMS) {
      if (diffFilter !== 'All' && algo.difficulty !== diffFilter) continue;
      if (raw) {
        const matchesNum = isNumSearch && String(algo.catalogNumber ?? '').includes(numQuery);
        const matchesText =
          algo.name.toLowerCase().includes(raw) ||
          algo.category.toLowerCase().includes(raw) ||
          algo.tags.some((t) => t.toLowerCase().includes(raw));
        if (!matchesNum && !matchesText) continue;
      }
      const list = map.get(algo.category) ?? [];
      list.push(algo);
      map.set(algo.category, list);
    }

    return Array.from(map.entries()).filter(([, items]) => items.length > 0);
  }, [query, diffFilter]);

  const totalVisible = useMemo(() => grouped.reduce((acc, [, items]) => acc + items.length, 0), [grouped]);
  const allCollapsed = useMemo(
    () => CATEGORIES.length > 0 && CATEGORIES.every((c) => Boolean(collapsed[c])),
    [collapsed]
  );

  const toggleAll = () => {
    if (allCollapsed) setCollapsed({});
    else {
      const next: Record<string, boolean> = {};
      for (const c of CATEGORIES) next[c] = true;
      setCollapsed(next);
    }
  };

  const content = (
    <aside
      className={`w-[290px] h-full flex flex-col shrink-0 ${
        isDark
          ? 'bg-[#0D1C33]/95 border-r border-[#5A87A8]/70'
          : 'bg-[#FFFDF8] border-r-2 border-[#1C2129]'
      }`}
    >
      <div
        className={`p-3.5 space-y-2.5 ${
          isDark
            ? 'border-b border-[#214069] bg-[#102442]/80'
            : 'border-b-2 border-[#1C2129] bg-[#EFE8D9]/70'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1f1d2b]">
            Catalog · {totalVisible}/{ALL_ALGORITHMS.length}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleAll}
              title={allCollapsed ? 'Expand all categories' : 'Collapse all categories'}
              className="btn-sm bg-white px-2 py-1 inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#1f1d2b]"
            >
              {allCollapsed ? (
                <>
                  <ChevronsUpDown className="w-3.5 h-3.5" />
                  <span>List</span>
                </>
              ) : (
                <>
                  <ChevronsDownUp className="w-3.5 h-3.5" />
                  <span>Cards</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onCloseMobile}
              className="lg:hidden btn-sm bg-white p-1"
              aria-label="Close catalog drawer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#77738c] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search #1-200... (/)"
            className="w-full pl-8 pr-7 py-2 rounded-[10px] bg-white border-2 border-[#1f1d2b] focus:outline-none focus:shadow-[2px_2px_0_#1f1d2b] text-xs text-[#1f1d2b] placeholder:text-[#77738c] font-mono"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#77738c] hover:text-[#1f1d2b]"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-5 gap-1">
          {([
            { id: 'All', label: 'All' },
            { id: 'Beginner', label: 'Beg' },
            { id: 'Intermediate', label: 'Int' },
            { id: 'Advanced', label: 'Adv' },
            { id: 'Expert', label: 'Exp' },
          ] as Array<{ id: DiffFilter; label: string }>).map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setDiffFilter(pill.id)}
              className={`py-1 rounded-[8px] text-[10px] font-mono font-bold border-2 border-[#1f1d2b] transition-colors ${
                diffFilter === pill.id ? 'bg-[#ffd84d] text-[#1f1d2b]' : 'bg-white text-[#4a4760] hover:bg-[#fff4c2]'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>
      </div>

      <div className={`flex-1 overflow-y-auto ${allCollapsed && !query ? 'px-2.5 py-2.5 space-y-3' : 'px-2 py-2 space-y-1'}`}>
        {grouped.length === 0 ? (
          <div className="py-12 px-4 text-center text-xs font-mono text-[#77738c]">
            No matching algorithms.
          </div>
        ) : (
          grouped.map(([category, items]) => {
            const isCollapsed = collapsed[category] && !query;
            const meta = CATEGORY_CARD_META[category];
            const hasSelected = items.some((a) => a.id === selectedId);

            if (isCollapsed) {
              return (
                <div key={category} className="mb-1.5">
                  <button
                    type="button"
                    onClick={() => setCollapsed((prev) => ({ ...prev, [category]: false }))}
                    className="w-full rounded-[14px] border-2 border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] bg-white overflow-hidden text-left transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#1f1d2b] active:translate-y-0.5 active:shadow-[1px_1px_0_#1f1d2b] group"
                  >
                    {/* Animated Cartoon Category Stage */}
                    <div
                      className={`relative border-b-2 ${isDark ? 'border-[#214069]' : 'border-[#1C2129]'}`}
                      style={{
                        backgroundColor: isDark ? '#0B172A' : '#F7F1E5',
                        backgroundImage: isDark
                          ? 'linear-gradient(to right, rgba(29,58,99,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(29,58,99,0.5) 1px, transparent 1px)'
                          : 'radial-gradient(rgba(28,33,41,0.09) 1px, transparent 1px)',
                        backgroundSize: isDark ? '18px 18px' : '14px 14px',
                      }}
                    >
                      <CategoryAnimationPreview category={category} />
                      {hasSelected && (
                        <span
                          className={`absolute top-2 right-2 px-2 py-0.5 text-[9px] font-mono font-bold ${
                            isDark
                              ? 'rounded-[3px] bg-[#133154] border border-[#7FD8FF] text-[#7FD8FF]'
                              : 'rounded-full bg-[#E6A832] border border-[#1C2129] text-[#1C2129] shadow-[1px_1px_0_#1C2129]'
                          }`}
                        >
                          Active
                        </span>
                      )}
                    </div>

                    {/* Card Caption */}
                    <div className={`p-2.5 ${isDark ? 'bg-[#0E1F38]' : 'bg-[#FFFDF8]'}`}>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="text-[11px] font-mono font-bold text-[#0f8a5f] tabular-nums shrink-0">
                            {meta?.num ?? '•'}
                          </span>
                          <span className="text-[13px] font-bold text-[#1f1d2b] truncate leading-tight group-hover:text-[#0f8a5f] transition-colors">
                            {meta?.shortTitle ?? category}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className={`px-1.5 py-0.5 text-[10px] font-mono font-bold tabular-nums ${
                              isDark
                                ? 'rounded-[3px] bg-[#132A4A] border border-[#5A87A8] text-[#7FD8FF]'
                                : 'rounded-full border border-[#1C2129] text-[#1C2129] bg-[#EFE8D9]'
                            }`}
                          >
                            {items.length}
                          </span>
                          <ChevronRight className="w-3.5 h-3.5 text-[#4a4760] group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </div>
                      {meta?.description && (
                        <p className="mt-1 text-[11px] text-[#4a4760] leading-snug line-clamp-2">
                          {meta.description}
                        </p>
                      )}
                    </div>
                  </button>
                </div>
              );
            }

            return (
              <div key={category} className="mb-1">
                <button
                  type="button"
                  onClick={() => setCollapsed((prev) => ({ ...prev, [category]: true }))}
                  className="w-full flex items-center justify-between gap-2 px-2 py-1.5 rounded-[8px] text-[10px] font-mono uppercase tracking-wider text-[#4a4760] hover:bg-[#ece6ff]/60 transition-colors text-left"
                >
                  <span className="flex items-center gap-1.5 font-bold min-w-0">
                    <ChevronDown className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{category}</span>
                  </span>
                  <span className="text-[#77738c] tabular-nums shrink-0">{items.length}</span>
                </button>

                <div className="mt-0.5 space-y-1">
                  {items.map((algo) => {
                    const active = algo.id === selectedId;
                    const mastered = Boolean(arenaProgress.records[algo.id]?.completed);
                    return (
                      <button
                        key={algo.id}
                        type="button"
                        onClick={() => {
                          onSelectAlgorithm(algo.id);
                          onCloseMobile();
                        }}
                        className={`w-full text-left px-2.5 py-2 transition-all flex items-start justify-between gap-2 ${
                          active
                            ? isDark
                              ? 'rounded-[5px] bg-[#133154] border border-[#7FD8FF] shadow-[0_0_10px_rgba(127,216,255,0.2)]'
                              : 'rounded-[9px] watercolor-wash-active border-2 border-[#1C2129] shadow-[2px_2px_0_#1C2129]'
                            : isDark
                            ? 'rounded-[5px] bg-transparent border border-transparent hover:bg-[#132A4A] hover:border-[#5A87A8]/60'
                            : 'rounded-[9px] bg-transparent border-2 border-transparent hover:bg-[#FFFDF8] hover:border-[#1C2129]/45'
                        }`}
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`w-2.5 h-2.5 rounded-full border border-[#1f1d2b] shrink-0 ${DIFF_DOT[algo.difficulty]}`}
                              title={algo.difficulty}
                            />
                            <span className="text-[10px] font-mono font-bold text-[#4a4760] tabular-nums shrink-0">
                              {String(algo.catalogNumber ?? 0).padStart(3, '0')}
                            </span>
                            <span className="text-xs font-semibold truncate text-[#1f1d2b]">
                              {algo.name}
                            </span>
                          </div>
                          <div className="mt-0.5 pl-9 flex items-center gap-2 text-[10px] font-mono text-[#4a4760]">
                            <span>{algo.timeComplexity.average}</span>
                            {mastered && (
                              <span className="inline-flex items-center gap-0.5 text-[#0f8a5f] font-bold">
                                <CheckCircle2 className="w-3 h-3" /> Won
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block h-full shrink-0">{content}</div>
      {isOpenMobile && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-[#1f1d2b]/40 backdrop-blur-xs" onClick={onCloseMobile} />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
};
