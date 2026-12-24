import { AlgorithmCodeMap } from '../../types/trace';

const c = (python: string, rust: string, cc: string, csharp: string, java: string): AlgorithmCodeMap => ({
  python,
  rust,
  c: cc,
  csharp,
  java,
});

export const CODE_BANK_PART3: Record<string, AlgorithmCodeMap> = {
  'bfs': c(
`from collections import deque

def bfs(graph, start):
    visited = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in visited:
                visited.add(v)
                q.append(v)
    return order`,
`use std::collections::{HashSet, VecDeque};

fn bfs(graph: &[Vec<usize>], start: usize) -> Vec<usize> {
    let mut visited = HashSet::from([start]);
    let mut q = VecDeque::from([start]);
    let mut order = Vec::new();
    while let Some(u) = q.pop_front() {
        order.push(u);
        for &v in &graph[u] {
            if visited.insert(v) {
                q.push_back(v);
            }
        }
    }
    order
}`,
`int bfs(int** adj, int* deg, int n, int start, int* order) {
    int vis[n], q[n], h = 0, t = 0, k = 0;
    memset(vis, 0, sizeof(vis));
    vis[start] = 1; q[t++] = start;
    while (h < t) {
        int u = q[h++];
        order[k++] = u;
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (!vis[v]) { vis[v] = 1; q[t++] = v; }
        }
    }
    return k;
}`,
`static List<int> Bfs(List<int>[] graph, int start) {
    var vis = new HashSet<int> { start };
    var q = new Queue<int>(); q.Enqueue(start);
    var order = new List<int>();
    while (q.Count > 0) {
        int u = q.Dequeue();
        order.Add(u);
        foreach (int v in graph[u])
            if (vis.Add(v)) q.Enqueue(v);
    }
    return order;
}`,
`static List<Integer> bfs(List<List<Integer>> graph, int start) {
    Set<Integer> vis = new HashSet<>(Set.of(start));
    Queue<Integer> q = new ArrayDeque<>(List.of(start));
    List<Integer> order = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.poll();
        order.add(u);
        for (int v : graph.get(u))
            if (vis.add(v)) q.add(v);
    }
    return order;
}`
  ),

  'dfs': c(
`def dfs(graph, u, visited=None, order=None):
    if visited is None:
        visited, order = set(), []
    visited.add(u)
    order.append(u)
    for v in graph[u]:
        if v not in visited:
            dfs(graph, v, visited, order)
    return order`,
`fn dfs(graph: &[Vec<usize>], u: usize, vis: &mut [bool], order: &mut Vec<usize>) {
    vis[u] = true;
    order.push(u);
    for &v in &graph[u] {
        if !vis[v] {
            dfs(graph, v, vis, order);
        }
    }
}`,
`void dfs(int** adj, int* deg, int u, int* vis, int* order, int* k) {
    vis[u] = 1;
    order[(*k)++] = u;
    for (int i = 0; i < deg[u]; i++) {
        int v = adj[u][i];
        if (!vis[v]) {
            dfs(adj, deg, v, vis, order, k);
        }
    }
}`,
`static void Dfs(List<int>[] graph, int u, bool[] vis, List<int> order) {
    vis[u] = true;
    order.Add(u);
    foreach (int v in graph[u]) {
        if (!vis[v]) {
            Dfs(graph, v, vis, order);
        }
    }
}`,
`static void dfs(List<List<Integer>> graph, int u, boolean[] vis, List<Integer> order) {
    vis[u] = true;
    order.add(u);
    for (int v : graph.get(u)) {
        if (!vis[v]) {
            dfs(graph, v, vis, order);
        }
    }
}`
  ),

  'bidirectional-bfs': c(
`from collections import deque

def bidirectional_bfs(graph, src, dst):
    if src == dst: return 0
    front_s, front_t = {src}, {dst}
    visited = {src, dst}
    steps = 0
    while front_s and front_t:
        if len(front_s) > len(front_t):
            front_s, front_t = front_t, front_s
        steps += 1
        nxt = set()
        for u in front_s:
            for v in graph[u]:
                if v in front_t: return steps
                if v not in visited:
                    visited.add(v); nxt.add(v)
        front_s = nxt
    return -1`,
`use std::collections::HashSet;

fn bidirectional_bfs(g: &[Vec<usize>], src: usize, dst: usize) -> Option<usize> {
    if src == dst { return Some(0); }
    let (mut fs, mut ft) = (HashSet::from([src]), HashSet::from([dst]));
    let mut vis = HashSet::from([src, dst]);
    let mut steps = 0;
    while !fs.is_empty() && !ft.is_empty() {
        if fs.len() > ft.len() { std::mem::swap(&mut fs, &mut ft); }
        steps += 1;
        let mut nxt = HashSet::new();
        for &u in &fs {
            for &v in &g[u] {
                if ft.contains(&v) { return Some(steps); }
                if vis.insert(v) { nxt.insert(v); }
            }
        }
        fs = nxt;
    }
    None
}`,
`int expand_layer(int** adj, int* deg, int* fs, int fs_n, int* ft_mark, int* vis, int* nxt) {
    int nxt_n = 0;
    for (int i = 0; i < fs_n; i++) {
        int u = fs[i];
        for (int j = 0; j < deg[u]; j++) {
            int v = adj[u][j];
            if (ft_mark[v]) return -1;
            if (!vis[v]) { vis[v] = 1; nxt[nxt_n++] = v; }
        }
    }
    return nxt_n;
}`,
`static int BidirectionalBfs(List<int>[] g, int src, int dst) {
    if (src == dst) return 0;
    var fs = new HashSet<int> { src }; var ft = new HashSet<int> { dst };
    var vis = new HashSet<int> { src, dst };
    int steps = 0;
    while (fs.Count > 0 && ft.Count > 0) {
        if (fs.Count > ft.Count) (fs, ft) = (ft, fs);
        steps++; var nxt = new HashSet<int>();
        foreach (int u in fs)
            foreach (int v in g[u]) {
                if (ft.Contains(v)) return steps;
                if (vis.Add(v)) nxt.Add(v);
            }
        fs = nxt;
    }
    return -1;
}`,
`static int bidirectionalBfs(List<List<Integer>> g, int src, int dst) {
    if (src == dst) return 0;
    Set<Integer> fs = new HashSet<>(Set.of(src)), ft = new HashSet<>(Set.of(dst));
    Set<Integer> vis = new HashSet<>(Set.of(src, dst));
    int steps = 0;
    while (!fs.isEmpty() && !ft.isEmpty()) {
        if (fs.size() > ft.size()) { var t = fs; fs = ft; ft = t; }
        steps++; Set<Integer> nxt = new HashSet<>();
        for (int u : fs)
            for (int v : g.get(u)) {
                if (ft.contains(v)) return steps;
                if (vis.add(v)) nxt.add(v);
            }
        fs = nxt;
    }
    return -1;
}`
  ),

  'iddfs': c(
`def dls(graph, u, target, limit):
    if u == target:
        return True
    if limit == 0:
        return False
    for v in graph[u]:
        if dls(graph, v, target, limit - 1):
            return True
    return False

def iddfs(graph, start, target, max_depth):
    for depth in range(max_depth + 1):
        if dls(graph, start, target, depth):
            return depth
    return -1`,
`fn dls(g: &[Vec<usize>], u: usize, target: usize, limit: usize) -> bool {
    if u == target { return true; }
    if limit == 0 { return false; }
    g[u].iter().any(|&v| dls(g, v, target, limit - 1))
}

fn iddfs(g: &[Vec<usize>], start: usize, target: usize, max_d: usize) -> Option<usize> {
    (0..=max_d).find(|&d| dls(g, start, target, d))
}`,
`int dls(int** adj, int* deg, int u, int target, int limit) {
    if (u == target) return 1;
    if (limit == 0) return 0;
    for (int i = 0; i < deg[u]; i++)
        if (dls(adj, deg, adj[u][i], target, limit - 1)) return 1;
    return 0;
}

int iddfs(int** adj, int* deg, int start, int target, int max_d) {
    for (int d = 0; d <= max_d; d++)
        if (dls(adj, deg, start, target, d)) return d;
    return -1;
}`,
`static bool Dls(List<int>[] g, int u, int target, int limit) {
    if (u == target) return true;
    if (limit == 0) return false;
    foreach (int v in g[u]) if (Dls(g, v, target, limit - 1)) return true;
    return false;
}
static int Iddfs(List<int>[] g, int start, int target, int maxD) {
    for (int d = 0; d <= maxD; d++) if (Dls(g, start, target, d)) return d;
    return -1;
}`,
`static boolean dls(List<List<Integer>> g, int u, int target, int limit) {
    if (u == target) return true;
    if (limit == 0) return false;
    for (int v : g.get(u)) if (dls(g, v, target, limit - 1)) return true;
    return false;
}
static int iddfs(List<List<Integer>> g, int start, int target, int maxD) {
    for (int d = 0; d <= maxD; d++) if (dls(g, start, target, d)) return d;
    return -1;
}`
  ),

  'zero-one-bfs': c(
`from collections import deque

def zero_one_bfs(graph, n, start):
    dist = [float('inf')] * n
    dist[start] = 0
    dq = deque([start])
    while dq:
        u = dq.popleft()
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if w == 0:
                    dq.appendleft(v)
                else:
                    dq.append(v)
    return dist`,
`use std::collections::VecDeque;

fn zero_one_bfs(g: &[Vec<(usize, i32)>], start: usize) -> Vec<i32> {
    let mut dist = vec![i32::MAX / 2; g.len()];
    let mut dq = VecDeque::from([start]);
    dist[start] = 0;
    while let Some(u) = dq.pop_front() {
        for &(v, w) in &g[u] {
            if dist[u] + w < dist[v] {
                dist[v] = dist[u] + w;
                if w == 0 { dq.push_front(v); } else { dq.push_back(v); }
            }
        }
    }
    dist
}`,
`void zero_one_bfs(int n, int** to, int** wt, int* deg, int start, int* dist) {
    int dq[2 * n + 5], h = n, t = n;
    for (int i = 0; i < n; i++) dist[i] = 1e9;
    dist[start] = 0; dq[t++] = start;
    while (h < t) {
        int u = dq[h++];
        for (int i = 0; i < deg[u]; i++) {
            int v = to[u][i], w = wt[u][i];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq[--h] = v; else dq[t++] = v;
            }
        }
    }
}`,
`static int[] ZeroOneBfs(List<(int v, int w)>[] g, int start) {
    int[] dist = Enumerable.Repeat(int.MaxValue / 2, g.Length).ToArray();
    var dq = new LinkedList<int>();
    dist[start] = 0; dq.AddFirst(start);
    while (dq.Count > 0) {
        int u = dq.First!.Value; dq.RemoveFirst();
        foreach (var (v, w) in g[u]) {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq.AddFirst(v); else dq.AddLast(v);
            }
        }
    }
    return dist;
}`,
`static int[] zeroOneBfs(List<List<int[]>> g, int start) {
    int[] dist = new int[g.size()]; Arrays.fill(dist, Integer.MAX_VALUE / 2);
    Deque<Integer> dq = new ArrayDeque<>();
    dist[start] = 0; dq.addFirst(start);
    while (!dq.isEmpty()) {
        int u = dq.pollFirst();
        for (int[] e : g.get(u)) {
            int v = e[0], w = e[1];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (w == 0) dq.addFirst(v); else dq.addLast(v);
            }
        }
    }
    return dist;
}`
  ),

  'multi-source-bfs': c(
`from collections import deque

def multi_source_bfs(graph, n, sources):
    dist = [-1] * n
    q = deque()
    for s in sources:
        dist[s] = 0
        q.append(s)
    while q:
        u = q.popleft()
        for v in graph[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return dist`,
`use std::collections::VecDeque;

fn multi_source_bfs(g: &[Vec<usize>], sources: &[usize]) -> Vec<i32> {
    let mut dist = vec![-1; g.len()];
    let mut q = VecDeque::new();
    for &s in sources { dist[s] = 0; q.push_back(s); }
    while let Some(u) = q.pop_front() {
        for &v in &g[u] {
            if dist[v] == -1 {
                dist[v] = dist[u] + 1;
                q.push_back(v);
            }
        }
    }
    dist
}`,
`void multi_source_bfs(int** adj, int* deg, int n, const int* src, int s_cnt, int* dist) {
    int q[n], h = 0, t = 0;
    for (int i = 0; i < n; i++) dist[i] = -1;
    for (int i = 0; i < s_cnt; i++) { dist[src[i]] = 0; q[t++] = src[i]; }
    while (h < t) {
        int u = q[h++];
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q[t++] = v; }
        }
    }
}`,
`static int[] MultiSourceBfs(List<int>[] g, int[] sources) {
    int[] dist = Enumerable.Repeat(-1, g.Length).ToArray();
    var q = new Queue<int>();
    foreach (int s in sources) { dist[s] = 0; q.Enqueue(s); }
    while (q.Count > 0) {
        int u = q.Dequeue();
        foreach (int v in g[u])
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.Enqueue(v); }
    }
    return dist;
}`,
`static int[] multiSourceBfs(List<List<Integer>> g, int[] sources) {
    int[] dist = new int[g.size()]; Arrays.fill(dist, -1);
    Queue<Integer> q = new ArrayDeque<>();
    for (int s : sources) { dist[s] = 0; q.add(s); }
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int v : g.get(u))
            if (dist[v] == -1) { dist[v] = dist[u] + 1; q.add(v); }
    }
    return dist;
}`
  ),

  'flood-fill': c(
`def flood_fill(grid, sr, sc, new_color):
    R, C = len(grid), len(grid[0])
    old = grid[sr][sc]
    if old == new_color:
        return grid
    def dfs(r, c):
        if r < 0 or c < 0 or r >= R or c >= C or grid[r][c] != old:
            return
        grid[r][c] = new_color
        dfs(r + 1, c); dfs(r - 1, c)
        dfs(r, c + 1); dfs(r, c - 1)
    dfs(sr, sc)
    return grid`,
`fn flood_fill(grid: &mut [Vec<i32>], r: isize, c: isize, old: i32, color: i32) {
    if old == color || r < 0 || c < 0 { return; }
    let (ur, uc) = (r as usize, c as usize);
    if ur >= grid.len() || uc >= grid[0].len() || grid[ur][uc] != old { return; }
    grid[ur][uc] = color;
    flood_fill(grid, r + 1, c, old, color);
    flood_fill(grid, r - 1, c, old, color);
    flood_fill(grid, r, c + 1, old, color);
    flood_fill(grid, r, c - 1, old, color);
}`,
`void flood_fill(int** g, int R, int C, int r, int c, int old_c, int new_c) {
    if (old_c == new_c || r < 0 || c < 0 || r >= R || c >= C) return;
    if (g[r][c] != old_c) return;
    g[r][c] = new_c;
    flood_fill(g, R, C, r + 1, c, old_c, new_c);
    flood_fill(g, R, C, r - 1, c, old_c, new_c);
    flood_fill(g, R, C, r, c + 1, old_c, new_c);
    flood_fill(g, R, C, r, c - 1, old_c, new_c);
}`,
`static void FloodFill(int[][] g, int r, int c, int oldC, int newC) {
    if (oldC == newC || r < 0 || c < 0 || r >= g.Length || c >= g[0].Length) return;
    if (g[r][c] != oldC) return;
    g[r][c] = newC;
    FloodFill(g, r + 1, c, oldC, newC);
    FloodFill(g, r - 1, c, oldC, newC);
    FloodFill(g, r, c + 1, oldC, newC);
    FloodFill(g, r, c - 1, oldC, newC);
}`,
`static void floodFill(int[][] g, int r, int c, int oldC, int newC) {
    if (oldC == newC || r < 0 || c < 0 || r >= g.length || c >= g[0].length) return;
    if (g[r][c] != oldC) return;
    g[r][c] = newC;
    floodFill(g, r + 1, c, oldC, newC);
    floodFill(g, r - 1, c, oldC, newC);
    floodFill(g, r, c + 1, oldC, newC);
    floodFill(g, r, c - 1, oldC, newC);
}`
  ),

  'bipartite-check': c(
`from collections import deque

def is_bipartite(graph, n):
    color = [-1] * n
    for start in range(n):
        if color[start] != -1:
            continue
        color[start] = 0
        q = deque([start])
        while q:
            u = q.popleft()
            for v in graph[u]:
                if color[v] == -1:
                    color[v] = 1 - color[u]
                    q.append(v)
                elif color[v] == color[u]:
                    return False
    return True`,
`use std::collections::VecDeque;

fn is_bipartite(g: &[Vec<usize>]) -> bool {
    let mut color = vec![-1i8; g.len()];
    for s in 0..g.len() {
        if color[s] != -1 { continue; }
        color[s] = 0;
        let mut q = VecDeque::from([s]);
        while let Some(u) = q.pop_front() {
            for &v in &g[u] {
                if color[v] == -1 { color[v] = 1 - color[u]; q.push_back(v); }
                else if color[v] == color[u] { return false; }
            }
        }
    }
    true
}`,
`int is_bipartite(int** adj, int* deg, int n) {
    int color[n], q[n];
    for (int i = 0; i < n; i++) color[i] = -1;
    for (int s = 0; s < n; s++) {
        if (color[s] != -1) continue;
        color[s] = 0; int h = 0, t = 0; q[t++] = s;
        while (h < t) {
            int u = q[h++];
            for (int i = 0; i < deg[u]; i++) {
                int v = adj[u][i];
                if (color[v] == -1) { color[v] = 1 - color[u]; q[t++] = v; }
                else if (color[v] == color[u]) return 0;
            }
        }
    }
    return 1;
}`,
`static bool IsBipartite(List<int>[] g) {
    int[] color = Enumerable.Repeat(-1, g.Length).ToArray();
    for (int s = 0; s < g.Length; s++) {
        if (color[s] != -1) continue;
        color[s] = 0; var q = new Queue<int>(); q.Enqueue(s);
        while (q.Count > 0) {
            int u = q.Dequeue();
            foreach (int v in g[u]) {
                if (color[v] == -1) { color[v] = 1 - color[u]; q.Enqueue(v); }
                else if (color[v] == color[u]) return false;
            }
        }
    }
    return true;
}`,
`static boolean isBipartite(List<List<Integer>> g) {
    int[] color = new int[g.size()]; Arrays.fill(color, -1);
    for (int s = 0; s < g.size(); s++) {
        if (color[s] != -1) continue;
        color[s] = 0; Queue<Integer> q = new ArrayDeque<>(); q.add(s);
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : g.get(u)) {
                if (color[v] == -1) { color[v] = 1 - color[u]; q.add(v); }
                else if (color[v] == color[u]) return false;
            }
        }
    }
    return true;
}`
  ),

  'cycle-undirected': c(
`def has_cycle_undirected(graph, n):
    visited = set()

    def dfs(u, parent):
        visited.add(u)
        for v in graph[u]:
            if v not in visited:
                if dfs(v, u):
                    return True
            elif v != parent:
                return True
        return False

    for node in range(n):
        if node not in visited and dfs(node, -1):
            return True
    return False`,
`fn dfs_cycle(g: &[Vec<usize>], u: usize, parent: Option<usize>, vis: &mut [bool]) -> bool {
    vis[u] = true;
    for &v in &g[u] {
        if !vis[v] {
            if dfs_cycle(g, v, Some(u), vis) {
                return true;
            }
        } else if Some(v) != parent {
            return true;
        }
    }
    false
}

fn has_cycle_undirected(g: &[Vec<usize>]) -> bool {
    let mut vis = vec![false; g.len()];
    (0..g.len()).any(|u| !vis[u] && dfs_cycle(g, u, None, &mut vis))
}`,
`int dfs_cycle(int** adj, int* deg, int u, int parent, int* vis) {
    vis[u] = 1;
    for (int i = 0; i < deg[u]; i++) {
        int v = adj[u][i];
        if (!vis[v]) {
            if (dfs_cycle(adj, deg, v, u, vis)) return 1;
        } else if (v != parent) {
            return 1;
        }
    }
    return 0;
}

int has_cycle_undirected(int** adj, int* deg, int n) {
    int vis[n]; memset(vis, 0, sizeof(vis));
    for (int u = 0; u < n; u++)
        if (!vis[u] && dfs_cycle(adj, deg, u, -1, vis)) return 1;
    return 0;
}`,
`static bool DfsCycle(List<int>[] g, int u, int parent, bool[] vis) {
    vis[u] = true;
    foreach (int v in g[u]) {
        if (!vis[v]) {
            if (DfsCycle(g, v, u, vis)) return true;
        } else if (v != parent) {
            return true;
        }
    }
    return false;
}

static bool HasCycleUndirected(List<int>[] g) {
    bool[] vis = new bool[g.Length];
    for (int u = 0; u < g.Length; u++)
        if (!vis[u] && DfsCycle(g, u, -1, vis)) return true;
    return false;
}`,
`static boolean dfsCycle(List<List<Integer>> g, int u, int parent, boolean[] vis) {
    vis[u] = true;
    for (int v : g.get(u)) {
        if (!vis[v]) {
            if (dfsCycle(g, v, u, vis)) return true;
        } else if (v != parent) {
            return true;
        }
    }
    return false;
}

static boolean hasCycleUndirected(List<List<Integer>> g) {
    boolean[] vis = new boolean[g.size()];
    for (int u = 0; u < g.size(); u++)
        if (!vis[u] && dfsCycle(g, u, -1, vis)) return true;
    return false;
}`
  ),

  'cycle-directed': c(
`def has_cycle_directed(graph, n):
    # 0 = unvisited, 1 = visiting (on stack), 2 = done
    state = [0] * n

    def dfs(u):
        state[u] = 1
        for v in graph[u]:
            if state[v] == 1:
                return True
            if state[v] == 0 and dfs(v):
                return True
        state[u] = 2
        return False

    return any(state[u] == 0 and dfs(u) for u in range(n))`,
`fn dfs(g: &[Vec<usize>], u: usize, state: &mut [u8]) -> bool {
    state[u] = 1; // visiting
    for &v in &g[u] {
        if state[v] == 1 { return true; }
        if state[v] == 0 && dfs(g, v, state) { return true; }
    }
    state[u] = 2; // done
    false
}

fn has_cycle_directed(g: &[Vec<usize>]) -> bool {
    let mut state = vec![0u8; g.len()];
    (0..g.len()).any(|u| state[u] == 0 && dfs(g, u, &mut state))
}`,
`int dfs_dir(int** adj, int* deg, int u, int* state) {
    state[u] = 1;
    for (int i = 0; i < deg[u]; i++) {
        int v = adj[u][i];
        if (state[v] == 1) return 1;
        if (state[v] == 0 && dfs_dir(adj, deg, v, state)) return 1;
    }
    state[u] = 2;
    return 0;
}

int has_cycle_directed(int** adj, int* deg, int n) {
    int state[n]; memset(state, 0, sizeof(state));
    for (int u = 0; u < n; u++)
        if (state[u] == 0 && dfs_dir(adj, deg, u, state)) return 1;
    return 0;
}`,
`static bool DfsDir(List<int>[] g, int u, int[] state) {
    state[u] = 1;
    foreach (int v in g[u]) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && DfsDir(g, v, state)) return true;
    }
    state[u] = 2;
    return false;
}

static bool HasCycleDirected(List<int>[] g) {
    int[] state = new int[g.Length];
    for (int u = 0; u < g.Length; u++)
        if (state[u] == 0 && DfsDir(g, u, state)) return true;
    return false;
}`,
`static boolean dfsDir(List<List<Integer>> g, int u, int[] state) {
    state[u] = 1;
    for (int v : g.get(u)) {
        if (state[v] == 1) return true;
        if (state[v] == 0 && dfsDir(g, v, state)) return true;
    }
    state[u] = 2;
    return false;
}

static boolean hasCycleDirected(List<List<Integer>> g) {
    int[] state = new int[g.size()];
    for (int u = 0; u < g.size(); u++)
        if (state[u] == 0 && dfsDir(g, u, state)) return true;
    return false;
}`
  ),

  'kahns-topological-sort': c(
`from collections import deque

def topo_sort_kahn(graph, n):
    indeg = [0] * n
    for u in range(n):
        for v in graph[u]:
            indeg[v] += 1
    q = deque(u for u in range(n) if indeg[u] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []`,
`use std::collections::VecDeque;

fn topo_sort_kahn(g: &[Vec<usize>]) -> Vec<usize> {
    let mut indeg = vec![0usize; g.len()];
    for edges in g { for &v in edges { indeg[v] += 1; } }
    let mut q: VecDeque<usize> = (0..g.len()).filter(|&u| indeg[u] == 0).collect();
    let mut order = Vec::new();
    while let Some(u) = q.pop_front() {
        order.push(u);
        for &v in &g[u] {
            indeg[v] -= 1;
            if indeg[v] == 0 { q.push_back(v); }
        }
    }
    if order.len() == g.len() { order } else { Vec::new() }
}`,
`int topo_sort_kahn(int** adj, int* deg, int n, int* order) {
    int indeg[n], q[n], h = 0, t = 0, k = 0;
    memset(indeg, 0, sizeof(indeg));
    for (int u = 0; u < n; u++)
        for (int i = 0; i < deg[u]; i++) indeg[adj[u][i]]++;
    for (int u = 0; u < n; u++) if (indeg[u] == 0) q[t++] = u;
    while (h < t) {
        int u = q[h++]; order[k++] = u;
        for (int i = 0; i < deg[u]; i++) {
            int v = adj[u][i];
            if (--indeg[v] == 0) q[t++] = v;
        }
    }
    return k == n ? k : -1;
}`,
`static List<int> TopoSortKahn(List<int>[] g) {
    int n = g.Length; int[] indeg = new int[n];
    for (int u = 0; u < n; u++) foreach (int v in g[u]) indeg[v]++;
    var q = new Queue<int>();
    for (int u = 0; u < n; u++) if (indeg[u] == 0) q.Enqueue(u);
    var order = new List<int>();
    while (q.Count > 0) {
        int u = q.Dequeue(); order.Add(u);
        foreach (int v in g[u]) if (--indeg[v] == 0) q.Enqueue(v);
    }
    return order.Count == n ? order : new List<int>();
}`,
`static List<Integer> topoSortKahn(List<List<Integer>> g) {
    int n = g.size(); int[] indeg = new int[n];
    for (int u = 0; u < n; u++) for (int v : g.get(u)) indeg[v]++;
    Queue<Integer> q = new ArrayDeque<>();
    for (int u = 0; u < n; u++) if (indeg[u] == 0) q.add(u);
    List<Integer> order = new ArrayList<>();
    while (!q.isEmpty()) {
        int u = q.poll(); order.add(u);
        for (int v : g.get(u)) if (--indeg[v] == 0) q.add(v);
    }
    return order.size() == n ? order : List.of();
}`
  ),

  'dfs-topological-sort': c(
`def topo_sort_dfs(graph, n):
    vis, order = [False] * n, []
    def dfs(u):
        vis[u] = True
        for v in graph[u]:
            if not vis[v]:
                dfs(v)
        order.append(u)
    for u in range(n):
        if not vis[u]:
            dfs(u)
    return order[::-1]`,
`fn dfs(g: &[Vec<usize>], u: usize, vis: &mut [bool], order: &mut Vec<usize>) {
    vis[u] = true;
    for &v in &g[u] {
        if !vis[v] { dfs(g, v, vis, order); }
    }
    order.push(u);
}

fn topo_sort_dfs(g: &[Vec<usize>]) -> Vec<usize> {
    let (mut vis, mut order) = (vec![false; g.len()], Vec::new());
    for u in 0..g.len() { if !vis[u] { dfs(g, u, &mut vis, &mut order); } }
    order.reverse();
    order
}`,
`void topo_dfs(int** adj, int* deg, int u, int* vis, int* stack, int* top) {
    vis[u] = 1;
    for (int i = 0; i < deg[u]; i++)
        if (!vis[adj[u][i]]) topo_dfs(adj, deg, adj[u][i], vis, stack, top);
    stack[(*top)++] = u;
}`,
`static List<int> TopoSortDfs(List<int>[] g) {
    var vis = new bool[g.Length]; var order = new List<int>();
    void Dfs(int u) {
        vis[u] = true;
        foreach (int v in g[u]) if (!vis[v]) Dfs(v);
        order.Add(u);
    }
    for (int u = 0; u < g.Length; u++) if (!vis[u]) Dfs(u);
    order.Reverse();
    return order;
}`,
`static List<Integer> topoSortDfs(List<List<Integer>> g) {
    boolean[] vis = new boolean[g.size()];
    List<Integer> order = new ArrayList<>();
    for (int u = 0; u < g.size(); u++) if (!vis[u]) dfs(g, u, vis, order);
    Collections.reverse(order);
    return order;
}`
  ),

  'kosaraju-scc': c(
`def kosaraju_scc(graph, rev_graph, n):
    vis, order = [False] * n, []
    def dfs1(u):
        vis[u] = True
        for v in graph[u]:
            if not vis[v]: dfs1(v)
        order.append(u)
    for u in range(n):
        if not vis[u]: dfs1(u)
    vis = [False] * n
    sccs = []
    def dfs2(u, comp):
        vis[u] = True; comp.append(u)
        for v in rev_graph[u]:
            if not vis[v]: dfs2(v, comp)
    for u in reversed(order):
        if not vis[u]:
            comp = []; dfs2(u, comp); sccs.append(comp)
    return sccs`,
`fn kosaraju_scc(g: &[Vec<usize>], rg: &[Vec<usize>]) -> Vec<Vec<usize>> {
    let (n, mut vis, mut order) = (g.len(), vec![false; g.len()], Vec::new());
    fn dfs1(g: &[Vec<usize>], u: usize, vis: &mut [bool], ord: &mut Vec<usize>) {
        vis[u] = true;
        for &v in &g[u] { if !vis[v] { dfs1(g, v, vis, ord); } }
        ord.push(u);
    }
    fn dfs2(rg: &[Vec<usize>], u: usize, vis: &mut [bool], comp: &mut Vec<usize>) {
        vis[u] = true; comp.push(u);
        for &v in &rg[u] { if !vis[v] { dfs2(rg, v, vis, comp); } }
    }
    for u in 0..n { if !vis[u] { dfs1(g, u, &mut vis, &mut order); } }
    vis.fill(false); let mut sccs = Vec::new();
    for &u in order.iter().rev() {
        if !vis[u] { let mut c = Vec::new(); dfs2(rg, u, &mut vis, &mut c); sccs.push(c); }
    }
    sccs
}`,
`void kosaraju_dfs1(int** g, int* deg, int u, int* vis, int* ord, int* top) {
    vis[u] = 1;
    for (int i = 0; i < deg[u]; i++)
        if (!vis[g[u][i]]) kosaraju_dfs1(g, deg, g[u][i], vis, ord, top);
    ord[(*top)++] = u;
}
void kosaraju_dfs2(int** rg, int* rdeg, int u, int* vis, int cid, int* comp) {
    vis[u] = 1; comp[u] = cid;
    for (int i = 0; i < rdeg[u]; i++)
        if (!vis[rg[u][i]]) kosaraju_dfs2(rg, rdeg, rg[u][i], vis, cid, comp);
}`,
`static List<List<int>> KosarajuScc(List<int>[] g, List<int>[] rg) {
    int n = g.Length; var vis = new bool[n]; var order = new List<int>();
    void Dfs1(int u) { vis[u] = true; foreach (int v in g[u]) if (!vis[v]) Dfs1(v); order.Add(u); }
    void Dfs2(int u, List<int> c) { vis[u] = true; c.Add(u); foreach (int v in rg[u]) if (!vis[v]) Dfs2(v, c); }
    for (int u = 0; u < n; u++) if (!vis[u]) Dfs1(u);
    Array.Fill(vis, false); var sccs = new List<List<int>>();
    for (int i = order.Count - 1; i >= 0; i--)
        if (!vis[order[i]]) { var c = new List<int>(); Dfs2(order[i], c); sccs.Add(c); }
    return sccs;
}`,
`static List<List<Integer>> kosarajuScc(List<List<Integer>> g, List<List<Integer>> rg) {
    int n = g.size(); boolean[] vis = new boolean[n]; List<Integer> order = new ArrayList<>();
    for (int u = 0; u < n; u++) if (!vis[u]) dfs1(g, u, vis, order);
    Arrays.fill(vis, false); List<List<Integer>> sccs = new ArrayList<>();
    for (int i = order.size() - 1; i >= 0; i--) {
        int u = order.get(i);
        if (!vis[u]) { List<Integer> c = new ArrayList<>(); dfs2(rg, u, vis, c); sccs.add(c); }
    }
    return sccs;
}`
  ),

  'tarjan-scc': c(
`def tarjan_scc(graph, n):
    disc, low, on_st, st, sccs = [-1]*n, [0]*n, [False]*n, [], []
    timer = [0]
    def dfs(u):
        disc[u] = low[u] = timer[0]; timer[0] += 1
        st.append(u); on_st[u] = True
        for v in graph[u]:
            if disc[v] == -1:
                dfs(v); low[u] = min(low[u], low[v])
            elif on_st[v]:
                low[u] = min(low[u], disc[v])
        if low[u] == disc[u]:
            comp = []
            while True:
                w = st.pop(); on_st[w] = False; comp.append(w)
                if w == u: break
            sccs.append(comp)
    for u in range(n):
        if disc[u] == -1: dfs(u)
    return sccs`,
`fn tarjan_dfs(u: usize, g: &[Vec<usize>], t: &mut i32, disc: &mut [i32], low: &mut [i32],
              on_st: &mut [bool], st: &mut Vec<usize>, sccs: &mut Vec<Vec<usize>>) {
    disc[u] = *t; low[u] = *t; *t += 1;
    st.push(u); on_st[u] = true;
    for &v in &g[u] {
        if disc[v] == -1 {
            tarjan_dfs(v, g, t, disc, low, on_st, st, sccs);
            low[u] = low[u].min(low[v]);
        } else if on_st[v] {
            low[u] = low[u].min(disc[v]);
        }
    }
    if low[u] == disc[u] {
        let mut comp = Vec::new();
        while let Some(w) = st.pop() {
            on_st[w] = false; comp.push(w);
            if w == u { break; }
        }
        sccs.push(comp);
    }
}`,
`void tarjan_dfs(int u, int** g, int* deg, int* t, int* disc, int* low, int* on_st, int* st, int* top) {
    disc[u] = low[u] = (*t)++;
    st[(*top)++] = u; on_st[u] = 1;
    for (int i = 0; i < deg[u]; i++) {
        int v = g[u][i];
        if (disc[v] == -1) {
            tarjan_dfs(v, g, deg, t, disc, low, on_st, st, top);
            if (low[v] < low[u]) low[u] = low[v];
        } else if (on_st[v] && disc[v] < low[u]) {
            low[u] = disc[v];
        }
    }
    if (low[u] == disc[u]) {
        while (1) { int w = st[--(*top)]; on_st[w] = 0; if (w == u) break; }
    }
}`,
`static void TarjanDfs(int u, List<int>[] g, ref int t, int[] disc, int[] low, bool[] onSt, Stack<int> st) {
    disc[u] = low[u] = t++;
    st.Push(u); onSt[u] = true;
    foreach (int v in g[u]) {
        if (disc[v] == -1) { TarjanDfs(v, g, ref t, disc, low, onSt, st); low[u] = Math.Min(low[u], low[v]); }
        else if (onSt[v]) low[u] = Math.Min(low[u], disc[v]);
    }
    if (low[u] == disc[u]) {
        while (true) { int w = st.Pop(); onSt[w] = false; if (w == u) break; }
    }
}`,
`static void tarjanDfs(int u, List<List<Integer>> g, int[] t, int[] disc, int[] low, boolean[] onSt, Deque<Integer> st) {
    disc[u] = low[u] = t[0]++;
    st.push(u); onSt[u] = true;
    for (int v : g.get(u)) {
        if (disc[v] == -1) { tarjanDfs(v, g, t, disc, low, onSt, st); low[u] = Math.min(low[u], low[v]); }
        else if (onSt[v]) low[u] = Math.min(low[u], disc[v]);
    }
    if (low[u] == disc[u]) {
        while (true) { int w = st.pop(); onSt[w] = false; if (w == u) break; }
    }
}`
  ),

  'tarjan-bridges': c(
`def find_bridges(graph, n):
    disc, low, bridges, timer = [-1]*n, [0]*n, [], [0]
    def dfs(u, parent):
        disc[u] = low[u] = timer[0]; timer[0] += 1
        for v in graph[u]:
            if v == parent: continue
            if disc[v] == -1:
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if low[v] > disc[u]:
                    bridges.append((u, v))
            else:
                low[u] = min(low[u], disc[v])
    for u in range(n):
        if disc[u] == -1: dfs(u, -1)
    return bridges`,
`fn bridge_dfs(u: usize, par: Option<usize>, g: &[Vec<usize>], t: &mut i32,
              disc: &mut [i32], low: &mut [i32], out: &mut Vec<(usize, usize)>) {
    disc[u] = *t; low[u] = *t; *t += 1;
    for &v in &g[u] {
        if Some(v) == par { continue; }
        if disc[v] == -1 {
            bridge_dfs(v, Some(u), g, t, disc, low, out);
            low[u] = low[u].min(low[v]);
            if low[v] > disc[u] { out.push((u, v)); }
        } else {
            low[u] = low[u].min(disc[v]);
        }
    }
}`,
`void bridge_dfs(int u, int par, int** g, int* deg, int* t, int* disc, int* low) {
    disc[u] = low[u] = (*t)++;
    for (int i = 0; i < deg[u]; i++) {
        int v = g[u][i];
        if (v == par) continue;
        if (disc[v] == -1) {
            bridge_dfs(v, u, g, deg, t, disc, low);
            if (low[v] < low[u]) low[u] = low[v];
            if (low[v] > disc[u]) printf("Bridge: %d - %d\\n", u, v);
        } else if (disc[v] < low[u]) {
            low[u] = disc[v];
        }
    }
}`,
`static void BridgeDfs(int u, int par, List<int>[] g, ref int t, int[] disc, int[] low, List<(int,int)> bridges) {
    disc[u] = low[u] = t++;
    foreach (int v in g[u]) {
        if (v == par) continue;
        if (disc[v] == -1) {
            BridgeDfs(v, u, g, ref t, disc, low, bridges);
            low[u] = Math.Min(low[u], low[v]);
            if (low[v] > disc[u]) bridges.Add((u, v));
        } else low[u] = Math.Min(low[u], disc[v]);
    }
}`,
`static void bridgeDfs(int u, int par, List<List<Integer>> g, int[] t, int[] disc, int[] low, List<int[]> bridges) {
    disc[u] = low[u] = t[0]++;
    for (int v : g.get(u)) {
        if (v == par) continue;
        if (disc[v] == -1) {
            bridgeDfs(v, u, g, t, disc, low, bridges);
            low[u] = Math.min(low[u], low[v]);
            if (low[v] > disc[u]) bridges.add(new int[]{u, v});
        } else low[u] = Math.min(low[u], disc[v]);
    }
}`
  ),

  'articulation-points': c(
`def articulation_points(graph, n):
    disc, low, ap, timer = [-1]*n, [0]*n, set(), [0]
    def dfs(u, parent):
        disc[u] = low[u] = timer[0]; timer[0] += 1
        children = 0
        for v in graph[u]:
            if v == parent: continue
            if disc[v] == -1:
                children += 1
                dfs(v, u)
                low[u] = min(low[u], low[v])
                if parent != -1 and low[v] >= disc[u]: ap.add(u)
            else:
                low[u] = min(low[u], disc[v])
        if parent == -1 and children > 1: ap.add(u)
    for u in range(n):
        if disc[u] == -1: dfs(u, -1)
    return ap`,
`fn ap_dfs(u: usize, par: Option<usize>, g: &[Vec<usize>], t: &mut i32,
          disc: &mut [i32], low: &mut [i32], ap: &mut [bool]) {
    disc[u] = *t; low[u] = *t; *t += 1;
    let mut children = 0;
    for &v in &g[u] {
        if Some(v) == par { continue; }
        if disc[v] == -1 {
            children += 1;
            ap_dfs(v, Some(u), g, t, disc, low, ap);
            low[u] = low[u].min(low[v]);
            if par.is_some() && low[v] >= disc[u] { ap[u] = true; }
        } else { low[u] = low[u].min(disc[v]); }
    }
    if par.is_none() && children > 1 { ap[u] = true; }
}`,
`void ap_dfs(int u, int par, int** g, int* deg, int* t, int* disc, int* low, int* ap) {
    disc[u] = low[u] = (*t)++; int children = 0;
    for (int i = 0; i < deg[u]; i++) {
        int v = g[u][i];
        if (v == par) continue;
        if (disc[v] == -1) {
            children++; ap_dfs(v, u, g, deg, t, disc, low, ap);
            if (low[v] < low[u]) low[u] = low[v];
            if (par != -1 && low[v] >= disc[u]) ap[u] = 1;
        } else if (disc[v] < low[u]) low[u] = disc[v];
    }
    if (par == -1 && children > 1) ap[u] = 1;
}`,
`static void ApDfs(int u, int par, List<int>[] g, ref int t, int[] disc, int[] low, bool[] ap) {
    disc[u] = low[u] = t++; int children = 0;
    foreach (int v in g[u]) {
        if (v == par) continue;
        if (disc[v] == -1) {
            children++; ApDfs(v, u, g, ref t, disc, low, ap);
            low[u] = Math.Min(low[u], low[v]);
            if (par != -1 && low[v] >= disc[u]) ap[u] = true;
        } else low[u] = Math.Min(low[u], disc[v]);
    }
    if (par == -1 && children > 1) ap[u] = true;
}`,
`static void apDfs(int u, int par, List<List<Integer>> g, int[] t, int[] disc, int[] low, boolean[] ap) {
    disc[u] = low[u] = t[0]++; int children = 0;
    for (int v : g.get(u)) {
        if (v == par) continue;
        if (disc[v] == -1) {
            children++; apDfs(v, u, g, t, disc, low, ap);
            low[u] = Math.min(low[u], low[v]);
            if (par != -1 && low[v] >= disc[u]) ap[u] = true;
        } else low[u] = Math.min(low[u], disc[v]);
    }
    if (par == -1 && children > 1) ap[u] = true;
}`
  ),

  'hierholzer-eulerian': c(
`def hierholzer(adj, start):
    st, path = [start], []
    while st:
        u = st[-1]
        if adj[u]:
            st.append(adj[u].pop())
        else:
            path.append(st.pop())
    return path[::-1]`,
`fn hierholzer(adj: &mut [Vec<usize>], start: usize) -> Vec<usize> {
    let (mut st, mut path) = (vec![start], Vec::new());
    while let Some(&u) = st.last() {
        if let Some(v) = adj[u].pop() {
            st.push(v);
        } else {
            path.push(st.pop().unwrap());
        }
    }
    path.reverse();
    path
}`,
`int hierholzer(int** adj, int* deg, int start, int* path) {
    int st[1024], top = 0, k = 0;
    st[top++] = start;
    while (top > 0) {
        int u = st[top - 1];
        if (deg[u] > 0) {
            st[top++] = adj[u][--deg[u]];
        } else {
            path[k++] = st[--top];
        }
    }
    return k;
}`,
`static List<int> Hierholzer(Stack<int>[] adj, int start) {
    var st = new Stack<int>(); var path = new List<int>();
    st.Push(start);
    while (st.Count > 0) {
        int u = st.Peek();
        if (adj[u].Count > 0) st.Push(adj[u].Pop());
        else path.Add(st.Pop());
    }
    path.Reverse();
    return path;
}`,
`static List<Integer> hierholzer(Deque<Integer>[] adj, int start) {
    Deque<Integer> st = new ArrayDeque<>();
    List<Integer> path = new ArrayList<>();
    st.push(start);
    while (!st.isEmpty()) {
        int u = st.peek();
        if (!adj[u].isEmpty()) st.push(adj[u].pop());
        else path.add(st.pop());
    }
    Collections.reverse(path);
    return path;
}`
  ),

  'prufer-code-isomorphism': c(
`import heapq

def tree_to_prufer(adj, n):
    deg = [len(adj[i]) for i in range(n)]
    leaves = [i for i in range(n) if deg[i] == 1]
    heapq.heapify(leaves)
    code = []
    for _ in range(n - 2):
        leaf = heapq.heappop(leaves)
        for nb in adj[leaf]:
            if deg[nb] > 0:
                code.append(nb); deg[nb] -= 1
                if deg[nb] == 1: heapq.heappush(leaves, nb)
        deg[leaf] = 0
    return code`,
`use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn tree_to_prufer(adj: &[Vec<usize>]) -> Vec<usize> {
    let n = adj.len();
    let mut deg: Vec<usize> = adj.iter().map(|e| e.len()).collect();
    let mut leaves: BinaryHeap<Reverse<usize>> = (0..n).filter(|&i| deg[i] == 1).map(Reverse).collect();
    let mut code = Vec::with_capacity(n.saturating_sub(2));
    for _ in 0..n.saturating_sub(2) {
        let Reverse(leaf) = leaves.pop().unwrap();
        for &nb in &adj[leaf] {
            if deg[nb] > 0 {
                code.push(nb); deg[nb] -= 1;
                if deg[nb] == 1 { leaves.push(Reverse(nb)); }
            }
        }
        deg[leaf] = 0;
    }
    code
}`,
`void tree_to_prufer(int** adj, int* deg, int n, int* code) {
    for (int step = 0; step < n - 2; step++) {
        int leaf = 0;
        while (deg[leaf] != 1) leaf++;
        for (int i = 0; i < n; i++) {
            if (deg[adj[leaf][i]] > 0) {
                code[step] = adj[leaf][i];
                deg[adj[leaf][i]]--;
                break;
            }
        }
        deg[leaf] = 0;
    }
}`,
`static List<int> TreeToPrufer(List<int>[] adj) {
    int n = adj.Length; int[] deg = adj.Select(a => a.Count).ToArray();
    var pq = new PriorityQueue<int, int>();
    for (int i = 0; i < n; i++) if (deg[i] == 1) pq.Enqueue(i, i);
    var code = new List<int>();
    for (int s = 0; s < n - 2; s++) {
        int leaf = pq.Dequeue();
        foreach (int nb in adj[leaf]) if (deg[nb] > 0) {
            code.Add(nb); if (--deg[nb] == 1) pq.Enqueue(nb, nb);
        }
        deg[leaf] = 0;
    }
    return code;
}`,
`static List<Integer> treeToPrufer(List<List<Integer>> adj) {
    int n = adj.size(); int[] deg = new int[n];
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    for (int i = 0; i < n; i++) { deg[i] = adj.get(i).size(); if (deg[i] == 1) pq.add(i); }
    List<Integer> code = new ArrayList<>();
    for (int s = 0; s < n - 2; s++) {
        int leaf = pq.poll();
        for (int nb : adj.get(leaf)) if (deg[nb] > 0) {
            code.add(nb); if (--deg[nb] == 1) pq.add(nb);
        }
        deg[leaf] = 0;
    }
    return code;
}`
  ),

  'dijkstra': c(
`import heapq

def dijkstra(graph, n, start):
    dist = [float('inf')] * n
    dist[start] = 0
    pq = [(0, start)]
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                heapq.heappush(pq, (dist[v], v))
    return dist`,
`use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn dijkstra(g: &[Vec<(usize, i32)>], start: usize) -> Vec<i32> {
    let mut dist = vec![i32::MAX / 2; g.len()];
    let mut pq = BinaryHeap::from([Reverse((0, start))]);
    dist[start] = 0;
    while let Some(Reverse((d, u))) = pq.pop() {
        if d > dist[u] { continue; }
        for &(v, w) in &g[u] {
            if d + w < dist[v] {
                dist[v] = d + w;
                pq.push(Reverse((dist[v], v)));
            }
        }
    }
    dist
}`,
`void dijkstra(int n, int** to, int** wt, int* deg, int start, int* dist) {
    int vis[n];
    for (int i = 0; i < n; i++) { dist[i] = 1e9; vis[i] = 0; }
    dist[start] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!vis[i] && (u == -1 || dist[i] < dist[u])) u = i;
        if (u == -1) break;
        vis[u] = 1;
        for (int j = 0; j < deg[u]; j++) {
            int v = to[u][j], w = wt[u][j];
            if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
        }
    }
}`,
`static int[] Dijkstra(List<(int v, int w)>[] g, int start) {
    int[] dist = Enumerable.Repeat(int.MaxValue / 2, g.Length).ToArray();
    var pq = new PriorityQueue<int, int>();
    dist[start] = 0; pq.Enqueue(start, 0);
    while (pq.TryDequeue(out int u, out int d)) {
        if (d > dist[u]) continue;
        foreach (var (v, w) in g[u])
            if (d + w < dist[v]) { dist[v] = d + w; pq.Enqueue(v, dist[v]); }
    }
    return dist;
}`,
`static int[] dijkstra(List<List<int[]>> g, int start) {
    int[] dist = new int[g.size()]; Arrays.fill(dist, Integer.MAX_VALUE / 2);
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    dist[start] = 0; pq.add(new int[]{0, start});
    while (!pq.isEmpty()) {
        int[] cur = pq.poll(); int d = cur[0], u = cur[1];
        if (d > dist[u]) continue;
        for (int[] e : g.get(u))
            if (d + e[1] < dist[e[0]]) { dist[e[0]] = d + e[1]; pq.add(new int[]{dist[e[0]], e[0]}); }
    }
    return dist;
}`
  ),

  'a-star': c(
`import heapq

def a_star(graph, n, start, goal, h):
    g_score = [float('inf')] * n
    g_score[start] = 0
    pq = [(h(start), start)]
    while pq:
        f, u = heapq.heappop(pq)
        if u == goal:
            return g_score[u]
        for v, w in graph[u]:
            cand = g_score[u] + w
            if cand < g_score[v]:
                g_score[v] = cand
                heapq.heappush(pq, (cand + h(v), v))
    return -1`,
`use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn a_star(g: &[Vec<(usize, i32)>], start: usize, goal: usize, h: &[i32]) -> Option<i32> {
    let mut gs = vec![i32::MAX / 2; g.len()];
    gs[start] = 0;
    let mut pq = BinaryHeap::from([Reverse((h[start], start))]);
    while let Some(Reverse((_, u))) = pq.pop() {
        if u == goal { return Some(gs[u]); }
        for &(v, w) in &g[u] {
            if gs[u] + w < gs[v] {
                gs[v] = gs[u] + w;
                pq.push(Reverse((gs[v] + h[v], v)));
            }
        }
    }
    None
}`,
`int a_star_relax(int u, int v, int w, int* gs, const int* h) {
    int cand = gs[u] + w;
    if (cand < gs[v]) {
        gs[v] = cand;
        return cand + h[v];
    }
    return -1;
}`,
`static int AStar(List<(int v, int w)>[] g, int start, int goal, int[] h) {
    int[] gs = Enumerable.Repeat(int.MaxValue / 2, g.Length).ToArray();
    var pq = new PriorityQueue<int, int>();
    gs[start] = 0; pq.Enqueue(start, h[start]);
    while (pq.TryDequeue(out int u, out _)) {
        if (u == goal) return gs[u];
        foreach (var (v, w) in g[u])
            if (gs[u] + w < gs[v]) { gs[v] = gs[u] + w; pq.Enqueue(v, gs[v] + h[v]); }
    }
    return -1;
}`,
`static int aStar(List<List<int[]>> g, int start, int goal, int[] h) {
    int[] gs = new int[g.size()]; Arrays.fill(gs, Integer.MAX_VALUE / 2);
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    gs[start] = 0; pq.add(new int[]{h[start], start});
    while (!pq.isEmpty()) {
        int u = pq.poll()[1];
        if (u == goal) return gs[u];
        for (int[] e : g.get(u))
            if (gs[u] + e[1] < gs[e[0]]) { gs[e[0]] = gs[u] + e[1]; pq.add(new int[]{gs[e[0]] + h[e[0]], e[0]}); }
    }
    return -1;
}`
  ),

  'greedy-best-first': c(
`import heapq

def greedy_best_first(graph, start, goal, h):
    visited = {start}
    pq = [(h(start), start)]
    while pq:
        _, u = heapq.heappop(pq)
        if u == goal:
            return True
        for v in graph[u]:
            if v not in visited:
                visited.add(v)
                heapq.heappush(pq, (h(v), v))
    return False`,
`use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn greedy_best_first(g: &[Vec<usize>], start: usize, goal: usize, h: &[i32]) -> bool {
    let mut vis = vec![false; g.len()];
    let mut pq = BinaryHeap::from([Reverse((h[start], start))]);
    vis[start] = true;
    while let Some(Reverse((_, u))) = pq.pop() {
        if u == goal { return true; }
        for &v in &g[u] {
            if !vis[v] { vis[v] = true; pq.push(Reverse((h[v], v))); }
        }
    }
    false
}`,
`int greedy_pick_best(const int* frontier, int n, const int* h) {
    int best = 0;
    for (int i = 1; i < n; i++) {
        if (h[frontier[i]] < h[frontier[best]]) {
            best = i;
        }
    }
    return frontier[best];
}`,
`static bool GreedyBestFirst(List<int>[] g, int start, int goal, int[] h) {
    var vis = new HashSet<int> { start };
    var pq = new PriorityQueue<int, int>();
    pq.Enqueue(start, h[start]);
    while (pq.Count > 0) {
        int u = pq.Dequeue();
        if (u == goal) return true;
        foreach (int v in g[u]) if (vis.Add(v)) pq.Enqueue(v, h[v]);
    }
    return false;
}`,
`static boolean greedyBestFirst(List<List<Integer>> g, int start, int goal, int[] h) {
    Set<Integer> vis = new HashSet<>(Set.of(start));
    PriorityQueue<Integer> pq = new PriorityQueue<>(Comparator.comparingInt(u -> h[u]));
    pq.add(start);
    while (!pq.isEmpty()) {
        int u = pq.poll();
        if (u == goal) return true;
        for (int v : g.get(u)) if (vis.add(v)) pq.add(v);
    }
    return false;
}`
  ),

  'bellman-ford': c(
`def bellman_ford(n, edges, start):
    dist = [float('inf')] * n
    dist[start] = 0
    for _ in range(n - 1):
        changed = False
        for u, v, w in edges:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                changed = True
        if not changed:
            break
    for u, v, w in edges:
        if dist[u] + w < dist[v]:
            return None  # Negative cycle detected
    return dist`,
`fn bellman_ford(n: usize, edges: &[(usize, usize, i32)], start: usize) -> Option<Vec<i32>> {
    let mut dist = vec![i32::MAX / 2; n];
    dist[start] = 0;
    for _ in 0..n - 1 {
        let mut changed = false;
        for &(u, v, w) in edges {
            if dist[u] < i32::MAX / 2 && dist[u] + w < dist[v] {
                dist[v] = dist[u] + w; changed = true;
            }
        }
        if !changed { break; }
    }
    if edges.iter().any(|&(u, v, w)| dist[u] + w < dist[v]) { return None; }
    Some(dist)
}`,
`int bellman_ford(int n, int edges[][3], int m, int start, int* dist) {
    for (int i = 0; i < n; i++) dist[i] = 1e9;
    dist[start] = 0;
    for (int r = 0; r < n - 1; r++) {
        for (int i = 0; i < m; i++) {
            int u = edges[i][0], v = edges[i][1], w = edges[i][2];
            if (dist[u] < 1e9 && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
        }
    }
    for (int i = 0; i < m; i++)
        if (dist[edges[i][0]] + edges[i][2] < dist[edges[i][1]]) return 0;
    return 1;
}`,
`static int[]? BellmanFord(int n, (int u, int v, int w)[] edges, int start) {
    int[] dist = Enumerable.Repeat(int.MaxValue / 2, n).ToArray();
    dist[start] = 0;
    for (int r = 0; r < n - 1; r++)
        foreach (var (u, v, w) in edges)
            if (dist[u] < int.MaxValue / 2 && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    foreach (var (u, v, w) in edges) if (dist[u] + w < dist[v]) return null;
    return dist;
}`,
`static int[] bellmanFord(int n, int[][] edges, int start) {
    int[] dist = new int[n]; Arrays.fill(dist, Integer.MAX_VALUE / 2);
    dist[start] = 0;
    for (int r = 0; r < n - 1; r++)
        for (int[] e : edges)
            if (dist[e[0]] < Integer.MAX_VALUE / 2 && dist[e[0]] + e[2] < dist[e[1]])
                dist[e[1]] = dist[e[0]] + e[2];
    for (int[] e : edges) if (dist[e[0]] + e[2] < dist[e[1]]) return null;
    return dist;
}`
  ),

  'spfa': c(
`from collections import deque

def spfa(graph, n, start):
    dist = [float('inf')] * n
    in_q = [False] * n
    dist[start] = 0; in_q[start] = True
    q = deque([start])
    while q:
        u = q.popleft(); in_q[u] = False
        for v, w in graph[u]:
            if dist[u] + w < dist[v]:
                dist[v] = dist[u] + w
                if not in_q[v]:
                    q.append(v); in_q[v] = True
    return dist`,
`use std::collections::VecDeque;

fn spfa(g: &[Vec<(usize, i32)>], start: usize) -> Vec<i32> {
    let n = g.len();
    let (mut dist, mut in_q) = (vec![i32::MAX / 2; n], vec![false; n]);
    dist[start] = 0; in_q[start] = true;
    let mut q = VecDeque::from([start]);
    while let Some(u) = q.pop_front() {
        in_q[u] = false;
        for &(v, w) in &g[u] {
            if dist[u] + w < dist[v] {
                dist[v] = dist[u] + w;
                if !in_q[v] { q.push_back(v); in_q[v] = true; }
            }
        }
    }
    dist
}`,
`void spfa(int n, int** to, int** wt, int* deg, int start, int* dist) {
    int in_q[n], q[n * 4], h = 0, t = 0;
    for (int i = 0; i < n; i++) { dist[i] = 1e9; in_q[i] = 0; }
    dist[start] = 0; q[t++] = start; in_q[start] = 1;
    while (h < t) {
        int u = q[h++]; in_q[u] = 0;
        for (int i = 0; i < deg[u]; i++) {
            int v = to[u][i], w = wt[u][i];
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                if (!in_q[v]) { q[t++] = v; in_q[v] = 1; }
            }
        }
    }
}`,
`static int[] Spfa(List<(int v, int w)>[] g, int start) {
    int n = g.Length; int[] dist = Enumerable.Repeat(int.MaxValue / 2, n).ToArray();
    bool[] inQ = new bool[n]; var q = new Queue<int>();
    dist[start] = 0; q.Enqueue(start); inQ[start] = true;
    while (q.Count > 0) {
        int u = q.Dequeue(); inQ[u] = false;
        foreach (var (v, w) in g[u]) if (dist[u] + w < dist[v]) {
            dist[v] = dist[u] + w;
            if (!inQ[v]) { q.Enqueue(v); inQ[v] = true; }
        }
    }
    return dist;
}`,
`static int[] spfa(List<List<int[]>> g, int start) {
    int n = g.size(); int[] dist = new int[n]; Arrays.fill(dist, Integer.MAX_VALUE / 2);
    boolean[] inQ = new boolean[n]; Queue<Integer> q = new ArrayDeque<>();
    dist[start] = 0; q.add(start); inQ[start] = true;
    while (!q.isEmpty()) {
        int u = q.poll(); inQ[u] = false;
        for (int[] e : g.get(u)) if (dist[u] + e[1] < dist[e[0]]) {
            dist[e[0]] = dist[u] + e[1];
            if (!inQ[e[0]]) { q.add(e[0]); inQ[e[0]] = true; }
        }
    }
    return dist;
}`
  ),

  'floyd-warshall': c(
`def floyd_warshall(dist):
    n = len(dist)
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if dist[i][k] + dist[k][j] < dist[i][j]:
                    dist[i][j] = dist[i][k] + dist[k][j]
    return dist`,
`fn floyd_warshall(dist: &mut [Vec<i32>]) {
    let n = dist.len();
    for k in 0..n {
        for i in 0..n {
            for j in 0..n {
                let via = dist[i][k].saturating_add(dist[k][j]);
                if via < dist[i][j] {
                    dist[i][j] = via;
                }
            }
        }
    }
}`,
`void floyd_warshall(int n, int dist[n][n]) {
    for (int k = 0; k < n; k++) {
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (dist[i][k] + dist[k][j] < dist[i][j]) {
                    dist[i][j] = dist[i][k] + dist[k][j];
                }
            }
        }
    }
}`,
`static void FloydWarshall(int[,] dist) {
    int n = dist.GetLength(0);
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (dist[i, k] + dist[k, j] < dist[i, j])
                    dist[i, j] = dist[i, k] + dist[k, j];
}`,
`static void floydWarshall(int[][] dist) {
    int n = dist.length;
    for (int k = 0; k < n; k++)
        for (int i = 0; i < n; i++)
            for (int j = 0; j < n; j++)
                if (dist[i][k] + dist[k][j] < dist[i][j])
                    dist[i][j] = dist[i][k] + dist[k][j];
}`
  ),

  'johnsons-algorithm': c(
`def johnson_all_pairs(n, edges):
    # Step 1: Add virtual source q connected to all nodes with weight 0
    aug = edges + [(n, u, 0) for u in range(n)]
    h = bellman_ford(n + 1, aug, n)
    if h is None: return None
    # Step 2: Reweight edges to be non-negative
    reweighted = [[] for _ in range(n)]
    for u, v, w in edges:
        reweighted[u].append((v, w + h[u] - h[v]))
    # Step 3: Run Dijkstra from every vertex & un-reweight
    return [[d - h[s] + h[t] for t, d in enumerate(dijkstra(reweighted, n, s))] for s in range(n)]`,
`fn johnson_reweight(n: usize, edges: &[(usize, usize, i32)], h: &[i32]) -> Vec<Vec<(usize, i32)>> {
    let mut adj = vec![Vec::new(); n];
    for &(u, v, w) in edges {
        let w_prime = w + h[u] - h[v];
        adj[u].push((v, w_prime));
    }
    adj
}`,
`void johnson_reweight(int edges[][3], int m, const int* h, int* w_out) {
    for (int i = 0; i < m; i++) {
        int u = edges[i][0], v = edges[i][1], w = edges[i][2];
        w_out[i] = w + h[u] - h[v];
    }
}`,
`static int[][] Johnson(int n, (int u, int v, int w)[] edges) {
    var h = BellmanFord(n + 1, edges.Concat(Enumerable.Range(0, n).Select(u => (n, u, 0))).ToArray(), n)!;
    var g = Enumerable.Range(0, n).Select(_ => new List<(int, int)>()).ToArray();
    foreach (var (u, v, w) in edges) g[u].Add((v, w + h[u] - h[v]));
    var ans = new int[n][];
    for (int s = 0; s < n; s++)
        ans[s] = Dijkstra(g, s).Select((d, t) => d - h[s] + h[t]).ToArray();
    return ans;
}`,
`static int[][] johnson(int n, int[][] edges) {
    int[] h = bellmanFordWithSource(n, edges);
    List<List<int[]>> g = new ArrayList<>();
    for (int i = 0; i < n; i++) g.add(new ArrayList<>());
    for (int[] e : edges) g.get(e[0]).add(new int[]{e[1], e[2] + h[e[0]] - h[e[1]]});
    int[][] ans = new int[n][];
    for (int s = 0; s < n; s++) {
        ans[s] = dijkstra(g, s);
        for (int t = 0; t < n; t++) ans[s][t] += h[t] - h[s];
    }
    return ans;
}`
  ),

  'prims-mst': c(
`import heapq

def prim_mst(graph, n, start=0):
    vis, pq, total = [False] * n, [(0, start)], 0
    while pq:
        w, u = heapq.heappop(pq)
        if vis[u]:
            continue
        vis[u] = True
        total += w
        for v, ew in graph[u]:
            if not vis[v]:
                heapq.heappush(pq, (ew, v))
    return total`,
`use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn prim_mst(g: &[Vec<(usize, i32)>]) -> i32 {
    let (mut vis, mut pq, mut total) = (vec![false; g.len()], BinaryHeap::from([Reverse((0, 0))]), 0);
    while let Some(Reverse((w, u))) = pq.pop() {
        if vis[u] { continue; }
        vis[u] = true; total += w;
        for &(v, ew) in &g[u] {
            if !vis[v] { pq.push(Reverse((ew, v))); }
        }
    }
    total
}`,
`int prim_mst(int n, int** to, int** wt, int* deg) {
    int vis[n], key[n], total = 0;
    for (int i = 0; i < n; i++) { vis[i] = 0; key[i] = 1e9; }
    key[0] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int i = 0; i < n; i++)
            if (!vis[i] && (u == -1 || key[i] < key[u])) u = i;
        vis[u] = 1; total += key[u];
        for (int j = 0; j < deg[u]; j++)
            if (!vis[to[u][j]] && wt[u][j] < key[to[u][j]]) key[to[u][j]] = wt[u][j];
    }
    return total;
}`,
`static int PrimMst(List<(int v, int w)>[] g) {
    var vis = new bool[g.Length]; var pq = new PriorityQueue<int, int>();
    pq.Enqueue(0, 0); int total = 0;
    while (pq.TryDequeue(out int u, out int w)) {
        if (vis[u]) continue;
        vis[u] = true; total += w;
        foreach (var (v, ew) in g[u]) if (!vis[v]) pq.Enqueue(v, ew);
    }
    return total;
}`,
`static int primMst(List<List<int[]>> g) {
    boolean[] vis = new boolean[g.size()];
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    pq.add(new int[]{0, 0}); int total = 0;
    while (!pq.isEmpty()) {
        int[] cur = pq.poll(); int w = cur[0], u = cur[1];
        if (vis[u]) continue;
        vis[u] = true; total += w;
        for (int[] e : g.get(u)) if (!vis[e[0]]) pq.add(new int[]{e[1], e[0]});
    }
    return total;
}`
  ),

  'kruskals-mst': c(
`def kruskal_mst(n, edges):
    parent = list(range(n))
    def find(x):
        if parent[x] != x: parent[x] = find(parent[x])
        return parent[x]
    total, chosen = 0, []
    for u, v, w in sorted(edges, key=lambda e: e[2]):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
            chosen.append((u, v, w))
    return total, chosen`,
`fn kruskal_mst(n: usize, mut edges: Vec<(usize, usize, i32)>) -> i32 {
    edges.sort_by_key(|e| e.2);
    let mut p: Vec<usize> = (0..n).collect();
    fn find(p: &mut [usize], x: usize) -> usize {
        if p[x] != x { p[x] = find(p, p[x]); }
        p[x]
    }
    let mut total = 0;
    for (u, v, w) in edges {
        let (ru, rv) = (find(&mut p, u), find(&mut p, v));
        if ru != rv { p[ru] = rv; total += w; }
    }
    total
}`,
`int find(int* p, int x) { return p[x] == x ? x : (p[x] = find(p, p[x])); }

int kruskal_mst(int n, int edges[][3], int m) {
    int p[n], total = 0;
    for (int i = 0; i < n; i++) p[i] = i;
    for (int i = 0; i < m; i++) {
        int ru = find(p, edges[i][0]), rv = find(p, edges[i][1]);
        if (ru != rv) { p[ru] = rv; total += edges[i][2]; }
    }
    return total;
}`,
`static int KruskalMst(int n, (int u, int v, int w)[] edges) {
    Array.Sort(edges, (a, b) => a.w.CompareTo(b.w));
    int[] p = Enumerable.Range(0, n).ToArray();
    int Find(int x) => p[x] == x ? x : (p[x] = Find(p[x]));
    int total = 0;
    foreach (var (u, v, w) in edges) {
        int ru = Find(u), rv = Find(v);
        if (ru != rv) { p[ru] = rv; total += w; }
    }
    return total;
}`,
`static int kruskalMst(int n, int[][] edges) {
    Arrays.sort(edges, Comparator.comparingInt(e -> e[2]));
    int[] p = new int[n]; for (int i = 0; i < n; i++) p[i] = i;
    int total = 0;
    for (int[] e : edges) {
        int ru = find(p, e[0]), rv = find(p, e[1]);
        if (ru != rv) { p[ru] = rv; total += e[2]; }
    }
    return total;
}`
  ),

  'boruvkas-mst': c(
`def boruvka_mst(n, edges):
    parent = list(range(n))
    def find(x):
        while parent[x] != x: parent[x] = parent[parent[x]]; x = parent[x]
        return x
    comps, total = n, 0
    while comps > 1:
        cheapest = [None] * n
        for u, v, w in edges:
            ru, rv = find(u), find(v)
            if ru == rv: continue
            if cheapest[ru] is None or w < cheapest[ru][2]: cheapest[ru] = (u, v, w)
            if cheapest[rv] is None or w < cheapest[rv][2]: cheapest[rv] = (u, v, w)
        for e in cheapest:
            if e and find(e[0]) != find(e[1]):
                parent[find(e[0])] = find(e[1]); total += e[2]; comps -= 1
    return total`,
`fn boruvka_mst(n: usize, edges: &[(usize, usize, i32)]) -> i32 {
    let mut p: Vec<usize> = (0..n).collect();
    fn find(p: &mut [usize], mut x: usize) -> usize { while p[x] != x { p[x] = p[p[x]]; x = p[x]; } x }
    let (mut comps, mut total) = (n, 0);
    while comps > 1 {
        let mut best: Vec<Option<(usize, usize, i32)>> = vec![None; n];
        for &(u, v, w) in edges {
            let (ru, rv) = (find(&mut p, u), find(&mut p, v));
            if ru == rv { continue; }
            if best[ru].map_or(true, |b| w < b.2) { best[ru] = Some((u, v, w)); }
            if best[rv].map_or(true, |b| w < b.2) { best[rv] = Some((u, v, w)); }
        }
        for e in best.into_iter().flatten() {
            let (ru, rv) = (find(&mut p, e.0), find(&mut p, e.1));
            if ru != rv { p[ru] = rv; total += e.2; comps -= 1; }
        }
    }
    total
}`,
`int boruvka_round(int n, int edges[][3], int m, int* p, int* best) {
    for (int i = 0; i < n; i++) best[i] = -1;
    for (int i = 0; i < m; i++) {
        int ru = find(p, edges[i][0]), rv = find(p, edges[i][1]);
        if (ru == rv) continue;
        if (best[ru] == -1 || edges[i][2] < edges[best[ru]][2]) best[ru] = i;
        if (best[rv] == -1 || edges[i][2] < edges[best[rv]][2]) best[rv] = i;
    }
    return 1;
}`,
`static int BoruvkaMst(int n, (int u, int v, int w)[] edges) {
    int[] p = Enumerable.Range(0, n).ToArray(); int comps = n, total = 0;
    int Find(int x) => p[x] == x ? x : (p[x] = Find(p[x]));
    while (comps > 1) {
        var best = new int[n]; Array.Fill(best, -1);
        for (int i = 0; i < edges.Length; i++) {
            int ru = Find(edges[i].u), rv = Find(edges[i].v);
            if (ru == rv) continue;
            if (best[ru] == -1 || edges[i].w < edges[best[ru]].w) best[ru] = i;
            if (best[rv] == -1 || edges[i].w < edges[best[rv]].w) best[rv] = i;
        }
        foreach (int i in best) if (i != -1) {
            int ru = Find(edges[i].u), rv = Find(edges[i].v);
            if (ru != rv) { p[ru] = rv; total += edges[i].w; comps--; }
        }
    }
    return total;
}`,
`static int boruvkaMst(int n, int[][] edges) {
    int[] p = new int[n]; for (int i = 0; i < n; i++) p[i] = i;
    int comps = n, total = 0;
    while (comps > 1) {
        int[] best = new int[n]; Arrays.fill(best, -1);
        for (int i = 0; i < edges.length; i++) {
            int ru = find(p, edges[i][0]), rv = find(p, edges[i][1]);
            if (ru == rv) continue;
            if (best[ru] == -1 || edges[i][2] < edges[best[ru]][2]) best[ru] = i;
            if (best[rv] == -1 || edges[i][2] < edges[best[rv]][2]) best[rv] = i;
        }
        for (int i : best) if (i != -1) {
            int ru = find(p, edges[i][0]), rv = find(p, edges[i][1]);
            if (ru != rv) { p[ru] = rv; total += edges[i][2]; comps--; }
        }
    }
    return total;
}`
  ),

  'ford-fulkerson': c(
`def ford_fulkerson(cap, s, t):
    n, max_flow = len(cap), 0
    def dfs(u, flow, vis):
        if u == t: return flow
        vis.add(u)
        for v in range(n):
            if v not in vis and cap[u][v] > 0:
                pushed = dfs(v, min(flow, cap[u][v]), vis)
                if pushed > 0:
                    cap[u][v] -= pushed
                    cap[v][u] += pushed
                    return pushed
        return 0
    while True:
        pushed = dfs(s, float('inf'), set())
        if pushed == 0: break
        max_flow += pushed
    return max_flow`,
`fn dfs_aug(cap: &mut [Vec<i32>], u: usize, t: usize, flow: i32, vis: &mut [bool]) -> i32 {
    if u == t { return flow; }
    vis[u] = true;
    for v in 0..cap.len() {
        if !vis[v] && cap[u][v] > 0 {
            let pushed = dfs_aug(cap, v, t, flow.min(cap[u][v]), vis);
            if pushed > 0 {
                cap[u][v] -= pushed;
                cap[v][u] += pushed;
                return pushed;
            }
        }
    }
    0
}`,
`int dfs_aug(int n, int cap[n][n], int u, int t, int flow, int* vis) {
    if (u == t) return flow;
    vis[u] = 1;
    for (int v = 0; v < n; v++) {
        if (!vis[v] && cap[u][v] > 0) {
            int f = flow < cap[u][v] ? flow : cap[u][v];
            int pushed = dfs_aug(n, cap, v, t, f, vis);
            if (pushed > 0) { cap[u][v] -= pushed; cap[v][u] += pushed; return pushed; }
        }
    }
    return 0;
}`,
`static int DfsAug(int[][] cap, int u, int t, int flow, bool[] vis) {
    if (u == t) return flow;
    vis[u] = true;
    for (int v = 0; v < cap.Length; v++) {
        if (!vis[v] && cap[u][v] > 0) {
            int pushed = DfsAug(cap, v, t, Math.Min(flow, cap[u][v]), vis);
            if (pushed > 0) { cap[u][v] -= pushed; cap[v][u] += pushed; return pushed; }
        }
    }
    return 0;
}`,
`static int dfsAug(int[][] cap, int u, int t, int flow, boolean[] vis) {
    if (u == t) return flow;
    vis[u] = true;
    for (int v = 0; v < cap.length; v++) {
        if (!vis[v] && cap[u][v] > 0) {
            int pushed = dfsAug(cap, v, t, Math.min(flow, cap[u][v]), vis);
            if (pushed > 0) { cap[u][v] -= pushed; cap[v][u] += pushed; return pushed; }
        }
    }
    return 0;
}`
  ),

  'edmonds-karp': c(
`from collections import deque

def edmonds_karp(cap, s, t):
    n, flow = len(cap), 0
    while True:
        parent = [-1] * n; parent[s] = s
        q = deque([(s, float('inf'))])
        pushed = 0
        while q and pushed == 0:
            u, f = q.popleft()
            for v in range(n):
                if parent[v] == -1 and cap[u][v] > 0:
                    parent[v] = u; nf = min(f, cap[u][v])
                    if v == t: pushed = nf; break
                    q.append((v, nf))
        if pushed == 0: break
        flow += pushed; v = t
        while v != s:
            u = parent[v]; cap[u][v] -= pushed; cap[v][u] += pushed; v = u
    return flow`,
`use std::collections::VecDeque;

fn edmonds_karp(cap: &mut [Vec<i32>], s: usize, t: usize) -> i32 {
    let (n, mut flow) = (cap.len(), 0);
    loop {
        let mut parent = vec![usize::MAX; n]; parent[s] = s;
        let mut q = VecDeque::from([(s, i32::MAX)]);
        let mut pushed = 0;
        while let Some((u, f)) = q.pop_front() {
            for v in 0..n {
                if parent[v] == usize::MAX && cap[u][v] > 0 {
                    parent[v] = u; let nf = f.min(cap[u][v]);
                    if v == t { pushed = nf; break; }
                    q.push_back((v, nf));
                }
            }
            if pushed > 0 { break; }
        }
        if pushed == 0 { break; }
        flow += pushed; let mut v = t;
        while v != s { let u = parent[v]; cap[u][v] -= pushed; cap[v][u] += pushed; v = u; }
    }
    flow
}`,
`void augment_path(int n, int cap[n][n], const int* parent, int s, int t, int pushed) {
    int v = t;
    while (v != s) {
        int u = parent[v];
        cap[u][v] -= pushed;
        cap[v][u] += pushed;
        v = u;
    }
}`,
`static int EdmondsKarp(int[][] cap, int s, int t) {
    int n = cap.Length, flow = 0;
    while (true) {
        int[] par = Enumerable.Repeat(-1, n).ToArray(); par[s] = s;
        var q = new Queue<(int u, int f)>(); q.Enqueue((s, int.MaxValue));
        int pushed = 0;
        while (q.Count > 0 && pushed == 0) {
            var (u, f) = q.Dequeue();
            for (int v = 0; v < n; v++) if (par[v] == -1 && cap[u][v] > 0) {
                par[v] = u; int nf = Math.Min(f, cap[u][v]);
                if (v == t) { pushed = nf; break; }
                q.Enqueue((v, nf));
            }
        }
        if (pushed == 0) break;
        flow += pushed;
        for (int v = t; v != s; v = par[v]) { cap[par[v]][v] -= pushed; cap[v][par[v]] += pushed; }
    }
    return flow;
}`,
`static int edmondsKarp(int[][] cap, int s, int t) {
    int n = cap.length, flow = 0;
    while (true) {
        int[] par = new int[n]; Arrays.fill(par, -1); par[s] = s;
        Queue<int[]> q = new ArrayDeque<>(); q.add(new int[]{s, Integer.MAX_VALUE});
        int pushed = 0;
        while (!q.isEmpty() && pushed == 0) {
            int[] cur = q.poll(); int u = cur[0], f = cur[1];
            for (int v = 0; v < n; v++) if (par[v] == -1 && cap[u][v] > 0) {
                par[v] = u; int nf = Math.min(f, cap[u][v]);
                if (v == t) { pushed = nf; break; }
                q.add(new int[]{v, nf});
            }
        }
        if (pushed == 0) break;
        flow += pushed;
        for (int v = t; v != s; v = par[v]) { cap[par[v]][v] -= pushed; cap[v][par[v]] += pushed; }
    }
    return flow;
}`
  ),

  'dinics-max-flow': c(
`from collections import deque

def dinic_bfs(adj, level, s, t):
    for i in range(len(level)): level[i] = -1
    level[s] = 0; q = deque([s])
    while q:
        u = q.popleft()
        for v, cap in adj[u]:
            if cap > 0 and level[v] == -1:
                level[v] = level[u] + 1
                q.append(v)
    return level[t] != -1`,
`use std::collections::VecDeque;

fn dinic_bfs(adj: &[Vec<(usize, i32)>], level: &mut [i32], s: usize, t: usize) -> bool {
    level.fill(-1);
    level[s] = 0;
    let mut q = VecDeque::from([s]);
    while let Some(u) = q.pop_front() {
        for &(v, cap) in &adj[u] {
            if cap > 0 && level[v] == -1 {
                level[v] = level[u] + 1;
                q.push_back(v);
            }
        }
    }
    level[t] != -1
}`,
`int dinic_bfs(int n, int cap[n][n], int* level, int s, int t) {
    for (int i = 0; i < n; i++) level[i] = -1;
    int q[n], h = 0, tail = 0;
    level[s] = 0; q[tail++] = s;
    while (h < tail) {
        int u = q[h++];
        for (int v = 0; v < n; v++) {
            if (cap[u][v] > 0 && level[v] == -1) {
                level[v] = level[u] + 1;
                q[tail++] = v;
            }
        }
    }
    return level[t] != -1;
}`,
`static bool DinicBfs(int[][] cap, int[] level, int s, int t) {
    Array.Fill(level, -1); level[s] = 0;
    var q = new Queue<int>(); q.Enqueue(s);
    while (q.Count > 0) {
        int u = q.Dequeue();
        for (int v = 0; v < cap.Length; v++)
            if (cap[u][v] > 0 && level[v] == -1) { level[v] = level[u] + 1; q.Enqueue(v); }
    }
    return level[t] != -1;
}`,
`static boolean dinicBfs(int[][] cap, int[] level, int s, int t) {
    Arrays.fill(level, -1); level[s] = 0;
    Queue<Integer> q = new ArrayDeque<>(); q.add(s);
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int v = 0; v < cap.length; v++)
            if (cap[u][v] > 0 && level[v] == -1) { level[v] = level[u] + 1; q.add(v); }
    }
    return level[t] != -1;
}`
  ),

  'hopcroft-karp': c(
`from collections import deque

def hopcroft_karp_bfs(adj, pair_u, pair_v, dist, n_u):
    q = deque()
    for u in range(1, n_u + 1):
        if pair_u[u] == 0:
            dist[u] = 0; q.append(u)
        else:
            dist[u] = float('inf')
    dist[0] = float('inf')
    while q:
        u = q.popleft()
        if dist[u] < dist[0]:
            for v in adj[u]:
                if dist[pair_v[v]] == float('inf'):
                    dist[pair_v[v]] = dist[u] + 1
                    q.append(pair_v[v])
    return dist[0] != float('inf')`,
`fn hk_dfs(u: usize, adj: &[Vec<usize>], pair_u: &mut [usize], pair_v: &mut [usize], dist: &mut [i32]) -> bool {
    if u == 0 { return true; }
    for &v in &adj[u] {
        if dist[pair_v[v]] == dist[u] + 1 && hk_dfs(pair_v[v], adj, pair_u, pair_v, dist) {
            pair_v[v] = u; pair_u[u] = v;
            return true;
        }
    }
    dist[u] = i32::MAX;
    false
}`,
`int hk_dfs(int u, int** adj, int* deg, int* pair_u, int* pair_v, int* dist) {
    if (u == 0) return 1;
    for (int i = 0; i < deg[u]; i++) {
        int v = adj[u][i];
        if (dist[pair_v[v]] == dist[u] + 1 && hk_dfs(pair_v[v], adj, deg, pair_u, pair_v, dist)) {
            pair_v[v] = u; pair_u[u] = v;
            return 1;
        }
    }
    dist[u] = 1e9;
    return 0;
}`,
`static bool HkDfs(int u, List<int>[] adj, int[] pairU, int[] pairV, int[] dist) {
    if (u == 0) return true;
    foreach (int v in adj[u])
        if (dist[pairV[v]] == dist[u] + 1 && HkDfs(pairV[v], adj, pairU, pairV, dist)) {
            pairV[v] = u; pairU[u] = v; return true;
        }
    dist[u] = int.MaxValue;
    return false;
}`,
`static boolean hkDfs(int u, List<List<Integer>> adj, int[] pairU, int[] pairV, int[] dist) {
    if (u == 0) return true;
    for (int v : adj.get(u))
        if (dist[pairV[v]] == dist[u] + 1 && hkDfs(pairV[v], adj, pairU, pairV, dist)) {
            pairV[v] = u; pairU[u] = v; return true;
        }
    dist[u] = Integer.MAX_VALUE;
    return false;
}`
  ),

  'hungarian-algorithm': c(
`def hungarian_reduce(cost):
    n = len(cost)
    for r in range(n):
        mn = min(cost[r])
        for c in range(n):
            cost[r][c] -= mn
    for c in range(n):
        mn = min(cost[r][c] for r in range(n))
        for r in range(n):
            cost[r][c] -= mn
    return cost`,
`fn hungarian_reduce(cost: &mut [Vec<i32>]) {
    let n = cost.len();
    for r in 0..n {
        let mn = *cost[r].iter().min().unwrap();
        for c in 0..n { cost[r][c] -= mn; }
    }
    for c in 0..n {
        let mn = (0..n).map(|r| cost[r][c]).min().unwrap();
        for r in 0..n { cost[r][c] -= mn; }
    }
}`,
`void hungarian_reduce(int n, int cost[n][n]) {
    for (int r = 0; r < n; r++) {
        int mn = cost[r][0];
        for (int c = 1; c < n; c++) if (cost[r][c] < mn) mn = cost[r][c];
        for (int c = 0; c < n; c++) cost[r][c] -= mn;
    }
    for (int c = 0; c < n; c++) {
        int mn = cost[0][c];
        for (int r = 1; r < n; r++) if (cost[r][c] < mn) mn = cost[r][c];
        for (int r = 0; r < n; r++) cost[r][c] -= mn;
    }
}`,
`static void HungarianReduce(int[,] cost) {
    int n = cost.GetLength(0);
    for (int r = 0; r < n; r++) {
        int mn = cost[r, 0];
        for (int c = 1; c < n; c++) mn = Math.Min(mn, cost[r, c]);
        for (int c = 0; c < n; c++) cost[r, c] -= mn;
    }
    for (int c = 0; c < n; c++) {
        int mn = cost[0, c];
        for (int r = 1; r < n; r++) mn = Math.Min(mn, cost[r, c]);
        for (int r = 0; r < n; r++) cost[r, c] -= mn;
    }
}`,
`static void hungarianReduce(int[][] cost) {
    int n = cost.length;
    for (int r = 0; r < n; r++) {
        int mn = cost[r][0];
        for (int c = 1; c < n; c++) mn = Math.min(mn, cost[r][c]);
        for (int c = 0; c < n; c++) cost[r][c] -= mn;
    }
    for (int c = 0; c < n; c++) {
        int mn = cost[0][c];
        for (int r = 1; r < n; r++) mn = Math.min(mn, cost[r][c]);
        for (int r = 0; r < n; r++) cost[r][c] -= mn;
    }
}`
  ),

  'gale-shapley': c(
`from collections import deque

def gale_shapley(m_prefs, w_rank):
    n = len(m_prefs)
    free = deque(range(n))
    nxt = [0] * n
    partner = [-1] * n
    while free:
        m = free.popleft()
        w = m_prefs[m][nxt[m]]; nxt[m] += 1
        cur = partner[w]
        if cur == -1:
            partner[w] = m
        elif w_rank[w][m] < w_rank[w][cur]:
            partner[w] = m; free.append(cur)
        else:
            free.append(m)
    return partner`,
`use std::collections::VecDeque;

fn gale_shapley(m_prefs: &[Vec<usize>], w_rank: &[Vec<usize>]) -> Vec<Option<usize>> {
    let n = m_prefs.len();
    let (mut free, mut nxt, mut partner) = ((0..n).collect::<VecDeque<_>>(), vec![0; n], vec![None; n]);
    while let Some(m) = free.pop_front() {
        let w = m_prefs[m][nxt[m]]; nxt[m] += 1;
        match partner[w] {
            None => partner[w] = Some(m),
            Some(cur) if w_rank[w][m] < w_rank[w][cur] => { partner[w] = Some(m); free.push_back(cur); }
            _ => free.push_back(m),
        }
    }
    partner
}`,
`void gale_shapley(int n, int m_prefs[n][n], int w_rank[n][n], int* partner) {
    int nxt[n], q[n * n], h = 0, t = 0;
    for (int i = 0; i < n; i++) { nxt[i] = 0; partner[i] = -1; q[t++] = i; }
    while (h < t) {
        int m = q[h++], w = m_prefs[m][nxt[m]++], cur = partner[w];
        if (cur == -1) partner[w] = m;
        else if (w_rank[w][m] < w_rank[w][cur]) { partner[w] = m; q[t++] = cur; }
        else q[t++] = m;
    }
}`,
`static int[] GaleShapley(int[][] mPrefs, int[][] wRank) {
    int n = mPrefs.Length;
    int[] nxt = new int[n], partner = Enumerable.Repeat(-1, n).ToArray();
    var free = new Queue<int>(Enumerable.Range(0, n));
    while (free.Count > 0) {
        int m = free.Dequeue(), w = mPrefs[m][nxt[m]++], cur = partner[w];
        if (cur == -1) partner[w] = m;
        else if (wRank[w][m] < wRank[w][cur]) { partner[w] = m; free.Enqueue(cur); }
        else free.Enqueue(m);
    }
    return partner;
}`,
`static int[] galeShapley(int[][] mPrefs, int[][] wRank) {
    int n = mPrefs.length;
    int[] nxt = new int[n], partner = new int[n]; Arrays.fill(partner, -1);
    Queue<Integer> free = new ArrayDeque<>();
    for (int i = 0; i < n; i++) free.add(i);
    while (!free.isEmpty()) {
        int m = free.poll(), w = mPrefs[m][nxt[m]++], cur = partner[w];
        if (cur == -1) partner[w] = m;
        else if (wRank[w][m] < wRank[w][cur]) { partner[w] = m; free.add(cur); }
        else free.add(m);
    }
    return partner;
}`
  ),
};
