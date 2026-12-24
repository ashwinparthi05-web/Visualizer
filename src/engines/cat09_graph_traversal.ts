import { AlgorithmEngine, GraphEdge, GraphNode, GraphPresetKey } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'Graph Traversal & Connectivity';

export interface GraphPresetDefinition {
  label: string;
  nodes: GraphNode[];
  edges: GraphEdge[];
}

export const GRAPH_PRESETS: Record<GraphPresetKey, GraphPresetDefinition> = {
  classic: {
    label: 'Classic Network',
    nodes: [
      { id: 'A', label: 'A', x: 160, y: 280 },
      { id: 'B', label: 'B', x: 380, y: 120 },
      { id: 'C', label: 'C', x: 380, y: 440 },
      { id: 'D', label: 'D', x: 640, y: 120 },
      { id: 'E', label: 'E', x: 640, y: 440 },
      { id: 'F', label: 'F', x: 850, y: 280 },
    ],
    edges: [
      { from: 'A', to: 'B', weight: 4 },
      { from: 'A', to: 'C', weight: 2 },
      { from: 'B', to: 'C', weight: 1 },
      { from: 'B', to: 'D', weight: 5 },
      { from: 'C', to: 'E', weight: 8 },
      { from: 'C', to: 'D', weight: 10 },
      { from: 'D', to: 'E', weight: 2 },
      { from: 'D', to: 'F', weight: 6 },
      { from: 'E', to: 'F', weight: 3 },
    ],
  },
  diamond: {
    label: 'Diamond Shortcut',
    nodes: [
      { id: 'A', label: 'A', x: 150, y: 280 },
      { id: 'B', label: 'B', x: 400, y: 110 },
      { id: 'C', label: 'C', x: 400, y: 280 },
      { id: 'D', label: 'D', x: 400, y: 450 },
      { id: 'E', label: 'E', x: 670, y: 190 },
      { id: 'F', label: 'F', x: 670, y: 370 },
      { id: 'G', label: 'G', x: 870, y: 280 },
    ],
    edges: [
      { from: 'A', to: 'B', weight: 3 },
      { from: 'A', to: 'C', weight: 2 },
      { from: 'A', to: 'D', weight: 6 },
      { from: 'B', to: 'E', weight: 4 },
      { from: 'C', to: 'E', weight: 1 },
      { from: 'C', to: 'F', weight: 5 },
      { from: 'D', to: 'F', weight: 2 },
      { from: 'E', to: 'G', weight: 6 },
      { from: 'F', to: 'G', weight: 2 },
    ],
  },
  mesh: {
    label: 'Dense Mesh',
    nodes: [
      { id: 'A', label: 'A', x: 180, y: 160 },
      { id: 'B', label: 'B', x: 480, y: 95 },
      { id: 'C', label: 'C', x: 800, y: 160 },
      { id: 'D', label: 'D', x: 180, y: 420 },
      { id: 'E', label: 'E', x: 480, y: 485 },
      { id: 'F', label: 'F', x: 800, y: 420 },
    ],
    edges: [
      { from: 'A', to: 'B', weight: 3 },
      { from: 'A', to: 'D', weight: 4 },
      { from: 'A', to: 'E', weight: 7 },
      { from: 'B', to: 'C', weight: 5 },
      { from: 'B', to: 'E', weight: 2 },
      { from: 'C', to: 'F', weight: 3 },
      { from: 'D', to: 'E', weight: 2 },
      { from: 'E', to: 'F', weight: 4 },
      { from: 'B', to: 'F', weight: 9 },
    ],
  },
};

export function getPresetAdj(preset: GraphPresetDefinition): Record<string, Array<{ to: string; weight: number }>> {
  const adj: Record<string, Array<{ to: string; weight: number }>> = {};
  for (const n of preset.nodes) adj[n.id] = [];
  for (const e of preset.edges) {
    adj[e.from].push({ to: e.to, weight: e.weight ?? 1 });
    adj[e.to].push({ to: e.from, weight: e.weight ?? 1 });
  }
  for (const k of Object.keys(adj)) adj[k].sort((a, b) => a.to.localeCompare(b.to));
  return adj;
}

const gMatch = (e: GraphEdge, a: string, b: string) => (e.from === a && e.to === b) || (e.from === b && e.to === a);
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);
const pickStart = (preset: GraphPresetDefinition, start?: string) =>
  preset.nodes.some((n) => n.id === start) ? start! : preset.nodes[0].id;
const pickGoal = (preset: GraphPresetDefinition, start: string) => {
  const rev = [...preset.nodes].reverse();
  return rev.find((n) => n.id !== start)?.id ?? preset.nodes[preset.nodes.length - 1].id;
};

function getDagAdj(preset: GraphPresetDefinition): { adj: Record<string, string[]>; edges: GraphEdge[] } {
  const adj: Record<string, string[]> = {};
  for (const n of preset.nodes) adj[n.id] = [];
  const edges: GraphEdge[] = preset.edges.map((e) => {
    const [u, v] = e.from.localeCompare(e.to) < 0 ? [e.from, e.to] : [e.to, e.from];
    adj[u].push(v);
    return { from: u, to: v, directed: true };
  });
  for (const k of Object.keys(adj)) adj[k].sort();
  return { adj, edges };
}

function getSccGraph(preset: GraphPresetDefinition): { adj: Record<string, string[]>; edges: GraphEdge[] } {
  const { adj, edges } = getDagAdj(preset);
  const ids = preset.nodes.map((n) => n.id);
  const backPairs: Array<[string, string]> = [];
  if (ids.length >= 3) backPairs.push([ids[2], ids[0]]);
  if (ids.length >= 5) backPairs.push([ids[ids.length - 1], ids[ids.length - 2]]);
  for (const [u, v] of backPairs) {
    if (!adj[u].includes(v)) {
      adj[u].push(v);
      edges.push({ from: u, to: v, directed: true });
    }
  }
  return { adj, edges };
}

// #117 BFS
const bfsCode = makeCodeMap(
  ['def bfs(graph, start):', '    visited, q = {start}, deque([start])', '    while q:', '        u = q.popleft()', '        for v in graph[u]:', '            if v not in visited:', '                visited.add(v); q.append(v)'],
  ['fn bfs(g: &Adj, s: &str) { /* FIFO queue level traversal */ }'],
  ['void bfs(Adj* g, int s) { /* FIFO queue level traversal */ }'],
  ['static void Bfs(Adj g, string s) { /* FIFO queue level traversal */ }'],
  ['static void bfs(Adj g, String s) { /* FIFO queue level traversal */ }']
);
const bfs = buildEngine(
  { catalogNumber: 117, id: 'bfs', name: 'Breadth-First Search (BFS)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Wavefront Explorer', tags: ['queue', 'shortest-hops', 'traversal'], summary: 'Explores vertices level by level using a FIFO queue, finding shortest paths in unweighted graphs.', pseudocode: ['visited ← {start}; queue ← [start]', 'while queue: pop u; enqueue unvisited neighbors'] },
  bfsCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const adj = getPresetAdj(preset);
    const vis = new Set([start]), order = [start], q = [start], dist: Record<string, number> = { [start]: 0 };
    const rec = createTraceRecorder('graph', bfsCode);
    while (q.length) {
      const u = q[0];
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] ?? '∞' })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to })), queueOrStack: q, visited: order },
        highlights: order.map((id) => ({ id, role: q.includes(id) ? 'frontier' : 'visited' })), line: 4,
        variables: { front: u, queue: `[${q.join(', ')}]` }, narration: `Dequeue ${u} from FIFO front.`,
        gameStep: order.length <= 3 ? { instruction: `Queue: [${q.join(', ')}]. Click the node dequeued next!`, type: 'select-node', targets: [u], hint: `FIFO always dequeues front node ${u}.`, xpReward: 25 } : undefined,
      });
      q.shift();
      for (const { to: v } of adj[u]) {
        if (!vis.has(v)) {
          vis.add(v); order.push(v); dist[v] = dist[u] + 1; q.push(v);
          rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] ?? '∞' })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v) })), queueOrStack: q, visited: order }, highlights: [{ id: u, role: 'active' }, { id: v, role: 'swap' }], line: 7, cmp: 1, variables: { discovered: v, hops: dist[v] }, narration: `Discovered ${v} at hop distance ${dist[v]}.` });
        }
      }
    }
    return rec.getFrames();
  }
);

// #118 DFS
const dfsCode = makeCodeMap(
  ['def dfs(u):', '    visited.add(u)', '    for v in graph[u]:', '        if v not in visited: dfs(v)'],
  ['fn dfs(u: &str) { /* recursive deep exploration */ }'],
  ['void dfs(int u) { /* recursive deep exploration */ }'],
  ['static void Dfs(string u) { /* recursive deep exploration */ }'],
  ['static void dfs(String u) { /* recursive deep exploration */ }']
);
const dfs = buildEngine(
  { catalogNumber: 118, id: 'dfs', name: 'Depth-First Search (DFS)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Deep Diver', tags: ['stack', 'recursion', 'backtracking'], summary: 'Plunges as deep as possible along each branch before backtracking via recursion or an explicit LIFO stack.', pseudocode: ['visited.add(u)', 'for v in adj[u]: if v not visited: dfs(v)'] },
  dfsCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const adj = getPresetAdj(preset);
    const vis = new Set<string>(), order: string[] = [], stack: string[] = [];
    const rec = createTraceRecorder('graph', dfsCode);
    const go = (u: string) => {
      vis.add(u); order.push(u); stack.push(`dfs(${u})`);
      rec.push({
        graphState: { nodes: preset.nodes, edges: preset.edges.map((e) => ({ from: e.from, to: e.to })), queueOrStack: [...stack], visited: order },
        highlights: order.map((id, i) => ({ id, role: i === order.length - 1 ? 'active' : 'sorted' })), line: 2, callStack: stack,
        variables: { visiting: u, order: order.join(' → ') }, narration: `DFS entered ${u}. Stack depth = ${stack.length}.`,
        gameStep: order.length === 2 ? { instruction: 'Which data structure implicitly drives recursive DFS?', type: 'choose-option', targets: [u], options: [{ id: 'stack', label: 'LIFO Stack' }, { id: 'queue', label: 'FIFO Queue' }], correctOptionId: 'stack', hint: 'Recursion pushes frames onto the call stack.', xpReward: 20 } : undefined,
      });
      for (const { to: v } of adj[u]) if (!vis.has(v)) go(v);
      stack.pop();
    };
    go(start);
    return rec.getFrames();
  }
);

// #119 Bidirectional BFS
const biBfsCode = c5(['def bidir_bfs(g, start, goal):', '    qF, qB = [start], [goal]', '    while qF and qB:', '        expand smaller frontier', '        if frontF & frontB: return meet'], '// Meet in the middle halves search radius');
const bidirectionalBfs = buildEngine(
  { catalogNumber: 119, id: 'bidirectional-bfs', name: 'Bidirectional BFS', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(b^(d/2))', average: 'O(b^(d/2))', worst: 'O(b^(d/2))' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Twin Wavefronts', tags: ['bfs', 'meet-in-middle', 'shortest-path'], summary: 'Expands two BFS frontiers simultaneously from start and target until they collide in the middle, cutting explored nodes exponentially.', pseudocode: ['advance smaller frontier until frontA ∩ frontB ≠ ∅'] },
  biBfsCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const goal = pickGoal(preset, start);
    const adj = getPresetAdj(preset);
    const visF = new Set([start]), visB = new Set([goal]);
    const qF = [start], qB = [goal];
    const rec = createTraceRecorder('graph', biBfsCode);
    let meet: string | null = null;
    rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === start ? 'SRC' : n.id === goal ? 'DST' : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to })), queueOrStack: [`F:${start}`, `B:${goal}`], visited: [start, goal] }, highlights: [{ id: start, role: 'active' }, { id: goal, role: 'pivot' }], line: 2, variables: { start, goal }, narration: `Seed forward frontier at ${start} and backward frontier at ${goal}.` });
    while (qF.length && qB.length && !meet) {
      const expandF = qF.length <= qB.length;
      const u = (expandF ? qF : qB).shift()!;
      const own = expandF ? visF : visB;
      const other = expandF ? visB : visF;
      for (const { to: v } of adj[u]) {
        if (other.has(v)) {
          meet = v;
          rec.push({
            graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === v ? 'MEET' : visF.has(n.id) ? 'F' : visB.has(n.id) ? 'B' : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v), selected: visF.has(e.from) && visF.has(e.to) })), queueOrStack: [...qF.map((x) => `F:${x}`), ...qB.map((x) => `B:${x}`)], visited: [...Array.from(visF), ...Array.from(visB)] },
            highlights: [{ id: v, role: 'sorted' }, { id: u, role: 'active' }], line: 5, cmp: 1,
            variables: { meetingNode: v, frontier: expandF ? 'Forward' : 'Backward' }, narration: `Frontiers collided at ${v} via ${u}—shortest path bridged!`,
            gameStep: { instruction: 'When start & goal frontiers meet in the middle, explored work drops from O(b^d) to:', type: 'choose-option', targets: [v], options: [{ id: 'half', label: 'O(b^(d/2))' }, { id: 'sq', label: 'O(b^(2d))' }], correctOptionId: 'half', hint: 'Two half-radius spheres are vastly smaller than one full sphere.', xpReward: 30 },
          });
          break;
        }
        if (!own.has(v)) {
          own.add(v); (expandF ? qF : qB).push(v);
          rec.push({
            graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: visF.has(n.id) ? 'F' : visB.has(n.id) ? 'B' : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v) })), queueOrStack: [...qF.map((x) => `F:${x}`), ...qB.map((x) => `B:${x}`)], visited: Array.from(new Set([...Array.from(visF), ...Array.from(visB)])) },
            highlights: [{ id: u, role: expandF ? 'active' : 'pivot' }, { id: v, role: 'compare' }], line: 4, cmp: 1,
            variables: { expanding: expandF ? 'Forward' : 'Backward', from: u, to: v }, narration: `${expandF ? 'Forward' : 'Backward'} BFS expanded ${u} → ${v}.`,
          });
        }
      }
    }
    return rec.getFrames();
  }
);

// #120 IDDFS
const iddfsCode = c5(['def iddfs(start, goal):', '    for limit in range(max_depth):', '        if dls(start, goal, limit): return True'], '// Depth-limited DFS repeated for limit=0,1,2...');
const iddfs = buildEngine(
  { catalogNumber: 120, id: 'iddfs', name: 'Iterative Deepening DFS (IDDFS)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(b^d)', average: 'O(b^d)', worst: 'O(b^d)' }, spaceComplexity: 'O(d)', visualType: 'graph', gameModeTitle: 'Depth-Capped Search', tags: ['dfs', 'memory-efficient', 'optimal'], summary: 'Runs depth-limited DFS repeatedly for depth = 0, 1, 2, ... combining BFS optimality with DFS O(d) memory.', pseudocode: ['for limit in 0..∞: dls(start, limit)'] },
  iddfsCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const goal = pickGoal(preset, start);
    const adj = getPresetAdj(preset);
    const rec = createTraceRecorder('graph', iddfsCode);
    let found = false;
    for (let limit = 0; limit <= 4 && !found; limit++) {
      const seen = new Set<string>();
      const order: string[] = [];
      const stack: string[] = [];
      const dls = (u: string, d: number): boolean => {
        seen.add(u); order.push(u); stack.push(u);
        if (u === goal) return true;
        if (d >= limit) { stack.pop(); return false; }
        for (const { to: v } of adj[u]) {
          if (!seen.has(v)) {
            if (dls(v, d + 1)) return true;
          }
        }
        stack.pop();
        return false;
      };
      found = dls(start, 0);
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === goal ? 'GOAL' : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, selected: seen.has(e.from) && seen.has(e.to) })), queueOrStack: order, visited: order },
        highlights: order.map((id) => ({ id, role: id === goal && found ? 'sorted' : 'active' })), line: 3, cmp: order.length,
        variables: { depthLimit: limit, goal, found, visited: order.join(' → ') },
        narration: found ? `Depth limit ${limit}: reached goal ${goal}! Path: ${stack.join(' → ')}.` : `Depth limit ${limit}: explored [${order.join(', ')}] — goal not within depth ${limit}.`,
        gameStep: found ? { instruction: 'What major advantage does IDDFS have over standard BFS?', type: 'choose-option', targets: [goal], options: [{ id: 'mem', label: 'O(d) linear memory instead of O(b^d)' }, { id: 'wt', label: 'Handles negative weights' }], correctOptionId: 'mem', hint: 'Most nodes live on the deepest frontier level anyway.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #121 0-1 BFS
const z1Code = c5(['def bfs_01(g, start):', '    dq = deque([start]); dist[start] = 0', '    while dq:', '        u = dq.popleft()', '        if w == 0: dq.appendleft(v)', '        else: dq.append(v)'], '// 0-weight to front, 1-weight to back');
const zeroOneBfs = buildEngine(
  { catalogNumber: 121, id: 'zero-one-bfs', name: '0-1 BFS (Deque)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Deque Shortest Path', tags: ['deque', '0-1-weights', 'linear'], summary: 'Finds shortest paths in graphs with edge weights strictly in {0, 1} using a Deque: weight-0 pushes front, weight-1 pushes back.', pseudocode: ['if w == 0: deque.push_front(v) else deque.push_back(v)'] },
  z1Code, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const binEdges = preset.edges.map((e) => ({ ...e, weight: (e.weight ?? 1) % 2 }));
    const adj: Record<string, Array<{ to: string; weight: number }>> = {};
    preset.nodes.forEach((n) => { adj[n.id] = []; });
    binEdges.forEach((e) => { adj[e.from].push({ to: e.to, weight: e.weight }); adj[e.to].push({ to: e.from, weight: e.weight }); });
    const dist: Record<string, number> = {}; preset.nodes.forEach((n) => { dist[n.id] = Infinity; });
    dist[start] = 0;
    const dq = [start];
    const done = new Set<string>();
    const rec = createTraceRecorder('graph', z1Code);
    let asked = false;
    while (dq.length && rec.count() < 16) {
      const u = dq.shift()!;
      if (done.has(u)) continue;
      done.add(u);
      for (const { to: v, weight: w } of adj[u]) {
        if (dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          if (w === 0) dq.unshift(v); else dq.push(v);
          const askNow = !asked && w === 0;
          if (askNow) asked = true;
          rec.push({
            graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })), edges: binEdges.map((e) => ({ from: e.from, to: e.to, weight: e.weight, active: gMatch(e, u, v) })), queueOrStack: [...dq], visited: Array.from(done) },
            highlights: [{ id: u, role: 'active' }, { id: v, role: w === 0 ? 'sorted' : 'compare' }], line: w === 0 ? 5 : 6, cmp: 1, swp: 1,
            variables: { edge: `${u}→${v} (w=${w})`, pushSide: w === 0 ? 'FRONT' : 'BACK', newDist: dist[v] },
            narration: `Relaxed ${u}→${v} (w=${w}): dist[${v}]=${dist[v]}, pushed to deque ${w === 0 ? 'FRONT' : 'BACK'}!`,
            gameStep: askNow ? { instruction: 'When relaxing an edge of weight 0 in 0-1 BFS, where do we push v?', type: 'choose-option', targets: [v], options: [{ id: 'front', label: 'Front of Deque' }, { id: 'back', label: 'Back of Deque' }], correctOptionId: 'front', hint: 'Keeps the deque sorted by distance without a priority queue!', xpReward: 30 } : undefined,
          });
        }
      }
    }
    if (!asked) {
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })), edges: binEdges, visited: Array.from(done) },
        highlights: Array.from(done).map((id) => ({ id, role: 'sorted' })), line: 6, variables: { done: true }, narration: '0-1 BFS complete!',
        gameStep: { instruction: 'When relaxing an edge of weight 0 in 0-1 BFS, where do we push v?', type: 'choose-option', targets: [], options: [{ id: 'front', label: 'Front of Deque' }, { id: 'back', label: 'Back of Deque' }], correctOptionId: 'front', hint: 'Keeps the deque sorted by distance without a priority queue!', xpReward: 30 },
      });
    }
    return rec.getFrames();
  }
);

// #122 Multi-Source BFS
const msBfsCode = c5(['def multi_bfs(g, sources):', '    q = deque(sources)', '    for s in sources: dist[s] = 0', '    while q: expand level by level'], '// Seed all origins at dist=0 simultaneously');
const multiSourceBfs = buildEngine(
  { catalogNumber: 122, id: 'multi-source-bfs', name: 'Multi-Source BFS', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Simultaneous Flood', tags: ['bfs', 'multiple-starts', 'grid'], summary: 'Seeds all source nodes into the initial queue simultaneously at distance 0 to compute minimum distance from ANY source in one pass.', pseudocode: ['queue ← all sources at dist 0; run standard BFS'] },
  msBfsCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const s1 = pickStart(preset, input.startNode);
    const s2 = pickGoal(preset, s1);
    const adj = getPresetAdj(preset);
    const dist: Record<string, number> = { [s1]: 0, [s2]: 0 };
    const vis = new Set([s1, s2]);
    const q = [s1, s2];
    const rec = createTraceRecorder('graph', msBfsCode);
    rec.push({
      graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] ?? '∞', badge: vis.has(n.id) ? 'SRC' : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to })), queueOrStack: [...q], visited: [s1, s2] },
      highlights: [{ id: s1, role: 'sorted' }, { id: s2, role: 'sorted' }], line: 3, variables: { sources: `${s1}, ${s2}` }, narration: `Seeded both sources ${s1} and ${s2} at distance 0 simultaneously.`,
      gameStep: { instruction: 'Initial distance assigned to EVERY source node pushed before the loop starts:', type: 'choose-option', targets: [s1, s2], options: [{ id: '0', label: '0' }, { id: 'inf', label: '∞' }], correctOptionId: '0', hint: 'All origins begin spreading simultaneously at time t = 0.', xpReward: 25 },
    });
    while (q.length) {
      const u = q.shift()!;
      for (const { to: v } of adj[u]) {
        if (!vis.has(v)) {
          vis.add(v); dist[v] = dist[u] + 1; q.push(v);
          rec.push({
            graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] ?? '∞' })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v) })), queueOrStack: [...q], visited: Array.from(vis) },
            highlights: [{ id: u, role: 'active' }, { id: v, role: 'swap' }], line: 4, cmp: 1, variables: { from: u, discovered: v, nearestDist: dist[v] }, narration: `Wavefront reached ${v} from ${u} at min distance ${dist[v]}.`,
          });
        }
      }
    }
    return rec.getFrames();
  }
);

// #123 Flood Fill
const ffCode = c5(['def flood_fill(u, new_color):', '    if color[u] != old: return', '    color[u] = new_color', '    for v in neighbors(u): flood_fill(v, new_color)'], '// Recolor connected matching region');
const floodFill = buildEngine(
  { catalogNumber: 123, id: 'flood-fill', name: 'Flood Fill Algorithm', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Region Painter', tags: ['bfs', 'dfs', 'paint-bucket'], summary: 'Recolors every contiguous cell/node matching the starting color using BFS or DFS (the classic paint-bucket tool).', pseudocode: ['recolor connected region matching original color'] },
  ffCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const adj = getPresetAdj(preset);
    const wall = preset.nodes.find((n) => n.id !== start && n.id === preset.nodes[preset.nodes.length - 1].id)?.id;
    const painted = new Set<string>([start]);
    const q = [start];
    const rec = createTraceRecorder('graph', ffCode);
    let asked = false;
    while (q.length) {
      const u = q.shift()!;
      const askNow = !asked && (painted.size >= 2 || q.length === 0);
      if (askNow) asked = true;
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === wall ? 'WALL' : painted.has(n.id) ? 'NEW' : 'OLD' })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, selected: painted.has(e.from) && painted.has(e.to) })), queueOrStack: [...q], visited: Array.from(painted) },
        highlights: [...Array.from(painted).map((id) => ({ id, role: 'sorted' as const })), ...(wall ? [{ id: wall, role: 'error' as const }] : [])], line: 3, swp: 1,
        variables: { painting: u, regionSize: painted.size, barrier: wall ?? 'none' }, narration: `Recolored node ${u} → NEW. Spreading to matching neighbors (skipping ${wall}).`,
        gameStep: askNow ? { instruction: 'What stops Flood Fill from looping infinitely on adjacent pixels?', type: 'choose-option', targets: [u], options: [{ id: 'vis', label: 'Recoloring / marking visited immediately' }, { id: 'sort', label: 'Sorting coordinates' }], correctOptionId: 'vis', hint: 'Once recolored, it no longer matches the target color.', xpReward: 25 } : undefined,
      });
      for (const { to: v } of adj[u]) {
        if (v !== wall && !painted.has(v)) { painted.add(v); q.push(v); }
      }
    }
    return rec.getFrames();
  }
);

// #124 Bipartite Check (real 2-coloring!)
const bipCode = c5(['def is_bipartite(g, start):', '    color[start] = 0; q = [start]', '    while q:', '        u = q.popleft()', '        for v in g[u]:', '            if v not in color: color[v] = 1 - color[u]', '            elif color[v] == color[u]: return False'], '// Conflict proves an odd-length cycle exists');
const bipartiteCheck = buildEngine(
  { catalogNumber: 124, id: 'bipartite-check', name: 'Bipartite Graph Check (2-Coloring)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Two-Color Verifier', tags: ['2-coloring', 'odd-cycle', 'bfs'], summary: 'Attempts to color every adjacent pair of nodes with opposite colors (0/1); fails iff the graph contains an odd-length cycle.', pseudocode: ['color[v] = 1 - color[u]; conflict → not bipartite'] },
  bipCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const adj = getPresetAdj(preset);
    const color: Record<string, number> = { [start]: 0 };
    const q = [start];
    let conflict: [string, string] | null = null;
    const rec = createTraceRecorder('graph', bipCode);
    rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] !== undefined ? `C${color[n.id]}` : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to })), queueOrStack: [...q], visited: [start] }, highlights: [{ id: start, role: 'active' }], line: 2, variables: { colored: `${start}=C0` }, narration: `Colored start node ${start} with C0.` });
    while (q.length && !conflict) {
      const u = q.shift()!;
      for (const { to: v } of adj[u]) {
        if (color[v] === undefined) {
          color[v] = 1 - color[u]; q.push(v);
          rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] !== undefined ? `C${color[n.id]}` : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v) })), queueOrStack: [...q], visited: Object.keys(color) }, highlights: [{ id: u, role: 'active' }, { id: v, role: 'sorted' }], line: 6, cmp: 1, variables: { node: v, color: `C${color[v]}`, oppositeOf: u }, narration: `Assigned ${v} = C${color[v]} (opposite of ${u}=C${color[u]}).` });
        } else if (color[v] === color[u]) {
          conflict = [u, v];
          rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] !== undefined ? `C${color[n.id]}` : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v) })), visited: Object.keys(color) }, highlights: [{ id: u, role: 'error' }, { id: v, role: 'error' }], line: 7, cmp: 1, variables: { conflict: `${u} & ${v} both C${color[u]}`, bipartite: false }, narration: `CONFLICT! Edge (${u}, ${v}) connects two C${color[u]} nodes → odd cycle found!` });
          break;
        }
      }
    }
    rec.push({
      graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] !== undefined ? `C${color[n.id]}` : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to })), visited: Object.keys(color) },
      highlights: preset.nodes.map((n) => ({ id: n.id, role: conflict ? 'compare' : 'sorted' })), line: 7, variables: { isBipartite: !conflict }, narration: conflict ? 'Result: NOT bipartite (odd cycle detected).' : 'Result: BIPARTITE! Clean 2-coloring succeeded.',
      gameStep: { instruction: 'A graph is bipartite IF AND ONLY IF it contains no:', type: 'choose-option', targets: conflict ?? [], options: [{ id: 'odd', label: 'Odd-length cycle' }, { id: 'even', label: 'Even-length cycle' }], correctOptionId: 'odd', hint: 'Odd cycles force two adjacent vertices to share the same color.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #125 Cycle Detection Undirected
const cuCode = c5(['def has_cycle(u, parent):', '    visited.add(u)', '    for v in g[u]:', '        if v not in visited: has_cycle(v, u)', '        elif v != parent: return True'], '// Visited neighbor != parent proves cycle');
const cycleUndirected = buildEngine(
  { catalogNumber: 125, id: 'cycle-undirected', name: 'Cycle Detection in Undirected Graph', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Back-Edge Detector', tags: ['dfs', 'union-find', 'cycle'], summary: 'Tracks each DFS parent so encountering any visited neighbor other than the direct parent immediately proves a cycle exists.', pseudocode: ['if visited[v] and v != parent: cycle found!'] },
  cuCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = pickStart(preset, input.startNode);
    const adj = getPresetAdj(preset);
    const vis = new Set<string>();
    const rec = createTraceRecorder('graph', cuCode);
    let found: [string, string] | null = null;
    const go = (u: string, parent: string) => {
      if (found) return;
      vis.add(u);
      rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === u ? 'CURR' : n.id === parent ? 'PAR' : undefined })), edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, parent, u) })), visited: Array.from(vis) }, highlights: [{ id: u, role: 'active' }], line: 2, variables: { u, parent: parent || 'none' }, narration: `Enter ${u} (parent=${parent || 'none'}).` });
      for (const { to: v } of adj[u]) {
        if (found) return;
        if (!vis.has(v)) go(v, u);
        else if (v !== parent) {
          found = [u, v];
          rec.push({
            graphState: { nodes: preset.nodes, edges: preset.edges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v) })), visited: Array.from(vis) },
            highlights: [{ id: u, role: 'error' }, { id: v, role: 'error' }], line: 5, cmp: 1, variables: { backEdge: `${u}—${v}`, parent, cycle: true }, narration: `Back-edge ${u}—${v} (v ≠ parent=${parent}) → CYCLE DETECTED!`,
            gameStep: { instruction: 'Why must we ignore v == parent in undirected cycle detection?', type: 'choose-option', targets: [u, v], options: [{ id: 'edge', label: 'Same undirected edge traversed backward is not a cycle' }, { id: 'root', label: 'Root has no neighbors' }], correctOptionId: 'edge', hint: 'Every undirected edge u—v appears in both adj[u] and adj[v].', xpReward: 30 },
          });
          return;
        }
      }
    };
    go(start, '');
    return rec.getFrames();
  }
);

// #126 Cycle Detection Directed
const cdCode = c5(['def has_cycle_dir(u):', '    state[u] = GRAY  # on stack', '    for v in g[u]:', '        if state[v] == GRAY: return True', '        if state[v] == WHITE: has_cycle_dir(v)', '    state[u] = BLACK # done'], '// 3-color DFS detects back-edges to GRAY stack ancestors');
const cycleDirected = buildEngine(
  { catalogNumber: 126, id: 'cycle-directed', name: 'Cycle Detection in Directed Graph', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: '3-Color Sentinel', tags: ['dfs', 'recursion-stack', 'dag'], summary: 'Uses 3 states (0=unvisited, 1=visiting on current stack, 2=done); reaching a state-1 ancestor proves a directed cycle.', pseudocode: ['edge u → v where state[v] == VISITING → cycle!'] },
  cdCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const { adj, edges } = getSccGraph(preset);
    const start = pickStart(preset, input.startNode);
    const color: Record<string, string> = {};
    preset.nodes.forEach((n) => { color[n.id] = 'W'; });
    const rec = createTraceRecorder('graph', cdCode);
    let cycleEdge: [string, string] | null = null;
    const go = (u: string) => {
      if (cycleEdge) return;
      color[u] = 'G';
      rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] === 'G' ? 'GRAY' : color[n.id] === 'B' ? 'BLK' : undefined })), edges, visited: Object.keys(color).filter((k) => color[k] !== 'W') }, highlights: [{ id: u, role: 'active' }], line: 2, variables: { u, state: 'GRAY (on stack)' }, narration: `Marked ${u} = GRAY (currently active on recursion stack).` });
      for (const v of adj[u]) {
        if (cycleEdge) return;
        if (color[v] === 'G') {
          cycleEdge = [u, v];
          rec.push({
            graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] === 'G' ? 'GRAY' : color[n.id] === 'B' ? 'BLK' : undefined })), edges: edges.map((e) => ({ ...e, active: e.from === u && e.to === v })), visited: Object.keys(color).filter((k) => color[k] !== 'W') },
            highlights: [{ id: u, role: 'error' }, { id: v, role: 'error' }], line: 4, cmp: 1, variables: { backEdge: `${u} → ${v}`, targetState: 'GRAY', cycle: true }, narration: `Edge ${u} → ${v} hits GRAY ancestor ${v} → DIRECTED CYCLE FOUND!`,
            gameStep: { instruction: 'Which DFS node color signals a genuine directed cycle (back-edge)?', type: 'choose-option', targets: [v], options: [{ id: 'gray', label: 'GRAY (currently on recursion stack)' }, { id: 'black', label: 'BLACK (already finished)' }], correctOptionId: 'gray', hint: 'Pointing to a finished node can simply be a cross/forward edge in a DAG.', xpReward: 30 },
          });
          return;
        }
        if (color[v] === 'W') go(v);
      }
      color[u] = 'B';
    };
    go(start);
    return rec.getFrames();
  }
);

// #127 Kahn's Topological Sort
const kahnCode = c5(['def kahn(g):', '    q = deque([v for v in g if indeg[v] == 0])', '    while q:', '        u = q.popleft(); order.append(u)', '        for v in g[u]:', '            indeg[v] -= 1', '            if indeg[v] == 0: q.append(v)'], '// Peel zero-indegree sources in BFS order');
const kahnsTopo = buildEngine(
  { catalogNumber: 127, id: 'kahns-topological-sort', name: "Kahn's Algorithm (Topological Sort - BFS)", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Indegree Peeler', tags: ['dag', 'indegree', 'bfs'], summary: 'Repeatedly pops zero-indegree vertices into the linear order and decrements outgoing neighbors; fewer than V popped proves a cycle.', pseudocode: ['enqueue indegree==0; pop u; decrement indegree[v]'] },
  kahnCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const { adj, edges } = getDagAdj(preset);
    const indeg: Record<string, number> = {};
    preset.nodes.forEach((n) => { indeg[n.id] = 0; });
    edges.forEach((e) => { indeg[e.to]++; });
    const q = preset.nodes.map((n) => n.id).filter((id) => indeg[id] === 0);
    const order: string[] = [];
    const rec = createTraceRecorder('graph', kahnCode);
    while (q.length) {
      const u = q.shift()!;
      order.push(u);
      for (const v of adj[u]) {
        indeg[v]--;
        if (indeg[v] === 0) q.push(v);
      }
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `in:${indeg[n.id]}` })), edges: edges.map((e) => ({ ...e, selected: order.includes(e.from), active: e.from === u })), queueOrStack: [...q], visited: [...order] },
        highlights: [...order.map((id) => ({ id, role: 'sorted' as const })), { id: u, role: 'active' }], line: 4, cmp: adj[u].length,
        variables: { popped: u, topoOrder: order.join(' → '), queue: `[${q.join(', ')}]` }, narration: `Popped zero-indegree node ${u} and decremented ${adj[u].length} neighbor(s).`,
        gameStep: order.length === preset.nodes.length ? { instruction: "In Kahn's Algorithm, if the final output has fewer than V vertices, the graph:", type: 'choose-option', targets: [], options: [{ id: 'cyc', label: 'Contains a directed cycle' }, { id: 'disc', label: 'Is disconnected' }], correctOptionId: 'cyc', hint: 'Nodes locked inside a cycle never drop to indegree 0.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #128 DFS Topological Sort
const dfsTopoCode = c5(['def dfs_topo(u):', '    vis.add(u)', '    for v in g[u]: if v not in vis: dfs_topo(v)', '    finish.append(u)', 'return finish[::-1]'], '// Reverse postorder yields valid topological ordering');
const dfsTopo = buildEngine(
  { catalogNumber: 128, id: 'dfs-topological-sort', name: 'DFS-Based Topological Sort', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Postorder Stacker', tags: ['dag', 'postorder', 'dfs'], summary: 'Appends each vertex upon DFS exit (finish time), then reverses the finish list so every directed edge u → v satisfies pos(u) < pos(v).', pseudocode: ['dfs(u) → push u on exit → reverse order'] },
  dfsTopoCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const { adj, edges } = getDagAdj(preset);
    const vis = new Set<string>(), finish: string[] = [];
    const rec = createTraceRecorder('graph', dfsTopoCode);
    const go = (u: string) => {
      vis.add(u);
      for (const v of adj[u]) if (!vis.has(v)) go(v);
      finish.push(u);
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: finish.includes(n.id) ? `#${finish.indexOf(n.id) + 1}` : undefined })), edges, queueOrStack: [...finish], visited: [...finish] },
        highlights: finish.map((id) => ({ id, role: id === u ? 'active' : 'sorted' })), line: 4,
        variables: { finished: u, finishStack: `[${finish.join(', ')}]` }, narration: `DFS exit ${u} → pushed to finish stack [${finish.join(', ')}].`,
      });
    };
    for (const n of preset.nodes) if (!vis.has(n.id)) go(n.id);
    const rev = [...finish].reverse();
    rec.push({
      graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `pos:${rev.indexOf(n.id) + 1}` })), edges: edges.map((e) => ({ ...e, selected: true })), visited: rev },
      highlights: rev.map((id) => ({ id, role: 'sorted' })), line: 5, variables: { topoOrder: rev.join(' → ') }, narration: `Reversed finish stack → Topological Order: ${rev.join(' → ')}!`,
      gameStep: { instruction: 'In DFS Topological Sort, vertices are recorded at:', type: 'choose-option', targets: [], options: [{ id: 'exit', label: 'Exit / Postorder (then reversed)' }, { id: 'enter', label: 'Entry / Preorder' }], correctOptionId: 'exit', hint: 'Dependencies finish before their dependents.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #129 Kosaraju SCC
const kosaCode = c5(['def kosaraju(g):', '    order = dfs_finish_order(g)', '    gt = transpose(g)', '    for u in reversed(order):', '        if not vis[u]: collect_scc(gt, u)'], '// Pass 1 finish order, transpose, Pass 2 peels SCCs');
const kosaraju = buildEngine(
  { catalogNumber: 129, id: 'kosaraju-scc', name: "Kosaraju's Strongly Connected Components (SCC)", category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Two-Pass SCC', tags: ['scc', 'transpose', 'dfs'], summary: 'Runs DFS to sort by finish time, transposes every edge, then runs DFS in reverse finish order to peel off every SCC cleanly.', pseudocode: ['pass1: DFS finish order; pass2: DFS on G^T in reverse order'] },
  kosaCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const { adj, edges } = getSccGraph(preset);
    const vis1 = new Set<string>(), order: string[] = [];
    const dfs1 = (u: string) => { vis1.add(u); for (const v of adj[u]) if (!vis1.has(v)) dfs1(v); order.push(u); };
    preset.nodes.forEach((n) => { if (!vis1.has(n.id)) dfs1(n.id); });
    const rec = createTraceRecorder('graph', kosaCode);
    rec.push({ graphState: { nodes: preset.nodes, edges, queueOrStack: [...order], visited: [...order] }, highlights: [{ id: order[order.length - 1], role: 'active' }], line: 2, variables: { phase: '1: DFS Finish Order', order: order.join(' → ') }, narration: `Pass 1 complete: finish stack = [${order.join(', ')}].` });
    const revEdges: GraphEdge[] = edges.map((e) => ({ from: e.to, to: e.from, directed: true, active: true }));
    const adjT: Record<string, string[]> = {}; preset.nodes.forEach((n) => { adjT[n.id] = []; });
    revEdges.forEach((e) => adjT[e.from].push(e.to));
    rec.push({
      graphState: { nodes: preset.nodes, edges: revEdges, queueOrStack: [...order].reverse() }, highlights: preset.nodes.map((n) => ({ id: n.id, role: 'compare' })), line: 3, swp: revEdges.length,
      variables: { phase: '2: Transposed Graph G^T', reversedEdges: revEdges.length }, narration: 'Transposed every directed edge to isolate SCCs!',
      gameStep: { instruction: 'What graph transformation happens between Kosaraju Pass 1 and Pass 2?', type: 'choose-option', targets: [], options: [{ id: 'rev', label: 'Transpose (reverse every directed edge)' }, { id: 'sort', label: 'Sort edges by weight' }], correctOptionId: 'rev', hint: 'Reversing edges traps DFS inside each single SCC.', xpReward: 30 },
    });
    const vis2 = new Set<string>(); let sccId = 0;
    const badge: Record<string, string> = {};
    for (const u of [...order].reverse()) {
      if (vis2.has(u)) continue;
      sccId++;
      const comp: string[] = [];
      const dfs2 = (x: string) => { vis2.add(x); comp.push(x); badge[x] = `S${sccId}`; for (const v of adjT[x]) if (!vis2.has(v)) dfs2(v); };
      dfs2(u);
      rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: badge[n.id] })), edges: revEdges.map((e) => ({ ...e, active: false, selected: comp.includes(e.from) && comp.includes(e.to) })), visited: Array.from(vis2) }, highlights: comp.map((id) => ({ id, role: 'sorted' })), line: 5, variables: { scc: `S${sccId} = {${comp.join(', ')}}` }, narration: `Pass 2 peeled SCC #${sccId}: {${comp.join(', ')}}!` });
    }
    return rec.getFrames();
  }
);

// #130 Tarjan SCC
const tarjSccCode = c5(['def tarjan(u):', '    disc[u] = low[u] = timer; st.append(u)', '    for v in g[u]: update low[u]', '    if low[u] == disc[u]: pop SCC'], '// Single-pass Tarjan SCC using disc & lowlink');
const tarjanScc = buildEngine(
  { catalogNumber: 130, id: 'tarjan-scc', name: "Tarjan's Strongly Connected Components (SCC)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Low-Link Master', tags: ['scc', 'lowlink', 'single-pass'], summary: 'Finds all SCCs in a SINGLE DFS pass using discovery times (disc), lowest reachable ancestor (low), and an active component stack.', pseudocode: ['if low[u] == disc[u]: pop stack until u → SCC'] },
  tarjSccCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const { adj, edges } = getSccGraph(preset);
    const disc: Record<string, number> = {}, low: Record<string, number> = {};
    const onSt = new Set<string>(), st: string[] = [];
    let timer = 0; let sccCount = 0;
    const rec = createTraceRecorder('graph', tarjSccCode);
    const dfs = (u: string) => {
      disc[u] = low[u] = ++timer; st.push(u); onSt.add(u);
      rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: disc[n.id] ? `${disc[n.id]}/${low[n.id]}` : undefined })), edges, queueOrStack: [...st] }, highlights: [{ id: u, role: 'active' }], line: 2, variables: { u, disc: disc[u], low: low[u], stack: st.join(',') }, narration: `Discovered ${u}: disc=${disc[u]}, low=${low[u]}.` });
      for (const v of adj[u]) {
        if (!disc[v]) { dfs(v); low[u] = Math.min(low[u], low[v]); }
        else if (onSt.has(v)) low[u] = Math.min(low[u], disc[v]);
      }
      if (low[u] === disc[u]) {
        sccCount++; const comp: string[] = [];
        while (true) { const x = st.pop()!; onSt.delete(x); comp.push(x); if (x === u) break; }
        rec.push({
          graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: disc[n.id] ? `${disc[n.id]}/${low[n.id]}` : undefined })), edges: edges.map((e) => ({ ...e, selected: comp.includes(e.from) && comp.includes(e.to) })), queueOrStack: [...st], visited: [...comp] },
          highlights: comp.map((id) => ({ id, role: 'sorted' })), line: 4, variables: { sccRoot: u, poppedSCC: `{${comp.join(', ')}}`, count: sccCount }, narration: `low[${u}] == disc[${u}] → popped SCC #${sccCount}: {${comp.join(', ')}}!`,
          gameStep: sccCount === 1 ? { instruction: 'When does Tarjan pop a completed SCC from the active stack?', type: 'choose-option', targets: [u], options: [{ id: 'eq', label: 'When low[u] == disc[u]' }, { id: 'deg', label: 'When degree(u) == 0' }], correctOptionId: 'eq', hint: 'That means no node in u’s subtree can climb back above u.', xpReward: 35 } : undefined,
        });
      }
    };
    preset.nodes.forEach((n) => { if (!disc[n.id]) dfs(n.id); });
    return rec.getFrames();
  }
);

// #131 Tarjan Bridges
const tbCode = c5(['def bridges(u, parent):', '    disc[u] = low[u] = ++timer', '    for v in g[u]:', '        if low[v] > disc[u]: record_bridge(u, v)'], '// Edge (u,v) is a bridge iff low[v] > disc[u]');
const tarjanBridges = buildEngine(
  { catalogNumber: 131, id: 'tarjan-bridges', name: "Tarjan's Bridge-Finding Algorithm", category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Critical Link Finder', tags: ['bridges', 'lowlink', 'dfs'], summary: 'Identifies every single edge whose removal disconnects the graph using the condition low[v] > disc[u].', pseudocode: ['bridge (u, v) iff low[v] > disc[u]'] },
  tbCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    // Keep preset minus last chord so at least one real bridge is clearly demonstrated
    const bridgeEdges = preset.edges.slice(0, -1);
    const adj: Record<string, string[]> = {};
    preset.nodes.forEach((n) => { adj[n.id] = []; });
    bridgeEdges.forEach((e) => { adj[e.from].push(e.to); adj[e.to].push(e.from); });
    const disc: Record<string, number> = {}, low: Record<string, number> = {};
    const bridges: Array<[string, string]> = [];
    let timer = 0;
    const rec = createTraceRecorder('graph', tbCode);
    const dfs = (u: string, parent: string) => {
      disc[u] = low[u] = ++timer;
      rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: disc[n.id] ? `${disc[n.id]}/${low[n.id]}` : undefined })), edges: bridgeEdges.map((e) => ({ from: e.from, to: e.to })), visited: Object.keys(disc) }, highlights: [{ id: u, role: 'active' }], line: 2, variables: { u, disc: disc[u], low: low[u] }, narration: `DFS visit ${u}: disc/low = ${disc[u]}/${low[u]}.` });
      for (const v of adj[u]) {
        if (v === parent) continue;
        if (!disc[v]) {
          dfs(v, u);
          low[u] = Math.min(low[u], low[v]);
          if (low[v] > disc[u]) {
            bridges.push([u, v]);
            rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: disc[n.id] ? `${disc[n.id]}/${low[n.id]}` : undefined })), edges: bridgeEdges.map((e) => ({ from: e.from, to: e.to, active: gMatch(e, u, v) })), visited: Object.keys(disc) }, highlights: [{ id: u, role: 'error' }, { id: v, role: 'error' }], line: 4, cmp: 1, variables: { bridge: `${u}—${v}`, rule: `low[${v}]=${low[v]} > disc[${u}]=${disc[u]}` }, narration: `BRIDGE FOUND: (${u}, ${v})! Removing it disconnects the graph!` });
          }
        } else low[u] = Math.min(low[u], disc[v]);
      }
    };
    dfs(pickStart(preset, input.startNode), '');
    rec.push({
      graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: disc[n.id] ? `${disc[n.id]}/${low[n.id]}` : undefined })), edges: bridgeEdges.map((e) => ({ from: e.from, to: e.to, active: bridges.some(([a, b]) => gMatch(e, a, b)) })), visited: Object.keys(disc) },
      highlights: preset.nodes.map((n) => ({ id: n.id, role: 'sorted' })), line: 4, variables: { bridgesFound: bridges.map(([a, b]) => `${a}-${b}`).join(', ') || 'none (2-edge-connected)' }, narration: `Complete! Found ${bridges.length} bridge(s).`,
      gameStep: { instruction: 'Edge (u, v) is a BRIDGE iff:', type: 'choose-option', targets: [], options: [{ id: 'gt', label: 'low[v] > disc[u]' }, { id: 'ge', label: 'low[v] >= disc[u]' }], correctOptionId: 'gt', hint: 'Strict > guarantees v cannot even reach u via an alternate back-edge.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #132 Articulation Points
const apCode = c5(['def art_points(u, parent):', '    disc[u] = low[u] = ++timer', '    for v in g[u]:', '        if parent != -1 and low[v] >= disc[u]: mark(u)'], '// Cut vertex if root with >=2 children or low[v] >= disc[u]');
const articulationPoints = buildEngine(
  { catalogNumber: 132, id: 'articulation-points', name: 'Articulation Points (Cut Vertices)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(V + E)', average: 'O(V + E)', worst: 'O(V + E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Cut Vertex Hunter', tags: ['cut-vertex', 'lowlink', 'reliability'], summary: 'Finds vertices whose removal splits the graph into more components (root with >=2 children, or non-root with child low[v] >= disc[u]).', pseudocode: ['non-root u is cut vertex iff some child has low[v] >= disc[u]'] },
  apCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const apEdges = preset.edges.slice(0, -1);
    const adj: Record<string, string[]> = {};
    preset.nodes.forEach((n) => { adj[n.id] = []; });
    apEdges.forEach((e) => { adj[e.from].push(e.to); adj[e.to].push(e.from); });
    const disc: Record<string, number> = {}, low: Record<string, number> = {};
    const cuts = new Set<string>();
    let timer = 0;
    const rec = createTraceRecorder('graph', apCode);
    const dfs = (u: string, parent: string) => {
      disc[u] = low[u] = ++timer; let children = 0;
      for (const v of adj[u]) {
        if (v === parent) continue;
        if (!disc[v]) {
          children++; dfs(v, u);
          low[u] = Math.min(low[u], low[v]);
          if (parent !== '' && low[v] >= disc[u]) cuts.add(u);
        } else low[u] = Math.min(low[u], disc[v]);
      }
      if (parent === '' && children > 1) cuts.add(u);
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: cuts.has(n.id) ? 'CUT' : disc[n.id] ? `${disc[n.id]}/${low[n.id]}` : undefined })), edges: apEdges.map((e) => ({ from: e.from, to: e.to })), visited: Object.keys(disc) },
        highlights: [{ id: u, role: cuts.has(u) ? 'error' : 'active' }], line: 4, cmp: 1,
        variables: { u, disc: disc[u], low: low[u], isCutVertex: cuts.has(u) }, narration: cuts.has(u) ? `${u} is an ARTICULATION POINT (cut vertex)!` : `Finished ${u}: disc/low = ${disc[u]}/${low[u]}.`,
      });
    };
    dfs(pickStart(preset, input.startNode), '');
    rec.push({
      graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: cuts.has(n.id) ? 'CUT' : undefined })), edges: apEdges.map((e) => ({ from: e.from, to: e.to })), visited: Object.keys(disc) },
      highlights: Array.from(cuts).map((id) => ({ id, role: 'error' })), line: 4, variables: { cutVertices: Array.from(cuts).join(', ') || 'none' }, narration: `Found ${cuts.size} articulation point(s): ${Array.from(cuts).join(', ') || 'none'}.`,
      gameStep: { instruction: 'For a non-root vertex u, condition for being an articulation point is:', type: 'choose-option', targets: Array.from(cuts), options: [{ id: 'ge', label: 'Some child v has low[v] >= disc[u]' }, { id: 'lt', label: 'All children have low[v] < disc[u]' }], correctOptionId: 'ge', hint: 'Equal to disc[u] still leaves v disconnected if u itself is removed.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #133 Hierholzer Eulerian Circuit
const hierCode = c5(['def hierholzer(start):', '    st, circuit = [start], []', '    while st:', '        if unused edge from st[-1]: take it', '        else: circuit.append(st.pop())', '    return circuit[::-1]'], '// Walk unused edges & splice sub-cycles in O(E)');
const hierholzer = buildEngine(
  { catalogNumber: 133, id: 'hierholzer-eulerian', name: "Hierholzer's Algorithm (Eulerian Path/Circuit)", category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(E)', average: 'O(E)', worst: 'O(E)' }, spaceComplexity: 'O(E)', visualType: 'graph', gameModeTitle: 'Every-Edge Tour', tags: ['eulerian', 'circuit', 'stack'], summary: 'Constructs an Eulerian path/circuit visiting every edge exactly once in O(E) by greedily walking unused edges and splicing sub-cycles.', pseudocode: ['walk unused edges; pop node to circuit when stuck'] },
  hierCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const ids = preset.nodes.map((n) => n.id);
    const start = pickStart(preset, input.startNode);
    // Build a clean all-even-degree cycle + inner chord cycle so Hierholzer runs genuinely
    const ringEdges: GraphEdge[] = ids.map((id, i) => ({ from: id, to: ids[(i + 1) % ids.length] }));
    const adj: Record<string, string[]> = {};
    ids.forEach((id) => { adj[id] = []; });
    ringEdges.forEach((e) => { adj[e.from].push(e.to); adj[e.to].push(e.from); });
    const used = new Set<string>();
    const eKey = (a: string, b: string) => (a < b ? `${a}-${b}` : `${b}-${a}`);
    const st = [start]; const circuit: string[] = [];
    const rec = createTraceRecorder('graph', hierCode);
    while (st.length) {
      const u = st[st.length - 1];
      const next = adj[u].find((v) => !used.has(eKey(u, v)));
      if (next) {
        used.add(eKey(u, next)); st.push(next);
        rec.push({ graphState: { nodes: preset.nodes, edges: ringEdges.map((e) => ({ ...e, selected: used.has(eKey(e.from, e.to)), active: gMatch(e, u, next) })), queueOrStack: [...st], visited: [...circuit] }, highlights: [{ id: next, role: 'active' }], line: 4, variables: { walked: `${u} → ${next}`, stack: st.join('→') }, narration: `Walked unused edge ${u}—${next}.` });
      } else {
        circuit.push(st.pop()!);
        if (circuit.length <= 2) {
          rec.push({ graphState: { nodes: preset.nodes, edges: ringEdges.map((e) => ({ ...e, selected: true })), queueOrStack: [...st], visited: [...circuit] }, highlights: [{ id: u, role: 'sorted' }], line: 5, variables: { stuckPop: u, circuit: circuit.join('→') }, narration: `No unused edges left at ${u} → spliced into circuit.` });
        }
      }
    }
    rec.push({
      graphState: { nodes: preset.nodes, edges: ringEdges.map((e) => ({ ...e, selected: true })), visited: [...circuit].reverse() },
      highlights: preset.nodes.map((n) => ({ id: n.id, role: 'sorted' })), line: 6, variables: { eulerianCircuit: [...circuit].reverse().join(' → ') }, narration: `Eulerian circuit complete: ${[...circuit].reverse().join(' → ')}!`,
      gameStep: { instruction: 'An undirected connected graph has an Eulerian Circuit iff every vertex has:', type: 'choose-option', targets: [], options: [{ id: 'even', label: 'Even degree' }, { id: 'odd', label: 'Odd degree' }], correctOptionId: 'even', hint: 'Every arrival needs a matching departure edge.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #134 Prufer Code
const pruferCodeMap = c5(['def prufer_encode(tree):', '    for _ in range(n - 2):', '        leaf = smallest_degree_1_node()', '        code.append(neighbor(leaf)); delete(leaf)', '    return code'], '// Bijection between labeled trees & (n-2)-length sequences');
const pruferEngine = buildEngine(
  { catalogNumber: 134, id: 'prufer-code-isomorphism', name: 'Prufer Code / Tree Isomorphism Check', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Tree Bijection Code', tags: ['cayley', 'labeled-trees', 'bijection'], summary: 'Encodes any labeled n-node tree into a unique length-(n-2) integer sequence by repeatedly deleting the smallest leaf and recording its neighbor.', pseudocode: ['repeat n-2 times: remove smallest leaf, emit its neighbor'] },
  pruferCodeMap, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const adjAll = getPresetAdj(preset);
    const start = pickStart(preset, input.startNode);
    // Extract BFS spanning tree
    const treeAdj: Record<string, Set<string>> = {};
    preset.nodes.forEach((n) => { treeAdj[n.id] = new Set(); });
    const vis = new Set([start]); const q = [start];
    const treeEdges: GraphEdge[] = [];
    while (q.length) {
      const u = q.shift()!;
      for (const { to: v } of adjAll[u]) {
        if (!vis.has(v)) { vis.add(v); q.push(v); treeAdj[u].add(v); treeAdj[v].add(u); treeEdges.push({ from: u, to: v }); }
      }
    }
    const alive = new Set(preset.nodes.map((n) => n.id));
    const code: string[] = [];
    const rec = createTraceRecorder('graph', pruferCodeMap);
    rec.push({ graphState: { nodes: preset.nodes, edges: treeEdges }, line: 1, variables: { treeNodes: alive.size, targetCodeLen: alive.size - 2 }, narration: `Extracted ${alive.size}-node spanning tree. Encoding ${alive.size - 2} Prufer steps.` });
    for (let step = 0; step < preset.nodes.length - 2; step++) {
      const leaves = Array.from(alive).filter((id) => treeAdj[id].size === 1).sort();
      const leaf = leaves[0];
      const nbr = Array.from(treeAdj[leaf])[0];
      code.push(nbr);
      alive.delete(leaf); treeAdj[leaf].delete(nbr); treeAdj[nbr].delete(leaf);
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: !alive.has(n.id) ? 'DEL' : n.id === nbr ? 'EMIT' : undefined })), edges: treeEdges.map((e) => ({ ...e, selected: alive.has(e.from) && alive.has(e.to), active: gMatch(e, leaf, nbr) })), queueOrStack: [...code], visited: Array.from(preset.nodes.filter((n) => !alive.has(n.id)).map((n) => n.id)) },
        highlights: [{ id: leaf, role: 'error' }, { id: nbr, role: 'sorted' }], line: 4, swp: 1,
        variables: { deletedLeaf: leaf, emittedNeighbor: nbr, pruferCode: `[${code.join(', ')}]` },
        narration: `Deleted smallest leaf ${leaf}, emitted its neighbor ${nbr} → code = [${code.join(', ')}].`,
        gameStep: step === preset.nodes.length - 3 ? { instruction: 'By Cayley’s Formula, a labeled tree with n vertices has a Prufer code of length:', type: 'choose-option', targets: [], options: [{ id: 'nm2', label: 'n - 2' }, { id: 'n', label: 'n' }], correctOptionId: 'nm2', hint: 'Gives n^(n-2) distinct labeled trees on n nodes.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

export const CAT09_GRAPH_TRAVERSAL_ENGINES: AlgorithmEngine[] = [
  bfs, dfs, bidirectionalBfs, iddfs, zeroOneBfs, multiSourceBfs, floodFill, bipartiteCheck,
  cycleUndirected, cycleDirected, kahnsTopo, dfsTopo, kosaraju, tarjanScc, tarjanBridges,
  articulationPoints, hierholzer, pruferEngine,
];
