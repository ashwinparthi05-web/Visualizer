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

const GearProp: React.FC<{
  cx: number;
  cy: number;
  r: number;
  fill: string;
  stroke: string;
  holeFill: string;
  className?: string;
}> = ({ cx, cy, r, fill, stroke, holeFill, className = 'oc-gear' }) => {
  const teeth = 8;
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const a = (Math.PI * i) / teeth;
    const rad = i % 2 === 0 ? r + 4.5 : r - 1;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return (
    <g className={className}>
      <polygon points={pts.join(' ')} fill={fill} stroke={stroke} strokeWidth="1.7" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={Math.max(4, r * 0.45)} fill={holeFill} stroke={stroke} strokeWidth="1.4" />
    </g>
  );
};

export const OOP_CORE_SCENES: Record<string, (isDark: boolean) => React.ReactNode> = {
  /* ==================== TIER 1: BEGINNER (4) ==================== */

  /* 1. Classes & Objects */
  'classes-objects': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CYAN} />
        {/* Dashed laser emitter rays */}
        <path d="M90 50 L132 34" stroke={NIGHT_CYAN} strokeWidth="1.9" className="pc-dash-fast" />
        <path d="M90 68 L132 82" stroke={NIGHT_MINT} strokeWidth="1.9" className="pc-dash-fast" />
        {/* Holographic blueprint Class mold */}
        <g className="oc-cloud-nod">
          <rect x="18" y="34" width="72" height="50" rx="6" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.9" strokeDasharray="4 3" />
          <CartoonFace cx={54} cy={49} scale={0.62} color={NIGHT_CYAN} mood="focus" />
          <text x="54" y="66" textAnchor="middle" fontSize="8.8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>Class</text>
          <text x="54" y="76" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#7aa8d1">blueprint</text>
        </g>
        {/* Materializing neon object clones */}
        <g className="oc-stamp-1 oc-hover-fast">
          <NeonBlock x={136} y={16} w={84} h={38} color={NIGHT_AMBER} />
          <CartoonFace cx={152} cy={35} scale={0.48} color={NIGHT_AMBER} mood="happy" />
          <text x={186} y={29} textAnchor="middle" dominantBaseline="central" fontSize="9.2" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>obj1</text>
          <text x={186} y={42} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#a8c7e5">0x1A</text>
        </g>
        <g className="oc-stamp-2 oc-hover-fast">
          <NeonBlock x={136} y={64} w={84} h={38} color={NIGHT_MINT} />
          <CartoonFace cx={152} cy={83} scale={0.48} color={NIGHT_MINT} mood="wink" />
          <text x={186} y={77} textAnchor="middle" dominantBaseline="central" fontSize="9.2" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>obj2</text>
          <text x={186} y={90} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#a8c7e5">0x2B</text>
        </g>
        <ComicPop x={112} y={16} text="SPAWN" dark fill="#0d2a3d" textColor={NIGHT_CYAN} rotate={-4} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#dcebff" />
        <path d="M90 50 L132 34" stroke={DAY_INK} strokeWidth="2.1" className="pc-dash" />
        <path d="M90 68 L132 82" stroke={DAY_INK} strokeWidth="2.1" className="pc-dash" />
        {/* Friendly blueprint cookie-press */}
        <g className="oc-cloud-nod">
          <rect x="20" y="36" width="70" height="50" rx="8" fill={DAY_INK} opacity="0.2" />
          <rect x="18" y="34" width="70" height="50" rx="8" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="2.1" strokeDasharray="5 3" />
          <CartoonFace cx={53} cy={49} scale={0.62} mood="grin" cheekColor={DAY_BERRY} />
          <text x="53" y="65" textAnchor="middle" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>Class</text>
          <text x="53" y="76" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#354759">blueprint</text>
        </g>
        {/* Bouncy stamped instances */}
        <g className="oc-stamp-1 oc-hover-fast">
          <ComicBlock x={136} y={16} w={84} h={38} fill={DAY_SUN} />
          <CartoonFace cx={152} cy={35} scale={0.48} mood="happy" />
          <text x={186} y={29} textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>obj1</text>
          <text x={186} y={42} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#434a54">0x1A</text>
        </g>
        <g className="oc-stamp-2 oc-hover-fast">
          <ComicBlock x={136} y={64} w={84} h={38} fill={DAY_MINT} />
          <CartoonFace cx={152} cy={83} scale={0.48} mood="wink" />
          <text x={186} y={77} textAnchor="middle" dominantBaseline="central" fontSize="9.5" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>obj2</text>
          <text x={186} y={90} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#1e493e">0x2B</text>
        </g>
        <ComicPop x={110} y={16} text="STAMP!" fill={DAY_BERRY} rotate={-7} />
      </g>
    ),

  /* 2. Constructors & this / self */
  'constructors-this': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_AMBER} />
        <GearProp cx={52} cy={58} r={19} fill={NIGHT_PANEL} stroke={NIGHT_AMBER} holeFill="#061426" className="oc-gear oc-hover-fast" />
        <text x="52" y="94" textAnchor="middle" fontSize="8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>init()</text>
        <path d="M78 58 L128 58" stroke={NIGHT_MINT} strokeWidth="2.2" className="pc-dash-fast" />
        <g className="oc-this-zip oc-hover-fast">
          <rect x="86" y="42" width="36" height="16" rx="4" fill="#2c2410" stroke={NIGHT_AMBER} strokeWidth="1.6" />
          <text x="104" y="50.5" textAnchor="middle" dominantBaseline="central" fontSize="7.6" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>this</text>
        </g>
        <NeonBlock x={132} y={32} w={90} h={54} color={NIGHT_MINT} label="User()" fontSize={10.5} />
        <CartoonFace cx={177} cy={45} scale={0.62} color={NIGHT_MINT} mood="grin" />
        <text x="177" y="75" textAnchor="middle" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>alive ✓</text>
        <LightningBolt x={122} y={24} scale={0.85} fill={NIGHT_AMBER} className="pc-zap-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#fff0b8" />
        <GearProp cx={52} cy={58} r={19} fill={DAY_SUN} stroke={DAY_INK} holeFill={DAY_CREAM} className="oc-gear oc-hover-fast" />
        <CartoonFace cx={52} cy={58} scale={0.48} mood="wink" />
        <text x="52" y="95" textAnchor="middle" fontSize="8.2" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#0f704e">init()</text>
        <path d="M78 58 L128 58" stroke="#0f8a5f" strokeWidth="2.5" className="pc-dash" />
        <g className="oc-this-zip oc-hover-fast">
          <rect x="86" y="42" width="36" height="16" rx="8" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.8" />
          <text x="104" y="50.5" textAnchor="middle" dominantBaseline="central" fontSize="7.8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>this</text>
        </g>
        <ComicBlock x={132} y={32} w={90} h={54} fill={DAY_MINT} label="User()" fontSize={10.5} />
        <CartoonFace cx={177} cy={45} scale={0.62} mood="happy" cheekColor={DAY_BERRY} />
        <text x="177" y="76" textAnchor="middle" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#0f704e">born ✓</text>
        <ComicPop x={182} y={16} text="INIT!" fill={DAY_SUN} rotate={7} />
      </g>
    ),

  /* 3. Access Modifiers & Guards */
  'access-modifiers': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CYAN} />
        {/* Public laser pass */}
        <NeonBlock x={14} y={24} w={60} h={24} color={NIGHT_MINT} label="+public" fontSize={7.8} />
        <path d="M76 36 L146 36" stroke={NIGHT_MINT} strokeWidth="2.2" className="pc-dash-fast" />
        {/* Private probe bouncing off forcefield shield */}
        <g className="oc-dart-bonk oc-hover-fast">
          <NeonBlock x={14} y={68} w={60} h={24} color={NIGHT_ROSE} label="-private" fontSize={7.5} />
        </g>
        <g className="oc-shield-block oc-hover-fast">
          <path d="M116 54 L134 60 L134 76 C134 86 125 92 116 96 C107 92 98 86 98 76 L98 60 Z" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2.2" />
          <CartoonFace cx={116} cy={74} scale={0.64} color={NIGHT_CYAN} mood="focus" />
        </g>
        <NeonBlock x={152} y={26} w={72} h={66} color={NIGHT_CYAN} label="Vault" fontSize={9.5} />
        <text x="188" y="75" textAnchor="middle" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>guarded</text>
        <ComicPop x={116} y={18} text="DENY!" dark fill="#2b171b" textColor={NIGHT_ROSE} rotate={-6} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#e2ebff" />
        <ComicBlock x={14} y={24} w={60} h={24} fill={DAY_MINT} label="+public" fontSize={7.8} />
        <path d="M76 36 L146 36" stroke="#0f8a5f" strokeWidth="2.5" className="pc-dash" />
        <g className="oc-dart-bonk oc-hover-fast">
          <ComicBlock x={14} y={68} w={60} h={24} fill={DAY_BERRY} label="-private" fontSize={7.5} />
        </g>
        <g className="oc-shield-block oc-hover-fast">
          <path d="M116 54 L134 60 L134 76 C134 86 125 92 116 96 C107 92 98 86 98 76 L98 60 Z" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="2.2" />
          <CartoonFace cx={116} cy={73} scale={0.66} mood="focus" />
        </g>
        <ComicBlock x={152} y={26} w={72} h={66} fill={DAY_CREAM} label="Vault" fontSize={9.5} />
        <text x="188" y="76" textAnchor="middle" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#434a54">guarded</text>
        <ComicPop x={116} y={18} text="NOPE!" fill={DAY_CORAL} textColor={DAY_CREAM} rotate={-8} />
      </g>
    ),

  /* 4. Static vs Instance Members */
  'static-vs-instance': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_AMBER} />
        <path d="M92 50 L64 68" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash-fast" />
        <path d="M148 50 L176 68" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash-fast" />
        <g className="oc-cloud-nod oc-hover-fast">
          <NeonBlock x={52} y={16} w={136} h={34} color={NIGHT_AMBER} />
          <CartoonFace cx={68} cy={33} scale={0.48} color={NIGHT_AMBER} mood="wink" />
          <text x={128} y={33.5} textAnchor="middle" dominantBaseline="central" fontSize="8.8" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_AMBER}>static count</text>
        </g>
        <g className="pc-jump-1 oc-hover-fast">
          <NeonBlock x={22} y={66} w={84} h={38} color={NIGHT_MINT} />
          <text x={64} y={79} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>inst A</text>
          <text x={64} y={93} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#a8e6dc">own id: 1</text>
        </g>
        <g className="pc-jump-3 oc-hover-fast">
          <NeonBlock x={134} y={66} w={84} h={38} color={NIGHT_CYAN} />
          <text x={176} y={79} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={NIGHT_CYAN}>inst B</text>
          <text x={176} y={93} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#a8d8ff">own id: 2</text>
        </g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#fff0b5" />
        <path d="M92 50 L64 68" stroke={DAY_INK} strokeWidth="2.3" className="pc-dash" />
        <path d="M148 50 L176 68" stroke={DAY_INK} strokeWidth="2.3" className="pc-dash" />
        <g className="oc-cloud-nod oc-hover-fast">
          <ComicBlock x={52} y={16} w={136} h={34} fill={DAY_SUN} />
          <CartoonFace cx={68} cy={33} scale={0.48} mood="grin" />
          <text x={128} y={33.5} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>static count</text>
        </g>
        <g className="pc-jump-1 oc-hover-fast">
          <ComicBlock x={22} y={66} w={84} h={38} fill={DAY_MINT} />
          <text x={64} y={79} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>inst A</text>
          <text x={64} y={93} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#0f5c42">own id: 1</text>
        </g>
        <g className="pc-jump-3 oc-hover-fast">
          <ComicBlock x={134} y={66} w={84} h={38} fill={DAY_SKY} />
          <text x={176} y={79} textAnchor="middle" dominantBaseline="central" fontSize="9" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>inst B</text>
          <text x={176} y={93} textAnchor="middle" dominantBaseline="central" fontSize="6.8" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill="#1e4976">own id: 2</text>
        </g>
        <ComicPop x={208} y={20} text="1X!" fill={DAY_SUN} rotate={9} />
      </g>
    ),

  /* ==================== TIER 2: PILLARS (5) ==================== */

  /* 5. Encapsulation */
  encapsulation: (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_CYAN} />
        <rect x="48" y="28" width="144" height="62" rx="31" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="2.2" />
        <rect x="56" y="36" width="128" height="46" rx="23" fill="none" stroke={NIGHT_MINT} strokeWidth="1.2" strokeDasharray="5 3" />
        <g className="pc-bob">
          <NeonBlock x={88} y={44} w={64} h={30} color={NIGHT_AMBER} label="🔒 data" fontSize={8.5} />
        </g>
        <NeonBlock x={10} y={47} w={42} h={24} color={NIGHT_MINT} label="get()" fontSize={7.8} />
        <NeonBlock x={188} y={47} w={42} h={24} color={NIGHT_ROSE} label="set()" fontSize={7.8} />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#d9efff" />
        <rect x="50" y="31" width="144" height="62" rx="31" fill={DAY_INK} opacity="0.2" />
        <rect x="48" y="28" width="144" height="62" rx="31" fill={DAY_SKY} stroke={DAY_INK} strokeWidth="2.4" />
        <rect x="56" y="36" width="128" height="46" rx="23" fill="#e6f5ff" stroke={DAY_INK} strokeWidth="1.2" strokeDasharray="4 3" />
        <g className="pc-bob">
          <ComicBlock x={88} y={44} w={64} h={30} fill={DAY_SUN} label="🔒 data" fontSize={8.5} />
        </g>
        <ComicBlock x={10} y={47} w={42} h={24} fill={DAY_MINT} label="get()" fontSize={7.8} />
        <ComicBlock x={188} y={47} w={42} h={24} fill={DAY_BERRY} label="set()" fontSize={7.8} />
        <ComicPop x={120} y={16} text="SAFE!" fill={DAY_MINT} rotate={-5} />
      </g>
    ),

  /* 6. Abstraction */
  abstraction: (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_VIOLET} />
        <rect x="116" y="22" width="104" height="74" rx="8" fill={NIGHT_PANEL} stroke={NIGHT_VIOLET} strokeWidth="1.6" strokeDasharray="4 3" />
        <GearProp cx={148} cy={52} r={14} fill="#182a4f" stroke={NIGHT_VIOLET} holeFill="#071428" className="oc-gear" />
        <GearProp cx={188} cy={68} r={11} fill="#0e2a42" stroke={NIGHT_CYAN} holeFill="#071428" className="oc-gear-rev" />
        <NeonBlock x={18} y={38} w={76} h={42} color={NIGHT_AMBER} label="pay()" fontSize={10} />
        <CartoonFace cx={56} cy={48} scale={0.5} color={NIGHT_AMBER} mood="wink" />
        <path d="M96 59 L116 59" stroke={NIGHT_CYAN} strokeWidth="2.4" className="pc-dash-fast" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#ebe2ff" />
        <rect x="116" y="22" width="104" height="74" rx="12" fill="#efe9ff" stroke={DAY_INK} strokeWidth="1.9" strokeDasharray="5 3" />
        <GearProp cx={148} cy={52} r={14} fill={DAY_GRAPE} stroke={DAY_INK} holeFill={DAY_CREAM} className="oc-gear" />
        <GearProp cx={188} cy={68} r={11} fill={DAY_SKY} stroke={DAY_INK} holeFill={DAY_CREAM} className="oc-gear-rev" />
        <ComicBlock x={18} y={38} w={76} h={42} fill={DAY_SUN} label="pay()" fontSize={10} />
        <CartoonFace cx={56} cy={48} scale={0.52} mood="grin" />
        <path d="M96 59 L116 59" stroke={DAY_INK} strokeWidth="2.4" className="pc-dash" />
        <ComicPop x={168} y={16} text="SHHH!" fill={DAY_GRAPE} rotate={7} />
      </g>
    ),

  /* 7. Inheritance */
  inheritance: (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_AMBER} />
        <line x1="100" y1="48" x2="62" y2="70" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash" />
        <line x1="140" y1="48" x2="178" y2="70" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash" />
        <NeonBlock x={76} y={18} w={88} h={30} color={NIGHT_AMBER} label="Animal" fontSize={9.5} />
        <g className="pc-jump-1"><NeonBlock x={22} y={70} w={80} h={32} color={NIGHT_MINT} label="Dog" fontSize={9.5} /></g>
        <g className="pc-jump-3"><NeonBlock x={138} y={70} w={80} h={32} color={NIGHT_CYAN} label="Cat" fontSize={9.5} /></g>
        <TwinkleStar cx={120} cy={10} r={4} fill={NIGHT_AMBER} className="pc-star-1" />
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#d9f5e6" />
        <line x1="100" y1="48" x2="62" y2="70" stroke={DAY_INK} strokeWidth="2.2" />
        <line x1="140" y1="48" x2="178" y2="70" stroke={DAY_INK} strokeWidth="2.2" />
        <polygon points="110,18 114,9 120,14 126,9 130,18" fill={DAY_SUN} stroke={DAY_INK} strokeWidth="1.3" strokeLinejoin="round" />
        <ComicBlock x={76} y={18} w={88} h={30} fill={DAY_SKY} label="Animal" fontSize={9.5} />
        <g className="pc-jump-1"><ComicBlock x={22} y={70} w={80} h={32} fill={DAY_MINT} label="Dog" fontSize={9.5} /></g>
        <g className="pc-jump-3"><ComicBlock x={138} y={70} w={80} h={32} fill={DAY_SUN} label="Cat" fontSize={9.5} /></g>
        <ComicPop x={44} y={24} text="IS-A!" fill={DAY_SUN} rotate={-8} />
      </g>
    ),

  /* 8. Polymorphism */
  polymorphism: (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="right" accent={NIGHT_CYAN} />
        <NeonBlock x={12} y={40} w={60} h={36} color={NIGHT_AMBER} label="speak()" fontSize={7.8} />
        <NeonBlock x={86} y={36} w={54} h={44} color={NIGHT_VIOLET} label="vtable" fontSize={7.8} />
        <path d="M74 58 L86 58" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash-fast" />
        <path d="M142 44 L168 26" stroke={NIGHT_MINT} strokeWidth="1.8" className="pc-dash-fast" />
        <path d="M142 58 L168 58" stroke={NIGHT_CYAN} strokeWidth="1.8" className="pc-dash-fast" />
        <path d="M142 72 L168 90" stroke={NIGHT_CORAL} strokeWidth="1.8" className="pc-dash-fast" />
        <g className="pc-jump-1"><NeonBlock x={170} y={14} w={56} h={24} color={NIGHT_MINT} label="Dog" fontSize={8.2} /></g>
        <g className="pc-jump-2"><NeonBlock x={170} y={46} w={56} h={24} color={NIGHT_CYAN} label="Cat" fontSize={8.2} /></g>
        <g className="pc-jump-3"><NeonBlock x={170} y={78} w={56} h={24} color={NIGHT_CORAL} label="Duck" fontSize={8.2} /></g>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="left" tint="#fff0b5" />
        <ComicBlock x={12} y={40} w={60} h={36} fill={DAY_SUN} label="speak()" fontSize={7.8} />
        <ComicBlock x={86} y={36} w={54} h={44} fill={DAY_GRAPE} label="vtable" fontSize={7.8} />
        <path d="M74 58 L86 58" stroke={DAY_INK} strokeWidth="2.1" className="pc-dash" />
        <path d="M142 44 L168 26" stroke="#0f8a5f" strokeWidth="2" className="pc-dash" />
        <path d="M142 58 L168 58" stroke="#2251c7" strokeWidth="2" className="pc-dash" />
        <path d="M142 72 L168 90" stroke={DAY_CORAL} strokeWidth="2" className="pc-dash" />
        <g className="pc-jump-1"><ComicBlock x={170} y={14} w={56} h={24} fill={DAY_MINT} label="Dog" fontSize={8.2} /></g>
        <g className="pc-jump-2"><ComicBlock x={170} y={46} w={56} h={24} fill={DAY_SKY} label="Cat" fontSize={8.2} /></g>
        <g className="pc-jump-3"><ComicBlock x={170} y={78} w={56} h={24} fill={DAY_PEACH} label="Duck" fontSize={8.2} /></g>
      </g>
    ),

  /* 9. Object Relationships */
  'object-relationships': (isDark) =>
    isDark ? (
      <g>
        <NightSkyBackdrop moonSide="left" accent={NIGHT_ROSE} />
        <line x1="74" y1="46" x2="90" y2="46" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash-fast" />
        <line x1="150" y1="46" x2="166" y2="46" stroke={NIGHT_CYAN} strokeWidth="2" className="pc-dash-fast" />
        <g className="pc-jump-1"><NeonBlock x={14} y={28} w={60} h={34} color={NIGHT_CYAN} label="Uses" fontSize={8.5} /></g>
        <g className="pc-jump-2"><NeonBlock x={90} y={28} w={60} h={34} color={NIGHT_AMBER} label="Has ◇" fontSize={8.5} /></g>
        <g className="pc-jump-3"><NeonBlock x={166} y={28} w={60} h={34} color={NIGHT_ROSE} label="Owns ◆" fontSize={8.2} /></g>
        <rect x="26" y="76" width="188" height="22" rx="5" fill={NIGHT_PANEL} stroke={NIGHT_CYAN} strokeWidth="1.4" />
        <text x="120" y="87.5" textAnchor="middle" dominantBaseline="central" fontSize="7.4" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={NIGHT_MINT}>
          Assoc · Aggregation · Composition
        </text>
      </g>
    ) : (
      <g>
        <DaySkyBackdrop sunSide="right" tint="#ffe0ea" />
        <line x1="74" y1="46" x2="90" y2="46" stroke={DAY_INK} strokeWidth="2.4" className="pc-dash" />
        <line x1="150" y1="46" x2="166" y2="46" stroke={DAY_INK} strokeWidth="2.4" className="pc-dash" />
        <g className="pc-jump-1"><ComicBlock x={14} y={28} w={60} h={34} fill={DAY_SKY} label="Uses" fontSize={8.5} /></g>
        <g className="pc-jump-2"><ComicBlock x={90} y={28} w={60} h={34} fill={DAY_SUN} label="Has ◇" fontSize={8.5} /></g>
        <g className="pc-jump-3"><ComicBlock x={166} y={28} w={60} h={34} fill={DAY_BERRY} label="Owns ◆" fontSize={8.2} /></g>
        <rect x="26" y="76" width="188" height="22" rx="11" fill={DAY_CREAM} stroke={DAY_INK} strokeWidth="1.8" />
        <text x="120" y="87.5" textAnchor="middle" dominantBaseline="central" fontSize="7.4" fontWeight="800" fontFamily="JetBrains Mono, monospace" fill={DAY_INK}>
          Assoc · Aggregation · Composition
        </text>
        <PuffCluster x={44} y={22} />
      </g>
    ),
};
