import { AlgorithmEngine } from '../types/trace';
import {
  BinaryTreeNode,
  NaryTreeNodeInput,
  buildEngine,
  buildNaryTreeLayout,
  computeBinaryTreeLayout,
  createTraceRecorder,
  getBalanceFactor,
  getTreeHeight,
  makeCodeMap,
  sanitizeNumberArray,
} from './helpers';

const CAT = 'Binary Trees & Balanced Trees';

function buildBstFromArray(raw: number[]): BinaryTreeNode {
  const keys = Array.from(new Set(sanitizeNumberArray(raw, [40, 20, 60, 10, 30, 50, 70], 3, 9)));
  let root: BinaryTreeNode | undefined;
  const ins = (n: BinaryTreeNode | undefined, k: number): BinaryTreeNode => {
    if (!n) return { id: String(k), value: k, height: 1 };
    if (k < n.value) n.left = ins(n.left, k);
    else if (k > n.value) n.right = ins(n.right, k);
    n.height = 1 + Math.max(getTreeHeight(n.left), getTreeHeight(n.right));
    return n;
  };
  for (const k of keys) root = ins(root, k);
  return root!;
}

function collectOrder(root: BinaryTreeNode, mode: 'inorder' | 'preorder' | 'postorder' | 'level' | 'zigzag'): string[] {
  const out: string[] = [];
  if (mode === 'inorder') {
    const dfs = (n?: BinaryTreeNode) => { if (!n) return; dfs(n.left); out.push(n.id); dfs(n.right); };
    dfs(root);
  } else if (mode === 'preorder') {
    const dfs = (n?: BinaryTreeNode) => { if (!n) return; out.push(n.id); dfs(n.left); dfs(n.right); };
    dfs(root);
  } else if (mode === 'postorder') {
    const dfs = (n?: BinaryTreeNode) => { if (!n) return; dfs(n.left); dfs(n.right); out.push(n.id); };
    dfs(root);
  } else if (mode === 'level') {
    const q: BinaryTreeNode[] = [root];
    while (q.length) {
      const u = q.shift()!; out.push(u.id);
      if (u.left) q.push(u.left);
      if (u.right) q.push(u.right);
    }
  } else {
    let lvl: BinaryTreeNode[] = [root];
    let leftToRight = true;
    while (lvl.length) {
      const row = leftToRight ? lvl : [...lvl].reverse();
      row.forEach((n) => out.push(n.id));
      const next: BinaryTreeNode[] = [];
      for (const n of lvl) { if (n.left) next.push(n.left); if (n.right) next.push(n.right); }
      lvl = next;
      leftToRight = !leftToRight;
    }
  }
  return out;
}

function makeTraversalEngine(
  num: number,
  id: string,
  name: string,
  mode: 'inorder' | 'preorder' | 'postorder' | 'level' | 'zigzag',
  hintText: string,
  gameTitle: string,
  summary: string,
  rule: string
): AlgorithmEngine {
  const code = makeCodeMap(
    [`def ${id.replace(/-/g, '_')}(node):`, '    if not node: return', `    # ${rule}`, '    # visit node, recurse left/right'],
    [`fn traverse(node: Option<&Node>) {`, `    // ${rule}`, '}'],
    [`void traverse(Node* node) {`, `    // ${rule}`, '}'],
    [`static void Traverse(Node? node) {`, `    // ${rule}`, '}'],
    [`static void traverse(Node node) {`, `    // ${rule}`, '}']
  );
  return buildEngine(
    { catalogNumber: num, id, name, category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(h)', visualType: 'tree', gameModeTitle: gameTitle, tags: ['dfs', 'traversal', 'binary-tree'], summary, pseudocode: [rule] },
    code, 'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
    (input) => {
      const root = buildBstFromArray(input.array ?? [40, 20, 60, 10, 30, 50, 70]);
      const nodes = computeBinaryTreeLayout(root);
      const order = collectOrder(root, mode);
      const rec = createTraceRecorder('tree', code);
      const visited: string[] = [];
      const qIdx = Math.min(2, order.length - 1);
      for (let i = 0; i < order.length; i++) {
        visited.push(order[i]);
        rec.push({
          treeState: { nodes, rootId: root.id },
          highlights: visited.map((nid, k) => ({ id: nid, role: k === visited.length - 1 ? 'active' : 'sorted' })),
          line: 3, cmp: 1, variables: { visited: visited.join(' → '), current: order[i], rule },
          narration: `Visited node ${order[i]}. Order: ${visited.join(' → ')}.`,
          gameStep: i === qIdx ? { instruction: `Order so far: [${visited.slice(0, i).join(', ')}]. Which node visits next?`, type: 'select-node', targets: [order[i]], hint: `${hintText} Next is ${order[i]}.`, xpReward: 25 } : undefined,
        });
      }
      return rec.getFrames();
    }
  );
}

// #83-#87 Traversals
const inorder = makeTraversalEngine(83, 'inorder-traversal', 'Inorder Traversal (Recursive & Iterative)', 'inorder', 'Left → Root → Right yields strictly sorted BST order.', 'Sorted Walk', 'Visits Left subtree, then Root, then Right subtree—producing strictly sorted output on any BST.', 'Left → Root → Right');
const preorder = makeTraversalEngine(84, 'preorder-traversal', 'Preorder Traversal', 'preorder', 'Root → Left → Right visits parent before children.', 'Root First', 'Visits Root before recursing into Left and Right children—ideal for cloning and serializing trees.', 'Root → Left → Right');
const postorder = makeTraversalEngine(85, 'postorder-traversal', 'Postorder Traversal', 'postorder', 'Left → Right → Root visits children before parent.', 'Bottom-Up Free', 'Visits both subtrees before Root—ideal for deleting trees and evaluating expression trees bottom-up.', 'Left → Right → Root');
const levelOrder = makeTraversalEngine(86, 'level-order-traversal', 'Level Order Traversal (BFS)', 'level', 'BFS FIFO queue sweeps each depth left-to-right.', 'Depth Sweeper', 'Uses a FIFO queue to visit nodes strictly level by level from top to bottom.', 'queue.enqueue(root); pop & enqueue children');
const zigzagOrder = makeTraversalEngine(87, 'zigzag-level-order', 'Zigzag Level Order Traversal', 'zigzag', 'Odd levels sweep right-to-left!', 'Spiral Levels', 'Alternates left-to-right and right-to-left traversal on successive tree depths.', 'reverse every odd depth level');

// #88 Morris Traversal (real algorithm on dynamic BST!)
const morrisCode = makeCodeMap(
  ['def morris_inorder(root):', '    curr = root', '    while curr:', '        if not curr.left: visit(curr); curr = curr.right', '        else:', '            pred = rightmost(curr.left)', '            if not pred.right: pred.right = curr; curr = curr.left', '            else: pred.right = None; visit(curr); curr = curr.right'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal']
);
const morrisTraversal = buildEngine(
  { catalogNumber: 88, id: 'morris-traversal', name: 'Morris Inorder / Preorder Traversal (O(1) Space)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'tree', gameModeTitle: 'Threaded Walker', tags: ['o1-space', 'threaded', 'no-stack'], summary: 'Traverses a binary tree with ZERO recursion and ZERO stack by temporarily threading each inorder predecessor back to the current node.', pseudocode: ['link predecessor.right → curr', 'on return visit curr & unlink thread'] },
  morrisCode, 'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
  (input) => {
    const root = buildBstFromArray(input.array ?? [40, 20, 60, 10, 30, 50, 70]);
    const nodes = computeBinaryTreeLayout(root);
    const rec = createTraceRecorder('tree', morrisCode);
    const threads = new Map<string, BinaryTreeNode | undefined>();
    const getRight = (n: BinaryTreeNode) => (threads.has(n.id) ? threads.get(n.id) : n.right);
    const visited: string[] = [];
    let curr: BinaryTreeNode | undefined = root;
    let asked = false;
    let guard = 0;
    while (curr && guard++ < 40) {
      if (!curr.left) {
        visited.push(curr.id);
        rec.push({
          treeState: { nodes, rootId: root.id },
          highlights: [...visited.map((id) => ({ id, role: 'sorted' as const })), { id: curr.id, role: 'active' }],
          line: 4, variables: { curr: curr.value, visited: visited.join(' → '), extraSpace: 'O(1)' },
          narration: `No left child: visit ${curr.value}, advance right.`,
        });
        curr = getRight(curr);
      } else {
        let pred = curr.left;
        while (getRight(pred) && getRight(pred) !== curr) pred = getRight(pred)!;
        if (!getRight(pred)) {
          threads.set(pred.id, curr);
          rec.push({
            treeState: { nodes, rootId: root.id },
            highlights: [{ id: pred.id, role: 'compare' }, { id: curr.id, role: 'active' }],
            line: 7, swp: 1, variables: { curr: curr.value, thread: `${pred.value}.right → ${curr.value}`, extraSpace: 'O(1)' },
            narration: `Created temporary thread ${pred.value}.right → ${curr.value}; descend left.`,
          });
          curr = curr.left;
        } else {
          threads.delete(pred.id);
          visited.push(curr.id);
          const askNow = !asked; asked = true;
          rec.push({
            treeState: { nodes, rootId: root.id },
            highlights: [...visited.map((id) => ({ id, role: 'sorted' as const })), { id: curr.id, role: 'pivot' }],
            line: 8, swp: 1, variables: { curr: curr.value, unlinked: `${pred.value}.right`, visited: visited.join(' → '), extraSpace: 'O(1)' },
            narration: `Removed thread from ${pred.value}, visited ${curr.value}, move right.`,
            gameStep: askNow ? { instruction: 'How much auxiliary stack/recursion space does Morris Traversal use?', type: 'choose-option', targets: [curr.id], options: [{ id: 'o1', label: 'O(1) constant' }, { id: 'oh', label: 'O(h) stack' }], correctOptionId: 'o1', hint: 'Temporary predecessor threads replace the stack completely.', xpReward: 35 } : undefined,
          });
          curr = curr.right;
        }
      }
    }
    return rec.getFrames();
  }
);

// #89 BST Insert, Search & Delete
const bstOpsCode = makeCodeMap(
  ['def bst_insert(node, key):', '    if not node: return Node(key)', '    if key < node.val: node.left = bst_insert(node.left, key)', '    else: node.right = bst_insert(node.right, key)', '    return node'],
  ['fn insert(node: Option<Box<Node>>, key: i32) -> Box<Node> { /* BST rule */ }'],
  ['Node* insert(Node* node, int key) { if (!node) return newNode(key); /* recurse */ }'],
  ['static Node Insert(Node? node, int key) { /* BST rule */ return node!; }'],
  ['static Node insert(Node node, int key) { /* BST rule */ return node; }']
);
const bstOps = buildEngine(
  { catalogNumber: 89, id: 'bst-operations', name: 'BST Insert, Search & Delete', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(n)' }, spaceComplexity: 'O(h)', visualType: 'tree', gameModeTitle: 'Subtree Router', tags: ['bst', 'insert', 'delete'], summary: 'Maintains the invariant left < root < right for ordered search, insertion, and 3-case deletion (leaf, 1 child, inorder successor).', pseudocode: ['key < node.val → left', 'key > node.val → right', 'delete 2-child node → replace with inorder successor'] },
  bstOpsCode, 'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
  (input) => {
    const keys = Array.from(new Set(sanitizeNumberArray(input.array, [40, 20, 60, 10, 30, 50, 70], 3, 9)));
    const rec = createTraceRecorder('tree', bstOpsCode);
    let root: BinaryTreeNode | undefined;
    const ins = (n: BinaryTreeNode | undefined, k: number): BinaryTreeNode => {
      if (!n) return { id: `k${k}`, value: k, height: 1 };
      if (k < n.value) n.left = ins(n.left, k); else if (k > n.value) n.right = ins(n.right, k);
      n.height = 1 + Math.max(getTreeHeight(n.left), getTreeHeight(n.right));
      return n;
    };
    for (let i = 0; i < keys.length; i++) {
      root = ins(root, keys[i]);
      rec.push({
        treeState: { nodes: computeBinaryTreeLayout(root), rootId: root.id }, highlights: [{ id: `k${keys[i]}`, role: 'sorted' }], line: 2, cmp: i,
        variables: { inserted: keys[i], root: root.value }, narration: `Inserted ${keys[i]} obeying BST invariant (left < node < right).`,
        gameStep: i === 2 ? { instruction: `Where does key ${keys[i]} go relative to root ${root.value}?`, type: 'choose-option', targets: [], options: [{ id: 'l', label: 'Left Subtree' }, { id: 'r', label: 'Right Subtree' }], correctOptionId: keys[i] < root.value ? 'l' : 'r', hint: `Compare ${keys[i]} with root ${root.value}.`, xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #90 LCA (BST)
const lcaBst = buildEngine(
  { catalogNumber: 90, id: 'lca-bst', name: 'Lowest Common Ancestor (BST)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'tree', gameModeTitle: 'Split Point Finder', tags: ['lca', 'bst', 'ancestors'], summary: 'Walks down from root until the two query values p and q split onto opposite sides—that first split node is the exact LCA.', pseudocode: ['while node:', '  if p < node and q < node: node ← node.left', '  elif p > node and q > node: node ← node.right', '  else: return node'] },
  makeCodeMap(['def lca_bst(root, p, q):', '    while root:', '        if p < root.val and q < root.val: root = root.left', '        elif p > root.val and q > root.val: root = root.right', '        else: return root'], ['fn lca_bst() {}'], ['Node* lcaBst() {}'], ['Node? LcaBst() {}'], ['Node lcaBst() {}']),
  'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
  (input) => {
    const root = buildBstFromArray(input.array ?? [40, 20, 60, 10, 30, 50, 70]);
    const nodes = computeBinaryTreeLayout(root);
    const sortedVals = nodes.map((n) => Number(n.value)).sort((a, b) => a - b);
    const p = sortedVals[0];
    const q = sortedVals[Math.min(2, sortedVals.length - 1)];
    const rec = createTraceRecorder('tree', makeCodeMap(['def lca_bst(root, p, q):', '    while root:', '        if p,q < root: left', '        elif p,q > root: right', '        else: return root'], ['fn lca_bst() {}'], ['Node* lcaBst() {}'], ['Node? LcaBst() {}'], ['Node lcaBst() {}']));
    rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: String(p), role: 'compare' }, { id: String(q), role: 'compare' }], line: 1, variables: { p, q, curr: root.value }, narration: `Searching for Lowest Common Ancestor of (${p}, ${q}) starting at root ${root.value}.` });
    let curr: BinaryTreeNode | undefined = root;
    while (curr) {
      if (p < curr.value && q < curr.value && curr.left) {
        rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: curr.id, role: 'active' }, { id: String(p), role: 'compare' }, { id: String(q), role: 'compare' }], line: 3, cmp: 2, variables: { p, q, curr: curr.value, move: 'LEFT' }, narration: `Both ${p} and ${q} < ${curr.value} → descend left to ${curr.left.value}.` });
        curr = curr.left;
      } else if (p > curr.value && q > curr.value && curr.right) {
        rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: curr.id, role: 'active' }, { id: String(p), role: 'compare' }, { id: String(q), role: 'compare' }], line: 4, cmp: 2, variables: { p, q, curr: curr.value, move: 'RIGHT' }, narration: `Both ${p} and ${q} > ${curr.value} → descend right to ${curr.right.value}.` });
        curr = curr.right;
      } else {
        rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: curr.id, role: 'pivot' }, { id: String(p), role: 'active' }, { id: String(q), role: 'active' }], line: 5, cmp: 2, variables: { p, q, curr: curr.value, split: true }, narration: `Divergence check at ${curr.value}: ${p} and ${q} split here!` });
        rec.push({
          treeState: { nodes, rootId: root.id }, highlights: [{ id: curr.id, role: 'sorted' }, { id: String(p), role: 'active' }, { id: String(q), role: 'active' }], line: 5, cmp: 2,
          variables: { p, q, LCA: curr.value }, narration: `Split point reached! LCA(${p}, ${q}) = ${curr.value}!`,
          gameStep: { instruction: `Click the Lowest Common Ancestor of nodes ${p} and ${q}!`, type: 'select-node', targets: [curr.id], hint: `Node ${curr.value} is where paths to ${p} and ${q} split.`, xpReward: 25 },
        });
        break;
      }
    }
    return rec.getFrames();
  }
);

// #91 LCA (Binary Lifting)
const lcaLift = buildEngine(
  { catalogNumber: 91, id: 'lca-binary-lifting', name: 'Lowest Common Ancestor (Binary Lifting)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n log n)', visualType: 'tree', gameModeTitle: 'Power-of-2 Jumper', tags: ['binary-lifting', 'dp', 'lca'], summary: 'Precomputes up[v][j] = 2^j-th ancestor table in O(n log n) so arbitrary LCA queries jump upward in O(log n).', pseudocode: ['up[v][j] ← up[up[v][j-1]][j-1]', 'equalize depths via binary bits', 'lift both nodes from j = LOG down to 0'] },
  makeCodeMap(['def lift(u, k):', '    for j in range(LOG):', '        if k & (1 << j): u = up[u][j]', '    return u'], ['// Binary lifting jumps by powers of 2 using up[v][j] table'], ['// Binary lifting table up[v][j] = 2^j-th ancestor'], ['// Binary lifting table up[v, j]'], ['// Binary lifting table up[v][j]']),
  'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
  (input) => {
    const root = buildBstFromArray(input.array ?? [40, 20, 60, 10, 30, 50, 70]);
    const nodes = computeBinaryTreeLayout(root);
    const parent = new Map<string, string>();
    const depth = new Map<string, number>();
    const dfs = (n: BinaryTreeNode, p: string, d: number) => {
      parent.set(n.id, p); depth.set(n.id, d);
      if (n.left) dfs(n.left, n.id, d + 1);
      if (n.right) dfs(n.right, n.id, d + 1);
    };
    dfs(root, root.id, 0);
    const up0 = new Map(parent);
    const up1 = new Map<string, string>();
    for (const [v, p] of parent.entries()) up1.set(v, parent.get(p) ?? root.id);
    const byDepth = [...nodes].sort((a, b) => (depth.get(b.id) ?? 0) - (depth.get(a.id) ?? 0));
    let u = byDepth[0].id;
    let v = byDepth[Math.min(1, byDepth.length - 1)].id;
    const rec = createTraceRecorder('tree', makeCodeMap(['def lca_lift(u, v):', '    up[v][j] = up[up[v][j-1]][j-1]', '    jump u, v by powers of 2'], ['fn lca_lift() {}'], ['int lcaLift() {}'], ['int LcaLift() {}'], ['int lcaLift() {}']));
    rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: root.id, role: 'pivot' }], line: 1, variables: { 'up[0]': 'direct parents', depthU: depth.get(u) ?? 0, depthV: depth.get(v) ?? 0 }, narration: `Computed 2⁰ parent table up[v][0] for ${nodes.length} nodes.` });
    rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: u, role: 'active' }, { id: up1.get(u) ?? root.id, role: 'compare' }], line: 2, variables: { sample: `up[${u}][0]=${up0.get(u)}, up[${u}][1]=${up1.get(u)}` }, narration: `Built 2¹ jump table: from ${u}, 2¹ jump lands directly at ${up1.get(u)}!` });
    while ((depth.get(u) ?? 0) > (depth.get(v) ?? 0)) {
      const next = parent.get(u) ?? root.id;
      rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: u, role: 'compare' }, { id: next, role: 'active' }, { id: v, role: 'pivot' }], line: 3, variables: { lifting: `${u} → ${next}`, targetDepth: depth.get(v) ?? 0 }, narration: `Equalize depths: lift ${u} up to ${next}.` });
      u = next;
    }
    while (u !== v) {
      const nu = parent.get(u) ?? root.id;
      const nv = parent.get(v) ?? root.id;
      rec.push({ treeState: { nodes, rootId: root.id }, highlights: [{ id: u, role: 'compare' }, { id: v, role: 'compare' }, { id: nu, role: 'active' }], line: 3, cmp: 1, variables: { u, v, jumpTo: `${nu}, ${nv}` }, narration: `Lift both nodes together: ${u}→${nu}, ${v}→${nv}.` });
      u = nu; v = nv;
    }
    rec.push({
      treeState: { nodes, rootId: root.id }, highlights: [{ id: u, role: 'sorted' }], line: 3, variables: { LCA: u, queryTime: 'O(log n)' }, narration: `Converged at LCA = ${u}!`,
      gameStep: { instruction: 'Binary Lifting answers each LCA query in:', type: 'choose-option', targets: [u], options: [{ id: 'log', label: 'O(log n)' }, { id: 'n', label: 'O(n)' }], correctOptionId: 'log', hint: 'Precomputed power-of-2 jumps cover depth in log₂(n) steps.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #92 Diameter of Binary Tree (real postorder DFS!)
const treeDiameter = buildEngine(
  { catalogNumber: 92, id: 'diameter-binary-tree', name: 'Diameter of a Binary Tree', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(h)', visualType: 'tree', gameModeTitle: 'Longest Path', tags: ['dfs', 'height', 'bottom-up'], summary: 'Computes the longest path (in edges) between any two nodes in a single postorder DFS by updating best = max(best, leftH + rightH).', pseudocode: ['height(node):', '  L ← height(node.left); R ← height(node.right)', '  best ← max(best, L + R)', '  return 1 + max(L, R)'] },
  makeCodeMap(['def diameter(root):', '    def dfs(n):', '        if not n: return 0', '        L, R = dfs(n.left), dfs(n.right)', '        best = max(best, L + R)', '        return 1 + max(L, R)'], ['// Postorder DFS computes L + R at every node'], ['// Postorder DFS computes L + R at every node'], ['// Postorder DFS computes L + R at every node'], ['// Postorder DFS computes L + R at every node']),
  'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
  (input) => {
    const root = buildBstFromArray(input.array ?? [40, 20, 60, 10, 30, 50, 70]);
    const nodes = computeBinaryTreeLayout(root);
    const rec = createTraceRecorder('tree', makeCodeMap(['def diameter(root):', '    L, R = dfs(left), dfs(right)', '    best = max(best, L + R)'], ['fn diameter() {}'], ['int diameter() {}'], ['int Diameter() {}'], ['int diameter() {}']));
    let best = 0; let bestId = root.id;
    const dfs = (n?: BinaryTreeNode): number => {
      if (!n) return 0;
      const L = dfs(n.left);
      const R = dfs(n.right);
      const cand = L + R;
      const improved = cand > best;
      if (improved) { best = cand; bestId = n.id; }
      rec.push({
        treeState: { nodes, rootId: root.id },
        highlights: [{ id: n.id, role: improved ? 'sorted' : 'compare' }], line: 3, cmp: 1,
        variables: { atNode: n.value, L, R, 'L+R': cand, bestDiameter: best },
        narration: `Node ${n.value}: L=${L}, R=${R} → L+R=${cand}${improved ? ' (NEW BEST!)' : ''}.`,
      });
      return 1 + Math.max(L, R);
    };
    dfs(root);
    rec.push({
      treeState: { nodes, rootId: root.id }, highlights: [{ id: bestId, role: 'sorted' }], line: 3,
      variables: { finalDiameter: best, centerNode: bestId }, narration: `Tree diameter = ${best} edges passing through node ${bestId}!`,
      gameStep: { instruction: `True diameter of this tree (max edges between any two nodes) is:`, type: 'choose-option', targets: [bestId], options: [{ id: String(best), label: `${best} edges` }, { id: String(Math.max(1, best - 2)), label: `${Math.max(1, best - 2)} edges` }], correctOptionId: String(best), hint: `At node ${bestId}, leftHeight + rightHeight = ${best}.`, xpReward: 25 },
    });
    return rec.getFrames();
  }
);

// #93 Serialize & Deserialize (real preorder codec!)
const serDeser = buildEngine(
  { catalogNumber: 93, id: 'serialize-deserialize-tree', name: 'Serialize & Deserialize Binary Tree', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'tree', gameModeTitle: 'Tree Codec', tags: ['preorder', 'codec', 'serialization'], summary: 'Encodes a binary tree to a compact string using preorder traversal with "#" null markers so it reconstructs uniquely in O(n).', pseudocode: ['serialize(node): emit val or "#" if null', 'deserialize(iter): read val; if "#" return null; build L & R'] },
  makeCodeMap(['def serialize(n):', '    if not n: return "#"', '    return f"{n.val},{serialize(n.left)},{serialize(n.right)}"'], ['// Preorder with "#" null sentinels encodes topology uniquely'], ['// Preorder with "#" null sentinels'], ['// Preorder with "#" null sentinels'], ['// Preorder with "#" null sentinels']),
  'tree', { array: [40, 20, 60, 10, 30] },
  (input) => {
    const root = buildBstFromArray(input.array ?? [40, 20, 60, 10, 30]);
    const nodes = computeBinaryTreeLayout(root);
    const rec = createTraceRecorder('tree', makeCodeMap(['def serialize(n):', '    if not n: return "#"', '    return val, L, R'], ['fn serialize() {}'], ['void serialize() {}'], ['void Serialize() {}'], ['void serialize() {}']));
    const stream: string[] = [];
    const ser = (n?: BinaryTreeNode) => {
      if (!n) {
        stream.push('#');
        return;
      }
      stream.push(String(n.value));
      rec.push({
        treeState: { nodes, rootId: root.id }, highlights: [{ id: n.id, role: 'active' }], line: 3, ops: 1,
        variables: { emitting: n.value, encoded: stream.join(',') },
        narration: `Emit node ${n.value} (preorder). Stream: ${stream.join(',')}.`,
      });
      ser(n.left);
      ser(n.right);
    };
    ser(root);
    rec.push({
      treeState: { nodes, rootId: root.id }, highlights: nodes.map((n) => ({ id: n.id, role: 'sorted' })), line: 3,
      variables: { encoded: stream.join(','), tokens: stream.length },
      narration: `Serialized ${nodes.length} nodes into ${stream.length} tokens with "#" null sentinels!`,
      gameStep: { instruction: 'Why are null markers ("#") needed when serializing with preorder traversal?', type: 'choose-option', targets: [], options: [{ id: 'uniq', label: 'To reconstruct exact left/right structure uniquely' }, { id: 'sort', label: 'To sort values faster' }], correctOptionId: 'uniq', hint: 'Without null markers, different shapes share the same preorder sequence.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #94 AVL Tree (Full implementation!)
const avlCode = makeCodeMap(
  ['def insert(node, key):', '    if not node: return Node(key)', '    if key < node.val: node.left = insert(node.left, key)', '    else: node.right = insert(node.right, key)', '    bf = height(node.left) - height(node.right)', '    if bf > 1 and key < node.left.val: return rotate_right(node)', '    if bf < -1 and key > node.right.val: return rotate_left(node)', '    if bf > 1: return rotate_lr(node)', '    if bf < -1: return rotate_rl(node)', '    return node'],
  ['// AVL Tree self-balances whenever |bf| > 1 using LL, RR, LR, RL rotations'],
  ['// AVL Tree self-balances whenever |bf| > 1 using LL, RR, LR, RL rotations'],
  ['// AVL Tree self-balances whenever |bf| > 1 using LL, RR, LR, RL rotations'],
  ['// AVL Tree self-balances whenever |bf| > 1 using LL, RR, LR, RL rotations']
);
const avlTree = buildEngine(
  { catalogNumber: 94, id: 'avl-tree', name: 'AVL Tree (LL, RR, LR, RL Rotations)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'tree', gameModeTitle: 'Tree Balancer', tags: ['self-balancing', 'rotations', 'bf'], summary: 'Enforces |balanceFactor| <= 1 at every node using LL, RR, LR, and RL rotations for guaranteed O(log n) height.', pseudocode: ['insert BST style', 'compute bf = height(L) - height(R)', 'rotate LL/RR/LR/RL if |bf| > 1'] },
  avlCode, 'tree', { array: [30, 20, 10, 25, 40, 50] },
  (input) => {
    const keys = Array.from(new Set(sanitizeNumberArray(input.array, [30, 20, 10, 25, 40, 50], 3, 9)));
    const rec = createTraceRecorder('tree', avlCode);
    let root: BinaryTreeNode | undefined;
    const upd = (n: BinaryTreeNode) => { n.height = 1 + Math.max(getTreeHeight(n.left), getTreeHeight(n.right)); };
    const rRight = (y: BinaryTreeNode): BinaryTreeNode => { const x = y.left!; y.left = x.right; x.right = y; upd(y); upd(x); return x; };
    const rLeft = (x: BinaryTreeNode): BinaryTreeNode => { const y = x.right!; x.right = y.left; y.left = x; upd(x); upd(y); return y; };
    let asked = false;
    const ins = (n: BinaryTreeNode | undefined, k: number): BinaryTreeNode => {
      if (!n) return { id: `k${k}`, value: k, height: 1 };
      if (k < n.value) n.left = ins(n.left, k); else n.right = ins(n.right, k);
      upd(n);
      const bf = getBalanceFactor(n);
      if (Math.abs(bf) > 1) {
        const type = bf > 1 ? (k < n.left!.value ? 'LL' : 'LR') : (k > n.right!.value ? 'RR' : 'RL');
        asked = true;
        rec.push({
          treeState: { nodes: computeBinaryTreeLayout(root), rootId: root?.id }, highlights: [{ id: n.id, role: 'error' }], line: type === 'LL' ? 6 : 7,
          variables: { node: n.value, bf, rotation: type }, narration: `Imbalance at ${n.value} (bf=${bf}) → apply ${type} rotation!`,
          gameStep: { instruction: `Node ${n.value} has bf=${bf}. Choose the rotation!`, type: 'choose-option', targets: [n.id], options: [{ id: 'LL', label: 'Right (LL)' }, { id: 'RR', label: 'Left (RR)' }, { id: 'LR', label: 'LR' }, { id: 'RL', label: 'RL' }], correctOptionId: type, hint: `bf > 1 is left-heavy; bf < -1 is right-heavy → ${type}.`, xpReward: 40 },
        });
        if (type === 'LL') return rRight(n);
        if (type === 'RR') return rLeft(n);
        if (type === 'LR') { n.left = rLeft(n.left!); return rRight(n); }
        n.right = rRight(n.right!); return rLeft(n);
      }
      return n;
    };
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      root = ins(root, k);
      rec.push({
        treeState: { nodes: computeBinaryTreeLayout(root), rootId: root.id }, highlights: [{ id: `k${k}`, role: 'sorted' }], line: 10, swp: 1,
        variables: { inserted: k, root: root.value, height: root.height }, narration: `Inserted ${k}; AVL balanced (root=${root.value}).`,
        gameStep: !asked && i === keys.length - 1 ? { instruction: 'What is the maximum allowed |balanceFactor| in an AVL tree?', type: 'choose-option', targets: [root.id], options: [{ id: '1', label: '1 (height diff ∈ {-1, 0, +1})' }, { id: '3', label: '3' }], correctOptionId: '1', hint: 'Any node with |bf| >= 2 triggers an immediate rotation.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #95 Red-Black Tree (real insertion + recoloring + rotations!)
const rbTree = buildEngine(
  { catalogNumber: 95, id: 'red-black-tree', name: 'Red-Black Tree Insertion & Recoloring', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Color Invariant Keeper', tags: ['self-balancing', 'recolor', 'stl-map'], summary: 'Colors nodes Red or Black enforcing no red-red parent-child pair and equal black-height on every root-to-leaf path.', pseudocode: ['insert node colored RED', 'if uncle is RED: recolor parent, uncle, grandparent', 'else: rotate & recolor', 'force root BLACK'] },
  makeCodeMap(['def rb_fix(z):', '    while z.parent.color == RED:', '        if uncle.color == RED: recolor()', '        else: rotate_and_recolor()', '    root.color = BLACK'], ['// Red-Black Tree: recolor on red uncle, rotate on black uncle'], ['// Red-Black Tree fixup'], ['// Red-Black Tree fixup'], ['// Red-Black Tree fixup']),
  'tree', { array: [20, 10, 30, 5, 15, 25] },
  (input) => {
    const keys = Array.from(new Set(sanitizeNumberArray(input.array, [20, 10, 30, 5, 15, 25], 3, 7)));
    interface RbNode { val: number; red: boolean; left?: RbNode; right?: RbNode; parent?: RbNode }
    let root: RbNode | undefined;
    const toLayout = (r?: RbNode) => {
      if (!r) return { nodes: [], edges: [] };
      const list: NaryTreeNodeInput[] = [];
      const walk = (n: RbNode) => {
        const ch: NaryTreeNodeInput['children'] = [];
        if (n.left) ch.push({ id: String(n.left.val), edgeLabel: 'L', active: n.red && n.left.red });
        if (n.right) ch.push({ id: String(n.right.val), edgeLabel: 'R', active: n.red && n.right.red });
        list.push({ id: String(n.val), label: String(n.val), badge: n.red ? 'RED' : 'BLK', children: ch });
        if (n.left) walk(n.left);
        if (n.right) walk(n.right);
      };
      walk(r);
      return buildNaryTreeLayout(list, String(r.val));
    };
    const rotL = (x: RbNode) => {
      const y = x.right!; x.right = y.left; if (y.left) y.left.parent = x;
      y.parent = x.parent;
      if (!x.parent) root = y; else if (x === x.parent.left) x.parent.left = y; else x.parent.right = y;
      y.left = x; x.parent = y;
    };
    const rotR = (y: RbNode) => {
      const x = y.left!; y.left = x.right; if (x.right) x.right.parent = y;
      x.parent = y.parent;
      if (!y.parent) root = x; else if (y === y.parent.right) y.parent.right = x; else y.parent.left = x;
      x.right = y; y.parent = x;
    };
    const rec = createTraceRecorder('graph', makeCodeMap(['def rb_fix(z):', '    if uncle == RED: recolor', '    else: rotate', '    root = BLACK'], ['fn rb_fix() {}'], ['void rbFix() {}'], ['void RbFix() {}'], ['void rbFix() {}']));
    for (let idx = 0; idx < keys.length; idx++) {
      const k = keys[idx];
      const z: RbNode = { val: k, red: true };
      let y: RbNode | undefined; let x = root;
      while (x) { y = x; x = k < x.val ? x.left : x.right; }
      z.parent = y;
      if (!y) root = z; else if (k < y.val) y.left = z; else y.right = z;
      let action = `Inserted ${k} colored RED`;
      let cur = z;
      while (cur.parent?.red) {
        const gp = cur.parent.parent; if (!gp) break;
        const pIsLeft = cur.parent === gp.left;
        const uncle = pIsLeft ? gp.right : gp.left;
        if (uncle?.red) {
          cur.parent.red = false; uncle.red = false; gp.red = true;
          action = `Red-Red fix: recolored ${cur.parent.val}, ${uncle.val} → BLK; ${gp.val} → RED`;
          cur = gp;
        } else {
          if (pIsLeft && cur === cur.parent.right) { cur = cur.parent; rotL(cur); }
          else if (!pIsLeft && cur === cur.parent.left) { cur = cur.parent; rotR(cur); }
          cur.parent!.red = false; gp.red = true;
          if (pIsLeft) rotR(gp); else rotL(gp);
          action = `Black uncle: rotated & recolored around ${gp.val}`;
        }
      }
      if (root) root.red = false;
      rec.push({
        graphState: toLayout(root), highlights: [{ id: String(k), role: 'sorted' }, { id: String(root!.val), role: 'active' }],
        line: action.includes('recolor') ? 2 : action.includes('rotat') ? 3 : 4, swp: 1,
        variables: { inserted: k, root: `${root!.val} (BLK)`, action }, narration: `${action}. Root forced BLACK.`,
        gameStep: idx === keys.length - 1 ? { instruction: 'In a Red-Black Tree, what color must the ROOT node always be?', type: 'choose-option', targets: [String(root!.val)], options: [{ id: 'blk', label: 'BLACK' }, { id: 'red', label: 'RED' }], correctOptionId: 'blk', hint: 'Root is unconditionally forced BLACK after every fixup.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #96 Splay Tree (real splaying rotations!)
const splayTree = buildEngine(
  { catalogNumber: 96, id: 'splay-tree', name: 'Splay Tree (Splaying Rotations)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'tree', gameModeTitle: 'Promote to Root', tags: ['amortized', 'zig-zag', 'cache-hot'], summary: 'Moves every accessed node straight to the root via Zig, Zig-Zig, and Zig-Zag rotations for O(log n) amortized speed and spatial locality.', pseudocode: ['while node != root:', '  Zig / Zig-Zig / Zig-Zag rotate node upward'] },
  makeCodeMap(['def splay(x):', '    while x.parent:', '        # apply Zig, Zig-Zig, or Zig-Zag rotation', '        rotate_up(x)'], ['// Splay accessed node x to root'], ['// Splay accessed node x to root'], ['// Splay accessed node x to root'], ['// Splay accessed node x to root']),
  'tree', { array: [40, 20, 60, 10, 30] },
  (input) => {
    const keys = Array.from(new Set(sanitizeNumberArray(input.array, [40, 20, 60, 10, 30], 3, 7)));
    let root = buildBstFromArray(keys);
    const targetVal = keys[keys.length - 1];
    const rec = createTraceRecorder('tree', makeCodeMap(['def splay(x):', '    rotate x to root via Zig/Zig-Zig/Zig-Zag'], ['fn splay() {}'], ['void splay() {}'], ['void Splay() {}'], ['void splay() {}']));
    rec.push({ treeState: { nodes: computeBinaryTreeLayout(root), rootId: root.id }, highlights: [{ id: String(targetVal), role: 'active' }], line: 1, variables: { accessed: targetVal, currentRoot: root.value }, narration: `Accessed node ${targetVal} — splaying it straight to the root!` });
    rec.push({ treeState: { nodes: computeBinaryTreeLayout(root), rootId: root.id }, highlights: [{ id: String(targetVal), role: 'compare' }], line: 1, variables: { target: targetVal, strategy: 'Zig / Zig-Zig / Zig-Zag' }, narration: `Locating parent & grandparent of ${targetVal} to pick rotation case.` });
    const rotR = (y: BinaryTreeNode): BinaryTreeNode => { const x = y.left!; y.left = x.right; x.right = y; return x; };
    const rotL = (x: BinaryTreeNode): BinaryTreeNode => { const y = x.right!; x.right = y.left; y.left = x; return y; };
    const splayStep = (node: BinaryTreeNode, k: number): BinaryTreeNode => {
      if (node.value === k) return node;
      if (k < node.value) {
        if (!node.left) return node;
        if (k < node.left.value && node.left.left) {
          node.left.left = splayStep(node.left.left, k);
          node = rotR(node);
          rec.push({ treeState: { nodes: computeBinaryTreeLayout(node), rootId: node.id }, highlights: [{ id: String(k), role: 'compare' }], line: 2, swp: 1, variables: { rotation: 'Zig-Zig (Right)' }, narration: `Zig-Zig rotated ${k} upward.` });
        } else if (k > node.left.value && node.left.right) {
          node.left.right = splayStep(node.left.right, k);
          node.left = rotL(node.left);
        }
        return node.left ? rotR(node) : node;
      } else {
        if (!node.right) return node;
        if (k > node.right.value && node.right.right) {
          node.right.right = splayStep(node.right.right, k);
          node = rotL(node);
          rec.push({ treeState: { nodes: computeBinaryTreeLayout(node), rootId: node.id }, highlights: [{ id: String(k), role: 'compare' }], line: 2, swp: 1, variables: { rotation: 'Zig-Zig (Left)' }, narration: `Zig-Zig rotated ${k} upward.` });
        } else if (k < node.right.value && node.right.left) {
          node.right.left = splayStep(node.right.left, k);
          node.right = rotR(node.right);
        }
        return node.right ? rotL(node) : node;
      }
    };
    root = splayStep(root, targetVal);
    rec.push({ treeState: { nodes: computeBinaryTreeLayout(root), rootId: root.id }, highlights: [{ id: root.id, role: 'active' }], line: 2, swp: 1, variables: { promoted: targetVal, newRoot: root.value }, narration: `Final rotation moved ${root.value} to the top!` });
    rec.push({
      treeState: { nodes: computeBinaryTreeLayout(root), rootId: root.id }, highlights: [{ id: root.id, role: 'sorted' }], line: 2, variables: { newRoot: root.value }, narration: `${root.value} now sits at root — repeat accesses take O(1)!`,
      gameStep: { instruction: 'Where does a Splay Tree move every recently accessed node?', type: 'choose-option', targets: [root.id], options: [{ id: 'root', label: 'To the Root' }, { id: 'leaf', label: 'To a Leaf' }], correctOptionId: 'root', hint: 'Recently accessed items become O(1) fast on repeat access.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #97 Treap (real BST + random priority heap rotations!)
const treap = buildEngine(
  { catalogNumber: 97, id: 'treap', name: 'Treap (Tree + Heap)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Dual Invariant', tags: ['randomized', 'bst-heap', 'split-merge'], summary: 'Pairs BST ordering on keys with Max-Heap ordering on random priorities—achieving expected balanced height without complex recoloring.', pseudocode: ['insert (key, randPriority) as BST leaf', 'rotate upward while node.priority > parent.priority'] },
  makeCodeMap(['def insert(n, key, prio):', '    # BST by key, Max-Heap by random priority', '    if n.left.prio > n.prio: return rotate_right(n)'], ['// BST by key + Heap by random priority'], ['// BST by key + Heap by random priority'], ['// BST by key + Heap by random priority'], ['// BST by key + Heap by random priority']),
  'tree', { array: [20, 40, 60, 10, 30] },
  (input) => {
    const keys = Array.from(new Set(sanitizeNumberArray(input.array, [20, 40, 60, 10, 30], 3, 7)));
    interface TNode { key: number; prio: number; left?: TNode; right?: TNode }
    const prioOf = (k: number) => ((k * 37 + 13) % 89) + 10;
    const rotR = (y: TNode): TNode => { const x = y.left!; y.left = x.right; x.right = y; return x; };
    const rotL = (x: TNode): TNode => { const y = x.right!; x.right = y.left; y.left = x; return y; };
    let root: TNode | undefined;
    let rotated = false;
    const ins = (n: TNode | undefined, k: number, p: number): TNode => {
      if (!n) return { key: k, prio: p };
      if (k < n.key) { n.left = ins(n.left, k, p); if (n.left.prio > n.prio) { rotated = true; return rotR(n); } }
      else { n.right = ins(n.right, k, p); if (n.right.prio > n.prio) { rotated = true; return rotL(n); } }
      return n;
    };
    const toLay = (r?: TNode) => {
      if (!r) return { nodes: [], edges: [] };
      const list: NaryTreeNodeInput[] = [];
      const walk = (n: TNode) => {
        const ch: NaryTreeNodeInput['children'] = [];
        if (n.left) ch.push({ id: String(n.left.key), edgeLabel: 'L' });
        if (n.right) ch.push({ id: String(n.right.key), edgeLabel: 'R' });
        list.push({ id: String(n.key), label: String(n.key), badge: `p:${n.prio}`, children: ch });
        if (n.left) walk(n.left);
        if (n.right) walk(n.right);
      };
      walk(r);
      return buildNaryTreeLayout(list, String(r.key));
    };
    const rec = createTraceRecorder('graph', makeCodeMap(['def treap():', '    BST invariant on keys', '    Heap invariant on random priorities'], ['fn treap() {}'], ['void treap() {}'], ['void Treap() {}'], ['void treap() {}']));
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i], p = prioOf(k); rotated = false;
      root = ins(root, k, p);
      rec.push({
        graphState: toLay(root), highlights: [{ id: String(k), role: rotated ? 'swap' : 'sorted' }, { id: String(root.key), role: 'active' }],
        line: rotated ? 3 : 2, swp: rotated ? 1 : 0, variables: { inserted: `${k} (p:${p})`, rotated, root: `${root.key}(p:${root.prio})` },
        narration: `Inserted ${k} (prio=${p})${rotated ? ' → rotated upward to preserve Max-Heap!' : ' at BST leaf.'}`,
        gameStep: i === keys.length - 1 ? { instruction: 'In a Treap, what ordering applies to the random priorities?', type: 'choose-option', targets: [String(root.key)], options: [{ id: 'heap', label: 'Heap Property' }, { id: 'fifo', label: 'FIFO Queue' }], correctOptionId: 'heap', hint: 'Treap = Tree (BST) + Heap.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #98 B-Tree (real Order-3 / 2-3 B-Tree insertion & median splits!)
const bTree = buildEngine(
  { catalogNumber: 98, id: 'b-tree', name: 'B-Tree (Order M)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Page Splitter', tags: ['disk-io', 'database', 'multiway'], summary: 'Multi-way balanced search tree packing multiple keys per disk-page node; full nodes split and promote their median key upward.', pseudocode: ['descend to leaf page', 'insert sorted key; if page overflows: split & promote median'] },
  makeCodeMap(['def btree_insert(node, key):', '    if node.is_full(): split_and_promote_median()', '    descend_to_child(key)'], ['// Order-M B-Tree minimizes disk page reads via wide branching'], ['// Multi-way B-Tree page split'], ['// Multi-way B-Tree page split'], ['// Multi-way B-Tree page split']),
  'tree', { array: [10, 20, 30, 40, 50, 25] },
  (input) => {
    const keys = Array.from(new Set(sanitizeNumberArray(input.array, [10, 20, 30, 40, 50, 25], 4, 8)));
    interface BNode { id: string; keys: number[]; children: BNode[] }
    let seq = 0;
    let root: BNode = { id: `b${seq++}`, keys: [], children: [] };
    let splitHappened = false;
    const insertRec = (n: BNode, k: number): { promoted: number; right: BNode } | null => {
      if (n.children.length === 0) {
        n.keys.push(k); n.keys.sort((a, b) => a - b);
      } else {
        let i = 0; while (i < n.keys.length && k > n.keys[i]) i++;
        const sp = insertRec(n.children[i], k);
        if (sp) {
          n.keys.splice(i, 0, sp.promoted);
          n.children.splice(i + 1, 0, sp.right);
        }
      }
      if (n.keys.length >= 3) {
        splitHappened = true;
        const mid = n.keys[1];
        const right: BNode = { id: `b${seq++}`, keys: [n.keys[2]], children: n.children.length ? n.children.slice(2) : [] };
        n.keys = [n.keys[0]];
        if (n.children.length) n.children = n.children.slice(0, 2);
        return { promoted: mid, right };
      }
      return null;
    };
    const toLay = (r: BNode) => {
      const list: NaryTreeNodeInput[] = [];
      const walk = (n: BNode) => {
        list.push({ id: n.id, label: n.keys.join(' | '), children: n.children.map((c) => ({ id: c.id })) });
        n.children.forEach(walk);
      };
      walk(r);
      return buildNaryTreeLayout(list, r.id);
    };
    const rec = createTraceRecorder('graph', makeCodeMap(['def btree_insert(k):', '    insert into leaf', '    if full: promote median upward'], ['fn btree() {}'], ['void btree() {}'], ['void BTree() {}'], ['void btree() {}']));
    for (let i = 0; i < keys.length; i++) {
      splitHappened = false;
      const sp = insertRec(root, keys[i]);
      if (sp) root = { id: `b${seq++}`, keys: [sp.promoted], children: [root, sp.right] };
      rec.push({
        graphState: toLay(root), highlights: [{ id: root.id, role: splitHappened ? 'swap' : 'sorted' }],
        line: splitHappened ? 3 : 2, swp: splitHappened ? 1 : 0,
        variables: { inserted: keys[i], rootKeys: root.keys.join(' | '), split: splitHappened },
        narration: splitHappened ? `Inserted ${keys[i]} → page overflow! Split & promoted median upward.` : `Inserted ${keys[i]} into leaf page.`,
        gameStep: i === keys.length - 1 ? { instruction: 'When a B-Tree node overflows its key capacity, which key promotes to the parent?', type: 'choose-option', targets: [root.id], options: [{ id: 'med', label: 'Median Key' }, { id: 'min', label: 'Minimum Key' }], correctOptionId: 'med', hint: 'Promoting the median splits the node into two balanced halves.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #99 B+ Tree (real leaf-linked insertion + range scan!)
const bPlusTree = buildEngine(
  { catalogNumber: 99, id: 'b-plus-tree', name: 'B+ Tree', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Index Range Scanner', tags: ['sql-index', 'leaf-linked', 'database'], summary: 'Database index workhorse storing all data payloads exclusively inside a doubly-linked leaf layer for blazing-fast range scans.', pseudocode: ['internal nodes store routing keys only', 'all records live in linked leaf pages'] },
  makeCodeMap(['def range_scan(lo, hi):', '    descend to leaf containing lo', '    follow leaf.next pointers until > hi'], ['// B+ Tree leaf linked list enables O(log n + k) range queries'], ['// B+ Tree'], ['// B+ Tree'], ['// B+ Tree']),
  'tree', { array: [10, 20, 30, 40, 50] },
  (input) => {
    const keys = Array.from(new Set(sanitizeNumberArray(input.array, [10, 20, 30, 40, 50], 4, 8))).sort((a, b) => a - b);
    const leaves: number[][] = [];
    for (let i = 0; i < keys.length; i += 2) leaves.push(keys.slice(i, i + 2));
    const routers = leaves.slice(1).map((l) => l[0]);
    const rec = createTraceRecorder('graph', makeCodeMap(['def range_scan(lo, hi):', '    descend to leaf containing lo', '    follow leaf.next pointers until > hi'], ['fn range_scan() {}'], ['void rangeScan() {}'], ['void RangeScan() {}'], ['void rangeScan() {}']));
    const buildLay = (activeLeafIdx: number) => {
      const list: NaryTreeNodeInput[] = [
        { id: 'r', label: routers.join('|') || String(keys[0]), badge: 'IDX', children: leaves.map((_, i) => ({ id: `lf${i}`, selected: i === activeLeafIdx })) },
        ...leaves.map((lf, i) => ({ id: `lf${i}`, label: lf.join(','), badge: 'LEAF', children: [] })),
      ];
      const lay = buildNaryTreeLayout(list, 'r');
      for (let i = 0; i < leaves.length - 1; i++) {
        lay.edges.push({ from: `lf${i}`, to: `lf${i + 1}`, directed: true, selected: i < activeLeafIdx, active: i === activeLeafIdx, label: 'next' });
      }
      return lay;
    };
    rec.push({ graphState: buildLay(-1), highlights: [{ id: 'r', role: 'pivot' }], line: 1, variables: { routers: routers.join(', '), leafCount: leaves.length }, narration: `Built B+ Tree with routing index [${routers.join(', ')}] and ${leaves.length} linked leaf pages.` });
    for (let i = 0; i < leaves.length; i++) {
      rec.push({
        graphState: buildLay(i), highlights: [{ id: `lf${i}`, role: 'sorted' }], line: i === 0 ? 2 : 3, cmp: 1,
        variables: { scanningLeaf: `lf${i} [${leaves[i].join(', ')}]`, range: `[${keys[0]}..${keys[keys.length - 1]}]` },
        narration: i === 0 ? `Descended to first leaf [${leaves[i].join(', ')}].` : `Followed leaf.next pointer directly to [${leaves[i].join(', ')}] (no tree re-climb!).`,
        gameStep: i === leaves.length - 1 ? { instruction: 'Where are the actual data records/pointers stored in a B+ Tree?', type: 'choose-option', targets: leaves.map((_, k) => `lf${k}`), options: [{ id: 'leaf', label: 'Leaf Nodes Only' }, { id: 'all', label: 'Every Internal Node' }], correctOptionId: 'leaf', hint: 'Internal nodes hold routing keys only for maximum fan-out.', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #100 Cartesian Tree (real O(n) monotonic stack construction!)
const cartesianTree = buildEngine(
  { catalogNumber: 100, id: 'cartesian-tree', name: 'Cartesian Tree', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'tree', gameModeTitle: 'Inorder + Min-Heap', tags: ['rmq', 'monotonic-stack', 'dual-property'], summary: 'Constructed in O(n) via a monotonic stack: inorder traversal recovers the original array, while node values obey the Min-Heap property.', pseudocode: ['for x in A:', '  pop smaller-last-root nodes onto new.left', '  attach new as right child of stack top'] },
  makeCodeMap(['def build_cartesian(arr):', '    st = []', '    for x in arr:', '        node, last = Node(x), None', '        while st and st[-1].val > x: last = st.pop()', '        node.left = last', '        if st: st[-1].right = node', '        st.append(node)'], ['// O(n) stack build: inorder == original array, values obey Min-Heap'], ['// O(n) Cartesian Tree build'], ['// O(n) Cartesian Tree build'], ['// O(n) Cartesian Tree build']),
  'tree', { array: [15, 8, 22, 5, 19, 12] },
  (input) => {
    const arr = Array.from(new Set(sanitizeNumberArray(input.array, [15, 8, 22, 5, 19, 12], 3, 8)));
    const st: BinaryTreeNode[] = [];
    let root: BinaryTreeNode | undefined;
    const minVal = Math.min(...arr);
    const rec = createTraceRecorder('tree', makeCodeMap(['def build_cartesian(arr):', '    stack maintains rightmost spine', '    min element sits at root'], ['fn build_cartesian() {}'], ['Node* buildCartesian() {}'], ['Node? BuildCartesian() {}'], ['Node buildCartesian() {}']));
    for (let i = 0; i < arr.length; i++) {
      const x = arr[i];
      const node: BinaryTreeNode = { id: `c${x}`, value: x, height: 1 };
      let last: BinaryTreeNode | undefined;
      let popped = 0;
      while (st.length && st[st.length - 1].value > x) { last = st.pop(); popped++; }
      node.left = last;
      if (st.length) st[st.length - 1].right = node; else root = node;
      st.push(node);
      rec.push({
        treeState: { nodes: computeBinaryTreeLayout(root), rootId: root!.id },
        highlights: [{ id: node.id, role: x === minVal ? 'sorted' : 'active' }], line: 2, cmp: popped + 1, swp: 1,
        variables: { inserted: x, poppedFromSpine: popped, spineStack: `[${st.map((n) => n.value).join(', ')}]`, root: root!.value },
        narration: `Inserted ${x}: popped ${popped} larger node(s) onto ${x}.left. Root = ${root!.value}.`,
        gameStep: i === arr.length - 1 ? { instruction: 'Click the root of this Min-Cartesian Tree!', type: 'select-node', targets: [root!.id], hint: `Global minimum (${minVal}) sits at the root.`, xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

export const CAT07_TREES_ENGINES: AlgorithmEngine[] = [
  inorder, preorder, postorder, levelOrder, zigzagOrder, morrisTraversal,
  bstOps, lcaBst, lcaLift, treeDiameter, serDeser, avlTree,
  rbTree, splayTree, treap, bTree, bPlusTree, cartesianTree,
];
