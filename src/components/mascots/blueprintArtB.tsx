import React from 'react';

const CHALK = '#EAF4FF';
const ICE = '#B8E3FF';
const CYAN = '#7FD8FF';
const AMBER = '#F2B84B';
const TINT = 'rgba(11, 23, 42, 0.36)';
const TINT_SOFT = 'rgba(20, 44, 78, 0.28)';

/** #7 Caliper Owl — feathered chalk owl perched on branch holding vernier calipers */
export const CaliperOwlArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-owl-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(48)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.34" />
      </pattern>
    </defs>

    {/* Graduated drafting branch perch */}
    <line x1="15" y1="96" x2="109" y2="96" stroke={CHALK} strokeWidth="3" />
    {[24, 38, 52, 66, 80, 94].map((x) => (
      <line key={x} x1={x} y1="96" x2={x} y2="101" stroke={ICE} strokeWidth="1.1" />
    ))}

    {/* Feathered body */}
    <ellipse cx="68" cy="68" rx="23" ry="27" fill={TINT} stroke={CHALK} strokeWidth="2" />
    <ellipse cx="68" cy="68" rx="23" ry="27" fill="url(#bp-owl-hatch)" />
    <path d="M51 54 C42 66 44 83 56 89" stroke={CHALK} strokeWidth="1.6" fill={TINT_SOFT} />
    <path d="M84 54 C94 66 92 83 80 89" stroke={CHALK} strokeWidth="1.6" fill={TINT_SOFT} />
    {/* Belly scallops */}
    <path d="M58 72 Q63 76 68 72 Q73 76 78 72 M58 80 Q63 84 68 80 Q73 84 78 80" stroke={ICE} strokeWidth="1.15" fill="none" opacity="0.78" />
    {/* Talons */}
    <path d="M59 94 L59 100 M63 94 L63 100 M73 94 L73 100 M77 94 L77 100" stroke={CHALK} strokeWidth="1.9" />

    {/* Ear tufts & face */}
    <polygon points="49,38 42,17 59,30" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <polygon points="87,38 94,17 77,30" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <ellipse cx="68" cy="40" rx="21" ry="17" fill={TINT} stroke={CHALK} strokeWidth="1.95" />
    {/* Big round spectacles */}
    <circle cx="59" cy="39" r="8.8" fill="rgba(184,227,255,0.1)" stroke={CHALK} strokeWidth="1.8" />
    <circle cx="77" cy="39" r="8.8" fill="rgba(184,227,255,0.1)" stroke={CHALK} strokeWidth="1.8" />
    <circle cx="59" cy="39" r="2.7" fill={CHALK} />
    <circle cx="77" cy="39" r="2.7" fill={CHALK} />
    <polygon points="65,45 71,45 68,53" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.4" />

    {/* Vernier Calipers held outward with sliding jaw */}
    <g>
      <line x1="14" y1="68" x2="56" y2="68" stroke={CHALK} strokeWidth="3.2" />
      <path d="M22 50 L22 86 L16 80 L16 56 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.6" />
      <g className="part-jaw">
        <path d="M36 52 L36 84 L42 78 L42 58 Z" fill={TINT_SOFT} stroke={CYAN} strokeWidth="1.6" />
        <line x1="36" y1="45" x2="36" y2="52" stroke={CYAN} strokeWidth="1.4" />
      </g>
    </g>
  </g>
);

/** #8 T-Square Dog — sketched chalk hound wagging tail & holding graduated T-square ruler */
export const TSquareDogArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-dog-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.3" />
      </pattern>
    </defs>

    {/* Wagging chalk tail */}
    <path className="part-tail" d="M84 82 Q105 68 100 50" fill="none" stroke={CHALK} strokeWidth="3.6" />

    {/* Sitting dog body */}
    <path d="M46 98 C46 66 56 58 70 58 C84 58 92 70 90 98 Z" fill={TINT} stroke={CHALK} strokeWidth="1.95" />
    <path d="M46 98 C46 66 56 58 70 58 C84 58 92 70 90 98 Z" fill="url(#bp-dog-hatch)" />
    <ellipse cx="56" cy="99" rx="8" ry="4" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />
    <ellipse cx="78" cy="99" rx="8" ry="4" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />

    {/* Floppy hatched ears */}
    <rect x="37" y="29" width="12" height="28" rx="6" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.8" />
    <rect x="81" y="29" width="12" height="28" rx="6" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.8" />

    {/* Dog head */}
    <rect x="46" y="22" width="38" height="38" rx="15" fill={TINT} stroke={CHALK} strokeWidth="2" />
    <circle cx="57" cy="37" r="2.7" fill={CHALK} />
    <circle cx="73" cy="37" r="2.7" fill={CHALK} />
    <ellipse cx="65" cy="46" rx="5.2" ry="3.4" fill={CHALK} />
    <path d="M58 52 Q65 57 72 52" stroke={CHALK} strokeWidth="1.6" fill="none" />
    <rect x="50" y="57" width="30" height="6" rx="2.5" fill={TINT_SOFT} stroke={ICE} strokeWidth="1.4" />

    {/* Graduated T-Square Ruler */}
    <g className="part-ruler">
      <rect x="16" y="56" width="13" height="50" rx="2" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />
      <rect x="26" y="64" width="38" height="8" rx="1.5" fill="rgba(184,227,255,0.12)" stroke={CHALK} strokeWidth="1.6" />
      {[33, 41, 49, 57].map((x) => (
        <line key={x} x1={x} y1="64" x2={x} y2="68.5" stroke={ICE} strokeWidth="1.2" />
      ))}
    </g>
  </g>
);

/** #9 Flag-Bearer Imp — spiky-haired imp waving chalk pennant displaying live STEP N */
export const FlagImpArt: React.FC<{ stepNumber?: number }> = ({ stepNumber = 7 }) => {
  const label = `STEP ${stepNumber}`;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id="bp-imp-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.32" />
        </pattern>
      </defs>

      {/* Tilted waving STEP N chalk pennant */}
      <g className="part-flag">
        <line x1="27" y1="16" x2="27" y2="96" stroke={CHALK} strokeWidth="2.3" />
        <polygon points="27,18 96,29 27,48" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.9" />
        <text
          x="52"
          y="36"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11.5"
          fontWeight="800"
          fill={CHALK}
          letterSpacing="0.04em"
        >
          {label}
        </text>
      </g>

      {/* 4-point chalk stars */}
      <g stroke={CHALK} strokeWidth="1.25">
        <line x1="100" y1="54" x2="100" y2="62" />
        <line x1="96" y1="58" x2="104" y2="58" />
        <line x1="16" y1="42" x2="16" y2="48" stroke={CYAN} />
        <line x1="13" y1="45" x2="19" y2="45" stroke={CYAN} />
      </g>

      {/* Fuzzy spiky-haired imp peeking over bottom rail */}
      <path d="M40 108 L42 66 L50 56 L58 64 L66 53 L74 63 L83 55 L88 68 L90 108 Z" fill={TINT} stroke={CHALK} strokeWidth="2" />
      <path d="M40 108 L42 66 L88 68 L90 108 Z" fill="url(#bp-imp-hatch)" />
      <circle cx="56" cy="79" r="4.2" fill={CHALK} />
      <circle cx="56" cy="79" r="1.6" fill="rgba(11,23,42,0.9)" />
      <circle cx="74" cy="79" r="4.2" fill={CHALK} />
      <circle cx="74" cy="79" r="1.6" fill="rgba(11,23,42,0.9)" />
      <path d="M51 90 Q65 101 79 90 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.5" />
      {/* Hand gripping pole */}
      <path d="M43 82 L29 74" stroke={CHALK} strokeWidth="3.6" />
      <circle cx="27" cy="73" r="4.2" fill={TINT} stroke={CHALK} strokeWidth="1.5" />
    </g>
  );
};

/** #10 Hoist Helper — hard-hatted chalk engineer riding a spoked rotating pulley */
export const HoistHelperArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <line x1="60" y1="0" x2="60" y2="16" stroke={CHALK} strokeWidth="1.9" />
    {/* Rotating spoked pulley wheel */}
    <g className="part-pulley">
      <circle cx="60" cy="28" r="14" fill={TINT_SOFT} stroke={CHALK} strokeWidth="2" />
      <circle cx="60" cy="28" r="4" fill={CHALK} />
      <line x1="60" y1="14" x2="60" y2="42" stroke={ICE} strokeWidth="1.3" />
      <line x1="46" y1="28" x2="74" y2="28" stroke={ICE} strokeWidth="1.3" />
      <line x1="50" y1="18" x2="70" y2="38" stroke={ICE} strokeWidth="1" />
      <line x1="70" y1="18" x2="50" y2="38" stroke={ICE} strokeWidth="1" />
    </g>

    <line x1="46" y1="28" x2="46" y2="82" stroke={CHALK} strokeWidth="1.5" strokeDasharray="4 2.5" />
    <line x1="74" y1="28" x2="74" y2="82" stroke={CHALK} strokeWidth="1.5" strokeDasharray="4 2.5" />

    {/* Engineer head & hardhat */}
    <circle cx="60" cy="60" r="12" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
    <path d="M46 58 C46 44 74 44 74 58 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.8" />
    <line x1="43" y1="58" x2="77" y2="58" stroke={CHALK} strokeWidth="2" />
    <circle cx="55" cy="62" r="1.9" fill={CHALK} />
    <circle cx="65" cy="62" r="1.9" fill={CHALK} />
    <path d="M56 67 Q60 70 64 67" stroke={CHALK} strokeWidth="1.3" fill="none" />

    {/* Crate */}
    <rect x="42" y="76" width="36" height="24" rx="4" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <line x1="42" y1="76" x2="78" y2="100" stroke={ICE} strokeWidth="1.1" strokeDasharray="3 2" />
    <line x1="78" y1="76" x2="42" y2="100" stroke={ICE} strokeWidth="1.1" strokeDasharray="3 2" />
    <path d="M92 78 L92 48 M86 55 L92 47 L98 55" stroke={CYAN} strokeWidth="1.5" fill="none" />
  </g>
);

/** #11 Magnifier Sprite — expressive chalk sprite inside technical reticle lens */
export const MagnifierSpriteArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="56" cy="54" rx="48" ry="20" transform="rotate(-18 56 54)" stroke={ICE} strokeWidth="1.2" strokeDasharray="5 4" fill="none" opacity="0.72" />

    <line x1="75" y1="73" x2="102" y2="100" stroke={CHALK} strokeWidth="5.5" />
    <line x1="75" y1="73" x2="102" y2="100" stroke={CYAN} strokeWidth="1.8" />

    <circle cx="56" cy="54" r="29" fill="rgba(184,227,255,0.08)" stroke={CHALK} strokeWidth="2.2" />
    <g className="part-reticle">
      <circle cx="56" cy="54" r="22" stroke={ICE} strokeWidth="1.2" strokeDasharray="4 3" fill="none" />
      <line x1="56" y1="20" x2="56" y2="30" stroke={CYAN} strokeWidth="1.5" />
      <line x1="56" y1="78" x2="56" y2="88" stroke={CYAN} strokeWidth="1.5" />
      <line x1="22" y1="54" x2="32" y2="54" stroke={CYAN} strokeWidth="1.5" />
      <line x1="80" y1="54" x2="90" y2="54" stroke={CYAN} strokeWidth="1.5" />
    </g>

    <circle cx="48" cy="52" r="3.6" fill={CHALK} />
    <circle cx="64" cy="52" r="3.6" fill={CHALK} />
    <path d="M48 61 Q56 67 64 61" stroke={CHALK} strokeWidth="1.9" fill="none" />
    <path d="M94 23 L94 31 M90 27 L98 27" stroke={AMBER} strokeWidth="1.3" />
    <path d="M18 72 L18 78 M15 75 L21 75" stroke={ICE} strokeWidth="1.2" />
  </g>
);

/** #12 Wrench Gremlin — goggled chalk mechanic gremlin ratcheting wrench on hex bolt */
export const WrenchGremlinArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-wrg-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.32" />
      </pattern>
    </defs>

    {/* Hex bolt */}
    <polygon points="88,20 98,20 103,29 98,38 88,38 83,29" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />
    <circle cx="93" cy="29" r="3.5" stroke={ICE} strokeWidth="1.2" fill="none" />

    {/* Mechanic gremlin */}
    <polygon points="29,51 11,34 24,62" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <polygon points="69,51 82,36 74,60" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <rect x="26" y="42" width="46" height="44" rx="16" fill={TINT} stroke={CHALK} strokeWidth="2" />
    <rect x="26" y="42" width="46" height="44" rx="16" fill="url(#bp-wrg-hatch)" />
    <circle cx="41" cy="58" r="7.5" fill="rgba(184,227,255,0.12)" stroke={CHALK} strokeWidth="1.8" />
    <circle cx="57" cy="58" r="7.5" fill="rgba(184,227,255,0.12)" stroke={CHALK} strokeWidth="1.8" />
    <circle cx="41" cy="58" r="2.2" fill={CHALK} />
    <circle cx="57" cy="58" r="2.2" fill={CHALK} />
    <path d="M40 73 Q49 80 58 73" stroke={CHALK} strokeWidth="1.8" fill="none" />
    <rect x="33" y="85" width="32" height="20" rx="6" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.8" />

    {/* Oversized chalk wrench */}
    <g className="part-wrench">
      <line x1="92" y1="30" x2="92" y2="98" stroke={CHALK} strokeWidth="5.8" />
      <line x1="92" y1="30" x2="92" y2="98" stroke="rgba(11,23,42,0.55)" strokeWidth="2" />
      <circle cx="92" cy="29" r="10" fill={TINT} stroke={CHALK} strokeWidth="2" />
      <rect x="88" y="16" width="8" height="12" fill="rgba(11,23,42,0.9)" />
      <circle cx="92" cy="99" r="6" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    </g>
  </g>
);
