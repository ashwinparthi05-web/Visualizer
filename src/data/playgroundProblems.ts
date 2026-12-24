import { PLAYGROUND_PROBLEMS_A } from './playgroundProblemsA';
import { PLAYGROUND_PROBLEMS_B } from './playgroundProblemsB';
import {
  PLAYGROUND_TOPICS,
  PLAYGROUND_TOPIC_MAP,
  PlaygroundProblem,
  PlaygroundTopic,
  getPlaygroundTopic,
} from './playgroundTopics';

export type { PlaygroundProblem, PlaygroundTopic };
export { PLAYGROUND_TOPICS, PLAYGROUND_TOPIC_MAP, getPlaygroundTopic };

export const BUILTIN_PLAYGROUND_PROBLEMS: PlaygroundProblem[] = [
  ...PLAYGROUND_PROBLEMS_A,
  ...PLAYGROUND_PROBLEMS_B,
];

export const BUILTIN_PROBLEM_MAP = new Map<string, PlaygroundProblem>(
  BUILTIN_PLAYGROUND_PROBLEMS.map((p) => [p.slug, p])
);

const SAVE_KEY = 'algovista_playground_v1';

export interface PlaygroundSaveState {
  solvedSlugs: string[];
  playgroundXp: number;
  streak: number;
  lastSolvedDate: string | null;
  codeDrafts: Record<string, string>;
  customProblems: PlaygroundProblem[];
}

export const EMPTY_PLAYGROUND_SAVE: PlaygroundSaveState = {
  solvedSlugs: [],
  playgroundXp: 0,
  streak: 0,
  lastSolvedDate: null,
  codeDrafts: {},
  customProblems: [],
};

export function loadPlaygroundSave(): PlaygroundSaveState {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return EMPTY_PLAYGROUND_SAVE;
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (!raw) return EMPTY_PLAYGROUND_SAVE;
    const parsed = JSON.parse(raw) as Partial<PlaygroundSaveState>;
    return {
      solvedSlugs: Array.isArray(parsed.solvedSlugs) ? parsed.solvedSlugs : [],
      playgroundXp: typeof parsed.playgroundXp === 'number' ? parsed.playgroundXp : 0,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      lastSolvedDate: typeof parsed.lastSolvedDate === 'string' ? parsed.lastSolvedDate : null,
      codeDrafts: parsed.codeDrafts && typeof parsed.codeDrafts === 'object' ? parsed.codeDrafts : {},
      customProblems: Array.isArray(parsed.customProblems) ? parsed.customProblems : [],
    };
  } catch {
    return EMPTY_PLAYGROUND_SAVE;
  }
}

export function savePlaygroundSave(state: PlaygroundSaveState): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    }
  } catch {
    // Ignore storage quota / sandbox restrictions
  }
}

function todayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function recordPlaygroundSolve(
  prev: PlaygroundSaveState,
  slug: string,
  xpReward: number
): PlaygroundSaveState {
  const alreadySolved = prev.solvedSlugs.includes(slug);
  const today = todayKey();
  const nextStreak =
    prev.lastSolvedDate === today ? Math.max(1, prev.streak) : prev.streak + 1;
  const next: PlaygroundSaveState = {
    ...prev,
    solvedSlugs: alreadySolved ? prev.solvedSlugs : [...prev.solvedSlugs, slug],
    playgroundXp: alreadySolved ? prev.playgroundXp : prev.playgroundXp + xpReward,
    streak: nextStreak,
    lastSolvedDate: today,
  };
  savePlaygroundSave(next);
  return next;
}

export function savePlaygroundDraft(
  prev: PlaygroundSaveState,
  draftKey: string,
  code: string
): PlaygroundSaveState {
  const next: PlaygroundSaveState = {
    ...prev,
    codeDrafts: { ...prev.codeDrafts, [draftKey]: code },
  };
  savePlaygroundSave(next);
  return next;
}

export function addCustomPlaygroundProblem(
  prev: PlaygroundSaveState,
  problem: PlaygroundProblem
): PlaygroundSaveState {
  const next: PlaygroundSaveState = {
    ...prev,
    customProblems: [problem, ...prev.customProblems.filter((p) => p.slug !== problem.slug)],
  };
  savePlaygroundSave(next);
  return next;
}

export function removeCustomPlaygroundProblem(
  prev: PlaygroundSaveState,
  slug: string
): PlaygroundSaveState {
  const next: PlaygroundSaveState = {
    ...prev,
    customProblems: prev.customProblems.filter((p) => p.slug !== slug),
    solvedSlugs: prev.solvedSlugs.filter((s) => s !== slug),
  };
  savePlaygroundSave(next);
  return next;
}
