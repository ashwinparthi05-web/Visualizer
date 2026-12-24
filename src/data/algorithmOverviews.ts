import { AlgorithmEngine } from '../types/trace';
import {
  AlgorithmOverviewData,
  CURATED_ALGORITHM_OVERVIEWS,
  OverviewEdgeCase,
} from './algorithmOverviewsCurated';

export type { AlgorithmOverviewData, OverviewEdgeCase };

function cleanPseudoLine(line: string): string {
  const cleaned = line
    .trim()
    .replace(/^[•\-*]\s*/, '')
    .replace(/←/g, ' = ')
    .replace(/\s+/g, ' ');
  if (!cleaned) return '';
  const capitalized = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  return capitalized.endsWith('.') || capitalized.endsWith(':') ? capitalized : `${capitalized}.`;
}

function buildHowItWorks(engine: AlgorithmEngine): string[] {
  const { name, pseudocode, category } = engine.meta;
  const steps: string[] = [];

  steps.push(`Set up the starting state and invariants required for ${name}.`);

  for (const raw of pseudocode) {
    const cleaned = cleanPseudoLine(raw);
    if (cleaned && steps.length < 5) {
      steps.push(cleaned);
    }
  }

  if (steps.length < 3) {
    steps.push(`Process the core ${category.toLowerCase()} transition step by step while tracking active pointers.`);
    steps.push('Validate the loop or recursion invariant after each state update.');
  }

  steps.push('Finish when the termination condition is reached and return the computed result.');
  return steps.slice(0, 6);
}

function explainComplexity(expr: string, role: 'best' | 'average' | 'worst' | 'space', tags: string[]): string {
  const low = expr.toLowerCase();
  const isInPlace = tags.includes('in-place');
  const isStable = tags.includes('stable');

  if (role === 'space') {
    if (low === 'o(1)') {
      return isInPlace
        ? 'runs strictly in-place using only constant auxiliary variables'
        : 'requires only constant extra working memory';
    }
    if (low.includes('log')) {
      return 'uses logarithmic auxiliary stack or helper space';
    }
    if (low.includes('v') && low.includes('e')) {
      return 'stores adjacency/edge structures proportional to vertices and edges';
    }
    if (low.includes('v²') || low.includes('n²')) {
      return 'allocates a full 2D matrix proportional to input size squared';
    }
    return 'uses auxiliary data structures scaling with the problem size';
  }

  if (low === 'o(1)') {
    return role === 'best'
      ? 'immediate early hit or direct lookup finishes in constant time'
      : 'executes in constant time independent of input size';
  }
  if (low.includes('log log')) {
    return 'uniformly distributed input shrinks the search range dramatically per probe';
  }
  if (low.includes('log') && !low.includes('n log') && !low.includes('n·log')) {
    return role === 'best'
      ? 'halves or shrinks the active range rapidly on each step'
      : 'problem size shrinks logarithmically with each iteration';
  }
  if (low === 'o(n)' || low === 'o(v + e)' || low === 'o(n + m)') {
    if (role === 'best') {
      return tags.includes('adaptive')
        ? 'already-favorable input triggers a single fast linear pass'
        : 'completes in a single linear sweep across the input';
    }
    return 'touches each element/node a constant number of times';
  }
  if (low.includes('n log n') || low.includes('n·log') || low.includes('log v')) {
    return role === 'worst'
      ? 'guarantees linearithmic performance even on tough inputs'
      : 'balances divide-and-conquer or priority-queue operations efficiently';
  }
  if (low.includes('n²') || low.includes('v²')) {
    if (role === 'worst') {
      return isStable
        ? 'adversarial or reverse-ordered input forces maximum passes (though stability holds)'
        : 'nested passes over the full input dominate runtime';
    }
    return 'typical inputs execute quadratic pair comparisons or updates';
  }
  if (low.includes('n³') || low.includes('v³')) {
    return 'triple-nested transitions limit practical use to small/medium inputs';
  }
  if (low.includes('!') || low.includes('2^') || low.includes('^')) {
    return 'explores a combinatorial search space — pruning keeps practical inputs manageable';
  }

  if (role === 'best') return 'most favorable input layout minimizes unnecessary operations';
  if (role === 'average') return 'typical workload behavior across standard inputs';
  return 'upper-bound runtime under adversarial or worst-case inputs';
}

function buildWhySection(engine: AlgorithmEngine): { heading: string; body: string } {
  const { name, category, tags, summary } = engine.meta;
  const shortName = name.split('(')[0].trim();

  if (category === 'Sorting Algorithms') {
    const props = [
      tags.includes('stable') ? 'preserves equal-element order (stable)' : 'prioritizes speed/memory over stability',
      tags.includes('in-place') ? 'works directly in-place' : 'uses extra buffer space for clean merges/buckets',
      tags.includes('adaptive') ? 'adapts quickly to nearly sorted data' : '',
    ].filter(Boolean);
    return {
      heading: `Why "${shortName}"?`,
      body: `${summary} Key trait: it ${props.join(', ')}.`,
    };
  }

  if (category === 'Searching & Selection') {
    return {
      heading: `Core Idea Behind ${shortName}`,
      body: `Rather than scanning blindly every time, ${shortName} leverages ordering, probing, or partitioning rules to discard irrelevant candidates quickly.`,
    };
  }

  if (category === 'Dynamic Programming') {
    return {
      heading: 'Why Dynamic Programming Fits',
      body: `Naive recursion solves the same subproblems repeatedly. ${shortName} stores intermediate states once so every overlapping decision reuses prior work in polynomial time.`,
    };
  }

  if (category === 'Graph Traversal & Connectivity' || category === 'Shortest Paths, MST & Network Flow') {
    return {
      heading: `When to Pick ${shortName}`,
      body: `${summary} Tracking visited/frontier state explicitly avoids infinite cycles and guarantees each edge or vertex follows the right relaxation order.`,
    };
  }

  return {
    heading: `Intuition Behind ${shortName}`,
    body: `${summary} Tag focus: ${tags.slice(0, 3).join(', ') || category.toLowerCase()}.`,
  };
}

function buildEdgeCases(engine: AlgorithmEngine): OverviewEdgeCase[] {
  const { inputKind, defaultInput, meta } = engine;
  const defArr = defaultInput.array ?? [12, 24, 36, 48, 60];

  switch (inputKind) {
    case 'array': {
      const len = Math.max(4, Math.min(7, defArr.length));
      const baseSorted = [10, 20, 30, 40, 50, 60, 70].slice(0, len);
      const baseRev = [...baseSorted].reverse();
      const baseDups = [25, 10, 25, 15, 10, 25, 15].slice(0, len);
      const isDpPreset = meta.category === 'Dynamic Programming' || meta.category === 'Greedy & Backtracking';
      if (isDpPreset) {
        return [
          {
            title: 'Default Case',
            example: `[${defArr.join(', ')}]`,
            description: 'Baseline input illustrating core state transitions.',
            input: { ...defaultInput },
          },
          {
            title: 'Increasing Trend',
            example: `[${baseSorted.slice(0, 5).join(', ')}]`,
            description: 'Shows smooth forward progression across steps.',
            input: { array: baseSorted.slice(0, 5) },
          },
          {
            title: 'Reversed Trend',
            example: `[${baseRev.slice(0, 5).join(', ')}]`,
            description: 'Tests non-monotonic or declining inputs.',
            input: { array: baseRev.slice(0, 5) },
          },
          {
            title: 'Minimal Base Case',
            example: 'n = 0 or 1',
            description: 'Verify base-case initialization before main loop.',
          },
        ];
      }
      return [
        {
          title: 'Already Sorted',
          example: `[${baseSorted.join(', ')}]`,
          description: 'Tests best-case or already-ordered input behavior.',
          input: { array: baseSorted },
        },
        {
          title: 'Reverse Sorted',
          example: `[${baseRev.join(', ')}]`,
          description: 'Stresses worst-case swaps, shifts, or splits.',
          input: { array: baseRev },
        },
        {
          title: 'Duplicates',
          example: `[${baseDups.join(', ')}]`,
          description: 'Checks stability and duplicate tie-breaking.',
          input: { array: baseDups },
        },
        {
          title: 'Single Element',
          example: '[42]',
          description: 'Trivial boundary case — terminates with minimal work.',
        },
      ];
    }

    case 'array-target': {
      const sorted = [...(defaultInput.array ?? [7, 14, 21, 29, 36, 44, 53, 68])].slice(0, 8);
      const first = sorted[0] ?? 7;
      const last = sorted[sorted.length - 1] ?? 68;
      return [
        {
          title: 'Default Query',
          example: `target = ${defaultInput.target ?? last}`,
          description: 'Standard search scenario matching the preset trace.',
          input: { ...defaultInput },
        },
        {
          title: 'First Element',
          example: `target = ${first}`,
          description: 'Boundary check at index 0.',
          input: { array: sorted, target: first },
        },
        {
          title: 'Last Element',
          example: `target = ${last}`,
          description: 'Boundary check at the final index n - 1.',
          input: { array: sorted, target: last },
        },
        {
          title: 'Missing Target',
          example: 'target = 99',
          description: 'Confirms clean termination when target is absent.',
          input: { array: sorted, target: 99 },
        },
      ];
    }

    case 'graph':
      return [
        {
          title: 'Classic Network',
          example: 'Start A',
          description: 'Balanced 6-node weighted network with cycles.',
          input: { graphPreset: 'classic', startNode: 'A' },
        },
        {
          title: 'Diamond Shortcut',
          example: 'Start A',
          description: 'Parallel paths test priority and relaxation ordering.',
          input: { graphPreset: 'diamond', startNode: 'A' },
        },
        {
          title: 'Dense Mesh',
          example: 'Start B',
          description: 'High edge density tests duplicate/cycle guards.',
          input: { graphPreset: 'mesh', startNode: 'B' },
        },
        {
          title: 'Disconnected Graph',
          example: 'multiple islands',
          description: 'Wrap traversal in a loop over all unvisited vertices.',
        },
      ];

    case 'tree':
      return [
        {
          title: 'Balanced Tree',
          example: '[40, 20, 60, 10, 30, 50, 70]',
          description: 'Ideal logarithmic height log₂(n).',
          input: { array: [40, 20, 60, 10, 30, 50, 70] },
        },
        {
          title: 'Right-Skewed',
          example: '[10, 20, 30, 40, 50]',
          description: 'Worst-case linear height without balancing.',
          input: { array: [10, 20, 30, 40, 50] },
        },
        {
          title: 'Left-Skewed',
          example: '[50, 40, 30, 20, 10]',
          description: 'Reverse insertion order leans entirely left.',
          input: { array: [50, 40, 30, 20, 10] },
        },
        {
          title: 'Empty Tree',
          example: 'root = null',
          description: 'Always guard null base case before accessing children.',
        },
      ];

    case 'heap':
      return [
        {
          title: 'Default Heap',
          example: `[${defArr.join(', ')}]`,
          description: 'Demonstrates heap-order restoration steps.',
          input: { array: [...defArr] },
        },
        {
          title: 'Ascending Input',
          example: '[10, 20, 30, 40, 50, 60]',
          description: 'Tests sift behavior on strictly increasing values.',
          input: { array: [10, 20, 30, 40, 50, 60] },
        },
        {
          title: 'Descending Input',
          example: '[60, 50, 40, 30, 20, 10]',
          description: 'Tests sift behavior on strictly decreasing values.',
          input: { array: [60, 50, 40, 30, 20, 10] },
        },
        {
          title: 'Duplicates',
          example: '[20, 10, 20, 10, 30]',
          description: 'Heaps allow equal keys; ties are not guaranteed stable.',
          input: { array: [20, 10, 20, 10, 30] },
        },
      ];

    case 'linked-list':
      return [
        {
          title: 'Standard List',
          example: `[${defArr.join(' → ')}]`,
          description: 'Traces head-to-tail pointer updates cleanly.',
          input: { array: [...defArr] },
        },
        {
          title: 'Short 3-Node List',
          example: '10 → 20 → 30',
          description: 'Minimal chain to verify prev/cur/next links.',
          input: { array: [10, 20, 30] },
        },
        {
          title: 'Head Mutation',
          example: 'delete/insert at head',
          description: 'Use a dummy sentinel node to avoid special-case bugs.',
        },
        {
          title: 'Empty List',
          example: 'head = null',
          description: 'Guard null checks before dereferencing .next.',
        },
      ];

    case 'stack-brackets':
      return [
        {
          title: 'Balanced Nested',
          example: '{[()]}',
          description: 'Every opener matches its closing partner in LIFO order.',
          input: { brackets: '{[()]}' },
        },
        {
          title: 'Complex Valid',
          example: '([{}])[]',
          description: 'Mixes nested and sequential groups cleanly.',
          input: { brackets: '([{}])[]' },
        },
        {
          title: 'Crossed Mismatch',
          example: '([)]',
          description: 'Catches invalid interleaving immediately.',
          input: { brackets: '([)]' },
        },
        {
          title: 'Unclosed Input',
          example: '((([',
          description: 'Non-empty stack at the end flags unclosed tokens.',
          input: { brackets: '((([' },
        },
      ];

    case 'string-match': {
      const txt = defaultInput.text ?? 'ABABCABAB';
      const pat = defaultInput.pattern ?? 'ABAB';
      return [
        {
          title: 'Default Input',
          example: pat ? `${pat} in ${txt}` : txt,
          description: 'Baseline example showing core string transitions.',
          input: { text: txt, pattern: pat },
        },
        {
          title: 'Repeated Chars',
          example: pat ? 'AAA in AAAAAAAA' : 'AAAAAAA',
          description: 'Tests repetitive overlap handling cleanly.',
          input: { text: 'AAAAAAAA', pattern: pat ? 'AAA' : '' },
        },
        {
          title: 'All Distinct',
          example: pat ? 'XYZ in ABCDEFG' : 'ABCDEFG',
          description: 'Minimal matches / zero prefix overlap.',
          input: { text: 'ABCDEFG', pattern: pat ? 'XYZ' : '' },
        },
        {
          title: 'Empty Pattern',
          example: 'pattern = ""',
          description: 'Confirm consistent empty-string guard before scanning.',
        },
      ];
    }

    case 'bit-math':
      return [
        {
          title: 'Default Input',
          example:
            defaultInput.numB !== undefined
              ? `A=${defaultInput.numA ?? 48}, B=${defaultInput.numB}`
              : `N=${defaultInput.numA ?? 24}`,
          description: 'Standard numeric demonstration input.',
          input: { ...defaultInput },
        },
        {
          title: 'Small Values',
          example: defaultInput.numB !== undefined ? 'A=12, B=8' : 'N=10',
          description: 'Easy to verify every step by hand.',
          input: defaultInput.numB !== undefined ? { numA: 12, numB: 8 } : { numA: 10 },
        },
        {
          title: 'Larger Input',
          example: defaultInput.numB !== undefined ? 'A=72, B=30' : 'N=40',
          description: 'Demonstrates how efficiently steps scale.',
          input: defaultInput.numB !== undefined ? { numA: 72, numB: 30 } : { numA: 40 },
        },
        {
          title: 'Overflow / Zero',
          example: '0 or large 64-bit ints',
          description: 'Watch integer overflow and zero edge cases carefully.',
        },
      ];

    case 'dp-knapsack':
      return [
        {
          title: 'Standard Vault',
          example: 'Capacity 6',
          description: 'Classic balanced take-or-skip trade-off.',
          input: { knapsackPreset: 'standard' },
        },
        {
          title: 'Rare Gems',
          example: 'Capacity 7',
          description: 'Tests skipping high-weight greedy temptation.',
          input: { knapsackPreset: 'gems' },
        },
        {
          title: 'Tight Capacity',
          example: 'Capacity 5',
          description: 'Small capacity magnifies marginal value choices.',
          input: { knapsackPreset: 'tight' },
        },
        {
          title: 'Zero Capacity',
          example: 'W = 0',
          description: 'Base row/column stays strictly 0.',
        },
      ];

    case 'dp-lcs':
      return [
        {
          title: 'Classic Pair',
          example: 'ABCBD / BDCAB',
          description: 'Standard 2D dependency table walkthrough.',
          input: { strA: 'ABCBD', strB: 'BDCAB' },
        },
        {
          title: 'Identical',
          example: 'ALGO / ALGO',
          description: 'Diagonal matches fill straight to length 4.',
          input: { strA: 'ALGO', strB: 'ALGO' },
        },
        {
          title: 'No Overlap',
          example: 'ABCD / EFGH',
          description: 'Every table cell stays 0.',
          input: { strA: 'ABCD', strB: 'EFGH' },
        },
        {
          title: 'Uneven Lengths',
          example: 'STONE / LONGES',
          description: 'Handles rectangular m × n dimensions cleanly.',
          input: { strA: 'STONE', strB: 'LONGES' },
        },
      ];

    case 'geometry':
      return [
        {
          title: 'Default Plane',
          example: 'Preset 2D coords',
          description: 'Walks through orientation/sweep predicates.',
          input: { ...defaultInput },
        },
        {
          title: 'Collinear Points',
          example: 'cross product = 0',
          description: 'Decide carefully whether collinear edges are kept or dropped.',
        },
        {
          title: 'Duplicate Points',
          example: 'same (x, y)',
          description: 'Deduplicate coordinates to avoid zero-length segments.',
        },
        {
          title: 'Precision Limits',
          example: 'floating-point eps',
          description: 'Use exact integer cross products when coordinates are integers.',
        },
      ];

    default:
      return [
        {
          title: 'Default Input',
          example: 'Preset trace',
          description: 'Walk through every transition in Studio.',
          input: { ...defaultInput },
        },
        {
          title: 'Empty Input',
          example: 'size = 0',
          description: 'Verify early guard before indexing.',
        },
        {
          title: 'Minimal Case',
          example: 'size = 1',
          description: 'Confirm loop/recursion terminates immediately.',
        },
        {
          title: 'Large Scale',
          example: 'stress input',
          description: `Check ${meta.timeComplexity.worst} time and ${meta.spaceComplexity} memory limits.`,
        },
      ];
  }
}

function buildPerformanceTips(engine: AlgorithmEngine): string[] {
  const { tags, timeComplexity, spaceComplexity, category } = engine.meta;
  const tips: string[] = [];

  if (tags.includes('stable')) {
    tips.push('Stable — equal keys keep their original relative ordering.');
  } else if (category === 'Sorting Algorithms') {
    tips.push('Not guaranteed stable — double-check if tie ordering matters for objects.');
  }

  if (tags.includes('in-place') || spaceComplexity === 'O(1)') {
    tips.push(`Space-efficient — requires only ${spaceComplexity} extra working memory.`);
  } else {
    tips.push(`Allocates ${spaceComplexity} auxiliary memory — account for large input footprints.`);
  }

  if (tags.includes('adaptive')) {
    tips.push('Adaptive — speeds up noticeably on partially ordered or nearly-sorted data.');
  } else if (timeComplexity.best === timeComplexity.worst) {
    tips.push(`Predictable runtime — always runs in ${timeComplexity.worst} regardless of input order.`);
  } else {
    tips.push(`Input-sensitive — ranges from ${timeComplexity.best} (best) up to ${timeComplexity.worst} (worst).`);
  }

  if (category === 'Dynamic Programming') {
    tips.push('Check if only the previous row/variables are needed to compress space further.');
  } else if (category === 'Graph Traversal & Connectivity' || category === 'Shortest Paths, MST & Network Flow') {
    tips.push('Watch disconnected components and guard visited/stale entries cleanly.');
  } else if (category === 'Binary Trees & Balanced Trees') {
    tips.push('Be mindful of recursion depth on skewed trees; iterative stacks prevent overflow.');
  } else if (category === 'String Matching, Alignment & Compression') {
    tips.push('Double-check empty pattern/text boundaries and 0-based offset indexing.');
  } else {
    tips.push(`Core tags: ${tags.slice(0, 3).join(' · ') || category} — practice stepping through edge cases in Studio.`);
  }

  return tips.slice(0, 4);
}

export function getAlgorithmOverview(engine: AlgorithmEngine): AlgorithmOverviewData {
  const curated = CURATED_ALGORITHM_OVERVIEWS[engine.meta.id];
  if (curated) return curated;

  const { name, category, difficulty, summary, timeComplexity, spaceComplexity, tags } = engine.meta;
  const why = buildWhySection(engine);

  return {
    intro: `${name} is a ${difficulty.toLowerCase()}-level algorithm in ${category}. ${summary}`,
    howItWorks: buildHowItWorks(engine),
    whyHeading: why.heading,
    whyBody: why.body,
    complexityDetails: {
      best: explainComplexity(timeComplexity.best, 'best', tags),
      average: explainComplexity(timeComplexity.average, 'average', tags),
      worst: explainComplexity(timeComplexity.worst, 'worst', tags),
      space: explainComplexity(spaceComplexity, 'space', tags),
    },
    edgeCases: buildEdgeCases(engine),
    performanceTips: buildPerformanceTips(engine),
  };
}
