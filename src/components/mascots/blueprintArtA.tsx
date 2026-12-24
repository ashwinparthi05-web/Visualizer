import React from 'react';

const CHALK = '#EAF4FF';
const ICE = '#B8E3FF';
const CYAN = '#7FD8FF';
const AMBER = '#F2B84B';
const TINT = 'rgba(11, 23, 42, 0.36)';
const TINT_SOFT = 'rgba(20, 44, 78, 0.28)';

/** #1 Mad Scientist — curly Einstein chalk cloud hair, glasses, hatched coat, magnifying glass */
export const MadScientistArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-sci-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.65" opacity="0.34" />
      </pattern>
    </defs>

    {/* Wild curly Einstein chalk-cloud hair */}
    <path
      d="M27 53 C12 49 11 36 22 33 C17 22 28 16 36 22 C37 10 51 9 54 19 C60 10 73 14 71 25 C82 22 86 35 76 41 C84 47 77 56 68 54"
      fill={TINT_SOFT}
      stroke={CHALK}
      strokeWidth="1.9"
    />
    <path d="M25 38 Q30 31 36 35 M65 30 Q72 28 74 36" stroke={ICE} strokeWidth="1" fill="none" opacity="0.7" />
    <path d="M22 46 C28 28 69 24 75 45" stroke={CYAN} strokeWidth="0.85" strokeDasharray="3 2.5" fill="none" opacity="0.55" />

    {/* Lab coat torso with fine diagonal chalk hatching */}
    <path d="M27 112 L35 69 L68 69 L77 112" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
    <path d="M27 112 L35 69 L68 69 L77 112 Z" fill="url(#bp-sci-hatch)" />
    {/* Coat lapels, collar & sketchy bowtie */}
    <path d="M39 70 L51 91 L41 96 L33 76 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.4" />
    <path d="M63 70 L51 91 L61 96 L69 76 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.4" />
    <path d="M46 73 L51 76 L46 79 Z M56 73 L51 76 L56 79 Z" stroke={ICE} strokeWidth="1.3" fill="none" />
    <line x1="51" y1="91" x2="51" y2="112" stroke={ICE} strokeWidth="1.1" strokeDasharray="3 2" opacity="0.75" />
    <circle cx="51" cy="99" r="1.4" fill={CHALK} />
    <circle cx="51" cy="107" r="1.4" fill={CHALK} />

    {/* Gripping hand at edge */}
    <ellipse cx="29" cy="93" rx="5.5" ry="4.5" fill={TINT} stroke={CHALK} strokeWidth="1.6" />
    <path d="M26 92 L31 92 M26 95 L31 95" stroke={ICE} strokeWidth="1" />

    {/* Head */}
    <ellipse cx="51" cy="49" rx="17.5" ry="18.5" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
    {/* Round wire spectacles */}
    <circle cx="44" cy="47" r="7.4" fill="rgba(184,227,255,0.08)" stroke={CHALK} strokeWidth="1.7" />
    <circle cx="60" cy="47" r="7.4" fill="rgba(184,227,255,0.08)" stroke={CHALK} strokeWidth="1.7" />
    <path d="M51.4 47 Q52 45 52.6 47" stroke={CHALK} strokeWidth="1.4" fill="none" />
    <circle cx="44.5" cy="47" r="2.2" fill={CHALK} />
    <circle cx="60.5" cy="47" r="2.2" fill={CHALK} />
    {/* Excited brows */}
    <path d="M39 38 Q44 34 49 38" stroke={CHALK} strokeWidth="1.5" fill="none" />
    <path d="M55 37 Q60 33 65 37" stroke={CHALK} strokeWidth="1.5" fill="none" />
    {/* Nose & bushy mustache over happy grin */}
    <path d="M52 48 C55 52 54 55 51 55" stroke={CHALK} strokeWidth="1.4" fill="none" />
    <path d="M39 60 C44 55 49 56 52 59 C55 56 60 55 65 60 C59 63 54 61 52 60 C50 61 45 63 39 60 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.5" />
    <path d="M46 63 Q52 67 58 63" stroke={ICE} strokeWidth="1.2" fill="none" />

    {/* Articulated chalk magnifying glass */}
    <g className="part-lens">
      <path d="M72 82 L89 71" stroke={CHALK} strokeWidth="5.2" />
      <path d="M72 82 L89 71" stroke="rgba(11,23,42,0.7)" strokeWidth="2.4" />
      <line x1="91" y1="60" x2="91" y2="75" stroke={CHALK} strokeWidth="4.2" />
      <line x1="91" y1="60" x2="91" y2="75" stroke={CYAN} strokeWidth="1.5" />
      <circle cx="91" cy="43" r="15.5" fill="rgba(127,216,255,0.08)" stroke={CHALK} strokeWidth="2.1" />
      <circle cx="91" cy="43" r="12.5" stroke={ICE} strokeWidth="1" strokeDasharray="3 2" fill="none" />
      <path d="M81 36 A11 11 0 0 1 94 31" stroke={CHALK} strokeWidth="1.8" fill="none" opacity="0.9" />
      <ellipse cx="90" cy="72" rx="4.5" ry="3.8" fill={TINT} stroke={CHALK} strokeWidth="1.5" />
    </g>

    {/* 4-point chalk stars */}
    <g className="part-sparks" stroke={CHALK} strokeWidth="1.2" opacity="0.9">
      <path d="M15 16 L15 24 M11 20 L19 20" />
      <path d="M88 12 L88 20 M84 16 L92 16" stroke={CYAN} />
      <path d="M107 32 L107 37 M104.5 34.5 L109.5 34.5" stroke={AMBER} />
    </g>
  </g>
);

/** #2 Drafting Goblin — knotted vertical chalk rope, wide pointy ears, grinning imp, wrench */
export const DraftingGoblinArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-gob-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-40)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.34" />
      </pattern>
    </defs>

    {/* Vertical knotted chalk rope */}
    <line x1="60" y1="0" x2="60" y2="48" stroke={CHALK} strokeWidth="2.1" strokeDasharray="4.5 2.5" />
    <ellipse cx="60" cy="17" rx="4.4" ry="2.6" fill={TINT} stroke={ICE} strokeWidth="1.3" />
    <ellipse cx="60" cy="34" rx="4.4" ry="2.6" fill={TINT} stroke={ICE} strokeWidth="1.3" />

    {/* Dashed pendulum swing motion arc */}
    <path d="M16 68 A46 46 0 0 0 104 68" stroke={CYAN} strokeWidth="1.15" strokeDasharray="4 4" fill="none" opacity="0.65" />
    <polyline points="20,63 15,69 22,72" stroke={CYAN} strokeWidth="1.1" fill="none" opacity="0.65" />
    <polyline points="100,63 105,69 98,72" stroke={CYAN} strokeWidth="1.1" fill="none" opacity="0.65" />

    {/* Wide pointy goblin ears with delicate hatching */}
    <polygon points="41,51 10,36 35,62" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
    <polygon points="41,51 10,36 35,62" fill="url(#bp-gob-hatch)" />
    <polygon points="79,51 110,36 85,62" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
    <polygon points="79,51 110,36 85,62" fill="url(#bp-gob-hatch)" />
    <path d="M19 42 L34 52 M101 42 L86 52" stroke={ICE} strokeWidth="0.95" opacity="0.6" />

    {/* Curled imp tail */}
    <path d="M44 92 Q22 97 19 80 Q19 72 25 75" stroke={ICE} strokeWidth="1.8" fill="none" />

    {/* Tunic body & kicking legs */}
    <path d="M46 72 L74 72 L78 96 L42 96 Z" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <path d="M46 72 L74 72 L78 96 L42 96 Z" fill="url(#bp-gob-hatch)" />
    <path d="M48 96 L38 110 L32 106" stroke={CHALK} strokeWidth="3.2" fill="none" />
    <path d="M72 96 L84 109 L91 104" stroke={CHALK} strokeWidth="3.2" fill="none" />

    {/* Goblin head & big mischievous grin */}
    <ellipse cx="60" cy="56" rx="19.5" ry="15.5" fill={TINT} stroke={CHALK} strokeWidth="1.95" />
    <circle cx="51" cy="52" r="4.6" fill="rgba(184,227,255,0.12)" stroke={CHALK} strokeWidth="1.5" />
    <circle cx="51" cy="52" r="1.9" fill={CHALK} />
    <circle cx="69" cy="52" r="4.6" fill="rgba(184,227,255,0.12)" stroke={CHALK} strokeWidth="1.5" />
    <circle cx="69" cy="52" r="1.9" fill={CHALK} />
    <path d="M45 61 Q60 70 75 61 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.4" />
    <path d="M53 62 L53 65 M60 63 L60 66 M67 62 L67 65" stroke={CHALK} strokeWidth="1" />

    {/* Hand gripping rope */}
    <path d="M47 75 L58 39" stroke={CHALK} strokeWidth="3.6" fill="none" />
    <circle cx="59" cy="36" r="4.4" fill={TINT} stroke={CHALK} strokeWidth="1.6" />

    {/* Articulated chalk open-end wrench */}
    <g className="part-wrench">
      <path d="M73 78 L91 67" stroke={CHALK} strokeWidth="3.6" />
      <line x1="87" y1="80" x2="100" y2="54" stroke={CHALK} strokeWidth="3.8" />
      <line x1="87" y1="80" x2="100" y2="54" stroke={CYAN} strokeWidth="1.2" />
      <circle cx="101.5" cy="51.5" r="5.5" fill={TINT} stroke={CHALK} strokeWidth="1.7" />
      <path d="M99 46 L104 49" stroke="rgba(11,23,42,0.85)" strokeWidth="4" />
    </g>
  </g>
);

/** #3 Parachutist — ribbed domed chalk canopy, scalloped hem, 6 shroud lines, goggled pilot */
export const ParachutistArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-par-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.3" />
      </pattern>
    </defs>

    {/* Full ribbed domed chalk parachute canopy */}
    <path d="M12 46 C15 10 105 10 108 46 Q92 40 76 46 Q60 40 44 46 Q28 40 12 46 Z" fill={TINT_SOFT} stroke={CHALK} strokeWidth="2" />
    <path d="M12 46 C15 10 105 10 108 46 Q92 40 76 46 Q60 40 44 46 Q28 40 12 46 Z" fill="url(#bp-par-hatch)" />
    {/* Canopy ribs */}
    <path d="M60 18 Q36 26 28 44" stroke={ICE} strokeWidth="1.2" fill="none" />
    <path d="M60 18 Q48 29 44 46" stroke={CHALK} strokeWidth="1.2" fill="none" />
    <path d="M60 18 Q72 29 76 46" stroke={CHALK} strokeWidth="1.2" fill="none" />
    <path d="M60 18 Q84 26 92 44" stroke={ICE} strokeWidth="1.2" fill="none" />
    <circle cx="60" cy="16" r="2" fill="none" stroke={CHALK} strokeWidth="1.3" />

    {/* 6 taut suspension shroud lines */}
    <g stroke={CHALK} strokeWidth="1.1" opacity="0.82">
      <line x1="14" y1="45" x2="50" y2="75" />
      <line x1="28" y1="44" x2="52" y2="74" />
      <line x1="44" y1="46" x2="56" y2="74" />
      <line x1="76" y1="46" x2="64" y2="74" />
      <line x1="92" y1="44" x2="68" y2="74" />
      <line x1="106" y1="45" x2="70" y2="75" />
    </g>

    {/* Breeze drift dashed path */}
    <path d="M98 74 Q109 87 95 104" stroke={CYAN} strokeWidth="1.1" strokeDasharray="3 3" fill="none" opacity="0.65" />

    {/* Pilot body, crossed harness & kicking boots */}
    <g className="part-legs">
      <path d="M54 92 L46 107 L40 105" stroke={CHALK} strokeWidth="3.6" fill="none" />
      <path d="M66 92 L74 106 L80 104" stroke={CHALK} strokeWidth="3.6" fill="none" />
    </g>
    <rect x="49" y="75" width="22" height="19" rx="5" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <path d="M49 78 L71 91 M71 78 L49 91" stroke={ICE} strokeWidth="1.1" opacity="0.85" />
    {/* Outstretched arms holding risers */}
    <path d="M49 80 L36 65" stroke={CHALK} strokeWidth="3.4" />
    <path d="M71 80 L84 65" stroke={CHALK} strokeWidth="3.4" />
    {/* Pilot head & goggles */}
    <circle cx="60" cy="64" r="10.5" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
    <rect x="52" y="59" width="16" height="6" rx="2.5" fill="rgba(184,227,255,0.14)" stroke={CYAN} strokeWidth="1.4" />
    <circle cx="56.5" cy="62" r="1.4" fill={CHALK} />
    <circle cx="63.5" cy="62" r="1.4" fill={CHALK} />
    <path d="M56 69 Q60 72 64 69" stroke={CHALK} strokeWidth="1.2" fill="none" />
  </g>
);

/** #4 Chalk Robot — retro rounded-box tin robot, coil antenna, dial gauge, waving clamp arm */
export const ChalkRobotArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-rob-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-45)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.28" />
      </pattern>
    </defs>

    {/* Coil antenna & signal arcs */}
    <g className="part-antenna">
      <path d="M56 24 L53 19 L59 16 L55 12" stroke={CHALK} strokeWidth="1.7" fill="none" />
      <circle cx="56" cy="9" r="3.8" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.6" />
      <path d="M47 6 Q44 10 47 14 M65 6 Q68 10 65 14" stroke={CYAN} strokeWidth="1.1" fill="none" opacity="0.75" />
    </g>

    {/* Ear bolts */}
    <rect x="22" y="38" width="7" height="14" rx="2" fill={TINT} stroke={CHALK} strokeWidth="1.5" />
    <rect x="83" y="38" width="7" height="14" rx="2" fill={TINT} stroke={CHALK} strokeWidth="1.5" />

    {/* Rounded riveted head */}
    <rect x="29" y="24" width="54" height="40" rx="10" fill={TINT} stroke={CHALK} strokeWidth="2" />
    <rect x="29" y="24" width="54" height="40" rx="10" fill="url(#bp-rob-hatch)" />
    {/* Corner rivets */}
    <circle cx="35" cy="30" r="1.2" fill={ICE} />
    <circle cx="77" cy="30" r="1.2" fill={ICE} />
    <circle cx="35" cy="58" r="1.2" fill={ICE} />
    <circle cx="77" cy="58" r="1.2" fill={ICE} />

    {/* Concentric luminous eyes & visor */}
    <rect x="37" y="32" width="38" height="20" rx="5" fill="rgba(184,227,255,0.08)" stroke={ICE} strokeWidth="1.5" />
    <circle cx="48" cy="42" r="5" fill={TINT} stroke={CHALK} strokeWidth="1.6" />
    <circle cx="48" cy="42" r="2" fill={CHALK} />
    <circle cx="64" cy="42" r="5" fill={TINT} stroke={CHALK} strokeWidth="1.6" />
    <circle cx="64" cy="42" r="2" fill={CHALK} />
    {/* Grille mouth */}
    <rect x="44" y="55" width="24" height="5" rx="2" fill="none" stroke={CHALK} strokeWidth="1.3" />
    <line x1="50" y1="55" x2="50" y2="60" stroke={ICE} strokeWidth="1" />
    <line x1="56" y1="55" x2="56" y2="60" stroke={ICE} strokeWidth="1" />
    <line x1="62" y1="55" x2="62" y2="60" stroke={ICE} strokeWidth="1" />

    {/* Riveted torso with chest dial gauge & vents */}
    <rect x="34" y="67" width="44" height="34" rx="5" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
    <rect x="34" y="67" width="44" height="34" rx="5" fill="url(#bp-rob-hatch)" />
    <circle cx="47" cy="83" r="8" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.5" />
    <line x1="47" y1="83" x2="52" y2="78" stroke={AMBER} strokeWidth="1.6" />
    <line x1="60" y1="77" x2="72" y2="77" stroke={ICE} strokeWidth="1.3" />
    <line x1="60" y1="83" x2="72" y2="83" stroke={ICE} strokeWidth="1.3" />
    <line x1="60" y1="89" x2="72" y2="89" stroke={ICE} strokeWidth="1.3" />

    {/* Accordion legs & boots */}
    <rect x="38" y="101" width="13" height="9" rx="2.5" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />
    <rect x="61" y="101" width="13" height="9" rx="2.5" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />

    {/* Static left arm with C-clamp */}
    <path d="M34 75 L24 81 L18 87" stroke={CHALK} strokeWidth="4" fill="none" />
    <path d="M13 85 A5 5 0 1 0 21 92" stroke={CHALK} strokeWidth="1.7" fill="none" />

    {/* Articulated waving right arm with C-clamp & motion ticks */}
    <g className="part-arm">
      <path d="M78 75 L94 61 L96 44" stroke={CHALK} strokeWidth="4" fill="none" />
      <path d="M91 40 A5.5 5.5 0 1 1 101 40" stroke={CHALK} strokeWidth="1.9" fill="none" />
      <path d="M107 34 L113 30 M110 42 L116 42 M106 27 L109 22" stroke={CYAN} strokeWidth="1.4" />
    </g>
  </g>
);

/** #5 Blueprint Mouse — side-profile sketched lab mouse, spectacles, speed lines */
export const BlueprintMouseArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-mse-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.65" opacity="0.34" />
      </pattern>
    </defs>

    {/* Chalk speed dashes behind mouse */}
    <g stroke={ICE} strokeWidth="1.2" strokeDasharray="7 4" opacity="0.78">
      <line x1="5" y1="53" x2="26" y2="53" />
      <line x1="9" y1="64" x2="23" y2="64" />
      <line x1="4" y1="75" x2="22" y2="75" />
    </g>

    {/* Long sweeping tail */}
    <path className="part-tail" d="M36 74 C14 79 8 59 23 48" fill="none" stroke={CHALK} strokeWidth="2.1" />

    {/* Little running paws */}
    <path d="M44 82 L36 96 L43 97" stroke={CHALK} strokeWidth="2.8" fill="none" />
    <path d="M74 82 L84 95 L91 93" stroke={CHALK} strokeWidth="2.8" fill="none" />

    {/* Sleek side-profile body with fine chalk hatching */}
    <path d="M33 74 C33 50 68 48 88 64 C97 71 98 78 88 83 C72 90 33 88 33 74 Z" fill={TINT} stroke={CHALK} strokeWidth="1.95" />
    <path d="M33 74 C33 50 68 48 88 64 C76 74 48 79 33 74 Z" fill="url(#bp-mse-hatch)" />

    {/* Large curved ears */}
    <circle cx="64" cy="48" r="11" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <circle cx="64" cy="48" r="6" stroke={ICE} strokeWidth="1" strokeDasharray="2 2" fill="none" />
    <circle cx="78" cy="45" r="10.5" fill={TINT} stroke={CHALK} strokeWidth="1.8" />
    <circle cx="78" cy="45" r="5.5" stroke={ICE} strokeWidth="1" strokeDasharray="2 2" fill="none" />

    {/* Round spectacles on snout & nose */}
    <circle cx="81" cy="63" r="5.5" fill="rgba(184,227,255,0.12)" stroke={CHALK} strokeWidth="1.6" />
    <circle cx="81.5" cy="63" r="2" fill={CHALK} />
    <ellipse cx="97.5" cy="70" rx="3.2" ry="2.4" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.4" />

    {/* Twitching whiskers */}
    <g className="part-whiskers" stroke={CHALK} strokeWidth="1.2">
      <line x1="94" y1="68" x2="113" y2="62" />
      <line x1="95" y1="71" x2="115" y2="71" />
      <line x1="94" y1="74" x2="112" y2="80" />
    </g>
  </g>
);

/** #6 Blueprint Cat — wide-eyed perched chalk cat, fine hatched fur, curled swishing tail */
export const BlueprintCatArt: React.FC = () => (
  <g strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id="bp-cat-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-38)">
        <line x1="0" y1="0" x2="0" y2="5" stroke={ICE} strokeWidth="0.6" opacity="0.32" />
      </pattern>
    </defs>

    {/* Tall curled swishing tail */}
    <path className="part-tail" d="M36 96 C15 95 10 66 26 52 C32 47 34 55 28 60" fill="none" stroke={CHALK} strokeWidth="3.6" />

    {/* Perched cat torso */}
    <path d="M40 106 C38 78 46 66 64 66 C82 66 88 78 86 106 Z" fill={TINT} stroke={CHALK} strokeWidth="1.95" />
    <path d="M40 106 C38 78 46 66 64 66 C82 66 88 78 86 106 Z" fill="url(#bp-cat-hatch)" />
    {/* Tucked front paws */}
    <ellipse cx="55" cy="105" rx="7" ry="4" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />
    <ellipse cx="72" cy="105" rx="7" ry="4" fill={TINT_SOFT} stroke={CHALK} strokeWidth="1.7" />
    <circle cx="64" cy="80" r="6" fill="none" stroke={ICE} strokeWidth="1.1" strokeDasharray="2 2" />

    {/* Pointed swiveling ears */}
    <g className="part-ears">
      <polygon points="40,42 36,16 55,31" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
      <polygon points="43,37 40,23 51,32" stroke={ICE} strokeWidth="1" fill="none" />
      <polygon points="88,42 92,16 73,31" fill={TINT} stroke={CHALK} strokeWidth="1.9" />
      <polygon points="85,37 88,23 77,32" stroke={ICE} strokeWidth="1" fill="none" />
    </g>

    {/* Head */}
    <ellipse cx="64" cy="48" rx="25" ry="20" fill={TINT} stroke={CHALK} strokeWidth="2" />
    {/* Huge expressive wide chalk eyes */}
    <circle cx="53" cy="46" r="7.2" fill="rgba(184,227,255,0.1)" stroke={CHALK} strokeWidth="1.7" />
    <circle cx="53" cy="46" r="3.6" fill={CHALK} />
    <circle cx="51.6" cy="44.4" r="1.2" fill="rgba(11,23,42,0.9)" />
    <circle cx="75" cy="46" r="7.2" fill="rgba(184,227,255,0.1)" stroke={CHALK} strokeWidth="1.7" />
    <circle cx="75" cy="46" r="3.6" fill={CHALK} />
    <circle cx="73.6" cy="44.4" r="1.2" fill="rgba(11,23,42,0.9)" />
    {/* Nose & mouth */}
    <polygon points="61,54 67,54 64,58" fill={CHALK} />
    <path d="M58 60 Q61 64 64 60 Q67 64 70 60" stroke={CHALK} strokeWidth="1.5" fill="none" />
    {/* Whiskers */}
    <g stroke={ICE} strokeWidth="1.2">
      <line x1="27" y1="50" x2="43" y2="52" />
      <line x1="26" y1="57" x2="43" y2="56" />
      <line x1="85" y1="52" x2="101" y2="50" />
      <line x1="85" y1="56" x2="102" y2="57" />
    </g>
  </g>
);
