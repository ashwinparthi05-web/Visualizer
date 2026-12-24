import React, { useEffect, useRef, useState } from 'react';
import { Code2, Keyboard, Menu, Volume2, VolumeX, X } from 'lucide-react';
import { AppMode } from '../types/trace';

interface TopNavProps {
  mode: AppMode;
  onModeChange: (mode: AppMode) => void;
  totalXp: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenShortcuts: () => void;
  onToggleCatalogDrawer: () => void;
  onToggleCodeDrawer: () => void;
}

const NAV_ITEMS: Array<{ id: AppMode; label: string; icon: string }> = [
  { id: 'topics', label: 'Topics', icon: '📚' },
  { id: 'lab', label: 'Labs', icon: '🧪' },
  { id: 'studio', label: 'Studio', icon: '🔬' },
  { id: 'games', label: 'Play', icon: '🎮' },
  { id: 'patterns', label: 'Patterns', icon: '🧭' },
  { id: 'oops', label: 'OOPs', icon: '🧱' },
  { id: 'cheatsheet', label: 'Sheet', icon: '📝' },
];

export const TopNav: React.FC<TopNavProps> = ({
  mode,
  onModeChange,
  totalXp,
  isMuted,
  onToggleMute,
  onOpenShortcuts,
  onToggleCatalogDrawer,
  onToggleCodeDrawer,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prevXpRef = useRef(totalXp);
  const [xpPop, setXpPop] = useState<string | null>(null);

  useEffect(() => {
    if (totalXp > prevXpRef.current) {
      const delta = totalXp - prevXpRef.current;
      setXpPop(`+${delta} XP`);
      const timer = window.setTimeout(() => setXpPop(null), 1100);
      prevXpRef.current = totalXp;
      return () => window.clearTimeout(timer);
    }
    prevXpRef.current = totalXp;
  }, [totalXp]);

  const isNavActive = (id: AppMode) =>
    id === 'games' ? mode === 'games' || mode === 'playground' || mode === 'arena' : mode === id;

  return (
    <header className="sticky top-0 z-40 h-[62px] w-full glass-panel border-b-[2.5px] border-[#1f1d2b] px-3 sm:px-5 flex items-center justify-between gap-2 shrink-0">
      {/* Left: Brand */}
      <div className="flex items-center gap-2 shrink-0">
        {mode === 'studio' && (
          <button
            type="button"
            onClick={onToggleCatalogDrawer}
            className="lg:hidden btn-sm bg-white p-1.5"
            aria-label="Toggle algorithm catalog"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => onModeChange('home')}
          className="flex items-center gap-2 group focus:outline-none"
        >
          <span className="w-9 h-9 rounded-[11px] bg-[#ffd84d] border-[2.5px] border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] flex items-center justify-center font-bold text-sm">
            DSA
          </span>
          <span className="text-lg font-bold tracking-tight text-[#1f1d2b] leading-none">
            Algo<span className="text-[#8b3fd9]">.</span>Quest
          </span>
        </button>
      </div>

      {/* Center: Streamlined 7-Tab Navigation */}
      <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1.5">
        {NAV_ITEMS.map((item) => {
          const active = isNavActive(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onModeChange(item.id)}
              className={`px-3 py-1.5 rounded-[10px] text-xs font-semibold border-2 transition-all whitespace-nowrap flex items-center gap-1.5 ${
                active
                  ? 'bg-[#ffd84d] border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-[#1f1d2b]'
                  : 'bg-transparent border-transparent text-[#4a4760] hover:bg-[#fff4c2] hover:border-[#1f1d2b] hover:text-[#1f1d2b]'
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right: XP, Audio, Shortcuts, Mobile drawers */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onModeChange('arena')}
          title="Open Play Hub XP & Badges"
          className="relative hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#dcf8e5] hover:bg-[#8fe3a8] border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-mono font-bold tabular-nums transition-colors"
        >
          <span>🏆</span>
          {totalXp} XP
          {xpPop && (
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 pill bg-[#ffd84d] px-2 py-0.5 text-[10px] font-mono font-bold whitespace-nowrap animate-xp-pop pointer-events-none z-50">
              {xpPop}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Unmute audio (M)' : 'Mute audio (M)'}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className={`btn-sm p-1.5 ${isMuted ? 'bg-[#ffe0e0]' : 'bg-white'}`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <button
          type="button"
          onClick={onOpenShortcuts}
          title="Keyboard shortcuts (?)"
          aria-label="Keyboard shortcuts"
          className="hidden sm:flex btn-sm bg-white p-1.5"
        >
          <Keyboard className="w-4 h-4" />
        </button>

        {(mode === 'studio' || mode === 'arena') && (
          <button
            type="button"
            onClick={onToggleCodeDrawer}
            className="lg:hidden btn-sm bg-[#ddf0ff] p-1.5"
            aria-label="Toggle code follower panel"
          >
            <Code2 className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setMobileMenuOpen((p) => !p)}
          className="lg:hidden btn-sm bg-[#ffd84d] p-1.5"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Tablet / Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[62px] left-0 right-0 bg-white border-b-[2.5px] border-[#1f1d2b] shadow-[0_6px_0_#1f1d2b] p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 z-50">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onModeChange(item.id);
                setMobileMenuOpen(false);
              }}
              className={`btn btn-sm justify-start ${isNavActive(item.id) ? 'bg-[#ffd84d]' : 'bg-[#fffdf7]'}`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
