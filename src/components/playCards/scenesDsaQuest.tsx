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

export const DSA_QUEST_SCENES: Record<string, (isDark: boolean) => React.ReactNode> = {
  /* ---------------------------------------------------------------------- */
  /* 1. COIN CASHIER — Greedy vs DP                                         */
  /* ---------------------------------------------------------------------- */
  'coin-change': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop accent={NIGHT_AMBER} />
        {/* Laser coin chute tube */}
        <path d="M98 6 L98 24 M142 6 L142 24" stroke={NIGHT_CYAN} strokeWidth="1.5" strokeDasharray="3 2" opacity="0.7" />
        <rect x="92" y="4" width="56" height="9" rx="3" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.4" />
        <text x="120" y="9" textAnchor="middle" dominantBaseline="central" fontSize="6.2" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>
          DP=6
        </text>
        {/* Holographic tray & glowing floor beam */}
        <rect x="40" y="88" width="160" height="10" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.6" />
        <line x1="48" y1="88" x2="192" y2="88" stroke={NIGHT_MINT} strokeWidth="2" className="pc-dash" />
        {/* 3 cyber-cartoon coins slamming in with plasma rings */}
        {[
          { cx: 76, lbl: '1', col: NIGHT_AMBER, cls: 'pc-coin-night-1', mood: 'happy' as const },
          { cx: 120, lbl: '3', col: NIGHT_MINT, cls: 'pc-coin-night-2', mood: 'wink' as const },
          { cx: 164, lbl: '4', col: NIGHT_CORAL, cls: 'pc-coin-night-3', mood: 'wow' as const },
        ].map((c) => (
          <g key={c.lbl} className={`${c.cls} pc-hover-fast`}>
            <circle cx={c.cx} cy="71" r="19" fill={c.col} opacity="0.16" className="pc-glow-pulse" />
            <circle cx={c.cx} cy="71" r="17" fill={NIGHT_PANEL} stroke={c.col} strokeWidth="2.2" />
            <circle cx={c.cx} cy="71" r="13" fill="none" stroke={c.col} strokeWidth="0.9" strokeDasharray="2 2" opacity="0.8" />
            <CartoonFace cx={c.cx} cy={67} scale={0.78} color={c.col} mood={c.mood} />
            <text x={c.cx} y="78.5" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_WHITE}>
              {c.lbl}
            </text>
          </g>
        ))}
        <LightningBolt x={54} y={40} scale={0.85} fill={NIGHT_AMBER} className="pc-zap-1" />
        <LightningBolt x={188} y={44} scale={0.78} fill={NIGHT_MINT} className="pc-zap-2" />
        <ComicPop x={182} y={28} text="ZAP!" dark fill="#0d2a3d" textColor={NIGHT_MINT} rotate={8} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ffe08a" />
        {/* Wooden striped diner/cashier counter */}
        <rect x="34" y="88" width="172" height="12" rx="6" fill="#d99b56" stroke={DAY_INK} strokeWidth="2" />
        <rect x="40" y="90" width="160" height="3.5" rx="1.8" fill="#f7cf92" opacity="0.7" />
        {/* Little sunny cash-register bell dome on far right */}
        <g transform="translate(194 78)">
          <g className="pc-wobble">
            <path d="M-9 10 A9 9 0 0 1 9 10 Z" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.6" />
            <circle cx="0" cy="-1" r="2.2" fill={DAY_INK} />
          </g>
        </g>
        {/* 3 bouncy smiling cartoon coins hopping with squash & stretch! */}
        {[
          { cx: 74, lbl: '1', bg: DAY_SUN, cheek: '#ff7e7e', cls: 'pc-coin-day-1', mood: 'happy' as const },
          { cx: 118, lbl: '3', bg: DAY_MINT, cheek: '#ffb37a', cls: 'pc-coin-day-2', mood: 'grin' as const },
          { cx: 162, lbl: '4', bg: DAY_PEACH, cheek: '#ff7e7e', cls: 'pc-coin-day-3', mood: 'wink' as const },
        ].map((c) => (
          <g key={c.lbl} className={`${c.cls} pc-hover-fast`}>
            {/* Offset comic drop shadow */}
            <circle cx={c.cx + 2} cy="71" r="17" fill={DAY_INK} opacity="0.2" />
            <circle cx={c.cx} cy="69" r="17" fill={c.bg} stroke={DAY_INK} strokeWidth="2.2" />
            <circle cx={c.cx} cy="69" r="13" fill="none" stroke={DAY_INK} strokeWidth="0.9" strokeDasharray="2.5 2" opacity="0.5" />
            <ellipse cx={c.cx - 5} cy="59" rx="5" ry="2.4" fill="#ffffff" opacity="0.55" transform={`rotate(-22 ${c.cx - 5} 59)`} />
            <CartoonFace cx={c.cx} cy={64.5} scale={0.8} mood={c.mood} cheekColor={c.cheek} />
            <text x={c.cx} y="76" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
              {c.lbl}
            </text>
          </g>
        ))}
        <ComicPop x={118} y={20} text="DING!" fill={DAY_SUN} rotate={-7} />
        <TwinkleStar cx={50} cy={38} r={4.5} fill={DAY_SUN} stroke={DAY_INK} className="pc-star-1" />
        <TwinkleStar cx={182} cy={34} r={3.8} fill={DAY_MINT} stroke={DAY_INK} className="pc-star-2" />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 2. BIG-O BATTLE — Stopwatch vs Complexity                              */
  /* ---------------------------------------------------------------------- */
  'big-o-battle': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CORAL} />
        {/* Orbiting radar rings */}
        <circle cx="120" cy="60" r="38" fill="none" stroke={NIGHT_CYAN} strokeWidth="1" strokeDasharray="4 4" opacity="0.4" className="pc-spin" />
        <circle cx="120" cy="60" r="34" fill="none" stroke={NIGHT_AMBER} strokeWidth="1" className="pc-sonar" opacity="0.5" />
        {/* Turbo cyber-gauge dial */}
        <g className="pc-turbo-ring">
          <rect x="108" y="16" width="24" height="8" rx="3" fill={NIGHT_PANEL} stroke={NIGHT_AMBER} strokeWidth="1.6" />
          <circle cx="120" cy="60" r="33" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2.4" />
          <path d="M94 74 A29 29 0 0 1 120 31" fill="none" stroke={NIGHT_MINT} strokeWidth="5.5" strokeLinecap="round" />
          <path d="M120 31 A29 29 0 0 1 146 74" fill="none" stroke={NIGHT_CORAL} strokeWidth="5.5" strokeLinecap="round" />
          <CartoonFace cx={120} cy={74} scale={0.78} color={NIGHT_CYAN} mood="focus" />
          <g className="pc-needle-night pc-hover-turbo">
            <line x1="120" y1="60" x2="120" y2="31" stroke={NIGHT_AMBER} strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="120" cy="31" r="2.6" fill={NIGHT_WHITE} />
          </g>
          <circle cx="120" cy="60" r="5" fill={NIGHT_AMBER} stroke={NIGHT_WHITE} strokeWidth="1.4" />
        </g>
        {/* Neon Left/Right signboards */}
        <rect x="16" y="48" width="60" height="22" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="1.5" />
        <text x="46" y="59.5" textAnchor="middle" dominantBaseline="central" fontSize="8.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>
          O(log n)
        </text>
        <rect x="164" y="48" width="60" height="22" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_CORAL} strokeWidth="1.5" />
        <text x="194" y="59.5" textAnchor="middle" dominantBaseline="central" fontSize="9.2" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CORAL}>
          O(n²)
        </text>
        <LightningBolt x={162} y={26} scale={0.95} fill={NIGHT_CORAL} className="pc-zap-1" />
        <LightningBolt x={78} y={28} scale={0.85} fill={NIGHT_MINT} className="pc-zap-2" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#c8f5dc" />
        {/* Steam puffs bursting off red zone */}
        <PuffCluster x={156} y={36} fill="#ffffff" stroke={DAY_INK} />
        {/* Goofy rattling stopwatch character */}
        <g className="pc-watch-day pc-hover-turbo">
          {/* Little ringing bell ears */}
          <path d="M90 36 L82 26" stroke={DAY_INK} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M150 36 L158 26" stroke={DAY_INK} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="80" cy="24" r="5.5" fill={DAY_CORAL} stroke={DAY_INK} strokeWidth="1.7" />
          <circle cx="160" cy="24" r="5.5" fill={DAY_MINT} stroke={DAY_INK} strokeWidth="1.7" />
          <rect x="108" y="15" width="24" height="9" rx="4" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2" />
          {/* Drop shadow + dial */}
          <circle cx="122" cy="63" r="34" fill={DAY_INK} opacity="0.2" />
          <circle cx="120" cy="60" r="34" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="2.6" />
          <path d="M93 74 A30 30 0 0 1 120 30" fill="none" stroke={DAY_MINT} strokeWidth="6" strokeLinecap="round" />
          <path d="M120 30 A30 30 0 0 1 147 74" fill="none" stroke={DAY_CORAL} strokeWidth="6" strokeLinecap="round" />
          <CartoonFace cx={120} cy={76} scale={0.85} mood="sweat" cheekColor={DAY_BERRY} />
          <g className="pc-needle-day pc-hover-turbo">
            <line x1="120" y1="60" x2="120" y2="30" stroke={DAY_INK} strokeWidth="3.5" strokeLinecap="round" />
          </g>
          <circle cx="120" cy="60" r="5.5" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2" />
        </g>
        <rect x="12" y="48" width="58" height="22" rx="11" fill="#dcf8e5" stroke={DAY_INK} strokeWidth="1.8" />
        <text x="41" y="59.5" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#0f704e">
          O(log n)
        </text>
        <rect x="170" y="48" width="56" height="22" rx="11" fill="#ffe0e0" stroke={DAY_INK} strokeWidth="1.8" />
        <text x="198" y="59.5" textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#b91c1c">
          O(n²)
        </text>
        <ComicPop x={52} y={24} text="TICK!" fill={DAY_SUN} rotate={-10} />
        <ComicPop x={188} y={22} text="WHOA!" fill={DAY_CORAL} textColor={DAY_CREAM} delay rotate={9} />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 3. PATTERN DETECTIVE — Choosing the Algorithm                          */
  /* ---------------------------------------------------------------------- */
  'pattern-detective': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        {/* Dark forensics evidence tiles */}
        {[
          { x: 24, lbl: 'WIN', col: NIGHT_CYAN, cls: '' },
          { x: 92, lbl: 'BFS', col: NIGHT_MINT, cls: 'pc-clue-pop' },
          { x: 160, lbl: 'DP', col: NIGHT_VIOLET, cls: '' },
        ].map((t) => (
          <g key={t.lbl} className={t.cls}>
            <rect x={t.x} y="42" width="56" height="44" rx="7" fill={NIGHT_PANEL} stroke={t.col} strokeWidth="1.8" />
            <text x={t.x + 28} y="65" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={t.col}>
              {t.lbl}
            </text>
            <circle cx={t.x + 28} cy="50" r="2.2" fill={t.col} opacity="0.7" />
          </g>
        ))}
        {/* Floating cartoon spy-drone sweeping a bright cyan cone beam! */}
        <g className="pc-drone-night pc-hover-fast">
          <polygon points="120,30 88,92 152,92" fill={NIGHT_CYAN} opacity="0.16" />
          <line x1="120" y1="30" x2="90" y2="90" stroke={NIGHT_CYAN} strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
          <line x1="120" y1="30" x2="150" y2="90" stroke={NIGHT_CYAN} strokeWidth="1" strokeDasharray="3 3" opacity="0.65" />
          {/* Cute spy goggles body */}
          <rect x="98" y="14" width="44" height="20" rx="10" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2" />
          <circle cx="111" cy="24" r="6" fill="#071a30" stroke={NIGHT_MINT} strokeWidth="1.6" />
          <circle cx="129" cy="24" r="6" fill="#071a30" stroke={NIGHT_MINT} strokeWidth="1.6" />
          <circle cx="111" cy="24" r="2.4" fill={NIGHT_MINT} className="pc-eye-blink" />
          <circle cx="129" cy="24" r="2.4" fill={NIGHT_MINT} className="pc-eye-blink" />
        </g>
        <ComicPop x={182} y={22} text="SCAN!" dark fill="#0d2a3d" textColor={NIGHT_CYAN} rotate={7} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#e2d9ff" />
        {/* Clue cards on comic desk */}
        {[
          { x: 24, lbl: 'WIN', bg: DAY_CREAM, cls: '' },
          { x: 92, lbl: 'BFS', bg: DAY_MINT, cls: 'pc-clue-pop' },
          { x: 160, lbl: 'DP', bg: DAY_CREAM, cls: '' },
        ].map((t) => (
          <g key={t.lbl} className={t.cls}>
            <rect x={t.x + 2.5} y="43.5" width="56" height="44" rx="8" fill={DAY_INK} opacity="0.22" />
            <rect x={t.x} y="41" width="56" height="44" rx="8" fill={t.bg} stroke={DAY_INK} strokeWidth="2.2" />
            {/* Little pushpin on top */}
            <circle cx={t.x + 28} cy="45" r="3" fill={t.lbl === 'BFS' ? DAY_CORAL : DAY_SUN} stroke={DAY_INK} strokeWidth="1.2" />
            <text x={t.x + 28} y="65" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
              {t.lbl}
            </text>
          </g>
        ))}
        {/* Cartoon magnifying glass with peeking detective eyes + fedora! */}
        <g className="pc-lens-day pc-hover-fast">
          <line x1="136" y1="68" x2="152" y2="86" stroke={DAY_INK} strokeWidth="7" strokeLinecap="round" />
          <line x1="136" y1="68" x2="152" y2="86" stroke="#c98042" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="120" cy="52" r="21" fill="rgba(195,177,255,0.42)" stroke={DAY_INK} strokeWidth="2.8" />
          <circle cx="120" cy="52" r="16" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="16 26" opacity="0.85" />
          {/* Adorable peeking detective eyes */}
          <CartoonFace cx={120} cy={52} scale={0.9} mood="wink" cheekColor={DAY_BERRY} />
          {/* Mini detective hat perched on lens rim */}
          <path d="M104 33 Q120 26 136 33 Z" fill="#5e4d82" stroke={DAY_INK} strokeWidth="1.7" />
          <path d="M109 32 L113 21 Q120 25 127 21 L131 32 Z" fill="#7c68a6" stroke={DAY_INK} strokeWidth="1.7" />
          <rect x="110" y="29" width="20" height="3" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="0.9" />
        </g>
        <ComicPop x={182} y={24} text="AHA!" fill={DAY_SUN} rotate={9} />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 4. BINARY SEARCH BOT — Halving the line                                */
  /* ---------------------------------------------------------------------- */
  'number-guess': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_CYAN} />
        <line x1="20" y1="68" x2="220" y2="68" stroke={NIGHT_CYAN} strokeWidth="1.8" strokeDasharray="4 3" opacity="0.7" />
        {/* Shrinking neon search brackets [L .. R] */}
        <g className="pc-bracket-l pc-hover-fast">
          <path d="M26 48 L19 48 L19 88 L26 88" fill="none" stroke={NIGHT_CORAL} strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <g className="pc-bracket-r pc-hover-fast">
          <path d="M214 48 L221 48 L221 88 L214 88" fill="none" stroke={NIGHT_CORAL} strokeWidth="2.4" strokeLinecap="round" />
        </g>
        {/* Sonar ring pulsing off target node 4 */}
        <circle cx="120" cy="68" r="14" fill="none" stroke={NIGHT_AMBER} strokeWidth="2" className="pc-sonar" />
        {[1, 2, 3, 4, 5, 6, 7].map((n, i) => {
          const cx = 33 + i * 29;
          const isMid = n === 4;
          const col = isMid ? NIGHT_AMBER : n < 4 ? NIGHT_VIOLET : NIGHT_MINT;
          return (
            <g key={n}>
              <circle cx={cx} cy="68" r={isMid ? 14 : 10} fill={NIGHT_PANEL} stroke={col} strokeWidth={isMid ? 2.4 : 1.7} />
              <text x={cx} y="68.5" textAnchor="middle" dominantBaseline="central" fontSize={isMid ? 10 : 8.5} fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={col}>
                {n}
              </text>
            </g>
          );
        })}
        {/* Cute hovering cyber-bot head beaming laser to MID */}
        <g className="pc-bob">
          <line x1="120" y1="37" x2="120" y2="52" stroke={NIGHT_AMBER} strokeWidth="2" className="pc-dash-fast" />
          <rect x="98" y="14" width="44" height="22" rx="7" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.9" />
          <rect x="104" y="19" width="32" height="12" rx="4" fill="#061426" stroke={NIGHT_MINT} strokeWidth="1" />
          <text x="120" y="25.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>
            MID=4
          </text>
          <line x1="120" y1="14" x2="120" y2="7" stroke={NIGHT_CYAN} strokeWidth="1.8" />
          <circle cx="120" cy="6" r="2.6" fill={NIGHT_AMBER} className="pc-glow-pulse" />
        </g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#cce8ff" />
        <line x1="20" y1="74" x2="220" y2="74" stroke={DAY_INK} strokeWidth="3" strokeLinecap="round" />
        {/* Bouncing numbered stepping stones */}
        {[1, 2, 3, 4, 5, 6, 7].map((n, i) => {
          const cx = 33 + i * 29;
          const isMid = n === 4;
          return (
            <g key={n}>
              <circle cx={cx + 1.5} cy="76" r={isMid ? 14 : 10.5} fill={DAY_INK} opacity="0.2" />
              <circle
                cx={cx}
                cy="74"
                r={isMid ? 14 : 10.5}
                fill={isMid ? DAY_SUN : n < 4 ? '#ebe4f5' : DAY_MINT}
                stroke={DAY_INK}
                strokeWidth={isMid ? 2.4 : 1.8}
              />
              <text x={cx} y="74.5" textAnchor="middle" dominantBaseline="central" fontSize={isMid ? 10.5 : 8.5} fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
                {n}
              </text>
            </g>
          );
        })}
        {/* Cheerful hopping pointer robot with bouncing face */}
        <g className="pc-bsearch-day pc-hover-fast">
          <rect x="102" y="22" width="36" height="23" rx="8" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="2.2" />
          <CartoonFace cx={120} cy={34} scale={0.88} mood="grin" cheekColor={DAY_BERRY} />
          <line x1="120" y1="22" x2="120" y2="14" stroke={DAY_INK} strokeWidth="2" />
          <circle cx="120" cy="12" r="3.5" fill={DAY_CORAL} stroke={DAY_INK} strokeWidth="1.5" />
          <polygon points="113,45 127,45 120,56" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.8" strokeLinejoin="round" />
        </g>
        <ComicPop x={52} y={24} text="MID!" fill={DAY_MINT} rotate={-9} />
        <TwinkleStar cx={182} cy={32} r={4.5} fill={DAY_SUN} stroke={DAY_INK} className="pc-star-1" />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 5. BRACKET RUSH — Stacks & LIFO (ZERO clipping!)                       */
  /* ---------------------------------------------------------------------- */
  'bracket-rush': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_VIOLET} />
        {/* Glowing gravity-chamber containment tube */}
        <path
          d="M78 30 L78 96 L162 96 L162 30"
          fill="rgba(14, 36, 66, 0.55)"
          stroke={NIGHT_CYAN}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <line x1="78" y1="30" x2="162" y2="30" stroke={NIGHT_CYAN} strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
        {/* Neon bottom & middle bracket bars */}
        <g className="pc-stack-squash">
          <rect x="88" y="72" width="64" height="18" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.9" />
          <text x="120" y="81.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>
            {'{ }'}
          </text>
          <rect x="88" y="50" width="64" height="18" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_VIOLET} strokeWidth="1.9" />
          <text x="120" y="59.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_VIOLET}>
            {'[ ]'}
          </text>
        </g>
        {/* Animated plasma bracket slamming safely INSIDE viewBox */}
        <g className="pc-plasma-night pc-hover-fast">
          <rect x="88" y="28" width="64" height="18" rx="5" fill="#2c2410" stroke={NIGHT_AMBER} strokeWidth="2.2" />
          <CartoonFace cx={102} cy={37} scale={0.58} color={NIGHT_AMBER} mood="happy" />
          <text x="128" y="37.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>
            {'( )'}
          </text>
        </g>
        <LightningBolt x={60} y={56} scale={0.85} fill={NIGHT_CYAN} className="pc-zap-1" />
        <LightningBolt x={182} y={52} scale={0.85} fill={NIGHT_AMBER} className="pc-zap-2" />
        <ComicPop x={192} y={24} text="PUSH!" dark fill="#0d2a3d" textColor={NIGHT_AMBER} rotate={7} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffe3c2" />
        {/* Cozy ceramic pancake plate + stack tower */}
        <ellipse cx="120" cy="99" rx="58" ry="6.5" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="2" />
        <path
          d="M78 36 L78 96 L162 96 L162 36"
          fill="rgba(255,253,248,0.65)"
          stroke={DAY_INK}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <g className="pc-stack-squash">
          <rect x="88" y="74" width="64" height="18" rx="7" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="2" />
          <text x="120" y="83.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
            {'{ }'}
          </text>
          <rect x="88" y="53" width="64" height="18" rx="7" fill={DAY_GRAPE} stroke={DAY_INK} strokeWidth="2" />
          <text x="120" y="62.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
            {'[ ]'}
          </text>
        </g>
        {/* Happy flipping pancake bracket (bounded safely inside 116px viewBox!) */}
        <g className="pc-pancake-day pc-hover-fast">
          <rect x="88" y="31" width="64" height="18" rx="7" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2.1" />
          {/* Little butter pat on top */}
          <rect x="113" y="26" width="14" height="6" rx="2" fill="#fff7b8" stroke={DAY_INK} strokeWidth="1.2" />
          <CartoonFace cx={103} cy={40} scale={0.58} mood="wink" />
          <text x="130" y="40.5" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
            {'( )'}
          </text>
        </g>
        <ComicPop x={46} y={32} text="PLOP!" fill={DAY_BERRY} rotate={-11} />
        <TwinkleStar cx={188} cy={42} r={4.5} fill={DAY_SUN} stroke={DAY_INK} className="pc-star-1" />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 6. TOWER OF HANOI — Recursion                                          */
  /* ---------------------------------------------------------------------- */
  hanoi: (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CYAN} />
        {/* Luminous dotted levitation trajectory arc from peg 1 -> peg 3 */}
        <path
          d="M58 52 Q120 8 182 52"
          fill="none"
          stroke={NIGHT_AMBER}
          strokeWidth="1.6"
          className="pc-dash-fast"
          opacity="0.7"
        />
        {/* Glowing neon floor rail & pylons */}
        <rect x="20" y="92" width="200" height="8" rx="4" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.8" />
        {[58, 120, 182].map((px) => (
          <g key={px}>
            <rect x={px - 3} y="32" width="6" height="60" rx="3" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.5" />
            <circle cx={px} cy="30" r="3" fill={NIGHT_CYAN} className="pc-glow-pulse" />
          </g>
        ))}
        {/* Crystal rings on Peg 1 */}
        <rect x="34" y="79" width="48" height="12" rx="6" fill="#0d2a47" stroke={NIGHT_CYAN} strokeWidth="1.8" />
        <rect x="40" y="65" width="36" height="12" rx="6" fill="#0c2e33" stroke={NIGHT_MINT} strokeWidth="1.8" />
        {/* Levitating amber crystal ring zooming across to Peg 3 */}
        <g className="pc-hanoi-night pc-hover-fast">
          <rect x="46" y="51" width="24" height="12" rx="6" fill="#33260f" stroke={NIGHT_AMBER} strokeWidth="2.1" />
          <CartoonFace cx={58} cy={57} scale={0.5} color={NIGHT_AMBER} mood="happy" />
        </g>
        <ComicPop x={182} y={24} text="2ⁿ-1" dark fill="#0d2a3d" textColor={NIGHT_MINT} rotate={5} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffdfb8" />
        <path
          d="M58 58 Q90 8 120 58"
          fill="none"
          stroke={DAY_CORAL}
          strokeWidth="1.8"
          strokeDasharray="4 4"
          opacity="0.65"
        />
        {/* Wooden toy base & pegs */}
        <rect x="20" y="92" width="200" height="10" rx="5" fill={DAY_PEACH} stroke={DAY_INK} strokeWidth="2" />
        {[58, 120, 182].map((px) => (
          <rect key={px} x={px - 3.5} y="34" width="7" height="58" rx="3.5" fill="#e9dfc8" stroke={DAY_INK} strokeWidth="1.8" />
        ))}
        {/* Bouncy toy disks */}
        <rect x="33" y="79" width="50" height="12" rx="6" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="1.9" />
        <rect x="39" y="65" width="38" height="12" rx="6" fill={DAY_MINT} stroke={DAY_INK} strokeWidth="1.9" />
        {/* Cheerful hopping golden top disk */}
        <g className="pc-hanoi-day pc-hover-fast">
          <rect x="45" y="51" width="26" height="12" rx="6" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2" />
          <CartoonFace cx={58} cy={57} scale={0.52} mood="grin" />
        </g>
        <ComicPop x={176} y={24} text="HOP!" fill={DAY_SUN} rotate={8} />
        <PuffCluster x={58} y={48} />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 7. N-QUEENS — Backtracking                                             */
  /* ---------------------------------------------------------------------- */
  'n-queens': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        <rect x="74" y="16" width="92" height="84" rx="6" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => {
            const queen = (r === 0 && c === 1) || (r === 1 && c === 3) || (r === 2 && c === 0) || (r === 3 && c === 2);
            const cls = `pc-jump-${r + 1}`;
            return (
              <g key={`${r}-${c}`}>
                <rect
                  x={78 + c * 21}
                  y={20 + r * 19}
                  width="21"
                  height="19"
                  fill={queen ? 'rgba(242,184,75,0.22)' : (r + c) % 2 ? '#122b4f' : '#09182e'}
                  stroke={NIGHT_CYAN}
                  strokeWidth="0.6"
                  strokeOpacity="0.45"
                />
                {queen && (
                  <text
                    x={88.5 + c * 21}
                    y={30 + r * 19}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="12"
                    fill={NIGHT_AMBER}
                    className={`${cls} pc-hover-fast`}
                  >
                    ♛
                  </text>
                )}
              </g>
            );
          })
        )}
        <line x1="78" y1="20" x2="162" y2="96" stroke={NIGHT_CORAL} strokeWidth="1.2" className="pc-dash-fast" opacity="0.65" />
        <ComicPop x={38} y={32} text="SAFE!" dark fill="#0d2a3d" textColor={NIGHT_MINT} rotate={-8} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ebe2ff" />
        <rect x="76" y="18" width="92" height="84" rx="8" fill={DAY_INK} opacity="0.2" />
        <rect x="74" y="15" width="92" height="84" rx="8" fill={DAY_INK} />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => {
            const queen = (r === 0 && c === 1) || (r === 1 && c === 3) || (r === 2 && c === 0) || (r === 3 && c === 2);
            const cls = `pc-jump-${r + 1}`;
            return (
              <g key={`${r}-${c}`}>
                <rect
                  x={78 + c * 21}
                  y={19 + r * 19}
                  width="21"
                  height="19"
                  fill={queen ? DAY_SUN : (r + c) % 2 ? '#e9e1fa' : DAY_CREAM}
                  stroke={DAY_INK}
                  strokeWidth="1"
                />
                {queen && (
                  <text
                    x={88.5 + c * 21}
                    y={29 + r * 19}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize="12.5"
                    fill={DAY_INK}
                    className={`${cls} pc-hover-fast`}
                  >
                    ♛
                  </text>
                )}
              </g>
            );
          })
        )}
        <ComicPop x={198} y={32} text="NICE!" fill={DAY_MINT} rotate={9} />
        <TwinkleStar cx={44} cy={46} r={4.5} fill={DAY_SUN} stroke={DAY_INK} className="pc-star-1" />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 8. MAZE RACE: BFS vs DFS                                               */
  /* ---------------------------------------------------------------------- */
  'maze-race': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_MINT} />
        <circle cx="56" cy="34" r="10" fill="none" stroke={NIGHT_CYAN} strokeWidth="1.5" className="pc-sonar" />
        {[0, 1, 2, 3, 4].map((c) =>
          [0, 1, 2].map((r) => {
            const wall = (c === 1 && r === 1) || (c === 3 && r === 0) || (c === 3 && r === 1);
            const bfs = (c === 0 && r === 0) || (c === 1 && r === 0) || (c === 2 && r === 0) || (c === 2 && r === 1) || (c === 2 && r === 2) || (c === 3 && r === 2) || (c === 4 && r === 2);
            return (
              <rect
                key={`${r}-${c}`}
                x={42 + c * 32}
                y={24 + r * 24}
                width="26"
                height="19"
                rx="4"
                fill={wall ? '#050d1a' : bfs ? 'rgba(92,225,198,0.22)' : NIGHT_PANEL}
                stroke={wall ? '#355273' : bfs ? NIGHT_MINT : '#264b75'}
                strokeWidth={bfs ? 1.8 : 1.1}
                className={bfs ? `pc-jump-${(c % 4) + 1}` : undefined}
              />
            );
          })
        )}
        <path d="M55 34 L119 34 L119 82 L183 82" fill="none" stroke={NIGHT_AMBER} strokeWidth="2" className="pc-dash-fast" />
        <TwinkleStar cx={183} cy={82} r={5} fill={NIGHT_AMBER} className="pc-star-2" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#cef5e5" />
        {[0, 1, 2, 3, 4].map((c) =>
          [0, 1, 2].map((r) => {
            const wall = (c === 1 && r === 1) || (c === 3 && r === 0) || (c === 3 && r === 1);
            const bfs = (c === 0 && r === 0) || (c === 1 && r === 0) || (c === 2 && r === 0) || (c === 2 && r === 1) || (c === 2 && r === 2) || (c === 3 && r === 2) || (c === 4 && r === 2);
            return (
              <rect
                key={`${r}-${c}`}
                x={42 + c * 32}
                y={24 + r * 24}
                width="26"
                height="19"
                rx="5"
                fill={wall ? '#4a4760' : bfs ? DAY_MINT : DAY_CREAM}
                stroke={DAY_INK}
                strokeWidth="1.8"
                className={bfs ? `pc-jump-${(c % 4) + 1}` : undefined}
              />
            );
          })
        )}
        {/* Cute finish flag */}
        <g transform="translate(185 68)">
          <line x1="0" y1="0" x2="0" y2="18" stroke={DAY_INK} strokeWidth="2" />
          <polygon points="0,0 13,4 0,9" fill={DAY_CORAL} stroke={DAY_INK} strokeWidth="1.3" />
        </g>
        <ComicPop x={52} y={18} text="GO!" fill={DAY_SUN} rotate={-8} />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 9. BIT FLIPPER — Binary Switches                                       */
  /* ---------------------------------------------------------------------- */
  'bit-flipper': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_MINT} />
        {[1, 0, 1, 1, 0, 1].map((bit, i) => {
          const x = 22 + i * 33;
          const col = bit ? NIGHT_MINT : NIGHT_CYAN;
          return (
            <g key={i} className={`${i % 2 ? 'pc-lever-a' : 'pc-lever-b'} pc-hover-fast`}>
              <rect x={x} y="34" width="26" height="48" rx="6" fill={NIGHT_PANEL} stroke={col} strokeWidth="1.9" />
              <circle cx={x + 13} cy="42" r="2.6" fill={bit ? NIGHT_AMBER : '#244162'} />
              <text x={x + 13} y="64" textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={col}>
                {bit}
              </text>
            </g>
          );
        })}
        <LightningBolt x={120} y={20} scale={0.9} fill={NIGHT_AMBER} className="pc-zap-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#d3f7df" />
        {[1, 0, 1, 1, 0, 1].map((bit, i) => {
          const x = 22 + i * 33;
          return (
            <g key={i} className={`${i % 2 ? 'pc-lever-a' : 'pc-lever-b'} pc-hover-fast`}>
              <rect x={x + 2} y="37" width="26" height="48" rx="8" fill={DAY_INK} opacity="0.22" />
              <rect x={x} y="34" width="26" height="48" rx="8" fill={bit ? DAY_MINT : DAY_CREAM} stroke={DAY_INK} strokeWidth="2.1" />
              <circle cx={x + 13} cy="43" r="4" fill={bit ? DAY_SUN : '#e2e8f0'} stroke={DAY_INK} strokeWidth="1.3" />
              <text x={x + 13} y="65" textAnchor="middle" dominantBaseline="central" fontSize="13.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
                {bit}
              </text>
            </g>
          );
        })}
        <ComicPop x={182} y={20} text="XOR!" fill={DAY_SUN} rotate={8} />
      </g>
    ),

  /* ---------------------------------------------------------------------- */
  /* 10. HEAP HERO — Binary Heaps                                           */
  /* ---------------------------------------------------------------------- */
  'heap-builder': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_AMBER} />
        <polygon points="44,96 120,24 196,96" fill="rgba(242,184,75,0.08)" stroke={NIGHT_AMBER} strokeWidth="1.1" strokeDasharray="4 3" />
        <line x1="120" y1="36" x2="78" y2="74" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash" />
        <line x1="120" y1="36" x2="162" y2="74" stroke={NIGHT_CYAN} strokeWidth="2" opacity="0.6" />
        <circle cx="120" cy="36" r="15" fill={NIGHT_PANEL} stroke={NIGHT_MINT} strokeWidth="2.2" />
        <text x="120" y="37" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>2</text>
        <circle cx="162" cy="74" r="13" fill={NIGHT_PANEL} stroke={NIGHT_AMBER} strokeWidth="2" />
        <text x="162" y="75" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>9</text>
        <g className="pc-climb pc-hover-fast">
          <circle cx="78" cy="74" r="14" fill="#2e1828" stroke={NIGHT_ROSE} strokeWidth="2.2" />
          <CartoonFace cx={78} cy={70} scale={0.62} color={NIGHT_ROSE} mood="happy" />
          <text x="78" y="80" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_WHITE}>5</text>
        </g>
        <ComicPop x={182} y={28} text="HEAP!" dark fill="#0d2a3d" textColor={NIGHT_AMBER} rotate={7} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffe0ba" />
        <polygon points="44,98 120,22 196,98" fill="#ffe7c2" opacity="0.55" stroke={DAY_INK} strokeWidth="1.6" strokeLinejoin="round" />
        <line x1="120" y1="36" x2="78" y2="74" stroke={DAY_INK} strokeWidth="2.4" />
        <line x1="120" y1="36" x2="162" y2="74" stroke={DAY_INK} strokeWidth="2.4" />
        {/* Little golden crown on heap root */}
        <polygon points="110,20 113,12 117,17 120,10 123,17 127,12 130,20" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="120" cy="36" r="15" fill={DAY_MINT} stroke={DAY_INK} strokeWidth="2.2" />
        <text x="120" y="37" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>2</text>
        <circle cx="162" cy="74" r="13.5" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="2" />
        <text x="162" y="75" textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>9</text>
        <g className="pc-climb pc-hover-fast">
          <circle cx="78" cy="74" r="14" fill={DAY_BERRY} stroke={DAY_INK} strokeWidth="2.2" />
          <CartoonFace cx={78} cy={70} scale={0.62} mood="grin" />
          <text x="78" y="80" textAnchor="middle" dominantBaseline="central" fontSize="8.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>5</text>
        </g>
        <ComicPop x={52} y={28} text="UP!" fill={DAY_SUN} rotate={-10} />
      </g>
    ),
};
