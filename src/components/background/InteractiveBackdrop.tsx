import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { DayMapCanvas, DayMapProps } from './BackdropDayMap';
import { NightLabCanvas, NightLabProps } from './BackdropNightLab';
import './interactiveBackdrop.css';

interface InteractiveBackdropProps {
  /** Render clickable cartoon props along the margins (off inside Studio / active games). */
  showInteractiveProps?: boolean;
}

/**
 * Dual-mode living global backdrop:
 * - Light Mode: Cartoon Traveler's Map on a Sunlit Wooden Desk
 * - Dark Mode:  Mad Scientist Vintage Blueprint Drafting Board
 *
 * Uses zero-rerender requestAnimationFrame cursor parallax on CSS variables (--bg-mx, --bg-my).
 */
export const InteractiveBackdrop: React.FC<InteractiveBackdropProps> = ({
  showInteractiveProps = true,
}) => {
  const { isDark } = useTheme();
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;

    const flush = () => {
      rafId = null;
      if (!rootRef.current) return;
      rootRef.current.style.setProperty('--bg-mx', targetX.toFixed(3));
      rootRef.current.style.setProperty('--bg-my', targetY.toFixed(3));
    };

    const handleMove = (e: PointerEvent) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      targetX = (e.clientX / vw - 0.5) * 2;
      targetY = (e.clientY / vh - 0.5) * 2;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(flush);
      }
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handleMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={rootRef} className="ib-root" aria-hidden="true">
        {isDark ? <NightLabCanvas /> : <DayMapCanvas />}
      </div>
      {showInteractiveProps && (isDark ? <NightLabProps /> : <DayMapProps />)}
    </>
  );
};
