import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Search, Trophy } from 'lucide-react';
import {
  AdventureSaveState,
  AdventureWorldId,
  getWorldMeta,
} from '../arena/adventureData';
import { WorldActionFeedback } from '../arena/worlds/WorldCanvasEngine';
import { CATEGORIES } from '../engines/registry';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { AdventureWorldPlayer } from './AdventureWorldPlayer';
import { MascotSpeech } from './CartoonCharacters';
import { PlayCardAnimationPreview } from './PlayCardMiniAnimations';
import {
  AvlArchitectGame,
  LruCacheBouncerGame,
  ProbingArcadeGame,
  QuickselectHunterGame,
  SkylineHistogramGame,
  SwapRefereeGame,
  WindowSliderGame,
} from '../games/CategoryGamesA';
import {
  CourseSchedulerGame,
  DijkstraDispatchGame,
  KmpSniperGame,
  KnapsackVaultGame,
  KruskalBuilderGame,
  MeetingSchedulerGame,
  SegmentTreeSniperGame,
} from '../games/CategoryGamesB';
import {
  BigOBattleGame,
  BinarySearchBotGame,
  BracketRushGame,
  CoinCashierGame,
  PatternDetectiveGame,
} from '../games/DsaQuestGamesA';
import {
  BitFlipperGame,
  HeapHeroGame,
  MazeRaceGame,
  NQueensGame,
  TowerOfHanoiGame,
} from '../games/DsaQuestGamesB';
import { GamePageShell } from '../games/GamePageShell';
import {
  MINI_GAMES,
  MiniGameOrigin,
  MiniGameSaveState,
  MiniGameSlug,
  getMiniGameMeta,
} from '../games/gameCatalog';

interface GamesHubViewProps {
  activeGameSlug: string | null;
  saveState: MiniGameSaveState;
  adventureSave: AdventureSaveState;
  embedded?: boolean;
  onSelectGame: (slug: string | null) => void;
  onGameWin: (slug: MiniGameSlug, score: number, optimal?: boolean) => void;
  onAdventureFeedback: (worldId: AdventureWorldId, fb: WorldActionFeedback) => void;
  onLearnInStudio: (algoId: string) => void;
  onOpenArena: () => void;
}

type OriginFilter = 'All' | MiniGameOrigin;

const CARD_BG = ['#fff4c2', '#ddf0ff', '#dcf8e5', '#ece6ff', '#ffe8d6', '#ffe1ee'];
const DARK_ACCENT_POOL = ['#f2b84b', '#7fd8ff', '#5ce1c6', '#b9a8ff', '#ff9466', '#ff7b9a'];

function renderGameBySlug(slug: MiniGameSlug, onWin: (score: number, optimal?: boolean) => void) {
  switch (slug) {
    case 'coin-change': return <CoinCashierGame onWin={onWin} />;
    case 'big-o-battle': return <BigOBattleGame onWin={onWin} />;
    case 'pattern-detective': return <PatternDetectiveGame onWin={onWin} />;
    case 'number-guess': return <BinarySearchBotGame onWin={onWin} />;
    case 'bracket-rush': return <BracketRushGame onWin={onWin} />;
    case 'hanoi': return <TowerOfHanoiGame onWin={onWin} />;
    case 'n-queens': return <NQueensGame onWin={onWin} />;
    case 'maze-race': return <MazeRaceGame onWin={onWin} />;
    case 'bit-flipper': return <BitFlipperGame onWin={onWin} />;
    case 'heap-builder': return <HeapHeroGame onWin={onWin} />;
    case 'swap-referee': return <SwapRefereeGame onWin={onWin} />;
    case 'quickselect-hunter': return <QuickselectHunterGame onWin={onWin} />;
    case 'window-slider': return <WindowSliderGame onWin={onWin} />;
    case 'lru-cache-bouncer': return <LruCacheBouncerGame onWin={onWin} />;
    case 'skyline-histogram': return <SkylineHistogramGame onWin={onWin} />;
    case 'probing-arcade': return <ProbingArcadeGame onWin={onWin} />;
    case 'avl-architect': return <AvlArchitectGame onWin={onWin} />;
    case 'segment-tree-sniper': return <SegmentTreeSniperGame onWin={onWin} />;
    case 'course-scheduler': return <CourseSchedulerGame onWin={onWin} />;
    case 'dijkstra-dispatch': return <DijkstraDispatchGame onWin={onWin} />;
    case 'kruskal-builder': return <KruskalBuilderGame onWin={onWin} />;
    case 'knapsack-vault': return <KnapsackVaultGame onWin={onWin} />;
    case 'meeting-scheduler': return <MeetingSchedulerGame onWin={onWin} />;
    case 'kmp-sniper': return <KmpSniperGame onWin={onWin} />;
    default: return null;
  }
}

export const GamesHubView: React.FC<GamesHubViewProps> = ({
  activeGameSlug,
  saveState,
  adventureSave,
  embedded = false,
  onSelectGame,
  onGameWin,
  onAdventureFeedback,
  onLearnInStudio,
  onOpenArena,
}) => {
  const { isDark } = useTheme();
  const [query, setQuery] = useState('');
  const [originFilter, setOriginFilter] = useState<OriginFilter>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [toast, setToast] = useState<string | null>(null);

  const activeMeta = activeGameSlug ? getMiniGameMeta(activeGameSlug) : undefined;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MINI_GAMES.filter((g) => {
      if (originFilter !== 'All' && g.origin !== originFilter) return false;
      if (categoryFilter !== 'All' && g.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.skill.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.tagline.toLowerCase().includes(q)
      );
    });
  }, [query, originFilter, categoryFilter]);

  if (activeMeta) {
    if (activeMeta.worldId) {
      return (
        <AdventureWorldPlayer
          world={getWorldMeta(activeMeta.worldId)}
          saveState={adventureSave}
          onFeedback={onAdventureFeedback}
          onBack={() => { setToast(null); onSelectGame(null); }}
          backLabel="All Games"
          onOpenStudio={onLearnInStudio}
        />
      );
    }
    return (
      <GamePageShell
        meta={activeMeta}
        record={saveState.records[activeMeta.slug]}
        lastToast={toast}
        onBackToHub={() => { setToast(null); onSelectGame(null); }}
        onSelectGame={(slug) => { setToast(null); onSelectGame(slug); }}
        onLearnInStudio={onLearnInStudio}
      >
        {renderGameBySlug(activeMeta.slug, (score, optimal) => {
          onGameWin(activeMeta.slug, score, optimal);
          setToast(`+${Math.max(25, Math.round(score))} XP ${optimal ? '· Optimal!' : ''}`);
          window.setTimeout(() => setToast(null), 2600);
        })}
      </GamePageShell>
    );
  }

  const completedCount = MINI_GAMES.filter((g) =>
    g.worldId
      ? (adventureSave.completedMissions[g.worldId]?.length ?? 0) > 0 || Boolean(adventureSave.bossDefeated[g.worldId])
      : (saveState.records[g.slug]?.wins ?? 0) > 0
  ).length;
  const pct = Math.round((completedCount / MINI_GAMES.length) * 100);
  const dsaQuestCount = MINI_GAMES.filter((g) => g.origin === 'DSA Quest').length;
  const gameOfDsaCount = MINI_GAMES.filter((g) => g.origin === 'Game of DSA').length;
  const originalCount = MINI_GAMES.filter((g) => g.origin === 'Algovista Original').length;
  const combinedGameXp = saveState.totalXp + adventureSave.adventureXp;

  const content = (
    <>
      {!embedded ? (
        <div className="card p-6 sm:p-8 bg-[#ffe1ee] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="pill bg-white px-3 py-1 text-xs font-mono inline-block">
              🎮 {MINI_GAMES.length} GAMES · {dsaQuestCount} DSA Quest + {gameOfDsaCount} Game of DSA + {originalCount} Originals
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#1f1d2b] leading-tight">
              Learn by playing
            </h1>
            <p className="text-base text-[#4a4760]">
              Every game trains one interview reflex — from Coin Cashier greedy-vs-DP traps and
              all 10 interactive Game of DSA canvas worlds to AVL rotations, Dijkstra dispatch, and KMP prefix jumps.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div className="card-flat bg-white px-4 py-3.5 min-w-[200px] space-y-2">
              <div className="flex items-center justify-between text-xs font-mono font-bold">
                <span>Cleared</span>
                <span>{completedCount}/{MINI_GAMES.length}</span>
              </div>
              <div className="h-3 rounded-full bg-[#ece6ff] border-2 border-[#1f1d2b] overflow-hidden">
                <div className="h-full bg-[#8fe3a8] transition-all" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#c2410c]">
                <Trophy className="w-3.5 h-3.5" /> {combinedGameXp} Game XP
              </div>
            </div>

            <button type="button" onClick={onOpenArena} className="btn bg-[#8ecbff]">
              <Compass className="w-4 h-4" /> Arena Hub →
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <MascotSpeech
            mascot="nodefox"
            name="NodeFox"
            bg="#ffe8d6"
            message={`Pick any of ${MINI_GAMES.length} arcade games or 10 canvas worlds — every win adds XP straight to your level!`}
          />
          <span className="pill bg-[#dcf8e5] px-3 py-1.5 text-xs font-mono font-bold shrink-0">
            Cleared {completedCount}/{MINI_GAMES.length} · {pct}%
          </span>
        </div>
      )}

      {/* Filter Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative max-w-md flex-1">
            <Search className="w-4 h-4 text-[#77738c] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search games, skills, or categories..."
              className="w-full pl-10 pr-3 py-2.5 rounded-[12px] bg-white border-[2.5px] border-[#1f1d2b] focus:outline-none focus:shadow-[3px_3px_0_#1f1d2b] text-xs font-mono text-[#1f1d2b]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['All', 'DSA Quest', 'Game of DSA', 'Algovista Original'] as OriginFilter[]).map((orig) => (
              <button
                key={orig}
                type="button"
                onClick={() => setOriginFilter(orig)}
                className={`btn btn-sm ${originFilter === orig ? 'bg-[#ffd84d]' : 'bg-white'}`}
              >
                {orig === 'All'
                  ? `All (${MINI_GAMES.length})`
                  : orig === 'DSA Quest'
                    ? `DSA Quest (${dsaQuestCount})`
                    : orig === 'Game of DSA'
                      ? `Game of DSA (${gameOfDsaCount})`
                      : `Originals (${originalCount})`}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`pill px-2.5 py-1 text-[10px] font-mono transition-colors ${
                categoryFilter === cat ? 'bg-[#8fe3a8]' : 'bg-white hover:bg-[#fff4c2]'
              }`}
            >
              {cat === 'All' ? 'All Categories' : cat.split(',')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Unified Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((g, i) => {
          const worldMeta = g.worldId ? getWorldMeta(g.worldId) : undefined;
          const completedIds = g.worldId ? (adventureSave.completedMissions[g.worldId] ?? []) : [];
          const worldDone = completedIds.length;
          const worldBossDone = g.worldId ? Boolean(adventureSave.bossDefeated[g.worldId]) : false;
          const worldXpEarned = worldMeta
            ? worldMeta.missions.filter((m) => completedIds.includes(m.id)).reduce((s, m) => s + m.xp, 0) +
              (worldBossDone ? worldMeta.boss.xp : 0)
            : 0;
          const worldCleared = g.worldId ? worldDone > 0 || worldBossDone : false;
          const rec = saveState.records[g.slug];
          const miniXpEarned = rec ? (rec.totalXpEarned ?? rec.bestScore) : 0;
          const isCleared = g.worldId ? worldCleared : Boolean(rec && rec.wins > 0);
          const darkAccent = DARK_ACCENT_POOL[i % DARK_ACCENT_POOL.length];
          return (
            <button
              key={g.slug}
              type="button"
              onClick={() => onSelectGame(g.slug)}
              className={`card pc-card ${isDark ? 'pc-card--dark' : 'pc-card--light'} overflow-hidden p-0 text-left flex flex-col justify-between group`}
              style={isDark ? ({ '--pc-accent': darkAccent } as React.CSSProperties) : undefined}
            >
              {/* Top Dual-Mode Animated Cartoon Stage */}
              <div className={`pc-stage ${isDark ? 'pc-stage--dark' : 'pc-stage--light'}`}>
                {isDark && (
                  <>
                    <span className="pc-bp-tick pc-bp-tick--tl" aria-hidden="true" />
                    <span className="pc-bp-tick pc-bp-tick--tr" aria-hidden="true" />
                    <span className="pc-bp-tick pc-bp-tick--bl" aria-hidden="true" />
                    <span className="pc-bp-tick pc-bp-tick--br" aria-hidden="true" />
                  </>
                )}
                <span className={`pc-mode-pip ${isDark ? 'pc-mode-pip--dark' : 'pc-mode-pip--light'}`} aria-hidden="true">
                  {isDark ? 'NIGHT LAB' : 'COMIC'}
                </span>
                <PlayCardAnimationPreview slug={g.slug} category={g.category} />
                {isCleared && (
                  <span className="absolute top-2 right-2 pill bg-[#8fe3a8] px-2 py-0.5 text-[9.5px] font-mono font-bold text-[#1f1d2b] inline-flex items-center gap-1 shadow-[1.5px_1.5px_0_#1f1d2b] z-10">
                    <CheckCircle2 className="w-3 h-3 text-[#0f8a5f]" /> Cleared
                  </span>
                )}
              </div>

              {/* Bottom Pastel Content Body */}
              <div
                className="p-4 sm:p-5 flex-1 w-full flex flex-col justify-between gap-3.5"
                style={{ backgroundColor: themeSurface(CARD_BG[i % CARD_BG.length], isDark) }}
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="pc-icon-badge w-11 h-11 rounded-[12px] bg-white border-2 border-[#1f1d2b] shadow-[1.5px_1.5px_0_#1f1d2b] flex items-center justify-center text-2xl shrink-0">
                        {g.icon}
                      </span>
                      <div>
                        <span className="text-[10px] font-mono font-bold uppercase text-[#4a4760]">
                          🎯 {g.skill}
                        </span>
                        <h2 className="text-xl font-bold text-[#1f1d2b] leading-tight">{g.title}</h2>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[#4a4760] leading-relaxed">{g.tagline}</p>
                </div>

                <div className="pt-2.5 border-t-2 border-dashed border-[#1f1d2b]/25 flex items-center justify-between gap-2 text-xs font-mono font-bold">
                  <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                    <span className="text-[#4a4760] truncate">
                      {worldMeta
                        ? `${g.origin} · ${worldDone}/${worldMeta.missions.length} quests`
                        : g.origin}
                    </span>
                    {g.worldId && worldXpEarned > 0 && (
                      <span className="pill bg-[#fff4c2] px-2 py-0.5 text-[10px] text-[#c2410c] tabular-nums">
                        +{worldXpEarned} XP
                      </span>
                    )}
                    {!g.worldId && rec && rec.wins > 0 && (
                      <span className="pill bg-[#fff4c2] px-2 py-0.5 text-[10px] text-[#c2410c] tabular-nums">
                        +{miniXpEarned} XP · {rec.wins}W
                      </span>
                    )}
                  </div>
                  <span className="pc-play-cta inline-flex items-center gap-1 text-[#1f1d2b] shrink-0">
                    Play <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </>
  );

  if (embedded) {
    return <div className="space-y-6 animate-fade-in">{content}</div>;
  }

  return (
    <div className="flex-1 overflow-y-auto px-5 sm:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">{content}</div>
    </div>
  );
};
