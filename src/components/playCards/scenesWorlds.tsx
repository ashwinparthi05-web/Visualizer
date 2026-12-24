import React from 'react';
import {
  CartoonFace,
  ComicPop,
  DAY_BERRY,
  DAY_CORAL,
  DAY_CREAM,
  DAY_GRAPE,
  DAY_INK,
  DAY_MINT,
  DAY_PEACH,
  DAY_SKY,
  DAY_SUN,
  DaySkyBackdrop,
  LightningBolt,
  NIGHT_AMBER,
  NIGHT_CORAL,
  NIGHT_CYAN,
  NIGHT_MINT,
  NIGHT_PANEL,
  NIGHT_ROSE,
  NIGHT_VIOLET,
  NIGHT_WHITE,
  NightSkyBackdrop,
  PuffCluster,
  TwinkleStar,
} from './playCardShared';

export const WORLD_SCENES: Record<string, (isDark: boolean) => React.ReactNode> = {
  /* 1. ARRAY FOREST */
  'world-array': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_MINT} />
        <rect x="18" y="88" width="204" height="6" rx="3" fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="1.5" />
        {/* Glowing cyber pine silhouettes */}
        {[40, 120, 200].map((tx, i) => (
          <g key={tx} className={`pc-jump-${i + 1}`}>
            <rect x={tx - 3} y="70" width="6" height="18" fill="#18324f" stroke={NIGHT_MINT} strokeWidth="1" />
            <polygon points={`${tx},34 ${tx - 16},72 ${tx + 16},72`} fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="1.6" strokeLinejoin="round" />
            <text x={tx} y="63" textAnchor="middle" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>
              [{i * 2}]
            </text>
          </g>
        ))}
        {/* Floating firefly index orb zooming across grove */}
        <g className="pc-plane pc-hover-fast">
          <circle cx="70" cy="40" r="8" fill={NIGHT_AMBER} opacity="0.24" />
          <circle cx="70" cy="40" r="4.5" fill={NIGHT_AMBER} stroke={NIGHT_WHITE} strokeWidth="1" />
        </g>
        <ComicPop x={182} y={24} text="O(1)" dark fill="#0d2a3d" textColor={NIGHT_MINT} rotate={6} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#c9f2d5" />
        <rect x="14" y="88" width="212" height="10" rx="5" fill="#7fc896" stroke={DAY_INK} strokeWidth="1.8" />
        {[44, 120, 196].map((tx, i) => (
          <g key={tx} className={`pc-jump-${i + 1}`}>
            <rect x={tx - 4} y="68" width="8" height="20" rx="2" fill="#a87042" stroke={DAY_INK} strokeWidth="1.6" />
            <circle cx={tx} cy="56" r="18" fill={i === 1 ? DAY_MINT : '#63c486'} stroke={DAY_INK} strokeWidth="2" />
            <text x={tx} y="57" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
              [{i}]
            </text>
          </g>
        ))}
        {/* Bouncy smiling acorn hopping across */}
        <g className="pc-hop pc-hover-fast">
          <circle cx="80" cy="78" r="9.5" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.8" />
          <path d="M71 74 Q80 65 89 74 Z" fill="#a87042" stroke={DAY_INK} strokeWidth="1.5" />
          <CartoonFace cx={80} cy={79} scale={0.5} mood="grin" />
        </g>
        <ComicPop x={50} y={24} text="O(1)!" fill={DAY_SUN} rotate={-9} />
      </g>
    ),

  /* 2. STACK VOLCANO */
  'world-stack': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_CORAL} />
        {/* Plasma volcano cone */}
        <polygon points="56,96 96,42 144,42 184,96" fill={NIGHT_PANEL} stroke={NIGHT_CORAL} strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="120" cy="42" rx="24" ry="6" fill="#3a1614" stroke={NIGHT_AMBER} strokeWidth="1.8" />
        {/* Glowing lava-ring blocks erupting */}
        {[
          { x: 102, bg: NIGHT_CORAL, cls: 'pc-erupt-1' },
          { x: 120, bg: NIGHT_AMBER, cls: 'pc-erupt-2' },
          { x: 136, bg: NIGHT_ROSE, cls: 'pc-erupt-3' },
        ].map((b, i) => (
          <g key={i} className={`${b.cls} pc-hover-fast`}>
            <rect x={b.x - 10} y="30" width="20" height="10" rx="3" fill={NIGHT_PANEL} stroke={b.bg} strokeWidth="1.8" />
          </g>
        ))}
        <CartoonFace cx={120} cy={72} scale={0.95} color={NIGHT_AMBER} mood="grin" />
        <ComicPop x={46} y={32} text="LIFO!" dark fill="#2b1716" textColor={NIGHT_CORAL} rotate={-8} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ffd4bc" />
        <polygon points="54,98 94,44 146,44 186,98" fill="#a86852" stroke={DAY_INK} strokeWidth="2.3" strokeLinejoin="round" />
        <ellipse cx="120" cy="44" rx="26" ry="7" fill={DAY_CORAL} stroke={DAY_INK} strokeWidth="2" />
        <CartoonFace cx={120} cy={74} scale={1} mood="wow" cheekColor={DAY_PEACH} />
        {[
          { x: 100, bg: DAY_SUN, cls: 'pc-erupt-1' },
          { x: 120, bg: DAY_CORAL, cls: 'pc-erupt-2' },
          { x: 140, bg: DAY_PEACH, cls: 'pc-erupt-3' },
        ].map((b, i) => (
          <rect key={i} x={b.x - 11} y="30" width="22" height="11" rx="4" fill={b.bg} stroke={DAY_INK} strokeWidth="1.8" className={`${b.cls} pc-hover-fast`} />
        ))}
        <PuffCluster x={100} y={32} fill="#ffe8d6" stroke={DAY_INK} />
        <ComicPop x={188} y={26} text="POP!" fill={DAY_SUN} rotate={9} />
      </g>
    ),

  /* 3. QUEUE RAILWAY */
  'world-queue': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CYAN} />
        {/* Glowing maglev track */}
        <line x1="8" y1="82" x2="232" y2="82" stroke={NIGHT_CYAN} strokeWidth="2.5" />
        <line x1="8" y1="86" x2="232" y2="86" stroke={NIGHT_MINT} strokeWidth="1.2" className="pc-dash-fast" />
        {/* Cyber bullet-pod train zipping along */}
        <g className="pc-bullet-night pc-hover-fast">
          {[
            { x: 42, lbl: '1', col: NIGHT_CYAN },
            { x: 96, lbl: '2', col: NIGHT_MINT },
            { x: 150, lbl: '3', col: NIGHT_AMBER },
          ].map((car, i) => (
            <g key={car.lbl}>
              <rect x={car.x} y="48" width="46" height="28" rx="9" fill={NIGHT_PANEL} stroke={car.col} strokeWidth="2" />
              <circle cx={car.x + 12} cy="80" r="5" fill="#061426" stroke={car.col} strokeWidth="1.6" />
              <circle cx={car.x + 34} cy="80" r="5" fill="#061426" stroke={car.col} strokeWidth="1.6" />
              {i === 2 ? (
                <CartoonFace cx={car.x + 23} cy={62} scale={0.75} color={car.col} mood="happy" />
              ) : (
                <text x={car.x + 23} y="62.5" textAnchor="middle" dominantBaseline="central" fontSize="10.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={car.col}>
                  {car.lbl}
                </text>
              )}
            </g>
          ))}
        </g>
        <ComicPop x={182} y={24} text="FIFO" dark fill="#0d2a3d" textColor={NIGHT_CYAN} rotate={6} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#cce8ff" />
        <line x1="8" y1="84" x2="232" y2="84" stroke={DAY_INK} strokeWidth="3.5" />
        <g className="pc-train-day pc-hover-fast">
          {/* Little smokestack puff */}
          <PuffCluster x={186} y={36} fill="#ffffff" stroke={DAY_INK} />
          {[
            { x: 40, lbl: '1', bg: DAY_SKY },
            { x: 94, lbl: '2', bg: DAY_MINT },
            { x: 148, lbl: '3', bg: DAY_SUN },
          ].map((car, i) => (
            <g key={car.lbl}>
              <rect x={car.x + 2} y="50" width="46" height="30" rx="8" fill={DAY_INK} opacity="0.2" />
              <rect x={car.x} y="48" width="46" height="30" rx="8" fill={car.bg} stroke={DAY_INK} strokeWidth="2.1" />
              {i === 2 && <rect x={car.x + 32} y="38" width="9" height="12" rx="2" fill={DAY_CORAL} stroke={DAY_INK} strokeWidth="1.6" />}
              <circle cx={car.x + 12} cy="81" r="5.5" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="2" />
              <circle cx={car.x + 34} cy="81" r="5.5" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="2" />
              {i === 2 ? (
                <CartoonFace cx={car.x + 20} cy={63} scale={0.75} mood="grin" cheekColor={DAY_BERRY} />
              ) : (
                <text x={car.x + 23} y="63.5" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
                  {car.lbl}
                </text>
              )}
            </g>
          ))}
        </g>
        <ComicPop x={52} y={24} text="CHOO!" fill={DAY_SUN} rotate={-9} />
      </g>
    ),

  /* 4. TREE KINGDOM */
  'world-tree': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        <line x1="120" y1="30" x2="72" y2="62" stroke={NIGHT_CYAN} strokeWidth="1.8" className="pc-dash" />
        <line x1="120" y1="30" x2="168" y2="62" stroke={NIGHT_CYAN} strokeWidth="1.8" className="pc-dash" />
        <line x1="72" y1="62" x2="48" y2="90" stroke={NIGHT_VIOLET} strokeWidth="1.4" />
        <line x1="72" y1="62" x2="96" y2="90" stroke={NIGHT_VIOLET} strokeWidth="1.4" />
        {[
          { x: 120, y: 30, v: '8', col: NIGHT_AMBER, r: 14, cls: 'pc-jump-1' },
          { x: 72, y: 62, v: '4', col: NIGHT_CYAN, r: 12, cls: 'pc-jump-2' },
          { x: 168, y: 62, v: '12', col: NIGHT_MINT, r: 12, cls: 'pc-jump-3' },
          { x: 48, y: 90, v: '2', col: NIGHT_VIOLET, r: 9.5, cls: 'pc-jump-4' },
          { x: 96, y: 90, v: '6', col: NIGHT_VIOLET, r: 9.5, cls: 'pc-jump-2' },
        ].map((n) => (
          <g key={n.v} className={`${n.cls} pc-hover-fast`}>
            <circle cx={n.x} cy={n.y} r={n.r} fill={NIGHT_PANEL} stroke={n.col} strokeWidth="2" />
            <text x={n.x} y={n.y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={n.col}>
              {n.v}
            </text>
          </g>
        ))}
        <TwinkleStar cx={120} cy={10} r={4.5} fill={NIGHT_AMBER} className="pc-star-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ece2ff" />
        <line x1="120" y1="32" x2="72" y2="62" stroke={DAY_INK} strokeWidth="2.2" />
        <line x1="120" y1="32" x2="168" y2="62" stroke={DAY_INK} strokeWidth="2.2" />
        <line x1="72" y1="62" x2="48" y2="90" stroke={DAY_INK} strokeWidth="2" />
        <line x1="72" y1="62" x2="96" y2="90" stroke={DAY_INK} strokeWidth="2" />
        {/* Tiny royal crown perched on root BST node */}
        <polygon points="111,18 114,10 118,15 120,8 122,15 126,10 129,18" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.3" strokeLinejoin="round" />
        {[
          { x: 120, y: 32, v: '8', bg: DAY_SUN, r: 14, cls: 'pc-jump-1' },
          { x: 72, y: 62, v: '4', bg: DAY_SKY, r: 12, cls: 'pc-jump-2' },
          { x: 168, y: 62, v: '12', bg: DAY_MINT, r: 12, cls: 'pc-jump-3' },
          { x: 48, y: 90, v: '2', bg: DAY_GRAPE, r: 10, cls: 'pc-jump-4' },
          { x: 96, y: 90, v: '6', bg: DAY_CREAM, r: 10, cls: 'pc-jump-2' },
        ].map((n) => (
          <g key={n.v} className={`${n.cls} pc-hover-fast`}>
            <circle cx={n.x} cy={n.y} r={n.r} fill={n.bg} stroke={DAY_INK} strokeWidth="2" />
            <text x={n.x} y={n.y + 0.5} textAnchor="middle" dominantBaseline="central" fontSize="8.8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
              {n.v}
            </text>
          </g>
        ))}
        <ComicPop x={190} y={24} text="BST!" fill={DAY_GRAPE} rotate={8} />
      </g>
    ),

  /* 5. GRAPH CITY */
  'world-graph': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_AMBER} />
        <line x1="56" y1="68" x2="120" y2="36" stroke={NIGHT_CYAN} strokeWidth="1.8" className="pc-dash-fast" />
        <line x1="120" y1="36" x2="184" y2="68" stroke={NIGHT_AMBER} strokeWidth="1.8" className="pc-dash-fast" />
        <line x1="56" y1="68" x2="184" y2="68" stroke={NIGHT_MINT} strokeWidth="1.5" opacity="0.5" />
        {/* Skyline silhouettes */}
        {[
          { x: 34, h: 36, lbl: 'A', col: NIGHT_CYAN },
          { x: 98, h: 62, lbl: 'B', col: NIGHT_AMBER },
          { x: 162, h: 42, lbl: 'C', col: NIGHT_MINT },
        ].map((b) => (
          <g key={b.lbl}>
            <rect x={b.x} y={96 - b.h} width="44" height={b.h} rx="4" fill={NIGHT_PANEL} stroke={b.col} strokeWidth="1.7" />
            <circle cx={b.x + 22} cy={96 - b.h + 14} r="8" fill="#061426" stroke={b.col} strokeWidth="1.4" />
            <text x={b.x + 22} y={96 - b.h + 14.5} textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={b.col}>{b.lbl}</text>
          </g>
        ))}
        {/* Cruising neon sky-drone */}
        <g className="pc-drone-path pc-hover-fast">
          <ellipse cx="64" cy="40" rx="8" ry="4" fill={NIGHT_CYAN} stroke={NIGHT_WHITE} strokeWidth="1" />
          <circle cx="64" cy="40" r="2" fill={NIGHT_AMBER} />
        </g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffe9b0" />
        <line x1="56" y1="68" x2="120" y2="38" stroke={DAY_INK} strokeWidth="2.2" strokeDasharray="4 3" />
        <line x1="120" y1="38" x2="184" y2="68" stroke={DAY_INK} strokeWidth="2.2" strokeDasharray="4 3" />
        {[
          { x: 34, h: 38, lbl: 'A', bg: DAY_SKY },
          { x: 98, h: 62, lbl: 'B', bg: DAY_SUN },
          { x: 162, h: 44, lbl: 'C', bg: DAY_MINT },
        ].map((b) => (
          <g key={b.lbl}>
            <rect x={b.x + 2.5} y={98 - b.h} width="44" height={b.h} rx="5" fill={DAY_INK} opacity="0.2" />
            <rect x={b.x} y={96 - b.h} width="44" height={b.h} rx="5" fill={b.bg} stroke={DAY_INK} strokeWidth="2" />
            <text x={b.x + 22} y={96 - b.h + 16} textAnchor="middle" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>{b.lbl}</text>
          </g>
        ))}
        {/* Bouncy yellow paper airplane cruising across towers */}
        <g className="pc-plane pc-hover-fast">
          <polygon points="56,34 78,40 58,48 63,41" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="1.6" strokeLinejoin="round" />
        </g>
      </g>
    ),

  /* 6. SORTING COLOSSEUM */
  'world-sort': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_CYAN} />
        <line x1="22" y1="92" x2="218" y2="92" stroke={NIGHT_CYAN} strokeWidth="2" />
        <g className="pc-swap-l pc-hover-fast">
          <rect x="64" y="32" width="32" height="58" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_AMBER} strokeWidth="2" />
          <CartoonFace cx={80} cy={46} scale={0.62} color={NIGHT_AMBER} mood="focus" />
          <text x="80" y="72" textAnchor="middle" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>8</text>
        </g>
        <g className="pc-swap-r pc-hover-fast">
          <rect x="106" y="54" width="32" height="36" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_ROSE} strokeWidth="2" />
          <CartoonFace cx={122} cy={66} scale={0.62} color={NIGHT_ROSE} mood="wow" />
          <text x="122" y="81" textAnchor="middle" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_ROSE}>3</text>
        </g>
        <rect x="150" y="42" width="32" height="48" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="2" />
        <text x="166" y="68" textAnchor="middle" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>6</text>
        <LightningBolt x={100} y={24} scale={0.85} fill={NIGHT_CYAN} className="pc-zap-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#fff0b0" />
        <rect x="22" y="90" width="196" height="8" rx="4" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="1.9" />
        <g className="pc-swap-l pc-hover-fast">
          <rect x="64" y="30" width="32" height="60" rx="6" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2.1" />
          <CartoonFace cx={80} cy={46} scale={0.66} mood="grin" />
          <text x="80" y="72" textAnchor="middle" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>8</text>
        </g>
        <g className="pc-swap-r pc-hover-fast">
          <rect x="106" y="54" width="32" height="36" rx="6" fill={DAY_BERRY} stroke={DAY_INK} strokeWidth="2.1" />
          <CartoonFace cx={122} cy={66} scale={0.62} mood="wow" />
          <text x="122" y="81" textAnchor="middle" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>3</text>
        </g>
        <rect x="150" y="42" width="32" height="48" rx="6" fill={DAY_MINT} stroke={DAY_INK} strokeWidth="2.1" />
        <text x="166" y="68" textAnchor="middle" fontSize="11" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>6</text>
        <ComicPop x={182} y={24} text="SWAP!" fill={DAY_CORAL} textColor={DAY_CREAM} rotate={7} />
      </g>
    ),

  /* 7. RECURSION TEMPLE */
  'world-recursion': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_ROSE} />
        {[0, 1, 2].map((i) => (
          <g key={i} className={`pc-echo-${i + 1} pc-hover-fast`}>
            <rect
              x={38 + i * 26}
              y={18 + i * 18}
              width={132 - i * 22}
              height={26}
              rx="6"
              fill={NIGHT_PANEL}
              stroke={[NIGHT_ROSE, NIGHT_VIOLET, NIGHT_AMBER][i]}
              strokeWidth="1.9"
            />
            <text x={104 + i * 15} y={31 + i * 18} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={[NIGHT_ROSE, NIGHT_VIOLET, NIGHT_AMBER][i]}>
              {`f(${3 - i})`}
            </text>
          </g>
        ))}
        <TwinkleStar cx={194} cy={32} r={4.5} fill={NIGHT_ROSE} className="pc-star-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffd9ea" />
        {[0, 1, 2].map((i) => (
          <g key={i} className={`pc-echo-${i + 1} pc-hover-fast`}>
            <rect x={40 + i * 24} y={22 + i * 19} width={124 - i * 18} height={24} rx="8" fill={DAY_INK} opacity="0.18" />
            <rect
              x={38 + i * 24}
              y={19 + i * 19}
              width={124 - i * 18}
              height={24}
              rx="8"
              fill={[DAY_BERRY, DAY_GRAPE, DAY_SUN][i]}
              stroke={DAY_INK}
              strokeWidth="2"
            />
            <CartoonFace cx={56 + i * 24} cy={31 + i * 19} scale={0.55} mood={i === 2 ? 'grin' : 'happy'} />
            <text x={110 + i * 15} y={31.5 + i * 19} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
              {`f(${3 - i})`}
            </text>
          </g>
        ))}
        <ComicPop x={46} y={76} text="LOOP!" fill={DAY_MINT} rotate={-8} />
      </g>
    ),

  /* 8. HASH CYBER ARENA */
  'world-hash': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_MINT} />
        <polygon points="48,26 88,26 76,68 60,68" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2" strokeLinejoin="round" />
        <text x="68" y="45" textAnchor="middle" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>%11</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="128" y={22 + i * 26} width="82" height="19" rx="5" fill={NIGHT_PANEL} stroke={i === 1 ? NIGHT_MINT : '#2f5c8a'} strokeWidth={i === 1 ? 2 : 1.4} />
            <text x="145" y={32 + i * 26} textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>{`[${i}]`}</text>
            {i === 1 && <text x="184" y={32 + i * 26} textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>KEY!</text>}
          </g>
        ))}
        <g className="pc-drop-b pc-hover-fast">
          <circle cx="68" cy="18" r="7.5" fill="#2c2410" stroke={NIGHT_AMBER} strokeWidth="1.9" />
          <text x="68" y="18.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>k</text>
        </g>
        <path d="M84 48 L126 56" stroke={NIGHT_MINT} strokeWidth="2" className="pc-dash-fast" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#d1f7e5" />
        <polygon points="48,28 92,28 78,72 62,72" fill={DAY_BERRY} stroke={DAY_INK} strokeWidth="2" strokeLinejoin="round" />
        <text x="70" y="47" textAnchor="middle" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>h(k)</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="128" y={24 + i * 25} width="82" height="19" rx="6" fill={i === 1 ? DAY_MINT : DAY_CREAM} stroke={DAY_INK} strokeWidth="1.9" />
            <text x="145" y={34 + i * 25} textAnchor="middle" dominantBaseline="central" fontSize="7.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>{`[${i}]`}</text>
            {i === 1 && <text x="184" y={34 + i * 25} textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>BING!</text>}
          </g>
        ))}
        <g className="pc-drop-b pc-hover-fast">
          <circle cx="70" cy="20" r="8" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.9" />
          <CartoonFace cx={70} cy={20} scale={0.48} mood="wink" />
        </g>
        <path d="M88 52 L126 58" stroke={DAY_INK} strokeWidth="2.2" className="pc-dash" />
      </g>
    ),

  /* 9. HEAP MOUNTAIN */
  'world-heap': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_AMBER} />
        <polygon points="34,94 120,20 206,94" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="94,42 120,20 146,42 132,36 120,44 108,36" fill="rgba(127,216,255,0.2)" stroke={NIGHT_CYAN} strokeWidth="1.2" />
        <circle cx="120" cy="40" r="10" fill="#2c2410" stroke={NIGHT_AMBER} strokeWidth="2" />
        <text x="120" y="40.5" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>1</text>
        <g className="pc-climb pc-hover-fast">
          <circle cx="78" cy="78" r="10" fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="2" />
          <CartoonFace cx={78} cy={78} scale={0.5} color={NIGHT_MINT} mood="happy" />
        </g>
        <TwinkleStar cx={120} cy={10} r={4.8} fill={NIGHT_AMBER} className="pc-star-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffdfba" />
        <polygon points="32,96 120,20 208,96" fill={DAY_PEACH} stroke={DAY_INK} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="92,44 120,20 148,44 134,37 120,46 106,37" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Flag waving at peak */}
        <line x1="120" y1="8" x2="120" y2="21" stroke={DAY_INK} strokeWidth="2" />
        <polygon points="120,8 134,12 120,16" fill={DAY_CORAL} stroke={DAY_INK} strokeWidth="1.3" />
        <g className="pc-climb pc-hover-fast">
          <circle cx="78" cy="78" r="10.5" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2" />
          <CartoonFace cx={78} cy={78} scale={0.52} mood="grin" />
        </g>
        <ComicPop x={48} y={32} text="TOP!" fill={DAY_MINT} rotate={-9} />
      </g>
    ),

  /* 10. DP TIME REALM */
  'world-dp': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_CYAN} />
        {/* Animated glowing hourglass */}
        <g className="pc-bob">
          <polygon points="38,24 74,24 56,56" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="38,88 74,88 56,56" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="44,86 68,86 56,64" fill={NIGHT_AMBER} opacity="0.7" className="pc-sand-bot" />
          <polygon points="46,28 66,28 56,48" fill={NIGHT_CYAN} opacity="0.65" className="pc-sand-top" />
        </g>
        {/* Glowing DP grid */}
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={98 + c * 36}
              y={24 + r * 24}
              width="30"
              height="18"
              rx="4"
              fill={r === 2 && c === 2 ? 'rgba(92,225,198,0.28)' : NIGHT_PANEL}
              stroke={r + c >= 3 ? NIGHT_MINT : NIGHT_CYAN}
              strokeWidth={r === 2 && c === 2 ? 2 : 1.3}
              className={`pc-jump-${((r + c) % 4) + 1}`}
            />
          ))
        )}
        <ComicPop x={182} y={18} text="MEMO" dark fill="#0d2a3d" textColor={NIGHT_AMBER} rotate={6} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#dff2ff" />
        {/* Spinning cheerful pocket watch */}
        <g transform="translate(56 58)">
          <g className="pc-wobble">
            <circle cx="0" cy="0" r="22" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2.1" />
            <circle cx="0" cy="0" r="16.5" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="1.5" />
            <line x1="0" y1="0" x2="0" y2="-11" stroke={DAY_INK} strokeWidth="2.2" strokeLinecap="round" className="pc-spin-hand" />
            <circle cx="0" cy="0" r="2.5" fill={DAY_CORAL} />
          </g>
        </g>
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => {
            const fills = [DAY_CREAM, DAY_SKY, DAY_MINT, DAY_SUN];
            return (
              <rect
                key={`${r}-${c}`}
                x={98 + c * 36}
                y={26 + r * 23}
                width="30"
                height="18"
                rx="5"
                fill={fills[(r + c) % 4]}
                stroke={DAY_INK}
                strokeWidth="1.8"
                className={`pc-jump-${((r + c) % 4) + 1}`}
              />
            );
          })
        )}
        <ComicPop x={180} y={18} text="DP!" fill={DAY_MINT} rotate={8} />
      </g>
    ),
};
