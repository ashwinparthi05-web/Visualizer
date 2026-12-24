import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  HelpCircle,
  Trophy,
} from 'lucide-react';
import { MINI_GAMES, MiniGameMeta, MiniGameRecord } from './gameCatalog';

interface GamePageShellProps {
  meta: MiniGameMeta;
  record?: MiniGameRecord;
  lastToast?: string | null;
  onBackToHub: () => void;
  onSelectGame: (slug: string) => void;
  onLearnInStudio: (algoId: string) => void;
  children: React.ReactNode;
}

export const GamePageShell: React.FC<GamePageShellProps> = ({
  meta,
  record,
  lastToast,
  onBackToHub,
  onSelectGame,
  onLearnInStudio,
  children,
}) => {
  const [showHowTo, setShowHowTo] = useState(false);

  const idx = MINI_GAMES.findIndex((g) => g.slug === meta.slug);
  const prevGame = MINI_GAMES[(idx - 1 + MINI_GAMES.length) % MINI_GAMES.length];
  const nextGame = MINI_GAMES[(idx + 1) % MINI_GAMES.length];

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* Contextual DSA Quest Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b-2 border-dashed border-[#d5d0e3]">
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={onBackToHub} className="btn btn-sm bg-white">
              <ArrowLeft className="w-3.5 h-3.5" /> all games
            </button>
            <span className="pill bg-[#fff4c2] px-3 py-1 text-xs font-mono">
              skill: {meta.skill}
            </span>
            <span className="pill bg-[#ece6ff] px-2.5 py-1 text-[10px] font-mono">
              {meta.origin}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onLearnInStudio(meta.studioAlgoId)}
            className="btn btn-sm bg-[#8ecbff]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            learn {meta.learnLabel}
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Title Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3.5">
              <span className="w-12 h-12 rounded-[14px] bg-[#ffd84d] border-[2.5px] border-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] flex items-center justify-center text-2xl shrink-0">
                {meta.icon}
              </span>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#77738c] font-bold">
                  {meta.category} · {meta.difficulty}
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-[#1f1d2b] leading-tight">
                  {meta.title}
                </h1>
              </div>
            </div>
            <p className="text-base text-[#4a4760] max-w-2xl">{meta.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {record && record.wins > 0 && (
              <div className="pill bg-[#dcf8e5] px-3 py-1.5 inline-flex items-center gap-2 text-xs font-mono tabular-nums">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#0f8a5f]" />
                <span>{record.wins} win{record.wins === 1 ? '' : 's'}</span>
                <span>·</span>
                <Trophy className="w-3 h-3" />
                <span>{record.bestScore}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowHowTo((p) => !p)}
              className="btn btn-sm bg-white"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              How to play
              {showHowTo ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            </button>
          </div>
        </div>

        {showHowTo && (
          <div className="card-flat bg-[#fff4c2] px-5 py-3.5 text-sm text-[#1f1d2b] leading-relaxed animate-fade-in">
            💡 {meta.howToPlay}
          </div>
        )}

        {/* Main Playable Comic Card (light playful cream theme) */}
        <div className="relative card overflow-hidden bg-[#fffdf7]">
          <div className="h-2.5 w-full border-b-2 border-[#1f1d2b]" style={{ backgroundColor: meta.accent }} />
          {lastToast && (
            <div className="absolute top-4 right-4 z-20 pill bg-[#ffd84d] px-3.5 py-1.5 text-xs font-mono font-bold text-[#1f1d2b] shadow-[3px_3px_0_#1f1d2b] animate-fade-in">
              {lastToast}
            </div>
          )}
          <div className="p-5 sm:p-7 text-[#1f1d2b]">{children}</div>
        </div>

        {/* Footer Prev / Studio / Next */}
        <div className="pt-4 border-t-2 border-dashed border-[#d5d0e3] flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => onSelectGame(prevGame.slug)} className="btn btn-sm bg-white">
            <ArrowLeft className="w-3.5 h-3.5" /> {prevGame.icon} {prevGame.title}
          </button>
          <button type="button" onClick={() => onLearnInStudio(meta.studioAlgoId)} className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#4a4760] hover:text-[#1f1d2b]">
            <FlaskConical className="w-3.5 h-3.5" /> Inspect in Visualizer Studio
          </button>
          <button type="button" onClick={() => onSelectGame(nextGame.slug)} className="btn btn-sm bg-white">
            {nextGame.icon} {nextGame.title} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
