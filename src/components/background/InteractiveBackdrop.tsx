import React, { useEffect, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { ClassicDayMapCanvas, ClassicDayMapProps } from './BackdropClassicDayMap';
import { DayMapCanvas, DayMapProps } from './BackdropDayMap';
import { NightLabCanvas, NightLabProps } from './BackdropNightLab';
import { MapControlState } from './savanna/SavannaLivingLayer';
import './interactiveBackdrop.css';

interface InteractiveBackdropProps {
  /** Render clickable cartoon props along the margins (off inside Studio / active games / Map module). */
  showInteractiveProps?: boolean;
  /** Full-bleed interactive Expedition Map module mode (/map tab). */
  isMapModule?: boolean;
  paperTint?: 'sketch' | 'sepia';
  mapControls?: MapControlState;
}

/**
 * Tri-mode living global backdrop:
 * - Light  ('light'): Classic Sunday Comic / Traveler's Map parchment from main branch
 * - Dark   ('dark'):  Mad Scientist Vintage Blueprint Drafting Board
 * - Forest ('map'):   Painted Natural-History Savanna / Forest Wildlife Preserve Atlas
 */
export const InteractiveBackdrop: React.FC<InteractiveBackdropProps> = ({
  showInteractiveProps = true,
  isMapModule = false,
  paperTint = 'sketch',
  mapControls,
}) => {
  const { isDark, isMapMode } = useTheme();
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
        {isMapModule ? (
          <DayMapCanvas
            interactive
            hideVeil
            paperTint={paperTint}
            blueprintMode={isDark}
            controls={mapControls}
          />
        ) : isDark ? (
          <NightLabCanvas />
        ) : isMapMode ? (
          <DayMapCanvas interactive={showInteractiveProps} paperTint="sketch" />
        ) : (
          <ClassicDayMapCanvas />
        )}
      </div>
      {showInteractiveProps && !isMapModule && (
        isDark ? (
          <NightLabProps />
        ) : isMapMode ? (
          <DayMapProps />
        ) : (
          <ClassicDayMapProps />
        )
      )}
    </>
  );
};
