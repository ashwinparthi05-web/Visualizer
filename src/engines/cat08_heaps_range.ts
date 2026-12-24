import { AlgorithmEngine } from '../types/trace';
import { GRAPH_PRESETS } from './cat09_graph_traversal';
import {
  NaryTreeNodeInput,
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
  'heap', { array: [40, 29, 22, 18, 12, 5, 31] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [40, 29, 22, 18, 12, 5, 31], 4, 8);
    const d = 3;
    const h: number[] = [];
    const rec = createTraceRecorder('graph', makeCodeMap(['# d=3 ternary heap', 'parent = (i - 1) // d', 'children = d*i + 1 .. d*i + d'], ['fn dary() {}'], ['void dary() {}'], ['void Dary() {}'], ['void dary() {}']));
    const buildLay = (arr: number[]) => {
      const list: NaryTreeNodeInput[] = arr.map((v, i) => {
        const ch: NaryTreeNodeInput['children'] = [];
        for (let c = 1; c <= d; c++) {
          const ci = d * i + c;
          if (ci < arr.length) ch.push({ id: `n${ci}`, edgeLabel: `c${c}` });
        }
        return { id: `n${i}`, label: String(v), badge: `[${i}]`, children: ch };
      });
      return buildNaryTreeLayout(list, 'n0');
    };
    for (let idx = 0; idx < vals.length; idx++) {
      h.push(vals[idx]);
      let i = h.length - 1;
      let swaps = 0;
      while (i > 0) {
        const p = Math.floor((i - 1) / d);
        if (h[i] < h[p]) { [h[i], h[p]] = [h[p], h[i]]; i = p; swaps++; }
        else break;
      }
      rec.push({
        graphState: buildLay(h), highlights: [{ id: `n${i}`, role: swaps > 0 ? 'swap' : 'sorted' }, { id: 'n0', role: 'active' }],
        line: 2, swp: swaps, variables: { d, inserted: vals[idx], siftUpSwaps: swaps, rootMin: h[0] },
        narration: `Inserted ${vals[idx]} into ternary heap (d=3)${swaps ? `; sifted up ${swaps} level(s)!` : '.'}`,
        gameStep: idx === vals.length - 1 ? { instruction: 'Parent index of node [i] in a 0-indexed d-ary heap is:', type: 'choose-option', targets: ['n0'], options: [{ id: 'd', label: 'floor((i - 1) / d)' }, { id: '2', label: 'i * d' }], correctOptionId: 'd', hint: 'Generalizes (i - 1) / 2 to branching factor d.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #105 Binomial Heap
const binomialHeap = buildEngine(
  { catalogNumber: 105, id: 'binomial-heap', name: 'Binomial Heap', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Binary Carry Merger', tags: ['mergeable', 'binomial-trees', 'amortized'], summary: 'Collection of heap-ordered binomial trees B_k mirroring the binary digits of n so merging two heaps behaves like binary addition in O(log n).', pseudocode: ['merge root lists sorted by tree degree', 'link equal-degree trees (B_k + B_k → B_{k+1})'] },
  makeCodeMap(['# Merge works like binary addition:', '# B_k + B_k -> B_{k+1} (smaller root stays on top)'], ['// Binomial heap supports O(log n) worst-case merge'], ['// Binomial heap'], ['// Binomial heap'], ['// Binomial heap']),
  'heap', { array: [19, 11, 27, 4, 15] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [19, 11, 27, 4, 15], 3, 6);
    interface BinTree { id: string; key: number; deg: number; children: BinTree[] }
    let seq = 0;
    const link = (a: BinTree, b: BinTree): BinTree => {
      if (a.key <= b.key) { a.children.unshift(b); a.deg++; return a; }
      b.children.unshift(a); b.deg++; return b;
    };
    let forest: BinTree[] = [];
    const toLay = (trees: BinTree[]) => {
      const list: NaryTreeNodeInput[] = [{ id: 'head', label: 'ROOTS', badge: `n=${trees.reduce((s, t) => s + (1 << t.deg), 0)}`, children: trees.map((t) => ({ id: t.id, edgeLabel: `B${t.deg}` })) }];
      const walk = (t: BinTree) => {
        list.push({ id: t.id, label: String(t.key), badge: `d=${t.deg}`, children: t.children.map((c) => ({ id: c.id })) });
        t.children.forEach(walk);
      };
      trees.forEach(walk);
      return buildNaryTreeLayout(list, 'head');
    };
    const rec = createTraceRecorder('graph', makeCodeMap(['# Binomial trees B0, B1, B2', 'merge(H1, H2): link equal degrees like binary carry'], ['fn merge() {}'], ['void merge() {}'], ['void Merge() {}'], ['void merge() {}']));
    for (let i = 0; i < vals.length; i++) {
      let cur: BinTree = { id: `bt${seq++}`, key: vals[i], deg: 0, children: [] };
      let merges = 0;
      while (true) {
        const same = forest.findIndex((t) => t.deg === cur.deg);
        if (same === -1) break;
        const other = forest.splice(same, 1)[0];
        cur = link(cur, other);
        merges++;
      }
      forest.push(cur);
      forest.sort((a, b) => a.deg - b.deg);
      const count = forest.reduce((s, t) => s + (1 << t.deg), 0);
      rec.push({
        graphState: toLay(forest), highlights: [{ id: cur.id, role: merges > 0 ? 'swap' : 'sorted' }],
        line: 2, swp: merges, variables: { inserted: vals[i], binary: `${count.toString(2)}₂`, trees: forest.map((t) => `B${t.deg}`).join(' + '), carryMerges: merges },
        narration: `Inserted ${vals[i]} as B₀ → ${merges ? `linked ${merges} equal-degree pair(s) like binary carry!` : 'no carry needed.'} Trees: ${forest.map((t) => `B${t.deg}`).join(' + ')}.`,
        gameStep: i === vals.length - 1 ? { instruction: 'How many nodes does binomial tree B_k contain?', type: 'choose-option', targets: [], options: [{ id: 'pow2', label: '2^k nodes' }, { id: 'k2', label: 'k² nodes' }], correctOptionId: 'pow2', hint: 'Linking two B_{k-1} trees doubles the node count.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #106 Fibonacci Heap
const fibHeap = buildEngine(
  { catalogNumber: 106, id: 'fibonacci-heap', name: 'Fibonacci Heap', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(1)', average: 'O(1) amort.', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Lazy Consolidator', tags: ['o1-decrease-key', 'amortized', 'dijkstra'], summary: 'Defers tree consolidation until extractMin, achieving O(1) amortized insert, merge, and decreaseKey (via cascading cuts).', pseudocode: ['insert / merge / decreaseKey: lazy O(1) root-list splice', 'extractMin: consolidate equal-degree roots'] },
  makeCodeMap(['# Amortized costs: insert O(1), merge O(1),', '# decreaseKey O(1), extractMin O(log n)'], ['// Lazy root list + cascading cuts'], ['// Fibonacci Heap'], ['// Fibonacci Heap'], ['// Fibonacci Heap']),
  'heap', { array: [18, 24, 3, 39, 12] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [18, 24, 3, 39, 12], 3, 6);
    const rec = createTraceRecorder('graph', makeCodeMap(['# Fibonacci Heap lazy operations', 'decreaseKey cuts subtree into root list in O(1)'], ['fn fib_heap() {}'], ['void fibHeap() {}'], ['void FibHeap() {}'], ['void fibHeap() {}']));
    const roots: Array<{ id: string; key: number; children: Array<{ id: string; key: number }> }> = [];
    for (let i = 0; i < vals.length; i++) {
      roots.push({ id: `f${i}`, key: vals[i], children: [] });
      const minNode = [...roots].sort((a, b) => a.key - b.key)[0];
      const lay = buildNaryTreeLayout([
        { id: 'list', label: 'ROOT LIST', badge: `min=${minNode.key}`, children: roots.map((r) => ({ id: r.id, selected: r.id === minNode.id })) },
        ...roots.map((r) => ({ id: r.id, label: String(r.key), badge: r.id === minNode.id ? 'MIN' : undefined, children: r.children.map((c) => ({ id: c.id })) })),
      ], 'list');
      rec.push({
        graphState: lay, highlights: [{ id: minNode.id, role: 'sorted' }, { id: `f${i}`, role: 'active' }],
        line: 1, ops: 1, variables: { inserted: vals[i], min: minNode.key, rootCount: roots.length, insertCost: 'O(1)' },
        narration: `Lazy insert(${vals[i]}): spliced directly into root list in O(1). min = ${minNode.key}.`,
      });
    }
    // Extract min & consolidate
    roots.sort((a, b) => a.key - b.key);
    const popped = roots.shift()!;
    if (roots.length >= 2) {
      const a = roots[0], b = roots[1];
      if (a.key <= b.key) { a.children.push({ id: b.id, key: b.key }); roots.splice(1, 1); }
      else { b.children.push({ id: a.id, key: a.key }); roots.splice(0, 1); }
    }
    const newMin = roots.sort((a, b) => a.key - b.key)[0];
    const consList: NaryTreeNodeInput[] = [
      { id: 'list', label: 'ROOT LIST', badge: `min=${newMin?.key ?? '—'}`, children: roots.map((r) => ({ id: r.id, selected: r.id === newMin?.id })) },
    ];
    roots.forEach((r) => {
      consList.push({ id: r.id, label: String(r.key), badge: r.id === newMin?.id ? 'MIN' : undefined, children: r.children.map((c) => ({ id: c.id })) });
      r.children.forEach((c) => consList.push({ id: c.id, label: String(c.key), badge: 'MARK', children: [] }));
    });
    rec.push({
      graphState: buildNaryTreeLayout(consList, 'list'), highlights: newMin ? [{ id: newMin.id, role: 'sorted' }] : [],
      line: 2, swp: 1, variables: { extractedMin: popped.key, newMin: newMin?.key ?? '—', decreaseKey: 'O(1) amort.', extractMin: 'O(log n) amort.' },
      narration: `extractMin() popped ${popped.key} and consolidated equal-degree roots!`,
      gameStep: { instruction: 'What amortized time does Fibonacci Heap achieve for decreaseKey?', type: 'choose-option', targets: newMin ? [newMin.id] : [], options: [{ id: 'o1', label: 'O(1) amortized' }, { id: 'log', label: 'O(log n)' }], correctOptionId: 'o1', hint: 'Lazy cuts make Dijkstra run in O(E + V log V) theoretically.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #107 Pairing Heap
const pairingHeap = buildEngine(
  { catalogNumber: 107, id: 'pairing-heap', name: 'Pairing Heap', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(1) amort.', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Two-Pass Meld', tags: ['self-adjusting', 'practical', 'meld'], summary: 'Simple, fast-in-practice self-adjusting heap: extractMin merges orphaned children in two passes (left-to-right pairs, then right-to-left).', pseudocode: ['meld(h1, h2): attach larger root as leftmost child of smaller', 'deleteMin: two-pass pair-merging of root children'] },
  makeCodeMap(['def meld(a, b):', '    if a.val < b.val: a.children.append(b); return a', '    b.children.append(a); return b'], ['// Two-pass pairing merge beats Fibonacci heaps in practice'], ['// Pairing heap'], ['// Pairing heap'], ['// Pairing heap']),
  'heap', { array: [4, 12, 9, 25, 16] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [4, 12, 9, 25, 16], 3, 7);
    interface PNode { id: string; key: number; children: PNode[] }
    let seq = 0;
    const meld = (a: PNode | undefined, b: PNode): PNode => {
      if (!a) return b;
      if (a.key <= b.key) { a.children.unshift(b); return a; }
      b.children.unshift(a); return b;
    };
    const toLay = (r: PNode) => {
      const list: NaryTreeNodeInput[] = [];
      const walk = (n: PNode) => {
        list.push({ id: n.id, label: String(n.key), children: n.children.map((c) => ({ id: c.id })) });
        n.children.forEach(walk);
      };
      walk(r);
      return buildNaryTreeLayout(list, r.id);
    };
    const rec = createTraceRecorder('graph', makeCodeMap(['def pair_merge(children):', '    pass 1: merge (c0,c1), (c2,c3)...', '    pass 2: fold right-to-left'], ['fn pair_merge() {}'], ['void pairMerge() {}'], ['void PairMerge() {}'], ['void pairMerge() {}']));
    let root: PNode | undefined;
    for (const v of vals) {
      root = meld(root, { id: `p${seq++}`, key: v, children: [] });
      rec.push({ graphState: toLay(root), highlights: [{ id: root.id, role: 'sorted' }], line: 1, swp: 1, variables: { melded: v, rootMin: root.key, meldCost: 'O(1)' }, narration: `O(1) meld(${v}) → new root min = ${root.key}.` });
    }
    const popped = root!.key;
    const kids = [...root!.children];
    if (kids.length >= 2) {
      const pass1: PNode[] = [];
      for (let i = 0; i < kids.length; i += 2) pass1.push(i + 1 < kids.length ? meld(kids[i], kids[i + 1]) : kids[i]);
      let acc = pass1[pass1.length - 1];
      for (let i = pass1.length - 2; i >= 0; i--) acc = meld(acc, pass1[i]);
      root = acc;
    } else if (kids.length === 1) {
      root = kids[0];
    }
    rec.push({
      graphState: toLay(root!), highlights: [{ id: root!.id, role: 'active' }], line: 3, swp: 2,
      variables: { deletedMin: popped, newRoot: root!.key }, narration: `deleteMin(${popped}): two-pass pairing merged children → new root = ${root!.key}!`,
      gameStep: { instruction: 'On deleteMin(), how does a Pairing Heap combine the root’s children?', type: 'choose-option', targets: [root!.id], options: [{ id: '2pass', label: 'Two-pass pairwise meld' }, { id: 'sort', label: 'Quick Sort children' }], correctOptionId: '2pass', hint: 'Left-to-right pairing, then right-to-left accumulation.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #108 Standard Trie
const stdTrie = buildEngine(
  { catalogNumber: 108, id: 'standard-trie', name: 'Standard Trie (Prefix Tree)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(L)', average: 'O(L)', worst: 'O(L)' }, spaceComplexity: 'O(Σ·N)', visualType: 'trie', gameModeTitle: 'Autocomplete Engine', tags: ['prefix-tree', 'strings', 'dictionary'], summary: 'Indexes words character-by-character so insert, search, and prefix autocomplete all run in O(word length) regardless of dictionary size.', pseudocode: ['curr ← root', 'for ch in word: follow/create child[ch]', 'curr.isEnd ← true'] },
  makeCodeMap(['def insert(word):', '    node = root', '    for ch in word:', '        node = node.children.setdefault(ch, TrieNode())', '    node.is_end = True'], ['// Trie lookup depends only on query length L'], ['// Standard Trie'], ['// Standard Trie'], ['// Standard Trie']),
  'string-match', { text: 'CAT', pattern: 'CAR' },
  (input) => {
    const w1 = (input.text ?? 'CAT').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'CAT';
    const w2 = (input.pattern ?? 'CAR').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'CAR';
    const words = Array.from(new Set([w1, w2, 'DO'])).slice(0, 3);
    interface TrieNode { id: string; ch: string; end: boolean; next: Map<string, TrieNode> }
    const root: TrieNode = { id: 'rt', ch: 'root', end: false, next: new Map() };
    const toLay = (r: TrieNode, activeId?: string) => {
      const list: NaryTreeNodeInput[] = [];
      const walk = (n: TrieNode) => {
        list.push({
          id: n.id, label: n.ch, badge: n.end ? 'END' : undefined,
          children: Array.from(n.next.entries()).map(([k, ch]) => ({ id: ch.id, edgeLabel: k, selected: ch.id === activeId })),
        });
        n.next.forEach(walk);
      };
      walk(r);
      return buildNaryTreeLayout(list, 'rt');
    };
    const rec = createTraceRecorder('trie', makeCodeMap(['def insert(word):', '    for ch in word:', '        node = node.children.setdefault(ch, Node())', '    node.is_end = True'], ['fn insert() {}'], ['void insert() {}'], ['void Insert() {}'], ['void insert() {}']));
    for (let wi = 0; wi < words.length; wi++) {
      const word = words[wi];
      let cur = root;
      for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        if (!cur.next.has(ch)) cur.next.set(ch, { id: `${cur.id}_${ch}`, ch, end: false, next: new Map() });
        cur = cur.next.get(ch)!;
        if (i === word.length - 1) cur.end = true;
        rec.push({
          graphState: toLay(root, cur.id), highlights: [{ id: cur.id, role: cur.end ? 'sorted' : 'active' }],
          line: i === word.length - 1 ? 4 : 3, swp: 1, variables: { inserting: word, char: ch, depth: i + 1, words: words.join(', ') },
          narration: i === word.length - 1 ? `Marked END of word "${word}" at depth ${word.length}.` : `Insert "${word}": traversed edge '${ch}'.`,
          gameStep: wi === words.length - 1 && i === word.length - 1 ? { instruction: 'Lookup time for a word of length L inside a Trie storing 1,000,000 words is:', type: 'choose-option', targets: [cur.id], options: [{ id: 'ol', label: 'O(L)' }, { id: 'on', label: 'O(1,000,000)' }], correctOptionId: 'ol', hint: 'Steps depend solely on the word length L.', xpReward: 25 } : undefined,
        });
      }
    }
    return rec.getFrames();
  }
);

// #109 Compressed Trie (Radix / Patricia Tree)
const radixTrie = buildEngine(
  { catalogNumber: 109, id: 'compressed-trie', name: 'Compressed Trie (Radix / Patricia Tree)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(L)', average: 'O(L)', worst: 'O(L)' }, spaceComplexity: 'O(N)', visualType: 'trie', gameModeTitle: 'Edge Compactor', tags: ['radix-tree', 'patricia', 'router'], summary: 'Compresses chains of single-child Trie nodes into multi-character edge labels, slashing memory usage in HTTP routers and IP lookup tables.', pseudocode: ['collapse every node with outdegree 1 into parent edge label'] },
  makeCodeMap(['# Collapse single-child chains into string edges', '# "c" -> "a" -> "r" becomes edge "ca" -> "r" | "t"'], ['// Radix tree compresses unary paths'], ['// Radix / Patricia tree'], ['// Radix tree'], ['// Radix tree']),
  'string-match', { text: 'CARD', pattern: 'CART' },
  (input) => {
    const w1 = (input.text ?? 'CARD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'CARD';
    const w2 = (input.pattern ?? 'CART').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'CART';
    let lcp = 0; while (lcp < w1.length && lcp < w2.length && w1[lcp] === w2[lcp]) lcp++;
    const prefix = w1.slice(0, lcp) || w1[0];
    const s1 = w1.slice(lcp) || '$';
    const s2 = w2.slice(lcp) || '$';
    const rec = createTraceRecorder('trie', makeCodeMap(['# Radix Tree compression', 'merge unary chains into multi-char edges'], ['fn radix() {}'], ['void radix() {}'], ['void Radix() {}'], ['void radix() {}']));
    // Frame 1: Uncompressed trie showing unary chain
    const rawNodes: NaryTreeNodeInput[] = [{ id: 'rt', label: 'root', children: [{ id: 'p0', edgeLabel: prefix[0] }] }];
    for (let i = 0; i < prefix.length; i++) {
      const next = i < prefix.length - 1 ? [{ id: `p${i + 1}`, edgeLabel: prefix[i + 1] }] : [{ id: 'a', edgeLabel: s1[0] }, { id: 'b', edgeLabel: s2[0] }];
      rawNodes.push({ id: `p${i}`, label: prefix[i], children: next });
    }
    rawNodes.push({ id: 'a', label: s1, badge: 'END', children: [] }, { id: 'b', label: s2, badge: 'END', children: [] });
    rec.push({ graphState: buildNaryTreeLayout(rawNodes, 'rt'), highlights: [{ id: 'p0', role: 'compare' }], line: 1, variables: { words: `${w1}, ${w2}`, sharedPrefix: prefix }, narration: `Standard Trie stores unary chain "${prefix.split('').join('→')}" as ${prefix.length} separate nodes.` });
    // Frame 2: Highlight chain to collapse
    rec.push({ graphState: buildNaryTreeLayout(rawNodes, 'rt'), highlights: Array.from({ length: prefix.length }, (_, i) => ({ id: `p${i}`, role: 'swap' as const })), line: 2, variables: { compressing: `"${prefix}"`, savedNodes: Math.max(0, prefix.length - 1) }, narration: `Merging ${prefix.length} single-child node(s) into one Radix edge "${prefix}"!` });
    // Frame 3: Compressed radix tree
    const compLay = buildNaryTreeLayout([
      { id: 'rt', label: 'root', children: [{ id: 'pre', edgeLabel: prefix, selected: true }] },
      { id: 'pre', label: prefix, children: [{ id: 'a', edgeLabel: s1, selected: true }, { id: 'b', edgeLabel: s2, active: true }] },
      { id: 'a', label: w1, badge: 'END', children: [] },
      { id: 'b', label: w2, badge: 'END', children: [] },
    ], 'rt');
    rec.push({ graphState: compLay, highlights: [{ id: 'pre', role: 'sorted' }], line: 2, swp: 1, variables: { edgeLabel: `"${prefix}"`, savedNodes: Math.max(0, prefix.length - 1) }, narration: `Compressed "${w1}" & "${w2}" around shared prefix edge "${prefix}"!` });
    rec.push({
      graphState: compLay, highlights: [{ id: 'a', role: 'sorted' }, { id: 'b', role: 'sorted' }], line: 2, variables: { nodesAfter: 4, lookupTime: 'O(L)' }, narration: 'Every internal node now branches cleanly — zero wasted unary hops.',
      gameStep: { instruction: 'What problem does a Compressed Trie (Radix Tree) solve compared to a standard Trie?', type: 'choose-option', targets: ['pre'], options: [{ id: 'mem', label: 'Saves memory by merging single-child chains' }, { id: 'sort', label: 'Allows negative keys' }], correctOptionId: 'mem', hint: 'Every internal node branches to >= 2 children.', xpReward: 30 },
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
  fenwickCode, 'array', { array: [3, 2, 5, 1, 6, 4, 2, 7] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [3, 2, 5, 1, 6, 4, 2, 7], 4, 8);
    const n = arr.length;
    const bit = new Array(n + 1).fill(0);
    const rec = createTraceRecorder('bit-math', fenwickCode);
    for (let idx = 1; idx <= n; idx++) {
      let i = idx;
      const touched: number[] = [];
      while (i <= n) { bit[i] += arr[idx - 1]; touched.push(i); i += i & -i; }
      rec.push({
        arrayState: bit, highlights: touched.map((id) => ({ id, role: id === idx ? 'sorted' : 'active' })), line: 2, ops: touched.length,
        variables: { formula: `add(${idx}, +${arr[idx - 1]}) → update BIT[${touched.join(', ')}] (i += i & -i)` },
        narration: `Added A[${idx - 1}]=${arr[idx - 1]} to BIT slots [${touched.join(', ')}].`,
      });
    }
    let sum = 0;
    const qIdx = Math.min(n, 7);
    for (let i = qIdx; i > 0; i -= i & -i) {
      sum += bit[i];
      rec.push({
        arrayState: bit, highlights: [{ id: i, role: 'pivot' }], line: 5, cmp: 1,
        variables: { formula: `sum(${qIdx}): +BIT[${i}](${bit[i]}) → total=${sum}, jump -${i & -i}` },
        narration: `prefix_sum(${qIdx}): accumulate BIT[${i}]=${bit[i]} (total=${sum}), jump by LSB = ${i & -i}.`,
        gameStep: i === qIdx ? { instruction: 'Which bit trick computes the jump stride in a Fenwick Tree?', type: 'choose-option', targets: [i], options: [{ id: 'lsb', label: 'i & -i (lowest set bit)' }, { id: 'xor', label: 'i ^ 1' }], correctOptionId: 'lsb', hint: 'Two’s complement isolates the rightmost 1-bit.', xpReward: 35 } : undefined,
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
  (input) => {
    const raw = sanitizeNumberArray(input.array, [2, 5, 1, 4], 4, 4);
    const a = raw.slice(0, 4);
    const s01 = a[0] + a[1], s23 = a[2] + a[3], sAll = s01 + s23;
    const makeLay = (v: number[]) => buildNaryTreeLayout([
      { id: '1', label: `sum:${v[6]}`, badge: '[0..3]', children: [{ id: '2', selected: true }, { id: '3' }] },
      { id: '2', label: `sum:${v[4]}`, badge: '[0..1]', children: [{ id: '4' }, { id: '5' }] },
      { id: '3', label: `sum:${v[5]}`, badge: '[2..3]', children: [{ id: '6', active: true }, { id: '7' }] },
      { id: '4', label: String(v[0]), badge: '[0]', children: [] }, { id: '5', label: String(v[1]), badge: '[1]', children: [] },
      { id: '6', label: String(v[2]), badge: '[2]', children: [] }, { id: '7', label: String(v[3]), badge: '[3]', children: [] },
    ], '1');
    const rec = createTraceRecorder('graph', makeCodeMap(['def query(idx, ql, qr):', '    if covered: return seg[idx]', '    recurse left & right halves'], ['fn query() {}'], ['int query() {}'], ['int Query() {}'], ['int query() {}']));
    rec.push({ graphState: makeLay([a[0], a[1], a[2], a[3], 0, 0, 0]), highlights: ['4', '5', '6', '7'].map((id) => ({ id, role: 'active' })), line: 1, variables: { array: `[${a.join(', ')}]`, phase: '1: Init Leaves' }, narration: `Loaded ${a.length} array elements into Segment Tree leaves.` });
    rec.push({ graphState: makeLay([a[0], a[1], a[2], a[3], s01, s23, sAll]), highlights: ['1', '2', '3'].map((id) => ({ id, role: 'compare' })), line: 3, swp: 3, variables: { 'seg[0..1]': s01, 'seg[2..3]': s23, 'seg[0..3]': sAll }, narration: `Bottom-up build: [0..1]=${s01}, [2..3]=${s23}, root=${sAll}.` });
    rec.push({
      graphState: makeLay([a[0], a[1], a[2], a[3], s01, s23, sAll]), highlights: [{ id: '2', role: 'sorted' }, { id: '6', role: 'sorted' }], line: 2, cmp: 2,
      variables: { query: 'sum[0..2]', result: `${s01} + ${a[2]} = ${s01 + a[2]}` }, narration: `Query [0..2] combines just 2 nodes: [0..1](${s01}) + [2](${a[2]}) = ${s01 + a[2]}!`,
      gameStep: { instruction: 'How many nodes are visited at most per level during a Segment Tree range query?', type: 'choose-option', targets: ['2', '6'], options: [{ id: '4', label: 'At most 4 (O(log n) total)' }, { id: 'n', label: 'All n leaves' }], correctOptionId: '4', hint: 'Only partial boundary nodes split further.', xpReward: 30 },
    });
    const newA2 = a[2] + 3;
    rec.push({ graphState: makeLay([a[0], a[1], newA2, a[3], s01, s23 + 3, sAll + 3]), highlights: ['6', '3', '1'].map((id) => ({ id, role: 'sorted' })), line: 3, swp: 3, variables: { update: `A[2] += 3 (${a[2]}→${newA2})`, newRoot: sAll + 3 }, narration: `Point update A[2] += 3 updated only 3 ancestors along root path!` });
    return rec.getFrames();
  }
);

// #112 Segment Tree Lazy Propagation
const segLazy = buildEngine(
  { catalogNumber: 112, id: 'segment-tree-lazy', name: 'Segment Tree with Lazy Propagation', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(4n)', visualType: 'graph', gameModeTitle: 'Deferred Updater', tags: ['lazy-tag', 'range-update', 'segment-tree'], summary: 'Caches pending range updates inside a lazy[] tag array and pushes them down to children only when actually visited—yielding O(log n) range updates.', pseudocode: ['if node fully covered: apply update & store lazy[node]', 'before descending: push lazy[node] to children'] },
  makeCodeMap(['def push(idx, l, r):', '    if lazy[idx]:', '        seg[2*idx] += lazy[idx]; lazy[2*idx] += lazy[idx]', '        lazy[idx] = 0'], ['// Push pending lazy tags only when descending'], ['// Lazy Segment Tree'], ['// Lazy Segment Tree'], ['// Lazy Segment Tree']),
  'array', { array: [2, 5, 1, 4] },
  (input) => {
    const a = sanitizeNumberArray(input.array, [2, 5, 1, 4], 4, 4).slice(0, 4);
    const s01 = a[0] + a[1], s23 = a[2] + a[3], sAll = s01 + s23;
    const makeLay = (l0: number, l1: number, l01: number, lz: number, lz0: number, lz1: number) => buildNaryTreeLayout([
      { id: '1', label: `sum:${l01 + s23}`, badge: 'lazy:0', children: [{ id: '2', selected: true }, { id: '3' }] },
      { id: '2', label: `sum:${l01}`, badge: `lazy:${lz ? '+' + lz : '0'}`, children: [{ id: '4' }, { id: '5' }] },
      { id: '3', label: `sum:${s23}`, badge: 'lazy:0', children: [] },
      { id: '4', label: String(l0), badge: lz0 ? `lazy:+${lz0}` : '[0]', children: [] },
      { id: '5', label: String(l1), badge: lz1 ? `lazy:+${lz1}` : '[1]', children: [] },
    ], '1');
    const rec = createTraceRecorder('graph', makeCodeMap(['def range_add(ql, qr, val):', '    if fully covered: tag lazy[idx] += val', '    push lazy down only when needed'], ['fn range_add() {}'], ['void rangeAdd() {}'], ['void RangeAdd() {}'], ['void rangeAdd() {}']));
    rec.push({ graphState: makeLay(a[0], a[1], s01, 0, 0, 0), line: 1, variables: { array: `[${a.join(', ')}]`, phase: 'Initial' }, narration: `Built Segment Tree with root sum = ${sAll}.` });
    rec.push({
      graphState: makeLay(a[0], a[1], s01 + 10, 5, 0, 0), highlights: [{ id: '2', role: 'compare' }], line: 2, swp: 1,
      variables: { update: 'range_add([0..1], +5)', deferred: 'lazy[2] = +5' },
      narration: `Stopped early at [0..1] (sum→${s01 + 10}) and cached lazy=+5 without touching children!`,
      gameStep: { instruction: 'When are lazy propagation tags pushed down to child nodes?', type: 'choose-option', targets: ['2'], options: [{ id: 'visit', label: 'Only when a future query/update descends through the node' }, { id: 'never', label: 'Never' }], correctOptionId: 'visit', hint: 'Lazy means defer work until strictly required.', xpReward: 35 },
    });
    rec.push({ graphState: makeLay(a[0], a[1], s01 + 10, 0, 5, 5), highlights: [{ id: '4', role: 'active' }, { id: '5', role: 'active' }], line: 3, swp: 2, variables: { action: 'query([0..0]) → push lazy=+5 down!' }, narration: 'Future query descended into [0..1] → pushed lazy=+5 down to children [0] and [1].' });
    rec.push({ graphState: makeLay(a[0] + 5, a[1] + 5, s01 + 10, 0, 0, 0), highlights: [{ id: '4', role: 'sorted' }], line: 3, variables: { 'query[0..0]': a[0] + 5 }, narration: `Leaves updated: [0]=${a[0] + 5}, [1]=${a[1] + 5}. Returned ${a[0] + 5}!` });
    return rec.getFrames();
  }
);

// #113 Sparse Table (RMQ)
const sparseTable = buildEngine(
  { catalogNumber: 113, id: 'sparse-table-rmq', name: 'Sparse Table (Range Minimum Query)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(n log n)', visualType: 'matrix', gameModeTitle: 'Overlap RMQ', tags: ['idempotent', 'o1-query', 'rmq'], summary: 'Answers immutable Range Minimum Queries in O(1) by overlapping two precomputed power-of-2 intervals st[k][l] and st[k][r - 2^k + 1].', pseudocode: ['st[k][i] ← min(st[k-1][i], st[k-1][i + 2^(k-1)])', 'query(l, r): k ← floor(log2(r-l+1)); min(st[k][l], st[k][r-2^k+1])'] },
  makeCodeMap(['def rmq(l, r):', '    k = (r - l + 1).bit_length() - 1', '    return min(st[k][l], st[k][r - (1 << k) + 1])'], ['// O(1) idempotent RMQ via two overlapping 2^k intervals'], ['// Sparse Table RMQ'], ['// Sparse Table RMQ'], ['// Sparse Table RMQ']),
  'array', { array: [7, 2, 5, 1, 6, 4] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [7, 2, 5, 1, 6, 4], 4, 8);
    const n = arr.length;
    const maxK = Math.floor(Math.log2(n));
    const st: Array<Array<number | null>> = Array.from({ length: maxK + 1 }, () => new Array(n).fill(null));
    const rec = createTraceRecorder('matrix', makeCodeMap(['def rmq(l, r):', '    k = floor(log2(r - l + 1))', '    return min(st[k][l], st[k][r - 2^k + 1])'], ['fn rmq() {}'], ['int rmq() {}'], ['int Rmq() {}'], ['int rmq() {}']));
    const rH = Array.from({ length: maxK + 1 }, (_, k) => `k=${k} (len ${1 << k})`);
    const cH = Array.from({ length: n }, (_, i) => String(i));
    for (let i = 0; i < n; i++) st[0][i] = arr[i];
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: st.map((r) => [...r]) }, highlights: arr.map((_, i) => ({ id: `0,${i}`, role: 'active' })), line: 1, variables: { row: 'k=0 (base array)' }, narration: `Initialized row k=0 (intervals of length 1): [${arr.join(', ')}].` });
    for (let k = 1; k <= maxK; k++) {
      const span = 1 << (k - 1);
      for (let i = 0; i + (1 << k) <= n; i++) {
        st[k][i] = Math.min(st[k - 1][i] as number, st[k - 1][i + span] as number);
      }
      rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: st.map((r) => [...r]) }, highlights: [{ id: `${k},0`, role: 'compare' }], line: 2, ops: n, variables: { row: `k=${k} (len ${1 << k})` }, narration: `Filled row k=${k}: each cell = min of two overlapping 2^${k - 1} halves.` });
    }
    const ql = 0, qr = n - 2;
    const kq = Math.floor(Math.log2(qr - ql + 1));
    const rStart = qr - (1 << kq) + 1;
    const v1 = st[kq][ql] as number, v2 = st[kq][rStart] as number;
    const ans = Math.min(v1, v2);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: st.map((r) => [...r]) }, highlights: [{ id: `${kq},${ql}`, role: 'sorted' }, { id: `${kq},${rStart}`, role: 'active' }], line: 3, cmp: 1, variables: { query: `RMQ(${ql}, ${qr})`, k: kq, ans }, narration: `RMQ(${ql}, ${qr}) = min(st[${kq}][${ql}]=${v1}, st[${kq}][${rStart}]=${v2}) = ${ans} in O(1)!` });
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: st.map((r) => [...r]) }, highlights: [{ id: `${kq},${ql}`, role: 'sorted' }], line: 3, variables: { ans, complexity: 'O(1)' }, narration: 'Idempotent overlap answers any static min query in constant time.',
      gameStep: { instruction: 'Why does Sparse Table achieve O(1) for min/max/gcd but NOT for sum?', type: 'choose-option', targets: [], options: [{ id: 'idem', label: 'min/max/gcd are idempotent (overlap is safe)' }, { id: 'neg', label: 'Sum allows negatives' }], correctOptionId: 'idem', hint: 'Overlapping elements get counted twice in sum, which breaks sum.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #114 Disjoint Set Union (DSU)
const dsu = buildEngine(
  { catalogNumber: 114, id: 'disjoint-set-union', name: 'Disjoint Set Union (Union by Rank & Path Compression)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(α(n))', average: 'O(α(n))', worst: 'O(α(n))' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Component Merger', tags: ['union-find', 'kruskal', 'ackermann'], summary: 'Tracks dynamic connected components in near-constant O(α(n)) time by attaching shorter trees under taller roots and flattening find paths.', pseudocode: ['find(x): if parent[x] != x: parent[x] ← find(parent[x]); return parent[x]', 'union(a, b): attach smaller-rank root under larger-rank root'] },
  makeCodeMap(['def find(x):', '    if parent[x] != x: parent[x] = find(parent[x])', '    return parent[x]', 'def union(a, b):', '    ra, rb = find(a), find(b)', '    if rank[ra] < rank[rb]: ra, rb = rb, ra', '    parent[rb] = ra'], ['// Path compression + union by rank => O(alpha(n))'], ['// Union-Find'], ['// Union-Find'], ['// Union-Find']),
  'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const ids = preset.nodes.map((n) => n.id);
    const parent: Record<string, string> = {};
    const rank: Record<string, number> = {};
    ids.forEach((id) => { parent[id] = id; rank[id] = 0; });
    const find = (x: string): string => { while (parent[x] !== x) x = parent[x]; return x; };
    const buildGraph = (activeId?: string) => {
      const nodes = preset.nodes.map((n) => ({ ...n, badge: `p:${parent[n.id]}` }));
      const edges = ids.filter((id) => parent[id] !== id).map((id) => ({ from: id, to: parent[id], directed: true, selected: true, active: id === activeId }));
      return { nodes, edges };
    };
    const rec = createTraceRecorder('graph', makeCodeMap(['def find(x):', '    if p[x] != x: p[x] = find(p[x])', '    return p[x]'], ['fn find() {}'], ['int find() {}'], ['int Find() {}'], ['int find() {}']));
    rec.push({ graphState: buildGraph(), line: 1, variables: { components: ids.length }, narration: `Initialized ${ids.length} singleton disjoint sets (every node is its own parent).` });
    const sampleEdges = preset.edges.slice(0, 5);
    for (let i = 0; i < sampleEdges.length; i++) {
      const { from, to } = sampleEdges[i];
      const ra = find(from), rb = find(to);
      if (ra !== rb) {
        if (rank[ra] < rank[rb]) parent[ra] = rb;
        else { parent[rb] = ra; if (rank[ra] === rank[rb]) rank[ra]++; }
        const comps = new Set(ids.map(find)).size;
        rec.push({ graphState: buildGraph(rb), highlights: [{ id: ra, role: 'sorted' }, { id: rb, role: 'active' }], line: 2, swp: 1, variables: { union: `(${from}, ${to})`, components: comps }, narration: `union(${from}, ${to}): merged component roots ${ra} & ${rb} by rank!` });
      } else {
        rec.push({ graphState: buildGraph(from), highlights: [{ id: from, role: 'compare' }, { id: to, role: 'compare' }], line: 2, cmp: 1, variables: { skipped: `(${from}, ${to})`, sameRoot: ra }, narration: `find(${from}) == find(${to}) == ${ra} → already in same set!` });
      }
    }
    // Path compression demonstration
    ids.forEach((id) => { parent[id] = find(id); });
    const root = find(ids[0]);
    rec.push({
      graphState: buildGraph(), highlights: [{ id: root, role: 'sorted' }], line: 3, swp: 1,
      variables: { root, amortized: 'O(α(n)) ≈ O(1)' }, narration: `Path compression flattened all tree pointers directly to root ${root}!`,
      gameStep: { instruction: 'Together, Path Compression + Union by Rank give amortized complexity:', type: 'choose-option', targets: [root], options: [{ id: 'alpha', label: 'O(α(n)) inverse Ackermann' }, { id: 'on', label: 'O(n)' }], correctOptionId: 'alpha', hint: 'α(n) <= 4 for all practical sizes up to atoms in the universe.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #115 Mo's Algorithm
const mosAlgo = buildEngine(
  { catalogNumber: 115, id: 'mos-algorithm', name: "Mo's Algorithm (Offline Range Queries)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O((n+q)√n)', average: 'O((n+q)√n)', worst: 'O((n+q)√n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Sqrt Query Sorter', tags: ['offline', 'sqrt-decomposition', 'queries'], summary: 'Reorders offline range queries by (⌊l / √n⌋, r) so a sliding pointer pair [currL..currR] moves only O((n+q)√n) total steps.', pseudocode: ['sort queries by (l // sqrt(n), r)', 'slide [currL, currR] to each query with add()/remove()'] },
  makeCodeMap(['queries.sort(key=lambda q: (q.l // BLOCK, q.r))', 'for ql, qr in queries:', '    while currR < qr: currR += 1; add(arr[currR])', '    while currL > ql: currL -= 1; add(arr[currL])'], ['// Offline sqrt decomposition sorts queries by (l / sqrt(n), r)'], ['// Mo algorithm'], ['// Mo algorithm'], ['// Mo algorithm']),
  'array', { array: [1, 2, 1, 3, 2, 4, 1, 2] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [1, 2, 1, 3, 2, 4, 1, 2], 5, 10);
    const n = arr.length;
    const B = Math.max(2, Math.floor(Math.sqrt(n)));
    const rawQueries: Array<[number, number]> = [
      [0, Math.min(n - 1, 3)],
      [2, Math.min(n - 1, 5)],
      [1, Math.min(n - 1, 4)],
      [Math.max(0, n - 4), n - 1],
    ];
    const queries = rawQueries.sort((a, b) => Math.floor(a[0] / B) - Math.floor(b[0] / B) || a[1] - b[1]);
    const rec = createTraceRecorder('array', makeCodeMap(['queries.sort(by=(l//B, r))', 'slide [currL..currR] adding/removing elements'], ['fn mo() {}'], ['void mo() {}'], ['void Mo() {}'], ['void mo() {}']));
    rec.push({ arrayState: arr, line: 1, variables: { block: B, sortedQueries: queries.map((q) => `[${q[0]}..${q[1]}]`).join(', ') }, narration: `Sorted ${queries.length} offline queries by (⌊l / ${B}⌋, r) to minimize pointer travel.` });
    let curL = 0, curR = -1;
    const freq = new Map<number, number>();
    let distinct = 0;
    const add = (x: number) => { const c = freq.get(x) ?? 0; if (c === 0) distinct++; freq.set(x, c + 1); };
    const rem = (x: number) => { const c = (freq.get(x) ?? 1) - 1; if (c === 0) distinct--; freq.set(x, c); };
    for (let qi = 0; qi < queries.length; qi++) {
      const [ql, qr] = queries[qi];
      while (curR < qr) { curR++; add(arr[curR]); }
      while (curL > ql) { curL--; add(arr[curL]); }
      while (curR > qr) { rem(arr[curR]); curR--; }
      while (curL < ql) { rem(arr[curL]); curL++; }
      rec.push({
        arrayState: arr, activePointers: { l: curL, r: curR },
        highlights: Array.from({ length: curR - curL + 1 }, (_, t) => ({ id: curL + t, role: 'active' as const })),
        line: 2, ops: 2, variables: { query: `[${ql}..${qr}]`, distinctCount: distinct, block: Math.floor(ql / B) },
        narration: `Answered [${ql}..${qr}] → ${distinct} distinct value(s)!`,
        gameStep: qi === queries.length - 1 ? { instruction: "Mo's Algorithm requires all queries to be known in advance. That makes it:", type: 'choose-option', targets: [], options: [{ id: 'off', label: 'Offline' }, { id: 'on', label: 'Online' }], correctOptionId: 'off', hint: 'It sorts all queries before answering any of them.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #116 Heavy-Light Decomposition
const hld = buildEngine(
  { catalogNumber: 116, id: 'heavy-light-decomposition', name: 'Heavy-Light Decomposition (HLD)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log² n)', average: 'O(log² n)', worst: 'O(log² n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Chain Decomposer', tags: ['tree-paths', 'segment-tree', 'heavy-edge'], summary: 'Splits a tree into heavy and light chains so any root-to-node path crosses at most O(log n) light edges—enabling path queries in O(log² n) with a Segment Tree.', pseudocode: ['heavy child ← child with largest subtree size', 'flatten chains into contiguous Segment Tree array', 'jump across chain heads until u & v share chain'] },
  makeCodeMap(['# Each node picks its largest-subtree child as HEAVY', '# Any path crosses at most O(log n) light edges'], ['// HLD decomposes trees into contiguous Segment Tree chains'], ['// Heavy-Light Decomposition'], ['// Heavy-Light Decomposition'], ['// Heavy-Light Decomposition']),
  'tree', { array: [1, 2, 3, 4, 5, 6] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [1, 2, 3, 4, 5, 6], 4, 6).slice(0, 6);
    while (vals.length < 6) vals.push(vals.length + 1);
    const sz = [6, 4, 1, 2, 1, 1];
    const labels = vals.map((v) => String(v));
    const buildLay = (showHeavy: boolean) => buildNaryTreeLayout([
      { id: '0', label: labels[0], badge: `sz:${sz[0]}`, children: [{ id: '1', edgeLabel: showHeavy ? 'HEAVY' : undefined, selected: showHeavy }, { id: '2', edgeLabel: showHeavy ? 'light' : undefined }] },
      { id: '1', label: labels[1], badge: `sz:${sz[1]}`, children: [{ id: '3', edgeLabel: showHeavy ? 'HEAVY' : undefined, selected: showHeavy }, { id: '4', edgeLabel: showHeavy ? 'light' : undefined }] },
      { id: '2', label: labels[2], badge: `sz:${sz[2]}`, children: [] },
      { id: '3', label: labels[3], badge: `sz:${sz[3]}`, children: [{ id: '5', edgeLabel: showHeavy ? 'HEAVY' : undefined, selected: showHeavy }] },
      { id: '4', label: labels[4], badge: `sz:${sz[4]}`, children: [] },
      { id: '5', label: labels[5], badge: `sz:${sz[5]}`, children: [] },
    ], '0');
    const rec = createTraceRecorder('graph', makeCodeMap(['# Heavy-Light Decomposition', 'heavy edge → largest subtree child', 'at most O(log n) light edges per path'], ['fn hld() {}'], ['void hld() {}'], ['void Hld() {}'], ['void hld() {}']));
    rec.push({ graphState: buildLay(false), line: 1, variables: { phase: '1: DFS Subtree Sizes', rootSz: 6 }, narration: `DFS-1 computed subtree sizes for all ${vals.length} nodes (sz shown on each badge).` });
    rec.push({ graphState: buildLay(true), highlights: ['0', '1', '3', '5'].map((id) => ({ id, role: 'sorted' })), line: 2, swp: 3, variables: { heavyChain: `${labels[0]} → ${labels[1]} → ${labels[3]} → ${labels[5]}`, maxLightEdges: '⌊log₂ n⌋' }, narration: `Marked HEAVY edges toward largest child: chain ${labels[0]}→${labels[1]}→${labels[3]}→${labels[5]}!` });
    rec.push({ graphState: buildLay(true), highlights: [{ id: '4', role: 'active' }, { id: '1', role: 'pivot' }], line: 3, cmp: 1, variables: { jump: `${labels[4]} ⇢ light edge ⇢ ${labels[1]}`, segArray: `[${labels[0]},${labels[1]},${labels[3]},${labels[5]}]` }, narration: `Path query jumps light edge ${labels[4]}→${labels[1]}, then queries contiguous Segment Tree chain!` });
    rec.push({
      graphState: buildLay(true), highlights: ['0', '1', '3', '5'].map((id) => ({ id, role: 'sorted' })), line: 3, variables: { complexity: 'O(log² n)' }, narration: 'Every root-to-leaf path crosses at most O(log n) light edges.',
      gameStep: { instruction: 'Moving across a light edge in HLD at least _____ the subtree size:', type: 'choose-option', targets: ['2'], options: [{ id: 'dbl', label: 'Doubles (so <= log₂ n crossings)' }, { id: 'add', label: 'Adds +1' }], correctOptionId: 'dbl', hint: 'A light child has size <= parent_size / 2.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

export const CAT08_HEAPS_RANGE_ENGINES: AlgorithmEngine[] = [
  binaryMinHeap, binaryMaxHeap, floydsHeapify, daryHeap, binomialHeap, fibHeap, pairingHeap,
  stdTrie, radixTrie, fenwickTree, segTree, segLazy, sparseTable, dsu, mosAlgo, hld,
];
