import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { AppMode } from '../../types/trace';
import { BlueprintMascotArt } from './BlueprintMascots';
import { ComicMascotArt } from './ComicMascots';
import {
  MASCOT_EVENT_NAME,
  MascotTriggerDetail,
  MascotTriggerReason,
} from './mascotEvents';
import { EDGE_SLOTS, REACTION_ANIMS, ROSTERS_BY_THEME } from './mascotRosters';
import {
  ActiveMascot,
  EdgeSlot,
  MascotEdge,
  MascotPhase,
  MascotSpec,
  MascotTheme,
  MicroFxKind,
  ReactionAnimId,
} from './mascotTypes';
import { ShuffleHistoryDeck } from './shuffleDeck';
import './marginMascots.css';

const PEEP_END_MS = 950;
const DEFAULT_ENTER_END_MS = 4600;
const MAX_ENTER_END_MS = 5900;
const EXIT_DURATION_MS = 780;
const REACTION_DURATION_MS = 740;
const BUBBLE_DURATION_MS = 1400;
const FX_DURATION_MS = 720;
const HOVER_COOLDOWN_MS = 650;
const PROXIMITY_COOLDOWN_MS = 1500;
const PROXIMITY_RADIUS_PX = 104;
const MIN_SLOT_DISTANCE_PX = 220;
const TICK_INTERVAL_MS = 100;

// Infrequent random trigger cooldowns
const GLOBAL_COOLDOWN_MIN_MS = 16000;
const GLOBAL_COOLDOWN_MAX_MS = 28000;
const CELEBRATION_COOLDOWN_MS = 10000;
const PAGE_CHANGE_DEBOUNCE_MS = 1500;
const PAGE_CHANGE_SETTLE_MS = 520;

// Calm idle / quiet-screen thresholds
const INITIAL_IDLE_MIN_MS = 18000;
const INITIAL_IDLE_MAX_MS = 26000;
const REPEAT_IDLE_MIN_MS = 22000;
const REPEAT_IDLE_MAX_MS = 34000;

const TRIGGER_CHANCES: Partial<Record<MascotTriggerReason, number>> = {
  'algo-step': 0.05,     // Rare 5% chance per step (gated by 16–28s cooldown)
  'algo-complete': 0.45, // Celebratory visit on run finish / game win / solve
  'algo-select': 0.2,    // Occasional peek when picking a new algorithm
};

const DENSE_MODES: ReadonlySet<AppMode> = new Set([
  'studio',
  'playground',
  'games',
  'arena',
]);

const FX_VECTORS: ReadonlyArray<{ dx: string; dy: string }> = [
  { dx: '-34px', dy: '-30px' },
  { dx: '36px', dy: '-26px' },
  { dx: '-38px', dy: '16px' },
  { dx: '36px', dy: '14px' },
  { dx: '0px', dy: '-40px' },
];

const REACTION_CLASS_LIST = REACTION_ANIMS.map((id) => `mascot-react-${id}`);

function randBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function resolveMascotTheme(attrValue: string | null, isDarkFallback: boolean): MascotTheme {
  if (attrValue === 'blueprint' || attrValue === 'dark') return 'blueprint';
  if (attrValue === 'comic' || attrValue === 'light') return 'comic';
  return isDarkFallback ? 'blueprint' : 'comic';
}

function computeMaxConcurrent(width: number, allowCelebrationPair: boolean): number {
  if (width < 768) return 0;
  if (allowCelebrationPair && width >= 1280) return 2;
  return 1;
}

function getSlotCoords(slot: EdgeSlot, vw: number, vh: number): { x: number; y: number } {
  switch (slot.edge) {
    case 'top':
      return { x: (slot.percent / 100) * vw, y: 122 };
    case 'bottom':
      return { x: (slot.percent / 100) * vw, y: vh - 66 };
    case 'left':
      return { x: 56, y: (slot.percent / 100) * vh };
    case 'right':
    default:
      return { x: vw - 56, y: (slot.percent / 100) * vh };
  }
}

function getSlotAnchorStyle(edge: MascotEdge, percent: number): React.CSSProperties {
  if (edge === 'top' || edge === 'bottom') {
    return { left: `${percent}%` };
  }
  return { top: `${percent}%` };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

function getBubbleEdgeClass(edge: MascotEdge): string {
  switch (edge) {
    case 'left':
      return 'mascot-bubble-left';
    case 'right':
      return 'mascot-bubble-right';
    case 'top':
      return 'mascot-bubble-top';
    case 'bottom':
    default:
      return 'mascot-bubble-bottom';
  }
}

const MascotFxBurst: React.FC<{ fxKind: MicroFxKind; nonce: number }> = ({
  fxKind,
  nonce,
}) => {
  if (fxKind === 'none') return null;
  if (fxKind === 'ring') {
    return <span key={nonce} className="mascot-fx mascot-fx-ring" aria-hidden="true" />;
  }
  if (fxKind === 'stamp') {
    return <span key={nonce} className="mascot-fx mascot-fx-stamp" aria-hidden="true" />;
  }
  return (
    <span key={nonce} className={`mascot-fx mascot-fx-${fxKind}`} aria-hidden="true">
      {FX_VECTORS.map((vec, i) => (
        <span
          key={i}
          className="mascot-fx-dot"
          style={
            {
              '--fx-dx': vec.dx,
              '--fx-dy': vec.dy,
              animationDelay: `${i * 25}ms`,
            } as React.CSSProperties
          }
        />
      ))}
    </span>
  );
};

interface MarginMascotLayerProps {
  mode: AppMode;
  pageKey: string;
  isActivityRunning?: boolean;
  paused?: boolean;
  stepNumber?: number;
}

export const MarginMascotLayer: React.FC<MarginMascotLayerProps> = ({
  mode,
  pageKey,
  isActivityRunning = false,
  paused = false,
  stepNumber = 1,
}) => {
  const { isDark } = useTheme();
  const [mascotTheme, setMascotTheme] = useState<MascotTheme>(() => {
    if (typeof document !== 'undefined') {
      return resolveMascotTheme(
        document.documentElement.getAttribute('data-theme'),
        isDark
      );
    }
    return isDark ? 'blueprint' : 'comic';
  });
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [tabHidden, setTabHidden] = useState<boolean>(() =>
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));
  const [mascots, setMascots] = useState<ActiveMascot[]>([]);

  const mascotsRef = useRef<ActiveMascot[]>([]);
  const nextInstanceIdRef = useRef<number>(1);
  const nextAllowedSpawnAtRef = useRef<number>(0);
  const lastCelebrationAtRef = useRef<number>(0);
  const lastPageSpawnAtRef = useRef<number>(0);
  const lastActivityAtRef = useRef<number>(
    typeof performance !== 'undefined' ? performance.now() : 0
  );
  const idleThresholdMsRef = useRef<number>(
    randBetween(INITIAL_IDLE_MIN_MS, INITIAL_IDLE_MAX_MS)
  );
  const lastPointerCoarseRef = useRef<{ x: number; y: number }>({ x: -1, y: -1 });
  const hiddenAtRef = useRef<number | null>(null);
  const initialPageMountRef = useRef<boolean>(true);
  const pageTimerRef = useRef<number | undefined>(undefined);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });
  const tiltNodesRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const reactionNodesRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const tiltStateRef = useRef<Map<string, { tilt: number; lx: number; ly: number }>>(
    new Map()
  );
  const characterDecksRef = useRef<Record<MascotTheme, ShuffleHistoryDeck<MascotSpec>>>({
    comic: new ShuffleHistoryDeck(ROSTERS_BY_THEME.comic, 5),
    blueprint: new ShuffleHistoryDeck(ROSTERS_BY_THEME.blueprint, 5),
  });
  const reactionDecksRef = useRef<Map<string, ShuffleHistoryDeck<ReactionAnimId>>>(
    new Map()
  );

  const modeRef = useRef<AppMode>(mode);
  const viewportRef = useRef(viewport);
  const mascotThemeRef = useRef<MascotTheme>(mascotTheme);
  const isActivityRunningRef = useRef<boolean>(isActivityRunning);
  modeRef.current = mode;
  viewportRef.current = viewport;
  mascotThemeRef.current = mascotTheme;
  isActivityRunningRef.current = isActivityRunning;

  // Keep lastActivityAtRef fresh whenever visualizer playback is running
  useEffect(() => {
    if (isActivityRunning) {
      lastActivityAtRef.current = performance.now();
    }
  }, [isActivityRunning]);

  // Track user inactivity (ignoring tiny pointer jitters)
  useEffect(() => {
    const markActive = () => {
      lastActivityAtRef.current = performance.now();
    };
    const onPointerMove = (e: PointerEvent) => {
      const prev = lastPointerCoarseRef.current;
      if (Math.hypot(e.clientX - prev.x, e.clientY - prev.y) >= 28) {
        prev.x = e.clientX;
        prev.y = e.clientY;
        lastActivityAtRef.current = performance.now();
      }
    };

    window.addEventListener('pointerdown', markActive, { passive: true });
    window.addEventListener('keydown', markActive, { passive: true });
    window.addEventListener('wheel', markActive, { passive: true });
    window.addEventListener('scroll', markActive, { passive: true });
    window.addEventListener('touchstart', markActive, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', markActive);
      window.removeEventListener('keydown', markActive);
      window.removeEventListener('wheel', markActive);
      window.removeEventListener('scroll', markActive);
      window.removeEventListener('touchstart', markActive);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  // Sync theme via React context AND MutationObserver on <html> data-theme
  useEffect(() => {
    const sync = () => {
      const attr = document.documentElement.getAttribute('data-theme');
      const next = resolveMascotTheme(attr, isDark);
      setMascotTheme((prev) => (prev === next ? prev : next));
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, [isDark]);

  // Respect prefers-reduced-motion dynamically
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    setReducedMotion(mq.matches);
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  // Track viewport dimensions (debounced)
  useEffect(() => {
    let timer: number | undefined;
    const onResize = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        setViewport({ w: window.innerWidth, h: window.innerHeight });
      }, 150);
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Pause & shift lifecycle timestamps on tab visibility changes
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) {
        hiddenAtRef.current = performance.now();
        setTabHidden(true);
      } else {
        const pausedAt = hiddenAtRef.current;
        if (pausedAt !== null) {
          const delta = performance.now() - pausedAt;
          hiddenAtRef.current = null;
          if (delta > 0 && mascotsRef.current.length > 0) {
            const shifted = mascotsRef.current.map((m) => ({
              ...m,
              spawnedAt: m.spawnedAt + delta,
              reactionUntilMs: m.reactionUntilMs ? m.reactionUntilMs + delta : 0,
              bubbleUntilMs: m.bubbleUntilMs ? m.bubbleUntilMs + delta : 0,
              fxUntilMs: m.fxUntilMs ? m.fxUntilMs + delta : 0,
              lastHoverAt: m.lastHoverAt ? m.lastHoverAt + delta : 0,
              lastProximityAt: m.lastProximityAt ? m.lastProximityAt + delta : 0,
            }));
            mascotsRef.current = shifted;
            setMascots(shifted);
          }
          if (nextAllowedSpawnAtRef.current > 0) {
            nextAllowedSpawnAtRef.current += delta;
          }
          lastActivityAtRef.current += delta;
        }
        setTabHidden(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const commitMascots = useCallback((next: ActiveMascot[]) => {
    mascotsRef.current = next;
    setMascots(next);
  }, []);

  const getReactionDeck = useCallback((specId: string) => {
    let deck = reactionDecksRef.current.get(specId);
    if (!deck) {
      deck = new ShuffleHistoryDeck<ReactionAnimId>(REACTION_ANIMS, 4);
      reactionDecksRef.current.set(specId, deck);
    }
    return deck;
  }, []);

  const pickSlotForSpec = useCallback((spec: MascotSpec, activeList: ActiveMascot[]): EdgeSlot | null => {
    const vp = viewportRef.current;
    const isDense = DENSE_MODES.has(modeRef.current);
    const isCompact = vp.w < 1024;
    const usedSlots = new Set(activeList.map((m) => m.slotId));
    const usedEdges = new Set(activeList.map((m) => m.edge));
    const activeCoords = activeList
      .map((m) => EDGE_SLOTS.find((s) => s.id === m.slotId))
      .filter((s): s is EdgeSlot => Boolean(s))
      .map((s) => getSlotCoords(s, vp.w, vp.h));

    const compatible = EDGE_SLOTS.filter((slot) => {
      if (usedSlots.has(slot.id)) return false;
      if (isDense && !slot.denseAllowed) return false;
      if (isCompact && !slot.compactAllowed) return false;
      const coords = getSlotCoords(slot, vp.w, vp.h);
      return activeCoords.every(
        (other) => Math.hypot(coords.x - other.x, coords.y - other.y) >= MIN_SLOT_DISTANCE_PX
      );
    });

    if (compatible.length === 0) return null;

    const preferredUnusedEdge = compatible.filter(
      (s) => spec.preferredEdges.includes(s.edge) && !usedEdges.has(s.edge)
    );
    if (preferredUnusedEdge.length > 0) {
      return preferredUnusedEdge[Math.floor(Math.random() * preferredUnusedEdge.length)];
    }
    const anyUnusedEdge = compatible.filter((s) => !usedEdges.has(s.edge));
    if (anyUnusedEdge.length > 0) {
      return anyUnusedEdge[Math.floor(Math.random() * anyUnusedEdge.length)];
    }
    const preferred = compatible.filter((s) => spec.preferredEdges.includes(s.edge));
    const pool = preferred.length > 0 ? preferred : compatible;
    return pool[Math.floor(Math.random() * pool.length)];
  }, []);

  /** Gracefully glides all currently visible mascots out off-screen (zero pop!). */
  const requestExitAll = useCallback(() => {
    const now = performance.now();
    const list = mascotsRef.current;
    if (list.length === 0) return;
    let changed = false;
    const next = list.map((m) => {
      if (m.phase === 'exiting') return m;
      changed = true;
      const elapsed = Math.max(0, now - m.spawnedAt);
      return {
        ...m,
        phase: 'exiting' as MascotPhase,
        enterEndMs: elapsed,
        bubbleText: null,
        fxKind: 'none' as MicroFxKind,
      };
    });
    if (changed) commitMascots(next);
  }, [commitMascots]);

  /**
   * Spawns exactly ONE mascot starting at `pre-enter`, then promotes to `peep`
   * on the next double-RAF so the browser commits the off-screen pose first
   * and executes a silky-smooth GPU deceleration transition.
   */
  const trySpawnOne = useCallback(
    (opts?: { ignoreCooldown?: boolean; celebration?: boolean }): boolean => {
      const ignoreCooldown = Boolean(opts?.ignoreCooldown);
      const celebration = Boolean(opts?.celebration);
      const now = performance.now();
      const maxC = computeMaxConcurrent(viewportRef.current.w, celebration);
      if (maxC <= 0) return false;

      if (!ignoreCooldown) {
        if (celebration) {
          if (now - lastCelebrationAtRef.current < CELEBRATION_COOLDOWN_MS) return false;
        } else if (now < nextAllowedSpawnAtRef.current) {
          return false;
        }
      }

      const activeNonExiting = mascotsRef.current.filter((m) => m.phase !== 'exiting');
      if (activeNonExiting.length >= maxC) return false;

      const theme = mascotThemeRef.current;
      const deck = characterDecksRef.current[theme];
      const spec = deck.draw();
      const slot = pickSlotForSpec(spec, activeNonExiting);
      if (!slot) return false;

      const id = `${theme}-${spec.id}-${nextInstanceIdRef.current++}`;
      const newMascot: ActiveMascot = {
        instanceId: id,
        spec,
        edge: slot.edge,
        slotId: slot.id,
        percent: slot.percent,
        phase: 'pre-enter',
        spawnedAt: now,
        enterEndMs: DEFAULT_ENTER_END_MS,
        activeReaction: null,
        reactionNonce: 0,
        reactionUntilMs: 0,
        bubbleText: null,
        bubbleNonce: 0,
        bubbleUntilMs: 0,
        fxKind: 'none',
        fxNonce: 0,
        fxUntilMs: 0,
        lastHoverAt: 0,
        lastProximityAt: 0,
      };

      if (celebration) {
        lastCelebrationAtRef.current = now;
      }
      nextAllowedSpawnAtRef.current =
        now + randBetween(GLOBAL_COOLDOWN_MIN_MS, GLOBAL_COOLDOWN_MAX_MS);
      lastActivityAtRef.current = now;
      idleThresholdMsRef.current = randBetween(REPEAT_IDLE_MIN_MS, REPEAT_IDLE_MAX_MS);

      commitMascots([...mascotsRef.current, newMascot]);

      // Double RAF promotes pre-enter -> peep cleanly with monotonic CSS transition
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const cur = mascotsRef.current;
          const idx = cur.findIndex((m) => m.instanceId === id);
          if (idx === -1 || cur[idx].phase !== 'pre-enter') return;
          const promoted = cur.slice();
          promoted[idx] = {
            ...promoted[idx],
            phase: 'peep',
            spawnedAt: performance.now(),
          };
          commitMascots(promoted);
        });
      });

      return true;
    },
    [commitMascots, pickSlotForSpec]
  );

  const replayReactionClass = useCallback((instanceId: string, animId: ReactionAnimId) => {
    const el = reactionNodesRef.current.get(instanceId);
    if (!el) return;
    for (let i = 0; i < REACTION_CLASS_LIST.length; i += 1) {
      el.classList.remove(REACTION_CLASS_LIST[i]);
    }
    void el.offsetWidth;
    el.classList.add(`mascot-react-${animId}`);
  }, []);

  const triggerReaction = useCallback(
    (instanceId: string, kind: 'hover' | 'proximity' | 'click') => {
      const now = performance.now();
      const list = mascotsRef.current;
      const idx = list.findIndex((m) => m.instanceId === instanceId);
      if (idx === -1) return;
      const target = list[idx];
      if (target.phase === 'exiting' || target.phase === 'pre-enter') return;

      lastActivityAtRef.current = now;

      if (kind === 'hover' && now - target.lastHoverAt < HOVER_COOLDOWN_MS) return;
      if (
        kind === 'proximity' &&
        (target.phase !== 'enter' ||
          now - target.lastProximityAt < PROXIMITY_COOLDOWN_MS ||
          now - target.lastHoverAt < HOVER_COOLDOWN_MS)
      ) {
        return;
      }

      const deck = getReactionDeck(target.spec.id);
      const preferred =
        kind === 'click'
          ? target.spec.clickPreferredReaction
          : target.spec.hoverPreferredReaction;
      const chosenReaction = deck.draw(preferred);

      const elapsed = now - target.spawnedAt;
      let nextEnterEnd = target.enterEndMs;
      if (kind === 'click' && nextEnterEnd - elapsed < 1200) {
        nextEnterEnd = Math.min(MAX_ENTER_END_MS, elapsed + 1350);
      }

      const updated: ActiveMascot = {
        ...target,
        enterEndMs: nextEnterEnd,
        activeReaction: chosenReaction,
        reactionNonce: target.reactionNonce + 1,
        reactionUntilMs: now + REACTION_DURATION_MS,
        lastHoverAt: kind === 'hover' ? now : target.lastHoverAt,
        lastProximityAt: kind === 'proximity' ? now : target.lastProximityAt,
        bubbleText: kind === 'click' ? target.spec.clickBubble : target.bubbleText,
        bubbleNonce: kind === 'click' ? target.bubbleNonce + 1 : target.bubbleNonce,
        bubbleUntilMs:
          kind === 'click' ? now + BUBBLE_DURATION_MS : target.bubbleUntilMs,
        fxKind: kind === 'click' ? target.spec.clickFx : target.fxKind,
        fxNonce: kind === 'click' ? target.fxNonce + 1 : target.fxNonce,
        fxUntilMs:
          kind === 'click' && target.spec.clickFx !== 'none'
            ? now + FX_DURATION_MS
            : target.fxUntilMs,
      };

      const next = list.slice();
      next[idx] = updated;
      commitMascots(next);
      replayReactionClass(instanceId, chosenReaction);
    },
    [commitMascots, getReactionDeck, replayReactionClass]
  );

  const isActive = !reducedMotion && !tabHidden && !paused && viewport.w >= 768;

  // Initial load & theme switch: clear cleanly, then glide ONE welcoming mascot in after 750ms
  useEffect(() => {
    tiltNodesRef.current.clear();
    reactionNodesRef.current.clear();
    tiltStateRef.current.clear();
    commitMascots([]);
    if (!isActive) return;

    const timer = window.setTimeout(() => {
      trySpawnOne({ ignoreCooldown: true });
    }, 750);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mascotTheme]);

  // Guaranteed page-change greeting: smoothly exit current mascot, then spawn 1 fresh mascot
  useEffect(() => {
    if (initialPageMountRef.current) {
      initialPageMountRef.current = false;
      return;
    }
    if (!isActive) return;

    const now = performance.now();
    if (now - lastPageSpawnAtRef.current < PAGE_CHANGE_DEBOUNCE_MS) return;

    window.clearTimeout(pageTimerRef.current);
    const hadVisible = mascotsRef.current.some((m) => m.phase !== 'exiting');
    if (hadVisible) {
      requestExitAll();
    }

    pageTimerRef.current = window.setTimeout(
      () => {
        if (trySpawnOne({ ignoreCooldown: true })) {
          lastPageSpawnAtRef.current = performance.now();
        }
      },
      hadVisible ? PAGE_CHANGE_SETTLE_MS : 260
    );

    return () => window.clearTimeout(pageTimerRef.current);
  }, [pageKey, isActive, requestExitAll, trySpawnOne]);

  // Clear immediately if reduced motion turns on or viewport drops below tablet
  useEffect(() => {
    if (reducedMotion || viewport.w < 768) {
      tiltNodesRef.current.clear();
      reactionNodesRef.current.clear();
      tiltStateRef.current.clear();
      if (mascotsRef.current.length > 0) {
        commitMascots([]);
      }
    }
  }, [reducedMotion, viewport.w, commitMascots]);

  // Rare random algorithm event triggers (no noisy passive document clicks!)
  useEffect(() => {
    if (!isActive) return;

    const handleTriggerEvent = (ev: Event) => {
      const custom = ev as CustomEvent<MascotTriggerDetail>;
      const reason = custom.detail?.reason;
      if (!reason) return;
      const defaultChance = TRIGGER_CHANCES[reason];
      if (defaultChance === undefined) return;
      const chance = custom.detail?.chanceOverride ?? defaultChance;
      if (Math.random() < chance) {
        trySpawnOne({ celebration: reason === 'algo-complete' });
      }
    };

    window.addEventListener(MASCOT_EVENT_NAME, handleTriggerEvent);
    return () => window.removeEventListener(MASCOT_EVENT_NAME, handleTriggerEvent);
  }, [isActive, trySpawnOne]);

  // Lightweight 100ms lifecycle + calm idle/inactivity detector
  useEffect(() => {
    if (!isActive) return;

    const interval = window.setInterval(() => {
      const now = performance.now();
      let changed = false;
      const next: ActiveMascot[] = [];

      for (const m of mascotsRef.current) {
        if (m.phase === 'pre-enter') {
          next.push(m);
          continue;
        }

        const elapsed = now - m.spawnedAt;
        if (m.phase === 'exiting' && elapsed >= m.enterEndMs + EXIT_DURATION_MS) {
          tiltNodesRef.current.delete(m.instanceId);
          reactionNodesRef.current.delete(m.instanceId);
          tiltStateRef.current.delete(m.instanceId);
          changed = true;
          continue;
        }

        let phase: MascotPhase = m.phase;
        if (m.phase !== 'exiting') {
          if (elapsed >= m.enterEndMs) phase = 'exiting';
          else if (elapsed >= PEEP_END_MS) phase = 'enter';
          else phase = 'peep';
        }

        const clearReaction = m.activeReaction !== null && now >= m.reactionUntilMs;
        if (clearReaction) {
          const el = reactionNodesRef.current.get(m.instanceId);
          if (el) {
            for (let i = 0; i < REACTION_CLASS_LIST.length; i += 1) {
              el.classList.remove(REACTION_CLASS_LIST[i]);
            }
          }
        }
        const clearBubble = m.bubbleText !== null && now >= m.bubbleUntilMs;
        const clearFx = m.fxKind !== 'none' && now >= m.fxUntilMs;

        if (phase !== m.phase || clearReaction || clearBubble || clearFx) {
          changed = true;
          next.push({
            ...m,
            phase,
            activeReaction: clearReaction ? null : m.activeReaction,
            bubbleText: clearBubble ? null : m.bubbleText,
            fxKind: clearFx ? 'none' : m.fxKind,
          });
        } else {
          next.push(m);
        }
      }

      if (changed) {
        commitMascots(next);
      }

      // Idle / quiet-screen visit: if user hasn't acted & nothing is playing for 18–26s (then 22–34s)
      if (
        mascotsRef.current.length === 0 &&
        !isActivityRunningRef.current &&
        now - lastActivityAtRef.current >= idleThresholdMsRef.current
      ) {
        trySpawnOne({ ignoreCooldown: true });
      }
    }, TICK_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [isActive, commitMascots, trySpawnOne]);

  // Shared RAF pointer tracker (updates CSS vars directly, zero React re-renders)
  useEffect(() => {
    if (!isActive) return;

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      pointerRef.current.active = true;
    };
    const onPointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave, { passive: true });

    let rafId = 0;
    const step = () => {
      const ptr = pointerRef.current;
      const activeList = mascotsRef.current;

      for (let i = 0; i < activeList.length; i += 1) {
        const m = activeList[i];
        const el = tiltNodesRef.current.get(m.instanceId);
        if (!el) continue;

        const prev = tiltStateRef.current.get(m.instanceId) ?? {
          tilt: 0,
          lx: 0,
          ly: 0,
        };

        let targetTilt = 0;
        let targetLx = 0;
        let targetLy = 0;

        if (ptr.active && (m.phase === 'peep' || m.phase === 'enter')) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const dx = ptr.x - cx;
          const dy = ptr.y - cy;
          const dist = Math.hypot(dx, dy);

          if (dist < 460 && dist > 1) {
            const influence = 1 - dist / 460;
            const normX = dx / Math.max(dist, 100);
            const normY = dy / Math.max(dist, 100);
            targetTilt = clamp(normX * 10 * (0.45 + influence * 0.55), -10, 10);
            targetLx = clamp(normX * 3 * influence, -3, 3);
            targetLy = clamp(normY * 3 * influence, -3, 3);
          }

          if (m.phase === 'enter' && dist <= PROXIMITY_RADIUS_PX) {
            triggerReaction(m.instanceId, 'proximity');
          }
        }

        const nextTilt = prev.tilt + (targetTilt - prev.tilt) * 0.14;
        const nextLx = prev.lx + (targetLx - prev.lx) * 0.14;
        const nextLy = prev.ly + (targetLy - prev.ly) * 0.14;

        tiltStateRef.current.set(m.instanceId, {
          tilt: nextTilt,
          lx: nextLx,
          ly: nextLy,
        });

        el.style.setProperty('--tilt-deg', `${nextTilt.toFixed(2)}deg`);
        el.style.setProperty('--look-x', `${nextLx.toFixed(2)}px`);
        el.style.setProperty('--look-y', `${nextLy.toFixed(2)}px`);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [isActive, triggerReaction]);

  const setTiltRef = useCallback(
    (instanceId: string) => (node: HTMLDivElement | null) => {
      if (node) tiltNodesRef.current.set(instanceId, node);
      else {
        tiltNodesRef.current.delete(instanceId);
        tiltStateRef.current.delete(instanceId);
      }
    },
    []
  );

  const setReactionRef = useCallback(
    (instanceId: string) => (node: HTMLDivElement | null) => {
      if (node) reactionNodesRef.current.set(instanceId, node);
      else reactionNodesRef.current.delete(instanceId);
    },
    []
  );

  if (reducedMotion || viewport.w < 768) {
    return null;
  }

  return (
    <div
      className="margin-mascot-layer"
      data-theme={mascotTheme}
      aria-hidden="true"
    >
      {mascots.map((m) => (
        <div
          key={m.instanceId}
          className={`mascot-slot mascot-edge-${m.edge}`}
          style={getSlotAnchorStyle(m.edge, m.percent)}
        >
          <div
            data-phase={m.phase}
            className={`mascot-lifecycle entry-${m.spec.entryStyle} exit-${m.spec.exitStyle}`}
          >
            <div ref={setTiltRef(m.instanceId)} className="mascot-tilt">
              <button
                type="button"
                tabIndex={-1}
                aria-label={m.spec.name}
                title={`${m.spec.name} — hover or click!`}
                className="mascot-hitbox"
                onPointerEnter={() => triggerReaction(m.instanceId, 'hover')}
                onClick={() => triggerReaction(m.instanceId, 'click')}
              >
                <div
                  ref={setReactionRef(m.instanceId)}
                  className="mascot-reaction-layer"
                >
                  <div className={`mascot-idle-layer ${m.spec.idleStyle}`}>
                    {mascotTheme === 'comic' ? (
                      <ComicMascotArt id={m.spec.id} />
                    ) : (
                      <BlueprintMascotArt
                        id={m.spec.id}
                        stepNumber={stepNumber}
                      />
                    )}
                  </div>
                </div>
              </button>
            </div>

            {m.fxKind !== 'none' && (
              <MascotFxBurst fxKind={m.fxKind} nonce={m.fxNonce} />
            )}

            {m.bubbleText && (
              <div
                key={`b-${m.bubbleNonce}`}
                className={`mascot-bubble ${getBubbleEdgeClass(m.edge)}`}
              >
                {m.bubbleText}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
