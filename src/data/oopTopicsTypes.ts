export type OopTierId = 'beginner' | 'intermediate' | 'advanced' | 'master';

export type OopLanguageKey = 'python' | 'c' | 'csharp' | 'java' | 'rust';

export interface OopLanguageMeta {
  id: OopLanguageKey;
  label: string;
  icon: string;
  fileExt: string;
}

export const OOP_LANGUAGES: OopLanguageMeta[] = [
  { id: 'python', label: 'Python', icon: '🐍', fileExt: '.py' },
  { id: 'c', label: 'C', icon: '⚙️', fileExt: '.c' },
  { id: 'csharp', label: 'C#', icon: '💜', fileExt: '.cs' },
  { id: 'java', label: 'Java', icon: '☕', fileExt: '.java' },
  { id: 'rust', label: 'Rust', icon: '🦀', fileExt: '.rs' },
];

export interface OopTierMeta {
  id: OopTierId;
  label: string;
  emoji: string;
  sectionTitle: string;
  subtitle: string;
  badgeBg: string;
  pillBg: string;
  accentText: string;
}

export const OOP_TIERS: OopTierMeta[] = [
  {
    id: 'beginner',
    label: 'Beginner',
    emoji: '🧱',
    sectionTitle: 'Beginner Foundations',
    subtitle: 'Learn how blueprints, instances, constructors, and access shields actually live in memory.',
    badgeBg: '#C3F5D5',
    pillBg: '#E4FBE9',
    accentText: '#0f8a5f',
  },
  {
    id: 'intermediate',
    label: 'Intermediate',
    emoji: '🧭',
    sectionTitle: 'The 4 Pillars & Relationships',
    subtitle: 'Encapsulation, Abstraction, Inheritance, Polymorphism, and Object Relationships.',
    badgeBg: '#C5E4FF',
    pillBg: '#E5F3FF',
    accentText: '#2251c7',
  },
  {
    id: 'advanced',
    label: 'Advanced',
    emoji: '⚙️',
    sectionTitle: 'Advanced OOP Mechanics',
    subtitle: 'Design flexible types with contracts, composition, generics, and clean memory lifecycles.',
    badgeBg: '#D6C7FF',
    pillBg: '#EFEAFF',
    accentText: '#6d28d9',
  },
  {
    id: 'master',
    label: 'Master',
    emoji: '🏆',
    sectionTitle: 'Master Architecture & Patterns',
    subtitle: 'SOLID principles, GoF design patterns, Dependency Injection, and scalable LLD architecture.',
    badgeBg: '#FFD8BE',
    pillBg: '#FFF0E4',
    accentText: '#c2410c',
  },
];

export type OopWireNodeKind =
  | 'class'
  | 'object'
  | 'interface'
  | 'stack'
  | 'heap'
  | 'method'
  | 'shield'
  | 'pattern';

export interface OopWireNode {
  id: string;
  title: string;
  subtitle?: string;
  kind: OopWireNodeKind;
  x: number;
  y: number;
  width?: number;
  color: string;
  fields: string[];
  active?: boolean;
  blocked?: boolean;
  badge?: string;
}

export type OopWireEdgeStyle =
  | 'solid'
  | 'dashed'
  | 'inherits'
  | 'implements'
  | 'calls'
  | 'blocked';

export interface OopWireEdge {
  from: string;
  to: string;
  label?: string;
  style: OopWireEdgeStyle;
  active?: boolean;
}

export interface OopVisualizerStep {
  stepTitle: string;
  narration: string;
  nodes: OopWireNode[];
  edges: OopWireEdge[];
  memoryWatch: Record<string, string>;
  lineMap: Record<OopLanguageKey, number[]>;
  soundHint?: 'tick' | 'success' | 'blocked';
}

export interface OopWireBoxSpec {
  title: string;
  badge: string;
  detail: string;
  color: string;
}

export interface OopWireLangProfile {
  execTag: string;
  wireLabels: [string, string, string, string];
  runtimeSummary: string;
}

export interface OopWireDiagramSpec {
  headline: string;
  boxes: [OopWireBoxSpec, OopWireBoxSpec, OopWireBoxSpec, OopWireBoxSpec];
  langProfiles: Record<OopLanguageKey, OopWireLangProfile>;
}

export interface OopSubTypeNotes {
  what: string;
  why: string;
  underTheHood: string;
  syntaxRules: string[];
  pros: string[];
  cons: string[];
  languageMatrix: Record<OopLanguageKey, string>;
  takeaways: string[];
  pitfalls: string[];
  useCases: string[];
}

export interface OopInteractiveAction {
  triggerLabel: string;
  resetLabel: string;
  targetStepIndex: number;
  resetStepIndex: number;
}

export interface OopSubType {
  id: string;
  shortLabel: string;
  title: string;
  tagline: string;
  code: Record<OopLanguageKey, string>;
  idiomNotes: Record<OopLanguageKey, string>;
  steps: OopVisualizerStep[];
  wireDiagram: OopWireDiagramSpec;
  deepNotes: OopSubTypeNotes;
  interactiveAction?: OopInteractiveAction;
}

export interface OopFlashcard {
  q: string;
  a: string;
}

export interface OopTopic {
  slug: string;
  tier: OopTierId;
  badge: string;
  title: string;
  shortDesc: string;
  analogy: string;
  summary: string;
  dsaConnection: string;
  studioAlgoId?: string;
  studioAlgoLabel?: string;
  subTypes: OopSubType[];
  flashcards: OopFlashcard[];
}

const EXPLORED_KEY = 'algovista_oop_explored_v1';
const NOTES_KEY = 'algovista_oop_notes_v1';

export function loadOopExplored(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(EXPLORED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function saveOopExplored(slugs: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(EXPLORED_KEY, JSON.stringify(Array.from(new Set(slugs))));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadOopUserNotes(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, string>) : {};
  } catch {
    return {};
  }
}

export function saveOopUserNote(slug: string, note: string): Record<string, string> {
  const current = loadOopUserNotes();
  const next = { ...current, [slug]: note };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(NOTES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  }
  return next;
}
