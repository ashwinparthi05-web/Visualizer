import React from 'react';

const INK = '#231F20';
const CREAM = '#FAF3E3';
const PAPER = '#FFFDF7';

/** #1 Tiny Detective — deerstalker hat, brown trenchcoat, mustache, sweeping magnifying glass */
export const TinyDetectiveArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-det-coat" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#C9A276" />
        <stop offset="100%" stopColor="#8B633F" />
      </linearGradient>
      <linearGradient id="cm-det-skin" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FBE5CB" />
        <stop offset="100%" stopColor="#E6B892" />
      </linearGradient>
      <linearGradient id="cm-det-lens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#EAF7FA" stopOpacity="0.88" />
        <stop offset="100%" stopColor="#94BFC9" stopOpacity="0.65" />
      </linearGradient>
    </defs>

    {/* Trenchcoat shoulders & chest */}
    <path d="M18 112 C20 79 34 68 56 68 C78 68 90 80 94 112 Z" fill="url(#cm-det-coat)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    {/* Trenchcoat lapels & collar */}
    <path d="M36 69 L54 88 L42 94 L30 74 Z" fill="#A67E53" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    <path d="M74 69 L54 88 L66 94 L80 74 Z" fill="#A67E53" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    {/* Shirt & bowtie */}
    <path d="M46 72 L54 87 L62 72 Z" fill={CREAM} stroke={INK} strokeWidth="1.5" />
    <polygon points="48,74 54,77 48,80" fill="#B64B38" stroke={INK} strokeWidth="1.2" />
    <polygon points="60,74 54,77 60,80" fill="#B64B38" stroke={INK} strokeWidth="1.2" />
    {/* Coat buttons & ink hatching */}
    <circle cx="54" cy="96" r="2.2" fill={INK} />
    <circle cx="54" cy="105" r="2.2" fill={INK} />
    <path d="M26 98 L33 93 M24 104 L32 99 M29 109 L36 105" stroke={INK} strokeWidth="1.1" opacity="0.45" />
    <path d="M78 96 L86 92 M79 102 L88 98" stroke={INK} strokeWidth="1.1" opacity="0.45" />

    {/* Gripping left hand at edge */}
    <path d="M22 92 C16 92 14 101 20 105 C24 107 29 103 29 97 Z" fill="url(#cm-det-skin)" stroke={INK} strokeWidth="2.1" />
    <path d="M19 96 L24 96 M19 100 L24 100" stroke={INK} strokeWidth="1.3" strokeLinecap="round" />

    {/* Head */}
    <ellipse cx="55" cy="52" rx="19" ry="20" fill="url(#cm-det-skin)" stroke={INK} strokeWidth="2.3" />
    {/* Ear */}
    <circle cx="35.5" cy="53" r="4.5" fill="url(#cm-det-skin)" stroke={INK} strokeWidth="2" />
    {/* Warm cheek blush */}
    <ellipse cx="44" cy="58" rx="4" ry="2.4" fill="#D98B72" opacity="0.35" />
    <ellipse cx="67" cy="58" rx="3.8" ry="2.2" fill="#D98B72" opacity="0.35" />
    {/* Inquisitive brows & eyes */}
    <path d="M44 45 Q49 42 53 45" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />
    <path d="M58 43 Q63 39 68 44" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />
    <ellipse cx="49" cy="50" rx="2.6" ry="3.2" fill={INK} />
    <circle cx="48.2" cy="48.8" r="1" fill={PAPER} />
    <ellipse cx="63" cy="50" rx="2.6" ry="3.2" fill={INK} />
    <circle cx="62.2" cy="48.8" r="1" fill={PAPER} />
    {/* Nose */}
    <path d="M55 50 C59 54 58 58 54 58" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
    {/* Handlebar mustache & smirk */}
    <path d="M43 63 C46 59 53 60 55 62 C57 60 64 59 67 63 C63 66 57 64 55 63 C53 64 47 66 43 63 Z" fill="#634329" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />

    {/* Classic checkered deerstalker hat */}
    <path d="M33 41 C33 19 77 19 77 41 Z" fill="#C49A68" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    {/* Plaid lines on hat */}
    <path d="M43 23 L43 40 M55 21 L55 40 M67 24 L67 40" stroke="#7A5634" strokeWidth="1.2" opacity="0.6" />
    <path d="M36 31 Q55 28 74 31 M34 37 Q55 34 76 37" stroke="#7A5634" strokeWidth="1.1" opacity="0.6" fill="none" />
    {/* Front & back brims */}
    <path d="M22 41 Q35 35 42 41 Q32 46 22 41 Z" fill="#9E7449" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M68 41 Q78 36 88 43 Q77 47 68 41 Z" fill="#9E7449" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
    {/* Bowknot & ear flaps */}
    <circle cx="55" cy="20.5" r="3.4" fill="#8B633F" stroke={INK} strokeWidth="1.8" />
    <path d="M32 39 L28 53 L36 52 Z" fill="#B68B5A" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />

    {/* Articulated magnifying glass arm */}
    <g className="part-lens">
      {/* Sleeve & cuff */}
      <path d="M78 86 L94 74" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M78 86 L94 74" stroke="#B5895A" strokeWidth="6" strokeLinecap="round" />
      {/* Handle */}
      <line x1="94" y1="68" x2="94" y2="83" stroke="#5A3C24" strokeWidth="5.5" strokeLinecap="round" />
      <line x1="94" y1="68" x2="94" y2="83" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
      {/* Brass rim & glass */}
      <circle cx="94" cy="49" r="16.5" fill="url(#cm-det-lens)" stroke="#D49A3A" strokeWidth="4" />
      <circle cx="94" cy="49" r="17.5" fill="none" stroke={INK} strokeWidth="2.1" />
      <circle cx="94" cy="49" r="14" fill="none" stroke={INK} strokeWidth="1.1" opacity="0.55" />
      {/* Glass sheen */}
      <path d="M84 42 A12 12 0 0 1 97 37" stroke={PAPER} strokeWidth="3.2" strokeLinecap="round" fill="none" opacity="0.9" />
      <circle cx="101" cy="41" r="1.8" fill={PAPER} opacity="0.8" />
      {/* Hand gripping handle */}
      <ellipse cx="95" cy="76" rx="6.2" ry="5" fill="url(#cm-det-skin)" stroke={INK} strokeWidth="2" />
    </g>
  </g>
);

/** #2 Chalk-Eraser Pigeon — detailed perched pigeon flapping wing & shaking wiping cloth */
export const ChalkPigeonArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-pig-body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#A6B7C2" />
        <stop offset="100%" stopColor="#6B7E8C" />
      </linearGradient>
      <linearGradient id="cm-pig-neck" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6E9997" />
        <stop offset="100%" stopColor="#89A4B3" />
      </linearGradient>
    </defs>

    {/* Little dusty puff cloud */}
    <g className="part-dust">
      <circle cx="19" cy="63" r="5" fill={PAPER} stroke={INK} strokeWidth="1.3" opacity="0.85" />
      <circle cx="13" cy="67" r="3.4" fill={PAPER} stroke={INK} strokeWidth="1.2" opacity="0.8" />
      <circle cx="25" cy="69" r="2.8" fill={PAPER} stroke={INK} strokeWidth="1.1" opacity="0.7" />
    </g>

    {/* Tail feathers extending right */}
    <path d="M84 62 L113 50 L110 62 L85 70 Z" fill="#5D707E" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M90 61 L110 55 M90 65 L108 60" stroke={INK} strokeWidth="1.2" opacity="0.6" />

    {/* Plump body */}
    <path d="M40 58 C42 39 74 42 88 58 C95 66 88 86 64 88 C45 89 36 74 40 58 Z" fill="url(#cm-pig-body)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    {/* Soft breast hatching */}
    <path d="M45 73 Q55 77 64 73 M48 79 Q58 83 68 79" stroke={INK} strokeWidth="1.1" opacity="0.38" fill="none" />

    {/* Articulated layered wing */}
    <g className="part-wing">
      <path d="M56 54 C70 43 92 48 97 64 C84 74 63 72 56 54 Z" fill="#8196A6" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      {/* Wing bars */}
      <path d="M62 56 C72 60 83 60 92 56" stroke={INK} strokeWidth="2.2" fill="none" />
      <path d="M64 62 C74 66 85 65 94 61" stroke={INK} strokeWidth="2" fill="none" />
      {/* Feather tips */}
      <path d="M80 68 L84 63 M87 67 L90 61" stroke={INK} strokeWidth="1.4" />
    </g>

    {/* Iridescent neck & head */}
    <path d="M36 59 C34 40 39 24 53 26 C64 27 65 44 60 55" fill="url(#cm-pig-neck)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    {/* Eye */}
    <circle cx="47" cy="36" r="5" fill="#F29E4C" stroke={INK} strokeWidth="1.9" />
    <circle cx="46" cy="36" r="2.6" fill={INK} />
    <circle cx="44.8" cy="34.6" r="1.1" fill={PAPER} />
    {/* Determined brow */}
    <path d="M41 31 L52 33" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    {/* Beak */}
    <polygon points="37,37 22,43 37,45" fill="#4A4E54" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="35" cy="39" rx="2.5" ry="1.8" fill={CREAM} stroke={INK} strokeWidth="1.2" />

    {/* Articulated wiping cloth hanging from beak */}
    <g className="part-cloth">
      <path d="M29 44 L17 72 L30 78 L36 86 L46 76 L37 46 Z" fill={PAPER} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <path d="M29 50 L25 71 M33 52 L34 77" stroke={INK} strokeWidth="1.1" opacity="0.45" />
    </g>

    {/* Coral pigeon claws gripping the ledge */}
    <g stroke={INK} strokeWidth="1.8" fill="#D16A4C" strokeLinecap="round" strokeLinejoin="round">
      <path d="M55 86 L55 96 M55 93 L47 97 M55 93 L55 100 M55 93 L63 97" />
      <path d="M72 86 L72 96 M72 93 L64 97 M72 93 L72 100 M72 93 L80 97" />
    </g>
  </g>
);

/** #3 Newspaper-Boy Frog — tweed flat cap, rolled newspaper, swinging legs */
export const NewsboyFrogArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-frog-skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9DC284" />
        <stop offset="100%" stopColor="#5D874B" />
      </linearGradient>
      <linearGradient id="cm-frog-belly" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#EEF2CC" />
        <stop offset="100%" stopColor="#C9D9A3" />
      </linearGradient>
      <linearGradient id="cm-frog-cap" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#B88E65" />
        <stop offset="100%" stopColor="#7C5638" />
      </linearGradient>
    </defs>

    {/* Ledge perch plank */}
    <rect x="14" y="76" width="60" height="7" rx="2" fill="#D4C2A5" stroke={INK} strokeWidth="2" />

    {/* Articulated dangling frog legs */}
    <g className="part-leg-l">
      <path d="M36 74 L30 98 L40 106 L25 106" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M36 74 L30 98 L40 106 L25 106" stroke="#6E9A59" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <ellipse cx="38" cy="107" rx="8" ry="3.5" fill="url(#cm-frog-skin)" stroke={INK} strokeWidth="1.9" />
    </g>
    <g className="part-leg-r">
      <path d="M56 74 L63 97 L73 104" stroke={INK} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M56 74 L63 97 L73 104" stroke="#6E9A59" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <ellipse cx="73" cy="105" rx="8" ry="3.5" fill="url(#cm-frog-skin)" stroke={INK} strokeWidth="1.9" />
    </g>

    {/* Torso */}
    <ellipse cx="48" cy="60" rx="22" ry="20" fill="url(#cm-frog-skin)" stroke={INK} strokeWidth="2.3" />
    <ellipse cx="50" cy="63" rx="14" ry="13" fill="url(#cm-frog-belly)" stroke={INK} strokeWidth="1.6" />
    {/* Subtle ink speckles */}
    <circle cx="33" cy="54" r="1.6" fill="#466838" opacity="0.6" />
    <circle cx="36" cy="62" r="1.3" fill="#466838" opacity="0.55" />

    {/* Head & smiling cheeks */}
    <ellipse cx="51" cy="37" rx="24" ry="16" fill="url(#cm-frog-skin)" stroke={INK} strokeWidth="2.3" />
    <path d="M35 42 Q53 50 70 40" stroke={INK} strokeWidth="2.1" strokeLinecap="round" fill="none" />
    <ellipse cx="38" cy="40" rx="4" ry="2.2" fill="#E0947D" opacity="0.4" />
    <ellipse cx="66" cy="38" rx="3.5" ry="2" fill="#E0947D" opacity="0.4" />

    {/* Expressive big frog eyes */}
    <circle cx="40" cy="24" r="8.5" fill={PAPER} stroke={INK} strokeWidth="2.2" />
    <circle cx="42" cy="24" r="3.4" fill={INK} />
    <circle cx="41" cy="22.6" r="1.2" fill={PAPER} />
    <circle cx="60" cy="24" r="8.5" fill={PAPER} stroke={INK} strokeWidth="2.2" />
    <circle cx="62" cy="24" r="3.4" fill={INK} />
    <circle cx="61" cy="22.6" r="1.2" fill={PAPER} />

    {/* Tweed newsboy flat cap */}
    <path d="M27 20 C34 5 69 4 74 18 Z" fill="url(#cm-frog-cap)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M37 10 L35 18 M49 7 L49 18 M61 9 L63 17" stroke="#533720" strokeWidth="1.2" opacity="0.55" />
    <path d="M56 17 L82 22 Q70 26 54 22 Z" fill="#8C6442" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <circle cx="51" cy="7" r="2.2" fill="#634227" stroke={INK} strokeWidth="1.5" />

    {/* Articulated arm waving rolled newspaper */}
    <g className="part-paper">
      <path d="M65 56 L82 52" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      <path d="M65 56 L82 52" stroke="#6E9A59" strokeWidth="3.2" strokeLinecap="round" />
      <g transform="rotate(-14 87 49)">
        <rect x="69" y="42" width="38" height="16" rx="3" fill={CREAM} stroke={INK} strokeWidth="2.1" />
        <ellipse cx="70" cy="50" rx="3.2" ry="8" fill="#E3D7BD" stroke={INK} strokeWidth="1.8" />
        <line x1="78" y1="47" x2="101" y2="47" stroke={INK} strokeWidth="1.6" />
        <line x1="78" y1="51" x2="96" y2="51" stroke={INK} strokeWidth="1.2" />
        <line x1="78" y1="54.5" x2="92" y2="54.5" stroke="#D16A4C" strokeWidth="1.5" />
      </g>
    </g>
  </g>
);

/** #4 Coffee-Mug Character — rubber-hose limbs, steam curls, waving "CODE" sign */
export const CoffeeMugArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-mug-body" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#FFFDF8" />
        <stop offset="68%" stopColor="#EFE3CE" />
        <stop offset="100%" stopColor="#D6C2A3" />
      </linearGradient>
    </defs>

    {/* Steam curls */}
    <g className="part-steam" fill="none" strokeLinecap="round">
      <path d="M36 32 Q30 22 38 14 Q44 8 38 3" stroke={INK} strokeWidth="2" opacity="0.7" />
      <path d="M50 30 Q44 20 52 12 Q57 6 52 2" stroke="#D16A4C" strokeWidth="2" opacity="0.75" />
      <path d="M64 32 Q59 23 65 15" stroke={INK} strokeWidth="1.9" opacity="0.65" />
    </g>

    {/* Rubber-hose running legs & cartoon shoes */}
    <g className="part-legs" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 86 L34 104" strokeWidth="4.2" fill="none" />
      <ellipse cx="30" cy="106" rx="9" ry="4.5" fill="#7D5A3E" strokeWidth="2.1" />
      <path d="M58 86 L68 100" strokeWidth="4.2" fill="none" />
      <ellipse cx="73" cy="102" rx="9" ry="4.5" fill="#7D5A3E" strokeWidth="2.1" />
    </g>

    {/* Mug handle */}
    <path d="M24 47 C9 47 9 74 26 74" fill="none" stroke={INK} strokeWidth="8.5" strokeLinecap="round" />
    <path d="M24 47 C9 47 9 74 26 74" fill="none" stroke="#E8D8BE" strokeWidth="4.2" strokeLinecap="round" />

    {/* Left rubber-hose arm */}
    <path d="M21 63 Q12 69 17 77" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    <circle cx="17" cy="78" r="4.2" fill={PAPER} stroke={INK} strokeWidth="2" />

    {/* Ceramic mug body */}
    <rect x="24" y="36" width="52" height="52" rx="9" fill="url(#cm-mug-body)" stroke={INK} strokeWidth="2.5" />
    {/* Hatching on shadow side */}
    <path d="M69 44 L73 42 M69 52 L73 50 M69 60 L73 58 M69 68 L73 66 M69 76 L73 74" stroke={INK} strokeWidth="1.2" opacity="0.4" />
    {/* Decorative espresso stripe */}
    <rect x="24" y="75" width="52" height="7" fill="#E6A832" stroke={INK} strokeWidth="1.8" />
    {/* Dark coffee top */}
    <ellipse cx="50" cy="36" rx="26" ry="7.5" fill="#5A3928" stroke={INK} strokeWidth="2.3" />
    <ellipse cx="45" cy="35.5" rx="9" ry="2.2" fill="#8C6248" opacity="0.6" />

    {/* Vintage big cartoon eyes & wide smile */}
    <ellipse cx="41" cy="56" rx="6.2" ry="7.5" fill={PAPER} stroke={INK} strokeWidth="2" />
    <ellipse cx="42.5" cy="56" rx="2.9" ry="3.8" fill={INK} />
    <circle cx="41.4" cy="54.2" r="1.2" fill={PAPER} />
    <ellipse cx="57" cy="56" rx="6.2" ry="7.5" fill={PAPER} stroke={INK} strokeWidth="2" />
    <ellipse cx="58.5" cy="56" rx="2.9" ry="3.8" fill={INK} />
    <circle cx="57.4" cy="54.2" r="1.2" fill={PAPER} />
    <path d="M40 67 Q50 75 60 67 Z" fill="#D16A4C" stroke={INK} strokeWidth="1.9" strokeLinejoin="round" />
    <ellipse cx="32" cy="64" rx="4" ry="2.2" fill="#D16A4C" opacity="0.35" />
    <ellipse cx="67" cy="64" rx="3.5" ry="2" fill="#D16A4C" opacity="0.35" />

    {/* Articulated arm holding "CODE" wooden sign */}
    <g className="part-sign">
      <path d="M75 62 L90 54" stroke={INK} strokeWidth="4.2" strokeLinecap="round" fill="none" />
      <line x1="94" y1="62" x2="94" y2="34" stroke="#7A5634" strokeWidth="3.8" strokeLinecap="round" />
      <g transform="rotate(6 94 25)">
        <rect x="73" y="13" width="42" height="22" rx="3.5" fill={CREAM} stroke={INK} strokeWidth="2.2" />
        <text x="94" y="28" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="11.5" fontWeight="800" fill={INK}>
          CODE
        </text>
      </g>
      <circle cx="92" cy="54" r="4.5" fill={PAPER} stroke={INK} strokeWidth="2" />
    </g>
  </g>
);

/** #5 Fountain-Pen Knight — steel armor, fluttering crimson plume, heraldic shield, tall nib lance */
export const PenKnightArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-kn-steel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#DCE3EA" />
        <stop offset="55%" stopColor="#A6B4C2" />
        <stop offset="100%" stopColor="#6D7B8A" />
      </linearGradient>
      <linearGradient id="cm-kn-plume" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E07257" />
        <stop offset="100%" stopColor="#A93C2B" />
      </linearGradient>
    </defs>

    {/* Fluttering cape */}
    <path d="M29 52 L16 94 L39 90 Z" fill="#B54938" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />

    {/* Plume behind helmet */}
    <path className="part-plume" d="M35 28 C17 20 14 40 27 42 C20 35 28 28 40 31 Z" fill="url(#cm-kn-plume)" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

    {/* Armored legs & sabatons */}
    <rect x="40" y="84" width="11" height="20" rx="3" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.1" />
    <rect x="55" y="84" width="11" height="20" rx="3" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.1" />
    <ellipse cx="47" cy="105" rx="8" ry="4" fill="#7D8C9B" stroke={INK} strokeWidth="2.1" />
    <ellipse cx="63" cy="105" rx="8" ry="4" fill="#7D8C9B" stroke={INK} strokeWidth="2.1" />

    {/* Breastplate & pauldrons */}
    <path d="M33 56 C33 50 73 50 73 56 L70 86 L36 86 Z" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    <path d="M36 74 L70 74" stroke={INK} strokeWidth="2.2" />
    <rect x="49" y="71" width="8" height="7" rx="1.5" fill="#E6A832" stroke={INK} strokeWidth="1.6" />
    {/* Shoulder pauldrons */}
    <circle cx="34" cy="59" r="9.5" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.2" />
    <circle cx="72" cy="59" r="9.5" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.2" />
    {/* Plate sheen lines */}
    <path d="M41 62 L41 70 M47 60 L47 70" stroke={PAPER} strokeWidth="1.6" opacity="0.6" strokeLinecap="round" />

    {/* Detailed barred knight helmet */}
    <path d="M33 44 C33 17 73 17 73 44 L73 55 L33 55 Z" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M48 19 C50 13 56 13 58 19" stroke={INK} strokeWidth="2" fill="#E6A832" />
    {/* Rounded slotted visor */}
    <path d="M37 36 C37 31 69 31 69 36 L67 52 C58 55 48 55 39 52 Z" fill="#8C99A8" stroke={INK} strokeWidth="2.1" />
    <rect x="42" y="38" width="22" height="4.5" rx="2" fill={INK} />
    <circle cx="48" cy="40.2" r="1.4" fill="#F7E5BC" />
    <circle cx="58" cy="40.2" r="1.4" fill="#F7E5BC" />
    {/* Breathing slits */}
    <line x1="44" y1="47" x2="44" y2="51" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <line x1="49" y1="47" x2="49" y2="52" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <line x1="57" y1="47" x2="57" y2="52" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <line x1="62" y1="47" x2="62" y2="51" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />

    {/* Heraldic shield */}
    <path d="M16 58 L38 58 L38 74 C38 86 27 93 27 93 C27 93 16 86 16 74 Z" fill="#C9D2D9" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M27 65 L29.5 72 L34 73 L29.5 76 L27 83 L24.5 76 L20 73 L24.5 72 Z" fill="#231F20" />

    {/* Articulated tall Fountain-Pen Lance */}
    <g className="part-lance">
      <line x1="89" y1="44" x2="89" y2="108" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <rect x="85.5" y="42" width="7" height="58" rx="2" fill="#4E5B6B" stroke={INK} strokeWidth="2" />
      {/* Gold band */}
      <rect x="83.5" y="44" width="11" height="5" rx="1.5" fill="#E6A832" stroke={INK} strokeWidth="1.7" />
      {/* Gleaming fountain pen nib */}
      <path d="M81 44 L89 10 L97 44 Z" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <line x1="89" y1="11" x2="89" y2="30" stroke={INK} strokeWidth="2" />
      <circle cx="89" cy="30.5" r="2.6" fill={INK} />
      {/* Gauntlet gripping shaft */}
      <ellipse cx="87" cy="70" rx="7" ry="5.5" fill="url(#cm-kn-steel)" stroke={INK} strokeWidth="2.1" />
    </g>
  </g>
);

/** #6 Paper-Airplane Pilot Duck — leather aviator cap, brass goggles, red scarf, paper plane */
export const PilotDuckArt: React.FC = () => (
  <g>
    <defs>
      <linearGradient id="cm-duck-cap" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#9C6B43" />
        <stop offset="100%" stopColor="#5E3C23" />
      </linearGradient>
      <linearGradient id="cm-duck-bill" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F2B84B" />
        <stop offset="100%" stopColor="#D16A4C" />
      </linearGradient>
    </defs>

    {/* Gliding folded paper airplane */}
    <g className="part-plane">
      <polygon points="73,90 113,70 100,104 88,92" fill={PAPER} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
      <line x1="88" y1="92" x2="113" y2="70" stroke={INK} strokeWidth="1.6" />
      <polygon points="88,92 100,104 92,99" fill="#DDD3BF" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </g>

    {/* Fluttering red scarf */}
    <path className="part-scarf" d="M35 63 L8 60 L16 69 L9 76 L37 71 Z" fill="#C9523D" stroke={INK} strokeWidth="2" strokeLinejoin="round" />

    {/* Plump white duck body */}
    <path d="M22 79 C22 61 52 57 62 72 C72 86 60 102 38 102 C22 102 15 92 22 79 Z" fill={CREAM} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    {/* Tail tuft */}
    <path d="M20 82 L10 75 L15 88 Z" fill={CREAM} stroke={INK} strokeWidth="2" strokeLinejoin="round" />

    {/* Wing */}
    <path className="part-wing" d="M28 76 C37 69 51 74 47 89 C38 92 27 88 28 76 Z" fill="#EFE4CE" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M33 83 Q39 85 44 82" stroke={INK} strokeWidth="1.4" fill="none" />

    {/* Duck head */}
    <circle cx="48" cy="48" r="19" fill={CREAM} stroke={INK} strokeWidth="2.3" />
    {/* Leather aviator helmet & ear flap */}
    <path d="M28 49 C28 24 67 24 67 45 L61 44 C56 32 39 34 38 56 L29 58 Z" fill="url(#cm-duck-cap)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
    <circle cx="35" cy="52" r="4" fill="#B58458" stroke={INK} strokeWidth="1.6" />
    {/* Brass aviator goggles resting on forehead */}
    <ellipse cx="43" cy="34" rx="7.5" ry="6.2" fill="#8FB4C9" stroke="#C98D3B" strokeWidth="3" />
    <ellipse cx="43" cy="34" rx="8.2" ry="6.8" fill="none" stroke={INK} strokeWidth="1.9" />
    <ellipse cx="58" cy="35" rx="6.8" ry="5.8" fill="#8FB4C9" stroke="#C98D3B" strokeWidth="3" />
    <ellipse cx="58" cy="35" rx="7.4" ry="6.4" fill="none" stroke={INK} strokeWidth="1.9" />
    <path d="M41 32 L45 31 M56 33 L60 32" stroke={PAPER} strokeWidth="2" strokeLinecap="round" opacity="0.85" />

    {/* Happy eye & open cheerful duck bill */}
    <ellipse cx="53" cy="48" rx="2.7" ry="3.2" fill={INK} />
    <circle cx="52" cy="46.8" r="1" fill={PAPER} />
    <path d="M62 49 C74 47 80 54 70 58 C65 60 60 57 62 49 Z" fill="url(#cm-duck-bill)" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
    <path d="M62 54 Q70 55 74 52" stroke={INK} strokeWidth="1.6" fill="none" />
  </g>
);
