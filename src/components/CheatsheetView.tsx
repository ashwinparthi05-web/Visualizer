import React from 'react';
import { Printer } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { BlueprintTapeCorners } from './ThemeDecorations';

const COLLECTIONS = [
  ['Dynamic Array', 'ArrayList<Integer>', 'vector<int>', 'list', 'Vec<i32>'],
  ['Hash Map', 'HashMap<K, V>', 'unordered_map<K, V>', 'dict', 'HashMap<K, V>'],
  ['Hash Set', 'HashSet<T>', 'unordered_set<T>', 'set', 'HashSet<T>'],
  ['Sorted Map', 'TreeMap<K, V>', 'map<K, V>', 'SortedDict', 'BTreeMap<K, V>'],
  ['Stack', 'ArrayDeque<T>', 'stack<T>', 'list (append/pop)', 'Vec<T>'],
  ['Queue', 'ArrayDeque<T>', 'queue<T>', 'collections.deque', 'VecDeque<T>'],
  ['Min-Heap', 'PriorityQueue<>', 'priority_queue<..., greater<>>', 'heapq', 'BinaryHeap<Reverse<T>>'],
  ['Max-Heap', 'PriorityQueue<>(reverseOrder)', 'priority_queue<T>', 'heapq (negate)', 'BinaryHeap<T>'],
];

const SORTING_FACTS = [
  ['Bubble Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
  ['Insertion Sort', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Yes'],
  ['Selection Sort', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'No'],
  ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
  ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', 'No'],
  ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No'],
  ['Counting Sort', 'O(n + k)', 'O(n + k)', 'O(n + k)', 'O(k)', 'Yes'],
];

export const CheatsheetView: React.FC = () => {
  const { isDark } = useTheme();
  const axisColor = isDark ? '#7FD8FF' : '#1C2129';
  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-8">
      <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
        <div className="card relative p-6 sm:p-8 bg-[#dcf8e5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <BlueprintTapeCorners />
          <div className="space-y-2">
            <span className="pill bg-white px-3 py-1 text-xs font-mono inline-block">
              📝 FRIDGE-DOOR CHEATSHEET
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#1f1d2b]">
              Quick Reference &amp; Big-O
            </h1>
            <p className="text-base text-[#4a4760]">
              Java ↔ C++ ↔ Python ↔ Rust collections, sorting facts, and constraint limits.
            </p>
          </div>
          <button type="button" onClick={() => window.print()} className="btn bg-white shrink-0">
            <Printer className="w-4 h-4" /> Print Sheet
          </button>
        </div>

        {/* Big-O Tiers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-4 bg-[#dcf8e5]">
            <div className="font-bold text-lg">🟢 Great</div>
            <div className="font-mono text-xs font-bold mt-1">O(1), O(log n), O(n)</div>
            <p className="text-xs text-[#4a4760] mt-1">Handles n ≥ 10⁶ effortlessly.</p>
          </div>
          <div className="card p-4 bg-[#fff4c2]">
            <div className="font-bold text-lg">🟡 Fine</div>
            <div className="font-mono text-xs font-bold mt-1">O(n log n)</div>
            <p className="text-xs text-[#4a4760] mt-1">The sorting barrier; safe up to ~2×10⁵.</p>
          </div>
          <div className="card p-4 bg-[#ffe8d6]">
            <div className="font-bold text-lg">🟠 Careful</div>
            <div className="font-mono text-xs font-bold mt-1">O(n²)</div>
            <p className="text-xs text-[#4a4760] mt-1">OK for n ≤ 5,000, TLE beyond 10⁴.</p>
          </div>
          <div className="card p-4 bg-[#ffe0e0]">
            <div className="font-bold text-lg">🔴 Tiny n Only</div>
            <div className="font-mono text-xs font-bold mt-1">O(2ⁿ), O(n!)</div>
            <p className="text-xs text-[#4a4760] mt-1">n ≤ 20 or n ≤ 10 — signals DP or pruning.</p>
          </div>
        </div>

        {/* Big-O Growth Curve SVG */}
        <div className="card p-6 bg-[#fffdf7]">
          <h2 className="text-xl font-bold text-[#1f1d2b] mb-3">📈 How fast things grow</h2>
          <svg viewBox="0 0 640 200" className="w-full h-auto">
            <line x1="40" y1="170" x2="620" y2="170" stroke={axisColor} strokeWidth="2" />
            <line x1="40" y1="170" x2="40" y2="16" stroke={axisColor} strokeWidth="2" />
            <path d="M40 162 L610 162" fill="none" stroke={isDark ? '#5CE1C6' : '#5B8A8C'} strokeWidth="2.8" />
            <path d="M40 162 Q180 140 610 132" fill="none" stroke={isDark ? '#7FD8FF' : '#2C6473'} strokeWidth="2.8" />
            <path d="M40 162 L610 92" fill="none" stroke={isDark ? '#9FB9E8' : '#8C3F2E'} strokeWidth="2.8" />
            <path d="M40 162 Q350 110 610 38" fill="none" stroke={isDark ? '#F2B84B' : '#E6A832'} strokeWidth="2.8" />
            <path d="M40 162 Q220 155 340 20" fill="none" stroke={isDark ? '#FF9466' : '#D9533F'} strokeWidth="2.8" />
            <text x="560" y="156" className="font-mono text-[11px] font-bold" fill={isDark ? '#5CE1C6' : '#5B8A8C'}>O(1)</text>
            <text x="545" y="126" className="font-mono text-[11px] font-bold" fill={isDark ? '#7FD8FF' : '#2C6473'}>O(log n)</text>
            <text x="560" y="86" className="font-mono text-[11px] font-bold" fill={isDark ? '#9FB9E8' : '#8C3F2E'}>O(n)</text>
            <text x="520" y="34" className="font-mono text-[11px] font-bold" fill={isDark ? '#F2B84B' : '#B87E1A'}>O(n log n)</text>
            <text x="348" y="26" className="font-mono text-[11px] font-bold" fill={isDark ? '#FF9466' : '#D9533F'}>O(n²) / O(2ⁿ)</text>
          </svg>
        </div>

        {/* Multi-Language Collections */}
        <div className="card overflow-hidden">
          <div className="px-5 py-3.5 bg-[#ece6ff] border-b-2 border-[#1f1d2b] font-bold text-lg">
            ☕⚡ Multi-Language Collections
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-[#fffdf7] border-b-2 border-[#1f1d2b] font-mono text-[11px] uppercase">
                <tr>
                  <th className="p-3">Structure</th>
                  <th className="p-3">Java</th>
                  <th className="p-3">C++ STL</th>
                  <th className="p-3">Python</th>
                  <th className="p-3">Rust</th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs">
                {COLLECTIONS.map((row) => (
                  <tr key={row[0]} className="border-b border-[#e7e4f0] hover:bg-[#fff4c2]/40">
                    <td className="p-3 font-sans font-bold text-[#1f1d2b]">{row[0]}</td>
                    <td className="p-3 text-[#2251c7]">{row[1]}</td>
                    <td className="p-3 text-[#8b3fd9]">{row[2]}</td>
                    <td className="p-3 text-[#0f8a5f]">{row[3]}</td>
                    <td className="p-3 text-[#c2410c]">{row[4]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sorting Facts */}
        <div className="card overflow-hidden">
          <div className="px-5 py-3.5 bg-[#ddf0ff] border-b-2 border-[#1f1d2b] font-bold text-lg">
            📶 Sorting Facts Matrix
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-left">
              <thead className="bg-[#fffdf7] border-b-2 border-[#1f1d2b] font-mono text-[11px] uppercase">
                <tr>
                  <th className="p-3">Algorithm</th>
                  <th className="p-3">Best</th>
                  <th className="p-3">Average</th>
                  <th className="p-3">Worst</th>
                  <th className="p-3">Space</th>
                  <th className="p-3">Stable?</th>
                </tr>
              </thead>
              <tbody className="font-mono text-xs tabular-nums">
                {SORTING_FACTS.map((row) => (
                  <tr key={row[0]} className="border-b border-[#e7e4f0] hover:bg-[#dcf8e5]/40">
                    <td className="p-3 font-sans font-bold text-[#1f1d2b]">{row[0]}</td>
                    <td className="p-3 text-[#0f8a5f]">{row[1]}</td>
                    <td className="p-3 text-[#0b7fb3]">{row[2]}</td>
                    <td className="p-3 text-[#c2410c]">{row[3]}</td>
                    <td className="p-3">{row[4]}</td>
                    <td className="p-3">{row[5]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
