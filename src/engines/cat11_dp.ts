import { AlgorithmEngine, KnapsackPresetKey, MatrixDependency } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'Dynamic Programming';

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
const fibCode = makeCodeMap(['def fib(n):', '    dp = [0, 1]', '    for i in range(2, n + 1):', '        dp.append(dp[i-1] + dp[i-2])', '    return dp[n]'], ['// Tabulation avoids exponential O(2^n) recomputation'], ['// DP Fibonacci'], ['// DP Fibonacci'], ['// DP Fibonacci']);
const fibDp = buildEngine(
  { catalogNumber: 151, id: 'fibonacci-dp', name: 'Fibonacci Sequence (Memoization vs Tabulation)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Memo Builder', tags: ['1d-dp', 'memoization', 'tabulation'], summary: 'Eliminates exponential redundant recursion by caching each Fibonacci subproblem once in O(n) time.', pseudocode: ['dp[0] ← 0; dp[1] ← 1', 'for i from 2 to n: dp[i] ← dp[i-1] + dp[i-2]'] },
  fibCode, 'array', { array: [0, 1] },
  () => {
    const dp = [0, 1]; const rec = createTraceRecorder('array', fibCode);
    for (let i = 2; i <= 7; i++) {
      dp.push(dp[i - 1] + dp[i - 2]);
      rec.push({
        arrayState: dp, activePointers: { i }, highlights: [{ id: i, role: 'sorted' }, { id: i - 1, role: 'active' }, { id: i - 2, role: 'compare' }], line: 4, ops: 1,
        variables: { i, 'dp[i-2]': dp[i - 2], 'dp[i-1]': dp[i - 1], 'dp[i]': dp[i] }, narration: `dp[${i}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`,
        gameStep: i === 5 ? { instruction: `Next Fibonacci number after 2 and 3 (dp[5]) is:`, type: 'choose-option', targets: [], options: [{ id: '5', label: '5' }, { id: '6', label: '6' }], correctOptionId: '5', hint: '2 + 3 = 5.', xpReward: 20 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #152 Climbing Stairs
const stairs = buildEngine(
  { catalogNumber: 152, id: 'climbing-stairs', name: 'Climbing Stairs', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Step Counter', tags: ['1d-dp', 'fibonacci', 'counting'], summary: 'Counts distinct ways to climb n stairs taking 1 or 2 steps at a time: ways[i] = ways[i-1] + ways[i-2].', pseudocode: ['ways[0]=1; ways[1]=1', 'ways[i] = ways[i-1] + ways[i-2]'] },
  makeCodeMap(['def climb(n):', '    a, b = 1, 1', '    for _ in range(n - 1): a, b = b, a + b', '    return b'], ['// Same recurrence as Fibonacci shifted by 1'], ['// Climbing stairs'], ['// Climbing stairs'], ['// Climbing stairs']),
  'array', { array: [1, 1] },
  () => {
    const dp = [1, 1, 2, 3, 5, 8, 13]; const rec = createTraceRecorder('array', makeCodeMap(['def climb(n):', '    dp[i] = dp[i-1] + dp[i-2]'], ['fn climb() {}'], ['int climb() {}'], ['int Climb() {}'], ['int climb() {}']));
    for (let i = 2; i < dp.length; i++) {
      rec.push({
        arrayState: dp.slice(0, i + 1), highlights: [{ id: i, role: 'sorted' }], line: 2, variables: { step: i, ways: dp[i] }, narration: `Step ${i} can be reached in ${dp[i]} distinct ways.`,
        gameStep: i === 4 ? { instruction: 'How many ways to reach stair 4 (taking 1 or 2 steps)?', type: 'choose-option', targets: [], options: [{ id: '5', label: '5 ways' }, { id: '4', label: '4 ways' }], correctOptionId: '5', hint: 'ways[3] (3) + ways[2] (2) = 5.', xpReward: 20 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #153 Coin Change (Min Coins)
const coinMinCode = makeCodeMap(['def coin_change(coins, amt):', '    dp = [float("inf")] * (amt + 1); dp[0] = 0', '    for a in range(1, amt + 1):', '        for c in coins:', '            if c <= a: dp[a] = min(dp[a], dp[a - c] + 1)', '    return dp[amt]'], ['// Unbounded 1D DP minimizing coin count'], ['// Coin Change Min'], ['// Coin Change Min'], ['// Coin Change Min']);
const coinChangeMin = buildEngine(
  { catalogNumber: 153, id: 'coin-change-min', name: 'Coin Change (Minimum Coins)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·A)', average: 'O(n·A)', worst: 'O(n·A)' }, spaceComplexity: 'O(A)', visualType: 'array', gameModeTitle: 'Fewest Coins', tags: ['1d-dp', 'unbounded', 'optimization'], summary: 'Computes the minimum coins needed to form amount A by updating dp[a] = min(dp[a], dp[a - coin] + 1) across all denominations.', pseudocode: ['dp[0] ← 0; dp[1..A] ← ∞', 'for a in 1..A, c in coins: dp[a] ← min(dp[a], dp[a-c]+1)'] },
  coinMinCode, 'array', { array: [1, 3, 4] },
  () => {
    const coins = [1, 3, 4], amt = 6; const dp = new Array(amt + 1).fill(99); dp[0] = 0;
    const rec = createTraceRecorder('array', coinMinCode);
    for (let a = 1; a <= amt; a++) {
      for (const c of coins) if (c <= a && dp[a - c] + 1 < dp[a]) dp[a] = dp[a - c] + 1;
      rec.push({
        arrayState: dp, activePointers: { a }, highlights: [{ id: a, role: 'sorted' }], line: 5, cmp: coins.length,
        variables: { coins: '[1,3,4]', amount: a, minCoins: dp[a] }, narration: `Min coins for amount ${a} = ${dp[a]}.`,
        gameStep: a === 6 ? { instruction: 'With coins [1, 3, 4] and amount 6, greedy picks (4+1+1=3 coins). Optimal DP gives:', type: 'choose-option', targets: [6], options: [{ id: '2', label: '2 coins (3 + 3)' }, { id: '3', label: '3 coins (4 + 1 + 1)' }], correctOptionId: '2', hint: 'Greedy fails here — DP finds 3 + 3 = 6!', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #154 Coin Change (Ways)
const coinWays = buildEngine(
  { catalogNumber: 154, id: 'coin-change-ways', name: 'Coin Change (Number of Ways)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·A)', average: 'O(n·A)', worst: 'O(n·A)' }, spaceComplexity: 'O(A)', visualType: 'array', gameModeTitle: 'Combo Counter', tags: ['1d-dp', 'combinations', 'unbounded'], summary: 'Counts unordered coin combinations summing to amount A by placing the coin loop OUTSIDE the amount loop.', pseudocode: ['dp[0] ← 1', 'for coin in coins:', '  for a from coin to A: dp[a] += dp[a - coin]'] },
  makeCodeMap(['def ways(coins, amt):', '    dp = [1] + [0] * amt', '    for c in coins:', '        for a in range(c, amt + 1): dp[a] += dp[a - c]', '    return dp[amt]'], ['// Outer coin loop counts combinations (not permutations)'], ['// Coin change ways'], ['// Coin change ways'], ['// Coin change ways']),
  'array', { array: [1, 2, 5] },
  () => {
    const coins = [1, 2, 5], amt = 5, dp = [1, 0, 0, 0, 0, 0];
    const rec = createTraceRecorder('array', makeCodeMap(['def ways(coins, amt):', '    for c in coins:', '        for a in range(c, amt+1): dp[a] += dp[a-c]'], ['fn ways() {}'], ['int ways() {}'], ['int Ways() {}'], ['int ways() {}']));
    for (const c of coins) {
      for (let a = c; a <= amt; a++) dp[a] += dp[a - c];
      rec.push({
        arrayState: dp, highlights: dp.map((_, i) => ({ id: i, role: 'sorted' })), line: 3, ops: amt - c + 1,
        variables: { coin: c, dp: `[${dp.join(', ')}]` }, narration: `Processed coin ${c} → ways(5) = ${dp[5]}.`,
        gameStep: c === 2 ? { instruction: 'To count COMBINATIONS (not permutations), which loop goes outside?', type: 'choose-option', targets: [], options: [{ id: 'coin', label: 'Outer: coins, Inner: amount' }, { id: 'amt', label: 'Outer: amount, Inner: coins' }], correctOptionId: 'coin', hint: 'Outer coin loop ensures each denomination is ordered canonically.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #155 0/1 Knapsack
const knapCode = makeCodeMap(
  ['def knapsack(wt, val, W):', '    dp = [[0]*(W+1) for _ in range(len(wt)+1)]', '    for i in range(1, len(wt)+1):', '        for w in range(1, W+1):', '            dp[i][w] = dp[i-1][w]', '            if wt[i-1] <= w:', '                dp[i][w] = max(dp[i][w], val[i-1] + dp[i-1][w-wt[i-1]])', '    return dp[-1][-1]'],
  ['// Classic 2D DP include-or-exclude'], ['// 0/1 Knapsack'], ['// 0/1 Knapsack'], ['// 0/1 Knapsack']
);
const knapsack01 = buildEngine(
  { catalogNumber: 155, id: 'knapsack-01', name: '0/1 Knapsack Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n·W)', average: 'O(n·W)', worst: 'O(n·W)' }, spaceComplexity: 'O(n·W)', visualType: 'matrix', gameModeTitle: 'Vault Optimizer', tags: ['2d-dp', 'include-exclude', 'classic'], summary: 'Maximizes value inside capacity W where every item may be taken at most once using include-vs-exclude recurrence.', pseudocode: ['dp[i][w] ← max(dp[i-1][w], val[i] + dp[i-1][w - wt[i]])'] },
  knapCode, 'dp-knapsack', { knapsackPreset: 'standard' },
  (input) => {
    const preset = KNAPSACK_PRESETS[input.knapsackPreset ?? 'standard'];
    const { capacity: W, items } = preset; const n = items.length;
    const dp: Array<Array<number | null>> = Array.from({ length: n + 1 }, (_, i) => Array.from({ length: W + 1 }, (_, w) => (i === 0 || w === 0 ? 0 : null)));
    const rec = createTraceRecorder('matrix', knapCode);
    const rH = ['∅', ...items.map((it) => `${it.name}(${it.w},$${it.v})`)];
    const cH = Array.from({ length: W + 1 }, (_, w) => `${w}kg`);
    let g = 0;
    for (let i = 1; i <= n; i++) {
      const it = items[i - 1];
      for (let w = 1; w <= W; w++) {
        const skip = dp[i - 1][w] as number;
        const fits = it.w <= w;
        const inc = fits ? it.v + (dp[i - 1][w - it.w] as number) : -1;
        const take = fits && inc > skip;
        dp[i][w] = take ? inc : skip;
        const deps: MatrixDependency[] = [{ from: [i - 1, w], to: [i, w], label: 'skip' }];
        if (fits) deps.push({ from: [i - 1, w - it.w], to: [i, w], label: `+$${it.v}` });
        if (fits && (g < 4 || (i === n && w === W))) {
          rec.push({
            matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: deps }, highlights: [{ id: `${i},${w}`, role: take ? 'sorted' : 'active' }], line: 7, cmp: 1,
            variables: { item: it.name, cap: w, skip, include: inc }, narration: `${it.name} @ ${w}kg: skip=${skip} vs include=${inc} → ${dp[i][w]}.`,
            gameStep: g++ < 3 ? { instruction: `${it.name} @ ${w}kg: Skip ($${skip}) or Include ($${inc})?`, type: 'choose-option', targets: [`${i},${w}`], options: [{ id: 'inc', label: `Include ($${inc})` }, { id: 'skip', label: `Skip ($${skip})` }], correctOptionId: take ? 'inc' : 'skip', hint: `Pick max(${skip}, ${inc}).`, xpReward: 30 } : undefined,
          });
        }
      }
    }
    return rec.getFrames();
  }
);

// #159 Longest Common Subsequence (Full interactive!)
const lcsCode = makeCodeMap(
  ['def lcs(a, b):', '    m, n = len(a), len(b)', '    dp = [[0]*(n+1) for _ in range(m+1)]', '    for i in range(1, m+1):', '        for j in range(1, n+1):', '            if a[i-1] == b[j-1]: dp[i][j] = dp[i-1][j-1] + 1', '            else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])', '    return dp[m][n]'],
  ['// LCS 2D DP recurrence'], ['// LCS 2D DP'], ['// LCS 2D DP'], ['// LCS 2D DP']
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
        if (match || (i === m && j === n) || g < 2) {
          const deps: MatrixDependency[] = match ? [{ from: [i - 1, j - 1], to: [i, j], label: '+1' }] : [{ from: [i - 1, j], to: [i, j], label: String(top) }, { from: [i, j - 1], to: [i, j], label: String(left) }];
          rec.push({
            matrixState: { rowHeaders: rH, colHeaders: cH, cells: dp, dependencies: deps }, highlights: [{ id: `${i},${j}`, role: match ? 'sorted' : 'compare' }], line: match ? 6 : 7, cmp: 1,
            variables: { i, j, chars: `${a[i - 1]} vs ${b[j - 1]}`, val: dp[i][j] as number }, narration: match ? `Match '${a[i - 1]}' → diagonal+1 = ${dp[i][j]}.` : `Mismatch → max(${top}, ${left}) = ${dp[i][j]}.`,
            gameStep: g++ < 4 ? { instruction: `Compare '${a[i - 1]}' vs '${b[j - 1]}' (diag=${diag}, top=${top}, left=${left}). Recurrence?`, type: 'choose-option', targets: [`${i},${j}`], options: [{ id: 'd', label: `Diagonal + 1 (${diag + 1})` }, { id: 'm', label: `max(Top, Left) (${Math.max(top, left)})` }], correctOptionId: match ? 'd' : 'm', hint: match ? 'Characters match!' : 'Characters differ.', xpReward: 30 } : undefined,
          });
        }
      }
    }
    return rec.getFrames();
  }
);

function makeDpConcept(
  num: number, id: string, name: string, diff: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert',
  time: string, space: string, gameTitle: string, tags: string[], summary: string, rule: string,
  rowHeaders: string[], colHeaders: string[], cells: Array<Array<number | string | null>>,
  deps: MatrixDependency[], qPrompt: string, options: Array<{ id: string; label: string }>, correct: string, hint: string
): AlgorithmEngine {
  const code = makeCodeMap([`def ${id.replace(/-/g, '_')}(input):`, `    # ${rule}`, '    # fill DP table from base cases', '    return dp[-1][-1]'], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`]);
  return buildEngine(
    { catalogNumber: num, id, name, category: CAT, difficulty: diff, timeComplexity: { best: time, average: time, worst: time }, spaceComplexity: space, visualType: 'matrix', gameModeTitle: gameTitle, tags, summary, pseudocode: [rule] },
    code, 'array', { array: [1, 2, 3, 4] },
    () => {
      const rec = createTraceRecorder('matrix', code);
      rec.push({ matrixState: { rowHeaders, colHeaders, cells, dependencies: deps }, highlights: [{ id: `${cells.length - 1},${cells[0].length - 1}`, role: 'sorted' }], line: 2, variables: { recurrence: rule }, narration: `${name}: ${rule}` });
      rec.push({
        matrixState: { rowHeaders, colHeaders, cells, dependencies: deps }, highlights: [{ id: `${cells.length - 1},${cells[0].length - 1}`, role: 'active' }], line: 4, cmp: 2,
        variables: { optimal: cells[cells.length - 1][cells[0].length - 1] ?? '—' }, narration: `Optimal subproblem transition locked.`,
        gameStep: { instruction: qPrompt, type: 'choose-option', targets: [], options, correctOptionId: correct, hint, xpReward: 35 },
      });
      return rec.getFrames();
    }
  );
}

const cat11Rest: AlgorithmEngine[] = [
  makeDpConcept(156, 'unbounded-knapsack', 'Unbounded Knapsack / Rod Cutting', 'Intermediate', 'O(n·W)', 'O(W)', 'Rod Slicer', ['unbounded', 'rod-cutting', '1d-dp'], 'Allows taking each item/cut length infinitely many times: dp[w] = max(dp[w], val[i] + dp[w - wt[i]]).', 'for w in 1..W: dp[w] = max(dp[w], val[i] + dp[w - wt[i]])', ['len'], ['0', '1', '2', '3', '4'], [[0, 1, 5, 8, 10]], [{ from: [0, 2], to: [0, 4], label: '+5' }], 'What differentiates Unbounded Knapsack from 0/1 Knapsack?', [{ id: 'inf', label: 'Items can be reused infinitely' }, { id: 'frac', label: 'Items can be split fractionally' }], 'inf', '0/1 reads row i-1; Unbounded re-reads the current row i.'),
  makeDpConcept(157, 'subset-sum', 'Subset Sum Problem', 'Intermediate', 'O(n·S)', 'O(S)', 'Target Subset', ['boolean-dp', 'np-complete', 'subset'], 'Determines whether any subset sums exactly to target S via boolean DP: dp[s] = dp[s] || dp[s - x].', 'dp[s] ← dp[s] OR dp[s - x] (reverse s loop for 1D)', ['nums'], ['0', '1', '2', '3', '4', '5'], [['T', 'F', 'T', 'T', 'F', 'T']], [{ from: [0, 2], to: [0, 5], label: '+3' }], 'In 1D space-optimized Subset Sum, why must inner loop s run backward?', [{ id: 'once', label: 'Avoid reusing the same element twice' }, { id: 'fast', label: 'Faster CPU cache' }], 'once', 'Forward loop turns it into Unbounded Subset Sum!'),
  makeDpConcept(158, 'partition-equal-subset', 'Partition Equal Subset Sum', 'Intermediate', 'O(n·S)', 'O(S)', 'Equal Splitter', ['subset-sum', 'parity', 'dp'], 'Checks if an array splits into two equal-sum subsets by rejecting odd total sums and running Subset Sum for total / 2.', 'if sum odd: False; else subsetSum(nums, sum // 2)', ['sum/2'], ['0', '2', '4', '5', '6'], [['T', 'T', 'T', 'F', 'T']], [], 'If total array sum is ODD, can it partition into two equal integer subsets?', [{ id: 'no', label: 'Impossible (return False immediately)' }, { id: 'yes', label: 'Always possible' }], 'no', 'Two equal integer halves always sum to an even number.'),
  makeDpConcept(160, 'longest-common-substring', 'Longest Common Substring', 'Intermediate', 'O(m·n)', 'O(m·n)', 'Contiguous Match', ['2d-dp', 'strings', 'contiguous'], 'Requires contiguous matches—so mismatch resets dp[i][j] = 0 instead of taking max(top, left).', 'if match: dp[i][j] = dp[i-1][j-1]+1; else dp[i][j] = 0', ['∅', 'A', 'B', 'C'], ['∅', 'X', 'B', 'C'], [[0, 0, 0, 0], [0, 0, 0, 0], [0, 0, 1, 0], [0, 0, 0, 2]], [{ from: [2, 2], to: [3, 3], label: '+1' }], 'On a character mismatch, what is dp[i][j] set to in Longest Common SUBSTRING?', [{ id: '0', label: '0 (reset streak)' }, { id: 'max', label: 'max(top, left)' }], '0', 'Substrings must be contiguous—any mismatch breaks the run.'),
  makeDpConcept(161, 'longest-increasing-subsequence', 'Longest Increasing Subsequence (LIS - O(n^2) & O(n log n))', 'Intermediate', 'O(n log n)', 'O(n)', 'Patience Tails', ['binary-search', 'patience-sort', 'dp'], 'Maintains minimal tail values for every increasing length; each x replaces the first tail >= x via binary search in O(n log n).', 'replace lower_bound(tails, x) with x', ['len'], ['1', '2', '3', '4'], [[2, 3, 7, 101]], [], 'In O(n log n) Patience Sorting LIS, what does the length of tails[] equal?', [{ id: 'lis', label: 'Exact LIS length' }, { id: 'n', label: 'Always n' }], 'lis', 'Values inside tails[] may not be the subsequence itself, but its length is exact!'),
  makeDpConcept(162, 'edit-distance', 'Edit Distance (Levenshtein Distance)', 'Advanced', 'O(m·n)', 'O(m·n)', 'Word Transformer', ['2d-dp', 'spell-check', 'strings'], 'Minimum inserts, deletes, and substitutions to turn string A into string B.', 'mismatch → 1 + min(insert, delete, replace)', ['∅', 'C', 'A', 'T'], ['∅', 'C', 'U', 'T'], [[0, 1, 2, 3], [1, 0, 1, 2], [2, 1, 1, 2], [3, 2, 2, 1]], [{ from: [2, 2], to: [3, 3], label: 'match' }], 'Edit Distance between "CAT" and "CUT" is:', [{ id: '1', label: '1 (substitute A→U)' }, { id: '3', label: '3' }], '1', 'Single replacement transforms A into U.'),
  makeDpConcept(163, 'matrix-chain-multiplication', 'Matrix Chain Multiplication', 'Advanced', 'O(n³)', 'O(n²)', 'Parenthesis Optimizer', ['interval-dp', 'mcm', 'optimization'], 'Finds the optimal parenthesization minimizing scalar multiplications via interval split point k.', 'dp[i][j] = min_k(dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j])', ['i=1', 'i=2', 'i=3'], ['j=1', 'j=2', 'j=3'], [[0, 600, 1800], [null, 0, 900], [null, null, 0]], [{ from: [0, 1], to: [0, 2], label: 'split' }], 'Matrix Chain Multiplication belongs to which classic DP family?', [{ id: 'int', label: 'Interval DP (increasing chain length)' }, { id: 'bit', label: 'Bitmask DP' }], 'int', 'Shorter matrix chains combine to optimize longer chains.'),
  makeDpConcept(164, 'longest-palindromic-subsequence', 'Longest Palindromic Subsequence', 'Intermediate', 'O(n²)', 'O(n²)', 'Mirror Subsequence', ['2d-dp', 'palindrome', 'lcs'], 'Equals LCS(s, reverse(s)) or interval DP: match outer ends s[i]==s[j] → 2 + dp[i+1][j-1].', 'if s[i]==s[j]: 2+dp[i+1][j-1] else max(dp[i+1][j], dp[i][j-1])', ['0', '1', '2'], ['0', '1', '2'], [[1, 1, 3], [null, 1, 1], [null, null, 1]], [{ from: [1, 1], to: [0, 2], label: '+2' }], 'LPS of string s can always be computed directly using:', [{ id: 'rev', label: 'LCS(s, reverse(s))' }, { id: 'bfs', label: 'BFS on graph' }], 'rev', 'Any palindrome reads identically forward and backward.'),
  makeDpConcept(165, 'wildcard-regex-matching', 'Wildcard & Regular Expression Matching', 'Expert', 'O(m·n)', 'O(m·n)', 'Pattern Matcher DP', ['2d-dp', 'regex', 'wildcard'], 'Matches strings against ? / . and * quantifiers using DP where * either consumes zero chars or extends one more matching char.', 'star: dp[i][j] = dp[i][j-2] OR (match && dp[i-1][j])', ['∅', 'a', 'a'], ['∅', 'a', '*'], [['T', 'F', 'T'], ['F', 'T', 'T'], ['F', 'F', 'T']], [{ from: [1, 2], to: [2, 2], label: 'consume' }], 'What two choices does a "*" quantifier test in regex DP?', [{ id: '0m', label: 'Match 0 occurrences OR match 1+ occurrences' }, { id: 'rev', label: 'Reverse the pattern' }], '0m', 'Zero skips the star pattern; 1+ consumes one matching input character.'),
  makeDpConcept(166, 'egg-dropping', 'Egg Dropping Problem', 'Expert', 'O(k·n log n)', 'O(k·n)', 'Min-Max Floor Test', ['minimax', 'binary-search', 'dp'], 'Minimizes worst-case drops with k eggs and n floors: 1 + min_x max(break: dp[k-1][x-1], survive: dp[k][n-x]).', 'dp[k][n] = 1 + min_x max(dp[k-1][x-1], dp[k][n-x])', ['k=1', 'k=2'], ['n=1', 'n=2', 'n=3', 'n=4'], [[1, 2, 3, 4], [1, 2, 2, 3]], [{ from: [0, 1], to: [1, 3], label: 'break' }], 'With only k = 1 egg and n floors, worst-case drops required is:', [{ id: 'n', label: 'n drops (linear scan upward)' }, { id: 'log', label: 'log₂ n drops' }], 'n', 'Can’t risk breaking the only egg above an untested floor.'),
  makeDpConcept(167, 'burst-balloons', 'Burst Balloons (Interval DP)', 'Expert', 'O(n³)', 'O(n²)', 'Last Balloon Pop', ['interval-dp', 'reverse-thinking', 'hard'], 'Picks which balloon k pops LAST inside (l, r) so left and right subproblems remain completely independent!', 'dp[l][r] = max_k(dp[l][k] + dp[k][r] + nums[l]*nums[k]*nums[r])', ['l=0', 'l=1', 'l=2'], ['r=2', 'r=3', 'r=4'], [[15, 167, null], [null, 15, 40], [null, null, 8]], [{ from: [0, 0], to: [0, 1], label: 'last k' }], 'What trick decouples Burst Balloons subproblems cleanly?', [{ id: 'last', label: 'Choose which balloon bursts LAST in (l, r)' }, { id: 'first', label: 'Always burst smallest first' }], 'last', 'Popping k first merges its neighbors, breaking independence.'),
  makeDpConcept(168, 'held-karp-tsp', 'Held-Karp (Traveling Salesperson Bitmask DP)', 'Expert', 'O(n²·2^n)', 'O(n·2^n)', 'Bitmask Tour', ['bitmask-dp', 'tsp', 'np-hard'], 'Tracks visited city subsets as a bitmask integer, slashing brute-force O(n!) TSP down to O(n²·2^n).', 'dp[mask][j] = min_i(dp[mask ^ (1<<j)][i] + cost[i][j])', ['mask 001', 'mask 011', 'mask 111'], ['city 0', 'city 1', 'city 2'], [[0, '∞', '∞'], ['∞', 10, '∞'], ['∞', 25, 15]], [{ from: [1, 1], to: [2, 2], label: '+5' }], 'Held-Karp Bitmask DP improves TSP from O(n!) to:', [{ id: 'hk', label: 'O(n² · 2^n)' }, { id: 'n2', label: 'O(n²)' }], 'hk', 'Subsets compress permutations sharing the same visited set & endpoint.'),
  makeDpConcept(169, 'house-robber', 'House Robber (Linear, Circular & Tree DP)', 'Beginner', 'O(n)', 'O(1)', 'Non-Adjacent Loot', ['1d-dp', 'take-skip', 'linear'], 'Maximizes loot without robbing adjacent houses: dp[i] = max(dp[i-1], nums[i] + dp[i-2]).', 'rob, skip = skip + x, max(rob, skip)', ['house'], ['0', '1', '2', '3', '4'], [[2, 7, 11, 11, 12]], [{ from: [0, 0], to: [0, 2], label: '+9' }], 'For houses [2, 7, 9, 3, 1], maximum non-adjacent loot is:', [{ id: '12', label: '12 (2 + 9 + 1)' }, { id: '10', label: '10 (7 + 3)' }], '12', 'Take 2, skip 7, take 9, skip 3, take 1 = 12!'),
  makeDpConcept(170, 'word-break', 'Word Break Problem', 'Intermediate', 'O(n²)', 'O(n)', 'Dictionary Segmenter', ['1d-dp', 'strings', 'hash-set'], 'Checks if string s splits into dictionary words: dp[i] = true iff some dp[j] is true AND s[j..i] is in dict.', 'dp[i] = any(dp[j] and s[j:i] in wordSet)', ['prefix'], ['""', 'l', 'le', 'lee', 'leet'], [['T', 'F', 'F', 'F', 'T']], [{ from: [0, 0], to: [0, 4], label: '"leet"' }], 'What is the base case dp[0] in Word Break DP?', [{ id: 't', label: 'True (empty prefix is valid)' }, { id: 'f', label: 'False' }], 't', 'Empty prefix seeds the first dictionary word match.'),
];

export const CAT11_DP_ENGINES: AlgorithmEngine[] = [
  fibDp, stairs, coinChangeMin, coinWays, knapsack01,
  ...cat11Rest.slice(0, 3), // 156, 157, 158
  lcsEngine, // 159
  ...cat11Rest.slice(3), // 160..170
];
