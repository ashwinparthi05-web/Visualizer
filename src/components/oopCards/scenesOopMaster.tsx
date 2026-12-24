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
  PuffCluster,
  TwinkleStar,
} from '../playCards/playCardShared';

export const OOP_MASTER_SCENES: Record<string, (isDark: boolean) => React.ReactNode> = {
  /* ==================== TIER 3: ADVANCED (4) ==================== */

  /* 10. Interfaces vs Abstract */
  'interfaces-vs-abstract': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        <g className="oc-snap-l oc-hover-fast">
          <rect x="18" y="20" width="90" height="32" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_VIOLET} strokeWidth="1.9" strokeDasharray="4 3" />
          <text x="63" y="36.5" textAnchor="middle" dominantBaseline="central" fontSize="7.8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_VIOLET}>«interface»</text>
        </g>
        <g className="oc-snap-r oc-hover-fast">
          <NeonBlock x={132} y={20} w={90} h={32} color={NIGHT_CYAN} label="abstract" fontSize={8.5} />
        </g>
        <path d="M63 54 L104 68" stroke={NIGHT_VIOLET} strokeWidth="2" className="pc-dash-fast" />
        <path d="M177 54 L136 68" stroke={NIGHT_CYAN} strokeWidth="2" />
        <NeonBlock x={70} y={66} w={100} h={32} color={NIGHT_AMBER} label="MyService" fontSize={9} />
        <CartoonFace cx={84} cy={82} scale={0.48} color={NIGHT_AMBER} mood="happy" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ebe0ff" />
        <g className="oc-snap-l oc-hover-fast">
          <rect x="18" y="20" width="90" height="32" rx="7" fill={DAY_GRAPE} stroke={DAY_INK} strokeWidth="2" strokeDasharray="5 3" />
          <text x="63" y="36.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>«interface»</text>
        </g>
        <g className="oc-snap-r oc-hover-fast">
          <ComicBlock x={132} y={20} w={90} h={32} fill={DAY_SKY} label="abstract" fontSize={8.5} />
        </g>
        <path d="M63 54 L104 68" stroke="#6d28d9" strokeWidth="2.2" className="pc-dash" />
        <path d="M177 54 L136 68" stroke={DAY_INK} strokeWidth="2.2" />
        <ComicBlock x={70} y={66} w={100} h={32} fill={DAY_SUN} label="MyService" fontSize={9} />
        <CartoonFace cx={84} cy={82} scale={0.5} mood="grin" />
      </g>
    ),

  /* 11. Composition over Inheritance */
  'composition-over-inheritance': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_MINT} />
        <g className="oc-snap-l oc-hover-fast">
          <NeonBlock x={18} y={16} w={68} h={24} color={NIGHT_AMBER} label="Engine" fontSize={7.8} />
          <NeonBlock x={18} y={48} w={68} h={24} color={NIGHT_CYAN} label="Wings" fontSize={7.8} />
          <NeonBlock x={18} y={80} w={68} h={24} color={NIGHT_MINT} label="GPS" fontSize={7.8} />
        </g>
        <path d="M88 28 L136 48" stroke={NIGHT_AMBER} strokeWidth="1.8" className="pc-dash-fast" />
        <path d="M88 60 L136 60" stroke={NIGHT_CYAN} strokeWidth="1.8" className="pc-dash-fast" />
        <path d="M88 92 L136 72" stroke={NIGHT_MINT} strokeWidth="1.8" className="pc-dash-fast" />
        <g className="pc-bob">
          <NeonBlock x={138} y={32} w={84} h={54} color={NIGHT_VIOLET} label="Drone" fontSize={10} />
          <CartoonFace cx={180} cy={45} scale={0.62} color={NIGHT_VIOLET} mood="wink" />
        </g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#d1f7e5" />
        <g className="oc-snap-l oc-hover-fast">
          <ComicBlock x={18} y={16} w={68} h={24} fill={DAY_SUN} label="Engine" fontSize={7.8} />
          <ComicBlock x={18} y={48} w={68} h={24} fill={DAY_SKY} label="Wings" fontSize={7.8} />
          <ComicBlock x={18} y={80} w={68} h={24} fill={DAY_MINT} label="GPS" fontSize={7.8} />
        </g>
        <path d="M88 28 L136 48" stroke={DAY_INK} strokeWidth="2" className="pc-dash" />
        <path d="M88 60 L136 60" stroke={DAY_INK} strokeWidth="2" className="pc-dash" />
        <path d="M88 92 L136 72" stroke={DAY_INK} strokeWidth="2" className="pc-dash" />
        <g className="pc-bob">
          <ComicBlock x={138} y={32} w={84} h={54} fill={DAY_GRAPE} label="Drone" fontSize={10} />
          <CartoonFace cx={180} cy={45} scale={0.62} mood="grin" />
        </g>
        <ComicPop x={182} y={18} text="SNAP!" fill={DAY_MINT} rotate={8} />
      </g>
    ),

  /* 12. Generics & Templates */
  'generics-templates': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        <g className="pc-jump-1"><NeonBlock x={18} y={18} w={54} h={24} color={NIGHT_MINT} label="<int>" fontSize={7.8} /></g>
        <g className="pc-jump-2"><NeonBlock x={18} y={48} w={54} h={24} color={NIGHT_AMBER} label="<str>" fontSize={7.8} /></g>
        <g className="pc-jump-3"><NeonBlock x={18} y={78} w={54} h={24} color={NIGHT_ROSE} label="<User>" fontSize={7.2} /></g>
        <path d="M74 60 L114 60" stroke={NIGHT_VIOLET} strokeWidth="2.4" className="pc-dash-fast" />
        <NeonBlock x={118} y={28} w={102} h={62} color={NIGHT_VIOLET} label="Box<T>" fontSize={12} />
        <CartoonFace cx={169} cy={44} scale={0.65} color={NIGHT_VIOLET} mood="happy" />
        <TwinkleStar cx={196} cy={22} r={4} fill={NIGHT_AMBER} className="pc-star-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ebe2ff" />
        <g className="pc-jump-1"><ComicBlock x={18} y={18} w={54} h={24} fill={DAY_MINT} label="<int>" fontSize={7.8} /></g>
        <g className="pc-jump-2"><ComicBlock x={18} y={48} w={54} h={24} fill={DAY_SUN} label="<str>" fontSize={7.8} /></g>
        <g className="pc-jump-3"><ComicBlock x={18} y={78} w={54} h={24} fill={DAY_BERRY} label="<User>" fontSize={7.2} /></g>
        <path d="M74 60 L114 60" stroke="#6d28d9" strokeWidth="2.6" className="pc-dash" />
        <ComicBlock x={118} y={28} w={102} h={62} fill={DAY_GRAPE} label="Box<T>" fontSize={12} />
        <CartoonFace cx={169} cy={44} scale={0.65} mood="wink" />
        <ComicPop x={188} y={18} text="ANY!" fill={DAY_SUN} rotate={8} />
      </g>
    ),

  /* 13. Memory Lifecycle */
  'memory-lifecycle': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CORAL} />
        <NeonBlock x={18} y={32} w={74} h={56} color={NIGHT_CYAN} label="Stack" fontSize={9.5} />
        <path d="M94 60 L138 60" stroke={NIGHT_MINT} strokeWidth="2.5" className="pc-dash-fast" />
        <NeonBlock x={142} y={32} w={78} h={56} color={NIGHT_MINT} label="Heap" fontSize={9.5} />
        <line x1="178" y1="20" x2="178" y2="98" stroke={NIGHT_CORAL} strokeWidth="2.2" strokeDasharray="3 3" className="oc-gc-sweep" />
        <ComicPop x={182} y={16} text="GC" dark fill="#2b171b" textColor={NIGHT_CORAL} rotate={5} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffd9e0" />
        <ComicBlock x={18} y={32} w={74} h={56} fill={DAY_SKY} label="Stack" fontSize={9.5} />
        <path d="M94 60 L138 60" stroke="#0f8a5f" strokeWidth="2.6" className="pc-dash" />
        <ComicBlock x={142} y={32} w={78} h={56} fill={DAY_MINT} label="Heap" fontSize={9.5} />
        <line x1="178" y1="20" x2="178" y2="98" stroke={DAY_CORAL} strokeWidth="2.5" strokeDasharray="4 3" className="oc-gc-sweep" />
        <ComicPop x={180} y={16} text="SWEEP!" fill={DAY_CORAL} textColor={DAY_CREAM} rotate={6} />
      </g>
    ),

  /* ==================== TIER 4: MASTER (5) ==================== */

  /* 14. SOLID Principles */
  'solid-principles': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_AMBER} />
        {[
          { ch: 'S', col: NIGHT_AMBER },
          { ch: 'O', col: NIGHT_CYAN },
          { ch: 'L', col: NIGHT_MINT },
          { ch: 'I', col: NIGHT_VIOLET },
          { ch: 'D', col: NIGHT_CORAL },
        ].map((b, i) => (
          <g key={b.ch} className={`pc-jump-${(i % 4) + 1} oc-hover-fast`}>
            <NeonBlock x={14 + i * 44} y={38} w={36} h={48} color={b.col} label={b.ch} fontSize={14} />
            <CartoonFace cx={32 + i * 44} cy={49} scale={0.44} color={b.col} mood={i % 2 ? 'happy' : 'wink'} />
          </g>
        ))}
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#fff0b5" />
        {[
          { ch: 'S', bg: DAY_SUN },
          { ch: 'O', bg: DAY_SKY },
          { ch: 'L', bg: DAY_MINT },
          { ch: 'I', bg: DAY_GRAPE },
          { ch: 'D', bg: DAY_PEACH },
        ].map((b, i) => (
          <g key={b.ch} className={`pc-jump-${(i % 4) + 1} oc-hover-fast`}>
            <ComicBlock x={14 + i * 44} y={38} w={36} h={48} fill={b.bg} label={b.ch} fontSize={14} />
            <CartoonFace cx={32 + i * 44} cy={49} scale={0.44} mood={i % 2 ? 'grin' : 'happy'} />
          </g>
        ))}
        <ComicPop x={188} y={18} text="CLEAN!" fill={DAY_MINT} rotate={8} />
      </g>
    ),

  /* 15. Creational Patterns */
  'creational-patterns': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CORAL} />
        <rect x="14" y="78" width="212" height="12" rx="6" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.7" />
        <line x1="24" y1="84" x2="216" y2="84" stroke={NIGHT_MINT} strokeWidth="1.6" className="pc-dash-fast" />
        <NeonBlock x={16} y={28} w={72} h={46} color={NIGHT_CORAL} label="Factory" fontSize={8.8} />
        <g className="oc-roll-1 oc-hover-fast"><NeonBlock x={116} y={42} w={42} h={32} color={NIGHT_AMBER} label="P1" fontSize={9.5} /></g>
        <g className="oc-roll-2 oc-hover-fast"><NeonBlock x={116} y={42} w={42} h={32} color={NIGHT_MINT} label="P2" fontSize={9.5} /></g>
        <LightningBolt x={98} y={28} scale={0.85} fill={NIGHT_AMBER} className="pc-zap-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffdfb8" />
        <PuffCluster x={44} y={22} fill="#ffffff" stroke={DAY_INK} />
        <rect x="14" y="78" width="212" height="12" rx="6" fill="#e2e8f0" stroke={DAY_INK} strokeWidth="1.9" />
        <line x1="24" y1="84" x2="216" y2="84" stroke={DAY_INK} strokeWidth="2" className="pc-dash" />
        <ComicBlock x={16} y={28} w={72} h={46} fill={DAY_PEACH} label="Factory" fontSize={8.8} />
        <g className="oc-roll-1 oc-hover-fast"><ComicBlock x={116} y={42} w={42} h={32} fill={DAY_SUN} label="P1" fontSize={9.5} /></g>
        <g className="oc-roll-2 oc-hover-fast"><ComicBlock x={116} y={42} w={42} h={32} fill={DAY_MINT} label="P2" fontSize={9.5} /></g>
        <ComicPop x={182} y={22} text="NEW!" fill={DAY_SUN} rotate={9} />
      </g>
    ),

  /* 16. Structural Patterns */
  'structural-patterns': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_AMBER} />
        <NeonBlock x={14} y={36} w={56} h={48} color={NIGHT_CYAN} label="Plug" fontSize={8.5} />
        <path d="M72 60 L92 60" stroke={NIGHT_CYAN} strokeWidth="2.4" className="pc-dash-fast" />
        <g className="oc-snap-l oc-hover-fast">
          <NeonBlock x={92} y={30} w={56} h={60} color={NIGHT_AMBER} label="Adapt" fontSize={8.2} />
          <CartoonFace cx={120} cy={44} scale={0.54} color={NIGHT_AMBER} mood="wink" />
        </g>
        <path d="M150 60 L170 60" stroke={NIGHT_MINT} strokeWidth="2.4" className="pc-dash-fast" />
        <NeonBlock x={170} y={36} w={56} h={48} color={NIGHT_MINT} label="Sock" fontSize={8.5} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#fff0b5" />
        <ComicBlock x={14} y={36} w={56} h={48} fill={DAY_SKY} label="Plug" fontSize={8.5} />
        <path d="M72 60 L92 60" stroke="#2251c7" strokeWidth="2.6" className="pc-dash" />
        <g className="oc-snap-l oc-hover-fast">
          <ComicBlock x={92} y={30} w={56} h={60} fill={DAY_SUN} label="Adapt" fontSize={8.2} />
          <CartoonFace cx={120} cy={44} scale={0.54} mood="grin" />
        </g>
        <path d="M150 60 L170 60" stroke="#0f8a5f" strokeWidth="2.6" className="pc-dash" />
        <ComicBlock x={170} y={36} w={56} h={48} fill={DAY_PEACH} label="Sock" fontSize={8.5} />
        <ComicPop x={120} y={16} text="CLICK!" fill={DAY_MINT} rotate={-5} />
      </g>
    ),

  /* 17. Behavioral Patterns */
  'behavioral-patterns': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_AMBER} />
        <circle cx="52" cy="58" r="18" fill="none" stroke={NIGHT_AMBER} strokeWidth="2" className="pc-sonar" />
        <NeonBlock x={18} y={36} w={68} h={44} color={NIGHT_AMBER} label="Subject" fontSize={8.2} />
        <path d="M88 46 L146 26" stroke={NIGHT_CYAN} strokeWidth="1.9" className="pc-dash-fast" />
        <path d="M88 58 L146 58" stroke={NIGHT_MINT} strokeWidth="1.9" className="pc-dash-fast" />
        <path d="M88 70 L146 90" stroke={NIGHT_VIOLET} strokeWidth="1.9" className="pc-dash-fast" />
        <g className="pc-jump-1"><NeonBlock x={148} y={14} w={74} h={24} color={NIGHT_MINT} label="Obs A" fontSize={8} /></g>
        <g className="pc-jump-2"><NeonBlock x={148} y={46} w={74} h={24} color={NIGHT_CYAN} label="Obs B" fontSize={8} /></g>
        <g className="pc-jump-3"><NeonBlock x={148} y={78} w={74} h={24} color={NIGHT_VIOLET} label="Obs C" fontSize={8} /></g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#fff0b5" />
        <circle cx="52" cy="58" r="18" fill="none" stroke={DAY_CORAL} strokeWidth="2.2" className="pc-sonar" />
        <ComicBlock x={18} y={36} w={68} h={44} fill={DAY_SUN} label="Subject" fontSize={8.2} />
        <path d="M88 46 L146 26" stroke={DAY_INK} strokeWidth="2" className="pc-dash" />
        <path d="M88 58 L146 58" stroke={DAY_INK} strokeWidth="2" className="pc-dash" />
        <path d="M88 70 L146 90" stroke={DAY_INK} strokeWidth="2" className="pc-dash" />
        <g className="pc-jump-1"><ComicBlock x={148} y={14} w={74} h={24} fill={DAY_MINT} label="Obs A" fontSize={8} /></g>
        <g className="pc-jump-2"><ComicBlock x={148} y={46} w={74} h={24} fill={DAY_SKY} label="Obs B" fontSize={8} /></g>
        <g className="pc-jump-3"><ComicBlock x={148} y={78} w={74} h={24} fill={DAY_GRAPE} label="Obs C" fontSize={8} /></g>
        <ComicPop x={52} y={20} text="PING!" fill={DAY_CORAL} textColor={DAY_CREAM} rotate={-8} />
      </g>
    ),

  /* 18. Dependency Injection & LLD */
  'dependency-injection-lld': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_MINT} />
        <NeonBlock x={14} y={34} w={62} h={50} color={NIGHT_VIOLET} label="DI" fontSize={11} />
        <path d="M78 59 L146 59" stroke={NIGHT_MINT} strokeWidth="2.4" className="pc-dash-fast" />
        <g className="oc-inject oc-hover-fast">
          <NeonBlock x={92} y={45} w={42} h={28} color={NIGHT_MINT} label="DB" fontSize={8.5} />
        </g>
        <NeonBlock x={148} y={34} w={78} h={50} color={NIGHT_AMBER} label="Service" fontSize={9} />
        <CartoonFace cx={187} cy={47} scale={0.54} color={NIGHT_AMBER} mood="happy" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ebe2ff" />
        <ComicBlock x={14} y={34} w={62} h={50} fill={DAY_GRAPE} label="DI" fontSize={11} />
        <path d="M78 59 L146 59" stroke="#0f8a5f" strokeWidth="2.6" className="pc-dash" />
        <g className="oc-inject oc-hover-fast">
          <ComicBlock x={92} y={45} w={42} h={28} fill={DAY_MINT} label="DB" fontSize={8.5} />
        </g>
        <ComicBlock x={148} y={34} w={78} h={50} fill={DAY_PEACH} label="Service" fontSize={9} />
        <CartoonFace cx={187} cy={47} scale={0.54} mood="grin" />
        <ComicPop x={112} y={20} text="INJECT!" fill={DAY_SUN} rotate={-5} />
      </g>
    ),
};
