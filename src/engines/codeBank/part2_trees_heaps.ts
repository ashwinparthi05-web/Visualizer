import { AlgorithmCodeMap } from '../../types/trace';

const c = (python: string, rust: string, cc: string, csharp: string, java: string): AlgorithmCodeMap => ({
  python,
  rust,
  c: cc,
  csharp,
  java,
});

export const CODE_BANK_PART2: Record<string, AlgorithmCodeMap> = {
  'inorder-traversal': c(
`def inorder(node, out):
    if not node:
        return
    inorder(node.left, out)
    out.append(node.val)
    inorder(node.right, out)`,
`fn inorder(node: Option<&Box<Node>>, out: &mut Vec<i32>) {
    if let Some(n) = node {
        inorder(n.left.as_ref(), out);
        out.push(n.val);
        inorder(n.right.as_ref(), out);
    }
}`,
`void inorder(const Node* node, int* out, int* k) {
    if (node == NULL) return;
    inorder(node->left, out, k);
    out[(*k)++] = node->val;
    inorder(node->right, out, k);
}`,
`static void Inorder(Node? node, List<int> outList) {
    if (node == null) return;
    Inorder(node.Left, outList);
    outList.Add(node.Val);
    Inorder(node.Right, outList);
}`,
`static void inorder(Node node, List<Integer> out) {
    if (node == null) return;
    inorder(node.left, out);
    out.add(node.val);
    inorder(node.right, out);
}`
  ),

  'preorder-traversal': c(
`def preorder(node, out):
    if not node:
        return
    out.append(node.val)
    preorder(node.left, out)
    preorder(node.right, out)`,
`fn preorder(node: Option<&Box<Node>>, out: &mut Vec<i32>) {
    if let Some(n) = node {
        out.push(n.val);
        preorder(n.left.as_ref(), out);
        preorder(n.right.as_ref(), out);
    }
}`,
`void preorder(const Node* node, int* out, int* k) {
    if (node == NULL) return;
    out[(*k)++] = node->val;
    preorder(node->left, out, k);
    preorder(node->right, out, k);
}`,
`static void Preorder(Node? node, List<int> outList) {
    if (node == null) return;
    outList.Add(node.Val);
    Preorder(node.Left, outList);
    Preorder(node.Right, outList);
}`,
`static void preorder(Node node, List<Integer> out) {
    if (node == null) return;
    out.add(node.val);
    preorder(node.left, out);
    preorder(node.right, out);
}`
  ),

  'postorder-traversal': c(
`def postorder(node, out):
    if not node:
        return
    postorder(node.left, out)
    postorder(node.right, out)
    out.append(node.val)`,
`fn postorder(node: Option<&Box<Node>>, out: &mut Vec<i32>) {
    if let Some(n) = node {
        postorder(n.left.as_ref(), out);
        postorder(n.right.as_ref(), out);
        out.push(n.val);
    }
}`,
`void postorder(const Node* node, int* out, int* k) {
    if (node == NULL) return;
    postorder(node->left, out, k);
    postorder(node->right, out, k);
    out[(*k)++] = node->val;
}`,
`static void Postorder(Node? node, List<int> outList) {
    if (node == null) return;
    Postorder(node.Left, outList);
    Postorder(node.Right, outList);
    outList.Add(node.Val);
}`,
`static void postorder(Node node, List<Integer> out) {
    if (node == null) return;
    postorder(node.left, out);
    postorder(node.right, out);
    out.add(node.val);
}`
  ),

  'level-order-traversal': c(
`from collections import deque

def level_order(root):
    if not root: return []
    q, out = deque([root]), []
    while q:
        node = q.popleft()
        out.append(node.val)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)
    return out`,
`use std::collections::VecDeque;

fn level_order(root: Option<&Box<Node>>) -> Vec<i32> {
    let (mut q, mut out) = (VecDeque::new(), Vec::new());
    if let Some(r) = root { q.push_back(r); }
    while let Some(n) = q.pop_front() {
        out.push(n.val);
        if let Some(l) = n.left.as_ref() { q.push_back(l); }
        if let Some(r) = n.right.as_ref() { q.push_back(r); }
    }
    out
}`,
`int level_order(const Node* root, int* out) {
    if (!root) return 0;
    const Node* q[1024]; int h = 0, t = 0, k = 0;
    q[t++] = root;
    while (h < t) {
        const Node* cur = q[h++];
        out[k++] = cur->val;
        if (cur->left) q[t++] = cur->left;
        if (cur->right) q[t++] = cur->right;
    }
    return k;
}`,
`static List<int> LevelOrder(Node? root) {
    var outList = new List<int>();
    if (root == null) return outList;
    var q = new Queue<Node>(); q.Enqueue(root);
    while (q.Count > 0) {
        var cur = q.Dequeue();
        outList.Add(cur.Val);
        if (cur.Left != null) q.Enqueue(cur.Left);
        if (cur.Right != null) q.Enqueue(cur.Right);
    }
    return outList;
}`,
`static List<Integer> levelOrder(Node root) {
    List<Integer> out = new ArrayList<>();
    if (root == null) return out;
    Queue<Node> q = new ArrayDeque<>(); q.add(root);
    while (!q.isEmpty()) {
        Node cur = q.poll();
        out.add(cur.val);
        if (cur.left != null) q.add(cur.left);
        if (cur.right != null) q.add(cur.right);
    }
    return out;
}`
  ),

  'zigzag-level-order': c(
`from collections import deque

def zigzag_order(root):
    if not root: return []
    q, out, ltr = deque([root]), [], True
    while q:
        level = []
        for _ in range(len(q)):
            n = q.popleft()
            level.append(n.val)
            if n.left: q.append(n.left)
            if n.right: q.append(n.right)
        out.append(level if ltr else level[::-1])
        ltr = not ltr
    return out`,
`use std::collections::VecDeque;

fn zigzag_order(root: Option<&Box<Node>>) -> Vec<Vec<i32>> {
    let (mut q, mut out, mut ltr) = (VecDeque::new(), Vec::new(), true);
    if let Some(r) = root { q.push_back(r); }
    while !q.is_empty() {
        let mut level = Vec::with_capacity(q.len());
        for _ in 0..q.len() {
            let n = q.pop_front().unwrap();
            level.push(n.val);
            if let Some(l) = n.left.as_ref() { q.push_back(l); }
            if let Some(r) = n.right.as_ref() { q.push_back(r); }
        }
        if !ltr { level.reverse(); }
        out.push(level); ltr = !ltr;
    }
    out
}`,
`void zigzag_level(const Node** level, int sz, int ltr, int* out, int* k) {
    if (ltr) {
        for (int i = 0; i < sz; i++) out[(*k)++] = level[i]->val;
    } else {
        for (int i = sz - 1; i >= 0; i--) out[(*k)++] = level[i]->val;
    }
}`,
`static List<List<int>> ZigzagOrder(Node? root) {
    var outList = new List<List<int>>();
    if (root == null) return outList;
    var q = new Queue<Node>(); q.Enqueue(root);
    bool ltr = true;
    while (q.Count > 0) {
        int sz = q.Count; var lvl = new List<int>();
        for (int i = 0; i < sz; i++) {
            var cur = q.Dequeue(); lvl.Add(cur.Val);
            if (cur.Left != null) q.Enqueue(cur.Left);
            if (cur.Right != null) q.Enqueue(cur.Right);
        }
        if (!ltr) lvl.Reverse();
        outList.Add(lvl); ltr = !ltr;
    }
    return outList;
}`,
`static List<List<Integer>> zigzagOrder(Node root) {
    List<List<Integer>> out = new ArrayList<>();
    if (root == null) return out;
    Queue<Node> q = new ArrayDeque<>(); q.add(root);
    boolean ltr = true;
    while (!q.isEmpty()) {
        int sz = q.size(); List<Integer> lvl = new ArrayList<>();
        for (int i = 0; i < sz; i++) {
            Node cur = q.poll(); lvl.add(cur.val);
            if (cur.left != null) q.add(cur.left);
            if (cur.right != null) q.add(cur.right);
        }
        if (!ltr) Collections.reverse(lvl);
        out.add(lvl); ltr = !ltr;
    }
    return out;
}`
  ),

  'morris-traversal': c(
`def morris_inorder(root):
    cur, out = root, []
    while cur:
        if not cur.left:
            out.append(cur.val)
            cur = cur.right
        else:
            pred = cur.left
            while pred.right and pred.right is not cur:
                pred = pred.right
            if not pred.right:
                pred.right = cur
                cur = cur.left
            else:
                pred.right = None
                out.append(cur.val)
                cur = cur.right
    return out`,
`fn morris_inorder(nodes: &mut [Node], root: Option<usize>) -> Vec<i32> {
    let (mut cur, mut out) = (root, Vec::new());
    while let Some(c) = cur {
        if nodes[c].left.is_none() {
            out.push(nodes[c].val);
            cur = nodes[c].right;
        } else {
            let mut pred = nodes[c].left.unwrap();
            while let Some(pr) = nodes[pred].right {
                if pr == c { break; }
                pred = pr;
            }
            if nodes[pred].right.is_none() {
                nodes[pred].right = Some(c);
                cur = nodes[c].left;
            } else {
                nodes[pred].right = None;
                out.push(nodes[c].val);
                cur = nodes[c].right;
            }
        }
    }
    out
}`,
`int morris_inorder(Node* root, int* out) {
    Node* cur = root; int k = 0;
    while (cur != NULL) {
        if (cur->left == NULL) {
            out[k++] = cur->val; cur = cur->right;
        } else {
            Node* pred = cur->left;
            while (pred->right && pred->right != cur) pred = pred->right;
            if (!pred->right) { pred->right = cur; cur = cur->left; }
            else { pred->right = NULL; out[k++] = cur->val; cur = cur->right; }
        }
    }
    return k;
}`,
`static List<int> MorrisInorder(Node? root) {
    var outList = new List<int>();
    var cur = root;
    while (cur != null) {
        if (cur.Left == null) { outList.Add(cur.Val); cur = cur.Right; }
        else {
            var pred = cur.Left;
            while (pred.Right != null && pred.Right != cur) pred = pred.Right;
            if (pred.Right == null) { pred.Right = cur; cur = cur.Left; }
            else { pred.Right = null; outList.Add(cur.Val); cur = cur.Right; }
        }
    }
    return outList;
}`,
`static List<Integer> morrisInorder(Node root) {
    List<Integer> out = new ArrayList<>();
    Node cur = root;
    while (cur != null) {
        if (cur.left == null) { out.add(cur.val); cur = cur.right; }
        else {
            Node pred = cur.left;
            while (pred.right != null && pred.right != cur) pred = pred.right;
            if (pred.right == null) { pred.right = cur; cur = cur.left; }
            else { pred.right = null; out.add(cur.val); cur = cur.right; }
        }
    }
    return out;
}`
  ),

  'bst-operations': c(
`def bst_insert(node, key):
    if not node:
        return Node(key)
    if key < node.val:
        node.left = bst_insert(node.left, key)
    elif key > node.val:
        node.right = bst_insert(node.right, key)
    return node

def bst_search(node, key):
    while node and node.val != key:
        node = node.left if key < node.val else node.right
    return node`,
`fn bst_insert(node: Option<Box<Node>>, key: i32) -> Box<Node> {
    match node {
        None => Box::new(Node { val: key, left: None, right: None }),
        Some(mut n) => {
            if key < n.val { n.left = Some(bst_insert(n.left, key)); }
            else if key > n.val { n.right = Some(bst_insert(n.right, key)); }
            n
        }
    }
}`,
`Node* bst_insert(Node* node, int key) {
    if (node == NULL) return new_node(key);
    if (key < node->val)
        node->left = bst_insert(node->left, key);
    else if (key > node->val)
        node->right = bst_insert(node->right, key);
    return node;
}`,
`static Node BstInsert(Node? node, int key) {
    if (node == null) return new Node(key);
    if (key < node.Val) node.Left = BstInsert(node.Left, key);
    else if (key > node.Val) node.Right = BstInsert(node.Right, key);
    return node;
}`,
`static Node bstInsert(Node node, int key) {
    if (node == null) return new Node(key);
    if (key < node.val) node.left = bstInsert(node.left, key);
    else if (key > node.val) node.right = bstInsert(node.right, key);
    return node;
}`
  ),

  'lca-bst': c(
`def lca_bst(root, p, q):
    while root:
        if p < root.val and q < root.val:
            root = root.left
        elif p > root.val and q > root.val:
            root = root.right
        else:
            return root
    return None`,
`fn lca_bst(mut root: Option<&Box<Node>>, p: i32, q: i32) -> Option<i32> {
    while let Some(n) = root {
        if p < n.val && q < n.val { root = n.left.as_ref(); }
        else if p > n.val && q > n.val { root = n.right.as_ref(); }
        else { return Some(n.val); }
    }
    None
}`,
`Node* lca_bst(Node* root, int p, int q) {
    while (root != NULL) {
        if (p < root->val && q < root->val) root = root->left;
        else if (p > root->val && q > root->val) root = root->right;
        else return root;
    }
    return NULL;
}`,
`static Node? LcaBst(Node? root, int p, int q) {
    while (root != null) {
        if (p < root.Val && q < root.Val) root = root.Left;
        else if (p > root.Val && q > root.Val) root = root.Right;
        else return root;
    }
    return null;
}`,
`static Node lcaBst(Node root, int p, int q) {
    while (root != null) {
        if (p < root.val && q < root.val) root = root.left;
        else if (p > root.val && q > root.val) root = root.right;
        else return root;
    }
    return null;
}`
  ),

  'lca-binary-lifting': c(
`def lca(u, v, depth, up, LOG=20):
    if depth[u] < depth[v]:
        u, v = v, u
    diff = depth[u] - depth[v]
    for j in range(LOG):
        if diff & (1 << j):
            u = up[u][j]
    if u == v:
        return u
    for j in range(LOG - 1, -1, -1):
        if up[u][j] != up[v][j]:
            u, v = up[u][j], up[v][j]
    return up[u][0]`,
`fn lca(mut u: usize, mut v: usize, depth: &[usize], up: &[Vec<usize>]) -> usize {
    if depth[u] < depth[v] { std::mem::swap(&mut u, &mut v); }
    let diff = depth[u] - depth[v];
    for j in 0..up[0].len() {
        if (diff >> j) & 1 == 1 { u = up[u][j]; }
    }
    if u == v { return u; }
    for j in (0..up[0].len()).rev() {
        if up[u][j] != up[v][j] { u = up[u][j]; v = up[v][j]; }
    }
    up[u][0]
}`,
`int lca(int u, int v, const int* depth, int up[][20]) {
    if (depth[u] < depth[v]) { int t = u; u = v; v = t; }
    int diff = depth[u] - depth[v];
    for (int j = 0; j < 20; j++)
        if (diff & (1 << j)) u = up[u][j];
    if (u == v) return u;
    for (int j = 19; j >= 0; j--)
        if (up[u][j] != up[v][j]) { u = up[u][j]; v = up[v][j]; }
    return up[u][0];
}`,
`static int Lca(int u, int v, int[] depth, int[,] up) {
    if (depth[u] < depth[v]) (u, v) = (v, u);
    int diff = depth[u] - depth[v];
    for (int j = 0; j < 20; j++)
        if ((diff & (1 << j)) != 0) u = up[u, j];
    if (u == v) return u;
    for (int j = 19; j >= 0; j--)
        if (up[u, j] != up[v, j]) { u = up[u, j]; v = up[v, j]; }
    return up[u, 0];
}`,
`static int lca(int u, int v, int[] depth, int[][] up) {
    if (depth[u] < depth[v]) { int t = u; u = v; v = t; }
    int diff = depth[u] - depth[v];
    for (int j = 0; j < 20; j++)
        if ((diff & (1 << j)) != 0) u = up[u][j];
    if (u == v) return u;
    for (int j = 19; j >= 0; j--)
        if (up[u][j] != up[v][j]) { u = up[u][j]; v = up[v][j]; }
    return up[u][0];
}`
  ),

  'diameter-binary-tree': c(
`def tree_diameter(root):
    best = 0
    def height(node):
        nonlocal best
        if not node:
            return 0
        lh = height(node.left)
        rh = height(node.right)
        best = max(best, lh + rh)
        return 1 + max(lh, rh)
    height(root)
    return best`,
`fn height(node: Option<&Box<Node>>, best: &mut i32) -> i32 {
    match node {
        None => 0,
        Some(n) => {
            let lh = height(n.left.as_ref(), best);
            let rh = height(n.right.as_ref(), best);
            *best = (*best).max(lh + rh);
            1 + lh.max(rh)
        }
    }
}`,
`int height(const Node* node, int* best) {
    if (node == NULL) return 0;
    int lh = height(node->left, best);
    int rh = height(node->right, best);
    if (lh + rh > *best) *best = lh + rh;
    return 1 + (lh > rh ? lh : rh);
}`,
`static int Height(Node? node, ref int best) {
    if (node == null) return 0;
    int lh = Height(node.Left, ref best);
    int rh = Height(node.Right, ref best);
    best = Math.Max(best, lh + rh);
    return 1 + Math.Max(lh, rh);
}`,
`static int height(Node node, int[] best) {
    if (node == null) return 0;
    int lh = height(node.left, best);
    int rh = height(node.right, best);
    best[0] = Math.max(best[0], lh + rh);
    return 1 + Math.max(lh, rh);
}`
  ),

  'serialize-deserialize-tree': c(
`def serialize(root):
    out = []
    def dfs(n):
        if not n:
            out.append('#'); return
        out.append(str(n.val))
        dfs(n.left); dfs(n.right)
    dfs(root)
    return ','.join(out)

def deserialize(data):
    vals = iter(data.split(','))
    def build():
        tok = next(vals)
        if tok == '#': return None
        n = Node(int(tok))
        n.left = build(); n.right = build()
        return n
    return build()`,
`fn serialize(node: Option<&Box<Node>>, out: &mut Vec<String>) {
    match node {
        None => out.push("#".into()),
        Some(n) => {
            out.push(n.val.to_string());
            serialize(n.left.as_ref(), out);
            serialize(n.right.as_ref(), out);
        }
    }
}`,
`void serialize(const Node* n, char* buf) {
    if (!n) { strcat(buf, "#,"); return; }
    char tmp[16]; sprintf(tmp, "%d,", n->val);
    strcat(buf, tmp);
    serialize(n->left, buf);
    serialize(n->right, buf);
}`,
`static void Serialize(Node? n, List<string> outList) {
    if (n == null) { outList.Add("#"); return; }
    outList.Add(n.Val.ToString());
    Serialize(n.Left, outList);
    Serialize(n.Right, outList);
}`,
`static void serialize(Node n, StringBuilder sb) {
    if (n == null) { sb.append("#,"); return; }
    sb.append(n.val).append(',');
    serialize(n.left, sb);
    serialize(n.right, sb);
}`
  ),

  'avl-tree': c(
`def rotate_right(y):
    x = y.left
    t2 = x.right
    x.right = y
    y.left = t2
    y.h = 1 + max(height(y.left), height(y.right))
    x.h = 1 + max(height(x.left), height(x.right))
    return x

def rebalance(node, key):
    bf = height(node.left) - height(node.right)
    if bf > 1 and key < node.left.val:
        return rotate_right(node)
    if bf > 1 and key > node.left.val:
        node.left = rotate_left(node.left)
        return rotate_right(node)
    return node`,
`fn rotate_right(mut y: Box<Node>) -> Box<Node> {
    let mut x = y.left.take().unwrap();
    y.left = x.right.take();
    update_height(&mut y);
    x.right = Some(y);
    update_height(&mut x);
    x
}`,
`Node* rotate_right(Node* y) {
    Node* x = y->left;
    Node* t2 = x->right;
    x->right = y;
    y->left = t2;
    y->h = 1 + max(ht(y->left), ht(y->right));
    x->h = 1 + max(ht(x->left), ht(x->right));
    return x;
}`,
`static Node RotateRight(Node y) {
    Node x = y.Left!, t2 = x.Right!;
    x.Right = y; y.Left = t2;
    y.H = 1 + Math.Max(Ht(y.Left), Ht(y.Right));
    x.H = 1 + Math.Max(Ht(x.Left), Ht(x.Right));
    return x;
}`,
`static Node rotateRight(Node y) {
    Node x = y.left, t2 = x.right;
    x.right = y; y.left = t2;
    y.h = 1 + Math.max(ht(y.left), ht(y.right));
    x.h = 1 + Math.max(ht(x.left), ht(x.right));
    return x;
}`
  ),

  'red-black-tree': c(
`def fix_insert(tree, z):
    while z.parent and z.parent.color == RED:
        g = z.parent.parent
        uncle = g.right if z.parent is g.left else g.left
        if uncle and uncle.color == RED:
            z.parent.color = uncle.color = BLACK
            g.color = RED
            z = g
        else:
            if z is z.parent.right and z.parent is g.left:
                z = z.parent; tree.rotate_left(z)
            z.parent.color = BLACK
            g.color = RED
            tree.rotate_right(g)
    tree.root.color = BLACK`,
`fn fix_insert(nodes: &mut [RBNode], mut z: usize, root: &mut usize) {
    while let Some(p) = nodes[z].parent {
        if nodes[p].color == Color::Black { break; }
        let g = nodes[p].parent.unwrap();
        let u = if nodes[g].left == Some(p) { nodes[g].right } else { nodes[g].left };
        if u.map_or(false, |ui| nodes[ui].color == Color::Red) {
            nodes[p].color = Color::Black;
            nodes[u.unwrap()].color = Color::Black;
            nodes[g].color = Color::Red;
            z = g;
        } else {
            nodes[p].color = Color::Black;
            nodes[g].color = Color::Red;
            rotate_right(nodes, g, root);
        }
    }
    nodes[*root].color = Color::Black;
}`,
`void rb_fix(RBNode** root, RBNode* z) {
    while (z->parent && z->parent->color == RED) {
        RBNode* g = z->parent->parent;
        RBNode* u = (z->parent == g->left) ? g->right : g->left;
        if (u && u->color == RED) {
            z->parent->color = u->color = BLACK;
            g->color = RED;
            z = g;
        } else {
            z->parent->color = BLACK;
            g->color = RED;
            rotate_right(root, g);
        }
    }
    (*root)->color = BLACK;
}`,
`static void RbFix(ref RBNode root, RBNode z) {
    while (z.Parent != null && z.Parent.Color == Color.Red) {
        var g = z.Parent.Parent!;
        var u = z.Parent == g.Left ? g.Right : g.Left;
        if (u != null && u.Color == Color.Red) {
            z.Parent.Color = u.Color = Color.Black;
            g.Color = Color.Red; z = g;
        } else {
            z.Parent.Color = Color.Black;
            g.Color = Color.Red;
            RotateRight(ref root, g);
        }
    }
    root.Color = Color.Black;
}`,
`static void rbFix(RBNode z) {
    while (z.parent != null && z.parent.color == RED) {
        RBNode g = z.parent.parent;
        RBNode u = (z.parent == g.left) ? g.right : g.left;
        if (u != null && u.color == RED) {
            z.parent.color = u.color = BLACK;
            g.color = RED; z = g;
        } else {
            z.parent.color = BLACK;
            g.color = RED;
            rotateRight(g);
        }
    }
    root.color = BLACK;
}`
  ),

  'splay-tree': c(
`def splay(tree, x):
    while x.parent:
        p = x.parent
        g = p.parent
        if not g:
            tree.rotate(x)
        elif (x is p.left) == (p is g.left):
            tree.rotate(p); tree.rotate(x)   # Zig-Zig
        else:
            tree.rotate(x); tree.rotate(x)   # Zig-Zag`,
`fn splay(nodes: &mut [Node], x: usize) {
    while let Some(p) = nodes[x].parent {
        if let Some(g) = nodes[p].parent {
            let same = (nodes[p].left == Some(x)) == (nodes[g].left == Some(p));
            if same { rotate(nodes, p); rotate(nodes, x); }
            else { rotate(nodes, x); rotate(nodes, x); }
        } else {
            rotate(nodes, x);
        }
    }
}`,
`void splay(Node** root, Node* x) {
    while (x->parent != NULL) {
        Node* p = x->parent;
        Node* g = p->parent;
        if (!g) rotate(root, x);
        else if ((x == p->left) == (p == g->left)) {
            rotate(root, p); rotate(root, x);
        } else {
            rotate(root, x); rotate(root, x);
        }
    }
}`,
`static void Splay(ref Node root, Node x) {
    while (x.Parent != null) {
        var p = x.Parent; var g = p.Parent;
        if (g == null) Rotate(ref root, x);
        else if ((x == p.Left) == (p == g.Left)) {
            Rotate(ref root, p); Rotate(ref root, x);
        } else {
            Rotate(ref root, x); Rotate(ref root, x);
        }
    }
}`,
`static void splay(Node x) {
    while (x.parent != null) {
        Node p = x.parent, g = p.parent;
        if (g == null) rotate(x);
        else if ((x == p.left) == (p == g.left)) {
            rotate(p); rotate(x);
        } else {
            rotate(x); rotate(x);
        }
    }
}`
  ),

  'treap': c(
`def treap_insert(node, key, prio):
    if not node:
        return Node(key, prio)
    if key < node.key:
        node.left = treap_insert(node.left, key, prio)
        if node.left.prio > node.prio:
            node = rotate_right(node)
    else:
        node.right = treap_insert(node.right, key, prio)
        if node.right.prio > node.prio:
            node = rotate_left(node)
    return node`,
`fn treap_insert(node: Option<Box<TNode>>, key: i32, prio: u32) -> Box<TNode> {
    let Some(mut n) = node else {
        return Box::new(TNode { key, prio, left: None, right: None });
    };
    if key < n.key {
        n.left = Some(treap_insert(n.left, key, prio));
        if n.left.as_ref().unwrap().prio > n.prio { n = rotate_right(n); }
    } else {
        n.right = Some(treap_insert(n.right, key, prio));
        if n.right.as_ref().unwrap().prio > n.prio { n = rotate_left(n); }
    }
    n
}`,
`TNode* treap_insert(TNode* n, int key, int prio) {
    if (!n) return new_tnode(key, prio);
    if (key < n->key) {
        n->left = treap_insert(n->left, key, prio);
        if (n->left->prio > n->prio) n = rotate_right(n);
    } else {
        n->right = treap_insert(n->right, key, prio);
        if (n->right->prio > n->prio) n = rotate_left(n);
    }
    return n;
}`,
`static TNode TreapInsert(TNode? n, int key, int prio) {
    if (n == null) return new TNode(key, prio);
    if (key < n.Key) {
        n.Left = TreapInsert(n.Left, key, prio);
        if (n.Left.Prio > n.Prio) n = RotateRight(n);
    } else {
        n.Right = TreapInsert(n.Right, key, prio);
        if (n.Right.Prio > n.Prio) n = RotateLeft(n);
    }
    return n;
}`,
`static TNode treapInsert(TNode n, int key, int prio) {
    if (n == null) return new TNode(key, prio);
    if (key < n.key) {
        n.left = treapInsert(n.left, key, prio);
        if (n.left.prio > n.prio) n = rotateRight(n);
    } else {
        n.right = treapInsert(n.right, key, prio);
        if (n.right.prio > n.prio) n = rotateLeft(n);
    }
    return n;
}`
  ),

  'b-tree': c(
`def split_child(parent, idx, t):
    full = parent.children[idx]
    right = BNode(leaf=full.leaf)
    median = full.keys[t - 1]
    right.keys = full.keys[t:]
    full.keys = full.keys[:t - 1]
    if not full.leaf:
        right.children = full.children[t:]
        full.children = full.children[:t]
    parent.keys.insert(idx, median)
    parent.children.insert(idx + 1, right)`,
`fn split_child(parent: &mut BNode, idx: usize, t: usize) {
    let mut full = std::mem::take(&mut parent.children[idx]);
    let median = full.keys[t - 1];
    let right_keys = full.keys.split_off(t);
    full.keys.pop();
    let right_children = if !full.leaf { full.children.split_off(t) } else { Vec::new() };
    let right = BNode { leaf: full.leaf, keys: right_keys, children: right_children };
    parent.children[idx] = full;
    parent.keys.insert(idx, median);
    parent.children.insert(idx + 1, right);
}`,
`void split_child(BNode* parent, int idx, int t) {
    BNode* y = parent->child[idx];
    BNode* z = alloc_bnode(y->leaf);
    z->n = t - 1;
    for (int j = 0; j < t - 1; j++) z->keys[j] = y->keys[j + t];
    if (!y->leaf)
        for (int j = 0; j < t; j++) z->child[j] = y->child[j + t];
    y->n = t - 1;
    parent->child[idx + 1] = z;
    parent->keys[idx] = y->keys[t - 1];
    parent->n++;
}`,
`static void SplitChild(BNode parent, int idx, int t) {
    var full = parent.Children[idx];
    var right = new BNode { Leaf = full.Leaf };
    int median = full.Keys[t - 1];
    right.Keys.AddRange(full.Keys.GetRange(t, full.Keys.Count - t));
    full.Keys.RemoveRange(t - 1, full.Keys.Count - (t - 1));
    if (!full.Leaf) {
        right.Children.AddRange(full.Children.GetRange(t, full.Children.Count - t));
        full.Children.RemoveRange(t, full.Children.Count - t);
    }
    parent.Keys.Insert(idx, median);
    parent.Children.Insert(idx + 1, right);
}`,
`static void splitChild(BNode parent, int idx, int t) {
    BNode full = parent.children.get(idx);
    BNode right = new BNode(full.leaf);
    int median = full.keys.get(t - 1);
    right.keys.addAll(full.keys.subList(t, full.keys.size()));
    full.keys.subList(t - 1, full.keys.size()).clear();
    if (!full.leaf) {
        right.children.addAll(full.children.subList(t, full.children.size()));
        full.children.subList(t, full.children.size()).clear();
    }
    parent.keys.add(idx, median);
    parent.children.add(idx + 1, right);
}`
  ),

  'b-plus-tree': c(
`def range_scan(root, lo, hi):
    cur = root
    while not cur.is_leaf:
        i = 0
        while i < len(cur.keys) and lo >= cur.keys[i]:
            i += 1
        cur = cur.children[i]
    out = []
    while cur:
        for k in cur.keys:
            if k > hi: return out
            if k >= lo: out.append(k)
        cur = cur.next_leaf
    return out`,
`fn range_scan(mut cur: &BPNode, lo: i32, hi: i32) -> Vec<i32> {
    while !cur.is_leaf {
        let idx = cur.keys.partition_point(|&k| k <= lo);
        cur = &cur.children[idx];
    }
    let mut out = Vec::new();
    let mut leaf = Some(cur);
    while let Some(l) = leaf {
        for &k in &l.keys {
            if k > hi { return out; }
            if k >= lo { out.push(k); }
        }
        leaf = l.next.as_deref();
    }
    out
}`,
`int range_scan(const BPNode* root, int lo, int hi, int* out) {
    const BPNode* cur = root;
    while (!cur->is_leaf) {
        int i = 0;
        while (i < cur->n && lo >= cur->keys[i]) i++;
        cur = cur->child[i];
    }
    int k = 0;
    while (cur != NULL) {
        for (int i = 0; i < cur->n; i++) {
            if (cur->keys[i] > hi) return k;
            if (cur->keys[i] >= lo) out[k++] = cur->keys[i];
        }
        cur = cur->next_leaf;
    }
    return k;
}`,
`static List<int> RangeScan(BPNode root, int lo, int hi) {
    var cur = root;
    while (!cur.IsLeaf) {
        int i = 0;
        while (i < cur.Keys.Count && lo >= cur.Keys[i]) i++;
        cur = cur.Children[i];
    }
    var outList = new List<int>();
    while (cur != null) {
        foreach (int k in cur.Keys) {
            if (k > hi) return outList;
            if (k >= lo) outList.Add(k);
        }
        cur = cur.NextLeaf;
    }
    return outList;
}`,
`static List<Integer> rangeScan(BPNode root, int lo, int hi) {
    BPNode cur = root;
    while (!cur.isLeaf) {
        int i = 0;
        while (i < cur.keys.size() && lo >= cur.keys.get(i)) i++;
        cur = cur.children.get(i);
    }
    List<Integer> out = new ArrayList<>();
    while (cur != null) {
        for (int k : cur.keys) {
            if (k > hi) return out;
            if (k >= lo) out.add(k);
        }
        cur = cur.nextLeaf;
    }
    return out;
}`
  ),

  'cartesian-tree': c(
`def build_cartesian_tree(arr):
    st = []
    for x in arr:
        node = Node(x)
        last = None
        while st and st[-1].val > x:
            last = st.pop()
        node.left = last
        if st:
            st[-1].right = node
        st.append(node)
    return st[0] if st else None`,
`fn build_cartesian(arr: &[i32]) -> (Vec<i32>, Vec<Option<usize>>, Vec<Option<usize>>) {
    let n = arr.len();
    let (mut left, mut right, mut st) = (vec![None; n], vec![None; n], Vec::new());
    for i in 0..n {
        let mut last = None;
        while st.last().map_or(false, |&top| arr[top] > arr[i]) {
            last = st.pop();
        }
        left[i] = last;
        if let Some(&p) = st.last() { right[p] = Some(i); }
        st.push(i);
    }
    (arr.to_vec(), left, right)
}`,
`void build_cartesian(const int* arr, int n, int* left, int* right) {
    int st[n], top = 0;
    for (int i = 0; i < n; i++) {
        left[i] = right[i] = -1;
        int last = -1;
        while (top > 0 && arr[st[top - 1]] > arr[i]) last = st[--top];
        left[i] = last;
        if (top > 0) right[st[top - 1]] = i;
        st[top++] = i;
    }
}`,
`static void BuildCartesian(int[] arr, int[] left, int[] right) {
    var st = new Stack<int>();
    for (int i = 0; i < arr.Length; i++) {
        left[i] = right[i] = -1;
        int last = -1;
        while (st.Count > 0 && arr[st.Peek()] > arr[i]) last = st.Pop();
        left[i] = last;
        if (st.Count > 0) right[st.Peek()] = i;
        st.Push(i);
    }
}`,
`static void buildCartesian(int[] arr, int[] left, int[] right) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < arr.length; i++) {
        left[i] = right[i] = -1;
        int last = -1;
        while (!st.isEmpty() && arr[st.peek()] > arr[i]) last = st.pop();
        left[i] = last;
        if (!st.isEmpty()) right[st.peek()] = i;
        st.push(i);
    }
}`
  ),

  'binary-min-heap': c(
`def heap_push(h, val):
    h.append(val)
    i = len(h) - 1
    while i > 0:
        p = (i - 1) // 2
        if h[p] <= h[i]:
            break
        h[p], h[i] = h[i], h[p]
        i = p`,
`fn heap_push(h: &mut Vec<i32>, val: i32) {
    h.push(val);
    let mut i = h.len() - 1;
    while i > 0 {
        let p = (i - 1) / 2;
        if h[p] <= h[i] { break; }
        h.swap(p, i);
        i = p;
    }
}`,
`void heap_push(int* h, int* n, int val) {
    int i = (*n)++;
    h[i] = val;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] <= h[i]) break;
        int t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
}`,
`static void HeapPush(List<int> h, int val) {
    h.Add(val);
    int i = h.Count - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] <= h[i]) break;
        (h[p], h[i]) = (h[i], h[p]);
        i = p;
    }
}`,
`static void heapPush(List<Integer> h, int val) {
    h.add(val);
    int i = h.size() - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h.get(p) <= h.get(i)) break;
        Collections.swap(h, p, i);
        i = p;
    }
}`
  ),

  'binary-max-heap': c(
`def max_heap_push(h, val):
    h.append(val)
    i = len(h) - 1
    while i > 0:
        p = (i - 1) // 2
        if h[p] >= h[i]:
            break
        h[p], h[i] = h[i], h[p]
        i = p`,
`fn max_heap_push(h: &mut Vec<i32>, val: i32) {
    h.push(val);
    let mut i = h.len() - 1;
    while i > 0 {
        let p = (i - 1) / 2;
        if h[p] >= h[i] { break; }
        h.swap(p, i);
        i = p;
    }
}`,
`void max_heap_push(int* h, int* n, int val) {
    int i = (*n)++;
    h[i] = val;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] >= h[i]) break;
        int t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
}`,
`static void MaxHeapPush(List<int> h, int val) {
    h.Add(val);
    int i = h.Count - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h[p] >= h[i]) break;
        (h[p], h[i]) = (h[i], h[p]);
        i = p;
    }
}`,
`static void maxHeapPush(List<Integer> h, int val) {
    h.add(val);
    int i = h.size() - 1;
    while (i > 0) {
        int p = (i - 1) / 2;
        if (h.get(p) >= h.get(i)) break;
        Collections.swap(h, p, i);
        i = p;
    }
}`
  ),

  'floyds-heapify': c(
`def build_heap_floyd(arr):
    n = len(arr)
    for i in range(n // 2 - 1, -1, -1):
        cur = i
        while True:
            s, l, r = cur, 2 * cur + 1, 2 * cur + 2
            if l < n and arr[l] < arr[s]: s = l
            if r < n and arr[r] < arr[s]: s = r
            if s == cur: break
            arr[cur], arr[s] = arr[s], arr[cur]
            cur = s`,
`fn build_heap_floyd(arr: &mut [i32]) {
    let n = arr.len();
    for i in (0..n / 2).rev() {
        let mut cur = i;
        loop {
            let (mut s, l, r) = (cur, 2 * cur + 1, 2 * cur + 2);
            if l < n && arr[l] < arr[s] { s = l; }
            if r < n && arr[r] < arr[s] { s = r; }
            if s == cur { break; }
            arr.swap(cur, s);
            cur = s;
        }
    }
}`,
`void build_heap_floyd(int* a, int n) {
    for (int i = n / 2 - 1; i >= 0; i--) {
        int cur = i;
        while (1) {
            int s = cur, l = 2 * cur + 1, r = 2 * cur + 2;
            if (l < n && a[l] < a[s]) s = l;
            if (r < n && a[r] < a[s]) s = r;
            if (s == cur) break;
            int t = a[cur]; a[cur] = a[s]; a[s] = t;
            cur = s;
        }
    }
}`,
`static void BuildHeapFloyd(int[] a) {
    int n = a.Length;
    for (int i = n / 2 - 1; i >= 0; i--) {
        int cur = i;
        while (true) {
            int s = cur, l = 2 * cur + 1, r = 2 * cur + 2;
            if (l < n && a[l] < a[s]) s = l;
            if (r < n && a[r] < a[s]) s = r;
            if (s == cur) break;
            (a[cur], a[s]) = (a[s], a[cur]);
            cur = s;
        }
    }
}`,
`static void buildHeapFloyd(int[] a) {
    int n = a.length;
    for (int i = n / 2 - 1; i >= 0; i--) {
        int cur = i;
        while (true) {
            int s = cur, l = 2 * cur + 1, r = 2 * cur + 2;
            if (l < n && a[l] < a[s]) s = l;
            if (r < n && a[r] < a[s]) s = r;
            if (s == cur) break;
            int t = a[cur]; a[cur] = a[s]; a[s] = t;
            cur = s;
        }
    }
}`
  ),

  'd-ary-heap': c(
`def dary_push(h, val, d=3):
    h.append(val)
    i = len(h) - 1
    while i > 0:
        p = (i - 1) // d
        if h[p] <= h[i]:
            break
        h[p], h[i] = h[i], h[p]
        i = p`,
`fn dary_push(h: &mut Vec<i32>, val: i32, d: usize) {
    h.push(val);
    let mut i = h.len() - 1;
    while i > 0 {
        let p = (i - 1) / d;
        if h[p] <= h[i] { break; }
        h.swap(p, i);
        i = p;
    }
}`,
`void dary_push(int* h, int* n, int val, int d) {
    int i = (*n)++;
    h[i] = val;
    while (i > 0) {
        int p = (i - 1) / d;
        if (h[p] <= h[i]) break;
        int t = h[p]; h[p] = h[i]; h[i] = t;
        i = p;
    }
}`,
`static void DaryPush(List<int> h, int val, int d) {
    h.Add(val);
    int i = h.Count - 1;
    while (i > 0) {
        int p = (i - 1) / d;
        if (h[p] <= h[i]) break;
        (h[p], h[i]) = (h[i], h[p]);
        i = p;
    }
}`,
`static void daryPush(List<Integer> h, int val, int d) {
    h.add(val);
    int i = h.size() - 1;
    while (i > 0) {
        int p = (i - 1) / d;
        if (h.get(p) <= h.get(i)) break;
        Collections.swap(h, p, i);
        i = p;
    }
}`
  ),

  'binomial-heap': c(
`def link_trees(a, b):
    if a.key > b.key:
        a, b = b, a
    b.sibling = a.child
    a.child = b
    a.degree += 1
    return a`,
`fn link_trees(mut a: Box<BTree>, mut b: Box<BTree>) -> Box<BTree> {
    if a.key > b.key {
        std::mem::swap(&mut a, &mut b);
    }
    b.sibling = a.child.take();
    a.child = Some(b);
    a.degree += 1;
    a
}`,
`BTree* link_trees(BTree* a, BTree* b) {
    if (a->key > b->key) {
        BTree* t = a; a = b; b = t;
    }
    b->sibling = a->child;
    a->child = b;
    a->degree++;
    return a;
}`,
`static BTree LinkTrees(BTree a, BTree b) {
    if (a.Key > b.Key) {
        (a, b) = (b, a);
    }
    b.Sibling = a.Child;
    a.Child = b;
    a.Degree++;
    return a;
}`,
`static BTree linkTrees(BTree a, BTree b) {
    if (a.key > b.key) {
        BTree t = a; a = b; b = t;
    }
    b.sibling = a.child;
    a.child = b;
    a.degree++;
    return a;
}`
  ),

  'fibonacci-heap': c(
`def decrease_key(heap, x, new_key):
    x.key = new_key
    p = x.parent
    if p and x.key < p.key:
        cut(heap, x, p)
        cascading_cut(heap, p)
    if x.key < heap.min.key:
        heap.min = x`,
`fn decrease_key(heap: &mut FibHeap, x: NodeId, new_key: i32) {
    heap.nodes[x].key = new_key;
    if let Some(p) = heap.nodes[x].parent {
        if new_key < heap.nodes[p].key {
            heap.cut(x, p);
            heap.cascading_cut(p);
        }
    }
    if new_key < heap.nodes[heap.min].key {
        heap.min = x;
    }
}`,
`void fib_decrease_key(FibHeap* h, FibNode* x, int new_key) {
    x->key = new_key;
    FibNode* p = x->parent;
    if (p != NULL && x->key < p->key) {
        fib_cut(h, x, p);
        fib_cascading_cut(h, p);
    }
    if (x->key < h->min->key) {
        h->min = x;
    }
}`,
`static void DecreaseKey(FibHeap h, FibNode x, int newKey) {
    x.Key = newKey;
    var p = x.Parent;
    if (p != null && x.Key < p.Key) {
        Cut(h, x, p);
        CascadingCut(h, p);
    }
    if (x.Key < h.Min.Key) {
        h.Min = x;
    }
}`,
`static void decreaseKey(FibHeap h, FibNode x, int newKey) {
    x.key = newKey;
    FibNode p = x.parent;
    if (p != null && x.key < p.key) {
        cut(h, x, p);
        cascadingCut(h, p);
    }
    if (x.key < h.min.key) {
        h.min = x;
    }
}`
  ),

  'pairing-heap': c(
`def meld(a, b):
    if not a: return b
    if not b: return a
    if a.key > b.key:
        a, b = b, a
    b.sibling = a.child
    a.child = b
    return a

def merge_pairs(first):
    if not first or not first.sibling:
        return first
    a, b, rest = first, first.sibling, first.sibling.sibling
    return meld(meld(a, b), merge_pairs(rest))`,
`fn meld(a: Option<Box<PNode>>, b: Option<Box<PNode>>) -> Option<Box<PNode>> {
    match (a, b) {
        (None, x) | (x, None) => x,
        (Some(mut x), Some(mut y)) => {
            if x.key > y.key { std::mem::swap(&mut x, &mut y); }
            y.sibling = x.child.take();
            x.child = Some(y);
            Some(x)
        }
    }
}`,
`PNode* meld(PNode* a, PNode* b) {
    if (!a) return b;
    if (!b) return a;
    if (a->key > b->key) { PNode* t = a; a = b; b = t; }
    b->sibling = a->child;
    a->child = b;
    return a;
}`,
`static PNode? Meld(PNode? a, PNode? b) {
    if (a == null) return b;
    if (b == null) return a;
    if (a.Key > b.Key) (a, b) = (b, a);
    b.Sibling = a.Child;
    a.Child = b;
    return a;
}`,
`static PNode meld(PNode a, PNode b) {
    if (a == null) return b;
    if (b == null) return a;
    if (a.key > b.key) { PNode t = a; a = b; b = t; }
    b.sibling = a.child;
    a.child = b;
    return a;
}`
  ),

  'standard-trie': c(
`class TrieNode:
    def __init__(self):
        self.ch = {}
        self.end = False

def trie_insert(root, word):
    cur = root
    for ch in word:
        cur = cur.ch.setdefault(ch, TrieNode())
    cur.end = True

def trie_starts_with(root, prefix):
    cur = root
    for ch in prefix:
        if ch not in cur.ch: return False
        cur = cur.ch[ch]
    return True`,
`#[derive(Default)]
struct TrieNode { ch: std::collections::HashMap<char, TrieNode>, end: bool }

impl TrieNode {
    fn insert(&mut self, word: &str) {
        let mut cur = self;
        for c in word.chars() { cur = cur.ch.entry(c).or_default(); }
        cur.end = true;
    }
    fn starts_with(&self, prefix: &str) -> bool {
        let mut cur = self;
        for c in prefix.chars() {
            let Some(nxt) = cur.ch.get(&c) else { return false; };
            cur = nxt;
        }
        true
    }
}`,
`void trie_insert(TrieNode* root, const char* word) {
    TrieNode* cur = root;
    for (int i = 0; word[i]; i++) {
        int c = word[i] - 'a';
        if (!cur->ch[c]) cur->ch[c] = calloc(1, sizeof(TrieNode));
        cur = cur->ch[c];
    }
    cur->is_end = 1;
}`,
`class TrieNode { public TrieNode?[] Ch = new TrieNode?[26]; public bool End; }

static void TrieInsert(TrieNode root, string word) {
    var cur = root;
    foreach (char c in word) {
        int i = c - 'a';
        cur.Ch[i] ??= new TrieNode();
        cur = cur.Ch[i]!;
    }
    cur.End = true;
}`,
`class TrieNode { TrieNode[] ch = new TrieNode[26]; boolean end; }

static void trieInsert(TrieNode root, String word) {
    TrieNode cur = root;
    for (char c : word.toCharArray()) {
        int i = c - 'a';
        if (cur.ch[i] == null) cur.ch[i] = new TrieNode();
        cur = cur.ch[i];
    }
    cur.end = true;
}`
  ),

  'compressed-trie': c(
`def common_prefix_len(a, b):
    k = 0
    while k < len(a) and k < len(b) and a[k] == b[k]:
        k += 1
    return k

def radix_split(node, edge, word):
    k = common_prefix_len(edge, word)
    mid = RadixNode()
    mid.edges[edge[k:]] = node.edges.pop(edge)
    mid.edges[word[k:]] = RadixNode(end=True)
    node.edges[edge[:k]] = mid`,
`fn common_prefix_len(a: &str, b: &str) -> usize {
    a.bytes().zip(b.bytes()).take_while(|(x, y)| x == y).count()
}

fn radix_split(parent: &mut RNode, edge: String, word: &str) {
    let k = common_prefix_len(&edge, word);
    let old = parent.edges.remove(&edge).unwrap();
    let mut mid = RNode::default();
    mid.edges.insert(edge[k..].to_string(), old);
    mid.edges.insert(word[k..].to_string(), RNode::leaf());
    parent.edges.insert(edge[..k].to_string(), mid);
}`,
`int common_prefix_len(const char* a, const char* b) {
    int k = 0;
    while (a[k] && b[k] && a[k] == b[k]) {
        k++;
    }
    return k;
}`,
`static int CommonPrefixLen(string a, string b) {
    int k = 0;
    while (k < a.Length && k < b.Length && a[k] == b[k]) {
        k++;
    }
    return k;
}`,
`static int commonPrefixLen(String a, String b) {
    int k = 0;
    while (k < a.length() && k < b.length() && a.charAt(k) == b.charAt(k)) {
        k++;
    }
    return k;
}`
  ),

  'fenwick-tree': c(
`def bit_add(bit, idx, delta):
    n = len(bit) - 1
    while idx <= n:
        bit[idx] += delta
        idx += idx & -idx

def bit_sum(bit, idx):
    total = 0
    while idx > 0:
        total += bit[idx]
        idx -= idx & -idx
    return total`,
`fn bit_add(bit: &mut [i64], mut idx: usize, delta: i64) {
    while idx < bit.len() {
        bit[idx] += delta;
        idx += idx & idx.wrapping_neg();
    }
}
fn bit_sum(bit: &[i64], mut idx: usize) -> i64 {
    let mut total = 0;
    while idx > 0 {
        total += bit[idx];
        idx -= idx & idx.wrapping_neg();
    }
    total
}`,
`void bit_add(int* bit, int n, int idx, int delta) {
    for (; idx <= n; idx += idx & -idx)
        bit[idx] += delta;
}
int bit_sum(const int* bit, int idx) {
    int total = 0;
    for (; idx > 0; idx -= idx & -idx)
        total += bit[idx];
    return total;
}`,
`static void BitAdd(int[] bit, int idx, int delta) {
    for (; idx < bit.Length; idx += idx & -idx)
        bit[idx] += delta;
}
static int BitSum(int[] bit, int idx) {
    int total = 0;
    for (; idx > 0; idx -= idx & -idx)
        total += bit[idx];
    return total;
}`,
`static void bitAdd(int[] bit, int idx, int delta) {
    for (; idx < bit.length; idx += idx & -idx)
        bit[idx] += delta;
}
static int bitSum(int[] bit, int idx) {
    int total = 0;
    for (; idx > 0; idx -= idx & -idx)
        total += bit[idx];
    return total;
}`
  ),

  'segment-tree': c(
`def seg_query(tree, node, l, r, ql, qr):
    if qr < l or r < ql:
        return 0
    if ql <= l and r <= qr:
        return tree[node]
    mid = (l + r) // 2
    left = seg_query(tree, 2 * node, l, mid, ql, qr)
    right = seg_query(tree, 2 * node + 1, mid + 1, r, ql, qr)
    return left + right`,
`fn seg_query(tree: &[i64], node: usize, l: usize, r: usize, ql: usize, qr: usize) -> i64 {
    if qr < l || r < ql { return 0; }
    if ql <= l && r <= qr { return tree[node]; }
    let mid = (l + r) / 2;
    let left = seg_query(tree, 2 * node, l, mid, ql, qr);
    let right = seg_query(tree, 2 * node + 1, mid + 1, r, ql, qr);
    left + right
}`,
`int seg_query(const int* tree, int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return tree[node];
    int mid = (l + r) / 2;
    return seg_query(tree, 2 * node, l, mid, ql, qr)
         + seg_query(tree, 2 * node + 1, mid + 1, r, ql, qr);
}`,
`static int SegQuery(int[] tree, int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return tree[node];
    int mid = (l + r) / 2;
    return SegQuery(tree, 2 * node, l, mid, ql, qr)
         + SegQuery(tree, 2 * node + 1, mid + 1, r, ql, qr);
}`,
`static int segQuery(int[] tree, int node, int l, int r, int ql, int qr) {
    if (qr < l || r < ql) return 0;
    if (ql <= l && r <= qr) return tree[node];
    int mid = (l + r) / 2;
    return segQuery(tree, 2 * node, l, mid, ql, qr)
         + segQuery(tree, 2 * node + 1, mid + 1, r, ql, qr);
}`
  ),

  'segment-tree-lazy': c(
`def push(tree, lazy, node, l, r):
    if lazy[node] == 0:
        return
    tree[node] += lazy[node] * (r - l + 1)
    if l != r:
        lazy[2 * node] += lazy[node]
        lazy[2 * node + 1] += lazy[node]
    lazy[node] = 0`,
`fn push(tree: &mut [i64], lazy: &mut [i64], node: usize, l: usize, r: usize) {
    if lazy[node] == 0 { return; }
    tree[node] += lazy[node] * (r - l + 1) as i64;
    if l != r {
        lazy[2 * node] += lazy[node];
        lazy[2 * node + 1] += lazy[node];
    }
    lazy[node] = 0;
}`,
`void push(int* tree, int* lazy, int node, int l, int r) {
    if (lazy[node] == 0) return;
    tree[node] += lazy[node] * (r - l + 1);
    if (l != r) {
        lazy[2 * node] += lazy[node];
        lazy[2 * node + 1] += lazy[node];
    }
    lazy[node] = 0;
}`,
`static void Push(int[] tree, int[] lazy, int node, int l, int r) {
    if (lazy[node] == 0) return;
    tree[node] += lazy[node] * (r - l + 1);
    if (l != r) {
        lazy[2 * node] += lazy[node];
        lazy[2 * node + 1] += lazy[node];
    }
    lazy[node] = 0;
}`,
`static void push(int[] tree, int[] lazy, int node, int l, int r) {
    if (lazy[node] == 0) return;
    tree[node] += lazy[node] * (r - l + 1);
    if (l != r) {
        lazy[2 * node] += lazy[node];
        lazy[2 * node + 1] += lazy[node];
    }
    lazy[node] = 0;
}`
  ),

  'sparse-table-rmq': c(
`import math

def build_sparse_table(arr):
    n = len(arr)
    k = n.bit_length()
    st = [arr[:]]
    for j in range(1, k):
        span = 1 << (j - 1)
        prev = st[j - 1]
        st.append([min(prev[i], prev[i + span]) for i in range(n - (1 << j) + 1)])
    return st

def query_rmq(st, l, r):
    j = (r - l + 1).bit_length() - 1
    return min(st[j][l], st[j][r - (1 << j) + 1])`,
`fn query_rmq(st: &[Vec<i32>], l: usize, r: usize) -> i32 {
    let len = r - l + 1;
    let j = (usize::BITS - 1 - len.leading_zeros()) as usize;
    st[j][l].min(st[j][r + 1 - (1 << j)])
}`,
`int query_rmq(int st[20][100005], int l, int r) {
    int len = r - l + 1;
    int j = 31 - __builtin_clz(len);
    int a = st[j][l];
    int b = st[j][r - (1 << j) + 1];
    return a < b ? a : b;
}`,
`static int QueryRmq(int[,] st, int l, int r) {
    int j = (int)Math.Log2(r - l + 1);
    return Math.Min(st[j, l], st[j, r - (1 << j) + 1]);
}`,
`static int queryRmq(int[][] st, int l, int r) {
    int j = 31 - Integer.numberOfLeadingZeros(r - l + 1);
    return Math.min(st[j][l], st[j][r - (1 << j) + 1]);
}`
  ),

  'disjoint-set-union': c(
`class DSU:
    def __init__(self, n):
        self.p = list(range(n))
        self.r = [0] * n

    def find(self, x):
        if self.p[x] != x:
            self.p[x] = self.find(self.p[x])
        return self.p[x]

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb: return False
        if self.r[ra] < self.r[rb]: ra, rb = rb, ra
        self.p[rb] = ra
        if self.r[ra] == self.r[rb]: self.r[ra] += 1
        return True`,
`struct DSU { p: Vec<usize>, r: Vec<u8> }

impl DSU {
    fn find(&mut self, x: usize) -> usize {
        if self.p[x] != x { self.p[x] = self.find(self.p[x]); }
        self.p[x]
    }
    fn union(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb { return false; }
        if self.r[ra] < self.r[rb] { std::mem::swap(&mut ra, &mut rb); }
        self.p[rb] = ra;
        if self.r[ra] == self.r[rb] { self.r[ra] += 1; }
        true
    }
}`,
`int find(int* p, int x) {
    return p[x] == x ? x : (p[x] = find(p, p[x]));
}
int unite(int* p, int* r, int a, int b) {
    a = find(p, a); b = find(p, b);
    if (a == b) return 0;
    if (r[a] < r[b]) { int t = a; a = b; b = t; }
    p[b] = a;
    if (r[a] == r[b]) r[a]++;
    return 1;
}`,
`class DSU {
    int[] p, r;
    public DSU(int n) { p = Enumerable.Range(0, n).ToArray(); r = new int[n]; }
    public int Find(int x) => p[x] == x ? x : (p[x] = Find(p[x]));
    public bool Union(int a, int b) {
        a = Find(a); b = Find(b);
        if (a == b) return false;
        if (r[a] < r[b]) (a, b) = (b, a);
        p[b] = a;
        if (r[a] == r[b]) r[a]++;
        return true;
    }
}`,
`class DSU {
    int[] p, r;
    DSU(int n) { p = new int[n]; r = new int[n]; for (int i = 0; i < n; i++) p[i] = i; }
    int find(int x) { return p[x] == x ? x : (p[x] = find(p[x])); }
    boolean union(int a, int b) {
        a = find(a); b = find(b);
        if (a == b) return false;
        if (r[a] < r[b]) { int t = a; a = b; b = t; }
        p[b] = a;
        if (r[a] == r[b]) r[a]++;
        return true;
    }
}`
  ),

  'mos-algorithm': c(
`import math

def mos_queries(arr, queries):
    block = max(1, int(math.sqrt(len(arr))))
    order = sorted(range(len(queries)), key=lambda i: (queries[i][0] // block, queries[i][1]))
    l, r, cur_sum, ans = 0, -1, 0, [0] * len(queries)
    for qi in order:
        ql, qr = queries[qi]
        while r < qr: r += 1; cur_sum += arr[r]
        while r > qr: cur_sum -= arr[r]; r -= 1
        while l < ql: cur_sum -= arr[l]; l += 1
        while l > ql: l -= 1; cur_sum += arr[l]
        ans[qi] = cur_sum
    return ans`,
`fn mos_queries(arr: &[i64], queries: &[(usize, usize)]) -> Vec<i64> {
    let block = (arr.len() as f64).sqrt().max(1.0) as usize;
    let mut order: Vec<usize> = (0..queries.len()).collect();
    order.sort_by_key(|&i| (queries[i].0 / block, queries[i].1));
    let (mut l, mut r, mut sum) = (0usize, 0usize, 0i64);
    let mut ans = vec![0; queries.len()];
    for qi in order {
        let (ql, qr) = queries[qi];
        while r <= qr { sum += arr[r]; r += 1; }
        while r > qr + 1 { r -= 1; sum -= arr[r]; }
        while l < ql { sum -= arr[l]; l += 1; }
        while l > ql { l -= 1; sum += arr[l]; }
        ans[qi] = sum;
    }
    ans
}`,
`void mos_step(const int* arr, int* l, int* r, int ql, int qr, int* sum) {
    while (*r < qr) *sum += arr[++(*r)];
    while (*r > qr) *sum -= arr[(*r)--];
    while (*l < ql) *sum -= arr[(*l)++];
    while (*l > ql) *sum += arr[--(*l)];
}`,
`static int[] MosQueries(int[] arr, (int l, int r)[] q) {
    int block = Math.Max(1, (int)Math.Sqrt(arr.Length));
    var order = Enumerable.Range(0, q.Length).OrderBy(i => (q[i].l / block, q[i].r)).ToArray();
    int l = 0, r = -1, sum = 0; int[] ans = new int[q.Length];
    foreach (int qi in order) {
        var (ql, qr) = q[qi];
        while (r < qr) sum += arr[++r];
        while (r > qr) sum -= arr[r--];
        while (l < ql) sum -= arr[l++];
        while (l > ql) sum += arr[--l];
        ans[qi] = sum;
    }
    return ans;
}`,
`static int[] mosQueries(int[] arr, int[][] q) {
    int block = Math.max(1, (int)Math.sqrt(arr.length));
    Integer[] ord = new Integer[q.length];
    for (int i = 0; i < q.length; i++) ord[i] = i;
    Arrays.sort(ord, (a, b) -> q[a][0]/block != q[b][0]/block ? q[a][0]/block - q[b][0]/block : q[a][1] - q[b][1]);
    int l = 0, r = -1, sum = 0; int[] ans = new int[q.length];
    for (int qi : ord) {
        while (r < q[qi][1]) sum += arr[++r];
        while (r > q[qi][1]) sum -= arr[r--];
        while (l < q[qi][0]) sum -= arr[l++];
        while (l > q[qi][0]) sum += arr[--l];
        ans[qi] = sum;
    }
    return ans;
}`
  ),

  'heavy-light-decomposition': c(
`def hld_path_query(u, v, head, depth, parent, pos, seg):
    res = 0
    while head[u] != head[v]:
        if depth[head[u]] < depth[head[v]]:
            u, v = v, u
        res += seg.query(pos[head[u]], pos[u])
        u = parent[head[u]]
    if depth[u] > depth[v]:
        u, v = v, u
    res += seg.query(pos[u], pos[v])
    return res`,
`fn hld_query(mut u: usize, mut v: usize, head: &[usize], depth: &[usize], par: &[usize], pos: &[usize], seg: &Seg) -> i64 {
    let mut res = 0;
    while head[u] != head[v] {
        if depth[head[u]] < depth[head[v]] { std::mem::swap(&mut u, &mut v); }
        res += seg.query(pos[head[u]], pos[u]);
        u = par[head[u]];
    }
    if depth[u] > depth[v] { std::mem::swap(&mut u, &mut v); }
    res + seg.query(pos[u], pos[v])
}`,
`int hld_query(int u, int v, int* head, int* depth, int* par, int* pos) {
    int res = 0;
    while (head[u] != head[v]) {
        if (depth[head[u]] < depth[head[v]]) { int t = u; u = v; v = t; }
        res += seg_query(pos[head[u]], pos[u]);
        u = par[head[u]];
    }
    if (depth[u] > depth[v]) { int t = u; u = v; v = t; }
    return res + seg_query(pos[u], pos[v]);
}`,
`static int HldQuery(int u, int v, int[] head, int[] depth, int[] par, int[] pos) {
    int res = 0;
    while (head[u] != head[v]) {
        if (depth[head[u]] < depth[head[v]]) (u, v) = (v, u);
        res += SegQuery(pos[head[u]], pos[u]);
        u = par[head[u]];
    }
    if (depth[u] > depth[v]) (u, v) = (v, u);
    return res + SegQuery(pos[u], pos[v]);
}`,
`static int hldQuery(int u, int v, int[] head, int[] depth, int[] par, int[] pos) {
    int res = 0;
    while (head[u] != head[v]) {
        if (depth[head[u]] < depth[head[v]]) { int t = u; u = v; v = t; }
        res += segQuery(pos[head[u]], pos[u]);
        u = par[head[u]];
    }
    if (depth[u] > depth[v]) { int t = u; u = v; v = t; }
    return res + segQuery(pos[u], pos[v]);
}`
  ),
};
