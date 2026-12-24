import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, FlaskConical, Gamepad2, RotateCcw } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { BlueprintTapeCorners } from './ThemeDecorations';

interface PatternNode {
  id: string;
  label: string;
  icon: string;
  hint: string;
  followUps: Array<{
    q: string;
    result: string;
    bigO: string;
    why: string;
    topicSlug: string;
    studioAlgoId: string;
    gameSlug?: string;
  }>;
}

const PATTERN_TREE: PatternNode[] = [
  {
    id: 'array',
    label: 'An array or string',
    icon: '📊',
    hint: 'Sorted, pairs, subarrays, substrings',
    followUps: [
      { q: 'It is sorted & I need a pair or target', result: 'Two Pointers / Binary Search', bigO: 'O(n) or O(log n)', why: 'Sorted order lets you eliminate half the range or pinch pointers inward.', topicSlug: 'two-pointers', studioAlgoId: 'two-pointers-two-sum', gameSlug: 'number-guess' },
      { q: 'Contiguous subarray / substring constraint', result: 'Sliding Window or Prefix Sum', bigO: 'O(n)', why: 'Grow right, shrink left for positives; use Prefix Sum + HashMap when negatives appear.', topicSlug: 'sliding-window', studioAlgoId: 'variable-sliding-window', gameSlug: 'window-slider' },
      { q: 'Next greater/smaller element or histogram', result: 'Monotonic Stack', bigO: 'O(n)', why: 'Pop elements whose answer just arrived; each index is pushed and popped once.', topicSlug: 'stack-queue', studioAlgoId: 'largest-rectangle-histogram', gameSlug: 'skyline-histogram' },
      { q: 'Find k-th smallest/largest or top-k', result: 'Heap or Quickselect', bigO: 'O(n log k) / O(n) avg', why: 'Min-heap of size k tracks streaming top-k; Quickselect discards half on average.', topicSlug: 'heap', studioAlgoId: 'quickselect', gameSlug: 'quickselect-hunter' },
    ],
  },
  {
    id: 'linked-list',
    label: 'A linked list',
    icon: '🔗',
    hint: 'Cycles, reverse, midpoint, cache',
    followUps: [
      { q: 'Detect cycle or find middle node', result: "Floyd's Fast & Slow Pointers", bigO: 'O(n) · O(1) space', why: 'Two runners at 1× and 2× speed meet inside any cycle and find the exact midpoint.', topicSlug: 'linked-list', studioAlgoId: 'floyd-cycle-detection' },
      { q: 'Design an LRU Cache in O(1)', result: 'Doubly Linked List + HashMap', bigO: 'O(1)', why: 'HashMap locates nodes instantly; doubly linked list moves to MRU and evicts LRU in O(1).', topicSlug: 'linked-list', studioAlgoId: 'lru-cache', gameSlug: 'lru-cache-bouncer' },
      { q: 'Reverse nodes or merge sorted lists', result: 'Dummy Head + Pointer Rewiring', bigO: 'O(n)', why: 'Keep a dummy head node so head updates never need special-case null checks.', topicSlug: 'linked-list', studioAlgoId: 'reverse-linked-list' },
    ],
  },
  {
    id: 'tree',
    label: 'A tree',
    icon: '🌳',
    hint: 'Paths, depths, balanced BST',
    followUps: [
      { q: 'Process level by level', result: 'Level-Order BFS (Queue)', bigO: 'O(n)', why: 'Push children into a FIFO queue tracking size = q.size() per level.', topicSlug: 'trees', studioAlgoId: 'bfs' },
      { q: 'Check balance / maintain O(log n) height', result: 'AVL / Red-Black Tree Rotations', bigO: 'O(log n)', why: 'Check balance factor |bf| > 1 and rotate LL, RR, LR, or RL.', topicSlug: 'trees', studioAlgoId: 'avl-tree', gameSlug: 'avl-architect' },
      { q: 'Mutable range sums / queries', result: 'Segment Tree or Fenwick Tree', bigO: 'O(log n)', why: 'Tree aggregates range chunks so both updates and queries stay logarithmic.', topicSlug: 'segment-fenwick', studioAlgoId: 'segment-tree', gameSlug: 'segment-tree-sniper' },
    ],
  },
  {
    id: 'graph',
    label: 'A graph, grid, or dependencies',
    icon: '🕸️',
    hint: 'Shortest paths, islands, ordering',
    followUps: [
      { q: 'Shortest path, unweighted edges / grid', result: 'BFS (Queue)', bigO: 'O(V + E)', why: 'Wavefront expansion hits every node in exact fewest-hops order.', topicSlug: 'graphs', studioAlgoId: 'bfs', gameSlug: 'maze-race' },
      { q: 'Shortest path, non-negative weights', result: "Dijkstra's Algorithm", bigO: 'O(E log V)', why: 'Min-priority queue settles closest frontier vertex first.', topicSlug: 'graphs', studioAlgoId: 'dijkstra', gameSlug: 'dijkstra-dispatch' },
      { q: 'Course prerequisites / build order', result: "Kahn's Topological Sort", bigO: 'O(V + E)', why: 'Repeatedly peel zero-indegree nodes; fewer than V popped proves a cycle.', topicSlug: 'graphs', studioAlgoId: 'kahns-topological-sort', gameSlug: 'course-scheduler' },
      { q: 'Minimum cost to connect all nodes', result: "Kruskal's MST + Union-Find", bigO: 'O(E log E)', why: 'Sort edges ascending and accept whenever endpoints are in disjoint sets.', topicSlug: 'union-find', studioAlgoId: 'kruskals-mst', gameSlug: 'kruskal-builder' },
    ],
  },
  {
    id: 'intervals',
    label: 'Intervals / meetings',
    icon: '📅',
    hint: 'Overlaps, rooms, max schedule',
    followUps: [
      { q: 'Maximize non-overlapping meetings', result: 'Greedy: Sort by End Time', bigO: 'O(n log n)', why: 'Finishing earliest leaves the largest remaining window for future events.', topicSlug: 'intervals', studioAlgoId: 'activity-selection', gameSlug: 'meeting-scheduler' },
      { q: 'Merge overlapping intervals', result: 'Sort by Start Time + Sweep', bigO: 'O(n log n)', why: 'Once sorted by start, overlaps are always adjacent.', topicSlug: 'intervals', studioAlgoId: 'activity-selection' },
    ],
  },
  {
    id: 'words',
    label: 'A bunch of words / prefixes',
    icon: '🔤',
    hint: 'Autocomplete, substring match',
    followUps: [
      { q: 'Prefix lookup / autocomplete', result: 'Trie (Prefix Tree)', bigO: 'O(L)', why: 'Shared character paths answer startsWith independent of dictionary size.', topicSlug: 'trie', studioAlgoId: 'standard-trie' },
      { q: 'Fast pattern search inside long text', result: 'KMP / Rabin-Karp', bigO: 'O(n + m)', why: 'LPS prefix table skips redundant re-comparisons on mismatch.', topicSlug: 'strings', studioAlgoId: 'kmp-search', gameSlug: 'kmp-sniper' },
    ],
  },
];

const LADDER = [
  { icon: '🔨', title: '1. Brute force', bg: '#ffe0e0', desc: 'Try every possibility directly — nested loops, all subsets, all pairs. Say it out loud with its complexity. It gives you a correctness oracle.' },
  { icon: '🔎', title: '2. Find the waste', bg: '#fff4c2', desc: 'Where does it repeat work? Re-scanning the same elements? Re-computing the same sub-answer? Searching linearly for something you saw before?' },
  { icon: '🔧', title: '3. Apply a lever', bg: '#ddf0ff', desc: 'Repeated lookups → HashMap. Contiguous rescans → sliding window / prefix sum. Repeated subproblems → memo/DP. Repeated min/max → heap.' },
  { icon: '🏆', title: '4. Optimal + trade-offs', bg: '#dcf8e5', desc: 'Explain what you traded (usually memory). Mention when brute force is actually fine (tiny n).' },
];

interface PatternFinderViewProps {
  onOpenTopic: (slug: string) => void;
  onOpenStudio: (algoId: string) => void;
  onOpenGame: (gameSlug: string) => void;
  /** When embedded inside Labs, omits the outer scroll wrapper so Labs controls page scroll. */
  embedded?: boolean;
}

export const PatternFinderView: React.FC<PatternFinderViewProps> = ({
  onOpenTopic,
  onOpenStudio,
  onOpenGame,
  embedded = false,
}) => {
  const { isDark } = useTheme();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [answerIdx, setAnswerIdx] = useState<number | null>(null);

  const selected = PATTERN_TREE.find((p) => p.id === selectedId);
  const answer = selected && answerIdx !== null ? selected.followUps[answerIdx] : undefined;

  const content = (
    <div className={embedded ? 'space-y-8 animate-fade-in' : 'max-w-5xl mx-auto space-y-8 animate-fade-in'}>
        {/* Hero */}
        <div className="card relative p-6 sm:p-8 bg-[#ece6ff] flex flex-col md:flex-row md:items-center justify-between gap-5">
          <BlueprintTapeCorners />
          <div className="space-y-2 max-w-2xl">
            <span className="pill bg-white px-3 py-1 text-xs font-mono inline-block">
              🧭 WHICH ALGO?
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#1f1d2b] leading-tight">
              Which algorithm, when?
            </h1>
            <p className="text-base text-[#4a4760]">
              The real skill isn’t memorizing 500 solutions — it’s recognizing the pattern. Answer
              two quick questions and jump straight to the right technique.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenGame('pattern-detective')}
            className="btn bg-[#ffd84d] shrink-0"
          >
            🕵️ Train with Pattern Detective
          </button>
        </div>

        {/* Interactive Pattern Finder Wizard */}
        <div className="card p-6 sm:p-7 space-y-5 bg-[#fffdf7]">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-bold text-[#1f1d2b]">🧙 The Pattern Finder</h2>
            {(selected || answer) && (
              <button
                type="button"
                onClick={() => { setSelectedId(null); setAnswerIdx(null); }}
                className="btn btn-sm bg-white"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Start Over
              </button>
            )}
          </div>

          {!selected ? (
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[#4a4760]">What does the problem give you?</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {PATTERN_TREE.map((node) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => { setSelectedId(node.id); setAnswerIdx(null); }}
                    className="card-flat card-hover p-4 bg-white text-left space-y-1.5"
                  >
                    <div className="text-2xl">{node.icon}</div>
                    <div className="font-bold text-[#1f1d2b]">{node.label}</div>
                    <div className="text-xs text-[#77738c]">{node.hint}</div>
                  </button>
                ))}
              </div>
            </div>
          ) : !answer ? (
            <div className="space-y-3">
              <button type="button" onClick={() => setSelectedId(null)} className="btn btn-sm bg-white">
                <ArrowLeft className="w-3.5 h-3.5" /> Back
              </button>
              <p className="text-base font-bold text-[#1f1d2b]">
                {selected.icon} {selected.label} — what is the core twist?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selected.followUps.map((fu, i) => (
                  <button
                    key={fu.q}
                    type="button"
                    onClick={() => setAnswerIdx(i)}
                    className="card-flat card-hover p-4 bg-[#fff4c2] text-left flex items-center justify-between gap-2 font-semibold text-[#1f1d2b]"
                  >
                    <span>{fu.q}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4 animate-fade-in">
              <div className="card-flat p-5 bg-[#dcf8e5] space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pill bg-white px-2.5 py-0.5 text-[11px] font-mono">
                    Recommended Pattern
                  </span>
                  <span className="pill bg-[#ffd84d] px-2.5 py-0.5 text-[11px] font-mono">
                    {answer.bigO}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#1f1d2b]">{answer.result}</h3>
                <p className="text-sm text-[#4a4760]">{answer.why}</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button type="button" onClick={() => onOpenTopic(answer.topicSlug)} className="btn btn-sm bg-[#ffd84d]">
                  📚 Read Topic Guide
                </button>
                <button type="button" onClick={() => onOpenStudio(answer.studioAlgoId)} className="btn btn-sm bg-[#8ecbff]">
                  <FlaskConical className="w-3.5 h-3.5" /> Open in Studio
                </button>
                {answer.gameSlug && (
                  <button type="button" onClick={() => onOpenGame(answer.gameSlug!)} className="btn btn-sm bg-[#ff9ec4]">
                    <Gamepad2 className="w-3.5 h-3.5" /> Practice Game
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* 4-Step Thinking Ladder */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-[#1f1d2b]">
            🔨 Brute force → optimal: the thinking ladder
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {LADDER.map((step) => (
              <div key={step.title} className="card p-5 space-y-2" style={{ backgroundColor: themeSurface(step.bg, isDark) }}>
                <div className="text-3xl">{step.icon}</div>
                <h3 className="font-bold text-lg text-[#1f1d2b]">{step.title}</h3>
                <p className="text-sm text-[#4a4760] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Desi Tip Callout */}
        <div className="card p-5 bg-[#fff4c2] flex items-center gap-4">
          <span className="text-3xl">💡</span>
          <p className="font-hand text-2xl text-[#1f1d2b]">
            Brute force first, then optimize! A working O(n²) explained clearly always beats
            freezing while hunting for a trick.
          </p>
        </div>
    </div>
  );

  if (embedded) return content;

  return <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">{content}</div>;
};
