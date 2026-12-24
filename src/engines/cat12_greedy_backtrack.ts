import { AlgorithmEngine } from '../types/trace';
import { buildEngine, buildNaryTreeLayout, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'Greedy & Backtracking';

function makeGB(
  num: number, id: string, name: string, diff: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert',
  time: string, space: string, visualType: 'matrix' | 'array' | 'graph', gameTitle: string,
  tags: string[], summary: string, rule: string,
  qPrompt: string, options: Array<{ id: string; label: string }>, correct: string, hint: string,
  buildFrame: (rec: ReturnType<typeof createTraceRecorder>) => void
): AlgorithmEngine {
  const code = makeCodeMap([`def ${id.replace(/-/g, '_')}(data):`, `    # ${rule}`, '    return best'], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`]);
  return buildEngine(
    { catalogNumber: num, id, name, category: CAT, difficulty: diff, timeComplexity: { best: time, average: time, worst: time }, spaceComplexity: space, visualType, gameModeTitle: gameTitle, tags, summary, pseudocode: [rule] },
    code, 'array', { array: [1, 2, 3, 4] },
    () => {
      const rec = createTraceRecorder(visualType, code);
      buildFrame(rec);
      rec.push({ arrayState: visualType === 'array' ? [2, 3, 1, 1, 4] : undefined, line: 3, variables: { rule }, narration: qPrompt, gameStep: { instruction: qPrompt, type: 'choose-option', targets: [], options, correctOptionId: correct, hint, xpReward: 30 } });
      return rec.getFrames();
    }
  );
}

// #171 Activity Selection
const activitySelection = makeGB(
  171, 'activity-selection', 'Activity Selection (Interval Scheduling)', 'Beginner', 'O(n log n)', 'O(1)', 'matrix', 'Schedule Maximizer',
  ['greedy', 'intervals', 'earliest-finish'], 'Selects the maximum number of non-overlapping intervals by sorting by EARLIEST finish time and greedily picking every compatible interval.',
  'sort by end time; take if start >= lastEnd',
  'To maximize the number of non-overlapping meetings, sort by:',
  [{ id: 'end', label: 'Earliest FINISH time' }, { id: 'start', label: 'Earliest START time' }], 'end', 'Earliest finish frees the room soonest!',
  (rec) => {
    rec.push({ matrixState: { rowHeaders: ['A(1-3)', 'B(2-5)', 'C(4-6)', 'D(6-8)'], colHeaders: ['Start', 'End', 'Pick'], cells: [[1, 3, '✓'], [2, 5, '✗'], [4, 6, '✓'], [6, 8, '✓']] }, highlights: [{ id: '0,2', role: 'sorted' }, { id: '2,2', role: 'sorted' }, { id: '3,2', role: 'sorted' }, { id: '1,2', role: 'error' }], line: 2, variables: { picked: 'A, C, D (3)' }, narration: 'Sorted by finish time: picked A(1–3), skipped overlapping B(2–5), picked C(4–6) and D(6–8).' });
  }
);

// #172 Fractional Knapsack
const fractionalKnapsack = makeGB(
  172, 'fractional-knapsack', 'Fractional Knapsack', 'Beginner', 'O(n log n)', 'O(1)', 'matrix', 'Ratio Packer',
  ['greedy', 'value-ratio', 'fractional'], 'Allows taking fractions of items—sorting strictly by value/weight ratio yields the globally optimal pack in O(n log n).',
  'sort by value/weight desc; take full or remaining fraction',
  'Does sorting by value/weight ratio give the optimal answer for 0/1 (non-fractional) Knapsack?',
  [{ id: 'no', label: 'No — only optimal for Fractional' }, { id: 'yes', label: 'Yes — always optimal' }], 'no', '0/1 Knapsack requires DP because leftover capacity can’t be filled fractionally.',
  (rec) => {
    rec.push({ matrixState: { rowHeaders: ['Gold(w=2,v=12)', 'Silk(w=4,v=16)', 'Salt(w=3,v=9)'], colHeaders: ['v/w', 'Taken'], cells: [['6.0', '100%'], ['4.0', '75%'], ['3.0', '0%']] }, highlights: [{ id: '0,1', role: 'sorted' }, { id: '1,1', role: 'active' }], line: 2, variables: { capacity: 5, value: 24 }, narration: 'Took 100% Gold ($12) + 75% Silk ($12) = $24 optimal!' });
  }
);

// #173 Huffman Coding
const huffman = makeGB(
  173, 'huffman-coding', 'Huffman Coding (Optimal Prefix Codes)', 'Intermediate', 'O(n log n)', 'O(n)', 'graph', 'Bit Compressor',
  ['greedy', 'min-heap', 'compression'], 'Repeatedly merges the two lowest-frequency symbols in a Min-Heap to produce an optimal prefix-free binary code tree.',
  'pop two smallest freqs, merge with sum parent, push back',
  'In Huffman Coding, the most frequent character receives the:',
  [{ id: 'short', label: 'Shortest bitstring (closest to root)' }, { id: 'long', label: 'Longest bitstring' }], 'short', 'Minimizes weighted average encoded length.',
  (rec) => {
    const lay = buildNaryTreeLayout([
      { id: 'r', label: '100', children: [{ id: 'a', edgeLabel: '0', selected: true }, { id: 'm', edgeLabel: '1' }] },
      { id: 'a', label: 'A:55', badge: '0', children: [] },
      { id: 'm', label: '45', children: [{ id: 'b', edgeLabel: '0' }, { id: 'c', edgeLabel: '1' }] },
      { id: 'b', label: 'B:25', badge: '10', children: [] },
      { id: 'c', label: 'C:20', badge: '11', children: [] },
    ], 'r');
    rec.push({ graphState: lay, highlights: [{ id: 'a', role: 'sorted' }], line: 2, variables: { A: '0', B: '10', C: '11' }, narration: 'A (freq 55) gets 1-bit code "0"; rare B & C get 2-bit codes "10", "11".' });
  }
);

// #174 Job Sequencing
const jobSeq = makeGB(
  174, 'job-sequencing-deadlines', 'Job Sequencing with Deadlines', 'Intermediate', 'O(n log n)', 'O(n)', 'array', 'Profit Scheduler',
  ['greedy', 'deadlines', 'profit'], 'Sorts jobs by descending profit and places each in the LATEST available slot <= its deadline to keep earlier slots flexible.',
  'sort profit desc; schedule in latest free slot <= deadline',
  'Where should each high-profit job be placed to maximize future flexibility?',
  [{ id: 'late', label: 'Latest free slot <= deadline' }, { id: 'early', label: 'Always slot 1' }], 'late', 'Saves earlier slots for tighter-deadline jobs!',
  (rec) => {
    rec.push({ arrayState: [60, 100, 40], highlights: [{ id: 1, role: 'sorted' }, { id: 0, role: 'active' }], line: 2, variables: { slots: 'Slot1:$60, Slot2:$100, Slot3:$40', totalProfit: 200 }, narration: 'Placed max-profit job ($100) in latest free slot [2]!' });
  }
);

// #175 Gas Station
const gasStation = makeGB(
  175, 'gas-station', 'Gas Station (Circular Tour)', 'Intermediate', 'O(n)', 'O(1)', 'array', 'Loop Driver',
  ['greedy', 'circular', 'single-pass'], 'Resets start = i + 1 whenever the running tank dips negative; if totalGas >= totalCost, that final start completes the circuit.',
  'if tank < 0: start = i + 1; tank = 0',
  'If starting at station s fails at station i (tank < 0), can ANY station between s and i succeed?',
  [{ id: 'no', label: 'No — jump straight to i + 1' }, { id: 'yes', label: 'Yes — try s + 1' }], 'no', 'Entering any intermediate station had >= 0 surplus, so starting fresh at 0 is strictly worse.',
  (rec) => {
    rec.push({ arrayState: [-2, -2, -2, 3, 3], highlights: [{ id: 3, role: 'sorted' }, { id: 0, role: 'error' }], line: 2, variables: { netGas: '[-2,-2,-2,3,3]', total: 0, startIdx: 3 }, narration: 'Tank dropped negative at 0,1,2 → valid tour starts at index 3!' });
  }
);

// #176 Jump Game I & II
const jumpGame = makeGB(
  176, 'jump-game', 'Jump Game I & II', 'Intermediate', 'O(n)', 'O(1)', 'array', 'Farthest Reach',
  ['greedy', 'bfs-levels', 'reachability'], 'Tracks the farthest reachable index greedily; in Jump Game II each completed reach boundary adds +1 minimum jump.',
  'farthest = max(farthest, i + nums[i]); if i == end: jumps++, end = farthest',
  'How fast can Greedy solve minimum jumps (Jump Game II)?',
  [{ id: 'on', label: 'O(n) time, O(1) space' }, { id: 'n2', label: 'O(n²)' }], 'on', 'Each implicit BFS level boundary is swept in one linear pass.',
  (rec) => {
    rec.push({ arrayState: [2, 3, 1, 1, 4], highlights: [{ id: 0, role: 'active' }, { id: 1, role: 'pivot' }, { id: 4, role: 'sorted' }], line: 2, variables: { minJumps: 2, path: '0 → 1 → 4' }, narration: 'From 0 jump to 1 (reach 1+3=4) → end in 2 jumps!' });
  }
);

// #177 N-Queens
const nQueens = makeGB(
  177, 'n-queens', 'N-Queens Problem', 'Intermediate', 'O(n!)', 'O(n)', 'matrix', 'Queen Placer',
  ['backtracking', 'csp', 'diagonals'], 'Places N queens row-by-row tracking occupied columns, (row - col) diagonals, and (row + col) anti-diagonals for O(1) conflict checks.',
  'place queen if col, (r-c), (r+c) unused; recurse; backtrack',
  'Which constant-time formula uniquely identifies a main diagonal (↘)?',
  [{ id: 'diff', label: 'row - col' }, { id: 'prod', label: 'row * col' }], 'diff', 'Every square along a ↘ diagonal shares the same (row - col).',
  (rec) => {
    rec.push({ matrixState: { rowHeaders: ['r0', 'r1', 'r2', 'r3'], colHeaders: ['c0', 'c1', 'c2', 'c3'], cells: [['·', 'Q', '·', '·'], ['·', '·', '·', 'Q'], ['Q', '·', '·', '·'], ['·', '·', 'Q', '·']] }, highlights: [{ id: '0,1', role: 'sorted' }, { id: '1,3', role: 'sorted' }, { id: '2,0', role: 'sorted' }, { id: '3,2', role: 'sorted' }], line: 2, variables: { N: 4, solution: '[1, 3, 0, 2]' }, narration: 'Valid 4-Queens placement: zero shared rows, columns, or diagonals!' });
  }
);

// #178 Sudoku Solver
const sudoku = makeGB(
  178, 'sudoku-solver', 'Sudoku Solver', 'Advanced', 'O(9^k)', 'O(1)', 'matrix', 'Grid Deductor',
  ['backtracking', 'bitmask', 'csp'], 'Fills empty cells with digits 1–9 validating row, column, and 3×3 sub-box constraints via bitmasks and backtracking on dead ends.',
  'try digit d valid in row, col, box; recurse; undo on fail',
  'In a 9×9 Sudoku, which formula maps cell (r, c) to its 3×3 sub-box index (0..8)?',
  [{ id: 'box', label: '(r // 3) * 3 + (c // 3)' }, { id: 'add', label: 'r + c' }], 'box', 'Groups rows 0-2, 3-5, 6-8 and cols 0-2, 3-5, 6-8 cleanly.',
  (rec) => {
    rec.push({ matrixState: { rowHeaders: ['r0', 'r1', 'r2', 'r3'], colHeaders: ['c0', 'c1', 'c2', 'c3'], cells: [[1, 2, 3, 4], [3, 4, 1, 2], [2, 1, 4, 3], [4, 3, 2, 1]] }, highlights: [{ id: '1,2', role: 'sorted' }, { id: '2,1', role: 'active' }], line: 2, variables: { subgrid: '4×4 mini demo', solved: true }, narration: 'Every row, column, and sub-box contains unique digits via backtracking.' });
  }
);

// #179 Rat in a Maze
const ratMaze = makeGB(
  179, 'rat-in-a-maze', 'Rat in a Maze', 'Beginner', 'O(4^(n²))', 'O(n²)', 'matrix', 'Maze Pathfinder',
  ['backtracking', 'dfs', 'grid'], 'Explores valid paths from (0,0) to (n-1,n-1) marking visited cells and unmarking them when backtracking from dead ends.',
  'mark visited; try D/R/U/L; unmark on backtrack',
  'Why must Rat in a Maze unmark cell (r, c) when returning from a failed branch?',
  [{ id: 'alt', label: 'So other paths can still cross (r, c)' }, { id: 'mem', label: 'To free integer bits' }], 'alt', 'Other routes might reach the exit through that same cell!',
  (rec) => {
    rec.push({ matrixState: { rowHeaders: ['r0', 'r1', 'r2', 'r3'], colHeaders: ['c0', 'c1', 'c2', 'c3'], cells: [['S', '░', '·', '·'], ['↓', '→', '↓', '·'], ['·', '█', '↓', '·'], ['·', '·', '→', 'E']] }, highlights: [{ id: '0,0', role: 'active' }, { id: '1,0', role: 'sorted' }, { id: '1,1', role: 'sorted' }, { id: '1,2', role: 'sorted' }, { id: '2,2', role: 'sorted' }, { id: '3,2', role: 'sorted' }, { id: '3,3', role: 'sorted' }, { id: '2,1', role: 'error' }], line: 2, variables: { exit: '(3,3)', wall: '(2,1)' }, narration: 'Found path around obstacle █ at (2,1) using backtracking DFS.' });
  }
);

// #180 Knight's Tour
const knightsTour = makeGB(
  180, 'knights-tour', "Knight's Tour Problem", 'Expert', 'O(8^(n²))', 'O(n²)', 'matrix', 'Warnsdorff Jumper',
  ['backtracking', 'warnsdorff', 'chess'], 'Visits every chessboard square exactly once with L-shaped knight moves—dramatically accelerated by Warnsdorff’s heuristic (pick move with fewest onward exits).',
  'move to unvisited knight jump with fewest onward neighbors',
  "Warnsdorff's Heuristic chooses the next knight move that has the:",
  [{ id: 'few', label: 'FEWEST onward valid moves' }, { id: 'many', label: 'MOST onward valid moves' }], 'few', 'Visiting cramped corner/edge squares early prevents stranding them later!',
  (rec) => {
    rec.push({ matrixState: { rowHeaders: ['r0', 'r1', 'r2'], colHeaders: ['c0', 'c1', 'c2'], cells: [[1, 4, 7], [6, '·', 2], [3, 8, 5]] }, highlights: [{ id: '0,0', role: 'sorted' }, { id: '1,2', role: 'active' }], line: 2, variables: { heuristic: "Warnsdorff's Rule", steps: 8 }, narration: 'Knight follows L-moves preferring lowest-degree squares.' });
  }
);

// #181 M-Coloring
const mColoring = makeGB(
  181, 'm-coloring', 'M-Coloring Problem', 'Intermediate', 'O(m^V)', 'O(V)', 'graph', 'Chromatic Painter',
  ['backtracking', 'csp', 'graph-coloring'], 'Assigns one of M colors to every vertex so no adjacent vertices share a color—backtracking whenever no valid color remains.',
  'try color c in 1..M if no neighbor has c; recurse; backtrack',
  'The smallest number of colors M needed to color a graph safely is called its:',
  [{ id: 'chr', label: 'Chromatic Number χ(G)' }, { id: 'deg', label: 'Minimum Degree δ(G)' }], 'chr', 'Every planar map requires at most χ(G) <= 4 colors!',
  (rec) => {
    const lay = buildNaryTreeLayout([
      { id: 'A', label: 'A', badge: 'RED', children: [{ id: 'B', selected: true }, { id: 'C', active: true }] },
      { id: 'B', label: 'B', badge: 'BLU', children: [] },
      { id: 'C', label: 'C', badge: 'GRN', children: [] },
    ], 'A');
    lay.edges.push({ from: 'B', to: 'C' });
    rec.push({ graphState: lay, highlights: [{ id: 'A', role: 'swap' }, { id: 'B', role: 'active' }, { id: 'C', role: 'sorted' }], line: 2, variables: { M: 3, valid: true }, narration: 'Triangle K3 cleanly 3-colored: A=RED, B=BLU, C=GRN.' });
  }
);

// #182 Subsets, Permutations & Heap's Algorithm
const heapsPerm = makeGB(
  182, 'subsets-permutations-heaps', "Subsets, Permutations & Combinations (Heap's Algorithm)", 'Intermediate', 'O(n!)', 'O(n)', 'array', 'Combinatorial Engine',
  ['backtracking', 'heaps-algo', 'combinatorics'], "Generates all n! permutations with exactly ONE swap per permutation (Heap's Algorithm), plus power-set subsets in O(2^n).",
  'generate(k): swap(A[0 or i], A[k-1]) based on parity of k',
  "How many elements does Heap's Algorithm swap between consecutive permutations?",
  [{ id: '1', label: 'Exactly 1 swap' }, { id: 'n', label: 'Up to n swaps' }], '1', 'Optimal minimal-change permutation generation!',
  (rec) => {
    rec.push({ arrayState: [10, 20, 30], highlights: [{ id: 0, role: 'swap' }, { id: 1, role: 'swap' }], line: 2, variables: { totalPerms: '3! = 6', subsets: '2³ = 8' }, narration: 'Minimal single-swap transitions enumerate all 6 permutations of [10, 20, 30].' });
  }
);

export const CAT12_GREEDY_BACKTRACK_ENGINES: AlgorithmEngine[] = [
  activitySelection, fractionalKnapsack, huffman, jobSeq, gasStation, jumpGame,
  nQueens, sudoku, ratMaze, knightsTour, mColoring, heapsPerm,
];
