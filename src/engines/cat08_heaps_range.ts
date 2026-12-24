import { AlgorithmEngine } from '../types/trace';
import {
  buildEngine,
  buildNaryTreeLayout,
  computeHeapTreeSnapshots,
  createTraceRecorder,
  makeCodeMap,
  sanitizeNumberArray,
} from './helpers';

const CAT = 'Heaps, Tries & Range Query Structures';

// #101 Binary Min Heap
const minHeapCode = makeCodeMap(
  ['def push(heap, val):', '    heap.append(val); i = len(heap) - 1', '    while i > 0 and heap[i] < heap[(i - 1) // 2]:', '        p = (i - 1) // 2', '        heap[i], heap[p] = heap[p], heap[i]; i = p'],
  ['fn push(h: &mut Vec<i32>, v: i32) { h.push(v); let mut i = h.len() - 1; while i > 0 && h[i] < h[(i-1)/2] { let p = (i-1)/2; h.swap(i, p); i = p; } }'],
  ['void push(int h[], int* n, int v) { int i = (*n)++; h[i] = v; while (i > 0 && h[i] < h[(i-1)/2]) { swap(&h[i], &h[(i-1)/2]); i = (i-1)/2; } }'],
  ['static void Push(List<int> h, int v) { h.Add(v); int i = h.Count - 1; while (i > 0 && h[i] < h[(i-1)/2]) { int p = (i-1)/2; (h[i],h[p])=(h[p],h[i]); i = p; } }'],
  ['static void push(List<Integer> h, int v) { h.add(v); int i = h.size() - 1; while (i > 0 && h.get(i) < h.get((i-1)/2)) { int p = (i-1)/2; Collections.swap(h, i, p); i = p; } }']
);
const binaryMinHeap = buildEngine(
  { catalogNumber: 101, id: 'binary-min-heap', name: 'Binary Min Heap (Sift-Up / Sift-Down)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'heap', gameModeTitle: 'Heap Sifter', tags: ['priority-queue', 'sift-up', 'array-backed'], summary: 'Complete binary tree packed in a 0-indexed array where every parent <= its children for O(1) peekMin and O(log n) push/pop.', pseudocode: ['append val at end', 'sift-up while heap[i] < heap[parent(i)]'] },
  minHeapCode, 'heap', { array: [42, 27, 35, 14, 19, 8] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [42, 27, 35, 14, 19, 8], 3, 9);
    const heap: number[] = []; const rec = createTraceRecorder('heap', minHeapCode);
    for (const v of vals) {
      heap.push(v); let i = heap.length - 1;
      while (i > 0) {
        const p = (i - 1) >> 1; const need = heap[i] < heap[p];
        rec.push({
          treeState: { nodes: computeHeapTreeSnapshots(heap), rootId: '0', heapArray: heap }, highlights: [{ id: String(i), role: 'compare' }, { id: String(p), role: 'compare' }], line: 3, cmp: 1,
          variables: { i, p, 'heap[i]': heap[i], 'heap[p]': heap[p] }, narration: `Compare child ${heap[i]} vs parent ${heap[p]}.`,
          gameStep: heap.length >= 4 && i === heap.length - 1 ? { instruction: `Min-Heap bubble-up: child [${i}]=${heap[i]} vs parent [${p}]=${heap[p]}. Swap?`, type: 'choose-option', targets: [String(i), String(p)], options: [{ id: 'swap', label: 'Swap' }, { id: 'stop', label: 'Stop' }], correctOptionId: need ? 'swap' : 'stop', hint: 'Smaller values rise to the root.', xpReward: 25 } : undefined,
        });
        if (!need) break;
        [heap[i], heap[p]] = [heap[p], heap[i]]; i = p;
      }
      rec.push({ treeState: { nodes: computeHeapTreeSnapshots(heap), rootId: '0', heapArray: heap }, highlights: [{ id: '0', role: 'sorted' }], line: 5, swp: 1, variables: { min: heap[0] }, narration: `Inserted ${v}. Current root min = ${heap[0]}.` });
    }
    return rec.getFrames();
  }
);

// #102 Binary Max Heap
const binaryMaxHeap = buildEngine(
  { catalogNumber: 102, id: 'binary-max-heap', name: 'Binary Max Heap', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'heap', gameModeTitle: 'Peak Sifter', tags: ['priority-queue', 'max-heap', 'heap-sort'], summary: 'Mirror of Min-Heap where every parent >= its children so the maximum value sits continuously at root index [0].', pseudocode: ['append val at end', 'sift-up while heap[i] > heap[parent(i)]'] },
  makeCodeMap(['def push_max(h, v):', '    h.append(v); i = len(h) - 1', '    while i > 0 and h[i] > h[(i-1)//2]: swap(i, (i-1)//2)'], ['// Max-Heap: parent >= children'], ['// Max-Heap: parent >= children'], ['// Max-Heap: parent >= children'], ['// Max-Heap: parent >= children']),
  'heap', { array: [14, 29, 18, 45, 32, 51] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [14, 29, 18, 45, 32, 51], 3, 9);
    const h: number[] = []; const rec = createTraceRecorder('heap', makeCodeMap(['def push_max(h, v):', '    h.append(v)', '    sift_up while child > parent'], ['fn push_max() {}'], ['void pushMax() {}'], ['void PushMax() {}'], ['void pushMax() {}']));
    for (const v of vals) {
      h.push(v); let i = h.length - 1;
      while (i > 0 && h[i] > h[(i - 1) >> 1]) { const p = (i - 1) >> 1; [h[i], h[p]] = [h[p], h[i]]; i = p; }
      rec.push({
        treeState: { nodes: computeHeapTreeSnapshots(h), rootId: '0', heapArray: h }, highlights: [{ id: '0', role: 'sorted' }], line: 3, swp: 1, variables: { maxRoot: h[0] }, narration: `Inserted ${v}; Max-Heap root = ${h[0]}.`,
        gameStep: v === vals[vals.length - 1] ? { instruction: 'Click the root node containing the maximum value!', type: 'select-node', targets: ['0'], hint: 'Max-Heap always holds the maximum at index [0].', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #103 Floyd's Heapify
const floydsHeapify = buildEngine(
  { catalogNumber: 103, id: 'floyds-heapify', name: "Floyd's Heapify (O(n) Build Heap)", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'heap', gameModeTitle: 'Linear Builder', tags: ['build-heap', 'o-n', 'sift-down'], summary: 'Builds a binary heap in linear O(n) time—not O(n log n)—by sifting down only internal nodes starting from index ⌊n/2⌋ - 1 down to 0.', pseudocode: ['for i from floor(n/2) - 1 down to 0:', '  siftDown(heap, i, n)'] },
  makeCodeMap(['def build_heap(arr):', '    for i in range(len(arr) // 2 - 1, -1, -1):', '        sift_down(arr, i, len(arr))'], ['// Start at floor(n/2)-1; leaves already satisfy heap property'], ['// O(n) bottom-up heapify'], ['// O(n) bottom-up heapify'], ['// O(n) bottom-up heapify']),
  'heap', { array: [48, 32, 41, 15, 22, 12, 9] },
  (input) => {
    const h = sanitizeNumberArray(input.array, [48, 32, 41, 15, 22, 12, 9], 3, 9);
    const rec = createTraceRecorder('heap', makeCodeMap(['def build_heap(arr):', '    for i in range(n//2 - 1, -1, -1):', '        sift_down(arr, i)'], ['fn build_heap() {}'], ['void buildHeap() {}'], ['void BuildHeap() {}'], ['void buildHeap() {}']));
    const sift = (i: number) => {
      while (true) {
        let sm = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < h.length && h[l] < h[sm]) sm = l;
        if (r < h.length && h[r] < h[sm]) sm = r;
        if (sm === i) break;
        [h[i], h[sm]] = [h[sm], h[i]]; i = sm;
      }
    };
    for (let i = Math.floor(h.length / 2) - 1; i >= 0; i--) {
      sift(i);
      rec.push({
        treeState: { nodes: computeHeapTreeSnapshots(h), rootId: '0', heapArray: h }, highlights: [{ id: String(i), role: 'sorted' }], line: 3, cmp: 2, swp: 1, variables: { internalIdx: i, root: h[0] }, narration: `Sifted down internal node [${i}].`,
        gameStep: i === 0 ? { instruction: "True time complexity of Floyd's bottom-up Build-Heap is:", type: 'choose-option', targets: ['0'], options: [{ id: 'on', label: 'O(n)' }, { id: 'nlogn', label: 'O(n log n)' }], correctOptionId: 'on', hint: 'Most nodes are near the bottom and sift only 0–1 levels.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #104 D-ary Heap
const daryHeap = buildEngine(
  { catalogNumber: 104, id: 'd-ary-heap', name: 'D-ary Heap', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(1)', average: 'O(log_d n)', worst: 'O(log_d n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Wide Fanout Heap', tags: ['d-ary', 'cache-friendly', 'dijkstra'], summary: 'Generalizes binary heaps to d children per node: reduces tree height to log_d(n) for faster sift-up and improved CPU cache locality.', pseudocode: ['parent(i) = floor((i - 1) / d)', 'children(i) = d*i + 1 .. d*i + d'] },
  makeCodeMap(['# d=3 ternary heap:', 'def parent(i, d=3): return (i - 1) // d', 'def children(i, d=3): return range(d*i+1, d*i+d+1)'], ['// d-ary heap lowers height to log_d(n)'], ['// d-ary heap'], ['// d-ary heap'], ['// d-ary heap']),
  'heap', { array: [5, 12, 18, 22, 31, 40, 29] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['# d=3 ternary heap', 'parent = (i - 1) // d', 'children = d*i + 1 .. d*i + d'], ['fn dary() {}'], ['void dary() {}'], ['void Dary() {}'], ['void dary() {}']));
    const lay = buildNaryTreeLayout([
      { id: '5', label: '5', badge: '[0]', children: [{ id: '12', edgeLabel: 'c1' }, { id: '18', edgeLabel: 'c2' }, { id: '22', edgeLabel: 'c3' }] },
      { id: '12', label: '12', badge: '[1]', children: [{ id: '31' }, { id: '40' }, { id: '29' }] },
      { id: '18', label: '18', badge: '[2]', children: [] },
      { id: '22', label: '22', badge: '[3]', children: [] },
      { id: '31', label: '31', badge: '[4]', children: [] },
      { id: '40', label: '40', badge: '[5]', children: [] },
      { id: '29', label: '29', badge: '[6]', children: [] },
    ], '5');
    rec.push({
      graphState: lay, highlights: [{ id: '5', role: 'sorted' }], line: 2, variables: { d: 3, height: 'log₃(n)' }, narration: 'Each node branches to d=3 children → shallower height & faster decrease-key.',
      gameStep: { instruction: 'Parent index of node [i] in a 0-indexed d-ary heap is:', type: 'choose-option', targets: ['5'], options: [{ id: 'd', label: 'floor((i - 1) / d)' }, { id: '2', label: 'i * d' }], correctOptionId: 'd', hint: 'Generalizes (i - 1) / 2 to branching factor d.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #105 Binomial Heap
const binomialHeap = buildEngine(
  { catalogNumber: 105, id: 'binomial-heap', name: 'Binomial Heap', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Binary Carry Merger', tags: ['mergeable', 'binomial-trees', 'amortized'], summary: 'Collection of heap-ordered binomial trees B_k mirroring the binary digits of n so merging two heaps behaves like binary addition in O(log n).', pseudocode: ['merge root lists sorted by tree degree', 'link equal-degree trees (B_k + B_k → B_{k+1})'] },
  makeCodeMap(['# Merge works like binary addition:', '# B_k + B_k -> B_{k+1} (smaller root stays on top)'], ['// Binomial heap supports O(log n) worst-case merge'], ['// Binomial heap'], ['// Binomial heap'], ['// Binomial heap']),
  'heap', { array: [7, 14, 21] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['# Binomial trees B0, B1, B2', 'merge(H1, H2): link equal degrees like binary carry'], ['fn merge() {}'], ['void merge() {}'], ['void Merge() {}'], ['void merge() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'r', label: 'B2:4', children: [{ id: 'b0', edgeLabel: 'B0' }, { id: 'b1', edgeLabel: 'B1' }] },
      { id: 'b0', label: '19', children: [] },
      { id: 'b1', label: '11', children: [{ id: 'c', edgeLabel: 'B0' }] },
      { id: 'c', label: '27', children: [] },
    ], 'r');
    rec.push({
      graphState: lay, highlights: [{ id: 'r', role: 'sorted' }], line: 2, variables: { n: 5, binary: '101 (B2 + B0)' }, narration: 'A Binomial Heap of size 5 splits into trees matching set bits of 5 (101₂ → B₂ + B₀).',
      gameStep: { instruction: 'How many nodes does binomial tree B_k contain?', type: 'choose-option', targets: [], options: [{ id: 'pow2', label: '2^k nodes' }, { id: 'k2', label: 'k² nodes' }], correctOptionId: 'pow2', hint: 'Linking two B_{k-1} trees doubles the node count.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #106 Fibonacci Heap
const fibHeap = buildEngine(
  { catalogNumber: 106, id: 'fibonacci-heap', name: 'Fibonacci Heap', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(1)', average: 'O(1) amort.', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Lazy Consolidator', tags: ['o1-decrease-key', 'amortized', 'dijkstra'], summary: 'Defers tree consolidation until extractMin, achieving O(1) amortized insert, merge, and decreaseKey (via cascading cuts).', pseudocode: ['insert / merge / decreaseKey: lazy O(1) root-list splice', 'extractMin: consolidate equal-degree roots'] },
  makeCodeMap(['# Amortized costs: insert O(1), merge O(1),', '# decreaseKey O(1), extractMin O(log n)'], ['// Lazy root list + cascading cuts'], ['// Fibonacci Heap'], ['// Fibonacci Heap'], ['// Fibonacci Heap']),
  'heap', { array: [3, 18, 24] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['# Fibonacci Heap lazy operations', 'decreaseKey cuts subtree into root list in O(1)'], ['fn fib_heap() {}'], ['void fibHeap() {}'], ['void FibHeap() {}'], ['void fibHeap() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'min', label: '3*', badge: 'MIN', children: [{ id: '18', edgeLabel: 'root' }, { id: '24', edgeLabel: 'root' }] },
      { id: '18', label: '18', children: [{ id: '39' }] },
      { id: '24', label: '24', children: [] },
      { id: '39', label: '39', badge: 'MARK', children: [] },
    ], 'min');
    rec.push({
      graphState: lay, highlights: [{ id: 'min', role: 'sorted' }, { id: '39', role: 'compare' }], line: 2, variables: { decreaseKey: 'O(1) amort.', extractMin: 'O(log n) amort.' }, narration: 'Marked node 39 triggers cascading cut if it loses a second child.',
      gameStep: { instruction: 'What amortized time does Fibonacci Heap achieve for decreaseKey?', type: 'choose-option', targets: ['min'], options: [{ id: 'o1', label: 'O(1) amortized' }, { id: 'log', label: 'O(log n)' }], correctOptionId: 'o1', hint: 'Lazy cuts make Dijkstra run in O(E + V log V) theoretically.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #107 Pairing Heap
const pairingHeap = buildEngine(
  { catalogNumber: 107, id: 'pairing-heap', name: 'Pairing Heap', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(1) amort.', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Two-Pass Meld', tags: ['self-adjusting', 'practical', 'meld'], summary: 'Simple, fast-in-practice self-adjusting heap: extractMin merges orphaned children in two passes (left-to-right pairs, then right-to-left).', pseudocode: ['meld(h1, h2): attach larger root as leftmost child of smaller', 'deleteMin: two-pass pair-merging of root children'] },
  makeCodeMap(['def meld(a, b):', '    if a.val < b.val: a.children.append(b); return a', '    b.children.append(a); return b'], ['// Two-pass pairing merge beats Fibonacci heaps in practice'], ['// Pairing heap'], ['// Pairing heap'], ['// Pairing heap']),
  'heap', { array: [4, 12, 9, 25] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def pair_merge(children):', '    pass 1: merge (c0,c1), (c2,c3)...', '    pass 2: fold right-to-left'], ['fn pair_merge() {}'], ['void pairMerge() {}'], ['void PairMerge() {}'], ['void pairMerge() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'r', label: '4', children: [{ id: 'c1' }, { id: 'c2' }, { id: 'c3' }] },
      { id: 'c1', label: '12', children: [] }, { id: 'c2', label: '9', children: [] }, { id: 'c3', label: '25', children: [] },
    ], 'r');
    rec.push({
      graphState: lay, highlights: [{ id: 'r', role: 'sorted' }], line: 2, variables: { meldTime: 'O(1)' }, narration: 'Melding two pairing heaps is a single pointer link — O(1)!',
      gameStep: { instruction: 'On deleteMin(), how does a Pairing Heap combine the root’s children?', type: 'choose-option', targets: [], options: [{ id: '2pass', label: 'Two-pass pairwise meld' }, { id: 'sort', label: 'Quick Sort children' }], correctOptionId: '2pass', hint: 'Left-to-right pairing, then right-to-left accumulation.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #108 Standard Trie
const stdTrie = buildEngine(
  { catalogNumber: 108, id: 'standard-trie', name: 'Standard Trie (Prefix Tree)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(L)', average: 'O(L)', worst: 'O(L)' }, spaceComplexity: 'O(Σ·N)', visualType: 'trie', gameModeTitle: 'Autocomplete Engine', tags: ['prefix-tree', 'strings', 'dictionary'], summary: 'Indexes words character-by-character so insert, search, and prefix autocomplete all run in O(word length) regardless of dictionary size.', pseudocode: ['curr ← root', 'for ch in word: follow/create child[ch]', 'curr.isEnd ← true'] },
  makeCodeMap(['def insert(word):', '    node = root', '    for ch in word:', '        node = node.children.setdefault(ch, TrieNode())', '    node.is_end = True'], ['// Trie lookup depends only on query length L'], ['// Standard Trie'], ['// Standard Trie'], ['// Standard Trie']),
  'string-match', { text: 'CAT', pattern: 'CAR' },
  () => {
    const rec = createTraceRecorder('trie', makeCodeMap(['def insert(word):', '    for ch in word:', '        node = node.children.setdefault(ch, Node())', '    node.is_end = True'], ['fn insert() {}'], ['void insert() {}'], ['void Insert() {}'], ['void insert() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'rt', label: 'root', children: [{ id: 'c', edgeLabel: 'c' }, { id: 'd', edgeLabel: 'd' }] },
      { id: 'c', label: 'c', children: [{ id: 'ca', edgeLabel: 'a' }] },
      { id: 'ca', label: 'a', children: [{ id: 'cat', edgeLabel: 't', selected: true }, { id: 'car', edgeLabel: 'r', active: true }] },
      { id: 'cat', label: 't', badge: 'END', children: [] },
      { id: 'car', label: 'r', badge: 'END', children: [] },
      { id: 'd', label: 'd', children: [{ id: 'do', edgeLabel: 'o' }] },
      { id: 'do', label: 'o', badge: 'END', children: [] },
    ], 'rt');
    rec.push({
      graphState: lay, highlights: [{ id: 'cat', role: 'sorted' }, { id: 'car', role: 'active' }], line: 3, variables: { words: 'cat, car, do', sharedPrefix: 'ca' }, narration: '"cat" and "car" share prefix path c→a in the Trie.',
      gameStep: { instruction: 'Lookup time for a word of length L inside a Trie storing 1,000,000 words is:', type: 'choose-option', targets: ['ca'], options: [{ id: 'ol', label: 'O(L)' }, { id: 'on', label: 'O(1,000,000)' }], correctOptionId: 'ol', hint: 'Steps depend solely on the word length L.', xpReward: 25 },
    });
    return rec.getFrames();
  }
);

// #109 Compressed Trie (Radix / Patricia Tree)
const radixTrie = buildEngine(
  { catalogNumber: 109, id: 'compressed-trie', name: 'Compressed Trie (Radix / Patricia Tree)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(L)', average: 'O(L)', worst: 'O(L)' }, spaceComplexity: 'O(N)', visualType: 'trie', gameModeTitle: 'Edge Compactor', tags: ['radix-tree', 'patricia', 'router'], summary: 'Compresses chains of single-child Trie nodes into multi-character edge labels, slashing memory usage in HTTP routers and IP lookup tables.', pseudocode: ['collapse every node with outdegree 1 into parent edge label'] },
  makeCodeMap(['# Collapse single-child chains into string edges', '# "c" -> "a" -> "r" becomes edge "ca" -> "r" | "t"'], ['// Radix tree compresses unary paths'], ['// Radix / Patricia tree'], ['// Radix tree'], ['// Radix tree']),
  'string-match', { text: 'CARD', pattern: 'CART' },
  () => {
    const rec = createTraceRecorder('trie', makeCodeMap(['# Radix Tree compression', 'merge unary chains into multi-char edges'], ['fn radix() {}'], ['void radix() {}'], ['void Radix() {}'], ['void radix() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'rt', label: 'root', children: [{ id: 'ca', edgeLabel: 'ca' }, { id: 'do', edgeLabel: 'do' }] },
      { id: 'ca', label: 'ca', children: [{ id: 'r', edgeLabel: 'r', selected: true }, { id: 't', edgeLabel: 't', active: true }] },
      { id: 'r', label: 'car', badge: 'END', children: [] },
      { id: 't', label: 'cat', badge: 'END', children: [] },
      { id: 'do', label: 'do', badge: 'END', children: [] },
    ], 'rt');
    rec.push({
      graphState: lay, highlights: [{ id: 'ca', role: 'active' }], line: 2, variables: { savedNodes: 2, edgeLabel: '"ca"' }, narration: 'Compressed unary chain c→a into a single edge "ca"!',
      gameStep: { instruction: 'What problem does a Compressed Trie (Radix Tree) solve compared to a standard Trie?', type: 'choose-option', targets: ['ca'], options: [{ id: 'mem', label: 'Saves memory by merging single-child chains' }, { id: 'sort', label: 'Allows negative keys' }], correctOptionId: 'mem', hint: 'Every internal node branches to >= 2 children.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #110 Fenwick Tree (BIT)
const fenwickCode = makeCodeMap(
  ['def add(bit, i, delta):', '    while i < len(bit): bit[i] += delta; i += i & -i', 'def prefix_sum(bit, i):', '    s = 0', '    while i > 0: s += bit[i]; i -= i & -i', '    return s'],
  ['fn add(bit: &mut [i32], mut i: usize, d: i32) { while i < bit.len() { bit[i] += d; i += i & (!i + 1); } }'],
  ['void add(int bit[], int n, int i, int d) { for (; i <= n; i += i & -i) bit[i] += d; }'],
  ['static void Add(int[] bit, int i, int d) { for (; i < bit.Length; i += i & -i) bit[i] += d; }'],
  ['static void add(int[] bit, int i, int d) { for (; i < bit.length; i += i & -i) bit[i] += d; }']
);
const fenwickTree = buildEngine(
  { catalogNumber: 110, id: 'fenwick-tree', name: 'Fenwick Tree (Binary Indexed Tree)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'bit-math', gameModeTitle: 'LSB Jumper', tags: ['bit-manipulation', 'prefix-sum', 'range-query'], summary: 'Uses lowest-set-bit jumps (i & -i) over a 1-indexed array to support dynamic point updates and prefix sums in O(log n) with tiny memory overhead.', pseudocode: ['add(i, d): i += i & -i', 'sum(i): i -= i & -i'] },
  fenwickCode, 'bit-math', { array: [0, 3, 5, 7, 15, 2, 6, 4, 34] },
  () => {
    const bit = [0, 3, 5, 7, 15, 2, 6, 4, 34];
    const rec = createTraceRecorder('bit-math', fenwickCode);
    for (let i = 7; i > 0; i -= i & -i) {
      rec.push({
        arrayState: bit, highlights: [{ id: i, role: 'active' }], line: 5, cmp: 1,
        variables: { formula: `i=${i} (${i.toString(2)}₂), LSB = ${i & -i}, next = ${i - (i & -i)}` },
        narration: `prefix_sum(7): accumulate BIT[${i}]=${bit[i]}, jump back by i & -i = ${i & -i}.`,
        gameStep: i === 7 ? { instruction: 'Which bit trick computes the jump stride in a Fenwick Tree?', type: 'choose-option', targets: [i], options: [{ id: 'lsb', label: 'i & -i (lowest set bit)' }, { id: 'xor', label: 'i ^ 1' }], correctOptionId: 'lsb', hint: 'Two’s complement isolates the rightmost 1-bit.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #111 Segment Tree
const segTree = buildEngine(
  { catalogNumber: 111, id: 'segment-tree', name: 'Segment Tree (Point Update & Range Query)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(4n)', visualType: 'graph', gameModeTitle: 'Range Aggregator', tags: ['range-query', 'divide-conquer', 'updates'], summary: 'Binary tree over array intervals storing associative aggregates (sum/min/max) for O(log n) range queries and point updates.', pseudocode: ['node stores aggregate of [l..r]', 'query splits across overlapping child intervals'] },
  makeCodeMap(['def query(idx, l, r, ql, qr):', '    if qr < l or r < ql: return 0', '    if ql <= l and r <= qr: return seg[idx]', '    m = (l + r) // 2', '    return query(2*idx, l, m, ql, qr) + query(2*idx+1, m+1, r, ql, qr)'], ['// Segment tree answers any associative range query in O(log n)'], ['// Segment Tree'], ['// Segment Tree'], ['// Segment Tree']),
  'array', { array: [2, 5, 1, 4] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def query(idx, ql, qr):', '    if covered: return seg[idx]', '    recurse left & right halves'], ['fn query() {}'], ['int query() {}'], ['int Query() {}'], ['int query() {}']));
    const lay = buildNaryTreeLayout([
      { id: '1', label: 'sum:12', badge: '[0..3]', children: [{ id: '2', selected: true }, { id: '3' }] },
      { id: '2', label: 'sum:7', badge: '[0..1]', children: [{ id: '4' }, { id: '5' }] },
      { id: '3', label: 'sum:5', badge: '[2..3]', children: [{ id: '6', active: true }, { id: '7' }] },
      { id: '4', label: '2', badge: '[0]' , children: [] }, { id: '5', label: '5', badge: '[1]', children: [] },
      { id: '6', label: '1', badge: '[2]', children: [] }, { id: '7', label: '4', badge: '[3]', children: [] },
    ], '1');
    rec.push({
      graphState: lay, highlights: [{ id: '2', role: 'sorted' }, { id: '6', role: 'sorted' }], line: 2,
      variables: { query: 'sum[0..2]', result: 'seg[0..1](7) + seg[2](1) = 8' }, narration: 'Query [0..2] combines just 2 nodes: [0..1] (7) + [2] (1) = 8!',
      gameStep: { instruction: 'How many nodes are visited at most per level during a Segment Tree range query?', type: 'choose-option', targets: ['2', '6'], options: [{ id: '4', label: 'At most 4 (O(log n) total)' }, { id: 'n', label: 'All n leaves' }], correctOptionId: '4', hint: 'Only partial boundary nodes split further.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #112 Segment Tree Lazy Propagation
const segLazy = buildEngine(
  { catalogNumber: 112, id: 'segment-tree-lazy', name: 'Segment Tree with Lazy Propagation', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(4n)', visualType: 'graph', gameModeTitle: 'Deferred Updater', tags: ['lazy-tag', 'range-update', 'segment-tree'], summary: 'Caches pending range updates inside a lazy[] tag array and pushes them down to children only when actually visited—yielding O(log n) range updates.', pseudocode: ['if node fully covered: apply update & store lazy[node]', 'before descending: push lazy[node] to children'] },
  makeCodeMap(['def push(idx, l, r):', '    if lazy[idx]:', '        seg[2*idx] += lazy[idx]; lazy[2*idx] += lazy[idx]', '        lazy[idx] = 0'], ['// Push pending lazy tags only when descending'], ['// Lazy Segment Tree'], ['// Lazy Segment Tree'], ['// Lazy Segment Tree']),
  'array', { array: [2, 5, 1, 4] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def range_add(ql, qr, val):', '    if fully covered: tag lazy[idx] += val', '    push lazy down only when needed'], ['fn range_add() {}'], ['void rangeAdd() {}'], ['void RangeAdd() {}'], ['void rangeAdd() {}']));
    const lay = buildNaryTreeLayout([
      { id: '1', label: 'sum:12', badge: 'lazy:0', children: [{ id: '2', selected: true }, { id: '3' }] },
      { id: '2', label: 'sum:17', badge: 'lazy:+5', children: [{ id: '4' }, { id: '5' }] },
      { id: '3', label: 'sum:5', badge: 'lazy:0', children: [] },
      { id: '4', label: '2', children: [] }, { id: '5', label: '5', children: [] },
    ], '1');
    rec.push({
      graphState: lay, highlights: [{ id: '2', role: 'compare' }], line: 2,
      variables: { update: 'add +5 to [0..1]', deferred: 'lazy[2] = +5' }, narration: 'Stopped early at [0..1] and stored lazy=+5 without updating children!',
      gameStep: { instruction: 'When are lazy propagation tags pushed down to child nodes?', type: 'choose-option', targets: ['2'], options: [{ id: 'visit', label: 'Only when a future query/update descends through the node' }, { id: 'never', label: 'Never' }], correctOptionId: 'visit', hint: 'Lazy means defer work until strictly required.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #113 Sparse Table (RMQ)
const sparseTable = buildEngine(
  { catalogNumber: 113, id: 'sparse-table-rmq', name: 'Sparse Table (Range Minimum Query)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(n log n)', visualType: 'matrix', gameModeTitle: 'Overlap RMQ', tags: ['idempotent', 'o1-query', 'rmq'], summary: 'Answers immutable Range Minimum Queries in O(1) by overlapping two precomputed power-of-2 intervals st[k][l] and st[k][r - 2^k + 1].', pseudocode: ['st[k][i] ← min(st[k-1][i], st[k-1][i + 2^(k-1)])', 'query(l, r): k ← floor(log2(r-l+1)); min(st[k][l], st[k][r-2^k+1])'] },
  makeCodeMap(['def rmq(l, r):', '    k = (r - l + 1).bit_length() - 1', '    return min(st[k][l], st[k][r - (1 << k) + 1])'], ['// O(1) idempotent RMQ via two overlapping 2^k intervals'], ['// Sparse Table RMQ'], ['// Sparse Table RMQ'], ['// Sparse Table RMQ']),
  'array', { array: [7, 2, 5, 1, 6, 4] },
  () => {
    const rec = createTraceRecorder('matrix', makeCodeMap(['def rmq(l, r):', '    k = floor(log2(r - l + 1))', '    return min(st[k][l], st[k][r - 2^k + 1])'], ['fn rmq() {}'], ['int rmq() {}'], ['int Rmq() {}'], ['int rmq() {}']));
    rec.push({
      matrixState: { rowHeaders: ['k=0 (len 1)', 'k=1 (len 2)', 'k=2 (len 4)'], colHeaders: ['0', '1', '2', '3', '4', '5'], cells: [[7, 2, 5, 1, 6, 4], [2, 2, 1, 1, 4, null], [1, 1, 1, null, null, null]] },
      highlights: [{ id: '2,0', role: 'sorted' }, { id: '2,1', role: 'active' }], line: 3, variables: { query: 'RMQ(0, 4)', k: 2, ans: 1 }, narration: 'min(st[2][0]=1, st[2][1]=1) = 1 answered in strict O(1)!',
      gameStep: { instruction: 'Why does Sparse Table achieve O(1) for min/max/gcd but NOT for sum?', type: 'choose-option', targets: [], options: [{ id: 'idem', label: 'min/max/gcd are idempotent (overlap is safe)' }, { id: 'neg', label: 'Sum allows negatives' }], correctOptionId: 'idem', hint: 'Overlapping elements get counted twice in sum, which breaks sum.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #114 Disjoint Set Union (DSU)
const dsu = buildEngine(
  { catalogNumber: 114, id: 'disjoint-set-union', name: 'Disjoint Set Union (Union by Rank & Path Compression)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(α(n))', average: 'O(α(n))', worst: 'O(α(n))' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Component Merger', tags: ['union-find', 'kruskal', 'ackermann'], summary: 'Tracks dynamic connected components in near-constant O(α(n)) time by attaching shorter trees under taller roots and flattening find paths.', pseudocode: ['find(x): if parent[x] != x: parent[x] ← find(parent[x]); return parent[x]', 'union(a, b): attach smaller-rank root under larger-rank root'] },
  makeCodeMap(['def find(x):', '    if parent[x] != x: parent[x] = find(parent[x])', '    return parent[x]', 'def union(a, b):', '    ra, rb = find(a), find(b)', '    if rank[ra] < rank[rb]: ra, rb = rb, ra', '    parent[rb] = ra'], ['// Path compression + union by rank => O(alpha(n))'], ['// Union-Find'], ['// Union-Find'], ['// Union-Find']),
  'graph', { array: [0, 1, 2, 3] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def find(x):', '    if p[x] != x: p[x] = find(p[x])', '    return p[x]'], ['fn find() {}'], ['int find() {}'], ['int Find() {}'], ['int find() {}']));
    const lay = buildNaryTreeLayout([
      { id: '0', label: '0', badge: 'ROOT', children: [{ id: '1', selected: true }, { id: '2', selected: true }, { id: '3', active: true }] },
      { id: '1', label: '1', children: [] }, { id: '2', label: '2', children: [] }, { id: '3', label: '3', children: [] },
    ], '0');
    rec.push({
      graphState: lay, highlights: [{ id: '0', role: 'sorted' }, { id: '3', role: 'active' }], line: 2, variables: { compressed: '3 → 0 directly', amortized: 'O(α(n)) ≈ O(1)' }, narration: 'Path compression re-wired node 3 directly to root 0!',
      gameStep: { instruction: 'Together, Path Compression + Union by Rank give amortized complexity:', type: 'choose-option', targets: ['0'], options: [{ id: 'alpha', label: 'O(α(n)) inverse Ackermann' }, { id: 'on', label: 'O(n)' }], correctOptionId: 'alpha', hint: 'α(n) <= 4 for all practical sizes up to atoms in the universe.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #115 Mo's Algorithm
const mosAlgo = buildEngine(
  { catalogNumber: 115, id: 'mos-algorithm', name: "Mo's Algorithm (Offline Range Queries)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O((n+q)√n)', average: 'O((n+q)√n)', worst: 'O((n+q)√n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Sqrt Query Sorter', tags: ['offline', 'sqrt-decomposition', 'queries'], summary: 'Reorders offline range queries by (⌊l / √n⌋, r) so a sliding pointer pair [currL..currR] moves only O((n+q)√n) total steps.', pseudocode: ['sort queries by (l // sqrt(n), r)', 'slide [currL, currR] to each query with add()/remove()'] },
  makeCodeMap(['queries.sort(key=lambda q: (q.l // BLOCK, q.r))', 'for ql, qr in queries:', '    while currR < qr: currR += 1; add(arr[currR])', '    while currL > ql: currL -= 1; add(arr[currL])'], ['// Offline sqrt decomposition sorts queries by (l / sqrt(n), r)'], ['// Mo algorithm'], ['// Mo algorithm'], ['// Mo algorithm']),
  'array', { array: [1, 2, 1, 3, 2, 4, 1, 2] },
  () => {
    const arr = [1, 2, 1, 3, 2, 4, 1, 2];
    const rec = createTraceRecorder('array', makeCodeMap(['queries.sort(by=(l//B, r))', 'slide [currL..currR] adding/removing elements'], ['fn mo() {}'], ['void mo() {}'], ['void Mo() {}'], ['void mo() {}']));
    rec.push({
      arrayState: arr, activePointers: { L: 1, R: 4 }, highlights: [1, 2, 3, 4].map((id) => ({ id, role: 'active' })), line: 2, variables: { block: '√n', sortedQueries: '(0,3), (1,4), (2,7)' }, narration: 'Sorted queries by √n bucket minimize total pointer movement!',
      gameStep: { instruction: "Mo's Algorithm requires all queries to be known in advance. That makes it:", type: 'choose-option', targets: [], options: [{ id: 'off', label: 'Offline' }, { id: 'on', label: 'Online' }], correctOptionId: 'off', hint: 'It sorts all queries before answering any of them.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #116 Heavy-Light Decomposition
const hld = buildEngine(
  { catalogNumber: 116, id: 'heavy-light-decomposition', name: 'Heavy-Light Decomposition (HLD)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log² n)', average: 'O(log² n)', worst: 'O(log² n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Chain Decomposer', tags: ['tree-paths', 'segment-tree', 'heavy-edge'], summary: 'Splits a tree into heavy and light chains so any root-to-node path crosses at most O(log n) light edges—enabling path queries in O(log² n) with a Segment Tree.', pseudocode: ['heavy child ← child with largest subtree size', 'flatten chains into contiguous Segment Tree array', 'jump across chain heads until u & v share chain'] },
  makeCodeMap(['# Each node picks its largest-subtree child as HEAVY', '# Any path crosses at most O(log n) light edges'], ['// HLD decomposes trees into contiguous Segment Tree chains'], ['// Heavy-Light Decomposition'], ['// Heavy-Light Decomposition'], ['// Heavy-Light Decomposition']),
  'tree', { array: [1, 2, 3, 4, 5] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['# Heavy-Light Decomposition', 'heavy edge → largest subtree child', 'at most O(log n) light edges per path'], ['fn hld() {}'], ['void hld() {}'], ['void Hld() {}'], ['void hld() {}']));
    const lay = buildNaryTreeLayout([
      { id: '1', label: '1', badge: 'sz:6', children: [{ id: '2', edgeLabel: 'HEAVY', selected: true }, { id: '3', edgeLabel: 'light' }] },
      { id: '2', label: '2', badge: 'sz:4', children: [{ id: '4', edgeLabel: 'HEAVY', selected: true }, { id: '5', edgeLabel: 'light' }] },
      { id: '3', label: '3', badge: 'sz:1', children: [] },
      { id: '4', label: '4', badge: 'sz:2', children: [{ id: '6', edgeLabel: 'HEAVY', selected: true }] },
      { id: '5', label: '5', badge: 'sz:1', children: [] },
      { id: '6', label: '6', badge: 'sz:1', children: [] },
    ], '1');
    rec.push({
      graphState: lay, highlights: ['1', '2', '4', '6'].map((id) => ({ id, role: 'sorted' })), line: 2, variables: { heavyChain: '1 → 2 → 4 → 6', maxLightEdges: '⌊log₂ n⌋' }, narration: 'Green chain (1→2→4→6) sits contiguously inside one Segment Tree!',
      gameStep: { instruction: 'Moving across a light edge in HLD at least _____ the subtree size:', type: 'choose-option', targets: ['3'], options: [{ id: 'dbl', label: 'Doubles (so <= log₂ n crossings)' }, { id: 'add', label: 'Adds +1' }], correctOptionId: 'dbl', hint: 'A light child has size <= parent_size / 2.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

export const CAT08_HEAPS_RANGE_ENGINES: AlgorithmEngine[] = [
  binaryMinHeap, binaryMaxHeap, floydsHeapify, daryHeap, binomialHeap, fibHeap, pairingHeap,
  stdTrie, radixTrie, fenwickTree, segTree, segLazy, sparseTable, dsu, mosAlgo, hld,
];
