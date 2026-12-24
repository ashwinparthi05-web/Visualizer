import { AlgorithmEngine, KnapsackPresetKey, MatrixDependency } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Dynamic Programming';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);

export const KNAPSACK_PRESETS: Record<
  KnapsackPresetKey,
  { label: string; capacity: number; items: Array<{ name: string; w: number; v: number }> }
> = {
  standard: {
    label: 'Standard Vault',
    capacity: 6,
    items: [
      { name: 'Map', w: 1, v: 2 },
      { name: 'Watch', w: 2, v: 4 },
      { name: 'Lens', w: 3, v: 7 },
      { name: 'Ruby', w: 4, v: 9 },
    ],
  },
  gems: {
    label: 'Rare Gems',
    capacity: 7,
    items: [
      { name: 'Pearl', w: 2, v: 3 },
      { name: 'Jade', w: 3, v: 5 },
      { name: 'Opal', w: 4, v: 8 },
      { name: 'Crown', w: 5, v: 11 },
    ],
  },
  tight: {
    label: 'Tight Capacity',
    capacity: 5,
    items: [
      { name: 'Coin', w: 1, v: 3 },
      { name: 'Ring', w: 2, v: 5 },
      { name: 'Chalice', w: 3, v: 8 },
      { name: 'Relic', w: 4, v: 9 },
    ],
  },
};

// #151 Fibonacci DP
const fibCode = c5(['def fib(n):', '    dp = [0, 1]', '    for i in range(2, n + 1):', '        dp.append(dp[i-1] + dp[i-2])', '    return dp[n]'], '// Tabulation avoids exponential O(2^n) recomputation');
const fibDp = buildEngine(
  { catalogNumber: 151, id: 'fibonacci-dp', name: 'Fibonacci Sequence (Memoization vs Tabulation)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Memo Builder', tags: ['1d-dp', 'memoization', 'tabulation'], summary: 'Eliminates exponential redundant recursion by caching each Fibonacci subproblem once in O(n) time.', pseudocode: ['dp[0] ← 0; dp[1] ← 1', 'for i from 2 to n: dp[i] ← dp[i-1] + dp[i-2]'] },
  fibCode, 'bit-math', { numA: 7 },
  (input) => {
    const n = Math.max(3, Math.min(10, Math.round(Math.abs(input.numA ?? 7))));
    const dp = [0, 1]; const rec = createTraceRecorder('array', fibCode);
    for (let i = 2; i <= n; i++) {
      dp.push(dp[i - 1] + dp[i - 2]);
      const askNow = i === Math.min(5, n);
      rec.push({
        arrayState: dp, activePointers: { i }, highlights: [{ id: i, role: 'sorted' }, { id: i - 1, role: 'active' }, { id: i - 2, role: 'compare' }], line: 4, ops: 1,
        variables: { n, i, 'dp[i-2]': dp[i - 2], 'dp[i-1]': dp[i - 1], 'dp[i]': dp[i] }, narration: `dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`,
        gameStep: askNow ? { instruction: `Next Fibonacci number dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} is:`, type: 'choose-option', targets: [], options: [{ id: String(dp[i]), label: String(dp[i]) }, { id: String(dp[i] + 1), label: String(dp[i] + 1) }], correctOptionId: String(dp[i]), hint: `${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`, xpReward: 20 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #152 Climbing Stairs
const stairsCode = c5(['def climb(n):', '    dp = [1, 1]', '    for i in range(2, n + 1): dp.append(dp[i-1] + dp[i-2])', '    return dp[n]'], '// Same recurrence as Fibonacci shifted by 1');
const stairs = buildEngine(
  { catalogNumber: 152, id: 'climbing-stairs', name: 'Climbing Stairs', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Step Counter', tags: ['1d-dp', 'fibonacci', 'counting'], summary: 'Counts distinct ways to climb n stairs taking 1 or 2 steps at a time: ways[i] = ways[i-1] + ways[i-2].', pseudocode: ['ways[0]=1; ways[1]=1', 'ways[i] = ways[i-1] + ways[i-2]'] },
  stairsCode, 'bit-math', { numA: 6 },
  (input) => {
    const n = Math.max(3, Math.min(10, Math.round(Math.abs(input.numA ?? 6))));
    const dp = [1, 1]; const rec = createTraceRecorder('array', stairsCode);
    for (let i = 2; i <= n; i++) {
      dp.push(dp[i - 1] + dp[i - 2]);
      const askNow = i === Math.min(4, n);
      rec.push({
        arrayState: dp, activePointers: { i }, highlights: [{ id: i, role: 'sorted' }, { id: i - 1, role: 'active' }], line: 3,
        variables: { n, step: i, ways: dp[i] }, narration: `Step ${i} can be reached in ${dp[i]} distinct ways (${dp[i - 1]} + ${dp[i - 2]}).`,
        gameStep: askNow ? { instruction: `How many ways to reach stair ${i} (taking 1 or 2 steps)?`, type: 'choose-option', targets: [], options: [{ id: String(dp[i]), label: `${dp[i]} ways` }, { id: String(dp[i] - 1), label: `${dp[i] - 1} ways` }], correctOptionId: String(dp[i]), hint: `ways[${i - 1}] (${dp[i - 1]}) + ways[${i - 2}] (${dp[i - 2]}) = ${dp[i]}.`, xpReward: 20 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #153 Coin Change (Min Coins)
const coinMinCode = c5(['def coin_change(coins, amt):', '    dp = [float("inf")] * (amt + 1); dp[0] = 0', '    for a in range(1, amt + 1):', '        for c in coins:', '            if c <= a: dp[a] = min(dp[a], dp[a - c] + 1)', '    return dp[amt]'], '// Unbounded 1D DP minimizing coin count');
const coinChangeMin = buildEngine(
  { catalogNumber: 153, id: 'coin-change-min', name: 'Coin Change (Minimum Coins)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·A)', average: 'O(n·A)', worst: 'O(n·A)' }, spaceComplexity: 'O(A)', visualType: 'array', gameModeTitle: 'Fewest Coins', tags: ['1d-dp', 'unbounded', 'optimization'], summary: 'Computes the minimum coins needed to form amount A by updating dp[a] = min(dp[a], dp[a - coin] + 1) across all denominations.', pseudocode: ['dp[0] ← 0; dp[1..A] ← ∞', 'for a in 1..A, c in coins: dp[a] ← min(dp[a], dp[a-c]+1)'] },
  coinMinCode, 'array-target', { array: [1, 3, 4], target: 6 },
  (input) => {
    const coins = sanitizeNumberArray(input.array, [1, 3, 4], 2, 5).map((c) => Math.max(1, Math.min(10, c)));
    const amt = Math.max(3, Math.min(10, Math.round(Math.abs(input.target ?? 6))));
    const dp = new Array(amt + 1).fill(99); dp[0] = 0;
    const rec = createTraceRecorder('array', coinMinCode);
    for (let a = 1; a <= amt; a++) {
      for (const c of coins) if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;
      rec.push({
        arrayState: dp.map((v) => (v === 99 ? 0 : v)), activePointers: { a }, highlights: [{ id: a, role: dp[a] === 99 ? 'error' : 'sorted' }], line: 5, cmp: coins.length,
        variables: { coins: `[${coins.join(',')}]`, amount: a, minCoins: dp[a] === 99 ? '∞' : dp[a] }, narration: `Min coins for amount ${a} = ${dp[a] === 99 ? 'unreachable' : dp[a]}.`,
        gameStep: a === amt ? { instruction: `Why can a greedy largest-coin choice fail for Coin Change (e.g. coins [1,3,4], target=6)?`, type: 'choose-option', targets: [a], options: [{ id: 'opt', label: 'DP finds 3+3 (2 coins) vs greedy 4+1+1 (3)' }, { id: 'never', label: 'Greedy never fails' }], correctOptionId: 'opt', hint: 'DP checks every denomination subproblem dp[a - c] + 1.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #154 Coin Change (Ways)
const coinWaysCode = c5(['def ways(coins, amt):', '    dp = [1] + [0] * amt', '    for c in coins:', '        for a in range(c, amt + 1): dp[a] += dp[a - c]', '    return dp[amt]'], '// Outer coin loop counts combinations (not permutations)');
const coinChangeWays = buildEngine(
  { catalogNumber: 154, id: 'coin-change-ways', name: 'Coin Change (Number of Ways)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·A)', average: 'O(n·A)', worst: 'O(n·A)' }, spaceComplexity: 'O(A)', visualType: 'array', gameModeTitle: 'Combo Counter', tags: ['1d-dp', 'combinations', 'unbounded'], summary: 'Counts unordered coin combinations summing to amount A by placing the coin loop OUTSIDE the amount loop.', pseudocode: ['dp[0] ← 1', 'for coin in coins:', '  for a from coin to A: dp[a] += dp[a - coin]'] },
  coinWaysCode, 'array-target', { array: [1, 2, 5], target: 5 },
  (input) => {
    const coins = Array.from(new Set(sanitizeNumberArray(input.array, [1, 2, 5], 2, 5).map((c) => Math.max(1, Math.min(10, c)))));
    const amt = Math.max(3, Math.min(10, Math.round(Math.abs(input.target ?? 5))));
    const dp = new Array(amt + 1).fill(0); dp[0] = 1;
    const rec = createTraceRecorder('array', coinWaysCode);
    rec.push({ arrayState: dp, highlights: [{ id: 0, role: 'sorted' }], line: 2, variables: { coins: `[${coins.join(',')}]`, target: amt }, narration: `Base case: dp[0] = 1 (one way to make amount 0).` });
    for (let ci = 0; ci < coins.length; ci++) {
      const c = coins[ci];
      for (let a = c; a <= amt; a++) dp[a] += dp[a - c];
      rec.push({
        arrayState: dp, highlights: dp.map((_, i) => ({ id: i, role: i >= c ? 'sorted' : 'visited' })), line: 4, ops: Math.max(1, amt - c + 1),
        variables: { coin: c, target: amt, waysForTarget: dp[amt], dp: `[${dp.join(', ')}]` }, narration: `Processed coin ${c} → ways(${amt}) = ${dp[amt]}.`,
        gameStep: ci === Math.min(1, coins.length - 1) ? { instruction: 'To count COMBINATIONS (not permutations), which loop goes outside?', type: 'choose-option', targets: [], options: [{ id: 'coin', label: 'Outer: coins, Inner: amount' }, { id: 'amt', label: 'Outer: amount, Inner: coins' }], correctOptionId: 'coin', hint: 'Outer coin loop ensures each denomination is ordered canonically.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #155 0/1 Knapsack
const knapCode = c5(
  [
    'def knapsack_01(wt, val, cap):',
    '    n = len(wt)',
    '    dp = [[0] * (cap + 1) for _ in range(n + 1)]',
    '    for i in range(1, n + 1):',
    '        for w in range(1, cap + 1):',
    '            dp[i][w] = dp[i - 1][w]',
    '            if wt[i - 1] <= w:',
    '                take = val[i - 1] + dp[i - 1][w - wt[i - 1]]',
    '                dp[i][w] = max(dp[i][w], take)',
    '    return dp[n][cap]',
  ],
  '// Classic 2D DP include-or-exclude'
);
const knapsack01 = buildEngine(
  { catalogNumber: 155, id: 'knapsack-01', name: '0/1 Knapsack Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·W)', average: 'O(n·W)', worst: 'O(n·W)' }, spaceComplexity: 'O(n·W)', visualType: 'matrix', gameModeTitle: 'Vault Optimizer', tags: ['2d-dp', 'include-exclude', 'classic'], summary: 'Maximizes value inside capacity W where every item may be taken at most once using include-vs-exclude recurrence.', pseudocode: ['dp[i][w] ← max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])'] },
  knapCode, 'dp-knapsack', { knapsackPreset: 'standard' },
  (input) => {
    const preset = KNAPSACK_PRESETS[input.knapsackPreset ?? 'standard'];
    const { capacity: W, items } = preset;
    const n = items.length;
    const dp: Array<Array<number | null>> = Array.from({ length: n + 1 }, (_, i) =>
      Array.from({ length: W + 1 }, (_, w) => (i === 0 || w === 0 ? 0 : null))
    );
    const rec = createTraceRecorder('matrix', knapCode);
    const rH = ['∅', ...items.map((it) => `${it.name}(${it.w},$${it.v})`)];
    const cH = Array.from({ length: W + 1 }, (_, w) => `${w}kg`);

    const baseHighlights = [
      ...Array.from({ length: W + 1 }, (_, w) => ({ id: `0,${w}`, role: 'visited' as const })),
      ...Array.from({ length: n }, (_, idx) => ({ id: `${idx + 1},0`, role: 'visited' as const })),
    ];
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp },
      highlights: baseHighlights,
      line: 3,
      ops: n + W + 1,
      variables: { items: n, capacity: `${W}kg`, bestSoFar: '$0' },
      narration: `Initialize base cases: 0 items or 0kg capacity always gives $0. Next, evaluate every cell (${n} × ${W} = ${n * W} subproblems).`,
    });

    let g = 0;
    for (let i = 1; i <= n; i++) {
      const it = items[i - 1];
      for (let w = 1; w <= W; w++) {
        const skip = dp[i - 1][w] as number;
        const fits = it.w <= w;
        const prevRem = fits ? (dp[i - 1][w - it.w] as number) : 0;
        const inc = fits ? it.v + prevRem : null;
        const take = fits && (inc as number) > skip;
        const tied = fits && (inc as number) === skip;
        dp[i][w] = take ? (inc as number) : skip;

        const deps: MatrixDependency[] = [
          { from: [i - 1, w], to: [i, w], label: fits ? 'skip' : 'copy' },
        ];
        if (fits) {
          deps.push({ from: [i - 1, w - it.w], to: [i, w], label: `+$${it.v}` });
        }

        const highlights: Array<{ id: string; role: 'sorted' | 'active' | 'visited' | 'compare' }> = [
          { id: `${i - 1},${w}`, role: 'visited' },
          { id: `${i},${w}`, role: take ? 'sorted' : 'active' },
        ];
        if (fits) {
          highlights.push({ id: `${i - 1},${w - it.w}`, role: 'compare' });
        }

        const askNow = fits && !tied && skip > 0 && g < 3;
        if (askNow) g++;

        const narration = !fits
          ? `${it.name} (${it.w}kg) exceeds ${w}kg — cannot fit, copy skip = $${skip}.`
          : tied
          ? `${it.name} @ ${w}kg: skip=$${skip} ties include=$${inc} ($${it.v} + dp[${i - 1}][${w - it.w}]=$${prevRem}) → $${dp[i][w]}.`
          : take
          ? `${it.name} @ ${w}kg: include=$${inc} ($${it.v} + dp[${i - 1}][${w - it.w}]=$${prevRem}) > skip=$${skip} → take $${dp[i][w]}.`
          : `${it.name} @ ${w}kg: skip=$${skip} > include=$${inc} ($${it.v} + dp[${i - 1}][${w - it.w}]=$${prevRem}) → keep $${dp[i][w]}.`;

        rec.push({
          matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: deps },
          highlights,
          line: fits ? 9 : 6,
          cmp: fits ? 1 : 0,
          variables: {
            item: `${it.name} (${it.w}kg,$${it.v})`,
            cap: `${w}kg`,
            skip: `$${skip}`,
            include: fits ? `$${inc}` : '— (too heavy)',
            choice: !fits ? 'copy' : tied ? 'tie (skip)' : take ? 'INCLUDE' : 'SKIP',
          },
          narration,
          gameStep: askNow
            ? {
                instruction: `${it.name} @ ${w}kg: Skip ($${skip}) or Include ($${inc})?`,
                type: 'choose-option',
                targets: [`${i},${w}`],
                options: [
                  { id: 'inc', label: `Include ($${inc})` },
                  { id: 'skip', label: `Skip ($${skip})` },
                ],
                correctOptionId: take ? 'inc' : 'skip',
                hint: `Pick max(skip=$${skip}, $${it.v} + dp[${i - 1}][${w - it.w}]=$${prevRem}).`,
                xpReward: 30,
              }
            : undefined,
        });
      }
    }

    // Backtrack from (n, W) to highlight optimal item combination
    const chosen: Array<{ name: string; w: number; v: number }> = [];
    const pathHighlights: Array<{ id: string; role: 'sorted' | 'active' | 'visited' }> = [
      { id: `${n},${W}`, role: 'active' },
    ];
    let remW = W;
    for (let i = n; i >= 1; i--) {
      if (dp[i][remW] !== dp[i - 1][remW]) {
        const it = items[i - 1];
        chosen.push(it);
        pathHighlights.push({ id: `${i},${remW}`, role: 'sorted' });
        remW -= it.w;
      } else if (i < n || remW !== W) {
        pathHighlights.push({ id: `${i},${remW}`, role: 'visited' });
      }
    }
    chosen.reverse();
    const usedW = chosen.reduce((acc, it) => acc + it.w, 0);
    const maxVal = dp[n][W] as number;

    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp },
      highlights: pathHighlights,
      line: 10,
      variables: {
        maxValue: `$${maxVal}`,
        weightUsed: `${usedW}kg / ${W}kg`,
        selected: chosen.length > 0 ? chosen.map((it) => it.name).join(' + ') : 'none',
      },
      narration: `Done! Maximum vault value is $${maxVal} taking [${chosen.map((it) => `${it.name}(${it.w}kg,$${it.v})`).join(' + ') || 'none'}] (${usedW}kg / ${W}kg).`,
    });

    return rec.getFrames();
  }
);

// #156 Unbounded Knapsack / Rod Cutting
const unbCode = c5(['def rod_cutting(prices, n):', '    dp = [0] * (n + 1)', '    for L in range(1, n + 1):', '        for cut in range(1, L + 1):', '            dp[L] = max(dp[L], prices[cut-1] + dp[L - cut])', '    return dp[n]'], '// Reuse same item/cut length infinitely');
const unboundedKnapsack = buildEngine(
  { catalogNumber: 156, id: 'unbounded-knapsack', name: 'Unbounded Knapsack / Rod Cutting', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·W)', average: 'O(n·W)', worst: 'O(n·W)' }, spaceComplexity: 'O(W)', visualType: 'matrix', gameModeTitle: 'Rod Slicer', tags: ['unbounded', 'rod-cutting', '1d-dp'], summary: 'Allows taking each item/cut length infinitely many times: dp[w] = max(dp[w], val[i] + dp[w - wt[i]]).', pseudocode: ['for w in 1..W: dp[w] = max(dp[w], val[i] + dp[w - wt[i]])'] },
  unbCode, 'array-target', { array: [1, 5, 8, 9], target: 4 },
  (input) => {
    const prices = sanitizeNumberArray(input.array, [1, 5, 8, 9], 3, 6);
    const N = Math.max(3, Math.min(prices.length, Math.min(6, Math.round(Math.abs(input.target ?? 4)))));
    const dp: Array<number | null> = [0, ...new Array(N).fill(null)];
    const cH = Array.from({ length: N + 1 }, (_, i) => `L=${i}`);
    const rec = createTraceRecorder('matrix', unbCode);
    rec.push({ matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [dp] }, highlights: [{ id: '0,0', role: 'sorted' }], line: 2, variables: { prices: `[${prices.slice(0, N).join(',')}]`, rodLen: N }, narration: `Base case: length 0 yields revenue 0.` });
    for (let L = 1; L <= N; L++) {
      let best = 0; let bestCut = 1;
      for (let cut = 1; cut <= L; cut++) {
        const val = prices[cut - 1] + ((dp[L - cut] as number) ?? 0);
        if (val > best) { best = val; bestCut = cut; }
      }
      dp[L] = best;
      rec.push({
        matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [dp], dependencies: [{ from: [0, L - bestCut], to: [0, L], label: `+${prices[bestCut - 1]}` }] },
        highlights: [{ id: `0,${L}`, role: 'sorted' }], line: 5, cmp: L,
        variables: { length: L, bestCut, maxRevenue: best }, narration: `Length ${L}: best cut = ${bestCut} (+$${prices[bestCut - 1]}) → dp[${L}] = ${best}.`,
        gameStep: L === N ? { instruction: 'What differentiates Unbounded Knapsack from 0/1 Knapsack?', type: 'choose-option', targets: [`0,${L}`], options: [{ id: 'inf', label: 'Items can be reused infinitely' }, { id: 'frac', label: 'Items can be split fractionally' }], correctOptionId: 'inf', hint: '0/1 reads row i-1; Unbounded re-reads the current row i.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #157 Subset Sum
const subCode = c5(['def subset_sum(nums, target):', '    dp = [[False]*(target+1) for _ in range(n+1)]', '    for i in range(n+1): dp[i][0] = True', '    for i in range(1, n+1):', '        for s in range(1, target+1):', '            dp[i][s] = dp[i-1][s] or (s >= nums[i-1] and dp[i-1][s-nums[i-1]])'], '// Boolean DP testing whether subset sums exactly to target');
const subsetSum = buildEngine(
  { catalogNumber: 157, id: 'subset-sum', name: 'Subset Sum Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·S)', average: 'O(n·S)', worst: 'O(n·S)' }, spaceComplexity: 'O(S)', visualType: 'matrix', gameModeTitle: 'Target Subset', tags: ['boolean-dp', 'np-complete', 'subset'], summary: 'Determines whether any subset sums exactly to target S via boolean DP: dp[s] = dp[s] || dp[s - x].', pseudocode: ['dp[s] ← dp[s] OR dp[s - x] (reverse s loop for 1D)'] },
  subCode, 'array-target', { array: [2, 3, 5], target: 7 },
  (input) => {
    const nums = sanitizeNumberArray(input.array, [2, 3, 5], 3, 4).map((x) => Math.max(1, Math.min(8, x)));
    const T = Math.max(3, Math.min(8, Math.round(Math.abs(input.target ?? 7))));
    const dp: Array<Array<string | null>> = Array.from({ length: nums.length + 1 }, (_, i) => Array.from({ length: T + 1 }, (_, s) => (s === 0 ? 'T' : i === 0 ? 'F' : null)));
    const rH = ['∅', ...nums.map(String)], cH = Array.from({ length: T + 1 }, (_, s) => String(s));
    const rec = createTraceRecorder('matrix', subCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp }, line: 3, variables: { nums: `[${nums.join(',')}]`, target: T }, narration: `Base case: sum 0 is always reachable (T) using empty subset.` });
    for (let i = 1; i <= nums.length; i++) {
      const x = nums[i - 1];
      let dep: MatrixDependency[] = [];
      for (let s = 1; s <= T; s++) {
        const skip = dp[i - 1][s] === 'T';
        const take = s >= x && dp[i - 1][s - x] === 'T';
        dp[i][s] = skip || take ? 'T' : 'F';
        if (take && !skip) dep = [{ from: [i - 1, s - x], to: [i, s], label: `+${x}` }];
      }
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: dep }, highlights: [{ id: `${i},${T}`, role: dp[i][T] === 'T' ? 'sorted' : 'active' }], line: 6, cmp: T,
        variables: { item: x, targetReachable: dp[i][T] === 'T' }, narration: `Row ${x}: target ${T} reachable = ${dp[i][T]}.`,
        gameStep: i === nums.length ? { instruction: 'In 1D space-optimized Subset Sum, why must inner loop s run backward?', type: 'choose-option', targets: [], options: [{ id: 'once', label: 'Avoid reusing the same element twice' }, { id: 'fast', label: 'Faster CPU cache' }], correctOptionId: 'once', hint: 'Forward loop turns it into Unbounded Subset Sum!', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #158 Partition Equal Subset Sum
const partCode = c5(['def can_partition(nums):', '    total = sum(nums)', '    if total % 2 != 0: return False', '    return subset_sum(nums, total // 2)'], '// Reject odd sums immediately; else Subset Sum for total/2');
const partEqual = buildEngine(
  { catalogNumber: 158, id: 'partition-equal-subset', name: 'Partition Equal Subset Sum', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·S)', average: 'O(n·S)', worst: 'O(n·S)' }, spaceComplexity: 'O(S)', visualType: 'matrix', gameModeTitle: 'Equal Splitter', tags: ['subset-sum', 'parity', 'dp'], summary: 'Checks if an array splits into two equal-sum subsets by rejecting odd total sums and running Subset Sum for total / 2.', pseudocode: ['if sum odd: False; else subsetSum(nums, sum // 2)'] },
  partCode, 'array', { array: [1, 5, 11, 5] },
  (input) => {
    const nums = sanitizeNumberArray(input.array, [1, 5, 11, 5], 3, 5).map((x) => Math.max(1, Math.min(11, x)));
    const total = nums.reduce((a, b) => a + b, 0);
    const half = Math.min(11, Math.floor(total / 2));
    const rec = createTraceRecorder('matrix', partCode);
    const cH = Array.from({ length: half + 1 }, (_, s) => String(s));
    const dp: boolean[] = new Array(half + 1).fill(false); dp[0] = true;
    const rows: Array<Array<string | null>> = [dp.map((b) => (b ? 'T' : 'F'))];
    const rH: string[] = ['init'];
    if (total % 2 === 1) {
      rec.push({ matrixState: { rowHeaders: ['sum'], colHeaders: ['total', 'parity'], cells: [[total, 'ODD → False']] }, highlights: [{ id: '0,1', role: 'error' }], line: 3, variables: { total, canPartition: false }, narration: `Sum = ${total} is ODD! Impossible to split into two equal integer subsets.` });
      rec.push({ matrixState: { rowHeaders: ['sum'], colHeaders: ['total', 'verdict'], cells: [[total, 'False']] }, highlights: [{ id: '0,1', role: 'error' }], line: 3, variables: { total, canPartition: false }, narration: 'Parity check exits in O(n) without building any DP table!' });
      rec.push({
        matrixState: { rowHeaders: ['sum'], colHeaders: ['total', 'verdict'], cells: [[total, 'False']] }, highlights: [{ id: '0,1', role: 'error' }], line: 3, variables: { total }, narration: 'Verify odd-sum shortcut.',
        gameStep: { instruction: 'If total array sum is ODD, can it partition into two equal integer subsets?', type: 'choose-option', targets: [], options: [{ id: 'no', label: 'Impossible (return False immediately)' }, { id: 'yes', label: 'Always possible' }], correctOptionId: 'no', hint: 'Two equal integer halves always sum to an even number.', xpReward: 25 },
      });
      return rec.getFrames();
    }
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: rows.map((r) => [...r]) }, line: 2, variables: { total, targetHalf: half }, narration: `Sum = ${total} is EVEN → run Subset Sum for target = ${half}.` });
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      for (let s = half; s >= x; s--) if (dp[s - x]) dp[s] = true;
      rows.push(dp.map((b) => (b ? 'T' : 'F'))); rH.push(`+${x}`);
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: rows.map((r) => [...r]) }, highlights: [{ id: `${rows.length - 1},${half}`, role: dp[half] ? 'sorted' : 'active' }], line: 4, cmp: half,
        variables: { num: x, targetHalf: half, reachable: dp[half] }, narration: `Processed ${x} → dp[${half}] = ${dp[half] ? 'T (PARTITION FOUND!)' : 'F'}.`,
        gameStep: i === nums.length - 1 ? { instruction: 'If total array sum is ODD, can it partition into two equal integer subsets?', type: 'choose-option', targets: [], options: [{ id: 'no', label: 'Impossible (return False immediately)' }, { id: 'yes', label: 'Always possible' }], correctOptionId: 'no', hint: 'Two equal integer halves always sum to an even number.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #159 LCS
const lcsCode = c5(
  ['def lcs(a, b):', '    m, n = len(a), len(b)', '    dp = [[0]*(n+1) for _ in range(m+1)]', '    for i in range(1, m+1):', '        for j in range(1, n+1):', '            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1', '            else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])', '    return dp[m][n]'],
  '// LCS 2D DP recurrence'
);
const lcsEngine = buildEngine(
  { catalogNumber: 159, id: 'longest-common-subsequence', name: 'Longest Common Subsequence (LCS)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(m·n)', average: 'O(m·n)', worst: 'O(m·n)' }, spaceComplexity: 'O(m·n)', visualType: 'matrix', gameModeTitle: 'DP Matrix Architect', tags: ['2d-dp', 'strings', 'subsequence'], summary: 'Computes longest common subsequence via diagonal +1 on match or max(top, left) on mismatch.', pseudocode: ['match → dp[i-1][j-1] + 1', 'mismatch → max(dp[i-1][j], dp[i][j-1])'] },
  lcsCode, 'dp-lcs', { strA: 'ABCBD', strB: 'BDCAB' },
  (input) => {
    const a = (input.strA ?? 'ABCBD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'ABCBD';
    const b = (input.strB ?? 'BDCAB').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'BDCAB';
    const m = a.length, n = b.length;
    const dp: Array<Array<number | null>> = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 || j === 0 ? 0 : null)));
    const rec = createTraceRecorder('matrix', lcsCode);
    const rH = ['∅', ...a.split('')], cH = ['∅', ...b.split('')]; let g = 0;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const match = a[i - 1] === b[j - 1];
        const diag = dp[i - 1][j - 1] as number, top = dp[i - 1][j] as number, left = dp[i][j - 1] as number;
        dp[i][j] = match ? diag + 1 : Math.max(top, left);
        if (match || (i === m && j === n) || g < 4) {
          const deps: MatrixDependency[] = match ? [{ from: [i - 1, j - 1], to: [i, j], label: '+1' }] : [{ from: [i - 1, j], to: [i, j], label: String(top) }, { from: [i, j - 1], to: [i, j], label: String(left) }];
          rec.push({
            matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: deps }, highlights: [{ id: `${i},${j}`, role: match ? 'sorted' : 'compare' }], line: match ? 6 : 7, cmp: 1,
            variables: { i, j, chars: `${a[i - 1]} vs ${b[j - 1]}`, val: dp[i][j] as number }, narration: match ? `Match '${a[i - 1]}' → diagonal+1 = ${dp[i][j]}.` : `Mismatch → max(${top}, ${left}) = ${dp[i][j]}.`,
            gameStep: g++ < 3 ? { instruction: `Compare '${a[i - 1]}' vs '${b[j - 1]}' (diag=${diag}, top=${top}, left=${left}). Recurrence?`, type: 'choose-option', targets: [`${i},${j}`], options: [{ id: 'd', label: `Diagonal + 1 (${diag + 1})` }, { id: 'm', label: `max(Top, Left) (${Math.max(top, left)})` }], correctOptionId: match ? 'd' : 'm', hint: match ? 'Characters match!' : 'Characters differ.', xpReward: 30 } : undefined,
          });
        }
      }
    }
    return rec.getFrames();
  }
);

// #160 Longest Common Substring
const lcstrCode = c5(['def lc_substring(a, b):', '    dp = [[0]*(n+1) for _ in range(m+1)]', '    for i, j:', '        if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1', '        else: dp[i][j] = 0'], '// Contiguous mismatch resets streak to 0');
const lcSubstring = buildEngine(
  { catalogNumber: 160, id: 'longest-common-substring', name: 'Longest Common Substring', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(m·n)', average: 'O(m·n)', worst: 'O(m·n)' }, spaceComplexity: 'O(m·n)', visualType: 'matrix', gameModeTitle: 'Contiguous Match', tags: ['2d-dp', 'strings', 'contiguous'], summary: 'Requires contiguous matches—so mismatch resets dp[i][j] = 0 instead of taking max(top, left).', pseudocode: ['if match: dp[i][j] = dp[i-1][j-1]+1; else dp[i][j] = 0'] },
  lcstrCode, 'dp-lcs', { strA: 'ABCB', strB: 'XBCY' },
  (input) => {
    const a = (input.strA ?? 'ABCB').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'ABCB';
    const b = (input.strB ?? 'XBCY').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'XBCY';
    const m = a.length, n = b.length;
    const dp: Array<Array<number | null>> = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 || j === 0 ? 0 : null)));
    const rH = ['∅', ...a.split('')], cH = ['∅', ...b.split('')];
    const rec = createTraceRecorder('matrix', lcstrCode);
    let best = 0; let bestCell: [number, number] = [0, 0];
    for (let i = 1; i <= m; i++) {
      let lastDep: MatrixDependency[] = [];
      for (let j = 1; j <= n; j++) {
        if (a[i - 1] === b[j - 1]) {
          dp[i][j] = ((dp[i - 1][j - 1] as number) ?? 0) + 1;
          lastDep = [{ from: [i - 1, j - 1], to: [i, j], label: '+1' }];
          if ((dp[i][j] as number) > best) { best = dp[i][j] as number; bestCell = [i, j]; }
        } else { dp[i][j] = 0; }
      }
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: lastDep }, highlights: [{ id: `${bestCell[0]},${bestCell[1]}`, role: 'sorted' }], line: lastDep.length ? 4 : 5, cmp: n,
        variables: { rowChar: a[i - 1], maxSubstringLen: best }, narration: `Row '${a[i - 1]}': longest contiguous substring so far = ${best}.`,
        gameStep: i === m ? { instruction: 'On a character mismatch, what is dp[i][j] set to in Longest Common SUBSTRING?', type: 'choose-option', targets: [], options: [{ id: '0', label: '0 (reset streak)' }, { id: 'max', label: 'max(top, left)' }], correctOptionId: '0', hint: 'Substrings must be contiguous—any mismatch breaks the run.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #161 Longest Increasing Subsequence (O(n log n) Patience Sorting)
const lisCode = c5(['def lis_length(nums):', '    tails = []', '    for x in nums:', '        i = bisect_left(tails, x)', '        if i == len(tails): tails.append(x)', '        else: tails[i] = x', '    return len(tails)'], '// Patience sorting binary searches tails[] in O(n log n)');
const lisEngine = buildEngine(
  { catalogNumber: 161, id: 'longest-increasing-subsequence', name: 'Longest Increasing Subsequence (LIS - O(n^2) & O(n log n))', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Patience Tails', tags: ['binary-search', 'patience-sort', 'dp'], summary: 'Maintains minimal tail values for every increasing length; each x replaces the first tail >= x via binary search in O(n log n).', pseudocode: ['replace lower_bound(tails, x) with x'] },
  lisCode, 'array', { array: [10, 9, 2, 5, 3, 7, 18, 12] },
  (input) => {
    const nums = sanitizeNumberArray(input.array, [10, 9, 2, 5, 3, 7, 18, 12], 4, 10);
    const tails: number[] = [];
    const rec = createTraceRecorder('array', lisCode);
    for (let idx = 0; idx < nums.length; idx++) {
      const x = nums[idx];
      let lo = 0, hi = tails.length;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (tails[mid] < x) lo = mid + 1; else hi = mid; }
      const appended = lo === tails.length;
      if (appended) tails.push(x); else tails[lo] = x;
      rec.push({
        arrayState: [...tails], activePointers: { tailIdx: lo }, highlights: [{ id: lo, role: appended ? 'sorted' : 'active' }], line: appended ? 5 : 6, cmp: Math.ceil(Math.log2(tails.length + 1)),
        variables: { x, action: appended ? 'append' : `replace tails[${lo}]`, lisLen: tails.length, tails: `[${tails.join(', ')}]` },
        narration: appended ? `${x} extends longest increasing length → ${tails.length}!` : `${x} lowers tails[${lo}] (keeps future extensions easier).`,
        gameStep: idx === nums.length - 1 ? { instruction: 'In O(n log n) Patience Sorting LIS, what does the length of tails[] equal?', type: 'choose-option', targets: [], options: [{ id: 'lis', label: 'Exact LIS length' }, { id: 'n', label: 'Always n' }], correctOptionId: 'lis', hint: 'Values inside tails[] may not be the subsequence itself, but its length is exact!', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #162 Edit Distance (Levenshtein)
const edCode = c5(['def edit_distance(a, b):', '    dp[i][0] = i; dp[0][j] = j', '    for i in 1..m, j in 1..n:', '        if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1]', '        else: dp[i][j] = 1 + min(ins, del, rep)'], '// Minimum insert, delete, or replace edits');
const editDistance = buildEngine(
  { catalogNumber: 162, id: 'edit-distance', name: 'Edit Distance (Levenshtein Distance)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(m·n)', average: 'O(m·n)', worst: 'O(m·n)' }, spaceComplexity: 'O(m·n)', visualType: 'matrix', gameModeTitle: 'Word Transformer', tags: ['2d-dp', 'spell-check', 'strings'], summary: 'Minimum inserts, deletes, and substitutions to turn string A into string B.', pseudocode: ['mismatch → 1 + min(insert, delete, replace)'] },
  edCode, 'dp-lcs', { strA: 'CAT', strB: 'CUT' },
  (input) => {
    const a = (input.strA ?? 'CAT').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'CAT';
    const b = (input.strB ?? 'CUT').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'CUT';
    const m = a.length, n = b.length;
    const dp: Array<Array<number | null>> = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : null)));
    const rH = ['∅', ...a.split('')], cH = ['∅', ...b.split('')];
    const rec = createTraceRecorder('matrix', edCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp }, line: 2, variables: { strA: a, strB: b }, narration: `Initialized Edit Distance base cases for "${a}" → "${b}".` });
    for (let i = 1; i <= m; i++) {
      let deps: MatrixDependency[] = [];
      for (let j = 1; j <= n; j++) {
        const match = a[i - 1] === b[j - 1];
        const diag = dp[i - 1][j - 1] as number, top = dp[i - 1][j] as number, left = dp[i][j - 1] as number;
        dp[i][j] = match ? diag : 1 + Math.min(diag, top, left);
        if (i === j || (i === m && j === n)) deps = [{ from: [i - 1, j - 1], to: [i, j], label: match ? '0' : 'rep' }];
      }
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: deps }, highlights: [{ id: `${i},${n}`, role: 'sorted' }], line: 5, cmp: n,
        variables: { rowChar: a[i - 1], distSoFar: dp[i][n] ?? 0 }, narration: `Row '${a[i - 1]}' complete → prefix distance = ${dp[i][n]}.`,
        gameStep: i === m ? { instruction: `Edit Distance between "${a}" and "${b}" is:`, type: 'choose-option', targets: [`${m},${n}`], options: [{ id: String(dp[m][n]), label: String(dp[m][n]) }, { id: String((dp[m][n] as number) + 2), label: String((dp[m][n] as number) + 2) }], correctOptionId: String(dp[m][n]), hint: `Bottom-right cell dp[${m}][${n}] = ${dp[m][n]}.`, xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #163 Matrix Chain Multiplication
const mcmCode = c5(['def mcm(p):', '    for L in range(2, n + 1):', '        for i in range(n - L + 1):', '            j = i + L - 1', '            dp[i][j] = min_k(dp[i][k] + dp[k+1][j] + p[i]*p[k+1]*p[j+1])'], '// Interval DP ordered by increasing chain length L');
const mcm = buildEngine(
  { catalogNumber: 163, id: 'matrix-chain-multiplication', name: 'Matrix Chain Multiplication', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n³)', average: 'O(n³)', worst: 'O(n³)' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Parenthesis Optimizer', tags: ['interval-dp', 'mcm', 'optimization'], summary: 'Finds the optimal parenthesization minimizing scalar multiplications via interval split point k.', pseudocode: ['dp[i][j] = min_k(dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j])'] },
  mcmCode, 'array', { array: [10, 30, 5, 60] },
  (input) => {
    const raw = sanitizeNumberArray(input.array, [10, 30, 5, 60], 4, 5).map((x) => Math.max(2, Math.min(40, x)));
    const p = raw.length >= 4 ? raw.slice(0, 5) : [10, 30, 5, 60];
    const n = p.length - 1;
    const dp: Array<Array<number | null>> = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : null)));
    const rH = Array.from({ length: n }, (_, i) => `M${i + 1}`);
    const cH = Array.from({ length: n }, (_, j) => `M${j + 1}`);
    const rec = createTraceRecorder('matrix', mcmCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp }, line: 1, variables: { dims: `[${p.join(', ')}]`, matrices: n }, narration: `Base case: single matrices require 0 multiplications.` });
    for (let L = 2; L <= n; L++) {
      for (let i = 0; i <= n - L; i++) {
        const j = i + L - 1;
        let best = Infinity, bestK = i;
        for (let k = i; k < j; k++) {
          const cost = (dp[i][k] as number) + (dp[k + 1][j] as number) + p[i] * p[k + 1] * p[j + 1];
          if (cost < best) { best = cost; bestK = k; }
        }
        dp[i][j] = best;
        rec.push({
          matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: [{ from: [i, bestK], to: [i, j], label: `k=${bestK + 1}` }] },
          highlights: [{ id: `${i},${j}`, role: L === n ? 'sorted' : 'active' }], line: 5, cmp: j - i,
          variables: { chain: `M${i + 1}..M${j + 1}`, splitAfter: `M${bestK + 1}`, minCost: best },
          narration: `Chain M${i + 1}..M${j + 1}: optimal split after M${bestK + 1} → ${best} ops.`,
          gameStep: L === n ? { instruction: 'Matrix Chain Multiplication belongs to which classic DP family?', type: 'choose-option', targets: [`0,${n - 1}`], options: [{ id: 'int', label: 'Interval DP (increasing chain length)' }, { id: 'bit', label: 'Bitmask DP' }], correctOptionId: 'int', hint: 'Shorter matrix chains combine to optimize longer chains.', xpReward: 35 } : undefined,
        });
      }
    }
    return rec.getFrames();
  }
);

// #164 Longest Palindromic Subsequence
const lpsCode = c5(['def lps(s):', '    for L in range(2, n + 1):', '        if s[i] == s[j]: dp[i][j] = 2 + dp[i+1][j-1]', '        else: dp[i][j] = max(dp[i+1][j], dp[i][j-1])'], '// Interval DP matching outer palindrome endpoints');
const lpsEngine = buildEngine(
  { catalogNumber: 164, id: 'longest-palindromic-subsequence', name: 'Longest Palindromic Subsequence', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Mirror Subsequence', tags: ['2d-dp', 'palindrome', 'lcs'], summary: 'Equals LCS(s, reverse(s)) or interval DP: match outer ends s[i]==s[j] → 2 + dp[i+1][j-1].', pseudocode: ['if s[i]==s[j]: 2+dp[i+1][j-1] else max(dp[i+1][j], dp[i][j-1])'] },
  lpsCode, 'dp-lcs', { strA: 'BBBAB', strB: 'BABBB' },
  (input) => {
    const s = (input.strA ?? 'BBBAB').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'BBBAB';
    const n = s.length;
    const dp: Array<Array<number | null>> = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 1 : i > j ? 0 : null)));
    const headers = s.split('').map((c, i) => `${c}(${i})`);
    const rec = createTraceRecorder('matrix', lpsCode);
    rec.push({ matrixState: { rowHeaders: headers, colHeaders: headers, cells: dp }, line: 1, variables: { s, baseDiag: 1 }, narration: `Single characters are palindromes of length 1 along the diagonal.` });
    for (let L = 2; L <= n; L++) {
      let dep: MatrixDependency[] = [];
      for (let i = 0; i <= n - L; i++) {
        const j = i + L - 1;
        if (s[i] === s[j]) {
          dp[i][j] = 2 + ((dp[i + 1][j - 1] as number) ?? 0);
          dep = [{ from: [i + 1, j - 1], to: [i, j], label: '+2' }];
        } else {
          dp[i][j] = Math.max(dp[i + 1][j] as number, dp[i][j - 1] as number);
        }
      }
      rec.push({
        matrixState: { rowHeaders: headers, colHeaders: headers, cells: dp, dependencies: dep }, highlights: [{ id: `0,${n - 1}`, role: L === n ? 'sorted' : 'active' }], line: 3, cmp: n - L + 1,
        variables: { length: L, bestOverall: dp[0][n - 1] ?? '—' }, narration: `Filled all length-${L} substrings${L === n ? ` → LPS("${s}") = ${dp[0][n - 1]}!` : '.'}`,
        gameStep: L === n ? { instruction: 'LPS of string s can always be computed directly using:', type: 'choose-option', targets: [`0,${n - 1}`], options: [{ id: 'rev', label: 'LCS(s, reverse(s))' }, { id: 'bfs', label: 'BFS on graph' }], correctOptionId: 'rev', hint: 'Any palindrome reads identically forward and backward.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #165 Wildcard & Regex Matching
const wildCode = c5(['def wildcard_match(s, p):', '    if p[j-1] == "*": dp[i][j] = dp[i][j-1] or dp[i-1][j]', '    elif p[j-1] in ("?", s[i-1]): dp[i][j] = dp[i-1][j-1]'], '// Star matches empty sequence OR consumes one more char');
const wildcardMatch = buildEngine(
  { catalogNumber: 165, id: 'wildcard-regex-matching', name: 'Wildcard & Regular Expression Matching', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(m·n)', average: 'O(m·n)', worst: 'O(m·n)' }, spaceComplexity: 'O(m·n)', visualType: 'matrix', gameModeTitle: 'Pattern Matcher DP', tags: ['2d-dp', 'regex', 'wildcard'], summary: 'Matches strings against ? / . and * quantifiers using DP where * either consumes zero chars or extends one more matching char.', pseudocode: ['star: dp[i][j] = dp[i][j-1] OR dp[i-1][j]'] },
  wildCode, 'dp-lcs', { strA: 'AAB', strB: 'A*B' },
  (input) => {
    const s = (input.strA ?? 'AAB').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5) || 'AAB';
    const p = (input.strB ?? 'A*B').toUpperCase().replace(/[^A-Z0-9*?]/g, '').slice(0, 5) || 'A*B';
    const m = s.length, n = p.length;
    const dp: boolean[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));
    const shown: Array<Array<string | null>> = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(null));
    dp[0][0] = true; shown[0][0] = 'T';
    for (let j = 1; j <= n; j++) { dp[0][j] = p[j - 1] === '*' && dp[0][j - 1]; shown[0][j] = dp[0][j] ? 'T' : 'F'; }
    for (let i = 1; i <= m; i++) { shown[i][0] = 'F'; }
    const rH = ['∅', ...s.split('')], cH = ['∅', ...p.split('')];
    const rec = createTraceRecorder('matrix', wildCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: shown.map((r) => [...r]) }, line: 1, variables: { text: s, pattern: p }, narration: `Initialized empty-prefix base row for "${s}" vs "${p}".` });
    for (let i = 1; i <= m; i++) {
      let dep: MatrixDependency[] = [];
      for (let j = 1; j <= n; j++) {
        if (p[j - 1] === '*') {
          dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
          dep = [{ from: [i - 1, j], to: [i, j], label: 'eat' }];
        } else if (p[j - 1] === '?' || p[j - 1] === s[i - 1]) {
          dp[i][j] = dp[i - 1][j - 1];
          dep = [{ from: [i - 1, j - 1], to: [i, j], label: 'match' }];
        } else dp[i][j] = false;
        shown[i][j] = dp[i][j] ? 'T' : 'F';
      }
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: shown.map((r) => [...r]), dependencies: dep }, highlights: [{ id: `${i},${n}`, role: dp[i][n] ? 'sorted' : 'compare' }], line: 2, cmp: n,
        variables: { prefix: s.slice(0, i), matchesPattern: dp[i][n] }, narration: `Prefix "${s.slice(0, i)}" matches "${p}" = ${shown[i][n]}.`,
        gameStep: i === m ? { instruction: 'What two choices does a "*" quantifier test in wildcard/regex DP?', type: 'choose-option', targets: [], options: [{ id: '0m', label: 'Match 0 occurrences OR match 1+ occurrences' }, { id: 'rev', label: 'Reverse the pattern' }], correctOptionId: '0m', hint: 'Zero skips the star pattern; 1+ consumes one matching input character.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #166 Egg Dropping Problem (fixed from screenshot! Real DP table + custom eggs/floors!)
const eggCode = c5(['def super_egg_drop(eggs, floors):', '    dp[1][n] = n; dp[k][1] = 1', '    for k in range(2, eggs + 1):', '        for n in range(2, floors + 1):', '            dp[k][n] = 1 + min_x max(dp[k-1][x-1], dp[k][n-x])', '    return dp[eggs][floors]'], '// Minimax worst-case drops over break vs survive');
const eggDropping = buildEngine(
  { catalogNumber: 166, id: 'egg-dropping', name: 'Egg Dropping Problem', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(k·n log n)', average: 'O(k·n log n)', worst: 'O(k·n log n)' }, spaceComplexity: 'O(k·n)', visualType: 'matrix', gameModeTitle: 'Min-Max Floor Test', tags: ['minimax', 'binary-search', 'dp'], summary: 'Minimizes worst-case drops with k eggs and n floors: 1 + min_x max(break: dp[k-1][x-1], survive: dp[k][n-x]).', pseudocode: ['dp[k][n] = 1 + min_x max(dp[k-1][x-1], dp[k][n-x])'] },
  eggCode, 'bit-math', { numA: 2, numB: 5 },
  (input) => {
    const K = Math.max(1, Math.min(3, Math.round(Math.abs(input.numA ?? 2))));
    const N = Math.max(2, Math.min(7, Math.round(Math.abs(input.numB ?? 5))));
    const dp: Array<Array<number | null>> = Array.from({ length: K }, () => new Array(N).fill(null));
    const rH = Array.from({ length: K }, (_, k) => `k=${k + 1}`);
    const cH = Array.from({ length: N }, (_, n) => `n=${n + 1}`);
    const rec = createTraceRecorder('matrix', eggCode);
    for (let n = 0; n < N; n++) dp[0][n] = n + 1;
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp.map((r) => [...r]) }, highlights: Array.from({ length: N }, (_, n) => ({ id: `0,${n}`, role: 'active' })), line: 2, variables: { eggs: K, floors: N, baseRow: 'k=1 needs n drops' }, narration: `Base row k=1: with 1 egg, you must scan linearly (1..${N} drops).` });
    for (let k = 1; k < K; k++) {
      dp[k][0] = 1;
      for (let n = 1; n < N; n++) {
        let best = Infinity; let bestX = 1;
        for (let x = 1; x <= n + 1; x++) {
          const brk = x - 1 === 0 ? 0 : (dp[k - 1][x - 2] as number);
          const surv = n + 1 - x === 0 ? 0 : (dp[k][n - x] as number);
          const worst = 1 + Math.max(brk, surv);
          if (worst < best) { best = worst; bestX = x; }
        }
        dp[k][n] = best;
        const deps: MatrixDependency[] = bestX > 1 ? [{ from: [k - 1, bestX - 2], to: [k, n], label: 'break' }] : [];
        rec.push({
          matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp.map((r) => [...r]), dependencies: deps },
          highlights: [{ id: `${k},${n}`, role: k === K - 1 && n === N - 1 ? 'sorted' : 'active' }], line: 5, cmp: n + 1,
          variables: { eggs: k + 1, floors: n + 1, bestDropFloor: bestX, minWorstDrops: best },
          narration: `k=${k + 1}, n=${n + 1}: best first drop = floor ${bestX} → ${best} worst-case drop(s).`,
          gameStep: k === K - 1 && n === N - 1 ? { instruction: `With k = 1 egg and n = ${N} floors, worst-case drops required is:`, type: 'choose-option', targets: [`${K - 1},${N - 1}`], options: [{ id: 'n', label: `${N} drops (linear scan upward)` }, { id: 'log', label: 'log₂ n drops' }], correctOptionId: 'n', hint: 'Can’t risk breaking the only egg above an untested floor.', xpReward: 35 } : undefined,
        });
      }
    }
    if (K === 1) {
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp.map((r) => [...r]) }, highlights: [{ id: `0,${N - 1}`, role: 'sorted' }], line: 6, variables: { eggs: 1, floors: N, optimal: N }, narration: `With only 1 egg and ${N} floors, optimal worst-case drops = ${N}.`,
        gameStep: { instruction: `With k = 1 egg and n = ${N} floors, worst-case drops required is:`, type: 'choose-option', targets: [`0,${N - 1}`], options: [{ id: 'n', label: `${N} drops (linear scan upward)` }, { id: 'log', label: 'log₂ n drops' }], correctOptionId: 'n', hint: 'Can’t risk breaking the only egg above an untested floor.', xpReward: 35 },
      });
    }
    return rec.getFrames();
  }
);

// #167 Burst Balloons
const bbCode = c5(['def max_coins(nums):', '    vals = [1] + nums + [1]', '    for L in range(2, len(vals)):', '        dp[l][r] = max_k(dp[l][k] + dp[k][r] + vals[l]*vals[k]*vals[r])'], '// Pick LAST balloon k to pop inside (l, r)');
const burstBalloons = buildEngine(
  { catalogNumber: 167, id: 'burst-balloons', name: 'Burst Balloons (Interval DP)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n³)', average: 'O(n³)', worst: 'O(n³)' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Last Balloon Pop', tags: ['interval-dp', 'reverse-thinking', 'hard'], summary: 'Picks which balloon k pops LAST inside (l, r) so left and right subproblems remain completely independent!', pseudocode: ['dp[l][r] = max_k(dp[l][k] + dp[k][r] + nums[l]*nums[k]*nums[r])'] },
  bbCode, 'array', { array: [3, 1, 5, 8] },
  (input) => {
    const raw = sanitizeNumberArray(input.array, [3, 1, 5, 8], 3, 4).slice(0, 4).map((v) => Math.max(1, Math.min(12, v)));
    const vals = [1, ...raw, 1];
    const m = vals.length;
    const dp: Array<Array<number | null>> = Array.from({ length: m }, () => new Array(m).fill(0));
    const rH = vals.map((_, i) => `l=${i}`), cH = vals.map((_, j) => `r=${j}`);
    const rec = createTraceRecorder('matrix', bbCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp.map((r) => [...r]) }, line: 2, variables: { padded: `[${vals.join(', ')}]` }, narration: `Padded boundaries with virtual 1s: [${vals.join(', ')}].` });
    for (let len = 2; len < m; len++) {
      for (let l = 0; l + len < m; l++) {
        const r = l + len;
        let best = 0, bestK = l + 1;
        for (let k = l + 1; k < r; k++) {
          const score = (dp[l][k] as number) + (dp[k][r] as number) + vals[l] * vals[k] * vals[r];
          if (score > best) { best = score; bestK = k; }
        }
        dp[l][r] = best;
        rec.push({
          matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp.map((row) => [...row]), dependencies: [{ from: [l, bestK], to: [l, r], label: `k=${bestK}` }] },
          highlights: [{ id: `${l},${r}`, role: l === 0 && r === m - 1 ? 'sorted' : 'active' }], line: 4, cmp: r - l - 1,
          variables: { interval: `(${l}, ${r})`, lastPopIdx: bestK, coins: best },
          narration: `Interval (${l},${r}): popping index ${bestK} (${vals[bestK]}) LAST yields ${best} coins.`,
          gameStep: l === 0 && r === m - 1 ? { instruction: 'What trick decouples Burst Balloons subproblems cleanly?', type: 'choose-option', targets: [`0,${m - 1}`], options: [{ id: 'last', label: 'Choose which balloon bursts LAST in (l, r)' }, { id: 'first', label: 'Always burst smallest first' }], correctOptionId: 'last', hint: 'Popping k first merges its neighbors, breaking independence.', xpReward: 35 } : undefined,
        });
      }
    }
    return rec.getFrames();
  }
);

// #168 Held-Karp Bitmask TSP
const tspCode = c5(['def held_karp(cost):', '    dp[1][0] = 0', '    for mask in range(1 << n):', '        for j in range(n):', '            dp[mask][j] = min_i(dp[mask^(1<<j)][i] + cost[i][j])'], '// Bitmask DP slashes O(n!) TSP down to O(n²·2^n)');
const heldKarp = buildEngine(
  { catalogNumber: 168, id: 'held-karp-tsp', name: 'Held-Karp (Traveling Salesperson Bitmask DP)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n²·2^n)', average: 'O(n²·2^n)', worst: 'O(n²·2^n)' }, spaceComplexity: 'O(n·2^n)', visualType: 'matrix', gameModeTitle: 'Bitmask Tour', tags: ['bitmask-dp', 'tsp', 'np-hard'], summary: 'Tracks visited city subsets as a bitmask integer, slashing brute-force O(n!) TSP down to O(n²·2^n).', pseudocode: ['dp[mask][j] = min_i(dp[mask ^ (1<<j)][i] + cost[i][j])'] },
  tspCode, 'array', { array: [10, 15, 20, 35, 25, 30] },
  (input) => {
    const w = sanitizeNumberArray(input.array, [10, 15, 20, 35, 25, 30], 3, 6).map((x) => Math.max(1, Math.min(40, x)));
    while (w.length < 3) w.push(15);
    const n = 3; // 3 cities keeps 2^3 = 8 crisp, readable bitmask rows!
    const cost = [[0, w[0], w[1]], [w[0], 0, w[2]], [w[1], w[2], 0]];
    const INF = 999;
    const dp: number[][] = Array.from({ length: 1 << n }, () => new Array(n).fill(INF));
    dp[1][0] = 0;
    const rH = ['001', '011', '101', '111'];
    const masks = [0b001, 0b011, 0b101, 0b111];
    const cH = ['city 0', 'city 1', 'city 2'];
    const fmt = () => masks.map((mk) => dp[mk].map((v) => (v >= INF ? '∞' : v)));
    const rec = createTraceRecorder('matrix', tspCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: fmt() }, highlights: [{ id: '0,0', role: 'sorted' }], line: 2, variables: { startMask: '001 (city 0)', costs: `${w[0]},${w[1]},${w[2]}` }, narration: `Base case: starting at city 0 (mask 001) has cost 0.` });
    for (let mi = 1; mi < masks.length; mi++) {
      const mk = masks[mi];
      for (let j = 1; j < n; j++) {
        if (!(mk & (1 << j))) continue;
        const prev = mk ^ (1 << j);
        for (let i = 0; i < n; i++) {
          if (dp[prev][i] + cost[i][j] < dp[mk][j]) dp[mk][j] = dp[prev][i] + cost[i][j];
        }
      }
      rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: fmt() }, highlights: cH.map((_, j) => ({ id: `${mi},${j}`, role: dp[mk][j] < INF ? 'active' : 'visited' })), line: 5, cmp: n, variables: { mask: rH[mi], states: dp[mk].map((v) => (v >= INF ? '∞' : v)).join(', ') }, narration: `Computed visited subset mask ${rH[mi]}₂.` });
    }
    const tour = Math.min(dp[0b111][1] + cost[1][0], dp[0b111][2] + cost[2][0]);
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: fmt() }, highlights: [{ id: '3,1', role: 'sorted' }, { id: '3,2', role: 'sorted' }], line: 5, variables: { optimalClosedTour: tour }, narration: `Minimum round-trip tour returning to city 0 = ${tour}!`,
      gameStep: { instruction: 'Held-Karp Bitmask DP improves TSP from O(n!) to:', type: 'choose-option', targets: [], options: [{ id: 'hk', label: 'O(n² · 2^n)' }, { id: 'n2', label: 'O(n²)' }], correctOptionId: 'hk', hint: 'Subsets compress permutations sharing the same visited set & endpoint.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #169 House Robber
const robCode = c5(['def rob(nums):', '    dp = [0] * len(nums)', '    dp[0] = nums[0]; dp[1] = max(nums[0], nums[1])', '    for i in range(2, len(nums)):', '        dp[i] = max(dp[i-1], nums[i] + dp[i-2])', '    return dp[-1]'], '// Take current + dp[i-2] OR skip dp[i-1]');
const houseRobber = buildEngine(
  { catalogNumber: 169, id: 'house-robber', name: 'House Robber (Linear, Circular & Tree DP)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'matrix', gameModeTitle: 'Non-Adjacent Loot', tags: ['1d-dp', 'take-skip', 'linear'], summary: 'Maximizes loot without robbing adjacent houses: dp[i] = max(dp[i-1], nums[i] + dp[i-2]).', pseudocode: ['rob, skip = skip + x, max(rob, skip)'] },
  robCode, 'array', { array: [2, 7, 9, 3, 1] },
  (input) => {
    const nums = sanitizeNumberArray(input.array, [2, 7, 9, 3, 1], 3, 8);
    const dp: Array<number | null> = new Array(nums.length).fill(null);
    const cH = nums.map((v, i) => `h${i}:$${v}`);
    const rec = createTraceRecorder('matrix', robCode);
    dp[0] = nums[0];
    rec.push({ matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [dp] }, highlights: [{ id: '0,0', role: 'sorted' }], line: 3, variables: { i: 0, loot: dp[0] }, narration: `Base case h0: rob $${nums[0]}.` });
    dp[1] = Math.max(nums[0], nums[1]);
    rec.push({ matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [dp] }, highlights: [{ id: '0,1', role: 'active' }], line: 3, cmp: 1, variables: { i: 1, loot: dp[1] }, narration: `h1: max(${nums[0]}, ${nums[1]}) = $${dp[1]}.` });
    for (let i = 2; i < nums.length; i++) {
      const skip = dp[i - 1] as number;
      const take = nums[i] + (dp[i - 2] as number);
      dp[i] = Math.max(skip, take);
      const chooseTake = take >= skip;
      rec.push({
        matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [dp], dependencies: [{ from: [0, chooseTake ? i - 2 : i - 1], to: [0, i], label: chooseTake ? `+$${nums[i]}` : 'skip' }] },
        highlights: [{ id: `0,${i}`, role: 'sorted' }], line: 5, cmp: 1,
        variables: { house: i, skip, take, best: dp[i] as number }, narration: `h${i} ($${nums[i]}): skip=${skip} vs take=${take} → $${dp[i]}.`,
        gameStep: i === nums.length - 1 ? { instruction: `Maximum non-adjacent loot for [${nums.join(', ')}] is:`, type: 'choose-option', targets: [`0,${i}`], options: [{ id: String(dp[i]), label: `$${dp[i]}` }, { id: String((dp[i] as number) + 2), label: `$${(dp[i] as number) + 2}` }], correctOptionId: String(dp[i]), hint: `Bottom-up max(skip=${skip}, take=${take}) = $${dp[i]}.`, xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #170 Word Break (every prefix i=1..n, source highlight, final segmentation!)
const wbCode = c5(
  [
    'def word_break(s, word_dict):',
    '    words = set(word_dict)',
    '    n = len(s)',
    '    dp = [False] * (n + 1)',
    '    dp[0] = True',
    '    for i in range(1, n + 1):',
    '        for j in range(i):',
    '            if dp[j] and s[j:i] in words:',
    '                dp[i] = True',
    '                break',
    '    return dp[n]',
  ],
  '// Prefix i splits iff some dp[j] is True and s[j:i] is in dictionary'
);
const wordBreak = buildEngine(
  { catalogNumber: 170, id: 'word-break', name: 'Word Break Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, spaceComplexity: 'O(n)', visualType: 'matrix', gameModeTitle: 'Dictionary Segmenter', tags: ['1d-dp', 'strings', 'hash-set'], summary: 'Checks if string s splits into dictionary words: dp[i] = true iff some dp[j] is true AND s[j..i] is in dict.', pseudocode: ['dp[i] = any(dp[j] and s[j:i] in wordSet)'] },
  wbCode, 'string-match', { text: 'LEETCODE', pattern: 'LEET' },
  (input) => {
    const s = (input.text ?? 'LEETCODE').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10) || 'LEETCODE';
    const w = (input.pattern ?? 'LEET').toUpperCase().replace(/[^A-Z]/g, '');
    const dict = new Set(['LEET', 'CODE', 'ALGO', 'QUEST', 'CAT', 'DOG', 'SAND', 'AND']);
    if (w) dict.add(w);
    const dictList = Array.from(dict);
    const n = s.length;
    const dp: boolean[] = new Array(n + 1).fill(false);
    const parent: number[] = new Array(n + 1).fill(-1);
    dp[0] = true;
    const shown: Array<string | null> = ['T', ...new Array(n).fill(null)];
    const cH = ['""', ...s.split('')];
    const rec = createTraceRecorder('matrix', wbCode);

    rec.push({
      matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [shown] },
      highlights: [{ id: '0,0', role: 'sorted' }],
      line: 5,
      variables: { text: s, dict: dictList.join(', ') },
      narration: `Base case: dp[0] = T (empty prefix is valid). Dictionary: {${dictList.join(', ')}}.`,
    });

    for (let i = 1; i <= n; i++) {
      let matchedWord = '';
      let matchJ = -1;
      for (let j = 0; j < i; j++) {
        const sub = s.slice(j, i);
        if (dp[j] && dict.has(sub)) {
          dp[i] = true;
          matchedWord = sub;
          matchJ = j;
          parent[i] = j;
          break;
        }
      }
      shown[i] = dp[i] ? 'T' : 'F';
      const deps: MatrixDependency[] = matchJ >= 0 ? [{ from: [0, matchJ], to: [0, i], label: matchedWord }] : [];
      const hl: Array<{ id: string; role: 'sorted' | 'compare' | 'visited' | 'active' }> = [];
      for (let k = 0; k < i; k++) {
        if (dp[k]) hl.push({ id: `0,${k}`, role: k === matchJ ? 'compare' : 'visited' });
      }
      hl.push({ id: `0,${i}`, role: dp[i] ? 'sorted' : 'active' });

      rec.push({
        matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [shown], dependencies: deps },
        highlights: hl,
        line: dp[i] ? 9 : 8,
        cmp: i,
        variables: {
          prefix: s.slice(0, i),
          i,
          valid: dp[i],
          wordMatched: matchedWord || 'none',
        },
        narration: dp[i]
          ? `dp[${matchJ}]=T & "${matchedWord}" ∈ dict → dp[${i}] = T!`
          : `Checked all splits of "${s.slice(0, i)}" — no valid dictionary word ends at ${i} → F.`,
      });
    }

    // Reconstruct segmentation if dp[n] is true
    const segments: string[] = [];
    const finalDeps: MatrixDependency[] = [];
    const finalHl: Array<{ id: string; role: 'sorted' | 'error' }> = [];
    if (dp[n]) {
      let cur = n;
      while (cur > 0 && parent[cur] >= 0) {
        const prev = parent[cur];
        segments.push(s.slice(prev, cur));
        finalDeps.push({ from: [0, prev], to: [0, cur], label: s.slice(prev, cur) });
        finalHl.push({ id: `0,${cur}`, role: 'sorted' });
        cur = prev;
      }
      finalHl.push({ id: '0,0', role: 'sorted' });
      segments.reverse();
    } else {
      finalHl.push({ id: `0,${n}`, role: 'error' });
    }

    rec.push({
      matrixState: { rowHeaders: ['dp'], colHeaders: cH, cells: [shown], dependencies: finalDeps },
      highlights: finalHl,
      line: 11,
      variables: {
        canBreak: dp[n],
        segmentation: dp[n] ? segments.join(' + ') : 'IMPOSSIBLE',
      },
      narration: dp[n]
        ? `Breakable! Valid segmentation: ${segments.join(' + ')}.`
        : `"${s}" cannot be segmented using the current dictionary (dp[${n}] = F).`,
      gameStep: {
        instruction: 'What is the base case dp[0] in Word Break DP?',
        type: 'choose-option',
        targets: ['0,0'],
        options: [
          { id: 't', label: 'True (empty prefix is valid)' },
          { id: 'f', label: 'False' },
        ],
        correctOptionId: 't',
        hint: 'Empty prefix seeds the first dictionary word match.',
        xpReward: 25,
      },
    });
    return rec.getFrames();
  }
);

export const CAT11_DP_ENGINES: AlgorithmEngine[] = [
  fibDp, stairs, coinChangeMin, coinChangeWays, knapsack01,
  unboundedKnapsack, subsetSum, partEqual,
  lcsEngine,
  lcSubstring, lisEngine, editDistance, mcm, lpsEngine,
  wildcardMatch, eggDropping, burstBalloons, heldKarp, houseRobber, wordBreak,
];
