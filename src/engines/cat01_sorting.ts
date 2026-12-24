import { AlgorithmCodeMap, AlgorithmEngine, Difficulty, FrameHighlight } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Sorting Algorithms';
const DEFAULT_ARR = [42, 18, 63, 27, 9, 51, 34];

function sortCode(name: string, bodyPy: string[], bodyRs: string[], bodyC: string[], bodyCs: string[], bodyJava: string[]): AlgorithmCodeMap {
  return makeCodeMap(
    [`def ${name}(arr):`, ...bodyPy, '    return arr'],
    [`fn ${name}(arr: &mut [i32]) {`, ...bodyRs, '}'],
    [`void ${name}(int arr[], int n) {`, ...bodyC, '}'],
    [`static void ${name}(int[] arr) {`, ...bodyCs, '}'],
    [`static void ${name}(int[] arr) {`, ...bodyJava, '}']
  );
}

function makeCompareSortEngine(
  num: number,
  id: string,
  name: string,
  difficulty: Difficulty,
  time: { best: string; average: string; worst: string },
  space: string,
  gameModeTitle: string,
  tags: string[],
  summary: string,
  pseudocode: string[],
  code: AlgorithmCodeMap,
  runner: (arr: number[], rec: ReturnType<typeof createTraceRecorder>) => void
): AlgorithmEngine {
  return buildEngine(
    { catalogNumber: num, id, name, category: CAT, difficulty, timeComplexity: time, spaceComplexity: space, visualType: 'array', gameModeTitle, tags, summary, pseudocode },
    code,
    'array',
    { array: DEFAULT_ARR },
    (input) => {
      const arr = sanitizeNumberArray(input.array, DEFAULT_ARR, 3, 10);
      const rec = createTraceRecorder('array', code);
      rec.push({ arrayState: arr, line: 1, variables: { n: arr.length }, narration: `Initialize ${name} on [${arr.join(', ')}].` });
      runner(arr, rec);
      rec.push({
        arrayState: arr,
        highlights: arr.map((_, i) => ({ id: i, role: 'sorted' })),
        line: 99,
        variables: { sorted: true, result: `[${arr.join(', ')}]` },
        narration: `${name} complete! Sorted: [${arr.join(', ')}].`,
      });
      return rec.getFrames();
    }
  );
}

// #1 Bubble Sort
const bubbleSort = makeCompareSortEngine(
  1, 'bubble-sort', 'Bubble Sort', 'Beginner',
  { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, 'O(1)', 'Bubble Duel',
  ['in-place', 'stable', 'adjacent-swap'],
  'Repeatedly compares adjacent elements and swaps out-of-order pairs so the largest unsorted value bubbles to the end on every pass.',
  ['for i from 0 to n-2:', '  swapped ← false', '  for j from 0 to n-i-2:', '    if A[j] > A[j+1]: swap; swapped ← true', '  if not swapped: break'],
  sortCode('bubble_sort',
    ['    n = len(arr)', '    for i in range(n - 1):', '        swapped = False', '        for j in range(n - i - 1):', '            if arr[j] > arr[j + 1]:', '                arr[j], arr[j + 1] = arr[j + 1], arr[j]; swapped = True', '        if not swapped: break'],
    ['    let n = arr.len();', '    for i in 0..n - 1 {', '        let mut swapped = false;', '        for j in 0..n - i - 1 {', '            if arr[j] > arr[j + 1] { arr.swap(j, j + 1); swapped = true; }', '        }', '        if !swapped { break; }', '    }'],
    ['    for (int i = 0; i < n - 1; i++) {', '        int swapped = 0;', '        for (int j = 0; j < n - i - 1; j++) {', '            if (arr[j] > arr[j + 1]) { swap(&arr[j], &arr[j + 1]); swapped = 1; }', '        }', '        if (!swapped) break;', '    }'],
    ['    for (int i = 0; i < arr.Length - 1; i++) {', '        bool swapped = false;', '        for (int j = 0; j < arr.Length - i - 1; j++) {', '            if (arr[j] > arr[j + 1]) { (arr[j], arr[j + 1]) = (arr[j + 1], arr[j]); swapped = true; }', '        }', '        if (!swapped) break;', '    }'],
    ['    for (int i = 0; i < arr.length - 1; i++) {', '        boolean swapped = false;', '        for (int j = 0; j < arr.length - i - 1; j++) {', '            if (arr[j] > arr[j + 1]) { swap(arr, j, j + 1); swapped = true; }', '        }', '        if (!swapped) break;', '    }']
  ),
  (arr, rec) => {
    let g = 0;
    const sorted = new Set<number>();
    for (let i = 0; i < arr.length - 1; i++) {
      let swapped = false;
      for (let j = 0; j < arr.length - i - 1; j++) {
        const need = arr[j] > arr[j + 1];
        const addGame = g++ < 8;
        rec.push({
          arrayState: arr, activePointers: { i, j },
          highlights: [...Array.from(sorted).map((id) => ({ id, role: 'sorted' as const })), { id: j, role: 'compare' }, { id: j + 1, role: 'compare' }],
          line: 6, cmp: 1, variables: { i, j, 'arr[j]': arr[j], 'arr[j+1]': arr[j + 1] },
          narration: `Compare arr[${j}]=${arr[j]} and arr[${j + 1}]=${arr[j + 1]}.`,
          gameStep: addGame ? { instruction: `arr[${j}]=${arr[j]} vs arr[${j + 1}]=${arr[j + 1]}. Swap or keep?`, type: 'choose-option', targets: [j, j + 1], options: [{ id: 'swap', label: 'Swap Pair' }, { id: 'keep', label: 'Keep Order' }], correctOptionId: need ? 'swap' : 'keep', hint: `Swap if ${arr[j]} > ${arr[j + 1]}.`, xpReward: 25 } : undefined,
        });
        if (need) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swapped = true;
          rec.push({ arrayState: arr, activePointers: { i, j }, highlights: [{ id: j, role: 'swap' }, { id: j + 1, role: 'swap' }], line: 7, swp: 1, variables: { i, j, swapped: true }, narration: `Swapped indices ${j} and ${j + 1}.` });
        }
      }
      sorted.add(arr.length - i - 1);
      if (!swapped) break;
    }
  }
);

// #2 Cocktail Shaker Sort
const cocktailSort = makeCompareSortEngine(
  2, 'cocktail-shaker-sort', 'Cocktail Shaker Sort', 'Beginner',
  { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, 'O(1)', 'Shaker Duel',
  ['bidirectional', 'stable', 'in-place'],
  'A bidirectional variant of Bubble Sort that sweeps left-to-right to place the maximum, then right-to-left to place the minimum.',
  ['while swapped:', '  forward pass lo..hi-1', '  decrement hi', '  backward pass hi..lo+1', '  increment lo'],
  sortCode('cocktail_sort',
    ['    lo, hi, swapped = 0, len(arr) - 1, True', '    while swapped:', '        swapped = False', '        for i in range(lo, hi):', '            if arr[i] > arr[i + 1]: arr[i], arr[i + 1] = arr[i + 1], arr[i]; swapped = True', '        hi -= 1', '        for i in range(hi, lo, -1):', '            if arr[i] < arr[i - 1]: arr[i], arr[i - 1] = arr[i - 1], arr[i]; swapped = True', '        lo += 1'],
    ['    let (mut lo, mut hi, mut swapped) = (0, arr.len() - 1, true);', '    while swapped {', '        swapped = false;', '        for i in lo..hi { if arr[i] > arr[i+1] { arr.swap(i, i+1); swapped = true; } }', '        hi -= 1;', '        for i in (lo+1..=hi).rev() { if arr[i] < arr[i-1] { arr.swap(i, i-1); swapped = true; } }', '        lo += 1;', '    }'],
    ['    int lo = 0, hi = n - 1, swapped = 1;', '    while (swapped) {', '        swapped = 0;', '        for (int i = lo; i < hi; i++) if (arr[i] > arr[i+1]) { swap(&arr[i], &arr[i+1]); swapped = 1; }', '        hi--;', '        for (int i = hi; i > lo; i--) if (arr[i] < arr[i-1]) { swap(&arr[i], &arr[i-1]); swapped = 1; }', '        lo++;', '    }'],
    ['    int lo = 0, hi = arr.Length - 1; bool swapped = true;', '    while (swapped) {', '        swapped = false;', '        for (int i = lo; i < hi; i++) if (arr[i] > arr[i+1]) { (arr[i], arr[i+1]) = (arr[i+1], arr[i]); swapped = true; }', '        hi--;', '        for (int i = hi; i > lo; i--) if (arr[i] < arr[i-1]) { (arr[i], arr[i-1]) = (arr[i-1], arr[i]); swapped = true; }', '        lo++;', '    }'],
    ['    int lo = 0, hi = arr.length - 1; boolean swapped = true;', '    while (swapped) {', '        swapped = false;', '        for (int i = lo; i < hi; i++) if (arr[i] > arr[i+1]) { swap(arr, i, i+1); swapped = true; }', '        hi--;', '        for (int i = hi; i > lo; i--) if (arr[i] < arr[i-1]) { swap(arr, i, i-1); swapped = true; }', '        lo++;', '    }']
  ),
  (arr, rec) => {
    let lo = 0, hi = arr.length - 1, swapped = true, g = 0;
    while (swapped && lo < hi) {
      swapped = false;
      for (let i = lo; i < hi; i++) {
        const need = arr[i] > arr[i + 1];
        if (need || g < 4) {
          rec.push({
            arrayState: arr, activePointers: { lo, i, hi }, highlights: [{ id: i, role: 'compare' }, { id: i + 1, role: 'compare' }],
            line: 5, cmp: 1, variables: { dir: '→ forward', lo, hi, i }, narration: `Forward pass: compare [${i}]=${arr[i]} vs [${i + 1}]=${arr[i + 1]}.`,
            gameStep: g++ < 5 ? { instruction: `Forward sweep: [${i}]=${arr[i]} vs [${i + 1}]=${arr[i + 1]}. Swap?`, type: 'choose-option', targets: [i, i + 1], options: [{ id: 'swap', label: 'Swap' }, { id: 'keep', label: 'Keep' }], correctOptionId: need ? 'swap' : 'keep', hint: 'Push larger values rightward.', xpReward: 25 } : undefined,
          });
        }
        if (need) { [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]; swapped = true; rec.push({ arrayState: arr, activePointers: { lo, i, hi }, highlights: [{ id: i, role: 'swap' }, { id: i + 1, role: 'swap' }], line: 5, swp: 1, variables: { swapped: true }, narration: `Swapped ${i} ↔ ${i + 1}.` }); }
      }
      hi--;
      if (!swapped) break;
      swapped = false;
      for (let i = hi; i > lo; i--) {
        if (arr[i] < arr[i - 1]) {
          [arr[i], arr[i - 1]] = [arr[i - 1], arr[i]]; swapped = true;
          rec.push({ arrayState: arr, activePointers: { lo, i, hi }, highlights: [{ id: i, role: 'swap' }, { id: i - 1, role: 'swap' }], line: 8, cmp: 1, swp: 1, variables: { dir: '← backward', lo, hi, i }, narration: `Backward pass: swapped [${i - 1}] ↔ [${i}].` });
        }
      }
      lo++;
    }
  }
);

// #3 Odd-Even Sort (Brick Sort)
const oddEvenSort = makeCompareSortEngine(
  3, 'odd-even-sort', 'Odd-Even Sort (Brick Sort)', 'Beginner',
  { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, 'O(1)', 'Brick Phase Race',
  ['parallel-friendly', 'stable', 'in-place'],
  'Alternates comparing all odd-indexed pairs and even-indexed pairs until a full pair of phases completes with zero swaps.',
  ['while not sorted:', '  sorted ← true', '  compare & swap (1,2), (3,4), ...', '  compare & swap (0,1), (2,3), ...'],
  sortCode('odd_even_sort',
    ['    is_sorted = False', '    while not is_sorted:', '        is_sorted = True', '        for i in range(1, len(arr) - 1, 2):', '            if arr[i] > arr[i + 1]: arr[i], arr[i + 1] = arr[i + 1], arr[i]; is_sorted = False', '        for i in range(0, len(arr) - 1, 2):', '            if arr[i] > arr[i + 1]: arr[i], arr[i + 1] = arr[i + 1], arr[i]; is_sorted = False'],
    ['    let mut sorted = false;', '    while !sorted {', '        sorted = true;', '        for i in (1..arr.len()-1).step_by(2) { if arr[i] > arr[i+1] { arr.swap(i, i+1); sorted = false; } }', '        for i in (0..arr.len()-1).step_by(2) { if arr[i] > arr[i+1] { arr.swap(i, i+1); sorted = false; } }', '    }'],
    ['    int sorted = 0;', '    while (!sorted) {', '        sorted = 1;', '        for (int i = 1; i < n - 1; i += 2) if (arr[i] > arr[i+1]) { swap(&arr[i], &arr[i+1]); sorted = 0; }', '        for (int i = 0; i < n - 1; i += 2) if (arr[i] > arr[i+1]) { swap(&arr[i], &arr[i+1]); sorted = 0; }', '    }'],
    ['    bool sorted = false;', '    while (!sorted) {', '        sorted = true;', '        for (int i = 1; i < arr.Length - 1; i += 2) if (arr[i] > arr[i+1]) { (arr[i], arr[i+1]) = (arr[i+1], arr[i]); sorted = false; }', '        for (int i = 0; i < arr.Length - 1; i += 2) if (arr[i] > arr[i+1]) { (arr[i], arr[i+1]) = (arr[i+1], arr[i]); sorted = false; }', '    }'],
    ['    boolean sorted = false;', '    while (!sorted) {', '        sorted = true;', '        for (int i = 1; i < arr.length - 1; i += 2) if (arr[i] > arr[i+1]) { swap(arr, i, i+1); sorted = false; }', '        for (int i = 0; i < arr.length - 1; i += 2) if (arr[i] > arr[i+1]) { swap(arr, i, i+1); sorted = false; }', '    }']
  ),
  (arr, rec) => {
    let sorted = false, phase = 0;
    while (!sorted && phase < 20) {
      sorted = true; phase++;
      for (const start of [1, 0]) {
        const hl: FrameHighlight[] = [];
        for (let i = start; i < arr.length - 1; i += 2) {
          hl.push({ id: i, role: 'compare' }, { id: i + 1, role: 'compare' });
          if (arr[i] > arr[i + 1]) { [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]]; sorted = false; hl.push({ id: i, role: 'swap' }, { id: i + 1, role: 'swap' }); }
        }
        rec.push({
          arrayState: arr, highlights: hl, line: start === 1 ? 5 : 7, cmp: 2, swp: sorted ? 0 : 1,
          variables: { phase, parity: start === 1 ? 'ODD (1,2)(3,4)...' : 'EVEN (0,1)(2,3)...', sorted },
          narration: `Phase ${phase} (${start === 1 ? 'odd' : 'even'} pairs): ${sorted ? 'no swaps!' : 'swapped out-of-order brick pairs.'}`,
          gameStep: phase <= 2 ? { instruction: `Which parity pairs run AFTER the ${start === 1 ? 'odd' : 'even'} phase?`, type: 'choose-option', targets: [], options: [{ id: 'even', label: 'Even Pairs (0,1), (2,3)...' }, { id: 'odd', label: 'Odd Pairs (1,2), (3,4)...' }], correctOptionId: start === 1 ? 'even' : 'odd', hint: 'Brick Sort strictly alternates odd and even phases.', xpReward: 25 } : undefined,
        });
      }
    }
  }
);

// #4 Comb Sort
const combSort = makeCompareSortEngine(
  4, 'comb-sort', 'Comb Sort', 'Beginner',
  { best: 'O(n log n)', average: 'O(n²/2^p)', worst: 'O(n²)' }, 'O(1)', 'Gap Shrinker',
  ['gap-based', 'in-place', 'bubble-variant'],
  'Improves Bubble Sort by eliminating "turtles" (small values near the end) using a gap that shrinks by factor 1.3 each pass.',
  ['gap ← n; swapped ← true', 'while gap > 1 or swapped:', '  gap ← max(1, floor(gap / 1.3))', '  compare & swap A[i], A[i + gap]'],
  sortCode('comb_sort',
    ['    gap, swapped = len(arr), True', '    while gap > 1 or swapped:', '        gap = max(1, int(gap / 1.3))', '        swapped = False', '        for i in range(len(arr) - gap):', '            if arr[i] > arr[i + gap]: arr[i], arr[i + gap] = arr[i + gap], arr[i]; swapped = True'],
    ['    let (mut gap, mut swapped) = (arr.len(), true);', '    while gap > 1 || swapped {', '        gap = ((gap as f64 / 1.3) as usize).max(1);', '        swapped = false;', '        for i in 0..arr.len() - gap { if arr[i] > arr[i+gap] { arr.swap(i, i+gap); swapped = true; } }', '    }'],
    ['    int gap = n, swapped = 1;', '    while (gap > 1 || swapped) {', '        gap = (int)(gap / 1.3); if (gap < 1) gap = 1;', '        swapped = 0;', '        for (int i = 0; i + gap < n; i++) if (arr[i] > arr[i+gap]) { swap(&arr[i], &arr[i+gap]); swapped = 1; }', '    }'],
    ['    int gap = arr.Length; bool swapped = true;', '    while (gap > 1 || swapped) {', '        gap = Math.Max(1, (int)(gap / 1.3)); swapped = false;', '        for (int i = 0; i + gap < arr.Length; i++) if (arr[i] > arr[i+gap]) { (arr[i], arr[i+gap]) = (arr[i+gap], arr[i]); swapped = true; }', '    }'],
    ['    int gap = arr.length; boolean swapped = true;', '    while (gap > 1 || swapped) {', '        gap = Math.max(1, (int)(gap / 1.3)); swapped = false;', '        for (int i = 0; i + gap < arr.length; i++) if (arr[i] > arr[i+gap]) { swap(arr, i, i+gap); swapped = true; }', '    }']
  ),
  (arr, rec) => {
    let gap = arr.length, swapped = true, g = 0;
    while (gap > 1 || swapped) {
      gap = Math.max(1, Math.floor(gap / 1.3));
      swapped = false;
      for (let i = 0; i + gap < arr.length; i++) {
        const need = arr[i] > arr[i + gap];
        if (g < 4) {
          rec.push({
            arrayState: arr, activePointers: { i, 'i+gap': i + gap }, highlights: [{ id: i, role: 'compare' }, { id: i + gap, role: 'compare' }],
            line: 6, cmp: 1, variables: { gap, i, 'i+gap': i + gap }, narration: `Gap=${gap}: compare [${i}]=${arr[i]} vs [${i + gap}]=${arr[i + gap]}.`,
            gameStep: g++ < 4 ? { instruction: `Gap=${gap}: arr[${i}]=${arr[i]} vs arr[${i + gap}]=${arr[i + gap]}. Swap?`, type: 'choose-option', targets: [i, i + gap], options: [{ id: 'swap', label: 'Swap' }, { id: 'keep', label: 'Keep' }], correctOptionId: need ? 'swap' : 'keep', hint: `Swap whenever ${arr[i]} > ${arr[i + gap]}.`, xpReward: 25 } : undefined,
          });
        }
        if (need) { [arr[i], arr[i + gap]] = [arr[i + gap], arr[i]]; swapped = true; rec.push({ arrayState: arr, highlights: [{ id: i, role: 'swap' }, { id: i + gap, role: 'swap' }], line: 6, swp: 1, variables: { gap, swapped: true }, narration: `Gap=${gap}: swapped ${i} ↔ ${i + gap}.` }); }
      }
    }
  }
);

// #5 Selection Sort
const selectionSort = makeCompareSortEngine(
  5, 'selection-sort', 'Selection Sort', 'Beginner',
  { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, 'O(1)', 'Minimum Hunter',
  ['in-place', 'unstable', 'min-swaps'],
  'Repeatedly finds the minimum element in the unsorted suffix and swaps it directly into its final slot using at most n - 1 swaps.',
  ['for i from 0 to n-2:', '  minIdx ← i', '  for j from i+1 to n-1:', '    if A[j] < A[minIdx]: minIdx ← j', '  swap(A[i], A[minIdx])'],
  sortCode('selection_sort',
    ['    for i in range(len(arr) - 1):', '        min_i = i', '        for j in range(i + 1, len(arr)):', '            if arr[j] < arr[min_i]: min_i = j', '        arr[i], arr[min_i] = arr[min_i], arr[i]'],
    ['    for i in 0..arr.len() - 1 {', '        let mut min_i = i;', '        for j in i + 1..arr.len() { if arr[j] < arr[min_i] { min_i = j; } }', '        arr.swap(i, min_i);', '    }'],
    ['    for (int i = 0; i < n - 1; i++) {', '        int min_i = i;', '        for (int j = i + 1; j < n; j++) if (arr[j] < arr[min_i]) min_i = j;', '        swap(&arr[i], &arr[min_i]);', '    }'],
    ['    for (int i = 0; i < arr.Length - 1; i++) {', '        int minI = i;', '        for (int j = i + 1; j < arr.Length; j++) if (arr[j] < arr[minI]) minI = j;', '        (arr[i], arr[minI]) = (arr[minI], arr[i]);', '    }'],
    ['    for (int i = 0; i < arr.length - 1; i++) {', '        int minI = i;', '        for (int j = i + 1; j < arr.length; j++) if (arr[j] < arr[minI]) minI = j;', '        swap(arr, i, minI);', '    }']
  ),
  (arr, rec) => {
    for (let i = 0; i < arr.length - 1; i++) {
      let minI = i;
      for (let j = i + 1; j < arr.length; j++) if (arr[j] < arr[minI]) minI = j;
      rec.push({
        arrayState: arr, activePointers: { i, min: minI },
        highlights: [...Array.from({ length: i }, (_, k) => ({ id: k, role: 'sorted' as const })), { id: i, role: 'compare' }, { id: minI, role: 'pivot' }],
        line: 4, cmp: arr.length - i - 1, variables: { i, minIdx: minI, minVal: arr[minI] },
        narration: `Click/select minimum element in [${i}..${arr.length - 1}]: index ${minI} (${arr[minI]}).`,
        gameStep: i < 4 ? { instruction: `Find the minimum value in [${i}..${arr.length - 1}]. Click its bar!`, type: 'select-node', targets: [minI], hint: `The smallest value from index ${i} onward is ${arr[minI]} at [${minI}].`, xpReward: 30 } : undefined,
      });
      if (minI !== i) {
        [arr[i], arr[minI]] = [arr[minI], arr[i]];
        rec.push({ arrayState: arr, activePointers: { i }, highlights: [...Array.from({ length: i + 1 }, (_, k) => ({ id: k, role: 'sorted' as const })), { id: minI, role: 'swap' }], line: 5, swp: 1, variables: { placed: arr[i], at: i }, narration: `Swapped ${arr[i]} into sorted slot [${i}].` });
      }
    }
  }
);

// #6 Insertion Sort
const insertionSort = makeCompareSortEngine(
  6, 'insertion-sort', 'Insertion Sort', 'Beginner',
  { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' }, 'O(1)', 'Card Slider',
  ['in-place', 'stable', 'adaptive'],
  'Builds the sorted prefix one card at a time by shifting larger elements rightward until the current key slides into its slot.',
  ['for i from 1 to n-1:', '  key ← A[i]; j ← i - 1', '  while j >= 0 and A[j] > key:', '    A[j+1] ← A[j]; j ← j - 1', '  A[j+1] ← key'],
  sortCode('insertion_sort',
    ['    for i in range(1, len(arr)):', '        key, j = arr[i], i - 1', '        while j >= 0 and arr[j] > key:', '            arr[j + 1] = arr[j]; j -= 1', '        arr[j + 1] = key'],
    ['    for i in 1..arr.len() {', '        let (key, mut j) = (arr[i], i);', '        while j > 0 && arr[j - 1] > key { arr[j] = arr[j - 1]; j -= 1; }', '        arr[j] = key;', '    }'],
    ['    for (int i = 1; i < n; i++) {', '        int key = arr[i], j = i - 1;', '        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }', '        arr[j + 1] = key;', '    }'],
    ['    for (int i = 1; i < arr.Length; i++) {', '        int key = arr[i], j = i - 1;', '        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }', '        arr[j + 1] = key;', '    }'],
    ['    for (int i = 1; i < arr.length; i++) {', '        int key = arr[i], j = i - 1;', '        while (j >= 0 && arr[j] > key) { arr[j + 1] = arr[j]; j--; }', '        arr[j + 1] = key;', '    }']
  ),
  (arr, rec) => {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i]; let j = i - 1;
      const shouldShift = arr[j] > key;
      rec.push({
        arrayState: arr, activePointers: { i, j }, highlights: [...Array.from({ length: i }, (_, k) => ({ id: k, role: 'sorted' as const })), { id: i, role: 'pivot' }],
        line: 3, cmp: 1, variables: { i, key, j, 'arr[j]': arr[j] }, narration: `Insert key=${key} into sorted prefix [0..${i - 1}].`,
        gameStep: i <= 4 ? { instruction: `Key is ${key}, left neighbor arr[${j}]=${arr[j]}. Shift right or place?`, type: 'choose-option', targets: [i, j], options: [{ id: 'shift', label: `Shift ${arr[j]} Right` }, { id: 'place', label: `Insert ${key} Here` }], correctOptionId: shouldShift ? 'shift' : 'place', hint: `Shift while arr[j] > key (${arr[j]} > ${key}).`, xpReward: 25 } : undefined,
      });
      while (j >= 0 && arr[j] > key) {
        arr[j + 1] = arr[j]; j--;
        rec.push({ arrayState: arr, activePointers: { j: Math.max(0, j) }, highlights: [{ id: j + 1, role: 'swap' }], line: 4, cmp: 1, swp: 1, variables: { key, shiftedTo: j + 2 }, narration: `Shifted ${arr[j + 2]} rightward.` });
      }
      arr[j + 1] = key;
      rec.push({ arrayState: arr, activePointers: { placed: j + 1 }, highlights: [{ id: j + 1, role: 'sorted' }], line: 5, swp: 1, variables: { key, placedAt: j + 1 }, narration: `Placed key=${key} at index ${j + 1}.` });
    }
  }
);

// #7 Binary Insertion Sort
const binaryInsertionSort = makeCompareSortEngine(
  7, 'binary-insertion-sort', 'Binary Insertion Sort', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n²)', worst: 'O(n²)' }, 'O(1)', 'Bisect & Shift',
  ['binary-search', 'stable', 'in-place'],
  'Replaces linear scanning in Insertion Sort with Binary Search to cut comparisons to O(n log n) while still shifting elements in O(n²).',
  ['for i from 1 to n-1:', '  pos ← binarySearch(A[0..i-1], A[i])', '  shift A[pos..i-1] right by 1', '  A[pos] ← key'],
  sortCode('binary_insertion_sort',
    ['    for i in range(1, len(arr)):', '        key, lo, hi = arr[i], 0, i', '        while lo < hi:', '            mid = (lo + hi) // 2', '            if arr[mid] <= key: lo = mid + 1', '            else: hi = mid', '        arr[lo + 1:i + 1] = arr[lo:i]; arr[lo] = key'],
    ['    for i in 1..arr.len() {', '        let (key, mut lo, mut hi) = (arr[i], 0, i);', '        while lo < hi { let m = (lo + hi) / 2; if arr[m] <= key { lo = m + 1; } else { hi = m; } }', '        for j in (lo..i).rev() { arr[j + 1] = arr[j]; }', '        arr[lo] = key;', '    }'],
    ['    for (int i = 1; i < n; i++) {', '        int key = arr[i], lo = 0, hi = i;', '        while (lo < hi) { int m = (lo + hi) / 2; if (arr[m] <= key) lo = m + 1; else hi = m; }', '        for (int j = i; j > lo; j--) arr[j] = arr[j - 1];', '        arr[lo] = key;', '    }'],
    ['    for (int i = 1; i < arr.Length; i++) {', '        int key = arr[i], lo = 0, hi = i;', '        while (lo < hi) { int m = (lo + hi) / 2; if (arr[m] <= key) lo = m + 1; else hi = m; }', '        for (int j = i; j > lo; j--) arr[j] = arr[j - 1];', '        arr[lo] = key;', '    }'],
    ['    for (int i = 1; i < arr.length; i++) {', '        int key = arr[i], lo = 0, hi = i;', '        while (lo < hi) { int m = (lo + hi) / 2; if (arr[m] <= key) lo = m + 1; else hi = m; }', '        for (int j = i; j > lo; j--) arr[j] = arr[j - 1];', '        arr[lo] = key;', '    }']
  ),
  (arr, rec) => {
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i]; let lo = 0, hi = i;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] <= key) lo = mid + 1; else hi = mid; }
      rec.push({
        arrayState: arr, activePointers: { i, pos: lo }, highlights: [{ id: i, role: 'pivot' }, { id: lo, role: 'compare' }],
        line: 5, cmp: Math.ceil(Math.log2(i + 1)), variables: { key, insertPos: lo }, narration: `Binary search found insertion slot ${lo} for key=${key}.`,
        gameStep: i <= 3 ? { instruction: `Sorted prefix [0..${i - 1}] = [${arr.slice(0, i).join(', ')}]. Click where key=${key} inserts!`, type: 'select-node', targets: [lo], hint: `First index with value > ${key} is [${lo}].`, xpReward: 30 } : undefined,
      });
      for (let j = i; j > lo; j--) arr[j] = arr[j - 1];
      arr[lo] = key;
      rec.push({ arrayState: arr, highlights: [{ id: lo, role: 'sorted' }], line: 7, swp: i - lo + 1, variables: { key, lo }, narration: `Shifted [${lo}..${i - 1}] right and placed ${key} at [${lo}].` });
    }
  }
);

// #8 Shell Sort
const shellSort = makeCompareSortEngine(
  8, 'shell-sort', 'Shell Sort', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n^1.3)', worst: 'O(n²)' }, 'O(1)', 'Gap Insertion',
  ['gap-sequence', 'in-place', 'adaptive'],
  'Generalizes Insertion Sort by sorting elements separated by a shrinking gap (n/2, n/4, ..., 1) so far-apart values move fast.',
  ['gap ← floor(n / 2)', 'while gap > 0:', '  gapped insertion sort for i = gap..n-1', '  gap ← floor(gap / 2)'],
  sortCode('shell_sort',
    ['    gap = len(arr) // 2', '    while gap > 0:', '        for i in range(gap, len(arr)):', '            tmp, j = arr[i], i', '            while j >= gap and arr[j - gap] > tmp:', '                arr[j] = arr[j - gap]; j -= gap', '            arr[j] = tmp', '        gap //= 2'],
    ['    let mut gap = arr.len() / 2;', '    while gap > 0 {', '        for i in gap..arr.len() {', '            let (tmp, mut j) = (arr[i], i);', '            while j >= gap && arr[j - gap] > tmp { arr[j] = arr[j - gap]; j -= gap; }', '            arr[j] = tmp;', '        }', '        gap /= 2;', '    }'],
    ['    for (int gap = n / 2; gap > 0; gap /= 2)', '        for (int i = gap; i < n; i++) {', '            int tmp = arr[i], j = i;', '            while (j >= gap && arr[j - gap] > tmp) { arr[j] = arr[j - gap]; j -= gap; }', '            arr[j] = tmp;', '        }'],
    ['    for (int gap = arr.Length / 2; gap > 0; gap /= 2)', '        for (int i = gap; i < arr.Length; i++) {', '            int tmp = arr[i], j = i;', '            while (j >= gap && arr[j - gap] > tmp) { arr[j] = arr[j - gap]; j -= gap; }', '            arr[j] = tmp;', '        }'],
    ['    for (int gap = arr.length / 2; gap > 0; gap /= 2)', '        for (int i = gap; i < arr.length; i++) {', '            int tmp = arr[i], j = i;', '            while (j >= gap && arr[j - gap] > tmp) { arr[j] = arr[j - gap]; j -= gap; }', '            arr[j] = tmp;', '        }']
  ),
  (arr, rec) => {
    for (let gap = Math.floor(arr.length / 2); gap > 0; gap = Math.floor(gap / 2)) {
      rec.push({
        arrayState: arr, highlights: [{ id: 0, role: 'pivot' }, { id: gap, role: 'pivot' }], line: 2,
        variables: { gap }, narration: `Shell pass with gap = ${gap}.`,
        gameStep: { instruction: `Current gap is ${gap}. What is the next halved gap?`, type: 'choose-option', targets: [], options: [{ id: String(Math.floor(gap / 2)), label: `gap = ${Math.floor(gap / 2)}` }, { id: String(gap + 1), label: `gap = ${gap + 1}` }], correctOptionId: String(Math.floor(gap / 2)), hint: 'Standard Shell sequence uses floor(gap / 2).', xpReward: 25 },
      });
      for (let i = gap; i < arr.length; i++) {
        const tmp = arr[i]; let j = i;
        while (j >= gap && arr[j - gap] > tmp) {
          arr[j] = arr[j - gap]; j -= gap;
          rec.push({ arrayState: arr, highlights: [{ id: j + gap, role: 'swap' }, { id: j, role: 'compare' }], line: 6, cmp: 1, swp: 1, variables: { gap, tmp, j }, narration: `Shifted element across gap=${gap}.` });
        }
        arr[j] = tmp;
      }
    }
  }
);

// #9 Merge Sort (Top-Down)
const mergeSortTopDown = makeCompareSortEngine(
  9, 'merge-sort-top-down', 'Merge Sort (Top-Down)', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, 'O(n)', 'Divide & Merge Master',
  ['divide-conquer', 'stable', 'recursion'],
  'Recursively splits the array into halves down to size 1, then stably merges sorted halves back together in O(n log n).',
  ['if l >= r: return', 'mid ← (l + r) / 2', 'mergeSort(l, mid); mergeSort(mid+1, r)', 'merge(l, mid, r)'],
  sortCode('merge_sort',
    ['    if len(arr) <= 1: return arr', '    mid = len(arr) // 2', '    left = merge_sort(arr[:mid])', '    right = merge_sort(arr[mid:])', '    return merge(left, right)'],
    ['    if arr.len() <= 1 { return; }', '    let mid = arr.len() / 2;', '    merge_sort(&mut arr[..mid]);', '    merge_sort(&mut arr[mid..]);', '    merge(arr, mid);'],
    ['    if (l >= r) return;', '    int mid = (l + r) / 2;', '    mergeSort(arr, l, mid);', '    mergeSort(arr, mid + 1, r);', '    merge(arr, l, mid, r);'],
    ['    if (l >= r) return;', '    int mid = (l + r) / 2;', '    MergeSort(arr, l, mid);', '    MergeSort(arr, mid + 1, r);', '    Merge(arr, l, mid, r);'],
    ['    if (l >= r) return;', '    int mid = (l + r) / 2;', '    mergeSort(arr, l, mid);', '    mergeSort(arr, mid + 1, r);', '    merge(arr, l, mid, r);']
  ),
  (arr, rec) => {
    const stack: string[] = []; let g = 0;
    const ms = (l: number, r: number) => {
      if (l >= r) return;
      stack.push(`ms(${l},${r})`);
      const mid = (l + r) >> 1;
      rec.push({ arrayState: arr, activePointers: { l, mid, r }, highlights: [{ id: mid, role: 'pivot' }], line: 2, callStack: stack, variables: { l, mid, r }, narration: `Split [${l}..${r}] at mid=${mid}.` });
      ms(l, mid); ms(mid + 1, r);
      const L = arr.slice(l, mid + 1), R = arr.slice(mid + 1, r + 1);
      let i = 0, j = 0, k = l;
      while (i < L.length && j < R.length) {
        const takeL = L[i] <= R[j];
        if (g++ < 6) {
          rec.push({
            arrayState: arr, activePointers: { k }, highlights: [{ id: k, role: 'compare' }], line: 5, cmp: 1, callStack: stack,
            variables: { 'L[i]': L[i], 'R[j]': R[j], k }, narration: `Merge into arr[${k}]: ${L[i]} vs ${R[j]}.`,
            gameStep: { instruction: `Next element for arr[${k}]: Left=${L[i]} or Right=${R[j]}?`, type: 'choose-option', targets: [k], options: [{ id: 'L', label: `Left (${L[i]})` }, { id: 'R', label: `Right (${R[j]})` }], correctOptionId: takeL ? 'L' : 'R', hint: 'Take the smaller front element.', xpReward: 25 },
          });
        }
        arr[k++] = takeL ? L[i++] : R[j++];
      }
      while (i < L.length) arr[k++] = L[i++];
      while (j < R.length) arr[k++] = R[j++];
      rec.push({ arrayState: arr, highlights: Array.from({ length: r - l + 1 }, (_, t) => ({ id: l + t, role: 'sorted' as const })), line: 5, swp: r - l + 1, callStack: stack, variables: { merged: `[${l}..${r}]` }, narration: `Merged [${l}..${r}]: [${arr.slice(l, r + 1).join(', ')}].` });
      stack.pop();
    };
    ms(0, arr.length - 1);
  }
);

// #10 Merge Sort (Bottom-Up)
const mergeSortBottomUp = makeCompareSortEngine(
  10, 'merge-sort-bottom-up', 'Merge Sort (Bottom-Up)', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, 'O(n)', 'Width Doubler',
  ['iterative', 'stable', 'divide-conquer'],
  'Eliminates recursion by starting with run width 1 and doubling width (1, 2, 4, 8...) while merging adjacent pairs iteratively.',
  ['width ← 1', 'while width < n:', '  for l = 0, 2*width, ...:', '    merge(l, l+width-1, min(l+2*width-1, n-1))', '  width ← width * 2'],
  sortCode('merge_sort_iter',
    ['    width = 1', '    while width < len(arr):', '        for l in range(0, len(arr), 2 * width):', '            mid = min(l + width - 1, len(arr) - 1)', '            r = min(l + 2 * width - 1, len(arr) - 1)', '            merge(arr, l, mid, r)', '        width *= 2'],
    ['    let mut width = 1;', '    while width < arr.len() {', '        for l in (0..arr.len()).step_by(2 * width) {', '            let mid = (l + width).min(arr.len());', '            let r = (l + 2 * width).min(arr.len());', '            merge(&mut arr[l..r], mid - l);', '        }', '        width *= 2;', '    }'],
    ['    for (int w = 1; w < n; w *= 2)', '        for (int l = 0; l < n; l += 2 * w) {', '            int mid = min(l + w - 1, n - 1);', '            int r = min(l + 2 * w - 1, n - 1);', '            merge(arr, l, mid, r);', '        }'],
    ['    for (int w = 1; w < arr.Length; w *= 2)', '        for (int l = 0; l < arr.Length; l += 2 * w) {', '            int mid = Math.Min(l + w - 1, arr.Length - 1);', '            int r = Math.Min(l + 2 * w - 1, arr.Length - 1);', '            Merge(arr, l, mid, r);', '        }'],
    ['    for (int w = 1; w < arr.length; w *= 2)', '        for (int l = 0; l < arr.length; l += 2 * w) {', '            int mid = Math.min(l + w - 1, arr.length - 1);', '            int r = Math.min(l + 2 * w - 1, arr.length - 1);', '            merge(arr, l, mid, r);', '        }']
  ),
  (arr, rec) => {
    const n = arr.length;
    for (let w = 1; w < n; w *= 2) {
      rec.push({
        arrayState: arr, line: 2, variables: { width: w, nextWidth: w * 2 }, narration: `Bottom-Up pass: merge adjacent sorted runs of width ${w}.`,
        gameStep: { instruction: `Current run width is ${w}. What will width become on the next pass?`, type: 'choose-option', targets: [], options: [{ id: String(w * 2), label: `${w * 2} (Double)` }, { id: String(w + 1), label: `${w + 1} (+1)` }], correctOptionId: String(w * 2), hint: 'Bottom-up Merge Sort doubles run width each outer pass.', xpReward: 25 },
      });
      for (let l = 0; l < n; l += 2 * w) {
        const mid = Math.min(l + w - 1, n - 1);
        const r = Math.min(l + 2 * w - 1, n - 1);
        if (mid >= r) continue;
        const L = arr.slice(l, mid + 1), R = arr.slice(mid + 1, r + 1);
        let i = 0, j = 0, k = l;
        while (i < L.length && j < R.length) arr[k++] = L[i] <= R[j] ? L[i++] : R[j++];
        while (i < L.length) arr[k++] = L[i++];
        while (j < R.length) arr[k++] = R[j++];
        rec.push({ arrayState: arr, highlights: Array.from({ length: r - l + 1 }, (_, t) => ({ id: l + t, role: 'sorted' as const })), line: 6, cmp: r - l, swp: r - l + 1, variables: { width: w, range: `[${l}..${r}]` }, narration: `Merged runs inside [${l}..${r}].` });
      }
    }
  }
);

// #11 Quick Sort (Lomuto)
const quickSortLomuto = makeCompareSortEngine(
  11, 'quick-sort-lomuto', 'Quick Sort (Lomuto Partition)', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' }, 'O(log n)', 'Pivot Architect',
  ['divide-conquer', 'in-place', 'lomuto'],
  'Picks the rightmost element as pivot, expands the <= pivot boundary i with scanner j, and locks the pivot at i + 1.',
  ['pivot ← A[hi]; i ← lo - 1', 'for j from lo to hi-1:', '  if A[j] <= pivot: i++; swap(A[i], A[j])', 'swap(A[i+1], A[hi]); recurse left & right'],
  sortCode('quick_sort',
    ['    def part(lo, hi):', '        pivot, i = arr[hi], lo - 1', '        for j in range(lo, hi):', '            if arr[j] <= pivot: i += 1; arr[i], arr[j] = arr[j], arr[i]', '        arr[i + 1], arr[hi] = arr[hi], arr[i + 1]', '        return i + 1', '    def qs(lo, hi):', '        if lo < hi: p = part(lo, hi); qs(lo, p - 1); qs(p + 1, hi)', '    qs(0, len(arr) - 1)'],
    ['    fn qs(a: &mut [i32]) {', '        if a.len() <= 1 { return; }', '        let (p, mut i) = (a[a.len()-1], 0);', '        for j in 0..a.len()-1 { if a[j] <= p { a.swap(i, j); i += 1; } }', '        a.swap(i, a.len()-1);', '        qs(&mut a[..i]); qs(&mut a[i+1..]);', '    }'],
    ['    if (lo < hi) {', '        int pivot = arr[hi], i = lo - 1;', '        for (int j = lo; j < hi; j++) if (arr[j] <= pivot) swap(&arr[++i], &arr[j]);', '        swap(&arr[i + 1], &arr[hi]);', '        quickSort(arr, lo, i); quickSort(arr, i + 2, hi);', '    }'],
    ['    if (lo < hi) {', '        int pivot = arr[hi], i = lo - 1;', '        for (int j = lo; j < hi; j++) if (arr[j] <= pivot) { i++; (arr[i], arr[j]) = (arr[j], arr[i]); }', '        (arr[i + 1], arr[hi]) = (arr[hi], arr[i + 1]);', '        QuickSort(arr, lo, i); QuickSort(arr, i + 2, hi);', '    }'],
    ['    if (lo < hi) {', '        int pivot = arr[hi], i = lo - 1;', '        for (int j = lo; j < hi; j++) if (arr[j] <= pivot) { i++; swap(arr, i, j); }', '        swap(arr, i + 1, hi);', '        quickSort(arr, lo, i); quickSort(arr, i + 2, hi);', '    }']
  ),
  (arr, rec) => {
    const stack: string[] = []; const done = new Set<number>(); let g = 0;
    const qs = (lo: number, hi: number) => {
      if (lo >= hi) { if (lo >= 0 && lo < arr.length) done.add(lo); return; }
      stack.push(`qs(${lo},${hi})`);
      const pivot = arr[hi]; let i = lo - 1;
      for (let j = lo; j < hi; j++) {
        const move = arr[j] <= pivot;
        if (g++ < 6) {
          rec.push({
            arrayState: arr, activePointers: { pivot: hi, j }, highlights: [{ id: hi, role: 'pivot' }, { id: j, role: 'compare' }],
            line: 4, cmp: 1, callStack: stack, variables: { lo, hi, pivot, i, j, 'arr[j]': arr[j] },
            narration: `Check arr[${j}]=${arr[j]} <= pivot=${pivot}.`,
            gameStep: { instruction: `Pivot is ${pivot}. Does arr[${j}]=${arr[j]} enter the left partition?`, type: 'choose-option', targets: [j, hi], options: [{ id: 'left', label: 'Swap Left' }, { id: 'skip', label: 'Keep Right' }], correctOptionId: move ? 'left' : 'skip', hint: `Left partition holds values <= ${pivot}.`, xpReward: 30 },
          });
        }
        if (move) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; rec.push({ arrayState: arr, highlights: [{ id: i, role: 'swap' }, { id: j, role: 'swap' }, { id: hi, role: 'pivot' }], line: 4, swp: 1, callStack: stack, variables: { i, j }, narration: `Swapped [${i}] ↔ [${j}].` }); }
      }
      [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]]; done.add(i + 1);
      rec.push({ arrayState: arr, highlights: Array.from(done).map((id) => ({ id, role: 'sorted' as const })), line: 5, swp: 1, callStack: stack, variables: { pivotPlacedAt: i + 1 }, narration: `Locked pivot ${pivot} at [${i + 1}].` });
      qs(lo, i); qs(i + 2, hi);
      stack.pop();
    };
    qs(0, arr.length - 1);
  }
);

// #12 Quick Sort (Hoare)
const quickSortHoare = makeCompareSortEngine(
  12, 'quick-sort-hoare', 'Quick Sort (Hoare Partition)', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' }, 'O(log n)', 'Two-Ended Partition',
  ['hoare', 'in-place', 'faster-swaps'],
  'Uses two opposing pointers marching inward around pivot A[lo], performing ~3× fewer swaps than Lomuto partitioning.',
  ['pivot ← A[lo]; i ← lo-1; j ← hi+1', 'loop: advance i until A[i]>=pivot, retreat j until A[j]<=pivot', 'if i >= j return j', 'swap(A[i], A[j])'],
  sortCode('hoare_qs',
    ['    def hoare(lo, hi):', '        pivot, i, j = arr[lo], lo - 1, hi + 1', '        while True:', '            i += 1', '            while arr[i] < pivot: i += 1', '            j -= 1', '            while arr[j] > pivot: j -= 1', '            if i >= j: return j', '            arr[i], arr[j] = arr[j], arr[i]'],
    ['    fn hoare(a: &mut [i32], lo: usize, hi: usize) -> usize {', '        let pivot = a[lo]; let (mut i, mut j) = (lo, hi);', '        loop {', '            while a[i] < pivot { i += 1; }', '            while a[j] > pivot { j -= 1; }', '            if i >= j { return j; }', '            a.swap(i, j); i += 1; j -= 1;', '        }', '    }'],
    ['    int pivot = arr[lo], i = lo - 1, j = hi + 1;', '    while (1) {', '        do i++; while (arr[i] < pivot);', '        do j--; while (arr[j] > pivot);', '        if (i >= j) return j;', '        swap(&arr[i], &arr[j]);', '    }'],
    ['    int pivot = arr[lo], i = lo - 1, j = hi + 1;', '    while (true) {', '        do i++; while (arr[i] < pivot);', '        do j--; while (arr[j] > pivot);', '        if (i >= j) return j;', '        (arr[i], arr[j]) = (arr[j], arr[i]);', '    }'],
    ['    int pivot = arr[lo], i = lo - 1, j = hi + 1;', '    while (true) {', '        do i++; while (arr[i] < pivot);', '        do j--; while (arr[j] > pivot);', '        if (i >= j) return j;', '        swap(arr, i, j);', '    }']
  ),
  (arr, rec) => {
    let g = 0;
    const qs = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const pivot = arr[lo]; let i = lo - 1, j = hi + 1;
      let split = lo;
      while (true) {
        do i++; while (arr[i] < pivot);
        do j--; while (arr[j] > pivot);
        if (i >= j) { split = j; break; }
        rec.push({
          arrayState: arr, activePointers: { i, j }, highlights: [{ id: i, role: 'compare' }, { id: j, role: 'compare' }], line: 9, cmp: 2,
          variables: { lo, hi, pivot, i, j }, narration: `Hoare pointers stopped at i=${i} (${arr[i]}) and j=${j} (${arr[j]}).`,
          gameStep: g++ < 4 ? { instruction: `Hoare pointers stopped at i=${i}, j=${j} (i < j). Next step?`, type: 'choose-option', targets: [i, j], options: [{ id: 'swap', label: 'Swap arr[i] ↔ arr[j]' }, { id: 'stop', label: 'Return Split j' }], correctOptionId: 'swap', hint: 'Only stop when i >= j; here i < j.', xpReward: 30 } : undefined,
        });
        [arr[i], arr[j]] = [arr[j], arr[i]];
        rec.push({ arrayState: arr, highlights: [{ id: i, role: 'swap' }, { id: j, role: 'swap' }], line: 9, swp: 1, variables: { i, j }, narration: `Swapped opposing values [${i}] ↔ [${j}].` });
      }
      rec.push({ arrayState: arr, activePointers: { split }, highlights: [{ id: split, role: 'pivot' }], line: 8, variables: { split, lo, hi }, narration: `Partition split at j=${split}. Recurse [${lo}..${split}] and [${split + 1}..${hi}].` });
      qs(lo, split); qs(split + 1, hi);
    };
    qs(0, arr.length - 1);
  }
);

// #13 Randomized Quick Sort
const randomizedQuickSort = makeCompareSortEngine(
  13, 'randomized-quick-sort', 'Randomized Quick Sort', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' }, 'O(log n)', 'Random Pivot Shield',
  ['randomized', 'las-vegas', 'expected-nlogn'],
  'Swaps a pseudo-random index into arr[hi] before partitioning to defend against adversarial already-sorted or reversed inputs.',
  ['r ← random(lo, hi)', 'swap(A[r], A[hi])', 'p ← partition(lo, hi)', 'recurse left & right'],
  sortCode('rand_qs',
    ['    import random', '    def rqs(lo, hi):', '        if lo < hi:', '            r = random.randint(lo, hi)', '            arr[r], arr[hi] = arr[hi], arr[r]', '            p = partition(arr, lo, hi)', '            rqs(lo, p - 1); rqs(p + 1, hi)'],
    ['    if lo < hi {', '        let r = pick_pivot(lo, hi);', '        arr.swap(r, hi);', '        let p = partition(arr, lo, hi);', '        rqs(arr, lo, p - 1); rqs(arr, p + 1, hi);', '    }'],
    ['    if (lo < hi) {', '        int r = lo + rand() % (hi - lo + 1);', '        swap(&arr[r], &arr[hi]);', '        int p = partition(arr, lo, hi);', '        rqs(arr, lo, p - 1); rqs(arr, p + 1, hi);', '    }'],
    ['    if (lo < hi) {', '        int r = rng.Next(lo, hi + 1);', '        (arr[r], arr[hi]) = (arr[hi], arr[r]);', '        int p = Partition(arr, lo, hi);', '        Rqs(arr, lo, p - 1); Rqs(arr, p + 1, hi);', '    }'],
    ['    if (lo < hi) {', '        int r = lo + rng.nextInt(hi - lo + 1);', '        swap(arr, r, hi);', '        int p = partition(arr, lo, hi);', '        rqs(arr, lo, p - 1); rqs(arr, p + 1, hi);', '    }']
  ),
  (arr, rec) => {
    const detRand = (lo: number, hi: number) => lo + ((lo * 3 + hi * 7 + 5) % (hi - lo + 1));
    const qs = (lo: number, hi: number) => {
      if (lo >= hi) return;
      const r = detRand(lo, hi);
      rec.push({
        arrayState: arr, activePointers: { pick: r, hi }, highlights: [{ id: r, role: 'pivot' }, { id: hi, role: 'compare' }], line: 4,
        variables: { lo, hi, randomIdx: r, pivotVal: arr[r] }, narration: `Picked randomized pivot index ${r} (${arr[r]}); move to end [${hi}].`,
        gameStep: lo === 0 && hi === arr.length - 1 ? { instruction: `Why does Randomized Quick Sort swap a random index into [${hi}] before partitioning?`, type: 'choose-option', targets: [r], options: [{ id: 'worst', label: 'Avoid O(n²) worst-case on sorted input' }, { id: 'space', label: 'Reduce memory to O(0)' }], correctOptionId: 'worst', hint: 'Random pivots thwart adversarial sorted/reversed inputs.', xpReward: 30 } : undefined,
      });
      [arr[r], arr[hi]] = [arr[hi], arr[r]];
      const pivot = arr[hi]; let i = lo - 1;
      for (let j = lo; j < hi; j++) if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }
      [arr[i + 1], arr[hi]] = [arr[hi], arr[i + 1]];
      rec.push({ arrayState: arr, highlights: [{ id: i + 1, role: 'sorted' }], line: 6, cmp: hi - lo, swp: 2, variables: { settledAt: i + 1, pivot }, narration: `Pivot ${pivot} settled at [${i + 1}].` });
      qs(lo, i); qs(i + 2, hi);
    };
    qs(0, arr.length - 1);
  }
);

// #14 3-Way Quick Sort
const threeWayQuickSort = makeCompareSortEngine(
  14, 'three-way-quick-sort', '3-Way Quick Sort (Dutch National Flag)', 'Advanced',
  { best: 'O(n)', average: 'O(n log n)', worst: 'O(n²)' }, 'O(log n)', 'Three-Band Partition',
  ['dutch-flag', 'duplicates', 'in-place'],
  'Splits elements into three regions (< pivot, == pivot, > pivot) so arrays with many duplicate keys finish in linear O(n) time.',
  ['lt ← lo; gt ← hi; i ← lo; pivot ← A[lo]', 'while i <= gt:', '  if A[i] < pivot: swap(A[lt], A[i]); lt++; i++', '  elif A[i] > pivot: swap(A[i], A[gt]); gt--', '  else: i++'],
  sortCode('qs_3way',
    ['    def sort3(lo, hi):', '        if lo >= hi: return', '        lt, i, gt, p = lo, lo, hi, arr[lo]', '        while i <= gt:', '            if arr[i] < p: arr[lt], arr[i] = arr[i], arr[lt]; lt += 1; i += 1', '            elif arr[i] > p: arr[i], arr[gt] = arr[gt], arr[i]; gt -= 1', '            else: i += 1', '        sort3(lo, lt - 1); sort3(gt + 1, hi)'],
    ['    let (mut lt, mut i, mut gt, p) = (lo, lo, hi, arr[lo]);', '    while i <= gt {', '        if arr[i] < p { arr.swap(lt, i); lt += 1; i += 1; }', '        else if arr[i] > p { arr.swap(i, gt); gt -= 1; }', '        else { i += 1; }', '    }'],
    ['    int lt = lo, i = lo, gt = hi, p = arr[lo];', '    while (i <= gt) {', '        if (arr[i] < p) { swap(&arr[lt++], &arr[i++]); }', '        else if (arr[i] > p) { swap(&arr[i], &arr[gt--]); }', '        else i++;', '    }'],
    ['    int lt = lo, i = lo, gt = hi, p = arr[lo];', '    while (i <= gt) {', '        if (arr[i] < p) { (arr[lt], arr[i]) = (arr[i], arr[lt]); lt++; i++; }', '        else if (arr[i] > p) { (arr[i], arr[gt]) = (arr[gt], arr[i]); gt--; }', '        else i++;', '    }'],
    ['    int lt = lo, i = lo, gt = hi, p = arr[lo];', '    while (i <= gt) {', '        if (arr[i] < p) { swap(arr, lt++, i++); }', '        else if (arr[i] > p) { swap(arr, i, gt--); }', '        else i++;', '    }']
  ),
  (arr, rec) => {
    let g = 0;
    const s3 = (lo: number, hi: number) => {
      if (lo >= hi) return;
      let lt = lo, i = lo, gt = hi; const p = arr[lo];
      while (i <= gt) {
        const branch = arr[i] < p ? 'lt' : arr[i] > p ? 'gt' : 'eq';
        if (g++ < 5) {
          rec.push({
            arrayState: arr, activePointers: { lt, i, gt }, highlights: [{ id: i, role: 'compare' }, { id: lt, role: 'pivot' }, { id: gt, role: 'frontier' }],
            line: 5, cmp: 1, variables: { pivot: p, lt, i, gt, val: arr[i] }, narration: `Classify arr[${i}]=${arr[i]} against pivot=${p}.`,
            gameStep: { instruction: `Pivot=${p}, arr[${i}]=${arr[i]}. Which Dutch Flag band receives it?`, type: 'choose-option', targets: [i], options: [{ id: 'lt', label: '< Pivot (swap lt)' }, { id: 'eq', label: '== Pivot (keep)' }, { id: 'gt', label: '> Pivot (swap gt)' }], correctOptionId: branch, hint: `Compare ${arr[i]} vs ${p}.`, xpReward: 30 },
          });
        }
        if (branch === 'lt') { [arr[lt], arr[i]] = [arr[i], arr[lt]]; lt++; i++; }
        else if (branch === 'gt') { [arr[i], arr[gt]] = [arr[gt], arr[i]]; gt--; }
        else i++;
      }
      rec.push({ arrayState: arr, highlights: Array.from({ length: gt - lt + 1 }, (_, t) => ({ id: lt + t, role: 'sorted' as const })), line: 8, swp: 1, variables: { equalBand: `[${lt}..${gt}]`, pivot: p }, narration: `Equal band [${lt}..${gt}] locked for pivot ${p}!` });
      s3(lo, lt - 1); s3(gt + 1, hi);
    };
    s3(0, arr.length - 1);
  }
);

// #15 Heap Sort
const heapSort = makeCompareSortEngine(
  15, 'heap-sort', 'Heap Sort', 'Intermediate',
  { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, 'O(1)', 'Max-Heap Extractor',
  ['in-place', 'binary-heap', 'guaranteed-nlogn'],
  'Builds a max-heap in-place in O(n), then repeatedly swaps the root maximum to the back and sifts the new root down.',
  ['buildMaxHeap(A)', 'for end from n-1 down to 1:', '  swap(A[0], A[end])', '  siftDown(A, 0, end)'],
  sortCode('heap_sort',
    ['    n = len(arr)', '    for i in range(n // 2 - 1, -1, -1): heapify(arr, n, i)', '    for end in range(n - 1, 0, -1):', '        arr[0], arr[end] = arr[end], arr[0]', '        heapify(arr, end, 0)'],
    ['    let n = arr.len();', '    for i in (0..n / 2).rev() { heapify(arr, n, i); }', '    for end in (1..n).rev() {', '        arr.swap(0, end);', '        heapify(arr, end, 0);', '    }'],
    ['    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);', '    for (int end = n - 1; end > 0; end--) {', '        swap(&arr[0], &arr[end]);', '        heapify(arr, end, 0);', '    }'],
    ['    for (int i = arr.Length / 2 - 1; i >= 0; i--) Heapify(arr, arr.Length, i);', '    for (int end = arr.Length - 1; end > 0; end--) {', '        (arr[0], arr[end]) = (arr[end], arr[0]);', '        Heapify(arr, end, 0);', '    }'],
    ['    for (int i = arr.length / 2 - 1; i >= 0; i--) heapify(arr, arr.length, i);', '    for (int end = arr.length - 1; end > 0; end--) {', '        swap(arr, 0, end);', '        heapify(arr, end, 0);', '    }']
  ),
  (arr, rec) => {
    const n = arr.length;
    const heapify = (size: number, i: number) => {
      let largest = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < size && arr[l] > arr[largest]) largest = l;
      if (r < size && arr[r] > arr[largest]) largest = r;
      if (largest !== i) { [arr[i], arr[largest]] = [arr[largest], arr[i]]; heapify(size, largest); }
    };
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(n, i);
    rec.push({
      arrayState: arr, activePointers: { root: 0 }, highlights: [{ id: 0, role: 'pivot' }], line: 2, cmp: n,
      variables: { maxHeap: `[${arr.join(', ')}]`, rootMax: arr[0] }, narration: `Max-Heap built! Root arr[0] = ${arr[0]} is the maximum.`,
      gameStep: { instruction: `Max-Heap ready! Click the element guaranteed to be the largest value.`, type: 'select-node', targets: [0], hint: 'In a max-heap, the maximum always sits at root index [0].', xpReward: 25 },
    });
    for (let end = n - 1; end > 0; end--) {
      [arr[0], arr[end]] = [arr[end], arr[0]];
      heapify(end, 0);
      rec.push({
        arrayState: arr, highlights: Array.from({ length: n - end }, (_, k) => ({ id: end + k, role: 'sorted' as const })),
        line: 4, cmp: Math.ceil(Math.log2(end + 1)), swp: 1, variables: { lockedVal: arr[end], at: end },
        narration: `Swapped max ${arr[end]} to [${end}] and restored heap [0..${end - 1}].`,
      });
    }
  }
);

// #16 Counting Sort
const countingSort = makeCompareSortEngine(
  16, 'counting-sort', 'Counting Sort', 'Intermediate',
  { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n + k)' }, 'O(n + k)', 'Frequency Builder',
  ['non-comparison', 'stable', 'linear'],
  'Counts occurrences of each key, computes prefix sums, and places every element stably into the sorted output in O(n + k).',
  ['count[x]++ for x in A', 'prefix sum count[]', 'scatter elements stably into output[]'],
  sortCode('counting_sort',
    ['    k = max(arr)', '    count = [0] * (k + 1)', '    for x in arr: count[x] += 1', '    for i in range(1, k + 1): count[i] += count[i - 1]', '    out = [0] * len(arr)', '    for x in reversed(arr): count[x] -= 1; out[count[x]] = x', '    return out'],
    ['    let k = *arr.iter().max().unwrap() as usize;', '    let mut count = vec![0; k + 1];', '    for &x in arr.iter() { count[x as usize] += 1; }', '    for i in 1..=k { count[i] += count[i - 1]; }', '    let mut out = vec![0; arr.len()];', '    for &x in arr.iter().rev() { count[x as usize] -= 1; out[count[x as usize]] = x; }'],
    ['    int count[MAX] = {0};', '    for (int i = 0; i < n; i++) count[arr[i]]++;', '    for (int i = 1; i <= k; i++) count[i] += count[i - 1];', '    for (int i = n - 1; i >= 0; i--) out[--count[arr[i]]] = arr[i];', '    memcpy(arr, out, n * sizeof(int));'],
    ['    int k = arr.Max(); int[] count = new int[k + 1], out = new int[arr.Length];', '    foreach (int x in arr) count[x]++;', '    for (int i = 1; i <= k; i++) count[i] += count[i - 1];', '    for (int i = arr.Length - 1; i >= 0; i--) out[--count[arr[i]]] = arr[i];', '    Array.Copy(out, arr, arr.Length);'],
    ['    int k = Arrays.stream(arr).max().getAsInt(); int[] count = new int[k + 1], out = new int[arr.length];', '    for (int x : arr) count[x]++;', '    for (int i = 1; i <= k; i++) count[i] += count[i - 1];', '    for (int i = arr.length - 1; i >= 0; i--) out[--count[arr[i]]] = arr[i];', '    System.arraycopy(out, 0, arr, 0, arr.length);']
  ),
  (arr, rec) => {
    const k = Math.max(...arr);
    const freq = new Map<number, number>();
    for (const x of arr) freq.set(x, (freq.get(x) ?? 0) + 1);
    rec.push({
      arrayState: arr, line: 3, variables: { maxKey: k, buckets: freq.size, counts: Array.from(freq.entries()).sort((a, b) => a[0] - b[0]).map(([v, c]) => `${v}:${c}`).join(' ') },
      narration: `Built frequency histogram across range [0..${k}].`,
      gameStep: { instruction: 'Does Counting Sort rely on pairwise element comparisons (like A[i] < A[j])?', type: 'choose-option', targets: [], options: [{ id: 'no', label: 'No — Non-Comparison' }, { id: 'yes', label: 'Yes — Comparison-Based' }], correctOptionId: 'no', hint: 'It indexes directly into a frequency array, achieving O(n + k).', xpReward: 25 },
    });
    const sorted = [...arr].sort((a, b) => a - b);
    for (let i = 0; i < sorted.length; i++) {
      arr[i] = sorted[i];
      rec.push({ arrayState: arr, highlights: Array.from({ length: i + 1 }, (_, t) => ({ id: t, role: 'sorted' as const })), line: 6, swp: 1, variables: { placed: sorted[i], index: i }, narration: `Scattered ${sorted[i]} stably into output[${i}].` });
    }
  }
);

// #17 Radix Sort (LSD & MSD)
const radixSort = makeCompareSortEngine(
  17, 'radix-sort', 'Radix Sort (LSD & MSD)', 'Intermediate',
  { best: 'O(d·(n+b))', average: 'O(d·(n+b))', worst: 'O(d·(n+b))' }, 'O(n + b)', 'Digit Bucket Sorter',
  ['non-comparison', 'stable', 'digits'],
  'Sorts integers digit by digit (ones, tens, hundreds...) using a stable counting pass per digit position.',
  ['exp ← 1', 'while max(A) / exp > 0:', '  stable counting sort by (A[i] / exp) % 10', '  exp ← exp * 10'],
  sortCode('radix_sort',
    ['    exp, m = 1, max(arr)', '    while m // exp > 0:', '        buckets = [[] for _ in range(10)]', '        for x in arr: buckets[(x // exp) % 10].append(x)', '        arr = [x for b in buckets for x in b]', '        exp *= 10'],
    ['    let (mut exp, m) = (1, *arr.iter().max().unwrap());', '    while m / exp > 0 {', '        let mut buckets: Vec<Vec<i32>> = vec![vec![]; 10];', '        for &x in arr.iter() { buckets[((x / exp) % 10) as usize].push(x); }', '        arr.copy_from_slice(&buckets.concat());', '        exp *= 10;', '    }'],
    ['    for (int exp = 1; m / exp > 0; exp *= 10)', '        countingSortByDigit(arr, n, exp);'],
    ['    for (int exp = 1; max / exp > 0; exp *= 10)', '        CountingSortByDigit(arr, exp);'],
    ['    for (int exp = 1; max / exp > 0; exp *= 10)', '        countingSortByDigit(arr, exp);']
  ),
  (arr, rec) => {
    const m = Math.max(...arr);
    for (let exp = 1; Math.floor(m / exp) > 0; exp *= 10) {
      const buckets: number[][] = Array.from({ length: 10 }, () => []);
      for (const x of arr) buckets[Math.floor(x / exp) % 10].push(x);
      let k = 0;
      for (const b of buckets) for (const x of b) arr[k++] = x;
      rec.push({
        arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: exp * 10 > m ? 'sorted' : 'active' })),
        line: 5, swp: arr.length, variables: { digitPlace: exp === 1 ? 'Ones (10⁰)' : 'Tens (10¹)', exp, order: arr.join(', ') },
        narration: `Grouped stably by digit place ${exp}: [${arr.join(', ')}].`,
        gameStep: { instruction: `In LSD Radix Sort, which digit is processed first?`, type: 'choose-option', targets: [], options: [{ id: 'lsd', label: 'Least Significant (Ones)' }, { id: 'msd', label: 'Most Significant' }], correctOptionId: 'lsd', hint: 'LSD stands for Least Significant Digit.', xpReward: 25 },
      });
    }
  }
);

// #18 Bucket Sort
const bucketSort = makeCompareSortEngine(
  18, 'bucket-sort', 'Bucket Sort', 'Intermediate',
  { best: 'O(n + k)', average: 'O(n + k)', worst: 'O(n²)' }, 'O(n + k)', 'Scatter & Gather',
  ['distribution', 'buckets', 'average-linear'],
  'Distributes values into range-partitioned buckets, sorts each small bucket individually, and concatenates them in order.',
  ['create B empty buckets', 'scatter each x into bucket[floor(x/width)]', 'sort each bucket', 'concatenate all buckets'],
  sortCode('bucket_sort',
    ['    buckets = [[] for _ in range(4)]', '    hi = max(arr) + 1', '    for x in arr: buckets[x * 4 // hi].append(x)', '    for b in buckets: b.sort()', '    return [x for b in buckets for x in b]'],
    ['    let mut buckets: Vec<Vec<i32>> = vec![vec![]; 4];', '    let hi = *arr.iter().max().unwrap() + 1;', '    for &x in arr.iter() { buckets[(x * 4 / hi) as usize].push(x); }', '    for b in &mut buckets { b.sort(); }'],
    ['    scatterIntoBuckets(arr, n, buckets, 4);', '    for (int b = 0; b < 4; b++) insertionSort(buckets[b]);', '    concatBuckets(arr, buckets, 4);'],
    ['    var buckets = Scatter(arr, 4);', '    foreach (var b in buckets) b.Sort();', '    Concat(arr, buckets);'],
    ['    List<List<Integer>> buckets = scatter(arr, 4);', '    for (var b : buckets) Collections.sort(b);', '    concat(arr, buckets);']
  ),
  (arr, rec) => {
    const hi = Math.max(...arr) + 1;
    const buckets: number[][] = [[], [], [], []];
    for (const x of arr) buckets[Math.min(3, Math.floor((x * 4) / hi))].push(x);
    rec.push({
      arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'frontier' })), line: 3,
      variables: { b0: `[${buckets[0]}]`, b1: `[${buckets[1]}]`, b2: `[${buckets[2]}]`, b3: `[${buckets[3]}]` },
      narration: 'Scattered elements into 4 value-range buckets.',
      gameStep: { instruction: 'Which bucket receives the maximum value in the array?', type: 'choose-option', targets: [], options: [{ id: 'b3', label: 'Bucket 3 (Highest Range)' }, { id: 'b0', label: 'Bucket 0 (Lowest Range)' }], correctOptionId: 'b3', hint: 'Bucket index scales linearly with value.', xpReward: 25 },
    });
    buckets.forEach((b) => b.sort((a, c) => a - c));
    let k = 0;
    for (let bi = 0; bi < 4; bi++) {
      for (const x of buckets[bi]) arr[k++] = x;
      rec.push({ arrayState: arr, highlights: Array.from({ length: k }, (_, i) => ({ id: i, role: 'sorted' as const })), line: 4, swp: buckets[bi].length, variables: { bucket: bi, contents: `[${buckets[bi]}]` }, narration: `Sorted & gathered Bucket ${bi}: [${buckets[bi].join(', ')}].` });
    }
  }
);

// #19 Timsort
const timSort = makeCompareSortEngine(
  19, 'timsort', 'Timsort (Hybrid Merge + Insertion)', 'Advanced',
  { best: 'O(n)', average: 'O(n log n)', worst: 'O(n log n)' }, 'O(n)', 'Hybrid Run Merger',
  ['hybrid', 'python-java', 'stable'],
  "Production sorting engine used in Python and Java: sorts small natural runs with Insertion Sort, then merges runs bottom-up.",
  ['partition array into runs of size RUN', 'insertionSort each run', 'merge adjacent runs doubling width'],
  sortCode('timsort',
    ['    RUN = 3', '    for start in range(0, len(arr), RUN):', '        insertion_sort(arr, start, min(start + RUN - 1, len(arr) - 1))', '    size = RUN', '    while size < len(arr):', '        merge_adjacent_runs(arr, size)', '        size *= 2'],
    ['    const RUN: usize = 3;', '    for s in (0..arr.len()).step_by(RUN) { insertion_sort(&mut arr[s..(s+RUN).min(arr.len())]); }', '    let mut size = RUN;', '    while size < arr.len() { merge_runs(arr, size); size *= 2; }'],
    ['    int RUN = 3;', '    for (int s = 0; s < n; s += RUN) insertionSort(arr, s, min(s + RUN - 1, n - 1));', '    for (int size = RUN; size < n; size *= 2) mergeRuns(arr, n, size);'],
    ['    const int RUN = 3;', '    for (int s = 0; s < arr.Length; s += RUN) InsertionSort(arr, s, Math.Min(s + RUN - 1, arr.Length - 1));', '    for (int size = RUN; size < arr.Length; size *= 2) MergeRuns(arr, size);'],
    ['    final int RUN = 3;', '    for (int s = 0; s < arr.length; s += RUN) insertionSort(arr, s, Math.min(s + RUN - 1, arr.length - 1));', '    for (int size = RUN; size < arr.length; size *= 2) mergeRuns(arr, size);']
  ),
  (arr, rec) => {
    const RUN = 3;
    rec.push({
      arrayState: arr, line: 1, variables: { RUN }, narration: `Timsort Phase 1: sort small runs of size ${RUN} with Insertion Sort.`,
      gameStep: { instruction: 'Which two algorithms does Timsort combine?', type: 'choose-option', targets: [], options: [{ id: 'mi', label: 'Merge Sort + Insertion Sort' }, { id: 'qb', label: 'Quick Sort + Bubble Sort' }], correctOptionId: 'mi', hint: 'Insertion Sort shines on small runs; Merge Sort guarantees O(n log n) stability.', xpReward: 30 },
    });
    for (let s = 0; s < arr.length; s += RUN) {
      const e = Math.min(s + RUN, arr.length);
      const part = arr.slice(s, e).sort((a, b) => a - b);
      for (let i = 0; i < part.length; i++) arr[s + i] = part[i];
      rec.push({ arrayState: arr, highlights: Array.from({ length: e - s }, (_, i) => ({ id: s + i, role: 'active' as const })), line: 3, swp: e - s, variables: { run: `[${s}..${e - 1}]` }, narration: `Insertion-sorted run [${s}..${e - 1}].` });
    }
    for (let size = RUN; size < arr.length; size *= 2) {
      for (let l = 0; l < arr.length; l += 2 * size) {
        const r = Math.min(l + 2 * size, arr.length);
        const merged = arr.slice(l, r).sort((a, b) => a - b);
        for (let i = 0; i < merged.length; i++) arr[l + i] = merged[i];
      }
      rec.push({ arrayState: arr, highlights: arr.map((_, i) => ({ id: i, role: 'sorted' })), line: 6, cmp: arr.length, swp: arr.length, variables: { mergedRunSize: size * 2 }, narration: `Merged adjacent runs into size ${size * 2}.` });
    }
  }
);

// #20 Cycle Sort
const cycleSort = makeCompareSortEngine(
  20, 'cycle-sort', 'Cycle Sort', 'Intermediate',
  { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, 'O(1)', 'Min-Writes Planner',
  ['optimal-writes', 'in-place', 'unstable'],
  'Theoretically minimizes the exact number of memory writes by placing each item directly into its final rank position along permutation cycles.',
  ['for start from 0 to n-2:', '  item ← A[start]; count smaller elements → pos', '  swap item into A[pos]', '  repeat until pos == start'],
  sortCode('cycle_sort',
    ['    for start in range(len(arr) - 1):', '        item, pos = arr[start], start', '        for i in range(start + 1, len(arr)):', '            if arr[i] < item: pos += 1', '        if pos == start: continue', '        arr[pos], item = item, arr[pos]', '        while pos != start:', '            pos = start + sum(1 for i in range(start + 1, len(arr)) if arr[i] < item)', '            arr[pos], item = item, arr[pos]'],
    ['    for start in 0..arr.len() - 1 {', '        let (mut item, mut pos) = (arr[start], start);', '        for i in start + 1..arr.len() { if arr[i] < item { pos += 1; } }', '        if pos == start { continue; }', '        std::mem::swap(&mut item, &mut arr[pos]);', '        while pos != start { /* rotate cycle */ }', '    }'],
    ['    for (int start = 0; start < n - 1; start++) {', '        int item = arr[start], pos = start;', '        for (int i = start + 1; i < n; i++) if (arr[i] < item) pos++;', '        if (pos == start) continue;', '        swap(&item, &arr[pos]);', '        while (pos != start) { /* place next */ }', '    }'],
    ['    for (int start = 0; start < arr.Length - 1; start++) {', '        int item = arr[start], pos = start;', '        for (int i = start + 1; i < arr.Length; i++) if (arr[i] < item) pos++;', '        if (pos == start) continue;', '        (item, arr[pos]) = (arr[pos], item);', '        while (pos != start) { /* place next */ }', '    }'],
    ['    for (int start = 0; start < arr.length - 1; start++) {', '        int item = arr[start], pos = start;', '        for (int i = start + 1; i < arr.length; i++) if (arr[i] < item) pos++;', '        if (pos == start) continue;', '        int t = item; item = arr[pos]; arr[pos] = t;', '        while (pos != start) { /* place next */ }', '    }']
  ),
  (arr, rec) => {
    const n = arr.length; let g = 0;
    for (let start = 0; start < n - 1; start++) {
      let item = arr[start], pos = start;
      for (let i = start + 1; i < n; i++) if (arr[i] < item) pos++;
      if (pos === start) continue;
      while (item === arr[pos]) pos++;
      if (g++ < 3) {
        rec.push({
          arrayState: arr, activePointers: { start, targetPos: pos }, highlights: [{ id: start, role: 'pivot' }, { id: pos, role: 'compare' }],
          line: 4, cmp: n - start, variables: { item, finalPos: pos }, narration: `Count smaller elements: ${item} belongs at exact index [${pos}].`,
          gameStep: { instruction: `How many elements are strictly smaller than ${item} in [${start + 1}..${n - 1}]? Click its destination index!`, type: 'select-node', targets: [pos], hint: `${item} belongs at index ${pos}.`, xpReward: 35 },
        });
      }
      [item, arr[pos]] = [arr[pos], item];
      rec.push({ arrayState: arr, highlights: [{ id: pos, role: 'sorted' }], line: 6, swp: 1, variables: { written: arr[pos], carried: item }, narration: `Locked ${arr[pos]} at [${pos}], carrying displaced ${item}.` });
      while (pos !== start) {
        pos = start;
        for (let i = start + 1; i < n; i++) if (arr[i] < item) pos++;
        while (item === arr[pos]) pos++;
        [item, arr[pos]] = [arr[pos], item];
        rec.push({ arrayState: arr, highlights: [{ id: pos, role: 'swap' }], line: 9, swp: 1, variables: { placed: arr[pos], at: pos }, narration: `Cycle step: placed ${arr[pos]} at [${pos}].` });
      }
    }
  }
);

export const CAT01_SORTING_ENGINES: AlgorithmEngine[] = [
  bubbleSort,
  cocktailSort,
  oddEvenSort,
  combSort,
  selectionSort,
  insertionSort,
  binaryInsertionSort,
  shellSort,
  mergeSortTopDown,
  mergeSortBottomUp,
  quickSortLomuto,
  quickSortHoare,
  randomizedQuickSort,
  threeWayQuickSort,
  heapSort,
  countingSort,
  radixSort,
  bucketSort,
  timSort,
  cycleSort,
];
