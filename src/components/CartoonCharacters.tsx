import React from 'react';

interface MascotProps {
  size?: number;
  className?: string;
  crowned?: boolean;
  float?: boolean;
}

const floatCls = (float?: boolean) => (float ? 'animate-gentle-float' : '');

/** ByteBot — Cheerful yellow/mint robot buddy */
export const ByteBot: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  crowned = false,
  float = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-label="ByteBot mascot"
    className={`shrink-0 select-none ${floatCls(float)} ${className}`}
  >
    {/* Optional Level 2+ Crown */}
    {crowned && (
      <g>
        <path
          d="M34 21 L38 8 L50 16 L62 8 L66 21 Z"
          fill="#ffd84d"
          stroke="#1f1d2b"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="15" r="2.2" fill="#f43f5e" />
      </g>
    )}
    {/* Antenna */}
    {!crowned && (
      <>
        <line x1="50" y1="26" x2="50" y2="12" stroke="#1f1d2b" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="50" cy="10" r="6" fill="#8fe3a8" stroke="#1f1d2b" strokeWidth="3" />
        <circle cx="48" cy="8" r="1.8" fill="#ffffff" />
      </>
    )}
    {/* Side Ears */}
    <rect x="10" y="46" width="12" height="20" rx="5" fill="#8ecbff" stroke="#1f1d2b" strokeWidth="3" />
    <rect x="78" y="46" width="12" height="20" rx="5" fill="#8ecbff" stroke="#1f1d2b" strokeWidth="3" />
    {/* Head */}
    <rect x="20" y="26" width="60" height="54" rx="18" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="3.5" />
    {/* Screen Visor */}
    <rect x="28" y="37" width="44" height="30" rx="10" fill="#1f1d2b" />
    {/* Happy Eyes */}
    <circle cx="41" cy="50" r="5" fill="#7DD3C0" />
    <circle cx="39.5" cy="48.5" r="1.8" fill="#ffffff" />
    <circle cx="59" cy="50" r="5" fill="#7DD3C0" />
    <circle cx="57.5" cy="48.5" r="1.8" fill="#ffffff" />
    {/* Smile */}
    <path d="M43 58 Q50 64 57 58" stroke="#ffd84d" strokeWidth="3" strokeLinecap="round" fill="none" />
    {/* Rosy Cheeks */}
    <ellipse cx="32" cy="72" rx="4.5" ry="2.5" fill="#ff9ec4" />
    <ellipse cx="68" cy="72" rx="4.5" ry="2.5" fill="#ff9ec4" />
    {/* Little Body Collar */}
    <rect x="33" y="80" width="34" height="12" rx="6" fill="#8fe3a8" stroke="#1f1d2b" strokeWidth="3" />
    <rect x="44" y="84" width="12" height="4" rx="2" fill="#1f1d2b" />
  </svg>
);

/** NodeFox — Clever peach cartoon fox holding a glowing graph node */
export const NodeFox: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  float = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-label="NodeFox mascot"
    className={`shrink-0 select-none ${floatCls(float)} ${className}`}
  >
    {/* Ears */}
    <path d="M22 44 L16 14 L42 30 Z" fill="#ffb37a" stroke="#1f1d2b" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M23 36 L20 21 L34 31 Z" fill="#fff4c2" />
    <path d="M78 44 L84 14 L58 30 Z" fill="#ffb37a" stroke="#1f1d2b" strokeWidth="3.5" strokeLinejoin="round" />
    <path d="M77 36 L80 21 L66 31 Z" fill="#fff4c2" />
    {/* Head */}
    <path
      d="M50 26 C72 26 84 42 82 59 C80 74 64 82 50 82 C36 82 20 74 18 59 C16 42 28 26 50 26 Z"
      fill="#ffb37a"
      stroke="#1f1d2b"
      strokeWidth="3.5"
    />
    {/* Cream Cheeks */}
    <path
      d="M21 57 C30 57 42 62 50 72 C58 62 70 57 79 57 C77 73 62 81 50 81 C38 81 23 73 21 57 Z"
      fill="#fffdf7"
    />
    {/* Eyes */}
    <circle cx="38" cy="50" r="4.5" fill="#1f1d2b" />
    <circle cx="36.5" cy="48.5" r="1.5" fill="#ffffff" />
    <circle cx="62" cy="50" r="4.5" fill="#1f1d2b" />
    <circle cx="60.5" cy="48.5" r="1.5" fill="#ffffff" />
    {/* Nose & Smile */}
    <ellipse cx="50" cy="61" rx="4.5" ry="3.2" fill="#1f1d2b" />
    <path d="M44 67 Q50 72 56 67" stroke="#1f1d2b" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    {/* Little Glowing Graph Node Badge */}
    <line x1="69" y1="79" x2="82" y2="70" stroke="#1f1d2b" strokeWidth="3" />
    <circle cx="84" cy="68" r="8" fill="#8fe3a8" stroke="#1f1d2b" strokeWidth="3" />
    <circle cx="84" cy="68" r="2.8" fill="#1f1d2b" />
    <circle cx="68" cy="81" r="6" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="2.6" />
  </svg>
);

/** StackCat — Cute lavender cat balancing colorful stack blocks */
export const StackCat: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  float = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-label="StackCat mascot"
    className={`shrink-0 select-none ${floatCls(float)} ${className}`}
  >
    {/* Balanced Stack Blocks on Head */}
    <rect x="35" y="6" width="30" height="9" rx="3" fill="#ff9ec4" stroke="#1f1d2b" strokeWidth="2.6" />
    <rect x="32" y="15" width="36" height="9" rx="3" fill="#8ecbff" stroke="#1f1d2b" strokeWidth="2.6" />
    <rect x="29" y="24" width="42" height="9" rx="3" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="2.6" />
    {/* Ears */}
    <path d="M22 50 L20 30 L38 40 Z" fill="#c3b1ff" stroke="#1f1d2b" strokeWidth="3.2" strokeLinejoin="round" />
    <path d="M78 50 L80 30 L62 40 Z" fill="#c3b1ff" stroke="#1f1d2b" strokeWidth="3.2" strokeLinejoin="round" />
    {/* Face */}
    <rect x="19" y="37" width="62" height="50" rx="24" fill="#c3b1ff" stroke="#1f1d2b" strokeWidth="3.5" />
    {/* Belly/Muzzle Patch */}
    <ellipse cx="50" cy="68" rx="16" ry="12" fill="#fffdf7" />
    {/* Eyes */}
    <circle cx="38" cy="56" r="4.5" fill="#1f1d2b" />
    <circle cx="36.5" cy="54.5" r="1.5" fill="#ffffff" />
    <circle cx="62" cy="56" r="4.5" fill="#1f1d2b" />
    <circle cx="60.5" cy="54.5" r="1.5" fill="#ffffff" />
    {/* Nose & Cat Mouth */}
    <path d="M47 64 L53 64 L50 68 Z" fill="#ff9ec4" stroke="#1f1d2b" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M43 70 Q47 75 50 70 Q53 75 57 70" stroke="#1f1d2b" strokeWidth="2.3" strokeLinecap="round" fill="none" />
    {/* Whiskers */}
    <line x1="12" y1="62" x2="26" y2="63" stroke="#1f1d2b" strokeWidth="2.3" strokeLinecap="round" />
    <line x1="13" y1="69" x2="26" y2="68" stroke="#1f1d2b" strokeWidth="2.3" strokeLinecap="round" />
    <line x1="74" y1="63" x2="88" y2="62" stroke="#1f1d2b" strokeWidth="2.3" strokeLinecap="round" />
    <line x1="74" y1="68" x2="87" y2="69" stroke="#1f1d2b" strokeWidth="2.3" strokeLinecap="round" />
  </svg>
);

/** BigOOwl — Wise sky-blue owl wearing round professor glasses */
export const BigOOwl: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  float = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    aria-label="BigOOwl mascot"
    className={`shrink-0 select-none ${floatCls(float)} ${className}`}
  >
    {/* Graduation Cap */}
    <polygon points="50,6 80,18 50,29 20,18" fill="#1f1d2b" />
    <rect x="34" y="22" width="32" height="9" rx="3" fill="#1f1d2b" />
    <line x1="74" y1="20" x2="78" y2="33" stroke="#ffd84d" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="78" cy="34" r="3.2" fill="#ffd84d" />
    {/* Wings */}
    <ellipse cx="18" cy="64" rx="10" ry="18" transform="rotate(-12 18 64)" fill="#5faef5" stroke="#1f1d2b" strokeWidth="3" />
    <ellipse cx="82" cy="64" rx="10" ry="18" transform="rotate(12 82 64)" fill="#5faef5" stroke="#1f1d2b" strokeWidth="3" />
    {/* Body */}
    <rect x="22" y="28" width="56" height="60" rx="28" fill="#8ecbff" stroke="#1f1d2b" strokeWidth="3.5" />
    {/* Belly */}
    <ellipse cx="50" cy="70" rx="19" ry="14" fill="#fffdf7" />
    {/* Glasses & Eyes */}
    <circle cx="38" cy="50" r="11" fill="#ffffff" stroke="#1f1d2b" strokeWidth="3" />
    <circle cx="62" cy="50" r="11" fill="#ffffff" stroke="#1f1d2b" strokeWidth="3" />
    <line x1="49" y1="50" x2="51" y2="50" stroke="#1f1d2b" strokeWidth="3" />
    <circle cx="38" cy="50" r="4.5" fill="#1f1d2b" />
    <circle cx="36.5" cy="48.5" r="1.5" fill="#ffffff" />
    <circle cx="62" cy="50" r="4.5" fill="#1f1d2b" />
    <circle cx="60.5" cy="48.5" r="1.5" fill="#ffffff" />
    {/* Beak */}
    <polygon points="45,56 55,56 50,64" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="2.4" strokeLinejoin="round" />
    {/* Feet */}
    <ellipse cx="40" cy="89" rx="7" ry="4" fill="#ffb37a" stroke="#1f1d2b" strokeWidth="2.5" />
    <ellipse cx="60" cy="89" rx="7" ry="4" fill="#ffb37a" stroke="#1f1d2b" strokeWidth="2.5" />
  </svg>
);

export type MascotKind = 'bytebot' | 'nodefox' | 'stackcat' | 'bigoowl';

export const MascotSpeech: React.FC<{
  mascot: MascotKind;
  name: string;
  message: string;
  bg?: string;
  size?: number;
  crowned?: boolean;
}> = ({ mascot, name, message, bg = '#fffdf7', size = 56, crowned = false }) => {
  const icon =
    mascot === 'bytebot' ? (
      <ByteBot size={size} crowned={crowned} />
    ) : mascot === 'nodefox' ? (
      <NodeFox size={size} />
    ) : mascot === 'stackcat' ? (
      <StackCat size={size} />
    ) : (
      <BigOOwl size={size} />
    );

  return (
    <div className="flex items-center gap-3">
      {icon}
      <div
        className="relative px-3.5 py-2 rounded-[14px] border-2 border-[#1f1d2b] shadow-[2px_2px_0_#1f1d2b] text-xs leading-snug max-w-md"
        style={{ backgroundColor: bg }}
      >
        <span className="font-mono font-bold text-[10px] uppercase tracking-wider text-[#8b3fd9] block">
          {name}
        </span>
        <span className="text-[#1f1d2b] font-medium">{message}</span>
      </div>
    </div>
  );
};
