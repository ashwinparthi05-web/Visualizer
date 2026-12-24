import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ACHIEVEMENTS,
  ADVENTURE_WORLDS,
  AdventureSaveState,
  AdventureWorldId,
  getWorldMeta,
  loadAdventureSave,
  saveAdventureSave,
} from './arena/adventureData';
import { WorldActionFeedback } from './arena/worlds/WorldCanvasEngine';
import { AlgoLabView, LabSubTab } from './components/AlgoLabView';
import { InteractiveBackdrop } from './components/background/InteractiveBackdrop';
import { MapControlState, MapDriveMode, MapTelemetry } from './components/background/savanna/SavannaLivingLayer';
import { MapExplorerView, MapPaperTint } from './components/MapExplorerView';
import { CatalogSidebar } from './components/CatalogSidebar';
import { CheatsheetView } from './components/CheatsheetView';
import { CodeFollowerPanel } from './components/CodeFollowerPanel';
import { EditorialHomeView } from './components/EditorialHomeView';
import { MarginMascotLayer } from './components/mascots/MarginMascotLayer';
import { emitMascotTrigger } from './components/mascots/mascotEvents';
import { OopsView } from './components/OopsView';
import { PlayHubView, PlaySubTab } from './components/PlayHubView';
import { ShortcutsModal } from './components/ShortcutsModal';
import { StudioControls } from './components/StudioControls';
import { TopicsView } from './components/TopicsView';
import { TopNav } from './components/TopNav';
import { BlueprintView } from './components/visualizers/BlueprintView';
import { VisualizerStage } from './components/visualizers/VisualizerStage';
import {
  DSA_TOPIC_MAP,
  loadCompletedTopics,
  saveCompletedTopics,
} from './data/dsaQuestContent';
import { OOP_TOPIC_MAP } from './data/oopTopics';
import {
  PlaygroundProblem,
  PlaygroundSaveState,
  addCustomPlaygroundProblem,
  loadPlaygroundSave,
  recordPlaygroundSolve,
  removeCustomPlaygroundProblem,
  savePlaygroundDraft,
} from './data/playgroundProblems';
import { clampDuration } from './engines/helpers';
import { getAlgorithmMetaById, getEngineById } from './engines/registry';
import {
  MiniGameSaveState,
  MiniGameSlug,
  getMiniGameMeta,
  loadMiniGameSave,
  recordMiniGameWin,
} from './games/gameCatalog';
import {
  AlgorithmInputValues,
  AppMode,
  ArenaProgress,
  ExecutionFrame,
  LANGUAGE_ORDER,
  LanguageKey,
} from './types/trace';
import {
  isMuted as readInitialMuted,
  playPointerTick,
  playSuccessFanfare,
  playSwapChord,
  playValueTone,
  subscribeMute,
  toggleMute,
  unlockAudio,
} from './utils/audio';
import { pushRoute, readRoute } from './utils/routing';
import {
  loadArenaProgress,
  loadPreferredLanguage,
  recordArenaRun,
  savePreferredLanguage,
} from './utils/storage';

function triggerFrameAudio(frame: ExecutionFrame, isFinal: boolean): void {
  if (isFinal) {
    playSuccessFanfare();
    return;
  }
  const hasSwap = frame.highlights.some((h) => h.role === 'swap');
  if (hasSwap) {
    playSwapChord();
    return;
  }
  if (frame.visualType === 'array' && frame.arrayState && frame.arrayState.length > 0) {
    const compare = frame.highlights.find((h) => h.role === 'compare' || h.role === 'active' || h.role === 'pivot');
    if (compare && typeof compare.id === 'number' && frame.arrayState[compare.id] !== undefined) {
      const min = Math.min(...frame.arrayState);
      const max = Math.max(...frame.arrayState);
      playValueTone(frame.arrayState[compare.id], min, max, 95);
      return;
    }
  }
  playPointerTick();
}

export const App: React.FC = () => {
  const initialRoute = useMemo(() => readRoute(), []);
  const [mode, setMode] = useState<AppMode>(initialRoute.mode);
  const [selectedAlgorithmId, setSelectedAlgorithmId] = useState<string>(() =>
    initialRoute.algorithmId && getEngineById(initialRoute.algorithmId)
      ? initialRoute.algorithmId
      : 'bubble-sort'
  );
  const [activeTopicSlug, setActiveTopicSlug] = useState<string | null>(() =>
    initialRoute.topicSlug && DSA_TOPIC_MAP.has(initialRoute.topicSlug) ? initialRoute.topicSlug : null
  );
  const [activeOopSlug, setActiveOopSlug] = useState<string | null>(() =>
    initialRoute.oopTopicSlug && OOP_TOPIC_MAP.has(initialRoute.oopTopicSlug)
      ? initialRoute.oopTopicSlug
      : null
  );
  const [activeLabSlug, setActiveLabSlug] = useState<string | null>(initialRoute.labSlug ?? null);
  const [activeGameSlug, setActiveGameSlug] = useState<string | null>(() =>
    initialRoute.gameSlug && getMiniGameMeta(initialRoute.gameSlug) ? initialRoute.gameSlug : null
  );
  const [activeWorldId, setActiveWorldId] = useState<AdventureWorldId | null>(() =>
    initialRoute.worldId && ADVENTURE_WORLDS.some((w) => w.id === initialRoute.worldId)
      ? (initialRoute.worldId as AdventureWorldId)
      : null
  );
  const [activeProblemSlug, setActiveProblemSlug] = useState<string | null>(
    initialRoute.problemSlug ?? null
  );
  const [playSubTab, setPlaySubTab] = useState<PlaySubTab>(() => {
    if (initialRoute.mode === 'playground') return 'code';
    if (initialRoute.mode === 'arena') return 'badges';
    return 'arcade';
  });
  const [labSubTab, setLabSubTab] = useState<LabSubTab>(() =>
    initialRoute.mode === 'patterns' ? 'patterns' : 'experiments'
  );
  const [completedTopics, setCompletedTopics] = useState<string[]>(() => loadCompletedTopics());
  const [language, setLanguage] = useState<LanguageKey>(() => loadPreferredLanguage());
  const [customInputs, setCustomInputs] = useState<Record<string, AlgorithmInputValues>>({});
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [runId, setRunId] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speed, setSpeed] = useState<number>(1);
  const [muted, setMuted] = useState<boolean>(() => readInitialMuted());
  const [arenaProgress, setArenaProgress] = useState<ArenaProgress>(() => loadArenaProgress());
  const [adventureSave, setAdventureSave] = useState<AdventureSaveState>(() => loadAdventureSave());
  const [miniGameSave, setMiniGameSave] = useState<MiniGameSaveState>(() => loadMiniGameSave());
  const [playgroundSave, setPlaygroundSave] = useState<PlaygroundSaveState>(() => loadPlaygroundSave());
  const [mapDriveMode, setMapDriveMode] = useState<MapDriveMode>('follow');
  const [mapShowTrail, setMapShowTrail] = useState<boolean>(true);
  const [mapShowPhysics, setMapShowPhysics] = useState<boolean>(false);
  const [mapPaperTint, setMapPaperTint] = useState<MapPaperTint>('sketch');
  const [mapDispatch, setMapDispatch] = useState<{ x: number; y: number; nonce: number } | null>(null);
  const [mapHonkNonce, setMapHonkNonce] = useState<number>(0);
  const [mapResetNonce, setMapResetNonce] = useState<number>(0);
  const [mapTelemetry, setMapTelemetry] = useState<MapTelemetry>({
    zone: 'River Bend Camp (HQ)',
    terrain: 'DRY TRAIL',
    speedKmh: 0,
    x: 684,
    y: 668,
    depthPct: 0,
  });

  const mapControls = useMemo<MapControlState>(
    () => ({
      driveMode: mapDriveMode,
      showTrail: mapShowTrail,
      showPhysics: mapShowPhysics,
      dispatchSignal: mapDispatch,
      honkNonce: mapHonkNonce,
      resetNonce: mapResetNonce,
      onTelemetry: setMapTelemetry,
    }),
    [mapDriveMode, mapShowTrail, mapShowPhysics, mapDispatch, mapHonkNonce, mapResetNonce]
  );
  const [shortcutsOpen, setShortcutsOpen] = useState<boolean>(false);
  const [catalogOpenMobile, setCatalogOpenMobile] = useState<boolean>(false);
  const [codeOpenMobile, setCodeOpenMobile] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const hasProgressedInRunRef = useRef<boolean>(false);

  const selectedMeta = getAlgorithmMetaById(selectedAlgorithmId);
  const selectedEngine = getEngineById(selectedAlgorithmId);

  const activeInput: AlgorithmInputValues = useMemo(() => {
    if (!selectedEngine) return {};
    return customInputs[selectedEngine.meta.id] ?? selectedEngine.defaultInput;
  }, [selectedEngine, customInputs]);

  const frames: ExecutionFrame[] = useMemo(() => {
    if (!selectedEngine) return [];
    return selectedEngine.generateTrace(activeInput);
  }, [selectedEngine, activeInput]);

  const safeStepIndex = Math.min(stepIndex, Math.max(0, frames.length - 1));
  const currentFrame = frames[safeStepIndex];
  const prevFrame = safeStepIndex > 0 ? frames[safeStepIndex - 1] : undefined;
  const durationMs = clampDuration(speed);

  useEffect(() => {
    if (safeStepIndex > 0) hasProgressedInRunRef.current = true;
  }, [safeStepIndex]);

  useEffect(() => {
    const unsub = subscribeMute(setMuted);
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      unsub();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const r = readRoute();
      setMode(r.mode);
      if (r.algorithmId && getEngineById(r.algorithmId)) {
        setSelectedAlgorithmId(r.algorithmId);
        setStepIndex(0);
      }
      setActiveTopicSlug(r.topicSlug && DSA_TOPIC_MAP.has(r.topicSlug) ? r.topicSlug : null);
      setActiveOopSlug(
        r.oopTopicSlug && OOP_TOPIC_MAP.has(r.oopTopicSlug) ? r.oopTopicSlug : null
      );
      setActiveLabSlug(r.labSlug ?? null);
      setActiveProblemSlug(r.problemSlug ?? null);
      setActiveGameSlug(r.gameSlug && getMiniGameMeta(r.gameSlug) ? r.gameSlug : null);
      setActiveWorldId(
        r.worldId && ADVENTURE_WORLDS.some((w) => w.id === r.worldId)
          ? (r.worldId as AdventureWorldId)
          : null
      );
      if (r.mode === 'playground') setPlaySubTab('code');
      else if (r.mode === 'arena') setPlaySubTab('badges');
      else if (r.mode === 'games') setPlaySubTab('arcade');
      if (r.mode === 'patterns') setLabSubTab('patterns');
      else if (r.mode === 'lab') setLabSubTab('experiments');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleModeChange = useCallback(
    (nextMode: AppMode) => {
      setIsPlaying(false);
      setMode(nextMode);
      setCatalogOpenMobile(false);
      setCodeOpenMobile(false);
      if (nextMode === 'studio') {
        pushRoute({ mode: 'studio', algorithmId: selectedAlgorithmId });
      } else if (nextMode === 'topics') {
        setActiveTopicSlug(null);
        pushRoute({ mode: 'topics' });
      } else if (nextMode === 'lab') {
        setActiveLabSlug(null);
        setLabSubTab('experiments');
        pushRoute({ mode: 'lab' });
      } else if (nextMode === 'patterns') {
        setActiveLabSlug(null);
        setLabSubTab('patterns');
        pushRoute({ mode: 'patterns' });
      } else if (nextMode === 'playground') {
        setActiveProblemSlug(null);
        setActiveGameSlug(null);
        setActiveWorldId(null);
        setPlaySubTab('code');
        pushRoute({ mode: 'playground' });
      } else if (nextMode === 'games') {
        setActiveGameSlug(null);
        setActiveProblemSlug(null);
        setActiveWorldId(null);
        setPlaySubTab('arcade');
        pushRoute({ mode: 'games' });
      } else if (nextMode === 'arena') {
        setActiveWorldId(null);
        setActiveGameSlug(null);
        setActiveProblemSlug(null);
        setPlaySubTab('badges');
        pushRoute({ mode: 'arena' });
      } else if (nextMode === 'oops') {
        setActiveOopSlug(null);
        pushRoute({ mode: 'oops' });
      } else {
        pushRoute({ mode: nextMode });
      }
    },
    [selectedAlgorithmId]
  );

  const handleLanguageChange = useCallback((lang: LanguageKey) => {
    setLanguage(lang);
    savePreferredLanguage(lang);
  }, []);

  const handleSelectAlgorithm = useCallback((id: string) => {
    setIsPlaying(false);
    hasProgressedInRunRef.current = false;
    setSelectedAlgorithmId(id);
    setStepIndex(0);
    setMode('studio');
    pushRoute({ mode: 'studio', algorithmId: id });
    emitMascotTrigger('algo-select');
  }, []);

  const handleSelectTopic = useCallback((slug: string | null) => {
    setActiveTopicSlug(slug);
    setMode('topics');
    pushRoute({ mode: 'topics', topicSlug: slug ?? undefined });
  }, []);

  const handleSelectOopTopic = useCallback((slug: string | null) => {
    setActiveOopSlug(slug);
    setMode('oops');
    pushRoute({ mode: 'oops', oopTopicSlug: slug ?? undefined });
  }, []);

  const handleToggleTopicComplete = useCallback((slug: string) => {
    setCompletedTopics((prev) => {
      const completing = !prev.includes(slug);
      const next = completing ? [...prev, slug] : prev.filter((x) => x !== slug);
      saveCompletedTopics(next);
      if (completing) emitMascotTrigger('algo-complete');
      return next;
    });
  }, []);

  const handleSelectLab = useCallback((slug: string | null) => {
    setActiveLabSlug(slug);
    setLabSubTab('experiments');
    setMode('lab');
    pushRoute({ mode: 'lab', labSlug: slug ?? undefined });
  }, []);

  const handleSelectLabSubTab = useCallback((tab: LabSubTab) => {
    setLabSubTab(tab);
    setActiveLabSlug(null);
    if (tab === 'patterns') {
      setMode('patterns');
      pushRoute({ mode: 'patterns' });
    } else {
      setMode('lab');
      pushRoute({ mode: 'lab' });
    }
  }, []);

  const handleSelectProblem = useCallback((slug: string | null) => {
    setActiveProblemSlug(slug);
    setActiveGameSlug(null);
    setActiveWorldId(null);
    setPlaySubTab('code');
    setMode('playground');
    pushRoute({ mode: 'playground', problemSlug: slug ?? undefined });
  }, []);

  const handleSelectPlayTab = useCallback((tab: PlaySubTab) => {
    setPlaySubTab(tab);
    setActiveGameSlug(null);
    setActiveProblemSlug(null);
    setActiveWorldId(null);
    if (tab === 'code') {
      setMode('playground');
      pushRoute({ mode: 'playground' });
    } else if (tab === 'quizzes' || tab === 'badges') {
      setMode('arena');
      pushRoute({ mode: 'arena' });
    } else {
      setMode('games');
      pushRoute({ mode: 'games' });
    }
  }, []);

  const handleSolveProblem = useCallback((slug: string, xpReward: number) => {
    setPlaygroundSave((prev) => recordPlaygroundSolve(prev, slug, xpReward));
    emitMascotTrigger('algo-complete');
  }, []);

  const handleSaveCodeDraft = useCallback((draftKey: string, code: string) => {
    setPlaygroundSave((prev) => savePlaygroundDraft(prev, draftKey, code));
  }, []);

  const handleAddCustomProblem = useCallback((problem: PlaygroundProblem) => {
    setPlaygroundSave((prev) => addCustomPlaygroundProblem(prev, problem));
  }, []);

  const handleDeleteCustomProblem = useCallback((slug: string) => {
    setPlaygroundSave((prev) => removeCustomPlaygroundProblem(prev, slug));
  }, []);

  const handleSelectGame = useCallback((slug: string | null) => {
    setActiveGameSlug(slug);
    setActiveProblemSlug(null);
    setActiveWorldId(null);
    setPlaySubTab('arcade');
    setMode('games');
    pushRoute({ mode: 'games', gameSlug: slug ?? undefined });
  }, []);

  const handleSelectWorld = useCallback((worldId: AdventureWorldId | null) => {
    setActiveWorldId(worldId);
    setActiveGameSlug(null);
    setActiveProblemSlug(null);
    setPlaySubTab('arcade');
    setMode('arena');
    pushRoute({ mode: 'arena', worldId: worldId ?? undefined });
  }, []);

  const handleMiniGameWin = useCallback((slug: MiniGameSlug, score: number, optimal = true) => {
    setMiniGameSave((prev) => recordMiniGameWin(prev, slug, score, optimal));
    emitMascotTrigger('algo-complete');
  }, []);

  const handleApplyInput = useCallback(
    (next: AlgorithmInputValues) => {
      if (!selectedEngine) return;
      setIsPlaying(false);
      hasProgressedInRunRef.current = false;
      setCustomInputs((prev) => ({ ...prev, [selectedEngine.meta.id]: next }));
      setStepIndex(0);
    },
    [selectedEngine]
  );

  const handleRecordArenaRun = useCallback(
    (algorithmId: string, xpEarned: number, accuracy: number, completed: boolean) => {
      setArenaProgress((prev) => recordArenaRun(prev, algorithmId, xpEarned, accuracy, completed));
    },
    []
  );

  const handleAdventureFeedback = useCallback((worldId: AdventureWorldId, fb: WorldActionFeedback) => {
    setAdventureSave((prev) => {
      let xpAdd = fb.xpDelta ?? 0;
      const worldScores = { ...prev.worldScores };
      const worldOps = { ...prev.worldOps };
      if (fb.scoreDelta) worldScores[worldId] = (worldScores[worldId] ?? 0) + fb.scoreDelta;
      if (fb.triggers?.length || fb.scoreDelta) worldOps[worldId] = (worldOps[worldId] ?? 0) + 1;

      const missionProgress = { ...prev.missionProgress };
      const wProg = { ...(missionProgress[worldId] ?? {}) };
      const completedMissions = { ...prev.completedMissions };
      const wDone = new Set<number>(completedMissions[worldId] ?? []);
      const bossDefeated = { ...prev.bossDefeated };

      for (const trig of fb.triggers ?? []) wProg[trig] = (wProg[trig] ?? 0) + 1;

      const worldMeta = getWorldMeta(worldId);
      for (const m of worldMeta.missions) {
        if (!wDone.has(m.id) && (wProg[m.trigger] ?? 0) >= m.targetCount) {
          wDone.add(m.id);
          xpAdd += m.xp;
        }
      }
      if (!bossDefeated[worldId] && (wProg[worldMeta.boss.trigger] ?? 0) >= worldMeta.boss.targetCount) {
        bossDefeated[worldId] = true;
        xpAdd += worldMeta.boss.xp;
      }

      missionProgress[worldId] = wProg;
      completedMissions[worldId] = Array.from(wDone);

      const unlocked = new Set<string>(prev.unlockedAchievements);
      for (const achId of fb.achievements ?? []) {
        if (!unlocked.has(achId)) {
          const meta = ACHIEVEMENTS.find((a) => a.id === achId);
          if (meta) { unlocked.add(achId); xpAdd += meta.xp; }
        }
      }
      const worldsPlayed = Object.values(worldScores).filter((s) => s > 0).length;
      if (worldsPlayed >= 5 && !unlocked.has('world_explorer')) {
        unlocked.add('world_explorer');
        const meta = ACHIEVEMENTS.find((a) => a.id === 'world_explorer');
        if (meta) xpAdd += meta.xp;
      }

      const next: AdventureSaveState = {
        ...prev,
        adventureXp: prev.adventureXp + xpAdd,
        worldScores,
        worldOps,
        missionProgress,
        completedMissions,
        bossDefeated,
        unlockedAchievements: Array.from(unlocked),
      };
      saveAdventureSave(next);
      return next;
    });
  }, []);

  const handleInspectInStudio = useCallback((algorithmId: string, targetStep = 0) => {
    setIsPlaying(false);
    setSelectedAlgorithmId(algorithmId);
    setStepIndex(targetStep);
    setMode('studio');
    pushRoute({ mode: 'studio', algorithmId });
  }, []);

  useEffect(() => {
    if (mode !== 'studio' || !isPlaying || frames.length <= 1) return;
    if (safeStepIndex >= frames.length - 1) {
      setIsPlaying(false);
      return;
    }
    const delay = Math.max(120, Math.round(620 / speed));
    const timer = window.setTimeout(() => {
      const nextIdx = safeStepIndex + 1;
      const isFinal = nextIdx === frames.length - 1;
      setStepIndex(nextIdx);
      triggerFrameAudio(frames[nextIdx], isFinal);
      emitMascotTrigger(isFinal ? 'algo-complete' : 'algo-step');
    }, delay);
    return () => window.clearTimeout(timer);
  }, [mode, isPlaying, safeStepIndex, frames, speed]);

  const handleStepForward = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => {
      if (prev >= frames.length - 1) return prev;
      const nextIdx = prev + 1;
      const isFinal = nextIdx === frames.length - 1;
      triggerFrameAudio(frames[nextIdx], isFinal);
      emitMascotTrigger(isFinal ? 'algo-complete' : 'algo-step');
      return nextIdx;
    });
  }, [frames]);

  const handleStepBack = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => {
      if (prev <= 0) return prev;
      playPointerTick();
      return prev - 1;
    });
  }, []);

  const handleReset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
    playPointerTick();
  }, []);

  const handlePlayPause = useCallback(() => {
    if (frames.length <= 1) return;
    if (safeStepIndex >= frames.length - 1) {
      hasProgressedInRunRef.current = false;
      setRunId((r) => r + 1);
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }
    if (!isPlaying && safeStepIndex === 0 && hasProgressedInRunRef.current) {
      hasProgressedInRunRef.current = false;
      setRunId((r) => r + 1);
      setIsPlaying(true);
      return;
    }
    setIsPlaying((prev) => !prev);
  }, [frames.length, safeStepIndex, isPlaying]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
      if (e.key === 'Escape') {
        setShortcutsOpen(false);
        setCatalogOpenMobile(false);
        setCodeOpenMobile(false);
        return;
      }
      if (isTyping) return;
      if (e.key === '?') { e.preventDefault(); setShortcutsOpen((prev) => !prev); return; }
      if (e.key === 'm' || e.key === 'M') { e.preventDefault(); toggleMute(); return; }
      if (e.key === '/' && mode === 'studio') { e.preventDefault(); searchInputRef.current?.focus(); return; }
      const num = Number(e.key);
      if (num >= 1 && num <= 5) { e.preventDefault(); handleLanguageChange(LANGUAGE_ORDER[num - 1]); return; }
      if (mode === 'studio' && selectedEngine) {
        if (e.key === ' ') { e.preventDefault(); handlePlayPause(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); handleStepForward(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); handleStepBack(); }
        else if (e.key === 'r' || e.key === 'R') { e.preventDefault(); handleReset(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, selectedEngine, handleLanguageChange, handlePlayPause, handleStepForward, handleStepBack, handleReset]);

  const totalCombinedXp =
    arenaProgress.totalXp +
    adventureSave.adventureXp +
    miniGameSave.totalXp +
    playgroundSave.playgroundXp;

  const pageKey = `${mode}:${activeTopicSlug ?? ''}:${activeLabSlug ?? ''}:${activeGameSlug ?? ''}:${activeProblemSlug ?? ''}:${activeOopSlug ?? ''}:${activeWorldId ?? ''}:${playSubTab}`;
  const showBgProps =
    mode !== 'studio' && !activeGameSlug && !activeProblemSlug && !activeWorldId;

  return (
    <div className="relative h-screen w-screen flex flex-col text-[var(--ink)] overflow-hidden">
      <InteractiveBackdrop
        showInteractiveProps={showBgProps}
        isMapModule={mode === 'map'}
        paperTint={mapPaperTint}
        mapControls={mode === 'map' ? mapControls : undefined}
      />
      <div className="relative z-30 shrink-0">
        <TopNav
          mode={mode}
          onModeChange={handleModeChange}
          totalXp={totalCombinedXp}
          isMuted={muted}
          onToggleMute={() => toggleMute()}
          onOpenShortcuts={() => setShortcutsOpen(true)}
          onToggleCatalogDrawer={() => setCatalogOpenMobile((prev) => !prev)}
          onToggleCodeDrawer={() => setCodeOpenMobile((prev) => !prev)}
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col overflow-hidden min-h-0">

      {mode === 'home' ? (
        <EditorialHomeView
          language={language}
          onLanguageChange={handleLanguageChange}
          completedTopics={completedTopics}
          solvedPlaygroundCount={playgroundSave.solvedSlugs.length}
          onOpenTopics={(slug) => handleSelectTopic(slug ?? null)}
          onOpenLab={(slug) => handleSelectLab(slug ?? null)}
          onOpenPlayground={(slug) => handleSelectProblem(slug ?? null)}
          onOpenStudio={(algoId) => (algoId ? handleSelectAlgorithm(algoId) : handleModeChange('studio'))}
          onOpenGames={(slug) => handleSelectGame(slug ?? null)}
          onOpenPatterns={() => handleModeChange('patterns')}
          onOpenOops={() => handleModeChange('oops')}
          onOpenCheatsheet={() => handleModeChange('cheatsheet')}
          onOpenArena={() => handleModeChange('arena')}
          totalXp={totalCombinedXp}
        />
      ) : mode === 'games' || mode === 'playground' || mode === 'arena' ? (
        <main className="flex-1 flex overflow-hidden min-h-0">
          <PlayHubView
            activeTab={playSubTab}
            onSelectTab={handleSelectPlayTab}
            language={language}
            onLanguageChange={handleLanguageChange}
            activeGameSlug={activeGameSlug}
            activeProblemSlug={activeProblemSlug}
            activeWorldId={activeWorldId}
            miniGameSave={miniGameSave}
            adventureSave={adventureSave}
            playgroundSave={playgroundSave}
            arenaProgress={arenaProgress}
            onSelectGame={handleSelectGame}
            onGameWin={handleMiniGameWin}
            onSelectProblem={handleSelectProblem}
            onSolveProblem={handleSolveProblem}
            onSaveDraft={handleSaveCodeDraft}
            onAddCustomProblem={handleAddCustomProblem}
            onDeleteCustomProblem={handleDeleteCustomProblem}
            onSelectWorld={handleSelectWorld}
            onAdventureFeedback={handleAdventureFeedback}
            onRecordArenaRun={handleRecordArenaRun}
            onInspectInStudio={handleInspectInStudio}
            isCodeDrawerOpenMobile={codeOpenMobile}
            onCloseCodeDrawerMobile={() => setCodeOpenMobile(false)}
          />
        </main>
      ) : mode === 'topics' ? (
        <TopicsView
          activeTopicSlug={activeTopicSlug}
          completedSlugs={completedTopics}
          onToggleComplete={handleToggleTopicComplete}
          onSelectTopic={handleSelectTopic}
          onOpenStudio={(id) => handleInspectInStudio(id, 0)}
          onOpenLab={(slug) => handleSelectLab(slug)}
          onOpenGame={(slug) => handleSelectGame(slug)}
        />
      ) : mode === 'lab' || mode === 'patterns' ? (
        <AlgoLabView
          activeSubTab={labSubTab}
          onSelectSubTab={handleSelectLabSubTab}
          activeLabSlug={activeLabSlug}
          onSelectLab={handleSelectLab}
          onOpenStudio={(id) => handleInspectInStudio(id, 0)}
          onOpenTopic={(slug) => handleSelectTopic(slug)}
          onOpenGame={(slug) => handleSelectGame(slug)}
        />
      ) : mode === 'oops' ? (
        <OopsView
          activeTopicSlug={activeOopSlug}
          onSelectTopic={handleSelectOopTopic}
          preferredLanguage={language}
          onOpenStudio={(id) => handleInspectInStudio(id, 0)}
        />
      ) : mode === 'cheatsheet' ? (
        <CheatsheetView />
      ) : mode === 'map' ? (
        <MapExplorerView
          driveMode={mapDriveMode}
          onDriveModeChange={setMapDriveMode}
          showTrail={mapShowTrail}
          onToggleTrail={() => setMapShowTrail((v) => !v)}
          showPhysics={mapShowPhysics}
          onTogglePhysics={() => setMapShowPhysics((v) => !v)}
          paperTint={mapPaperTint}
          onPaperTintChange={setMapPaperTint}
          onDispatch={(wp) => {
            setMapDriveMode((prev) => (prev === 'manual' ? 'follow' : prev));
            setMapDispatch((prev) => ({ x: wp.x, y: wp.y, nonce: (prev?.nonce ?? 0) + 1 }));
          }}
          onHonk={() => setMapHonkNonce((n) => n + 1)}
          onReset={() => setMapResetNonce((n) => n + 1)}
          telemetry={mapTelemetry}
        />
      ) : mode === 'studio' ? (
        <main className="flex-1 flex overflow-hidden min-h-0">
          <CatalogSidebar
            selectedId={selectedAlgorithmId}
            onSelectAlgorithm={handleSelectAlgorithm}
            arenaProgress={arenaProgress}
            searchInputRef={searchInputRef}
            isOpenMobile={catalogOpenMobile}
            onCloseMobile={() => setCatalogOpenMobile(false)}
          />

          {selectedEngine && currentFrame ? (
            <>
              <section className="flex-1 flex flex-col overflow-hidden min-w-0">
                <VisualizerStage
                  meta={selectedEngine.meta}
                  frame={currentFrame}
                  totalFrames={frames.length}
                  durationMs={durationMs}
                />
                <StudioControls
                  engine={selectedEngine}
                  input={activeInput}
                  onApplyInput={handleApplyInput}
                  stepIndex={safeStepIndex}
                  totalFrames={frames.length}
                  isPlaying={isPlaying}
                  speed={speed}
                  onPlayPause={handlePlayPause}
                  onStepBack={handleStepBack}
                  onStepForward={handleStepForward}
                  onReset={handleReset}
                  onJumpEnd={() => {
                    setIsPlaying(false);
                    setStepIndex(Math.max(0, frames.length - 1));
                  }}
                  onScrub={(idx) => {
                    setIsPlaying(false);
                    setStepIndex(idx);
                  }}
                  onSpeedChange={setSpeed}
                />
              </section>

              <CodeFollowerPanel
                engine={selectedEngine}
                frame={currentFrame}
                prevFrame={prevFrame}
                frames={frames}
                runId={runId}
                isPlaying={isPlaying}
                onSelectStep={(idx) => {
                  setIsPlaying(false);
                  setStepIndex(idx);
                }}
                language={language}
                onLanguageChange={handleLanguageChange}
                onApplyInput={handleApplyInput}
                isOpenMobile={codeOpenMobile}
                onCloseMobile={() => setCodeOpenMobile(false)}
              />
            </>
          ) : selectedMeta ? (
            <section className="flex-1 overflow-hidden">
              <BlueprintView meta={selectedMeta} onLaunchEngine={handleSelectAlgorithm} />
            </section>
          ) : null}
        </main>
      ) : null}
      </div>

      {mode !== 'map' && (
        <MarginMascotLayer
          mode={mode}
          pageKey={pageKey}
          isActivityRunning={isPlaying}
          paused={shortcutsOpen}
          stepNumber={safeStepIndex + 1}
        />
      )}
      <ShortcutsModal isOpen={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
    </div>
  );
};

export default App;
