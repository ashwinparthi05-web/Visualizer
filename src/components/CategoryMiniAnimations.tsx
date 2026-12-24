import React from 'react';

export interface CategoryCardMeta {
  num: string;
  shortTitle: string;
  description: string;
  bg: string;
  stageBg: string;
  accent: string;
}

export const CATEGORY_CARD_META: Record<string, CategoryCardMeta> = {
  'Sorting Algorithms': {
    num: '01',
    shortTitle: 'Sorting',
    description: 'Classic sorts and partitions that put data in order.',
    bg: '#fff4c2',
    stageBg: '#fff8db',
    accent: '#ffd84d',
  },
  'Searching & Selection': {
    num: '02',
    shortTitle: 'Searching & Selection',
    description: 'Binary leaps, jump blocks, and k-th order hunting.',
    bg: '#ddf0ff',
    stageBg: '#ebf6ff',
    accent: '#8ecbff',
  },
  'Arrays, Two Pointers & Sliding Window': {
    num: '03',
    shortTitle: 'Arrays & Windows',
    description: 'Linear scans, prefix sums, and gliding subarrays.',
    bg: '#dcf8e5',
    stageBg: '#eafcf0',
    accent: '#8fe3a8',
  },
  'Linked Lists': {
    num: '04',
    shortTitle: 'Linked Lists',
    description: 'Pointer rewiring, cycles, merges, and LRU caches.',
    bg: '#ffe8d6',
    stageBg: '#fff2e8',
    accent: '#ffb37a',
  },
  'Stacks, Queues & Monotonic Structures': {
    num: '05',
    shortTitle: 'Stacks & Queues',
    description: 'LIFO/FIFO chambers, deques, and monotonic sweeps.',
    bg: '#ece6ff',
    stageBg: '#f4f0ff',
    accent: '#c3b1ff',
  },
  'Hashing & Probabilistic Data Structures': {
    num: '06',
    shortTitle: 'Hashing & Filters',
    description: 'Buckets, probing, rolling hashes, and Bloom filters.',
    bg: '#ffe1ee',
    stageBg: '#fff0f6',
    accent: '#ff9ec4',
  },
  'Binary Trees & Balanced Trees': {
    num: '07',
    shortTitle: 'Trees & Balancing',
    description: 'Traversals, BST ops, AVL rotations, and B-trees.',
    bg: '#dcf8e5',
    stageBg: '#ebfcf1',
    accent: '#8fe3a8',
  },
  'Heaps, Tries & Range Query Structures': {
    num: '08',
    shortTitle: 'Heaps, Tries & Ranges',
    description: 'Priority queues, prefix trees, Fenwick, and DSU.',
    bg: '#ffe8d6',
    stageBg: '#fff3e9',
    accent: '#ffb37a',
  },
  'Graph Traversal & Connectivity': {
    num: '09',
    shortTitle: 'Graph Traversal',
    description: 'BFS waves, DFS dives, topo sort, SCCs, and bridges.',
    bg: '#ddf0ff',
    stageBg: '#ecf7ff',
    accent: '#8ecbff',
  },
  'Shortest Paths, MST & Network Flow': {
    num: '10',
    shortTitle: 'Paths, MST & Flow',
    description: 'Dijkstra, Bellman-Ford, Kruskal, and max-flow.',
    bg: '#fff4c2',
    stageBg: '#fff9de',
    accent: '#ffd84d',
  },
  'Dynamic Programming': {
    num: '11',
    shortTitle: 'Dynamic Programming',
    description: 'Subproblem grids, knapsack, LCS, and bitmask DP.',
    bg: '#ece6ff',
    stageBg: '#f5f2ff',
    accent: '#c3b1ff',
  },
  'Greedy & Backtracking': {
    num: '12',
    shortTitle: 'Greedy & Backtracking',
    description: 'Optimal choices, N-Queens, Sudoku, and pruning.',
    bg: '#ffe1ee',
    stageBg: '#fff1f7',
    accent: '#ff9ec4',
  },
  'String Matching, Alignment & Compression': {
    num: '13',
    shortTitle: 'Strings & Matching',
    description: 'KMP, Rabin-Karp, Z-algo, Manacher, and tries.',
    bg: '#ddf0ff',
    stageBg: '#edf7ff',
    accent: '#8ecbff',
  },
  'Number Theory, Bit Manipulation & Computational Geometry': {
    num: '14',
    shortTitle: 'Math, Bits & Geometry',
    description: 'Primes, GCD, bit masks, hulls, and sweep lines.',
    bg: '#dcf8e5',
    stageBg: '#ecfcf2',
    accent: '#8fe3a8',
  },
};

/** Small reusable 3D-extruded comic block matching the AlgoMaster style in light pastel! */
const CubeBar: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  topFill: string;
  sideFill: string;
  label?: string | number;
  fontSize?: number;
}> = ({ x, y, w, h, fill, topFill, sideFill, label, fontSize = 10 }) => {
  const dx = 4;
  const dy = 4;
  return (
    <g>
      <polygon
        points={`${x},${y} ${x + dx},${y - dy} ${x + w + dx},${y - dy} ${x + w},${y}`}
        fill={topFill}
        stroke="#1f1d2b"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <polygon
        points={`${x + w},${y} ${x + w + dx},${y - dy} ${x + w + dx},${y + h - dy} ${x + w},${y + h}`}
        fill={sideFill}
        stroke="#1f1d2b"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="1.5"
        fill={fill}
        stroke="#1f1d2b"
        strokeWidth="1.5"
      />
      {label !== undefined && (
        <text
          x={x + w / 2}
          y={y + h / 2 + 0.5}
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={fontSize}
          fontWeight="700"
          fontFamily="JetBrains Mono, monospace"
          fill="#1f1d2b"
        >
          {label}
        </text>
      )}
    </g>
  );
};

export const CategoryAnimationPreview: React.FC<{ category: string }> = ({ category }) => {
  const renderScene = () => {
    switch (category) {
      case 'Sorting Algorithms':
        return (
          <g>
            {/* Sky-blue 3D base rail */}
            <polygon points="20,82 28,76 220,76 212,82" fill="#b8e0ff" stroke="#1f1d2b" strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="20" y="82" width="192" height="6" rx="2" fill="#8ecbff" stroke="#1f1d2b" strokeWidth="1.4" />
            {/* 6 numbered 3D bars */}
            <CubeBar x={28} y={40} w={22} h={42} fill="#e2e8f0" topFill="#f8fafc" sideFill="#cbd5e1" label={5} />
            <g className="cat-anim-swap-l">
              <CubeBar x={58} y={24} w={22} h={58} fill="#ffd84d" topFill="#fff4c2" sideFill="#f5b82e" label={7} />
            </g>
            <g className="cat-anim-swap-r">
              <CubeBar x={88} y={54} w={22} h={28} fill="#ff9ec4" topFill="#ffd1e3" sideFill="#f472b6" label={2} />
            </g>
            <CubeBar x={118} y={48} w={22} h={34} fill="#e2e8f0" topFill="#f8fafc" sideFill="#cbd5e1" label={3} />
            <CubeBar x={148} y={62} w={22} h={20} fill="#8fe3a8" topFill="#dcf8e5" sideFill="#52c47b" label={1} />
            <CubeBar x={178} y={34} w={22} h={48} fill="#c3b1ff" topFill="#ece6ff" sideFill="#a78bfa" label={4} />
          </g>
        );

      case 'Searching & Selection':
        return (
          <g>
            <polygon points="18,68 26,62 224,62 216,68" fill="#b8e0ff" stroke="#1f1d2b" strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="18" y="68" width="198" height="6" rx="2" fill="#8ecbff" stroke="#1f1d2b" strokeWidth="1.4" />
            {[2, 4, 6, 8, 11, 14, 17].map((n, i) => (
              <CubeBar
                key={n}
                x={24 + i * 27}
                y={40}
                w={21}
                h={28}
                fill={n === 8 ? '#8fe3a8' : '#ffffff'}
                topFill={n === 8 ? '#dcf8e5' : '#f1f5f9'}
                sideFill={n === 8 ? '#52c47b' : '#cbd5e1'}
                label={n}
                fontSize={9}
              />
            ))}
            {/* Animated magnifying lens */}
            <g className="cat-anim-lens">
              <circle cx="116" cy="48" r="18" fill="rgba(142, 203, 255, 0.28)" stroke="#1f1d2b" strokeWidth="2.4" />
              <circle cx="116" cy="48" r="14" fill="none" stroke="#ffd84d" strokeWidth="2" />
              <line x1="129" y1="61" x2="140" y2="72" stroke="#1f1d2b" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="129" y1="61" x2="140" y2="72" stroke="#ffb37a" strokeWidth="2" strokeLinecap="round" />
              <text x="116" y="19" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#2563eb">MID</text>
            </g>
          </g>
        );

      case 'Arrays, Two Pointers & Sliding Window':
        return (
          <g>
            {/* Base rail matching user reference! */}
            <polygon points="20,76 28,70 222,70 214,76" fill="#b8e0ff" stroke="#1f1d2b" strokeWidth="1.4" strokeLinejoin="round" />
            <rect x="20" y="76" width="194" height="6" rx="2" fill="#8ecbff" stroke="#1f1d2b" strokeWidth="1.4" />
            {/* Animated mint sliding window frame */}
            <g className="cat-anim-window">
              <rect x="24" y="32" width="96" height="54" rx="8" fill="rgba(143, 227, 168, 0.35)" stroke="#0f8a5f" strokeWidth="2.2" strokeDasharray="5 3" />
              <rect x="28" y="15" width="16" height="13" rx="4" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="1.4" />
              <text x="36" y="21.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">L</text>
              <rect x="100" y="15" width="16" height="13" rx="4" fill="#ff9ec4" stroke="#1f1d2b" strokeWidth="1.4" />
              <text x="108" y="21.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">R</text>
            </g>
            {[4, 7, 9, 2, 5, 3].map((n, i) => (
              <CubeBar
                key={i}
                x={27 + i * 31}
                y={46}
                w={24}
                h={30}
                fill={i < 3 ? '#8fe3a8' : '#e2e8f0'}
                topFill={i < 3 ? '#dcf8e5' : '#f8fafc'}
                sideFill={i < 3 ? '#52c47b' : '#cbd5e1'}
                label={n}
              />
            ))}
          </g>
        );

      case 'Linked Lists':
        return (
          <g>
            <defs>
              <marker id="cat-ll-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
                <path d="M0,0 L6,3 L0,6 Z" fill="#1f1d2b" />
              </marker>
            </defs>
            {[
              { x: 14, v: '3', c: '#ffd84d' },
              { x: 70, v: '7', c: '#8ecbff' },
              { x: 126, v: '1', c: '#8fe3a8' },
              { x: 182, v: '9', c: '#ff9ec4' },
            ].map((node, i) => (
              <g key={node.v}>
                <rect x={node.x + 2} y="41" width="42" height="28" rx="6" fill="#1f1d2b" />
                <rect x={node.x} y="39" width="42" height="28" rx="6" fill={node.c} stroke="#1f1d2b" strokeWidth="1.8" />
                <line x1={node.x + 26} y1="39" x2={node.x + 26} y2="67" stroke="#1f1d2b" strokeWidth="1.5" />
                <text x={node.x + 13} y="53" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{node.v}</text>
                <circle cx={node.x + 34} cy="53" r="3" fill="#1f1d2b" />
                {i < 3 && (
                  <line
                    x1={node.x + 42}
                    y1="53"
                    x2={node.x + 54}
                    y2="53"
                    stroke="#1f1d2b"
                    strokeWidth="2.2"
                    className="cat-anim-dash"
                    markerEnd="url(#cat-ll-arrow)"
                  />
                )}
              </g>
            ))}
            <g className="cat-anim-window">
              <rect x="20" y="16" width="30" height="14" rx="4" fill="#fffdf7" stroke="#1f1d2b" strokeWidth="1.4" />
              <text x="35" y="23" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#c2410c">PTR</text>
              <line x1="35" y1="30" x2="35" y2="38" stroke="#1f1d2b" strokeWidth="1.6" />
            </g>
          </g>
        );

      case 'Stacks, Queues & Monotonic Structures':
        return (
          <g>
            {/* Open-top LIFO chamber */}
            <path d="M84,22 L84,84 L156,84 L156,22" fill="#fffdf7" stroke="#1f1d2b" strokeWidth="2.5" strokeLinejoin="round" />
            <CubeBar x={93} y={64} w={50} h={16} fill="#8ecbff" topFill="#ddf0ff" sideFill="#60a5fa" label="12" fontSize={9} />
            <CubeBar x={93} y={45} w={50} h={16} fill="#c3b1ff" topFill="#ece6ff" sideFill="#a78bfa" label="47" fontSize={9} />
            <g className="cat-anim-stack-pop">
              <CubeBar x={93} y={26} w={50} h={16} fill="#ffd84d" topFill="#fff4c2" sideFill="#f5b82e" label="88" fontSize={9} />
            </g>
            <text x="172" y="34" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#6d28d9">◄ TOP</text>
            <text x="45" y="56" textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#4a4760">LIFO</text>
            <path d="M58,42 L58,64" stroke="#1f1d2b" strokeWidth="1.8" className="cat-anim-dash" />
          </g>
        );

      case 'Hashing & Probabilistic Data Structures':
        return (
          <g>
            {/* Funnel */}
            <polygon points="62,22 96,22 86,58 72,58" fill="#ffe1ee" stroke="#1f1d2b" strokeWidth="1.8" strokeLinejoin="round" />
            <text x="79" y="38" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">h(k)</text>
            {/* 4 buckets */}
            {[0, 1, 2, 3].map((idx) => (
              <g key={idx}>
                <rect x="132" y={14 + idx * 19} width="78" height="15" rx="4" fill={idx === 2 ? '#8fe3a8' : '#ffffff'} stroke="#1f1d2b" strokeWidth="1.6" />
                <text x="144" y={21.5 + idx * 19} textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#4a4760">[{idx}]</text>
                {idx === 0 && <text x="174" y={21.5 + idx * 19} textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">cat</text>}
                {idx === 2 && <text x="174" y={21.5 + idx * 19} textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b" className="cat-anim-pulse-2">key!</text>}
              </g>
            ))}
            {/* Animated flying key */}
            <g className="cat-anim-hash-fly">
              <rect x="16" y="32" width="26" height="18" rx="5" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="1.8" />
              <text x="29" y="41" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">k</text>
            </g>
          </g>
        );

      case 'Binary Trees & Balanced Trees':
        return (
          <g>
            {/* Edges */}
            <line x1="120" y1="22" x2="72" y2="50" stroke="#4a4760" strokeWidth="2.2" />
            <line x1="120" y1="22" x2="168" y2="50" stroke="#4a4760" strokeWidth="2.2" />
            <line x1="72" y1="50" x2="46" y2="78" stroke="#4a4760" strokeWidth="2" />
            <line x1="72" y1="50" x2="98" y2="78" stroke="#4a4760" strokeWidth="2" />
            <line x1="168" y1="50" x2="142" y2="78" stroke="#4a4760" strokeWidth="2" />
            <line x1="168" y1="50" x2="194" y2="78" stroke="#4a4760" strokeWidth="2" />
            {/* Nodes with staggered wave highlight */}
            {[
              { x: 120, y: 22, v: 8, cls: 'cat-anim-pulse-1', fill: '#ffd84d' },
              { x: 72, y: 50, v: 4, cls: 'cat-anim-pulse-2', fill: '#8ecbff' },
              { x: 168, y: 50, v: 12, cls: 'cat-anim-pulse-3', fill: '#c3b1ff' },
              { x: 46, y: 78, v: 2, cls: 'cat-anim-pulse-4', fill: '#8fe3a8' },
              { x: 98, y: 78, v: 6, cls: '', fill: '#ffffff' },
              { x: 142, y: 78, v: 10, cls: '', fill: '#ffffff' },
              { x: 194, y: 78, v: 14, cls: '', fill: '#8fe3a8' },
            ].map((n) => (
              <g key={n.v} className={n.cls}>
                <circle cx={n.x} cy={n.y} r="12" fill={n.fill} stroke="#1f1d2b" strokeWidth="2" />
                <text x={n.x} y={n.y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{n.v}</text>
              </g>
            ))}
          </g>
        );

      case 'Heaps, Tries & Range Query Structures':
        return (
          <g>
            <polygon points="36,84 120,16 204,84" fill="rgba(255, 179, 122, 0.25)" stroke="#ffb37a" strokeWidth="1.6" strokeLinejoin="round" />
            <line x1="120" y1="28" x2="88" y2="56" stroke="#1f1d2b" strokeWidth="2" />
            <line x1="120" y1="28" x2="152" y2="56" stroke="#1f1d2b" strokeWidth="2" />
            <line x1="88" y1="56" x2="66" y2="80" stroke="#1f1d2b" strokeWidth="1.8" />
            <line x1="88" y1="56" x2="110" y2="80" stroke="#1f1d2b" strokeWidth="1.8" />
            {/* Crown on root */}
            <polygon points="111,15 113,7 117,12 120,6 123,12 127,7 129,15" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="1.2" strokeLinejoin="round" />
            <circle cx="120" cy="28" r="11" fill="#8fe3a8" stroke="#1f1d2b" strokeWidth="2" />
            <text x="120" y="28.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">3</text>
            <circle cx="88" cy="56" r="10.5" fill="#ffffff" stroke="#1f1d2b" strokeWidth="2" />
            <text x="88" y="56.5" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">9</text>
            <circle cx="152" cy="56" r="10.5" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="2" />
            <text x="152" y="56.5" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">7</text>
            <circle cx="110" cy="80" r="10" fill="#ece6ff" stroke="#1f1d2b" strokeWidth="1.8" />
            <text x="110" y="80.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">14</text>
            <g className="cat-anim-heap-up">
              <circle cx="62" cy="80" r="10.5" fill="#ff9ec4" stroke="#1f1d2b" strokeWidth="2" />
              <text x="62" y="80.5" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">5</text>
            </g>
          </g>
        );

      case 'Graph Traversal & Connectivity':
        return (
          <g>
            {/* Expanding BFS ripple ring */}
            <circle cx="56" cy="48" r="16" fill="none" stroke="#2563eb" strokeWidth="2.4" className="cat-anim-wave" />
            {/* Edges */}
            <line x1="56" y1="48" x2="112" y2="24" stroke="#4a4760" strokeWidth="2" />
            <line x1="56" y1="48" x2="112" y2="72" stroke="#4a4760" strokeWidth="2" />
            <line x1="112" y1="24" x2="178" y2="48" stroke="#4a4760" strokeWidth="2" />
            <line x1="112" y1="72" x2="178" y2="48" stroke="#4a4760" strokeWidth="2" />
            <line x1="112" y1="24" x2="112" y2="72" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="3 3" />
            {/* Nodes */}
            {[
              { x: 56, y: 48, lbl: 'A', fill: '#ffd84d', cls: 'cat-anim-pulse-1' },
              { x: 112, y: 24, lbl: 'B', fill: '#8ecbff', cls: 'cat-anim-pulse-2' },
              { x: 112, y: 72, lbl: 'C', fill: '#c3b1ff', cls: 'cat-anim-pulse-3' },
              { x: 178, y: 48, lbl: 'D', fill: '#8fe3a8', cls: 'cat-anim-pulse-4' },
            ].map((n) => (
              <g key={n.lbl} className={n.cls}>
                <circle cx={n.x} cy={n.y} r="13" fill={n.fill} stroke="#1f1d2b" strokeWidth="2.2" />
                <text x={n.x} y={n.y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{n.lbl}</text>
              </g>
            ))}
          </g>
        );

      case 'Shortest Paths, MST & Network Flow':
        return (
          <g>
            <line x1="38" y1="48" x2="104" y2="24" stroke="#94a3b8" strokeWidth="2" />
            <line x1="104" y1="24" x2="196" y2="48" stroke="#94a3b8" strokeWidth="2" />
            {/* Highlighted shortest path */}
            <line x1="38" y1="48" x2="96" y2="74" stroke="#0f8a5f" strokeWidth="3.2" className="cat-anim-dash" />
            <line x1="96" y1="74" x2="152" y2="54" stroke="#0f8a5f" strokeWidth="3.2" className="cat-anim-dash" />
            <line x1="152" y1="54" x2="196" y2="48" stroke="#0f8a5f" strokeWidth="3.2" className="cat-anim-dash" />
            {/* Weight badges */}
            {[
              { x: 68, y: 27, w: '9' },
              { x: 63, y: 69, w: '2', hi: true },
              { x: 124, y: 71, w: '1', hi: true },
              { x: 175, y: 60, w: '2', hi: true },
            ].map((b, i) => (
              <g key={i}>
                <rect x={b.x - 8} y={b.y - 7} width="16" height="14" rx="4" fill={b.hi ? '#dcf8e5' : '#ffffff'} stroke="#1f1d2b" strokeWidth="1.2" />
                <text x={b.x} y={b.y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{b.w}</text>
              </g>
            ))}
            {[
              { x: 38, y: 48, lbl: 'S', fill: '#ffd84d' },
              { x: 104, y: 24, lbl: 'A', fill: '#ffffff' },
              { x: 96, y: 74, lbl: 'B', fill: '#8fe3a8' },
              { x: 152, y: 54, lbl: 'C', fill: '#8fe3a8' },
              { x: 196, y: 48, lbl: 'T', fill: '#8ecbff' },
            ].map((n) => (
              <g key={n.lbl}>
                <circle cx={n.x} cy={n.y} r="11.5" fill={n.fill} stroke="#1f1d2b" strokeWidth="2" />
                <text x={n.x} y={n.y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{n.lbl}</text>
              </g>
            ))}
          </g>
        );

      case 'Dynamic Programming':
        return (
          <g>
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const x = 44 + c * 38;
                const y = 14 + r * 24;
                const vals = [
                  [0, 1, 2, 3],
                  [1, 1, 2, 3],
                  [2, 2, 2, 3],
                ];
                const fills = ['#ffffff', '#ddf0ff', '#ffd84d', '#8fe3a8'];
                const cls =
                  r === 2 && c === 3
                    ? 'cat-anim-pulse-4'
                    : r === 2 && c === 2
                    ? 'cat-anim-pulse-3'
                    : r === 1 && c === 2
                    ? 'cat-anim-pulse-2'
                    : r === 1 && c === 1
                    ? 'cat-anim-pulse-1'
                    : '';
                return (
                  <g key={`${r}-${c}`} className={cls}>
                    <rect
                      x={x}
                      y={y}
                      width="32"
                      height="20"
                      rx="5"
                      fill={r === 2 && c === 3 ? '#8fe3a8' : fills[(r + c) % 3]}
                      stroke="#1f1d2b"
                      strokeWidth="1.6"
                    />
                    <text x={x + 16} y={y + 10.5} textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">
                      {vals[r][c]}
                    </text>
                  </g>
                );
              })
            )}
            <path d="M108,42 L134,62" stroke="#2563eb" strokeWidth="2" className="cat-anim-dash" />
          </g>
        );

      case 'Greedy & Backtracking':
        return (
          <g>
            {/* Mini 4x4 comic chessboard */}
            <rect x="74" y="10" width="92" height="76" rx="6" fill="#1f1d2b" />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const isDark = (r + c) % 2 === 1;
                const queen = (r === 0 && c === 1) || (r === 1 && c === 3) || (r === 2 && c === 0) || (r === 3 && c === 2);
                const cls = r === 0 ? 'cat-anim-pulse-1' : r === 1 ? 'cat-anim-pulse-2' : r === 2 ? 'cat-anim-pulse-3' : 'cat-anim-pulse-4';
                return (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={76 + c * 22}
                      y={12 + r * 18}
                      width="22"
                      height="18"
                      fill={queen ? '#8fe3a8' : isDark ? '#ece6ff' : '#fffdf7'}
                      stroke="#1f1d2b"
                      strokeWidth="0.9"
                    />
                    {queen && (
                      <text
                        x={87 + c * 22}
                        y={21.5 + r * 18}
                        textAnchor="middle"
                        dominantBaseline="central"
                        fontSize="12"
                        className={cls}
                        fill="#1f1d2b"
                      >
                        ♛
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </g>
        );

      case 'String Matching, Alignment & Compression':
        return (
          <g>
            <text x="24" y="16" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#4a4760">TEXT</text>
            {'ABABAC'.split('').map((ch, i) => (
              <g key={i}>
                <rect x={24 + i * 32} y="22" width="26" height="24" rx="5" fill="#ffffff" stroke="#1f1d2b" strokeWidth="1.6" />
                <text x={37 + i * 32} y="34.5" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{ch}</text>
              </g>
            ))}
            <g className="cat-anim-pattern">
              {'ABA'.split('').map((ch, i) => (
                <g key={i}>
                  <rect x={24 + i * 32} y="54" width="26" height="24" rx="5" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="1.8" />
                  <text x={37 + i * 32} y="66.5" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{ch}</text>
                </g>
              ))}
            </g>
          </g>
        );

      case 'Number Theory, Bit Manipulation & Computational Geometry':
      default:
        return (
          <g>
            {/* Binary bit pills */}
            {[1, 0, 1, 1].map((bit, i) => (
              <g key={i} className={i === 1 ? 'cat-anim-pulse-2' : i === 3 ? 'cat-anim-pulse-4' : ''}>
                <rect
                  x={16 + i * 24}
                  y="32"
                  width="20"
                  height="28"
                  rx="5"
                  fill={bit === 1 ? '#8fe3a8' : '#ffffff'}
                  stroke="#1f1d2b"
                  strokeWidth="1.8"
                />
                <text x={26 + i * 24} y="46.5" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1f1d2b">{bit}</text>
              </g>
            ))}
            {/* Mini Convex Hull + Animated Sweep Line */}
            <polygon points="134,68 152,22 198,28 214,66 174,80" fill="rgba(142, 203, 255, 0.35)" stroke="#1f1d2b" strokeWidth="1.8" strokeLinejoin="round" />
            {[
              [134, 68],
              [152, 22],
              [198, 28],
              [214, 66],
              [174, 80],
              [172, 48],
            ].map(([px, py], i) => (
              <circle key={i} cx={px} cy={py} r="4" fill={i === 5 ? '#ff9ec4' : '#ffd84d'} stroke="#1f1d2b" strokeWidth="1.5" />
            ))}
            <line x1="132" y1="14" x2="132" y2="84" stroke="#2563eb" strokeWidth="2.2" strokeDasharray="4 3" className="cat-anim-sweep" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 240 96" className="w-full h-[94px] block select-none" aria-hidden="true">
      {renderScene()}
    </svg>
  );
};
