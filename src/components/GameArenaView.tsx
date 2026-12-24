import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Flame,
  FlaskConical,
  Heart,
  Lightbulb,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Swords,
  Trophy,
  XCircle,
  Eye,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  ADVENTURE_WORLDS,
  AdventureSaveState,
  AdventureWorldId,
  DAILY_CHALLENGES,
  getPlayerLevelInfo,
  getWorldMeta,
} from '../arena/adventureData';
import { WorldActionFeedback } from '../arena/worlds/WorldCanvasEngine';
import { CATEGORIES, IMPLEMENTED_ENGINES, getEngineById } from '../engines/registry';
import { AlgorithmEngine, ArenaProgress, LanguageKey } from '../types/trace';
import { playErrorBuzz, playPointerTick, playSuccessFanfare, playSwapChord } from '../utils/audio';
import { getRankTitle } from '../utils/storage';
import { AdventureWorldPlayer } from './AdventureWorldPlayer';
import { MascotSpeech } from './CartoonCharacters';
import { CodeFollowerPanel } from './CodeFollowerPanel';
import { VisualizerStage } from './visualizers/VisualizerStage';

interface GameArenaViewProps {
  language: LanguageKey;
  onLanguageChange: (lang: LanguageKey) => void;
  progress: ArenaProgress;
  adventureSave: AdventureSaveState;
  activeWorldId?: AdventureWorldId | null;
  embedded?: boolean;
  forcedTab?: ArenaTab;
  onActiveQuizChange?: (active: boolean) => void;
  onSelectWorld?: (id: AdventureWorldId | null) => void;
  onAdventureFeedback: (worldId: AdventureWorldId, fb: WorldActionFeedback) => void;
  onRecordRun: (algorithmId: string, xpEarned: number, accuracy: number, completed: boolean) => void;
  onInspectInStudio: (algorithmId: string, stepIndex?: number) => void;
  isCodeDrawerOpenMobile: boolean;
  onCloseCodeDrawerMobile: () => void;
}

type ArenaTab = 'worlds' | 'challenges' | 'achievements';

const CATEGORIES_FILTER = ['All', ...CATEGORIES];

export const GameArenaView: React.FC<GameArenaViewProps> = ({
  language,
  onLanguageChange,
  progress,
  adventureSave,
  activeWorldId: controlledWorldId,
  embedded = false,
  forcedTab,
  onActiveQuizChange,
  onSelectWorld,
  onAdventureFeedback,
  onRecordRun,
  onInspectInStudio,
  isCodeDrawerOpenMobile,
  onCloseCodeDrawerMobile,
}) => {
  const [localHubTab, setLocalHubTab] = useState<ArenaTab>('worlds');
  const hubTab: ArenaTab = forcedTab ?? localHubTab;
  const setHubTab = setLocalHubTab;
  const [localWorldId, setLocalWorldId] = useState<AdventureWorldId | null>(null);
  const activeWorldId = controlledWorldId !== undefined ? controlledWorldId : localWorldId;
  const setActiveWorldId = (id: AdventureWorldId | null) => {
    setLocalWorldId(id);
    onSelectWorld?.(id);
  };
  const [activeEngineId, setActiveEngineId] = useState<string | null>(null);
  React.useEffect(() => {
    onActiveQuizChange?.(Boolean(activeEngineId));
  }, [activeEngineId, onActiveQuizChange]);
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [arenaSearch, setArenaSearch] = useState<string>('');

  const activeEngine: AlgorithmEngine | undefined = activeEngineId
    ? getEngineById(activeEngineId)
    : undefined;

  // Classic 200-challenge interactive session state
  const [stepIndex, setStepIndex] = useState(0);
  const [challengeRunId, setChallengeRunId] = useState(0);
  const [lives, setLives] = useState(3);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const [errorTargetId, setErrorTargetId] = useState<string | number | null>(null);
  const [feedback, setFeedback] = useState<{ kind: 'correct' | 'wrong' | 'reveal'; text: string } | null>(null);
  const [xpPop, setXpPop] = useState<string | null>(null);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const frames = useMemo(() => {
    if (!activeEngine) return [];
    return activeEngine.generateTrace(activeEngine.defaultInput);
  }, [activeEngine]);

  const totalGameSteps = useMemo(() => frames.filter((f) => Boolean(f.gameStep)).length, [frames]);
  const completedGameSteps = useMemo(() => {
    let count = 0;
    for (let i = 0; i < stepIndex; i++) if (frames[i]?.gameStep) count++;
    return count;
  }, [frames, stepIndex]);

  const currentFrame = frames[stepIndex];
  const prevFrame = stepIndex > 0 ? frames[stepIndex - 1] : undefined;
  const multiplier = Math.min(3, 1 + Math.floor(streak / 3));

  const startChallenge = (engineId: string) => {
    setActiveWorldId(null);
    setActiveEngineId(engineId);
    setStepIndex(0);
    setChallengeRunId((r) => r + 1);
    setLives(3);
    setStreak(0);
    setMaxStreak(0);
    setSessionXp(0);
    setCorrectCount(0);
    setWrongCount(0);
    setHintShown(false);
    setErrorTargetId(null);
    setFeedback(null);
    setXpPop(null);
    setStatus('playing');
  };

  React.useEffect(() => {
    if (!activeEngine || status !== 'playing' || frames.length === 0 || !currentFrame) return;
    if (currentFrame.gameStep) return;

    if (stepIndex >= frames.length - 1) {
      const totalAttempts = correctCount + wrongCount;
      const accuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 100;
      setStatus('won');
      playSuccessFanfare();
      onRecordRun(activeEngine.meta.id, sessionXp, accuracy, true);
      return;
    }

    const timer = window.setTimeout(() => {
      playPointerTick();
      setStepIndex((prev) => Math.min(prev + 1, frames.length - 1));
    }, 360);

    return () => window.clearTimeout(timer);
  }, [activeEngine, status, frames, stepIndex, currentFrame, correctCount, wrongCount, sessionXp, onRecordRun]);

  // ---------------------- ACTIVE ADVENTURE WORLD VIEW ----------------------
  if (activeWorldId) {
    const worldMeta = getWorldMeta(activeWorldId);
    return (
      <AdventureWorldPlayer
        world={worldMeta}
        saveState={adventureSave}
        onFeedback={onAdventureFeedback}
        onBack={() => setActiveWorldId(null)}
        onOpenStudio={(algoId) => onInspectInStudio(algoId, 0)}
      />
    );
  }

  // ---------------------- ACTIVE 200-CHALLENGE GAMEPLAY ----------------------
  if (activeEngine && currentFrame) {
    const gs = currentFrame.gameStep;
    const totalAttempts = correctCount + wrongCount;
    const liveAccuracy = totalAttempts > 0 ? Math.round((correctCount / totalAttempts) * 100) : 100;
    const nextEngine =
      IMPLEMENTED_ENGINES[(IMPLEMENTED_ENGINES.findIndex((e) => e.meta.id === activeEngine.meta.id) + 1) % IMPLEMENTED_ENGINES.length];

    const handleCorrect = (msg: string) => {
      if (!gs) return;
      const base = hintShown ? Math.round(gs.xpReward * 0.6) : gs.xpReward;
      const earned = Math.round(base * multiplier);
      const nextStreak = streak + 1;
      setStreak(nextStreak);
      setMaxStreak((prev) => Math.max(prev, nextStreak));
      setCorrectCount((prev) => prev + 1);
      setSessionXp((prev) => prev + earned);
      setHintShown(false);
      setErrorTargetId(null);
      setFeedback({ kind: 'correct', text: msg });
      setXpPop(`+${earned} XP`);
      playSwapChord();
      window.setTimeout(() => setXpPop(null), 900);
      window.setTimeout(() => {
        setFeedback(null);
        setStepIndex((prev) => Math.min(prev + 1, frames.length - 1));
      }, 420);
    };

    const handleWrong = (targetId: string | number | null, msg: string) => {
      const nextLives = Math.max(0, lives - 1);
      setLives(nextLives);
      setStreak(0);
      setWrongCount((prev) => prev + 1);
      setErrorTargetId(targetId);
      setFeedback({ kind: 'wrong', text: msg });
      playErrorBuzz();
      window.setTimeout(() => setErrorTargetId(null), 480);
      if (nextLives <= 0) {
        const attempts = correctCount + wrongCount + 1;
        const accuracy = attempts > 0 ? Math.round((correctCount / attempts) * 100) : 0;
        window.setTimeout(() => {
          setStatus('lost');
          onRecordRun(activeEngine.meta.id, sessionXp, accuracy, false);
        }, 420);
      }
    };

    const handleOptionClick = (optId: string) => {
      if (status !== 'playing' || !gs || feedback?.kind === 'correct') return;
      if (optId === gs.correctOptionId) handleCorrect('Spot on! Advancing execution...');
      else handleWrong(null, 'Not quite — try again or use a Hint.');
    };

    const handleTargetClick = (id: string | number) => {
      if (status !== 'playing' || !gs || feedback?.kind === 'correct') return;
      if (gs.type !== 'select-node' && gs.type !== 'select-cell') return;
      if (gs.targets.some((t) => String(t) === String(id))) handleCorrect(`Locked target ${id}!`);
      else handleWrong(id, `Target ${id} isn't right for this line.`);
    };

    const handleReveal = () => {
      if (status !== 'playing' || !gs) return;
      const answerText = gs.type === 'choose-option' ? gs.options?.find((o) => o.id === gs.correctOptionId)?.label ?? gs.correctOptionId : gs.targets.join(', ');
      setStreak(0);
      setHintShown(false);
      setFeedback({ kind: 'reveal', text: `Answer: ${answerText} (0 XP).` });
      window.setTimeout(() => {
        setFeedback(null);
        setStepIndex((prev) => Math.min(prev + 1, frames.length - 1));
      }, 850);
    };

    return (
      <div className="flex-1 flex overflow-hidden relative">
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="px-4 sm:px-6 py-2.5 bg-[#fffdf7] border-b border-[#1f1d2b] flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setActiveEngineId(null)} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] bg-white hover:bg-[#fff4c2] border border-[#1f1d2b] text-xs font-mono text-[#4a4760] hover:text-[#1f1d2b]">
                <ArrowLeft className="w-3.5 h-3.5" /> Hub
              </button>
              <div>
                <div className="font-serif text-[19px] leading-tight text-[#1f1d2b]">{activeEngine.meta.gameModeTitle ?? activeEngine.meta.name}</div>
                <div className="text-[11px] font-mono text-[#0f8a5f] tabular-nums">Decision {Math.min(completedGameSteps + (gs ? 1 : 0), totalGameSteps)} / {totalGameSteps}</div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 relative">
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-white border border-[#1f1d2b]">
                {[0, 1, 2].map((i) => (
                  <Heart key={i} className={`w-3.5 h-3.5 ${i < lives ? 'text-rose-400 fill-rose-400' : 'text-[#2D3540]'}`} />
                ))}
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono font-semibold text-[#c2410c] tabular-nums">
                <Flame className="w-3.5 h-3.5" /> {streak} ({multiplier}x)
              </div>
              <div className="relative inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-white border border-[#1f1d2b] text-xs font-mono font-semibold text-[#0f8a5f] tabular-nums">
                <Trophy className="w-3.5 h-3.5" /> {sessionXp} XP
                {xpPop && <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs font-mono font-bold text-[#0f8a5f] whitespace-nowrap animate-xp-pop pointer-events-none">{xpPop}</span>}
              </div>
              <button type="button" onClick={() => onInspectInStudio(activeEngine.meta.id, stepIndex)} className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[4px] bg-white hover:bg-[#fff4c2] border border-[#1f1d2b] text-xs font-mono text-[#0f8a5f]">
                <FlaskConical className="w-3.5 h-3.5" /> Inspect
              </button>
            </div>
          </div>

          <VisualizerStage
            meta={activeEngine.meta}
            frame={currentFrame}
            totalFrames={frames.length}
            durationMs={340}
            interactive={Boolean(gs && (gs.type === 'select-node' || gs.type === 'select-cell') && status === 'playing')}
            errorTargetId={errorTargetId}
            onTargetClick={handleTargetClick}
          />

          <div className="border-t border-[#1f1d2b] bg-[#fffdf7] px-4 sm:px-6 py-4 shrink-0">
            {gs ? (
              <div className="max-w-4xl mx-auto space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <p className="text-sm font-medium text-[#1f1d2b]">
                    <span className="inline-flex items-center px-2 py-0.5 mr-2 rounded-[2px] text-[10px] font-mono uppercase tracking-wider bg-[#8fe3a8] text-[#0f8a5f] border border-[#1f1d2b]">Your Turn</span>
                    {gs.instruction}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    <button type="button" onClick={() => setHintShown(true)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-white hover:bg-[#fff4c2] border border-[#E6C88A]/35 text-xs font-mono text-[#c2410c]">
                      <Lightbulb className="w-3.5 h-3.5" /> Hint
                    </button>
                    <button type="button" onClick={handleReveal} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-[4px] bg-white hover:bg-[#fff4c2] border border-[#1f1d2b] text-xs font-mono text-[#4a4760]">
                      <Eye className="w-3.5 h-3.5" /> Reveal
                    </button>
                  </div>
                </div>
                {gs.type === 'choose-option' && gs.options && (
                  <div className="flex flex-wrap gap-2.5">
                    {gs.options.map((opt) => (
                      <button key={opt.id} type="button" onClick={() => handleOptionClick(opt.id)} className="px-4 py-2.5 rounded-[4px] bg-white hover:bg-[#8fe3a8] border border-[#1f1d2b] hover:border-[#7DD3C0]/60 text-sm font-medium text-[#1f1d2b] hover:text-[#0f8a5f] transition-all">
                        {opt.label}
                      </button>
                    ))}
                  </div>
                )}
                {(gs.type === 'select-node' || gs.type === 'select-cell') && (
                  <div className="text-xs font-mono text-[#0f8a5f] flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" /> Click the matching element inside the canvas above!
                  </div>
                )}
                {hintShown && <div className="px-3 py-2 rounded-[4px] bg-[#E6C88A]/10 border border-[#E6C88A]/30 text-xs text-[#c2410c] font-mono">Hint: {gs.hint}</div>}
                {feedback && (
                  <div className={`px-3 py-2 rounded-[4px] border text-xs font-mono flex items-center gap-2 ${feedback.kind === 'correct' ? 'bg-[#7DD3C0]/12 border-[#1f1d2b] text-[#0f8a5f]' : feedback.kind === 'wrong' ? 'bg-rose-500/12 border-rose-400/40 text-rose-200 animate-shake-error' : 'bg-white/[0.05] border-white/[0.15] text-[#1f1d2b]'}`}>
                    {feedback.kind === 'correct' ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <XCircle className="w-4 h-4 shrink-0" />}
                    {feedback.text}
                  </div>
                )}
              </div>
            ) : (
              <div className="max-w-4xl mx-auto flex items-center justify-center gap-2.5 text-xs font-mono text-[#4a4760] py-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3C0] animate-pulse" />
                Executing setup transition...
              </div>
            )}
          </div>
        </div>

        <CodeFollowerPanel engine={activeEngine} frame={currentFrame} prevFrame={prevFrame} frames={frames} runId={challengeRunId} language={language} onLanguageChange={onLanguageChange} arenaMode isOpenMobile={isCodeDrawerOpenMobile} onCloseMobile={onCloseCodeDrawerMobile} />

        {status !== 'playing' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
            <div className="w-full max-w-md rounded-2xl bg-[#fffdf7] border border-[#1f1d2b] shadow-2xl p-6 space-y-5 animate-fade-in">
              <div className="text-center space-y-2">
                <div className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center border ${status === 'won' ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-300' : 'bg-rose-500/15 border-rose-400/50 text-rose-300'}`}>
                  {status === 'won' ? <Trophy className="w-7 h-7" /> : <XCircle className="w-7 h-7" />}
                </div>
                <h2 className="text-2xl font-extrabold text-[#1f1d2b]">{status === 'won' ? 'Challenge Conquered!' : 'Out of Hearts'}</h2>
                <p className="text-xs font-mono text-[#4a4760]">{activeEngine.meta.gameModeTitle ?? activeEngine.meta.name}</p>
              </div>
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl bg-white border border-[#1f1d2b] p-3"><div className="text-[10px] font-mono text-[#77738c]">XP</div><div className="text-lg font-mono font-bold text-amber-300 tabular-nums">+{sessionXp}</div></div>
                <div className="rounded-xl bg-white border border-[#1f1d2b] p-3"><div className="text-[10px] font-mono text-[#77738c]">ACCURACY</div><div className="text-lg font-mono font-bold text-emerald-300 tabular-nums">{liveAccuracy}%</div></div>
                <div className="rounded-xl bg-white border border-[#1f1d2b] p-3"><div className="text-[10px] font-mono text-[#77738c]">STREAK</div><div className="text-lg font-mono font-bold text-cyan-300 tabular-nums">{maxStreak}</div></div>
              </div>
              <div className="flex flex-col gap-2">
                <button type="button" onClick={() => startChallenge(nextEngine.meta.id)} className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm inline-flex items-center justify-center gap-2">Next Challenge <ArrowRight className="w-4 h-4" /></button>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => startChallenge(activeEngine.meta.id)} className="py-2 rounded-xl bg-[#fff4c2] border border-[#1f1d2b] text-xs font-semibold text-[#1f1d2b] inline-flex items-center justify-center gap-1.5"><RotateCcw className="w-3.5 h-3.5" /> Replay</button>
                  <button type="button" onClick={() => onInspectInStudio(activeEngine.meta.id, 0)} className="py-2 rounded-xl bg-[#fff4c2] border border-[#1f1d2b] text-xs font-semibold text-cyan-300 inline-flex items-center justify-center gap-1.5"><FlaskConical className="w-3.5 h-3.5" /> Studio</button>
                </div>
                <button type="button" onClick={() => setActiveEngineId(null)} className="py-1.5 text-xs font-mono text-[#4a4760] hover:text-[#1f1d2b]">Return to Hub</button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ---------------------- UNIFIED GAME OF DSA HUB ----------------------
  const combinedXp = progress.totalXp + adventureSave.adventureXp;
  const levelInfo = getPlayerLevelInfo(combinedXp);
  const totalMissionsDone = Object.values(adventureSave.completedMissions).reduce((a, b) => a + b.length, 0);
  const totalMissionsAll = ADVENTURE_WORLDS.reduce((a, w) => a + w.missions.length, 0);
  const masteredChallenges = IMPLEMENTED_ENGINES.filter((e) => progress.records[e.meta.id]?.completed).length;

  const q = arenaSearch.trim().toLowerCase().replace(/^#/, '');
  const filteredChallenges = IMPLEMENTED_ENGINES.filter((e) => {
    if (categoryFilter !== 'All' && e.meta.category !== categoryFilter) return false;
    if (!q) return true;
    return (
      String(e.meta.catalogNumber ?? '').includes(q) ||
      e.meta.name.toLowerCase().includes(q) ||
      (e.meta.gameModeTitle ?? '').toLowerCase().includes(q) ||
      e.meta.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const innerSections = (
    <>
      {!embedded ? (
        <>
          {/* Editorial Player Profile Hero */}
          <div className="rounded-[18px] border-[2.5px] shadow-[4px_4px_0_#1f1d2b] bg-[#fffdf7] border border-[#1f1d2b] border-t-[2.5px] border-t-[#1f1d2b] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-5 min-w-0">
              <div className="w-16 h-16 rounded-[6px] bg-white border border-[#1f1d2b] flex flex-col items-center justify-center shrink-0">
                <span className="text-[9px] font-mono uppercase tracking-[0.16em] text-[#0f8a5f]">LVL</span>
                <span className="font-serif text-[28px] text-[#1f1d2b] leading-none tabular-nums">
                  {levelInfo.level}
                </span>
              </div>
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.16em] text-[#0f8a5f]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7DD3C0]" />
                  Game of DSA · Adventure Engine
                </div>
                <h1 className="font-serif text-[32px] sm:text-[38px] leading-none text-[#1f1d2b] tracking-[-0.02em]">
                  {getRankTitle(combinedXp)}
                </h1>
                <div className="flex items-center gap-3 max-w-sm pt-2">
                  <div className="flex-1 h-[3px] bg-white/[0.09] overflow-hidden">
                    <div
                      className="h-full bg-[#7DD3C0] transition-all duration-500"
                      style={{ width: `${levelInfo.pct}%` }}
                    />
                  </div>
                  <span className="text-[11px] font-mono text-[#4a4760] tabular-nums shrink-0">
                    {levelInfo.currentLevelXp} / {levelInfo.nextLevelXp} XP
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 shrink-0">
              <div className="rounded-[6px] bg-white border border-[#1f1d2b] px-4 py-3 text-center">
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#77738c]">Total XP</div>
                <div className="font-serif text-[24px] text-[#1f1d2b] tabular-nums mt-0.5 leading-tight">{combinedXp}</div>
              </div>
              <div className="rounded-[6px] bg-white border border-[#1f1d2b] px-4 py-3 text-center">
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#77738c]">Quests</div>
                <div className="font-serif text-[24px] text-[#0f8a5f] tabular-nums mt-0.5 leading-tight">
                  {totalMissionsDone}/{totalMissionsAll}
                </div>
              </div>
              <div className="rounded-[6px] bg-white border border-[#1f1d2b] px-4 py-3 text-center">
                <div className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#77738c]">Badges</div>
                <div className="font-serif text-[24px] text-[#c2410c] tabular-nums mt-0.5 leading-tight">
                  {adventureSave.unlockedAchievements.length}/{ACHIEVEMENTS.length}
                </div>
              </div>
            </div>
          </div>

          {/* Clean Underline 3-Tab Arena Switcher */}
          <div className="flex flex-wrap items-center gap-6 border-b border-[#1f1d2b]">
            {([
              { id: 'worlds', label: 'Adventure Worlds', badge: '10', icon: Compass },
              { id: 'challenges', label: 'Quiz Challenges', badge: `${masteredChallenges}/200`, icon: Swords },
              { id: 'achievements', label: 'Badges & Daily', badge: `${adventureSave.unlockedAchievements.length}/${ACHIEVEMENTS.length}`, icon: Award },
            ] as Array<{ id: ArenaTab; label: string; badge: string; icon: React.ComponentType<{ className?: string }> }>).map((t) => {
              const active = hubTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setHubTab(t.id)}
                  className={`inline-flex items-center gap-2 pb-3 text-[11px] font-mono uppercase tracking-[0.13em] border-b-2 transition-colors ${
                    active
                      ? 'text-[#1f1d2b] border-[#7DD3C0]'
                      : 'text-[#77738c] border-transparent hover:text-[#1f1d2b]'
                  }`}
                >
                  <t.icon className="w-3.5 h-3.5" />
                  {t.label}
                  <span className={`text-[10px] tabular-nums ${active ? 'text-[#0f8a5f]' : 'text-[#5E6773]'}`}>
                    {t.badge}
                  </span>
                </button>
              );
            })}
          </div>
        </>
      ) : (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <MascotSpeech
            mascot="bigoowl"
            name="Big-O Owl"
            bg="#ddf0ff"
            message={
              hubTab === 'challenges'
                ? `Test your intuition across all 200 live-synced Code Follower challenges — streaks multiply your XP up to 3x!`
                : `Complete daily quests and unlock all ${ACHIEVEMENTS.length} badges to boost your level even faster!`
            }
          />
          {hubTab === 'challenges' && (
            <span className="pill bg-[#fff4c2] px-3 py-1.5 text-xs font-mono font-bold shrink-0">
              Mastered {masteredChallenges}/200
            </span>
          )}
        </div>
      )}

        {/* TAB 1: 10 PLAYABLE ADVENTURE WORLDS */}
        {hubTab === 'worlds' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ADVENTURE_WORLDS.map((w) => {
              const doneCount = (adventureSave.completedMissions[w.id] ?? []).length;
              const bestScore = adventureSave.worldScores[w.id] ?? 0;
              const pct = Math.round((doneCount / w.missions.length) * 100);
              return (
                <div
                  key={w.id}
                  onClick={() => setActiveWorldId(w.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && setActiveWorldId(w.id)}
                  className="group relative rounded-[16px] border-2 shadow-[3px_3px_0_#1f1d2b] bg-[#fffdf7] border border-[#1f1d2b] hover:shadow-[5px_5px_0_#1f1d2b] p-5 flex flex-col justify-between gap-4 cursor-pointer transition-all hover:-translate-y-0.5 overflow-hidden"
                >
                  {/* Crisp Top Accent Stripe */}
                  <div className="absolute left-0 right-0 top-0 h-[2px] opacity-80 group-hover:opacity-100 transition-opacity" style={{ backgroundColor: w.accent }} />

                  <div className="space-y-3 pt-1">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-[6px] bg-white border border-[#1f1d2b] flex items-center justify-center text-xl shrink-0">
                          {w.icon}
                        </div>
                        <div>
                          <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#77738c]">
                            World {w.order}
                          </div>
                          <h2 className="font-serif text-[21px] text-[#1f1d2b] group-hover:text-[#0f8a5f] leading-tight">
                            {w.name}
                          </h2>
                          <div className="text-[10px] font-mono uppercase tracking-[0.08em] mt-0.5" style={{ color: w.accent }}>
                            {w.concept}
                          </div>
                        </div>
                      </div>
                      {bestScore > 0 && (
                        <span className="px-2 py-0.5 rounded-[3px] bg-white border border-[#E6C88A]/30 text-[10px] font-mono text-[#c2410c] tabular-nums shrink-0">
                          {bestScore} pts
                        </span>
                      )}
                    </div>

                    <p className="text-[13px] text-[#4a4760] leading-relaxed">{w.description}</p>

                    <div className="flex flex-wrap gap-1.5">
                      {w.tags.slice(0, 4).map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded-[2px] bg-white border border-[#e7e4f0] text-[10px] font-mono text-[#4a4760]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-[#e7e4f0]">
                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 h-[3px] bg-white/[0.08] overflow-hidden">
                        <div className="h-full transition-all duration-300" style={{ width: `${pct}%`, backgroundColor: w.accent }} />
                      </div>
                      <span className="text-[10px] font-mono text-[#4a4760] tabular-nums">
                        {doneCount}/{w.missions.length}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[#5E6773] font-mono text-[10px] tracking-wider">
                        {'●'.repeat(w.difficulty)}{'○'.repeat(4 - w.difficulty)}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#1f1d2b] group-hover:text-[#0f8a5f] transition-colors">
                        Enter World <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* TAB 2: 200 ALGORITHM CODE-FOLLOWER CHALLENGES */}
        {hubTab === 'challenges' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative max-w-md flex-1">
                <Search className="w-4 h-4 text-[#5E6773] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={arenaSearch}
                  onChange={(e) => setArenaSearch(e.target.value)}
                  placeholder="Search any of 200 challenges (#num, name, tag)..."
                  className="w-full pl-9 pr-3 py-2 rounded-[4px] bg-[#fffdf7] border border-[#1f1d2b] focus:border-[#7DD3C0]/60 focus:outline-none text-xs font-mono text-[#1f1d2b] placeholder:text-[#5E6773]"
                />
              </div>
              <span className="text-xs font-mono text-[#4a4760] tabular-nums">
                Showing {filteredChallenges.length} of 200
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {CATEGORIES_FILTER.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-2.5 py-1 rounded-[3px] text-[10px] font-mono uppercase tracking-[0.06em] border transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#8fe3a8] text-[#0f8a5f] border-[#1f1d2b]'
                      : 'bg-[#fffdf7] text-[#4a4760] border-[#1f1d2b] hover:text-[#1f1d2b]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredChallenges.map((engine) => {
                const rec = progress.records[engine.meta.id];
                return (
                  <div
                    key={engine.meta.id}
                    className={`rounded-[16px] border-2 shadow-[3px_3px_0_#1f1d2b] bg-[#fffdf7] border p-4 flex flex-col justify-between gap-3 transition-all hover:shadow-[5px_5px_0_#1f1d2b] ${
                      rec?.completed ? 'border-[#1f1d2b]' : 'border-[#1f1d2b]'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono text-[#0f8a5f] tabular-nums">
                          #{String(engine.meta.catalogNumber ?? 0).padStart(3, '0')}
                        </span>
                        {rec?.completed ? (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#0f8a5f]">
                            <CheckCircle2 className="w-3.5 h-3.5" /> {rec.bestAccuracy}%
                          </span>
                        ) : (
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#77738c]">{engine.meta.difficulty}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-serif text-[19px] leading-snug text-[#1f1d2b]">{engine.meta.gameModeTitle ?? engine.meta.name}</h3>
                        <div className="text-[11px] font-mono text-[#4a4760]">{engine.meta.name}</div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2.5 border-t border-[#e7e4f0]">
                      <button type="button" onClick={() => onInspectInStudio(engine.meta.id, 0)} className="px-3 py-1.5 rounded-[4px] bg-white hover:bg-[#fff4c2] border border-[#1f1d2b] text-[11px] font-mono text-[#4a4760]">Studio</button>
                      <button type="button" onClick={() => startChallenge(engine.meta.id)} className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#ffd84d] hover:bg-[#ffcf26] text-[#1f1d2b] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] font-mono uppercase tracking-[0.08em] font-semibold text-[11px]">
                        <Play className="w-3 h-3 fill-current" /> {rec?.completed ? 'Replay' : 'Play'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: ACHIEVEMENTS & DAILY CHALLENGES */}
        {hubTab === 'achievements' && (
          <div className="space-y-8">
            <div className="space-y-3">
              <h2 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#4a4760]">
                Daily Challenges
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {DAILY_CHALLENGES.map((d) => {
                  const w = getWorldMeta(d.worldId);
                  return (
                    <div key={d.id} className="rounded-[16px] border-2 shadow-[3px_3px_0_#1f1d2b] bg-[#fffdf7] border border-[#1f1d2b] p-4 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-[11px] font-mono" style={{ color: w.accent }}>
                            {w.icon} {w.name}
                          </span>
                          <span className="text-[10px] font-mono text-[#c2410c]">
                            +{d.xp} XP
                          </span>
                        </div>
                        <div className="font-serif text-[19px] text-[#1f1d2b]">{d.title}</div>
                        <p className="text-xs text-[#4a4760] mt-1 leading-relaxed">{d.prompt}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveWorldId(d.worldId)}
                        className="w-full py-2 rounded-[4px] bg-white hover:bg-[#fff4c2] border border-[#1f1d2b] text-[11px] font-mono uppercase tracking-[0.08em] text-[#1f1d2b] transition-colors"
                      >
                        Launch {w.name} →
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#4a4760]">
                Achievements ({adventureSave.unlockedAchievements.length}/{ACHIEVEMENTS.length})
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {ACHIEVEMENTS.map((a) => {
                  const unlocked = adventureSave.unlockedAchievements.includes(a.id);
                  return (
                    <div
                      key={a.id}
                      className={`rounded-[16px] border-2 shadow-[3px_3px_0_#1f1d2b] border p-4 flex items-start gap-3 ${
                        unlocked
                          ? 'bg-[#dcf8e5] border-[#1f1d2b]'
                          : 'bg-[#fffdf7]/65 border-[#1f1d2b] opacity-75'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-[6px] bg-white border border-[#1f1d2b] flex items-center justify-center text-xl shrink-0">
                        {a.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-serif text-[18px] leading-tight truncate ${unlocked ? 'text-[#1f1d2b]' : 'text-[#4a4760]'}`}>
                            {a.name}
                          </span>
                          <span className="text-[10px] font-mono text-[#c2410c] shrink-0">+{a.xp}</span>
                        </div>
                        <p className="text-xs text-[#4a4760] mt-0.5 leading-snug">{a.desc}</p>
                        {unlocked && (
                          <span className="inline-flex items-center gap-1 mt-1.5 text-[10px] font-mono text-[#0f8a5f]">
                            <CheckCircle2 className="w-3 h-3" /> Unlocked
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
    </>
  );

  if (embedded) {
    return <div className="space-y-6 animate-fade-in">{innerSections}</div>;
  }

  return (
    <div className="flex-1 overflow-y-auto bg-white p-5 sm:p-8 lg:p-10">
      <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">{innerSections}</div>
    </div>
  );
};
