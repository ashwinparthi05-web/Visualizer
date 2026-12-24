import { AlgorithmEngine } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Stacks, Queues & Monotonic Structures';

// #59 Array & Linked Stack Ops
const stackOpsCode = makeCodeMap(
  ['def stack_ops():', '    st = []', '    for x in [10, 20, 30]: st.append(x)', '    top = st.pop()', '    return st, top'],
  ['fn stack_ops() {', '    let mut st = Vec::new();', '    for x in [10, 20, 30] { st.push(x); }', '    let top = st.pop();', '}'],
  ['void stackOps() {', '    int st[16], top = -1;', '    st[++top] = 10; st[++top] = 20; st[++top] = 30;', '    int popped = st[top--];', '}'],
  ['static void StackOps() {', '    var st = new Stack<int>();', '    st.Push(10); st.Push(20); st.Push(30);', '    int top = st.Pop();', '}'],
  ['static void stackOps() {', '    Deque<Integer> st = new ArrayDeque<>();', '    st.push(10); st.push(20); st.push(30);', '    int top = st.pop();', '}']
);
const stackOps = buildEngine(
  { catalogNumber: 59, id: 'stack-operations', name: 'Array & Linked Stack Operations', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(n)', visualType: 'stack-queue', gameModeTitle: 'LIFO Controller', tags: ['stack', 'lifo', 'push-pop'], summary: 'Core Last-In First-Out (LIFO) container supporting O(1) push, pop, and peek backed by a dynamic array or linked list.', pseudocode: ['push(x): append x at top', 'pop(): remove and return top element', 'peek(): inspect top without removing'] },
  stackOpsCode, 'array', { array: [10, 20, 30, 40] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [10, 20, 30, 40], 3, 6);
    const st: string[] = []; const rec = createTraceRecorder('stack-queue', stackOpsCode);
    for (const v of vals) {
      st.push(String(v));
      rec.push({ graphState: { nodes: [], edges: [], queueOrStack: st }, line: 3, swp: 1, variables: { stream: vals.join(' '), op: `push(${v})`, top: v, size: st.length }, narration: `Pushed ${v} onto top of stack.` });
    }
    const last = st[st.length - 1];
    rec.push({
      graphState: { nodes: [], edges: [], queueOrStack: st }, line: 4, variables: { stream: vals.join(' '), nextPop: last }, narration: `Ready to pop() from stack.`,
      gameStep: { instruction: `Stack holds [${st.join(', ')}] (top=${last}). What does pop() return?`, type: 'choose-option', targets: [], options: [{ id: last, label: `${last} (TOP)` }, { id: st[0], label: `${st[0]} (BOTTOM)` }], correctOptionId: last, hint: 'Stacks are Last-In, First-Out (LIFO).', xpReward: 20 },
    });
    st.pop();
    rec.push({ graphState: { nodes: [], edges: [], queueOrStack: st }, line: 4, swp: 1, variables: { stream: vals.join(' '), popped: last, size: st.length }, narration: `Popped ${last} in O(1).` });
    return rec.getFrames();
  }
);

// #60 Circular Queue
const cqCode = makeCodeMap(
  ['def enqueue(q, val):', '    if size == cap: return False', '    tail = (tail + 1) % cap', '    q[tail] = val; size += 1', 'def dequeue():', '    val = q[head]; head = (head + 1) % cap'],
  ['fn enqueue(q: &mut [i32], val: i32) {', '    tail = (tail + 1) % cap;', '    q[tail] = val; size += 1;', '}'],
  ['void enqueue(int q[], int val) {', '    tail = (tail + 1) % cap;', '    q[tail] = val; size++;', '}'],
  ['void Enqueue(int val) {', '    tail = (tail + 1) % cap;', '    q[tail] = val; size++;', '}'],
  ['void enqueue(int val) {', '    tail = (tail + 1) % cap;', '    q[tail] = val; size++;', '}']
);
const circularQueue = buildEngine(
  { catalogNumber: 60, id: 'circular-queue', name: 'Circular Queue', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(k)', visualType: 'array', gameModeTitle: 'Ring Buffer Pilot', tags: ['ring-buffer', 'fifo', 'modulo'], summary: 'Wraps head and tail indices modulo capacity inside a fixed-size array so FIFO enqueue/dequeue never shifts elements.', pseudocode: ['tail ← (tail + 1) mod cap; q[tail] ← val', 'head ← (head + 1) mod cap'] },
  cqCode, 'array', { array: [11, 22, 33, 44, 55, 66] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [11, 22, 33, 44, 55, 66], 4, 8);
    const cap = 5; const q = [0, 0, 0, 0, 0]; let head = 0, tail = 0;
    const rec = createTraceRecorder('array', cqCode);
    const firstBatch = vals.slice(0, 4);
    for (const v of firstBatch) {
      q[tail] = v;
      rec.push({ arrayState: q, activePointers: { head, tail }, highlights: [{ id: tail, role: 'sorted' }], line: 4, swp: 1, variables: { op: `enqueue(${v})`, head, tail }, narration: `Enqueued ${v} at ring slot [${tail}].` });
      tail = (tail + 1) % cap;
    }
    // Dequeue 2 front elements to free slots [0] and [1]
    for (let d = 0; d < 2; d++) {
      const removed = q[head]; q[head] = 0;
      rec.push({ arrayState: q, activePointers: { head, tail }, highlights: [{ id: head, role: 'compare' }], line: 6, swp: 1, variables: { op: `dequeue() → ${removed}`, head, tail }, narration: `Dequeued ${removed} from front slot [${head}].` });
      head = (head + 1) % cap;
    }
    // Enqueue remaining values, wrapping tail around from 4 -> 0
    const rest = vals.slice(4);
    if (rest.length === 0) rest.push(55, 66);
    for (let idx = 0; idx < rest.length && idx < 3; idx++) {
      const v = rest[idx];
      q[tail] = v;
      const wrapped = tail === 0;
      rec.push({
        arrayState: q, activePointers: { head, tail }, highlights: [{ id: tail, role: 'active' }], line: 3, swp: 1,
        variables: { op: `enqueue(${v})`, tail, head, wrapped },
        narration: wrapped ? `Wrapped around! Enqueued ${v} at slot [0].` : `Enqueued ${v} at slot [${tail}]. Next tail = (${tail}+1)%${cap} = ${(tail + 1) % cap}.`,
        gameStep: tail === cap - 1 ? { instruction: `Capacity is ${cap} and tail is at index ${cap - 1}. Where does the next enqueue wrap to?`, type: 'select-node', targets: [0], hint: `(${cap - 1} + 1) mod ${cap} = 0.`, xpReward: 25 } : undefined,
      });
      tail = (tail + 1) % cap;
    }
    return rec.getFrames();
  }
);

// #61 Deque
const dequeCode = makeCodeMap(
  ['from collections import deque', 'dq = deque()', 'dq.append(10)       # back', 'dq.appendleft(5)    # front', 'dq.pop()            # back', 'dq.popleft()        # front'],
  ['let mut dq = VecDeque::new();', 'dq.push_back(10);', 'dq.push_front(5);', 'dq.pop_back();', 'dq.pop_front();'],
  ['// Double-ended queue: O(1) push/pop at both front & back'],
  ['// LinkedList<T> supports AddFirst/AddLast/RemoveFirst/RemoveLast in O(1)'],
  ['Deque<Integer> dq = new ArrayDeque<>();', 'dq.addLast(10); dq.addFirst(5);', 'dq.removeLast(); dq.removeFirst();']
);
const dequeEngine = buildEngine(
  { catalogNumber: 61, id: 'double-ended-queue', name: 'Double-Ended Queue (Deque)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Both-Ends Driver', tags: ['deque', 'front-back', 'o1-ops'], summary: 'Supports O(1) insertion and deletion at both front and back, powering sliding window max and 0-1 BFS.', pseudocode: ['push_front / pop_front in O(1)', 'push_back / pop_back in O(1)'] },
  dequeCode, 'array', { array: [10, 20, 30, 40] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [10, 20, 30, 40], 3, 6);
    const dq = [vals[1], vals[2]]; const rec = createTraceRecorder('array', dequeCode);
    rec.push({ arrayState: dq, activePointers: { front: 0, back: dq.length - 1 }, line: 2, variables: { op: 'init', size: dq.length }, narration: `Initialized deque: [${dq.join(', ')}].` });
    dq.unshift(vals[0]);
    rec.push({ arrayState: dq, activePointers: { front: 0, back: dq.length - 1 }, highlights: [{ id: 0, role: 'sorted' }], line: 4, swp: 1, variables: { op: `push_front(${vals[0]})` }, narration: `push_front(${vals[0]}) in O(1).` });
    const backVal = vals[3] ?? vals[0] + 30;
    dq.push(backVal);
    rec.push({ arrayState: dq, activePointers: { front: 0, back: dq.length - 1 }, highlights: [{ id: dq.length - 1, role: 'active' }], line: 3, swp: 1, variables: { op: `push_back(${backVal})` }, narration: `push_back(${backVal}) in O(1).` });
    rec.push({
      arrayState: dq, highlights: [{ id: 0, role: 'compare' }], line: 6, variables: { front: dq[0], back: dq[dq.length - 1] }, narration: `Deque = [${dq.join(', ')}].`,
      gameStep: { instruction: 'Which algorithms rely directly on a Deque for O(V+E) or O(n) runtime?', type: 'choose-option', targets: [], options: [{ id: '01', label: '0-1 BFS & Sliding Window Max' }, { id: 'bs', label: 'Bubble Sort' }], correctOptionId: '01', hint: '0-1 BFS pushes weight-0 edges to front and weight-1 edges to back.', xpReward: 25 },
    });
    const f = dq.shift();
    rec.push({ arrayState: dq, activePointers: { front: 0, back: Math.max(0, dq.length - 1) }, highlights: [{ id: 0, role: 'sorted' }], line: 6, swp: 1, variables: { op: `pop_front() → ${f}` }, narration: `pop_front() removed ${f} → [${dq.join(', ')}].` });
    const b = dq.pop();
    rec.push({ arrayState: dq, activePointers: { front: 0, back: Math.max(0, dq.length - 1) }, line: 5, swp: 1, variables: { op: `pop_back() → ${b}` }, narration: `pop_back() removed ${b} → [${dq.join(', ')}].` });
    return rec.getFrames();
  }
);

// #62 Min Stack / Max Stack
const minStackCode = makeCodeMap(
  ['def push(x):', '    st.append(x)', '    min_st.append(min(x, min_st[-1] if min_st else x))', 'def get_min():', '    return min_st[-1]'],
  ['fn push(&mut self, x: i32) {', '    let m = self.mins.last().map_or(x, |&b| x.min(b));', '    self.vals.push(x); self.mins.push(m);', '}'],
  ['void push(int x) {', '    vals[++t] = x; mins[t] = (t == 0 || x < mins[t-1]) ? x : mins[t-1];', '}'],
  ['void Push(int x) {', '    vals.Push(x); mins.Push(mins.Count == 0 ? x : Math.Min(x, mins.Peek()));', '}'],
  ['void push(int x) {', '    vals.push(x); mins.push(mins.isEmpty() ? x : Math.min(x, mins.peek()));', '}']
);
const minMaxStack = buildEngine(
  { catalogNumber: 62, id: 'min-max-stack', name: 'Min Stack / Max Stack', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(n)', visualType: 'stack-queue', gameModeTitle: 'Instant Min Tracker', tags: ['stack', 'auxiliary', 'o1-min'], summary: 'Tracks a shadow min-so-far stack in lockstep so push, pop, top, and getMin() all execute in strict O(1) time.', pseudocode: ['push(x): mins.push(min(x, mins.top))', 'pop(): pop both stacks', 'getMin(): return mins.top'] },
  minStackCode, 'array', { array: [15, 7, 12, 3, 9] },
  (input) => {
    const vals = sanitizeNumberArray(input.array, [15, 7, 12, 3, 9], 3, 6);
    const st: string[] = []; let curMin = Infinity;
    const rec = createTraceRecorder('stack-queue', minStackCode);
    for (const v of vals) {
      curMin = Math.min(curMin, v);
      st.push(`${v} (min:${curMin})`);
      rec.push({
        graphState: { nodes: [], edges: [], queueOrStack: st }, line: 3, swp: 1,
        variables: { stream: vals.join(' '), pushed: v, currentMin: curMin }, narration: `Pushed ${v}. Shadow min-stack top = ${curMin}.`,
        gameStep: v === vals[vals.length - 1] ? { instruction: `Current stack minimum is ${curMin}. How fast is getMin()?`, type: 'choose-option', targets: [], options: [{ id: 'o1', label: 'O(1)' }, { id: 'on', label: 'O(n)' }], correctOptionId: 'o1', hint: 'Top of the parallel min-stack always holds the exact minimum.', xpReward: 20 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #63 Monotonic Increasing Stack
const monoIncCode = makeCodeMap(
  ['def mono_increasing(arr):', '    st = []', '    for x in arr:', '        while st and st[-1] > x: st.pop()', '        st.append(x)', '    return st'],
  ['fn mono_increasing(arr: &[i32]) -> Vec<i32> {', '    let mut st = Vec::new();', '    for &x in arr { while st.last().map_or(false, |&t| t > x) { st.pop(); } st.push(x); }', '    st', '}'],
  ['// Maintain sorted ascending stack by popping elements > x'],
  ['// Maintain sorted ascending stack by popping elements > x'],
  ['// Maintain sorted ascending stack by popping elements > x']
);
const monoIncreasingStack = buildEngine(
  { catalogNumber: 63, id: 'monotonic-increasing-stack', name: 'Monotonic Increasing Stack', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'stack-queue', gameModeTitle: 'Ascending Guardian', tags: ['monotonic', 'amortized-on', 'stack'], summary: 'Pops any stack element strictly greater than the incoming value before pushing, keeping elements sorted bottom-to-top.', pseudocode: ['for x in A:', '  while st not empty and st.top > x: st.pop()', '  st.push(x)'] },
  monoIncCode, 'array', { array: [14, 28, 9, 32, 18, 25] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [14, 28, 9, 32, 18, 25], 3, 8);
    const st: number[] = []; const rec = createTraceRecorder('stack-queue', monoIncCode);
    for (let i = 0; i < arr.length; i++) {
      const x = arr[i]; const popped: number[] = [];
      while (st.length && st[st.length - 1] > x) popped.push(st.pop()!);
      st.push(x);
      rec.push({
        graphState: { nodes: [], edges: [], queueOrStack: st.map(String) }, activePointers: { i }, line: 4, cmp: popped.length + 1, swp: 1,
        variables: { stream: arr.join(' '), incoming: x, popped: popped.join(',') || 'none', stack: `[${st.join(',')}]` }, narration: `Incoming ${x}: popped [${popped.join(', ') || 'none'}], pushed ${x}.`,
        gameStep: i === 2 ? { instruction: `Monotonic increasing stack holds [14, 28]. Incoming value is 9. What happens?`, type: 'choose-option', targets: [], options: [{ id: 'popboth', label: 'Pop 28 and 14, then push 9' }, { id: 'push', label: 'Push 9 on top of 28' }], correctOptionId: 'popboth', hint: 'Both 28 and 14 are > 9 so both violate ascending order.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #64 Monotonic Decreasing Stack
const monoDecCode = makeCodeMap(
  ['def mono_decreasing(arr):', '    st = []', '    for x in arr:', '        while st and st[-1] < x: st.pop()', '        st.append(x)', '    return st'],
  ['fn mono_decreasing(arr: &[i32]) -> Vec<i32> {', '    let mut st = Vec::new();', '    for &x in arr { while st.last().map_or(false, |&t| t < x) { st.pop(); } st.push(x); }', '    st', '}'],
  ['// Maintain sorted descending stack by popping elements < x'],
  ['// Maintain sorted descending stack by popping elements < x'],
  ['// Maintain sorted descending stack by popping elements < x']
);
const monoDecreasingStack = buildEngine(
  { catalogNumber: 64, id: 'monotonic-decreasing-stack', name: 'Monotonic Decreasing Stack', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'stack-queue', gameModeTitle: 'Descending Guardian', tags: ['monotonic', 'amortized-on', 'stack'], summary: 'Pops any stack element strictly smaller than the incoming value so the stack stays strictly descending from bottom to top.', pseudocode: ['for x in A:', '  while st not empty and st.top < x: st.pop()', '  st.push(x)'] },
  monoDecCode, 'array', { array: [35, 18, 42, 24, 15, 30] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [35, 18, 42, 24, 15, 30], 3, 8);
    const st: number[] = []; const rec = createTraceRecorder('stack-queue', monoDecCode);
    for (let i = 0; i < arr.length; i++) {
      const x = arr[i]; const popped: number[] = [];
      while (st.length && st[st.length - 1] < x) popped.push(st.pop()!);
      st.push(x);
      rec.push({
        graphState: { nodes: [], edges: [], queueOrStack: st.map(String) }, line: 4, cmp: popped.length + 1, swp: 1,
        variables: { stream: arr.join(' '), incoming: x, popped: popped.join(',') || 'none' }, narration: `Incoming ${x}: popped [${popped.join(', ') || 'none'}] to preserve descending order.`,
        gameStep: i === 2 ? { instruction: 'Each element is pushed once and popped at most once. Total time is:', type: 'choose-option', targets: [], options: [{ id: 'on', label: 'O(n) amortized' }, { id: 'on2', label: 'O(n²)' }], correctOptionId: 'on', hint: 'At most 2n total stack operations.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #65 Next Greater Element
const ngeCode = makeCodeMap(
  ['def next_greater(arr):', '    ans, st = [-1] * len(arr), []', '    for i, x in enumerate(arr):', '        while st and arr[st[-1]] < x:', '            ans[st.pop()] = x', '        st.append(i)', '    return ans'],
  ['fn next_greater(arr: &[i32]) -> Vec<i32> {', '    let mut ans = vec![-1; arr.len()]; let mut st = Vec::new();', '    for (i, &x) in arr.iter().enumerate() { while let Some(&j) = st.last() { if arr[j] < x { ans[j] = x; st.pop(); } else { break; } } st.push(i); }', '    ans', '}'],
  ['// Monotonic decreasing stack of unresolved indices'],
  ['// Monotonic decreasing stack of unresolved indices'],
  ['// Monotonic decreasing stack of unresolved indices']
);
const nextGreaterElement = buildEngine(
  { catalogNumber: 65, id: 'next-greater-element', name: 'Next Greater Element', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Peak Resolver', tags: ['monotonic-stack', 'next-greater', 'linear'], summary: 'Resolves the first larger element to the right of every index in O(n) using a monotonic decreasing stack of waiting indices.', pseudocode: ['for i, x in enumerate(A):', '  while st and A[st.top] < x: ans[st.pop()] ← x', '  st.push(i)'] },
  ngeCode, 'array', { array: [14, 9, 12, 26, 18, 31, 15] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [14, 9, 12, 26, 18, 31, 15], 3, 10);
    const ans = new Array(arr.length).fill(-1); const st: number[] = [];
    const rec = createTraceRecorder('array', ngeCode);
    for (let i = 0; i < arr.length; i++) {
      const resolved: number[] = [];
      while (st.length && arr[st[st.length - 1]] < arr[i]) { const idx = st.pop()!; ans[idx] = arr[i]; resolved.push(idx); }
      st.push(i);
      rec.push({
        arrayState: ans, activePointers: { i }, highlights: resolved.map((id) => ({ id, role: 'sorted' })), line: 5, cmp: resolved.length + 1,
        variables: { input: `[${arr.join(',')}]`, curr: arr[i], resolvedIndices: resolved.join(',') || 'none', stack: `[${st.map((k) => arr[k]).join(',')}]` },
        narration: resolved.length ? `${arr[i]} is the Next Greater Element for indices [${resolved.join(', ')}]!` : `No smaller waiting element; pushed ${arr[i]}.`,
        gameStep: i === 3 ? { instruction: `Next Greater Element for 14 in [${arr.join(', ')}]?`, type: 'choose-option', targets: [], options: [{ id: '26', label: '26' }, { id: '12', label: '12' }], correctOptionId: '26', hint: '12 < 14; first larger value to the right is 26.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #66 Largest Rectangle in Histogram
const histCode = makeCodeMap(
  ['def largest_rect(h):', '    st, best = [], 0', '    for i, x in enumerate(h + [0]):', '        while st and h[st[-1]] > x:', '            ht = h[st.pop()]', '            w = i if not st else i - st[-1] - 1', '            best = max(best, ht * w)', '        st.append(i)', '    return best'],
  ['fn largest_rect(h: &[i32]) -> i32 {', '    // monotonic increasing stack computes max width per popped height', '    best', '}'],
  ['// Pop taller bars when shorter bar arrives; width = i - st.top - 1'],
  ['// Pop taller bars when shorter bar arrives; width = i - st.top - 1'],
  ['// Pop taller bars when shorter bar arrives; width = i - st.top - 1']
);
const largestHistogram = buildEngine(
  { catalogNumber: 66, id: 'largest-rectangle-histogram', name: 'Largest Rectangle in Histogram', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Skyline Maximizer', tags: ['monotonic-stack', 'geometry', 'hard'], summary: 'Uses a monotonic increasing stack of bar indices to compute each bar’s widest possible rectangle immediately when a shorter bar arrives.', pseudocode: ['for i in 0..n (append sentinel 0):', '  while st and h[st.top] > h[i]:', '    pop ht; w ← i - st.top - 1; best ← max(best, ht * w)'] },
  histCode, 'array', { array: [12, 30, 50, 60, 20, 40, 25] },
  (input) => {
    const h = sanitizeNumberArray(input.array, [12, 30, 50, 60, 20, 40, 25], 3, 10);
    const st: number[] = []; let best = 0; const rec = createTraceRecorder('array', histCode);
    const ext = [...h, 0];
    for (let i = 0; i < ext.length; i++) {
      while (st.length && h[st[st.length - 1]] > ext[i]) {
        const idx = st.pop()!; const ht = h[idx];
        const w = st.length === 0 ? i : i - st[st.length - 1] - 1;
        const area = ht * w; if (area > best) best = area;
        rec.push({
          arrayState: h, highlights: [{ id: idx, role: 'sorted' }], line: 7, cmp: 1,
          variables: { poppedBar: `[${idx}]=${ht}`, width: w, area, bestArea: best }, narration: `Rectangle for height ${ht} × width ${w} = ${area}. Best = ${best}.`,
          gameStep: idx === 2 ? { instruction: 'Why do we append a sentinel height 0 at the end of the histogram?', type: 'choose-option', targets: [idx], options: [{ id: 'flush', label: 'Flush remaining bars off stack' }, { id: 'sort', label: 'Sort bars descending' }], correctOptionId: 'flush', hint: '0 is shorter than every bar, forcing all final rectangles to evaluate.', xpReward: 30 } : undefined,
        });
      }
      st.push(i);
    }
    return rec.getFrames();
  }
);

// #67 Shunting-Yard Algorithm
const syCode = makeCodeMap(
  ['def infix_to_postfix(expr):', '    out, ops = [], []', '    for tok in expr:', '        if tok.isalnum(): out.append(tok)', '        elif tok in "+-*/":', '            while ops and prec(ops[-1]) >= prec(tok): out.append(ops.pop())', '            ops.append(tok)', '    return out + ops[::-1]'],
  ['// Dijkstra Shunting-Yard: route operands to output, operators by precedence onto stack'],
  ['// Dijkstra Shunting-Yard: route operands to output, operators by precedence onto stack'],
  ['// Dijkstra Shunting-Yard: route operands to output, operators by precedence onto stack'],
  ['// Dijkstra Shunting-Yard: route operands to output, operators by precedence onto stack']
);
const shuntingYard = buildEngine(
  { catalogNumber: 67, id: 'shunting-yard', name: 'Shunting-Yard Algorithm (Infix to Postfix)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'stack-queue', gameModeTitle: 'Expression Parser', tags: ['dijkstra', 'parser', 'rpn'], summary: "Dijkstra's classic operator-stack parser converts infix math like A+B*C into Reverse Polish Notation (Postfix) ABC*+.", pseudocode: ['operand → emit to output', 'operator → pop >= precedence ops, then push'] },
  syCode, 'expression', { text: 'A+B*C-D' },
  (input) => {
    const raw = (input.text ?? 'A+B*C-D').toUpperCase().replace(/[^A-Z0-9+\-*/() ]/g, '').trim() || 'A+B*C-D';
    const tokens = raw.includes(' ') ? raw.split(/\s+/).filter(Boolean) : (raw.match(/[A-Z]+|\d+|[+\-*/()]/g) ?? ['A', '+', 'B', '*', 'C']);
    const prec: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2 };
    const ops: string[] = []; const out: string[] = [];
    const rec = createTraceRecorder('stack-queue', syCode);
    let asked = false;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      if (t === '(') {
        ops.push(t);
      } else if (t === ')') {
        while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()!);
        if (ops.length && ops[ops.length - 1] === '(') ops.pop();
      } else if (!prec[t]) {
        out.push(t);
      } else {
        while (ops.length && prec[ops[ops.length - 1]] >= prec[t]) out.push(ops.pop()!);
        ops.push(t);
      }
      const askNow = !asked && (prec[t] !== undefined || i === tokens.length - 1);
      if (askNow) asked = true;
      rec.push({
        graphState: { nodes: [], edges: [], queueOrStack: ops }, activePointers: { i }, highlights: [{ id: i, role: prec[t] ? 'active' : 'sorted' }], line: prec[t] ? 6 : 4, swp: 1,
        variables: { stream: tokens.join(' '), token: t, output: out.join(' '), opsStack: ops.join(' ') || 'empty' },
        narration: `Token '${t}': output = "${out.join(' ')}", ops = [${ops.join(' ')}].`,
        gameStep: askNow ? { instruction: `Infix Shunting-Yard: when '*' arrives with '+' on stack, does '*' pop '+'?`, type: 'choose-option', targets: [], options: [{ id: 'no', label: 'No — * has higher precedence' }, { id: 'yes', label: 'Yes — pop + first' }], correctOptionId: 'no', hint: 'Only pop operators with >= precedence than the incoming one.', xpReward: 30 } : undefined,
      });
    }
    while (ops.length) out.push(ops.pop()!);
    rec.push({ graphState: { nodes: [], edges: [], queueOrStack: [] }, line: 8, variables: { stream: tokens.join(' '), postfix: out.join(' ') }, narration: `Shunting-Yard complete! Postfix: ${out.join(' ')}.` });
    return rec.getFrames();
  }
);

// #68 Postfix Expression Evaluation
const pfCode = makeCodeMap(
  ['def eval_postfix(tokens):', '    st = []', '    for tok in tokens:', '        if tok.isdigit(): st.append(int(tok))', '        else: b, a = st.pop(), st.pop(); st.append(apply(a, tok, b))', '    return st[0]'],
  ['// Push operands; on operator pop b, a and push (a op b)'],
  ['// Push operands; on operator pop b, a and push (a op b)'],
  ['// Push operands; on operator pop b, a and push (a op b)'],
  ['// Push operands; on operator pop b, a and push (a op b)']
);
const postfixEval = buildEngine(
  { catalogNumber: 68, id: 'postfix-evaluation', name: 'Postfix Expression Evaluation', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'stack-queue', gameModeTitle: 'RPN Evaluator', tags: ['rpn', 'stack', 'evaluator'], summary: 'Evaluates Reverse Polish Notation expressions cleanly left-to-right without parentheses or precedence rules.', pseudocode: ['number → push onto stack', 'operator → pop b, pop a, push (a op b)'] },
  pfCode, 'expression', { text: '5 3 2 * +' },
  (input) => {
    const raw = (input.text ?? '5 3 2 * +').trim();
    const parsed = raw.split(/\s+/).filter((t) => /^\d+$/.test(t) || /^[+\-*/]$/.test(t));
    const tokens = parsed.length >= 3 && parsed.some((t) => /^[+\-*/]$/.test(t)) ? parsed : ['5', '3', '2', '*', '+'];
    const st: number[] = []; const rec = createTraceRecorder('stack-queue', pfCode);
    let asked = false;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i];
      let note = '';
      if (/^\d+$/.test(t)) {
        st.push(Number(t));
        note = `Pushed operand ${t} → stack = [${st.join(', ')}].`;
      } else if (st.length >= 2) {
        const b = st.pop()!, a = st.pop()!;
        const r = t === '+' ? a + b : t === '*' ? a * b : t === '/' ? (b !== 0 ? Math.trunc(a / b) : 0) : a - b;
        st.push(r);
        note = `Popped ${a} and ${b}, applied '${t}' → pushed ${r}.`;
      } else {
        note = `Insufficient operands for '${t}'; skipped.`;
      }
      const isOp = !/^\d+$/.test(t);
      const askNow = !asked && isOp;
      if (askNow) asked = true;
      rec.push({
        graphState: { nodes: [], edges: [], queueOrStack: st.map(String) }, activePointers: { i }, highlights: [{ id: i, role: isOp ? 'active' : 'sorted' }], line: isOp ? 5 : 4, swp: 1,
        variables: { stream: tokens.join(' '), token: t, stack: `[${st.join(', ')}]` }, narration: note,
        gameStep: askNow ? { instruction: `When evaluating an operator '${t}', which operand pops first from the stack?`, type: 'choose-option', targets: [], options: [{ id: 'b', label: 'Right operand (b)' }, { id: 'a', label: 'Left operand (a)' }], correctOptionId: 'b', hint: 'Top of stack is the most recently pushed right operand (a op b).', xpReward: 25 } : undefined,
      });
    }
    rec.push({ graphState: { nodes: [], edges: [], queueOrStack: st.map(String) }, line: 6, variables: { stream: tokens.join(' '), result: st[st.length - 1] ?? 0 }, narration: `Evaluation complete! Final result = ${st[st.length - 1] ?? 0}.` });
    return rec.getFrames();
  }
);

// #69 Sliding Window Maximum (Monotonic Deque)
const swmCode = makeCodeMap(
  ['def max_sliding_window(nums, k):', '    dq, out = deque(), []', '    for i, x in enumerate(nums):', '        if dq and dq[0] <= i - k: dq.popleft()', '        while dq and nums[dq[-1]] <= x: dq.pop()', '        dq.append(i)', '        if i >= k - 1: out.append(nums[dq[0]])', '    return out'],
  ['// Monotonic decreasing deque stores indices of window maximum candidates'],
  ['// Monotonic decreasing deque stores indices of window maximum candidates'],
  ['// Monotonic decreasing deque stores indices of window maximum candidates'],
  ['// Monotonic decreasing deque stores indices of window maximum candidates']
);
const slidingWindowMax = buildEngine(
  { catalogNumber: 69, id: 'sliding-window-maximum', name: 'Sliding Window Maximum (Monotonic Deque)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(k)', visualType: 'array', gameModeTitle: 'Deque Crest', tags: ['monotonic-deque', 'sliding-window', 'hard'], summary: 'Computes the maximum of every k-sized window in O(n) total time by keeping candidate indices in descending order inside a Deque.', pseudocode: ['evict expired front index <= i - k', 'pop smaller back values <= A[i]', 'push i; answer is A[dq.front]'] },
  swmCode, 'array', { array: [14, 32, 18, 52, 29, 44, 21, 38] },
  (input) => {
    const arr = sanitizeNumberArray(input.array, [14, 32, 18, 52, 29, 44, 21, 38], 4, 10);
    const k = 3, dq: number[] = [], out: number[] = [];
    const rec = createTraceRecorder('array', swmCode);
    for (let i = 0; i < arr.length; i++) {
      if (dq.length && dq[0] <= i - k) dq.shift();
      while (dq.length && arr[dq[dq.length - 1]] <= arr[i]) dq.pop();
      dq.push(i);
      if (i >= k - 1) out.push(arr[dq[0]]);
      rec.push({
        arrayState: arr, activePointers: { i, max: dq[0] }, highlights: [{ id: dq[0], role: 'sorted' }, { id: i, role: 'active' }], line: 7, cmp: 1,
        variables: { i, k, dequeVals: `[${dq.map((idx) => arr[idx]).join(', ')}]`, output: `[${out.join(', ')}]` },
        narration: `i=${i}: deque front holds max ${arr[dq[0]]} at [${dq[0]}].`,
        gameStep: i === k ? { instruction: `Which end of the Monotonic Deque always holds the current window's maximum?`, type: 'choose-option', targets: [dq[0]], options: [{ id: 'front', label: 'Front (Left)' }, { id: 'back', label: 'Back (Right)' }], correctOptionId: 'front', hint: 'Smaller values are popped from the back, keeping largest at the front.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #70 Balanced Parentheses Validation
const bpCode = makeCodeMap(
  ['def is_valid(s):', '    stack, pairs = [], {")":"(", "]":"[", "}":"{"}', '    for ch in s:', '        if ch in "([{": stack.append(ch)', '        elif not stack or stack.pop() != pairs[ch]: return False', '    return len(stack) == 0'],
  ['fn is_valid(s: &str) -> bool { /* LIFO match */ true }'],
  ['bool isValid(const char* s) { /* LIFO match */ return true; }'],
  ['static bool IsValid(string s) { /* LIFO match */ return true; }'],
  ['static boolean isValid(String s) { /* LIFO match */ return true; }']
);
const balancedParens = buildEngine(
  { catalogNumber: 70, id: 'balanced-parentheses', name: 'Balanced Parentheses Validation', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'stack-queue', gameModeTitle: 'Stack Guardian', tags: ['stack', 'lifo', 'parsing'], summary: 'Validates nested brackets by pushing openers onto a LIFO stack and popping to match each closing delimiter.', pseudocode: ['opener → push', 'closer → match & pop top', 'valid iff stack empty at end'] },
  bpCode, 'stack-brackets', { brackets: '{[()]}' },
  (input) => {
    const expr = (input.brackets ?? '{[()]}').replace(/[^()[\]{}]/g, '').slice(0, 12) || '{[()]}';
    const pairs: Record<string, string> = { ')': '(', ']': '[', '}': '{' };
    const st: string[] = []; const rec = createTraceRecorder('stack-queue', bpCode);
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i]; const isOpen = '([{'.includes(ch);
      const top = st.length ? st[st.length - 1] : 'EMPTY';
      const ok = !isOpen && st.length > 0 && st[st.length - 1] === pairs[ch];
      rec.push({
        graphState: { nodes: [], edges: [], queueOrStack: st }, activePointers: { i }, highlights: [{ id: i, role: 'active' }], line: isOpen ? 4 : 5, cmp: 1,
        variables: { stream: expr, ch, top }, narration: isOpen ? `Push '${ch}'.` : `Match '${ch}' with top '${top}'.`,
        gameStep: i <= 3 ? { instruction: `Token='${ch}', top='${top}'. Operation?`, type: 'choose-option', targets: [], options: [{ id: 'push', label: 'Push' }, { id: 'pop', label: 'Pop & Match' }, { id: 'err', label: 'Mismatch Error' }], correctOptionId: isOpen ? 'push' : ok ? 'pop' : 'err', hint: 'Match closing delimiters against the most recent opener.', xpReward: 25 } : undefined,
      });
      if (isOpen) st.push(ch); else if (ok) st.pop(); else { rec.push({ graphState: { nodes: [], edges: [], queueOrStack: st }, highlights: [{ id: i, role: 'error' }], line: 5, variables: { stream: expr, valid: false }, narration: `Mismatch at '${ch}' → INVALID.` }); return rec.getFrames(); }
    }
    rec.push({ graphState: { nodes: [], edges: [], queueOrStack: st }, highlights: expr.split('').map((_, idx) => ({ id: idx, role: st.length === 0 ? 'sorted' : 'error' })), line: 6, variables: { stream: expr, valid: st.length === 0 }, narration: st.length === 0 ? `Expression "${expr}" is BALANCED!` : 'Unclosed brackets left → INVALID.' });
    return rec.getFrames();
  }
);

export const CAT05_STACKS_QUEUES_ENGINES: AlgorithmEngine[] = [
  stackOps, circularQueue, dequeEngine, minMaxStack, monoIncreasingStack, monoDecreasingStack,
  nextGreaterElement, largestHistogram, shuntingYard, postfixEval, slidingWindowMax, balancedParens,
];
