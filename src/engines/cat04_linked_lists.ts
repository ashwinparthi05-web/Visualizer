import { AlgorithmCodeMap, AlgorithmEngine, GraphEdge, GraphNode } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Linked Lists';

function llNodes(vals: number[]): GraphNode[] {
  const n = vals.length;
  return vals.map((v, i) => ({ id: `n${i}`, label: String(v), x: Math.round(130 + (i * 740) / Math.max(n - 1, 1)), y: 280 }));
}
function llFwdEdges(n: number, skip?: number): GraphEdge[] {
  const edges: GraphEdge[] = [];
  for (let i = 0; i < n - 1; i++) if (i !== skip) edges.push({ from: `n${i}`, to: `n${i + 1}`, directed: true });
  return edges;
}

function llCode(name: string, py: string[], rs: string[], c: string[], cs: string[], java: string[]): AlgorithmCodeMap {
  return makeCodeMap([`def ${name}(head):`, ...py], [`fn ${name}(head: Node) {`, ...rs, '}'], [`Node* ${name}(Node* head) {`, ...c, '}'], [`static Node? ${name}(Node? head) {`, ...cs, '}'], [`static Node ${name}(Node head) {`, ...java, '}']);
}

// #49 Singly Linked List
const singlyLL = buildEngine(
  { catalogNumber: 49, id: 'singly-linked-list', name: 'Singly Linked List (Insert / Delete / Traverse)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'linked-list', gameModeTitle: 'Chain Builder', tags: ['nodes', 'pointers', 'linear'], summary: 'Demonstrates head insertion, middle traversal, and node deletion across one-way linked memory nodes.', pseudocode: ['node.next ← head; head ← node', 'traverse curr ← curr.next', 'delete: prev.next ← curr.next'] },
  llCode('singly_ops',
    ['    new_node = Node(99, head)', '    head = new_node', '    curr = head', '    while curr: curr = curr.next', '    prev.next = curr.next'],
    ['    let new_node = Node { val: 99, next: Some(head) };', '    head = new_node;'],
    ['    Node* n = newNode(99); n->next = head; head = n;', '    prev->next = curr->next;'],
    ['    var n = new Node(99) { Next = head }; head = n;', '    prev.Next = curr.Next;'],
    ['    Node n = new Node(99, head); head = n;', '    prev.next = curr.next;']
  ),
  'linked-list', { array: [12, 24, 36, 48, 60] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [12, 24, 36, 48, 60], 3, 6);
    const rec = createTraceRecorder('linked-list', makeCodeMap(['def singly_ops(head):', '    node = Node(99, head)', '    head = node', '    curr = head', '    while curr: curr = curr.next', '    prev.next = curr.next'], ['fn singly_ops() {}'], ['void singly_ops() {}'], ['void SinglyOps() {}'], ['void singlyOps() {}']));
    const nodes = llNodes(vals);
    rec.push({ graphState: { nodes, edges: llFwdEdges(vals.length) }, activePointers: { head: 'n0' }, highlights: [{ id: 'n0', role: 'active' }], line: 1, variables: { head: vals[0], size: vals.length }, narration: `Singly linked list: ${vals.join(' → ')} → NULL.` });
    for (let i = 0; i < vals.length; i++) {
      rec.push({
        graphState: { nodes, edges: llFwdEdges(vals.length) }, activePointers: { curr: `n${i}` }, highlights: [{ id: `n${i}`, role: 'compare' }], line: 4, cmp: 1,
        variables: { visiting: vals[i], idx: i }, narration: `Traverse node ${vals[i]}.`,
        gameStep: i === 2 ? { instruction: 'Time complexity of inserting a new node at the HEAD of a singly linked list:', type: 'choose-option', targets: ['n0'], options: [{ id: 'o1', label: 'O(1)' }, { id: 'on', label: 'O(n)' }], correctOptionId: 'o1', hint: 'Only reassigns new_node.next and head.', xpReward: 20 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #50 Doubly Linked List
const doublyLL = buildEngine(
  { catalogNumber: 50, id: 'doubly-linked-list', name: 'Doubly Linked List (Insert / Delete / Traverse)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'linked-list', gameModeTitle: 'Two-Way Linker', tags: ['bidirectional', 'prev-next', 'o1-delete'], summary: 'Stores both next and prev pointers in every node enabling O(1) deletion when holding a direct node reference and bidirectional traversal.', pseudocode: ['node.prev ← curr.prev; node.next ← curr', 'delete(node): node.prev.next ← node.next; node.next.prev ← node.prev'] },
  llCode('doubly_ops',
    ['    curr.prev.next = curr.next', '    curr.next.prev = curr.prev'],
    ['    // unlink both prev and next links'],
    ['    curr->prev->next = curr->next;', '    curr->next->prev = curr->prev;'],
    ['    curr.Prev.Next = curr.Next;', '    curr.Next.Prev = curr.Prev;'],
    ['    curr.prev.next = curr.next;', '    curr.next.prev = curr.prev;']
  ),
  'linked-list', { array: [11, 22, 33, 44, 55] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [11, 22, 33, 44, 55], 3, 5);
    const makeBothEdges = (len: number): GraphEdge[] => {
      const e: GraphEdge[] = [];
      for (let i = 0; i < len - 1; i++) {
        e.push({ from: `n${i}`, to: `n${i + 1}`, directed: true });
        e.push({ from: `n${i + 1}`, to: `n${i}`, directed: true, selected: true });
      }
      return e;
    };
    const nodes = llNodes(vals);
    const bothEdges = makeBothEdges(vals.length);
    const rec = createTraceRecorder('linked-list', llCode('doubly_ops', ['    curr.prev.next = curr.next', '    curr.next.prev = curr.prev'], ['    // unlink prev & next'], ['    curr->prev->next = curr->next;', '    curr->next->prev = curr->prev;'], ['    curr.Prev.Next = curr.Next;', '    curr.Next.Prev = curr.Prev;'], ['    curr.prev.next = curr.next;', '    curr.next.prev = curr.prev;']));
    rec.push({ graphState: { nodes, edges: bothEdges }, activePointers: { head: 'n0', tail: `n${vals.length - 1}` }, highlights: [{ id: 'n0', role: 'active' }, { id: `n${vals.length - 1}`, role: 'pivot' }], line: 1, variables: { bidirectional: true, nodes: vals.length }, narration: 'Every node maintains both forward (next) and backward (prev) pointers.' });
    // Forward walk
    for (let i = 0; i < vals.length; i++) {
      rec.push({ graphState: { nodes, edges: bothEdges }, activePointers: { curr: `n${i}` }, highlights: [{ id: `n${i}`, role: 'active' }], line: 1, cmp: 1, variables: { dir: 'forward (next)', curr: vals[i] }, narration: `Forward walk: visited ${vals[i]} via next pointer.` });
    }
    // Backward walk using prev
    const mid = Math.floor(vals.length / 2);
    for (let i = vals.length - 1; i >= mid; i--) {
      rec.push({ graphState: { nodes, edges: bothEdges }, activePointers: { curr: `n${i}` }, highlights: [{ id: `n${i}`, role: 'compare' }], line: 2, cmp: 1, variables: { dir: 'backward (prev)', curr: vals[i] }, narration: `Backward walk: stepped to ${vals[i]} via prev pointer.` });
    }
    // Delete middle node in O(1)
    rec.push({
      graphState: { nodes, edges: bothEdges }, activePointers: { curr: `n${mid}` }, highlights: [{ id: `n${mid}`, role: 'swap' }], line: 2, swp: 2,
      variables: { deleting: vals[mid], prev: vals[mid - 1], next: vals[mid + 1] ?? 'NULL' }, narration: `Unlink node ${vals[mid]} in O(1) by stitching ${vals[mid - 1]} ↔ ${vals[mid + 1] ?? 'NULL'}.`,
      gameStep: { instruction: 'Given a direct pointer to a middle node, deleting it from a Doubly Linked List takes:', type: 'choose-option', targets: [`n${mid}`], options: [{ id: 'o1', label: 'O(1)' }, { id: 'on', label: 'O(n)' }], correctOptionId: 'o1', hint: 'Unlike a singly linked list, node.prev is already known!', xpReward: 25 },
    });
    const afterDel = vals.filter((_, idx) => idx !== mid);
    const delNodes = llNodes(afterDel);
    rec.push({ graphState: { nodes: delNodes, edges: makeBothEdges(afterDel.length) }, highlights: delNodes.map((n) => ({ id: n.id, role: 'sorted' })), line: 2, swp: 1, variables: { deleted: vals[mid], remaining: afterDel.length }, narration: `Deleted ${vals[mid]}! Remaining: ${afterDel.join(' ⇄ ')}.` });
    return rec.getFrames();
  }
);

// #51 Reverse Linked List
const revCode = makeCodeMap(
  ['def reverse_list(head):', '    prev, curr = None, head', '    while curr:', '        nxt = curr.next', '        curr.next = prev', '        prev, curr = curr, nxt', '    return prev'],
  ['fn reverse_list(mut head: Option<Box<Node>>) -> Option<Box<Node>> {', '    let mut prev = None;', '    while let Some(mut curr) = head { let nxt = curr.next.take(); curr.next = prev; prev = Some(curr); head = nxt; }', '    prev', '}'],
  ['Node* reverseList(Node* head) {', '    Node *prev = NULL, *curr = head;', '    while (curr) { Node* nxt = curr->next; curr->next = prev; prev = curr; curr = nxt; }', '    return prev;', '}'],
  ['static Node? ReverseList(Node? head) {', '    Node? prev = null, curr = head;', '    while (curr != null) { var nxt = curr.Next; curr.Next = prev; prev = curr; curr = nxt; }', '    return prev;', '}'],
  ['static Node reverseList(Node head) {', '    Node prev = null, curr = head;', '    while (curr != null) { Node nxt = curr.next; curr.next = prev; prev = curr; curr = nxt; }', '    return prev;', '}']
);
const reverseLinkedList = buildEngine(
  { catalogNumber: 51, id: 'reverse-linked-list', name: 'Reverse Linked List (Iterative & Recursive)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'linked-list', gameModeTitle: 'Pointer Flipper', tags: ['in-place', 'pointers', 'classic'], summary: 'Reverses a singly linked list in-place by marching prev, curr, and nxt forward and flipping each next pointer backward.', pseudocode: ['prev ← null; curr ← head', 'while curr != null:', '  nxt ← curr.next; curr.next ← prev', '  prev ← curr; curr ← nxt'] },
  revCode, 'linked-list', { array: [12, 25, 37, 48, 64] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [12, 25, 37, 48, 64], 3, 6);
    const n = vals.length, nodes = llNodes(vals);
    const rec = createTraceRecorder('linked-list', revCode);
    const buildE = (revCount: number, skip: number | null) => {
      const e: GraphEdge[] = [];
      for (let i = 0; i < n - 1; i++) {
        if (i === skip) continue;
        e.push(i < revCount ? { from: `n${i + 1}`, to: `n${i}`, directed: true, selected: true } : { from: `n${i}`, to: `n${i + 1}`, directed: true });
      }
      return e;
    };
    rec.push({ graphState: { nodes, edges: buildE(0, null) }, activePointers: { curr: 'n0' }, highlights: [{ id: 'n0', role: 'active' }], line: 2, variables: { prev: 'NULL', curr: vals[0] }, narration: 'Start with prev = NULL, curr = head.' });
    for (let i = 0; i < n; i++) {
      rec.push({
        graphState: { nodes, edges: buildE(Math.max(0, i), i < n - 1 ? i : null) },
        activePointers: { curr: `n${i}`, ...(i > 0 ? { prev: `n${i - 1}` } : {}) },
        highlights: [{ id: `n${i}`, role: 'swap' }], line: 5, swp: 1,
        variables: { prev: i === 0 ? 'NULL' : vals[i - 1], curr: vals[i] },
        narration: `Flipped Node(${vals[i]}).next → ${i === 0 ? 'NULL' : `Node(${vals[i - 1]})`}.`,
        gameStep: i === 1 ? { instruction: 'Which pointer must be saved BEFORE overwriting curr.next = prev?', type: 'choose-option', targets: [`n${i}`], options: [{ id: 'nxt', label: 'nxt = curr.next' }, { id: 'prev', label: 'prev = NULL' }], correctOptionId: 'nxt', hint: 'Without saving curr.next, the rest of the list is lost!', xpReward: 30 } : undefined,
      });
    }
    rec.push({ graphState: { nodes, edges: buildE(n - 1, null) }, activePointers: { newHead: `n${n - 1}` }, highlights: nodes.map((nd) => ({ id: nd.id, role: 'sorted' })), line: 7, variables: { newHead: vals[n - 1] }, narration: `Reversed! New head = ${vals[n - 1]}.` });
    return rec.getFrames();
  }
);

// #52 Floyd's Tortoise & Hare
const floydCode = makeCodeMap(
  ['def has_cycle(head):', '    slow = fast = head', '    while fast and fast.next:', '        slow = slow.next', '        fast = fast.next.next', '        if slow is fast: return True', '    return False'],
  ['fn has_cycle(head: Node) -> bool {', '    let (mut slow, mut fast) = (head, head);', '    while fast.has_next() { slow = slow.next(); fast = fast.next().next(); if slow == fast { return true; } }', '    false', '}'],
  ['bool hasCycle(Node* head) {', '    Node *slow = head, *fast = head;', '    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; if (slow == fast) return true; }', '    return false;', '}'],
  ['static bool HasCycle(Node? head) {', '    Node? slow = head, fast = head;', '    while (fast?.Next != null) { slow = slow!.Next; fast = fast.Next.Next; if (slow == fast) return true; }', '    return false;', '}'],
  ['static boolean hasCycle(Node head) {', '    Node slow = head, fast = head;', '    while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; if (slow == fast) return true; }', '    return false;', '}']
);
const floydCycle = buildEngine(
  { catalogNumber: 52, id: 'floyd-cycle-detection', name: "Floyd's Tortoise and Hare (Cycle Detection)", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'linked-list', gameModeTitle: 'Cycle Detector', tags: ['fast-slow', 'o1-space', 'classic'], summary: 'Moves slow by 1 step and fast by 2 steps; if a cycle exists, fast is guaranteed to lap and meet slow inside the loop.', pseudocode: ['slow ← fast ← head', 'while fast and fast.next:', '  slow ← slow.next; fast ← fast.next.next', '  if slow == fast: return true'] },
  floydCode, 'linked-list', { array: [10, 20, 30, 40, 50] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [10, 20, 30, 40, 50], 4, 6);
    const n = vals.length, nodes = llNodes(vals), cycleStart = 1;
    const edges: GraphEdge[] = [...llFwdEdges(n), { from: `n${n - 1}`, to: `n${cycleStart}`, directed: true, active: true }];
    const next = (idx: number) => (idx === n - 1 ? cycleStart : idx + 1);
    const rec = createTraceRecorder('linked-list', floydCode);
    let slow = 0, fast = 0;
    for (let step = 0; step < 8; step++) {
      slow = next(slow); fast = next(next(fast));
      const met = slow === fast;
      rec.push({
        graphState: { nodes, edges }, activePointers: { slow: `n${slow}`, fast: `n${fast}` },
        highlights: [{ id: `n${slow}`, role: met ? 'sorted' : 'active' }, { id: `n${fast}`, role: met ? 'sorted' : 'compare' }], line: met ? 6 : 5, cmp: 1,
        variables: { step: step + 1, slow: vals[slow], fast: vals[fast], met }, narration: met ? `Collision! slow and fast met at Node(${vals[slow]}) → CYCLE DETECTED!` : `Advance: slow → ${vals[slow]}, fast → ${vals[fast]}.`,
        gameStep: step === 1 ? { instruction: 'How many nodes does the fast pointer jump per iteration?', type: 'choose-option', targets: [`n${fast}`], options: [{ id: '2', label: '2 steps' }, { id: '3', label: '3 steps' }], correctOptionId: '2', hint: 'Fast moves twice as fast as slow so their gap shrinks by 1 each turn.', xpReward: 25 } : undefined,
      });
      if (met) break;
    }
    return rec.getFrames();
  }
);

// #53 Cycle Entry Point Detection
const cycleEntry = buildEngine(
  { catalogNumber: 53, id: 'cycle-entry-point', name: 'Cycle Entry Point Detection', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'linked-list', gameModeTitle: 'Loop Origin', tags: ['floyd', 'math-proof', 'fast-slow'], summary: 'After slow and fast meet, resetting one pointer to head and marching both 1 step at a time guarantees they meet at the exact cycle entry.', pseudocode: ['meet ← floydMeet(head)', 'p1 ← head; p2 ← meet', 'while p1 != p2: p1 ← p1.next; p2 ← p2.next', 'return p1'] },
  llCode('find_entry',
    ['    # after slow == fast meeting', '    p1, p2 = head, slow', '    while p1 is not p2:', '        p1, p2 = p1.next, p2.next', '    return p1'],
    ['    // reset p1 to head, advance both by 1 until equal'],
    ['    Node *p1 = head, *p2 = slow;', '    while (p1 != p2) { p1 = p1->next; p2 = p2->next; }', '    return p1;'],
    ['    var p1 = head; var p2 = slow;', '    while (p1 != p2) { p1 = p1.Next; p2 = p2.Next; }', '    return p1;'],
    ['    Node p1 = head, p2 = slow;', '    while (p1 != p2) { p1 = p1.next; p2 = p2.next; }', '    return p1;']
  ),
  'linked-list', { array: [5, 15, 25, 35, 45] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [5, 15, 25, 35, 45], 4, 6);
    const n = vals.length, nodes = llNodes(vals), entry = 1;
    const edges: GraphEdge[] = [...llFwdEdges(n), { from: `n${n - 1}`, to: `n${entry}`, directed: true, active: true }];
    const next = (idx: number) => (idx === n - 1 ? entry : idx + 1);
    const rec = createTraceRecorder('linked-list', makeCodeMap(['def find_entry(head):', '    p1, p2 = head, slow', '    while p1 is not p2:', '        p1, p2 = p1.next, p2.next', '    return p1'], ['fn find_entry() {}'], ['Node* findEntry() {}'], ['Node? FindEntry() {}'], ['Node findEntry() {}']));
    // Phase 1: Floyd's Tortoise & Hare
    let slow = 0, fast = 0;
    for (let step = 0; step < 10; step++) {
      slow = next(slow); fast = next(next(fast));
      const met = slow === fast;
      rec.push({
        graphState: { nodes, edges }, activePointers: { slow: `n${slow}`, fast: `n${fast}` },
        highlights: [{ id: `n${slow}`, role: met ? 'pivot' : 'active' }, { id: `n${fast}`, role: met ? 'pivot' : 'compare' }],
        line: 1, cmp: 1, variables: { phase: '1 (Find Meet)', slow: vals[slow], fast: vals[fast] },
        narration: met ? `Phase 1 complete: slow & fast met at Node(${vals[slow]})!` : `Phase 1: slow → ${vals[slow]}, fast → ${vals[fast]}.`,
      });
      if (met) break;
    }
    // Phase 2: Equal-speed convergence
    let p1 = 0, p2 = slow;
    rec.push({
      graphState: { nodes, edges }, activePointers: { p1: `n${p1}`, p2: `n${p2}` }, highlights: [{ id: `n${p1}`, role: 'active' }, { id: `n${p2}`, role: 'compare' }], line: 2,
      variables: { p1: vals[p1], p2: vals[p2], phase: '2 (Equal Speed)' }, narration: `Reset p1 to head (${vals[p1]}), leave p2 at meeting point (${vals[p2]}).`,
      gameStep: { instruction: 'In Phase 2, how fast do p1 and p2 advance?', type: 'choose-option', targets: [], options: [{ id: '1', label: 'Both advance 1 step' }, { id: '2', label: 'p2 advances 2 steps' }], correctOptionId: '1', hint: 'Distance from head to entry equals distance from meet point to entry (mod L).', xpReward: 30 },
    });
    while (p1 !== p2) {
      p1 = next(p1); p2 = next(p2);
      rec.push({ graphState: { nodes, edges }, activePointers: { p1: `n${p1}`, p2: `n${p2}` }, highlights: [{ id: `n${p1}`, role: p1 === p2 ? 'sorted' : 'active' }], line: 4, cmp: 1, variables: { phase: '2 (Equal Speed)', p1: vals[p1], p2: vals[p2] }, narration: p1 === p2 ? `Matched at cycle entry Node(${vals[p1]})!` : `Step both +1: p1=${vals[p1]}, p2=${vals[p2]}.` });
    }
    return rec.getFrames();
  }
);

// #54 Middle of Linked List
const middleLL = buildEngine(
  { catalogNumber: 54, id: 'middle-of-linked-list', name: 'Middle of Linked List (Fast/Slow Pointers)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'linked-list', gameModeTitle: 'Midpoint Runner', tags: ['fast-slow', 'single-pass', 'o1-space'], summary: 'Finds the exact middle node in a single pass: when fast reaches the end, slow sits at the midpoint.', pseudocode: ['slow ← fast ← head', 'while fast and fast.next: slow ← slow.next; fast ← fast.next.next', 'return slow'] },
  llCode('middle_node',
    ['    slow = fast = head', '    while fast and fast.next:', '        slow = slow.next; fast = fast.next.next', '    return slow'],
    ['    // fast moves 2x, slow lands at middle'],
    ['    Node *slow = head, *fast = head;', '    while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }', '    return slow;'],
    ['    Node? slow = head, fast = head;', '    while (fast?.Next != null) { slow = slow!.Next; fast = fast.Next.Next; }', '    return slow;'],
    ['    Node slow = head, fast = head;', '    while (fast != null && fast.next != null) { slow = slow.next; fast = fast.next.next; }', '    return slow;']
  ),
  'linked-list', { array: [10, 20, 30, 40, 50] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [10, 20, 30, 40, 50], 3, 6);
    const nodes = llNodes(vals), edges = llFwdEdges(vals.length);
    const rec = createTraceRecorder('linked-list', makeCodeMap(['def middle(head):', '    slow = fast = head', '    while fast and fast.next:', '        slow, fast = slow.next, fast.next.next', '    return slow'], ['fn middle() {}'], ['Node* middle() {}'], ['Node? Middle() {}'], ['Node middle() {}']));
    let slow = 0, fast = 0;
    while (fast < vals.length - 1) {
      rec.push({ graphState: { nodes, edges }, activePointers: { slow: `n${slow}`, fast: `n${fast}` }, highlights: [{ id: `n${slow}`, role: 'active' }, { id: `n${fast}`, role: 'compare' }], line: 3, variables: { slow: vals[slow], fast: vals[fast] }, narration: `slow at ${vals[slow]}, fast at ${vals[fast]}.` });
      slow++; fast = Math.min(vals.length - 1, fast + 2);
    }
    rec.push({
      graphState: { nodes, edges }, activePointers: { mid: `n${slow}` }, highlights: [{ id: `n${slow}`, role: 'sorted' }], line: 5, variables: { middle: vals[slow] }, narration: `fast hit end — middle is Node(${vals[slow]})!`,
      gameStep: { instruction: 'For a 5-node list [0..4], which node index is the exact middle?', type: 'select-node', targets: [`n${slow}`], hint: `Index ${slow} (${vals[slow]}).`, xpReward: 25 },
    });
    return rec.getFrames();
  }
);

// #55 Merge Two Sorted Linked Lists
const mergeTwoLists = buildEngine(
  { catalogNumber: 55, id: 'merge-two-sorted-lists', name: 'Merge Two Sorted Linked Lists', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Sorted Stitcher', tags: ['merge', 'dummy-node', 'two-pointer'], summary: 'Weaves two sorted lists together in O(1) extra space by splicing the smaller head node onto a dummy tail pointer.', pseudocode: ['dummy ← tail ← Node(0)', 'while l1 and l2: attach smaller node to tail', 'tail.next ← l1 or l2'] },
  llCode('merge_two',
    ['    dummy = tail = Node(0)', '    while l1 and l2:', '        if l1.val <= l2.val: tail.next, l1 = l1, l1.next', '        else: tail.next, l2 = l2, l2.next', '        tail = tail.next', '    tail.next = l1 or l2; return dummy.next'],
    ['    // splice smaller head onto dummy tail'],
    ['    Node dummy, *tail = &dummy;', '    while (l1 && l2) { if (l1->val <= l2->val) { tail->next=l1; l1=l1->next; } else { tail->next=l2; l2=l2->next; } tail=tail->next; }', '    tail->next = l1 ? l1 : l2; return dummy.next;'],
    ['    var dummy = new Node(0); var tail = dummy;', '    while (l1 != null && l2 != null) { /* attach smaller */ }', '    tail.Next = l1 ?? l2; return dummy.Next;'],
    ['    Node dummy = new Node(0), tail = dummy;', '    while (l1 != null && l2 != null) { /* attach smaller */ }', '    tail.next = l1 != null ? l1 : l2; return dummy.next;']
  ),
  'array', { array: [4, 15, 29, 7, 19, 34] },
  (input) => {
    const raw = sanitizeNumberArray(input.array, [4, 15, 29, 7, 19, 34], 4, 8);
    const mid = raw.length >> 1;
    const l1 = raw.slice(0, mid).sort((a, b) => a - b);
    const l2 = raw.slice(mid).sort((a, b) => a - b);
    const out: number[] = [];
    let i = 0, j = 0;
    const rec = createTraceRecorder('array', makeCodeMap(['def merge_two(l1, l2):', '    while l1 and l2:', '        if l1.val <= l2.val: take l1', '        else: take l2', '    return dummy.next'], ['fn merge_two() {}'], ['Node* mergeTwo() {}'], ['Node? MergeTwo() {}'], ['Node mergeTwo() {}']));
    while (i < l1.length && j < l2.length) {
      const takeL1 = l1[i] <= l2[j];
      rec.push({
        arrayState: [...out, ...l1.slice(i), ...l2.slice(j)], line: 3, cmp: 1,
        variables: { l1: `[${l1.slice(i).join(',')}]`, l2: `[${l2.slice(j).join(',')}]`, merged: `[${out.join(',')}]` },
        narration: `Compare heads ${l1[i]} vs ${l2[j]} → splice ${takeL1 ? l1[i] : l2[j]}.`,
        gameStep: i + j < 3 ? { instruction: `Heads: L1=${l1[i]}, L2=${l2[j]}. Which node splices next?`, type: 'choose-option', targets: [], options: [{ id: 'l1', label: `L1 (${l1[i]})` }, { id: 'l2', label: `L2 (${l2[j]})` }], correctOptionId: takeL1 ? 'l1' : 'l2', hint: 'Always splice the smaller head node.', xpReward: 25 } : undefined,
      });
      out.push(takeL1 ? l1[i++] : l2[j++]);
    }
    while (i < l1.length) out.push(l1[i++]);
    while (j < l2.length) out.push(l2[j++]);
    rec.push({ arrayState: out, highlights: out.map((_, k) => ({ id: k, role: 'sorted' })), line: 5, variables: { merged: `[${out.join(', ')}]` }, narration: `Merged sorted list: [${out.join(' → ')}].` });
    return rec.getFrames();
  }
);

// #56 K-Way Merge of Sorted Lists
const kWayMerge = buildEngine(
  {
    catalogNumber: 56, id: 'k-way-merge-lists', name: 'K-Way Merge of Sorted Lists', category: CAT, difficulty: 'Advanced',
    timeComplexity: { best: 'O(N log k)', average: 'O(N log k)', worst: 'O(N log k)' }, spaceComplexity: 'O(k)', visualType: 'array', gameModeTitle: 'Heap Weaver',
    tags: ['min-heap', 'divide-conquer', 'streaming'],
    summary: 'Maintains a Min-Heap of the k current list heads so extracting the global smallest node takes O(log k), yielding O(N log k) total.',
    pseudocode: ['push head of each of k lists into min-heap', 'while heap not empty:', '  pop smallest node, append to output', '  if node.next exists: push node.next'],
  },
  llCode('merge_k',
    ['    import heapq', '    pq = [(lst[0], i, 0) for i, lst in enumerate(lists) if lst]', '    heapq.heapify(pq)', '    while pq:', '        val, li, idx = heapq.heappop(pq)', '        out.append(val)', '        if idx + 1 < len(lists[li]): heapq.heappush(pq, (lists[li][idx+1], li, idx+1))'],
    ['    // BinaryHeap of Reverse<(val, list_idx, node_idx)>'],
    ['    // Min-heap of size k extracts global min in O(log k)'],
    ['    // PriorityQueue<Node, int> of size k'],
    ['    // PriorityQueue<Node> of size k']
  ),
  'array', { array: [2, 8, 15, 5, 11, 20, 3, 14, 18] },
  (input) => {
    const raw = sanitizeNumberArray(input.array, [2, 8, 15, 5, 11, 20, 3, 14, 18], 6, 12);
    const lists: number[][] = [[], [], []];
    raw.forEach((v, idx) => lists[idx % 3].push(v));
    lists.forEach((lst) => lst.sort((a, b) => a - b));
    const total = raw.length;
    const ptr = [0, 0, 0];
    const out: number[] = [];
    const rec = createTraceRecorder('array', makeCodeMap(['def merge_k(lists):', '    heapify(heads)', '    while pq: pop min, push next', '    return out'], ['fn merge_k() {}'], ['Node* mergeK() {}'], ['Node? MergeK() {}'], ['Node mergeK() {}']));
    while (out.length < total) {
      const cands = lists.map((lst, li) => ({ li, val: ptr[li] < lst.length ? lst[ptr[li]] : Infinity })).sort((a, b) => a.val - b.val);
      const best = cands[0];
      out.push(best.val); ptr[best.li]++;
      rec.push({
        arrayState: out, highlights: [{ id: out.length - 1, role: 'sorted' }], line: 3, cmp: 2,
        variables: { popped: best.val, fromList: `L${best.li + 1}`, lists: lists.map((l, i) => `L${i + 1}:[${l.slice(ptr[i]).join(',')}]`).join(' '), pqHeads: cands.filter((c) => c.val < Infinity).map((c) => c.val).join(', ') },
        narration: `Min-Heap popped ${best.val} from List ${best.li + 1}.`,
        gameStep: out.length === 1 ? { instruction: 'With N total nodes across k sorted lists, K-Way Merge with a Min-Heap runs in:', type: 'choose-option', targets: [], options: [{ id: 'nlogk', label: 'O(N log k)' }, { id: 'nk', label: 'O(N · k)' }], correctOptionId: 'nlogk', hint: 'Heap stays at size k so each pop/push is O(log k).', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #57 LRU Cache
const lruCache = buildEngine(
  {
    catalogNumber: 57, id: 'lru-cache', name: 'LRU Cache (Doubly Linked List + HashMap)', category: CAT, difficulty: 'Intermediate',
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(capacity)', visualType: 'linked-list', gameModeTitle: 'Eviction Architect',
    tags: ['hash-map', 'doubly-linked-list', 'system-design'],
    summary: 'Pairs a HashMap for O(1) lookup with a Doubly Linked List ordered by recency so hits move to head and capacity overflow evicts tail.',
    pseudocode: ['get(k): lookup in map, move node to MRU head', 'put(k, v): update or insert at MRU head', 'if size > capacity: evict LRU tail'],
  },
  llCode('lru_cache',
    ['    # map: key -> doubly-linked node', '    def get(k): move_to_head(map[k]); return map[k].val', '    def put(k, v):', '        insert_at_head(k, v)', '        if len(map) > cap: evict_tail()'],
    ['    // HashMap + Doubly Linked List for O(1) get/put'],
    ['    // O(1) HashMap lookup + O(1) DLL splice & tail eviction'],
    ['    // Dictionary<int, LinkedListNode> + LinkedList'],
    ['    // LinkedHashMap or HashMap + DoublyLinkedList']
  ),
  'linked-list', { array: [1, 2, 3, 1, 4, 2] },
  (input) => {
    const seq = sanitizeNumberArray(input.array, [1, 2, 3, 1, 4, 2], 3, 10);
    const cap = 3; const order: number[] = [];
    const seenEver = new Set<number>();
    const rec = createTraceRecorder('linked-list', makeCodeMap(['def lru():', '    get(k): move k to MRU head', '    put(k): insert at MRU head', '    if size > cap: evict LRU tail'], ['fn lru() {}'], ['void lru() {}'], ['void Lru() {}'], ['void lru() {}']));
    let asked = false;
    for (let idx = 0; idx < seq.length; idx++) {
      const key = seq[idx];
      const isRepeat = seenEver.has(key);
      seenEver.add(key);
      let note = ''; let evicted: number | null = null;
      const pos = order.indexOf(key);
      const op = isRepeat ? 'get' : 'put';
      if (op === 'get') {
        if (pos >= 0) { order.splice(pos, 1); order.unshift(key); note = `HIT get(${key}) → moved to MRU head.`; }
        else { order.unshift(key); if (order.length > cap) evicted = order.pop()!; note = `MISS get(${key}) → loaded at MRU head${evicted !== null ? `, evicted LRU ${evicted}` : ''}.`; }
      } else {
        if (pos >= 0) order.splice(pos, 1);
        order.unshift(key);
        if (order.length > cap) { evicted = order.pop()!; note = `put(${key}) → overflow! Evicted LRU tail ${evicted}.`; }
        else note = `put(${key}) → inserted at MRU head.`;
      }
      const nodes = llNodes(order);
      const askNow = !asked && (idx === seq.length - 1 || order.length === cap);
      if (askNow) asked = true;
      const lruKey = order[order.length - 1];
      rec.push({
        graphState: { nodes, edges: llFwdEdges(order.length) },
        activePointers: { MRU: 'n0', LRU: `n${order.length - 1}` },
        highlights: [{ id: 'n0', role: 'sorted' }, { id: `n${order.length - 1}`, role: evicted !== null ? 'swap' : 'compare' }],
        line: evicted !== null ? 4 : op === 'get' ? 2 : 3, swp: 1,
        variables: { op: `${op}(${key})`, capacity: cap, order: `[${order.join(' → ')}]`, evicted: evicted ?? 'none' }, narration: note,
        gameStep: askNow ? { instruction: `Cache (cap=${cap}) is [${order.join(', ')}] (MRU→LRU). If a new key arrives next, which key is evicted?`, type: 'choose-option', targets: [`n${order.length - 1}`], options: [{ id: String(lruKey), label: `Key ${lruKey} (LRU tail)` }, { id: String(order[0]), label: `Key ${order[0]} (MRU head)` }], correctOptionId: String(lruKey), hint: 'LRU always evicts the tail (least recently used key).', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #58 LFU Cache
const lfuCache = buildEngine(
  {
    catalogNumber: 58, id: 'lfu-cache', name: 'LFU Cache', category: CAT, difficulty: 'Expert',
    timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(capacity)', visualType: 'bit-math', gameModeTitle: 'Frequency Evictor',
    tags: ['hash-map', 'frequency-buckets', 'system-design'],
    summary: 'Evicts the Least Frequently Used key in O(1) by grouping keys inside per-frequency doubly linked lists and tracking minFreq.',
    pseudocode: ['on get(k): remove k from freq[f], append to freq[f+1]', 'on put overflow: evict LRU node from freq[minFreq]'],
  },
  llCode('lfu_cache',
    ['    # keyMap + freqMap[freq] -> doubly linked list', '    def touch(k):', '        f = freq[k]; move(k, f, f + 1)', '        if len(bucket[min_f]) == 0: min_f += 1', '    def evict(): pop_tail(bucket[min_f])'],
    ['    // O(1) LFU via HashMap + frequency bucket DLLs'],
    ['    // Track minFreq + doubly linked list per frequency'],
    ['    // Dictionary<int, Node> + Dictionary<int, LinkedList>'],
    ['    // HashMap + Map<Integer, DoublyLinkedList>']
  ),
  'array', { array: [1, 2, 3, 1, 3, 4, 1] },
  (input) => {
    const seq = sanitizeNumberArray(input.array, [1, 2, 3, 1, 3, 4, 1], 3, 10);
    const cap = 3;
    const rec = createTraceRecorder('bit-math', makeCodeMap(['def lfu():', '    freq[k] += 1; update minFreq', '    on overflow: evict minFreq LRU'], ['fn lfu() {}'], ['void lfu() {}'], ['void Lfu() {}'], ['void lfu() {}']));
    const entries: Array<{ key: number; freq: number; last: number }> = [];
    let asked = false;
    for (let t = 0; t < seq.length; t++) {
      const k = seq[t];
      const existing = entries.find((e) => e.key === k);
      let evicted: number | null = null;
      let action = '';
      if (existing) {
        existing.freq++;
        existing.last = t;
        action = `HIT ${k} → freq[${k}] = ${existing.freq}`;
      } else {
        if (entries.length >= cap) {
          entries.sort((a, b) => a.freq - b.freq || a.last - b.last);
          const victim = entries.shift()!;
          evicted = victim.key;
          action = `PUT ${k} → evicted LFU key ${evicted} (freq=${victim.freq})`;
        } else {
          action = `PUT ${k} → inserted with freq=1`;
        }
        entries.push({ key: k, freq: 1, last: t });
      }
      const minFreq = Math.min(...entries.map((e) => e.freq));
      const victimCandidate = [...entries].sort((a, b) => a.freq - b.freq || a.last - b.last)[0];
      const askNow = !asked && entries.length === cap && (t >= 3 || t === seq.length - 1);
      if (askNow) asked = true;
      rec.push({
        matrixState: {
          rowHeaders: ['Key', 'Freq', 'Tick'],
          colHeaders: entries.map((_, idx) => `Slot ${idx + 1}`),
          cells: [entries.map((e) => e.key), entries.map((e) => e.freq), entries.map((e) => e.last)],
        },
        highlights: entries.map((e, idx) => ({ id: `1,${idx}`, role: e.key === k ? 'sorted' : e.key === victimCandidate.key ? 'swap' : 'active' })),
        line: evicted !== null ? 3 : 2, swp: 1,
        variables: { step: t, access: k, minFreq, evicted: evicted ?? 'none', formula: action },
        narration: `${action}. Current minFreq = ${minFreq}.`,
        gameStep: askNow ? { instruction: `Cache full (cap=${cap}). If a brand-new key arrives next, which key does LFU evict?`, type: 'choose-option', targets: [], options: [{ id: 'min', label: `Key ${victimCandidate.key} (freq=${victimCandidate.freq})` }, { id: 'other', label: `Key ${entries.find((e) => e.key !== victimCandidate.key)?.key ?? k}` }], correctOptionId: 'min', hint: 'LFU evicts the key with the lowest access frequency (ties broken by LRU).', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

export const CAT04_LINKED_LISTS_ENGINES: AlgorithmEngine[] = [
  singlyLL,
  doublyLL,
  reverseLinkedList,
  floydCycle,
  cycleEntry,
  middleLL,
  mergeTwoLists,
  kWayMerge,
  lruCache,
  lfuCache,
];
