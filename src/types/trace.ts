export type LanguageKey = 'python' | 'rust' | 'c' | 'csharp' | 'java';

export type VisualType =
  | 'array'
  | 'graph'
  | 'tree'
  | 'matrix'
  | 'linked-list'
  | 'stack-queue'
  | 'string'
  | 'heap'
  | 'trie'
  | 'geometry'
  | 'bit-math';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type HighlightRole =
  | 'compare'
  | 'swap'
  | 'sorted'
  | 'pivot'
  | 'visited'
  | 'active'
  | 'error'
  | 'frontier';

export interface FrameHighlight {
  id: string | number;
  role: HighlightRole;
}

export interface GraphNode {
  id: string;
  label: string;
  x: number; // 0..1000 SVG viewBox coordinate
  y: number; // 0..600 SVG viewBox coordinate
  dist?: number | string;
  badge?: string;
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
  label?: string;
  directed?: boolean;
  active?: boolean;
  selected?: boolean;
}

export interface TreeNodeSnapshot {
  id: string;
  value: number | string;
  x: number;
  y: number;
  leftId?: string;
  rightId?: string;
  balanceFactor?: number;
}

export interface MatrixDependency {
  from: [number, number];
  to: [number, number];
  label?: string;
}

export interface GameChallengeStep {
  instruction: string;
  type: 'select-pair' | 'select-node' | 'select-cell' | 'choose-option';
  targets: Array<string | number>; // Valid click targets
  options?: Array<{ id: string; label: string }>;
  correctOptionId?: string;
  hint: string;
  xpReward: number;
}

export interface ExecutionFrame {
  stepIndex: number;
  visualType: VisualType;
  arrayState?: number[];
  graphState?: { nodes: GraphNode[]; edges: GraphEdge[]; queueOrStack?: string[]; visited?: string[] };
  treeState?: { nodes: TreeNodeSnapshot[]; rootId?: string; heapArray?: number[] };
  matrixState?: {
    rowHeaders: string[];
    colHeaders: string[];
    cells: Array<Array<number | string | null>>;
    dependencies?: MatrixDependency[];
  };
  activePointers: Record<string, number | string>;
  highlights: FrameHighlight[];
  lineMap: Record<LanguageKey, number[]>; // Exact 1-based line numbers
  variables: Record<string, string | number | boolean>;
  callStack?: string[];
  narration: string;
  metrics: { comparisons: number; swaps: number; operations: number };
  gameStep?: GameChallengeStep;
}

export interface AlgorithmMeta {
  id: string;
  catalogNumber?: number;
  name: string;
  category: string;
  difficulty: Difficulty;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  visualType: VisualType;
  gameModeTitle?: string;
  implemented: boolean; // true for full interactive engines, false for blueprint view
  tags: string[];
  summary: string;
  pseudocode: string[];
}

// Clean extension contracts for ALGOVISTA shell, engines, and arena persistence
export type AlgorithmCodeMap = Record<LanguageKey, string>;

export type InputKind =
  | 'array'
  | 'array-target'
  | 'graph'
  | 'tree'
  | 'heap'
  | 'dp-lcs'
  | 'dp-knapsack'
  | 'linked-list'
  | 'stack-brackets'
  | 'string-match'
  | 'expression'
  | 'bit-math'
  | 'geometry';

export type GraphPresetKey = 'classic' | 'diamond' | 'mesh';
export type KnapsackPresetKey = 'standard' | 'gems' | 'tight';

export interface AlgorithmInputValues {
  array?: number[];
  target?: number;
  graphPreset?: GraphPresetKey;
  startNode?: string;
  targetNode?: string;
  strA?: string;
  strB?: string;
  knapsackPreset?: KnapsackPresetKey;
  brackets?: string;
  text?: string;
  pattern?: string;
  numA?: number;
  numB?: number;
}

export interface AlgorithmEngine {
  meta: AlgorithmMeta;
  code: AlgorithmCodeMap;
  inputKind: InputKind;
  defaultInput: AlgorithmInputValues;
  generateTrace: (input: AlgorithmInputValues) => ExecutionFrame[];
}

export type AppMode =
  | 'home'
  | 'topics'
  | 'lab'
  | 'studio'
  | 'playground'
  | 'games'
  | 'patterns'
  | 'oops'
  | 'cheatsheet'
  | 'map'
  | 'arena';

export interface AppRoute {
  mode: AppMode;
  algorithmId?: string;
  problemSlug?: string;
  gameSlug?: string;
  worldId?: string;
  topicSlug?: string;
  labSlug?: string;
  oopTopicSlug?: string;
}

export interface ArenaChallengeRecord {
  completed: boolean;
  bestXp: number;
  bestAccuracy: number;
  attempts: number;
}

export interface ArenaProgress {
  totalXp: number;
  records: Record<string, ArenaChallengeRecord>;
}

export const LANGUAGE_LABELS: Record<LanguageKey, string> = {
  python: 'Python',
  rust: 'Rust',
  c: 'C',
  csharp: 'C#',
  java: 'Java',
};

export const LANGUAGE_ORDER: LanguageKey[] = ['python', 'rust', 'c', 'csharp', 'java'];
