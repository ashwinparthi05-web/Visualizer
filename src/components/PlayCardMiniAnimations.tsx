import React from 'react';
import { MiniGameSlug } from '../games/gameCatalog';
import { CategoryAnimationPreview } from './CategoryMiniAnimations';

const INK = '#1f1d2b';

export const PlayCardAnimationPreview: React.FC<{ slug: MiniGameSlug; category: string }> = ({
  slug,
  category,
}) => {
  const renderScene = () => {
    switch (slug) {
      case 'coin-change':
        return (
          <g>
            <rect x="52" y="64" width="136" height="10" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />
            {[
              { cx: 80, lbl: '1', bg: '#ffd84d', cls: 'cat-anim-pulse-1' },
              { cx: 120, lbl: '3', bg: '#8fe3a8', cls: 'play-anim-coin' },
              { cx: 160, lbl: '4', bg: '#ffb37a', cls: 'cat-anim-pulse-3' },
            ].map((c) => (
              <g key={c.lbl} className={c.cls}>
                <circle cx={c.cx} cy="48" r="16" fill={c.bg} stroke={INK} strokeWidth="2" />
                <circle cx={c.cx} cy="48" r="11" fill="none" stroke={INK} strokeWidth="1" strokeDasharray="2 2" />
                <text x={c.cx} y="49" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>
                  {c.lbl}
                </text>
              </g>
            ))}
          </g>
        );

      case 'big-o-battle':
        return (
          <g>
            {/* Stopwatch dial */}
            <rect x="108" y="8" width="24" height="7" rx="3" fill="#ffd84d" stroke={INK} strokeWidth="1.6" />
            <circle cx="120" cy="48" r="30" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
            <path d="M98 62 A25 25 0 0 1 120 23" fill="none" stroke="#8fe3a8" strokeWidth="5" strokeLinecap="round" />
            <path d="M120 23 A25 25 0 0 1 142 62" fill="none" stroke="#ff7a7a" strokeWidth="5" strokeLinecap="round" />
            <g className="play-anim-needle">
              <line x1="120" y1="48" x2="120" y2="24" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </g>
            <circle cx="120" cy="48" r="4.5" fill="#ffd84d" stroke={INK} strokeWidth="1.6" />
            <text x="52" y="50" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#0f8a5f">O(log n)</text>
            <text x="190" y="50" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#b91c1c">O(n²)</text>
          </g>
        );

      case 'pattern-detective':
        return (
          <g>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={30 + i * 62}
                y={26}
                width={52}
                height={38}
                rx="8"
                fill={i === 1 ? '#dcf8e5' : '#ffffff'}
                stroke={INK}
                strokeWidth="1.8"
              />
            ))}
            <text x="56" y="46" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>WIN</text>
            <text x="118" y="46" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#0f8a5f">BFS</text>
            <text x="180" y="46" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>DP</text>
            <g className="cat-anim-lens">
              <circle cx="120" cy="44" r="19" fill="rgba(196,181,253,0.32)" stroke={INK} strokeWidth="2.4" />
              <line x1="134" y1="58" x2="146" y2="70" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
            </g>
          </g>
        );

      case 'number-guess':
        return (
          <g>
            <line x1="24" y1="54" x2="216" y2="54" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            {[1, 2, 3, 4, 5, 6, 7].map((n, i) => (
              <g key={n}>
                <circle
                  cx={36 + i * 28}
                  cy="54"
                  r={n === 4 ? 12 : 9}
                  fill={n === 4 ? '#ffd84d' : n < 4 ? '#ece6ff' : '#8fe3a8'}
                  stroke={INK}
                  strokeWidth="1.8"
                />
                <text x={36 + i * 28} y="54.5" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>
                  {n}
                </text>
              </g>
            ))}
            <g className="cat-anim-lens">
              <rect x="104" y="14" width="32" height="16" rx="6" fill="#8ecbff" stroke={INK} strokeWidth="1.6" />
              <text x="120" y="22.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>MID</text>
              <line x1="120" y1="30" x2="120" y2="40" stroke={INK} strokeWidth="2" />
            </g>
          </g>
        );

      case 'bracket-rush':
        return (
          <g>
            <path d="M84 18 L84 74 L156 74 L156 18" fill="#fffdf7" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="94" y="54" width="52" height="16" rx="5" fill="#8ecbff" stroke={INK} strokeWidth="1.6" />
            <text x="120" y="62.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>{'{ }'}</text>
            <rect x="94" y="34" width="52" height="16" rx="5" fill="#c3b1ff" stroke={INK} strokeWidth="1.6" />
            <text x="120" y="42.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>{'[ ]'}</text>
            <g className="cat-anim-stack-pop">
              <rect x="94" y="14" width="52" height="16" rx="5" fill="#ffd84d" stroke={INK} strokeWidth="1.6" />
              <text x="120" y="22.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>{'( )'}</text>
            </g>
          </g>
        );

      case 'hanoi':
        return (
          <g>
            {/* Base */}
            <rect x="24" y="70" width="192" height="8" rx="4" fill="#ffb37a" stroke={INK} strokeWidth="1.8" />
            {/* 3 Pegs */}
            {[58, 120, 182].map((px) => (
              <rect key={px} x={px - 3} y="22" width="6" height="48" rx="3" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />
            ))}
            {/* Bottom & middle disks */}
            <rect x="34" y="58" width="48" height="11" rx="5" fill="#8ecbff" stroke={INK} strokeWidth="1.6" />
            <rect x="40" y="46" width="36" height="11" rx="5" fill="#8fe3a8" stroke={INK} strokeWidth="1.6" />
            {/* Animated hopping top disk */}
            <g className="play-anim-disk">
              <rect x="46" y="34" width="24" height="11" rx="5" fill="#ffd84d" stroke={INK} strokeWidth="1.6" />
            </g>
          </g>
        );

      case 'n-queens':
        return (
          <g>
            <rect x="78" y="8" width="84" height="72" rx="6" fill={INK} />
            {[0, 1, 2, 3].map((r) =>
              [0, 1, 2, 3].map((c) => {
                const queen = (r === 0 && c === 1) || (r === 1 && c === 3) || (r === 2 && c === 0) || (r === 3 && c === 2);
                const cls = ['cat-anim-pulse-1', 'cat-anim-pulse-2', 'cat-anim-pulse-3', 'cat-anim-pulse-4'][r];
                return (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={80 + c * 20}
                      y={10 + r * 17}
                      width="20"
                      height="17"
                      fill={queen ? '#ffd84d' : (r + c) % 2 === 1 ? '#ece6ff' : '#fffdf7'}
                      stroke={INK}
                      strokeWidth="0.9"
                    />
                    {queen && (
                      <text x={90 + c * 20} y={19 + r * 17} textAnchor="middle" dominantBaseline="central" fontSize="11" className={cls} fill={INK}>
                        ♛
                      </text>
                    )}
                  </g>
                );
              })
            )}
          </g>
        );

      case 'maze-race':
        return (
          <g>
            {[0, 1, 2, 3, 4].map((c) =>
              [0, 1, 2].map((r) => {
                const wall = (c === 1 && r === 1) || (c === 3 && r === 0) || (c === 3 && r === 1);
                const bfs = (c === 0 && r === 0) || (c === 1 && r === 0) || (c === 2 && r === 0) || (c === 2 && r === 1) || (c === 2 && r === 2) || (c === 3 && r === 2) || (c === 4 && r === 2);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={50 + c * 28}
                    y={14 + r * 20}
                    width="24"
                    height="16"
                    rx="4"
                    fill={wall ? '#4a4760' : bfs ? '#8fe3a8' : '#ffffff'}
                    stroke={INK}
                    strokeWidth="1.4"
                    className={bfs ? `cat-anim-pulse-${(c % 4) + 1}` : undefined}
                  />
                );
              })
            )}
          </g>
        );

      case 'bit-flipper':
        return (
          <g>
            {[1, 0, 1, 1, 0, 1].map((bit, i) => (
              <g key={i} className={i % 2 === 1 ? 'cat-anim-pulse-2' : 'cat-anim-pulse-4'}>
                <rect
                  x={28 + i * 32}
                  y="24"
                  width="24"
                  height="38"
                  rx="7"
                  fill={bit ? '#8fe3a8' : '#ffffff'}
                  stroke={INK}
                  strokeWidth="2"
                />
                <text x={40 + i * 32} y="43.5" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>
                  {bit}
                </text>
              </g>
            ))}
          </g>
        );

      case 'heap-builder':
        return (
          <g>
            <line x1="120" y1="22" x2="78" y2="54" stroke={INK} strokeWidth="2" />
            <line x1="120" y1="22" x2="162" y2="54" stroke={INK} strokeWidth="2" />
            <circle cx="120" cy="22" r="13" fill="#8fe3a8" stroke={INK} strokeWidth="2" />
            <text x="120" y="23" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>2</text>
            <circle cx="162" cy="54" r="12" fill="#ffd84d" stroke={INK} strokeWidth="2" />
            <text x="162" y="55" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>9</text>
            <g className="cat-anim-heap-up">
              <circle cx="78" cy="54" r="12" fill="#ff9ec4" stroke={INK} strokeWidth="2" />
              <text x="78" y="55" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>5</text>
            </g>
          </g>
        );

      case 'world-stack':
        return (
          <g>
            <path d="M84 18 L84 74 L156 74 L156 18" fill="#fffdf7" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="94" y="54" width="52" height="16" rx="5" fill="#ffb37a" stroke={INK} strokeWidth="1.6" />
            <rect x="94" y="34" width="52" height="16" rx="5" fill="#ffd84d" stroke={INK} strokeWidth="1.6" />
            <g className="cat-anim-stack-pop">
              <rect x="94" y="14" width="52" height="16" rx="5" fill="#ff7a7a" stroke={INK} strokeWidth="1.6" />
            </g>
          </g>
        );

      case 'world-queue':
        return (
          <g>
            <line x1="12" y1="62" x2="228" y2="62" stroke={INK} strokeWidth="3" />
            <g className="play-anim-train">
              {[
                { x: 42, bg: '#8ecbff', lbl: '1' },
                { x: 96, bg: '#8fe3a8', lbl: '2' },
                { x: 150, bg: '#ffd84d', lbl: '3' },
              ].map((car) => (
                <g key={car.lbl}>
                  <rect x={car.x} y="30" width="46" height="28" rx="7" fill={car.bg} stroke={INK} strokeWidth="2" />
                  <circle cx={car.x + 12} cy="62" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
                  <circle cx={car.x + 34} cy="62" r="5" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
                  <text x={car.x + 23} y="44.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>
                    {car.lbl}
                  </text>
                </g>
              ))}
            </g>
          </g>
        );

      case 'world-recursion':
        return (
          <g>
            {[0, 1, 2].map((i) => (
              <rect
                key={i}
                x={38 + i * 24}
                y={16 + i * 16}
                width={116 - i * 16}
                height={20}
                rx="6"
                fill={['#ffe1ee', '#ece6ff', '#ffd84d'][i]}
                stroke={INK}
                strokeWidth="1.8"
                className={`cat-anim-pulse-${i + 1}`}
              />
            ))}
            <text x="96" y="26.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>f(3)</text>
            <text x="112" y="42.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>f(2)</text>
            <text x="128" y="58.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>f(1)</text>
          </g>
        );

      case 'lru-cache-bouncer':
        return (
          <g>
            {[
              { x: 24, lbl: 'A', bg: '#8fe3a8', cls: 'cat-anim-pulse-1' },
              { x: 80, lbl: 'B', bg: '#8ecbff', cls: 'cat-anim-pulse-2' },
              { x: 136, lbl: 'C', bg: '#ffd84d', cls: 'cat-anim-pulse-3' },
            ].map((slot) => (
              <g key={slot.lbl} className={slot.cls}>
                <rect x={slot.x} y="24" width="44" height="40" rx="8" fill={slot.bg} stroke={INK} strokeWidth="2" />
                <text x={slot.x + 22} y="44.5" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>
                  {slot.lbl}
                </text>
              </g>
            ))}
            <g className="oop-anim-snap">
              <rect x="190" y="28" width="32" height="32" rx="8" fill="#ff9ec4" stroke={INK} strokeWidth="2" />
              <text x="206" y="44.5" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>D</text>
            </g>
            <text x="46" y="75" textAnchor="middle" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#0f8a5f">MRU</text>
            <text x="158" y="75" textAnchor="middle" fontSize="7" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#b91c1c">LRU</text>
          </g>
        );

      case 'skyline-histogram':
        return (
          <g>
            {[28, 52, 60, 44, 24, 38].map((h, i) => (
              <rect
                key={i}
                x={40 + i * 28}
                y={74 - h}
                width="22"
                height={h}
                rx="3"
                fill={i >= 1 && i <= 3 ? '#c3b1ff' : '#e2e8f0'}
                stroke={INK}
                strokeWidth="1.6"
              />
            ))}
            <rect
              x="68"
              y="30"
              width="78"
              height="44"
              rx="4"
              fill="rgba(143,227,168,0.45)"
              stroke="#0f8a5f"
              strokeWidth="2.2"
              strokeDasharray="4 2"
              className="cat-anim-pulse-2"
            />
          </g>
        );

      case 'avl-architect':
        return (
          <g>
            <line x1="120" y1="22" x2="78" y2="54" stroke={INK} strokeWidth="2" />
            <line x1="120" y1="22" x2="162" y2="54" stroke={INK} strokeWidth="2" />
            <circle cx="120" cy="22" r="13" fill="#ffd84d" stroke={INK} strokeWidth="2" />
            <text x="120" y="23" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>bf:0</text>
            <circle cx="78" cy="54" r="12" fill="#8fe3a8" stroke={INK} strokeWidth="2" className="cat-anim-pulse-2" />
            <circle cx="162" cy="54" r="12" fill="#8ecbff" stroke={INK} strokeWidth="2" className="cat-anim-pulse-3" />
            <path d="M98 14 Q120 4 142 14" fill="none" stroke="#2251c7" strokeWidth="2" className="cat-anim-dash" />
          </g>
        );

      case 'segment-tree-sniper':
        return (
          <g>
            <rect x="44" y="14" width="152" height="18" rx="6" fill="#ece6ff" stroke={INK} strokeWidth="1.6" />
            <rect x="44" y="38" width="72" height="18" rx="6" fill="#8fe3a8" stroke={INK} strokeWidth="1.8" className="cat-anim-pulse-2" />
            <rect x="124" y="38" width="72" height="18" rx="6" fill="#ffd84d" stroke={INK} strokeWidth="1.8" className="cat-anim-pulse-3" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={44 + i * 40} y="62" width="32" height="16" rx="5" fill="#ffffff" stroke={INK} strokeWidth="1.4" />
            ))}
          </g>
        );

      case 'course-scheduler':
        return (
          <g>
            <path d="M62 44 L96 44" stroke={INK} strokeWidth="2" className="cat-anim-dash" />
            <path d="M144 44 L178 44" stroke={INK} strokeWidth="2" className="cat-anim-dash" />
            {[
              { x: 18, lbl: '101', bg: '#8fe3a8', cls: 'cat-anim-pulse-1' },
              { x: 96, lbl: '201', bg: '#8ecbff', cls: 'cat-anim-pulse-2' },
              { x: 174, lbl: '301', bg: '#ffd84d', cls: 'cat-anim-pulse-3' },
            ].map((n) => (
              <g key={n.lbl} className={n.cls}>
                <rect x={n.x} y="28" width="48" height="32" rx="8" fill={n.bg} stroke={INK} strokeWidth="2" />
                <text x={n.x + 24} y="44.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>
                  {n.lbl}
                </text>
              </g>
            ))}
          </g>
        );

      case 'dijkstra-dispatch':
        return (
          <g>
            <line x1="44" y1="44" x2="112" y2="24" stroke="#94a3b8" strokeWidth="2" />
            <line x1="44" y1="44" x2="112" y2="64" stroke="#0f8a5f" strokeWidth="3" className="cat-anim-dash" />
            <line x1="112" y1="64" x2="196" y2="44" stroke="#0f8a5f" strokeWidth="3" className="cat-anim-dash" />
            <circle cx="44" cy="44" r="13" fill="#ffd84d" stroke={INK} strokeWidth="2" />
            <text x="44" y="45" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="800" fill={INK}>S</text>
            <circle cx="112" cy="64" r="12" fill="#8fe3a8" stroke={INK} strokeWidth="2" className="cat-anim-pulse-2" />
            <text x="112" y="65" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="800" fill={INK}>2</text>
            <circle cx="196" cy="44" r="13" fill="#8ecbff" stroke={INK} strokeWidth="2" className="cat-anim-pulse-3" />
            <text x="196" y="45" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="800" fill={INK}>T</text>
          </g>
        );

      case 'kruskal-builder':
        return (
          <g>
            <line x1="48" y1="62" x2="108" y2="22" stroke="#0f8a5f" strokeWidth="3" className="cat-anim-dash" />
            <line x1="108" y1="22" x2="168" y2="62" stroke="#0f8a5f" strokeWidth="3" className="cat-anim-dash" />
            <line x1="48" y1="62" x2="168" y2="62" stroke="#dc2626" strokeWidth="2" strokeDasharray="4 3" />
            {[[48, 62], [108, 22], [168, 62]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="11" fill="#ffd84d" stroke={INK} strokeWidth="2" />
            ))}
          </g>
        );

      case 'knapsack-vault':
        return (
          <g>
            <rect x="64" y="28" width="112" height="46" rx="12" fill="#ffb37a" stroke={INK} strokeWidth="2.2" />
            <path d="M96 28 C96 14 144 14 144 28" fill="none" stroke={INK} strokeWidth="3" />
            <g className="play-anim-coin">
              <rect x="92" y="38" width="22" height="22" rx="6" fill="#ffd84d" stroke={INK} strokeWidth="1.6" />
              <text x="103" y="49.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fill={INK}>💎</text>
            </g>
            <rect x="124" y="40" width="24" height="20" rx="5" fill="#8fe3a8" stroke={INK} strokeWidth="1.6" className="cat-anim-pulse-2" />
            <text x="136" y="50.5" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>DP</text>
          </g>
        );

      case 'meeting-scheduler':
        return (
          <g>
            <line x1="22" y1="70" x2="218" y2="70" stroke={INK} strokeWidth="1.8" />
            <rect x="26" y="18" width="66" height="16" rx="6" fill="#8fe3a8" stroke={INK} strokeWidth="1.6" className="cat-anim-pulse-1" />
            <rect x="64" y="40" width="84" height="16" rx="6" fill="#ffe0e0" stroke={INK} strokeWidth="1.6" strokeDasharray="3 2" />
            <rect x="100" y="18" width="54" height="16" rx="6" fill="#ffd84d" stroke={INK} strokeWidth="1.6" className="cat-anim-pulse-2" />
            <rect x="162" y="18" width="52" height="16" rx="6" fill="#8ecbff" stroke={INK} strokeWidth="1.6" className="cat-anim-pulse-3" />
          </g>
        );

      case 'kmp-sniper':
        return (
          <g>
            {'ABABA'.split('').map((ch, i) => (
              <g key={i}>
                <rect x={40 + i * 32} y="16" width="26" height="24" rx="5" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
                <text x={53 + i * 32} y="28.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>{ch}</text>
              </g>
            ))}
            <g className="cat-anim-pattern">
              {'ABA'.split('').map((ch, i) => (
                <g key={i}>
                  <rect x={40 + i * 32} y="48" width="26" height="24" rx="5" fill="#c3b1ff" stroke={INK} strokeWidth="1.6" />
                  <text x={53 + i * 32} y="60.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>{ch}</text>
                </g>
              ))}
            </g>
          </g>
        );

      case 'probing-arcade':
        return (
          <g>
            {[0, 1, 2, 3, 4].map((i) => (
              <g key={i}>
                <rect
                  x={28 + i * 38}
                  y="32"
                  width="32"
                  height="32"
                  rx="7"
                  fill={i === 1 ? '#ff9ec4' : i === 3 ? '#8fe3a8' : '#ffffff'}
                  stroke={INK}
                  strokeWidth="1.8"
                  className={i === 3 ? 'cat-anim-pulse-3' : undefined}
                />
                <text x={44 + i * 38} y="48.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>
                  [{i}]
                </text>
              </g>
            ))}
            <path d="M82 30 Q120 8 158 30" fill="none" stroke="#2251c7" strokeWidth="2.2" className="cat-anim-dash" />
          </g>
        );

      case 'quickselect-hunter':
        return (
          <g>
            {[28, 42, 62, 36, 52].map((h, i) => (
              <rect
                key={i}
                x={42 + i * 32}
                y={72 - h}
                width="24"
                height={h}
                rx="4"
                fill={i === 2 ? '#ffd84d' : i < 2 ? '#8ecbff' : '#e2e8f0'}
                stroke={INK}
                strokeWidth="1.8"
                className={i === 2 ? 'cat-anim-pulse-2' : undefined}
              />
            ))}
            <text x="118" y="10" textAnchor="middle" fontSize="8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#c2410c">PIVOT</text>
          </g>
        );

      case 'swap-referee':
        return (
          <g>
            <g className="cat-anim-swap-l">
              <rect x="64" y="20" width="32" height="52" rx="6" fill="#ffd84d" stroke={INK} strokeWidth="2" />
              <text x="80" y="46.5" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>9</text>
            </g>
            <g className="cat-anim-swap-r">
              <rect x="114" y="40" width="32" height="32" rx="6" fill="#ff9ec4" stroke={INK} strokeWidth="2" />
              <text x="130" y="56.5" textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>3</text>
            </g>
          </g>
        );

      case 'window-slider':
        return (
          <g>
            {[4, 7, 2, 9, 5, 3].map((n, i) => (
              <g key={i}>
                <rect x={28 + i * 31} y="34" width="25" height="30" rx="5" fill={i < 3 ? '#8fe3a8' : '#e2e8f0'} stroke={INK} strokeWidth="1.6" />
                <text x={40.5 + i * 31} y="49.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={INK}>{n}</text>
              </g>
            ))}
            <g className="cat-anim-window">
              <rect x="24" y="26" width="95" height="46" rx="8" fill="rgba(143,227,168,0.28)" stroke="#0f8a5f" strokeWidth="2.4" strokeDasharray="5 3" />
            </g>
          </g>
        );

      default:
        return null;
    }
  };

  const scene = renderScene();
  if (!scene) {
    return (
      <div className="w-full h-[88px] overflow-hidden flex items-center justify-center">
        <CategoryAnimationPreview category={category} />
      </div>
    );
  }

  return (
    <svg viewBox="0 0 240 88" className="w-full h-[88px] block select-none" aria-hidden="true">
      {scene}
    </svg>
  );
};
