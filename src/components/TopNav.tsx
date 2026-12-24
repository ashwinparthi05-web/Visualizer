import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Keyboard,
  Menu,
  Moon,
  Sun,
  Trees,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AppTheme, useTheme } from '../context/ThemeContext';
import { AppMode } from '../types/trace';
import { AlgoQuestLogo } from './AlgoQuestLogo';
import { NavTabIcon } from './NavTabIcon';
import './topNavEnhancements.css';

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
  { id: 'map', label: 'Map', lightHoverBg: '#EAE7DF', lightDot: '#5A5851', darkAccent: '#7FD8FF', tiltDeg: '1.4deg' },
];

/** Dual-mode cartoon SVG marks live in AlgoQuestLogo.tsx */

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
  const { theme, isDark, isMapMode, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!themeMenuOpen) return;
    const onDown = (e: PointerEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeMenuOpen(false);
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [themeMenuOpen]);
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
      className={`nav-bar-enter tn-bar sticky top-0 z-40 w-full px-3.5 sm:px-6 flex items-center justify-between gap-3 shrink-0 transition-colors ${
        isDark ? 'tn-bar--dark' : 'tn-bar--light'
      }`}
    >
      {/* Light Mode: Traveler's Map stitched compass line & corner brass rivets */}
      {!isDark && (
        <>
          <span aria-hidden="true" className="tn-stitch-line" />
          <span aria-hidden="true" className="tn-rivet top-2 left-2 hidden sm:block" />
          <span aria-hidden="true" className="tn-rivet top-2 right-2 hidden sm:block" />
        </>
      )}

      {/* Dark Mode: Blueprint drafting tick ruler & animated scanline shimmer */}
      {isDark && (
        <>
          <span aria-hidden="true" className="tn-bp-ruler" />
          <span
            aria-hidden="true"
            className="nav-scanline pointer-events-none absolute bottom-0 left-0 right-0 h-[2px]"
          />
        </>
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
          <AlgoQuestLogo isDark={isDark} />
        </button>
      </div>

      {/* Center: 7-Tab Navigation with Dual-Mode Unique Per-Tab Animations */}
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        data-theme-mode={isDark ? 'dark' : 'light'}
        className={`nav-region hidden lg:flex relative items-center gap-1.5 xl:gap-2 ${
          isDark ? 'nav-region--dark tn-nav-dark' : 'nav-region--light tn-nav-light'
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
              className={`nav-tab-btn nav-tab-btn--${id} tn-tab relative z-10 font-bold whitespace-nowrap flex items-center gap-2 focus:outline-none ${
                isDark ? 'nav-tab-btn--dark rounded-[6px]' : 'nav-tab-btn--light rounded-[12px]'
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

              <NavTabIcon id={id} className="w-[17px] h-[17px] shrink-0" />
              <span className="nav-tab-label">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Right: XP, Utility icons, and ONE compact icon-only Theme Toggle */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => onModeChange('arena')}
          title="Open Play Hub XP & Badges"
          className={`group hero-bar-sheen relative hidden sm:inline-flex items-center gap-1.5 h-10 px-3.5 text-[13px] font-mono font-bold tabular-nums transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${
            xpPop ? 'nav-xp-bump' : ''
          } ${
            isDark
              ? 'rounded-[6px] bg-[#2B2414]/90 border border-[#F2B84B] text-[#F2B84B] hover:bg-[#3A311B] shadow-[0_0_10px_rgba(242,184,75,0.2)]'
              : 'rounded-[11px] bg-[#E6A832] border-2 border-[#1C2129] text-[#1C2129] shadow-[2.5px_2.5px_0_#1C2129] hover:bg-[#d99b26]'
          }`}
        >
          <Trophy className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:-rotate-12 group-hover:scale-110" />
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
          className={`group w-10 h-10 rounded-[10px] flex items-center justify-center transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${
            isDark
              ? isMuted
                ? 'bg-[#402620] border border-[#FF9466] text-[#FF9466]'
                : 'bg-[#0E1F38] border border-[#5A87A8] text-[#9FB9D3] hover:text-[#7FD8FF] hover:border-[#7FD8FF]'
              : isMuted
              ? 'bg-[#F2D2C6] border-2 border-[#1C2129] text-[#1C2129] shadow-[2px_2px_0_#1C2129]'
              : 'bg-[#FFFDF8] border-2 border-[#1C2129] text-[#1C2129] shadow-[2px_2px_0_#1C2129] hover:bg-[#F7E5BC]'
          }`}
        >
          {isMuted ? (
            <VolumeX className="w-4 h-4 transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-6" />
          ) : (
            <Volume2 className="w-4 h-4 transition-transform duration-150 group-hover:scale-110 group-hover:rotate-6" />
          )}
        </button>

        <button
          type="button"
          onClick={onOpenShortcuts}
          title="Keyboard shortcuts (?)"
          aria-label="Keyboard shortcuts"
          className={`group hidden sm:flex w-10 h-10 rounded-[10px] items-center justify-center transition-all hover:-translate-y-0.5 active:translate-y-0.5 ${
            isDark
              ? 'bg-[#0E1F38] border border-[#5A87A8] text-[#9FB9D3] hover:text-[#7FD8FF] hover:border-[#7FD8FF]'
              : 'bg-[#FFFDF8] border-2 border-[#1C2129] text-[#1C2129] shadow-[2px_2px_0_#1C2129] hover:bg-[#F7E5BC]'
          }`}
        >
          <Keyboard className="w-4 h-4 transition-transform duration-150 group-hover:scale-110 group-hover:-rotate-6" />
        </button>

        {(mode === 'studio' || mode === 'arena') && (
          <button
            type="button"
            onClick={onToggleCodeDrawer}
            className={`lg:hidden w-10 h-10 rounded-[10px] flex items-center justify-center transition-transform hover:-translate-y-0.5 active:translate-y-0.5 ${
              isDark
                ? 'bg-[#132A4A] border border-[#7FD8FF] text-[#7FD8FF]'
                : 'bg-[#DFE9EE] border-2 border-[#1C2129] text-[#1C2129]'
            }`}
            aria-label="Toggle code follower panel"
          >
            <Code2 className="w-4 h-4" />
          </button>
        )}

        {/* 3-MODE THEME TOGGLE: Light (classic main), Dark (blueprint), Forest (savanna map) */}
        <div ref={themeMenuRef} className="relative shrink-0">
          <button
            type="button"
            onClick={() => setThemeMenuOpen((o) => !o)}
            title="Switch visual mode (Light / Dark / Forest Map)"
            aria-label="Switch visual mode"
            aria-haspopup="menu"
            aria-expanded={themeMenuOpen}
            className={`group w-10 h-10 rounded-[10px] flex items-center justify-center transition-all shrink-0 focus:outline-none hover:-translate-y-0.5 active:translate-y-0.5 ${
              isDark
                ? 'bg-[#102642] border-2 border-[#7FD8FF] text-[#FFF4CC] shadow-[0_0_14px_rgba(127,216,255,0.34)] hover:shadow-[0_0_18px_rgba(242,184,75,0.5)] hover:border-[#F2B84B]'
                : isMapMode
                ? 'bg-[#e6eedb] border-2 border-[#2e4826] text-[#2e4826] shadow-[2.5px_2.5px_0_#2e4826] hover:bg-[#d8e5c8]'
                : 'bg-[#FFFDF8] border-2 border-[#1C2129] text-[#1C2129] shadow-[2.5px_2.5px_0_#1C2129] hover:bg-[#F7E5BC] active:translate-x-[1px] active:shadow-[1px_1px_0_#1C2129]'
            }`}
          >
            <span
              key={theme}
              className="nav-theme-spin transition-transform duration-150 group-hover:rotate-12 group-hover:scale-110"
            >
              {isDark ? (
                <Moon
                  className="w-[18px] h-[18px] text-[#7FD8FF]"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(127, 216, 255, 0.65))' }}
                />
              ) : isMapMode ? (
                <Trees className="w-[19px] h-[19px] text-[#2e4826]" />
              ) : (
                <Sun className="w-[19px] h-[19px] text-[#c77d1c]" />
              )}
            </span>
          </button>

          {themeMenuOpen && (
            <div
              role="menu"
              aria-label="Theme mode"
              className={`absolute right-0 top-[calc(100%+8px)] w-[196px] p-1.5 rounded-[12px] z-50 ${
                isDark
                  ? 'bg-[#081930]/95 border border-[#7FD8FF]/65 text-[#EAF4FF] shadow-[0_12px_28px_rgba(2,8,20,0.72)] backdrop-blur-md'
                  : 'bg-[#FFFDF6] border-2 border-[#1C2129] text-[#1C2129] shadow-[3px_3px_0_#1C2129]'
              }`}
            >
              {(
                [
                  { id: 'light' as AppTheme, label: 'Light', desc: 'Classic parchment', icon: Sun, dot: '#e6a832' },
                  { id: 'dark' as AppTheme, label: 'Dark', desc: 'Blueprint lab', icon: Moon, dot: '#7fd8ff' },
                  { id: 'map' as AppTheme, label: 'Forest / Map', desc: 'Savanna atlas', icon: Trees, dot: '#5d8c4d' },
                ]
              ).map(({ id, label, desc, icon: Icon, dot }) => {
                const active = theme === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      setTheme(id);
                      setThemeMenuOpen(false);
                    }}
                    className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-[8px] text-left transition-colors ${
                      isDark
                        ? active
                          ? 'bg-[#133154] text-[#7FD8FF]'
                          : 'hover:bg-[#102642] text-[#CFE2F5]'
                        : active
                        ? 'bg-[#f4ead2] text-[#1C2129]'
                        : 'hover:bg-[#f7f2e6] text-[#1C2129]'
                    }`}
                  >
                    <span
                      className="w-6 h-6 rounded-[6px] flex items-center justify-center shrink-0"
                      style={{
                        background: isDark ? 'rgba(127,216,255,0.12)' : `${dot}26`,
                        color: isDark && active ? '#7FD8FF' : dot,
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="flex-1 min-w-0 leading-tight">
                      <span className="block text-[12.5px] font-bold">{label}</span>
                      <span className="block text-[10px] opacity-70">{desc}</span>
                    </span>
                    {active && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((p) => !p)}
          className={`lg:hidden w-10 h-10 rounded-[10px] flex items-center justify-center transition-transform active:scale-95 ${
            isDark
              ? 'bg-[#133154] border border-[#7FD8FF] text-[#EAF4FF]'
              : 'bg-[#E6A832] border-2 border-[#1C2129] text-[#1C2129]'
          }`}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {/* Tablet / Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <div
          className={`nav-mobile-drop tn-mobile-drop lg:hidden absolute left-0 right-0 p-3 grid grid-cols-2 sm:grid-cols-4 gap-2 z-50 ${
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
