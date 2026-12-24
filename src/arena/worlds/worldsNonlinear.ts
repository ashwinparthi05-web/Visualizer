import { ParticleSystem, drawCyberGrid, drawCornerPanel, drawGlowText, rgba } from '../particles';
import { FeedbackCallback, WorldController } from './WorldCanvasEngine';

// ---------------------------------------------------------------------------
// 5. TREE KINGDOM (BST + 4 Traversals)
// ---------------------------------------------------------------------------
export function createTreeKingdom(emit: FeedbackCallback): WorldController {
  interface BNode { val: number; left: number; right: number; x: number; y: number; tx: number; ty: number; col: string; glow: number }
  let nodes: BNode[] = [];
  let root = -1;
  let trav: number[] = [];
  let travStep = 0;
  let travTimer = 0;
  let travName = 'NONE';
  let traversing = false;
  let lastOp = 'READY';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  const layout = (idx: number, x: number, y: number, spread: number) => {
    if (idx < 0) return;
    nodes[idx].tx = x; nodes[idx].ty = y;
    layout(nodes[idx].left, x - spread, y + 66, spread * 0.54);
    layout(nodes[idx].right, x + spread, y + 66, spread * 0.54);
  };

  const insertVal = (val: number) => {
    if (nodes.some((n) => n.val === val)) return false;
    const node: BNode = { val, left: -1, right: -1, x: lastW / 2, y: 68, tx: lastW / 2, ty: 68, col: '#A855F7', glow: 1 };
    if (root === -1) root = 0;
    else {
      let cur = root;
      while (cur !== -1) {
        if (val < nodes[cur].val) {
          if (nodes[cur].left === -1) { nodes[cur].left = nodes.length; break; }
          cur = nodes[cur].left;
        } else {
          if (nodes[cur].right === -1) { nodes[cur].right = nodes.length; break; }
          cur = nodes[cur].right;
        }
      }
    }
    nodes.push(node);
    layout(root, lastW / 2, 68, Math.min(200, lastW * 0.23));
    return true;
  };

  const resetColors = () => nodes.forEach((n) => { n.col = '#A855F7'; });
  const heightOf = (i: number): number => (i < 0 ? 0 : 1 + Math.max(heightOf(nodes[i].left), heightOf(nodes[i].right)));

  const startTrav = (kind: 'INORDER' | 'PREORDER' | 'POSTORDER' | 'LEVEL') => {
    resetColors(); trav = []; travStep = 0; travName = kind; traversing = true; travTimer = 0;
    const inO = (i: number) => { if (i < 0) return; inO(nodes[i].left); trav.push(i); inO(nodes[i].right); };
    const preO = (i: number) => { if (i < 0) return; trav.push(i); preO(nodes[i].left); preO(nodes[i].right); };
    const postO = (i: number) => { if (i < 0) return; postO(nodes[i].left); postO(nodes[i].right); trav.push(i); };
    if (kind === 'INORDER') inO(root);
    else if (kind === 'PREORDER') preO(root);
    else if (kind === 'POSTORDER') postO(root);
    else {
      const q = root >= 0 ? [root] : [];
      while (q.length) {
        const u = q.shift()!; trav.push(u);
        if (nodes[u].left >= 0) q.push(nodes[u].left);
        if (nodes[u].right >= 0) q.push(nodes[u].right);
      }
    }
    lastOp = kind;
    const triggers = ['tree:trav_any', kind === 'INORDER' ? 'tree:inorder' : kind === 'LEVEL' ? 'tree:level' : 'tree:dfstrav'];
    emit({ toast: `Started ${kind} traversal!`, toastColor: '#A855F7', scoreDelta: 25, xpDelta: 15, triggers, achievements: ['tree_walker'] });
  };

  return {
    init(w, h) {
      lastW = w; lastH = h; nodes = []; root = -1; trav = []; traversing = false; travName = 'NONE'; lastOp = 'READY';
      [50, 30, 70, 20, 40, 60, 80].forEach((v) => insertVal(v));
      nodes.forEach((n) => { n.x = n.tx; n.y = n.ty; });
    },
    update(dt, w, h) {
      lastW = w; lastH = h; particles.update(dt);
      nodes.forEach((n) => { n.x += (n.tx - n.x) * Math.min(1, dt * 7); n.y += (n.ty - n.y) * Math.min(1, dt * 7); n.glow = Math.max(0, n.glow - dt * 1.4); });
      if (traversing) {
        travTimer -= dt;
        if (travTimer <= 0) {
          travTimer = 0.42;
          if (travStep < trav.length) {
            const ni = trav[travStep++];
            nodes[ni].col = '#10B981'; nodes[ni].glow = 1;
            particles.burst(nodes[ni].x, nodes[ni].y, '#10B981', 10, 80);
            emit({ sound: 'tick' });
          } else {
            traversing = false;
            emit({ toast: `${travName} traversal complete!`, toastColor: '#10B981', scoreDelta: 50, xpDelta: 20, sound: 'success' });
          }
        }
      }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#A855F7');
      nodes.forEach((n) => {
        [n.left, n.right].forEach((cid) => {
          if (cid < 0) return;
          const c = nodes[cid];
          ctx.strokeStyle = '#4a4760'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(c.x, c.y); ctx.stroke();
        });
      });
      nodes.forEach((n, i) => {
        const r = 21;
        if (n.glow > 0) {
          ctx.fillStyle = rgba(n.col, n.glow * 0.25);
          ctx.beginPath(); ctx.arc(n.x, n.y, r + 9, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = n.col === '#10B981' ? '#8fe3a8' : n.col === '#F59E0B' ? '#ffd84d' : '#ffffff';
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = i === root ? 3 : 2.2; ctx.stroke();
        drawGlowText(ctx, String(n.val), n.x, n.y, 14, '#1f1d2b');
        if (i === root) {
          ctx.fillStyle = '#6d28d9'; ctx.font = '700 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText('ROOT', n.x, n.y - 29);
        }
      });

      if (trav.length) {
        const ribbon = trav.slice(0, travStep).map((i) => nodes[i]?.val).join(' → ');
        drawCornerPanel(ctx, 18, h - 54, w - 36, 40, '#A855F7', travName);
        ctx.fillStyle = '#0f8a5f'; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(ribbon || 'Starting...', 30, h - 22);
      }
      particles.draw(ctx);
    },
    runAction(action, payload) {
      const val = Math.max(1, Math.min(999, Math.round(Number(payload?.value ?? 25)) || 25));
      if (action === 'insert') {
        if (nodes.length >= 15) { emit({ toast: 'Kingdom full (max 15 nodes)!', toastColor: '#EF4444', sound: 'error' }); return; }
        if (!insertVal(val)) { emit({ toast: `${val} already exists in BST.`, toastColor: '#F59E0B', sound: 'error' }); return; }
        lastOp = `INSERT ${val}`;
        emit({ toast: `Inserted ${val} into BST.`, toastColor: '#A855F7', scoreDelta: 30, xpDelta: 15, sound: 'tick', triggers: ['tree:insert'] });
      } else if (action === 'search') {
        resetColors();
        let cur = root, steps = 0;
        while (cur >= 0) {
          nodes[cur].col = '#F59E0B'; nodes[cur].glow = 1; steps++;
          if (nodes[cur].val === val) {
            nodes[cur].col = '#10B981';
            particles.burst(nodes[cur].x, nodes[cur].y, '#10B981', 20, 140);
            lastOp = `FOUND ${val}`;
            emit({ toast: `Found ${val} in ${steps} BST step(s)!`, toastColor: '#10B981', scoreDelta: 45, xpDelta: 20, sound: 'success', triggers: ['tree:search'] });
            return;
          }
          cur = val < nodes[cur].val ? nodes[cur].left : nodes[cur].right;
        }
        emit({ toast: `${val} not in tree (${steps} checked).`, toastColor: '#EF4444', sound: 'error', triggers: ['tree:search'] });
      } else if (action === 'inorder') startTrav('INORDER');
      else if (action === 'preorder') startTrav('PREORDER');
      else if (action === 'postorder') startTrav('POSTORDER');
      else if (action === 'levelorder') startTrav('LEVEL');
      else if (action === 'reset') { this.init(lastW, lastH); emit({ toast: 'Tree Kingdom reset.', toastColor: '#94A3B8', sound: 'tick' }); }
    },
    getQuickStats: () => [
      { label: 'NODES', value: String(nodes.length), accent: '#A855F7' },
      { label: 'HEIGHT', value: String(heightOf(root)), accent: '#06B6D4' },
      { label: 'WALK', value: travName, accent: '#10B981' },
    ],
    getComplexity: () => ({ time: 'O(log n)', space: 'O(h)', op: lastOp }),
  };
}

// ---------------------------------------------------------------------------
// 6. GRAPH CITY (Draggable Nodes + BFS / DFS / Dijkstra)
// ---------------------------------------------------------------------------
export function createGraphCity(emit: FeedbackCallback): WorldController {
  interface GNode { x: number; y: number; label: string; col: string; dist: string; glow: number }
  interface GEdge { f: number; t: number; w: number; active: boolean }
  let nodes: GNode[] = [];
  let edges: GEdge[] = [];
  let dragging = -1;
  let draggedOnce = false;
  let order: number[] = [];
  let step = 0;
  let timer = 0;
  let running = false;
  let algo = 'NONE';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  const buildDefault = (w: number, h: number) => {
    nodes = [
      { x: w * 0.16, y: h * 0.46, label: 'A', col: '#F59E0B', dist: '', glow: 0 },
      { x: w * 0.38, y: h * 0.24, label: 'B', col: '#F59E0B', dist: '', glow: 0 },
      { x: w * 0.64, y: h * 0.24, label: 'C', col: '#F59E0B', dist: '', glow: 0 },
      { x: w * 0.38, y: h * 0.72, label: 'D', col: '#F59E0B', dist: '', glow: 0 },
      { x: w * 0.64, y: h * 0.72, label: 'E', col: '#F59E0B', dist: '', glow: 0 },
      { x: w * 0.85, y: h * 0.46, label: 'F', col: '#F59E0B', dist: '', glow: 0 },
    ];
    edges = [
      { f: 0, t: 1, w: 4, active: false }, { f: 0, t: 3, w: 2, active: false },
      { f: 1, t: 2, w: 5, active: false }, { f: 1, t: 3, w: 1, active: false },
      { f: 3, t: 4, w: 6, active: false }, { f: 2, t: 4, w: 2, active: false },
      { f: 2, t: 5, w: 4, active: false }, { f: 4, t: 5, w: 3, active: false },
    ];
    order = []; step = 0; running = false; algo = 'NONE';
  };

  const adjList = () => {
    const adj: Array<Array<{ to: number; w: number }>> = nodes.map(() => []);
    edges.forEach((e) => { adj[e.f].push({ to: e.t, w: e.w }); adj[e.t].push({ to: e.f, w: e.w }); });
    return adj;
  };

  return {
    init(w, h) { lastW = w; lastH = h; buildDefault(w, h); },
    update(dt, w, h) {
      lastW = w; lastH = h; particles.update(dt);
      nodes.forEach((n) => { n.glow = Math.max(0, n.glow - dt * 1.4); });
      if (!running) return;
      timer -= dt;
      if (timer > 0) return;
      timer = 0.44;
      if (step < order.length) {
        const u = order[step++];
        nodes[u].col = algo === 'DIJKSTRA' ? '#10B981' : algo === 'BFS' ? '#06B6D4' : '#A855F7';
        nodes[u].glow = 1;
        particles.burst(nodes[u].x, nodes[u].y, nodes[u].col, 12, 95);
        emit({ sound: 'tick' });
      } else {
        running = false;
        emit({ toast: `${algo} finished visiting ${order.length} nodes!`, toastColor: '#10B981', scoreDelta: 65, xpDelta: 25, sound: 'success' });
      }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#F59E0B');
      edges.forEach((e) => {
        const a = nodes[e.f], b = nodes[e.t];
        if (!a || !b) return;
        ctx.strokeStyle = e.active ? '#0f8a5f' : '#94a3b8';
        ctx.lineWidth = e.active ? 3.5 : 2;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();

        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        ctx.fillStyle = e.active ? '#dcf8e5' : '#ffffff'; ctx.fillRect(mx - 12, my - 9, 24, 18);
        ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 1.5; ctx.strokeRect(mx - 12, my - 9, 24, 18);
        ctx.fillStyle = '#1f1d2b';
        ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(e.w), mx, my);
      });
      nodes.forEach((n) => {
        if (n.glow > 0) {
          ctx.fillStyle = rgba(n.col, n.glow * 0.28);
          ctx.beginPath(); ctx.arc(n.x, n.y, 32, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = n.col === '#10B981' ? '#8fe3a8' : n.col === '#06B6D4' ? '#8ecbff' : n.col === '#A855F7' ? '#c3b1ff' : '#fff4c2';
        ctx.beginPath(); ctx.arc(n.x, n.y, 23, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 2.5; ctx.stroke();
        drawGlowText(ctx, n.label, n.x, n.y, 15, '#1f1d2b');
        if (n.dist) {
          ctx.fillStyle = '#2563eb'; ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(`d:${n.dist}`, n.x, n.y + 34);
        }
      });
      ctx.fillStyle = '#4a4760'; ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('TIP: Drag any node to rearrange the city skyline', 16, h - 14);
      particles.draw(ctx);
    },
    onPointerDown(x, y) {
      for (let i = nodes.length - 1; i >= 0; i--) {
        if (Math.hypot(nodes[i].x - x, nodes[i].y - y) <= 28) {
          dragging = i; return;
        }
      }
    },
    onPointerMove(x, y) {
      if (dragging < 0) return;
      nodes[dragging].x = Math.max(32, Math.min(lastW - 32, x));
      nodes[dragging].y = Math.max(32, Math.min(lastH - 36, y));
      if (!draggedOnce) {
        draggedOnce = true;
        emit({ toast: 'Node repositioned!', toastColor: '#F59E0B', scoreDelta: 15, xpDelta: 10, triggers: ['graph:drag'] });
      }
    },
    onPointerUp() { dragging = -1; },
    runAction(action) {
      const adj = adjList();
      if (action === 'bfs') {
        nodes.forEach((n) => { n.col = '#F59E0B'; n.dist = ''; }); edges.forEach((e) => { e.active = false; });
        const vis = new Set([0]), q = [0]; order = [];
        while (q.length) {
          const u = q.shift()!; order.push(u);
          for (const { to } of adj[u]) if (!vis.has(to)) { vis.add(to); q.push(to); }
        }
        algo = 'BFS'; step = 0; timer = 0; running = true;
        emit({ toast: 'Running BFS wavefront from A...', toastColor: '#06B6D4', scoreDelta: 20, triggers: ['graph:bfs', 'graph:algo'], achievements: ['bfs_master'] });
      } else if (action === 'dfs') {
        nodes.forEach((n) => { n.col = '#F59E0B'; n.dist = ''; }); edges.forEach((e) => { e.active = false; });
        const vis = new Set<number>(); order = [];
        const go = (u: number) => { vis.add(u); order.push(u); for (const { to } of adj[u]) if (!vis.has(to)) go(to); };
        go(0);
        algo = 'DFS'; step = 0; timer = 0; running = true;
        emit({ toast: 'Running deep DFS from A...', toastColor: '#A855F7', scoreDelta: 20, triggers: ['graph:dfs', 'graph:algo'] });
      } else if (action === 'dijkstra') {
        const d = nodes.map(() => Infinity), prev = nodes.map(() => -1), vis = new Set<number>();
        d[0] = 0; order = [];
        for (let k = 0; k < nodes.length; k++) {
          let u = -1;
          for (let i = 0; i < nodes.length; i++) if (!vis.has(i) && (u === -1 || d[i] < d[u])) u = i;
          if (u === -1 || d[u] === Infinity) break;
          vis.add(u); order.push(u);
          for (const { to, w } of adj[u]) if (d[u] + w < d[to]) { d[to] = d[u] + w; prev[to] = u; }
        }
        nodes.forEach((n, i) => { n.dist = d[i] === Infinity ? '∞' : String(d[i]); n.col = '#F59E0B'; });
        edges.forEach((e) => { e.active = prev[e.t] === e.f || prev[e.f] === e.t; });
        algo = 'DIJKSTRA'; step = 0; timer = 0; running = true;
        emit({ toast: 'Shortest-path tree locked from A!', toastColor: '#10B981', scoreDelta: 45, xpDelta: 20, triggers: ['graph:dijkstra', 'graph:algo'] });
      } else if (action === 'addNode') {
        if (nodes.length >= 10) { emit({ toast: 'City reached max capacity (10 nodes)!', toastColor: '#EF4444', sound: 'error' }); return; }
        const label = String.fromCharCode(65 + nodes.length);
        const angle = nodes.length * 1.1;
        const x = Math.max(55, Math.min(lastW - 55, lastW / 2 + Math.cos(angle) * 210));
        const y = Math.max(55, Math.min(lastH - 55, lastH / 2 + Math.sin(angle) * 130));
        const newIdx = nodes.length;
        nodes.push({ x, y, label, col: '#F59E0B', dist: '', glow: 1 });
        edges.push({ f: Math.max(0, newIdx - 2), t: newIdx, w: 1 + (newIdx % 7), active: false });
        emit({ toast: `Added district node ${label}!`, toastColor: '#F59E0B', scoreDelta: 25, xpDelta: 15, sound: 'tick', triggers: ['graph:addnode'] });
      } else if (action === 'reset') {
        buildDefault(lastW, lastH);
        emit({ toast: 'Graph City reset.', toastColor: '#94A3B8', sound: 'tick' });
      }
    },
    getQuickStats: () => [
      { label: 'NODES', value: String(nodes.length), accent: '#F59E0B' },
      { label: 'EDGES', value: String(edges.length), accent: '#06B6D4' },
      { label: 'ALGO', value: algo, accent: '#10B981' },
    ],
    getComplexity: () => ({ time: algo === 'DIJKSTRA' ? 'O(E log V)' : 'O(V + E)', space: 'O(V)', op: algo }),
  };
}

// ---------------------------------------------------------------------------
// 7. RECURSION TEMPLE (Fibonacci / Factorial / Tower of Hanoi)
// ---------------------------------------------------------------------------
export function createRecursionTemple(emit: FeedbackCallback): WorldController {
  let mode: 'FIB' | 'FACT' | 'HANOI' = 'HANOI';
  let stackLines: string[] = [];
  let pegs: Array<Array<{ sz: number; col: string }>> = [[], [], []];
  let moves: Array<[number, number]> = [];
  let moveIdx = 0;
  let running = false;
  let timer = 0;
  let diskCount = 4;
  let lastOp = 'HANOI';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();
  const diskCols = ['#F43F5E', '#F97316', '#F59E0B', '#10B981', '#06B6D4', '#A855F7'];

  const setupHanoi = (n: number) => {
    diskCount = Math.max(2, Math.min(6, n));
    pegs = [[], [], []]; moves = []; moveIdx = 0; running = false;
    for (let i = diskCount; i >= 1; i--) pegs[0].push({ sz: i, col: diskCols[(i - 1) % diskCols.length] });
    const solve = (d: number, f: number, t: number, a: number) => {
      if (d <= 0) return;
      solve(d - 1, f, a, t); moves.push([f, t]); solve(d - 1, a, t, f);
    };
    solve(diskCount, 0, 2, 1);
  };

  const stepHanoi = () => {
    if (moveIdx >= moves.length) {
      running = false;
      particles.burst(lastW * 0.75, lastH * 0.55, '#EC4899', 30, 180);
      emit({ toast: `Tower of Hanoi solved in ${moves.length} moves!`, toastColor: '#10B981', scoreDelta: 120, xpDelta: 50, sound: 'success', triggers: ['rec:hanoi_done', 'rec:boss'], achievements: ['hanoi_solver'] });
      return;
    }
    const [f, t] = moves[moveIdx++];
    const disk = pegs[f].pop();
    if (disk) pegs[t].push(disk);
    emit({ sound: 'tick' });
    if (moveIdx >= moves.length) {
      running = false;
      particles.burst(lastW * 0.75, lastH * 0.55, '#10B981', 30, 180);
      emit({ toast: `Solved in ${moves.length} moves (2^${diskCount}-1)!`, toastColor: '#10B981', scoreDelta: 120, xpDelta: 50, sound: 'success', triggers: ['rec:hanoi_done', 'rec:boss'], achievements: ['hanoi_solver'] });
    }
  };

  return {
    init(w, h) { lastW = w; lastH = h; mode = 'HANOI'; setupHanoi(4); },
    update(dt, w, h) {
      lastW = w; lastH = h; particles.update(dt);
      if (mode === 'HANOI' && running) {
        timer -= dt;
        if (timer <= 0) { timer = 0.38; stepHanoi(); }
      }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#EC4899');
      // Soft pastel temple pillars
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = 'rgba(255, 158, 196, 0.22)';
        ctx.fillRect(i * (w / 5) - 8, 20, 16, h - 40);
      }

      if (mode === 'HANOI') {
        const pegBaseY = h - 62;
        const pegX = [w * 0.22, w * 0.5, w * 0.78];
        const labels = ['SOURCE', 'AUXILIARY', 'DESTINATION'];
        pegs.forEach((peg, p) => {
          ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(pegX[p], pegBaseY); ctx.lineTo(pegX[p], pegBaseY - 170); ctx.stroke();
          ctx.fillStyle = '#ffb37a'; ctx.fillRect(pegX[p] - 64, pegBaseY, 128, 9);
          ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 1.6; ctx.strokeRect(pegX[p] - 64, pegBaseY, 128, 9);
          ctx.fillStyle = '#4a4760'; ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
          ctx.fillText(labels[p], pegX[p], pegBaseY + 24);
          peg.forEach((d, idx) => {
            const dw = 32 + d.sz * 17;
            const dy = pegBaseY - (idx + 1) * 22;
            ctx.fillStyle = d.col;
            ctx.fillRect(pegX[p] - dw / 2, dy, dw, 18);
            ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 1.6; ctx.strokeRect(pegX[p] - dw / 2, dy, dw, 18);
            ctx.fillStyle = '#ffffff'; ctx.font = '700 10px "JetBrains Mono", monospace';
            ctx.fillText(String(d.sz), pegX[p], dy + 13);
          });
        });

        const pct = moves.length ? moveIdx / moves.length : 0;
        drawCornerPanel(ctx, 20, 18, 220, 48, '#EC4899', `HANOI MOVES: ${moveIdx}/${moves.length}`);
        ctx.fillStyle = '#ff9ec4'; ctx.fillRect(30, 48, 200 * pct, 8);
        ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 1.2; ctx.strokeRect(30, 48, 200, 8);
      } else {
        drawCornerPanel(ctx, w * 0.14, 34, w * 0.72, h - 68, '#EC4899', mode === 'FIB' ? 'FIBONACCI CALL STACK' : 'FACTORIAL CALL STACK');
        stackLines.forEach((ln, i) => {
          const y = 78 + i * 32;
          if (y > h - 55) return;
          ctx.fillStyle = i === stackLines.length - 1 ? '#ffe1ee' : '#fffdf7';
          ctx.fillRect(w * 0.18, y - 12, w * 0.64, 24);
          ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 1.4; ctx.strokeRect(w * 0.18, y - 12, w * 0.64, 24);
          ctx.fillStyle = '#1f1d2b'; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
          ctx.fillText(ln, w * 0.2, y + 4);
        });
      }
      particles.draw(ctx);
    },
    runAction(action, payload) {
      const n = Math.max(2, Math.min(8, Math.round(Number(payload?.value ?? 5)) || 5));
      if (action === 'fibonacci') {
        mode = 'FIB'; running = false; stackLines = [];
        const memo: Record<number, number> = { 0: 0, 1: 1 };
        for (let i = 2; i <= n; i++) memo[i] = memo[i - 1] + memo[i - 2];
        for (let i = n; i >= 1; i--) stackLines.push(`fib(${i}) → ${memo[i]}  ${i >= 2 ? `= fib(${i - 1}) + fib(${i - 2})` : '(base)'}`);
        lastOp = `FIB(${n})=${memo[n]}`;
        emit({ toast: `fib(${n}) = ${memo[n]} traced!`, toastColor: '#EC4899', scoreDelta: 40, xpDelta: 20, sound: 'success', triggers: ['rec:fib', 'rec:boss'] });
      } else if (action === 'factorial') {
        mode = 'FACT'; running = false; stackLines = [];
        let acc = 1;
        for (let i = 1; i <= n; i++) { acc *= i; stackLines.unshift(`${i}! → ${acc}${i === 1 ? ' (base case)' : ` = ${i} × ${i - 1}!`}`); }
        lastOp = `${n}! = ${acc}`;
        emit({ toast: `factorial(${n}) = ${acc}`, toastColor: '#A855F7', scoreDelta: 35, xpDelta: 18, sound: 'success', triggers: ['rec:fact'] });
      } else if (action === 'hanoiInit') {
        mode = 'HANOI'; setupHanoi(n); lastOp = `HANOI(${diskCount})`;
        emit({ toast: `Tower of Hanoi initialized (${diskCount} disks, ${moves.length} moves).`, toastColor: '#06B6D4', scoreDelta: 15, triggers: ['rec:hanoi_init'] });
      } else if (action === 'hanoiStep') {
        if (mode !== 'HANOI') { mode = 'HANOI'; setupHanoi(4); }
        running = false; stepHanoi();
        emit({ toast: `Moved disk (${moveIdx}/${moves.length})`, toastColor: '#EC4899', scoreDelta: 15, triggers: ['rec:hanoi_step'] });
      } else if (action === 'hanoiRun') {
        if (mode !== 'HANOI') { mode = 'HANOI'; setupHanoi(4); }
        running = !running;
        emit({ toast: running ? 'Auto-solving Hanoi...' : 'Paused', toastColor: '#F59E0B', sound: 'tick' });
      } else if (action === 'reset') {
        this.init(lastW, lastH); emit({ toast: 'Recursion Temple reset.', toastColor: '#94A3B8', sound: 'tick' });
      }
    },
    getQuickStats: () => [
      { label: 'MODE', value: mode, accent: '#EC4899' },
      { label: 'DISKS', value: String(diskCount), accent: '#06B6D4' },
      { label: 'MOVES', value: mode === 'HANOI' ? `${moveIdx}/${moves.length}` : String(stackLines.length), accent: '#10B981' },
    ],
    getComplexity: () => ({ time: mode === 'HANOI' ? 'O(2ⁿ)' : 'O(n)', space: 'O(n)', op: lastOp }),
  };
}

// ---------------------------------------------------------------------------
// 8. HASH CYBER ARENA (Prime 11 Chaining)
// ---------------------------------------------------------------------------
export function createHashArena(emit: FeedbackCallback): WorldController {
  const SIZE = 11;
  let table: Array<Array<{ k: number; v: number; col: string }>> = [];
  let collisions = 0;
  let hlBucket = -1;
  let lastOp = 'READY';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  const insertKey = (k: number, v: number, silent = false) => {
    const idx = ((k % SIZE) + SIZE) % SIZE;
    const exist = table[idx].find((e) => e.k === k);
    if (exist) { exist.v = v; hlBucket = idx; return; }
    const collided = table[idx].length > 0;
    if (collided) collisions++;
    table[idx].push({ k, v, col: `hsl(${(idx * 32) % 360}, 78%, 56%)` });
    hlBucket = idx; lastOp = `h(${k})=${idx}`;
    if (!silent) {
      particles.burst(280 + table[idx].length * 90, 42 + idx * 30, collided ? '#F59E0B' : '#22C55E', 14, 110);
      emit({
        toast: `key=${k} → bucket[${idx}]${collided ? ' (COLLISION CHAINED!)' : ''}`,
        toastColor: collided ? '#F59E0B' : '#22C55E',
        scoreDelta: collided ? 40 : 25,
        xpDelta: collided ? 20 : 12,
        sound: collided ? 'swap' : 'tick',
        triggers: collided ? ['hash:insert', 'hash:collision'] : ['hash:insert'],
        achievements: collided ? ['hash_collider'] : undefined,
      });
    }
  };

  return {
    init(w, h) {
      lastW = w; lastH = h; collisions = 0; hlBucket = -1; lastOp = 'READY';
      table = Array.from({ length: SIZE }, () => []);
      [[12, 100], [25, 200], [36, 300], [5, 50], [16, 160]].forEach(([k, v]) => insertKey(k, v, true));
    },
    update(dt, w, h) { lastW = w; lastH = h; particles.update(dt); },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#22C55E');
      const rowH = Math.min(30, Math.floor((h - 46) / SIZE));
      const tx = 28, tw = w - 56, ty = 30;
      drawCornerPanel(ctx, tx - 6, ty - 24, tw + 12, SIZE * rowH + 34, '#22C55E', 'HASH TABLE — h(k) = k mod 11 (PRIME BUCKETS)');

      table.forEach((bucket, i) => {
        const y = ty + 6 + i * rowH;
        const hl = i === hlBucket;
        ctx.fillStyle = hl ? '#8fe3a8' : '#fffdf7';
        ctx.fillRect(tx, y, 56, rowH - 4);
        ctx.strokeStyle = '#1f1d2b';
        ctx.lineWidth = hl ? 2 : 1.4;
        ctx.strokeRect(tx, y, 56, rowH - 4);
        ctx.fillStyle = '#1f1d2b';
        ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`[${i}]`, tx + 28, y + (rowH - 4) / 2);

        let ex = tx + 68;
        bucket.forEach((e) => {
          const ew = 96;
          ctx.fillStyle = '#ddf0ff';
          ctx.fillRect(ex, y, ew, rowH - 4);
          ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 1.4;
          ctx.strokeRect(ex, y, ew, rowH - 4);
          ctx.fillStyle = '#1f1d2b'; ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.fillText(`${e.k}→${e.v}`, ex + ew / 2, y + (rowH - 4) / 2);
          ctx.strokeStyle = '#1f1d2b'; ctx.beginPath(); ctx.moveTo(ex + ew, y + (rowH - 4) / 2); ctx.lineTo(ex + ew + 10, y + (rowH - 4) / 2); ctx.stroke();
          ex += ew + 12;
        });
        if (!bucket.length) {
          ctx.fillStyle = '#77738c'; ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
          ctx.fillText('NULL', ex, y + (rowH - 4) / 2);
        }
      });
      particles.draw(ctx);
    },
    runAction(action, payload) {
      const k = Math.max(0, Math.min(999, Math.round(Number(payload?.key ?? 23)) || 23));
      const v = Math.max(1, Math.min(999, Math.round(Number(payload?.value ?? 500)) || 500));
      if (action === 'insert') insertKey(k, v);
      else if (action === 'search') {
        const idx = ((k % SIZE) + SIZE) % SIZE; hlBucket = idx;
        const found = table[idx].find((e) => e.k === k);
        lastOp = `GET ${k}`;
        emit({ toast: found ? `Found ${k} → ${found.v} in bucket[${idx}]!` : `Key ${k} not found in bucket[${idx}].`, toastColor: found ? '#22C55E' : '#EF4444', scoreDelta: found ? 30 : 10, sound: found ? 'success' : 'error', triggers: ['hash:search'] });
      } else if (action === 'delete') {
        const idx = ((k % SIZE) + SIZE) % SIZE; hlBucket = idx;
        const pos = table[idx].findIndex((e) => e.k === k);
        if (pos >= 0) { table[idx].splice(pos, 1); lastOp = `DEL ${k}`; emit({ toast: `Deleted key ${k} from bucket[${idx}].`, toastColor: '#F43F5E', scoreDelta: 20, sound: 'swap', triggers: ['hash:delete'] }); }
        else emit({ toast: `Key ${k} not found.`, toastColor: '#EF4444', sound: 'error' });
      } else if (action === 'clear') {
        table = Array.from({ length: SIZE }, () => []); collisions = 0; hlBucket = -1; lastOp = 'CLEAR';
        emit({ toast: 'All buckets cleared.', toastColor: '#F43F5E', sound: 'swap', triggers: ['hash:clear'] });
      } else if (action === 'reset') {
        this.init(lastW, lastH); emit({ toast: 'Hash Arena reset.', toastColor: '#94A3B8', sound: 'tick' });
      }
    },
    getQuickStats: () => {
      const total = table.reduce((s, b) => s + b.length, 0);
      return [
        { label: 'ENTRIES', value: String(total), accent: '#22C55E' },
        { label: 'LOAD α', value: (total / SIZE).toFixed(2), accent: total / SIZE > 0.7 ? '#EF4444' : '#06B6D4' },
        { label: 'COLLIDE', value: String(collisions), accent: '#F59E0B' },
      ];
    },
    getComplexity: () => ({ time: 'O(1) avg', space: 'O(n)', op: lastOp }),
  };
}

// ---------------------------------------------------------------------------
// 9. HEAP MOUNTAIN (Min / Max Binary Heap)
// ---------------------------------------------------------------------------
export function createHeapMountain(emit: FeedbackCallback): WorldController {
  let heap: number[] = [8, 19, 14, 42, 35, 27];
  let isMin = true;
  let hl = -1;
  let lastOp = 'MIN-HEAP';
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();
  const cmp = (a: number, b: number) => (isMin ? a < b : a > b);

  const siftUp = (i: number) => {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (!cmp(heap[i], heap[p])) break;
      [heap[i], heap[p]] = [heap[p], heap[i]]; i = p;
    }
    hl = i;
  };
  const siftDown = (i: number) => {
    while (true) {
      let best = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < heap.length && cmp(heap[l], heap[best])) best = l;
      if (r < heap.length && cmp(heap[r], heap[best])) best = r;
      if (best === i) break;
      [heap[i], heap[best]] = [heap[best], heap[i]]; i = best;
    }
  };
  const heapify = () => { for (let i = Math.floor(heap.length / 2) - 1; i >= 0; i--) siftDown(i); };

  return {
    init(w, h) { lastW = w; lastH = h; heap = [8, 19, 14, 42, 35, 27]; isMin = true; hl = -1; lastOp = 'MIN-HEAP'; },
    update(dt, w, h) { lastW = w; lastH = h; particles.update(dt); },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#FB923C');
      // Soft peach mountain peak silhouette
      ctx.fillStyle = '#ffe8d6';
      ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(w * 0.5, 42); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#ffb37a'; ctx.lineWidth = 2.5; ctx.stroke();

      const coords = heap.map((_, i) => {
        const d = Math.floor(Math.log2(i + 1));
        const lvlCount = 1 << d;
        const pos = i - (lvlCount - 1);
        const span = (w - 80) / lvlCount;
        return { x: 40 + span * pos + span / 2, y: 74 + d * 78 };
      });
      heap.forEach((_, i) => {
        [2 * i + 1, 2 * i + 2].forEach((c) => {
          if (c >= heap.length) return;
          ctx.strokeStyle = '#4a4760'; ctx.lineWidth = 2.2;
          ctx.beginPath(); ctx.moveTo(coords[i].x, coords[i].y); ctx.lineTo(coords[c].x, coords[c].y); ctx.stroke();
        });
      });
      heap.forEach((v, i) => {
        const col = i === 0 ? '#8fe3a8' : i === hl ? '#8ecbff' : '#fffdf7';
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(coords[i].x, coords[i].y, 21, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = i === 0 ? 3 : 2.2; ctx.stroke();
        drawGlowText(ctx, String(v), coords[i].x, coords[i].y, 14, '#1f1d2b');
        ctx.fillStyle = '#4a4760'; ctx.font = '700 9px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
        ctx.fillText(`[${i}]`, coords[i].x, coords[i].y + 30);
      });

      // Backing array strip
      const bw = 42, sx = (w - heap.length * (bw + 6)) / 2;
      heap.forEach((v, i) => {
        const x = sx + i * (bw + 6), y = h - 46;
        ctx.fillStyle = i === 0 ? '#8fe3a8' : '#ffffff'; ctx.fillRect(x, y, bw, 30);
        ctx.strokeStyle = '#1f1d2b'; ctx.lineWidth = 1.8; ctx.strokeRect(x, y, bw, 30);
        ctx.fillStyle = '#1f1d2b'; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(String(v), x + bw / 2, y + 15);
      });
      particles.draw(ctx);
    },
    runAction(action, payload) {
      const val = Math.max(1, Math.min(99, Math.round(Number(payload?.value ?? 5)) || 5));
      if (action === 'insert') {
        if (heap.length >= 13) { emit({ toast: 'Heap full (max 13)!', toastColor: '#EF4444', sound: 'error' }); return; }
        heap.push(val); siftUp(heap.length - 1); lastOp = `PUSH ${val}`;
        particles.burst(lastW / 2, 74, '#FB923C', 14, 100);
        emit({ toast: `Inserted ${val} and sifted up!`, toastColor: '#FB923C', scoreDelta: 25, xpDelta: 15, sound: 'tick', triggers: ['heap:insert'] });
      } else if (action === 'extract') {
        if (!heap.length) { emit({ toast: 'Heap empty!', toastColor: '#EF4444', sound: 'error' }); return; }
        const top = heap[0]; const last = heap.pop()!;
        if (heap.length) { heap[0] = last; siftDown(0); }
        hl = 0; lastOp = `POP → ${top}`;
        emit({ toast: `Extracted ${isMin ? 'MIN' : 'MAX'} = ${top}!`, toastColor: '#10B981', scoreDelta: 35, xpDelta: 20, sound: 'swap', triggers: ['heap:extract'] });
      } else if (action === 'toggleMode') {
        isMin = !isMin; heapify(); lastOp = isMin ? 'MIN-HEAP' : 'MAX-HEAP';
        emit({ toast: `Flipped to ${lastOp}!`, toastColor: '#06B6D4', scoreDelta: 30, xpDelta: 18, sound: 'success', triggers: ['heap:toggle'], achievements: ['heap_master'] });
      } else if (action === 'heapify') {
        heapify(); lastOp = "FLOYD O(n)";
        emit({ toast: "Floyd's O(n) Heapify restored!", toastColor: '#10B981', scoreDelta: 40, xpDelta: 22, sound: 'success', triggers: ['heap:heapify'] });
      } else if (action === 'reset') {
        this.init(lastW, lastH); emit({ toast: 'Heap Mountain reset.', toastColor: '#94A3B8', sound: 'tick' });
      }
    },
    getQuickStats: () => [
      { label: 'MODE', value: isMin ? 'MIN' : 'MAX', accent: '#FB923C' },
      { label: 'ROOT', value: heap.length ? String(heap[0]) : '—', accent: '#10B981' },
      { label: 'SIZE', value: String(heap.length), accent: '#06B6D4' },
    ],
    getComplexity: () => ({ time: 'O(log n)', space: 'O(n)', op: lastOp }),
  };
}

// ---------------------------------------------------------------------------
// 10. DP TIME REALM (Coin Change / LCS / 0/1 Knapsack)
// ---------------------------------------------------------------------------
export function createDpTimeRealm(emit: FeedbackCallback): WorldController {
  let mode: 'coin' | 'lcs' | 'knapsack' = 'coin';
  let rows: string[] = [];
  let cols: string[] = [];
  let cells: Array<Array<string | number>> = [];
  let revealed = 0;
  let total = 0;
  let playing = false;
  let timer = 0;
  let lastW = 860, lastH = 400;
  const particles = new ParticleSystem();

  const buildMode = (m: 'coin' | 'lcs' | 'knapsack') => {
    mode = m; revealed = 0; playing = false;
    if (m === 'coin') {
      rows = ['dp[a]']; cols = ['0', '1', '2', '3', '4', '5', '6'];
      cells = [[0, 1, 2, 1, 1, 2, 2]];
    } else if (m === 'lcs') {
      rows = ['∅', 'A', 'B', 'C', 'B']; cols = ['∅', 'B', 'D', 'C', 'A'];
      cells = [
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 1],
        [0, 1, 1, 1, 1],
        [0, 1, 1, 2, 2],
        [0, 1, 1, 2, 2],
      ];
    } else {
      rows = ['∅', 'Map(1,$2)', 'Watch(2,$4)', 'Lens(3,$7)'];
      cols = ['0kg', '1kg', '2kg', '3kg', '4kg', '5kg'];
      cells = [
        [0, 0, 0, 0, 0, 0],
        [0, 2, 2, 2, 2, 2],
        [0, 2, 4, 6, 6, 6],
        [0, 2, 4, 7, 9, 11],
      ];
    }
    total = rows.length * cols.length;
  };

  const revealNext = (fromManual = false) => {
    if (revealed >= total) {
      playing = false;
      particles.burst(lastW / 2, lastH / 2, '#38BDF8', 28, 190);
      emit({ toast: `${mode.toUpperCase()} DP table solved!`, toastColor: '#10B981', scoreDelta: 100, xpDelta: 45, sound: 'success', triggers: ['dp:done'], achievements: ['dp_legend'] });
      return;
    }
    revealed++;
    emit({ sound: 'tick', ...(fromManual ? { triggers: ['dp:step'] } : {}) });
    if (revealed >= total) {
      playing = false;
      particles.burst(lastW / 2, lastH / 2, '#10B981', 28, 190);
      emit({ toast: `Optimal answer locked in bottom-right cell!`, toastColor: '#10B981', scoreDelta: 100, xpDelta: 45, sound: 'success', triggers: ['dp:done'], achievements: ['dp_legend'] });
    }
  };

  return {
    init(w, h) { lastW = w; lastH = h; buildMode('coin'); revealed = 2; },
    update(dt, w, h) {
      lastW = w; lastH = h; particles.update(dt);
      if (playing) { timer -= dt; if (timer <= 0) { timer = 0.22; revealNext(false); } }
    },
    draw(ctx, w, h) {
      drawCyberGrid(ctx, w, h, '#38BDF8');
      // Subtle pastel orbital time ring
      ctx.strokeStyle = rgba('#38BDF8', 0.25); ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(w / 2, h / 2, Math.min(w, h) * 0.44, 0, Math.PI * 2); ctx.stroke();

      const rCount = rows.length, cCount = cols.length;
      const cw = Math.min(78, Math.floor((w - 170) / cCount));
      const ch = Math.min(48, Math.floor((h - 110) / rCount));
      const gridW = cw * cCount, gridH = ch * rCount;
      const sx = (w - gridW + 76) / 2, sy = (h - gridH + 28) / 2;

      cols.forEach((lbl, j) => {
        ctx.fillStyle = '#2563eb'; ctx.font = '700 11px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(lbl, sx + j * cw + cw / 2, sy - 16);
      });
      rows.forEach((lbl, i) => {
        ctx.fillStyle = '#b45309'; ctx.font = '700 10px "JetBrains Mono", monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(lbl, sx - 12, sy + i * ch + ch / 2);
      });

      for (let i = 0; i < rCount; i++) {
        for (let j = 0; j < cCount; j++) {
          const flat = i * cCount + j;
          const x = sx + j * cw + 2, y = sy + i * ch + 2;
          const isShown = flat < revealed;
          const isLast = flat === revealed - 1;
          const isAns = i === rCount - 1 && j === cCount - 1 && isShown;
          ctx.fillStyle = isAns ? '#8fe3a8' : isLast ? '#8ecbff' : isShown ? '#ffffff' : '#f4f1fa';
          ctx.fillRect(x, y, cw - 4, ch - 4);
          ctx.strokeStyle = isShown ? '#1f1d2b' : '#d5cfe8';
          ctx.lineWidth = isLast || isAns ? 2.4 : 1.4;
          ctx.strokeRect(x, y, cw - 4, ch - 4);
          ctx.fillStyle = isShown ? '#1f1d2b' : '#9ca3af';
          ctx.font = '700 14px "JetBrains Mono", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(isShown ? String(cells[i][j]) : '·', x + (cw - 4) / 2, y + (ch - 4) / 2);
        }
      }
      particles.draw(ctx);
    },
    runAction(action) {
      if (action === 'coin') { buildMode('coin'); playing = true; timer = 0; emit({ toast: 'Coin Change [1,3,4] → amt 6', toastColor: '#38BDF8', scoreDelta: 20, triggers: ['dp:coin'] }); }
      else if (action === 'lcs') { buildMode('lcs'); playing = true; timer = 0; emit({ toast: 'LCS("ABCB", "BDCA") matrix running!', toastColor: '#38BDF8', scoreDelta: 25, triggers: ['dp:lcs'] }); }
      else if (action === 'knapsack') { buildMode('knapsack'); playing = true; timer = 0; emit({ toast: '0/1 Knapsack (cap 5kg) running!', toastColor: '#38BDF8', scoreDelta: 30, triggers: ['dp:knapsack'] }); }
      else if (action === 'step') { playing = false; revealNext(true); }
      else if (action === 'togglePlay') { playing = !playing; emit({ sound: 'tick' }); }
      else if (action === 'reset') { buildMode(mode); emit({ toast: 'DP table reset.', toastColor: '#94A3B8', sound: 'tick' }); }
    },
    getQuickStats: () => [
      { label: 'TABLE', value: mode.toUpperCase(), accent: '#38BDF8' },
      { label: 'CELLS', value: `${revealed}/${total}`, accent: '#10B981' },
      { label: 'OPT', value: revealed >= total ? String(cells[rows.length - 1][cols.length - 1]) : '...', accent: '#F59E0B' },
    ],
    getComplexity: () => ({ time: mode === 'coin' ? 'O(n·A)' : 'O(m·n)', space: mode === 'coin' ? 'O(A)' : 'O(m·n)', op: mode.toUpperCase() }),
  };
}
