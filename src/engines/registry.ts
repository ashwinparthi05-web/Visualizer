import { AlgorithmEngine, AlgorithmMeta, LANGUAGE_ORDER, LanguageKey } from '../types/trace';
import { FULL_CODE_BANK } from './codeBank';
import { clampLineMap } from './helpers';
import { CAT01_SORTING_ENGINES } from './cat01_sorting';
import { CAT02_SEARCHING_ENGINES } from './cat02_searching';
import { CAT03_ARRAYS_ENGINES } from './cat03_arrays';
import { CAT04_LINKED_LISTS_ENGINES } from './cat04_linked_lists';
import { CAT05_STACKS_QUEUES_ENGINES } from './cat05_stacks_queues';
import { CAT06_HASHING_ENGINES } from './cat06_hashing';
import { CAT07_TREES_ENGINES } from './cat07_trees';
import { CAT08_HEAPS_RANGE_ENGINES } from './cat08_heaps_range';
import { CAT09_GRAPH_TRAVERSAL_ENGINES, GRAPH_PRESETS } from './cat09_graph_traversal';
import { CAT10_SHORTEST_FLOW_ENGINES } from './cat10_shortest_flow';
import { CAT11_DP_ENGINES, KNAPSACK_PRESETS } from './cat11_dp';
import { CAT12_GREEDY_BACKTRACK_ENGINES } from './cat12_greedy_backtrack';
import { CAT13_STRINGS_ENGINES } from './cat13_strings';
import { CAT14_MATH_GEO_ENGINES } from './cat14_math_geo';

export { GRAPH_PRESETS, KNAPSACK_PRESETS };

function getMeaningfulLines(src: string): number[] {
  const lines = src.split('\n');
  const meaningful: number[] = [];
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (trimmed.length === 0) continue;
    if (/^[{}();,\]]+$/.test(trimmed)) continue;
    meaningful.push(i + 1);
  }
  return meaningful.length > 0 ? meaningful : [1];
}

function enrichEngine(engine: AlgorithmEngine): AlgorithmEngine {
  const newCode = FULL_CODE_BANK[engine.meta.id];
  if (!newCode) return engine;

  const oldPyLen = engine.code.python.split('\n').length;
  const newPyLen = newCode.python.split('\n').length;
  const meaningfulByLang: Record<LanguageKey, number[]> = {
    python: getMeaningfulLines(newCode.python),
    rust: getMeaningfulLines(newCode.rust),
    c: getMeaningfulLines(newCode.c),
    csharp: getMeaningfulLines(newCode.csharp),
    java: getMeaningfulLines(newCode.java),
  };

  return {
    ...engine,
    code: newCode,
    generateTrace(input) {
      const frames = engine.generateTrace(input);
      const total = frames.length;
      return frames.map((frame) => {
        const mapped = {} as Record<LanguageKey, number[]>;
        if (oldPyLen >= 6) {
          const oldPyLine = frame.lineMap.python[0] ?? 1;
          const ratio = (oldPyLine - 1) / Math.max(1, oldPyLen - 1);
          for (const lang of LANGUAGE_ORDER) {
            if (lang === 'python' && oldPyLen === newPyLen) {
              mapped[lang] = [oldPyLine];
            } else {
              const valid = meaningfulByLang[lang];
              const idx = Math.round(ratio * Math.max(0, valid.length - 1));
              mapped[lang] = [valid[idx] ?? 1];
            }
          }
        } else {
          const ratio = total > 1 ? frame.stepIndex / (total - 1) : 0.35;
          for (const lang of LANGUAGE_ORDER) {
            const valid = meaningfulByLang[lang];
            const lo = valid.length > 2 ? 1 : 0;
            const hi = Math.max(lo, valid.length - 1);
            const idx = Math.min(hi, lo + Math.round(ratio * (hi - lo)));
            mapped[lang] = [valid[idx] ?? 1];
          }
        }
        return {
          ...frame,
          lineMap: clampLineMap(newCode, mapped),
        };
      });
    },
  };
}

export const IMPLEMENTED_ENGINES: AlgorithmEngine[] = [
  ...CAT01_SORTING_ENGINES, // #1 - #20
  ...CAT02_SEARCHING_ENGINES, // #21 - #34
  ...CAT03_ARRAYS_ENGINES, // #35 - #48
  ...CAT04_LINKED_LISTS_ENGINES, // #49 - #58
  ...CAT05_STACKS_QUEUES_ENGINES, // #59 - #70
  ...CAT06_HASHING_ENGINES, // #71 - #82
  ...CAT07_TREES_ENGINES, // #83 - #100
  ...CAT08_HEAPS_RANGE_ENGINES, // #101 - #116
  ...CAT09_GRAPH_TRAVERSAL_ENGINES, // #117 - #134
  ...CAT10_SHORTEST_FLOW_ENGINES, // #135 - #150
  ...CAT11_DP_ENGINES, // #151 - #170
  ...CAT12_GREEDY_BACKTRACK_ENGINES, // #171 - #182
  ...CAT13_STRINGS_ENGINES, // #183 - #192
  ...CAT14_MATH_GEO_ENGINES, // #193 - #200
].map(enrichEngine);

export const BLUEPRINT_ALGORITHMS: AlgorithmMeta[] = [];

export const ALL_ALGORITHMS: AlgorithmMeta[] = IMPLEMENTED_ENGINES.map((engine) => engine.meta);

export const CATEGORIES: string[] = [
  'Sorting Algorithms',
  'Searching & Selection',
  'Arrays, Two Pointers & Sliding Window',
  'Linked Lists',
  'Stacks, Queues & Monotonic Structures',
  'Hashing & Probabilistic Data Structures',
  'Binary Trees & Balanced Trees',
  'Heaps, Tries & Range Query Structures',
  'Graph Traversal & Connectivity',
  'Shortest Paths, MST & Network Flow',
  'Dynamic Programming',
  'Greedy & Backtracking',
  'String Matching, Alignment & Compression',
  'Number Theory, Bit Manipulation & Computational Geometry',
];

const engineMap = new Map<string, AlgorithmEngine>(
  IMPLEMENTED_ENGINES.map((engine) => [engine.meta.id, engine])
);

const metaMap = new Map<string, AlgorithmMeta>(
  ALL_ALGORITHMS.map((meta) => [meta.id, meta])
);

export function getEngineById(id: string): AlgorithmEngine | undefined {
  return engineMap.get(id);
}

export function getAlgorithmMetaById(id: string): AlgorithmMeta | undefined {
  return metaMap.get(id);
}

export function getRelatedEngineForCategory(category: string): AlgorithmEngine {
  return IMPLEMENTED_ENGINES.find((e) => e.meta.category === category) ?? IMPLEMENTED_ENGINES[0];
}
