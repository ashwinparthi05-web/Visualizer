import React from 'react';
import detectiveImg from '../assets/algo-quest-detective.png';

interface AlgoQuestLogoProps {
  isDark?: boolean;
}

/**
 * Premium cartoonish Sunday-Comic logo featuring the illustrated peeking
 * detective perched right on top of a tactile rounded Algo.Quest badge.
 * His left gloved fingers wrap directly over the pill's top ink border.
 */
export const AlgoQuestLogo: React.FC<AlgoQuestLogoProps> = ({ isDark = false }) => {
  return (
    <span
      className="relative inline-flex items-end h-[58px] shrink-0 select-none"
      role="img"
      aria-label="Algo.Quest"
    >
      {/* Rounded Comic Sticker Nameplate (sits slightly proud of the 62px navbar edge) */}
      <span
        className={`logo-sticker-pill relative inline-flex items-center justify-center h-[26px] sm:h-[27px] px-3.5 sm:px-4 rounded-[11px] ${
          isDark
            ? 'logo-sticker-pill--dark bg-[#0E1F38] border-2 border-[#7FD8FF]'
            : 'logo-sticker-pill--light border-[2.2px] border-[#1C2129]'
        }`}
      >
        {/* Clipped subtle glossy comic sheen sweep (keeps detective unclipped outside) */}
        <span
          aria-hidden="true"
          className="logo-pill-sheen pointer-events-none absolute inset-0 rounded-[8.5px] overflow-hidden"
        />

        {/* Peeking Cartoon Detective perched flush on top border (fingers drape over edge!) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-[44%] w-[44px] sm:w-[46px] z-20"
          style={{ bottom: 'calc(100% - 2.1px)' }}
        >
          <span
            className="logo-detective-peek relative block w-full"
            style={{ transformOrigin: '44% 92%' }}
          >
            <img
              src={detectiveImg}
              alt=""
              width={200}
              height={172}
              draggable={false}
              className="block w-full h-auto"
              style={{
                filter: isDark
                  ? 'drop-shadow(0 0 4px rgba(127, 216, 255, 0.35))'
                  : 'drop-shadow(0 1px 0 rgba(28, 33, 41, 0.14))',
              }}
            />

            {/* Crisp twinkling 4-point star glint right on the magnifying glass lens */}
            <svg
              viewBox="0 0 16 16"
              fill="none"
              className="logo-lens-sparkle pointer-events-none absolute w-[10px] h-[10px]"
              style={{ left: '78%', top: '26%' }}
            >
              <path
                d="M8 1 L9.6 6.4 L15 8 L9.6 9.6 L8 15 L6.4 9.6 L1 8 L6.4 6.4 Z"
                fill="#FFFFFF"
                stroke={isDark ? '#7FD8FF' : '#E6A832'}
                strokeWidth="0.9"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </span>

        {/* Razor-sharp bold rounded wordmark */}
        <span
          className={`relative z-10 font-bold text-[15px] sm:text-[15.5px] leading-none tracking-[-0.025em] whitespace-nowrap ${
            isDark ? 'text-[#EAF4FF]' : 'text-[#1C2129]'
          }`}
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Algo
          <span
            className="inline-block mx-[0.5px] transition-transform duration-200 group-hover:scale-125"
            style={{ color: isDark ? '#F2B84B' : '#D16A4C' }}
          >
            .
          </span>
          Quest
        </span>
      </span>
    </span>
  );
};
