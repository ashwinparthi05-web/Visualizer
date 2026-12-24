import { AlgorithmEngine, TreeNodeSnapshot } from '../types/trace';
import {
  BinaryTreeNode,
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

// Helper canonical BST sample tree for traversal/structural demos
function sampleBstNodes(): TreeNodeSnapshot[] {
  return [
    { id: '40', value: 40, x: 500, y: 80, leftId: '20', rightId: '60', balanceFactor: 0 },
    { id: '20', value: 20, x: 270, y: 200, leftId: '10', rightId: '30', balanceFactor: 0 },
    { id: '60', value: 60, x: 730, y: 200, leftId: '50', rightId: '70', balanceFactor: 0 },
    { id: '10', value: 10, x: 155, y: 330, balanceFactor: 0 },
    { id: '30', value: 30, x: 385, y: 330, balanceFactor: 0 },
    { id: '50', value: 50, x: 615, y: 330, balanceFactor: 0 },
    { id: '70', value: 70, x: 845, y: 330, balanceFactor: 0 },
  ];
}

function makeTraversalEngine(
  num: number, id: string, name: string, order: string[], hintText: string, gameTitle: string, summary: string, rule: string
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
    () => {
      const nodes = sampleBstNodes(); const rec = createTraceRecorder('tree', code);
      const visited: string[] = [];
      for (let i = 0; i < order.length; i++) {
        visited.push(order[i]);
        rec.push({
          treeState: { nodes, rootId: '40' },
          highlights: visited.map((id, k) => ({ id, role: k === visited.length - 1 ? 'active' : 'sorted' })),
          line: 3, variables: { visited: visited.join(' → '), current: order[i] }, narration: `Visited node ${order[i]}. Order: ${visited.join(' → ')}.`,
          gameStep: i === 2 ? { instruction: `Order so far: [${visited.slice(0, 2).join(', ')}]. Which node visits next?`, type: 'select-node', targets: [order[i]], hint: hintText, xpReward: 25 } : undefined,
        });
      }
      return rec.getFrames();
    }
  );
}

// #83 Inorder Traversal
const inorder = makeTraversalEngine(83, 'inorder-traversal', 'Inorder Traversal (Recursive & Iterative)', ['10', '20', '30', '40', '50', '60', '70'], 'Left → Root → Right yields sorted order [10, 20, 30, ...].', 'Sorted Walk', 'Visits Left subtree, then Root, then Right subtree—producing strictly sorted output on any BST.', 'Left → Root → Right');
// #84 Preorder Traversal
const preorder = makeTraversalEngine(84, 'preorder-traversal', 'Preorder Traversal', ['40', '20', '10', '30', '60', '50', '70'], 'Root → Left → Right visits 40, 20, then 10.', 'Root First', 'Visits Root before recursing into Left and Right children—ideal for cloning and serializing trees.', 'Root → Left → Right');
// #85 Postorder Traversal
const postorder = makeTraversalEngine(85, 'postorder-traversal', 'Postorder Traversal', ['10', '30', '20', '50', '70', '60', '40'], 'Left → Right → Root visits 10, 30, then 20.', 'Bottom-Up Free', 'Visits both subtrees before Root—ideal for deleting trees and evaluating expression trees bottom-up.', 'Left → Right → Root');
// #86 Level Order Traversal
const levelOrder = makeTraversalEngine(86, 'level-order-traversal', 'Level Order Traversal (BFS)', ['40', '20', '60', '10', '30', '50', '70'], 'Level 1 after root 40 is 20 then 60.', 'Depth Sweeper', 'Uses a FIFO queue to visit nodes strictly level by level from top to bottom.', 'queue.enqueue(root); pop & enqueue children');
// #87 Zigzag Level Order
const zigzagOrder = makeTraversalEngine(87, 'zigzag-level-order', 'Zigzag Level Order Traversal', ['40', '60', '20', '10', '30', '50', '70'], 'Odd levels sweep right-to-left: 60 then 20!', 'Spiral Levels', 'Alternates left-to-right and right-to-left traversal on successive tree depths.', 'reverse every odd depth level');

// #88 Morris Traversal
const morrisCode = makeCodeMap(
  ['def morris_inorder(root):', '    curr = root', '    while curr:', '        if not curr.left: visit(curr); curr = curr.right', '        else:', '            pred = rightmost(curr.left)', '            if not pred.right: pred.right = curr; curr = curr.left', '            else: pred.right = None; visit(curr); curr = curr.right'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal'],
  ['// Temporarily thread predecessor.right -> curr for O(1) space traversal']
);
const morrisTraversal = buildEngine(
  { catalogNumber: 88, id: 'morris-traversal', name: 'Morris Inorder / Preorder Traversal (O(1) Space)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'tree', gameModeTitle: 'Threaded Walker', tags: ['o1-space', 'threaded', 'no-stack'], summary: 'Traverses a binary tree with ZERO recursion and ZERO stack by temporarily threading each inorder predecessor back to the current node.', pseudocode: ['link predecessor.right → curr', 'on return visit curr & unlink thread'] },
  morrisCode, 'tree', { array: [40, 20, 60, 10, 30] },
  () => {
    const nodes = sampleBstNodes(); const rec = createTraceRecorder('tree', morrisCode);
    for (const [id, msg] of [['40', 'Thread 30.right → 40'], ['20', 'Thread 10.right → 20'], ['10', 'Visit 10, follow thread to 20'], ['20', 'Remove thread, visit 20'], ['30', 'Visit 30, follow thread to 40'], ['40', 'Remove thread, visit 40']] as Array<[string, string]>) {
      rec.push({
        treeState: { nodes, rootId: '40' }, highlights: [{ id, role: 'active' }], line: 7, variables: { curr: id, action: msg, extraSpace: 'O(1)' }, narration: msg,
        gameStep: msg.includes('Remove') ? { instruction: 'How much auxiliary stack/recursion space does Morris Traversal use?', type: 'choose-option', targets: [id], options: [{ id: 'o1', label: 'O(1) constant' }, { id: 'oh', label: 'O(h) stack' }], correctOptionId: 'o1', hint: 'Temporary predecessor threads replace the stack completely.', xpReward: 35 } : undefined,
      });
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
    const keys = sanitizeNumberArray(input.array, [40, 20, 60, 10, 30, 50, 70], 3, 9);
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
  () => {
    const nodes = sampleBstNodes(); const rec = createTraceRecorder('tree', makeCodeMap(['def lca_bst(root, p, q):', '    while root:', '        if p,q < root: left', '        elif p,q > root: right', '        else: return root'], ['fn lca_bst() {}'], ['Node* lcaBst() {}'], ['Node? LcaBst() {}'], ['Node lcaBst() {}']));
    rec.push({ treeState: { nodes, rootId: '40' }, highlights: [{ id: '40', role: 'active' }, { id: '10', role: 'compare' }, { id: '30', role: 'compare' }], line: 3, cmp: 2, variables: { p: 10, q: 30, curr: 40 }, narration: 'Both 10 and 30 < 40 → descend left to 20.' });
    rec.push({
      treeState: { nodes, rootId: '40' }, highlights: [{ id: '20', role: 'sorted' }, { id: '10', role: 'active' }, { id: '30', role: 'active' }], line: 5, cmp: 2, variables: { p: 10, q: 30, LCA: 20 }, narration: 'Split! 10 < 20 < 30 → LCA(10, 30) = 20!',
      gameStep: { instruction: 'Click the Lowest Common Ancestor of nodes 10 and 30!', type: 'select-node', targets: ['20'], hint: 'Node 20 is where 10 and 30 diverge.', xpReward: 25 },
    });
    return rec.getFrames();
  }
);

// #91 LCA (Binary Lifting)
const lcaLift = buildEngine(
  { catalogNumber: 91, id: 'lca-binary-lifting', name: 'Lowest Common Ancestor (Binary Lifting)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n log n)', visualType: 'tree', gameModeTitle: 'Power-of-2 Jumper', tags: ['binary-lifting', 'dp', 'lca'], summary: 'Precomputes up[v][j] = 2^j-th ancestor table in O(n log n) so arbitrary LCA queries jump upward in O(log n).', pseudocode: ['up[v][j] ← up[up[v][j-1]][j-1]', 'equalize depths via binary bits', 'lift both nodes from j = LOG down to 0'] },
  makeCodeMap(['def lift(u, k):', '    for j in range(LOG):', '        if k & (1 << j): u = up[u][j]', '    return u'], ['// Binary lifting jumps by powers of 2 using up[v][j] table'], ['// Binary lifting table up[v][j] = 2^j-th ancestor'], ['// Binary lifting table up[v, j]'], ['// Binary lifting table up[v][j]']),
  'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
  () => {
    const nodes = sampleBstNodes(); const rec = createTraceRecorder('tree', makeCodeMap(['def lca_lift(u, v):', '    up[v][j] = up[up[v][j-1]][j-1]', '    jump u, v by powers of 2'], ['fn lca_lift() {}'], ['int lcaLift() {}'], ['int LcaLift() {}'], ['int lcaLift() {}']));
    rec.push({
      treeState: { nodes, rootId: '40' }, highlights: [{ id: '10', role: 'active' }, { id: '40', role: 'sorted' }], line: 2,
      variables: { 'up[10][0]': 20, 'up[10][1]': 40, queryTime: 'O(log n)' }, narration: '2⁰ jump from 10 → 20; 2¹ jump from 10 → 40 in one step!',
      gameStep: { instruction: 'Binary Lifting answers each LCA query in:', type: 'choose-option', targets: ['40'], options: [{ id: 'log', label: 'O(log n)' }, { id: 'n', label: 'O(n)' }], correctOptionId: 'log', hint: 'Precomputed power-of-2 jumps cover depth in log₂(n) steps.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #92 Diameter of Binary Tree
const treeDiameter = buildEngine(
  { catalogNumber: 92, id: 'diameter-binary-tree', name: 'Diameter of a Binary Tree', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(h)', visualType: 'tree', gameModeTitle: 'Longest Path', tags: ['dfs', 'height', 'bottom-up'], summary: 'Computes the longest path (in edges) between any two nodes in a single postorder DFS by updating best = max(best, leftH + rightH).', pseudocode: ['height(node):', '  L ← height(node.left); R ← height(node.right)', '  best ← max(best, L + R)', '  return 1 + max(L, R)'] },
  makeCodeMap(['def diameter(root):', '    def dfs(n):', '        if not n: return 0', '        L, R = dfs(n.left), dfs(n.right)', '        best = max(best, L + R)', '        return 1 + max(L, R)'], ['// Postorder DFS computes L + R at every node'], ['// Postorder DFS computes L + R at every node'], ['// Postorder DFS computes L + R at every node'], ['// Postorder DFS computes L + R at every node']),
  'tree', { array: [40, 20, 60, 10, 30, 50, 70] },
  () => {
    const nodes = sampleBstNodes(); const rec = createTraceRecorder('tree', makeCodeMap(['def diameter(root):', '    L, R = dfs(left), dfs(right)', '    best = max(best, L + R)'], ['fn diameter() {}'], ['int diameter() {}'], ['int Diameter() {}'], ['int diameter() {}']));
    rec.push({ treeState: { nodes, rootId: '40' }, highlights: [{ id: '20', role: 'compare' }], line: 3, variables: { atNode: 20, L: 1, R: 1, candidate: 2 }, narration: 'At node 20: L=1, R=1 → path length 2.' });
    rec.push({
      treeState: { nodes, rootId: '40' }, highlights: ['10', '20', '40', '60', '70'].map((id) => ({ id, role: 'sorted' })), line: 3, variables: { atNode: 40, L: 2, R: 2, diameter: 4 }, narration: 'At root 40: L=2 + R=2 = 4 edges (10-20-40-60-70)!',
      gameStep: { instruction: 'Diameter of a balanced 3-level binary tree (height 2 on both sides) is:', type: 'choose-option', targets: ['40'], options: [{ id: '4', label: '4 edges' }, { id: '2', label: '2 edges' }], correctOptionId: '4', hint: 'leftHeight (2) + rightHeight (2) = 4 edges.', xpReward: 25 },
    });
    return rec.getFrames();
  }
);

// #93 Serialize & Deserialize
const serDeser = buildEngine(
  { catalogNumber: 93, id: 'serialize-deserialize-tree', name: 'Serialize & Deserialize Binary Tree', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'tree', gameModeTitle: 'Tree Codec', tags: ['preorder', 'codec', 'serialization'], summary: 'Encodes a binary tree to a compact string using preorder traversal with "#" null markers so it reconstructs uniquely in O(n).', pseudocode: ['serialize(node): emit val or "#" if null', 'deserialize(iter): read val; if "#" return null; build L & R'] },
  makeCodeMap(['def serialize(n):', '    if not n: return "#"', '    return f"{n.val},{serialize(n.left)},{serialize(n.right)}"'], ['// Preorder with "#" null sentinels encodes topology uniquely'], ['// Preorder with "#" null sentinels'], ['// Preorder with "#" null sentinels'], ['// Preorder with "#" null sentinels']),
  'tree', { array: [40, 20, 60, 10, 30] },
  () => {
    const nodes = sampleBstNodes(); const rec = createTraceRecorder('tree', makeCodeMap(['def serialize(n):', '    if not n: return "#"', '    return val, L, R'], ['fn serialize() {}'], ['void serialize() {}'], ['void Serialize() {}'], ['void serialize() {}']));
    rec.push({
      treeState: { nodes, rootId: '40' }, highlights: nodes.map((n) => ({ id: n.id, role: 'active' })), line: 3,
      variables: { encoded: '40,20,10,#,#,30,#,#,60,50,#,#,70,#,#' }, narration: 'Preorder + "#" sentinels encodes structure uniquely.',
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
    const ins = (n: BinaryTreeNode | undefined, k: number): BinaryTreeNode => {
      if (!n) return { id: `k${k}`, value: k, height: 1 };
      if (k < n.value) n.left = ins(n.left, k); else n.right = ins(n.right, k);
      upd(n);
      const bf = getBalanceFactor(n);
      if (Math.abs(bf) > 1) {
        const type = bf > 1 ? (k < n.left!.value ? 'LL' : 'LR') : (k > n.right!.value ? 'RR' : 'RL');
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
    for (const k of keys) {
      root = ins(root, k);
      rec.push({ treeState: { nodes: computeBinaryTreeLayout(root), rootId: root.id }, highlights: [{ id: `k${k}`, role: 'sorted' }], line: 10, swp: 1, variables: { inserted: k, root: root.value, height: root.height }, narration: `Inserted ${k}; AVL balanced (root=${root.value}).` });
    }
    return rec.getFrames();
  }
);

// #95 Red-Black Tree
const rbTree = buildEngine(
  { catalogNumber: 95, id: 'red-black-tree', name: 'Red-Black Tree Insertion & Recoloring', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Color Invariant Keeper', tags: ['self-balancing', 'recolor', 'stl-map'], summary: 'Colors nodes Red or Black enforcing no red-red parent-child pair and equal black-height on every root-to-leaf path.', pseudocode: ['insert node colored RED', 'if uncle is RED: recolor parent, uncle, grandparent', 'else: rotate & recolor', 'force root BLACK'] },
  makeCodeMap(['def rb_fix(z):', '    while z.parent.color == RED:', '        if uncle.color == RED: recolor()', '        else: rotate_and_recolor()', '    root.color = BLACK'], ['// Red-Black Tree: recolor on red uncle, rotate on black uncle'], ['// Red-Black Tree fixup'], ['// Red-Black Tree fixup'], ['// Red-Black Tree fixup']),
  'tree', { array: [20, 10, 30, 5] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def rb_fix(z):', '    if uncle == RED: recolor', '    else: rotate', '    root = BLACK'], ['fn rb_fix() {}'], ['void rbFix() {}'], ['void RbFix() {}'], ['void rbFix() {}']));
    const lay = buildNaryTreeLayout([
      { id: '20', label: '20', badge: 'BLK', children: [{ id: '10', edgeLabel: 'L' }, { id: '30', edgeLabel: 'R' }] },
      { id: '10', label: '10', badge: 'RED', children: [{ id: '5', edgeLabel: 'L', active: true }] },
      { id: '30', label: '30', badge: 'RED', children: [] },
      { id: '5', label: '5', badge: 'RED', children: [] },
    ], '20');
    rec.push({ graphState: lay, highlights: [{ id: '5', role: 'swap' }, { id: '10', role: 'swap' }], line: 2, variables: { violation: 'RED(10) → RED(5)', uncle: '30 (RED)' }, narration: 'Red-Red violation at 5 and parent 10! Uncle 30 is RED → recolor!' });
    const fixed = buildNaryTreeLayout([
      { id: '20', label: '20', badge: 'BLK', children: [{ id: '10', edgeLabel: 'L', selected: true }, { id: '30', edgeLabel: 'R', selected: true }] },
      { id: '10', label: '10', badge: 'BLK', children: [{ id: '5', edgeLabel: 'L' }] },
      { id: '30', label: '30', badge: 'BLK', children: [] },
      { id: '5', label: '5', badge: 'RED', children: [] },
    ], '20');
    rec.push({
      graphState: fixed, highlights: [{ id: '10', role: 'sorted' }, { id: '30', role: 'sorted' }], line: 4, swp: 1, variables: { fixed: '10=BLK, 30=BLK, root=BLK' }, narration: 'Recolored parent & uncle to BLACK; equal black-height restored!',
      gameStep: { instruction: 'In a Red-Black Tree, what color must the ROOT node always be?', type: 'choose-option', targets: ['20'], options: [{ id: 'blk', label: 'BLACK' }, { id: 'red', label: 'RED' }], correctOptionId: 'blk', hint: 'Root is unconditionally forced BLACK after every fixup.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #96 Splay Tree
const splayTree = buildEngine(
  { catalogNumber: 96, id: 'splay-tree', name: 'Splay Tree (Splaying Rotations)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'tree', gameModeTitle: 'Promote to Root', tags: ['amortized', 'zig-zag', 'cache-hot'], summary: 'Moves every accessed node straight to the root via Zig, Zig-Zig, and Zig-Zag rotations for O(log n) amortized speed and spatial locality.', pseudocode: ['while node != root:', '  Zig / Zig-Zig / Zig-Zag rotate node upward'] },
  makeCodeMap(['def splay(x):', '    while x.parent:', '        # apply Zig, Zig-Zig, or Zig-Zag rotation', '        rotate_up(x)'], ['// Splay accessed node x to root'], ['// Splay accessed node x to root'], ['// Splay accessed node x to root'], ['// Splay accessed node x to root']),
  'tree', { array: [40, 20, 60, 10, 30] },
  () => {
    const rec = createTraceRecorder('tree', makeCodeMap(['def splay(x):', '    rotate x to root via Zig/Zig-Zig/Zig-Zag'], ['fn splay() {}'], ['void splay() {}'], ['void Splay() {}'], ['void splay() {}']));
    rec.push({ treeState: { nodes: sampleBstNodes(), rootId: '40' }, highlights: [{ id: '10', role: 'active' }], line: 1, variables: { accessed: 10 }, narration: 'Accessed node 10 at bottom — splay it up to the root!' });
    const after: TreeNodeSnapshot[] = [
      { id: '10', value: 10, x: 500, y: 80, rightId: '20' },
      { id: '20', value: 20, x: 650, y: 200, rightId: '40' },
      { id: '40', value: 40, x: 780, y: 320, leftId: '30', rightId: '60' },
      { id: '30', value: 30, x: 670, y: 430 },
      { id: '60', value: 60, x: 890, y: 430 },
    ];
    rec.push({
      treeState: { nodes: after, rootId: '10' }, highlights: [{ id: '10', role: 'sorted' }], line: 2, swp: 2, variables: { newRoot: 10 }, narration: 'Zig-Zig promoted 10 directly to root — hot keys stay O(1) accessible!',
      gameStep: { instruction: 'Where does a Splay Tree move every recently accessed node?', type: 'choose-option', targets: ['10'], options: [{ id: 'root', label: 'To the Root' }, { id: 'leaf', label: 'To a Leaf' }], correctOptionId: 'root', hint: 'Recently accessed items become O(1) fast on repeat access.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #97 Treap
const treap = buildEngine(
  { catalogNumber: 97, id: 'treap', name: 'Treap (Tree + Heap)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Dual Invariant', tags: ['randomized', 'bst-heap', 'split-merge'], summary: 'Pairs BST ordering on keys with Max-Heap ordering on random priorities—achieving expected balanced height without complex recoloring.', pseudocode: ['insert (key, randPriority) as BST leaf', 'rotate upward while node.priority > parent.priority'] },
  makeCodeMap(['def insert(n, key, prio):', '    # BST by key, Max-Heap by random priority', '    if n.left.prio > n.prio: return rotate_right(n)'], ['// BST by key + Heap by random priority'], ['// BST by key + Heap by random priority'], ['// BST by key + Heap by random priority'], ['// BST by key + Heap by random priority']),
  'tree', { array: [20, 40, 60] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def treap():', '    BST invariant on keys', '    Heap invariant on random priorities'], ['fn treap() {}'], ['void treap() {}'], ['void Treap() {}'], ['void treap() {}']));
    const lay = buildNaryTreeLayout([
      { id: '40', label: '40', badge: 'p:92', children: [{ id: '20', edgeLabel: 'L' }, { id: '60', edgeLabel: 'R' }] },
      { id: '20', label: '20', badge: 'p:64', children: [] },
      { id: '60', label: '60', badge: 'p:51', children: [] },
    ], '40');
    rec.push({
      graphState: lay, highlights: [{ id: '40', role: 'sorted' }], line: 2, variables: { bstKeys: '20 < 40 < 60', heapPrios: '92 > 64, 51' }, narration: 'Treap holds BST ordering on keys AND Max-Heap ordering on random priorities!',
      gameStep: { instruction: 'In a Treap, what ordering applies to the random priorities?', type: 'choose-option', targets: ['40'], options: [{ id: 'heap', label: 'Heap Property' }, { id: 'fifo', label: 'FIFO Queue' }], correctOptionId: 'heap', hint: 'Treap = Tree (BST) + Heap.', xpReward: 25 },
    });
    return rec.getFrames();
  }
);

// #98 B-Tree
const bTree = buildEngine(
  { catalogNumber: 98, id: 'b-tree', name: 'B-Tree (Order M)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Page Splitter', tags: ['disk-io', 'database', 'multiway'], summary: 'Multi-way balanced search tree packing multiple keys per disk-page node; full nodes split and promote their median key upward.', pseudocode: ['descend to leaf page', 'insert sorted key; if page overflows: split & promote median'] },
  makeCodeMap(['def btree_insert(node, key):', '    if node.is_full(): split_and_promote_median()', '    descend_to_child(key)'], ['// Order-M B-Tree minimizes disk page reads via wide branching'], ['// Multi-way B-Tree page split'], ['// Multi-way B-Tree page split'], ['// Multi-way B-Tree page split']),
  'tree', { array: [10, 20, 30, 40] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def btree_insert(k):', '    insert into leaf', '    if full: promote median upward'], ['fn btree() {}'], ['void btree() {}'], ['void BTree() {}'], ['void btree() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'r', label: '20 | 40', children: [{ id: 'l1', edgeLabel: '<20' }, { id: 'l2', edgeLabel: '20..40' }, { id: 'l3', edgeLabel: '>40' }] },
      { id: 'l1', label: '5 | 12', children: [] },
      { id: 'l2', label: '25 | 33', children: [] },
      { id: 'l3', label: '48 | 60', children: [] },
    ], 'r');
    rec.push({
      graphState: lay, highlights: [{ id: 'r', role: 'sorted' }], line: 3, variables: { order: 3, maxKeysPerNode: 2 }, narration: 'Wide multi-key pages keep database tree height tiny (3–4 levels for millions of rows!).',
      gameStep: { instruction: 'When a B-Tree node overflows its key capacity, which key promotes to the parent?', type: 'choose-option', targets: ['r'], options: [{ id: 'med', label: 'Median Key' }, { id: 'min', label: 'Minimum Key' }], correctOptionId: 'med', hint: 'Promoting the median splits the node into two balanced halves.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #99 B+ Tree
const bPlusTree = buildEngine(
  { catalogNumber: 99, id: 'b-plus-tree', name: 'B+ Tree', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Index Range Scanner', tags: ['sql-index', 'leaf-linked', 'database'], summary: 'Database index workhorse storing all data payloads exclusively inside a doubly-linked leaf layer for blazing-fast range scans.', pseudocode: ['internal nodes store routing keys only', 'all records live in linked leaf pages'] },
  makeCodeMap(['def range_scan(lo, hi):', '    descend to leaf containing lo', '    follow leaf.next pointers until > hi'], ['// B+ Tree leaf linked list enables O(log n + k) range queries'], ['// B+ Tree'], ['// B+ Tree'], ['// B+ Tree']),
  'tree', { array: [10, 20, 30] },
  () => {
    const rec = createTraceRecorder('graph', makeCodeMap(['def range_scan(lo, hi):', '    descend to leaf containing lo', '    follow leaf.next pointers until > hi'], ['fn range_scan() {}'], ['void rangeScan() {}'], ['void RangeScan() {}'], ['void rangeScan() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'r', label: '25', badge: 'IDX', children: [{ id: 'a', edgeLabel: '<25' }, { id: 'b', edgeLabel: '>=25' }] },
      { id: 'a', label: '10,18', badge: 'LEAF', children: [] },
      { id: 'b', label: '25,40', badge: 'LEAF', children: [] },
    ], 'r');
    lay.edges.push({ from: 'a', to: 'b', directed: true, selected: true, label: 'next' });
    rec.push({
      graphState: lay, highlights: [{ id: 'a', role: 'sorted' }, { id: 'b', role: 'sorted' }], line: 3, variables: { leafLinked: true }, narration: 'B+ Tree links leaves sequentially so SQL BETWEEN scans never re-climb the tree!',
      gameStep: { instruction: 'Where are the actual data records/pointers stored in a B+ Tree?', type: 'choose-option', targets: ['a', 'b'], options: [{ id: 'leaf', label: 'Leaf Nodes Only' }, { id: 'all', label: 'Every Internal Node' }], correctOptionId: 'leaf', hint: 'Internal nodes hold routing keys only for maximum fan-out.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #100 Cartesian Tree
const cartesianTree = buildEngine(
  { catalogNumber: 100, id: 'cartesian-tree', name: 'Cartesian Tree', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'tree', gameModeTitle: 'Inorder + Min-Heap', tags: ['rmq', 'monotonic-stack', 'dual-property'], summary: 'Constructed in O(n) via a monotonic stack: inorder traversal recovers the original array, while node values obey the Min-Heap property.', pseudocode: ['for x in A:', '  pop smaller-last-root nodes onto new.left', '  attach new as right child of stack top'] },
  makeCodeMap(['def build_cartesian(arr):', '    st = []', '    for x in arr:', '        node, last = Node(x), None', '        while st and st[-1].val > x: last = st.pop()', '        node.left = last', '        if st: st[-1].right = node', '        st.append(node)'], ['// O(n) stack build: inorder == original array, values obey Min-Heap'], ['// O(n) Cartesian Tree build'], ['// O(n) Cartesian Tree build'], ['// O(n) Cartesian Tree build']),
  'tree', { array: [15, 8, 22, 5, 19, 12] },
  () => {
    const rec = createTraceRecorder('tree', makeCodeMap(['def build_cartesian(arr):', '    stack maintains rightmost spine', '    min element sits at root'], ['fn build_cartesian() {}'], ['Node* buildCartesian() {}'], ['Node? BuildCartesian() {}'], ['Node buildCartesian() {}']));
    const nodes: TreeNodeSnapshot[] = [
      { id: '5', value: 5, x: 500, y: 80, leftId: '8', rightId: '12' },
      { id: '8', value: 8, x: 280, y: 200, leftId: '15', rightId: '22' },
      { id: '12', value: 12, x: 720, y: 200, leftId: '19' },
      { id: '15', value: 15, x: 170, y: 330 },
      { id: '22', value: 22, x: 390, y: 330 },
      { id: '19', value: 19, x: 610, y: 330 },
    ];
    rec.push({
      treeState: { nodes, rootId: '5' }, highlights: [{ id: '5', role: 'sorted' }], line: 3, variables: { inorder: '[15, 8, 22, 5, 19, 12]', rootMin: 5 }, narration: 'Inorder recovers [15, 8, 22, 5, 19, 12] AND every parent <= children (Min-Heap)!',
      gameStep: { instruction: 'Which element becomes the root of a Min-Cartesian Tree?', type: 'select-node', targets: ['5'], hint: 'Global minimum (5) obeys the Min-Heap property at the root.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

export const CAT07_TREES_ENGINES: AlgorithmEngine[] = [
  inorder, preorder, postorder, levelOrder, zigzagOrder, morrisTraversal,
  bstOps, lcaBst, lcaLift, treeDiameter, serDeser, avlTree,
  rbTree, splayTree, treap, bTree, bPlusTree, cartesianTree,
];
