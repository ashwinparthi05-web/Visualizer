import { AlgorithmCodeMap, AlgorithmEngine, Difficulty } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Searching & Selection';
const SORTED_ARR = [7, 14, 21, 29, 36, 44, 53, 68, 79, 91];
const UNSORTED_ARR = [42, 17, 68, 29, 53, 11, 79, 34];

function searchCode(name: string, py: string[], rs: string[], c: string[], cs: string[], java: string[]): AlgorithmCodeMap {
  return makeCodeMap(
    [`def ${name}(arr, target):`, ...py],
    [`fn ${name}(arr: &[i32], target: i32) -> isize {`, ...rs, '}'],
    [`int ${name}(int arr[], int n, int target) {`, ...c, '}'],
    [`static int ${name}(int[] arr, int target) {`, ...cs, '}'],
    [`static int ${name}(int[] arr, int target) {`, ...java, '}']
  );
}

function makeSearchEngine(
  num: number, id: string, name: string, difficulty: Difficulty,
  time: { best: string; average: string; worst: string }, space: string,
  gameModeTitle: string, tags: string[], summary: string, pseudocode: string[],
  code: AlgorithmCodeMap, sortedDefault: boolean, defaultTarget: number,
  runner: (arr: number[], target: number, rec: ReturnType<typeof createTraceRecorder>) => void
): AlgorithmEngine {
  const defArr = sortedDefault ? SORTED_ARR : UNSORTED_ARR;
  return buildEngine(
    { catalogNumber: num, id, name, category: CAT, difficulty, timeComplexity: time, spaceComplexity: space, visualType: 'array', gameModeTitle, tags, summary, pseudocode },
    code, 'array-target', { array: defArr, target: defaultTarget },
    (input) => {
      const base = sanitizeNumberArray(input.array, defArr, 3, 12);
      const arr = sortedDefault ? [...base].sort((a, b) => a - b) : base;
      const target = Number.isFinite(input.target) ? Math.round(Number(input.target)) : defaultTarget;
      const rec = createTraceRecorder('array', code);
      rec.push({ arrayState: arr, line: 1, variables: { target, n: arr.length }, narration: `${name}: searching for target = ${target}.` });
      runner(arr, target, rec);
      return rec.getFrames();
    }
  );
}

// #21 Linear Search
const linearSearch = makeSearchEngine(
  21, 'linear-search', 'Linear Search', 'Beginner',
  { best: 'O(1)', average: 'O(n)', worst: 'O(n)' }, 'O(1)', 'Sequential Scanner',
  ['scan', 'unsorted', 'baseline'],
  'Checks every element sequentially from index 0 until locating the target or reaching the end.',
  ['for i from 0 to n-1:', '  if A[i] == target: return i', 'return -1'],
  searchCode('linear_search',
    ['    for i, x in enumerate(arr):', '        if x == target: return i', '    return -1'],
    ['    for (i, &x) in arr.iter().enumerate() { if x == target { return i as isize; } }', '    -1'],
    ['    for (int i = 0; i < n; i++) if (arr[i] == target) return i;', '    return -1;'],
    ['    for (int i = 0; i < arr.Length; i++) if (arr[i] == target) return i;', '    return -1;'],
    ['    for (int i = 0; i < arr.length; i++) if (arr[i] == target) return i;', '    return -1;']
  ),
  false, 53,
  (arr, target, rec) => {
    for (let i = 0; i < arr.length; i++) {
      const hit = arr[i] === target;
      rec.push({
        arrayState: arr, activePointers: { i }, highlights: [{ id: i, role: hit ? 'sorted' : 'compare' }], line: 2, cmp: 1,
        variables: { i, 'arr[i]': arr[i], target }, narration: hit ? `Found target ${target} at index ${i}!` : `arr[${i}]=${arr[i]} ≠ ${target}.`,
        gameStep: i === 2 || hit ? { instruction: `Inspect arr[${i}]=${arr[i]} for target ${target}. Match or continue?`, type: 'choose-option', targets: [i], options: [{ id: 'found', label: 'Found! Return i' }, { id: 'next', label: 'Continue Scan' }], correctOptionId: hit ? 'found' : 'next', hint: `Compare ${arr[i]} == ${target}.`, xpReward: 20 } : undefined,
      });
      if (hit) return;
    }
    rec.push({ arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'error' })), line: 3, variables: { result: -1 }, narration: `Target ${target} not found; return -1.` });
  }
);

// #22 Sentinel Linear Search
const sentinelLinearSearch = makeSearchEngine(
  22, 'sentinel-linear-search', 'Sentinel Linear Search', 'Beginner',
  { best: 'O(1)', average: 'O(n)', worst: 'O(n)' }, 'O(1)', 'Guard Rail Scan',
  ['sentinel', 'branch-reduction', 'scan'],
  'Temporarily writes the target at arr[n-1] so the inner loop omits the bounds check (i < n), checking once at the end.',
  ['last ← A[n-1]; A[n-1] ← target', 'i ← 0; while A[i] != target: i++', 'restore A[n-1]; check i < n-1 or last == target'],
  searchCode('sentinel_search',
    ['    last = arr[-1]; arr[-1] = target', '    i = 0', '    while arr[i] != target: i += 1', '    arr[-1] = last', '    return i if i < len(arr) - 1 or last == target else -1'],
    ['    let n = arr.len(); let last = arr[n - 1];', '    let mut i = 0; while i < n && arr[i] != target { i += 1; }', '    if i < n - 1 || last == target { i as isize } else { -1 }'],
    ['    int last = arr[n - 1]; arr[n - 1] = target; int i = 0;', '    while (arr[i] != target) i++;', '    arr[n - 1] = last;', '    return (i < n - 1 || last == target) ? i : -1;'],
    ['    int n = arr.Length, last = arr[n - 1]; arr[n - 1] = target; int i = 0;', '    while (arr[i] != target) i++;', '    arr[n - 1] = last;', '    return (i < n - 1 || last == target) ? i : -1;'],
    ['    int n = arr.length, last = arr[n - 1]; arr[n - 1] = target; int i = 0;', '    while (arr[i] != target) i++;', '    arr[n - 1] = last;', '    return (i < n - 1 || last == target) ? i : -1;']
  ),
  false, 11,
  (arr, target, rec) => {
    const n = arr.length, last = arr[n - 1];
    arr[n - 1] = target;
    rec.push({
      arrayState: arr, activePointers: { sentinel: n - 1 }, highlights: [{ id: n - 1, role: 'pivot' }], line: 1, swp: 1,
      variables: { savedLast: last, sentinel: target }, narration: `Saved last=${last} and placed sentinel ${target} at arr[${n - 1}].`,
      gameStep: { instruction: 'Which per-iteration check does the sentinel eliminate inside the while loop?', type: 'choose-option', targets: [n - 1], options: [{ id: 'bounds', label: 'Bounds check (i < n)' }, { id: 'eq', label: 'Value equality check' }], correctOptionId: 'bounds', hint: 'The loop is guaranteed to hit the sentinel at arr[n-1].', xpReward: 25 },
    });
    let i = 0;
    while (arr[i] !== target) {
      rec.push({ arrayState: arr, activePointers: { i, sentinel: n - 1 }, highlights: [{ id: i, role: 'compare' }], line: 3, cmp: 1, variables: { i, 'arr[i]': arr[i] }, narration: `arr[${i}]=${arr[i]} ≠ ${target} (no bounds check needed).` });
      i++;
    }
    arr[n - 1] = last;
    const found = i < n - 1 || last === target;
    rec.push({ arrayState: arr, highlights: [{ id: i, role: found ? 'sorted' : 'error' }], line: 5, variables: { result: found ? i : -1, restoredLast: last }, narration: `Restored arr[${n - 1}]=${last}. Result: ${found ? i : -1}.` });
  }
);

// #23 Binary Search (Iterative)
const binarySearchIter = makeSearchEngine(
  23, 'binary-search-iterative', 'Binary Search (Iterative)', 'Beginner',
  { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, 'O(1)', 'Midpoint Sniper',
  ['logarithmic', 'sorted-input', 'two-pointer'],
  'Halves the search interval every iteration using low, mid, and high pointers in O(1) space.',
  ['lo ← 0; hi ← n-1', 'while lo <= hi:', '  mid ← floor((lo + hi) / 2)', '  narrow half or return mid'],
  searchCode('binary_search',
    ['    lo, hi = 0, len(arr) - 1', '    while lo <= hi:', '        mid = (lo + hi) // 2', '        if arr[mid] == target: return mid', '        elif arr[mid] < target: lo = mid + 1', '        else: hi = mid - 1', '    return -1'],
    ['    let (mut lo, mut hi) = (0isize, arr.len() as isize - 1);', '    while lo <= hi {', '        let mid = lo + (hi - lo) / 2;', '        if arr[mid as usize] == target { return mid; }', '        else if arr[mid as usize] < target { lo = mid + 1; } else { hi = mid - 1; }', '    }', '    -1'],
    ['    int lo = 0, hi = n - 1;', '    while (lo <= hi) {', '        int mid = lo + (hi - lo) / 2;', '        if (arr[mid] == target) return mid;', '        else if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;', '    }', '    return -1;'],
    ['    int lo = 0, hi = arr.Length - 1;', '    while (lo <= hi) {', '        int mid = lo + (hi - lo) / 2;', '        if (arr[mid] == target) return mid;', '        else if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;', '    }', '    return -1;'],
    ['    int lo = 0, hi = arr.length - 1;', '    while (lo <= hi) {', '        int mid = lo + (hi - lo) / 2;', '        if (arr[mid] == target) return mid;', '        else if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;', '    }', '    return -1;']
  ),
  true, 68,
  (arr, target, rec) => {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      rec.push({
        arrayState: arr, activePointers: { lo, hi }, highlights: arr.map((_, i) => ({ id: i, role: i < lo || i > hi ? 'visited' : 'frontier' })),
        line: 3, variables: { lo, hi, mid, target }, narration: `Compute midpoint of [${lo}..${hi}] → mid = ${mid}.`,
        gameStep: { instruction: `Window is [${lo}..${hi}]. Click the midpoint index bar!`, type: 'select-node', targets: [mid], hint: `floor((${lo} + ${hi}) / 2) = ${mid}.`, xpReward: 30 },
      });
      const hit = arr[mid] === target;
      rec.push({ arrayState: arr, activePointers: { lo, mid, hi }, highlights: [{ id: mid, role: hit ? 'sorted' : 'compare' }], line: 4, cmp: 1, variables: { mid, 'arr[mid]': arr[mid], target }, narration: hit ? `Match! arr[${mid}] == ${target}.` : `arr[${mid}]=${arr[mid]} ${arr[mid] < target ? '<' : '>'} ${target}.` });
      if (hit) return;
      if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
    rec.push({ arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'error' })), line: 7, variables: { result: -1 }, narration: `Not found; return -1.` });
  }
);

// #24 Binary Search (Recursive)
const binarySearchRec = makeSearchEngine(
  24, 'binary-search-recursive', 'Binary Search (Recursive)', 'Beginner',
  { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, 'O(log n)', 'Call-Stack Bisect',
  ['recursion', 'divide-conquer', 'logarithmic'],
  'Expresses binary search as a clean recursive divide-and-conquer function using O(log n) call stack depth.',
  ['if lo > hi: return -1', 'mid ← (lo + hi) / 2', 'if A[mid] == target: return mid', 'recurse left or right'],
  searchCode('bsearch_rec',
    ['    def go(lo, hi):', '        if lo > hi: return -1', '        mid = (lo + hi) // 2', '        if arr[mid] == target: return mid', '        return go(mid + 1, hi) if arr[mid] < target else go(lo, mid - 1)', '    return go(0, len(arr) - 1)'],
    ['    fn go(arr: &[i32], t: i32, lo: isize, hi: isize) -> isize {', '        if lo > hi { return -1; }', '        let mid = (lo + hi) / 2;', '        if arr[mid as usize] == t { return mid; }', '        if arr[mid as usize] < t { go(arr, t, mid + 1, hi) } else { go(arr, t, lo, mid - 1) }', '    }'],
    ['    if (lo > hi) return -1;', '    int mid = (lo + hi) / 2;', '    if (arr[mid] == target) return mid;', '    return arr[mid] < target ? go(arr, mid+1, hi, target) : go(arr, lo, mid-1, target);'],
    ['    if (lo > hi) return -1;', '    int mid = (lo + hi) / 2;', '    if (arr[mid] == target) return mid;', '    return arr[mid] < target ? Go(arr, mid+1, hi, target) : Go(arr, lo, mid-1, target);'],
    ['    if (lo > hi) return -1;', '    int mid = (lo + hi) / 2;', '    if (arr[mid] == target) return mid;', '    return arr[mid] < target ? go(arr, mid+1, hi, target) : go(arr, lo, mid-1, target);']
  ),
  true, 29,
  (arr, target, rec) => {
    const stack: string[] = [];
    const go = (lo: number, hi: number) => {
      stack.push(`go(${lo}, ${hi})`);
      if (lo > hi) { rec.push({ arrayState: arr, line: 2, callStack: stack, variables: { lo, hi, result: -1 }, narration: 'Base case lo > hi → return -1.' }); stack.pop(); return; }
      const mid = (lo + hi) >> 1;
      const hit = arr[mid] === target;
      rec.push({
        arrayState: arr, activePointers: { lo, mid, hi }, highlights: [{ id: mid, role: hit ? 'sorted' : 'compare' }],
        line: 4, cmp: 1, callStack: stack, variables: { lo, mid, hi, 'arr[mid]': arr[mid], depth: stack.length },
        narration: hit ? `Base hit at depth ${stack.length}: arr[${mid}] == ${target}!` : `Recurse ${arr[mid] < target ? 'right' : 'left'} half from [${lo}..${hi}].`,
        gameStep: !hit ? { instruction: `arr[${mid}]=${arr[mid]} vs target=${target}. Which recursive branch?`, type: 'choose-option', targets: [mid], options: [{ id: 'left', label: `go(${lo}, ${mid - 1})` }, { id: 'right', label: `go(${mid + 1}, ${hi})` }], correctOptionId: arr[mid] < target ? 'right' : 'left', hint: `Compare ${arr[mid]} with ${target}.`, xpReward: 25 } : undefined,
      });
      if (!hit) { if (arr[mid] < target) go(mid + 1, hi); else go(lo, mid - 1); }
      stack.pop();
    };
    go(0, arr.length - 1);
  }
);

// #25 Lower / Upper Bound
const lowerUpperBound = makeSearchEngine(
  25, 'lower-upper-bound', 'Lower Bound / Upper Bound Search', 'Intermediate',
  { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, 'O(1)', 'Boundary Finder',
  ['duplicates', 'bisect-left', 'binary-search'],
  'Finds the first index where A[i] >= target (lower bound) or A[i] > target (upper bound) in sorted arrays.',
  ['lo ← 0; hi ← n', 'while lo < hi:', '  mid ← (lo + hi) / 2', '  if A[mid] < target: lo ← mid + 1 else hi ← mid', 'return lo'],
  searchCode('lower_bound',
    ['    lo, hi = 0, len(arr)', '    while lo < hi:', '        mid = (lo + hi) // 2', '        if arr[mid] < target: lo = mid + 1', '        else: hi = mid', '    return lo'],
    ['    let (mut lo, mut hi) = (0, arr.len());', '    while lo < hi { let m = (lo + hi) / 2; if arr[m] < target { lo = m + 1; } else { hi = m; } }', '    lo as isize'],
    ['    int lo = 0, hi = n;', '    while (lo < hi) { int m = (lo + hi) / 2; if (arr[m] < target) lo = m + 1; else hi = m; }', '    return lo;'],
    ['    int lo = 0, hi = arr.Length;', '    while (lo < hi) { int m = (lo + hi) / 2; if (arr[m] < target) lo = m + 1; else hi = m; }', '    return lo;'],
    ['    int lo = 0, hi = arr.length;', '    while (lo < hi) { int m = (lo + hi) / 2; if (arr[m] < target) lo = m + 1; else hi = m; }', '    return lo;']
  ),
  true, 40,
  (arr, target, rec) => {
    let lo = 0, hi = arr.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      rec.push({
        arrayState: arr, activePointers: { lo, mid, hi: Math.min(hi, arr.length - 1) }, highlights: [{ id: mid, role: 'compare' }],
        line: 4, cmp: 1, variables: { lo, mid, hi, target, 'arr[mid]': arr[mid] }, narration: `Lower bound check: arr[${mid}]=${arr[mid]} < ${target}?`,
        gameStep: lo === 0 ? { instruction: `Does lower_bound(target) return the first index >= target or > target?`, type: 'choose-option', targets: [mid], options: [{ id: 'ge', label: 'First index >= target' }, { id: 'gt', label: 'First index > target' }], correctOptionId: 'ge', hint: 'Upper bound uses >; lower bound uses >=.', xpReward: 25 } : undefined,
      });
      if (arr[mid] < target) lo = mid + 1; else hi = mid;
    }
    rec.push({ arrayState: arr, highlights: [{ id: Math.min(lo, arr.length - 1), role: 'sorted' }], line: 6, variables: { lowerBound: lo, target }, narration: `Lower bound for ${target} is index ${lo}.` });
  }
);

// #26 Jump Search
const jumpSearch = makeSearchEngine(
  26, 'jump-search', 'Jump Search (Block Search)', 'Beginner',
  { best: 'O(1)', average: 'O(√n)', worst: 'O(√n)' }, 'O(1)', 'Block Hopper',
  ['sqrt-n', 'sorted-input', 'block'],
  'Jumps ahead in fixed blocks of size √n until overshooting the target, then runs a short linear scan inside that block.',
  ['step ← floor(√n)', 'jump while A[min(step, n)-1] < target', 'linear scan [prev..step]'],
  searchCode('jump_search',
    ['    import math', '    n, step, prev = len(arr), int(math.sqrt(len(arr))), 0', '    while arr[min(step, n) - 1] < target:', '        prev, step = step, step + int(math.sqrt(n))', '        if prev >= n: return -1', '    for i in range(prev, min(step, n)):', '        if arr[i] == target: return i', '    return -1'],
    ['    let (n, mut step, mut prev) = (arr.len(), (arr.len() as f64).sqrt() as usize, 0);', '    while arr[step.min(n) - 1] < target { prev = step; step += (n as f64).sqrt() as usize; if prev >= n { return -1; } }', '    for i in prev..step.min(n) { if arr[i] == target { return i as isize; } }', '    -1'],
    ['    int step = (int)sqrt(n), prev = 0;', '    while (arr[(step < n ? step : n) - 1] < target) { prev = step; step += (int)sqrt(n); if (prev >= n) return -1; }', '    for (int i = prev; i < n && i < step; i++) if (arr[i] == target) return i;', '    return -1;'],
    ['    int n = arr.Length, step = (int)Math.Sqrt(n), prev = 0;', '    while (arr[Math.Min(step, n) - 1] < target) { prev = step; step += (int)Math.Sqrt(n); if (prev >= n) return -1; }', '    for (int i = prev; i < Math.Min(step, n); i++) if (arr[i] == target) return i;', '    return -1;'],
    ['    int n = arr.length, step = (int)Math.sqrt(n), prev = 0;', '    while (arr[Math.min(step, n) - 1] < target) { prev = step; step += (int)Math.sqrt(n); if (prev >= n) return -1; }', '    for (int i = prev; i < Math.min(step, n); i++) if (arr[i] == target) return i;', '    return -1;']
  ),
  true, 68,
  (arr, target, rec) => {
    const n = arr.length, bSize = Math.max(1, Math.floor(Math.sqrt(n)));
    let prev = 0, step = bSize;
    while (arr[Math.min(step, n) - 1] < target) {
      const idx = Math.min(step, n) - 1;
      rec.push({ arrayState: arr, activePointers: { blockEnd: idx }, highlights: [{ id: idx, role: 'pivot' }], line: 3, cmp: 1, variables: { blockSize: bSize, prev, step, val: arr[idx] }, narration: `Block end arr[${idx}]=${arr[idx]} < ${target} → jump +${bSize}.` });
      prev = step; step += bSize;
      if (prev >= n) { rec.push({ arrayState: arr, line: 5, variables: { result: -1 }, narration: 'Jumped past end → return -1.' }); return; }
    }
    rec.push({
      arrayState: arr, highlights: Array.from({ length: Math.min(step, n) - prev }, (_, t) => ({ id: prev + t, role: 'frontier' as const })), line: 6,
      variables: { block: `[${prev}..${Math.min(step, n) - 1}]`, target }, narration: `Overshot at [${Math.min(step, n) - 1}]! Scan linearly inside [${prev}..${Math.min(step, n) - 1}].`,
      gameStep: { instruction: 'Optimal fixed block jump size for array length n is:', type: 'choose-option', targets: [], options: [{ id: 'sqrt', label: '√n' }, { id: 'log', label: 'log n' }], correctOptionId: 'sqrt', hint: 'Balancing n/b jumps + b scans minimizes at b = √n.', xpReward: 25 },
    });
    for (let i = prev; i < Math.min(step, n); i++) {
      const hit = arr[i] === target;
      rec.push({ arrayState: arr, activePointers: { i }, highlights: [{ id: i, role: hit ? 'sorted' : 'compare' }], line: 7, cmp: 1, variables: { i, 'arr[i]': arr[i] }, narration: hit ? `Found ${target} at index ${i}!` : `Scan [${i}]=${arr[i]}.` });
      if (hit) return;
    }
  }
);

// #27 Interpolation Search
const interpolationSearch = makeSearchEngine(
  27, 'interpolation-search', 'Interpolation Search', 'Intermediate',
  { best: 'O(1)', average: 'O(log log n)', worst: 'O(n)' }, 'O(1)', 'Value Estimator',
  ['uniform-data', 'probe', 'sorted-input'],
  'Estimates the target position linearly using value interpolation instead of always picking the exact midpoint.',
  ['pos ← lo + ((target - A[lo]) * (hi - lo)) / (A[hi] - A[lo])', 'narrow [lo..hi] based on A[pos]'],
  searchCode('interpolation_search',
    ['    lo, hi = 0, len(arr) - 1', '    while lo <= hi and arr[lo] <= target <= arr[hi]:', '        pos = lo + (target - arr[lo]) * (hi - lo) // max(1, arr[hi] - arr[lo])', '        if arr[pos] == target: return pos', '        if arr[pos] < target: lo = pos + 1', '        else: hi = pos - 1', '    return -1'],
    ['    let (mut lo, mut hi) = (0usize, arr.len() - 1);', '    while lo <= hi && target >= arr[lo] && target <= arr[hi] {', '        let pos = lo + ((target - arr[lo]) as usize * (hi - lo)) / ((arr[hi] - arr[lo]).max(1) as usize);', '        if arr[pos] == target { return pos as isize; }', '        if arr[pos] < target { lo = pos + 1; } else { hi = pos - 1; }', '    }', '    -1'],
    ['    int lo = 0, hi = n - 1;', '    while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {', '        int pos = lo + (target - arr[lo]) * (hi - lo) / (arr[hi] - arr[lo]);', '        if (arr[pos] == target) return pos;', '        if (arr[pos] < target) lo = pos + 1; else hi = pos - 1;', '    }', '    return -1;'],
    ['    int lo = 0, hi = arr.Length - 1;', '    while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {', '        int pos = lo + (target - arr[lo]) * (hi - lo) / Math.Max(1, arr[hi] - arr[lo]);', '        if (arr[pos] == target) return pos;', '        if (arr[pos] < target) lo = pos + 1; else hi = pos - 1;', '    }', '    return -1;'],
    ['    int lo = 0, hi = arr.length - 1;', '    while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {', '        int pos = lo + (target - arr[lo]) * (hi - lo) / Math.max(1, arr[hi] - arr[lo]);', '        if (arr[pos] == target) return pos;', '        if (arr[pos] < target) lo = pos + 1; else hi = pos - 1;', '    }', '    return -1;']
  ),
  true, 79,
  (arr, target, rec) => {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi && target >= arr[lo] && target <= arr[hi]) {
      const denom = Math.max(1, arr[hi] - arr[lo]);
      const pos = Math.min(hi, Math.max(lo, lo + Math.floor(((target - arr[lo]) * (hi - lo)) / denom)));
      const hit = arr[pos] === target;
      rec.push({
        arrayState: arr, activePointers: { lo, probe: pos, hi }, highlights: [{ id: pos, role: hit ? 'sorted' : 'pivot' }],
        line: 3, cmp: 1, variables: { lo, hi, probe: pos, 'arr[pos]': arr[pos] },
        narration: hit ? `Direct hit! Estimated probe pos=${pos} equals ${target}!` : `Interpolated probe pos=${pos} (${arr[pos]}).`,
        gameStep: lo === 0 ? { instruction: `On uniformly distributed data, Interpolation Search averages:`, type: 'choose-option', targets: [pos], options: [{ id: 'll', label: 'O(log log n)' }, { id: 'n', label: 'O(n)' }], correctOptionId: 'll', hint: 'Linear value estimation shrinks the range super-exponentially.', xpReward: 30 } : undefined,
      });
      if (hit) return;
      if (arr[pos] < target) lo = pos + 1; else hi = pos - 1;
    }
    rec.push({ arrayState: arr, line: 7, variables: { result: -1 }, narration: `Target ${target} not found.` });
  }
);

// #28 Exponential Search
const exponentialSearch = makeSearchEngine(
  28, 'exponential-search', 'Exponential Search', 'Intermediate',
  { best: 'O(1)', average: 'O(log i)', worst: 'O(log i)' }, 'O(1)', 'Range Doubler',
  ['unbounded', 'binary-search', 'doubling'],
  'Doubles probe index (1, 2, 4, 8...) to bracket the target quickly, then runs Binary Search inside [bound/2 .. min(bound, n-1)].',
  ['bound ← 1; while bound < n and A[bound] < target: bound *= 2', 'binarySearch(A, bound/2, min(bound, n-1), target)'],
  searchCode('exponential_search',
    ['    if arr[0] == target: return 0', '    bound = 1', '    while bound < len(arr) and arr[bound] < target: bound *= 2', '    return binary_search(arr, bound // 2, min(bound, len(arr) - 1), target)'],
    ['    if arr[0] == target { return 0; }', '    let mut b = 1; while b < arr.len() && arr[b] < target { b *= 2; }', '    binary_search(arr, b / 2, b.min(arr.len() - 1), target)'],
    ['    if (arr[0] == target) return 0;', '    int b = 1; while (b < n && arr[b] < target) b *= 2;', '    return bsearch(arr, b / 2, min(b, n - 1), target);'],
    ['    if (arr[0] == target) return 0;', '    int b = 1; while (b < arr.Length && arr[b] < target) b *= 2;', '    return BSearch(arr, b / 2, Math.Min(b, arr.Length - 1), target);'],
    ['    if (arr[0] == target) return 0;', '    int b = 1; while (b < arr.length && arr[b] < target) b *= 2;', '    return bsearch(arr, b / 2, Math.min(b, arr.length - 1), target);']
  ),
  true, 68,
  (arr, target, rec) => {
    let b = 1;
    while (b < arr.length && arr[b] < target) {
      rec.push({ arrayState: arr, activePointers: { bound: b }, highlights: [{ id: b, role: 'pivot' }], line: 3, cmp: 1, variables: { bound: b, 'arr[bound]': arr[b] }, narration: `Double probe: arr[${b}]=${arr[b]} < ${target} → bound = ${b * 2}.` });
      b *= 2;
    }
    let lo = Math.floor(b / 2), hi = Math.min(b, arr.length - 1);
    rec.push({
      arrayState: arr, highlights: Array.from({ length: hi - lo + 1 }, (_, t) => ({ id: lo + t, role: 'frontier' as const })), line: 4,
      variables: { window: `[${lo}..${hi}]`, target }, narration: `Target bracketed inside [${lo}..${hi}]. Running Binary Search.`,
      gameStep: { instruction: `Bound stopped at ${b}. Which lower bound starts the Binary Search?`, type: 'choose-option', targets: [lo], options: [{ id: 'half', label: `bound / 2 (${lo})` }, { id: 'zero', label: '0' }], correctOptionId: 'half', hint: 'We already know arr[bound/2] < target.', xpReward: 25 },
    });
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const hit = arr[mid] === target;
      rec.push({ arrayState: arr, activePointers: { lo, mid, hi }, highlights: [{ id: mid, role: hit ? 'sorted' : 'compare' }], line: 4, cmp: 1, variables: { lo, mid, hi }, narration: hit ? `Found ${target} at [${mid}]!` : `Probe [${mid}]=${arr[mid]}.` });
      if (hit) return;
      if (arr[mid] < target) lo = mid + 1; else hi = mid - 1;
    }
  }
);

// #29 Ternary Search
const ternarySearch = makeSearchEngine(
  29, 'ternary-search', 'Ternary Search', 'Intermediate',
  { best: 'O(1)', average: 'O(log₃ n)', worst: 'O(log₃ n)' }, 'O(1)', 'Three-Way Split',
  ['two-mids', 'unimodal', 'sorted-input'],
  'Splits the search interval into three equal thirds using m1 and m2, discarding two-thirds per iteration.',
  ['m1 ← lo + (hi-lo)/3; m2 ← hi - (hi-lo)/3', 'check A[m1], A[m2]', 'recurse into left, middle, or right third'],
  searchCode('ternary_search',
    ['    lo, hi = 0, len(arr) - 1', '    while lo <= hi:', '        m1 = lo + (hi - lo) // 3; m2 = hi - (hi - lo) // 3', '        if arr[m1] == target: return m1', '        if arr[m2] == target: return m2', '        if target < arr[m1]: hi = m1 - 1', '        elif target > arr[m2]: lo = m2 + 1', '        else: lo, hi = m1 + 1, m2 - 1', '    return -1'],
    ['    let (mut lo, mut hi) = (0isize, arr.len() as isize - 1);', '    while lo <= hi {', '        let (m1, m2) = (lo + (hi - lo) / 3, hi - (hi - lo) / 3);', '        if arr[m1 as usize] == target { return m1; }', '        if arr[m2 as usize] == target { return m2; }', '        if target < arr[m1 as usize] { hi = m1 - 1; } else if target > arr[m2 as usize] { lo = m2 + 1; } else { lo = m1 + 1; hi = m2 - 1; }', '    }', '    -1'],
    ['    int lo = 0, hi = n - 1;', '    while (lo <= hi) {', '        int m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;', '        if (arr[m1] == target) return m1; if (arr[m2] == target) return m2;', '        if (target < arr[m1]) hi = m1 - 1; else if (target > arr[m2]) lo = m2 + 1; else { lo = m1 + 1; hi = m2 - 1; }', '    }', '    return -1;'],
    ['    int lo = 0, hi = arr.Length - 1;', '    while (lo <= hi) {', '        int m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;', '        if (arr[m1] == target) return m1; if (arr[m2] == target) return m2;', '        if (target < arr[m1]) hi = m1 - 1; else if (target > arr[m2]) lo = m2 + 1; else { lo = m1 + 1; hi = m2 - 1; }', '    }', '    return -1;'],
    ['    int lo = 0, hi = arr.length - 1;', '    while (lo <= hi) {', '        int m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3;', '        if (arr[m1] == target) return m1; if (arr[m2] == target) return m2;', '        if (target < arr[m1]) hi = m1 - 1; else if (target > arr[m2]) lo = m2 + 1; else { lo = m1 + 1; hi = m2 - 1; }', '    }', '    return -1;']
  ),
  true, 44,
  (arr, target, rec) => {
    let lo = 0, hi = arr.length - 1;
    while (lo <= hi) {
      const m1 = lo + Math.floor((hi - lo) / 3);
      const m2 = hi - Math.floor((hi - lo) / 3);
      const hit1 = arr[m1] === target, hit2 = arr[m2] === target;
      const zone = target < arr[m1] ? 'left' : target > arr[m2] ? 'right' : 'mid';
      rec.push({
        arrayState: arr, activePointers: { m1, m2 }, highlights: [{ id: m1, role: hit1 ? 'sorted' : 'pivot' }, { id: m2, role: hit2 ? 'sorted' : 'compare' }],
        line: 3, cmp: 2, variables: { lo, m1, m2, hi, 'A[m1]': arr[m1], 'A[m2]': arr[m2] },
        narration: `Split [${lo}..${hi}] into thirds at m1=${m1} (${arr[m1]}) and m2=${m2} (${arr[m2]}).`,
        gameStep: !hit1 && !hit2 ? { instruction: `Target=${target}, A[m1]=${arr[m1]}, A[m2]=${arr[m2]}. Which third next?`, type: 'choose-option', targets: [m1, m2], options: [{ id: 'left', label: 'Left Third' }, { id: 'mid', label: 'Middle Third' }, { id: 'right', label: 'Right Third' }], correctOptionId: zone, hint: `Compare ${target} against ${arr[m1]} and ${arr[m2]}.`, xpReward: 30 } : undefined,
      });
      if (hit1 || hit2) return;
      if (zone === 'left') hi = m1 - 1; else if (zone === 'right') lo = m2 + 1; else { lo = m1 + 1; hi = m2 - 1; }
    }
  }
);

// #30 Fibonacci Search
const fibonacciSearch = makeSearchEngine(
  30, 'fibonacci-search', 'Fibonacci Search', 'Intermediate',
  { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, 'O(1)', 'Golden Ratio Probe',
  ['addition-only', 'fibonacci', 'sorted-input'],
  'Divides a sorted array using consecutive Fibonacci numbers—requiring only addition and subtraction, no division.',
  ['find smallest fibM >= n', 'probe i = min(offset + fibM2, n-1)', 'shrink Fibonacci triple left or right'],
  searchCode('fib_search',
    ['    f2, f1 = 0, 1; fm = f1 + f2', '    while fm < len(arr): f2, f1, fm = f1, fm, f1 + fm', '    offset = -1', '    while fm > 1:', '        i = min(offset + f2, len(arr) - 1)', '        if arr[i] < target: fm, f1, f2, offset = f1, f2, f1 - f2, i', '        elif arr[i] > target: fm, f1, f2 = f2, f1 - f2, f2 - (f1 - f2)', '        else: return i', '    return -1'],
    ['    let (mut f2, mut f1, mut fm) = (0, 1, 1);', '    while fm < arr.len() { f2 = f1; f1 = fm; fm = f1 + f2; }', '    let mut offset: isize = -1;', '    while fm > 1 {', '        let i = ((offset + f2 as isize) as usize).min(arr.len() - 1);', '        if arr[i] == target { return i as isize; }', '    }', '    -1'],
    ['    int f2 = 0, f1 = 1, fm = 1; while (fm < n) { f2 = f1; f1 = fm; fm = f1 + f2; }', '    int offset = -1;', '    while (fm > 1) { int i = min(offset + f2, n - 1); if (arr[i] == target) return i; }', '    return -1;'],
    ['    int f2 = 0, f1 = 1, fm = 1; while (fm < arr.Length) { f2 = f1; f1 = fm; fm = f1 + f2; }', '    int offset = -1;', '    while (fm > 1) { int i = Math.Min(offset + f2, arr.Length - 1); if (arr[i] == target) return i; }', '    return -1;'],
    ['    int f2 = 0, f1 = 1, fm = 1; while (fm < arr.length) { f2 = f1; f1 = fm; fm = f1 + f2; }', '    int offset = -1;', '    while (fm > 1) { int i = Math.min(offset + f2, arr.length - 1); if (arr[i] == target) return i; }', '    return -1;']
  ),
  true, 53,
  (arr, target, rec) => {
    let f2 = 0, f1 = 1, fm = 1;
    while (fm < arr.length) { f2 = f1; f1 = fm; fm = f1 + f2; }
    let offset = -1;
    while (fm > 1) {
      const i = Math.min(offset + f2, arr.length - 1);
      const hit = arr[i] === target;
      rec.push({
        arrayState: arr, activePointers: { i }, highlights: [{ id: i, role: hit ? 'sorted' : 'compare' }],
        line: 5, cmp: 1, variables: { fm, f1, f2, offset, probe: i, 'arr[i]': arr[i] },
        narration: hit ? `Fibonacci probe hit target ${target} at [${i}]!` : `Probe [${i}]=${arr[i]} using Fib(${f2}, ${f1}, ${fm}).`,
        gameStep: offset === -1 ? { instruction: 'Which arithmetic operation does Fibonacci Search avoid compared to Binary Search?', type: 'choose-option', targets: [i], options: [{ id: 'div', label: 'Division (/)' }, { id: 'add', label: 'Addition (+)' }], correctOptionId: 'div', hint: 'It splits using Fibonacci subtraction instead of / 2.', xpReward: 25 } : undefined,
      });
      if (hit) return;
      if (arr[i] < target) { fm = f1; f1 = f2; f2 = fm - f1; offset = i; }
      else { fm = f2; f1 = f1 - f2; f2 = fm - f1; }
    }
  }
);

// #31 Quickselect
const quickselect = makeSearchEngine(
  31, 'quickselect', 'Quickselect (k-th Smallest/Largest)', 'Intermediate',
  { best: 'O(n)', average: 'O(n)', worst: 'O(n²)' }, 'O(1)', 'Order Statistic Sniper',
  ['selection', 'partition', 'expected-linear'],
  'Finds the k-th smallest element in expected O(n) time by partitioning like Quick Sort but recursing into ONLY the side containing index k.',
  ['p ← partition(lo, hi)', 'if p == k: return A[p]', 'elif p < k: lo ← p + 1 else hi ← p - 1'],
  searchCode('quickselect',
    ['    lo, hi, k = 0, len(arr) - 1, target % len(arr)', '    while lo <= hi:', '        p = partition(arr, lo, hi)', '        if p == k: return arr[p]', '        elif p < k: lo = p + 1', '        else: hi = p - 1'],
    ['    let (mut lo, mut hi, k) = (0, arr.len() - 1, target as usize % arr.len());', '    loop {', '        let p = partition(arr, lo, hi);', '        if p == k { return arr[p] as isize; }', '        if p < k { lo = p + 1; } else { hi = p - 1; }', '    }'],
    ['    int lo = 0, hi = n - 1, k = target % n;', '    while (lo <= hi) { int p = partition(arr, lo, hi); if (p == k) return arr[p]; if (p < k) lo = p + 1; else hi = p - 1; }'],
    ['    int lo = 0, hi = arr.Length - 1, k = target % arr.Length;', '    while (lo <= hi) { int p = Partition(arr, lo, hi); if (p == k) return arr[p]; if (p < k) lo = p + 1; else hi = p - 1; }'],
    ['    int lo = 0, hi = arr.length - 1, k = target % arr.length;', '    while (lo <= hi) { int p = partition(arr, lo, hi); if (p == k) return arr[p]; if (p < k) lo = p + 1; else hi = p - 1; }']
  ),
  false, 3,
  (arr, target, rec) => {
    const k = Math.max(0, Math.min(arr.length - 1, Math.abs(target) % arr.length));
    let lo = 0, hi = arr.length - 1;
    let asked = false;
    while (lo <= hi) {
      const piv = arr[hi];
      let i = lo - 1;
      rec.push({
        arrayState: arr, activePointers: { lo, hi }, highlights: [{ id: hi, role: 'pivot' }, { id: k, role: 'frontier' }], line: 3,
        variables: { lo, hi, k, pivot: piv }, narration: `Partition [${lo}..${hi}] around pivot arr[${hi}]=${piv} seeking rank k=${k}.`,
      });
      for (let j = lo; j < hi; j++) {
        const move = arr[j] <= piv;
        rec.push({
          arrayState: arr, activePointers: { j, hi }, highlights: [{ id: j, role: move ? 'active' : 'compare' }, { id: hi, role: 'pivot' }], line: 3, cmp: 1,
          variables: { j, 'arr[j]': arr[j], pivot: piv, boundary: i }, narration: move ? `arr[${j}]=${arr[j]} <= ${piv} → move left of pivot.` : `arr[${j}]=${arr[j]} > ${piv} → keep right of pivot.`,
        });
        if (move) {
          i++;
          if (i !== j) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            rec.push({ arrayState: arr, activePointers: { i, j }, highlights: [{ id: i, role: 'swap' }, { id: j, role: 'swap' }, { id: hi, role: 'pivot' }], line: 3, swp: 1, variables: { swapped: `${i} ↔ ${j}` }, narration: `Swapped arr[${i}] and arr[${j}].` });
          }
        }
      }
      const p = i + 1;
      [arr[p], arr[hi]] = [arr[hi], arr[p]];
      const shouldAsk = !asked || p === k;
      if (shouldAsk) asked = true;
      rec.push({
        arrayState: arr, activePointers: { p, k }, highlights: [{ id: p, role: p === k ? 'sorted' : 'pivot' }], line: 4, swp: 1,
        variables: { k, pivotIdx: p, 'arr[p]': arr[p] }, narration: p === k ? `Found k=${k} smallest element: ${arr[p]}!` : `Pivot settled at ${p}; discard ${p < k ? 'left' : 'right'} side.`,
        gameStep: shouldAsk
          ? (p !== k
            ? { instruction: `Target rank k=${k}, pivot landed at p=${p}. Which side do we keep?`, type: 'choose-option', targets: [p], options: [{ id: 'left', label: `Left [${lo}..${p - 1}]` }, { id: 'right', label: `Right [${p + 1}..${hi}]` }], correctOptionId: p < k ? 'right' : 'left', hint: `Compare k (${k}) with p (${p}).`, xpReward: 30 }
            : { instruction: `Target rank k=${k}, pivot landed at p=${p}. Next action?`, type: 'choose-option', targets: [p], options: [{ id: 'done', label: `Return arr[${p}] = ${arr[p]}!` }, { id: 'rec', label: 'Keep partitioning' }], correctOptionId: 'done', hint: 'Exact match p == k terminates Quickselect immediately!', xpReward: 30 })
          : undefined,
      });
      if (p === k) return;
      if (p < k) lo = p + 1; else hi = p - 1;
    }
  }
);

// #32 Introselect
const introselect = makeSearchEngine(
  32, 'introselect', 'Introselect', 'Advanced',
  { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, 'O(1)', 'Fallback Selector',
  ['hybrid', 'worst-case-linear', 'cpp-nth-element'],
  'Runs Quickselect for speed but automatically switches to Median-of-Medians (or Heapsort) if recursion budget runs out, guaranteeing O(n) worst case.',
  ['depthLimit ← 2 * log2(n)', 'run Quickselect decrementing depthLimit', 'if depthLimit == 0: fallback to BFPRT'],
  searchCode('introselect',
    ['    limit = 2 * len(arr).bit_length()', '    while lo < hi:', '        if limit == 0: return bfprt(arr, lo, hi, k)', '        p = partition(arr, lo, hi); limit -= 1', '        if p == k: return arr[p]', '        lo, hi = (p + 1, hi) if p < k else (lo, p - 1)'],
    ['    let mut limit = 2 * (arr.len() as f64).log2() as usize;', '    if limit == 0 { return bfprt(arr, k); }', '    let p = partition(arr, lo, hi); limit -= 1;'],
    ['    if (depthLimit == 0) return bfprt(arr, lo, hi, k);', '    int p = partition(arr, lo, hi);', '    return p == k ? arr[p] : introselect(arr, p < k ? p+1 : lo, p < k ? hi : p-1, k, depthLimit - 1);'],
    ['    if (depthLimit == 0) return Bfprt(arr, lo, hi, k);', '    int p = Partition(arr, lo, hi);', '    return p == k ? arr[p] : Introselect(arr, p < k ? p+1 : lo, p < k ? hi : p-1, k, depthLimit - 1);'],
    ['    if (depthLimit == 0) return bfprt(arr, lo, hi, k);', '    int p = partition(arr, lo, hi);', '    return p == k ? arr[p] : introselect(arr, p < k ? p+1 : lo, p < k ? hi : p-1, k, depthLimit - 1);']
  ),
  false, 2,
  (arr, target, rec) => {
    const k = Math.max(0, Math.min(arr.length - 1, Math.abs(target) % arr.length));
    let lo = 0, hi = arr.length - 1;
    let budget = Math.max(1, Math.floor(Math.log2(arr.length)));
    let asked = false;
    rec.push({
      arrayState: arr, activePointers: { lo, hi, k }, line: 1,
      variables: { k, depthBudget: budget, range: `[${lo}..${hi}]` },
      narration: `Introselect searching for rank k=${k} with Quickselect depth budget = ${budget}.`,
      gameStep: { instruction: 'When Introselect exhausts its Quickselect depth budget, what does it fall back to?', type: 'choose-option', targets: [], options: [{ id: 'bfprt', label: 'Median of Medians (worst-case O(n))' }, { id: 'bubble', label: 'Bubble Sort' }], correctOptionId: 'bfprt', hint: 'To guarantee linear worst-case time.', xpReward: 30 },
    });
    while (lo <= hi) {
      if (lo === hi) {
        rec.push({ arrayState: arr, highlights: [{ id: lo, role: 'sorted' }], line: 5, variables: { k, kthValue: arr[lo], depthBudget: budget }, narration: `Narrowed to single element arr[${lo}] = ${arr[lo]}!` });
        return;
      }
      let pivotVal = arr[hi];
      let mode = 'Quickselect';
      if (budget <= 0) {
        mode = 'BFPRT Fallback';
        const meds: number[] = [];
        for (let g = lo; g <= hi; g += 5) {
          const grp = arr.slice(g, Math.min(hi + 1, g + 5)).sort((a, b) => a - b);
          meds.push(grp[grp.length >> 1]);
        }
        meds.sort((a, b) => a - b);
        pivotVal = meds[meds.length >> 1];
        const pIdx = arr.indexOf(pivotVal, lo);
        if (pIdx >= lo && pIdx <= hi) [arr[pIdx], arr[hi]] = [arr[hi], arr[pIdx]];
        rec.push({
          arrayState: arr, activePointers: { lo, hi, k }, highlights: [{ id: hi, role: 'pivot' }], line: 3, cmp: hi - lo + 1,
          variables: { mode, depthBudget: 0, medians: `[${meds.join(',')}]`, pivot: pivotVal },
          narration: `Budget exhausted! Switched to BFPRT Median-of-Medians pivot = ${pivotVal}.`,
        });
      }
      let i = lo - 1;
      for (let j = lo; j < hi; j++) {
        if (arr[j] <= pivotVal) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
      }
      const p = i + 1;
      [arr[p], arr[hi]] = [arr[hi], arr[p]];
      if (budget > 0) budget--;
      rec.push({
        arrayState: arr, activePointers: { p, k }, highlights: [{ id: p, role: p === k ? 'sorted' : 'compare' }], line: 4, cmp: hi - lo, swp: 1,
        variables: { mode, pivotIdx: p, 'arr[p]': arr[p], k, depthBudget: budget },
        narration: p === k ? `Found rank k=${k} element: ${arr[p]} (${mode})!` : `${mode} placed pivot ${arr[p]} at [${p}]; keep ${p < k ? 'right' : 'left'} half.`,
      });
      if (!asked) asked = true;
      if (p === k) return;
      if (p < k) lo = p + 1; else hi = p - 1;
    }
  }
);

// #33 Median of Medians (BFPRT)
const medianOfMedians = makeSearchEngine(
  33, 'median-of-medians', 'Median of Medians (BFPRT)', 'Expert',
  { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, 'O(log n)', 'Deterministic Pivot',
  ['bfprt', 'worst-case-linear', 'selection'],
  'Divides elements into groups of 5, takes the median of each group, and recursively picks the median of those medians to guarantee balanced splits.',
  ['split A into groups of 5', 'compute median of each group', 'pivot ← bfprt(medians, len/2)', 'partition A around pivot'],
  searchCode('bfprt',
    ['    if len(arr) <= 5: return sorted(arr)[k]', '    groups = [sorted(arr[i:i+5]) for i in range(0, len(arr), 5)]', '    medians = [g[len(g)//2] for g in groups]', '    pivot = bfprt(medians, len(medians)//2)', '    low = [x for x in arr if x < pivot]', '    high = [x for x in arr if x > pivot]', '    return pivot if k == len(low) else bfprt(low if k < len(low) else high, k)'],
    ['    let medians: Vec<i32> = arr.chunks(5).map(|c| median5(c)).collect();', '    let pivot = bfprt(&medians, medians.len() / 2);', '    // guaranteed 30%-70% balanced split'],
    ['    // Group into blocks of 5, find median of each block', '    // Recursively select median of medians as pivot', '    // Guarantees O(n) worst-case selection'],
    ['    // Group into blocks of 5, find median of each block', '    // Recursively select median of medians as pivot', '    // Guarantees O(n) worst-case selection'],
    ['    // Group into blocks of 5, find median of each block', '    // Recursively select median of medians as pivot', '    // Guarantees O(n) worst-case selection']
  ),
  false, 3,
  (arr, target, rec) => {
    const k = Math.max(0, Math.min(arr.length - 1, Math.abs(target) % arr.length));
    let lo = 0, hi = arr.length - 1;
    let asked = false;
    while (lo <= hi) {
      if (hi - lo + 1 <= 1) {
        rec.push({ arrayState: arr, highlights: [{ id: lo, role: 'sorted' }], line: 7, variables: { k, result: arr[lo] }, narration: `Isolated k=${k} smallest element: ${arr[lo]}!` });
        return;
      }
      const groups: number[][] = [];
      for (let i = lo; i <= hi; i += 5) {
        const g = arr.slice(i, Math.min(hi + 1, i + 5)).sort((a, b) => a - b);
        groups.push(g);
      }
      const meds = groups.map((g) => g[g.length >> 1]);
      rec.push({
        arrayState: arr, activePointers: { lo, hi }, highlights: meds.map((m) => ({ id: arr.indexOf(m, lo), role: 'compare' })), line: 2, cmp: hi - lo + 1,
        variables: { range: `[${lo}..${hi}]`, groups: groups.map((g) => `[${g.join(',')}]`).join(' '), k },
        narration: `Split [${lo}..${hi}] into ${groups.length} group(s) of up to 5 and found medians [${meds.join(', ')}].`,
      });
      const pivot = [...meds].sort((a, b) => a - b)[meds.length >> 1];
      const pIdx = arr.indexOf(pivot, lo);
      rec.push({
        arrayState: arr, activePointers: { pivot: pIdx, k }, highlights: [{ id: pIdx, role: 'pivot' }], line: 4, cmp: meds.length,
        variables: { medians: `[${meds.join(', ')}]`, chosenPivot: pivot, k },
        narration: `Selected median of medians = ${pivot} as guaranteed-balanced pivot.`,
        gameStep: !asked ? { instruction: 'Which group size guarantees the classic T(n) <= T(n/5) + T(7n/10) + O(n) recurrence?', type: 'choose-option', targets: [pIdx], options: [{ id: '5', label: 'Groups of 5' }, { id: '3', label: 'Groups of 3' }], correctOptionId: '5', hint: '1/5 + 7/10 = 9/10 < 1 gives linear O(n).', xpReward: 35 } : undefined,
      });
      asked = true;
      // 3-way partition in-place on [lo..hi]
      let lt = lo, i = lo, gt = hi;
      while (i <= gt) {
        if (arr[i] < pivot) { [arr[lt], arr[i]] = [arr[i], arr[lt]]; lt++; i++; }
        else if (arr[i] > pivot) { [arr[i], arr[gt]] = [arr[gt], arr[i]]; gt--; }
        else i++;
      }
      rec.push({
        arrayState: arr, activePointers: { lt, gt, k }, highlights: Array.from({ length: gt - lt + 1 }, (_, t) => ({ id: lt + t, role: 'sorted' as const })), line: 6, cmp: hi - lo + 1, swp: 1,
        variables: { pivot, equalBand: `[${lt}..${gt}]`, k },
        narration: `3-way partitioned [${lo}..${hi}] around ${pivot}: equal band [${lt}..${gt}].`,
      });
      if (k >= lt && k <= gt) {
        rec.push({ arrayState: arr, highlights: [{ id: k, role: 'sorted' }], line: 7, variables: { k, result: arr[k] }, narration: `Found k=${k} element: ${arr[k]} inside equal band!` });
        return;
      }
      if (k < lt) hi = lt - 1; else lo = gt + 1;
    }
  }
);

// #34 Eytzinger Binary Search
const eytzingerSearch = makeSearchEngine(
  34, 'eytzinger-search', 'Eytzinger Binary Search (Cache-Friendly)', 'Expert',
  { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, 'O(n)', 'BFS Layout Search',
  ['cache-friendly', 'simd', 'bfs-layout'],
  'Stores a sorted array in 1-indexed BFS (heap) order so top tree levels stay hot in CPU L1 cache and traversal uses branchless 2*k+(x<target) indexing.',
  ['build 1-indexed BFS array B[1..n] from sorted inorder', 'k ← 1; while k <= n: k ← 2*k + (B[k] < target)', 'strip trailing right-jumps via bit ops'],
  searchCode('eytzinger_search',
    ['    # B is 1-indexed BFS layout of sorted array', '    k = 1', '    while k < len(B):', '        k = 2 * k + (1 if B[k] < target else 0)', '    j = k >> ( (~k & (k + 1)).bit_length() )', '    return j if j > 0 and B[j] == target else -1'],
    ['    let mut k = 1usize;', '    while k < b.len() {', '        k = 2 * k + usize::from(b[k] < target);', '    }', '    let j = k >> (!k).trailing_zeros();', '    if j > 0 && b[j] == target { j as isize } else { -1 }'],
    ['    int k = 1;', '    while (k < n) k = 2 * k + (b[k] < target);', '    k >>= __builtin_ffs(~k);', '    return (k > 0 && b[k] == target) ? k : -1;'],
    ['    int k = 1;', '    while (k < b.Length) k = 2 * k + (b[k] < target ? 1 : 0);', '    return k;'],
    ['    int k = 1;', '    while (k < b.length) k = 2 * k + (b[k] < target ? 1 : 0);', '    return k;']
  ),
  true, 44,
  (arr, target, rec) => {
    const n = arr.length;
    const b: number[] = new Array(n + 1).fill(0);
    let idx = 0;
    const build = (k: number) => { if (k > n) return; build(2 * k); b[k] = arr[idx++]; build(2 * k + 1); };
    build(1);
    const disp = b.slice(1);
    rec.push({
      arrayState: disp, line: 1, variables: { eytzingerOrder: `[${disp.join(', ')}]`, target }, narration: `Converted sorted array to cache-friendly Eytzinger BFS layout.`,
      gameStep: { instruction: 'In 1-indexed Eytzinger layout, if B[k] < target, which child index do we jump to?', type: 'choose-option', targets: [], options: [{ id: 'right', label: '2*k + 1 (Right Child)' }, { id: 'left', label: '2*k (Left Child)' }], correctOptionId: 'right', hint: 'Larger values reside in the right subtree (2*k + 1).', xpReward: 35 },
    });
    let k = 1;
    while (k <= n) {
      const hit = b[k] === target;
      rec.push({ arrayState: disp, activePointers: { k: k - 1 }, highlights: [{ id: k - 1, role: hit ? 'sorted' : 'compare' }], line: 4, cmp: 1, variables: { k, 'B[k]': b[k], target }, narration: hit ? `Found ${target} at BFS index k=${k}!` : `B[${k}]=${b[k]} ${b[k] < target ? '<' : '>'} ${target} → branchless step to ${2 * k + (b[k] < target ? 1 : 0)}.` });
      if (hit) return;
      k = 2 * k + (b[k] < target ? 1 : 0);
    }
  }
);

export const CAT02_SEARCHING_ENGINES: AlgorithmEngine[] = [
  linearSearch,
  sentinelLinearSearch,
  binarySearchIter,
  binarySearchRec,
  lowerUpperBound,
  jumpSearch,
  interpolationSearch,
  exponentialSearch,
  ternarySearch,
  fibonacciSearch,
  quickselect,
  introselect,
  medianOfMedians,
  eytzingerSearch,
];
