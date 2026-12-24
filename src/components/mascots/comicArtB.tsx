import React from 'react';

const INK = '#231F20';
const CREAM = '#FAF3E3';
const PAPER = '#FFFDF7';

/** #7 Compass Fox — peeking fox gripping edge with ears, swishing tail & brass compass dividers */
export const CompassFoxArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-fox-fur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E38A4B" />
        <stop offset="100%" stopColor="#B85B2D" />
      </linearGradient>
    </defs>

    {/* Fluffy swishing tail */}
    <g className="part-tail">
      <path d="M58 92 C32 95 24 72 41 68 C47 72 52 80 61 84 Z" fill="url(#cm-fox-fur)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M32 76 C31 70 37 67 42 70 C39 74 37 78 32 76 Z" fill={CREAM} stroke={INK} strokeWidth="1.5" />
    </g>

    {/* Fox torso behind right edge */}
    <path d="M56 62 C78 60 94 74 96 108 L52 108 C50 88 52 72 56 62 Z" fill="url(#cm-fox-fur)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    <path d="M58 67 Q71 67 74 88 L56 88 Z" fill={CREAM} stroke={INK} strokeWidth="1.5" />

    {/* Twitching ears */}
    <g className="part-ears">
      <polygon points="48,38 41,11 63,27" fill="url(#cm-fox-fur)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="48,31 45,19 57,28" fill="#F7D7B5" />
      <polygon points="73,34 86,10 88,36" fill="url(#cm-fox-fur)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
      <polygon points="77,31 84,18 85,32" fill="#F7D7B5" />
    </g>

    {/* Expressive fox head */}
    <path d="M68 24 C86 24 94 37 90 52 C85 65 54 66 44 54 C39 47 45 27 68 24 Z" fill="url(#cm-fox-fur)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    <path d="M44 52 Q58 46 74 52 Q79 62 66 64 Q51 64 44 52 Z" fill={CREAM} stroke={INK} strokeWidth="1.5" />
    {/* Eyes & shiny nose */}
    <ellipse cx="59" cy="43" rx="3" ry="3.6" fill={INK} />
    <circle cx="58" cy="41.8" r="1.1" fill={PAPER} />
    <ellipse cx="75" cy="43" rx="3" ry="3.6" fill={INK} />
    <circle cx="74" cy="41.8" r="1.1" fill={PAPER} />
    <ellipse cx="44" cy="50" rx="4.4" ry="3.2" fill={INK} />
    <path d="M51 56 Q56 59 61 55" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

    {/* Gripping paws at margin border */}
    <ellipse cx="47" cy="41" rx="6" ry="5" fill="#4E3A2F" stroke={INK} strokeWidth="2" />
    <path d="M44 39 L44 43 M47 38 L47 43 M50 39 L50 43" stroke={INK} strokeWidth="1.2" />

    {/* Articulated Brass Drafting Compass / Dividers */}
    <g className="part-compass">
      <circle cx="67" cy="64" r="5" fill="#E6A832" stroke={INK} strokeWidth="2" />
      <circle cx="67" cy="64" r="1.8" fill={INK} />
      <line x1="65" y1="68" x2="48" y2="106" stroke="#C98D3B" strokeWidth="4.6" strokeLinecap="round" />
      <line x1="65" y1="68" x2="48" y2="106" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="69" y1="68" x2="86" y2="106" stroke="#C98D3B" strokeWidth="4.6" strokeLinecap="round" />
      <line x1="69" y1="68" x2="86" y2="106" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M56 87 A16 16 0 0 0 78 87" stroke="#5B8A8C" strokeWidth="2" strokeDasharray="3 2" fill="none" />
      <ellipse cx="64" cy="74" rx="5.5" ry="4.5" fill="url(#cm-fox-fur)" stroke={INK} strokeWidth="1.9" />
    </g>
  </g>
);

/** #8 Stopwatch Snail — gliding snail carrying a mechanical chrome stopwatch shell */
export const StopwatchSnailArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-sn-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#EAD7AC" />
        <stop offset="100%" stopColor="#B89864" />
      </linearGradient>
      <linearGradient id="cm-sn-rim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E6EDF2" />
        <stop offset="100%" stopColor="#85929C" />
      </linearGradient>
    </defs>

    {/* Snail soft body & mantle */}
    <path d="M16 96 C20 82 32 76 42 52 C47 40 62 42 64 56 L78 96 C82 103 72 106 54 106 C30 106 14 104 16 96 Z" fill="url(#cm-sn-body)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    <path d="M24 98 Q46 102 72 98" stroke={INK} strokeWidth="1.1" opacity="0.45" fill="none" />

    {/* Swaying eye stalks */}
    <g className="part-stalks">
      <line x1="56" y1="45" x2="48" y2="18" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="56" y1="45" x2="48" y2="18" stroke="#D9BE89" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="48" cy="17" r="6" fill={PAPER} stroke={INK} strokeWidth="2.1" />
      <circle cx="46.5" cy="17" r="2.5" fill={INK} />

      <line x1="63" y1="47" x2="66" y2="21" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="63" y1="47" x2="66" y2="21" stroke="#D9BE89" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="66" cy="20" r="6" fill={PAPER} stroke={INK} strokeWidth="2.1" />
      <circle cx="64.5" cy="20" r="2.5" fill={INK} />
    </g>
    <path d="M44 55 Q49 59 56 56" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" />

    {/* Stopwatch crown & ring */}
    <rect x="65" y="42" width="12" height="8" rx="2.5" fill="url(#cm-sn-rim)" stroke={INK} strokeWidth="2" />
    <circle cx="71" cy="39" r="6" fill="none" stroke={INK} strokeWidth="2.2" />
    <rect x="86" y="48" width="7" height="7" rx="2" transform="rotate(35 89 51)" fill="#D16A4C" stroke={INK} strokeWidth="1.9" />

    {/* Mechanical Stopwatch Shell */}
    <circle cx="71" cy="76" r="27" fill="url(#cm-sn-rim)" stroke={INK} strokeWidth="2.6" />
    <circle cx="71" cy="76" r="21.5" fill={PAPER} stroke={INK} strokeWidth="1.9" />
    {/* Dial tick marks */}
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <line
        key={deg}
        x1="71"
        y1={deg % 90 === 0 ? '57' : '58.5'}
        x2="71"
        y2={deg % 90 === 0 ? '63' : '61.5'}
        stroke={deg === 0 ? '#D16A4C' : INK}
        strokeWidth={deg % 90 === 0 ? '2.2' : '1.4'}
        transform={`rotate(${deg} 71 76)`}
      />
    ))}
    {/* Sweeping red second hand & minute hand */}
    <line x1="71" y1="76" x2="83" y2="82" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <g className="part-hand">
      <line x1="71" y1="76" x2="71" y2="59" stroke="#D16A4C" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <circle cx="71" cy="76" r="3" fill={INK} />
  </g>
);

/** #9 Monocled Bookworm — rosy segmented worm with spectacles peeking out of open book */
export const MonocleBookwormArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-bw-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#F2BBA8" />
        <stop offset="100%" stopColor="#C97B67" />
      </linearGradient>
    </defs>

    {/* Leather-bound hardcover open book */}
    <path d="M12 79 L60 96 L108 75 L108 86 L60 107 L12 89 Z" fill="#8C4A39" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    {/* Left & right open pages */}
    <path d="M15 74 L60 90 L60 101 L15 84 Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <path d="M105 70 L60 90 L60 101 L105 80 Z" fill="#F2E6CE" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    {/* Text lines on left page */}
    <path d="M23 76 L49 85 M23 80 L47 89" stroke={INK} strokeWidth="1.2" opacity="0.5" />
    {/* Animated fluttering right page */}
    <path className="part-page" d="M60 90 Q82 69 102 69 L102 74 Q82 76 60 95 Z" fill={PAPER} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

    {/* Segmented cheerful bookworm body */}
    <g>
      <ellipse cx="64" cy="79" rx="13" ry="8" fill="url(#cm-bw-body)" stroke={INK} strokeWidth="2" />
      <ellipse cx="64" cy="69" rx="12" ry="7.8" fill="url(#cm-bw-body)" stroke={INK} strokeWidth="2" />
      <ellipse cx="61" cy="59" rx="11.5" ry="7.8" fill="url(#cm-bw-body)" stroke={INK} strokeWidth="2" />
      {/* Worm head */}
      <circle cx="52" cy="41" r="15.5" fill="url(#cm-bw-body)" stroke={INK} strokeWidth="2.3" />
      {/* Rosy cheek & gentle smile */}
      <ellipse cx="42" cy="46" rx="3.4" ry="2" fill="#D16A4C" opacity="0.45" />
      <path d="M43 49 Q50 55 58 49" stroke={INK} strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Round professor spectacles / monocle chain */}
      <circle cx="43" cy="38" r="6.8" fill="rgba(220,242,248,0.65)" stroke="#3A3634" strokeWidth="2.1" />
      <circle cx="43" cy="38" r="2.4" fill={INK} />
      <circle cx="59" cy="38" r="7.2" fill="rgba(220,242,248,0.65)" stroke="#E6A832" strokeWidth="2.5" />
      <circle cx="58.5" cy="38" r="2.5" fill={INK} />
      <line x1="49.8" y1="38" x2="51.8" y2="38" stroke={INK} strokeWidth="2" />
      <path d="M66 40 Q74 52 67 64" fill="none" stroke="#E6A832" strokeWidth="1.7" strokeLinecap="round" />
      {/* Little shine on glasses */}
      <path d="M40 34 L43 32 M56 34 L59 32" stroke={PAPER} strokeWidth="1.6" strokeLinecap="round" />
    </g>
  </g>
);

/** #10 Rubber-Stamp Badger — detailed striped badger pressing stamp onto inked "OK!" */
export const StampBadgerArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-bdg-fur" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#949088" />
        <stop offset="100%" stopColor="#5C5A55" />
      </linearGradient>
    </defs>

    {/* Inked "OK!" stamp mark on ground */}
    <g transform="rotate(-8 28 96)">
      <rect x="8" y="88" width="38" height="17" rx="3" fill={CREAM} stroke={INK} strokeWidth="2" />
      <rect x="11" y="91" width="32" height="11" rx="1.5" fill="none" stroke="#B84B37" strokeWidth="1.4" strokeDasharray="3 1" />
      <text x="27" y="100" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="800" fill="#B84B37">
        OK!
      </text>
    </g>

    {/* Badger stout body & paws */}
    <path d="M48 96 C48 64 62 54 79 54 C96 54 103 72 100 98 Z" fill="url(#cm-bdg-fur)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    <path d="M56 96 L56 105 L44 105 C44 99 50 96 56 96 Z" fill="#3A3835" stroke={INK} strokeWidth="2" />
    <path d="M84 96 L84 105 L72 105 C72 99 78 96 84 96 Z" fill="#3A3835" stroke={INK} strokeWidth="2" />
    {/* Hatching texture */}
    <path d="M86 68 L94 66 M88 76 L96 74 M87 84 L95 82" stroke={INK} strokeWidth="1.2" opacity="0.45" />

    {/* Badger head */}
    <circle cx="71" cy="40" r="19" fill={PAPER} stroke={INK} strokeWidth="2.3" />
    {/* Ears */}
    <circle cx="58" cy="24" r="6" fill={INK} />
    <circle cx="58" cy="24" r="2.6" fill={PAPER} />
    <circle cx="84" cy="24" r="6" fill={INK} />
    <circle cx="84" cy="24" r="2.6" fill={PAPER} />
    {/* Signature black badger stripes */}
    <path d="M57 25 L62 55 L52 46 Z" fill={INK} />
    <path d="M85 25 L79 55 L89 46 Z" fill={INK} />
    {/* Eyes & snout */}
    <circle cx="59" cy="38" r="2.4" fill={PAPER} />
    <circle cx="58.5" cy="38" r="1.2" fill={INK} />
    <circle cx="80" cy="38" r="2.4" fill={PAPER} />
    <circle cx="79.5" cy="38" r="1.2" fill={INK} />
    <ellipse cx="64" cy="48" rx="7" ry="4.5" fill={CREAM} stroke={INK} strokeWidth="1.7" />
    <ellipse cx="60" cy="47" rx="3.4" ry="2.6" fill={INK} />

    {/* Articulated arm & wooden rubber stamp */}
    <g className="part-stamp-arm">
      <path d="M62 67 L40 72" stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
      <path d="M62 67 L40 72" stroke="#5A5852" strokeWidth="4.8" strokeLinecap="round" />
      {/* Stamp handle */}
      <ellipse cx="38" cy="60" rx="6.5" ry="9" fill="#9E6240" stroke={INK} strokeWidth="2.1" />
      <rect x="33" y="67" width="10" height="8" rx="2" fill="#824B2D" stroke={INK} strokeWidth="1.9" />
      {/* Heavy rubber base */}
      <rect x="24" y="75" width="28" height="7" rx="2" fill="#7D5A3E" stroke={INK} strokeWidth="2.1" />
      <rect x="22" y="81" width="32" height="5" rx="1.2" fill="#3B3430" stroke={INK} strokeWidth="1.9" />
    </g>
  </g>
);

/** #11 Typewriter Gremlin — antique mechanical typewriter with paper sheet & expressive side arms */
export const TypewriterGremlinArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-tw-body" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94A8AD" />
        <stop offset="100%" stopColor="#566B70" />
      </linearGradient>
    </defs>

    {/* Expressive little waving arms on sides */}
    <g className="part-arms" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 68 Q9 59 12 46" strokeWidth="4.5" fill="none" />
      <circle cx="12" cy="45" r="4.2" fill={CREAM} strokeWidth="1.9" />
      <path d="M98 68 Q111 59 108 46" strokeWidth="4.5" fill="none" />
      <circle cx="108" cy="45" r="4.2" fill={CREAM} strokeWidth="1.9" />
    </g>

    {/* Sliding carriage & rolling paper sheet */}
    <g className="part-carriage">
      <rect x="20" y="39" width="80" height="12" rx="4" fill="#3E4C52" stroke={INK} strokeWidth="2.2" />
      <circle cx="16" cy="45" r="5" fill="#7D8C94" stroke={INK} strokeWidth="2" />
      <circle cx="104" cy="45" r="5" fill="#7D8C94" stroke={INK} strokeWidth="2" />
      <g className="part-paper">
        <path d="M36 14 L84 14 L84 44 L36 44 Z" fill={PAPER} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <line x1="43" y1="22" x2="77" y2="22" stroke={INK} strokeWidth="1.6" />
        <line x1="43" y1="28" x2="71" y2="28" stroke={INK} strokeWidth="1.5" />
        <line x1="43" y1="34" x2="64" y2="34" stroke="#D16A4C" strokeWidth="1.6" />
      </g>
    </g>

    {/* Main antique body housing */}
    <path d="M22 50 L98 50 L104 98 C104 103 99 106 94 106 L26 106 C21 106 16 103 16 98 Z" fill="url(#cm-tw-body)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
    {/* Gloss & hatch lines */}
    <path d="M26 56 L42 56" stroke={PAPER} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
    {/* Recessed mechanical keyboard deck */}
    <polygon points="24,69 96,69 100,98 20,98" fill="#2A3136" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
    {/* Three rows of round ivory typewriter keys */}
    {[31, 41, 51, 61, 71, 81, 91].map((x) => (
      <circle key={`r1-${x}`} cx={x} cy="75" r="3.4" fill={CREAM} stroke={INK} strokeWidth="1.3" />
    ))}
    {[35, 45, 55, 65, 75, 85].map((x) => (
      <circle key={`r2-${x}`} cx={x} cy="83" r="3.4" fill={CREAM} stroke={INK} strokeWidth="1.3" />
    ))}
    <rect x="38" y="90" width="44" height="5" rx="2" fill="#E6A832" stroke={INK} strokeWidth="1.4" />
  </g>
);

/** #12 Sticky-Note Ninja — yellow peeled sticky note, black ninja hood & flowing red ties */
export const StickyNinjaArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-nj-note" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FCE07A" />
        <stop offset="100%" stopColor="#E6A832" />
      </linearGradient>
    </defs>

    {/* Flowing crimson headband tails */}
    <g className="part-headband">
      <path d="M88 45 Q106 37 115 44 Q104 49 88 51 Z" fill="#C94B38" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M88 48 Q103 53 111 63 Q99 61 86 52 Z" fill="#A93C2B" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    </g>

    {/* Ninja legs & crouching arms */}
    <path d="M32 68 Q17 61 16 49" stroke={INK} strokeWidth="7" strokeLinecap="round" fill="none" />
    <circle cx="16" cy="48" r="4.5" fill="#2A2B2E" stroke={INK} strokeWidth="1.6" />
    <path d="M88 68 Q104 61 106 49" stroke={INK} strokeWidth="7" strokeLinecap="round" fill="none" />
    <circle cx="106" cy="48" r="4.5" fill="#2A2B2E" stroke={INK} strokeWidth="1.6" />
    <path d="M44 92 L35 107 L44 108" stroke={INK} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M74 92 L85 107 L76 108" stroke={INK} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />

    {/* Tilted sticky-note square body */}
    <g transform="rotate(-4 60 64)">
      <path d="M27 28 L93 28 L93 80 L76 97 L27 97 Z" fill="url(#cm-nj-note)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      {/* Top darker adhesive band */}
      <rect x="27" y="28" width="66" height="10" fill="#D99826" opacity="0.55" />
      {/* Peeled bottom-right paper curl */}
      <path d="M76 97 Q78 82 93 80 Z" fill="#FFF7DC" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      {/* Ink hatch lines along corner */}
      <path d="M34 88 L42 84 M36 93 L47 88" stroke={INK} strokeWidth="1.1" opacity="0.35" />

      {/* Crimson ninja headband */}
      <rect x="27" y="40" width="66" height="11" fill="#C94B38" stroke={INK} strokeWidth="2.1" />
      <rect x="47" y="42" width="26" height="7" rx="2" fill="#E3E6E8" stroke={INK} strokeWidth="1.6" />
      <circle cx="51" cy="45.5" r="1.1" fill={INK} />
      <circle cx="69" cy="45.5" r="1.1" fill={INK} />

      {/* Black ninja mask & fierce focused eyes */}
      <rect x="30" y="51" width="60" height="22" rx="7" fill="#231F20" />
      <path d="M38 62 Q47 55 54 63 Q46 67 38 62 Z" fill={PAPER} />
      <path d="M82 62 Q73 55 66 63 Q74 67 82 62 Z" fill={PAPER} />
      <circle cx="47" cy="61.5" r="2.2" fill={INK} />
      <circle cx="73" cy="61.5" r="2.2" fill={INK} />
    </g>
  </g>
);
