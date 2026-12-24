import { ArenaProgress, LanguageKey, LANGUAGE_ORDER } from '../types/trace';

const PROGRESS_KEY = 'algovista_arena_progress_v1';
const LANGUAGE_KEY = 'algovista_language_v1';

const DEFAULT_PROGRESS: ArenaProgress = {
  totalXp: 0,
  records: {},
};

export function loadArenaProgress(): ArenaProgress {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return DEFAULT_PROGRESS;
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ArenaProgress>;
    if (typeof parsed.totalXp !== 'number' || !parsed.records || typeof parsed.records !== 'object') {
      return DEFAULT_PROGRESS;
    }
    return {
      totalXp: parsed.totalXp,
      records: parsed.records,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveArenaProgress(progress: ArenaProgress): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    }
  } catch {
    // Ignore storage quota or security restrictions
  }
}

export function recordArenaRun(
  prev: ArenaProgress,
  algorithmId: string,
  xpEarned: number,
  accuracy: number,
  completed: boolean
): ArenaProgress {
  const existing = prev.records[algorithmId] ?? {
    completed: false,
    bestXp: 0,
    bestAccuracy: 0,
    attempts: 0,
  };

  const nextRecord = {
    completed: existing.completed || completed,
    bestXp: Math.max(existing.bestXp, xpEarned),
    bestAccuracy: Math.max(existing.bestAccuracy, accuracy),
    attempts: existing.attempts + 1,
  };

  const next: ArenaProgress = {
    totalXp: prev.totalXp + xpEarned,
    records: {
      ...prev.records,
      [algorithmId]: nextRecord,
    },
  };
  saveArenaProgress(next);
  return next;
}

export function loadPreferredLanguage(): LanguageKey {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return 'python';
    const raw = window.localStorage.getItem(LANGUAGE_KEY) as LanguageKey | null;
    if (raw && LANGUAGE_ORDER.includes(raw)) return raw;
    return 'python';
  } catch {
    return 'python';
  }
}

export function savePreferredLanguage(lang: LanguageKey): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(LANGUAGE_KEY, lang);
    }
  } catch {
    // Ignore storage restrictions
  }
}

export function getRankTitle(xp: number): string {
  if (xp >= 2500) return 'Grandmaster Strategist';
  if (xp >= 1400) return 'Complexity Architect';
  if (xp >= 700) return 'Graph Tactician';
  if (xp >= 250) return 'Pointer Apprentice';
  return 'Novice Tracer';
}
