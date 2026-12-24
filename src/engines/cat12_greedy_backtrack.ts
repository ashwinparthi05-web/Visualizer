import { AlgorithmEngine } from '../types/trace';
import { GRAPH_PRESETS, getPresetAdj } from './cat09_graph_traversal';
import { KNAPSACK_PRESETS } from './cat11_dp';
import { NaryTreeNodeInput, buildEngine, buildNaryTreeLayout, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Greedy & Backtracking';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);

// #171 Activity Selection
const actCode = c5(['def activity_selection(intervals):', '    intervals.sort(key=lambda x: x[1])', '    last_end, picked = -1, []', '    for s, e in intervals:', '        if s >= last_end: picked.append((s, e)); last_end = e'], '// Sort by earliest finish time & accept non-overlapping intervals');
const activitySelection = buildEngine(
  { catalogNumber: 171, id: 'activity-selection', name: 'Activity Selection (Interval Scheduling)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(1)', visualType: 'matrix', gameModeTitle: 'Schedule Maximizer', tags: ['greedy', 'intervals', 'earliest-finish'], summary: 'Selects the maximum number of non-overlapping intervals by sorting by EARLIEST finish time and greedily picking every compatible interval.', pseudocode: ['sort by end time; take if start >= lastEnd'] },
  actCode, 'array', { array: [3, 5, 6, 8, 9] },
  (input) => {
    const ends = sanitizeNumberArray(input.array, [3, 5, 6, 8, 9], 4, 6).map((x) => Math.max(2, Math.min(20, x)));
    const acts = ends.map((e, i) => ({ name: String.fromCharCode(65 + i), start: Math.max(0, e - (2 + (i % 3))), end: e }))
      .sort((a, b) => a.end - b.end);
    const statuses: Array<string> = acts.map(() => '·');
    const rH = acts.map((a) => `${a.name}(${a.start}-${a.end})`);
    const cH = ['Start', 'End', 'Pick'];
    const rec = createTraceRecorder('matrix', actCode);
    const mkCells = () => acts.map((a, i) => [a.start, a.end, statuses[i]]);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() }, line: 2, variables: { count: acts.length, sortedBy: 'Finish Time' }, narration: `Sorted ${acts.length} activities by earliest finish time.` });
    let lastEnd = -1; let picked = 0;
    for (let i = 0; i < acts.length; i++) {
      const a = acts[i];
      const ok = a.start >= lastEnd;
      if (ok) { statuses[i] = '✓'; lastEnd = a.end; picked++; } else statuses[i] = '✗';
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() }, highlights: [{ id: `${i},2`, role: ok ? 'sorted' : 'error' }], line: 5, cmp: 1,
        variables: { activity: `${a.name}(${a.start}-${a.end})`, lastEnd, picked },
        narration: ok ? `Accepted ${a.name}(${a.start}-${a.end})! lastEnd = ${lastEnd}.` : `Skipped ${a.name}(${a.start}-${a.end}) — overlaps lastEnd=${lastEnd}.`,
        gameStep: i === acts.length - 1 ? { instruction: 'To maximize the number of non-overlapping meetings, sort by:', type: 'choose-option', targets: [], options: [{ id: 'end', label: 'Earliest FINISH time' }, { id: 'start', label: 'Earliest START time' }], correctOptionId: 'end', hint: 'Earliest finish frees the room soonest!', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #172 Fractional Knapsack
const fkCode = c5(['def fractional_knapsack(items, W):', '    items.sort(key=lambda x: x.v / x.w, reverse=True)', '    for item in items:', '        take = min(1.0, W / item.w)', '        val += take * item.v; W -= take * item.w'], '// Sort by value/weight ratio descending; fill greedily');
const fractionalKnapsack = buildEngine(
  { catalogNumber: 172, id: 'fractional-knapsack', name: 'Fractional Knapsack', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(1)', visualType: 'matrix', gameModeTitle: 'Ratio Packer', tags: ['greedy', 'value-ratio', 'fractional'], summary: 'Allows taking fractions of items—sorting strictly by value/weight ratio yields the globally optimal pack in O(n log n).', pseudocode: ['sort by value/weight desc; take full or remaining fraction'] },
  fkCode, 'dp-knapsack', { knapsackPreset: 'standard' },
  (input) => {
    const preset = KNAPSACK_PRESETS[input.knapsackPreset ?? 'standard'];
    const items = [...preset.items].sort((a, b) => (b.v / b.w) - (a.v / a.w));
    const taken = items.map(() => '0%');
    const rH = items.map((it) => `${it.name}(w=${it.w},$${it.v})`);
    const cH = ['v/w', 'Taken'];
    const mkCells = () => items.map((it, i) => [(it.v / it.w).toFixed(2), taken[i]]);
    const rec = createTraceRecorder('matrix', fkCode);
    let rem = preset.capacity; let totalVal = 0;
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() }, line: 2, variables: { capacity: rem, totalVal: 0 }, narration: `Sorted ${items.length} items by descending value/weight ratio.` });
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const frac = rem <= 0 ? 0 : Math.min(1, rem / it.w);
      taken[i] = `${Math.round(frac * 100)}%`;
      rem = Math.max(0, rem - frac * it.w);
      totalVal += frac * it.v;
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() }, highlights: [{ id: `${i},1`, role: frac === 1 ? 'sorted' : frac > 0 ? 'active' : 'visited' }], line: 5, cmp: 1,
        variables: { item: it.name, ratio: (it.v / it.w).toFixed(2), remCap: rem.toFixed(1), value: totalVal.toFixed(1) },
        narration: frac > 0 ? `Packed ${Math.round(frac * 100)}% of ${it.name} (+$${(frac * it.v).toFixed(1)}). Remaining = ${rem.toFixed(1)}kg.` : `Bag full — skipped ${it.name}.`,
        gameStep: i === items.length - 1 ? { instruction: 'Does sorting by value/weight ratio give the optimal answer for 0/1 (non-fractional) Knapsack?', type: 'choose-option', targets: [], options: [{ id: 'no', label: 'No — only optimal for Fractional' }, { id: 'yes', label: 'Yes — always optimal' }], correctOptionId: 'no', hint: '0/1 Knapsack requires DP because leftover capacity can’t be filled fractionally.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #173 Huffman Coding (real min-heap merge tree builder!)
const huffCode = c5(['def huffman(freqs):', '    heapify(pq)', '    while len(pq) > 1:', '        a, b = heappop(pq), heappop(pq)', '        heappush(pq, merge(a, b))'], '// Repeatedly merge the two lowest-frequency nodes');
const huffman = buildEngine(
  { catalogNumber: 173, id: 'huffman-coding', name: 'Huffman Coding (Optimal Prefix Codes)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Bit Compressor', tags: ['greedy', 'min-heap', 'compression'], summary: 'Repeatedly merges the two lowest-frequency symbols in a Min-Heap to produce an optimal prefix-free binary code tree.', pseudocode: ['pop two smallest freqs, merge with sum parent, push back'] },
  huffCode, 'array', { array: [55, 25, 15, 5] },
  (input) => {
    const freqs = sanitizeNumberArray(input.array, [55, 25, 15, 5], 3, 5);
    interface HNode { id: string; label: string; freq: number; left?: HNode; right?: HNode }
    let seq = 0;
    const pq: HNode[] = freqs.map((f, i) => ({ id: `l${i}`, label: `${String.fromCharCode(65 + i)}:${f}`, freq: f }));
    const toLay = (forest: HNode[]) => {
      const sorted = [...forest].sort((a, b) => a.freq - b.freq);
      if (sorted.length === 1) {
        const list: NaryTreeNodeInput[] = [];
        const walk = (n: HNode) => {
          const ch: NaryTreeNodeInput['children'] = [];
          if (n.left) ch.push({ id: n.left.id, edgeLabel: '0' });
          if (n.right) ch.push({ id: n.right.id, edgeLabel: '1' });
          list.push({ id: n.id, label: n.label, children: ch });
          if (n.left) walk(n.left); if (n.right) walk(n.right);
        };
        walk(sorted[0]);
        return buildNaryTreeLayout(list, sorted[0].id);
      }
      const list: NaryTreeNodeInput[] = [{ id: 'pq', label: 'MIN-HEAP', children: sorted.map((n) => ({ id: n.id })) }];
      const walk = (n: HNode) => {
        const ch: NaryTreeNodeInput['children'] = [];
        if (n.left) ch.push({ id: n.left.id, edgeLabel: '0' });
        if (n.right) ch.push({ id: n.right.id, edgeLabel: '1' });
        list.push({ id: n.id, label: n.label, children: ch });
        if (n.left) walk(n.left); if (n.right) walk(n.right);
      };
      sorted.forEach(walk);
      return buildNaryTreeLayout(list, 'pq');
    };
    const rec = createTraceRecorder('graph', huffCode);
    rec.push({ graphState: toLay(pq), line: 2, variables: { queue: pq.map((n) => n.label).join(', ') }, narration: `Loaded ${pq.length} symbol frequencies into Min-Heap.` });
    while (pq.length > 1) {
      pq.sort((a, b) => a.freq - b.freq);
      const a = pq.shift()!, b = pq.shift()!;
      const merged: HNode = { id: `m${seq++}`, label: String(a.freq + b.freq), freq: a.freq + b.freq, left: a, right: b };
      pq.push(merged);
      rec.push({
        graphState: toLay(pq), highlights: [{ id: merged.id, role: pq.length === 1 ? 'sorted' : 'active' }], line: 5, swp: 1,
        variables: { merged: `${a.label} + ${b.label} = ${merged.freq}`, remaining: pq.length },
        narration: `Merged lowest two (${a.label}, ${b.label}) into internal node ${merged.freq}!`,
        gameStep: pq.length === 1 ? { instruction: 'In Huffman Coding, the most frequent character receives the:', type: 'choose-option', targets: [], options: [{ id: 'short', label: 'Shortest bitstring (closest to root)' }, { id: 'long', label: 'Longest bitstring' }], correctOptionId: 'short', hint: 'Minimizes weighted average encoded length.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #174 Job Sequencing with Deadlines
const jobCode = c5(['def job_sequencing(jobs):', '    jobs.sort(key=lambda j: j.profit, reverse=True)', '    for j in jobs:', '        place in latest free slot <= j.deadline'], '// Schedule highest-profit jobs as late as allowed');
const jobSeq = buildEngine(
  { catalogNumber: 174, id: 'job-sequencing-deadlines', name: 'Job Sequencing with Deadlines', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Profit Scheduler', tags: ['greedy', 'deadlines', 'profit'], summary: 'Sorts jobs by descending profit and places each in the LATEST available slot <= its deadline to keep earlier slots flexible.', pseudocode: ['sort profit desc; schedule in latest free slot <= deadline'] },
  jobCode, 'array', { array: [100, 60, 40, 20, 80] },
  (input) => {
    const profits = sanitizeNumberArray(input.array, [100, 60, 40, 20, 80], 3, 6);
    const jobs = profits.map((p, i) => ({ id: `J${i + 1}`, profit: p, dl: 1 + (i % 3) }))
      .sort((a, b) => b.profit - a.profit);
    const maxDl = Math.max(...jobs.map((j) => j.dl));
    const slots = new Array(maxDl).fill(0);
    let total = 0;
    const rec = createTraceRecorder('array', jobCode);
    rec.push({ arrayState: [...slots], line: 2, variables: { jobs: jobs.map((j) => `${j.id}($${j.profit},d=${j.dl})`).join(' ') }, narration: `Sorted ${jobs.length} jobs by descending profit across ${maxDl} deadline slots.` });
    for (let i = 0; i < jobs.length; i++) {
      const j = jobs[i];
      let placed = -1;
      for (let s = j.dl - 1; s >= 0; s--) { if (slots[s] === 0) { slots[s] = j.profit; total += j.profit; placed = s; break; } }
      rec.push({
        arrayState: [...slots], highlights: placed >= 0 ? [{ id: placed, role: 'sorted' }] : [], line: 4, cmp: j.dl, swp: placed >= 0 ? 1 : 0,
        variables: { job: `${j.id} ($${j.profit}, d=${j.dl})`, slot: placed >= 0 ? placed + 1 : 'full/skipped', totalProfit: total },
        narration: placed >= 0 ? `Placed ${j.id} ($${j.profit}) in latest free slot #${placed + 1}! Total = $${total}.` : `No free slot <= ${j.dl} for ${j.id}; skipped.`,
        gameStep: i === jobs.length - 1 ? { instruction: 'Where should each high-profit job be placed to maximize future flexibility?', type: 'choose-option', targets: [], options: [{ id: 'late', label: 'Latest free slot <= deadline' }, { id: 'early', label: 'Always slot 1' }], correctOptionId: 'late', hint: 'Saves earlier slots for tighter-deadline jobs!', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #175 Gas Station (Circular Tour)
const gasCode = c5(['def can_complete_circuit(diff):', '    total = tank = start = 0', '    for i, d in enumerate(diff):', '        total += d; tank += d', '        if tank < 0: start = i + 1; tank = 0', '    return start if total >= 0 else -1'], '// Reset candidate start whenever running tank dips negative');
const gasStation = buildEngine(
  { catalogNumber: 175, id: 'gas-station', name: 'Gas Station (Circular Tour)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Loop Driver', tags: ['greedy', 'circular', 'single-pass'], summary: 'Resets start = i + 1 whenever the running tank dips negative; if totalGas >= totalCost, that final start completes the circuit.', pseudocode: ['if tank < 0: start = i + 1; tank = 0'] },
  gasCode, 'array', { array: [-2, -2, -2, 3, 3] },
  (input) => {
    const diff = sanitizeNumberArray(input.array, [-2, -2, -2, 3, 3], 3, 8, true);
    let total = 0, tank = 0, start = 0;
    const rec = createTraceRecorder('array', gasCode);
    for (let i = 0; i < diff.length; i++) {
      total += diff[i]; tank += diff[i];
      const reset = tank < 0;
      const oldStart = start;
      if (reset) { start = i + 1; tank = 0; }
      rec.push({
        arrayState: diff, activePointers: { i, start: Math.min(start, diff.length - 1) }, highlights: [{ id: i, role: reset ? 'error' : 'sorted' }], line: reset ? 5 : 4, cmp: 1,
        variables: { station: i, netDelta: diff[i], tank, total, candidateStart: start },
        narration: reset ? `Tank dipped negative at [${i}]! Discard [${oldStart}..${i}], reset start = ${start}.` : `Station [${i}]: tank=${tank}, total=${total}.`,
        gameStep: i === diff.length - 1 ? { instruction: 'If starting at station s fails at station i (tank < 0), can ANY station between s and i succeed?', type: 'choose-option', targets: [], options: [{ id: 'no', label: 'No — jump straight to i + 1' }, { id: 'yes', label: 'Yes — try s + 1' }], correctOptionId: 'no', hint: 'Entering any intermediate station had >= 0 surplus, so starting fresh at 0 is strictly worse.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #176 Jump Game I & II
const jmpCode = c5(['def min_jumps(nums):', '    jumps = end = farthest = 0', '    for i in range(len(nums) - 1):', '        farthest = max(farthest, i + nums[i])', '        if i == end: jumps += 1; end = farthest', '    return jumps'], '// Implicit BFS level boundaries in O(n) time, O(1) space');
const jumpGame = buildEngine(
  { catalogNumber: 176, id: 'jump-game', name: 'Jump Game I & II', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Farthest Reach', tags: ['greedy', 'bfs-levels', 'reachability'], summary: 'Tracks the farthest reachable index greedily; in Jump Game II each completed reach boundary adds +1 minimum jump.', pseudocode: ['farthest = max(farthest, i + nums[i]); if i == end: jumps++, end = farthest'] },
  jmpCode, 'array', { array: [2, 3, 1, 1, 4] },
  (input) => {
    const nums = sanitizeNumberArray(input.array, [2, 3, 1, 1, 4], 3, 8).map((v) => Math.max(1, Math.min(6, v)));
    let jumps = 0, end = 0, farthest = 0;
    const rec = createTraceRecorder('array', jmpCode);
    for (let i = 0; i < nums.length - 1; i++) {
      farthest = Math.max(farthest, i + nums[i]);
      const jumped = i === end;
      if (jumped) { jumps++; end = farthest; }
      rec.push({
        arrayState: nums, activePointers: { i, reach: Math.min(nums.length - 1, farthest) },
        highlights: [{ id: i, role: jumped ? 'sorted' : 'active' }, { id: Math.min(nums.length - 1, farthest), role: 'pivot' }], line: jumped ? 5 : 4, cmp: 1,
        variables: { i, 'nums[i]': nums[i], farthest, end, jumps },
        narration: jumped ? `Reached boundary [${i}] → Jump #${jumps}! New reach boundary = ${end}.` : `Updated farthest reach = ${farthest}.`,
        gameStep: i === nums.length - 2 ? { instruction: 'How fast can Greedy solve minimum jumps (Jump Game II)?', type: 'choose-option', targets: [], options: [{ id: 'on', label: 'O(n) time, O(1) space' }, { id: 'n2', label: 'O(n²)' }], correctOptionId: 'on', hint: 'Each implicit BFS level boundary is swept in one linear pass.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #177 N-Queens (real backtracking solver!)
const nqCode = c5(['def solve_n_queens(r):', '    if r == N: return True', '    for c in range(N):', '        if safe(r, c):', '            board[r][c] = "Q"', '            if solve_n_queens(r + 1): return True', '            board[r][c] = "."  # backtrack'], '// O(1) column, (r-c) diagonal & (r+c) anti-diagonal checks');
const nQueens = buildEngine(
  { catalogNumber: 177, id: 'n-queens', name: 'N-Queens Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n!)', average: 'O(n!)', worst: 'O(n!)' }, spaceComplexity: 'O(n)', visualType: 'matrix', gameModeTitle: 'Queen Placer', tags: ['backtracking', 'csp', 'diagonals'], summary: 'Places N queens row-by-row tracking occupied columns, (row - col) diagonals, and (row + col) anti-diagonals for O(1) conflict checks.', pseudocode: ['place queen if col, (r-c), (r+c) unused; recurse; backtrack'] },
  nqCode, 'bit-math', { numA: 4 },
  (input) => {
    const N = Math.max(4, Math.min(5, Math.round(Math.abs(input.numA ?? 4))));
    const board: string[][] = Array.from({ length: N }, () => new Array(N).fill('·'));
    const cols = new Set<number>(), d1 = new Set<number>(), d2 = new Set<number>();
    const rH = Array.from({ length: N }, (_, i) => `r${i}`), cH = Array.from({ length: N }, (_, j) => `c${j}`);
    const rec = createTraceRecorder('matrix', nqCode);
    const snap = (hl: Array<{ id: string; role: 'active' | 'sorted' | 'error' }>, msg: string, line: number) => {
      if (rec.count() < 16) rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((r) => [...r]) }, highlights: hl, line, variables: { N, queensPlaced: cols.size }, narration: msg });
    };
    const solve = (r: number): boolean => {
      if (r === N) return true;
      for (let c = 0; c < N; c++) {
        if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
        board[r][c] = 'Q'; cols.add(c); d1.add(r - c); d2.add(r + c);
        snap([{ id: `${r},${c}`, role: 'active' }], `Placed Q at (${r}, ${c}).`, 5);
        if (solve(r + 1)) return true;
        board[r][c] = '·'; cols.delete(c); d1.delete(r - c); d2.delete(r + c);
        snap([{ id: `${r},${c}`, role: 'error' }], `Dead end below (${r}, ${c}) — backtrack!`, 7);
      }
      return false;
    };
    solve(0);
    const qCells = [];
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (board[r][c] === 'Q') qCells.push({ id: `${r},${c}`, role: 'sorted' as const });
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((r) => [...r]) }, highlights: qCells, line: 2,
      variables: { N, solved: true }, narration: `Solved ${N}-Queens! Zero shared rows, columns, or diagonals!`,
      gameStep: { instruction: 'Which constant-time formula uniquely identifies a main diagonal (↘)?', type: 'choose-option', targets: [], options: [{ id: 'diff', label: 'row - col' }, { id: 'prod', label: 'row * col' }], correctOptionId: 'diff', hint: 'Every square along a ↘ diagonal shares the same (row - col).', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #178 Sudoku Solver (real 4×4 backtracking!)
const sudCode = c5(['def solve_sudoku(grid):', '    find empty cell (r, c)', '    for d in 1..4:', '        if valid(r, c, d): grid[r][c] = d', '        if solve_sudoku(grid): return True', '        grid[r][c] = 0  # backtrack'], '// Validate row, col & sub-box before recursing');
const sudoku = buildEngine(
  { catalogNumber: 178, id: 'sudoku-solver', name: 'Sudoku Solver', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(9^k)', average: 'O(9^k)', worst: 'O(9^k)' }, spaceComplexity: 'O(1)', visualType: 'matrix', gameModeTitle: 'Grid Deductor', tags: ['backtracking', 'bitmask', 'csp'], summary: 'Fills empty cells with digits validating row, column, and sub-box constraints and backtracking on dead ends.', pseudocode: ['try digit d valid in row, col, box; recurse; undo on fail'] },
  sudCode, 'bit-math', { numA: 1 },
  (input) => {
    const seed = ((Math.abs(Math.round(input.numA ?? 1)) - 1) % 3 + 3) % 3;
    const puzzles: number[][][] = [
      [[1, 0, 3, 0], [0, 4, 0, 2], [2, 0, 4, 0], [0, 3, 0, 1]],
      [[0, 2, 0, 4], [3, 0, 1, 0], [0, 1, 0, 3], [4, 0, 2, 0]],
      [[1, 2, 0, 0], [0, 0, 1, 2], [2, 0, 0, 3], [0, 3, 2, 0]],
    ];
    const g = puzzles[seed].map((r) => [...r]);
    const rH = ['r0', 'r1', 'r2', 'r3'], cH = ['c0', 'c1', 'c2', 'c3'];
    const mk = () => g.map((r) => r.map((v) => (v === 0 ? '·' : v)));
    const valid = (r: number, c: number, d: number) => {
      for (let i = 0; i < 4; i++) if (g[r][i] === d || g[i][c] === d) return false;
      const br = Math.floor(r / 2) * 2, bc = Math.floor(c / 2) * 2;
      for (let dr = 0; dr < 2; dr++) for (let dc = 0; dc < 2; dc++) if (g[br + dr][bc + dc] === d) return false;
      return true;
    };
    const rec = createTraceRecorder('matrix', sudCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() }, line: 1, variables: { puzzle: `#${seed + 1}`, emptyCells: g.flat().filter((x) => x === 0).length }, narration: `Loaded 4×4 Sudoku puzzle #${seed + 1}.` });
    const solve = (): boolean => {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (g[r][c] !== 0) continue;
          for (let d = 1; d <= 4; d++) {
            if (!valid(r, c, d)) continue;
            g[r][c] = d;
            if (rec.count() < 12) rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() }, highlights: [{ id: `${r},${c}`, role: 'active' }], line: 4, swp: 1, variables: { cell: `(${r},${c})`, placed: d }, narration: `Tried valid digit ${d} at (${r}, ${c}).` });
            if (solve()) return true;
            g[r][c] = 0;
          }
          return false;
        }
      }
      return true;
    };
    solve();
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() }, highlights: g.flatMap((row, r) => row.map((_, c) => ({ id: `${r},${c}`, role: 'sorted' as const }))), line: 5, variables: { solved: true }, narration: 'Sudoku solved cleanly via constraint backtracking!',
      gameStep: { instruction: 'In a 9×9 Sudoku, which formula maps cell (r, c) to its 3×3 sub-box index (0..8)?', type: 'choose-option', targets: [], options: [{ id: 'box', label: '(r // 3) * 3 + (c // 3)' }, { id: 'add', label: 'r + c' }], correctOptionId: 'box', hint: 'Groups rows 0-2, 3-5, 6-8 and cols 0-2, 3-5, 6-8 cleanly.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #179 Rat in a Maze (real DFS backtracking!)
const mazeCode = c5(['def solve_maze(r, c):', '    if (r, c) == (n-1, n-1): return True', '    mark visited (r, c)', '    for dr, dc in [D, R, U, L]:', '        if solve_maze(r+dr, c+dc): return True', '    unmark (r, c)  # backtrack'], '// Mark visited & unmark on backtrack so other paths stay open');
const ratMaze = buildEngine(
  { catalogNumber: 179, id: 'rat-in-a-maze', name: 'Rat in a Maze', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(4^(n²))', average: 'O(4^(n²))', worst: 'O(4^(n²))' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Maze Pathfinder', tags: ['backtracking', 'dfs', 'grid'], summary: 'Explores valid paths from (0,0) to (n-1,n-1) marking visited cells and unmarking them when backtracking from dead ends.', pseudocode: ['mark visited; try D/R/U/L; unmark on backtrack'] },
  mazeCode, 'bit-math', { numA: 1 },
  (input) => {
    const seed = ((Math.abs(Math.round(input.numA ?? 1)) - 1) % 3 + 3) % 3;
    const mazes: number[][][] = [
      [[0, 0, 1, 0], [0, 0, 0, 1], [1, 1, 0, 0], [0, 0, 0, 0]],
      [[0, 1, 0, 0], [0, 0, 0, 1], [0, 1, 0, 0], [0, 0, 0, 0]],
      [[0, 0, 0, 1], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0]],
    ];
    const walls = mazes[seed];
    const vis: boolean[][] = Array.from({ length: 4 }, () => new Array(4).fill(false));
    const rH = ['r0', 'r1', 'r2', 'r3'], cH = ['c0', 'c1', 'c2', 'c3'];
    const mk = () => walls.map((row, r) => row.map((w, c) => (w ? '█' : r === 0 && c === 0 ? 'S' : r === 3 && c === 3 ? 'E' : vis[r][c] ? '●' : '·')));
    const rec = createTraceRecorder('matrix', mazeCode);
    const dfs = (r: number, c: number): boolean => {
      if (r < 0 || c < 0 || r >= 4 || c >= 4 || walls[r][c] || vis[r][c]) return false;
      vis[r][c] = true;
      rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() }, highlights: [{ id: `${r},${c}`, role: r === 3 && c === 3 ? 'sorted' : 'active' }], line: 3, variables: { pos: `(${r}, ${c})` }, narration: r === 3 && c === 3 ? 'Reached exit E at (3, 3)!' : `Stepped into (${r}, ${c}).` });
      if (r === 3 && c === 3) return true;
      for (const [dr, dc] of [[1, 0], [0, 1], [0, -1], [-1, 0]]) {
        if (dfs(r + dr, c + dc)) return true;
      }
      vis[r][c] = false;
      return false;
    };
    dfs(0, 0);
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() }, highlights: vis.flatMap((row, r) => row.flatMap((v, c) => (v ? [{ id: `${r},${c}`, role: 'sorted' as const }] : []))), line: 2, variables: { maze: `#${seed + 1}`, solved: true }, narration: 'Valid exit path locked!',
      gameStep: { instruction: 'Why must Rat in a Maze unmark cell (r, c) when returning from a failed branch?', type: 'choose-option', targets: [], options: [{ id: 'alt', label: 'So other paths can still cross (r, c)' }, { id: 'mem', label: 'To free integer bits' }], correctOptionId: 'alt', hint: 'Other routes might reach the exit through that same cell!', xpReward: 25 },
    });
    return rec.getFrames();
  }
);

// #180 Knight's Tour (complete 25-square Warnsdorff + backtracking on 5×5!)
const ktCode = c5(
  [
    'MOVES = [(2,1),(1,2),(-1,2),(-2,1),(-2,-1),(-1,-2),(1,-2),(2,-1)]',
    '',
    'def knights_tour(board, r, c, step, n):',
    '    if step == n * n:',
    '        return True',
    '    nxt = [(r + dr, c + dc) for dr, dc in MOVES',
    '           if 0 <= r + dr < n and 0 <= c + dc < n and board[r + dr][c + dc] == -1]',
    '    nxt.sort(key=lambda p: sum(0 <= p[0]+dr < n and 0 <= p[1]+dc < n and board[p[0]+dr][p[1]+dc] == -1 for dr, dc in MOVES))',
    '    for nr, nc in nxt:',
    '        board[nr][nc] = step',
    '        if knights_tour(board, nr, nc, step + 1, n): return True',
    '        board[nr][nc] = -1',
    '    return False',
  ],
  '// Warnsdorff rule visits cramped edge squares first'
);
const knightsTour = buildEngine(
  { catalogNumber: 180, id: 'knights-tour', name: "Knight's Tour Problem", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(8^(n²))', average: 'O(8^(n²))', worst: 'O(8^(n²))' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Warnsdorff Jumper', tags: ['backtracking', 'warnsdorff', 'chess'], summary: 'Visits every chessboard square exactly once with L-shaped knight moves—dramatically accelerated by Warnsdorff’s heuristic (pick move with fewest onward exits).', pseudocode: ['move to unvisited knight jump with fewest onward neighbors', 'backtrack if stranded; on 5×5 a full 25-move tour needs (r+c) even'] },
  ktCode, 'bit-math', { numA: 0, numB: 0 },
  (input) => {
    const N = 5;
    const startR = ((Math.round(input.numA ?? 0) % N) + N) % N;
    const startC = ((Math.round(input.numB ?? 0) % N) + N) % N;
    const moves: Array<[number, number]> = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    const inBounds = (y: number, x: number) => y >= 0 && x >= 0 && y < N && x < N;

    const vis: number[][] = Array.from({ length: N }, () => new Array(N).fill(-1));
    const degree = (y: number, x: number) =>
      moves.filter(([dy, dx]) => inBounds(y + dy, x + dx) && vis[y + dy][x + dx] === -1).length;

    const canFinish = (startR + startC) % 2 === 0;
    let solution: Array<[number, number]> = [];
    let bestPath: Array<[number, number]> = [];
    let budget = 25000;
    const curPath: Array<[number, number]> = [[startR, startC]];
    vis[startR][startC] = 1;

    const solve = (r: number, c: number, step: number): boolean => {
      if (curPath.length > bestPath.length) bestPath = curPath.map((p) => [p[0], p[1]]);
      if (step === N * N) {
        solution = curPath.map((p) => [p[0], p[1]]);
        return true;
      }
      if (--budget <= 0) return false;
      const cands = moves
        .map(([dy, dx]) => [r + dy, c + dx] as [number, number])
        .filter(([y, x]) => inBounds(y, x) && vis[y][x] === -1)
        .sort((a, b) => degree(a[0], a[1]) - degree(b[0], b[1]));
      for (const [nr, nc] of cands) {
        vis[nr][nc] = step + 1;
        curPath.push([nr, nc]);
        if (solve(nr, nc, step + 1)) return true;
        curPath.pop();
        vis[nr][nc] = -1;
      }
      return false;
    };

    if (canFinish) solve(startR, startC, 1);
    else {
      // Odd parity on 5×5 cannot visit all 25 squares; run Warnsdorff greedy for best partial tour
      let r = startR, c = startC;
      bestPath = [[r, c]];
      for (let step = 2; step <= N * N; step++) {
        const cands = moves
          .map(([dy, dx]) => [r + dy, c + dx] as [number, number])
          .filter(([y, x]) => inBounds(y, x) && vis[y][x] === -1)
          .sort((a, b) => degree(a[0], a[1]) - degree(b[0], b[1]));
        if (!cands.length) break;
        [r, c] = cands[0];
        vis[r][c] = step;
        bestPath.push([r, c]);
      }
    }

    const path = solution.length === N * N ? solution : bestPath;
    const isComplete = path.length === N * N;
    const board: Array<Array<number | string>> = Array.from({ length: N }, () => new Array(N).fill('·'));
    const rH = Array.from({ length: N }, (_, i) => `r${i}`);
    const cH = Array.from({ length: N }, (_, j) => `c${j}`);
    const rec = createTraceRecorder('matrix', ktCode);

    for (let i = 0; i < path.length; i++) {
      const [r, c] = path[i];
      const step = i + 1;
      board[r][c] = step;
      const isLast = i === path.length - 1;
      const prev = i > 0 ? path[i - 1] : null;
      const hl: Array<{ id: string; role: 'active' | 'sorted' | 'compare' | 'visited' }> = [];
      for (let k = 0; k < i; k++) {
        const [pr, pc] = path[k];
        hl.push({ id: `${pr},${pc}`, role: k === i - 1 ? 'compare' : 'visited' });
      }
      hl.push({ id: `${r},${c}`, role: isLast && isComplete ? 'sorted' : 'active' });

      const deps = prev ? [{ from: prev as [number, number], to: [r, c] as [number, number], label: `#${step}` }] : undefined;
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((row) => [...row]), dependencies: deps },
        highlights: hl,
        line: i === 0 ? 3 : isLast && isComplete ? 5 : 10,
        cmp: moves.filter(([dy, dx]) => inBounds(r + dy, c + dx)).length,
        swp: i > 0 ? 1 : 0,
        variables: {
          start: `(${startR},${startC})`,
          move: `${step}/${N * N}`,
          square: `(${r}, ${c})`,
          status: isLast ? (isComplete ? 'COMPLETE 25/25' : `PARTIAL ${path.length}/25 (odd parity)`) : 'exploring',
        },
        narration: isLast
          ? isComplete
            ? `Complete 5×5 Knight's Tour achieved in 25 moves starting at (${startR}, ${startC})!`
            : `Stopped at ${path.length}/25 squares: starting at (${startR}, ${startC}) has odd parity (r+c=${startR + startC}), so a full 25-move tour on 5×5 is impossible!`
          : i === 0
          ? `Start at (${startR}, ${startC}) [move #1]. Picking Warnsdorff lowest-degree jumps.`
          : `Knight jump #${step}: (${prev![0]},${prev![1]}) → (${r},${c}).`,
        gameStep: isLast
          ? {
              instruction: "Warnsdorff's Heuristic chooses the next knight move that has the:",
              type: 'choose-option',
              targets: [],
              options: [
                { id: 'few', label: 'FEWEST onward valid moves' },
                { id: 'many', label: 'MOST onward valid moves' },
              ],
              correctOptionId: 'few',
              hint: 'Visiting cramped corner/edge squares early prevents stranding them later!',
              xpReward: 35,
            }
          : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #181 M-Coloring (real backtracking M-coloring respecting startNode!)
const mcCode = c5(
  [
    'def m_coloring(graph, m, n):',
    '    color = [0] * n',
    '    def safe(u, c):',
    '        return all(color[v] != c for v in graph[u])',
    '    def dfs(u):',
    '        if u == n: return True',
    '        for c in range(1, m + 1):',
    '            if safe(u, c):',
    '                color[u] = c',
    '                if dfs(u + 1): return True',
    '                color[u] = 0',
    '        return False',
    '    return color if dfs(0) else None',
  ],
  '// Assign valid colors ensuring no adjacent vertices match'
);
const mColoring = buildEngine(
  { catalogNumber: 181, id: 'm-coloring', name: 'M-Coloring Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(m^V)', average: 'O(m^V)', worst: 'O(m^V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Chromatic Painter', tags: ['backtracking', 'csp', 'graph-coloring'], summary: 'Assigns one of M colors to every vertex so no adjacent vertices share a color—backtracking whenever no valid color remains.', pseudocode: ['try color c in 1..M if no neighbor has c; recurse; backtrack'] },
  mcCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const adj = getPresetAdj(preset);
    const startId = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const rawIds = preset.nodes.map((n) => n.id);
    const startIdx = rawIds.indexOf(startId);
    const ids = [...rawIds.slice(startIdx), ...rawIds.slice(0, startIdx)];
    const roleFor = (c?: string): 'swap' | 'active' | 'sorted' | 'compare' =>
      c === 'RED' ? 'swap' : c === 'BLU' ? 'active' : c === 'YLW' ? 'compare' : 'sorted';
    const color: Record<string, string> = {};
    const rec = createTraceRecorder('graph', mcCode);

    const buildHl = (extra?: Array<{ id: string; role: 'error' | 'swap' | 'active' | 'sorted' | 'compare' }>) => {
      const map = new Map<string, 'error' | 'swap' | 'active' | 'sorted' | 'compare'>();
      for (const id of ids) {
        if (color[id]) map.set(id, roleFor(color[id]));
      }
      if (extra) for (const e of extra) map.set(e.id, e.role);
      return Array.from(map.entries()).map(([id, role]) => ({ id, role }));
    };

    const mkGraph = (conflict?: [string, string]) => ({
      nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] })),
      edges: preset.edges.map((e) => {
        const isClash =
          conflict &&
          ((e.from === conflict[0] && e.to === conflict[1]) || (e.from === conflict[1] && e.to === conflict[0]));
        return {
          from: e.from,
          to: e.to,
          active: Boolean(isClash),
          selected: !isClash && Boolean(color[e.from] && color[e.to]),
        };
      }),
      visited: Object.keys(color),
    });

    const runWithPalette = (palette: string[]): boolean => {
      const M = palette.length;
      rec.push({
        graphState: mkGraph(),
        activePointers: { start: startId },
        line: 2,
        variables: { startNode: startId, M, order: ids.join('→') },
        narration: `Trying ${M}-coloring (${palette.join(', ')}) starting from node ${startId}.`,
      });
      const solve = (idx: number): boolean => {
        if (idx === ids.length) return true;
        const u = ids[idx];
        for (const c of palette) {
          const clashEdge = adj[u].find(({ to: v }) => color[v] === c);
          if (clashEdge) {
            if (rec.count() < 24) {
              rec.push({
                graphState: mkGraph([u, clashEdge.to]),
                highlights: buildHl([{ id: u, role: 'error' }]),
                line: 4,
                cmp: 1,
                variables: { vertex: u, tried: c, conflictWith: clashEdge.to, M },
                narration: `Conflict! Cannot paint ${u} ${c} because neighbor ${clashEdge.to} is already ${c}.`,
              });
            }
            continue;
          }
          color[u] = c;
          rec.push({
            graphState: mkGraph(),
            highlights: buildHl(),
            line: 9,
            cmp: adj[u].length,
            swp: 1,
            variables: { vertex: u, color: c, coloredCount: `${Object.keys(color).length}/${ids.length}`, M },
            narration: `Painted ${u} = ${c} (safe with all ${adj[u].length} neighbor(s)).`,
          });
          if (solve(idx + 1)) return true;
          delete color[u];
          rec.push({
            graphState: mkGraph(),
            highlights: buildHl([{ id: u, role: 'error' }]),
            line: 11,
            swp: 1,
            variables: { vertex: u, backtrack: `clear ${c}`, M },
            narration: `Dead end after ${u}=${c} — backtracking!`,
          });
        }
        return false;
      };
      return solve(0);
    };

    const solved3 = runWithPalette(['RED', 'BLU', 'GRN']);
    if (!solved3) {
      for (const k of Object.keys(color)) delete color[k];
      runWithPalette(['RED', 'BLU', 'GRN', 'YLW']);
    }

    const used = new Set(Object.values(color)).size;
    rec.push({
      graphState: mkGraph(),
      highlights: buildHl(),
      line: 6,
      variables: { colorsUsed: used, valid: true, assignment: ids.map((id) => `${id}:${color[id]}`).join(' ') },
      narration: `Valid graph coloring complete using ${used} color(s)! Zero adjacent vertices share a color.`,
      gameStep: {
        instruction: 'The smallest number of colors M needed to color a graph safely is called its:',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'chr', label: 'Chromatic Number χ(G)' },
          { id: 'deg', label: 'Minimum Degree δ(G)' },
        ],
        correctOptionId: 'chr',
        hint: 'Every planar map requires at most χ(G) <= 4 colors!',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #182 Heap's Algorithm (real minimal single-swap permutations up to 4 elems!)
const hpCode = c5(
  [
    'def heaps_permute(a, k, out):',
    '    if k == 1:',
    '        out.append(a[:]); return',
    '    heaps_permute(a, k - 1, out)',
    '    for i in range(k - 1):',
    '        if k % 2 == 0:',
    '            a[i], a[k - 1] = a[k - 1], a[i]',
    '        else:',
    '            a[0], a[k - 1] = a[k - 1], a[0]',
    '        heaps_permute(a, k - 1, out)',
  ],
  '// Generates all n! permutations with exactly 1 swap each'
);
const heapsPerm = buildEngine(
  { catalogNumber: 182, id: 'subsets-permutations-heaps', name: "Subsets, Permutations & Combinations (Heap's Algorithm)", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n!)', average: 'O(n!)', worst: 'O(n!)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Combinatorial Engine', tags: ['backtracking', 'heaps-algo', 'combinatorics'], summary: "Generates all n! permutations with exactly ONE swap per permutation (Heap's Algorithm), plus power-set subsets in O(2^n).", pseudocode: ['generate(k): swap(A[0 or i], A[k-1]) based on parity of k'] },
  hpCode, 'array', { array: [10, 20, 30] },
  (input) => {
    const raw = sanitizeNumberArray(input.array, [10, 20, 30], 3, 12);
    const capped = raw.length > 4;
    const a = raw.slice(0, 4);
    let totalPerms = 1;
    for (let x = 2; x <= a.length; x++) totalPerms *= x;
    const rec = createTraceRecorder('array', hpCode);
    let count = 0;
    let lastSwap: [number, number] | null = null;
    const emittedList: string[] = [];

    const gen = (k: number) => {
      if (k === 1) {
        count++;
        const permStr = `[${a.join(',')}]`;
        emittedList.push(permStr);
        const isLast = count === totalPerms;
        rec.push({
          arrayState: [...a],
          activePointers: lastSwap ? { s1: lastSwap[0], s2: lastSwap[1] } : {},
          highlights: isLast
            ? a.map((_, idx) => ({ id: idx, role: 'sorted' as const }))
            : lastSwap
            ? [
                { id: lastSwap[0], role: 'swap' as const },
                { id: lastSwap[1], role: 'swap' as const },
              ]
            : a.map((_, idx) => ({ id: idx, role: 'active' as const })),
          line: 3,
          swp: lastSwap ? 1 : 0,
          variables: {
            permIndex: `${count}/${totalPerms}`,
            permutation: permStr,
            lastSwap: lastSwap ? `idx ${lastSwap[0]} ↔ ${lastSwap[1]}` : 'initial',
            ...(capped ? { note: `Capped ${raw.length} → 4 elems (${totalPerms} perms)` } : {}),
          },
          narration: lastSwap
            ? `1-swap (${lastSwap[0]}↔${lastSwap[1]}) → Permutation #${count}/${totalPerms}: ${permStr}.`
            : `Initial permutation #1/${totalPerms}: ${permStr}${capped ? ` (capped to 4 of ${raw.length} inputs)` : ''}.`,
          gameStep: isLast
            ? {
                instruction: "How many elements does Heap's Algorithm swap between consecutive permutations?",
                type: 'choose-option',
                targets: [],
                options: [
                  { id: '1', label: 'Exactly 1 swap' },
                  { id: 'n', label: 'Up to n swaps' },
                ],
                correctOptionId: '1',
                hint: 'Optimal minimal-change permutation generation!',
                xpReward: 30,
              }
            : undefined,
        });
        return;
      }
      gen(k - 1);
      for (let i = 0; i < k - 1; i++) {
        const idx = k % 2 === 0 ? i : 0;
        const j = k - 1;
        [a[idx], a[j]] = [a[j], a[idx]];
        lastSwap = [idx, j];
        gen(k - 1);
      }
    };
    gen(a.length);
    return rec.getFrames();
  }
);

export const CAT12_GREEDY_BACKTRACK_ENGINES: AlgorithmEngine[] = [
  activitySelection, fractionalKnapsack, huffman, jobSeq, gasStation, jumpGame,
  nQueens, sudoku, ratMaze, knightsTour, mColoring, heapsPerm,
];
