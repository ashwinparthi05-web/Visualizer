import React, { useState } from 'react';
import { Award, Code2, Gamepad2, Swords, Trophy } from 'lucide-react';
import {
  ACHIEVEMENTS,
  AdventureSaveState,
  AdventureWorldId,
  getPlayerLevelInfo,
} from '../arena/adventureData';
import { WorldActionFeedback } from '../arena/worlds/WorldCanvasEngine';
import {
  BUILTIN_PLAYGROUND_PROBLEMS,
  PlaygroundProblem,
  PlaygroundSaveState,
} from '../data/playgroundProblems';
import { IMPLEMENTED_ENGINES } from '../engines/registry';
import {
  MINI_GAMES,
  MiniGameSaveState,
  MiniGameSlug,
} from '../games/gameCatalog';
import { ArenaProgress, LanguageKey } from '../types/trace';
import { useTheme } from '../context/ThemeContext';
import { getRankTitle } from '../utils/storage';
import { themeSurface } from '../utils/themeColor';
import { BigOOwl, ByteBot, NodeFox, StackCat } from './CartoonCharacters';
import { GameArenaView } from './GameArenaView';
import { GamesHubView } from './GamesHubView';
import { PlaygroundView } from './PlaygroundView';

export type PlaySubTab = 'arcade' | 'code' | 'quizzes' | 'badges';

interface PlayHubViewProps {
  activeTab: PlaySubTab;
  onSelectTab: (tab: PlaySubTab) => void;
  language: LanguageKey;
  onLanguageChange: (lang: LanguageKey) => void;
  activeGameSlug: string | null;
  activeProblemSlug: string | null;
  activeWorldId: AdventureWorldId | null;
  miniGameSave: MiniGameSaveState;
  adventureSave: AdventureSaveState;
  playgroundSave: PlaygroundSaveState;
  arenaProgress: ArenaProgress;
  onSelectGame: (slug: string | null) => void;
  onGameWin: (slug: MiniGameSlug, score: number, optimal?: boolean) => void;
  onSelectProblem: (slug: string | null) => void;
  onSolveProblem: (slug: string, xpReward: number) => void;
  onSaveDraft: (draftKey: string, code: string) => void;
  onAddCustomProblem: (problem: PlaygroundProblem) => void;
  onDeleteCustomProblem: (slug: string) => void;
  onSelectWorld: (id: AdventureWorldId | null) => void;
  onAdventureFeedback: (worldId: AdventureWorldId, fb: WorldActionFeedback) => void;
  onRecordArenaRun: (algorithmId: string, xpEarned: number, accuracy: number, completed: boolean) => void;
  onInspectInStudio: (algorithmId: string, stepIndex?: number) => void;
  isCodeDrawerOpenMobile: boolean;
  onCloseCodeDrawerMobile: () => void;
}

const TAB_QUOTES: Record<PlaySubTab, string> = {
  arcade: 'Win arcade games & conquer all 10 worlds to stack XP and level up!',
  code: 'Code live in TypeScript or JavaScript right in the browser — unlock solutions by passing tests!',
  quizzes: 'Step through 200 live-synced Code Follower quizzes. Streaks multiply your XP up to 3x!',
  badges: 'Check daily quests and collect every badge to become an Algorithm Grandmaster!',
};

export const PlayHubView: React.FC<PlayHubViewProps> = ({
  activeTab,
  onSelectTab,
  language,
  onLanguageChange,
  activeGameSlug,
  activeProblemSlug,
  activeWorldId,
  miniGameSave,
  adventureSave,
  playgroundSave,
  arenaProgress,
  onSelectGame,
  onGameWin,
  onSelectProblem,
  onSolveProblem,
  onSaveDraft,
  onAddCustomProblem,
  onDeleteCustomProblem,
  onSelectWorld,
  onAdventureFeedback,
  onRecordArenaRun,
  onInspectInStudio,
  isCodeDrawerOpenMobile,
  onCloseCodeDrawerMobile,
}) => {
  const { isDark } = useTheme();
  const [quizActive, setQuizActive] = useState(false);

  // Full-viewport pass-through whenever a game, coding workbench, adventure world, or quiz session is open
  if (activeGameSlug) {
    return (
      <GamesHubView
        activeGameSlug={activeGameSlug}
        saveState={miniGameSave}
        adventureSave={adventureSave}
        onSelectGame={onSelectGame}
        onGameWin={onGameWin}
        onAdventureFeedback={onAdventureFeedback}
        onLearnInStudio={(algoId) => onInspectInStudio(algoId, 0)}
        onOpenArena={() => onSelectTab('quizzes')}
      />
    );
  }

  if (activeProblemSlug) {
    return (
      <PlaygroundView
        activeProblemSlug={activeProblemSlug}
        saveState={playgroundSave}
        onSelectProblem={onSelectProblem}
        onSolveProblem={onSolveProblem}
        onSaveDraft={onSaveDraft}
        onAddCustomProblem={onAddCustomProblem}
        onDeleteCustomProblem={onDeleteCustomProblem}
        onOpenStudio={(algoId) => onInspectInStudio(algoId, 0)}
      />
    );
  }

  if (activeWorldId || quizActive) {
    return (
      <GameArenaView
        language={language}
        onLanguageChange={onLanguageChange}
        progress={arenaProgress}
        adventureSave={adventureSave}
        activeWorldId={activeWorldId}
        onActiveQuizChange={setQuizActive}
        onSelectWorld={onSelectWorld}
        onAdventureFeedback={onAdventureFeedback}
        onRecordRun={onRecordArenaRun}
        onInspectInStudio={onInspectInStudio}
        isCodeDrawerOpenMobile={isCodeDrawerOpenMobile}
        onCloseCodeDrawerMobile={onCloseCodeDrawerMobile}
      />
    );
  }

  // ---- Combined Live XP & Progress Telemetry ----
  const arcadeXp = miniGameSave.totalXp + adventureSave.adventureXp;
  const codeXp = playgroundSave.playgroundXp;
  const quizXp = arenaProgress.totalXp;
  const totalXp = arcadeXp + codeXp + quizXp;
  const levelInfo = getPlayerLevelInfo(totalXp);

  const clearedArcade = MINI_GAMES.filter((g) =>
    g.worldId
      ? (adventureSave.completedMissions[g.worldId]?.length ?? 0) > 0 || Boolean(adventureSave.bossDefeated[g.worldId])
      : (miniGameSave.records[g.slug]?.wins ?? 0) > 0
  ).length;
  const totalProblems = BUILTIN_PLAYGROUND_PROBLEMS.length + playgroundSave.customProblems.length;
  const masteredQuizzes = IMPLEMENTED_ENGINES.filter((e) => arenaProgress.records[e.meta.id]?.completed).length;

  const xpCards: Array<{
    tab: PlaySubTab;
    label: string;
    xp: string;
    sub: string;
    bg: string;
    icon: string;
  }> = [
    {
      tab: 'arcade',
      label: 'Arcade & Worlds',
      xp: `${arcadeXp} XP`,
      sub: `${clearedArcade}/${MINI_GAMES.length} cleared`,
      bg: '#ffe1ee',
      icon: '🕹️',
    },
    {
      tab: 'code',
      label: 'Code Playground',
      xp: `${codeXp} XP`,
      sub: `${playgroundSave.solvedSlugs.length}/${totalProblems} solved`,
      bg: '#dcf8e5',
      icon: '💻',
    },
    {
      tab: 'quizzes',
      label: '200 Quiz Arena',
      xp: `${quizXp} XP`,
      sub: `${masteredQuizzes}/200 mastered`,
      bg: '#ddf0ff',
      icon: '⚔️',
    },
    {
      tab: 'badges',
      label: 'Badges & Daily',
      xp: `${adventureSave.unlockedAchievements.length}/${ACHIEVEMENTS.length}`,
      sub: 'badges unlocked',
      bg: '#fff4c2',
      icon: '🏅',
    },
  ];

  const subTabs: Array<{ id: PlaySubTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'arcade', label: `Arcade & Worlds (${MINI_GAMES.length})`, icon: Gamepad2 },
    { id: 'code', label: `Code Playground (${totalProblems})`, icon: Code2 },
    { id: 'quizzes', label: '200 Quiz Arena', icon: Swords },
    { id: 'badges', label: 'Badges & Daily', icon: Award },
  ];

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6 sm:py-8">
      <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
        {/* ===== UNIFIED CARTOON HERO & LIVE XP TRACKER ===== */}
        <section className="card relative overflow-hidden p-5 sm:p-7 bg-[#fffdf7] flex flex-col xl:flex-row xl:items-center justify-between gap-6">
          {/* Decorative Floating Sparkle / Pixel Badges */}
          <span
            aria-hidden="true"
            className="hero-sparkle pointer-events-none absolute top-3 right-[39%] text-base select-none hidden xl:inline-block"
          >
            ✨
          </span>
          <span
            aria-hidden="true"
            className="hero-sparkle pointer-events-none absolute bottom-3 left-[32%] text-sm select-none hidden md:inline-block"
            style={{ animationDelay: '0.8s' }}
          >
            ⭐
          </span>
          <span
            aria-hidden="true"
            className="animate-gentle-float pointer-events-none absolute top-4 left-[46%] text-sm select-none hidden lg:inline-block opacity-75"
            style={{ animationDelay: '0.4s' }}
          >
            🕹️
          </span>

          {/* Left: ByteBot Mascot + Rank & Level Progress */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 min-w-0 flex-1 relative z-10">
            <div className="flex items-center gap-3 shrink-0">
              <div className="relative">
                <ByteBot size={78} crowned={levelInfo.level >= 2} />
                <span className="absolute -bottom-1 -right-1 pill bg-[#ffd84d] px-2 py-0.5 text-[10px] font-mono font-bold text-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] animate-gentle-float">
                  LVL {levelInfo.level}
                </span>
              </div>
            </div>

            <div className="space-y-2 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="pill bg-[#ece6ff] px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider">
                  Unified Play Hub
                </span>
                <span className="pill bg-[#dcf8e5] px-2.5 py-0.5 text-[10px] font-mono font-bold inline-flex items-center gap-1 tabular-nums">
                  <Trophy className="w-3 h-3 text-[#0f8a5f]" /> {totalXp} Total XP
                </span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-bold text-[#1f1d2b] leading-tight">
                {getRankTitle(totalXp)}
              </h1>

              {/* Speech Quote */}
              <p className="text-xs sm:text-sm text-[#4a4760] font-medium max-w-lg">
                {TAB_QUOTES[activeTab]}
              </p>

              {/* Level XP Bar */}
              <div className="flex items-center gap-3 max-w-md pt-0.5">
                <div className="flex-1 h-3.5 rounded-full bg-[#ece6ff] border-2 border-[#1f1d2b] overflow-hidden">
                  <div
                    className="h-full bg-[#8fe3a8] hero-bar-sheen transition-all duration-500"
                    style={{ width: `${levelInfo.pct}%` }}
                  />
                </div>
                <span className="text-[11px] font-mono font-bold text-[#4a4760] tabular-nums shrink-0">
                  {levelInfo.currentLevelXp}/{levelInfo.nextLevelXp} XP
                </span>
              </div>
            </div>
          </div>

          {/* Right: 4-Source Clickable XP Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-2 gap-2.5 shrink-0 xl:w-[340px] relative z-10">
            {xpCards.map((card) => {
              const selected = activeTab === card.tab;
              return (
                <button
                  key={card.tab}
                  type="button"
                  onClick={() => onSelectTab(card.tab)}
                  className={`card-flat px-3 py-2.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#1f1d2b] group ${
                    selected ? 'shadow-[3px_3px_0_#1f1d2b] ring-2 ring-[#1f1d2b]' : 'opacity-90 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: themeSurface(card.bg, isDark) }}
                >
                  <div className="text-[10px] font-mono font-bold uppercase text-[#4a4760] truncate flex items-center gap-1">
                    <span className="inline-block transition-transform group-hover:scale-125 group-hover:-rotate-12">
                      {card.icon}
                    </span>
                    <span className="truncate">{card.label}</span>
                  </div>
                  <div className="text-lg font-bold text-[#1f1d2b] tabular-nums leading-tight mt-0.5">
                    {card.xp}
                  </div>
                  <div className="text-[10px] font-mono text-[#4a4760]">{card.sub}</div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ===== UNIFIED 4-TAB SWITCHER ===== */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-dashed border-[#d5d0e3] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            {subTabs.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onSelectTab(t.id)}
                  className={`btn btn-sm ${active ? 'bg-[#ffd84d]' : 'bg-white'}`}
                >
                  <t.icon className="w-3.5 h-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          {/* Cute Mini Mascot Squad Strip */}
          <div className="hidden md:flex items-center -space-x-1.5" aria-hidden="true">
            <span className="inline-block animate-gentle-float" style={{ animationDelay: '0s' }}>
              <NodeFox size={30} float={false} />
            </span>
            <span className="inline-block animate-gentle-float" style={{ animationDelay: '0.25s' }}>
              <StackCat size={30} float={false} />
            </span>
            <span className="inline-block animate-gentle-float" style={{ animationDelay: '0.5s' }}>
              <BigOOwl size={30} float={false} />
            </span>
            <span className="inline-block animate-gentle-float" style={{ animationDelay: '0.75s' }}>
              <ByteBot size={30} float={false} crowned={levelInfo.level >= 2} />
            </span>
          </div>
        </div>

        {/* ===== ACTIVE UNIFIED PANEL ===== */}
        {activeTab === 'arcade' && (
          <GamesHubView
            embedded
            activeGameSlug={null}
            saveState={miniGameSave}
            adventureSave={adventureSave}
            onSelectGame={onSelectGame}
            onGameWin={onGameWin}
            onAdventureFeedback={onAdventureFeedback}
            onLearnInStudio={(algoId) => onInspectInStudio(algoId, 0)}
            onOpenArena={() => onSelectTab('quizzes')}
          />
        )}

        {activeTab === 'code' && (
          <PlaygroundView
            embedded
            activeProblemSlug={null}
            saveState={playgroundSave}
            onSelectProblem={onSelectProblem}
            onSolveProblem={onSolveProblem}
            onSaveDraft={onSaveDraft}
            onAddCustomProblem={onAddCustomProblem}
            onDeleteCustomProblem={onDeleteCustomProblem}
            onOpenStudio={(algoId) => onInspectInStudio(algoId, 0)}
          />
        )}

        {(activeTab === 'quizzes' || activeTab === 'badges') && (
          <GameArenaView
            embedded
            forcedTab={activeTab === 'quizzes' ? 'challenges' : 'achievements'}
            language={language}
            onLanguageChange={onLanguageChange}
            progress={arenaProgress}
            adventureSave={adventureSave}
            activeWorldId={null}
            onActiveQuizChange={setQuizActive}
            onSelectWorld={onSelectWorld}
            onAdventureFeedback={onAdventureFeedback}
            onRecordRun={onRecordArenaRun}
            onInspectInStudio={onInspectInStudio}
            isCodeDrawerOpenMobile={isCodeDrawerOpenMobile}
            onCloseCodeDrawerMobile={onCloseCodeDrawerMobile}
          />
        )}
      </div>
    </div>
  );
};
