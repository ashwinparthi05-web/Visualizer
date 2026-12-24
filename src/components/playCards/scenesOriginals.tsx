import React from 'react';
import {
  CartoonFace,
  ComicBlock,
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
  NeonBlock,
  NightSkyBackdrop,
  TwinkleStar,
} from './playCardShared';

export const ORIGINAL_SCENES: Record<string, (isDark: boolean) => React.ReactNode> = {
  /* 1. SWAP REFEREE */
  'swap-referee': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_AMBER} />
        <g className="pc-swap-l pc-hover-fast">
          <NeonBlock x={64} y={28} w={34} h={60} color={NIGHT_AMBER} label="9" fontSize={12} />
          <CartoonFace cx={81} cy={43} scale={0.62} color={NIGHT_AMBER} mood="focus" />
        </g>
        <g className="pc-swap-r pc-hover-fast">
          <NeonBlock x={106} y={44} w={34} h={44} color={NIGHT_ROSE} label="3" fontSize={11} />
          <CartoonFace cx={123} cy={53} scale={0.46} color={NIGHT_ROSE} mood="wow" />
        </g>
        <ComicPop x={182} y={32} text="SWAP!" dark fill="#2b2110" textColor={NIGHT_AMBER} rotate={7} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#fff0b5" />
        <g className="pc-swap-l pc-hover-fast">
          <ComicBlock x={64} y={28} w={34} h={60} fill={DAY_SUN} label="9" fontSize={12} />
          <CartoonFace cx={81} cy={42} scale={0.64} mood="grin" />
        </g>
        <g className="pc-swap-r pc-hover-fast">
          <ComicBlock x={106} y={44} w={34} h={44} fill={DAY_BERRY} label="3" fontSize={11} />
          <CartoonFace cx={123} cy={53} scale={0.46} mood="wow" />
        </g>
        <ComicPop x={184} y={32} text="TWEET!" fill={DAY_SKY} rotate={8} />
      </g>
    ),

  /* 2. QUICKSELECT HUNTER */
  'quickselect-hunter': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_AMBER} />
        {[34, 52, 72, 42, 60].map((h, i) => (
          <g key={i} className={i === 2 ? 'pc-jump-2 pc-hover-fast' : undefined}>
            <NeonBlock
              x={38 + i * 34}
              y={90 - h}
              w={26}
              h={h}
              color={i === 2 ? NIGHT_AMBER : i < 2 ? NIGHT_CYAN : '#3b6796'}
              label={i === 2 ? '★' : undefined}
              fontSize={11}
            />
          </g>
        ))}
        <circle cx="119" cy="18" r="10" fill="none" stroke={NIGHT_CORAL} strokeWidth="1.6" className="pc-sonar" />
        <text x="119" y="18" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CORAL}>PIV</text>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#cce8ff" />
        {[34, 52, 72, 42, 60].map((h, i) => (
          <g key={i} className={i === 2 ? 'pc-jump-2 pc-hover-fast' : undefined}>
            <ComicBlock
              x={38 + i * 34}
              y={92 - h}
              w={26}
              h={h}
              fill={i === 2 ? DAY_SUN : i < 2 ? DAY_SKY : '#e6e0f0'}
              label={i === 2 ? 'K' : undefined}
              fontSize={10}
            />
          </g>
        ))}
        <ComicPop x={119} y={14} text="PIVOT" fill={DAY_CORAL} textColor={DAY_CREAM} rotate={-4} />
      </g>
    ),

  /* 3. WINDOW SLIDER */
  'window-slider': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_MINT} />
        {[4, 7, 2, 9, 5, 3].map((n, i) => (
          <NeonBlock
            key={i}
            x={26 + i * 31}
            y={46}
            w={25}
            h={34}
            color={i < 3 ? NIGHT_MINT : '#35608f'}
            label={n}
            fontSize={10}
          />
        ))}
        <g className="pc-slide-win pc-hover-fast">
          <rect x="21" y="37" width="97" height="52" rx="8" fill={NIGHT_MINT} fillOpacity="0.14" stroke={NIGHT_AMBER} strokeWidth="2.2" strokeDasharray="5 3" />
          <text x="29" y="29" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>L</text>
          <text x="106" y="29" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CORAL}>R</text>
        </g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#cef5dc" />
        {[4, 7, 2, 9, 5, 3].map((n, i) => (
          <ComicBlock key={i} x={26 + i * 31} y={48} w={25} h={34} fill={i < 3 ? DAY_MINT : DAY_CREAM} label={n} fontSize={10} />
        ))}
        <g className="pc-slide-win pc-hover-fast">
          <rect x="21" y="38" width="97" height="54" rx="9" fill="rgba(126,224,168,0.28)" stroke="#0f8a5f" strokeWidth="2.4" strokeDasharray="5 3" />
          <rect x="23" y="21" width="16" height="13" rx="4" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.4" />
          <text x="31" y="27.5" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="900" fill={DAY_INK}>L</text>
          <rect x="100" y="21" width="16" height="13" rx="4" fill={DAY_BERRY} stroke={DAY_INK} strokeWidth="1.4" />
          <text x="108" y="27.5" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="900" fill={DAY_INK}>R</text>
        </g>
      </g>
    ),

  /* 4. LRU CACHE BOUNCER */
  'lru-cache-bouncer': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_ROSE} />
        {[
          { x: 24, lbl: 'A', col: NIGHT_MINT },
          { x: 80, lbl: 'B', col: NIGHT_CYAN },
          { x: 136, lbl: 'C', col: NIGHT_AMBER },
        ].map((s, i) => (
          <g key={s.lbl} className={`pc-jump-${i + 1}`}>
            <NeonBlock x={s.x} y={38} w={44} h={42} color={s.col} label={s.lbl} fontSize={12} />
          </g>
        ))}
        <g className="pc-evict pc-hover-fast">
          <NeonBlock x={190} y={42} w={30} h={34} color={NIGHT_ROSE} label="D" fontSize={9.5} />
          <CartoonFace cx={205} cy={49} scale={0.42} color={NIGHT_ROSE} mood="sweat" />
        </g>
        <text x="46" y="92" textAnchor="middle" fontSize="7" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>MRU</text>
        <text x="158" y="92" textAnchor="middle" fontSize="7" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CORAL}>LRU</text>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ffe0e8" />
        {[
          { x: 24, lbl: 'A', bg: DAY_MINT },
          { x: 80, lbl: 'B', bg: DAY_SKY },
          { x: 136, lbl: 'C', bg: DAY_SUN },
        ].map((s, i) => (
          <g key={s.lbl} className={`pc-jump-${i + 1}`}>
            <ComicBlock x={s.x} y={38} w={44} h={42} fill={s.bg} label={s.lbl} fontSize={12} />
          </g>
        ))}
        <g className="pc-evict pc-hover-fast">
          <ComicBlock x={190} y={42} w={30} h={34} fill={DAY_BERRY} label="D" fontSize={9.5} />
          <CartoonFace cx={205} cy={49} scale={0.42} mood="sweat" />
        </g>
        <ComicPop x={182} y={20} text="BYE!" fill={DAY_CORAL} textColor={DAY_CREAM} rotate={9} />
      </g>
    ),

  /* 5. SKYLINE HISTOGRAM */
  'skyline-histogram': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_VIOLET} />
        {[30, 58, 68, 48, 28, 42].map((h, i) => (
          <rect
            key={i}
            x={36 + i * 29}
            y={94 - h}
            width="23"
            height={h}
            rx="3"
            fill={i >= 1 && i <= 3 ? 'rgba(185,168,255,0.22)' : NIGHT_PANEL}
            stroke={i >= 1 && i <= 3 ? NIGHT_VIOLET : '#2f5c8a'}
            strokeWidth="1.6"
          />
        ))}
        <rect x="65" y="46" width="81" height="48" rx="4" fill={NIGHT_MINT} fillOpacity="0.16" stroke={NIGHT_MINT} strokeWidth="2" strokeDasharray="4 2" className="pc-glow-pulse" />
        <ComicPop x={184} y={24} text="AREA" dark fill="#0d2a3d" textColor={NIGHT_MINT} rotate={6} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ebe0ff" />
        {[30, 58, 68, 48, 28, 42].map((h, i) => (
          <rect
            key={i}
            x={36 + i * 29}
            y={94 - h}
            width="23"
            height={h}
            rx="4"
            fill={i >= 1 && i <= 3 ? DAY_GRAPE : '#e9e4f2'}
            stroke={DAY_INK}
            strokeWidth="1.8"
          />
        ))}
        <rect x="65" y="46" width="81" height="48" rx="5" fill="rgba(126,224,168,0.45)" stroke="#0f8a5f" strokeWidth="2.3" strokeDasharray="5 3" className="pc-glow-pulse" />
        <ComicPop x={52} y={24} text="MAX!" fill={DAY_SUN} rotate={-8} />
      </g>
    ),

  /* 6. PROBING ARCADE */
  'probing-arcade': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_CYAN} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} className={i === 3 ? 'pc-jump-2' : undefined}>
            <NeonBlock x={26 + i * 39} y={48} w={32} h={32} color={i === 1 ? NIGHT_ROSE : i === 3 ? NIGHT_MINT : NIGHT_CYAN} label={`[${i}]`} fontSize={8} />
          </g>
        ))}
        <path d="M81 44 Q120 12 159 44" fill="none" stroke={NIGHT_AMBER} strokeWidth="2" className="pc-dash-fast" />
        <LightningBolt x={120} y={20} scale={0.78} fill={NIGHT_AMBER} className="pc-zap-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#d3f7df" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} className={i === 3 ? 'pc-jump-2' : undefined}>
            <ComicBlock x={26 + i * 39} y={48} w={32} h={32} fill={i === 1 ? DAY_BERRY : i === 3 ? DAY_MINT : DAY_CREAM} label={`[${i}]`} fontSize={8} />
          </g>
        ))}
        <path d="M81 44 Q120 10 159 44" fill="none" stroke="#2251c7" strokeWidth="2.4" className="pc-dash" />
        <ComicPop x={120} y={18} text="+1" fill={DAY_SUN} rotate={-6} />
      </g>
    ),

  /* 7. AVL BALANCE ARCHITECT */
  'avl-architect': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_MINT} />
        <g className="pc-seesaw pc-hover-fast">
          <line x1="120" y1="36" x2="72" y2="70" stroke={NIGHT_CYAN} strokeWidth="2" />
          <line x1="120" y1="36" x2="168" y2="70" stroke={NIGHT_CYAN} strokeWidth="2" />
          <circle cx="120" cy="36" r="14" fill={NIGHT_PANEL} stroke={NIGHT_AMBER} strokeWidth="2" />
          <text x="120" y="36.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>bf:0</text>
          <circle cx="72" cy="70" r="12" fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="1.9" />
          <CartoonFace cx={72} cy={70} scale={0.56} color={NIGHT_MINT} mood="happy" />
          <circle cx="168" cy="70" r="12" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.9" />
          <CartoonFace cx={168} cy={70} scale={0.56} color={NIGHT_CYAN} mood="wink" />
        </g>
        <path d="M94 20 Q120 6 146 20" fill="none" stroke={NIGHT_MINT} strokeWidth="1.8" className="pc-dash-fast" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#cef5dc" />
        <g className="pc-seesaw pc-hover-fast">
          <line x1="120" y1="36" x2="72" y2="70" stroke={DAY_INK} strokeWidth="2.4" />
          <line x1="120" y1="36" x2="168" y2="70" stroke={DAY_INK} strokeWidth="2.4" />
          <circle cx="120" cy="36" r="15" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2.1" />
          <text x="120" y="36.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>bf:0</text>
          <circle cx="72" cy="70" r="12.5" fill={DAY_MINT} stroke={DAY_INK} strokeWidth="2" />
          <CartoonFace cx={72} cy={70} scale={0.58} mood="grin" />
          <circle cx="168" cy="70" r="12.5" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="2" />
          <CartoonFace cx={168} cy={70} scale={0.58} mood="wink" />
        </g>
        <ComicPop x={46} y={24} text="ROT!" fill={DAY_SKY} rotate={-8} />
      </g>
    ),

  /* 8. SEGMENT TREE SNIPER */
  'segment-tree-sniper': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        <NeonBlock x={42} y={20} w={156} h={20} color={NIGHT_VIOLET} label="[0..3]" fontSize={8.5} />
        <NeonBlock x={42} y={48} w={74} h={20} color={NIGHT_MINT} label="[0..1]" fontSize={8} />
        <NeonBlock x={124} y={48} w={74} h={20} color={NIGHT_AMBER} label="[2..3]" fontSize={8} />
        {[0, 1, 2, 3].map((i) => (
          <NeonBlock key={i} x={42 + i * 41} y={76} w={33} h={18} color={NIGHT_CYAN} label={i} fontSize={8} />
        ))}
        <line x1="120" y1="10" x2="120" y2="104" stroke={NIGHT_AMBER} strokeWidth="1.2" className="pc-sweep-x" opacity="0.7" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ffe9b0" />
        <ComicBlock x={42} y={20} w={156} h={20} fill={DAY_GRAPE} label="[0..3]" fontSize={8.5} />
        <g className="pc-jump-1"><ComicBlock x={42} y={48} w={74} h={20} fill={DAY_MINT} label="[0..1]" fontSize={8} /></g>
        <g className="pc-jump-3"><ComicBlock x={124} y={48} w={74} h={20} fill={DAY_SUN} label="[2..3]" fontSize={8} /></g>
        {[0, 1, 2, 3].map((i) => (
          <ComicBlock key={i} x={42 + i * 41} y={76} w={33} h={18} fill={DAY_CREAM} label={i} fontSize={8} />
        ))}
        <TwinkleStar cx={196} cy={28} r={4.5} fill={DAY_SUN} stroke={DAY_INK} className="pc-star-1" />
      </g>
    ),

  /* 9. COURSE SCHEDULER */
  'course-scheduler': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_MINT} />
        <path d="M68 58 L96 58" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash-fast" />
        <path d="M144 58 L172 58" stroke={NIGHT_MINT} strokeWidth="2" className="pc-dash-fast" />
        {[
          { x: 20, lbl: '101', col: NIGHT_MINT },
          { x: 96, lbl: '201', col: NIGHT_CYAN },
          { x: 172, lbl: '301', col: NIGHT_AMBER },
        ].map((n, i) => (
          <g key={n.lbl} className={`pc-jump-${i + 1}`}>
            <NeonBlock x={n.x} y={40} w={48} h={36} color={n.col} label={n.lbl} fontSize={9.5} />
          </g>
        ))}
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#cef5dc" />
        <path d="M68 58 L96 58" stroke={DAY_INK} strokeWidth="2.4" className="pc-dash" />
        <path d="M144 58 L172 58" stroke={DAY_INK} strokeWidth="2.4" className="pc-dash" />
        {[
          { x: 20, lbl: '101', bg: DAY_MINT },
          { x: 96, lbl: '201', bg: DAY_SKY },
          { x: 172, lbl: '301', bg: DAY_SUN },
        ].map((n, i) => (
          <g key={n.lbl} className={`pc-jump-${i + 1}`}>
            <ComicBlock x={n.x} y={40} w={48} h={36} fill={n.bg} label={n.lbl} fontSize={9.5} />
          </g>
        ))}
        <ComicPop x={120} y={18} text="TOPO!" fill={DAY_MINT} rotate={-5} />
      </g>
    ),

  /* 10. DIJKSTRA ROUTE DISPATCH */
  'dijkstra-dispatch': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_MINT} />
        <line x1="42" y1="58" x2="116" y2="30" stroke="#2d5278" strokeWidth="1.6" />
        <line x1="42" y1="58" x2="116" y2="82" stroke={NIGHT_MINT} strokeWidth="3" className="pc-dash-fast" />
        <line x1="116" y1="82" x2="196" y2="58" stroke={NIGHT_MINT} strokeWidth="3" className="pc-dash-fast" />
        <circle cx="42" cy="58" r="14" fill={NIGHT_PANEL} stroke={NIGHT_AMBER} strokeWidth="2" />
        <text x="42" y="58.5" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fill={NIGHT_AMBER}>S</text>
        <circle cx="116" cy="82" r="13" fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="2" className="pc-jump-2" />
        <text x="116" y="82.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fill={NIGHT_MINT}>2</text>
        <circle cx="196" cy="58" r="14" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2" className="pc-jump-3" />
        <text x="196" y="58.5" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fill={NIGHT_CYAN}>T</text>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#d1f7e5" />
        <line x1="42" y1="58" x2="116" y2="30" stroke="#94a3b8" strokeWidth="2" />
        <line x1="42" y1="58" x2="116" y2="82" stroke="#0f8a5f" strokeWidth="3.2" className="pc-dash" />
        <line x1="116" y1="82" x2="196" y2="58" stroke="#0f8a5f" strokeWidth="3.2" className="pc-dash" />
        <circle cx="42" cy="58" r="14" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2.1" />
        <text x="42" y="58.5" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fill={DAY_INK}>S</text>
        <circle cx="116" cy="82" r="13" fill={DAY_MINT} stroke={DAY_INK} strokeWidth="2.1" className="pc-jump-2" />
        <text x="116" y="82.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fill={DAY_INK}>2</text>
        <circle cx="196" cy="58" r="14" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="2.1" className="pc-jump-3" />
        <text x="196" y="58.5" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fill={DAY_INK}>T</text>
        <ComicPop x={118} y={20} text="FAST!" fill={DAY_SUN} rotate={-5} />
      </g>
    ),

  /* 11. KRUSKAL CABLE BUILDER */
  'kruskal-builder': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_AMBER} />
        <line x1="48" y1="80" x2="120" y2="28" stroke={NIGHT_MINT} strokeWidth="3" className="pc-dash-fast" />
        <line x1="120" y1="28" x2="192" y2="80" stroke={NIGHT_MINT} strokeWidth="3" className="pc-dash-fast" />
        <line x1="48" y1="80" x2="192" y2="80" stroke={NIGHT_CORAL} strokeWidth="1.8" strokeDasharray="4 4" opacity="0.65" />
        {[[48, 80], [120, 28], [192, 80]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="13" fill={NIGHT_PANEL} stroke={NIGHT_AMBER} strokeWidth="2" className={`pc-jump-${i + 1}`} />
        ))}
        <LightningBolt x={120} y={80} scale={0.9} fill={NIGHT_CORAL} className="pc-zap-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffe9b5" />
        <line x1="48" y1="80" x2="120" y2="28" stroke="#0f8a5f" strokeWidth="3.2" className="pc-dash" />
        <line x1="120" y1="28" x2="192" y2="80" stroke="#0f8a5f" strokeWidth="3.2" className="pc-dash" />
        <line x1="48" y1="80" x2="192" y2="80" stroke={DAY_CORAL} strokeWidth="2" strokeDasharray="4 4" />
        {[[48, 80], [120, 28], [192, 80]].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="13" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2.1" className={`pc-jump-${i + 1}`} />
        ))}
        <ComicPop x={120} y={78} text="NO!" fill={DAY_CORAL} textColor={DAY_CREAM} rotate={6} />
      </g>
    ),

  /* 12. VAULT KNAPSACK PACKER */
  'knapsack-vault': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_AMBER} />
        <path d="M92 42 C92 18 148 18 148 42" fill="none" stroke={NIGHT_CYAN} strokeWidth="3.2" />
        <rect x="62" y="42" width="116" height="52" rx="12" fill={NIGHT_PANEL} stroke={NIGHT_AMBER} strokeWidth="2.2" />
        <g className="pc-coin-night-1 pc-hover-fast">
          <rect x="82" y="54" width="28" height="28" rx="6" fill="#2c2410" stroke={NIGHT_AMBER} strokeWidth="1.8" />
          <text x="96" y="68.5" textAnchor="middle" dominantBaseline="central" fontSize="13">💎</text>
        </g>
        <NeonBlock x={126} y={56} w={34} h={24} color={NIGHT_MINT} label="DP" fontSize={8.5} />
        <TwinkleStar cx={182} cy={30} r={4.5} fill={NIGHT_AMBER} className="pc-star-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ffdfb8" />
        <path d="M92 42 C92 18 148 18 148 42" fill="none" stroke={DAY_INK} strokeWidth="3.6" />
        <rect x="64" y="44" width="116" height="52" rx="13" fill={DAY_INK} opacity="0.2" />
        <rect x="62" y="41" width="116" height="52" rx="13" fill={DAY_PEACH} stroke={DAY_INK} strokeWidth="2.3" />
        <g className="pc-coin-day-1 pc-hover-fast">
          <rect x="82" y="54" width="28" height="28" rx="7" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.9" />
          <text x="96" y="68.5" textAnchor="middle" dominantBaseline="central" fontSize="13">💎</text>
        </g>
        <ComicBlock x={126} y={56} w={34} h={24} fill={DAY_MINT} label="DP" fontSize={8.5} />
        <ComicPop x={50} y={28} text="LOOT!" fill={DAY_SUN} rotate={-10} />
      </g>
    ),

  /* 13. MEETING SCHEDULER */
  'meeting-scheduler': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_MINT} />
        <line x1="20" y1="88" x2="220" y2="88" stroke={NIGHT_CYAN} strokeWidth="1.8" />
        <g className="pc-jump-1"><NeonBlock x={24} y={26} w={66} h={20} color={NIGHT_MINT} label="9-11" fontSize={8} /></g>
        <rect x="62" y="54" width="88" height="20" rx="5" fill="#2e1818" stroke={NIGHT_CORAL} strokeWidth="1.5" strokeDasharray="3 2" />
        <g className="pc-jump-2"><NeonBlock x={98} y={26} w={54} h={20} color={NIGHT_AMBER} label="11-1" fontSize={8} /></g>
        <g className="pc-jump-3"><NeonBlock x={160} y={26} w={56} h={20} color={NIGHT_CYAN} label="2-4" fontSize={8} /></g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#d1f7e5" />
        <line x1="20" y1="88" x2="220" y2="88" stroke={DAY_INK} strokeWidth="2.4" />
        <g className="pc-jump-1"><ComicBlock x={24} y={26} w={66} h={20} fill={DAY_MINT} label="9-11" fontSize={8} /></g>
        <rect x="62" y="56" width="88" height="20" rx="6" fill="#ffe0e0" stroke={DAY_INK} strokeWidth="1.6" strokeDasharray="4 2" />
        <g className="pc-jump-2"><ComicBlock x={98} y={26} w={54} h={20} fill={DAY_SUN} label="11-1" fontSize={8} /></g>
        <g className="pc-jump-3"><ComicBlock x={160} y={26} w={56} h={20} fill={DAY_SKY} label="2-4" fontSize={8} /></g>
        <ComicPop x={184} y={70} text="FIT!" fill={DAY_MINT} rotate={8} />
      </g>
    ),

  /* 14. KMP SHIFT SNIPER */
  'kmp-sniper': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        {'ABABA'.split('').map((ch, i) => (
          <NeonBlock key={i} x={38 + i * 33} y={24} w={27} h={26} color={NIGHT_CYAN} label={ch} fontSize={10.5} />
        ))}
        <g className="pc-pattern-hop pc-hover-fast">
          {'ABA'.split('').map((ch, i) => (
            <NeonBlock key={i} x={38 + i * 33} y={62} w={27} h={26} color={NIGHT_VIOLET} label={ch} fontSize={10.5} />
          ))}
        </g>
        <TwinkleStar cx={196} cy={74} r={4.2} fill={NIGHT_AMBER} className="pc-star-2" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#e8dfff" />
        {'ABABA'.split('').map((ch, i) => (
          <ComicBlock key={i} x={38 + i * 33} y={24} w={27} h={26} fill={DAY_CREAM} label={ch} fontSize={10.5} />
        ))}
        <g className="pc-pattern-hop pc-hover-fast">
          {'ABA'.split('').map((ch, i) => (
            <ComicBlock key={i} x={38 + i * 33} y={62} w={27} h={26} fill={DAY_GRAPE} label={ch} fontSize={10.5} />
          ))}
        </g>
        <ComicPop x={188} y={74} text="LPS!" fill={DAY_SUN} rotate={8} />
      </g>
    ),
};
