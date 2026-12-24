# Trace State Machine Skill — ALGOVISTA

## 1. Core Invariant: Immutable Frame Snapshots
No algorithm may mutate React state inside `setTimeout` or `requestAnimationFrame` loops. Every algorithm executes once as a pure deterministic function:

```ts
generateTrace(input: AlgorithmInputValues): ExecutionFrame[]
```

All UI experiences—Studio playback, timeline scrubbing, backward stepping, mid-execution 5-language switching, Variable Watch tables, Recursion Call Stacks, and Game Arena move validation—derive directly from `frames[stepIndex]`.

## 2. Canonical Contracts (`src/types/trace.ts`)
```ts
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
}

export interface GraphEdge {
  from: string;
  to: string;
  weight?: number;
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
  targets: Array<string | number>;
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
  name: string;
  category: string;
  difficulty: Difficulty;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  visualType: VisualType;
  gameModeTitle?: string;
  implemented: boolean;
  tags: string[];
  summary: string;
  pseudocode: string[];
}
```

## 3. Purity & Immutability Rules
- Always clone arrays (`[...arr]`), graph nodes/edges, tree snapshots, and matrix rows (`cells.map(row => [...row])`) when pushing a new frame.
- Guarantee `frame.stepIndex === index` sequentially starting from `0`.
- Guarantee `metrics.comparisons`, `metrics.swaps`, and `metrics.operations` are monotonically non-decreasing.
- Guarantee every engine returns at least 2 frames (initial state and final state) and bounds custom input sizes so rendering stays fast and crisp.
