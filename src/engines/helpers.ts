import {
  AlgorithmCodeMap,
  AlgorithmEngine,
  AlgorithmMeta,
  ExecutionFrame,
  FrameHighlight,
  GameChallengeStep,
  GraphEdge,
  GraphNode,
  LanguageKey,
  TreeNodeSnapshot,
  VisualType,
} from '../types/trace';

export function buildLineMap(
  python: number[],
  rust: number[],
  c: number[],
  csharp: number[],
  java: number[]
): Record<LanguageKey, number[]> {
  return { python, rust, c, csharp, java };
}

export function clampDuration(speed: number): number {
  return Math.max(80, Math.min(700, Math.round(450 / Math.max(speed, 0.25))));
}

export function sanitizeNumberArray(
  raw: number[] | undefined,
  fallback: number[],
  minLen = 3,
  maxLen = 12,
  allowNegative = false
): number[] {
  if (!raw || !Array.isArray(raw)) return [...fallback];
  const minV = allowNegative ? -99 : 1;
  const cleaned = raw
    .map((v) => Number(v))
    .filter((v) => Number.isFinite(v))
    .map((v) => Math.max(minV, Math.min(99, Math.round(v))));
  if (cleaned.length < minLen) return [...fallback];
  return cleaned.slice(0, maxLen);
}

export interface BinaryTreeNode {
  id: string;
  value: number;
  left?: BinaryTreeNode;
  right?: BinaryTreeNode;
  height: number;
}

export function getTreeHeight(node?: BinaryTreeNode): number {
  return node ? node.height : 0;
}

export function getBalanceFactor(node?: BinaryTreeNode): number {
  if (!node) return 0;
  return getTreeHeight(node.left) - getTreeHeight(node.right);
}

export function computeBinaryTreeLayout(root?: BinaryTreeNode): TreeNodeSnapshot[] {
  if (!root) return [];
  const snapshots: TreeNodeSnapshot[] = [];

  const traverse = (node: BinaryTreeNode, depth: number, minX: number, maxX: number) => {
    const x = Math.round((minX + maxX) / 2);
    const y = Math.min(500, 74 + depth * 108);
    snapshots.push({
      id: node.id,
      value: node.value,
      x,
      y,
      leftId: node.left?.id,
      rightId: node.right?.id,
      balanceFactor: getBalanceFactor(node),
    });
    if (node.left) traverse(node.left, depth + 1, minX, x);
    if (node.right) traverse(node.right, depth + 1, x, maxX);
  };

  traverse(root, 0, 60, 940);
  return snapshots;
}

export function computeHeapTreeSnapshots(heap: number[]): TreeNodeSnapshot[] {
  if (heap.length === 0) return [];
  const snapshots: TreeNodeSnapshot[] = [];

  const maxDepth = Math.floor(Math.log2(heap.length));
  const ySpacing = maxDepth >= 3 ? 112 : 138;
  const startY = maxDepth >= 3 ? 74 : 96;

  for (let i = 0; i < heap.length; i++) {
    const depth = Math.floor(Math.log2(i + 1));
    const levelStart = Math.pow(2, depth) - 1;
    const posInLevel = i - levelStart;
    const countInLevel = Math.pow(2, depth);
    const span = 880 / countInLevel;
    const x = Math.round(60 + span * posInLevel + span / 2);
    const y = Math.min(500, startY + depth * ySpacing);

    const leftIdx = 2 * i + 1;
    const rightIdx = 2 * i + 2;

    snapshots.push({
      id: String(i),
      value: heap[i],
      x,
      y,
      leftId: leftIdx < heap.length ? String(leftIdx) : undefined,
      rightId: rightIdx < heap.length ? String(rightIdx) : undefined,
    });
  }

  return snapshots;
}

export interface NaryTreeNodeInput {
  id: string;
  label: string;
  badge?: string;
  dist?: number | string;
  children: Array<{ id: string; edgeLabel?: string; active?: boolean; selected?: boolean }>;
}

/**
 * Computes clean non-overlapping positions for arbitrary rooted N-ary trees
 * (Trie, Radix Tree, B-Tree, D-ary Heap, Huffman, Binomial, Fibonacci, HLD, etc.).
 */
export function buildNaryTreeLayout(
  nodeInputs: NaryTreeNodeInput[],
  rootId: string
): { nodes: GraphNode[]; edges: GraphEdge[] } {
  const byId = new Map(nodeInputs.map((n) => [n.id, n]));
  const root = byId.get(rootId);
  if (!root) return { nodes: [], edges: [] };

  const leafCount = new Map<string, number>();
  const depthMap = new Map<string, number>();
  let maxDepth = 0;

  const measure = (id: string, depth: number, seen: Set<string>): number => {
    if (seen.has(id)) return 1;
    seen.add(id);
    depthMap.set(id, depth);
    if (depth > maxDepth) maxDepth = depth;
    const n = byId.get(id);
    if (!n || n.children.length === 0) {
      leafCount.set(id, 1);
      return 1;
    }
    let sum = 0;
    for (const ch of n.children) {
      sum += measure(ch.id, depth + 1, seen);
    }
    const total = Math.max(1, sum);
    leafCount.set(id, total);
    return total;
  };

  measure(rootId, 0, new Set());
  const yStep = maxDepth > 0 ? Math.min(125, Math.floor(400 / maxDepth)) : 100;
  const startY = maxDepth <= 2 ? 120 : 72;

  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const placed = new Set<string>();

  const place = (id: string, minX: number, maxX: number) => {
    if (placed.has(id)) return;
    placed.add(id);
    const n = byId.get(id);
    if (!n) return;
    const d = depthMap.get(id) ?? 0;
    const x = Math.round((minX + maxX) / 2);
    const y = Math.min(500, startY + d * yStep);
    nodes.push({ id: n.id, label: n.label, x, y, dist: n.dist, badge: n.badge });

    if (n.children.length > 0) {
      const totalLeaves = n.children.reduce((acc, c) => acc + (leafCount.get(c.id) ?? 1), 0);
      let cursor = minX;
      for (const ch of n.children) {
        const w = leafCount.get(ch.id) ?? 1;
        const span = ((maxX - minX) * w) / Math.max(1, totalLeaves);
        edges.push({
          from: id,
          to: ch.id,
          label: ch.edgeLabel,
          directed: true,
          active: ch.active,
          selected: ch.selected,
        });
        place(ch.id, cursor, cursor + span);
        cursor += span;
      }
    }
  };

  place(rootId, 60, 940);
  return { nodes, edges };
}

export function buildCircularNodes(
  labels: string[],
  cx = 500,
  cy = 275,
  r = 185,
  dists?: Record<string, number | string>,
  badges?: Record<string, string>
): GraphNode[] {
  const n = Math.max(labels.length, 1);
  return labels.map((label, idx) => {
    const angle = -Math.PI / 2 + (2 * Math.PI * idx) / n;
    return {
      id: label,
      label,
      x: Math.round(cx + r * Math.cos(angle)),
      y: Math.round(cy + r * Math.sin(angle)),
      dist: dists?.[label],
      badge: badges?.[label],
    };
  });
}

/**
 * Generates uniform 5-language boilerplate-free line maps guaranteed to stay in bounds.
 */
export function makeCodeMap(
  py: string[],
  rs: string[],
  c: string[],
  cs: string[],
  java: string[]
): AlgorithmCodeMap {
  return {
    python: py.join('\n'),
    rust: rs.join('\n'),
    c: c.join('\n'),
    csharp: cs.join('\n'),
    java: java.join('\n'),
  };
}

export function clampLineMap(
  code: AlgorithmCodeMap,
  lm: Record<LanguageKey, number[]>
): Record<LanguageKey, number[]> {
  const clampArr = (lang: LanguageKey, arr: number[]): number[] => {
    const maxLen = Math.max(1, code[lang].split('\n').length);
    const cleaned = arr.map((n) => Math.max(1, Math.min(maxLen, Math.round(n))));
    return cleaned.length > 0 ? cleaned : [1];
  };
  return {
    python: clampArr('python', lm.python),
    rust: clampArr('rust', lm.rust),
    c: clampArr('c', lm.c),
    csharp: clampArr('csharp', lm.csharp),
    java: clampArr('java', lm.java),
  };
}

export interface FrameDraft {
  visualType?: VisualType;
  arrayState?: number[];
  graphState?: ExecutionFrame['graphState'];
  treeState?: ExecutionFrame['treeState'];
  matrixState?: ExecutionFrame['matrixState'];
  activePointers?: Record<string, number | string>;
  highlights?: FrameHighlight[];
  line?: number; // shorthand 1-based canonical phase index (scaled cleanly to all 5 langs)
  lineMap?: Record<LanguageKey, number[]>;
  variables?: Record<string, string | number | boolean>;
  callStack?: string[];
  narration: string;
  cmp?: number;
  swp?: number;
  ops?: number;
  gameStep?: GameChallengeStep;
}

/**
 * Maps a canonical step line number across 5 languages safely within each file's bounds.
 */
export function autoLineMap(code: AlgorithmCodeMap, line: number, span = 1): Record<LanguageKey, number[]> {
  const mapLang = (lang: LanguageKey): number[] => {
    const len = code[lang].split('\n').length;
    const base = Math.max(1, Math.min(len, line));
    if (span <= 1) return [base];
    const out: number[] = [];
    for (let k = 0; k < span && base + k <= len; k++) out.push(base + k);
    return out;
  };
  return {
    python: mapLang('python'),
    rust: mapLang('rust'),
    c: mapLang('c'),
    csharp: mapLang('csharp'),
    java: mapLang('java'),
  };
}

/**
 * Fluent trace builder guaranteeing immutable clones, sequential stepIndex,
 * monotonic metrics, and strictly in-bounds 5-language line maps.
 */
export function createTraceRecorder(visualType: VisualType, code: AlgorithmCodeMap) {
  const frames: ExecutionFrame[] = [];
  let comparisons = 0;
  let swaps = 0;
  let operations = 0;

  return {
    push(draft: FrameDraft): void {
      comparisons += Math.max(0, draft.cmp ?? 0);
      swaps += Math.max(0, draft.swp ?? 0);
      operations += Math.max(0, draft.ops ?? 1);

      const resolvedLineMap = draft.lineMap
        ? clampLineMap(code, draft.lineMap)
        : autoLineMap(code, draft.line ?? 1);

      frames.push({
        stepIndex: frames.length,
        visualType: draft.visualType ?? visualType,
        arrayState: draft.arrayState ? [...draft.arrayState] : undefined,
        graphState: draft.graphState
          ? {
              nodes: draft.graphState.nodes.map((n) => ({ ...n })),
              edges: draft.graphState.edges.map((e) => ({ ...e })),
              queueOrStack: draft.graphState.queueOrStack ? [...draft.graphState.queueOrStack] : undefined,
              visited: draft.graphState.visited ? [...draft.graphState.visited] : undefined,
            }
          : undefined,
        treeState: draft.treeState
          ? {
              nodes: draft.treeState.nodes.map((n) => ({ ...n })),
              rootId: draft.treeState.rootId,
              heapArray: draft.treeState.heapArray ? [...draft.treeState.heapArray] : undefined,
            }
          : undefined,
        matrixState: draft.matrixState
          ? {
              rowHeaders: [...draft.matrixState.rowHeaders],
              colHeaders: [...draft.matrixState.colHeaders],
              cells: draft.matrixState.cells.map((row) => [...row]),
              dependencies: draft.matrixState.dependencies
                ? draft.matrixState.dependencies.map((d) => ({
                    from: [d.from[0], d.from[1]] as [number, number],
                    to: [d.to[0], d.to[1]] as [number, number],
                    label: d.label,
                  }))
                : undefined,
            }
          : undefined,
        activePointers: draft.activePointers ? { ...draft.activePointers } : {},
        highlights: draft.highlights ? draft.highlights.map((h) => ({ ...h })) : [],
        lineMap: resolvedLineMap,
        variables: draft.variables ? { ...draft.variables } : {},
        callStack: draft.callStack ? [...draft.callStack] : undefined,
        narration: draft.narration,
        metrics: { comparisons, swaps, operations },
        gameStep: draft.gameStep,
      });
    },
    getFrames(): ExecutionFrame[] {
      return frames;
    },
    count(): number {
      return frames.length;
    },
  };
}

export function buildEngine(
  meta: Omit<AlgorithmMeta, 'implemented'>,
  code: AlgorithmCodeMap,
  inputKind: AlgorithmEngine['inputKind'],
  defaultInput: AlgorithmEngine['defaultInput'],
  generateTrace: AlgorithmEngine['generateTrace']
): AlgorithmEngine {
  return {
    meta: { ...meta, implemented: true },
    code,
    inputKind,
    defaultInput,
    generateTrace,
  };
}
