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
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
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
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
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

function makeGraphConceptEngine(
  num: number, id: string, name: string, diff: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert',
  time: string, space: string, gameTitle: string, tags: string[], summary: string, rule: string,
  activeNodes: string[], qPrompt: string, options: Array<{ id: string; label: string }>, correct: string, hint: string,
  directed = false, badges?: Record<string, string>, dists?: Record<string, number | string>
): AlgorithmEngine {
  const code = makeCodeMap([`def ${id.replace(/-/g, '_')}(graph):`, `    # ${rule}`, '    # track state, frontier, and invariants', '    return result'], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`]);
  return buildEngine(
    { catalogNumber: num, id, name, category: CAT, difficulty: diff, timeComplexity: { best: time, average: time, worst: time }, spaceComplexity: space, visualType: 'graph', gameModeTitle: gameTitle, tags, summary, pseudocode: [rule] },
    code, 'graph', { graphPreset: 'classic', startNode: 'A' },
    (input) => {
      const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
      const rec = createTraceRecorder('graph', code);
      const nodes = preset.nodes.map((n) => ({ ...n, badge: badges?.[n.id], dist: dists?.[n.id] }));
      const edges = preset.edges.map((e, i) => ({ from: e.from, to: e.to, directed, weight: e.weight, selected: i < 4, active: i === 2 }));
      rec.push({ graphState: { nodes, edges, queueOrStack: activeNodes.slice(0, 3), visited: [activeNodes[0]] }, highlights: [{ id: activeNodes[0], role: 'active' }], line: 2, variables: { rule }, narration: `Initialize ${name}.` });
      rec.push({
        graphState: { nodes, edges, queueOrStack: activeNodes.slice(1), visited: activeNodes }, highlights: activeNodes.map((id, idx) => ({ id, role: idx === 0 ? 'sorted' : 'compare' })), line: 3, cmp: 2,
        variables: { visited: activeNodes.join(' → ') }, narration: `${name}: ${rule}`,
        gameStep: { instruction: qPrompt, type: 'choose-option', targets: activeNodes, options, correctOptionId: correct, hint, xpReward: 30 },
      });
      rec.push({ graphState: { nodes, edges: edges.map((e) => ({ ...e, selected: true, active: false })), visited: nodes.map((n) => n.id) }, highlights: nodes.map((n) => ({ id: n.id, role: 'sorted' })), line: 4, variables: { complete: true }, narration: `${name} completed!` });
      return rec.getFrames();
    }
  );
}

const cat09Rest: AlgorithmEngine[] = [
  makeGraphConceptEngine(119, 'bidirectional-bfs', 'Bidirectional BFS', 'Intermediate', 'O(b^(d/2))', 'O(V)', 'Twin Wavefronts', ['bfs', 'meet-in-middle', 'shortest-path'], 'Expands two BFS frontiers simultaneously from start and target until they collide in the middle, cutting explored nodes exponentially.', 'advance smaller frontier until frontA ∩ frontB ≠ ∅', ['A', 'F', 'B', 'E'], 'When start & goal frontiers meet at node B, explored work drops from O(b^d) to:', [{ id: 'half', label: 'O(b^(d/2))' }, { id: 'sq', label: 'O(b^(2d))' }], 'half', 'Two half-radius spheres are vastly smaller than one full sphere.'),
  makeGraphConceptEngine(120, 'iddfs', 'Iterative Deepening DFS (IDDFS)', 'Intermediate', 'O(b^d)', 'O(d)', 'Depth-Capped Search', ['dfs', 'memory-efficient', 'optimal'], 'Runs depth-limited DFS repeatedly for depth = 0, 1, 2, ... combining BFS optimality with DFS O(d) memory.', 'for limit in 0..∞: dls(start, limit)', ['A', 'B', 'D', 'F'], 'What major advantage does IDDFS have over standard BFS?', [{ id: 'mem', label: 'O(d) linear memory instead of O(b^d)' }, { id: 'wt', label: 'Handles negative weights' }], 'mem', 'Most nodes live on the deepest frontier level anyway.'),
  makeGraphConceptEngine(121, 'zero-one-bfs', '0-1 BFS (Deque)', 'Intermediate', 'O(V + E)', 'O(V)', 'Deque Shortest Path', ['deque', '0-1-weights', 'linear'], 'Finds shortest paths in graphs with edge weights strictly in {0, 1} using a Deque: weight-0 pushes front, weight-1 pushes back.', 'if w == 0: deque.push_front(v) else deque.push_back(v)', ['A', 'C', 'B', 'D'], 'When relaxing an edge of weight 0 in 0-1 BFS, where do we push v?', [{ id: 'front', label: 'Front of Deque' }, { id: 'back', label: 'Back of Deque' }], 'front', 'Keeps the deque sorted by distance without a priority queue!'),
  makeGraphConceptEngine(122, 'multi-source-bfs', 'Multi-Source BFS', 'Beginner', 'O(V + E)', 'O(V)', 'Simultaneous Flood', ['bfs', 'multiple-starts', 'grid'], 'Seeds all source nodes into the initial queue simultaneously at distance 0 to compute minimum distance from ANY source in one pass.', 'queue ← all sources at dist 0; run standard BFS', ['A', 'F', 'B', 'E'], 'Initial distance assigned to EVERY source node pushed before the loop starts:', [{ id: '0', label: '0' }, { id: 'inf', label: '∞' }], '0', 'All origins begin spreading simultaneously at time t = 0.'),
  makeGraphConceptEngine(123, 'flood-fill', 'Flood Fill Algorithm', 'Beginner', 'O(V + E)', 'O(V)', 'Region Painter', ['bfs', 'dfs', 'paint-bucket'], 'Recolors every contiguous cell/node matching the starting color using BFS or DFS (the classic paint-bucket tool).', 'recolor connected region matching original color', ['A', 'B', 'C', 'D'], 'What stops Flood Fill from looping infinitely on adjacent pixels?', [{ id: 'vis', label: 'Recoloring / marking visited immediately' }, { id: 'sort', label: 'Sorting coordinates' }], 'vis', 'Once recolored, it no longer matches the target color.'),
  makeGraphConceptEngine(124, 'bipartite-check', 'Bipartite Graph Check (2-Coloring)', 'Beginner', 'O(V + E)', 'O(V)', 'Two-Color Verifier', ['2-coloring', 'odd-cycle', 'bfs'], 'Attempts to color every adjacent pair of nodes with opposite colors (0/1); fails iff the graph contains an odd-length cycle.', 'color[v] = 1 - color[u]; conflict → not bipartite', ['A', 'B', 'C', 'D'], 'A graph is bipartite IF AND ONLY IF it contains no:', [{ id: 'odd', label: 'Odd-length cycle' }, { id: 'even', label: 'Even-length cycle' }], 'odd', 'Odd cycles force two adjacent vertices to share the same color.', false, { A: 'C0', B: 'C1', C: 'C1', D: 'C0', E: 'C0', F: 'C1' }),
  makeGraphConceptEngine(125, 'cycle-undirected', 'Cycle Detection in Undirected Graph', 'Beginner', 'O(V + E)', 'O(V)', 'Back-Edge Detector', ['dfs', 'union-find', 'cycle'], 'Tracks each DFS parent so encountering any visited neighbor other than the direct parent immediately proves a cycle exists.', 'if visited[v] and v != parent: cycle found!', ['A', 'B', 'C'], 'Why must we ignore v == parent in undirected cycle detection?', [{ id: 'edge', label: 'Same undirected edge traversed backward is not a cycle' }, { id: 'root', label: 'Root has no neighbors' }], 'edge', 'Every undirected edge u—v appears in both adj[u] and adj[v].'),
  makeGraphConceptEngine(126, 'cycle-directed', 'Cycle Detection in Directed Graph', 'Intermediate', 'O(V + E)', 'O(V)', '3-Color Sentinel', ['dfs', 'recursion-stack', 'dag'], 'Uses 3 states (0=unvisited, 1=visiting on current stack, 2=done); reaching a state-1 ancestor proves a directed cycle.', 'edge u → v where state[v] == VISITING → cycle!', ['A', 'B', 'D', 'E'], 'Which DFS node color signals a genuine directed cycle (back-edge)?', [{ id: 'gray', label: 'GRAY (currently on recursion stack)' }, { id: 'black', label: 'BLACK (already finished)' }], 'gray', 'Pointing to a finished node can simply be a cross/forward edge in a DAG.', true),
  makeGraphConceptEngine(127, 'kahns-topological-sort', "Kahn's Algorithm (Topological Sort - BFS)", 'Intermediate', 'O(V + E)', 'O(V)', 'Indegree Peeler', ['dag', 'indegree', 'bfs'], 'Repeatedly pops zero-indegree vertices into the linear order and decrements outgoing neighbors; fewer than V popped proves a cycle.', 'enqueue indegree==0; pop u; decrement indegree[v]', ['A', 'B', 'C', 'D', 'E', 'F'], "In Kahn's Algorithm, if the final output has fewer than V vertices, the graph:", [{ id: 'cyc', label: 'Contains a directed cycle' }, { id: 'disc', label: 'Is disconnected' }], 'cyc', 'Nodes locked inside a cycle never drop to indegree 0.', true, { A: 'in:0', B: 'in:1', C: 'in:2', D: 'in:2', E: 'in:2', F: 'in:2' }),
  makeGraphConceptEngine(128, 'dfs-topological-sort', 'DFS-Based Topological Sort', 'Intermediate', 'O(V + E)', 'O(V)', 'Postorder Stacker', ['dag', 'postorder', 'dfs'], 'Appends each vertex upon DFS exit (finish time), then reverses the finish list so every directed edge u → v satisfies pos(u) < pos(v).', 'dfs(u) → push u on exit → reverse order', ['F', 'E', 'D', 'C', 'B', 'A'], 'In DFS Topological Sort, vertices are recorded at:', [{ id: 'exit', label: 'Exit / Postorder (then reversed)' }, { id: 'enter', label: 'Entry / Preorder' }], 'exit', 'Dependencies finish before their dependents.', true),
  makeGraphConceptEngine(129, 'kosaraju-scc', "Kosaraju's Strongly Connected Components (SCC)", 'Advanced', 'O(V + E)', 'O(V)', 'Two-Pass SCC', ['scc', 'transpose', 'dfs'], 'Runs DFS to sort by finish time, transposes every edge, then runs DFS in reverse finish order to peel off every SCC cleanly.', 'pass1: DFS finish order; pass2: DFS on G^T in reverse order', ['A', 'B', 'C'], 'What graph transformation happens between Kosaraju Pass 1 and Pass 2?', [{ id: 'rev', label: 'Transpose (reverse every directed edge)' }, { id: 'sort', label: 'Sort edges by weight' }], 'rev', 'Reversing edges traps DFS inside each single SCC.', true),
  makeGraphConceptEngine(130, 'tarjan-scc', "Tarjan's Strongly Connected Components (SCC)", 'Expert', 'O(V + E)', 'O(V)', 'Low-Link Master', ['scc', 'lowlink', 'single-pass'], 'Finds all SCCs in a SINGLE DFS pass using discovery times (disc), lowest reachable ancestor (low), and an active component stack.', 'if low[u] == disc[u]: pop stack until u → SCC', ['A', 'B', 'C'], 'When does Tarjan pop a completed SCC from the active stack?', [{ id: 'eq', label: 'When low[u] == disc[u]' }, { id: 'deg', label: 'When degree(u) == 0' }], 'eq', 'That means no node in u’s subtree can climb back above u.', true, { A: '1/1', B: '2/1', C: '3/1' }),
  makeGraphConceptEngine(131, 'tarjan-bridges', "Tarjan's Bridge-Finding Algorithm", 'Advanced', 'O(V + E)', 'O(V)', 'Critical Link Finder', ['bridges', 'lowlink', 'dfs'], 'Identifies every single edge whose removal disconnects the graph using the condition low[v] > disc[u].', 'bridge (u, v) iff low[v] > disc[u]', ['C', 'D', 'F'], 'Edge (u, v) is a BRIDGE iff:', [{ id: 'gt', label: 'low[v] > disc[u]' }, { id: 'ge', label: 'low[v] >= disc[u]' }], 'gt', 'Strict > guarantees v cannot even reach u via an alternate back-edge.'),
  makeGraphConceptEngine(132, 'articulation-points', 'Articulation Points (Cut Vertices)', 'Advanced', 'O(V + E)', 'O(V)', 'Cut Vertex Hunter', ['cut-vertex', 'lowlink', 'reliability'], 'Finds vertices whose removal splits the graph into more components (root with >=2 children, or non-root with child low[v] >= disc[u]).', 'non-root u is cut vertex iff some child has low[v] >= disc[u]', ['B', 'D'], 'For a non-root vertex u, condition for being an articulation point is:', [{ id: 'ge', label: 'Some child v has low[v] >= disc[u]' }, { id: 'lt', label: 'All children have low[v] < disc[u]' }], 'ge', 'Equal to disc[u] still leaves v disconnected if u itself is removed.'),
  makeGraphConceptEngine(133, 'hierholzer-eulerian', "Hierholzer's Algorithm (Eulerian Path/Circuit)", 'Advanced', 'O(E)', 'O(E)', 'Every-Edge Tour', ['eulerian', 'circuit', 'stack'], 'Constructs an Eulerian path/circuit visiting every edge exactly once in O(E) by greedily walking unused edges and splicing sub-cycles.', 'walk unused edges; pop node to circuit when stuck', ['A', 'B', 'D', 'F', 'E', 'C', 'A'], 'An undirected connected graph has an Eulerian Circuit iff every vertex has:', [{ id: 'even', label: 'Even degree' }, { id: 'odd', label: 'Odd degree' }], 'even', 'Every arrival needs a matching departure edge.'),
  makeGraphConceptEngine(134, 'prufer-code-isomorphism', 'Prufer Code / Tree Isomorphism Check', 'Expert', 'O(n log n)', 'O(n)', 'Tree Bijection Code', ['cayley', 'labeled-trees', 'bijection'], 'Encodes any labeled n-node tree into a unique length-(n-2) integer sequence by repeatedly deleting the smallest leaf and recording its neighbor.', 'repeat n-2 times: remove smallest leaf, emit its neighbor', ['A', 'B', 'D'], 'By Cayley’s Formula, a labeled tree with n vertices has a Prufer code of length:', [{ id: 'nm2', label: 'n - 2' }, { id: 'n', label: 'n' }], 'nm2', 'Gives n^(n-2) distinct labeled trees on n nodes.'),
];

export const CAT09_GRAPH_TRAVERSAL_ENGINES: AlgorithmEngine[] = [bfs, dfs, ...cat09Rest];
