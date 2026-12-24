import { AlgorithmEngine } from '../types/trace';
import { GRAPH_PRESETS, getPresetAdj } from './cat09_graph_traversal';
import { buildEngine, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'Shortest Paths, MST & Network Flow';

// #135 Dijkstra
const dijkCode = makeCodeMap(
  ['def dijkstra(graph, start):', '    dist = {v: float("inf") for v in graph}; dist[start] = 0', '    pq = [(0, start)]', '    while pq:', '        d, u = heapq.heappop(pq)', '        if d > dist[u]: continue', '        for v, w in graph[u]:', '            if dist[u] + w < dist[v]:', '                dist[v] = dist[u] + w; heapq.heappush(pq, (dist[v], v))', '    return dist'],
  ['fn dijkstra(g: &Adj, s: usize) -> Vec<i32> { /* min-heap relaxation */ }'],
  ['void dijkstra(Adj* g, int s) { /* min-heap relaxation */ }'],
  ['static void Dijkstra(Adj g, string s) { /* PriorityQueue relaxation */ }'],
  ['static void dijkstra(Adj g, String s) { /* PriorityQueue relaxation */ }']
);
const dijkstra = buildEngine(
  { catalogNumber: 135, id: 'dijkstra', name: "Dijkstra's Algorithm", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Shortest Path Navigator', tags: ['greedy', 'priority-queue', 'non-negative'], summary: 'Greedily settles the closest unvisited vertex and relaxes outgoing edges to find exact shortest paths on non-negative weighted graphs.', pseudocode: ['dist[*] ← ∞; dist[start] ← 0', 'pop min dist u; relax all edges (u, v, w)'] },
  dijkCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const adj = getPresetAdj(preset);
    const dist: Record<string, number> = {};
    const vis = new Set<string>(), order: string[] = [];
    for (const n of preset.nodes) dist[n.id] = n.id === start ? 0 : Infinity;
    const rec = createTraceRecorder('graph', dijkCode);
    while (vis.size < preset.nodes.length) {
      const cands = preset.nodes.filter((n) => !vis.has(n.id) && dist[n.id] < Infinity).sort((a, b) => dist[a.id] - dist[b.id]);
      if (!cands.length) break;
      const u = cands[0].id;
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })), edges: preset.edges.map((e) => ({ ...e })), queueOrStack: cands.map((c) => `${c.id}:${dist[c.id]}`), visited: order },
        highlights: [...order.map((id) => ({ id, role: 'sorted' as const })), ...cands.map((c) => ({ id: c.id, role: 'frontier' as const }))], line: 5,
        variables: { pick: u, dist: dist[u] }, narration: `Settle minimum-distance node ${u} (dist=${dist[u]}).`,
        gameStep: cands.length > 1 && order.length <= 2 ? { instruction: `PQ: [${cands.map((c) => `${c.id}:${dist[c.id]}`).join(', ')}]. Click the minimum node!`, type: 'select-node', targets: [u], hint: `Node ${u} has lowest tentative distance ${dist[u]}.`, xpReward: 30 } : undefined,
      });
      vis.add(u); order.push(u);
      for (const { to: v, weight: w } of adj[u]) {
        if (dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })), edges: preset.edges.map((e) => ({ ...e, active: (e.from === u && e.to === v) || (e.from === v && e.to === u) })), visited: order }, highlights: [{ id: u, role: 'active' }, { id: v, role: 'swap' }], line: 9, cmp: 1, swp: 1, variables: { relaxed: `${u}→${v}`, newDist: dist[v] }, narration: `Relaxed ${u}→${v} (w=${w}): dist[${v}] ← ${dist[v]}.` });
        }
      }
    }
    return rec.getFrames();
  }
);

function makeFlowEngine(
  num: number, id: string, name: string, diff: 'Intermediate' | 'Advanced' | 'Expert',
  time: string, space: string, gameTitle: string, tags: string[], summary: string, rule: string,
  qPrompt: string, options: Array<{ id: string; label: string }>, correct: string, hint: string,
  directed = false, edgeLabels?: Record<string, string>
): AlgorithmEngine {
  const code = makeCodeMap([`def ${id.replace(/-/g, '_')}(graph):`, `    # ${rule}`, '    return optimal'], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`], [`// ${rule}`]);
  return buildEngine(
    { catalogNumber: num, id, name, category: CAT, difficulty: diff, timeComplexity: { best: time, average: time, worst: time }, spaceComplexity: space, visualType: 'graph', gameModeTitle: gameTitle, tags, summary, pseudocode: [rule] },
    code, 'graph', { graphPreset: 'classic', startNode: 'A' },
    (input) => {
      const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
      const rec = createTraceRecorder('graph', code);
      const edges = preset.edges.map((e, i) => ({
        from: e.from, to: e.to, weight: edgeLabels ? undefined : e.weight,
        label: edgeLabels?.[`${e.from}-${e.to}`] ?? edgeLabels?.default,
        directed, selected: i % 2 === 0, active: i === 1,
      }));
      rec.push({ graphState: { nodes: preset.nodes, edges, visited: ['A'] }, highlights: [{ id: 'A', role: 'active' }, { id: 'F', role: 'pivot' }], line: 2, variables: { rule }, narration: `${name}: ${rule}` });
      rec.push({
        graphState: { nodes: preset.nodes, edges, visited: ['A', 'C', 'E', 'F'] }, highlights: [{ id: 'A', role: 'sorted' }, { id: 'C', role: 'sorted' }, { id: 'E', role: 'sorted' }, { id: 'F', role: 'sorted' }], line: 3, cmp: 3, swp: 1,
        variables: { complexity: time }, narration: `Evaluate key invariant of ${name}.`,
        gameStep: { instruction: qPrompt, type: 'choose-option', targets: ['A', 'F'], options, correctOptionId: correct, hint, xpReward: 35 },
      });
      return rec.getFrames();
    }
  );
}

const cat10Rest: AlgorithmEngine[] = [
  makeFlowEngine(136, 'a-star', 'A* (A-Star) Search Algorithm', 'Intermediate', 'O(E log V)', 'O(V)', 'Heuristic Guide', ['heuristic', 'pathfinding', 'f-g-h'], 'Guides Dijkstra toward the goal using priority f(n) = g(n) + h(n) with an admissible heuristic h(n).', 'pop node minimizing f(n) = g(n) + h(n)', 'For A* to guarantee the optimal shortest path, heuristic h(n) must be:', [{ id: 'adm', label: 'Admissible (never overestimates)' }, { id: 'big', label: 'Much larger than actual cost' }], 'adm', 'Overestimating can cause A* to skip the true shortest route.'),
  makeFlowEngine(137, 'greedy-best-first', 'Greedy Best-First Search', 'Intermediate', 'O(E log V)', 'O(V)', 'Pure Heuristic Dash', ['heuristic', 'greedy', 'fast'], 'Expands the node closest to the goal strictly by h(n), ignoring path cost g(n)—blazing fast but not guaranteed shortest.', 'pop node minimizing h(n) only', 'Does Greedy Best-First Search always find the shortest path?', [{ id: 'no', label: 'No — ignores accumulated cost g(n)' }, { id: 'yes', label: 'Yes — always optimal' }], 'no', 'Only A* (g + h) balances distance traveled and remaining.'),
  makeFlowEngine(138, 'bellman-ford', 'Bellman-Ford Algorithm', 'Intermediate', 'O(V·E)', 'O(V)', 'Negative Edge Solver', ['negative-weights', 'cycle-detect', 'dp'], 'Relaxes every edge up to V - 1 times to support negative edge weights, then checks one extra pass to catch negative cycles.', 'repeat V-1 times: relax all edges; pass V detects negative cycle', 'Why does Bellman-Ford run V - 1 full edge-relaxation passes?', [{ id: 'vp', label: 'Longest simple path has at most V - 1 edges' }, { id: 'hash', label: 'Prime modulus requirement' }], 'vp', 'Each pass guarantees shortest paths using one more edge.'),
  makeFlowEngine(139, 'spfa', 'SPFA (Shortest Path Faster Algorithm)', 'Advanced', 'O(V·E)', 'O(V)', 'Queued Bellman-Ford', ['queue', 'negative-weights', 'average-fast'], 'Optimizes Bellman-Ford by only re-queuing vertices whose dist[] actually decreased during relaxation.', 'enqueue v only when dist[v] improves', 'Which vertices does SPFA push back onto its FIFO queue?', [{ id: 'imp', label: 'Only vertices whose dist[] decreased' }, { id: 'all', label: 'Every vertex every round' }], 'imp', 'Skips redundant relaxations on unchanged subgraphs.'),
  makeFlowEngine(140, 'floyd-warshall', 'Floyd-Warshall (All-Pairs Shortest Path)', 'Intermediate', 'O(V³)', 'O(V²)', 'Triple-Loop Matrix', ['all-pairs', 'dp', 'matrix'], 'Computes shortest paths between every pair (i, j) by testing every intermediate vertex k: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).', 'for k, i, j: d[i][j] = min(d[i][j], d[i][k] + d[k][j])', 'Which loop variable MUST be outermost in Floyd-Warshall?', [{ id: 'k', label: 'k (intermediate vertex)' }, { id: 'j', label: 'j (destination)' }], 'k', 'Paths allowing intermediates {0..k} build directly on {0..k-1}.'),
  makeFlowEngine(141, 'johnsons-algorithm', "Johnson's Algorithm (Sparse All-Pairs)", 'Expert', 'O(V² log V + VE)', 'O(V²)', 'Reweight & Dijkstra', ['all-pairs', 'sparse', 'reweighting'], 'Runs Bellman-Ford once to compute potentials h(v) that make every edge non-negative, then runs Dijkstra from every vertex.', 'w\'(u,v) = w(u,v) + h(u) - h(v) >= 0; run V Dijkstras', 'Johnson’s reweighting formula turns negative edges non-negative so we can run:', [{ id: 'dijk', label: 'Dijkstra from every vertex' }, { id: 'bfs', label: 'BFS only' }], 'dijk', 'Beats Floyd-Warshall dramatically on sparse graphs.'),
  makeFlowEngine(142, 'prims-mst', "Prim's Minimum Spanning Tree (MST)", 'Intermediate', 'O(E log V)', 'O(V)', 'MST Grower', ['greedy', 'mst', 'priority-queue'], 'Grows one connected spanning tree outward from a seed node by repeatedly picking the cheapest edge crossing the cut.', 'repeatedly add min-weight edge connecting tree to unvisited node', 'At every step, Prim’s Algorithm adds the cheapest edge connecting:', [{ id: 'cut', label: 'An inside-tree node to an outside node' }, { id: 'any', label: 'Any two already-visited nodes' }], 'cut', 'By the Cut Property, that edge is guaranteed safe for the MST.'),
  makeFlowEngine(143, 'kruskals-mst', "Kruskal's Minimum Spanning Tree (MST)", 'Intermediate', 'O(E log E)', 'O(V)', 'Edge Sorter MST', ['greedy', 'mst', 'union-find'], 'Sorts all edges by ascending weight and adds each edge that connects two disjoint Union-Find components (no cycle).', 'sort edges; add (u,v) if find(u) != find(v)', 'Which data structure detects cycles in near-O(1) during Kruskal’s MST?', [{ id: 'dsu', label: 'Disjoint Set Union (Union-Find)' }, { id: 'stack', label: 'Monotonic Stack' }], 'dsu', 'find(u) == find(v) means adding (u, v) would close a cycle.'),
  makeFlowEngine(144, 'boruvkas-mst', "Boruvka's Minimum Spanning Tree (MST)", 'Advanced', 'O(E log V)', 'O(V)', 'Parallel MST Merger', ['mst', 'parallel', 'components'], 'Every component simultaneously chooses its cheapest outgoing edge and merges—halving the component count each round.', 'each round: pick min outgoing edge per component & merge', 'How many rounds does Boruvka’s MST run at most?', [{ id: 'log', label: 'O(log V) rounds' }, { id: 'v', label: 'V² rounds' }], 'log', 'Every component merges with at least one other, at least halving component count.'),
  makeFlowEngine(145, 'ford-fulkerson', 'Ford-Fulkerson Max Flow', 'Advanced', 'O(E·maxFlow)', 'O(V + E)', 'Residual Augmenter', ['max-flow', 'residual-graph', 'dfs'], 'Repeatedly finds any augmenting s→t path in the residual network via DFS and pushes bottleneck capacity until no path remains.', 'while augmenting path exists: push bottleneck flow & update residual', 'What guarantees Ford-Fulkerson reaches the exact maximum flow?', [{ id: 'mfmc', label: 'Max-Flow Min-Cut Theorem (no residual s→t path)' }, { id: 'sort', label: 'Sorting vertices alphabetically' }], 'mfmc', 'Reverse residual edges allow cancelling suboptimal earlier flow.', true, { 'A-B': '3/4', 'A-C': '2/2', 'B-D': '3/5', 'C-E': '2/8', 'E-F': '2/3', 'D-F': '3/6' }),
  makeFlowEngine(146, 'edmonds-karp', 'Edmonds-Karp Max Flow', 'Advanced', 'O(V·E²)', 'O(V + E)', 'Shortest Augmenter', ['max-flow', 'bfs', 'polynomial'], 'Specializes Ford-Fulkerson by always selecting the SHORTEST (fewest-edge) augmenting path via BFS, guaranteeing polynomial O(VE²) runtime.', 'use BFS to pick shortest residual path each augmentation', 'How does Edmonds-Karp guarantee strongly polynomial O(V·E²) time?', [{ id: 'bfs', label: 'Uses BFS for shortest augmenting path' }, { id: 'rand', label: 'Picks random edges' }], 'bfs', 'Avoids pathological large-capacity ping-pong paths.', true, { 'A-B': '4/4', 'A-C': '2/2', 'B-D': '4/5', 'D-F': '4/6', 'E-F': '2/3' }),
  makeFlowEngine(147, 'dinics-max-flow', "Dinic's Max Flow Algorithm", 'Expert', 'O(V²·E)', 'O(V + E)', 'Level-Graph Blocker', ['max-flow', 'level-graph', 'blocking-flow'], 'Builds a BFS level graph and pushes multiple blocking flows using DFS with current-arc pointers before rebuilding levels.', 'build BFS level graph → DFS blocking flow until exhausted', 'What two phases alternate inside Dinic’s Max Flow?', [{ id: 'lb', label: 'BFS level graph + DFS blocking flow' }, { id: 'pq', label: 'Sort edges + Union-Find' }], 'lb', 'Drastically faster than Edmonds-Karp in practice (O(E√V) on unit networks).', true, { 'A-B': '4/4', 'A-C': '2/2', 'D-F': '4/6', 'E-F': '2/3' }),
  makeFlowEngine(148, 'hopcroft-karp', 'Hopcroft-Karp Bipartite Matching', 'Expert', 'O(E√V)', 'O(V)', 'Batch Matcher', ['bipartite', 'matching', 'augmenting-paths'], 'Finds a maximal set of vertex-disjoint shortest augmenting paths per phase via BFS + DFS, achieving O(E√V) maximum matching.', 'BFS builds alternating layers; DFS augments disjoint paths', 'Hopcroft-Karp improves naive bipartite matching to:', [{ id: 'ev', label: 'O(E √V)' }, { id: 've3', label: 'O(V³ · E)' }], 'ev', 'Augmenting shortest paths in batches slashes the number of phases to O(√V).', true),
  makeFlowEngine(149, 'hungarian-algorithm', 'Hungarian Algorithm (Assignment Problem)', 'Expert', 'O(n³)', 'O(n²)', 'Min-Cost Assigner', ['assignment', 'bipartite', 'min-cost'], 'Solves optimal 1-to-1 worker-task assignment in O(n³) by subtracting row/column minimums and covering zeros with minimal lines.', 'reduce rows/cols; find min-line zero cover; augment matching', 'What cost matrix operations preserve the optimal assignment in Hungarian Algorithm?', [{ id: 'sub', label: 'Subtracting a constant from any row or column' }, { id: 'sq', label: 'Squaring every entry' }], 'sub', 'Every valid assignment picks exactly 1 element per row & column.'),
  makeFlowEngine(150, 'gale-shapley', 'Gale-Shapley (Stable Marriage Problem)', 'Intermediate', 'O(n²)', 'O(n²)', 'Stable Matcher', ['stable-matching', 'deferred-acceptance', 'nobel'], 'Produces a guaranteed stable matching with zero blocking pairs by letting free proposers pitch their top unasked partner and acceptors keep the best offer.', 'free proposer pitches next pref; acceptor keeps better offer', 'A matching is "stable" when there is no pair (m, w) who:', [{ id: 'bp', label: 'Both strictly prefer each other over current partners' }, { id: 'eq', label: 'Have identical rank indices' }], 'bp', 'Eliminates all blocking pairs in at most n² proposals.'),
];

export const CAT10_SHORTEST_FLOW_ENGINES: AlgorithmEngine[] = [dijkstra, ...cat10Rest];
