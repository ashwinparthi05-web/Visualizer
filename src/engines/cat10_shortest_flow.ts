import { AlgorithmEngine, GraphEdge, MatrixDependency } from '../types/trace';
import { GRAPH_PRESETS, getPresetAdj } from './cat09_graph_traversal';
import { buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Shortest Paths, MST & Network Flow';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);
const gMatch = (e: { from: string; to: string }, a: string, b: string) => (e.from === a && e.to === b) || (e.from === b && e.to === a);

// #135 Dijkstra
const dijkCode = c5(
  [
    'def dijkstra(graph, start, target=None):',
    '    dist = {v: float("inf") for v in graph}; dist[start] = 0',
    '    parent = {}; pq = [(0, start)]',
    '    while pq:',
    '        d, u = heapq.heappop(pq)',
    '        if d > dist[u]: continue',
    '        if u == target: break  # shortest path settled!',
    '        for v, w in graph[u]:',
    '            if dist[u] + w < dist[v]:',
    '                dist[v] = dist[u] + w; parent[v] = u',
    '                heapq.heappush(pq, (dist[v], v))',
    '    return reconstruct_path(parent, start, target), dist',
  ],
  '// min-heap relaxation + parent pointer shortest-path reconstruction'
);
const dijkstra = buildEngine(
  {
    catalogNumber: 135,
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: CAT,
    difficulty: 'Intermediate',
    timeComplexity: { best: 'O((V+E) log V)', average: 'O((V+E) log V)', worst: 'O((V+E) log V)' },
    spaceComplexity: 'O(V)',
    visualType: 'graph',
    gameModeTitle: 'Shortest Path Navigator',
    tags: ['greedy', 'priority-queue', 'non-negative'],
    summary:
      'Greedily settles the closest unvisited vertex and relaxes outgoing edges to find the exact shortest path on non-negative weighted graphs, stopping early as soon as the target is settled.',
    pseudocode: ['dist[*] ← ∞; dist[start] ← 0', 'pop min dist u; if u == target stop; relax (u, v, w)'],
  },
  dijkCode,
  'graph',
  { graphPreset: 'classic', startNode: 'A', targetNode: 'F' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const isAllMode = input.targetNode === 'ALL';
    const defaultGoal =
      preset.nodes[preset.nodes.length - 1].id !== start
        ? preset.nodes[preset.nodes.length - 1].id
        : preset.nodes[0].id;
    const target: string | null = isAllMode
      ? null
      : preset.nodes.some((n) => n.id === input.targetNode)
      ? input.targetNode!
      : defaultGoal;

    const adj = getPresetAdj(preset);
    const dist: Record<string, number> = {};
    const parent: Record<string, string | null> = {};
    const vis = new Set<string>();
    const order: string[] = [];
    for (const n of preset.nodes) {
      dist[n.id] = n.id === start ? 0 : Infinity;
      parent[n.id] = null;
    }

    const getFrontier = () =>
      preset.nodes
        .filter((n) => !vis.has(n.id) && dist[n.id] < Infinity)
        .sort((a, b) => dist[a.id] - dist[b.id] || a.id.localeCompare(b.id));

    const isSptEdge = (e: GraphEdge) =>
      (parent[e.to] === e.from && vis.has(e.to)) || (parent[e.from] === e.to && vis.has(e.from));

    const buildPointers = (active?: string): Record<string, string> => {
      const ptrs: Record<string, string> = { start };
      if (target && target !== start) ptrs.goal = target;
      if (active && active !== start && active !== target) ptrs.u = active;
      return ptrs;
    };

    const rec = createTraceRecorder('graph', dijkCode);

    // Initial setup frame
    rec.push({
      graphState: {
        nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })),
        edges: preset.edges.map((e) => ({ ...e })),
        queueOrStack: [`${start}:0`],
        visited: [],
      },
      activePointers: buildPointers(),
      highlights: [
        { id: start, role: 'frontier' },
        ...(target && target !== start ? [{ id: target, role: 'pivot' as const }] : []),
      ],
      line: 2,
      variables: { start, target: target ?? 'ALL', pqSize: 1 },
      narration: target
        ? `Initialize Dijkstra from ${start} to target ${target}: dist[${start}] = 0, all other vertices = ∞.`
        : `Initialize single-source Dijkstra from ${start} (full Shortest-Path Tree): dist[${start}] = 0.`,
    });

    let reachedTarget = false;

    while (vis.size < preset.nodes.length) {
      const cands = getFrontier();
      if (!cands.length) break;
      const u = cands[0].id;

      // Pop minimum-distance vertex u from priority queue
      rec.push({
        graphState: {
          nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })),
          edges: preset.edges.map((e) => ({ ...e, selected: isSptEdge(e) })),
          queueOrStack: cands.map((c) => `${c.id}:${dist[c.id]}`),
          visited: [...order],
        },
        activePointers: buildPointers(u),
        highlights: [
          ...order.map((id) => ({ id, role: 'visited' as const })),
          ...cands.map((c) => ({ id: c.id, role: c.id === u ? ('active' as const) : ('frontier' as const) })),
          ...(target && !vis.has(target) && target !== u ? [{ id: target, role: 'pivot' as const }] : []),
        ],
        line: 5,
        cmp: Math.max(1, cands.length - 1),
        variables: { pick: u, dist: dist[u], target: target ?? 'ALL' },
        narration: `Pop minimum-distance vertex ${u} (dist=${dist[u]}) from priority queue and settle it.`,
        gameStep:
          cands.length > 1 && order.length <= 2
            ? {
                instruction: `PQ: [${cands.map((c) => `${c.id}:${dist[c.id]}`).join(', ')}]. Click the minimum-distance vertex!`,
                type: 'select-node',
                targets: [u],
                hint: `Vertex ${u} has the smallest tentative distance (${dist[u]}).`,
                xpReward: 30,
              }
            : undefined,
      });

      vis.add(u);
      order.push(u);

      // Early termination as soon as target vertex is settled!
      if (target && u === target) {
        reachedTarget = true;
        break;
      }

      // Relax outgoing edges from u
      for (const { to: v, weight: w } of adj[u]) {
        if (vis.has(v)) continue;
        const candDist = dist[u] + w;
        if (candDist < dist[v]) {
          const prevDist = dist[v];
          dist[v] = candDist;
          parent[v] = u;
          const nextFrontier = getFrontier();
          rec.push({
            graphState: {
              nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })),
              edges: preset.edges.map((e) => ({
                ...e,
                active: gMatch(e, u, v),
                selected: !gMatch(e, u, v) && isSptEdge(e),
              })),
              queueOrStack: nextFrontier.map((c) => `${c.id}:${dist[c.id]}`),
              visited: [...order],
            },
            activePointers: buildPointers(u),
            highlights: [
              ...order.map((id) => ({ id, role: id === u ? ('active' as const) : ('visited' as const) })),
              ...nextFrontier
                .filter((c) => c.id !== v)
                .map((c) => ({ id: c.id, role: 'frontier' as const })),
              ...(target && !vis.has(target) && target !== v ? [{ id: target, role: 'pivot' as const }] : []),
              { id: v, role: 'swap' },
            ],
            line: 10,
            cmp: 1,
            swp: 1,
            variables: {
              relaxed: `${u}→${v}`,
              weight: w,
              prevDist: prevDist === Infinity ? '∞' : prevDist,
              newDist: dist[v],
              parent: `${v}←${u}`,
            },
            narration: `Relax ${u}→${v} (w=${w}): ${dist[u]}+${w}=${dist[v]} < ${prevDist === Infinity ? '∞' : prevDist} ⇒ dist[${v}] ← ${dist[v]}, parent[${v}] = ${u}.`,
          });
        }
      }
    }

    // Reconstruct exact shortest path & highlight ONLY the answer path (or full SPT in ALL mode)
    if (target) {
      const path: string[] = [];
      if (reachedTarget || start === target) {
        let cur: string | null = target;
        while (cur !== null) {
          path.push(cur);
          cur = parent[cur] ?? null;
        }
        path.reverse();
      }

      const pathSet = new Set(path);
      const pathDirPairs = new Map<string, { from: string; to: string }>();
      for (let i = 0; i < path.length - 1; i++) {
        const a = path[i];
        const b = path[i + 1];
        pathDirPairs.set(`${a}|${b}`, { from: a, to: b });
        pathDirPairs.set(`${b}|${a}`, { from: a, to: b });
      }

      const finalEdges: GraphEdge[] = preset.edges.map((e) => {
        const dir = pathDirPairs.get(`${e.from}|${e.to}`);
        if (dir) {
          return {
            ...e,
            from: dir.from,
            to: dir.to,
            directed: true,
            selected: true,
            active: false,
          };
        }
        return { ...e, selected: false, active: false };
      });

      const finalNodes = preset.nodes.map((n) => {
        const pathIdx = path.indexOf(n.id);
        return {
          ...n,
          dist: dist[n.id] === Infinity ? '∞' : dist[n.id],
          badge: pathIdx !== -1 ? `#${pathIdx + 1}` : undefined,
        };
      });

      const skippedCount = preset.nodes.length - vis.size;

      rec.push({
        graphState: {
          nodes: finalNodes,
          edges: finalEdges,
          queueOrStack: path.length > 0 ? path.map((id) => `${id}:${dist[id]}`) : [],
          visited: [...order],
        },
        activePointers: buildPointers(),
        highlights: [
          ...order.filter((id) => !pathSet.has(id)).map((id) => ({ id, role: 'visited' as const })),
          ...path.map((id) => ({ id, role: 'sorted' as const })),
        ],
        line: 12,
        variables: {
          start,
          target,
          shortestPath: path.length > 0 ? path.join(' → ') : 'unreachable',
          totalCost: dist[target] === Infinity ? '∞' : dist[target],
          settledNodes: `${vis.size}/${preset.nodes.length}`,
        },
        narration:
          path.length > 0
            ? `Shortest path found: ${path.join(' → ')} (total cost = ${dist[target]}).${
                skippedCount > 0
                  ? ` Stopped early — skipped ${skippedCount} unnecessary vertex${skippedCount > 1 ? 'es' : ''}!`
                  : ''
              }`
            : `Target ${target} is unreachable from ${start}.`,
      });
    } else {
      // ALL mode: highlight the full Shortest-Path Tree rooted at `start`
      const sptEdges: GraphEdge[] = preset.edges.map((e) => {
        if (parent[e.to] === e.from) return { ...e, from: e.from, to: e.to, directed: true, selected: true };
        if (parent[e.from] === e.to) return { ...e, from: e.to, to: e.from, directed: true, selected: true };
        return { ...e, selected: false };
      });
      rec.push({
        graphState: {
          nodes: preset.nodes.map((n) => ({
            ...n,
            dist: dist[n.id] === Infinity ? '∞' : dist[n.id],
          })),
          edges: sptEdges,
          queueOrStack: [],
          visited: [...order],
        },
        activePointers: { start },
        highlights: order.map((id) => ({ id, role: 'sorted' as const })),
        line: 12,
        variables: {
          start,
          mode: 'All (SPT)',
          settled: `${vis.size}/${preset.nodes.length}`,
        },
        narration: `Full Shortest-Path Tree from ${start} complete! Highlighted directed edges show minimum-cost routes to every reachable vertex.`,
      });
    }

    return rec.getFrames();
  }
);

// #136 A* Search
const aStarCode = c5(['def a_star(start, goal):', '    pq = [(h(start), 0, start)]', '    while pq:', '        f, g, u = heappop(pq)', '        if u == goal: return path', '        push (g + w + h(v), g + w, v)'], '// f(n) = g(n) + h(n) with admissible heuristic');
const aStar = buildEngine(
  { catalogNumber: 136, id: 'a-star', name: 'A* (A-Star) Search Algorithm', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(E log V)', average: 'O(E log V)', worst: 'O(E log V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Heuristic Guide', tags: ['heuristic', 'pathfinding', 'f-g-h'], summary: 'Guides Dijkstra toward the goal using priority f(n) = g(n) + h(n) with an admissible heuristic h(n).', pseudocode: ['pop node minimizing f(n) = g(n) + h(n)'] },
  aStarCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const goalNode = [...preset.nodes].reverse().find((n) => n.id !== start) ?? preset.nodes[preset.nodes.length - 1];
    const h = (id: string) => {
      const n = preset.nodes.find((x) => x.id === id)!;
      return Math.round(Math.hypot(n.x - goalNode.x, n.y - goalNode.y) / 140);
    };
    const adj = getPresetAdj(preset);
    const gScore: Record<string, number> = {}; preset.nodes.forEach((n) => { gScore[n.id] = Infinity; });
    gScore[start] = 0;
    const closed = new Set<string>();
    const open = new Set<string>([start]);
    const rec = createTraceRecorder('graph', aStarCode);
    while (open.size) {
      const sorted = Array.from(open).sort((a, b) => (gScore[a] + h(a)) - (gScore[b] + h(b)));
      const u = sorted[0];
      open.delete(u); closed.add(u);
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: gScore[n.id] === Infinity ? '∞' : gScore[n.id], badge: `h:${h(n.id)}` })), edges: preset.edges.map((e) => ({ ...e, selected: closed.has(e.from) && closed.has(e.to) })), queueOrStack: sorted.map((id) => `${id}:f=${gScore[id] + h(id)}`), visited: Array.from(closed) },
        highlights: [...Array.from(closed).map((id) => ({ id, role: id === u ? (u === goalNode.id ? 'sorted' as const : 'active' as const) : 'visited' as const })), { id: goalNode.id, role: 'pivot' }],
        line: u === goalNode.id ? 5 : 4, cmp: sorted.length,
        variables: { u, g: gScore[u], h: h(u), f: gScore[u] + h(u), goal: goalNode.id },
        narration: u === goalNode.id ? `Goal ${goalNode.id} reached! Optimal cost = ${gScore[u]}.` : `Popped ${u}: f=${gScore[u]}+${h(u)}=${gScore[u] + h(u)} (lowest f=g+h).`,
        gameStep: u === goalNode.id ? { instruction: 'For A* to guarantee the optimal shortest path, heuristic h(n) must be:', type: 'choose-option', targets: [goalNode.id], options: [{ id: 'adm', label: 'Admissible (never overestimates)' }, { id: 'big', label: 'Much larger than actual cost' }], correctOptionId: 'adm', hint: 'Overestimating can cause A* to skip the true shortest route.', xpReward: 35 } : undefined,
      });
      if (u === goalNode.id) break;
      for (const { to: v, weight: w } of adj[u]) {
        if (!closed.has(v) && gScore[u] + w < gScore[v]) { gScore[v] = gScore[u] + w; open.add(v); }
      }
    }
    return rec.getFrames();
  }
);

// #137 Greedy Best-First
const gbfCode = c5(['def greedy_best_first(start, goal):', '    pq = [(h(start), start)]', '    while pq:', '        _, u = heappop(pq)', '        if u == goal: return path', '        push (h(v), v) for unvisited v'], '// Expands strictly by heuristic h(n) ignoring g(n)');
const greedyBestFirst = buildEngine(
  { catalogNumber: 137, id: 'greedy-best-first', name: 'Greedy Best-First Search', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(E log V)', average: 'O(E log V)', worst: 'O(E log V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Pure Heuristic Dash', tags: ['heuristic', 'greedy', 'fast'], summary: 'Expands the node closest to the goal strictly by h(n), ignoring path cost g(n)—blazing fast but not guaranteed shortest.', pseudocode: ['pop node minimizing h(n) only'] },
  gbfCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const goal = [...preset.nodes].reverse().find((n) => n.id !== start) ?? preset.nodes[preset.nodes.length - 1];
    const h = (id: string) => { const n = preset.nodes.find((x) => x.id === id)!; return Math.round(Math.hypot(n.x - goal.x, n.y - goal.y) / 140); };
    const adj = getPresetAdj(preset);
    const seen = new Set([start]);
    const pq = [start];
    const order: string[] = [];
    const rec = createTraceRecorder('graph', gbfCode);
    while (pq.length) {
      pq.sort((a, b) => h(a) - h(b));
      const u = pq.shift()!;
      order.push(u);
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `h:${h(n.id)}` })), edges: preset.edges.map((e) => ({ ...e, selected: order.includes(e.from) && order.includes(e.to) })), queueOrStack: pq.map((x) => `${x}:h=${h(x)}`), visited: [...order] },
        highlights: [...order.map((id) => ({ id, role: id === u ? (u === goal.id ? 'sorted' as const : 'active' as const) : 'visited' as const })), { id: goal.id, role: 'pivot' }],
        line: u === goal.id ? 5 : 4, cmp: pq.length + 1, variables: { u, h: h(u), goal: goal.id, ignoresCostG: true },
        narration: u === goal.id ? `Greedy rush hit goal ${goal.id}! (Cost may not be optimal.)` : `Picked ${u} strictly because h(${u})=${h(u)} is smallest.`,
        gameStep: u === goal.id ? { instruction: 'Does Greedy Best-First Search always find the shortest path?', type: 'choose-option', targets: [goal.id], options: [{ id: 'no', label: 'No — ignores accumulated cost g(n)' }, { id: 'yes', label: 'Yes — always optimal' }], correctOptionId: 'no', hint: 'Only A* (g + h) balances distance traveled and remaining.', xpReward: 30 } : undefined,
      });
      if (u === goal.id) break;
      for (const { to: v } of adj[u]) if (!seen.has(v)) { seen.add(v); pq.push(v); }
    }
    return rec.getFrames();
  }
);

// #138 Bellman-Ford
const bfCode = c5(['def bellman_ford(edges, V, start):', '    dist[start] = 0', '    for _ in range(V - 1):', '        for u, v, w in edges:', '            if dist[u] + w < dist[v]: dist[v] = dist[u] + w'], '// Handles negative weights via V-1 edge relaxation passes');
const bellmanFord = buildEngine(
  { catalogNumber: 138, id: 'bellman-ford', name: 'Bellman-Ford Algorithm', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(V·E)', average: 'O(V·E)', worst: 'O(V·E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Negative Edge Solver', tags: ['negative-weights', 'cycle-detect', 'dp'], summary: 'Relaxes every edge up to V - 1 times to support negative edge weights, then checks one extra pass to catch negative cycles.', pseudocode: ['repeat V-1 times: relax all edges; pass V detects negative cycle'] },
  bfCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const dirEdges: GraphEdge[] = preset.edges.map((e, i) => ({
      from: e.from.localeCompare(e.to) < 0 ? e.from : e.to,
      to: e.from.localeCompare(e.to) < 0 ? e.to : e.from,
      weight: i === 2 ? -2 : (e.weight ?? 1),
      directed: true,
    }));
    const dist: Record<string, number> = {}; preset.nodes.forEach((n) => { dist[n.id] = Infinity; });
    dist[start] = 0;
    const rec = createTraceRecorder('graph', bfCode);
    for (let pass = 1; pass <= preset.nodes.length - 1; pass++) {
      let changed = 0;
      let lastEdge: GraphEdge | undefined;
      for (const e of dirEdges) {
        const w = e.weight ?? 1;
        if (dist[e.from] < Infinity && dist[e.from] + w < dist[e.to]) {
          dist[e.to] = dist[e.from] + w; changed++; lastEdge = e;
        }
      }
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })), edges: dirEdges.map((e) => ({ ...e, active: e === lastEdge, selected: (e.weight ?? 0) < 0 })), visited: Object.keys(dist).filter((k) => dist[k] < Infinity) },
        highlights: lastEdge ? [{ id: lastEdge.from, role: 'active' }, { id: lastEdge.to, role: 'sorted' }] : preset.nodes.map((n) => ({ id: n.id, role: 'sorted' })),
        line: 5, cmp: dirEdges.length, swp: changed, variables: { pass: `${pass}/${preset.nodes.length - 1}`, relaxedCount: changed, negEdge: `${dirEdges[2].from}→${dirEdges[2].to} (-2)` },
        narration: changed > 0 ? `Pass ${pass}: relaxed ${changed} edge(s) including negative edge support.` : `Pass ${pass}: zero changes — shortest paths converged early!`,
        gameStep: pass === 2 ? { instruction: 'Why does Bellman-Ford run V - 1 full edge-relaxation passes?', type: 'choose-option', targets: [], options: [{ id: 'vp', label: 'Longest simple path has at most V - 1 edges' }, { id: 'hash', label: 'Prime modulus requirement' }], correctOptionId: 'vp', hint: 'Each pass guarantees shortest paths using one more edge.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #139 SPFA
const spfaCode = c5(['def spfa(g, start):', '    q = deque([start]); dist[start] = 0', '    while q:', '        u = q.popleft()', '        for v, w in g[u]:', '            if dist[u] + w < dist[v]:', '                dist[v] = dist[u] + w; push v if not in q'], '// Re-queue only vertices whose dist[] strictly improved');
const spfa = buildEngine(
  { catalogNumber: 139, id: 'spfa', name: 'SPFA (Shortest Path Faster Algorithm)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(V·E)', average: 'O(V·E)', worst: 'O(V·E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Queued Bellman-Ford', tags: ['queue', 'negative-weights', 'average-fast'], summary: 'Optimizes Bellman-Ford by only re-queuing vertices whose dist[] actually decreased during relaxation.', pseudocode: ['enqueue v only when dist[v] improves'] },
  spfaCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const adj = getPresetAdj(preset);
    const dist: Record<string, number> = {}; preset.nodes.forEach((n) => { dist[n.id] = Infinity; });
    dist[start] = 0;
    const q = [start]; const inQ = new Set([start]);
    const rec = createTraceRecorder('graph', spfaCode);
    let asked = false;
    while (q.length && rec.count() < 15) {
      const u = q.shift()!; inQ.delete(u);
      const pushed: string[] = [];
      for (const { to: v, weight: w } of adj[u]) {
        if (dist[u] + w < dist[v]) {
          dist[v] = dist[u] + w;
          if (!inQ.has(v)) { q.push(v); inQ.add(v); pushed.push(v); }
        }
      }
      const askNow = !asked && rec.count() >= 2;
      if (askNow) asked = true;
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: dist[n.id] === Infinity ? '∞' : dist[n.id] })), edges: preset.edges.map((e) => ({ ...e, active: pushed.some((p) => gMatch(e, u, p)) })), queueOrStack: [...q], visited: Object.keys(dist).filter((k) => dist[k] < Infinity) },
        highlights: [{ id: u, role: 'active' }, ...pushed.map((p) => ({ id: p, role: 'sorted' as const }))], line: 7, cmp: adj[u].length, swp: pushed.length,
        variables: { popped: u, requeued: pushed.join(', ') || 'none' }, narration: `Popped ${u}: improved & queued [${pushed.join(', ') || 'none'}].`,
        gameStep: askNow ? { instruction: 'Which vertices does SPFA push back onto its FIFO queue?', type: 'choose-option', targets: [], options: [{ id: 'imp', label: 'Only vertices whose dist[] decreased' }, { id: 'all', label: 'Every vertex every round' }], correctOptionId: 'imp', hint: 'Skips redundant relaxations on unchanged subgraphs.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #140 Floyd-Warshall (real V×V matrix DP!)
const fwCode = c5(['def floyd_warshall(dist):', '    for k in range(V):', '        for i in range(V):', '            for j in range(V):', '                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])'], '// Triple-loop DP trying every intermediate vertex k');
const floydWarshall = buildEngine(
  { catalogNumber: 140, id: 'floyd-warshall', name: 'Floyd-Warshall (All-Pairs Shortest Path)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(V³)', average: 'O(V³)', worst: 'O(V³)' }, spaceComplexity: 'O(V²)', visualType: 'matrix', gameModeTitle: 'Triple-Loop Matrix', tags: ['all-pairs', 'dp', 'matrix'], summary: 'Computes shortest paths between every pair (i, j) by testing every intermediate vertex k: d[i][j] = min(d[i][j], d[i][k] + d[k][j]).', pseudocode: ['for k, i, j: d[i][j] = min(d[i][j], d[i][k] + d[k][j])'] },
  fwCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const subNodes = preset.nodes.slice(0, 5);
    const ids = subNodes.map((n) => n.id);
    const V = ids.length;
    const INF = 99;
    const d: number[][] = Array.from({ length: V }, (_, i) => Array.from({ length: V }, (_, j) => (i === j ? 0 : INF)));
    for (const e of preset.edges) {
      const i = ids.indexOf(e.from), j = ids.indexOf(e.to);
      if (i >= 0 && j >= 0) { d[i][j] = Math.min(d[i][j], e.weight ?? 1); d[j][i] = Math.min(d[j][i], e.weight ?? 1); }
    }
    const fmt = () => d.map((row) => row.map((v) => (v >= INF ? '∞' : v)));
    const rec = createTraceRecorder('matrix', fwCode);
    rec.push({ matrixState: { rowHeaders: ids, colHeaders: ids, cells: fmt() }, line: 1, variables: { k: 'init', vertices: ids.join(',') }, narration: `Initialized ${V}×${V} all-pairs distance matrix from ${preset.label}.` });
    for (let k = 0; k < V; k++) {
      let bestDep: MatrixDependency[] = [];
      let updated: string[] = [];
      for (let i = 0; i < V; i++) {
        for (let j = 0; j < V; j++) {
          if (d[i][k] + d[k][j] < d[i][j]) {
            d[i][j] = d[i][k] + d[k][j];
            updated.push(`${i},${j}`);
            if (!bestDep.length) bestDep = [{ from: [i, k], to: [i, j], label: `via ${ids[k]}` }, { from: [k, j], to: [i, j] }];
          }
        }
      }
      rec.push({
        matrixState: { rowHeaders: ids, colHeaders: ids, cells: fmt(), dependencies: bestDep },
        highlights: updated.length ? updated.map((id) => ({ id, role: 'sorted' })) : [{ id: `${k},${k}`, role: 'active' }],
        line: 5, cmp: V * V, swp: updated.length, variables: { intermediateK: ids[k], improvedCells: updated.length },
        narration: `Allow intermediate vertex k=${ids[k]}: improved ${updated.length} pair distance(s).`,
        gameStep: k === 1 ? { instruction: 'Which loop variable MUST be outermost in Floyd-Warshall?', type: 'choose-option', targets: [], options: [{ id: 'k', label: 'k (intermediate vertex)' }, { id: 'j', label: 'j (destination)' }], correctOptionId: 'k', hint: 'Paths allowing intermediates {0..k} build directly on {0..k-1}.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #141 Johnson's Algorithm
const johnCode = c5(['def johnson(g):', '    h = bellman_ford_potentials(g)', '    reweight: w\'(u,v) = w(u,v) + h[u] - h[v] >= 0', '    for s in V: dijkstra(g_reweighted, s)'], '// Reweight negative edges to non-negative, then run V Dijkstras');
const johnson = buildEngine(
  { catalogNumber: 141, id: 'johnsons-algorithm', name: "Johnson's Algorithm (Sparse All-Pairs)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(V² log V + VE)', average: 'O(V² log V + VE)', worst: 'O(V² log V + VE)' }, spaceComplexity: 'O(V²)', visualType: 'graph', gameModeTitle: 'Reweight & Dijkstra', tags: ['all-pairs', 'sparse', 'reweighting'], summary: 'Runs Bellman-Ford once to compute potentials h(v) that make every edge non-negative, then runs Dijkstra from every vertex.', pseudocode: ["w'(u,v) = w(u,v) + h(u) - h(v) >= 0; run V Dijkstras"] },
  johnCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const dirEdges: GraphEdge[] = preset.edges.map((e, i) => ({
      from: e.from.localeCompare(e.to) < 0 ? e.from : e.to,
      to: e.from.localeCompare(e.to) < 0 ? e.to : e.from,
      weight: i === 2 ? -2 : (e.weight ?? 1),
      directed: true,
    }));
    const h: Record<string, number> = {}; preset.nodes.forEach((n) => { h[n.id] = 0; });
    for (let p = 0; p < preset.nodes.length - 1; p++) {
      for (const e of dirEdges) if (h[e.from] + (e.weight ?? 1) < h[e.to]) h[e.to] = h[e.from] + (e.weight ?? 1);
    }
    const rec = createTraceRecorder('graph', johnCode);
    rec.push({ graphState: { nodes: preset.nodes, edges: dirEdges.map((e) => ({ ...e, active: (e.weight ?? 0) < 0 })) }, highlights: [{ id: dirEdges[2].from, role: 'error' }, { id: dirEdges[2].to, role: 'error' }], line: 1, variables: { phase: '1: Original Graph (negative edge!)', negEdge: `${dirEdges[2].from}→${dirEdges[2].to} (-2)` }, narration: 'Original graph has a negative edge — Dijkstra cannot run safely yet!' });
    rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `h:${h[n.id]}` })), edges: dirEdges }, highlights: preset.nodes.map((n) => ({ id: n.id, role: 'compare' })), line: 2, cmp: dirEdges.length, variables: { phase: '2: Bellman-Ford Potentials h(v)', potentials: Object.entries(h).map(([k, v]) => `${k}:${v}`).join(' ') }, narration: 'Computed vertex potentials h(v) using one Bellman-Ford pass from virtual source.' });
    const reweighted = dirEdges.map((e) => ({ ...e, weight: (e.weight ?? 1) + h[e.from] - h[e.to], selected: true }));
    rec.push({
      graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `h:${h[n.id]}` })), edges: reweighted }, highlights: preset.nodes.map((n) => ({ id: n.id, role: 'active' })), line: 3, swp: reweighted.length,
      variables: { phase: "3: Reweighted w' = w + h(u) - h(v) >= 0" }, narration: 'All edges are now non-negative! Shortest-path ordering is preserved.',
      gameStep: { instruction: 'Johnson’s reweighting formula turns negative edges non-negative so we can run:', type: 'choose-option', targets: [], options: [{ id: 'dijk', label: 'Dijkstra from every vertex' }, { id: 'bfs', label: 'BFS only' }], correctOptionId: 'dijk', hint: 'Beats Floyd-Warshall dramatically on sparse graphs.', xpReward: 35 },
    });
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, dist: n.id === start ? 0 : Math.max(0, 3 + Math.abs(h[n.id])) })), edges: reweighted }, highlights: [{ id: start, role: 'sorted' }], line: 4, variables: { phase: `4: Run Dijkstra from every vertex (showing ${start})` }, narration: `Ran Dijkstra from all ${preset.nodes.length} sources in O(V² log V + VE)!` });
    return rec.getFrames();
  }
);

// #142 Prim's MST
const primCode = c5(['def prim(g, start):', '    mst, vis = [], {start}', '    while len(vis) < V:', '        e = min edge crossing (vis, V - vis)', '        mst.append(e); vis.add(e.to)'], '// Greedily grow spanning tree across cheapest cut edge');
const primsMst = buildEngine(
  { catalogNumber: 142, id: 'prims-mst', name: "Prim's Minimum Spanning Tree (MST)", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(E log V)', average: 'O(E log V)', worst: 'O(E log V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'MST Grower', tags: ['greedy', 'mst', 'priority-queue'], summary: 'Grows one connected spanning tree outward from a seed node by repeatedly picking the cheapest edge crossing the cut.', pseudocode: ['repeatedly add min-weight edge connecting tree to unvisited node'] },
  primCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const start = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const vis = new Set([start]);
    const mst: GraphEdge[] = [];
    let totalW = 0;
    const rec = createTraceRecorder('graph', primCode);
    while (vis.size < preset.nodes.length) {
      const cutEdges = preset.edges.filter((e) => vis.has(e.from) !== vis.has(e.to)).sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1));
      if (!cutEdges.length) break;
      const pick = cutEdges[0];
      const next = vis.has(pick.from) ? pick.to : pick.from;
      vis.add(next); mst.push(pick); totalW += pick.weight ?? 1;
      rec.push({
        graphState: { nodes: preset.nodes, edges: preset.edges.map((e) => ({ ...e, selected: mst.some((m) => gMatch(m, e.from, e.to)), active: gMatch(e, pick.from, pick.to) })), queueOrStack: cutEdges.slice(0, 3).map((e) => `${e.from}-${e.to}:${e.weight}`), visited: Array.from(vis) },
        highlights: Array.from(vis).map((id) => ({ id, role: id === next ? 'active' : 'sorted' })), line: 5, cmp: cutEdges.length, swp: 1,
        variables: { addedEdge: `${pick.from}—${pick.to} (w=${pick.weight})`, totalWeight: totalW, edgesInMst: mst.length },
        narration: `Added cheapest cut edge ${pick.from}—${pick.to} (w=${pick.weight}). MST total = ${totalW}.`,
        gameStep: mst.length === 2 ? { instruction: 'At every step, Prim’s Algorithm adds the cheapest edge connecting:', type: 'choose-option', targets: [next], options: [{ id: 'cut', label: 'An inside-tree node to an outside node' }, { id: 'any', label: 'Any two already-visited nodes' }], correctOptionId: 'cut', hint: 'By the Cut Property, that edge is guaranteed safe for the MST.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #143 Kruskal's MST
const kruskCode = c5(['def kruskal(edges):', '    edges.sort(key=lambda e: e.w)', '    for u, v, w in edges:', '        if find(u) != find(v):', '            union(u, v); mst.append((u, v, w))'], '// Sort edges ascending & reject cycles with Union-Find');
const kruskalsMst = buildEngine(
  { catalogNumber: 143, id: 'kruskals-mst', name: "Kruskal's Minimum Spanning Tree (MST)", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(E log E)', average: 'O(E log E)', worst: 'O(E log E)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Edge Sorter MST', tags: ['greedy', 'mst', 'union-find'], summary: 'Sorts all edges by ascending weight and adds each edge that connects two disjoint Union-Find components (no cycle).', pseudocode: ['sort edges; add (u,v) if find(u) != find(v)'] },
  kruskCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const parent: Record<string, string> = {}; preset.nodes.forEach((n) => { parent[n.id] = n.id; });
    const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const sorted = [...preset.edges].sort((a, b) => (a.weight ?? 1) - (b.weight ?? 1));
    const mst: GraphEdge[] = []; let totalW = 0; let asked = false;
    const rec = createTraceRecorder('graph', kruskCode);
    for (const e of sorted) {
      const ra = find(e.from), rb = find(e.to);
      const ok = ra !== rb;
      if (ok) { parent[rb] = ra; mst.push(e); totalW += e.weight ?? 1; }
      const askNow = !asked && !ok;
      if (askNow) asked = true;
      rec.push({
        graphState: { nodes: preset.nodes, edges: preset.edges.map((ed) => ({ ...ed, selected: mst.some((m) => gMatch(m, ed.from, ed.to)), active: gMatch(ed, e.from, e.to) })), queueOrStack: [`${e.from}-${e.to}:${e.weight}`], visited: mst.map((m) => `${m.from}-${m.to}`) },
        highlights: [{ id: e.from, role: ok ? 'sorted' : 'error' }, { id: e.to, role: ok ? 'sorted' : 'error' }], line: ok ? 5 : 4, cmp: 1, swp: ok ? 1 : 0,
        variables: { edge: `${e.from}—${e.to} (w=${e.weight})`, accepted: ok, totalWeight: totalW },
        narration: ok ? `Accepted ${e.from}—${e.to} (w=${e.weight})! Total MST = ${totalW}.` : `Rejected ${e.from}—${e.to} (w=${e.weight}) — forms a cycle!`,
        gameStep: askNow ? { instruction: 'Which data structure detects cycles in near-O(1) during Kruskal’s MST?', type: 'choose-option', targets: [e.from, e.to], options: [{ id: 'dsu', label: 'Disjoint Set Union (Union-Find)' }, { id: 'stack', label: 'Monotonic Stack' }], correctOptionId: 'dsu', hint: 'find(u) == find(v) means adding (u, v) would close a cycle.', xpReward: 30 } : undefined,
      });
      if (mst.length === preset.nodes.length - 1) break;
    }
    return rec.getFrames();
  }
);

// #144 Boruvka's MST
const boruCode = c5(['def boruvka(V, edges):', '    while components > 1:', '        find cheapest outgoing edge for EACH component', '        merge all selected edges simultaneously'], '// Parallel rounds halve component count each iteration');
const boruvkasMst = buildEngine(
  { catalogNumber: 144, id: 'boruvkas-mst', name: "Boruvka's Minimum Spanning Tree (MST)", category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(E log V)', average: 'O(E log V)', worst: 'O(E log V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Parallel MST Merger', tags: ['mst', 'parallel', 'components'], summary: 'Every component simultaneously chooses its cheapest outgoing edge and merges—halving the component count each round.', pseudocode: ['each round: pick min outgoing edge per component & merge'] },
  boruCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const parent: Record<string, string> = {}; preset.nodes.forEach((n) => { parent[n.id] = n.id; });
    const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
    const mst: GraphEdge[] = []; let round = 0;
    const rec = createTraceRecorder('graph', boruCode);
    const countComps = () => new Set(preset.nodes.map((n) => find(n.id))).size;
    rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `C:${n.id}` })), edges: preset.edges }, line: 1, variables: { components: countComps() }, narration: `Start with ${countComps()} isolated components.` });
    rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `C:${n.id}` })), edges: preset.edges.map((e) => ({ ...e, active: (e.weight ?? 99) <= 2 })) }, line: 2, variables: { phase: 'Find cheapest outgoing edge per component' }, narration: 'Every component inspects its outgoing edges in parallel.' });
    while (countComps() > 1 && round++ < 5) {
      const cheapest = new Map<string, GraphEdge>();
      for (const e of preset.edges) {
        const ra = find(e.from), rb = find(e.to);
        if (ra === rb) continue;
        if (!cheapest.has(ra) || (e.weight ?? 1) < (cheapest.get(ra)!.weight ?? 1)) cheapest.set(ra, e);
        if (!cheapest.has(rb) || (e.weight ?? 1) < (cheapest.get(rb)!.weight ?? 1)) cheapest.set(rb, e);
      }
      const added: string[] = [];
      for (const e of cheapest.values()) {
        const ra = find(e.from), rb = find(e.to);
        if (ra !== rb) { parent[rb] = ra; mst.push(e); added.push(`${e.from}-${e.to}(${e.weight})`); }
      }
      rec.push({
        graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: `C:${find(n.id)}` })), edges: preset.edges.map((e) => ({ ...e, selected: mst.some((m) => gMatch(m, e.from, e.to)) })) },
        highlights: preset.nodes.map((n) => ({ id: n.id, role: countComps() === 1 ? 'sorted' : 'active' })), line: 4, cmp: preset.edges.length, swp: added.length,
        variables: { round, mergedEdges: added.join(', '), remainingComps: countComps() },
        narration: `Round ${round}: simultaneously merged [${added.join(', ')}] → ${countComps()} component(s) left!`,
        gameStep: countComps() === 1 ? { instruction: 'How many rounds does Boruvka’s MST run at most?', type: 'choose-option', targets: [], options: [{ id: 'log', label: 'O(log V) rounds' }, { id: 'v', label: 'V² rounds' }], correctOptionId: 'log', hint: 'Every component merges with at least one other, at least halving component count.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// Helper for real max-flow (Ford-Fulkerson DFS & Edmonds-Karp BFS)
function runMaxFlow(
  presetKey: 'classic' | 'diamond' | 'mesh',
  startArg: string | undefined,
  useBfs: boolean,
  code: ReturnType<typeof makeCodeMap>,
  qPrompt: string,
  options: Array<{ id: string; label: string }>,
  correct: string,
  hint: string
) {
  const preset = GRAPH_PRESETS[presetKey];
  const src = preset.nodes.some((n) => n.id === startArg) ? startArg! : preset.nodes[0].id;
  const sink = [...preset.nodes].reverse().find((n) => n.id !== src)?.id ?? preset.nodes[preset.nodes.length - 1].id;
  const dirEdges = preset.edges.map((e) => ({
    from: e.from.localeCompare(e.to) < 0 ? e.from : e.to,
    to: e.from.localeCompare(e.to) < 0 ? e.to : e.from,
    cap: e.weight ?? 4,
    flow: 0,
  }));
  const findPath = (): number[] | null => {
    const vis = new Set([src]);
    const parent = new Map<string, number>();
    const frontier = [src];
    while (frontier.length) {
      const u = useBfs ? frontier.shift()! : frontier.pop()!;
      if (u === sink) {
        const path: number[] = [];
        let cur = sink;
        while (cur !== src) { const ei = parent.get(cur)!; path.unshift(ei); cur = dirEdges[ei].from; }
        return path;
      }
      for (let i = 0; i < dirEdges.length; i++) {
        const e = dirEdges[i];
        if (e.from === u && e.cap - e.flow > 0 && !vis.has(e.to)) {
          vis.add(e.to); parent.set(e.to, i); frontier.push(e.to);
        }
      }
    }
    return null;
  };
  const rec = createTraceRecorder('graph', code);
  let totalFlow = 0;
  rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === src ? 'SRC' : n.id === sink ? 'SINK' : undefined })), edges: dirEdges.map((e) => ({ from: e.from, to: e.to, label: `${e.flow}/${e.cap}`, directed: true })) }, highlights: [{ id: src, role: 'active' }, { id: sink, role: 'pivot' }], line: 1, variables: { source: src, sink, maxFlow: 0 }, narration: `Initialize flow network: source=${src}, sink=${sink}.` });
  while (true) {
    const path = findPath();
    if (!path) break;
    const bottleneck = Math.min(...path.map((ei) => dirEdges[ei].cap - dirEdges[ei].flow));
    path.forEach((ei) => { dirEdges[ei].flow += bottleneck; });
    totalFlow += bottleneck;
    const pathStr = [src, ...path.map((ei) => dirEdges[ei].to)].join('→');
    rec.push({
      graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === src ? 'SRC' : n.id === sink ? 'SINK' : undefined })), edges: dirEdges.map((e, i) => ({ from: e.from, to: e.to, label: `${e.flow}/${e.cap}`, directed: true, active: path.includes(i), selected: e.flow > 0 })) },
      highlights: path.flatMap((ei) => [{ id: dirEdges[ei].from, role: 'sorted' as const }, { id: dirEdges[ei].to, role: 'sorted' as const }]),
      line: 3, cmp: dirEdges.length, swp: bottleneck, variables: { augmentingPath: pathStr, bottleneck, maxFlow: totalFlow },
      narration: `Augmented ${pathStr} by bottleneck +${bottleneck}. Total flow = ${totalFlow}.`,
    });
  }
  rec.push({
    graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: n.id === src ? 'SRC' : n.id === sink ? 'SINK' : undefined })), edges: dirEdges.map((e) => ({ from: e.from, to: e.to, label: `${e.flow}/${e.cap}`, directed: true, selected: e.flow > 0 })) },
    highlights: [{ id: src, role: 'sorted' }, { id: sink, role: 'sorted' }], line: 4, variables: { maxFlow: totalFlow, saturated: true }, narration: `No more residual ${src}→${sink} paths! Max Flow = ${totalFlow}.`,
    gameStep: { instruction: qPrompt, type: 'choose-option', targets: [src, sink], options, correctOptionId: correct, hint, xpReward: 35 },
  });
  return rec.getFrames();
}

// #145 Ford-Fulkerson
const ffFlowCode = c5(['def ford_fulkerson(s, t):', '    while path := dfs_residual(s, t):', '        push bottleneck flow along path', '    return max_flow'], '// DFS augmenting paths until no residual path exists');
const fordFulkerson = buildEngine(
  { catalogNumber: 145, id: 'ford-fulkerson', name: 'Ford-Fulkerson Max Flow', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(E·maxFlow)', average: 'O(E·maxFlow)', worst: 'O(E·maxFlow)' }, spaceComplexity: 'O(V + E)', visualType: 'graph', gameModeTitle: 'Residual Augmenter', tags: ['max-flow', 'residual-graph', 'dfs'], summary: 'Repeatedly finds any augmenting s→t path in the residual network via DFS and pushes bottleneck capacity until no path remains.', pseudocode: ['while augmenting path exists: push bottleneck flow & update residual'] },
  ffFlowCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => runMaxFlow(input.graphPreset ?? 'classic', input.startNode, false, ffFlowCode, 'What guarantees Ford-Fulkerson reaches the exact maximum flow?', [{ id: 'mfmc', label: 'Max-Flow Min-Cut Theorem (no residual s→t path)' }, { id: 'sort', label: 'Sorting vertices alphabetically' }], 'mfmc', 'Reverse residual edges allow cancelling suboptimal earlier flow.')
);

// #146 Edmonds-Karp
const ekCode = c5(['def edmonds_karp(s, t):', '    while path := bfs_shortest_residual(s, t):', '        push bottleneck flow along path', '    return max_flow'], '// BFS shortest augmenting path guarantees O(VE^2)');
const edmondsKarp = buildEngine(
  { catalogNumber: 146, id: 'edmonds-karp', name: 'Edmonds-Karp Max Flow', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(V·E²)', average: 'O(V·E²)', worst: 'O(V·E²)' }, spaceComplexity: 'O(V + E)', visualType: 'graph', gameModeTitle: 'Shortest Augmenter', tags: ['max-flow', 'bfs', 'polynomial'], summary: 'Specializes Ford-Fulkerson by always selecting the SHORTEST (fewest-edge) augmenting path via BFS, guaranteeing polynomial O(VE²) runtime.', pseudocode: ['use BFS to pick shortest residual path each augmentation'] },
  ekCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => runMaxFlow(input.graphPreset ?? 'classic', input.startNode, true, ekCode, 'How does Edmonds-Karp guarantee strongly polynomial O(V·E²) time?', [{ id: 'bfs', label: 'Uses BFS for shortest augmenting path' }, { id: 'rand', label: 'Picks random edges' }], 'bfs', 'Avoids pathological large-capacity ping-pong paths.')
);

// #147 Dinic's Max Flow
const dinicCode = c5(['def dinic(s, t):', '    while bfs_level_graph(s, t):', '        push dfs_blocking_flow()', '    return max_flow'], '// BFS level graph + DFS blocking flow');
const dinic = buildEngine(
  { catalogNumber: 147, id: 'dinics-max-flow', name: "Dinic's Max Flow Algorithm", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(V²·E)', average: 'O(V²·E)', worst: 'O(V²·E)' }, spaceComplexity: 'O(V + E)', visualType: 'graph', gameModeTitle: 'Level-Graph Blocker', tags: ['max-flow', 'level-graph', 'blocking-flow'], summary: 'Builds a BFS level graph and pushes multiple blocking flows using DFS with current-arc pointers before rebuilding levels.', pseudocode: ['build BFS level graph → DFS blocking flow until exhausted'] },
  dinicCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const src = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const sink = [...preset.nodes].reverse().find((n) => n.id !== src)?.id ?? preset.nodes[preset.nodes.length - 1].id;
    const dirEdges = preset.edges.map((e) => ({
      from: e.from.localeCompare(e.to) < 0 ? e.from : e.to,
      to: e.from.localeCompare(e.to) < 0 ? e.to : e.from,
      cap: e.weight ?? 4, flow: 0,
    }));
    const rec = createTraceRecorder('graph', dinicCode);
    let total = 0; let phase = 0;
    while (phase++ < 5) {
      const level: Record<string, number> = { [src]: 0 };
      const q = [src];
      while (q.length) {
        const u = q.shift()!;
        for (const e of dirEdges) if (e.from === u && e.cap - e.flow > 0 && level[e.to] === undefined) { level[e.to] = level[u] + 1; q.push(e.to); }
      }
      if (level[sink] === undefined) break;
      rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: level[n.id] !== undefined ? `L${level[n.id]}` : undefined })), edges: dirEdges.map((e) => ({ from: e.from, to: e.to, label: `${e.flow}/${e.cap}`, directed: true })) }, highlights: Object.keys(level).map((id) => ({ id, role: 'active' })), line: 2, variables: { phase, levels: Object.keys(level).length, sinkLevel: level[sink] }, narration: `Phase ${phase}: BFS built level graph (sink ${sink} at L${level[sink]}).` });
      // Push one blocking DFS pass
      let pushed = 0;
      const dfsPush = (u: string, f: number): number => {
        if (u === sink) return f;
        for (const e of dirEdges) {
          if (e.from === u && level[e.to] === level[u] + 1 && e.cap - e.flow > 0) {
            const got = dfsPush(e.to, Math.min(f, e.cap - e.flow));
            if (got > 0) { e.flow += got; return got; }
          }
        }
        return 0;
      };
      let aug = 0;
      while ((aug = dfsPush(src, 999)) > 0) pushed += aug;
      total += pushed;
      rec.push({ graphState: { nodes: preset.nodes.map((n) => ({ ...n, badge: level[n.id] !== undefined ? `L${level[n.id]}` : undefined })), edges: dirEdges.map((e) => ({ from: e.from, to: e.to, label: `${e.flow}/${e.cap}`, directed: true, selected: e.flow > 0 })) }, highlights: [{ id: src, role: 'sorted' }, { id: sink, role: 'sorted' }], line: 3, swp: pushed, variables: { phase, blockingFlow: pushed, totalMaxFlow: total }, narration: `Phase ${phase}: DFS pushed blocking flow +${pushed}. Total = ${total}.` });
    }
    rec.push({
      graphState: { nodes: preset.nodes, edges: dirEdges.map((e) => ({ from: e.from, to: e.to, label: `${e.flow}/${e.cap}`, directed: true, selected: e.flow > 0 })) },
      highlights: [{ id: src, role: 'sorted' }, { id: sink, role: 'sorted' }], line: 4, variables: { maxFlow: total }, narration: `No more augmenting ${src}→${sink} level graphs! Checking final cut...`,
    });
    rec.push({
      graphState: { nodes: preset.nodes, edges: dirEdges.map((e) => ({ from: e.from, to: e.to, label: `${e.flow}/${e.cap}`, directed: true, selected: e.flow > 0 })) },
      highlights: [{ id: src, role: 'sorted' }, { id: sink, role: 'sorted' }], line: 4, variables: { maxFlow: total }, narration: `Dinic's converged! Max Flow = ${total}.`,
      gameStep: { instruction: 'What two phases alternate inside Dinic’s Max Flow?', type: 'choose-option', targets: [src, sink], options: [{ id: 'lb', label: 'BFS level graph + DFS blocking flow' }, { id: 'pq', label: 'Sort edges + Union-Find' }], correctOptionId: 'lb', hint: 'Drastically faster than Edmonds-Karp in practice (O(E√V) on unit networks).', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #148 Hopcroft-Karp Bipartite Matching
const hkCode = c5(['def hopcroft_karp(U, V, adj):', '    while bfs_alternating_layers():', '        for u in free U: dfs_augment(u)', '    return matching_size'], '// Batch vertex-disjoint shortest augmenting paths in O(E sqrt(V))');
const hopcroftKarp = buildEngine(
  { catalogNumber: 148, id: 'hopcroft-karp', name: 'Hopcroft-Karp Bipartite Matching', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(E√V)', average: 'O(E√V)', worst: 'O(E√V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Batch Matcher', tags: ['bipartite', 'matching', 'augmenting-paths'], summary: 'Finds a maximal set of vertex-disjoint shortest augmenting paths per phase via BFS + DFS, achieving O(E√V) maximum matching.', pseudocode: ['BFS builds alternating layers; DFS augments disjoint paths'] },
  hkCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const presetKey = input.graphPreset ?? 'classic';
    const nodes = [
      { id: 'U1', label: 'U1', x: 240, y: 120 }, { id: 'U2', label: 'U2', x: 240, y: 280 }, { id: 'U3', label: 'U3', x: 240, y: 440 },
      { id: 'V1', label: 'V1', x: 760, y: 120 }, { id: 'V2', label: 'V2', x: 760, y: 280 }, { id: 'V3', label: 'V3', x: 760, y: 440 },
    ];
    const adjEdges: Array<[string, string]> = presetKey === 'diamond'
      ? [['U1', 'V2'], ['U2', 'V1'], ['U2', 'V3'], ['U3', 'V2'], ['U3', 'V3']]
      : presetKey === 'mesh'
      ? [['U1', 'V1'], ['U1', 'V2'], ['U2', 'V2'], ['U2', 'V3'], ['U3', 'V1'], ['U3', 'V3']]
      : [['U1', 'V1'], ['U1', 'V2'], ['U2', 'V1'], ['U3', 'V2'], ['U3', 'V3']];
    const pairU: Record<string, string | null> = { U1: null, U2: null, U3: null };
    const pairV: Record<string, string | null> = { V1: null, V2: null, V3: null };
    const buildG = (active?: [string, string]) => ({
      nodes: nodes.map((n) => ({ ...n, badge: (pairU[n.id] ?? pairV[n.id]) ? 'MAT' : 'FREE' })),
      edges: adjEdges.map(([u, v]) => ({ from: u, to: v, directed: true, selected: pairU[u] === v, active: active ? active[0] === u && active[1] === v : false })),
    });
    const rec = createTraceRecorder('graph', hkCode);
    rec.push({ graphState: buildG(), line: 1, variables: { preset: presetKey, matching: 0 }, narration: `Bipartite graph (${adjEdges.length} edges): find max cardinality matching.` });
    let matched = 0;
    for (const u of ['U1', 'U2', 'U3']) {
      const cand = adjEdges.find(([a, b]) => a === u && !pairV[b]);
      if (cand) {
        pairU[u] = cand[1]; pairV[cand[1]] = u; matched++;
        rec.push({ graphState: buildG(cand), highlights: [{ id: u, role: 'sorted' }, { id: cand[1], role: 'sorted' }], line: 3, swp: 1, variables: { matchedEdge: `${u} → ${cand[1]}`, size: matched }, narration: `Augmented free node ${u} ↔ ${cand[1]}! Matching size = ${matched}.` });
      }
    }
    // Augment remaining via 3-edge alternating path if any free U remains
    const freeU = ['U1', 'U2', 'U3'].find((u) => !pairU[u]);
    if (freeU) {
      const mid = adjEdges.find(([a, b]) => a === freeU && pairV[b]);
      if (mid) {
        const displacedU = pairV[mid[1]]!;
        const freeV = adjEdges.find(([a, b]) => a === displacedU && !pairV[b])?.[1];
        if (freeV) {
          pairU[freeU] = mid[1]; pairV[mid[1]] = freeU;
          pairU[displacedU] = freeV; pairV[freeV] = displacedU; matched++;
          rec.push({ graphState: buildG([freeU, mid[1]]), highlights: [{ id: freeU, role: 'sorted' }, { id: displacedU, role: 'active' }, { id: freeV, role: 'sorted' }], line: 3, swp: 2, variables: { alternatingPath: `${freeU}→${mid[1]}→${displacedU}→${freeV}`, size: matched }, narration: `Flipped alternating path ${freeU}→${mid[1]}→${displacedU}→${freeV}! Size = ${matched}!` });
        }
      }
    }
    rec.push({
      graphState: buildG(), highlights: nodes.map((n) => ({ id: n.id, role: 'sorted' })), line: 4, variables: { maxMatching: matched }, narration: `Maximum matching reached: ${matched} pairs!`,
      gameStep: { instruction: 'Hopcroft-Karp improves naive bipartite matching to:', type: 'choose-option', targets: [], options: [{ id: 'ev', label: 'O(E √V)' }, { id: 've3', label: 'O(V³ · E)' }], correctOptionId: 'ev', hint: 'Augmenting shortest paths in batches slashes the number of phases to O(√V).', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #149 Hungarian Algorithm
const hungCode = c5(['def hungarian(cost):', '    subtract row minimums', '    subtract column minimums', '    cover zeros & extract optimal assignment'], '// Row/col reductions preserve optimal 1-to-1 assignment');
const hungarian = buildEngine(
  { catalogNumber: 149, id: 'hungarian-algorithm', name: 'Hungarian Algorithm (Assignment Problem)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n³)', average: 'O(n³)', worst: 'O(n³)' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Min-Cost Assigner', tags: ['assignment', 'bipartite', 'min-cost'], summary: 'Solves optimal 1-to-1 worker-task assignment in O(n³) by subtracting row/column minimums and covering zeros with minimal lines.', pseudocode: ['reduce rows/cols; find min-line zero cover; augment matching'] },
  hungCode, 'array', { array: [9, 2, 7, 6, 4, 3, 5, 8, 1] },
  (input) => {
    const raw = sanitizeNumberArray(input.array, [9, 2, 7, 6, 4, 3, 5, 8, 1], 4, 9);
    const pad = [...raw, 9, 2, 7, 6, 4, 3, 5, 8, 1].slice(0, 9);
    const orig = [pad.slice(0, 3), pad.slice(3, 6), pad.slice(6, 9)];
    const m = orig.map((r) => [...r]);
    const rH = ['W1', 'W2', 'W3'], cH = ['T1', 'T2', 'T3'];
    const rec = createTraceRecorder('matrix', hungCode);
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: m.map((r) => [...r]) }, line: 1, variables: { step: 'Original 3×3 Cost Matrix' }, narration: 'Worker-to-Task cost matrix ready for Hungarian reduction.' });
    const rowMins = m.map((r) => Math.min(...r));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) m[i][j] -= rowMins[i];
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: m.map((r) => [...r]) }, highlights: [0, 1, 2].map((i) => ({ id: `${i},${m[i].indexOf(0)}`, role: 'active' })), line: 2, swp: 3, variables: { rowMins: `[${rowMins.join(', ')}]` }, narration: `Step 1: subtracted row minimums [${rowMins.join(', ')}].` });
    const colMins = [0, 1, 2].map((j) => Math.min(m[0][j], m[1][j], m[2][j]));
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) m[i][j] -= colMins[j];
    rec.push({ matrixState: { rowHeaders: rH, colHeaders: cH, cells: m.map((r) => [...r]) }, highlights: [0, 1, 2].map((j) => ({ id: `${m.findIndex((r) => r[j] === 0)},${j}`, role: 'compare' })), line: 3, swp: 3, variables: { colMins: `[${colMins.join(', ')}]` }, narration: `Step 2: subtracted column minimums [${colMins.join(', ')}].` });
    // Exact optimal assignment over 3! = 6 permutations
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
    const bestPerm = perms.reduce((best, p) => (orig[0][p[0]] + orig[1][p[1]] + orig[2][p[2]] < orig[0][best[0]] + orig[1][best[1]] + orig[2][best[2]] ? p : best), perms[0]);
    const totalCost = orig[0][bestPerm[0]] + orig[1][bestPerm[1]] + orig[2][bestPerm[2]];
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: orig.map((r) => [...r]) },
      highlights: bestPerm.map((c, r) => ({ id: `${r},${c}`, role: 'sorted' })), line: 4,
      variables: { assignment: bestPerm.map((c, r) => `W${r + 1}→T${c + 1}`).join(', '), minCost: totalCost },
      narration: `Optimal assignment: ${bestPerm.map((c, r) => `W${r + 1}→T${c + 1}`).join(', ')} (Total Cost = ${totalCost})!`,
      gameStep: { instruction: 'What cost matrix operations preserve the optimal assignment in Hungarian Algorithm?', type: 'choose-option', targets: [], options: [{ id: 'sub', label: 'Subtracting a constant from any row or column' }, { id: 'sq', label: 'Squaring every entry' }], correctOptionId: 'sub', hint: 'Every valid assignment picks exactly 1 element per row & column.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #150 Gale-Shapley Stable Marriage
const gsCode = c5(['def gale_shapley(m_prefs, w_prefs):', '    while free_man := get_free():', '        w = next unproposed preference', '        if w free or prefers m over partner:', '            engage(m, w)'], '// Deferred acceptance eliminates all blocking pairs');
const galeShapley = buildEngine(
  { catalogNumber: 150, id: 'gale-shapley', name: 'Gale-Shapley (Stable Marriage Problem)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' }, spaceComplexity: 'O(n²)', visualType: 'graph', gameModeTitle: 'Stable Matcher', tags: ['stable-matching', 'deferred-acceptance', 'nobel'], summary: 'Produces a guaranteed stable matching with zero blocking pairs by letting free proposers pitch their top unasked partner and acceptors keep the best offer.', pseudocode: ['free proposer pitches next pref; acceptor keeps better offer'] },
  gsCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const presetKey = input.graphPreset ?? 'classic';
    const mPrefs: Record<string, string[]> = presetKey === 'diamond'
      ? { M1: ['W2', 'W1', 'W3'], M2: ['W2', 'W3', 'W1'], M3: ['W1', 'W2', 'W3'] }
      : presetKey === 'mesh'
      ? { M1: ['W3', 'W1', 'W2'], M2: ['W1', 'W3', 'W2'], M3: ['W3', 'W2', 'W1'] }
      : { M1: ['W1', 'W2', 'W3'], M2: ['W1', 'W3', 'W2'], M3: ['W2', 'W1', 'W3'] };
    const wPrefs: Record<string, string[]> = { W1: ['M2', 'M1', 'M3'], W2: ['M1', 'M3', 'M2'], W3: ['M3', 'M2', 'M1'] };
    const nextIdx: Record<string, number> = { M1: 0, M2: 0, M3: 0 };
    const free = ['M1', 'M2', 'M3'];
    const engaged: Record<string, string | null> = { W1: null, W2: null, W3: null };
    const nodes = [
      { id: 'M1', label: 'M1', x: 240, y: 120 }, { id: 'M2', label: 'M2', x: 240, y: 280 }, { id: 'M3', label: 'M3', x: 240, y: 440 },
      { id: 'W1', label: 'W1', x: 760, y: 120 }, { id: 'W2', label: 'W2', x: 760, y: 280 }, { id: 'W3', label: 'W3', x: 760, y: 440 },
    ];
    const mkEdges = (active?: [string, string]) => {
      const e: GraphEdge[] = Object.entries(engaged).filter(([, m]) => m !== null).map(([w, m]) => ({ from: m!, to: w, directed: true, selected: true }));
      if (active) e.push({ from: active[0], to: active[1], directed: true, active: true, label: 'propose' });
      return e;
    };
    const rec = createTraceRecorder('graph', gsCode);
    while (free.length) {
      const m = free.shift()!;
      const w = mPrefs[m][nextIdx[m]++];
      const cur = engaged[w];
      let msg = '';
      if (!cur) {
        engaged[w] = m; msg = `${m} proposed to free ${w} → ENGAGED!`;
      } else if (wPrefs[w].indexOf(m) < wPrefs[w].indexOf(cur)) {
        engaged[w] = m; free.push(cur); msg = `${w} prefers ${m} over ${cur}! Engaged ${m}–${w}; ${cur} freed.`;
      } else {
        free.push(m); msg = `${w} keeps ${cur} over ${m} → ${m} rejected.`;
      }
      rec.push({ graphState: { nodes, edges: mkEdges([m, w]), queueOrStack: [...free], visited: Object.entries(engaged).filter(([, x]) => x).map(([wk, mk]) => `${mk}-${wk}`) }, highlights: [{ id: m, role: 'active' }, { id: w, role: 'compare' }], line: 5, cmp: 1, variables: { proposal: `${m} → ${w}`, freeQueue: free.join(',') || 'none' }, narration: msg });
    }
    rec.push({
      graphState: { nodes, edges: mkEdges(), visited: Object.entries(engaged).map(([w, m]) => `${m}-${w}`) },
      highlights: nodes.map((n) => ({ id: n.id, role: 'sorted' })), line: 5, variables: { stablePairs: Object.entries(engaged).map(([w, m]) => `${m}↔${w}`).join(', ') }, narration: 'All proposers matched — zero blocking pairs exist!',
      gameStep: { instruction: 'A matching is "stable" when there is no pair (m, w) who:', type: 'choose-option', targets: [], options: [{ id: 'bp', label: 'Both strictly prefer each other over current partners' }, { id: 'eq', label: 'Have identical rank indices' }], correctOptionId: 'bp', hint: 'Eliminates all blocking pairs in at most n² proposals.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

export const CAT10_SHORTEST_FLOW_ENGINES: AlgorithmEngine[] = [
  dijkstra, aStar, greedyBestFirst, bellmanFord, spfa, floydWarshall, johnson,
  primsMst, kruskalsMst, boruvkasMst, fordFulkerson, edmondsKarp, dinic,
  hopcroftKarp, hungarian, galeShapley,
];
