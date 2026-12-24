import { AlgorithmInputValues } from '../types/trace';

export interface OverviewEdgeCase {
  title: string;
  example: string;
  description: string;
  input?: AlgorithmInputValues;
}

export interface AlgorithmOverviewData {
  intro: string;
  howItWorks: string[];
  whyHeading: string;
  whyBody: string;
  complexityDetails: {
    best: string;
    average: string;
    worst: string;
    space: string;
  };
  edgeCases: OverviewEdgeCase[];
  performanceTips: string[];
}

export const CURATED_ALGORITHM_OVERVIEWS: Record<string, AlgorithmOverviewData> = {
  // =========================================================
  // 1. SORTING ALGORITHMS
  // =========================================================
  'bubble-sort': {
    intro:
      'Bubble Sort is one of the simplest sorting algorithms to understand. It works by repeatedly stepping through the list, comparing adjacent elements, and swapping them if they are in the wrong order.',
    howItWorks: [
      'Start at the beginning of the array.',
      'Compare each pair of adjacent elements.',
      "If they're in the wrong order, swap them.",
      'Continue until you reach the end of the array.',
      "Repeat the process, but ignore the last element (it's now sorted).",
      'Continue until no swaps are needed.',
    ],
    whyHeading: 'Why "Bubble" Sort?',
    whyBody:
      'The algorithm gets its name because larger values sink to the end while smaller elements "bubble" toward the beginning of the list, just like air bubbles rising to the surface of water.',
    complexityDetails: {
      best: 'when the array is already sorted (early-exit triggers after one pass)',
      average: 'typical random data requiring nested passes',
      worst: 'when the array is reverse sorted (maximum swaps)',
      space: 'only requires constant extra memory in-place',
    },
    edgeCases: [
      {
        title: 'Already Sorted',
        example: '[1, 2, 3, 4, 5]',
        description: 'Best case scenario — only one pass needed.',
        input: { array: [1, 2, 3, 4, 5] },
      },
      {
        title: 'Reverse Sorted',
        example: '[5, 4, 3, 2, 1]',
        description: 'Worst case — maximum swaps required.',
        input: { array: [5, 4, 3, 2, 1] },
      },
      {
        title: 'Duplicates',
        example: '[3, 1, 4, 1, 5, 9, 2, 6, 5]',
        description: 'Bubble Sort is stable — maintains relative order.',
        input: { array: [3, 1, 4, 1, 5, 9, 2, 6, 5] },
      },
      {
        title: 'Single Element',
        example: '[42]',
        description: 'Trivial case — already sorted with 0 comparisons.',
      },
    ],
    performanceTips: [
      'Bubble Sort is stable — equal elements maintain their relative order.',
      "It's adaptive — performs better on partially sorted data.",
      'In-place sorting — requires only O(1) additional memory.',
      'Early termination — stops immediately when no swaps are made in a pass.',
    ],
  },

  'cocktail-shaker-sort': {
    intro:
      'Cocktail Shaker Sort is a bidirectional upgrade to Bubble Sort. Instead of sweeping only left-to-right, it alternates forward and backward passes so both large and small out-of-place values settle quickly.',
    howItWorks: [
      'Maintain unsorted bounds lo (start) and hi (end).',
      'Sweep left-to-right, swapping out-of-order adjacent pairs to move the max to hi.',
      'Shrink hi by 1; if no swaps occurred, the array is sorted.',
      'Sweep right-to-left, swapping adjacent pairs to move the min to lo.',
      'Advance lo by 1 and repeat until lo meets hi or no swaps happen.',
    ],
    whyHeading: 'Why "Cocktail Shaker" Sort?',
    whyBody:
      'Just like shaking a bottle back and forth, values travel in both directions per cycle—eliminating Bubble Sort’s slow "turtle" problem where tiny values at the end creep left only one step per pass.',
    complexityDetails: {
      best: 'already sorted input finishes in a single forward sweep',
      average: 'quadratic comparisons on random permutations',
      worst: 'reverse-sorted input requires maximum swaps',
      space: 'purely in-place with a few index variables',
    },
    edgeCases: [
      {
        title: 'Turtle Element',
        example: '[12, 24, 36, 48, 60, 5]',
        description: 'Backward pass pulls 5 straight to the front fast.',
        input: { array: [12, 24, 36, 48, 60, 5] },
      },
      {
        title: 'Already Sorted',
        example: '[10, 20, 30, 40, 50]',
        description: 'Terminates after one forward scan with zero swaps.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Reverse Sorted',
        example: '[50, 40, 30, 20, 10]',
        description: 'Worst case — swaps on every comparison.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Single Element',
        example: '[42]',
        description: 'Trivial case — already sorted.',
      },
    ],
    performanceTips: [
      'Stable — preserves relative order of equal keys.',
      'Handles small elements near the end much faster than Bubble Sort.',
      'In-place — zero extra array allocation needed.',
      'Still O(n²) asymptotically, so avoid for large datasets.',
    ],
  },

  'selection-sort': {
    intro:
      'Selection Sort divides the array into a sorted prefix and an unsorted suffix. On each pass, it finds the smallest element in the unsorted region and swaps it into its final position.',
    howItWorks: [
      'Start at index i = 0 as the start of the unsorted region.',
      'Assume minIdx = i is the smallest remaining element.',
      'Scan every index j from i + 1 to n - 1 looking for a smaller value.',
      'If a smaller value is found, update minIdx = j.',
      'Swap arr[i] with arr[minIdx] (if minIdx changed).',
      'Advance i by 1 and repeat until the whole array is sorted.',
    ],
    whyHeading: 'Why "Selection" Sort?',
    whyBody:
      'On every pass it deliberately "selects" the single minimum element from the remaining unsorted items and places it directly into its permanent spot—making at most n - 1 swaps total.',
    complexityDetails: {
      best: 'still scans the entire unsorted tail every pass',
      average: 'always performs n(n-1)/2 comparisons',
      worst: 'comparison count does not depend on input order',
      space: 'in-place sorting with O(1) auxiliary memory',
    },
    edgeCases: [
      {
        title: 'Already Sorted',
        example: '[10, 20, 30, 40, 50]',
        description: 'Zero swaps, but still does all O(n²) comparisons.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Reverse Sorted',
        example: '[60, 50, 40, 30, 20, 10]',
        description: 'Only n/2 swaps needed to mirror the array.',
        input: { array: [60, 50, 40, 30, 20, 10] },
      },
      {
        title: 'Duplicates',
        example: '[25, 10, 25, 5, 10, 5]',
        description: 'Standard swap version is not stable.',
        input: { array: [25, 10, 25, 5, 10, 5] },
      },
      {
        title: 'All Equal',
        example: '[7, 7, 7, 7, 7]',
        description: 'Performs full scans with zero swaps.',
        input: { array: [7, 7, 7, 7, 7] },
      },
    ],
    performanceTips: [
      'Minimizes writes: performs at most n - 1 swaps (great for slow flash/EEPROM writes).',
      'Not stable because long-distance swaps can jump over equal elements.',
      'Not adaptive — sorted input runs just as slowly as scrambled input.',
      'Easy to reason about and strictly O(1) extra space.',
    ],
  },

  'insertion-sort': {
    intro:
      'Insertion Sort builds the sorted array one item at a time by taking the next element and sliding it leftward into its proper position among the already-sorted elements.',
    howItWorks: [
      'Treat the first element arr[0] as a sorted subarray of size 1.',
      'Pick the next element key = arr[i] from the unsorted part.',
      'Compare key against elements to its left, starting at j = i - 1.',
      'Shift every element greater than key one position to the right.',
      'Insert key into the opened gap at arr[j + 1].',
      'Repeat until i reaches the end of the array.',
    ],
    whyHeading: 'Why "Insertion" Sort?',
    whyBody:
      'It mirrors how most people sort playing cards in their hand: pick the next card and "insert" it into the exact slot among the cards you have already arranged.',
    complexityDetails: {
      best: 'when the array is already sorted (each item checks only its neighbor)',
      average: 'quadratic shifts on random inputs',
      worst: 'reverse-sorted input shifts every previous element',
      space: 'in-place using only one temporary key variable',
    },
    edgeCases: [
      {
        title: 'Already Sorted',
        example: '[5, 12, 19, 28, 37, 45]',
        description: 'Best case O(n) — zero shifts performed.',
        input: { array: [5, 12, 19, 28, 37, 45] },
      },
      {
        title: 'Nearly Sorted',
        example: '[10, 18, 25, 31, 44, 39, 55]',
        description: 'Shines here — only a couple of local shifts.',
        input: { array: [10, 18, 25, 31, 44, 39, 55] },
      },
      {
        title: 'Reverse Sorted',
        example: '[70, 55, 42, 31, 18, 9]',
        description: 'Worst case — every new key shifts to index 0.',
        input: { array: [70, 55, 42, 31, 18, 9] },
      },
      {
        title: 'Duplicates',
        example: '[14, 7, 14, 3, 7, 21]',
        description: 'Stable — strictly greater check keeps equal order.',
        input: { array: [14, 7, 14, 3, 7, 21] },
      },
    ],
    performanceTips: [
      'Fastest simple sort for tiny arrays (n ≤ 32) — used inside Timsort and Introsort.',
      'Stable and online: can sort items as they stream in.',
      'Strongly adaptive: runs in O(n + inversions).',
      'Uses shifts instead of full 3-step swaps, reducing writes.',
    ],
  },

  'shell-sort': {
    intro:
      'Shell Sort generalizes Insertion Sort by comparing and sorting elements far apart first, then progressively shrinking the gap until a final standard Insertion Sort pass finishes an almost-sorted array.',
    howItWorks: [
      'Choose a starting gap (commonly floor(n / 2)).',
      'For each index i from gap to n - 1, save key = arr[i].',
      'Shift earlier elements gap positions apart if they exceed key.',
      'Place key into its gapped sorted position.',
      'Halve the gap and repeat until gap becomes 1.',
      'Finish with gap = 1 (standard Insertion Sort on nearly sorted data).',
    ],
    whyHeading: 'Why Gap Sorting Works',
    whyBody:
      'Plain Insertion Sort only moves elements one slot per shift. By sorting across large gaps early, misplaced elements leap close to their final homes so the final gap = 1 sweep does almost no work.',
    complexityDetails: {
      best: 'near-linearithmic with strong gap sequences on nearly sorted data',
      average: 'depends on gap sequence (around O(n^1.3) for Knuth/Ciura gaps)',
      worst: 'quadratic for basic halving gaps on adversarial inputs',
      space: 'in-place using constant extra memory',
    },
    edgeCases: [
      {
        title: 'Reverse Sorted',
        example: '[80, 65, 50, 35, 20, 10, 5]',
        description: 'Large gaps jump extreme values across the array early.',
        input: { array: [80, 65, 50, 35, 20, 10, 5] },
      },
      {
        title: 'Nearly Sorted',
        example: '[10, 18, 25, 31, 44, 39, 55]',
        description: 'Finishes very fast across shrinking gaps.',
        input: { array: [10, 18, 25, 31, 44, 39, 55] },
      },
      {
        title: 'Duplicates',
        example: '[30, 10, 30, 20, 10, 20, 30]',
        description: 'Unstable — gapped moves can reorder equal keys.',
        input: { array: [30, 10, 30, 20, 10, 20, 30] },
      },
      {
        title: 'Single Element',
        example: '[42]',
        description: 'Initial gap is 0 — returns immediately.',
      },
    ],
    performanceTips: [
      'Great medium-sized embedded sort because it needs zero recursion or heap memory.',
      'Not stable due to long-distance gapped swaps.',
      'Ciura or Knuth gaps dramatically outperform simple n/2 halving.',
      'Adaptive: outperforms quadratic sorts by a wide margin in practice.',
    ],
  },

  'merge-sort-top-down': {
    intro:
      'Merge Sort is a rock-solid divide-and-conquer algorithm. It recursively splits the array in half until subarrays have size 1, then merges sorted halves back together in linear time.',
    howItWorks: [
      'Base case: a subarray of length 0 or 1 is already sorted.',
      'Find the midpoint mid = floor((left + right) / 2).',
      'Recursively sort the left half [left..mid].',
      'Recursively sort the right half [mid+1..right].',
      'Merge the two sorted halves by always picking the smaller front element.',
      'Copy any remaining elements from either half into the output.',
    ],
    whyHeading: 'Why Merge Sort Guarantees O(n log n)',
    whyBody:
      'Every split divides the input exactly in half regardless of the values inside, guaranteeing log₂(n) recursion levels. Each level merges all n elements in linear time, eliminating worst-case spikes.',
    complexityDetails: {
      best: 'always splits and merges the full recursion tree',
      average: 'n elements merged across log₂(n) balanced levels',
      worst: 'no adversarial input can degrade Merge Sort to O(n²)',
      space: 'temporary buffer to merge halves cleanly',
    },
    edgeCases: [
      {
        title: 'Already Sorted',
        example: '[5, 14, 22, 35, 48, 60]',
        description: 'Still executes full split/merge tree in O(n log n).',
        input: { array: [5, 14, 22, 35, 48, 60] },
      },
      {
        title: 'Reverse Sorted',
        example: '[72, 60, 48, 36, 24, 12]',
        description: 'Same predictable O(n log n) runtime.',
        input: { array: [72, 60, 48, 36, 24, 12] },
      },
      {
        title: 'Duplicates',
        example: '[20, 10, 20, 30, 10, 30, 20]',
        description: 'Stable — tie-breaking picks the left half first.',
        input: { array: [20, 10, 20, 30, 10, 30, 20] },
      },
      {
        title: 'Odd Length',
        example: '[41, 12, 67, 9, 33]',
        description: 'Handles uneven splits cleanly via midpoint floor.',
        input: { array: [41, 12, 67, 9, 33] },
      },
    ],
    performanceTips: [
      'Guaranteed O(n log n) even on adversarial inputs.',
      'Stable — the standard choice for sorting objects by multiple keys.',
      'Ideal for linked lists and external disk sorting (sequential reads).',
      'Trade-off: requires O(n) extra buffer memory for arrays.',
    ],
  },

  'merge-sort-bottom-up': {
    intro:
      'Bottom-Up Merge Sort achieves the exact same guaranteed O(n log n) merge behavior as top-down Merge Sort, but iteratively doubles subarray run sizes from 1 → 2 → 4 → 8 with zero recursion.',
    howItWorks: [
      'Start with run width = 1 (each single item is sorted).',
      'Loop across the array in pairs of adjacent runs of length width.',
      'Merge [i..i+width-1] and [i+width..min(i+2*width-1, n-1)].',
      'Double width = width * 2 after completing a full pass.',
      'Repeat until width >= n.',
    ],
    whyHeading: 'Why Go Bottom-Up?',
    whyBody:
      'By working iteratively from tiny runs upward, you eliminate recursion stack frames completely—reducing overhead and preventing stack overflow in constrained environments.',
    complexityDetails: {
      best: 'merges every level of width doubling',
      average: 'consistent n work per doubling pass',
      worst: 'immune to worst-case input ordering',
      space: 'buffer array needed for merging runs (no call stack)',
    },
    edgeCases: [
      {
        title: 'Non-Power-of-2 Length',
        example: '[55, 12, 41, 9, 33, 27, 6]',
        description: 'Clamps final run boundary cleanly with min(..., n).',
        input: { array: [55, 12, 41, 9, 33, 27, 6] },
      },
      {
        title: 'Already Sorted',
        example: '[8, 16, 24, 32, 40, 48]',
        description: 'Same predictable passes; easy to short-circuit if left ≤ right.',
        input: { array: [8, 16, 24, 32, 40, 48] },
      },
      {
        title: 'Duplicates',
        example: '[15, 5, 15, 5, 25, 15]',
        description: 'Stable across all iterative merge passes.',
        input: { array: [15, 5, 15, 5, 25, 15] },
      },
      {
        title: 'Single Element',
        example: '[42]',
        description: 'width = 1 >= n — finishes immediately.',
      },
    ],
    performanceTips: [
      'Zero recursion overhead — stack-safe even for huge datasets.',
      'Stable and predictable O(n log n) across all inputs.',
      'Basis of practical hybrid sorts like Timsort.',
      'Check if last element of left run ≤ first of right run to skip unnecessary copies.',
    ],
  },

  'quick-sort-lomuto': {
    intro:
      'Quick Sort picks a pivot element, partitions the array so smaller values move left and larger values move right, then recursively sorts both sides in-place.',
    howItWorks: [
      'Choose a pivot (Lomuto uses the last element arr[hi]).',
      'Set partition boundary pointer i = lo.',
      'Scan j from lo to hi - 1.',
      'Whenever arr[j] <= pivot, swap arr[i] with arr[j] and increment i.',
      'Swap the pivot arr[hi] into its final position arr[i].',
      'Recursively sort [lo..i-1] and [i+1..hi].',
    ],
    whyHeading: 'Why "Lomuto" Partition?',
    whyBody:
      'Nico Lomuto’s one-pass scheme keeps a clean single boundary index i between "≤ pivot" and "> pivot." It is slightly more swaps than Hoare’s scheme, but crystal clear to read and verify.',
    complexityDetails: {
      best: 'pivots split subarrays close to 50/50 every level',
      average: 'fast cache-friendly partitioning on random data',
      worst: 'sorted or reverse-sorted input with last-element pivot creates skewed splits',
      space: 'recursion stack depth (O(n) if completely unbalanced)',
    },
    edgeCases: [
      {
        title: 'Already Sorted',
        example: '[10, 20, 30, 40, 50, 60]',
        description: 'Classic Lomuto worst case — unbalanced O(n²) splits.',
        input: { array: [10, 20, 30, 40, 50, 60] },
      },
      {
        title: 'All Duplicates',
        example: '[15, 15, 15, 15, 15, 15]',
        description: 'Triggers skewed partitions without 3-way partitioning.',
        input: { array: [15, 15, 15, 15, 15, 15] },
      },
      {
        title: 'Reverse Sorted',
        example: '[70, 55, 42, 31, 18, 9]',
        description: 'Picks minimum as pivot on every outer step.',
        input: { array: [70, 55, 42, 31, 18, 9] },
      },
      {
        title: 'Random Mixed',
        example: '[42, 18, 63, 27, 9, 51, 34]',
        description: 'Fast average-case partitioning with high locality.',
        input: { array: [42, 18, 63, 27, 9, 51, 34] },
      },
    ],
    performanceTips: [
      'Extremely cache-friendly — scans contiguous memory in-place.',
      'Not stable — swaps can jump across equal values.',
      'Always randomize pivot or use median-of-three to avoid O(n²) sorted inputs.',
      'Switch to Insertion Sort for small subarrays (n < 16) for speed.',
    ],
  },

  'quick-sort-hoare': {
    intro:
      'Hoare’s original Quick Sort uses two pointers moving inward from opposite ends of the array, swapping misplaced pairs until they cross—doing roughly 3× fewer swaps than Lomuto.',
    howItWorks: [
      'Choose a pivot value (commonly middle or first element).',
      'Start i just before lo and j just after hi.',
      'Advance i right until arr[i] >= pivot.',
      'Move j left until arr[j] <= pivot.',
      'If i >= j, return j as the split boundary; otherwise swap arr[i] and arr[j].',
      'Recursively sort [lo..p] and [p+1..hi].',
    ],
    whyHeading: 'Why Hoare Beats Lomuto in Practice',
    whyBody:
      'When duplicate elements appear, both pointers pause and split the duplicates evenly across halves—avoiding skewed partitions and dramatically cutting unnecessary swaps.',
    complexityDetails: {
      best: 'balanced splits near the middle at every recursion level',
      average: 'fewer swaps and tight inner loop beat Merge Sort constants',
      worst: 'degenerate pivot choices still cause quadratic recursion',
      space: 'in-place partitioning with O(log n) average call stack',
    },
    edgeCases: [
      {
        title: 'All Duplicates',
        example: '[20, 20, 20, 20, 20, 20]',
        description: 'Pointers meet in the middle — balanced split!',
        input: { array: [20, 20, 20, 20, 20, 20] },
      },
      {
        title: 'Reverse Sorted',
        example: '[65, 52, 41, 29, 18, 7]',
        description: 'Inward swaps mirror elements rapidly.',
        input: { array: [65, 52, 41, 29, 18, 7] },
      },
      {
        title: 'Already Sorted',
        example: '[8, 17, 29, 44, 58, 71]',
        description: 'Middle pivot stays balanced even on sorted input.',
        input: { array: [8, 17, 29, 44, 58, 71] },
      },
      {
        title: 'Two-Element Split',
        example: '[50, 12, 34]',
        description: 'Note: pivot itself may stay in either recursive half.',
        input: { array: [50, 12, 34] },
      },
    ],
    performanceTips: [
      'Performs ~3× fewer swaps on average than Lomuto partition.',
      'Not stable — opposite-end swaps reorder equal keys.',
      'Be careful with recursion bounds: recurse on [lo..p] and [p+1..hi], NOT p-1.',
      'Combine with tail-call elimination or heap fallback (Introsort) for worst-case safety.',
    ],
  },

  'three-way-quick-sort': {
    intro:
      '3-Way Quick Sort (Dijkstra’s Dutch National Flag partition) splits elements into three zones: strictly less than pivot, equal to pivot, and strictly greater than pivot.',
    howItWorks: [
      'Pick a pivot and set lt = lo, i = lo, gt = hi.',
      'If arr[i] < pivot, swap arr[lt] with arr[i] and increment both.',
      'If arr[i] > pivot, swap arr[i] with arr[gt] and decrement gt (re-check arr[i]).',
      'If arr[i] == pivot, simply increment i.',
      'Stop when i > gt; all equals sit permanently in [lt..gt].',
      'Recurse only on [lo..lt-1] and [gt+1..hi].',
    ],
    whyHeading: 'Why 3 Zones?',
    whyBody:
      'Classic 2-way Quick Sort keeps re-sorting duplicate pivot keys over and over. Grouping all equal keys into the locked middle zone lets duplicates finish in a single linear pass.',
    complexityDetails: {
      best: 'when input has only a few distinct keys (entropy-optimal!)',
      average: 'linearithmic on general random arrays',
      worst: 'poor pivots with all distinct keys can still skew',
      space: 'recursion stack depth without extra array allocation',
    },
    edgeCases: [
      {
        title: 'Heavy Duplicates',
        example: '[30, 10, 20, 30, 10, 20, 30, 10]',
        description: 'Shines here — collapses equals in O(n).',
        input: { array: [30, 10, 20, 30, 10, 20, 30, 10] },
      },
      {
        title: 'All Equal',
        example: '[9, 9, 9, 9, 9, 9]',
        description: 'Single pass, zero recursive calls!',
        input: { array: [9, 9, 9, 9, 9, 9] },
      },
      {
        title: 'All Distinct',
        example: '[42, 18, 63, 27, 9, 51, 34]',
        description: 'Middle band has size 1; behaves like standard Quick Sort.',
        input: { array: [42, 18, 63, 27, 9, 51, 34] },
      },
      {
        title: 'Already Sorted',
        example: '[10, 20, 30, 40, 50]',
        description: 'Random pivot keeps splits balanced.',
        input: { array: [10, 20, 30, 40, 50] },
      },
    ],
    performanceTips: [
      'Entropy-optimal: sorts arrays with constant unique keys in O(n) time.',
      'Not stable — swaps reorder equal elements across zones.',
      'Do NOT increment i when swapping with gt because the incoming item is unexamined.',
      'Ideal default when duplicate values are common (logs, categories, scores).',
    ],
  },

  'heap-sort': {
    intro:
      'Heap Sort transforms the array into a binary Max-Heap in-place, then repeatedly extracts the largest element at the root and swaps it to the end of the unsorted region.',
    howItWorks: [
      'Build a Max-Heap bottom-up by calling siftDown from floor(n/2) - 1 down to 0.',
      'Now the largest value sits at index 0.',
      'Swap arr[0] with the last unsorted element arr[end].',
      'Shrink the heap boundary by 1 (locking the maximum in place).',
      'Call siftDown(0) to restore the Max-Heap property.',
      'Repeat until the heap shrinks to size 1.',
    ],
    whyHeading: 'Why Use a Heap?',
    whyBody:
      'A binary heap lives directly inside the flat array using index math (left = 2i + 1, right = 2i + 2)—giving you Merge Sort’s guaranteed O(n log n) worst case with Quick Sort’s O(1) memory.',
    complexityDetails: {
      best: 'still builds heap and performs n siftDown extractions',
      average: 'reliable O(n log n) regardless of input distribution',
      worst: 'immune to adversarial inputs that break naive Quick Sort',
      space: '100% in-place — zero extra array or recursion stack',
    },
    edgeCases: [
      {
        title: 'Already Sorted',
        example: '[10, 20, 30, 40, 50, 60]',
        description: 'Surprisingly does extra work reversing into a max-heap first.',
        input: { array: [10, 20, 30, 40, 50, 60] },
      },
      {
        title: 'Reverse Sorted',
        example: '[70, 60, 50, 40, 30, 20]',
        description: 'Already satisfies Max-Heap initially — fewer heapify swaps.',
        input: { array: [70, 60, 50, 40, 30, 20] },
      },
      {
        title: 'Duplicates',
        example: '[25, 10, 25, 5, 25, 10]',
        description: 'Unstable — tree swaps disrupt equal element order.',
        input: { array: [25, 10, 25, 5, 25, 10] },
      },
      {
        title: 'Single Element',
        example: '[42]',
        description: 'Trivial max-heap of size 1.',
      },
    ],
    performanceTips: [
      'Guaranteed O(n log n) time AND O(1) space — great safety fallback in Introsort.',
      'Not stable — avoid when equal keys must preserve original ordering.',
      'Slower than Quick Sort in practice due to poor CPU cache locality (jumps to 2i+1).',
      'Building the initial heap takes only O(n) via bottom-up Floyd heapify.',
    ],
  },

  'counting-sort': {
    intro:
      'Counting Sort breaks the O(n log n) comparison barrier by never comparing elements against each other. Instead, it tallies how often each integer key appears and computes exact output positions.',
    howItWorks: [
      'Find the range k = max(arr) - min(arr) + 1.',
      'Create a count array of size k initialized to zeros.',
      'Scan the input array and increment count[val - min].',
      'Convert count into a prefix-sum array so each slot holds its ending index.',
      'Traverse the input right-to-left, placing each item at output[--count[val - min]].',
      'Copy output back into the original array.',
    ],
    whyHeading: 'How It Beats O(n log n)',
    whyBody:
      'Any comparison-based sort needs Ω(n log n) comparisons in the worst case. By using integer keys directly as array indices, Counting Sort trades space proportional to the value range k for linear speed.',
    complexityDetails: {
      best: 'linear scan of n elements plus k buckets',
      average: 'blazing fast when k is comparable to or smaller than n',
      worst: 'still O(n + k) — but huge k blows up time and memory',
      space: 'extra count array of size k and output array of size n',
    },
    edgeCases: [
      {
        title: 'Small Value Range',
        example: '[4, 2, 2, 8, 3, 3, 1, 4]',
        description: 'Ideal case — tiny k makes Counting Sort fly.',
        input: { array: [4, 2, 2, 8, 3, 3, 1, 4] },
      },
      {
        title: 'All Identical',
        example: '[12, 12, 12, 12, 12]',
        description: 'Range k = 1 — minimal memory usage.',
        input: { array: [12, 12, 12, 12, 12] },
      },
      {
        title: 'Wide Sparse Range',
        example: '[1, 95, 2, 99, 3]',
        description: 'Only 5 items, yet allocates ~99 count slots!',
        input: { array: [1, 95, 2, 99, 3] },
      },
      {
        title: 'Negative Numbers',
        example: '[-5, 2, -3, 0, 4]',
        description: 'Shift keys by subtracting min(arr) to index safely.',
      },
    ],
    performanceTips: [
      'Stable when filling output from right to left (essential subroutine of Radix Sort).',
      'Only suited for integers or discrete keys with a small range k.',
      'Not in-place — needs O(n + k) auxiliary memory.',
      'Avoid when max - min >> n (use Comparison or Radix Sort instead).',
    ],
  },

  'radix-sort': {
    intro:
      'Radix Sort sorts integers digit-by-digit (from least significant digit to most significant digit) using a stable Counting Sort pass at each digit place value.',
    howItWorks: [
      'Find the maximum number to know how many digit passes d are needed.',
      'Start at exp = 1 (ones place).',
      'Run a stable Counting Sort keyed by (arr[i] / exp) % base.',
      'Write the partially sorted elements back into arr.',
      'Multiply exp by base (1 → 10 → 100...) and repeat until exp > max.',
    ],
    whyHeading: 'Why Stability Matters Here',
    whyBody:
      'When sorting by the tens digit, numbers with the same tens digit MUST retain the ones-digit order from the previous pass. Without stability, earlier passes would be scrambled.',
    complexityDetails: {
      best: 'processes every digit pass regardless of order',
      average: 'linear when digit count d is small and constant',
      worst: 'predictable O(d · (n + b)) independent of input distribution',
      space: 'buffer of size n plus small digit bucket array of size b',
    },
    edgeCases: [
      {
        title: 'Multi-Digit Mix',
        example: '[42, 7, 91, 5, 88, 12, 3]',
        description: 'Leading zero digits treated as 0 on tens pass.',
        input: { array: [42, 7, 91, 5, 88, 12, 3] },
      },
      {
        title: 'Same Ones Digit',
        example: '[81, 21, 51, 11, 41, 71]',
        description: 'Tie order breaks cleanly on the tens pass.',
        input: { array: [81, 21, 51, 11, 41, 71] },
      },
      {
        title: 'Already Sorted',
        example: '[10, 22, 35, 48, 63, 79]',
        description: 'Still executes all digit passes.',
        input: { array: [10, 22, 35, 48, 63, 79] },
      },
      {
        title: 'Negative Numbers',
        example: '[-15, 3, -2, 10, 0]',
        description: 'Requires partitioning negatives & positives separately.',
      },
    ],
    performanceTips: [
      'Using base 256 (bytes) with bit shifts beats decimal base 10 dramatically.',
      'Non-comparison and stable — outperforms O(n log n) sorts for huge integer arrays.',
      'Memory cost is modest: only O(n + b) extra space.',
      'Handles fixed-length strings and IP addresses cleanly.',
    ],
  },

  'bucket-sort': {
    intro:
      'Bucket Sort scatters elements into a number of evenly spaced buckets, sorts each small bucket individually (usually with Insertion Sort), and concatenates the buckets back in order.',
    howItWorks: [
      'Create k empty buckets spanning the input range [min..max].',
      'Map each element to its bucket index based on its scaled value.',
      'Insert each element into its assigned bucket.',
      'Sort each non-empty bucket individually (e.g., Insertion Sort).',
      'Concatenate all buckets from lowest to highest back into arr.',
    ],
    whyHeading: 'Why Distribute Into Buckets?',
    whyBody:
      'If values are spread uniformly, each bucket receives only a handful of elements—so sorting every bucket takes nearly constant time and the whole pass approaches linear speed.',
    complexityDetails: {
      best: 'uniform distribution spreads values evenly across buckets',
      average: 'expected linear time when bucket size stays O(1)',
      worst: 'all values cluster into one single bucket',
      space: 'stores k bucket lists holding all n items',
    },
    edgeCases: [
      {
        title: 'Uniform Spread',
        example: '[12, 27, 45, 58, 72, 86, 94]',
        description: 'Ideal case — almost one item per bucket.',
        input: { array: [12, 27, 45, 58, 72, 86, 94] },
      },
      {
        title: 'Clustered Input',
        example: '[11, 12, 13, 14, 15, 95]',
        description: 'Nearly everything lands in bucket 0 — degrades performance.',
        input: { array: [11, 12, 13, 14, 15, 95] },
      },
      {
        title: 'Duplicates',
        example: '[20, 40, 20, 60, 40, 20]',
        description: 'Stable when using stable bucket insertion.',
        input: { array: [20, 40, 20, 60, 40, 20] },
      },
      {
        title: 'All Equal',
        example: '[30, 30, 30, 30, 30]',
        description: 'Single range value — guard against dividing by max - min = 0.',
        input: { array: [30, 30, 30, 30, 30] },
      },
    ],
    performanceTips: [
      'Shines on uniformly distributed floating-point data in [0, 1).',
      'Guard bucket index math against max == min division-by-zero.',
      'Not in-place — allocates extra bucket storage.',
      'Pick a balanced fallback sort (Insertion Sort) per bucket.',
    ],
  },

  'timsort': {
    intro:
      'Timsort is the battle-tested hybrid algorithm powering Python’s sorted() and Java’s Arrays.sort() for objects. It detects already-ordered "runs", extends short runs with Insertion Sort, and merges them smartly.',
    howItWorks: [
      'Partition the array into small blocks (minrun size).',
      'Sort each tiny run using binary Insertion Sort.',
      'Maintain a stack of active runs following invariant size ratios.',
      'Merge adjacent runs using a temporary buffer whenever invariants break.',
      'Use galloping mode when one run keeps winning comparisons.',
      'Finish by merging remaining runs into one sorted array.',
    ],
    whyHeading: 'Why Python & Java Picked Timsort',
    whyBody:
      'Real-world data is rarely random—it is full of already-sorted chunks. Timsort exploits those natural runs to hit near O(n) on real data while keeping Merge Sort’s rock-solid O(n log n) worst case.',
    complexityDetails: {
      best: 'already sorted or reversed data becomes one single run',
      average: 'fast hybrid merging with tiny Insertion Sort bases',
      worst: 'guaranteed O(n log n) even on adversarial data',
      space: 'buffer up to n/2 elements during merge steps',
    },
    edgeCases: [
      {
        title: 'Already Sorted',
        example: '[5, 12, 23, 34, 48, 61, 79]',
        description: 'Best case — recognized as one natural run.',
        input: { array: [5, 12, 23, 34, 48, 61, 79] },
      },
      {
        title: 'Partially Ordered',
        example: '[10, 20, 30, 15, 25, 35, 45]',
        description: 'Excels by merging the two pre-sorted runs directly.',
        input: { array: [10, 20, 30, 15, 25, 35, 45] },
      },
      {
        title: 'Duplicates',
        example: '[30, 10, 30, 20, 10, 30, 20]',
        description: 'Strictly stable across runs and merges.',
        input: { array: [30, 10, 30, 20, 10, 30, 20] },
      },
      {
        title: 'Reverse Sorted',
        example: '[80, 65, 50, 35, 20, 10]',
        description: 'Real implementations detect descending runs and reverse in O(n)!',
        input: { array: [80, 65, 50, 35, 20, 10] },
      },
    ],
    performanceTips: [
      'Stable — preserves equal key order reliably.',
      'Extraordinarily adaptive on real-world timestamps, names, and logs.',
      'Combines Insertion Sort’s low overhead with Merge Sort’s stability.',
      'Needs O(n) worst-case temporary memory for merges.',
    ],
  },

  // =========================================================
  // 2. SEARCHING & SELECTION
  // =========================================================
  'linear-search': {
    intro:
      'Linear Search checks every element one by one from start to finish until it finds the target value or exhausts the array. It works on unsorted data with zero setup.',
    howItWorks: [
      'Start at index i = 0.',
      'Compare arr[i] with target.',
      'If arr[i] == target, immediately return index i.',
      'Otherwise increment i by 1.',
      'If i reaches n without a match, return -1 (not found).',
    ],
    whyHeading: 'When Is Linear Search Actually Best?',
    whyBody:
      'Sorting first takes O(n log n). If you only search an unsorted list once—or the list is tiny—scanning straight through in O(n) is faster overall and has unbeatable CPU cache prefetching.',
    complexityDetails: {
      best: 'target is located at index 0',
      average: 'inspects roughly half the array (n/2)',
      worst: 'target is at the very end or not present at all',
      space: 'constant extra memory — just a loop index',
    },
    edgeCases: [
      {
        title: 'Target at Start',
        example: 'target = 42',
        description: 'Best case O(1) — found on the very first check.',
        input: { array: [42, 17, 68, 29, 53, 11, 79], target: 42 },
      },
      {
        title: 'Target at End',
        example: 'target = 79',
        description: 'Worst case — checks every single item.',
        input: { array: [11, 17, 29, 42, 53, 68, 79], target: 79 },
      },
      {
        title: 'Not Found',
        example: 'target = 99',
        description: 'Scans entire array and cleanly returns -1.',
        input: { array: [11, 17, 29, 42, 53, 68, 79], target: 99 },
      },
      {
        title: 'Single Element',
        example: '[42], target = 42',
        description: 'Trivial case — compares once.',
      },
    ],
    performanceTips: [
      'Works on unsorted data and linked lists (no random access needed).',
      'Returns the first matching occurrence if duplicates exist.',
      'Extremely cache-friendly sequential memory access.',
      'For repeated queries on static data, sort once and switch to Binary Search or a Hash Map.',
    ],
  },

  'binary-search-iterative': {
    intro:
      'Binary Search finds a target inside a sorted array by repeatedly halving the search interval. Each comparison eliminates half of the remaining candidates.',
    howItWorks: [
      'Set lo = 0 and hi = n - 1.',
      'While lo <= hi, compute mid = lo + floor((hi - lo) / 2).',
      'If arr[mid] == target, return mid.',
      'If arr[mid] < target, discard the left half by setting lo = mid + 1.',
      'Otherwise discard the right half by setting hi = mid - 1.',
      'If the loop finishes without a match, return -1.',
    ],
    whyHeading: 'Why Halving Is So Powerful',
    whyBody:
      'Doubling the array size adds only ONE extra comparison! Searching 1,000,000 sorted items takes at most 20 steps instead of 1,000,000.',
    complexityDetails: {
      best: 'target sits right at the initial midpoint',
      average: 'search interval halves every single iteration',
      worst: 'missing target exhausts the interval in log₂(n) checks',
      space: 'iterative loop uses constant O(1) memory',
    },
    edgeCases: [
      {
        title: 'Hit on First Mid',
        example: 'target = 36',
        description: 'Best case O(1) — finds target immediately.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 36 },
      },
      {
        title: 'Target Missing',
        example: 'target = 50',
        description: 'Worst case — lo crosses hi cleanly and returns -1.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 50 },
      },
      {
        title: 'First Element',
        example: 'target = 7',
        description: 'Boundary check at index 0.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 7 },
      },
      {
        title: 'Last Element',
        example: 'target = 91',
        description: 'Boundary check at index n - 1.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 91 },
      },
    ],
    performanceTips: [
      'Use lo + (hi - lo) / 2 to avoid integer overflow in C/Java/C#.',
      'Requires strictly monotonic (sorted) input.',
      'Iterative form avoids O(log n) call stack overhead of recursion.',
      'Watch off-by-one bugs: verify loop invariant (lo <= hi vs lo < hi).',
    ],
  },

  'binary-search-recursive': {
    intro:
      'Recursive Binary Search expresses the classic divide-and-conquer search directly as self-calling subproblems, shrinking the active interval [lo..hi] by half on every stack frame.',
    howItWorks: [
      'Base case: if lo > hi, the search range is empty — return -1.',
      'Compute mid = lo + floor((hi - lo) / 2).',
      'If arr[mid] == target, return mid.',
      'If arr[mid] < target, recurse on [mid + 1 .. hi].',
      'Else recurse on [lo .. mid - 1].',
    ],
    whyHeading: 'Iterative vs Recursive',
    whyBody:
      'Both perform identical comparisons and run in O(log n) time. The recursive form reads like the mathematical recurrence, while the iterative form saves stack space.',
    complexityDetails: {
      best: 'first recursive call hits the exact middle element',
      average: 'depth grows logarithmically with array size',
      worst: 'missing target reaches depth ⌈log₂(n)⌉',
      space: 'each recursive call adds a stack frame',
    },
    edgeCases: [
      {
        title: 'First Mid Match',
        example: 'target = 36',
        description: 'Returns immediately from stack depth 1.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 36 },
      },
      {
        title: 'Missing Target',
        example: 'target = 60',
        description: 'Hits base case lo > hi and unwinds.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 60 },
      },
      {
        title: 'Lower Boundary',
        example: 'target = 7',
        description: 'Recurses strictly leftward to index 0.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 7 },
      },
      {
        title: 'Upper Boundary',
        example: 'target = 91',
        description: 'Recurses strictly rightward to index n - 1.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 91 },
      },
    ],
    performanceTips: [
      'Always pass lo and hi indices instead of slicing subarrays (which would cost O(n)!).',
      'Watch stack depth — though log₂(10⁹) is only ~30 frames.',
      'Use lo + (hi - lo) / 2 to prevent overflow.',
      'Must be run on sorted input.',
    ],
  },

  'lower-upper-bound': {
    intro:
      'Lower Bound finds the first index where arr[i] >= target (insertion point), while Upper Bound finds the first index strictly greater than target—crucial when duplicates exist.',
    howItWorks: [
      'Set lo = 0 and hi = n (half-open range [lo, hi)).',
      'While lo < hi, compute mid = lo + floor((hi - lo) / 2).',
      'For lower_bound: if arr[mid] < target, set lo = mid + 1; else hi = mid.',
      'For upper_bound: if arr[mid] <= target, set lo = mid + 1; else hi = mid.',
      'When lo == hi, return lo as the exact boundary index.',
    ],
    whyHeading: 'Why Half-Open [lo, hi) Wins',
    whyBody:
      'Returning hi = n lets you cleanly represent "insert at the very end" without special cases. And upper_bound - lower_bound instantly gives the exact count of any duplicate value!',
    complexityDetails: {
      best: 'always narrows the range until lo == hi (log₂ n steps)',
      average: 'halves candidate space every iteration',
      worst: 'never stops early on match because it must find the leftmost boundary',
      space: 'purely iterative O(1) extra memory',
    },
    edgeCases: [
      {
        title: 'Duplicate Cluster',
        example: 'target = 30',
        description: 'Finds the first occurrence among repeated 30s.',
        input: { array: [10, 20, 30, 30, 30, 40, 50], target: 30 },
      },
      {
        title: 'Between Values',
        example: 'target = 35',
        description: 'Returns exact sorted insertion index.',
        input: { array: [10, 20, 30, 40, 50, 60], target: 35 },
      },
      {
        title: 'Smaller Than All',
        example: 'target = 2',
        description: 'Boundary settles cleanly at index 0.',
        input: { array: [10, 20, 30, 40, 50, 60], target: 2 },
      },
      {
        title: 'Larger Than All',
        example: 'target = 99',
        description: 'Boundary lands at index n (end of array).',
        input: { array: [10, 20, 30, 40, 50, 60], target: 99 },
      },
    ],
    performanceTips: [
      'Powering C++ std::lower_bound, Python bisect_left, and binary-search-on-answer tricks.',
      'Use lo < hi and hi = mid (never mid - 1) so the answer is never discarded.',
      'Count occurrences of x in O(log n) with upper_bound(x) - lower_bound(x).',
      'Always verify hi starts at n, not n - 1.',
    ],
  },

  'jump-search': {
    intro:
      'Jump Search hops forward through a sorted array in fixed blocks of size √n until it overshoots the target, then performs a short linear scan inside the single matching block.',
    howItWorks: [
      'Choose block step size m = floor(√n).',
      'Jump forward from index 0 by m until arr[min(step, n) - 1] >= target or end reached.',
      'Record prev as the start of the candidate block.',
      'Linearly scan from prev up to min(step, n) - 1.',
      'Return index if matched, otherwise -1.',
    ],
    whyHeading: 'Why √n Is the Optimal Jump',
    whyBody:
      'With block size m, worst-case jumps are n/m and linear scan steps are m. Minimizing n/m + m via calculus hits the sweet spot right at m = √n.',
    complexityDetails: {
      best: 'target lies at the first checked index',
      average: 'balances block jumps and short linear finish',
      worst: 'at most 2√n comparisons total',
      space: 'constant O(1) extra memory',
    },
    edgeCases: [
      {
        title: 'Target in First Block',
        example: 'target = 14',
        description: 'No jumps needed — immediate short scan.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 14 },
      },
      {
        title: 'Target Near End',
        example: 'target = 79',
        description: 'Jumps multiple √n blocks before scanning.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 79 },
      },
      {
        title: 'Not Present',
        example: 'target = 50',
        description: 'Stops once block exceeds 50 and scans block only.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 50 },
      },
      {
        title: 'Larger Than Max',
        example: 'target = 99',
        description: 'Clamps final jump with min(step, n) safely.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 99 },
      },
    ],
    performanceTips: [
      'Only ever moves forward — useful when jumping backward is costly (skip lists, tape, paged data).',
      'Slower than Binary Search O(log n), faster than Linear Search O(n).',
      'Requires sorted input.',
      'Simple O(1) space with no division or recursion.',
    ],
  },

  'interpolation-search': {
    intro:
      'Interpolation Search improves on Binary Search by guessing where the target probably sits based on its value—just like opening a dictionary near the "M" section instead of always turning to the exact center.',
    howItWorks: [
      'Ensure target lies within [arr[lo]..arr[hi]].',
      'Estimate probe pos = lo + floor((target - arr[lo]) × (hi - lo) / (arr[hi] - arr[lo])).',
      'If arr[pos] == target, return pos.',
      'If arr[pos] < target, move lo = pos + 1.',
      'Else move hi = pos - 1.',
      'Repeat while lo <= hi and target stays inside bounds.',
    ],
    whyHeading: 'Proportional Guessing',
    whyBody:
      'Instead of blindly probing 50%, linear interpolation predicts the exact fractional offset. On uniformly spaced numbers, each probe narrows the range dramatically faster than halving.',
    complexityDetails: {
      best: 'first proportional estimate hits the target',
      average: 'super-logarithmic speed on uniformly distributed sorted data',
      worst: 'exponentially skewed data degrades probes to one step at a time',
      space: 'constant O(1) extra memory',
    },
    edgeCases: [
      {
        title: 'Uniform Spacing',
        example: 'target = 70',
        description: 'Best case — formula predicts exact index in 1 shot!',
        input: { array: [10, 20, 30, 40, 50, 60, 70, 80, 90], target: 70 },
      },
      {
        title: 'Skewed Data',
        example: 'target = 12',
        description: 'Huge outlier 99 biases the formula leftward.',
        input: { array: [2, 4, 6, 8, 10, 12, 99], target: 12 },
      },
      {
        title: 'Out of Range',
        example: 'target = 99',
        description: 'Bounded check exits immediately in O(1).',
        input: { array: [10, 20, 30, 40, 50, 60], target: 99 },
      },
      {
        title: 'Equal Bounds',
        example: '[15, 15, 15, 15]',
        description: 'Guard arr[hi] == arr[lo] to prevent division by zero!',
        input: { array: [15, 15, 15, 15], target: 15 },
      },
    ],
    performanceTips: [
      'Always check arr[hi] != arr[lo] before dividing.',
      'Use Binary Search instead if data distribution is clustered or exponential.',
      'Watch integer overflow when multiplying (target - arr[lo]) * (hi - lo).',
      'Shines on large uniformly spaced numeric tables or timestamps.',
    ],
  },

  'exponential-search': {
    intro:
      'Exponential Search finds a bounding range for the target by doubling the probe index (1, 2, 4, 8, 16…), then runs Binary Search inside that tight final window.',
    howItWorks: [
      'Check index 0 first; if matched, return 0.',
      'Start bound = 1.',
      'While bound < n and arr[bound] <= target, double bound *= 2.',
      'Run Binary Search within [bound / 2 .. min(bound, n - 1)].',
      'Return the matched index or -1.',
    ],
    whyHeading: 'Built for Unbounded Arrays',
    whyBody:
      'If you don’t know an array’s length—or the target sits near the front of a massive list—exponentially doubling reaches index i in just O(log i) steps instead of O(log n).',
    complexityDetails: {
      best: 'target sits at index 0',
      average: 'proportional to position i, not full length n',
      worst: 'doubling plus binary search stays strictly logarithmic',
      space: 'constant O(1) memory with iterative Binary Search',
    },
    edgeCases: [
      {
        title: 'Target Near Start',
        example: 'target = 14',
        description: 'Stops doubling very early — faster than full Binary Search.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 14 },
      },
      {
        title: 'Target Near End',
        example: 'target = 91',
        description: 'Doubles past n and clamps final window to n - 1.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 91 },
      },
      {
        title: 'Missing Value',
        example: 'target = 30',
        description: 'Bounds between indices 2 and 4 then returns -1.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 30 },
      },
      {
        title: 'Index 0 Match',
        example: 'target = 7',
        description: 'Immediate early exit before doubling loop.',
        input: { array: [7, 14, 21, 29, 36, 44, 53, 68, 79, 91], target: 7 },
      },
    ],
    performanceTips: [
      'Works cleanly on infinite/streaming sorted sequences.',
      'Beats standard Binary Search when targets cluster near index 0.',
      'Always clamp the right bound with min(bound, n - 1).',
      'Powers galloping mode inside Python/Java’s Timsort.',
    ],
  },

  'quickselect': {
    intro:
      'Quickselect finds the k-th smallest (or largest) element in an unsorted array without sorting the whole thing—by recursing only into the single partition side that holds index k.',
    howItWorks: [
      'Pick a pivot and partition [lo..hi] so smaller values sit left and larger right.',
      'Let p be the pivot’s final index.',
      'If p == k, we found the k-th element — return arr[p]!',
      'If k < p, discard the right side and search only [lo..p-1].',
      'Else discard the left side and search only [p+1..hi].',
    ],
    whyHeading: 'Why It Runs in Linear O(n) Time',
    whyBody:
      'Unlike Quick Sort which recurses into BOTH halves, Quickselect throws away half each step: n + n/2 + n/4 + … = 2n, yielding expected O(n) time!',
    complexityDetails: {
      best: 'lucky first pivot lands directly on rank k',
      average: 'geometric series shrinks work to linear ~2n comparisons',
      worst: 'bad pivots shrink subarray by only 1 element each round',
      space: 'in-place iterative loop uses constant memory',
    },
    edgeCases: [
      {
        title: 'Find Median',
        example: 'k = 3',
        description: 'Classic median query without full sorting.',
        input: { array: [42, 17, 68, 29, 53, 11, 79, 34], target: 3 },
      },
      {
        title: 'Minimum (k = 0)',
        example: 'k = 0',
        description: 'Repeatedly discards right partition down to index 0.',
        input: { array: [42, 17, 68, 29, 53, 11, 79, 34], target: 0 },
      },
      {
        title: 'Maximum (k = n-1)',
        example: 'k = 6',
        description: 'Searches rightward until reaching the largest value.',
        input: { array: [42, 17, 68, 29, 53, 11, 79], target: 6 },
      },
      {
        title: 'Already Sorted',
        example: 'k = 2',
        description: 'Random pivot prevents O(n²) worst-case drift.',
        input: { array: [10, 20, 30, 40, 50, 60], target: 2 },
      },
    ],
    performanceTips: [
      'Mutates the array in-place — clone first if original order must survive.',
      'Randomize pivot (or use Introselect) to guarantee linear performance.',
      'Faster than sorting O(n log n) whenever you only need Top-K or Median.',
      'Used inside C++ std::nth_element.',
    ],
  },

  // =========================================================
  // 3. ARRAYS, TWO POINTERS & SLIDING WINDOW
  // =========================================================
  'kadane-max-subarray': {
    intro:
      'Kadane’s Algorithm finds the contiguous subarray with the largest possible sum in a single linear pass by deciding at every element whether to extend the current streak or start fresh.',
    howItWorks: [
      'Initialize currentSum = arr[0] and bestSum = arr[0].',
      'Loop i from 1 to n - 1.',
      'Update currentSum = max(arr[i], currentSum + arr[i]).',
      'If currentSum > bestSum, update bestSum = currentSum.',
      'Return bestSum after scanning all elements.',
    ],
    whyHeading: 'The Local-vs-Global Insight',
    whyBody:
      'If the running sum behind you ever drags negative, carrying it forward can only hurt future elements. Starting fresh at arr[i] instantly drops dead weight.',
    complexityDetails: {
      best: 'always inspects every element once',
      average: 'single linear pass across the array',
      worst: 'guaranteed O(n) with no nested loops',
      space: 'only two scalar variables (currentSum, bestSum)',
    },
    edgeCases: [
      {
        title: 'Mixed Signs',
        example: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]',
        description: 'Classic example — best subarray [4,-1,2,1] sums to 6.',
        input: { array: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
      },
      {
        title: 'All Negative',
        example: '[-8, -3, -6, -2, -5]',
        description: 'Initializing to arr[0] correctly returns -2 (not 0!).',
        input: { array: [-8, -3, -6, -2, -5] },
      },
      {
        title: 'All Positive',
        example: '[4, 7, 2, 9, 5]',
        description: 'Extends continuously to sum the entire array.',
        input: { array: [4, 7, 2, 9, 5] },
      },
      {
        title: 'Single Negative',
        example: '[-42]',
        description: 'Best non-empty subarray is simply -42.',
      },
    ],
    performanceTips: [
      'Initialize bestSum to arr[0], NOT 0, so all-negative arrays return the least negative item.',
      'Track start/end indices whenever you reset currentSum to reconstruct the subarray.',
      'Online algorithm — works on streaming data in O(1) memory.',
      'Classic 1D dynamic programming transition simplified to O(1) space.',
    ],
  },

  'prefix-sum': {
    intro:
      'Prefix Sum precomputes cumulative totals so any contiguous range sum query sum(l..r) can be answered instantaneously in O(1) time instead of re-looping.',
    howItWorks: [
      'Allocate a prefix array with prefix[0] = arr[0] (or length n+1 with prefix[0] = 0).',
      'For each i from 1 to n - 1, compute prefix[i] = prefix[i - 1] + arr[i].',
      'Store the finished prefix table for repeated O(1) lookups.',
      'To answer any range query [l..r], return prefix[r] - (l > 0 ? prefix[l - 1] : 0).',
    ],
    whyHeading: 'Precompute Once, Query Forever',
    whyBody:
      'Subtracting the cumulative total just before index l cleanly cancels out everything before your range, leaving only the sum inside [l..r].',
    complexityDetails: {
      best: 'O(n) build time, then O(1) per query',
      average: 'huge win whenever there are many range queries',
      worst: 'point updates invalidate suffix entries (use Fenwick Tree for updates)',
      space: 'stores one cumulative array of length n (or n+1)',
    },
    edgeCases: [
      {
        title: 'Standard Array',
        example: '[5, 12, 8, 20, 4, 15]',
        description: 'Monotonically increasing cumulative sums.',
        input: { array: [5, 12, 8, 20, 4, 15] },
      },
      {
        title: 'Negative Values',
        example: '[10, -4, 7, -12, 15, -3]',
        description: 'Cumulative sums can rise and fall cleanly.',
        input: { array: [10, -4, 7, -12, 15, -3] },
      },
      {
        title: 'All Zeros',
        example: '[0, 0, 0, 0, 0]',
        description: 'Every prefix sum stays flat at zero.',
        input: { array: [0, 0, 0, 0, 0] },
      },
      {
        title: 'Large Sums',
        example: '10⁵ elements',
        description: 'Use 64-bit integers (long/i64) to avoid overflow.',
      },
    ],
    performanceTips: [
      'Use an extra leading 0 (length n+1) to eliminate the l > 0 boundary branch.',
      'Combine with a Hash Map to count subarrays matching any target sum k in O(n)!',
      'Static arrays only — if values mutate often, upgrade to a Fenwick or Segment Tree.',
      'Generalizes easily to 2D grids via inclusion-exclusion.',
    ],
  },

  'fixed-sliding-window': {
    intro:
      'Fixed-Size Sliding Window computes aggregates over every contiguous block of length k in O(n) time by adding the incoming right element and subtracting the outgoing left element.',
    howItWorks: [
      'Sum the first k elements to initialize windowSum.',
      'Slide the right edge i from k to n - 1.',
      'Add arr[i] entering the right side of the window.',
      'Subtract arr[i - k] leaving the left side of the window.',
      'Update bestAnswer after each slide.',
    ],
    whyHeading: 'Stop Re-Summing Overlap',
    whyBody:
      'Two consecutive windows of size k share k - 1 identical elements. Sliding reuses that overlap in O(1) work instead of repeating an O(k) inner loop.',
    complexityDetails: {
      best: 'single pass adding/subtracting one item per step',
      average: 'turns O(n·k) brute force directly into O(n)',
      worst: 'linear time regardless of window size k',
      space: 'constant memory — tracks only window state',
    },
    edgeCases: [
      {
        title: 'Standard Window',
        example: '[14, 22, 9, 31, 18, 27, 11, 25]',
        description: 'Slides fixed window smoothly to find max sum.',
        input: { array: [14, 22, 9, 31, 18, 27, 11, 25] },
      },
      {
        title: 'Peak at End',
        example: '[5, 8, 4, 12, 45, 52, 60]',
        description: 'Ensures final window at n-1 is evaluated.',
        input: { array: [5, 8, 4, 12, 45, 52, 60] },
      },
      {
        title: 'All Equal',
        example: '[20, 20, 20, 20, 20, 20]',
        description: 'Window sum stays constant throughout.',
        input: { array: [20, 20, 20, 20, 20, 20] },
      },
      {
        title: 'k > n',
        example: 'window wider than array',
        description: 'Guard early and return null / 0 before looping.',
      },
    ],
    performanceTips: [
      'Works for any invertible aggregate: sum, XOR, frequency counts.',
      'For max/min inside a fixed window, pair with a Monotonic Deque.',
      'Avoids floating-point drift when maintaining averages over long streams.',
      'Always handle k == 0 or k > n safely.',
    ],
  },

  'variable-sliding-window': {
    intro:
      'Variable-Size Sliding Window expands a right pointer to absorb elements and shrinks a left pointer whenever a constraint is met or violated—finding shortest/longest valid subarrays in O(n) time.',
    howItWorks: [
      'Start left = 0 and running window state (e.g., sum = 0).',
      'Expand right across the array, adding arr[right] to the window.',
      'While the window violates (or satisfies) the target condition, shrink left.',
      'Update best length/answer at the valid boundary.',
      'Continue until right reaches the end.',
    ],
    whyHeading: 'Why Nested Loops Still Run in O(n)',
    whyBody:
      'Even though there is a while loop inside a for loop, left only ever moves forward! Both pointers cross the array at most once, capping total operations at 2n.',
    complexityDetails: {
      best: 'left and right sweep forward at most once each',
      average: 'linear amortized time across the entire input',
      worst: 'every element enters and leaves the window at most once',
      space: 'constant memory for sum windows (or O(Σ) for char frequency maps)',
    },
    edgeCases: [
      {
        title: 'Exact Target Hit',
        example: 'target = 40',
        description: 'Expands and shrinks smoothly to match target sum.',
        input: { array: [12, 18, 25, 10, 32, 15, 22], target: 40 },
      },
      {
        title: 'Single Item Exceeds',
        example: 'target = 25',
        description: 'Element 50 shrinks window right down to length 1.',
        input: { array: [5, 8, 50, 7, 6], target: 25 },
      },
      {
        title: 'Unreachable Target',
        example: 'target = 99',
        description: 'Total array sum is too small — returns 0 / ∞.',
        input: { array: [10, 12, 15, 8, 11], target: 99 },
      },
      {
        title: 'Negative Numbers',
        example: '[-5, 10, -2, 8]',
        description: 'Breaks window monotonicity! Use Prefix Sum + HashMap instead.',
      },
    ],
    performanceTips: [
      'Sum-based shrinking ONLY works when all numbers are non-negative.',
      'For substring constraints, combine with a frequency map or counter.',
      'Each pointer advances monotonically — never reset left back to 0.',
      'Classic tool for minimum subarray sum ≥ target and longest unique substring.',
    ],
  },

  'two-pointers-two-sum': {
    intro:
      'Opposite-Ends Two Pointers solves Two Sum on a sorted array in O(n) time and O(1) space by squeezing pointers inward from both extremes based on whether the current sum is too small or too large.',
    howItWorks: [
      'Place left = 0 at the smallest value and right = n - 1 at the largest.',
      'Compute sum = arr[left] + arr[right].',
      'If sum == target, return [left, right].',
      'If sum < target, increment left to increase the sum.',
      'If sum > target, decrement right to decrease the sum.',
      'Repeat while left < right.',
    ],
    whyHeading: 'Why Sorting Lets You Skip Pairs Safely',
    whyBody:
      'If the smallest plus the largest is still too small, the smallest can NEVER pair with anything else to hit target—so discarding it safely eliminates an entire row of pairs at once.',
    complexityDetails: {
      best: 'first and last elements sum straight to target',
      average: 'pointers meet in linear time without nested loops',
      worst: 'missing pair exhausts pointers after n - 1 moves',
      space: 'zero HashMap overhead — purely constant memory',
    },
    edgeCases: [
      {
        title: 'Pair Found Inside',
        example: 'target = 47',
        description: 'Converges cleanly onto matching sorted pair.',
        input: { array: [4, 11, 17, 23, 30, 38, 46, 55], target: 47 },
      },
      {
        title: 'Extreme Ends Match',
        example: 'target = 59',
        description: 'Best case O(1) — arr[0] + arr[n-1] == 59.',
        input: { array: [4, 11, 17, 23, 30, 38, 46, 55], target: 59 },
      },
      {
        title: 'No Valid Pair',
        example: 'target = 90',
        description: 'Pointers cross cleanly and return not found.',
        input: { array: [4, 11, 17, 23, 30, 38, 46, 55], target: 90 },
      },
      {
        title: 'Duplicate Pair',
        example: 'target = 40',
        description: 'Handles repeated values like 20 + 20 cleanly.',
        input: { array: [10, 20, 20, 30, 40], target: 40 },
      },
    ],
    performanceTips: [
      'Requires sorted input; on unsorted data, use a Hash Map for O(n) time without sorting.',
      'Foundation for 3Sum, 4Sum, and Container With Most Water.',
      'Watch loop condition: left < right so the same element is never paired with itself.',
      'Use 64-bit arithmetic if values can approach integer limits.',
    ],
  },

  'container-most-water': {
    intro:
      'Container With Most Water picks two vertical lines that trap the maximum rectangular area between them, moving the shorter wall inward on each step until the pointers meet.',
    howItWorks: [
      'Initialize left = 0, right = n - 1, and maxArea = 0.',
      'Calculate area = (right - left) × min(height[left], height[right]).',
      'Update maxArea = max(maxArea, area).',
      'If height[left] < height[right], increment left.',
      'Otherwise decrement right.',
      'Stop when left >= right.',
    ],
    whyHeading: 'Why Move the Shorter Wall?',
    whyBody:
      'Area is bottlenecked by the shorter line. Moving the taller wall inward shrinks width AND cannot raise the height cap—so only moving the shorter line has any chance of beating maxArea.',
    complexityDetails: {
      best: 'always sweeps both pointers until they meet',
      average: 'single linear pass across all walls',
      worst: 'strictly O(n) instead of O(n²) brute-force pairs',
      space: 'only three integer trackers',
    },
    edgeCases: [
      {
        title: 'Tall Center Walls',
        example: '[18, 45, 32, 12, 58, 28, 48, 36]',
        description: 'Balancing width vs taller interior pillars.',
        input: { array: [18, 45, 32, 12, 58, 28, 48, 36] },
      },
      {
        title: 'Tallest at Ends',
        example: '[70, 10, 15, 20, 12, 65]',
        description: 'Initial full-width frame wins immediately.',
        input: { array: [70, 10, 15, 20, 12, 65] },
      },
      {
        title: 'Equal Heights',
        example: '[30, 30, 30, 30, 30]',
        description: 'Widest span traps maximum water.',
        input: { array: [30, 30, 30, 30, 30] },
      },
      {
        title: 'Monotonic Ramp',
        example: '[10, 20, 30, 40, 50, 60]',
        description: 'Left pointer climbs steadily toward the middle.',
        input: { array: [10, 20, 30, 40, 50, 60] },
      },
    ],
    performanceTips: [
      'Greedy proof by elimination — you never miss a better pair.',
      'When heights are equal, advancing either side (or both) is safe.',
      'Different from Trapping Rain Water, which sums pockets above EVERY bar.',
      'Zero extra space and single cache-friendly pass.',
    ],
  },

  'trapping-rain-water': {
    intro:
      'Trapping Rain Water computes how much rainwater collects between elevation bars after a storm using two inward-moving pointers tracking the tallest wall seen so far from each side.',
    howItWorks: [
      'Set left = 0, right = n - 1, leftMax = 0, rightMax = 0, water = 0.',
      'If height[left] <= height[right], handle the left side.',
      'Update leftMax if height[left] is taller; else add leftMax - height[left] to water.',
      'Advance left inward (mirror symmetrically when handling right).',
      'Repeat until left meets right.',
    ],
    whyHeading: 'Water Level Follows the Lower Side',
    whyBody:
      'At any bar, trapped water equals min(leftMax, rightMax) - height[i]. Knowing height[left] <= height[right] guarantees the right side has a wall at least as tall as leftMax—no precomputed arrays required!',
    complexityDetails: {
      best: 'single pass from both ends inward',
      average: 'strictly linear processing',
      worst: 'guaranteed O(n) with zero nested loops',
      space: 'optimizes prefix/suffix max arrays down to O(1)',
    },
    edgeCases: [
      {
        title: 'Multi-Valley Terrain',
        example: '[10, 40, 15, 35, 10, 50, 20, 30]',
        description: 'Collects water in multiple independent basins.',
        input: { array: [10, 40, 15, 35, 10, 50, 20, 30] },
      },
      {
        title: 'Deep Bowl',
        example: '[50, 10, 5, 10, 50]',
        description: 'Traps a huge unified pool between outer peaks.',
        input: { array: [50, 10, 5, 10, 50] },
      },
      {
        title: 'Monotonic Slope',
        example: '[10, 20, 30, 40, 50]',
        description: 'Water drains completely off — returns 0.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Flat Plateau',
        example: '[25, 25, 25, 25, 25]',
        description: 'No dips exist — zero trapped water.',
        input: { array: [25, 25, 25, 25, 25] },
      },
    ],
    performanceTips: [
      'Prefix/suffix max arrays are easier to write first (O(n) space); two pointers cuts space to O(1).',
      'Can also be solved layer-by-layer with a Monotonic Stack.',
      'Only non-negative elevations make physical sense.',
      'Great showcase of invariant-driven pointer optimization.',
    ],
  },

  'boyer-moore-majority': {
    intro:
      'Boyer-Moore Majority Vote finds the element appearing strictly more than ⌊n/2⌋ times in a single O(n) pass and O(1) space by pairing off and canceling different elements.',
    howItWorks: [
      'Start with candidate = null and count = 0.',
      'For each element x in the array:',
      'If count == 0, elect x as the new candidate.',
      'If x == candidate, increment count; otherwise decrement count.',
      'Optional verification pass: count occurrences of candidate to confirm > n/2.',
    ],
    whyHeading: 'Why Cancellation Works',
    whyBody:
      'Think of every majority voter canceling out one non-majority voter in a battle. Because the majority has strictly more than half the votes, it is guaranteed to be the last one standing.',
    complexityDetails: {
      best: 'one clean linear pass',
      average: 'single pass (plus optional verification pass)',
      worst: 'never requires sorting or a HashMap',
      space: 'only two variables: candidate and count',
    },
    edgeCases: [
      {
        title: 'Clear Majority',
        example: '[7, 2, 7, 7, 4, 7, 2, 7, 4]',
        description: '7 survives cancellation with 5 out of 9 votes.',
        input: { array: [7, 2, 7, 7, 4, 7, 2, 7, 4] },
      },
      {
        title: 'No True Majority',
        example: '[1, 2, 3, 4, 5]',
        description: 'Returns a survivor — always run a verify pass if unguaranteed!',
        input: { array: [1, 2, 3, 4, 5] },
      },
      {
        title: 'All Identical',
        example: '[9, 9, 9, 9, 9]',
        description: 'Count climbs straight to n.',
        input: { array: [9, 9, 9, 9, 9] },
      },
      {
        title: 'Streaming Input',
        example: 'unbounded data stream',
        description: 'Runs in constant RAM without buffering history.',
      },
    ],
    performanceTips: [
      'Always add a second O(n) verify pass unless a majority is guaranteed to exist.',
      'Beats HashMap counting by saving O(n) memory.',
      'Generalizes to finding elements appearing > ⌊n/3⌋ times using 2 candidates.',
      'Ideal for distributed streaming telemetry.',
    ],
  },

  'dutch-national-flag': {
    intro:
      'Edsger Dijkstra’s Dutch National Flag algorithm partitions three distinct value classes (low, mid, high) in a single in-place O(n) pass using three coordinated pointers.',
    howItWorks: [
      'Initialize lo = 0, mid = 0, hi = n - 1.',
      'While mid <= hi:',
      'If arr[mid] is low (e.g. 10), swap with arr[lo], then increment both lo and mid.',
      'If arr[mid] is mid (e.g. 20), leave in place and increment mid.',
      'If arr[mid] is high (e.g. 30), swap with arr[hi] and decrement hi ONLY.',
    ],
    whyHeading: 'The 4-Region Invariant',
    whyBody:
      'At every step: [0..lo-1] are all low, [lo..mid-1] are all mid, [mid..hi] are unknown, and [hi+1..n-1] are all high. When the unknown window vanishes, the array is partitioned.',
    complexityDetails: {
      best: 'single pass with zero nested loops',
      average: 'touches each element at most once',
      worst: 'strictly linear — never degrades',
      space: 'purely in-place with 3 index variables',
    },
    edgeCases: [
      {
        title: 'Balanced 3 Groups',
        example: '[30, 10, 20, 30, 10, 10, 20, 30, 20]',
        description: 'Sorts into crisp 10s, 20s, and 30s bands.',
        input: { array: [30, 10, 20, 30, 10, 10, 20, 30, 20] },
      },
      {
        title: 'Only Highs & Lows',
        example: '[30, 10, 30, 10, 30, 10]',
        description: 'Middle band ends up empty cleanly.',
        input: { array: [30, 10, 30, 10, 30, 10] },
      },
      {
        title: 'Already Partitioned',
        example: '[10, 10, 20, 20, 30, 30]',
        description: 'Minimal pointer shifts and finishes cleanly.',
        input: { array: [10, 10, 20, 20, 30, 30] },
      },
      {
        title: 'Reversed Groups',
        example: '[30, 30, 20, 20, 10, 10]',
        description: 'Swaps outer groups accurately on first pass.',
        input: { array: [30, 30, 20, 20, 10, 10] },
      },
    ],
    performanceTips: [
      'Critical bug check: NEVER advance mid after swapping with hi, because the incoming element is unchecked.',
      'Not stable — swaps jump across equal values.',
      'Powers 3-Way Quick Sort for duplicate-heavy arrays.',
      'One-pass upgrade over two-pass counting sort for 3 categories.',
    ],
  },

  // =========================================================
  // 4. LINKED LISTS
  // =========================================================
  'singly-linked-list': {
    intro:
      'A Singly Linked List stores nodes chained sequentially via next pointers. It supports O(1) head insertion/deletion without shifting arrays, trading off O(n) sequential lookup.',
    howItWorks: [
      'Each node holds a value and a pointer next to the following node (or null).',
      'Track head as the entry point to the chain.',
      'To insert at head: point newNode.next to head and update head = newNode.',
      'To traverse or search: follow cur = cur.next until cur == null.',
      'To delete a node: rewire prev.next = cur.next to bypass it.',
    ],
    whyHeading: 'Pointers Beat Shifting',
    whyBody:
      'Inserting at the start of an array forces shifting all n elements right. In a linked list, you simply point one new node at the old head in constant time.',
    complexityDetails: {
      best: 'O(1) insert/delete at the head pointer',
      average: 'O(n) to reach middle or tail without a tail pointer',
      worst: 'linear traversal for arbitrary index lookup',
      space: 'one extra next pointer per stored node',
    },
    edgeCases: [
      {
        title: 'Standard Chain',
        example: '12 → 24 → 36 → 48 → 60',
        description: 'Traverses node-by-node to null terminator.',
        input: { array: [12, 24, 36, 48, 60] },
      },
      {
        title: 'Short List',
        example: '10 → 20 → 30',
        description: 'Quick head, middle, and tail inspection.',
        input: { array: [10, 20, 30] },
      },
      {
        title: 'Delete Head',
        example: 'head = head.next',
        description: 'Special case where no previous node exists.',
      },
      {
        title: 'Empty List',
        example: 'head = null',
        description: 'Always guard before dereferencing head.next.',
      },
    ],
    performanceTips: [
      'Keep a tail pointer for O(1) append operations.',
      'Use a dummy/sentinel head node to simplify edge-case insertions and deletions.',
      'Poorer CPU cache locality than arrays because nodes scatter in memory.',
      'No O(1) random access — avoid Binary Search on linked lists.',
    ],
  },

  'reverse-linked-list': {
    intro:
      'Reversing a linked list flips every next arrow backward in-place using three rolling pointers (prev, cur, next)—zero extra nodes or arrays needed.',
    howItWorks: [
      'Initialize prev = null and cur = head.',
      'While cur is not null:',
      'Save nextNode = cur.next so you do not lose the remaining chain.',
      'Flip the arrow: cur.next = prev.',
      'Slide forward: prev = cur, cur = nextNode.',
      'Return prev as the new head.',
    ],
    whyHeading: 'Save Before You Rewire',
    whyBody:
      'Flipping cur.next immediately destroys the only link to the rest of the list. Stashing nextNode first lets you safely rewire in-place.',
    complexityDetails: {
      best: 'visits every node once in a clean loop',
      average: 'single linear pass reversing pointers',
      worst: 'constant-work-per-node O(n) guarantee',
      space: 'iterative version uses only 3 pointers (recursive uses O(n) stack)',
    },
    edgeCases: [
      {
        title: 'Standard Chain',
        example: '12 → 25 → 37 → 48 → 64',
        description: 'Reverses cleanly to 64 → 48 → 37 → 25 → 12.',
        input: { array: [12, 25, 37, 48, 64] },
      },
      {
        title: 'Short 3-Node List',
        example: '1 → 2 → 3',
        description: 'Easiest case to trace the 3 rolling pointers.',
        input: { array: [1, 2, 3] },
      },
      {
        title: 'Single Node',
        example: '42 → null',
        description: 'Already reversed — loop runs once safely.',
      },
      {
        title: 'Empty List',
        example: 'null',
        description: 'Loop skips and returns null.',
      },
    ],
    performanceTips: [
      'Prefer iterative over recursive to stay O(1) space and avoid stack overflow.',
      'Building block for Palindrome Linked List and Reverse Nodes in k-Group.',
      'Always verify the original head’s next becomes null (prevents accidental cycles!).',
      'Draw the 3 pointers on paper while practicing.',
    ],
  },

  'floyd-cycle-detection': {
    intro:
      'Floyd’s Tortoise and Hare algorithm detects whether a linked list loops back on itself in O(n) time and O(1) space—using a slow pointer moving 1 step and a fast pointer moving 2 steps.',
    howItWorks: [
      'Start slow = head and fast = head.',
      'While fast and fast.next are not null:',
      'Move slow = slow.next (1 step).',
      'Move fast = fast.next.next (2 steps).',
      'If slow == fast, a cycle exists — return true!',
      'If fast reaches null, no cycle exists — return false.',
    ],
    whyHeading: 'Why Fast Always Catches Slow',
    whyBody:
      'Once both runners enter a loop, fast closes the gap by exactly 1 node every turn—so it can NEVER jump over slow without colliding inside the cycle.',
    complexityDetails: {
      best: 'finds short cycles quickly with minimal hops',
      average: 'collision happens within at most one lap after slow enters the loop',
      worst: 'linear hops even on huge tails + loops',
      space: 'beats HashSet visited tracking by using only 2 pointers',
    },
    edgeCases: [
      {
        title: 'Standard Cycle',
        example: '10 → 20 → 30 → 40 → 50 (loop)',
        description: 'Tortoise & Hare collide inside the cycle.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Short Cycle',
        example: '5 → 15 → 25 (loop)',
        description: 'Collision occurs almost immediately.',
        input: { array: [5, 15, 25] },
      },
      {
        title: 'No Cycle (Linear)',
        example: 'tail → null',
        description: 'Fast reaches null cleanly — returns false.',
      },
      {
        title: 'Self-Loop',
        example: 'node.next = node',
        description: 'Matches on the very first step!',
      },
    ],
    performanceTips: [
      'Always guard both fast != null AND fast.next != null before stepping fast.next.next.',
      'Reset one pointer to head and step both by 1 to find the exact cycle entry node!',
      'Also detects cycles in functional graphs (e.g. Find the Duplicate Number).',
      'Zero extra memory compared to a visited Set.',
    ],
  },

  'lru-cache': {
    intro:
      'An LRU (Least Recently Used) Cache delivers O(1) get and put operations by combining a Hash Map (for instant key lookup) with a Doubly Linked List (to track recency order).',
    howItWorks: [
      'Map every key directly to its node inside a Doubly Linked List.',
      'Maintain dummy head (most recent) and dummy tail (least recent) sentinels.',
      'On get(key): look up node in Hash Map, move it to front, return its value.',
      'On put(key, val): update and promote if present; otherwise insert new node at front.',
      'If size exceeds capacity, evict the node right before tail and delete its map key.',
    ],
    whyHeading: 'Why Two Data Structures Together?',
    whyBody:
      'A Hash Map gives O(1) lookup but forgets order. A Doubly Linked List remembers exact order and moves nodes in O(1), but searches slowly. Pairing them gives the best of both worlds.',
    complexityDetails: {
      best: 'O(1) get and put via direct map-to-node references',
      average: 'O(1) promotion and eviction with zero array shifts',
      worst: 'constant amortized operations (barring rare hash resizing)',
      space: 'stores up to capacity entries in both map and list',
    },
    edgeCases: [
      {
        title: 'Normal Access Stream',
        example: '[1, 2, 3]',
        description: 'Promotes accessed keys and evicts oldest on overflow.',
        input: { array: [1, 2, 3] },
      },
      {
        title: 'Hot Key Reuse',
        example: '[1, 2, 1, 3, 1]',
        description: 'Key 1 keeps moving to MRU so it survives eviction.',
        input: { array: [1, 2, 1, 3, 1] },
      },
      {
        title: 'Capacity = 1',
        example: 'single slot cache',
        description: 'Every new distinct key immediately evicts the previous one.',
      },
      {
        title: 'Update Existing Key',
        example: 'put(k, newVal)',
        description: 'Must NOT trigger eviction — only promotes and updates value.',
      },
    ],
    performanceTips: [
      'Dummy head/tail sentinel nodes completely remove null-check bugs.',
      'Always delete evicted key from BOTH the linked list AND the Hash Map.',
      'Store the key inside each list node so eviction knows which map entry to remove.',
      'Java’s LinkedHashMap and Python’s OrderedDict implement this natively.',
    ],
  },

  // =========================================================
  // 5. STACKS, QUEUES & MONOTONIC STRUCTURES
  // =========================================================
  'balanced-parentheses': {
    intro:
      'Balanced Parentheses Validation uses a LIFO Stack to ensure every opening bracket (, [, { is closed by its matching bracket type in strict last-opened, first-closed nesting order.',
    howItWorks: [
      'Scan the string left to right character by character.',
      'When seeing an opener (, [, or {, push it onto the stack.',
      'When seeing a closer ), ], or }, check if the stack is empty (mismatch!).',
      'Pop the top opener and verify it matches the current closer.',
      'After the loop, the string is valid only if the stack is completely empty.',
    ],
    whyHeading: 'Why a Stack Fits Nesting',
    whyBody:
      'The most recently opened bracket must always be closed first—Last-In, First-Out (LIFO) is the exact mathematical model of valid nesting in compilers, HTML, and math expressions.',
    complexityDetails: {
      best: 'mismatch on the very first closing bracket exits immediately',
      average: 'single linear pass pushing/popping each char at most once',
      worst: 'all openers followed by closers uses n/2 pushes and pops',
      space: 'stack holds up to n unmatched openers',
    },
    edgeCases: [
      {
        title: 'Properly Nested',
        example: '{[()]}',
        description: 'Valid — stack drains cleanly to empty.',
        input: { brackets: '{[()]}' },
      },
      {
        title: 'Interleaved Mismatch',
        example: '([)]',
        description: 'Invalid — top of stack ( does not match ].',
        input: { brackets: '([)]' },
      },
      {
        title: 'Unclosed Openers',
        example: '((([',
        description: 'Invalid — stack is still non-empty at the end.',
        input: { brackets: '((([' },
      },
      {
        title: 'Extra Closer',
        example: '()]}',
        description: 'Invalid — attempts to pop from an empty stack.',
        input: { brackets: '()]}' },
      },
    ],
    performanceTips: [
      'Use a tiny closer→opener map for clean, branch-free matching.',
      'Odd-length strings of pure brackets can immediately return false in O(1)!',
      'If only ONE bracket type () exists, replace the stack with a single integer counter (O(1) space).',
      'Don’t forget the final check: stack.length === 0.',
    ],
  },

  'min-max-stack': {
    intro:
      'A Min Stack / Max Stack supports push, pop, top, AND retrieving the minimum (or maximum) element across the entire stack—all in constant O(1) time.',
    howItWorks: [
      'Maintain a normal value stack alongside an auxiliary minStack.',
      'On push(x): push x to values, and push min(x, minStack.top) to minStack.',
      'On pop(): pop from both stacks simultaneously.',
      'On getMin(): simply peek minStack.top in O(1)!',
    ],
    whyHeading: 'Remembering Past Minimums',
    whyBody:
      'A single min variable breaks the moment you pop the current minimum. Storing the running minimum at every stack depth means popping automatically restores the previous minimum!',
    complexityDetails: {
      best: 'O(1) push, pop, top, and getMin',
      average: 'every stack operation executes in constant time',
      worst: 'no linear rescan ever needed on pop',
      space: 'stores one shadow minimum per pushed item',
    },
    edgeCases: [
      {
        title: 'Decreasing Stream',
        example: '[15, 7, 12, 3, 9]',
        description: 'Tracks running minimums [15, 7, 7, 3, 3].',
        input: { array: [15, 7, 12, 3, 9] },
      },
      {
        title: 'Duplicate Minimums',
        example: '[10, 5, 12, 5, 8]',
        description: 'Use <= when pushing to compressed minStack so popping one 5 preserves the other.',
        input: { array: [10, 5, 12, 5, 8] },
      },
      {
        title: 'Strictly Increasing',
        example: '[5, 12, 20, 35, 50]',
        description: 'Minimum stays locked at 5 across every push.',
        input: { array: [5, 12, 20, 35, 50] },
      },
      {
        title: 'Empty Stack',
        example: 'getMin() when empty',
        description: 'Guard empty state before peeking top.',
      },
    ],
    performanceTips: [
      'Space optimization: push to minStack only when x <= currentMin (saves memory on random data).',
      'Same trick works simultaneously for getMax() using a maxStack.',
      'Watch duplicate mins — using < instead of <= causes a subtle bug on pop!',
      'Basis for O(1) Min Queue (built from two Min Stacks).',
    ],
  },

  'monotonic-increasing-stack': {
    intro:
      'A Monotonic Increasing Stack maintains its elements in strictly rising order from bottom to top—popping any larger element before pushing a smaller newcomer to uncover nearest smaller neighbors in O(n) time.',
    howItWorks: [
      'Initialize an empty stack (usually storing indices).',
      'Scan each element x from left to right.',
      'While stack is non-empty and arr[stack.top] >= x, pop the top.',
      'Now stack.top is the nearest strictly smaller element to the left of x.',
      'Push current index onto the stack.',
    ],
    whyHeading: 'Every Item Enters and Leaves Once',
    whyBody:
      'Popped items can never be the nearest smaller value for any future element because the new smaller item blocks them. Amortized work across the entire pass is strictly O(n)!',
    complexityDetails: {
      best: 'strictly increasing input never pops',
      average: 'amortized O(1) per element (at most n pushes and n pops total)',
      worst: 'decreasing input still caps total pops at n',
      space: 'stack holds up to n indices in worst case',
    },
    edgeCases: [
      {
        title: 'Mixed Peaks',
        example: '[14, 28, 9, 32, 18, 25]',
        description: 'Small value 9 clears all taller predecessors at once.',
        input: { array: [14, 28, 9, 32, 18, 25] },
      },
      {
        title: 'Already Increasing',
        example: '[5, 12, 20, 31, 44]',
        description: 'Zero pops — entire array stays on the stack.',
        input: { array: [5, 12, 20, 31, 44] },
      },
      {
        title: 'Strictly Decreasing',
        example: '[50, 40, 30, 20, 10]',
        description: 'Each newcomer pops the previous top immediately.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Duplicates',
        example: '[15, 15, 15, 15]',
        description: 'Choose > vs >= carefully depending on strict vs non-strict definition.',
        input: { array: [15, 15, 15, 15] },
      },
    ],
    performanceTips: [
      'Store indices instead of values — you get both value (arr[i]) AND distance/width.',
      'Core engine behind Largest Rectangle in Histogram and Daily Temperatures.',
      'Amortized O(n) despite having a while loop inside a for loop.',
      'Decide >= vs > deliberately for duplicate handling.',
    ],
  },

  'next-greater-element': {
    intro:
      'Next Greater Element finds, for every value in the array, the first strictly larger value appearing to its right—using a decreasing monotonic stack in a single O(n) pass.',
    howItWorks: [
      'Initialize result array filled with -1 and an empty stack of indices.',
      'Iterate i from 0 to n - 1.',
      'While stack is non-empty and arr[i] > arr[stack.top]:',
      'Pop index idx and set result[idx] = arr[i].',
      'Push index i onto the stack waiting for its own next greater value.',
    ],
    whyHeading: 'Waiting List of Unresolved Items',
    whyBody:
      'The stack holds indices still "waiting" for a bigger number to come along. The moment a big number arrives, it resolves every smaller waiting item in one burst!',
    complexityDetails: {
      best: 'every element is pushed once and popped at most once',
      average: 'single linear sweep replaces O(n²) look-ahead scans',
      worst: 'decreasing input resolves nothing (all -1) in O(n)',
      space: 'stack + output array scale linearly with n',
    },
    edgeCases: [
      {
        title: 'Standard Mix',
        example: '[14, 9, 12, 26, 18, 31, 15]',
        description: '26 resolves 12, 9, and 14 all at once.',
        input: { array: [14, 9, 12, 26, 18, 31, 15] },
      },
      {
        title: 'Strictly Decreasing',
        example: '[50, 40, 30, 20, 10]',
        description: 'No element has a greater neighbor — all output -1.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Strictly Increasing',
        example: '[10, 20, 30, 40, 50]',
        description: 'Every element resolves immediately on the very next step.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'All Equal',
        example: '[20, 20, 20, 20]',
        description: 'Strictly greater condition leaves all as -1.',
        input: { array: [20, 20, 20, 20] },
      },
    ],
    performanceTips: [
      'Unresolved indices remaining on the stack automatically keep their default -1.',
      'For circular arrays, simply loop i from 0 to 2*n - 1 using i % n.',
      'Store indices, not values, to answer both value and distance questions (Daily Temperatures).',
      'Runs strictly in O(n) total operations.',
    ],
  },

  'largest-rectangle-histogram': {
    intro:
      'Largest Rectangle in Histogram finds the biggest axis-aligned rectangle hidden inside bar heights in O(n) time by popping taller bars from an increasing monotonic stack the moment a shorter bar caps their width.',
    howItWorks: [
      'Maintain an increasing stack of bar indices.',
      'Append a virtual sentinel height 0 at the end to flush remaining bars.',
      'For each bar i, while heights[i] < heights[stack.top]:',
      'Pop bar h = heights[stack.pop()].',
      'Width spans from current stack.top + 1 to i - 1 (or 0..i-1 if stack empty).',
      'Update maxArea = max(maxArea, h × width), then push i.',
    ],
    whyHeading: 'Finding Exact Left & Right Boundaries',
    whyBody:
      'The moment bar i is shorter than stack.top, i is the FIRST shorter bar on the right, and the new stack.top underneath is the FIRST shorter bar on the left—giving the exact max width instantly!',
    complexityDetails: {
      best: 'every bar pushed once and popped once',
      average: 'linear pass beats O(n²) width-expansion brute force',
      worst: 'strictly O(n) regardless of height pattern',
      space: 'stack stores at most n bar indices',
    },
    edgeCases: [
      {
        title: 'Classic Peaks',
        example: '[12, 30, 50, 60, 20, 40, 25]',
        description: 'Tall pair [50, 60] forms area 100 before 20 drops.',
        input: { array: [12, 30, 50, 60, 20, 40, 25] },
      },
      {
        title: 'Rising Staircase',
        example: '[10, 20, 30, 40, 50]',
        description: 'Virtual 0 sentinel at end flushes every bar cleanly.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Uniform Bars',
        example: '[25, 25, 25, 25, 25]',
        description: 'Full width rectangle spanning all bars.',
        input: { array: [25, 25, 25, 25, 25] },
      },
      {
        title: 'Tall Spike',
        example: '[5, 6, 80, 6, 5]',
        description: 'Single narrow spike beats wide short base.',
        input: { array: [5, 6, 80, 6, 5] },
      },
    ],
    performanceTips: [
      'Appending height 0 at the end avoids duplicating the while-loop after the for-loop.',
      'Reused row-by-row to solve Maximal Rectangle inside a 2D binary matrix!',
      'Handle empty-stack width carefully: width = stack.empty ? i : i - stack.top - 1.',
      'One of the highest-signal monotonic stack patterns in interviews.',
    ],
  },

  'sliding-window-maximum': {
    intro:
      'Sliding Window Maximum outputs the largest value inside every contiguous window of size k in O(n) time using a Monotonic Decreasing Deque that drops useless smaller candidates immediately.',
    howItWorks: [
      'Maintain a double-ended queue (deque) of indices in decreasing value order.',
      'For each index i from 0 to n - 1:',
      'Drop front index if it slid out of the window (front <= i - k).',
      'Pop back indices while arr[back] <= arr[i] (they can never win again).',
      'Push i to the back; once i >= k - 1, arr[deque.front] is the window max!',
    ],
    whyHeading: 'Why Smaller Older Items Die Immediately',
    whyBody:
      'If a newer element is greater than or equal to an older element inside the same window, the older one is both smaller AND expires sooner—so it can never be the max of any future window.',
    complexityDetails: {
      best: 'single pass touching every index once',
      average: 'eliminates O(k) rescan or O(log k) heap overhead',
      worst: 'amortized O(1) work per step regardless of k',
      space: 'deque holds at most k indices at any moment',
    },
    edgeCases: [
      {
        title: 'Wavy Signal',
        example: '[14, 32, 18, 52, 29, 44, 21, 38]',
        description: 'Front always holds the highest active value.',
        input: { array: [14, 32, 18, 52, 29, 44, 21, 38] },
      },
      {
        title: 'Decreasing Array',
        example: '[70, 60, 50, 40, 30, 20]',
        description: 'Deque fills to k items and evicts strictly from front.',
        input: { array: [70, 60, 50, 40, 30, 20] },
      },
      {
        title: 'Increasing Array',
        example: '[10, 20, 30, 40, 50, 60]',
        description: 'Each newcomer wipes the deque to size 1.',
        input: { array: [10, 20, 30, 40, 50, 60] },
      },
      {
        title: 'Window Size k = 1',
        example: 'every element is its own max',
        description: 'Output mirrors the input array directly.',
      },
    ],
    performanceTips: [
      'Beats max-heap O(n log k) by achieving true O(n) time.',
      'Store indices, not values, so you can expire elements cleanly when front <= i - k.',
      'Flip the comparison to >= for Sliding Window Minimum.',
      'Classic tool for streaming rate limiters and time-series peaks.',
    ],
  },

  // =========================================================
  // 6. HASHING & PROBABILISTIC DATA STRUCTURES
  // =========================================================
  'separate-chaining': {
    intro:
      'Separate Chaining resolves hash collisions by storing a small list (bucket chain) at every table slot. Keys that hash to the same index simply sit together inside that bucket.',
    howItWorks: [
      'Compute bucket index = hash(key) % tableSize.',
      'Locate the bucket list at table[index].',
      'On insert: scan bucket to update existing key, or append new key-value pair.',
      'On lookup/delete: scan only that single bucket chain.',
      'Rehash into a larger table when load factor α = n / m grows too high.',
    ],
    whyHeading: 'Simple & Forgiving Collisions',
    whyBody:
      'Even if load factor exceeds 1.0, Separate Chaining never runs out of slots or enters infinite probe loops—it just gracefully lengthens the bucket chains.',
    complexityDetails: {
      best: 'O(1) direct hit with empty or 1-item bucket',
      average: 'O(1 + α) constant time when load factor α stays small',
      worst: 'all keys collide into one single bucket chain',
      space: 'table array plus linked nodes or dynamic vectors',
    },
    edgeCases: [
      {
        title: 'Multiple Collisions',
        example: '[14, 21, 7, 18, 25, 11]',
        description: 'Keys 7, 14, and 21 all collide under mod 7!',
        input: { array: [14, 21, 7, 18, 25, 11] },
      },
      {
        title: 'Zero Collisions',
        example: '[1, 2, 3, 4, 5]',
        description: 'Ideal O(1) distribution across separate slots.',
        input: { array: [1, 2, 3, 4, 5] },
      },
      {
        title: 'All Same Bucket',
        example: '[7, 14, 21, 28, 35]',
        description: 'Worst case — degenerates into a single linked list.',
        input: { array: [7, 14, 21, 28, 35] },
      },
      {
        title: 'High Load Factor',
        example: 'α > 1.0',
        description: 'Triggers doubling table size and rehashing all entries.',
      },
    ],
    performanceTips: [
      'Java HashMap upgrades long chains (≥ 8 items) into Red-Black Trees to guarantee O(log n) worst case!',
      'Keep load factor ≤ 0.75 for crisp constant-time lookups.',
      'Deletion is trivial compared to open addressing (no tombstones needed).',
      'Always use a strong hash function to defeat collision-DoS attacks.',
    ],
  },

  'linear-probing': {
    intro:
      'Linear Probing is an open-addressing hash table where every element lives directly inside the main array. On collision, it steps forward (+1, +2, +3…) until finding the next open slot.',
    howItWorks: [
      'Compute initial slot idx = hash(key) % m.',
      'If table[idx] is empty (or holds key), place/return it there.',
      'Otherwise probe (idx + 1) % m, wrapping around the table.',
      'Stop on an empty slot (lookup miss) or when returning to start.',
      'Resize/rehash when load factor exceeds ~0.5–0.7 to avoid clustering.',
    ],
    whyHeading: 'Cache Locality Over Chaining',
    whyBody:
      'Checking adjacent array slots stays inside the same CPU cache line—making Linear Probing blazingly fast in real hardware even though it causes "primary clustering."',
    complexityDetails: {
      best: 'first hashed slot is empty or matches immediately',
      average: 'fast O(1) lookups at moderate load factors',
      worst: 'long contiguous clusters force linear scans',
      space: 'compact single array — zero node pointer overhead',
    },
    edgeCases: [
      {
        title: 'Primary Clustering',
        example: '[14, 21, 28, 17, 24]',
        description: 'Collisions form a growing contiguous block.',
        input: { array: [14, 21, 28, 17, 24] },
      },
      {
        title: 'Wrap-Around Probe',
        example: '[6, 13, 20, 27]',
        description: 'Steps past last index back to slot 0 via modulo.',
        input: { array: [6, 13, 20, 27] },
      },
      {
        title: 'Deletion Bug',
        example: 'removing mid-cluster key',
        description: 'Must place a Tombstone marker so later lookups don’t stop early!',
      },
      {
        title: 'Full Table',
        example: 'load factor → 1.0',
        description: 'Performance collapses — always resize before reaching 70%.',
      },
    ],
    performanceTips: [
      'Use Tombstone markers (or backward-shift deletion) when deleting keys.',
      'Faster than chaining on modern CPUs thanks to L1 cache line hits.',
      'Keep load factor below 0.65 to prevent clustering runaway.',
      'Check Python dicts and Rust HashMap (SwissTable) for industrial open addressing.',
    ],
  },

  'bloom-filter': {
    intro:
      'A Bloom Filter is a space-tiny probabilistic bit array that tells you "DEFINITELY NOT in the set" or "PROBABLY in the set" in O(k) time—with zero false negatives.',
    howItWorks: [
      'Start with a bit array of m bits, all set to 0.',
      'Choose k independent hash functions h₁, h₂, …, hₖ.',
      'On insert(x): set bits h₁(x), h₂(x), …, hₖ(x) mod m to 1.',
      'On query(x): check all k bits — if ANY bit is 0, x is definitely absent!',
      'If ALL k bits are 1, x is probably present (rare collision false positive).',
    ],
    whyHeading: 'Trading Tiny Uncertainty for Massive Savings',
    whyBody:
      'Instead of storing millions of bulky strings in RAM, a Bloom Filter stores just ~10 bits per key—allowing databases, CDNs, and browsers to block bogus lookups instantly.',
    complexityDetails: {
      best: 'O(k) hash checks independent of how many items are stored',
      average: 'blazingly fast constant-time membership pre-check',
      worst: 'always checks exactly k bit positions',
      space: 'drastically smaller than storing actual keys in a HashSet',
    },
    edgeCases: [
      {
        title: 'Standard Inserts',
        example: '[1, 4, 7]',
        description: 'Sets k hash bit positions to 1.',
        input: { array: [1, 4, 7] },
      },
      {
        title: 'Repeated Values',
        example: '[3, 3, 3, 3]',
        description: 'Idempotent — setting a 1 bit to 1 leaves it unchanged.',
        input: { array: [3, 3, 3, 3] },
      },
      {
        title: 'Deletion Attempt',
        example: 'cannot clear bits to 0',
        description: 'Clearing a shared bit breaks other keys (use Counting Bloom Filter).',
      },
      {
        title: 'Over-Saturated Filter',
        example: 'all bits = 1',
        description: 'False positive rate hits 100% — size m properly up front.',
      },
    ],
    performanceTips: [
      'Zero false negatives: if it says NO, trust it 100%.',
      'Standard Bloom Filters do NOT support deletion.',
      'Optimal hash count is k ≈ (m/n) · ln(2).',
      'Used inside Chrome Safe Browsing, RocksDB/LevelDB SSTables, and Cassandra.',
    ],
  },

  'consistent-hashing': {
    intro:
      'Consistent Hashing maps both servers and keys onto a circular hash ring (0°–360°), so adding or removing a server only moves ~1/N of keys instead of triggering a catastrophic full rehash.',
    howItWorks: [
      'Hash each server onto positions around a circular ring [0..359°].',
      'Hash each incoming key onto the same ring.',
      'Walk clockwise from the key’s angle to the first server encountered.',
      'When a server joins/leaves, only keys between it and its predecessor move.',
      'Add virtual nodes (vnodes) per server to smooth out uneven gaps.',
    ],
    whyHeading: 'Why Modulo Hashing Fails at Scale',
    whyBody:
      'With hash(k) % N, adding 1 server to a 10-server cluster changes almost EVERY key’s destination—causing a massive cache-miss storm. A hash ring keeps ~90% of keys untouched!',
    complexityDetails: {
      best: 'O(log S) lookup via sorted ring + Binary Search',
      average: 'minimal key reshuffling (only K/S keys migrate)',
      worst: 'without vnodes, one server can absorb an unbalanced arc',
      space: 'stores server angles and virtual node replicas',
    },
    edgeCases: [
      {
        title: 'Balanced Ring',
        example: '[45, 130, 220, 310]',
        description: 'Keys distribute smoothly around the 360° circle.',
        input: { array: [45, 130, 220, 310] },
      },
      {
        title: 'Clustered Nodes',
        example: '[15, 30, 45, 350]',
        description: 'Creates a huge hotspot arc without virtual nodes.',
        input: { array: [15, 30, 45, 350] },
      },
      {
        title: 'Wrap-Around Key',
        example: 'angle > maxServer',
        description: 'Wraps clockwise back around 0° to the first server.',
      },
      {
        title: 'Server Failure',
        example: 'node leaves ring',
        description: 'Traffic seamlessly shifts only to the next clockwise neighbor.',
      },
    ],
    performanceTips: [
      'Always add 100–200 virtual nodes per physical server for smooth load balancing.',
      'Store ring angles in a sorted array or TreeMap for O(log V) lookups.',
      'Foundation of DynamoDB, Cassandra, Memcached, and distributed CDNs.',
      'Replication simply assigns copies to the next R distinct physical servers clockwise.',
    ],
  },

  // =========================================================
  // 7. BINARY TREES & BALANCED TREES
  // =========================================================
  'inorder-traversal': {
    intro:
      'Inorder Traversal visits a binary tree in Left → Root → Right order. On a Binary Search Tree (BST), it outputs every node in perfectly sorted ascending order!',
    howItWorks: [
      'Start at the root node.',
      'If current node is null, return.',
      'Recursively traverse the left subtree.',
      'Visit/record the current node’s value.',
      'Recursively traverse the right subtree.',
    ],
    whyHeading: 'The BST Sorting Superpower',
    whyBody:
      'Every left descendant is smaller than root and every right descendant is larger. Visiting Left → Root → Right naturally reads them out from smallest to largest.',
    complexityDetails: {
      best: 'visits every node exactly once',
      average: 'linear time proportional to node count n',
      worst: 'guaranteed O(n) for both balanced and skewed trees',
      space: 'recursion stack depth equals tree height h (O(log n) balanced, O(n) skewed)',
    },
    edgeCases: [
      {
        title: 'Balanced BST',
        example: '[40, 20, 60, 10, 30, 50, 70]',
        description: 'Outputs sorted sequence: 10, 20, 30, 40, 50, 60, 70.',
        input: { array: [40, 20, 60, 10, 30, 50, 70] },
      },
      {
        title: 'Right-Skewed Tree',
        example: '[10, 20, 30, 40, 50]',
        description: 'Degenerates to a list — O(n) stack height.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Left-Skewed Tree',
        example: '[50, 40, 30, 20, 10]',
        description: 'Walks all the way down left before recording any value.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Empty Tree',
        example: 'root = null',
        description: 'Returns empty list cleanly.',
      },
    ],
    performanceTips: [
      'Instant way to validate if a tree is a valid BST (check strictly increasing output).',
      'Use an explicit stack for iterative traversal to avoid deep recursion limits.',
      'Use Morris Traversal to drop extra memory all the way to O(1).',
      'Visit Right → Root → Left to get descending order instead.',
    ],
  },

  'preorder-traversal': {
    intro:
      'Preorder Traversal visits Root → Left → Right, processing each parent before diving into its children—making it ideal for cloning or serializing a tree’s exact shape.',
    howItWorks: [
      'If current node is null, return.',
      'Visit/record the current node FIRST.',
      'Recursively traverse the left subtree.',
      'Recursively traverse the right subtree.',
    ],
    whyHeading: 'Top-Down Structure Capture',
    whyBody:
      'Because the root always arrives before its children, inserting a BST’s preorder sequence into an empty BST recreates the exact identical tree shape!',
    complexityDetails: {
      best: 'visits every node exactly once',
      average: 'strictly linear across all nodes',
      worst: 'constant work per node',
      space: 'call stack matches tree height h',
    },
    edgeCases: [
      {
        title: 'Balanced BST',
        example: '[40, 20, 60, 10, 30, 50, 70]',
        description: 'Outputs 40, 20, 10, 30, 60, 50, 70.',
        input: { array: [40, 20, 60, 10, 30, 50, 70] },
      },
      {
        title: 'Right-Skewed Tree',
        example: '[10, 20, 30, 40, 50]',
        description: 'Records immediately on the way down.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Left-Skewed Tree',
        example: '[50, 40, 30, 20, 10]',
        description: 'Depth hits n before unwinding.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Empty Tree',
        example: 'root = null',
        description: 'Base case returns immediately.',
      },
    ],
    performanceTips: [
      'Best traversal for serializing/deserializing trees (with null markers).',
      'Iterative version pushes right child BEFORE left child onto the stack.',
      'Matches prefix notation (Polish notation) on expression trees.',
      'Great for top-down path sum and cloning problems.',
    ],
  },

  'postorder-traversal': {
    intro:
      'Postorder Traversal visits Left → Right → Root, finishing both child subtrees completely before touching the parent—essential for deleting trees or evaluating bottom-up values.',
    howItWorks: [
      'If current node is null, return.',
      'Recursively traverse the left subtree.',
      'Recursively traverse the right subtree.',
      'Visit/record the current node LAST.',
    ],
    whyHeading: 'Children Before Parents',
    whyBody:
      'You cannot free a folder before emptying its files, nor compute a node’s height before knowing both children’s heights. Postorder guarantees bottom-up safety.',
    complexityDetails: {
      best: 'every node is processed once',
      average: 'single linear traversal of all nodes',
      worst: 'guaranteed O(n) total work',
      space: 'stack depth proportional to tree height h',
    },
    edgeCases: [
      {
        title: 'Balanced BST',
        example: '[40, 20, 60, 10, 30, 50, 70]',
        description: 'Leaves first, root 40 very last.',
        input: { array: [40, 20, 60, 10, 30, 50, 70] },
      },
      {
        title: 'Left-Skewed Tree',
        example: '[50, 40, 30, 20, 10]',
        description: 'Unwinds completely from bottom leaf up to 50.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Right-Skewed Tree',
        example: '[10, 20, 30, 40, 50]',
        description: 'Outputs reversed order 50 → 40 → 30 → 20 → 10.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Empty Tree',
        example: 'root = null',
        description: 'Returns empty list cleanly.',
      },
    ],
    performanceTips: [
      'Required for safe memory deallocation (delete children before parent).',
      'Matches postfix notation (Reverse Polish Notation) on expression trees.',
      'Foundation for Tree DP, subtree sums, and Diameter of Binary Tree.',
      'Iterative shortcut: do Root → Right → Left and reverse the output.',
    ],
  },

  'level-order-traversal': {
    intro:
      'Level Order Traversal explores a tree row-by-row from top to bottom using a FIFO Queue—it is Breadth-First Search (BFS) applied to trees.',
    howItWorks: [
      'Push the root node into a FIFO queue.',
      'While the queue is non-empty:',
      'Read levelSize = queue.length to group the current depth.',
      'Pop levelSize nodes, recording each value.',
      'Enqueue each popped node’s non-null left and right children.',
    ],
    whyHeading: 'Why Snapshot levelSize?',
    whyBody:
      'Freezing levelSize at the start of each outer loop separates one depth level cleanly from the children currently being appended behind it.',
    complexityDetails: {
      best: 'visits every node exactly once',
      average: 'linear queue enqueue/dequeue operations',
      worst: 'guaranteed O(n) runtime',
      space: 'queue holds up to the widest level (~n/2 nodes in a balanced tree)',
    },
    edgeCases: [
      {
        title: 'Balanced Tree',
        example: '[40, 20, 60, 10, 30, 50, 70]',
        description: 'Visits [40], then [20, 60], then [10, 30, 50, 70].',
        input: { array: [40, 20, 60, 10, 30, 50, 70] },
      },
      {
        title: 'Skewed Tree',
        example: '[10, 20, 30, 40, 50]',
        description: 'Queue stays tiny (size 1) across every level.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Unbalanced Mix',
        example: '[30, 10, 50, 20, 40, 60]',
        description: 'Groups nodes accurately by depth regardless of symmetry.',
        input: { array: [30, 10, 50, 20, 40, 60] },
      },
      {
        title: 'Empty Tree',
        example: 'root = null',
        description: 'Never enqueue null — return empty result immediately.',
      },
    ],
    performanceTips: [
      'Always use an O(1) dequeue queue (not JS Array.shift() on massive trees).',
      'Finds minimum tree depth faster than DFS because it stops at the first leaf!',
      'Powering Zigzag Traversal, Right Side View, and Level Averages.',
      'Uses O(w) space where w is max tree width (can exceed recursion height).',
    ],
  },

  'bst-operations': {
    intro:
      'A Binary Search Tree enforces a simple ordering rule at every node: all left subtree values are smaller, and all right subtree values are larger—enabling fast search, insert, and delete.',
    howItWorks: [
      'Start at the root node.',
      'Compare target key against current.val.',
      'If smaller, step into current.left; if larger, step into current.right.',
      'For search: stop on match or null.',
      'For insert: attach the new node when reaching the null slot.',
      'For delete: handle 0 children, 1 child, or swap with inorder successor (2 children).',
    ],
    whyHeading: 'The Ordering Invariant',
    whyBody:
      'Every comparison discards an entire subtree, mimicking Binary Search directly inside a dynamic pointer structure that supports cheap inserts and deletes.',
    complexityDetails: {
      best: 'O(1) target hit at the root node',
      average: 'O(log n) when insertions arrive in reasonably mixed order',
      worst: 'sorted insertions create a skewed linked-list chain',
      space: 'one node per key plus recursion/parent pointers',
    },
    edgeCases: [
      {
        title: 'Balanced Insert',
        example: '[40, 20, 60, 10, 30, 50, 70]',
        description: 'Optimal height log₂(n) — fast O(log n) ops.',
        input: { array: [40, 20, 60, 10, 30, 50, 70] },
      },
      {
        title: 'Sorted Degeneration',
        example: '[10, 20, 30, 40, 50, 60]',
        description: 'Worst case — degenerates into a right-skewed chain!',
        input: { array: [10, 20, 30, 40, 50, 60] },
      },
      {
        title: 'Reverse Sorted',
        example: '[60, 50, 40, 30, 20, 10]',
        description: 'Degenerates into a left-skewed chain!',
        input: { array: [60, 50, 40, 30, 20, 10] },
      },
      {
        title: '2-Child Delete',
        example: 'replace with inorder successor',
        description: 'Pick smallest node in right subtree to keep BST invariant intact.',
      },
    ],
    performanceTips: [
      'Unbalanced BSTs fail silently on sorted data — use AVL or Red-Black Trees in production.',
      'Inorder traversal always yields keys in sorted order.',
      'Choose a clear policy for duplicate keys (ignore, count, or always route right).',
      'Foundation for ordered maps, sets, and database indexes.',
    ],
  },

  'avl-tree': {
    intro:
      'An AVL Tree is a strictly self-balancing Binary Search Tree that monitors every node’s height difference (balance factor) and fixes any imbalance (> 1 or < -1) using LL, RR, LR, or RL rotations.',
    howItWorks: [
      'Insert the new node just like a standard BST.',
      'Unwind back up the ancestors updating each node’s height.',
      'Compute balance factor bf = height(left) - height(right).',
      'If bf > +1: apply Right rotation (LL) or Left-then-Right rotation (LR).',
      'If bf < -1: apply Left rotation (RR) or Right-then-Left rotation (RL).',
    ],
    whyHeading: 'Strict Height Guarantee',
    whyBody:
      'Keeping |bf| ≤ 1 mathematically guarantees the tree height never exceeds ~1.44 log₂(n)—even if you insert strictly sorted numbers all day long.',
    complexityDetails: {
      best: 'strictly balanced lookups stay O(log n)',
      average: 'even tighter height than Red-Black Trees means faster reads',
      worst: 'rotations forbid skewed chains under ANY insertion sequence',
      space: 'stores height integer inside every node',
    },
    edgeCases: [
      {
        title: 'LL / RR Skew Trigger',
        example: '[30, 20, 10, 25, 40, 50]',
        description: 'Triggers automatic rotations to stay balanced.',
        input: { array: [30, 20, 10, 25, 40, 50] },
      },
      {
        title: 'Ascending Sorted',
        example: '[10, 20, 30, 40, 50, 60]',
        description: 'Repeated RR left-rotations keep height logarithmic!',
        input: { array: [10, 20, 30, 40, 50, 60] },
      },
      {
        title: 'Descending Sorted',
        example: '[60, 50, 40, 30, 20, 10]',
        description: 'Repeated LL right-rotations flatten the chain.',
        input: { array: [60, 50, 40, 30, 20, 10] },
      },
      {
        title: 'LR Zig-Zag Case',
        example: '[30, 10, 20]',
        description: 'Needs double rotation (left on child, then right on parent).',
        input: { array: [30, 10, 20] },
      },
    ],
    performanceTips: [
      'Prefer AVL Trees for read-heavy workloads (faster lookups than Red-Black).',
      'Prefer Red-Black Trees for write-heavy workloads (fewer rotations on insert/delete).',
      'Double-check height updates: update lower rotated node FIRST, then the new parent!',
      'Rotations never break BST sorted inorder ordering.',
    ],
  },

  'red-black-tree': {
    intro:
      'A Red-Black Tree is a self-balancing BST that colors nodes red or black under simple rules, guaranteeing no root-to-leaf path is ever more than twice as long as any other.',
    howItWorks: [
      'Insert new node colored RED using normal BST insertion.',
      'If parent is black, no rule is violated — done!',
      'If parent is red and uncle is red: recolor parent & uncle black, grandparent red.',
      'If parent is red and uncle is black: perform 1–2 rotations and recolor.',
      'Always force the root node back to BLACK at the end.',
    ],
    whyHeading: 'Relaxed Balance = Faster Writes',
    whyBody:
      'By tolerating up to a 2× path ratio instead of AVL’s strict ±1 height difference, Red-Black Trees do at most 2 rotations per insert and 3 per delete—ideal for heavy mutation.',
    complexityDetails: {
      best: 'height stays bounded by 2 log₂(n + 1)',
      average: 'fast O(log n) search, insert, and delete',
      worst: 'strictly logarithmic even on adversarial sorted inputs',
      space: 'just 1 color bit per node alongside pointers',
    },
    edgeCases: [
      {
        title: 'Color-Flip Trigger',
        example: '[20, 10, 30, 5]',
        description: 'Red uncle triggers recoloring instead of rotation.',
        input: { array: [20, 10, 30, 5] },
      },
      {
        title: 'Sorted Stream',
        example: '[10, 20, 30, 40, 50]',
        description: 'Rotations & recolors keep paths strictly balanced.',
        input: { array: [10, 20, 30, 40, 50] },
      },
      {
        title: 'Reverse Stream',
        example: '[50, 40, 30, 20, 10]',
        description: 'Mirror-image rotations preserve black-height rule.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Root Rule',
        example: 'root must stay BLACK',
        description: 'Re-color root black whenever propagation reaches the top.',
      },
    ],
    performanceTips: [
      'Powers C++ std::map/std::set, Java TreeMap, and the Linux CFS scheduler.',
      'Rule summary: no two consecutive reds, equal black-height on every path.',
      'Cheaper updates than AVL; slightly taller trees on reads.',
      'Use a shared BLACK sentinel nil node to simplify rotation code.',
    ],
  },

  // =========================================================
  // 8. HEAPS, TRIES & RANGE QUERY STRUCTURES
  // =========================================================
  'binary-min-heap': {
    intro:
      'A Binary Min-Heap is a complete binary tree stored compactly in an array where every parent is smaller than or equal to its children—giving O(1) peek-min and O(log n) insert/extract-min.',
    howItWorks: [
      'Use 0-based index math: parent = floor((i-1)/2), left = 2i+1, right = 2i+2.',
      'On insert(x): append x at the end, then sift-up swapping with parent while smaller.',
      'On extractMin(): return root [0], move last item to [0], and sift-down toward smaller child.',
      'Repeat until the heap-order invariant holds everywhere.',
    ],
    whyHeading: 'Zero Pointers Needed',
    whyBody:
      'Because a heap is always a complete tree filled left-to-right with zero gaps, a flat array represents all parent/child links with pure bit-shift arithmetic—blazingly fast in CPU cache.',
    complexityDetails: {
      best: 'O(1) peek-min at index 0; O(1) insert if parent is already smaller',
      average: 'sift-up / sift-down climbs at most tree height',
      worst: 'height of a complete tree is strictly ⌊log₂(n)⌋',
      space: 'pure array storage — zero node pointer overhead',
    },
    edgeCases: [
      {
        title: 'Mixed Priorities',
        example: '[42, 27, 35, 14, 19, 8]',
        description: 'Sifts tiny value 8 smoothly up to the root.',
        input: { array: [42, 27, 35, 14, 19, 8] },
      },
      {
        title: 'Already Min-Heap',
        example: '[5, 12, 18, 25, 31, 40]',
        description: 'Zero swaps needed — invariant already holds.',
        input: { array: [5, 12, 18, 25, 31, 40] },
      },
      {
        title: 'Reverse Order',
        example: '[60, 50, 40, 30, 20, 10]',
        description: 'Worst case — new minimums bubble all the way up.',
        input: { array: [60, 50, 40, 30, 20, 10] },
      },
      {
        title: 'Duplicates',
        example: '[15, 10, 15, 10, 20]',
        description: 'Allowed safely; not guaranteed stable on equal priorities.',
        input: { array: [15, 10, 15, 10, 20] },
      },
    ],
    performanceTips: [
      'Backbone of Dijkstra’s Algorithm, Prim’s MST, Huffman Coding, and Top-K streams.',
      'Build a heap from an unsorted array in O(n) (not O(n log n)) using Floyd’s bottom-up heapify.',
      'Remember: a heap is NOT globally sorted — siblings have no ordering guarantee.',
      'Arbitrary deletion/lookup is O(n) unless you pair with an index map.',
    ],
  },

  'binary-max-heap': {
    intro:
      'A Binary Max-Heap mirrors the Min-Heap so every parent is greater than or equal to both children—keeping the largest priority value instantly accessible at index 0.',
    howItWorks: [
      'Store nodes level-by-level inside a flat array.',
      'On insert(x): append x at the end and sift-up while x > parent.',
      'On extractMax(): save root [0], move last item to [0], and sift-down toward larger child.',
      'Keep swapping until parent >= both children.',
    ],
    whyHeading: 'Instant Maximum Access',
    whyBody:
      'Whenever a workflow always needs the biggest urgent job next (schedulers, Top-K smallest, Heap Sort), a Max-Heap keeps it at the top in O(1) without sorting everything.',
    complexityDetails: {
      best: 'O(1) peek-max at index 0',
      average: 'insert and pop climb/descend at most log₂(n) levels',
      worst: 'complete tree shape strictly bounds depth',
      space: 'flat contiguous array with zero pointer waste',
    },
    edgeCases: [
      {
        title: 'Growing Stream',
        example: '[14, 29, 18, 45, 32, 51]',
        description: '51 sifts up to claim the root.',
        input: { array: [14, 29, 18, 45, 32, 51] },
      },
      {
        title: 'Already Max-Heap',
        example: '[60, 48, 52, 22, 31, 18]',
        description: 'Every parent already dominates its children.',
        input: { array: [60, 48, 52, 22, 31, 18] },
      },
      {
        title: 'All Equal',
        example: '[20, 20, 20, 20, 20]',
        description: 'Zero unnecessary swaps needed.',
        input: { array: [20, 20, 20, 20, 20] },
      },
      {
        title: 'Simulating Min-Heap',
        example: 'negate values (-x)',
        description: 'In languages with only one heap polarity, push -x as a quick trick.',
      },
    ],
    performanceTips: [
      'Pair a Max-Heap (lower half) + Min-Heap (upper half) for O(log n) Streaming Median!',
      'Powers in-place Heap Sort with O(1) extra memory.',
      'To find the K smallest elements efficiently, keep a Max-Heap of size K.',
      'Zero pointer chasing makes it far faster than balanced BSTs for priority queues.',
    ],
  },

  'standard-trie': {
    intro:
      'A Trie (Prefix Tree) stores strings character-by-character along shared tree branches, making insert, exact lookup, and prefix autocomplete run in O(L) time—independent of dictionary size!',
    howItWorks: [
      'Start with an empty root node holding a map/array of child characters.',
      'To insert a word: walk each character, creating missing child nodes along the way.',
      'Mark the final node with isEndOfWord = true.',
      'To search: follow character edges; fail immediately if any edge is missing.',
      'For prefix search: succeed if the path exists, even if isEndOfWord is false.',
    ],
    whyHeading: 'Speed Depends on Word Length, Not Dictionary Size',
    whyBody:
      'Whether your dictionary holds 100 words or 10,000,000 words, looking up "CAT" takes exactly 3 edge hops—and all words starting with "CA" share one branch.',
    complexityDetails: {
      best: 'O(L) character steps (or faster on early mismatch)',
      average: 'independent of total number of stored words n',
      worst: 'strictly bounded by query string length L',
      space: 'proportional to total characters stored times alphabet overhead',
    },
    edgeCases: [
      {
        title: 'Shared Prefix',
        example: 'CAT / CAR',
        description: 'Shares C → A branch, forks only at T vs R.',
        input: { text: 'CAT', pattern: 'CAR' },
      },
      {
        title: 'Prefix vs Full Word',
        example: 'CART / CAR',
        description: 'isEndOfWord flag distinguishes full word CAR from prefix.',
        input: { text: 'CART', pattern: 'CAR' },
      },
      {
        title: 'No Overlap',
        example: 'DOG / CAT',
        description: 'Diverges right below the root node.',
        input: { text: 'DOG', pattern: 'CAT' },
      },
      {
        title: 'Empty String',
        example: '""',
        description: 'Handled by marking root.isEndOfWord if allowed.',
      },
    ],
    performanceTips: [
      'Ideal for autocomplete, spellcheck, IP routing tables, and Word Search II backtracking.',
      'Use HashMap children for sparse/Unicode alphabets; fixed array[26] for speed on a-z.',
      'Compress single-child chains into a Radix Tree to slash memory.',
      'Check isEndOfWord on exact lookup (prefix matches alone are NOT full words).',
    ],
  },

  'fenwick-tree': {
    intro:
      'A Fenwick Tree (Binary Indexed Tree) answers dynamic prefix sum queries and single-element updates in O(log n) time using a single 1-indexed array and one clever bit trick: i & -i.',
    howItWorks: [
      'Store partial cumulative sums inside a 1-indexed array bit[1..n].',
      'Lowest set bit lsb(i) = i & -i determines the range length each slot owns.',
      'To update(i, delta): add delta to bit[i] and jump upward with i += i & -i.',
      'To query(i): add bit[i] and jump downward with i -= i & -i until i == 0.',
      'Range sum [l..r] = query(r) - query(l - 1).',
    ],
    whyHeading: 'The Magic of i & -i',
    whyBody:
      'In two’s complement arithmetic, i & -i isolates the lowest 1-bit of i. Adding it hops to parent ranges; subtracting it peels off covering power-of-2 blocks in just a few lines of code!',
    complexityDetails: {
      best: 'O(1) on power-of-2 indices',
      average: 'touches at most ⌈log₂(n)⌉ array slots per query/update',
      worst: 'strictly logarithmic for both updates and prefix queries',
      space: 'EXACTLY the same n+1 array size as Prefix Sum (half of a Segment Tree!)',
    },
    edgeCases: [
      {
        title: 'Mixed Values',
        example: '[0, 3, 5, 7, 15, 2, 6, 4, 34]',
        description: 'Demonstrates 1-indexed responsibility spans.',
        input: { array: [0, 3, 5, 7, 15, 2, 6, 4, 34] },
      },
      {
        title: 'Power-of-2 Length',
        example: '[0, 4, 8, 12, 16, 20, 24, 28]',
        description: 'Clean binary tree alignment at bit[8].',
        input: { array: [0, 4, 8, 12, 16, 20, 24, 28] },
      },
      {
        title: '0-Index Trap',
        example: 'update(0, delta)',
        description: 'INFINITE LOOP because 0 & -0 == 0! Always stay 1-indexed.',
      },
      {
        title: 'Non-Invertible Ops',
        example: 'range min / max',
        description: 'Standard Fenwick requires subtraction — use Segment Tree for range min/max.',
      },
    ],
    performanceTips: [
      '4× faster and half the memory of a Segment Tree for prefix/range sums.',
      'ALWAYS use 1-based indexing (index 0 causes infinite loops!).',
      'Pass delta = newVal - oldVal on updates, not newVal directly.',
      'Classic tool for counting inversions in O(n log n).',
    ],
  },

  'segment-tree': {
    intro:
      'A Segment Tree is a binary tree built over an array where each node summarizes an interval (sum, min, max, GCD). Both point updates and arbitrary range queries run in O(log n) time.',
    howItWorks: [
      'Recursively split [0..n-1] in half until reaching single-element leaves.',
      'Store each internal node as merge(leftChild, rightChild).',
      'To query [L..R]: return node if completely inside, identity if disjoint, else merge both halves.',
      'To update index idx: recurse down to leaf idx and recompute parent merges on the way back up.',
    ],
    whyHeading: 'Universal Range Queries',
    whyBody:
      'Unlike Prefix Sums or Fenwick Trees, Segment Trees handle ANY associative merge operation—sum, minimum, maximum, GCD, XOR, or even custom matrix/DP structs!',
    complexityDetails: {
      best: 'O(log n) query/update after O(n) initial build',
      average: 'touches at most ~4 log₂(n) nodes per range query',
      worst: 'guaranteed logarithmic regardless of interval width',
      space: 'flat array of size 4n (or 2n iteratively)',
    },
    edgeCases: [
      {
        title: 'Small Array',
        example: '[2, 5, 1, 4]',
        description: 'Clean binary splits down to 4 leaves.',
        input: { array: [2, 5, 1, 4] },
      },
      {
        title: 'Non-Power-of-2',
        example: '[7, 2, 9, 4, 6]',
        description: 'Allocating 4n array safely handles uneven depths.',
        input: { array: [7, 2, 9, 4, 6] },
      },
      {
        title: 'Single-Item Query',
        example: '[i..i]',
        description: 'Descends directly to a single leaf node.',
      },
      {
        title: 'Range Updates',
        example: 'add +5 to [L..R]',
        description: 'Add Lazy Propagation to keep range updates O(log n).',
      },
    ],
    performanceTips: [
      'Allocate 4 * n slots for recursive Segment Trees to avoid out-of-bounds bugs.',
      'Return the exact identity element for disjoint intervals (0 for sum, +∞ for min, -∞ for max).',
      'Use Fenwick Tree instead if you only need prefix sums (much shorter code).',
      'Add Lazy Propagation for simultaneous range updates + range queries.',
    ],
  },

  'disjoint-set-union': {
    intro:
      'Disjoint Set Union (Union-Find) tracks dynamically merging groups (connected components) in nearly O(1) time per operation using Path Compression and Union by Rank.',
    howItWorks: [
      'Initially every element is its own parent: parent[i] = i.',
      'find(x): follow parent pointers to the root; compress every visited node straight to root.',
      'union(a, b): find rootA and rootB; if equal, they are already connected (cycle detected!).',
      'Attach the shorter-rank tree directly under the taller-rank root.',
    ],
    whyHeading: 'Nearly Constant O(α(n)) Speed',
    whyBody:
      'Combining Path Compression (flattening chains during find) with Union by Rank (preventing tall trees) keeps amortized cost below 5 steps even for a universe of atoms!',
    complexityDetails: {
      best: 'O(1) direct root lookup',
      average: 'inverse Ackermann α(n) ≤ 4 for every practical input size',
      worst: 'amortized nearly constant across long operation sequences',
      space: 'two tiny arrays: parent[] and rank[] (or size[])',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'A–F connected graph',
        description: 'Merges components and detects redundant cycle edges.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Mesh',
        example: 'multi-path graph',
        description: 'Highlights cycle creation when roots already match.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'highly connected',
        description: 'Rapidly collapses into one unified component.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Self-Union',
        example: 'union(x, x)',
        description: 'Guard rootA == rootB immediately so rank never corrupts.',
      },
    ],
    performanceTips: [
      'Essential engine behind Kruskal’s MST and dynamic cycle detection.',
      'Always combine Path Compression AND Union by Rank/Size for O(α(n)).',
      'Supports adding edges cleanly; does NOT support easy edge deletion.',
      'Can track component sizes in the root array for free.',
    ],
  },

  // =========================================================
  // 9. GRAPH TRAVERSAL & CONNECTIVITY
  // =========================================================
  'bfs': {
    intro:
      'Breadth-First Search explores a graph in expanding ripples layer-by-layer from a start node using a FIFO Queue—guaranteeing the shortest path (fewest edges) in unweighted graphs.',
    howItWorks: [
      'Mark start node visited and push it into a FIFO queue.',
      'While the queue is non-empty, pop the front node u.',
      'Inspect every neighbor v adjacent to u.',
      'If v has not been visited, mark v visited NOW and enqueue v.',
      'Repeat until the queue empties or target is found.',
    ],
    whyHeading: 'Mark Visited on Enqueue!',
    whyBody:
      'Marking a node visited the instant you push it (not when popping it) prevents duplicate copies from flooding the queue inside dense graphs.',
    complexityDetails: {
      best: 'O(1) if target is the starting node',
      average: 'touches every reachable vertex and edge once',
      worst: 'guaranteed linear in graph size V + E',
      space: 'queue and visited set hold up to V vertices',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start A',
        description: 'Ripples A → {B, C} → {D, E} → F.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Start A',
        description: 'Explores equal-hop layers symmetrically.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start B',
        description: 'High branching tests duplicate enqueue prevention.',
        input: { graphPreset: 'mesh', startNode: 'B' },
      },
      {
        title: 'Weighted Graph Trap',
        example: 'unequal edge costs',
        description: 'BFS ignores weights — switch to Dijkstra for weighted shortest paths!',
      },
    ],
    performanceTips: [
      'Guarantees shortest path ONLY on unweighted (or equal-weight) graphs.',
      'For disconnected graphs, wrap BFS in a loop over all unvisited vertices.',
      'Store a parent[] map to reconstruct the exact shortest path afterward.',
      'Memory can spike on wide branching graphs compared to DFS.',
    ],
  },

  'dfs': {
    intro:
      'Depth-First Search plunges as deep as possible down one path before backtracking, using recursion (or an explicit Stack)—ideal for cycle detection, connectivity, and backtracking.',
    howItWorks: [
      'Mark current node u as visited.',
      'Loop over every neighbor v of u.',
      'If v is unvisited, immediately recurse (or push onto stack) into v.',
      'When all neighbors finish, backtrack to the caller.',
      'Continue until every reachable vertex is explored.',
    ],
    whyHeading: 'Deep Dive + Backtrack',
    whyBody:
      'Unlike BFS’s ripple wave, DFS walks a single corridor until hitting a dead end, then steps back to the last branch—capturing discovery/finish times crucial for SCCs and topological sort.',
    complexityDetails: {
      best: 'O(1) if target is found immediately',
      average: 'visits every reachable node and edge once',
      worst: 'linear in vertices plus edges (V + E)',
      space: 'call stack proportional to deepest path (up to V)',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start A',
        description: 'Plunges down alphabetical branch first before backtracking.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Start A',
        description: 'Explores full deep path before trying parallel branches.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start C',
        description: 'Tests visited-set cycle avoidance across dense links.',
        input: { graphPreset: 'mesh', startNode: 'C' },
      },
      {
        title: 'Very Deep Graph',
        example: 'chain of 10⁵ nodes',
        description: 'Recursion risks stack overflow — switch to an explicit stack.',
      },
    ],
    performanceTips: [
      'Does NOT guarantee shortest path — use BFS or Dijkstra instead.',
      'Use 3-color states (unvisited / visiting / done) for directed cycle detection.',
      'Lower memory than BFS on wide shallow trees.',
      'Foundation of Topological Sort, Tarjan SCC, Bridges, and Flood Fill.',
    ],
  },

  'kahns-topological-sort': {
    intro:
      'Kahn’s Algorithm produces a valid linear ordering of a Directed Acyclic Graph (DAG) by repeatedly peeling off nodes whose prerequisite count (in-degree) drops to zero.',
    howItWorks: [
      'Compute inDegree[v] for every vertex by counting incoming edges.',
      'Enqueue all vertices with inDegree == 0 (no unmet prerequisites).',
      'Pop vertex u, append u to the topological order.',
      'For each outgoing edge u → v, decrement inDegree[v].',
      'If inDegree[v] hits 0, push v into the queue.',
      'If output length < V, the graph contains a cycle!',
    ],
    whyHeading: 'Peeling Prerequisites One by One',
    whyBody:
      'Any node with zero remaining dependencies can safely run next. Checking if you processed all V nodes simultaneously detects circular dependency cycles for free!',
    complexityDetails: {
      best: 'processes each vertex and directed edge exactly once',
      average: 'single linear pass via queue',
      worst: 'guaranteed O(V + E)',
      space: 'stores inDegree array, queue, and output order',
    },
    edgeCases: [
      {
        title: 'Classic Graph',
        example: 'layered order',
        description: 'Peels ready nodes cleanly when prerequisites finish.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond DAG',
        example: 'shared dependency',
        description: 'Waits for both incoming branches before releasing join node.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'multiple edges',
        description: 'High in-degrees test dependency decrement tracking.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Cycle Present',
        example: 'A → B → A',
        description: 'Queue empties early with output.length < V!',
      },
    ],
    performanceTips: [
      'Use a Min-Heap instead of a FIFO Queue for the lexicographically smallest topological order.',
      'Natural model for build systems, course prerequisites, and spreadsheet formulas.',
      'Never forgets cycle detection — always check output.length === V.',
      'Iterative (zero recursion overflow risk).',
    ],
  },

  'cycle-undirected': {
    intro:
      'Undirected Cycle Detection runs DFS (or BFS/Union-Find) while remembering the parent edge you arrived from—if you ever touch an already-visited node that isn’t your immediate parent, you found a cycle!',
    howItWorks: [
      'Track visited vertices and pass parent into each DFS call.',
      'Mark u visited.',
      'For each neighbor v of u:',
      'If v is unvisited, recurse with dfs(v, u).',
      'Else if v != parent, a back-edge loop exists — return cycle found!',
    ],
    whyHeading: 'Don’t Confuse Your Own Edge for a Cycle',
    whyBody:
      'Because undirected edges go both ways (A↔B), B always sees A as visited. Checking v != parent ignores the road you just walked in on so only genuine loops trigger!',
    complexityDetails: {
      best: 'stops the instant a back-edge cycle is spotted',
      average: 'single graph traversal',
      worst: 'acyclic graph explores every node and edge once',
      space: 'visited set plus recursion stack',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'A–B–C triangle',
        description: 'Spotted immediately when C sees visited A (parent B).',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'converging paths',
        description: 'Multiple cycles trigger early detection.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start A',
        description: 'High edge density guarantees immediate back-edge.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Disconnected Graph',
        example: 'multiple islands',
        description: 'Loop over ALL vertices so hidden island cycles aren’t missed.',
      },
    ],
    performanceTips: [
      'For directed graphs, v != parent is NOT enough — use 3-color recursion stack tracking!',
      'Union-Find detects cycles cleanly as edges stream in dynamically.',
      'Wait: a tree with n nodes has n - 1 edges and zero cycles.',
      'Always handle disconnected components.',
    ],
  },

  'bipartite-check': {
    intro:
      'Bipartite Graph Check tests whether every node can be painted using only 2 colors (e.g., Cyan and Coral) so no two connected neighbors share the same color—equivalently checking for odd-length cycles.',
    howItWorks: [
      'Initialize color[v] = -1 (uncolored) for all vertices.',
      'For each uncolored vertex, paint it color 0 and enqueue it.',
      'Pop node u and check every neighbor v:',
      'If v is uncolored, paint it color 1 - color[u] and enqueue.',
      'If color[v] == color[u], an odd cycle exists — NOT bipartite!',
    ],
    whyHeading: '2-Coloring = No Odd Cycles',
    whyBody:
      'Every edge flips your team color. If walking around a loop brings you back to a node needing the OPPOSITE color it already wears, the graph cannot be split into 2 clean teams.',
    complexityDetails: {
      best: 'exits immediately upon spotting a color conflict',
      average: 'single BFS/DFS traversal',
      worst: 'linear check across all vertices and edges',
      space: 'color array + queue/stack of size V',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'A–B–C odd triangle',
        description: 'Conflict caught immediately — NOT bipartite.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Graph',
        example: 'multi-cycle check',
        description: 'Tests alternating colors across converging paths.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start A',
        description: 'Fails 2-coloring rapidly due to triangles.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Trees & Grids',
        example: 'acyclic / even loops',
        description: 'Every tree and checkerboard grid is guaranteed bipartite!',
      },
    ],
    performanceTips: [
      'Remember to loop over all vertices in case of disconnected components.',
      'Bipartite check is the required first step before bipartite matching (Hopcroft-Karp).',
      'Use 1 - color or color ^ 1 for clean toggling between 0 and 1.',
      'Even-length cycles pass; odd-length cycles always fail.',
    ],
  },

  'tarjan-scc': {
    intro:
      'Tarjan’s Algorithm finds all Strongly Connected Components (SCCs) of a directed graph in a single DFS pass by tracking discovery timestamps and the lowest reachable ancestor on the active stack.',
    howItWorks: [
      'Assign each visited node a discovery time disc[u] and initial low[u] = disc[u].',
      'Push u onto an active DFS stack and mark onStack[u] = true.',
      'For each neighbor v: recurse if unvisited and minimize low[u] = min(low[u], low[v]).',
      'If v is currently onStack, minimize low[u] = min(low[u], disc[v]).',
      'If low[u] == disc[u], u is an SCC root — pop stack until u to emit the component!',
    ],
    whyHeading: 'One Pass Beats Two',
    whyBody:
      'Kosaraju needs two full DFS passes plus reversing the entire graph. Tarjan tracks back-edges live using the active stack to carve out maximal mutual-reachability clusters in one sweep.',
    complexityDetails: {
      best: 'every vertex and edge is inspected once',
      average: 'single linear DFS pass',
      worst: 'guaranteed O(V + E)',
      space: 'stores disc, low, onStack, and active stack',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start A',
        description: 'Groups mutually reachable nodes into SCCs.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Start A',
        description: 'Separates forward chains from cyclic clusters.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start A',
        description: 'Collapses tightly interconnected nodes together.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Cross-Edge Trap',
        example: 'visited node NOT onStack',
        description: 'CRITICAL: ignore visited neighbors already popped from another SCC!',
      },
    ],
    performanceTips: [
      'Never forget the onStack[v] guard — otherwise already-emitted SCCs merge wrongly!',
      'Contracting every SCC into a single supernode turns ANY directed graph into a DAG.',
      'Powers 2-SAT solvers, compiler optimization, and dependency cycle analyzers.',
      'Same disc/low idea finds Bridges and Articulation Points in undirected graphs.',
    ],
  },

  // =========================================================
  // 10. SHORTEST PATHS, MST & NETWORK FLOW
  // =========================================================
  'dijkstra': {
    intro:
      'Dijkstra’s Algorithm finds the shortest weighted paths from a start vertex to every other vertex in a graph with non-negative edge weights—greedily locking in the closest unsettled node using a Min-Heap.',
    howItWorks: [
      'Set dist[start] = 0 and all other distances to ∞.',
      'Push (0, start) into a Min-Priority Queue.',
      'Pop the node u with the smallest tentative distance.',
      'Skip stale duplicate queue entries if d > dist[u].',
      'For each edge (u, v, w): if dist[u] + w < dist[v], relax dist[v] and push (dist[v], v).',
      'Repeat until the priority queue empties.',
    ],
    whyHeading: 'Why Non-Negative Weights Are Mandatory',
    whyBody:
      'Because every future edge adds ≥ 0 distance, no detour through a farther unsettled node can ever beat the closest node popped right now. A negative edge breaks that guarantee!',
    complexityDetails: {
      best: 'stops early if single target node is popped',
      average: 'fast priority-queue relaxation on sparse networks',
      worst: 'each vertex popped once and edge pushed at most once',
      space: 'distance array plus min-heap entries',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start A',
        description: 'Finds indirect cheaper route A → C → B instead of direct edge.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Start A',
        description: 'Relaxes shorter middle shortcut C → E → G.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start A',
        description: 'Tests skipping stale duplicate heap distances.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Negative Weights',
        example: 'edge weight < 0',
        description: 'FAILS silently — switch to Bellman-Ford!',
      },
    ],
    performanceTips: [
      'Always skip stale entries (if d > dist[u]: continue) for lazy Min-Heap simplicity.',
      'Never use Dijkstra when negative edge weights exist.',
      'Adding an admissible heuristic upgrades Dijkstra directly into A* Search.',
      'Powering GPS navigation, OSPF network routing, and game pathfinding.',
    ],
  },

  'a-star': {
    intro:
      'A* Search turbocharges Dijkstra by adding a goal-directed heuristic h(n), prioritizing nodes by f(n) = g(n) + h(n) (cost so far + estimated distance remaining) to steer straight toward the goal.',
    howItWorks: [
      'Set g[start] = 0 and push (f = h(start), start) into a Min-Heap.',
      'Pop node u with lowest estimated total cost f(u).',
      'If u == goal, reconstruct and return the optimal path!',
      'For each neighbor v, compute tentativeG = g[u] + weight(u, v).',
      'If tentativeG < g[v], update g[v], parent[v], and push g[v] + h(v).',
    ],
    whyHeading: 'Guided Shortest Path',
    whyBody:
      'Dijkstra expands blindly in all directions like a circle. A*’s heuristic pulls the search cone straight toward the goal—guaranteeing optimality as long as h(n) never overestimates!',
    complexityDetails: {
      best: 'perfect heuristic walks straight to the goal with zero wasted detours',
      average: 'explores far fewer nodes than Dijkstra on spatial maps',
      worst: 'when h(n) = 0, reduces identically to Dijkstra',
      space: 'stores open set priority queue, g-scores, and parent pointers',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start A → Goal F',
        description: 'Coordinate distance pulls frontier directly toward F.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Start A → Goal G',
        description: 'Balances heuristic pull with cheaper interior edge weights.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start A → Goal F',
        description: 'Avoids exploring irrelevant corners away from target.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Inadmissible Heuristic',
        example: 'h(n) > true distance',
        description: 'Finds a path faster, but may miss the true shortest route!',
      },
    ],
    performanceTips: [
      'Admissibility rule: h(n) must NEVER overestimate the real remaining cost.',
      'Use Manhattan distance for 4-way grids; Euclidean for free movement.',
      'With h(n) = 0, A* IS Dijkstra.',
      'Industry standard for robotics, maps, and AAA game AI pathfinding.',
    ],
  },

  'bellman-ford': {
    intro:
      'Bellman-Ford computes shortest paths even when negative edge weights exist—by relaxing EVERY edge up to V - 1 times—and reliably catches negative-weight cycles on a V-th check.',
    howItWorks: [
      'Initialize dist[start] = 0 and all others to ∞.',
      'Repeat V - 1 times:',
      'For every edge (u, v, w): if dist[u] + w < dist[v], update dist[v].',
      'Early exit if a full pass makes zero updates.',
      'Run 1 extra pass: if any edge still relaxes, a negative cycle exists!',
    ],
    whyHeading: 'Why Exactly V - 1 Passes?',
    whyBody:
      'Any shortest simple path visits at most V vertices, so it has at most V - 1 edges. Each full pass locks in at least one more hop along the optimal path—no greedy assumptions required!',
    complexityDetails: {
      best: 'early-exit optimization stops once distances stabilize',
      average: 'relaxes full edge list repeatedly',
      worst: 'significantly slower than Dijkstra on dense graphs',
      space: 'simple dist[] array — no priority queue needed',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start A',
        description: 'Stabilizes optimal distances across successive passes.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Start A',
        description: 'Multiple hops relax cleanly in wave order.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start A',
        description: 'High edge count illustrates O(V·E) relaxation work.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Negative Cycle',
        example: 'cycle sum < 0',
        description: 'V-th pass still reduces a distance — caught immediately!',
      },
    ],
    performanceTips: [
      'Choose Bellman-Ford whenever edges can be negative (e.g., currency arbitrage!).',
      'Always stop early if no edge relaxed during an entire pass.',
      'Watch ∞ + negativeWeight overflow — check dist[u] != ∞ before relaxing.',
      'Used in RIP network routing and as Johnson’s reweighting step.',
    ],
  },

  'floyd-warshall': {
    intro:
      'Floyd-Warshall is a stunning 4-line Dynamic Programming algorithm that solves All-Pairs Shortest Paths—finding the cheapest route between every pair of vertices simultaneously.',
    howItWorks: [
      'Initialize matrix dist[i][j] with direct edge weights (0 on diagonal, ∞ if disconnected).',
      'Loop intermediate pivot vertex k from 0 to V - 1 (OUTERMOST loop!).',
      'For every source i from 0 to V - 1:',
      'For every destination j from 0 to V - 1:',
      'Update dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]).',
    ],
    whyHeading: 'Why k Must Be the Outer Loop',
    whyBody:
      'Iteration k unlocks vertex k as an allowed layover for ALL pairs (i, j) before moving on to k+1. Putting k inside misses multi-hop shortcuts through later intermediates.',
    complexityDetails: {
      best: 'always executes three nested loops over V',
      average: 'cubic growth limits practical use to V ≤ ~400–500',
      worst: 'predictable O(V³) regardless of edge count',
      space: 'stores the full V × V distance matrix',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: '6-node all-pairs matrix',
        description: 'Cleanly discovers cheaper multi-hop detours.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: '7-node graph',
        description: 'Middle nodes relax cross-pair distances fast.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'high edge density',
        description: 'Where Floyd-Warshall beats running Dijkstra V times!',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Negative Cycle Check',
        example: 'dist[i][i] < 0',
        description: 'Any negative diagonal entry proves a negative cycle!',
      },
    ],
    performanceTips: [
      'Handles negative weights cleanly (just no negative cycles).',
      'Only viable for small/medium graphs (V ≤ 500) due to O(V³) time.',
      'Guarding if dist[i][k] === ∞ skips wasted inner-loop work.',
      'Super clean DP — also computes Transitive Closure by replacing min/+ with OR/AND.',
    ],
  },

  'prims-mst': {
    intro:
      'Prim’s Algorithm grows a Minimum Spanning Tree (MST) organically outward from one starting vertex, always adding the single cheapest edge crossing from the visited tree to an unvisited node.',
    howItWorks: [
      'Start with any vertex marked inside the MST.',
      'Push all outgoing edges into a Min-Heap ordered by weight.',
      'Pop the lightest edge (u, v, w).',
      'If v is already inside the MST, skip it (would form a cycle).',
      'Otherwise add (u, v) to the MST, mark v visited, and push v’s outgoing edges.',
      'Stop once V - 1 edges connect all vertices.',
    ],
    whyHeading: 'The Cut Property Guarantee',
    whyBody:
      'The lightest edge crossing between ANY subset of vertices and the rest of the graph is guaranteed to belong to a Minimum Spanning Tree—so greedy expansion is always globally optimal.',
    complexityDetails: {
      best: 'fast priority-queue growth from the root vertex',
      average: 'ideal on dense graphs using binary heap or array',
      worst: 'matches Dijkstra’s complexity closely',
      space: 'stores visited set, MST edges, and priority queue',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start A',
        description: 'Picks A–C (2), then C–B (1) instead of direct A–B (4).',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Start A',
        description: 'Connects all 7 nodes with minimal total cable cost.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'Start A',
        description: 'Shines over Kruskal when edges greatly outnumber nodes.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Disconnected Graph',
        example: 'multiple islands',
        description: 'Produces only the MST of the start component unless looped.',
      },
    ],
    performanceTips: [
      'Prefer Prim’s on dense graphs; prefer Kruskal’s on sparse graphs.',
      'Unlike Dijkstra, rank edges strictly by edge weight w — NOT cumulative path distance!',
      'Output always has exactly V - 1 edges for a connected graph.',
      'Works cleanly with negative edge weights too.',
    ],
  },

  'kruskals-mst': {
    intro:
      'Kruskal’s Algorithm builds a Minimum Spanning Tree globally by sorting every edge from cheapest to most expensive and greedily adding any edge that doesn’t create a cycle (checked via Union-Find).',
    howItWorks: [
      'Sort all edges in ascending order by weight.',
      'Initialize a Disjoint Set Union (Union-Find) for all V vertices.',
      'Iterate through edges (u, v, w) from lightest to heaviest.',
      'If find(u) != find(v), add the edge to the MST and call union(u, v).',
      'Skip edges where find(u) == find(v) (they would form a cycle).',
      'Stop as soon as V - 1 edges are selected.',
    ],
    whyHeading: 'Global Edge-First Greedy',
    whyBody:
      'Instead of growing a single tree like Prim, Kruskal merges separate tiny clusters simultaneously—always locking in the globally cheapest safe bridge next.',
    complexityDetails: {
      best: 'dominated by sorting the edge list',
      average: 'Union-Find checks take nearly O(1) each',
      worst: 'cleanly handles sparse graphs with minimal overhead',
      space: 'stores sorted edge list + Union-Find parent/rank arrays',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Start with edge B–C (1)',
        description: 'Merges disjoint pairs into one minimal backbone.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'weight ties',
        description: 'Multiple valid MSTs share the exact same minimum total weight.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'rejects cycle edges',
        description: 'Union-Find skips redundant heavy chords instantly.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Disconnected Graph',
        example: 'multiple islands',
        description: 'Naturally outputs a Minimum Spanning Forest across all islands!',
      },
    ],
    performanceTips: [
      'Always exit early once MST hits V - 1 edges.',
      'Handles disconnected graphs effortlessly (unlike naive Prim).',
      'Negate weights (or sort descending) to compute Maximum Spanning Tree.',
      'Dominated by sort speed — ideal for sparse networks and clustering.',
    ],
  },

  'edmonds-karp': {
    intro:
      'Edmonds-Karp implements Ford-Fulkerson Max Flow using BFS to always pick the shortest augmenting path (fewest edges) from Source to Sink—guaranteeing polynomial runtime.',
    howItWorks: [
      'Initialize residual graph capacities from the original flow network.',
      'Run BFS from Source to Sink looking for a path with remaining capacity > 0.',
      'If no augmenting path exists, stop — current total flow is optimal!',
      'Find bottleneck = minimum residual capacity along that path.',
      'Subtract bottleneck from forward edges and add bottleneck to reverse edges.',
      'Add bottleneck to totalFlow and repeat.',
    ],
    whyHeading: 'Why Reverse Edges Matter',
    whyBody:
      'Adding capacity to reverse edges allows future BFS paths to "undo" or reroute greedy earlier flow choices—guaranteeing you reach the true global maximum flow.',
    complexityDetails: {
      best: 'stops as soon as no augmenting path remains',
      average: 'BFS bounds path lengths strictly monotonically',
      worst: 'unlike plain DFS Ford-Fulkerson, immune to huge capacity traps',
      space: 'stores residual capacity graph and BFS parent array',
    },
    edgeCases: [
      {
        title: 'Classic Network',
        example: 'Source A → Sink F',
        description: 'Augments shortest hop routes until saturated.',
        input: { graphPreset: 'classic', startNode: 'A' },
      },
      {
        title: 'Diamond Shortcut',
        example: 'Source A → Sink G',
        description: 'Sends balanced parallel flow through middle bottlenecks.',
        input: { graphPreset: 'diamond', startNode: 'A' },
      },
      {
        title: 'Dense Mesh',
        example: 'multi-path routing',
        description: 'Reverse residual edges reroute flow cleanly.',
        input: { graphPreset: 'mesh', startNode: 'A' },
      },
      {
        title: 'Min-Cut Duality',
        example: 'Max-Flow = Min-Cut',
        description: 'Nodes reachable from Source in final residual graph define the min-cut!',
      },
    ],
    performanceTips: [
      'Strictly safer than DFS Ford-Fulkerson, which can stall on large irrational/integer capacities.',
      'For large competitive/production networks, upgrade to Dinic’s Algorithm.',
      'Always keep forward and reverse residual edges updated in lockstep.',
      'Models bipartite matching, network bandwidth, and image segmentation.',
    ],
  },

  // =========================================================
  // 11. DYNAMIC PROGRAMMING
  // =========================================================
  'fibonacci-dp': {
    intro:
      'Fibonacci DP eliminates the massive redundant recursion tree of naive fib(n) by caching each subproblem once—shrinking exponential O(2ⁿ) runtime straight down to linear O(n).',
    howItWorks: [
      'Base cases: dp[0] = 0, dp[1] = 1.',
      'Iterate i from 2 up to n.',
      'Compute dp[i] = dp[i - 1] + dp[i - 2] using already-stored answers.',
      'Return dp[n].',
    ],
    whyHeading: 'Why Naive Recursion Explodes',
    whyBody:
      'Calling fib(5) computes fib(3) twice and fib(2) three times. Tabulation flips the direction—solving each small subproblem ONCE from the bottom up.',
    complexityDetails: {
      best: 'single loop from 2 to n',
      average: 'linear time replaces exponential recomputation',
      worst: 'guaranteed O(n) steps',
      space: 'tabulation table (can shrink straight to O(1) using 2 rolling variables!)',
    },
    edgeCases: [
      {
        title: 'Standard Sequence',
        example: '0, 1, 1, 2, 3, 5, 8, 13',
        description: 'Every slot adds its two immediate predecessors.',
        input: { array: [0, 1] },
      },
      {
        title: 'Base Cases',
        example: 'n = 0 or n = 1',
        description: 'Returns directly without entering the loop.',
      },
      {
        title: 'Integer Overflow',
        example: 'n > 46 (32-bit int)',
        description: 'Grows exponentially — switch to 64-bit or BigInt quickly.',
      },
      {
        title: 'Memo vs Tab',
        example: 'top-down vs bottom-up',
        description: 'Bottom-up avoids recursion stack overhead completely.',
      },
    ],
    performanceTips: [
      'Only the last 2 values matter — optimize space from O(n) down to O(1) with a, b = b, a + b.',
      'Classic gateway pattern to understand overlapping subproblems.',
      'For huge n (10¹⁸), Matrix Exponentiation computes fib(n) mod M in O(log n)!',
      'Watch base-case indexing (0-indexed vs 1-indexed definitions).',
    ],
  },

  'climbing-stairs': {
    intro:
      'Climbing Stairs counts how many distinct ways you can reach step n taking either 1 or 2 steps at a time. Each step inherits ways from the step directly below plus two steps below.',
    howItWorks: [
      'Base cases: ways[0] = 1 (do nothing), ways[1] = 1.',
      'Iterate step i from 2 to n.',
      'Set ways[i] = ways[i - 1] + ways[i - 2].',
      'Return ways[n].',
    ],
    whyHeading: 'It’s Fibonacci in Disguise!',
    whyBody:
      'To land on stair i, your final jump was either a 1-step from stair i - 1 OR a 2-step from stair i - 2. Adding those two disjoint sets gives every unique path.',
    complexityDetails: {
      best: 'linear scan from 2 to n',
      average: 'exact recurrence computed once per step',
      worst: 'strictly O(n) time',
      space: 'two rolling variables give O(1) space (O(n) when visualizing the table)',
    },
    edgeCases: [
      {
        title: 'First 7 Steps',
        example: '1, 1, 2, 3, 5, 8, 13',
        description: 'Step 4 has 5 distinct jump sequences.',
        input: { array: [1, 1] },
      },
      {
        title: 'Step 1',
        example: 'n = 1 → 1 way',
        description: 'Only a single 1-step jump.',
      },
      {
        title: 'Allowed Steps = {1,2,3}',
        example: 'Tribonacci shift',
        description: 'Generalizes cleanly to summing the last k entries.',
      },
      {
        title: 'Minimum Cost Variant',
        example: 'min(cost[i-1], cost[i-2])',
        description: 'Replace + with min() to optimize energy instead of count.',
      },
    ],
    performanceTips: [
      'Recognize disguised Fibonacci recurrences in tiling, decoding, and jump-counting problems.',
      'Reduce table storage to 2 variables in production code.',
      'Double-check base case ways[0] = 1 vs ways[2] = 2 so counts aren’t off by one.',
      'Use modulo 10⁹ + 7 when counting very large stair heights.',
    ],
  },

  'coin-change-min': {
    intro:
      'Coin Change (Minimum Coins) finds the fewest coins required to sum to a target amount A using unbounded 1D DP—because greedy largest-coin-first fails on arbitrary coin systems!',
    howItWorks: [
      'Create dp[0..A] initialized to ∞, with base case dp[0] = 0.',
      'Loop target amount a from 1 up to A.',
      'Try every coin c <= a.',
      'Update dp[a] = min(dp[a], dp[a - c] + 1).',
      'Return dp[A] (or -1 if still ∞).',
    ],
    whyHeading: 'Why Greedy Fails Here',
    whyBody:
      'With coins [1, 3, 4] and target 6, Greedy picks 4 + 1 + 1 = 3 coins! DP tests every choice and discovers the true optimal 3 + 3 = 2 coins.',
    complexityDetails: {
      best: 'fills each amount up to A testing all n coins',
      average: 'pseudo-polynomial runtime proportional to n · A',
      worst: 'guaranteed optimal regardless of coin denominations',
      space: 'stores 1D dp table of size A + 1',
    },
    edgeCases: [
      {
        title: 'Greedy Counterexample',
        example: 'coins [1, 3, 4], amt = 6',
        description: 'DP finds 3 + 3 (2 coins), beating greedy 4 + 1 + 1 (3).',
        input: { array: [1, 3, 4] },
      },
      {
        title: 'Amount = 0',
        example: 'dp[0] = 0',
        description: 'Zero coins needed to form amount zero.',
      },
      {
        title: 'Impossible Target',
        example: 'coins [2, 4], amt = 7',
        description: 'Remains ∞ — cleanly return -1.',
      },
      {
        title: 'Overflow Guard',
        example: 'use amt + 1 as ∞',
        description: 'Prevents INT_MAX + 1 wrapping negative in C/Java!',
      },
    ],
    performanceTips: [
      'Initialize DP cells to amount + 1 instead of MAX_INT to avoid overflow on + 1.',
      'Can also be solved as shortest path BFS from 0 to amount!',
      'Store a parentCoin[a] array to reconstruct which exact coins were picked.',
      'Loop order (amounts outer vs coins outer) both give the same min count.',
    ],
  },

  'knapsack-01': {
    intro:
      '0/1 Knapsack maximizes total value inside a fixed weight capacity when every item can either be taken once (1) or left behind (0)—building a 2D DP table across items and capacities.',
    howItWorks: [
      'Create table dp[i][w] = max value using first i items within capacity w.',
      'Initialize row 0 and col 0 to 0 (no items or zero capacity).',
      'For each item i and capacity w:',
      'Start by skipping item i: dp[i][w] = dp[i-1][w].',
      'If itemWeight <= w, take max with value + dp[i-1][w - itemWeight].',
      'Read final answer at dp[n][W].',
    ],
    whyHeading: 'The Binary Decision Tree',
    whyBody:
      'Unlike Fractional Knapsack, you cannot saw a watch in half—so greedy value-per-pound fails. Tabulating every sub-capacity explores all combinations without exponential O(2ⁿ) branching.',
    complexityDetails: {
      best: 'fills n × W subproblem cells systematically',
      average: 'pseudo-polynomial — linear in capacity W',
      worst: 'slows down if capacity W is huge (millions)',
      space: '2D table (shrinks to 1D array of size W+1 scanning right-to-left!)',
    },
    edgeCases: [
      {
        title: 'Standard Vault',
        example: 'Capacity 6, 4 items',
        description: 'Balances light high-ratio items against heavy gems.',
        input: { knapsackPreset: 'standard' },
      },
      {
        title: 'Rare Gems',
        example: 'Capacity 7, 4 gems',
        description: 'Tests skipping greedy choice for better combined pair.',
        input: { knapsackPreset: 'gems' },
      },
      {
        title: 'Tight Capacity',
        example: 'Capacity 5, 4 relics',
        description: 'Small capacity forces sharp take-or-skip trade-offs.',
        input: { knapsackPreset: 'tight' },
      },
      {
        title: '1D Optimization Trap',
        example: 'loop w from W down to wt',
        description: 'Forward loop accidentally allows picking the same item twice (Unbounded)!',
      },
    ],
    performanceTips: [
      'When compressing to a 1D array, iterate capacity BACKWARDS (W → wt) so items aren’t reused.',
      'Trace backwards from dp[n][W] comparing against dp[i-1][w] to recover chosen items.',
      'Foundation for Subset Sum, Partition Equal Subset, and Target Sum.',
      'If weights are huge but values are tiny, swap dimensions to dp[value] = minWeight.',
    ],
  },

  'longest-common-subsequence': {
    intro:
      'Longest Common Subsequence (LCS) finds the longest sequence of characters appearing in the same relative order (not necessarily contiguous) inside two strings using a 2D DP table.',
    howItWorks: [
      'Build grid dp[i][j] comparing prefixes A[0..i-1] and B[0..j-1].',
      'Set row 0 and col 0 to 0 (empty prefix matches nothing).',
      'If A[i-1] == B[j-1]: extend diagonal match dp[i][j] = dp[i-1][j-1] + 1.',
      'Else take best skip: dp[i][j] = max(dp[i-1][j], dp[i][j-1]).',
      'Answer lives at dp[m][n]; backtrack diagonally to reconstruct characters.',
    ],
    whyHeading: 'Match Diagonally or Skip One',
    whyBody:
      'Every cell depends ONLY on top, left, and top-left neighbors—turning exponential subsequence alignment into a crisp table of local character decisions.',
    complexityDetails: {
      best: 'fills the entire m × n comparison grid',
      average: 'quadratic in string lengths',
      worst: 'predictable O(m · n) runtime',
      space: '2D table (shrinks to 2 rows O(min(m,n)) if only length is needed)',
    },
    edgeCases: [
      {
        title: 'Classic Pair',
        example: 'ABCBD vs BDCAB',
        description: 'Reveals multiple optimal subsequences of length 3.',
        input: { strA: 'ABCBD', strB: 'BDCAB' },
      },
      {
        title: 'Identical Strings',
        example: 'ALGO vs ALGO',
        description: 'Main diagonal rises steadily to full length 4.',
        input: { strA: 'ALGO', strB: 'ALGO' },
      },
      {
        title: 'No Overlap',
        example: 'ABCD vs EFGH',
        description: 'Every single cell remains 0.',
        input: { strA: 'ABCD', strB: 'EFGH' },
      },
      {
        title: 'Different Lengths',
        example: 'STONE vs LONGES',
        description: 'Handles rectangular tables cleanly.',
        input: { strA: 'STONE', strB: 'LONGES' },
      },
    ],
    performanceTips: [
      'Powering git diff, DNA sequence alignment, and plagiarism checks.',
      'Do not confuse Subsequence (gaps allowed) with Substring (must be contiguous).',
      'Edit Distance and Shortest Common Supersequence are direct variants.',
      'Need only length? Keep just the previous row to slash memory.',
    ],
  },

  'longest-increasing-subsequence': {
    intro:
      'Longest Increasing Subsequence (LIS) finds the longest strictly rising chain inside an array. Standard DP runs in O(n²); pairing a tails[] array with Binary Search accelerates it to O(n log n)!',
    howItWorks: [
      'DP version: set dp[i] = 1 for every index (single item is length 1).',
      'For each i, check all earlier j < i.',
      'If arr[j] < arr[i], update dp[i] = max(dp[i], dp[j] + 1).',
      'Fast Patience Sorting version: maintain smallest tail for each length and lower_bound replace.',
    ],
    whyHeading: 'Smallest Tail Wins Later',
    whyBody:
      'Keeping the smallest possible ending value for every subsequence length gives future numbers the maximum chance to extend that chain cleanly.',
    complexityDetails: {
      best: 'O(n log n) via Patience Sorting binary search',
      average: 'O(n²) with clean nested DP loops',
      worst: 'classic O(n log n) bound using lower_bound tails',
      space: 'stores dp[] or tails[] array of length at most n',
    },
    edgeCases: [
      {
        title: 'Classic Mix',
        example: '[1, 2, 3, 4]',
        description: 'Increasing run hits full length n.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Strictly Decreasing',
        example: '[50, 40, 30, 20, 10]',
        description: 'Best possible subsequence length is only 1.',
        input: { array: [50, 40, 30, 20, 10] },
      },
      {
        title: 'Duplicates',
        example: '[10, 10, 10, 10]',
        description: 'Strictly increasing yields length 1 (use upper_bound for non-decreasing).',
        input: { array: [10, 10, 10, 10] },
      },
      {
        title: 'Reconstruction Trap',
        example: 'tails[] != actual LIS',
        description: 'tails[] stores the exact length, NOT necessarily a valid subsequence!',
      },
    ],
    performanceTips: [
      'Use lower_bound (bisect_left) for strictly increasing; upper_bound for non-decreasing.',
      'Save parent[] indices to reconstruct the real sequence from O(n log n) tails.',
      'Solves Russian Doll Envelopes by sorting width ascending, height descending.',
      'Classic showcase of upgrading DP with Binary Search.',
    ],
  },

  'edit-distance': {
    intro:
      'Edit Distance (Levenshtein Distance) calculates the minimum single-character edits—insert, delete, or replace—needed to transform one word into another using a 2D DP table.',
    howItWorks: [
      'Initialize dp[i][0] = i (delete all) and dp[0][j] = j (insert all).',
      'Compare every pair A[i-1] vs B[j-1].',
      'If characters match, copy diagonal free: dp[i][j] = dp[i-1][j-1].',
      'Else take 1 + min(insert=left, delete=top, replace=top-left).',
      'Read final cost at dp[m][n].',
    ],
    whyHeading: '3 Edits, 3 Neighbors',
    whyBody:
      'Every step translates visually into the DP grid: move right to insert, move down to delete, or move diagonally to replace (cost 1) or match (cost 0)!',
    complexityDetails: {
      best: 'fills the m × n alignment matrix',
      average: 'quadratic in word lengths',
      worst: 'predictable O(m · n) runtime',
      space: '2D table (compressible to O(min(m, n)))',
    },
    edgeCases: [
      {
        title: 'Standard Table',
        example: 'HORSE → ROS (3 edits)',
        description: 'Mixes replace and delete transitions cleanly.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Empty String',
        example: '"" → ABC',
        description: 'Needs exactly length(B) insertions.',
      },
      {
        title: 'Identical Words',
        example: 'ALGO → ALGO',
        description: 'Cost stays 0 down the entire main diagonal.',
      },
      {
        title: 'Completely Disjoint',
        example: 'ABC → XYZ',
        description: 'Needs max(m, n) replacements.',
      },
    ],
    performanceTips: [
      'Powering spellcheckers, fuzzy search, and autocomplete suggestions.',
      'Base cases row 0 and col 0 are mandatory — never leave them 0!',
      'Damerau-Levenshtein adds adjacent character transposition as a 4th edit.',
      'For large strings with small edit budget k, restrict work to a diagonal band of width 2k.',
    ],
  },

  'house-robber': {
    intro:
      'House Robber maximizes the total sum picked from an array without ever taking two adjacent elements—choosing at every house between skipping it or taking it plus the best answer two doors back.',
    howItWorks: [
      'Set prev2 = 0 (two houses back) and prev1 = 0 (one house back).',
      'For each house value x:',
      'Compute take = prev2 + x and skip = prev1.',
      'Update best = max(take, skip).',
      'Shift forward: prev2 = prev1, prev1 = best.',
    ],
    whyHeading: 'Take or Skip Recurrence',
    whyBody:
      'Because adjacent items clash, grabbing house i locks out i - 1. Comparing (x + best[i-2]) against best[i-1] guarantees optimality without testing all subsets.',
    complexityDetails: {
      best: 'single pass over every house',
      average: 'strictly linear transition',
      worst: 'guaranteed O(n) runtime',
      space: 'just two rolling variables (prev1, prev2)',
    },
    edgeCases: [
      {
        title: 'Standard Street',
        example: '[10, 20, 30, 40]',
        description: 'Skips adjacent high values to grab 20 + 40 = 60.',
        input: { array: [10, 20, 30, 40] },
      },
      {
        title: 'Alternating Peaks',
        example: '[40, 5, 5, 40]',
        description: 'Notice optimal choice skips TWO consecutive small houses!',
        input: { array: [40, 5, 5, 40] },
      },
      {
        title: 'Circular Street Variant',
        example: 'first & last adjacent',
        description: 'Run max(rob(0..n-2), rob(1..n-1))!',
      },
      {
        title: 'All Zeros',
        example: '[0, 0, 0, 0]',
        description: 'Safely returns 0.',
        input: { array: [0, 0, 0, 0] },
      },
    ],
    performanceTips: [
      'Classic warning: never just compare even vs odd index sums (fails on [40, 5, 5, 40]!).',
      'Optimizes cleanly from O(n) DP array down to O(1) memory.',
      'Generalizes to Circular streets and Binary Trees (House Robber III).',
      'Foundation for Delete and Earn and non-adjacent DP problems.',
    ],
  },

  // =========================================================
  // 12. GREEDY & BACKTRACKING
  // =========================================================
  'activity-selection': {
    intro:
      'Activity Selection packs the maximum number of non-overlapping meetings into one room by always greedily picking the compatible meeting that finishes earliest.',
    howItWorks: [
      'Sort all intervals ascending by their finish time.',
      'Pick the very first interval and record lastFinish = interval.end.',
      'Scan remaining intervals in finish-time order.',
      'If interval.start >= lastFinish, accept it and update lastFinish.',
      'Otherwise skip it (it overlaps the current meeting).',
    ],
    whyHeading: 'Why Earliest Finish Beats Shortest or Earliest Start',
    whyBody:
      'Finishing as early as possible leaves the maximum amount of unbooked time left on the calendar for all future meetings—provably optimal via an exchange argument!',
    complexityDetails: {
      best: 'dominated by sorting intervals by end time',
      average: 'single linear selection pass after sorting',
      worst: 'guaranteed O(n log n)',
      space: 'constant extra memory if sorting in-place',
    },
    edgeCases: [
      {
        title: 'Standard Schedule',
        example: 'sorted by finish',
        description: 'Selects maximum compatible non-overlapping subset.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Long Early Meeting',
        example: '[0, 100] vs [1, 2], [3, 4]',
        description: 'Earliest-start fails here; earliest-finish wins easily!',
      },
      {
        title: 'Back-to-Back Touch',
        example: '[1, 4] and [4, 6]',
        description: 'Usually compatible (start >= lastFinish).',
      },
      {
        title: 'Weighted Intervals',
        example: 'each meeting has profit',
        description: 'Greedy fails! Upgrade to DP + Binary Search.',
      },
    ],
    performanceTips: [
      'Sort strictly by END time, never start time or duration.',
      'For counting minimum rooms needed (Meeting Rooms II), sweep start/end timestamps instead.',
      'Optimal ONLY when every meeting has equal value (weight = 1).',
      'Cleanest proof example of a greedy exchange argument.',
    ],
  },

  'huffman-coding': {
    intro:
      'Huffman Coding builds an optimal variable-length binary prefix code by repeatedly merging the two least-frequent symbols using a Min-Heap—giving common letters tiny codes and rare letters longer ones.',
    howItWorks: [
      'Create a leaf node for every symbol weighted by its frequency and insert into a Min-Heap.',
      'While the heap has more than 1 node:',
      'Pop the two smallest-frequency nodes (left and right).',
      'Create a new internal parent with freq = left.freq + right.freq.',
      'Push the parent back into the Min-Heap.',
      'Label left edges 0 and right edges 1 to read off optimal prefix-free codes.',
    ],
    whyHeading: 'Prefix-Free Means Zero Ambiguity',
    whyBody:
      'Because every symbol sits strictly at a leaf, NO symbol’s bit code is ever the prefix of another’s—letting decoders stream bits left-to-right with zero separator characters!',
    complexityDetails: {
      best: 'O(n log n) merging k distinct symbols in the Min-Heap',
      average: 'minimal expected bit length across all prefix codes',
      worst: 'strictly O(n log n) over alphabet size n',
      space: 'stores binary tree of 2n - 1 nodes',
    },
    edgeCases: [
      {
        title: 'Skewed Frequencies',
        example: 'high vs low weights',
        description: 'Produces deeply compressed short codes for top symbols.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Single Symbol',
        example: 'only "A"',
        description: 'Special case: assign code "0" (not empty string "").',
      },
      {
        title: 'Uniform Frequencies',
        example: 'equal probabilities',
        description: 'Tree stays balanced — similar to fixed-width encoding.',
      },
      {
        title: 'Decoder Requirement',
        example: 'store frequency header',
        description: 'Compressed file must include the tree/frequencies to decode.',
      },
    ],
    performanceTips: [
      'Building block inside ZIP/DEFLATE, GZIP, JPEG, and MP3 compression.',
      'Always handle single-symbol inputs explicitly.',
      'Use a Min-Heap (never re-sort the array on every merge).',
      'Greedy works here because the two rarest symbols belong together at the deepest level.',
    ],
  },

  'jump-game': {
    intro:
      'Jump Game greedily tracks the farthest reachable index while scanning forward—telling you in O(n) time and O(1) space whether you can reach the end (Jump I) or the minimum jumps needed (Jump II).',
    howItWorks: [
      'Track farthest = 0 (furthest index reachable so far).',
      'For each index i from 0 to n - 1:',
      'If i > farthest, you are stranded — return false!',
      'Update farthest = max(farthest, i + arr[i]).',
      'If farthest >= n - 1, success — return true!',
    ],
    whyHeading: 'Reachability Wave Without DP',
    whyBody:
      'Instead of testing every jump choice recursively, maintain the single expanding frontier farthest. Reaching index i guarantees every index up to farthest is reachable too.',
    complexityDetails: {
      best: 'early exit the instant farthest reaches n - 1',
      average: 'single linear pass across the array',
      worst: 'guaranteed O(n) without nested loops',
      space: 'purely constant memory (no visited/DP array)',
    },
    edgeCases: [
      {
        title: 'Reachable Path',
        example: '[1, 2, 3, 4]',
        description: 'Frontier leaps past the last index smoothly.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Stuck on Zero',
        example: '[3, 2, 1, 0, 4]',
        description: 'Index 3 traps frontier at 3 — index 4 unreachable!',
        input: { array: [3, 2, 1, 0, 4] },
      },
      {
        title: 'Huge First Jump',
        example: '[10, 0, 0, 0, 0]',
        description: 'Clears the whole array on step 0 in O(1).',
        input: { array: [10, 0, 0, 0, 0] },
      },
      {
        title: 'Single Element',
        example: '[0]',
        description: 'Already standing at the end — return true!',
      },
    ],
    performanceTips: [
      'Jump Game II counts minimum jumps by treating each jump range as a BFS level!',
      'Upgrades O(n²) DP directly to O(n) greedy.',
      'Only zeroes can ever cause failure — positive steps always extend reach.',
      'Exit early the moment farthest >= n - 1.',
    ],
  },

  'n-queens': {
    intro:
      'N-Queens places N chess queens on an N×N board so no two share a row, column, or diagonal—showcasing classic row-by-row backtracking with instant conflict pruning.',
    howItWorks: [
      'Place one queen per row starting at row = 0.',
      'Try every column col from 0 to N - 1.',
      'Check O(1) conflict sets: cols, diag1 (row - col), diag2 (row + col).',
      'If safe: place queen, mark sets, recurse to row + 1.',
      'After returning, undo placement (backtrack) to explore other columns.',
    ],
    whyHeading: 'Diagonal Math in O(1)',
    whyBody:
      'Every square on the same "\\" diagonal shares the constant value (row - col), while every "/" diagonal shares (row + col). Three tiny HashSets replace slow board scanning!',
    complexityDetails: {
      best: 'aggressive pruning slashes most of the N^N tree immediately',
      average: 'exponential backtracking bounded roughly by N!',
      worst: 'super-exponential growth limits exact search to N ≤ ~15',
      space: 'tracks board placements and 3 conflict bitmasks/sets',
    },
    edgeCases: [
      {
        title: 'Classic 4-Queens',
        example: 'N = 4 board',
        description: 'Exactly 2 valid non-attacking solutions.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Unsolvable Boards',
        example: 'N = 2 and N = 3',
        description: 'Backtracks all branches cleanly and returns 0 solutions.',
      },
      {
        title: 'Trivial N = 1',
        example: 'single square',
        description: '1 valid placement at (0, 0).',
      },
      {
        title: 'Classic 8-Queens',
        example: 'standard chessboard',
        description: 'Yields exactly 92 distinct valid layouts.',
      },
    ],
    performanceTips: [
      'Use integer bitmasks instead of HashSets for 10× faster conflict checks.',
      'Mirror symmetry cuts search space in half (only search first half of row 0).',
      'Always undo state symmetrically right after the recursive call returns.',
      'Textbook template for all Constraint Satisfaction Problems (CSP).',
    ],
  },

  'sudoku-solver': {
    intro:
      'Sudoku Solver fills an incomplete 9×9 grid using backtracking search constrained so every row, column, and 3×3 sub-box contains the digits 1–9 exactly once.',
    howItWorks: [
      'Find the next empty cell (r, c) (or pick the most constrained cell first).',
      'Try digits 1 through 9.',
      'Check row[r], col[c], and box[(r/3)*3 + c/3] constraints in O(1).',
      'If valid: write digit, mark constraint sets, and recurse to next empty cell.',
      'If recursion dead-ends, erase the cell and restore flags (backtrack).',
    ],
    whyHeading: 'Fail Fast With Box Indexing',
    whyBody:
      'Integer math box = (r / 3) * 3 + (c / 3) instantly maps any coordinate to its 3×3 sub-box. Checking legality BEFORE recursing kills invalid branches at the root.',
    complexityDetails: {
      best: 'forced clues solve easy puzzles with almost zero backtracking',
      average: 'fast constraint propagation finishes standard grids in milliseconds',
      worst: '9^k worst case across k empty cells on crafted sparse puzzles',
      space: 'fixed 9×9 board plus three tiny bitmask/boolean arrays',
    },
    edgeCases: [
      {
        title: 'Standard Puzzle',
        example: 'row/col/box pruning',
        description: 'Backtracks cleanly when a trial digit hits a conflict.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Hard Sparse Grid',
        example: '17 minimum clues',
        description: 'Requires deep backtracking unless using MRV heuristic.',
      },
      {
        title: 'Already Solved',
        example: '0 empty cells',
        description: 'Base case succeeds instantly.',
      },
      {
        title: 'Unsolvable Board',
        example: 'contradictory clues',
        description: 'All trial digits fail and returns false cleanly.',
      },
    ],
    performanceTips: [
      'Heuristic boost: always branch on the empty cell with the FEWEST valid digits (MRV).',
      '9-bit integers make row/col/box conflict checks single CPU instructions.',
      'Keep initial clues immutable — only modify originally empty cells.',
      'Exact-cover formulation (Dancing Links) solves even extreme grids rapidly.',
    ],
  },

  // =========================================================
  // 13. STRING MATCHING, ALIGNMENT & COMPRESSION
  // =========================================================
  'naive-string-matching': {
    intro:
      'Naive String Matching slides the pattern across the text one character at a time and compares characters left-to-right from the start—simple zero-preprocessing baseline.',
    howItWorks: [
      'Loop starting offset i from 0 to n - m.',
      'Compare pattern[j] against text[i + j] starting at j = 0.',
      'If any character mismatches, abort inner loop and shift i by +1.',
      'If j reaches m, record a full match at index i.',
    ],
    whyHeading: 'The Baseline That Motivated KMP',
    whyBody:
      'Whenever a mismatch happens after matching 99 characters, Naive throws all 99 away and backs up text pointer i. Seeing that wasted work makes KMP click immediately!',
    complexityDetails: {
      best: 'first-character mismatches advance smoothly in O(n)',
      average: 'actually quite fast on natural English text',
      worst: 'repetitive patterns like "AAAA…B" force full O(n·m) backtracking',
      space: 'zero preprocessing table — strictly O(1) memory',
    },
    edgeCases: [
      {
        title: 'Standard Match',
        example: 'ABAB in ABABCABAB',
        description: 'Finds both occurrences at indices 0 and 5.',
        input: { text: 'ABABCABAB', pattern: 'ABAB' },
      },
      {
        title: 'Worst-Case Repeat',
        example: 'AAAB in AAAAAAAAAAB',
        description: 'Repeatedly mismatches on the final character B.',
        input: { text: 'AAAAAAAAAAB', pattern: 'AAAB' },
      },
      {
        title: 'Pattern Not Found',
        example: 'XYZ in ABABCABAB',
        description: 'Fails fast at j = 0 on every offset.',
        input: { text: 'ABABCABAB', pattern: 'XYZ' },
      },
      {
        title: 'Pattern Longer Than Text',
        example: 'm > n',
        description: 'Loop skips immediately — returns empty matches.',
      },
    ],
    performanceTips: [
      'Zero memory overhead — fine for tiny strings or single searches.',
      'Switch to KMP or Z-Algorithm when worst-case guarantees matter.',
      'Switch to Boyer-Moore for huge alphabet text searches (like grep).',
      'Always handle empty pattern edge case consistently.',
    ],
  },

  'kmp-search': {
    intro:
      'Knuth-Morris-Pratt (KMP) searches for a pattern in guaranteed O(n + m) time by NEVER rewinding the text pointer—using a precomputed LPS (Longest Prefix Suffix) table to jump smartly on mismatch.',
    howItWorks: [
      'Precompute lps[k] = longest proper prefix of pattern[0..k] that is also a suffix.',
      'Scan text with pointer i and pattern with pointer j.',
      'On match: advance both i and j (if j == m, record match and set j = lps[j - 1]).',
      'On mismatch when j > 0: DO NOT rewind i — simply fall back j = lps[j - 1].',
      'If j == 0 on mismatch, simply advance i by 1.',
    ],
    whyHeading: 'Never Re-Read What You Already Matched',
    whyBody:
      'When pattern[0..j-1] already matched the text, you know the exact characters behind pointer i! The LPS array tells you the biggest overlap you can safely reuse without restarting from 0.',
    complexityDetails: {
      best: 'single forward scan over the text',
      average: 'strictly linear independent of repetitive characters',
      worst: 'immune to the "AAA…B" trap that destroys Naive search',
      space: 'stores only the pattern-sized LPS array',
    },
    edgeCases: [
      {
        title: 'Overlapping Fallback',
        example: 'ABABCABAB in ABABDABACDABABCABAB',
        description: 'LPS jumps j smartly without backing up i.',
        input: { text: 'ABABDABACDABABCABAB', pattern: 'ABABCABAB' },
      },
      {
        title: 'Repetitive Text',
        example: 'AAAB in AAAAAAAAAAB',
        description: 'Crushes Naive search in strictly linear time!',
        input: { text: 'AAAAAAAAAAB', pattern: 'AAAB' },
      },
      {
        title: 'Overlapping Matches',
        example: 'ABA in ABABA',
        description: 'Setting j = lps[m - 1] catches both index 0 and 2!',
        input: { text: 'ABABA', pattern: 'ABA' },
      },
      {
        title: 'Pattern Missing',
        example: 'ZZZ in ABABCABAB',
        description: 'Scans text once cleanly with zero false hits.',
        input: { text: 'ABABCABAB', pattern: 'ZZZ' },
      },
    ],
    performanceTips: [
      'Works effortlessly on streaming text because pointer i NEVER moves backward.',
      'After recording a match, reset j = lps[j - 1] (NOT 0!) to catch overlapping matches.',
      'LPS table also solves "Shortest Palindrome" and "Repeated Substring Pattern."',
      'Guaranteed worst-case O(n + m) linear bound.',
    ],
  },

  'rabin-karp': {
    intro:
      'Rabin-Karp turns substring comparison into O(1) integer comparison using a Polynomial Rolling Hash—sliding the fingerprint forward in constant time and verifying exact characters only on hash hits.',
    howItWorks: [
      'Compute patternHash = rollingHash(pattern) modulo a large prime M.',
      'Compute initial windowHash for text[0..m-1].',
      'If windowHash == patternHash, verify character-by-character to rule out collisions.',
      'Roll windowHash forward in O(1): subtract leaving char, multiply by base, add entering char.',
      'Repeat across all offsets.',
    ],
    whyHeading: 'O(1) Fingerprint Slides',
    whyBody:
      'Updating a rolling hash removes the oldest digit and appends the newest digit mathematically—so comparing two 1,000-character blocks takes one integer check instead of 1,000 comparisons.',
    complexityDetails: {
      best: 'O(n + m) rolling check with almost zero collisions',
      average: 'linear time across typical inputs',
      worst: 'pathological hash collisions force full verify at every offset',
      space: 'constant O(1) memory for single-pattern search',
    },
    edgeCases: [
      {
        title: 'Exact Match',
        example: 'GEEK in GEEKSFORGEEK',
        description: 'Rolling hash hits at indices 0 and 8.',
        input: { text: 'GEEKSFORGEEK', pattern: 'GEEK' },
      },
      {
        title: 'Repeated Chars',
        example: 'AA in AAAAAAA',
        description: 'Rolls cleanly across overlapping windows.',
        input: { text: 'AAAAAAA', pattern: 'AA' },
      },
      {
        title: 'Hash Collision',
        example: 'spurious hit',
        description: 'Always run exact string compare when hashes match!',
      },
      {
        title: 'Negative Modulo',
        example: 'subtraction wraps below 0',
        description: 'Add + MOD before taking % MOD in C/Java/C#!',
      },
    ],
    performanceTips: [
      'Unbeatable for multi-pattern search (store all pattern hashes in a HashSet!) and 2D pattern matching.',
      'Use double hashing (two distinct primes) to crush collision probability near zero.',
      'Watch negative modulo wrap-around when subtracting the outgoing character.',
      'Foundation of plagiarism detection and rolling-chunk rsync backups.',
    ],
  },

  'z-algorithm': {
    intro:
      'The Z-Algorithm computes Z[i] — the length of the longest substring starting at index i that matches a prefix of the string — in guaranteed O(n) time by reusing a tracked Z-box [L..R].',
    howItWorks: [
      'Concatenate pattern + "$" + text to turn pattern matching into Z-array search.',
      'Maintain rightmost matched prefix window [L..R] (the Z-box).',
      'If i <= R, initialize Z[i] = min(R - i + 1, Z[i - L]) using already-known symmetry.',
      'Expand Z[i] character-by-character while matching S[Z[i]] == S[i + Z[i]].',
      'If i + Z[i] - 1 > R, shift the Z-box to [i .. i + Z[i] - 1].',
    ],
    whyHeading: 'Simpler Than KMP, Equally Fast',
    whyBody:
      'Inside the Z-box [L..R], the substring mirrors the exact beginning of S—letting you copy precomputed lengths in O(1) before ever scanning new characters!',
    complexityDetails: {
      best: 'R only moves forward — strictly linear work',
      average: 'single linear sweep across concatenated string',
      worst: 'guaranteed O(n + m) with zero backtracking',
      space: 'stores the Z-array of length n + m + 1',
    },
    edgeCases: [
      {
        title: 'Strong Prefix Reuse',
        example: 'AABXAAB',
        description: 'Z[4] immediately detects repeated prefix AAB (length 3).',
        input: { text: 'AABXAAB', pattern: '' },
      },
      {
        title: 'All Identical',
        example: 'AAAAAA',
        description: 'Z-box stretches straight to the end effortlessly.',
        input: { text: 'AAAAAA', pattern: '' },
      },
      {
        title: 'No Repeats',
        example: 'ABCDEFG',
        description: 'Every Z[i] stays 0 after index 0.',
        input: { text: 'ABCDEFG', pattern: '' },
      },
      {
        title: 'Separator Choice',
        example: 'use char not in alphabet',
        description: 'Ensure "$" never appears inside pattern or text!',
      },
    ],
    performanceTips: [
      'Matches appear wherever Z[i] == pattern.length in pattern + "$" + text.',
      'Easier to code correctly under pressure than KMP’s fallback loop.',
      'Also solves prefix-periodicity and substring counting problems.',
      'Note: R advances monotonically, proving strict O(n) runtime.',
    ],
  },

  'manachers-algorithm': {
    intro:
      'Manacher’s Algorithm finds the Longest Palindromic Substring in guaranteed O(n) time by mirroring already-discovered palindrome radii around the center of the rightmost active palindrome.',
    howItWorks: [
      'Insert separators (#) between characters so odd and even palindromes both share a single center.',
      'Track rightmost palindrome center C and right boundary R.',
      'For index i inside R, mirror across C: P[i] = min(R - i, P[2*C - i]).',
      'Expand outward around i while characters match symmetrically.',
      'Update C and R whenever i + P[i] stretches past R.',
    ],
    whyHeading: 'Mirror Symmetry Cuts O(n²) to O(n)',
    whyBody:
      'Every palindrome is symmetric around its center. So the left side already holds the exact answer for the right side—meaning you never re-expand inside known territory!',
    complexityDetails: {
      best: 'single pass with linear boundary expansion',
      average: 'R moves right monotonically across the transformed string',
      worst: 'immune to "AAAA…A" strings that turn expand-around-center into O(n²)',
      space: 'stores transformed string and radius array P[]',
    },
    edgeCases: [
      {
        title: 'Odd Palindrome',
        example: 'ABABA',
        description: 'Radius peaks directly at the middle index.',
        input: { text: 'ABABA', pattern: '' },
      },
      {
        title: 'Even Palindrome',
        example: 'ABBA',
        description: 'Sentinel # transforms center cleanly between B and B.',
        input: { text: 'ABBA', pattern: '' },
      },
      {
        title: 'All Identical',
        example: 'AAAAAAA',
        description: 'Mirror copying dominates — still strictly O(n)!',
        input: { text: 'AAAAAAA', pattern: '' },
      },
      {
        title: 'All Distinct',
        example: 'ABCDEF',
        description: 'Every single character has radius 1.',
        input: { text: 'ABCDEF', pattern: '' },
      },
    ],
    performanceTips: [
      'Use boundary sentinels (^ and $) at ends to avoid bounds checks during expansion.',
      'Map best center/radius back to original indices easily: start = (center - maxLen) / 2.',
      'Also counts ALL palindromic substrings in O(n) via sum(ceil(P[i] / 2)).',
      'Unbeatable asymptotic upgrade over O(n²) DP or expand-around-center.',
    ],
  },

  // =========================================================
  // 14. NUMBER THEORY, BIT MANIPULATION & GEOMETRY
  // =========================================================
  'sieve-of-eratosthenes': {
    intro:
      'The Sieve of Eratosthenes generates every prime number up to N by starting with all numbers marked prime and systematically crossing off multiples of each prime—starting cleanly at p².',
    howItWorks: [
      'Create boolean array isPrime[0..N] initialized to true (mark 0, 1 false).',
      'Loop p from 2 up to √N.',
      'If isPrime[p] is still true:',
      'Cross off all multiples p², p² + p, p² + 2p, … up to N as composite.',
      'Collect every remaining true index as prime.',
    ],
    whyHeading: 'Why Start Crossing at p²?',
    whyBody:
      'Any smaller multiple like 2p, 3p, …, (p-1)p already has a smaller prime factor, so it was ALREADY crossed off during an earlier iteration!',
    complexityDetails: {
      best: 'tiny harmonic series sum (1/2 + 1/3 + 1/5 + … ≈ log log n)',
      average: 'almost linear — finds primes up to 10⁶ in milliseconds',
      worst: 'guaranteed O(n log log n)',
      space: 'boolean/bit array of size N (shrinks with Segmented Sieve!)',
    },
    edgeCases: [
      {
        title: 'Standard Range',
        example: 'N = 24',
        description: 'Finds primes 2, 3, 5, 7, 11, 13, 17, 19, 23.',
        input: { numA: 24 },
      },
      {
        title: 'Larger Bound',
        example: 'N = 40',
        description: 'Only needs outer loop up to √40 ≈ 6.',
        input: { numA: 40 },
      },
      {
        title: 'Small Limit',
        example: 'N = 10',
        description: 'Quickly yields 2, 3, 5, 7.',
        input: { numA: 10 },
      },
      {
        title: 'Huge N (10⁸+)',
        example: 'Segmented Sieve',
        description: 'Process in cache-sized blocks of size √N to stay inside L1/L2 RAM.',
      },
    ],
    performanceTips: [
      'Stop outer loop at p * p <= N (not p <= N).',
      'Skip even numbers to instantly cut memory and work in half.',
      'Linear Sieve (Euler’s Sieve) marks each composite exactly once for SPF factorization.',
      'Use Miller-Rabin instead when testing one single huge prime (like 2048-bit RSA).',
    ],
  },

  'euclidean-gcd': {
    intro:
      'Euclid’s Algorithm computes the Greatest Common Divisor (GCD) of two integers in O(log min(a, b)) time by repeatedly replacing the pair (a, b) with (b, a % b) until the remainder hits zero.',
    howItWorks: [
      'While b != 0:',
      'Compute remainder r = a % b.',
      'Shift values: a = b, b = r.',
      'When b reaches 0, return |a| as the exact GCD.',
    ],
    whyHeading: 'Remainders Shrink Exponentially',
    whyBody:
      'Any divisor of both a and b also divides a % b. Every two steps shrink the smaller number by at least half—making even 1,000-digit cryptographic keys finish in microseconds!',
    complexityDetails: {
      best: 'b already divides a cleanly in 1 modulo step',
      average: 'logarithmic step count (worst case is consecutive Fibonacci numbers!)',
      worst: 'bounded tightly by ~5× digits of min(a, b)',
      space: 'iterative loop uses only 2 integers',
    },
    edgeCases: [
      {
        title: 'Standard Pair',
        example: 'gcd(48, 18)',
        description: '48,18 → 18,12 → 12,6 → 6,0 → returns 6.',
        input: { numA: 48, numB: 18 },
      },
      {
        title: 'Coprime Pair',
        example: 'gcd(35, 16)',
        description: 'No shared factors — finishes cleanly at 1.',
        input: { numA: 35, numB: 16 },
      },
      {
        title: 'Fibonacci Worst Case',
        example: 'gcd(55, 34)',
        description: 'Maximizes steps for a given magnitude (returns 1).',
        input: { numA: 55, numB: 34 },
      },
      {
        title: 'Zero Argument',
        example: 'gcd(0, 12)',
        description: 'Cleanly returns 12.',
        input: { numA: 0, numB: 12 },
      },
    ],
    performanceTips: [
      'Compute LCM safely via (a / gcd(a, b)) * b (divide FIRST to prevent overflow!).',
      'Extended Euclidean version also solves ax + by = gcd(a, b) for Modular Inverses!',
      'Take absolute values if negative inputs are possible.',
      'One of the oldest algorithms still actively running in every modern CPU & TLS handshake.',
    ],
  },

  'modular-exponentiation': {
    intro:
      'Modular Exponentiation (Binary Exponentiation) computes (base^exp) % mod in O(log exp) multiplications by scanning the binary bits of the exponent and squaring the base at every step.',
    howItWorks: [
      'Start with result = 1 and base = base % mod.',
      'While exp > 0:',
      'If the lowest bit of exp is odd (exp & 1), multiply result = (result × base) % mod.',
      'Square base = (base × base) % mod.',
      'Shift exponent right: exp >>= 1.',
    ],
    whyHeading: 'Exponentiation in Tiny Log Steps',
    whyBody:
      'Instead of multiplying 3 × 3 × … × 3 a billion times, binary bits break 3¹³ into 3⁸ × 3⁴ × 3¹—just 4 squarings! Taking % mod at every step keeps numbers tiny forever.',
    complexityDetails: {
      best: 'handles zero exponent in O(1)',
      average: 'exact loop count equals bit length ⌊log₂(exp)⌋ + 1',
      worst: 'strictly logarithmic even for 2048-bit RSA exponents',
      space: 'constant extra memory — just 3 integer trackers',
    },
    edgeCases: [
      {
        title: 'Classic Power',
        example: '3^13 mod M',
        description: 'Uses binary representation 1101₂ cleanly.',
        input: { numA: 3, numB: 13 },
      },
      {
        title: 'Even Exponent',
        example: '5^8 mod M',
        description: 'Pure repeated squaring until the final bit.',
        input: { numA: 5, numB: 8 },
      },
      {
        title: 'Zero Exponent',
        example: 'base^0',
        description: 'Returns 1 % mod cleanly.',
        input: { numA: 7, numB: 0 },
      },
      {
        title: 'Overflow Warning',
        example: 'mod > 2³¹',
        description: 'Use 64-bit / 128-bit intermediate multiplication so base*base never overflows!',
      },
    ],
    performanceTips: [
      'Backbone of RSA encryption, Diffie-Hellman key exchange, and Fermat modular inverse.',
      'Take % mod after EVERY multiplication, never wait until the end.',
      'Generalizes directly to Matrix Exponentiation for linear recurrences.',
      'Use bit checks (exp & 1) and shifts (exp >>= 1) for crisp speed.',
    ],
  },

  'convex-hull': {
    intro:
      'Convex Hull (Graham Scan / Andrew’s Monotone Chain) wraps the tightest possible convex rubber band around a cloud of 2D points by sorting points and popping any point that causes a clockwise dent.',
    howItWorks: [
      'Sort all 2D points lexicographically by (x, y).',
      'Build the lower hull left-to-right: while last 2 hull points + new point turn right (cross <= 0), pop.',
      'Push the new point onto the lower hull.',
      'Repeat right-to-left to construct the upper hull.',
      'Concatenate lower + upper hulls (dropping duplicate endpoints).',
    ],
    whyHeading: 'The Rubber Band Cross Product',
    whyBody:
      'The 2D cross product tells you instantly whether three points turn left (convex), straight (collinear), or right (concave dent)—no slow angles, square roots, or trigonometry needed!',
    complexityDetails: {
      best: 'dominated by sorting the 2D point cloud',
      average: 'hull stack construction pops each point at most once (O(n))',
      worst: 'guaranteed O(n log n) even if all points lie on the rim',
      space: 'stores lower and upper hull vertex lists',
    },
    edgeCases: [
      {
        title: 'Standard Point Cloud',
        example: 'interior + boundary points',
        description: 'Discards all interior points inside the rubber band.',
        input: { array: [1, 2, 3, 4] },
      },
      {
        title: 'Collinear Points',
        example: '3+ points on one edge',
        description: 'Use cross <= 0 to discard middle collinear points cleanly.',
      },
      {
        title: 'Duplicate Coordinates',
        example: 'overlapping points',
        description: 'Deduplicate after sorting to avoid degenerate zero-length edges.',
      },
      {
        title: 'Fewer Than 3 Points',
        example: '1 or 2 points',
        description: 'Hull is simply the input point set itself.',
      },
    ],
    performanceTips: [
      'Prefer Andrew’s Monotone Chain over Graham Scan — avoids polar-angle precision bugs!',
      'Use exact integer cross products instead of atan2 floating point.',
      'Used in collision detection, GIS mapping, and rotating calipers (farthest pair).',
      'Strictly counterclockwise hull ordering simplifies downstream geometry formulas.',
    ],
  },
};
