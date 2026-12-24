import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Code2,
  Keyboard,
  Menu,
  Moon,
  Sun,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { AppMode } from '../types/trace';
import { AlgoQuestLogo } from './AlgoQuestLogo';
import { NavTabIcon } from './NavTabIcon';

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

const NAV_ITEMS: Array<{
  id: AppMode;
  label: string;
  lightHoverBg: string;
  lightDot: string;
  darkAccent: string;
  tiltDeg: string;
}> = [
  { id: 'topics', label: 'Topics', lightHoverBg: '#F7E5BC', lightDot: '#E6A832', darkAccent: '#7FD8FF', tiltDeg: '-1.6deg' },
  { id: 'lab', label: 'Labs', lightHoverBg: '#D3E3E3', lightDot: '#5B8A8C', darkAccent: '#5CE1C6', tiltDeg: '1.5deg' },
  { id: 'studio', label: 'Studio', lightHoverBg: '#F2D2C6', lightDot: '#D16A4C', darkAccent: '#FF9466', tiltDeg: '-1.4deg' },
  { id: 'games', label: 'Play', lightHoverBg: '#EAE4F2', lightDot: '#8B6FB0', darkAccent: '#C4B5FD', tiltDeg: '1.8deg' },
  { id: 'patterns', label: 'Patterns', lightHoverBg: '#DFE9EE', lightDot: '#4E7D96', darkAccent: '#7FD8FF', tiltDeg: '-1.5deg' },
  { id: 'oops', label: 'OOPs', lightHoverBg: '#F5DFCD', lightDot: '#D98E5C', darkAccent: '#F2B84B', tiltDeg: '1.6deg' },
  { id: 'cheatsheet', label: 'Sheet', lightHoverBg: '#F8ECD0', lightDot: '#B08938', darkAccent: '#A8E6CF', tiltDeg: '-1.3deg' },
];

/** Vintage blueprint lab flask & gear chalk mark (Dark Mode) */
const BlueprintBrandMark: React.FC = () => (
  <svg
    width="36"
    height="36"
    viewBox="0 0 40 40"
    fill="none"
    className="shrink-0 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="36" height="36" rx="5" fill="#0E223D" stroke="#7FD8FF" strokeWidth="1.5" />
    {/* Corner ticks */}
    <path d="M2 8 V2 H8 M32 2 H38 V8 M38 32 V38 H32 M8 38 H2 V32" stroke="#F2B84B" strokeWidth="1.2" />
    {/* Flask */}
    <path
      d="M15 9 H22 M16.5 9 V17 L10 29 C9.4 30.2 10.2 31.5 11.6 31.5 H25.4 C26.8 31.5 27.6 30.2 27 29 L20.5 17 V9"
      stroke="#7FD8FF"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M12.5 25.5 H24.5 L26 29.5 H11 Z" fill="rgba(92,225,198,0.28)" stroke="#5CE1C6" strokeWidth="1" />
    {/* Gear accent */}
    <circle cx="29" cy="14" r="4" stroke="#F2B84B" strokeWidth="1.3" strokeDasharray="2 1.5" />
    <circle cx="29" cy="14" r="1.4" fill="#F2B84B" />
    {/* Bubbles */}
    <circle cx="17" cy="23" r="1.2" fill="#7FD8FF" />
    <circle cx="21" cy="21" r="1" fill="#5CE1C6" />
  </svg>
);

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
  const { isDark, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const prevXpRef = useRef(totalXp);
  const [xpPop, setXpPop] = useState<string | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    visible: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, visible: false });
  const [stampTick, setStampTick] = useState(0);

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

  const isNavActive = useCallback(
    (id: AppMode) =>
      id === 'games' ? mode === 'games' || mode === 'playground' || mode === 'arena' : mode === id,
    [mode]
  );

  const activeTabItem = NAV_ITEMS.find((item) => isNavActive(item.id)) ?? null;
  const activeTabId = activeTabItem?.id ?? null;

  useEffect(() => {
    if (activeTabId) {
      setStampTick((t) => t + 1);
    }
  }, [activeTabId]);

  const measureIndicator = useCallback(() => {
    const activeEl = activeTabId ? tabRefs.current[activeTabId] : null;
    if (!activeEl || !navRef.current) {
      setIndicatorStyle((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }
    setIndicatorStyle({
      left: activeEl.offsetLeft,
      top: activeEl.offsetTop,
      width: activeEl.offsetWidth,
      height: activeEl.offsetHeight,
      visible: true,
    });
  }, [activeTabId]);

  useLayoutEffect(() => {
    measureIndicator();
  }, [measureIndicator, isDark]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl) return;
    window.addEventListener('resize', measureIndicator);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(measureIndicator);
      observer.observe(navEl);
    }
    return () => {
      window.removeEventListener('resize', measureIndicator);
      observer?.disconnect();
    };
  }, [measureIndicator]);

  return (
    <header
      className={`nav-bar-enter sticky top-0 z-40 h-[62px] w-full px-3 sm:px-5 flex items-center justify-between gap-2 shrink-0 transition-colors ${
        isDark
          ? 'bg-[#0B172A]/95 border-b border-[#5A87A8]/70 shadow-[0_4px_20px_rgba(3,10,22,0.55)]'
          : 'bg-[#F4EFE6]/95 border-b-2 border-[#1C2129] shadow-[0_2px_0_rgba(28,33,41,0.12)]'
      }`}
      style={{ backdropFilter: 'blur(10px)' }}
    >
      {/* Subtle blueprint scanline shimmer rail in Dark Mode */}
      {isDark && (
        <span
          aria-hidden="true"
          className="nav-scanline pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px]"
        />
      )}

      {/* Left: Brand */}
      <div className="flex items-center gap-2 shrink-0">
        {mode === 'studio' && (
          <button
            type="button"
            onClick={onToggleCatalogDrawer}
            className="lg:hidden btn-sm p-1.5"
            aria-label="Toggle algorithm catalog"
          >
            <Menu className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => onModeChange('home')}
          aria-label="Algo.Quest Home"
          className="group flex items-center gap-2.5 text-left focus:outline-none active:scale-[0.97] transition-transform"
        >
          {isDark ? (
            <>
              <BlueprintBrandMark />
              <div className="flex flex-col leading-none">
                <span className="text-[9.5px] font-mono font-bold uppercase tracking-[0.14em] text-[#7FD8FF]">
                  DSA
                </span>
                <span className="text-[19px] font-bold tracking-tight leading-tight text-[#EAF4FF] font-hand">
                  Algo<span className="text-[#F2B84B]">.</span>Quest
                </span>
              </div>
            </>
          ) : (
            <AlgoQuestLogo isDark={false} />
          )}
        </button>
      </div>

      {/* Center: 7-Tab Navigation with Dual-Mode Unique Per-Tab Animations */}
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        data-theme-mode={isDark ? 'dark' : 'light'}
        className={`nav-region hidden lg:flex relative items-center gap-1 xl:gap-1.5 ${
          isDark ? 'nav-region--dark rounded-[8px] px-1.5 py-1' : 'nav-region--light'
        }`}
        style={
          activeTabItem
            ? ({ '--active-dark-accent': activeTabItem.darkAccent } as React.CSSProperties)
            : undefined
        }
      >
        {/* Blueprint drafting rail chrome (Dark Mode only) */}
        {isDark && (
          <>
            <span aria-hidden="true" className="nav-rail-trace pointer-events-none absolute bottom-0 left-2 right-2 h-[1px]" />
            <span aria-hidden="true" className="pointer-events-none absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-[#7FD8FF]/70 rounded-tl-[4px]" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-[1px] -right-[1px] w-2 h-2 border-b border-r border-[#7FD8FF]/70 rounded-br-[4px]" />
          </>
        )}

        {/* Sliding GPU-composited active indicator pill (elastic comic stamp vs damped blueprint reticle) */}
        <span
          aria-hidden="true"
          className={`nav-active-pill pointer-events-none absolute left-0 top-0 z-0 ${
            isDark ? 'nav-active-pill--dark rounded-[5px]' : 'nav-active-pill--light rounded-[10px_12px_9px_11px]'
          }`}
          style={{
            transform: `translate3d(${indicatorStyle.left}px, ${indicatorStyle.top}px, 0)`,
            width: `${indicatorStyle.width}px`,
            height: `${indicatorStyle.height}px`,
            opacity: indicatorStyle.visible ? 1 : 0,
            transition: isDark
              ? 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'
              : 'transform 420ms cubic-bezier(0.34, 1.48, 0.56, 1), width 360ms cubic-bezier(0.34, 1.38, 0.56, 1), opacity 180ms ease',
          }}
        >
          <span
            key={`${isDark ? 'bp' : 'cm'}-${stampTick}`}
            className={`block w-full h-full relative overflow-hidden ${
              isDark ? 'nav-active-pill-inner--dark rounded-[4px]' : 'nav-active-pill-inner--light rounded-[8px_10px_7px_9px]'
            }`}
          />
          {isDark && (
            <>
              <span className="nav-reticle-corner absolute -top-0.5 -left-0.5 w-1.5 h-1.5 border-t-[1.5px] border-l-[1.5px]" />
              <span className="nav-reticle-corner absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 border-b-[1.5px] border-r-[1.5px]" />
            </>
          )}
        </span>

        {NAV_ITEMS.map(({ id, label, lightHoverBg, lightDot, darkAccent, tiltDeg }, idx) => {
          const active = isNavActive(id);
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[id] = el;
              }}
              type="button"
              data-active={active ? 'true' : 'false'}
              data-tab={id}
              onClick={() => onModeChange(id)}
              style={
                {
                  '--tab-idx': idx,
                  '--tab-light-bg': lightHoverBg,
                  '--tab-light-dot': lightDot,
                  '--tab-dark-accent': darkAccent,
                  '--tab-tilt': tiltDeg,
                } as React.CSSProperties
              }
              className={`nav-tab-btn nav-tab-btn--${id} relative z-10 px-2.5 xl:px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap flex items-center gap-1.5 focus:outline-none ${
                isDark ? 'nav-tab-btn--dark rounded-[5px]' : 'nav-tab-btn--light rounded-[9px]'
              }`}
            >
              {/* Dark Mode expanding corner crosshair brackets */}
              {isDark && (
                <>
                  <span aria-hidden="true" className="nav-bp-corner nav-bp-tl pointer-events-none" />
                  <span aria-hidden="true" className="nav-bp-corner nav-bp-tr pointer-events-none" />
                  <span aria-hidden="true" className="nav-bp-corner nav-bp-bl pointer-events-none" />
                  <span aria-hidden="true" className="nav-bp-corner nav-bp-br pointer-events-none" />
                  <span aria-hidden="true" className="nav-bp-sweep pointer-events-none" />
                  {!active && <span aria-hidden="true" className="nav-bp-led pointer-events-none" />}
                </>
              )}

              {/* Light Mode comic ink burst / pastel sheen accent */}
              {!isDark && !active && (
                <span aria-hidden="true" className="nav-cm-dot pointer-events-none" />
              )}

              <NavTabIcon id={id} className="w-[15px] h-[15px] shrink-0" />
              <span className="nav-tab-label">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right: XP, Utility icons, and ONE compact icon-only Theme Toggle */}
      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => onModeChange('arena')}
          title="Open Play Hub XP & Badges"
          className={`group hero-bar-sheen relative hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono font-bold tabular-nums transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${
            xpPop ? 'nav-xp-bump' : ''
          } ${
            isDark
              ? 'rounded-[5px] bg-[#2B2414]/90 border border-[#F2B84B] text-[#F2B84B] hover:bg-[#3A311B]'
              : 'rounded-[9px] bg-[#E6A832] border-2 border-[#1C2129] text-[#1C2129] shadow-[2px_2px_0_#1C2129] hover:bg-[#d99b26]'
          }`}
        >
          <Trophy className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:-rotate-12 group-hover:scale-110" />
          <span>{totalXp} XP</span>
          {xpPop && (
            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 pill bg-[#E6A832] text-[#1C2129] px-2 py-0.5 text-[10px] font-mono font-bold whitespace-nowrap animate-xp-pop pointer-events-none z-50">
              {xpPop}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          title={isMuted ? 'Unmute audio (M)' : 'Mute audio (M)'}
          aria-label={isMuted ? 'Unmute audio' : 'Mute audio'}
          className={`group w-8 h-8 rounded-[8px] flex items-center justify-center transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${
            isDark
              ? isMuted
                ? 'bg-[#402620] border border-[#FF9466] text-[#FF9466]'
                : 'bg-[#0E1F38] border border-[#5A87A8] text-[#9FB9D3] hover:text-[#7FD8FF] hover:border-[#7FD8FF]'
              : isMuted
              ? 'bg-[#F2D2C6] border-[1.75px] border-[#1C2129] text-[#1C2129]'
              : 'bg-[#FFFDF8] border-[1.75px] border-[#1C2129] text-[#1C2129] hover:bg-[#F7E5BC]'
          }`}
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-6" />
          ) : (
            <Volume2 className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110 group-hover:rotate-6" />
          )}
        </button>

        <button
          type="button"
          onClick={onOpenShortcuts}
          title="Keyboard shortcuts (?)"
          aria-label="Keyboard shortcuts"
          className={`group hidden sm:flex w-8 h-8 rounded-[8px] items-center justify-center transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${
            isDark
              ? 'bg-[#0E1F38] border border-[#5A87A8] text-[#9FB9D3] hover:text-[#7FD8FF] hover:border-[#7FD8FF]'
              : 'bg-[#FFFDF8] border-[1.75px] border-[#1C2129] text-[#1C2129] hover:bg-[#F7E5BC]'
          }`}
        >
          <Keyboard className="w-3.5 h-3.5 transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-6" />
        </button>

        {(mode === 'studio' || mode === 'arena') && (
          <button
            type="button"
            onClick={onToggleCodeDrawer}
            className={`lg:hidden w-8 h-8 rounded-[8px] flex items-center justify-center transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${
              isDark
                ? 'bg-[#132A4A] border border-[#7FD8FF] text-[#7FD8FF]'
                : 'bg-[#DFE9EE] border-[1.75px] border-[#1C2129] text-[#1C2129]'
            }`}
            aria-label="Toggle code follower panel"
          >
            <Code2 className="w-3.5 h-3.5" />
          </button>
        )}

        {/* SINGLE COMPACT ROUNDED-SQUARE THEME TOGGLE (NO TEXT LABEL) */}
        <button
          type="button"
          onClick={toggleTheme}
          title={isDark ? 'Switch to Sunday Comic Light Mode' : 'Switch to Vintage Blueprint Dark Mode'}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          aria-pressed={isDark}
          className={`group w-9 h-9 rounded-[9px] flex items-center justify-center transition-all shrink-0 focus:outline-none hover:-translate-y-0.5 active:translate-y-0.5 ${
            isDark
              ? 'bg-[#102642] border border-[#7FD8FF] text-[#FFF4CC] shadow-[0_0_12px_rgba(127,216,255,0.3)] hover:shadow-[0_0_16px_rgba(242,184,75,0.45)] hover:border-[#F2B84B]'
              : 'bg-[#FFFDF8] border-[1.8px] border-[#1C2129] text-[#1C2129] shadow-[2px_2px_0_#1C2129] hover:bg-[#F7E5BC] active:translate-x-[1px] active:shadow-[1px_1px_0_#1C2129]'
          }`}
        >
          <span
            key={isDark ? 'sun' : 'moon'}
            className="nav-theme-spin transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110"
          >
            {isDark ? (
              <Sun
                className="w-[18px] h-[18px] text-[#F7DC94]"
                style={{ filter: 'drop-shadow(0 0 5px rgba(247, 220, 148, 0.7))' }}
              />
            ) : (
              <Moon className="w-[17px] h-[17px] text-[#1C2129] fill-[#1C2129]/15" />
            )}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((p) => !p)}
          className={`lg:hidden w-8 h-8 rounded-[8px] flex items-center justify-center transition-transform active:scale-95 ${
            isDark
              ? 'bg-[#133154] border border-[#7FD8FF] text-[#EAF4FF]'
              : 'bg-[#E6A832] border-[1.75px] border-[#1C2129] text-[#1C2129]'
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Tablet / Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div
          className={`nav-mobile-drop lg:hidden absolute top-[62px] left-0 right-0 p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 z-50 ${
            isDark
              ? 'bg-[#0B172A] border-b border-[#5A87A8] shadow-[0_8px_24px_rgba(3,10,22,0.7)]'
              : 'bg-[#F4EFE6] border-b-2 border-[#1C2129] shadow-[0_6px_0_rgba(28,33,41,0.2)]'
          }`}
        >
          {NAV_ITEMS.map(({ id, label, lightHoverBg, lightDot, darkAccent, tiltDeg }, idx) => {
            const active = isNavActive(id);
            return (
              <button
                key={id}
                type="button"
                data-active={active ? 'true' : 'false'}
                data-tab={id}
                onClick={() => {
                  onModeChange(id);
                  setMobileMenuOpen(false);
                }}
                style={
                  {
                    '--tab-idx': idx,
                    '--tab-light-bg': lightHoverBg,
                    '--tab-light-dot': lightDot,
                    '--tab-dark-accent': darkAccent,
                    '--tab-tilt': tiltDeg,
                  } as React.CSSProperties
                }
                className={`nav-tab-btn nav-tab-btn--${id} ${
                  isDark ? 'nav-tab-btn--dark' : 'nav-tab-btn--light'
                } btn btn-sm justify-start ${
                  active
                    ? isDark
                      ? '!bg-[#133154] !border-[#7FD8FF] !text-[#7FD8FF]'
                      : '!bg-[#E6A832] !border-[#1C2129] !text-[#1C2129]'
                    : ''
                }`}
              >
                <NavTabIcon id={id} className="w-[15px] h-[15px] shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
