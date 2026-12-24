import React from 'react';
import { useTheme } from '../context/ThemeContext';

const INK = '#1e1b24';

const MiniGear: React.FC<{ cx: number; cy: number; r: number; fill: string; className?: string }> = ({
  cx,
  cy,
  r,
  fill,
  className = 'oop-anim-spin',
}) => {
  const teeth = 8;
  const pts: string[] = [];
  for (let i = 0; i < teeth * 2; i++) {
    const angle = (Math.PI * i) / teeth;
    const rad = i % 2 === 0 ? r + 4 : r - 1;
    pts.push(`${(cx + Math.cos(angle) * rad).toFixed(1)},${(cy + Math.sin(angle) * rad).toFixed(1)}`);
  }
  return (
    <g className={className}>
      <polygon points={pts.join(' ')} fill={fill} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={Math.max(3, r * 0.42)} fill="#fffdf7" stroke={INK} strokeWidth="1.5" />
    </g>
  );
};

const MiniBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
  label: string;
  sub?: string;
  dashed?: boolean;
  className?: string;
  fontSize?: number;
}> = ({ x, y, w, h, fill, label, sub, dashed = false, className = '', fontSize = 8.5 }) => (
  <g className={className}>
    <rect x={x + 2.5} y={y + 2.5} width={w} height={h} rx="6" fill={INK} opacity={dashed ? 0.35 : 0.9} />
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="6"
      fill={fill}
      stroke={INK}
      strokeWidth="1.8"
      strokeDasharray={dashed ? '4 2.5' : undefined}
    />
    <text
      x={x + w / 2}
      y={sub ? y + h * 0.42 : y + h / 2 + 0.5}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={fontSize}
      fontWeight="700"
      fontFamily="JetBrains Mono, monospace"
      fill={INK}
    >
      {label}
    </text>
    {sub && (
      <text
        x={x + w / 2}
        y={y + h * 0.72}
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="6.8"
        fontWeight="600"
        fontFamily="JetBrains Mono, monospace"
        fill="#4a4760"
      >
        {sub}
      </text>
    )}
  </g>
);

export const OopCardAnimationPreview: React.FC<{ slug: string }> = ({ slug }) => {
  const { isDark } = useTheme();
  const wireInk = isDark ? '#7fd8ff' : INK;
  const mintWire = isDark ? '#5ce1c6' : '#0f8a5f';
  const blueWire = isDark ? '#7fd8ff' : '#2251c7';
  const orangeWire = isDark ? '#f2b84b' : '#c2410c';
  const purpleWire = isDark ? '#c4b5fd' : '#6d28d9';
  const redWire = isDark ? '#ff7b7b' : '#dc2626';

  const renderScene = () => {
    switch (slug) {
      case 'classes-objects':
        return (
          <g>
            {/* Blueprint box */}
            <MiniBox x={20} y={24} w={68} h={48} fill="#c5e4ff" label="Class" sub="blueprint" dashed />
            {/* Flow arrows */}
            <path d="M90 40 L128 28" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <path d="M90 56 L128 68" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            {/* Stamped object instances */}
            <MiniBox x={134} y={14} w={82} h={30} fill="#ffe047" label="obj1" sub="0x1A" className="oop-anim-stamp" />
            <MiniBox
              x={134}
              y={52}
              w={82}
              h={30}
              fill="#8fe3a8"
              label="obj2"
              sub="0x2B"
              className="oop-anim-stamp"
            />
          </g>
        );

      case 'constructors-this':
        return (
          <g>
            <MiniGear cx={56} cy={48} r={18} fill="#ffd84d" />
            <text
              x={56}
              y={84}
              textAnchor="middle"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              fill={mintWire}
            >
              init()
            </text>
            <path d="M82 48 L122 48" stroke={mintWire} strokeWidth="2.4" className="cat-anim-dash" />
            <rect x="86" y="30" width="32" height="14" rx="5" fill="#fff4c2" stroke={INK} strokeWidth="1.4" className="cat-anim-pulse-2" />
            <text
              x="102"
              y="37.5"
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="7.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              fill={INK}
            >
              this
            </text>
            <MiniBox x={128} y={22} w={92} h={52} fill="#c3f5d5" label="new User()" sub="valid state ✓" className="oop-anim-stamp" />
          </g>
        );

      case 'access-modifiers':
        return (
          <g>
            {/* Allowed public path */}
            <rect x="18" y="20" width="52" height="22" rx="6" fill="#dcf8e5" stroke={INK} strokeWidth="1.6" />
            <text x="44" y="31.5" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#0f8a5f">+ public</text>
            <path d="M72 31 L142 31" stroke={mintWire} strokeWidth="2.2" className="cat-anim-dash" />
            {/* Blocked private path */}
            <rect x="18" y="54" width="56" height="22" rx="6" fill="#ffe0e0" stroke={INK} strokeWidth="1.6" />
            <text x="46" y="65.5" textAnchor="middle" dominantBaseline="central" fontSize="7.2" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#b91c1c">- private</text>
            <line x1="76" y1="65" x2="108" y2="65" stroke={redWire} strokeWidth="2.2" strokeDasharray="3 2.5" />
            {/* Shield */}
            <g className="oop-anim-shield">
              <path
                d="M114 48 L128 53 L128 65 C128 73 121 78 114 81 C107 78 100 73 100 65 L100 53 Z"
                fill="#8ecbff"
                stroke={INK}
                strokeWidth="1.8"
              />
              <text x="114" y="65" textAnchor="middle" dominantBaseline="central" fontSize="10" fontWeight="800" fill="#dc2626">✕</text>
            </g>
            <MiniBox x={148} y={20} w={74} h={56} fill="#ffffff" label="Vault" sub="guarded" />
          </g>
        );

      case 'static-vs-instance':
        return (
          <g>
            <MiniBox x={64} y={10} w={112} h={26} fill="#ffd84d" label="static count" className="cat-anim-pulse-1" />
            <path d="M96 38 L64 56" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <path d="M144 38 L176 56" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <MiniBox x={24} y={56} w={82} h={28} fill="#c3f5d5" label="inst A" sub="own id: 1" className="cat-anim-pulse-2" />
            <MiniBox x={134} y={56} w={82} h={28} fill="#c5e4ff" label="inst B" sub="own id: 2" className="cat-anim-pulse-3" />
          </g>
        );

      case 'encapsulation':
        return (
          <g>
            {/* Outer capsule */}
            <rect x="46" y="20" width="148" height="56" rx="28" fill="#c5e4ff" stroke={INK} strokeWidth="2.4" />
            <rect x="52" y="26" width="136" height="44" rx="22" fill="#e5f3ff" stroke={INK} strokeWidth="1.2" strokeDasharray="4 3" />
            {/* Protected data inside */}
            <g className="oop-anim-shield">
              <rect x="92" y="34" width="56" height="28" rx="8" fill="#ffd84d" stroke={INK} strokeWidth="1.8" />
              <text x="120" y="48.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>🔒 data</text>
            </g>
            {/* Gate pills */}
            <rect x="14" y="37" width="38" height="22" rx="7" fill="#8fe3a8" stroke={INK} strokeWidth="1.6" className="cat-anim-pulse-1" />
            <text x="33" y="48.5" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>get()</text>
            <rect x="188" y="37" width="38" height="22" rx="7" fill="#ff9ec4" stroke={INK} strokeWidth="1.6" className="cat-anim-pulse-3" />
            <text x="207" y="48.5" textAnchor="middle" dominantBaseline="central" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>set()</text>
          </g>
        );

      case 'abstraction':
        return (
          <g>
            {/* Hidden gears panel */}
            <rect x="116" y="16" width="104" height="64" rx="12" fill="#ece6ff" stroke={INK} strokeWidth="1.8" strokeDasharray="4 3" />
            <MiniGear cx={148} cy={46} r={14} fill="#c3b1ff" />
            <MiniGear cx={186} cy={52} r={11} fill="#8ecbff" />
            {/* Clean front button/interface */}
            <MiniBox x={20} y={28} w={74} h={40} fill="#ffd84d" label="pay()" sub="simple API" className="cat-anim-pulse-2" />
            <path d="M96 48 L116 48" stroke={blueWire} strokeWidth="2.4" className="cat-anim-dash" />
          </g>
        );

      case 'inheritance':
        return (
          <g>
            <MiniBox x={78} y={10} w={84} h={26} fill="#c5e4ff" label="Animal" className="cat-anim-pulse-1" />
            {/* Hollow UML inheritance lines */}
            <line x1="100" y1="38" x2="62" y2="56" stroke={wireInk} strokeWidth="2" />
            <line x1="140" y1="38" x2="178" y2="56" stroke={wireInk} strokeWidth="2" />
            <polygon points="100,36 93,43 102,45" fill={isDark ? '#0b172a' : '#ffffff'} stroke={wireInk} strokeWidth="1.4" />
            <polygon points="140,36 138,45 147,43" fill={isDark ? '#0b172a' : '#ffffff'} stroke={wireInk} strokeWidth="1.4" />
            <MiniBox x={24} y={56} w={76} h={28} fill="#dcf8e5" label="Dog" sub="extends" className="cat-anim-pulse-2" />
            <MiniBox x={140} y={56} w={76} h={28} fill="#fff4c2" label="Cat" sub="extends" className="cat-anim-pulse-3" />
          </g>
        );

      case 'polymorphism':
        return (
          <g>
            <MiniBox x={14} y={32} w={58} h={32} fill="#ffe047" label="speak()" fontSize={7.6} className="cat-anim-pulse-1" />
            <MiniBox x={88} y={28} w={52} h={40} fill="#ece6ff" label="vtable" sub="route" fontSize={7.5} />
            <path d="M74 48 L88 48" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <path d="M142 36 L166 20" stroke={blueWire} strokeWidth="1.8" className="cat-anim-dash" />
            <path d="M142 48 L166 48" stroke={mintWire} strokeWidth="1.8" className="cat-anim-dash" />
            <path d="M142 60 L166 76" stroke={orangeWire} strokeWidth="1.8" className="cat-anim-dash" />
            <MiniBox x={168} y={10} w={56} h={20} fill="#dcf8e5" label="Dog" fontSize={7.8} className="cat-anim-pulse-2" />
            <MiniBox x={168} y={38} w={56} h={20} fill="#c5e4ff" label="Cat" fontSize={7.8} className="cat-anim-pulse-3" />
            <MiniBox x={168} y={66} w={56} h={20} fill="#ffd8be" label="Duck" fontSize={7.8} className="cat-anim-pulse-4" />
          </g>
        );

      case 'object-relationships':
        return (
          <g>
            <MiniBox x={16} y={18} w={58} h={28} fill="#c5e4ff" label="Uses" fontSize={8} className="cat-anim-pulse-1" />
            <MiniBox x={91} y={18} w={58} h={28} fill="#ffd84d" label="Has ◇" fontSize={8} className="cat-anim-pulse-2" />
            <MiniBox x={166} y={18} w={58} h={28} fill="#ff9ec4" label="Owns ◆" fontSize={7.8} className="cat-anim-pulse-3" />
            <line x1="74" y1="32" x2="91" y2="32" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <line x1="149" y1="32" x2="166" y2="32" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <rect x="28" y="58" width="184" height="22" rx="11" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
            <text x="120" y="69.5" textAnchor="middle" dominantBaseline="central" fontSize="7.4" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill="#4a4760">
              Assoc · Aggregation · Composition
            </text>
          </g>
        );

      case 'interfaces-vs-abstract':
        return (
          <g>
            <MiniBox x={18} y={14} w={92} h={30} fill="#d6c7ff" label="«interface»" sub="pure contract" dashed className="oop-anim-snap" fontSize={7.6} />
            <MiniBox x={130} y={14} w={92} h={30} fill="#c5e4ff" label="abstract" sub="shared state" fontSize={8} />
            <path d="M64 46 L104 60" stroke={purpleWire} strokeWidth="2" strokeDasharray="3 2.5" className="cat-anim-dash" />
            <path d="M176 46 L136 60" stroke={blueWire} strokeWidth="2" />
            <MiniBox x={72} y={56} w={96} h={28} fill="#ffe047" label="MyService" className="cat-anim-pulse-2" />
          </g>
        );

      case 'composition-over-inheritance':
        return (
          <g>
            <MiniBox x={18} y={12} w={68} h={20} fill="#ffd84d" label="Engine" fontSize={7.8} className="oop-anim-snap" />
            <MiniBox x={18} y={38} w={68} h={20} fill="#c5e4ff" label="Wings" fontSize={7.8} className="cat-anim-pulse-2" />
            <MiniBox x={18} y={64} w={68} h={20} fill="#c3f5d5" label="GPS" fontSize={7.8} className="oop-anim-snap" />
            <path d="M88 22 L134 40" stroke={wireInk} strokeWidth="1.8" className="cat-anim-dash" />
            <path d="M88 48 L134 48" stroke={wireInk} strokeWidth="1.8" className="cat-anim-dash" />
            <path d="M88 74 L134 56" stroke={wireInk} strokeWidth="1.8" className="cat-anim-dash" />
            <MiniBox x={138} y={24} w={84} h={48} fill="#efeaff" label="Drone" sub="has-a parts" className="cat-anim-pulse-4" />
          </g>
        );

      case 'generics-templates':
        return (
          <g>
            <MiniBox x={22} y={12} w={50} h={20} fill="#dcf8e5" label="<int>" fontSize={7.5} className="cat-anim-pulse-1" />
            <MiniBox x={22} y={38} w={50} h={20} fill="#ffd84d" label="<str>" fontSize={7.5} className="cat-anim-pulse-2" />
            <MiniBox x={22} y={64} w={50} h={20} fill="#ff9ec4" label="<User>" fontSize={7.2} className="cat-anim-pulse-3" />
            <path d="M74 48 L112 48" stroke={purpleWire} strokeWidth="2.4" className="cat-anim-dash" />
            <MiniBox x={118} y={20} w={98} h={56} fill="#d6c7ff" label="Box<T>" sub="type-safe mold" fontSize={10} className="oop-anim-stamp" />
          </g>
        );

      case 'memory-lifecycle':
        return (
          <g>
            <MiniBox x={18} y={22} w={74} h={52} fill="#c5e4ff" label="Stack" sub="ref p →" />
            <path d="M94 48 L134 48" stroke={mintWire} strokeWidth="2.5" className="cat-anim-dash" />
            <MiniBox x={138} y={22} w={82} h={52} fill="#dcf8e5" label="Heap" sub="@0x9F00" className="cat-anim-pulse-2" />
            {/* Sweep line indicating GC / free */}
            <line x1="138" y1="16" x2="138" y2="82" stroke={redWire} strokeWidth="2" strokeDasharray="3 3" className="cat-anim-sweep" />
          </g>
        );

      case 'solid-principles':
        return (
          <g>
            {[
              { ch: 'S', bg: '#ffd84d', cls: 'cat-anim-pulse-1' },
              { ch: 'O', bg: '#8ecbff', cls: 'cat-anim-pulse-2' },
              { ch: 'L', bg: '#8fe3a8', cls: 'cat-anim-pulse-3' },
              { ch: 'I', bg: '#d6c7ff', cls: 'cat-anim-pulse-4' },
              { ch: 'D', bg: '#ffd8be', cls: 'cat-anim-pulse-1' },
            ].map((b, i) => (
              <MiniBox
                key={b.ch}
                x={14 + i * 44}
                y={26}
                w={36}
                h={44}
                fill={b.bg}
                label={b.ch}
                fontSize={14}
                className={b.cls}
              />
            ))}
          </g>
        );

      case 'creational-patterns':
        return (
          <g>
            {/* Conveyor rail */}
            <rect x="16" y="64" width="208" height="10" rx="5" fill="#e2e8f0" stroke={INK} strokeWidth="1.6" />
            <line x1="26" y1="69" x2="214" y2="69" stroke={INK} strokeWidth="2" className="cat-anim-dash" />
            {/* Factory block */}
            <MiniBox x={18} y={18} w={74} h={42} fill="#ffd8be" label="Factory" sub="create()" />
            {/* Stamped products moving */}
            <MiniBox x={108} y={32} w={44} h={28} fill="#ffd84d" label="P1" className="oop-anim-stamp" />
            <MiniBox x={166} y={32} w={44} h={28} fill="#8fe3a8" label="P2" className="oop-anim-stamp" />
          </g>
        );

      case 'structural-patterns':
        return (
          <g>
            <MiniBox x={16} y={26} w={56} h={44} fill="#c5e4ff" label="Plug" sub="round" fontSize={7.8} />
            <path d="M74 48 L92 48" stroke={blueWire} strokeWidth="2.4" className="cat-anim-dash" />
            <MiniBox x={94} y={22} w={52} h={52} fill="#ffd84d" label="Adapt" fontSize={7.6} className="oop-anim-snap" />
            <path d="M148 48 L166 48" stroke={mintWire} strokeWidth="2.4" className="cat-anim-dash" />
            <MiniBox x={168} y={26} w={56} h={44} fill="#ffd8be" label="Sock" sub="flat" fontSize={7.8} />
          </g>
        );

      case 'behavioral-patterns':
        return (
          <g>
            <circle cx="54" cy="48" r="18" fill="none" stroke={orangeWire} strokeWidth="2.2" className="cat-anim-wave" />
            <MiniBox x={22} y={28} w={64} h={40} fill="#ffd84d" label="Subject" sub="notify()" fontSize={7.8} />
            <path d="M88 36 L146 20" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <path d="M88 48 L146 48" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <path d="M88 60 L146 76" stroke={wireInk} strokeWidth="2" className="cat-anim-dash" />
            <MiniBox x={150} y={10} w={70} h={20} fill="#c3f5d5" label="Obs A" fontSize={7.5} className="cat-anim-pulse-2" />
            <MiniBox x={150} y={38} w={70} h={20} fill="#c5e4ff" label="Obs B" fontSize={7.5} className="cat-anim-pulse-3" />
            <MiniBox x={150} y={66} w={70} h={20} fill="#d6c7ff" label="Obs C" fontSize={7.5} className="cat-anim-pulse-4" />
          </g>
        );

      case 'dependency-injection-lld':
      default:
        return (
          <g>
            <MiniBox x={16} y={24} w={66} h={48} fill="#d6c7ff" label="DI" sub="container" />
            <path d="M84 48 L140 48" stroke={mintWire} strokeWidth="2.4" className="cat-anim-dash" />
            {/* Injected DB pill sliding in */}
            <g className="oop-anim-snap">
              <rect x="94" y="34" width="38" height="22" rx="11" fill="#8fe3a8" stroke={INK} strokeWidth="1.6" />
              <text x="113" y="45.5" textAnchor="middle" dominantBaseline="central" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono, monospace" fill={INK}>
                DB
              </text>
            </g>
            <MiniBox x={144} y={24} w={78} h={48} fill="#ffd8be" label="Service" sub="uses(DB)" />
          </g>
        );
    }
  };

  return (
    <svg viewBox="0 0 240 96" className="w-full h-[96px] block select-none" aria-hidden="true">
      {renderScene()}
    </svg>
  );
};
