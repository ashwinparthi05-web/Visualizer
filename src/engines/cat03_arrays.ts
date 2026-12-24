import { AlgorithmEngine } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Arrays, Two Pointers & Sliding Window';

// #35 Kadane's Algorithm
const kadaneCode = makeCodeMap(
  ['def kadane(arr):', '    curr = best = arr[0]', '    for x in arr[1:]:', '        curr = max(x, curr + x)', '        best = max(best, curr)', '    return best'],
  ['fn kadane(arr: &[i32]) -> i32 {', '    let (mut curr, mut best) = (arr[0], arr[0]);', '    for &x in &arr[1..] {', '        curr = x.max(curr + x);', '        best = best.max(curr);', '    }', '    best', '}'],
  ['int kadane(int arr[], int n) {', '    int curr = arr[0], best = arr[0];', '    for (int i = 1; i < n; i++) {', '        curr = arr[i] > curr + arr[i] ? arr[i] : curr + arr[i];', '        if (curr > best) best = curr;', '    }', '    return best;', '}'],
  ['static int Kadane(int[] arr) {', '    int curr = arr[0], best = arr[0];', '    for (int i = 1; i < arr.Length; i++) {', '        curr = Math.Max(arr[i], curr + arr[i]);', '        best = Math.Max(best, curr);', '    }', '    return best;', '}'],
  ['static int kadane(int[] arr) {', '    int curr = arr[0], best = arr[0];', '    for (int i = 1; i < arr.length; i++) {', '        curr = Math.max(arr[i], curr + arr[i]);', '        best = Math.max(best, curr);', '    }', '    return best;', '}']
);
const kadane = buildEngine(
  { catalogNumber: 35, id: 'kadane-max-subarray', name: "Kadane's Algorithm (Maximum Subarray)", category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Streak Maximizer', tags: ['dp', 'subarray', 'negative-values'], summary: 'Finds the contiguous subarray with the maximum sum in a single linear pass by choosing at each index to extend or restart.', pseudocode: ['curr ← best ← A[0]', 'for i from 1 to n-1:', '  curr ← max(A[i], curr + A[i])', '  best ← max(best, curr)'] },
  kadaneCode, 'array', { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [-2, 1, -3, 4, -1, 2, 1, -5, 4], 3, 12, true);
    const rec = createTraceRecorder('array', kadaneCode);
    let curr = arr[0], best = arr[0], start = 0, bestL = 0, bestR = 0;
    rec.push({ arrayState: arr, activePointers: { i: 0 }, highlights: [{ id: 0, role: 'pivot' }], line: 2, variables: { curr, best }, narration: `Initialize curr = best = arr[0] = ${curr}.` });
    for (let i = 1; i < arr.length; i++) {
      const extend = curr + arr[i] >= arr[i];
      rec.push({
        arrayState: arr, activePointers: { i }, highlights: [{ id: i, role: 'compare' }], line: 4, cmp: 1,
        variables: { i, 'arr[i]': arr[i], extendSum: curr + arr[i], best },
        narration: `At [${i}]=${arr[i]}: restart (${arr[i]}) vs extend (${curr + arr[i]}).`,
        gameStep: i <= 5 ? { instruction: `At arr[${i}]=${arr[i]} (curr=${curr}). Restart or extend?`, type: 'choose-option', targets: [i], options: [{ id: 'extend', label: `Extend (${curr + arr[i]})` }, { id: 'restart', label: `Restart (${arr[i]})` }], correctOptionId: extend ? 'extend' : 'restart', hint: `Pick max(${arr[i]}, ${curr + arr[i]}).`, xpReward: 25 } : undefined,
      });
      if (extend) curr += arr[i]; else { curr = arr[i]; start = i; }
      if (curr > best) { best = curr; bestL = start; bestR = i; }
      rec.push({ arrayState: arr, highlights: Array.from({ length: bestR - bestL + 1 }, (_, t) => ({ id: bestL + t, role: 'sorted' as const })), line: 5, variables: { curr, best, bestRange: `[${bestL}..${bestR}]` }, narration: `curr=${curr}, best=${best} (window [${bestL}..${bestR}]).` });
    }
    return rec.getFrames();
  }
);

// #36 Prefix Sum
const prefixCode = makeCodeMap(
  ['def prefix_sum(arr):', '    p = [0] * (len(arr) + 1)', '    for i, x in enumerate(arr):', '        p[i + 1] = p[i] + x', '    return p'],
  ['fn prefix_sum(arr: &[i32]) -> Vec<i32> {', '    let mut p = vec![0; arr.len() + 1];', '    for (i, &x) in arr.iter().enumerate() { p[i + 1] = p[i] + x; }', '    p', '}'],
  ['void prefixSum(int arr[], int p[], int n) {', '    p[0] = 0;', '    for (int i = 0; i < n; i++) p[i + 1] = p[i] + arr[i];', '}'],
  ['static int[] PrefixSum(int[] arr) {', '    int[] p = new int[arr.Length + 1];', '    for (int i = 0; i < arr.Length; i++) p[i + 1] = p[i] + arr[i];', '    return p;', '}'],
  ['static int[] prefixSum(int[] arr) {', '    int[] p = new int[arr.length + 1];', '    for (int i = 0; i < arr.length; i++) p[i + 1] = p[i] + arr[i];', '    return p;', '}']
);
const prefixSum = buildEngine(
  { catalogNumber: 36, id: 'prefix-sum', name: 'Prefix Sum / Cumulative Sum', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Range Query Builder', tags: ['cumulative', 'range-sum', 'o1-query'], summary: 'Precomputes running totals so any subarray sum sum(l..r) answers in O(1) via P[r+1] - P[l].', pseudocode: ['P[0] ← 0', 'for i from 0 to n-1: P[i+1] ← P[i] + A[i]', 'rangeSum(l, r) = P[r+1] - P[l]'] },
  prefixCode, 'array', { array: [5, 12, 8, 20, 4, 15] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [5, 12, 8, 20, 4, 15], 3, 10);
    const rec = createTraceRecorder('array', prefixCode);
    const out = [...arr];
    rec.push({ arrayState: out, line: 2, variables: { original: `[${arr.join(', ')}]` }, narration: 'Build running cumulative sums in place.' });
    for (let i = 1; i < out.length; i++) {
      out[i] += out[i - 1];
      rec.push({
        arrayState: out, activePointers: { i }, highlights: [{ id: i, role: 'sorted' }, { id: i - 1, role: 'active' }], line: 4, swp: 1,
        variables: { i, prevSum: out[i - 1], added: arr[i], 'P[i]': out[i] }, narration: `P[${i}] = P[${i - 1}] + A[${i}] = ${out[i]}.`,
        gameStep: i === 2 ? { instruction: `How fast is a range sum query sum(l..r) once Prefix Sums are built?`, type: 'choose-option', targets: [i], options: [{ id: 'o1', label: 'O(1)' }, { id: 'on', label: 'O(n)' }], correctOptionId: 'o1', hint: 'Compute P[r+1] - P[l] in constant time.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #37 Difference Array
const diffCode = makeCodeMap(
  ['def range_add(diff, l, r, val):', '    diff[l] += val', '    if r + 1 < len(diff): diff[r + 1] -= val', '    # Final array = prefix sum of diff'],
  ['fn range_add(diff: &mut [i32], l: usize, r: usize, val: i32) {', '    diff[l] += val;', '    if r + 1 < diff.len() { diff[r + 1] -= val; }', '}'],
  ['void rangeAdd(int diff[], int n, int l, int r, int val) {', '    diff[l] += val;', '    if (r + 1 < n) diff[r + 1] -= val;', '}'],
  ['static void RangeAdd(int[] diff, int l, int r, int val) {', '    diff[l] += val;', '    if (r + 1 < diff.Length) diff[r + 1] -= val;', '}'],
  ['static void rangeAdd(int[] diff, int l, int r, int val) {', '    diff[l] += val;', '    if (r + 1 < diff.length) diff[r + 1] -= val;', '}']
);
const differenceArray = buildEngine(
  { catalogNumber: 37, id: 'difference-array', name: 'Difference Array (Range Updates)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Delta Painter', tags: ['range-update', 'prefix-inverse', 'o1-update'], summary: 'Performs bulk range additions [l..r] += v in O(1) by only nudging diff[l] += v and diff[r+1] -= v, then reconstructs with one prefix sum.', pseudocode: ['diff[l] += val', 'diff[r+1] -= val', 'reconstruct A via prefix sum(diff)'] },
  diffCode, 'array', { array: [0, 0, 0, 0, 0, 0, 0] },
  (input) => {
    const base = sanitizeNumberArray(input.array, [0, 0, 0, 0, 0, 0, 0], 4, 10, true);
    const n = base.length;
    const diff = new Array(n).fill(0);
    diff[0] = base[0];
    for (let i = 1; i < n; i++) diff[i] = base[i] - base[i - 1];
    const rec = createTraceRecorder('array', diffCode);
    const v1 = 10;
    const v2 = 6;
    const u1R = Math.max(1, n - 3);
    const u2L = Math.min(2, n - 2);
    const u2R = n - 2;
    const updates: Array<[number, number, number]> = [[1, u1R, v1], [u2L, u2R, v2]];
    rec.push({ arrayState: diff, line: 1, variables: { initial: `[${base.join(', ')}]`, updates: `(1..${u1R})+=${v1}, (${u2L}..${u2R})+=${v2}` }, narration: `Built initial difference array diff[] from [${base.join(', ')}].` });
    for (const [l, r, v] of updates) {
      diff[l] += v; if (r + 1 < n) diff[r + 1] -= v;
      rec.push({
        arrayState: diff, highlights: [{ id: l, role: 'sorted' }, ...(r + 1 < n ? [{ id: r + 1, role: 'swap' as const }] : [])], line: 2, swp: 2,
        variables: { l, r, val: v }, narration: `Update [${l}..${r}] += ${v}: diff[${l}]+=${v}${r + 1 < n ? `, diff[${r + 1}]-=${v}` : ''}.`,
        gameStep: l === 1 && r + 1 < n ? { instruction: `To add +${v} to indices [${l}..${r}], where do we subtract -${v}?`, type: 'select-node', targets: [r + 1], hint: `Mark the cancellation at r + 1 = ${r + 1}.`, xpReward: 30 } : undefined,
      });
    }
    const rebuilt = [...diff];
    for (let i = 1; i < n; i++) {
      rebuilt[i] += rebuilt[i - 1];
      rec.push({ arrayState: rebuilt, activePointers: { i }, highlights: [{ id: i, role: 'active' }, { id: i - 1, role: 'sorted' }], line: 4, variables: { i, reconstructed: `[${rebuilt.slice(0, i + 1).join(', ')}]` }, narration: `Prefix sum [${i}]: ${rebuilt[i - 1]} + ${diff[i]} = ${rebuilt[i]}.` });
    }
    rec.push({ arrayState: rebuilt, highlights: rebuilt.map((_, i) => ({ id: i, role: 'sorted' })), line: 4, variables: { reconstructed: `[${rebuilt.join(', ')}]` }, narration: `Final array reconstructed: [${rebuilt.join(', ')}].` });
    return rec.getFrames();
  }
);

// #38 Fixed-Size Sliding Window
const fixedWinCode = makeCodeMap(
  ['def max_window_sum(arr, k):', '    win = best = sum(arr[:k])', '    for r in range(k, len(arr)):', '        win += arr[r] - arr[r - k]', '        best = max(best, win)', '    return best'],
  ['fn max_window_sum(arr: &[i32], k: usize) -> i32 {', '    let mut win: i32 = arr[..k].iter().sum(); let mut best = win;', '    for r in k..arr.len() { win += arr[r] - arr[r - k]; best = best.max(win); }', '    best', '}'],
  ['int maxWindowSum(int arr[], int n, int k) {', '    int win = 0; for (int i = 0; i < k; i++) win += arr[i]; int best = win;', '    for (int r = k; r < n; r++) { win += arr[r] - arr[r - k]; if (win > best) best = win; }', '    return best;', '}'],
  ['static int MaxWindowSum(int[] arr, int k) {', '    int win = arr.Take(k).Sum(), best = win;', '    for (int r = k; r < arr.Length; r++) { win += arr[r] - arr[r - k]; best = Math.Max(best, win); }', '    return best;', '}'],
  ['static int maxWindowSum(int[] arr, int k) {', '    int win = 0; for (int i = 0; i < k; i++) win += arr[i]; int best = win;', '    for (int r = k; r < arr.length; r++) { win += arr[r] - arr[r - k]; best = Math.max(best, win); }', '    return best;', '}']
);
const fixedSlidingWindow = buildEngine(
  { catalogNumber: 38, id: 'fixed-sliding-window', name: 'Fixed-Size Sliding Window', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Window Glider', tags: ['sliding-window', 'subarray', 'linear'], summary: 'Slides a k-element window across the array in O(1) per shift by adding the incoming right element and subtracting the outgoing left element.', pseudocode: ['win ← sum(A[0..k-1])', 'for r from k to n-1:', '  win += A[r] - A[r-k]', '  best ← max(best, win)'] },
  fixedWinCode, 'array', { array: [14, 22, 9, 31, 18, 27, 11, 25] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [14, 22, 9, 31, 18, 27, 11, 25], 4, 10);
    const k = 3; const rec = createTraceRecorder('array', fixedWinCode);
    let win = arr.slice(0, k).reduce((a, b) => a + b, 0), best = win;
    rec.push({ arrayState: arr, highlights: [0, 1, 2].map((id) => ({ id, role: 'active' })), line: 2, variables: { k, win, best }, narration: `Initial window [0..2] sum = ${win}.` });
    for (let r = k; r < arr.length; r++) {
      win += arr[r] - arr[r - k]; if (win > best) best = win;
      rec.push({
        arrayState: arr, activePointers: { out: r - k, in: r }, highlights: Array.from({ length: k }, (_, t) => ({ id: r - k + 1 + t, role: 'sorted' as const })), line: 4, cmp: 1,
        variables: { dropped: arr[r - k], added: arr[r], win, best }, narration: `Slide to [${r - k + 1}..${r}]: +${arr[r]} -${arr[r - k]} → sum=${win}.`,
        gameStep: r === k ? { instruction: `Which element leaves the window when index ${r} enters (k=${k})?`, type: 'select-node', targets: [r - k], hint: `Outgoing index is r - k = ${r - k}.`, xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #39 Variable-Size Sliding Window
const varWinCode = makeCodeMap(
  ['def min_len_subarray(arr, target):', '    l = s = 0; ans = float("inf")', '    for r, x in enumerate(arr):', '        s += x', '        while s >= target:', '            ans = min(ans, r - l + 1)', '            s -= arr[l]; l += 1', '    return ans'],
  ['fn min_len_subarray(arr: &[i32], target: i32) -> usize {', '    let (mut l, mut s, mut ans) = (0, 0, usize::MAX);', '    for (r, &x) in arr.iter().enumerate() {', '        s += x;', '        while s >= target { ans = ans.min(r - l + 1); s -= arr[l]; l += 1; }', '    }', '    ans', '}'],
  ['int minLenSubarray(int arr[], int n, int target) {', '    int l = 0, s = 0, ans = n + 1;', '    for (int r = 0; r < n; r++) {', '        s += arr[r];', '        while (s >= target) { ans = min(ans, r - l + 1); s -= arr[l++]; }', '    }', '    return ans;', '}'],
  ['static int MinLenSubarray(int[] arr, int target) {', '    int l = 0, s = 0, ans = int.MaxValue;', '    for (int r = 0; r < arr.Length; r++) {', '        s += arr[r];', '        while (s >= target) { ans = Math.Min(ans, r - l + 1); s -= arr[l++]; }', '    }', '    return ans;', '}'],
  ['static int minLenSubarray(int[] arr, int target) {', '    int l = 0, s = 0, ans = Integer.MAX_VALUE;', '    for (int r = 0; r < arr.length; r++) {', '        s += arr[r];', '        while (s >= target) { ans = Math.min(ans, r - l + 1); s -= arr[l++]; }', '    }', '    return ans;', '}']
);
const varSlidingWindow = buildEngine(
  { catalogNumber: 39, id: 'variable-sliding-window', name: 'Variable-Size Sliding Window', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Shrink & Expand', tags: ['sliding-window', 'two-pointer', 'amortized'], summary: 'Expands the right pointer to satisfy sum >= target, then shrinks the left pointer greedily to capture the shortest valid window.', pseudocode: ['for r from 0 to n-1:', '  s += A[r]', '  while s >= target: update min len; s -= A[l++]'] },
  varWinCode, 'array-target', { array: [12, 18, 25, 10, 32, 15, 22], target: 40 },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [12, 18, 25, 10, 32, 15, 22], 3, 10);
    const target = input.target ?? 40;
    const rec = createTraceRecorder('array', varWinCode);
    let l = 0, s = 0, ans = Infinity;
    for (let r = 0; r < arr.length; r++) {
      s += arr[r];
      rec.push({
        arrayState: arr, activePointers: { l, r }, highlights: Array.from({ length: r - l + 1 }, (_, t) => ({ id: l + t, role: 'active' as const })), line: 4,
        variables: { l, r, sum: s, target, bestLen: ans === Infinity ? '∞' : ans }, narration: `Expand right to [${r}]: sum = ${s} (target=${target}).`,
        gameStep: r === 2 ? { instruction: `sum=${s} vs target=${target}. Expand right or shrink left?`, type: 'choose-option', targets: [l, r], options: [{ id: 'shrink', label: 'Shrink Left (l++)' }, { id: 'expand', label: 'Expand Right (r++)' }], correctOptionId: s >= target ? 'shrink' : 'expand', hint: `Shrink whenever sum >= ${target}.`, xpReward: 25 } : undefined,
      });
      while (s >= target) {
        ans = Math.min(ans, r - l + 1);
        s -= arr[l++];
        rec.push({ arrayState: arr, activePointers: { l, r }, highlights: [{ id: Math.max(0, l - 1), role: 'sorted' }], line: 7, cmp: 1, variables: { l, r, sum: s, bestLen: ans }, narration: `Valid window found! Best length = ${ans}. Shrank left to l=${l}.` });
      }
    }
    return rec.getFrames();
  }
);

// #40 Two Pointers (Two Sum Sorted)
const twoPtrCode = makeCodeMap(
  ['def two_sum_sorted(arr, target):', '    l, r = 0, len(arr) - 1', '    while l < r:', '        s = arr[l] + arr[r]', '        if s == target: return (l, r)', '        if s < target: l += 1', '        else: r -= 1', '    return None'],
  ['fn two_sum_sorted(arr: &[i32], target: i32) -> Option<(usize, usize)> {', '    let (mut l, mut r) = (0, arr.len() - 1);', '    while l < r {', '        let s = arr[l] + arr[r];', '        if s == target { return Some((l, r)); }', '        if s < target { l += 1; } else { r -= 1; }', '    }', '    None', '}'],
  ['void twoSum(int arr[], int n, int target) {', '    int l = 0, r = n - 1;', '    while (l < r) { int s = arr[l] + arr[r]; if (s == target) return; if (s < target) l++; else r--; }', '}'],
  ['static (int, int)? TwoSum(int[] arr, int target) {', '    int l = 0, r = arr.Length - 1;', '    while (l < r) { int s = arr[l] + arr[r]; if (s == target) return (l, r); if (s < target) l++; else r--; }', '    return null;', '}'],
  ['static int[] twoSum(int[] arr, int target) {', '    int l = 0, r = arr.length - 1;', '    while (l < r) { int s = arr[l] + arr[r]; if (s == target) return new int[]{l, r}; if (s < target) l++; else r--; }', '    return null;', '}']
);
const twoPointers = buildEngine(
  { catalogNumber: 40, id: 'two-pointers-two-sum', name: 'Two Pointers (Opposite Ends / Two Sum)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Pinch to Target', tags: ['two-pointer', 'sorted', 'pair-sum'], summary: 'Starts pointers at both ends of a sorted array and marches inward depending on whether arr[l] + arr[r] is below or above target.', pseudocode: ['l ← 0; r ← n-1', 'while l < r:', '  s ← A[l] + A[r]', '  if s < target: l++ else if s > target: r-- else return (l, r)'] },
  twoPtrCode, 'array-target', { array: [4, 11, 17, 23, 30, 38, 46, 55], target: 47 },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [4, 11, 17, 23, 30, 38, 46, 55], 3, 10).sort((a, b) => a - b);
    const target = input.target ?? 47;
    const rec = createTraceRecorder('array', twoPtrCode);
    let l = 0, r = arr.length - 1;
    while (l < r) {
      const s = arr[l] + arr[r];
      const hit = s === target;
      rec.push({
        arrayState: arr, activePointers: { l, r }, highlights: [{ id: l, role: hit ? 'sorted' : 'compare' }, { id: r, role: hit ? 'sorted' : 'compare' }], line: 4, cmp: 1,
        variables: { l, r, sum: s, target }, narration: hit ? `Match! ${arr[l]} + ${arr[r]} = ${target}.` : `${arr[l]} + ${arr[r]} = ${s} vs target ${target}.`,
        gameStep: !hit ? { instruction: `Sum is ${s}, target is ${target}. Which pointer moves?`, type: 'choose-option', targets: [l, r], options: [{ id: 'l', label: 'Move Left (l++)' }, { id: 'r', label: 'Move Right (r--)' }], correctOptionId: s < target ? 'l' : 'r', hint: `If sum < target increase it (l++); else decrease it (r--).`, xpReward: 25 } : undefined,
      });
      if (hit) break;
      if (s < target) l++; else r--;
    }
    return rec.getFrames();
  }
);

// #41 Three Sum (3Sum)
const threeSumCode = makeCodeMap(
  ['def three_sum(arr):', '    arr.sort(); res = []', '    for i in range(len(arr) - 2):', '        l, r = i + 1, len(arr) - 1', '        while l < r:', '            s = arr[i] + arr[l] + arr[r]', '            if s == 0: res.append((arr[i], arr[l], arr[r])); l += 1; r -= 1', '            elif s < 0: l += 1', '            else: r -= 1', '    return res'],
  ['fn three_sum(arr: &mut [i32]) -> Vec<(i32, i32, i32)> {', '    arr.sort(); let mut res = Vec::new();', '    for i in 0..arr.len() - 2 {', '        let (mut l, mut r) = (i + 1, arr.len() - 1);', '        while l < r { let s = arr[i]+arr[l]+arr[r]; if s == 0 { res.push((arr[i],arr[l],arr[r])); l+=1; r-=1; } else if s < 0 { l+=1; } else { r-=1; } }', '    }', '    res', '}'],
  ['void threeSum(int arr[], int n) {', '    qsort(arr, n, sizeof(int), cmp);', '    for (int i = 0; i < n - 2; i++) { int l = i+1, r = n-1; while (l < r) { int s = arr[i]+arr[l]+arr[r]; if (s==0) { l++; r--; } else if (s<0) l++; else r--; } }', '}'],
  ['static void ThreeSum(int[] arr) {', '    Array.Sort(arr);', '    for (int i = 0; i < arr.Length - 2; i++) { int l = i+1, r = arr.Length-1; while (l < r) { int s = arr[i]+arr[l]+arr[r]; if (s==0) { l++; r--; } else if (s<0) l++; else r--; } }', '}'],
  ['static void threeSum(int[] arr) {', '    Arrays.sort(arr);', '    for (int i = 0; i < arr.length - 2; i++) { int l = i+1, r = arr.length-1; while (l < r) { int s = arr[i]+arr[l]+arr[r]; if (s==0) { l++; r--; } else if (s<0) l++; else r--; } }', '}']
);
const threeSum = buildEngine(
  { catalogNumber: 41, id: 'three-sum', name: 'Three Sum (3Sum)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Triplet Zero Hunt', tags: ['two-pointer', 'sorting', 'triplets'], summary: 'Sorts the array, fixes anchor i, and runs Two Pointers (l, r) to find all unique triplets summing to zero in O(n²).', pseudocode: ['sort(A)', 'for i from 0 to n-3:', '  run Two Pointers on [i+1..n-1] for -A[i]'] },
  threeSumCode, 'array', { array: [-15, -6, -1, 0, 2, 5, 7, 10] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [-15, -6, -1, 0, 2, 5, 7, 10], 4, 10, true).sort((a, b) => a - b);
    const rec = createTraceRecorder('array', threeSumCode);
    const found: string[] = [];
    for (let i = 0; i < arr.length - 2; i++) {
      let l = i + 1, r = arr.length - 1;
      while (l < r) {
        const s = arr[i] + arr[l] + arr[r];
        if (s === 0) {
          found.push(`(${arr[i]},${arr[l]},${arr[r]})`);
          rec.push({ arrayState: arr, activePointers: { i, l, r }, highlights: [{ id: i, role: 'sorted' }, { id: l, role: 'sorted' }, { id: r, role: 'sorted' }], line: 7, cmp: 1, variables: { sum: 0, found: found.join(' ') }, narration: `Zero triplet found: (${arr[i]}, ${arr[l]}, ${arr[r]})!` });
          l++; r--;
        } else {
          if (i === 0 && l === 1) {
            rec.push({
              arrayState: arr, activePointers: { i, l, r }, highlights: [{ id: i, role: 'pivot' }, { id: l, role: 'compare' }, { id: r, role: 'compare' }], line: 6, cmp: 1,
              variables: { i, l, r, sum: s }, narration: `Anchor ${arr[i]} + ${arr[l]} + ${arr[r]} = ${s}.`,
              gameStep: { instruction: `Triplet sum is ${s}. Which pointer moves toward 0?`, type: 'choose-option', targets: [l, r], options: [{ id: 'l', label: 'l++ (larger sum)' }, { id: 'r', label: 'r-- (smaller sum)' }], correctOptionId: s < 0 ? 'l' : 'r', hint: 'Array is sorted ascending.', xpReward: 30 },
            });
          }
          if (s < 0) l++; else r--;
        }
      }
    }
    rec.push({ arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'visited' })), line: 10, variables: { triplets: found.join(' ') || 'none' }, narration: `3Sum complete! Found: ${found.join(', ') || 'none'}.` });
    return rec.getFrames();
  }
);

// #42 Container With Most Water
const containerCode = makeCodeMap(
  ['def max_area(h):', '    l, r, best = 0, len(h) - 1, 0', '    while l < r:', '        best = max(best, (r - l) * min(h[l], h[r]))', '        if h[l] < h[r]: l += 1', '        else: r -= 1', '    return best'],
  ['fn max_area(h: &[i32]) -> i32 {', '    let (mut l, mut r, mut best) = (0, h.len() - 1, 0);', '    while l < r { best = best.max((r - l) as i32 * h[l].min(h[r])); if h[l] < h[r] { l += 1; } else { r -= 1; } }', '    best', '}'],
  ['int maxArea(int h[], int n) {', '    int l = 0, r = n - 1, best = 0;', '    while (l < r) { int a = (r-l)*min(h[l], h[r]); if (a>best) best=a; if (h[l]<h[r]) l++; else r--; }', '    return best;', '}'],
  ['static int MaxArea(int[] h) {', '    int l = 0, r = h.Length - 1, best = 0;', '    while (l < r) { best = Math.Max(best, (r-l)*Math.Min(h[l], h[r])); if (h[l]<h[r]) l++; else r--; }', '    return best;', '}'],
  ['static int maxArea(int[] h) {', '    int l = 0, r = h.length - 1, best = 0;', '    while (l < r) { best = Math.max(best, (r-l)*Math.min(h[l], h[r])); if (h[l]<h[r]) l++; else r--; }', '    return best;', '}']
);
const containerWater = buildEngine(
  { catalogNumber: 42, id: 'container-most-water', name: 'Container With Most Water', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Max Basin', tags: ['two-pointer', 'greedy', 'area'], summary: 'Maximizes (r - l) × min(h[l], h[r]) by always advancing the shorter wall inward since moving the taller wall can never increase area.', pseudocode: ['l ← 0; r ← n-1', 'while l < r:', '  best ← max(best, (r-l)*min(h[l], h[r]))', '  advance the shorter wall'] },
  containerCode, 'array', { array: [18, 45, 32, 12, 58, 28, 48, 36] },
  (input) => {
    const h = sanitizeNumberArray(input.array, [18, 45, 32, 12, 58, 28, 48, 36], 3, 10);
    const rec = createTraceRecorder('array', containerCode);
    let l = 0, r = h.length - 1, best = 0, bL = 0, bR = 0;
    while (l < r) {
      const area = (r - l) * Math.min(h[l], h[r]);
      if (area > best) { best = area; bL = l; bR = r; }
      rec.push({
        arrayState: h, activePointers: { l, r }, highlights: [{ id: l, role: 'active' }, { id: r, role: 'active' }], line: 4, cmp: 1,
        variables: { l, r, 'h[l]': h[l], 'h[r]': h[r], area, best }, narration: `Area(${l},${r}) = ${r - l} × min(${h[l]}, ${h[r]}) = ${area}. Best = ${best}.`,
        gameStep: l === 0 ? { instruction: `h[l]=${h[l]} vs h[r]=${h[r]}. Which wall must move inward?`, type: 'choose-option', targets: [l, r], options: [{ id: 'l', label: `Move Shorter Left (l++)` }, { id: 'r', label: `Move Right (r--)` }], correctOptionId: h[l] < h[r] ? 'l' : 'r', hint: 'Only moving the shorter wall can raise min(h[l], h[r]).', xpReward: 30 } : undefined,
      });
      if (h[l] < h[r]) l++; else r--;
    }
    rec.push({ arrayState: h, highlights: [{ id: bL, role: 'sorted' }, { id: bR, role: 'sorted' }], line: 7, variables: { maxArea: best, walls: `(${bL}, ${bR})` }, narration: `Maximum basin = ${best} between walls [${bL}] and [${bR}].` });
    return rec.getFrames();
  }
);

// #43 Trapping Rain Water
const trapCode = makeCodeMap(
  ['def trap(h):', '    l, r, lmax, rmax, water = 0, len(h)-1, 0, 0, 0', '    while l < r:', '        if h[l] < h[r]:', '            lmax = max(lmax, h[l]); water += lmax - h[l]; l += 1', '        else:', '            rmax = max(rmax, h[r]); water += rmax - h[r]; r -= 1', '    return water'],
  ['fn trap(h: &[i32]) -> i32 {', '    let (mut l, mut r, mut lm, mut rm, mut w) = (0, h.len()-1, 0, 0, 0);', '    while l < r { if h[l] < h[r] { lm = lm.max(h[l]); w += lm - h[l]; l += 1; } else { rm = rm.max(h[r]); w += rm - h[r]; r -= 1; } }', '    w', '}'],
  ['int trap(int h[], int n) {', '    int l=0, r=n-1, lm=0, rm=0, w=0;', '    while (l < r) { if (h[l]<h[r]) { if (h[l]>lm) lm=h[l]; w+=lm-h[l++]; } else { if (h[r]>rm) rm=h[r]; w+=rm-h[r--]; } }', '    return w;', '}'],
  ['static int Trap(int[] h) {', '    int l=0, r=h.Length-1, lm=0, rm=0, w=0;', '    while (l < r) { if (h[l]<h[r]) { lm=Math.Max(lm,h[l]); w+=lm-h[l++]; } else { rm=Math.Max(rm,h[r]); w+=rm-h[r--]; } }', '    return w;', '}'],
  ['static int trap(int[] h) {', '    int l=0, r=h.length-1, lm=0, rm=0, w=0;', '    while (l < r) { if (h[l]<h[r]) { lm=Math.max(lm,h[l]); w+=lm-h[l++]; } else { rm=Math.max(rm,h[r]); w+=rm-h[r--]; } }', '    return w;', '}']
);
const trappingRainWater = buildEngine(
  { catalogNumber: 43, id: 'trapping-rain-water', name: 'Trapping Rain Water', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Flood Collector', tags: ['two-pointer', 'prefix-max', 'hard'], summary: 'Computes trapped rainwater in O(1) extra space by tracking running leftMax and rightMax from opposing pointers.', pseudocode: ['while l < r:', '  if h[l] < h[r]: water += max(0, lmax - h[l++])', '  else: water += max(0, rmax - h[r--])'] },
  trapCode, 'array', { array: [10, 40, 15, 35, 10, 50, 20, 30] },
  (input) => {
    const h = sanitizeNumberArray(input.array, [10, 40, 15, 35, 10, 50, 20, 30], 3, 10);
    const rec = createTraceRecorder('array', trapCode);
    let l = 0, r = h.length - 1, lm = 0, rm = 0, w = 0;
    while (l < r) {
      const goL = h[l] < h[r];
      if (goL) { lm = Math.max(lm, h[l]); w += lm - h[l]; } else { rm = Math.max(rm, h[r]); w += rm - h[r]; }
      rec.push({
        arrayState: h, activePointers: { l, r }, highlights: [{ id: goL ? l : r, role: 'active' }], line: goL ? 5 : 7, cmp: 1,
        variables: { l, r, leftMax: lm, rightMax: rm, totalWater: w }, narration: `Bounded by ${goL ? 'left' : 'right'} side → total trapped water = ${w}.`,
        gameStep: l === 1 ? { instruction: 'Space complexity of the Two-Pointer Trapping Rain Water algorithm is:', type: 'choose-option', targets: [l, r], options: [{ id: 'o1', label: 'O(1)' }, { id: 'on', label: 'O(n)' }], correctOptionId: 'o1', hint: 'Only l, r, lmax, rmax, and water scalars are kept.', xpReward: 30 } : undefined,
      });
      if (goL) l++; else r--;
    }
    return rec.getFrames();
  }
);

// #44 Boyer-Moore Majority Vote
const bmVoteCode = makeCodeMap(
  ['def majority(arr):', '    cand, count = None, 0', '    for x in arr:', '        if count == 0: cand = x', '        count += 1 if x == cand else -1', '    return cand'],
  ['fn majority(arr: &[i32]) -> i32 {', '    let (mut cand, mut count) = (0, 0);', '    for &x in arr { if count == 0 { cand = x; } count += if x == cand { 1 } else { -1 }; }', '    cand', '}'],
  ['int majority(int arr[], int n) {', '    int cand = 0, count = 0;', '    for (int i = 0; i < n; i++) { if (!count) cand = arr[i]; count += arr[i] == cand ? 1 : -1; }', '    return cand;', '}'],
  ['static int Majority(int[] arr) {', '    int cand = 0, count = 0;', '    foreach (int x in arr) { if (count == 0) cand = x; count += x == cand ? 1 : -1; }', '    return cand;', '}'],
  ['static int majority(int[] arr) {', '    int cand = 0, count = 0;', '    for (int x : arr) { if (count == 0) cand = x; count += x == cand ? 1 : -1; }', '    return cand;', '}']
);
const boyerMooreVote = buildEngine(
  { catalogNumber: 44, id: 'boyer-moore-majority', name: 'Boyer-Moore Majority Vote Algorithm', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Vote Canceler', tags: ['voting', 'streaming', 'o1-space'], summary: 'Cancels out distinct element pairs in O(1) space so any majority (> n/2) element survives as the final candidate.', pseudocode: ['cand ← None; count ← 0', 'for x in A:', '  if count == 0: cand ← x', '  count += +1 if x == cand else -1'] },
  bmVoteCode, 'array', { array: [7, 2, 7, 7, 4, 7, 2, 7, 4] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [7, 2, 7, 7, 4, 7, 2, 7, 4], 3, 12);
    const rec = createTraceRecorder('array', bmVoteCode);
    let cand = arr[0], count = 0;
    for (let i = 0; i < arr.length; i++) {
      if (count === 0) cand = arr[i];
      const same = arr[i] === cand; count += same ? 1 : -1;
      rec.push({
        arrayState: arr, activePointers: { i }, highlights: [{ id: i, role: same ? 'sorted' : 'swap' }], line: 5, cmp: 1,
        variables: { i, x: arr[i], candidate: cand, count }, narration: same ? `Match candidate ${cand} → count = ${count}.` : `Cancel vote against ${cand} → count = ${count}.`,
        gameStep: i === 4 ? { instruction: `At x=${arr[i]} with candidate=${cand}. Does count increment or decrement?`, type: 'choose-option', targets: [i], options: [{ id: 'inc', label: '+1 (Same)' }, { id: 'dec', label: '-1 (Cancel)' }], correctOptionId: same ? 'inc' : 'dec', hint: 'Equal values reinforce; different values cancel out.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #45 Dutch National Flag
const dnfCode = makeCodeMap(
  ['def dnf(arr):', '    lo = mid = 0; hi = len(arr) - 1', '    while mid <= hi:', '        if arr[mid] == 0: arr[lo], arr[mid] = arr[mid], arr[lo]; lo += 1; mid += 1', '        elif arr[mid] == 1: mid += 1', '        else: arr[mid], arr[hi] = arr[hi], arr[mid]; hi -= 1'],
  ['fn dnf(arr: &mut [i32]) {', '    let (mut lo, mut mid, mut hi) = (0, 0, arr.len() - 1);', '    while mid <= hi { match arr[mid] { 0 => { arr.swap(lo, mid); lo += 1; mid += 1; }, 1 => mid += 1, _ => { arr.swap(mid, hi); if hi == 0 { break; } hi -= 1; } } }', '}'],
  ['void dnf(int arr[], int n) {', '    int lo = 0, mid = 0, hi = n - 1;', '    while (mid <= hi) { if (arr[mid]==0) swap(&arr[lo++], &arr[mid++]); else if (arr[mid]==1) mid++; else swap(&arr[mid], &arr[hi--]); }', '}'],
  ['static void Dnf(int[] arr) {', '    int lo = 0, mid = 0, hi = arr.Length - 1;', '    while (mid <= hi) { if (arr[mid]==0) { (arr[lo],arr[mid])=(arr[mid],arr[lo]); lo++; mid++; } else if (arr[mid]==1) mid++; else { (arr[mid],arr[hi])=(arr[hi],arr[mid]); hi--; } }', '}'],
  ['static void dnf(int[] arr) {', '    int lo = 0, mid = 0, hi = arr.length - 1;', '    while (mid <= hi) { if (arr[mid]==0) { swap(arr, lo++, mid++); } else if (arr[mid]==1) mid++; else { swap(arr, mid, hi--); } }', '}']
);
const dutchNationalFlag = buildEngine(
  { catalogNumber: 45, id: 'dutch-national-flag', name: 'Dutch National Flag Partitioning', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Three-Color Sort', tags: ['3-way', 'in-place', 'dijkstra'], summary: 'Sorts 0s, 1s, and 2s (shown as 10, 20, 30) in a single linear pass using lo, mid, and hi boundaries.', pseudocode: ['lo ← mid ← 0; hi ← n-1', '0 → swap(lo++, mid++)', '1 → mid++', '2 → swap(mid, hi--)'] },
  dnfCode, 'array', { array: [30, 10, 20, 30, 10, 10, 20, 30, 20] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [30, 10, 20, 30, 10, 10, 20, 30, 20], 3, 12);
    const rec = createTraceRecorder('array', dnfCode);
    const sortedVals = [...arr].sort((a, b) => a - b);
    const lowMax = sortedVals[Math.floor(arr.length / 3) - 1] ?? 10;
    const highMin = sortedVals[Math.floor((2 * arr.length) / 3)] ?? 30;
    let lo = 0, mid = 0, hi = arr.length - 1, g = 0;
    while (mid <= hi) {
      const cat = arr[mid] <= lowMax ? 'low' : arr[mid] >= highMin ? 'high' : 'mid';
      rec.push({
        arrayState: arr, activePointers: { lo, mid, hi }, highlights: [{ id: mid, role: 'compare' }], line: cat === 'low' ? 4 : cat === 'mid' ? 5 : 6, cmp: 1,
        variables: { lo, mid, hi, val: arr[mid], band: cat }, narration: `arr[${mid}]=${arr[mid]} belongs in ${cat} band.`,
        gameStep: g++ < 3 ? { instruction: `When swapping with hi (high band), why don't we increment mid immediately?`, type: 'choose-option', targets: [mid], options: [{ id: 'unseen', label: 'Incoming element at mid is uninspected' }, { id: 'sorted', label: 'Incoming element is guaranteed 0' }], correctOptionId: 'unseen', hint: 'Elements past hi are sorted, but arr[hi] has not been classified yet.', xpReward: 30 } : undefined,
      });
      if (cat === 'low') { [arr[lo], arr[mid]] = [arr[mid], arr[lo]]; lo++; mid++; }
      else if (cat === 'mid') mid++;
      else { [arr[mid], arr[hi]] = [arr[hi], arr[mid]]; hi--; }
    }
    rec.push({ arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'sorted' })), line: 6, variables: { done: true }, narration: `Partitioned into 3 bands: [${arr.join(', ')}].` });
    return rec.getFrames();
  }
);

// #46 Array Rotation (Reversal Algorithm)
const rotCode = makeCodeMap(
  ['def rotate_right(arr, k):', '    k %= len(arr)', '    arr.reverse()', '    arr[:k] = reversed(arr[:k])', '    arr[k:] = reversed(arr[k:])'],
  ['fn rotate_right(arr: &mut [i32], k: usize) {', '    let k = k % arr.len();', '    arr.reverse();', '    arr[..k].reverse();', '    arr[k..].reverse();', '}'],
  ['void rotateRight(int arr[], int n, int k) {', '    k %= n;', '    reverse(arr, 0, n - 1);', '    reverse(arr, 0, k - 1);', '    reverse(arr, k, n - 1);', '}'],
  ['static void RotateRight(int[] arr, int k) {', '    k %= arr.Length;', '    Array.Reverse(arr);', '    Array.Reverse(arr, 0, k);', '    Array.Reverse(arr, k, arr.Length - k);', '}'],
  ['static void rotateRight(int[] arr, int k) {', '    k %= arr.length;', '    reverse(arr, 0, arr.length - 1);', '    reverse(arr, 0, k - 1);', '    reverse(arr, k, arr.length - 1);', '}']
);
const arrayRotation = buildEngine(
  { catalogNumber: 46, id: 'array-rotation-reversal', name: 'Array Rotation (Reversal Algorithm)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Triple Flip', tags: ['in-place', 'reversal', 'rotation'], summary: 'Rotates an array right by k slots in O(1) extra space using three clever reversals: whole, prefix [0..k-1], and suffix [k..n-1].', pseudocode: ['k ← k mod n', 'reverse(A, 0, n-1)', 'reverse(A, 0, k-1)', 'reverse(A, k, n-1)'] },
  rotCode, 'array-target', { array: [10, 20, 30, 40, 50, 60, 70], target: 3 },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [10, 20, 30, 40, 50, 60, 70], 3, 10);
    const k = Math.abs(input.target ?? 3) % arr.length;
    const rev = (l: number, r: number) => { while (l < r) { [arr[l], arr[r]] = [arr[r], arr[l]]; l++; r--; } };
    const rec = createTraceRecorder('array', rotCode);
    rec.push({ arrayState: arr, line: 2, variables: { k }, narration: `Rotate [${arr.join(', ')}] right by k=${k} using 3 reversals.` });
    rev(0, arr.length - 1);
    rec.push({
      arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'compare' })), line: 3, swp: Math.floor(arr.length / 2), variables: { step: '1/3 Reverse All' }, narration: 'Step 1: reversed entire array.',
      gameStep: { instruction: 'How many total in-place reversals rotate an array right by k?', type: 'choose-option', targets: [], options: [{ id: '3', label: '3 reversals' }, { id: '2', label: '2 reversals' }], correctOptionId: '3', hint: 'Whole array, first k, then remaining n - k.', xpReward: 20 },
    });
    rev(0, k - 1);
    rec.push({ arrayState: arr, highlights: Array.from({ length: k }, (_, i) => ({ id: i, role: 'active' as const })), line: 4, swp: Math.floor(k / 2), variables: { step: `2/3 Reverse [0..${k - 1}]` }, narration: `Step 2: reversed prefix [0..${k - 1}].` });
    rev(k, arr.length - 1);
    rec.push({ arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'sorted' })), line: 5, swp: Math.floor((arr.length - k) / 2), variables: { step: `3/3 Reverse [${k}..${arr.length - 1}]` }, narration: `Rotation complete! [${arr.join(', ')}].` });
    return rec.getFrames();
  }
);

// #47 Next Permutation
const nextPermCode = makeCodeMap(
  ['def next_permutation(arr):', '    i = len(arr) - 2', '    while i >= 0 and arr[i] >= arr[i + 1]: i -= 1', '    if i >= 0:', '        j = len(arr) - 1', '        while arr[j] <= arr[i]: j -= 1', '        arr[i], arr[j] = arr[j], arr[i]', '    arr[i + 1:] = reversed(arr[i + 1:])'],
  ['fn next_permutation(arr: &mut [i32]) {', '    let mut i = arr.len() as isize - 2;', '    while i >= 0 && arr[i as usize] >= arr[i as usize + 1] { i -= 1; }', '    if i >= 0 { let mut j = arr.len() - 1; while arr[j] <= arr[i as usize] { j -= 1; } arr.swap(i as usize, j); }', '    arr[(i + 1) as usize..].reverse();', '}'],
  ['void nextPermutation(int arr[], int n) {', '    int i = n - 2; while (i >= 0 && arr[i] >= arr[i + 1]) i--;', '    if (i >= 0) { int j = n - 1; while (arr[j] <= arr[i]) j--; swap(&arr[i], &arr[j]); }', '    reverse(arr, i + 1, n - 1);', '}'],
  ['static void NextPermutation(int[] arr) {', '    int i = arr.Length - 2; while (i >= 0 && arr[i] >= arr[i + 1]) i--;', '    if (i >= 0) { int j = arr.Length - 1; while (arr[j] <= arr[i]) j--; (arr[i], arr[j]) = (arr[j], arr[i]); }', '    Array.Reverse(arr, i + 1, arr.Length - i - 1);', '}'],
  ['static void nextPermutation(int[] arr) {', '    int i = arr.length - 2; while (i >= 0 && arr[i] >= arr[i + 1]) i--;', '    if (i >= 0) { int j = arr.length - 1; while (arr[j] <= arr[i]) j--; swap(arr, i, j); }', '    reverse(arr, i + 1, arr.length - 1);', '}']
);
const nextPermutation = buildEngine(
  { catalogNumber: 47, id: 'next-permutation', name: 'Next Permutation', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Lexicographic Step', tags: ['combinatorics', 'in-place', 'suffix-reverse'], summary: 'Computes the next lexicographically greater permutation in-place by finding the rightmost ascent i, swapping with the smallest larger suffix element j, and reversing [i+1..n-1].', pseudocode: ['find rightmost i with A[i] < A[i+1]', 'find rightmost j with A[j] > A[i]', 'swap(A[i], A[j])', 'reverse(A[i+1..n-1])'] },
  nextPermCode, 'array', { array: [1, 3, 5, 4, 2] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [1, 3, 5, 4, 2], 3, 9);
    const rec = createTraceRecorder('array', nextPermCode);
    let i = arr.length - 2;
    while (i >= 0 && arr[i] >= arr[i + 1]) i--;
    rec.push({
      arrayState: arr, activePointers: { pivot: Math.max(0, i) }, highlights: i >= 0 ? [{ id: i, role: 'pivot' }] : [], line: 3, cmp: arr.length - 1 - i,
      variables: { pivotIdx: i, pivotVal: i >= 0 ? arr[i] : 'none' }, narration: i >= 0 ? `Rightmost ascent pivot found at i=${i} (${arr[i]} < ${arr[i + 1]}).` : 'Array is fully descending; reversing resets to smallest.',
      gameStep: i >= 0 ? { instruction: `Click the rightmost pivot index i where arr[i] < arr[i+1]!`, type: 'select-node', targets: [i], hint: `Scan from right: ${arr[i]} < ${arr[i + 1]} at index ${i}.`, xpReward: 35 } : undefined,
    });
    if (i >= 0) {
      let j = arr.length - 1; while (arr[j] <= arr[i]) j--;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      rec.push({ arrayState: arr, highlights: [{ id: i, role: 'swap' }, { id: j, role: 'swap' }], line: 7, swp: 1, variables: { swapped: `${i} ↔ ${j}` }, narration: `Swapped pivot [${i}] with next-larger suffix element [${j}].` });
    }
    let l = i + 1, r = arr.length - 1; while (l < r) { [arr[l], arr[r]] = [arr[r], arr[l]]; l++; r--; }
    rec.push({ arrayState: arr, highlights: arr.map((_, idx) => ({ id: idx, role: 'sorted' })), line: 8, swp: 1, variables: { nextPerm: `[${arr.join(', ')}]` }, narration: `Reversed suffix [${i + 1}..${arr.length - 1}] → [${arr.join(', ')}].` });
    return rec.getFrames();
  }
);

// #48 Fisher-Yates Shuffle
const fyCode = makeCodeMap(
  ['def shuffle(arr):', '    for i in range(len(arr) - 1, 0, -1):', '        j = random.randint(0, i)', '        arr[i], arr[j] = arr[j], arr[i]'],
  ['fn shuffle(arr: &mut [i32]) {', '    for i in (1..arr.len()).rev() {', '        let j = rng.gen_range(0..=i);', '        arr.swap(i, j);', '    }', '}'],
  ['void shuffle(int arr[], int n) {', '    for (int i = n - 1; i > 0; i--) {', '        int j = rand() % (i + 1);', '        swap(&arr[i], &arr[j]);', '    }', '}'],
  ['static void Shuffle(int[] arr) {', '    for (int i = arr.Length - 1; i > 0; i--) {', '        int j = rng.Next(i + 1);', '        (arr[i], arr[j]) = (arr[j], arr[i]);', '    }', '}'],
  ['static void shuffle(int[] arr) {', '    for (int i = arr.length - 1; i > 0; i--) {', '        int j = rng.nextInt(i + 1);', '        swap(arr, i, j);', '    }', '}']
);
const fisherYates = buildEngine(
  { catalogNumber: 48, id: 'fisher-yates-shuffle', name: 'Fisher-Yates (Knuth) Shuffle', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Uniform Permuter', tags: ['randomized', 'unbiased', 'in-place'], summary: 'Produces every permutation with strictly uniform probability 1/n! by swapping arr[i] with a random index j in [0..i].', pseudocode: ['for i from n-1 down to 1:', '  j ← random(0, i)', '  swap(A[i], A[j])'] },
  fyCode, 'array', { array: [10, 20, 30, 40, 50, 60, 70] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [10, 20, 30, 40, 50, 60, 70], 3, 10);
    const rec = createTraceRecorder('array', fyCode);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = (i * 5 + 3) % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
      rec.push({
        arrayState: arr, activePointers: { i, j }, highlights: [{ id: i, role: 'sorted' }, { id: j, role: 'swap' }], line: 4, swp: 1,
        variables: { i, j, permutations: `${arr.length}!` }, narration: `Swapped arr[${i}] with random index j=${j} in [0..${i}].`,
        gameStep: i === arr.length - 1 ? { instruction: 'To keep Fisher-Yates unbiased, j must be chosen uniformly from:', type: 'choose-option', targets: [i], options: [{ id: '0i', label: '[0 .. i]' }, { id: '0n', label: '[0 .. n-1]' }], correctOptionId: '0i', hint: 'Picking from [0..n-1] produces n^n outcomes instead of n!.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

export const CAT03_ARRAYS_ENGINES: AlgorithmEngine[] = [
  kadane,
  prefixSum,
  differenceArray,
  fixedSlidingWindow,
  varSlidingWindow,
  twoPointers,
  threeSum,
  containerWater,
  trappingRainWater,
  boyerMooreVote,
  dutchNationalFlag,
  arrayRotation,
  nextPermutation,
  fisherYates,
];
