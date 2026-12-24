import React, { useCallback, useEffect, useRef, useState } from 'react';

interface AlgoQuestLogoProps {
  isDark?: boolean;
}

/**
 * Dual-Mode Pure-SVG Cartoon Brand Logos:
 * - Light Mode: "Explorer & The Surprise Tiger" — traveler with magnifying glass
 *   searches on hover, comes face-to-face with a goofy cartoon tiger ("ROAR!"),
 *   loses his hat in shock, and comically faints with orbiting dizzy stars!
 * - Dark Mode: "Mad-Lab Conical Flask" — bubbling blueprint Erlenmeyer flask that
 *   shakes, boils, cracks, erupts, shatters into flying glass shards on hover,
 *   and snaps playfully back together!
 */
export const AlgoQuestLogo: React.FC<AlgoQuestLogoProps> = ({ isDark = false }) => {
  const [erupting, setErupting] = useState(false);
  const [eruptNonce, setEruptNonce] = useState(0);
  const [tigerGag, setTigerGag] = useState(false);
  const [tigerNonce, setTigerNonce] = useState(0);
  const timerRef = useRef<number | undefined>(undefined);
  const tigerTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
      if (tigerTimerRef.current !== undefined) window.clearTimeout(tigerTimerRef.current);
    };
  }, []);

  const triggerErupt = useCallback(() => {
    if (!isDark || erupting) return;
    setErupting(true);
    setEruptNonce((n) => n + 1);
    if (timerRef.current !== undefined) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setErupting(false), 2800);
  }, [isDark, erupting]);

  const triggerTiger = useCallback(() => {
    if (isDark || tigerGag) return;
    setTigerGag(true);
    setTigerNonce((n) => n + 1);
    if (tigerTimerRef.current !== undefined) window.clearTimeout(tigerTimerRef.current);
    tigerTimerRef.current = window.setTimeout(() => setTigerGag(false), 4400);
  }, [isDark, tigerGag]);

  if (isDark) {
    return (
      <span
        onMouseEnter={triggerErupt}
        className="relative inline-flex items-center gap-2.5 h-[62px] shrink-0 select-none overflow-visible"
        role="img"
        aria-label="Algo.Quest Lab"
      >
        {/* Blueprint Console Nameplate */}
        <span
          className={`tn-logo-wrap tn-logo-wrap--dark relative inline-flex items-center gap-2 h-[50px] pl-2 pr-3.5 rounded-[10px] bg-[#0a1d36]/95 border-2 border-[#7fd8ff] shadow-[0_0_14px_rgba(127,216,255,0.28)] overflow-visible ${
            erupting ? 'tn-plate-boom' : ''
          }`}
        >
          {/* Corner blueprint ticks */}
          <span aria-hidden="true" className="absolute -top-0.5 -left-0.5 w-2 h-2 border-t-2 border-l-2 border-[#f2b84b] rounded-tl-[4px]" />
          <span aria-hidden="true" className="absolute -bottom-0.5 -right-0.5 w-2 h-2 border-b-2 border-r-2 border-[#f2b84b] rounded-br-[4px]" />

          {/* Animated Conical (Erlenmeyer) Flask — Erupts & Breaks on Hover! */}
          <svg
            key={`flask-${eruptNonce}`}
            viewBox="0 0 58 56"
            className="w-[46px] h-[44px] shrink-0 overflow-visible"
            aria-hidden="true"
          >
            {/* Idle bubbles (hidden mid-explosion) */}
            {!erupting && (
              <>
                <circle cx="26" cy="14" r="2.1" fill="#5ce1c6" className="tn-lg-bubble-1" />
                <circle cx="32" cy="12" r="1.6" fill="#f2b84b" className="tn-lg-bubble-2" />
                <circle cx="29" cy="16" r="1.3" fill="#7fd8ff" className="tn-lg-bubble-1" />
              </>
            )}

            {/* Eruption blast FX: shock ring, geyser plume, droplets, flying cork & BOOM! */}
            {erupting && (
              <>
                <circle cx="29" cy="30" r="14" fill="none" stroke="#f2b84b" strokeWidth="2.4" className="tn-fl-shock" />
                {/* Neon geyser foam plume erupting upward */}
                <g className="tn-fl-plume">
                  <path
                    d="M22 18 Q19 6 29 -2 Q39 6 36 18 Z"
                    fill="#5ce1c6"
                    stroke="#eaf4ff"
                    strokeWidth="1.2"
                  />
                  <circle cx="23" cy="6" r="4.5" fill="#7fd8ff" />
                  <circle cx="35" cy="5" r="4" fill="#f2b84b" />
                  <circle cx="29" cy="-1" r="5" fill="#ff9466" />
                </g>
                {/* Flying splash drops */}
                <circle cx="18" cy="14" r="2.8" fill="#5ce1c6" className="tn-fl-drop-1" />
                <circle cx="40" cy="14" r="2.6" fill="#ff9466" className="tn-fl-drop-2" />
                <circle cx="14" cy="24" r="2.3" fill="#f2b84b" className="tn-fl-drop-3" />
                <circle cx="44" cy="24" r="2.4" fill="#7fd8ff" className="tn-fl-drop-4" />
                {/* Tiny "BOOM!" comic badge bursting right beside flask! */}
                <g className="tn-fl-boom-tag">
                  <rect x="26" y="4" width="38" height="14" rx="4" fill="#f2b84b" stroke="#061224" strokeWidth="1.5" />
                  <text x="45" y="11" textAnchor="middle" dominantBaseline="central" fontSize="7.4" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#061224">
                    BOOM!
                  </text>
                </g>
              </>
            )}

            {/* Main Flask Assembly (rattles & cracks, then splits into 4 glass shards!) */}
            <g className={erupting ? 'tn-fl-shake' : 'tn-lg-bob'}>
              {/* Cork stopper (rockets off on eruption!) */}
              <g className={erupting ? 'tn-fl-cork' : ''}>
                <polygon
                  points="23,11 35,11 33.5,18 24.5,18"
                  fill="#d99b56"
                  stroke="#f2b84b"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <line x1="25" y1="14" x2="33" y2="14" stroke="#8a5a26" strokeWidth="1" />
              </g>

              {/* Shard 1: Neck & Rim */}
              <g className={erupting ? 'tn-fl-shard-neck' : ''}>
                <path d="M21 17 H37" stroke="#7fd8ff" strokeWidth="2.8" strokeLinecap="round" />
                <path d="M24 17 V25 L34 25 V17" fill="#091d36" stroke="#7fd8ff" strokeWidth="1.8" />
              </g>

              {/* Shard 2: Left Wall + Liquid */}
              <g className={erupting ? 'tn-fl-shard-left' : ''}>
                <path
                  d="M24 25 L10 47 C9 49 10.5 51 13 51 H29 L27 37 L30 29 Z"
                  fill="#0b203a"
                  stroke="#7fd8ff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 39 H28 L29 49 H13 C11.5 49 11 47.8 11.7 46.5 Z"
                  fill={erupting ? '#ff9466' : '#5ce1c6'}
                  fillOpacity={erupting ? 0.65 : 0.44}
                  className={erupting ? 'tn-fl-boil' : ''}
                />
              </g>

              {/* Shard 3: Right Wall + Liquid */}
              <g className={erupting ? 'tn-fl-shard-right' : ''}>
                <path
                  d="M34 25 L30 29 L27 37 L29 51 H45 C47.5 51 49 49 48 47 Z"
                  fill="#0b203a"
                  stroke="#7fd8ff"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M28 39 H43 L46.3 46.5 C47 47.8 46.5 49 45 49 H29 Z"
                  fill={erupting ? '#f2b84b' : '#5ce1c6'}
                  fillOpacity={erupting ? 0.68 : 0.44}
                  className={erupting ? 'tn-fl-boil' : ''}
                />
              </g>

              {/* Spiderweb crack lines appearing right before the shatter! */}
              {erupting && (
                <path
                  d="M29 24 L25 32 L31 38 L24 46 M31 38 L39 42 M25 32 L18 35"
                  fill="none"
                  stroke="#eaf4ff"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="tn-fl-crack"
                />
              )}

              {/* Cute cartoon blinking eyes peering through glass (turn wide X-eyed on boom!) */}
              <g className={erupting ? 'tn-fl-eyes-boom' : 'tn-lg-blink'}>
                {erupting ? (
                  <>
                    <path d="M22 41 L26 45 M26 41 L22 45" stroke="#eaf4ff" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M32 41 L36 45 M36 41 L32 45" stroke="#eaf4ff" strokeWidth="1.6" strokeLinecap="round" />
                    <circle cx="29" cy="47.2" r="1.8" fill="#eaf4ff" />
                  </>
                ) : (
                  <>
                    <circle cx="24" cy="42.5" r="2.2" fill="#eaf4ff" />
                    <circle cx="34" cy="42.5" r="2.2" fill="#eaf4ff" />
                    <circle cx="23.4" cy="41.8" r="0.8" fill="#061224" />
                    <circle cx="33.4" cy="41.8" r="0.8" fill="#061224" />
                    <path d="M26 46.8 Q29 49.4 32 46.8" fill="none" stroke="#eaf4ff" strokeWidth="1.4" strokeLinecap="round" />
                  </>
                )}
              </g>

              {/* Bottom Shard gleam */}
              <circle cx="20" cy="46" r="1.4" fill="#eaf4ff" opacity="0.55" />
            </g>
          </svg>

          {/* Blueprint Console Wordmark */}
          <span className="flex flex-col leading-none">
            <span className="text-[8.5px] font-mono font-extrabold uppercase tracking-[0.18em] text-[#5ce1c6] flex items-center gap-1">
              <span className={`w-1.5 h-1.5 rounded-full ${erupting ? 'bg-[#ff9466]' : 'bg-[#f2b84b]'} tn-lg-spark`} />
              {erupting ? 'UNSTABLE!' : 'LAB · REV 2'}
            </span>
            <span
              className="font-bold text-[19px] tracking-[-0.02em] leading-tight text-[#eaf4ff] whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Algo<span className="text-[#f2b84b]">.</span>Quest
            </span>
          </span>
        </span>
      </span>
    );
  }

  /* LIGHT MODE — Vintage Ink Detective / Traveler Lockup ("DSA / Algo.Quest")
     Matches the clean open-parchment editorial comic illustration, while keeping
     the articulated hover gag: search → surprise tiger ("ROAR!") → comical faint! */
  return (
    <span
      onMouseEnter={triggerTiger}
      className="relative inline-flex items-center h-[64px] shrink-0 select-none overflow-visible"
      role="img"
      aria-label="DSA Algo.Quest"
    >
      <span
        className={`tn-logo-wrap tn-logo-wrap--light relative inline-flex items-center gap-1.5 h-[62px] pr-1.5 overflow-visible ${
          tigerGag ? 'tn-tr-plate-jolt' : ''
        }`}
      >
        <svg
          key={`tr-${tigerNonce}`}
          viewBox="0 0 74 66"
          className="relative z-20 w-[68px] h-[60px] shrink-0 overflow-visible"
          aria-hidden="true"
        >
          {/* Articulated vintage ink detective — leans searching, shocks, then comically faints! */}
          <g className={tigerGag ? 'tn-tr-body' : ''}>
            {/* Trench coat torso & popped lapels */}
            <path
              d="M9 65 Q10 51.5 18 46.5 Q25.5 43.2 33 45.8 Q39.5 48.2 42.5 65 Z"
              fill="#c5996c"
              stroke="#201a16"
              strokeWidth="1.85"
              strokeLinejoin="round"
            />
            {/* Coat right-side shadow fold */}
            <path
              d="M31.2 46.4 Q38 49.4 40.8 64.2 H34.5 Q32.8 54.4 31.2 46.4 Z"
              fill="#a87c4f"
              opacity="0.72"
            />
            {/* Subtle comic ink fold hatching on coat */}
            <path
              d="M14.5 53.5 Q13.2 58.6 13.8 63.8 M19 57.5 Q19.6 60.8 19.4 63.8 M36.2 53 Q37.4 57.5 38.2 63.5"
              fill="none"
              stroke="#201a16"
              strokeWidth="1.15"
              strokeLinecap="round"
              opacity="0.55"
            />
            {/* Crisp white shirt V-opening */}
            <path
              d="M20.6 46.2 L26.8 59.5 L31.2 46.8 Z"
              fill="#fcf8f0"
              stroke="#201a16"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            {/* Dark knotted tie */}
            <path
              d="M24.6 48.2 L28.4 48.2 L27.6 50.8 L25.5 50.8 Z"
              fill="#22242a"
            />
            <path
              d="M25.5 50.8 L27.6 50.8 L28.5 57.2 L26.6 59.8 L24.6 57.2 Z"
              fill="#22242a"
            />
            {/* Center coat seam & tiny button */}
            <line x1="26.8" y1="59.5" x2="26.8" y2="64.6" stroke="#201a16" strokeWidth="1.3" />
            <circle cx="29.4" cy="61.6" r="1.1" fill="#5d4129" />
            {/* Left popped collar lapel */}
            <path
              d="M17.2 42.2 Q12.2 45 9.8 50.2 L16.2 51.4 L21.4 58.6 L21.6 47.4 Z"
              fill="#d5ad80"
              stroke="#201a16"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <path d="M14.2 47.6 L19.2 52.8" fill="none" stroke="#8a633c" strokeWidth="0.9" opacity="0.55" />
            {/* Right popped collar lapel */}
            <path
              d="M31.6 43.2 Q36.6 45.2 38.8 50 L32.6 51.4 L27.8 58.6 L30.8 47.2 Z"
              fill="#caa072"
              stroke="#201a16"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* Trench shoulder strap hint */}
            <path d="M12.2 50.5 L16 49.2" stroke="#201a16" strokeWidth="1.2" strokeLinecap="round" />

            {/* Neck + under-chin shadow */}
            <path
              d="M20.8 40.2 H29.8 L29.2 47.8 Q25.2 50 21.6 47.8 Z"
              fill="#f7ebd6"
              stroke="#201a16"
              strokeWidth="1.65"
            />
            <path
              d="M21.4 40.8 Q25.8 44.2 29.8 40.8 L29.4 43.8 Q25.6 46 21.4 43.2 Z"
              fill="#dec7a6"
            />

            {/* Left ear */}
            <path
              d="M16.2 28.8 C11.4 28.2 11.2 36.2 16.4 36.4"
              fill="#fbf2e2"
              stroke="#201a16"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M14.0 31.3 Q12.9 33.4 15.0 34.4"
              fill="none"
              stroke="#6b523b"
              strokeWidth="1.1"
              strokeLinecap="round"
            />

            {/* Vintage comic 3/4 face */}
            <path
              d="M16.2 24 C16.0 18.2 22.0 15.2 29.4 16.6 C34.2 17.6 36.2 23.0 35.6 30.4 C35.0 38.0 31.4 43.0 25.8 43.0 C20.6 43.0 16.4 39.0 16.0 33.0 Z"
              fill="#fbf2e2"
              stroke="#201a16"
              strokeWidth="1.85"
              strokeLinejoin="round"
            />
            {/* Soft warm left-cheek ink shading */}
            <path
              d="M16.9 25.8 C16.8 33.8 19.6 40.9 24.4 42.1 C20.6 40.8 18.6 35.8 18.8 26.2 Z"
              fill="#ebd8bb"
              opacity="0.62"
            />
            {/* Dark brown hair & sideburn tucked beneath hat */}
            <path
              d="M15.4 24.4 C15.8 28.2 16.9 31.2 16.7 34.2 C15.3 31.8 14.3 28.0 14.6 24.0 Z"
              fill="#3d2b1d"
              stroke="#201a16"
              strokeWidth="0.9"
            />
            <path
              d="M34.0 22.6 Q35.9 24.8 35.1 28.0"
              fill="none"
              stroke="#3d2b1d"
              strokeWidth="2.0"
              strokeLinecap="round"
            />

            {/* Facial expressions swap smoothly across Idle → Shock → Comical Faint */}
            {!tigerGag ? (
              <>
                <path
                  d="M21.2 24.5 Q23.2 23.3 25.0 24.2 M29.4 24.1 Q31.1 23.2 32.8 24.3"
                  fill="none"
                  stroke="#201a16"
                  strokeWidth="1.35"
                  strokeLinecap="round"
                />
                <g className="tn-lg-blink">
                  <ellipse cx="23.4" cy="28.3" rx="1.2" ry="2.2" fill="#201a16" />
                  <ellipse cx="31.0" cy="28.0" rx="1.15" ry="2.05" fill="#201a16" />
                </g>
                {/* Small classic comic side nose */}
                <path
                  d="M27.8 29.2 Q30.2 32.4 28.0 33.9 Q27.0 34.5 26.3 33.9"
                  fill="none"
                  stroke="#201a16"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                />
                {/* Cheerful knowing smile */}
                <path
                  d="M22.2 36.8 Q26.4 40.3 30.8 36.7"
                  fill="none"
                  stroke="#201a16"
                  strokeWidth="1.65"
                  strokeLinecap="round"
                />
                <path
                  d="M21.2 35.8 Q21.8 36.5 22.2 36.8"
                  fill="none"
                  stroke="#201a16"
                  strokeWidth="1.05"
                  strokeLinecap="round"
                />
              </>
            ) : (
              <>
                {/* Search / Shock wide eyes + O gasp */}
                <g className="tn-tr-eyes-shock">
                  <path
                    d="M20.4 22.8 Q23.2 21.0 25.8 22.6 M28.6 22.4 Q31.2 20.8 33.8 22.6"
                    fill="none"
                    stroke="#201a16"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <ellipse cx="23.4" cy="28.2" rx="2.6" ry="3.1" fill="#fffdf8" stroke="#201a16" strokeWidth="1.35" />
                  <ellipse cx="31.0" cy="28.0" rx="2.5" ry="3.0" fill="#fffdf8" stroke="#201a16" strokeWidth="1.35" />
                  <circle cx="24.4" cy="28.2" r="1.15" fill="#201a16" />
                  <circle cx="32.0" cy="28.0" r="1.15" fill="#201a16" />
                  <path
                    d="M27.8 29.2 Q30.2 32.4 28.0 33.9"
                    fill="none"
                    stroke="#201a16"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <ellipse cx="26.8" cy="38.1" rx="2.1" ry="2.7" fill="#201a16" />
                </g>
                {/* Comical unconscious X eyes + goofy drooping tongue */}
                <g className="tn-tr-eyes-ko">
                  <path d="M21.2 26.2 L25.6 30.6 M25.6 26.2 L21.2 30.6" stroke="#201a16" strokeWidth="1.75" strokeLinecap="round" />
                  <path d="M28.8 26.0 L33.2 30.4 M33.2 26.0 L28.8 30.4" stroke="#201a16" strokeWidth="1.75" strokeLinecap="round" />
                  <path
                    d="M27.8 29.6 Q29.8 32.2 28.0 33.8"
                    fill="none"
                    stroke="#201a16"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                  />
                  <path d="M22.8 37.8 Q26.8 35.8 30.8 37.8" fill="none" stroke="#201a16" strokeWidth="1.65" strokeLinecap="round" />
                  <path d="M26.8 37.4 Q28.2 41.8 30.6 39.8 Q30.4 37.2 27.6 37.1 Z" fill="#eb788e" stroke="#201a16" strokeWidth="1.05" />
                </g>
              </>
            )}

            {/* Classic khaki fedora with pinched crown, dark band & ink hatching */}
            <g className={tigerGag ? 'tn-tr-hat' : ''}>
              {/* Curved brim */}
              <path
                d="M6.2 24.8 C5.8 20.6 14.0 17.6 24.6 17.0 C35.8 16.4 42.8 18.8 43.2 21.6 C43.4 24.0 34.4 23.0 24.6 24.6 C14.0 26.2 6.8 27.6 6.2 24.8 Z"
                fill="#c29666"
                stroke="#201a16"
                strokeWidth="1.85"
                strokeLinejoin="round"
              />
              {/* Under-brim shadow */}
              <path
                d="M11.0 25.0 Q24.2 21.0 40.6 22.0 Q27.0 24.8 11.0 25.0 Z"
                fill="#7d5836"
                opacity="0.72"
              />
              {/* Pinched fedora crown */}
              <path
                d="M14.2 20.4 L16.2 9.8 C16.6 6.9 20.2 5.4 23.6 7.0 C25.2 7.8 26.8 7.7 28.4 6.6 C31.4 4.8 34.4 6.2 35.4 9.6 L37.1 19.6 Z"
                fill="#c99d6e"
                stroke="#201a16"
                strokeWidth="1.85"
                strokeLinejoin="round"
              />
              {/* Crown top crease & highlight */}
              <path
                d="M20.2 7.6 Q24.6 10.8 29.2 7.2 Q25.6 12.8 20.2 7.6 Z"
                fill="#9e7448"
                opacity="0.62"
              />
              <path
                d="M17.2 12.0 Q20.8 9.8 24.4 11.2"
                fill="none"
                stroke="#e3c59d"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
              {/* Editorial ink hatching lines */}
              <path
                d="M31.6 10.6 L33.2 15.8 M33.5 9.2 L35.0 14.8 M18.3 13.8 L17.6 17.2 M29.4 12.6 L30.2 16.0"
                fill="none"
                stroke="#4d341f"
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.58"
              />
              {/* Dark brown ribbon hatband */}
              <path
                d="M14.4 18.8 Q25.8 15.8 36.8 18.0 L37.2 20.6 Q25.8 18.4 14.2 21.4 Z"
                fill="#5e4129"
                stroke="#201a16"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
            </g>

            {/* Right coat sleeve & foreground hand gripping vintage brass magnifying glass */}
            <g className={tigerGag ? 'tn-tr-lens' : ''}>
              {/* Wooden handle */}
              <line x1="41.4" y1="44.2" x2="40.6" y2="59.0" stroke="#201a16" strokeWidth="5.4" strokeLinecap="round" />
              <line x1="41.4" y1="44.2" x2="40.6" y2="59.0" stroke="#8a653f" strokeWidth="2.8" strokeLinecap="round" />
              {/* Brass ferrule */}
              <rect x="38.8" y="42.2" width="4.8" height="3.2" rx="1" fill="#b8915c" stroke="#201a16" strokeWidth="1.2" />
              {/* Coat cuff behind hand */}
              <path
                d="M37.5 64.5 Q37.2 57.5 40.6 56.2 Q45.2 55.6 46.2 64.5 Z"
                fill="#bd9063"
                stroke="#201a16"
                strokeWidth="1.65"
                strokeLinejoin="round"
              />
              {/* Hand palm & curled fingers holding the handle */}
              <ellipse cx="41.4" cy="52.6" rx="4.4" ry="4.9" fill="#fbf2e2" stroke="#201a16" strokeWidth="1.55" />
              <rect x="36.8" y="48.8" width="6.2" height="2.6" rx="1.3" fill="#fbf2e2" stroke="#201a16" strokeWidth="1.3" />
              <rect x="36.5" y="51.4" width="6.6" height="2.6" rx="1.3" fill="#fbf2e2" stroke="#201a16" strokeWidth="1.3" />
              <rect x="36.9" y="54.0" width="5.8" height="2.5" rx="1.2" fill="#fbf2e2" stroke="#201a16" strokeWidth="1.3" />
              {/* Vintage oval-round brass magnifying lens */}
              <ellipse cx="42.0" cy="34.2" rx="7.6" ry="8.7" fill="rgba(222,235,241,0.44)" stroke="#201a16" strokeWidth="4.3" />
              <ellipse cx="42.0" cy="34.2" rx="7.6" ry="8.7" fill="none" stroke="#b38c5c" strokeWidth="2.1" />
              <ellipse cx="42.0" cy="34.2" rx="6.3" ry="7.4" fill="none" stroke="#201a16" strokeWidth="0.95" opacity="0.7" />
              {/* Crisp curved glass reflection */}
              <path
                d="M38.2 30.2 Q39.8 27.6 42.4 27.6"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.75"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M44.6 38.6 Q43.4 40.4 41.2 40.6"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.15"
                strokeLinecap="round"
                opacity="0.65"
                className="tn-lg-spark"
              />
            </g>
          </g>

          {/* Hover Sequence FX: Orbiting dizzy stars, vintage-ink Surprise Tiger, ROAR! & Zzz! */}
          {tigerGag && (
            <>
              <g className="tn-tr-dizzy">
                <g className="tn-tr-stars-orbit">
                  <polygon points="12,30 13.4,33.2 16.6,33.6 14.2,35.8 14.8,39 12,37.4 9.2,39 9.8,35.8 7.4,33.6 10.6,33.2" fill="#f2c44e" stroke="#201a16" strokeWidth="1" />
                  <circle cx="24" cy="36" r="2.4" fill="#eb8ea0" stroke="#201a16" strokeWidth="0.9" />
                  <circle cx="1" cy="39" r="2.2" fill="#88cfa0" stroke="#201a16" strokeWidth="0.9" />
                </g>
              </g>

              {/* Surprise goofy Cartoon Tiger leaping nose-to-nose! */}
              <g className="tn-tr-tiger">
                {/* Round orange tiger ears */}
                <circle cx="48" cy="19" r="5" fill="#ee8434" stroke="#201a16" strokeWidth="1.8" />
                <circle cx="48" cy="19" r="2.2" fill="#fce4d4" />
                <circle cx="65" cy="19" r="5" fill="#ee8434" stroke="#201a16" strokeWidth="1.8" />
                <circle cx="65" cy="19" r="2.2" fill="#fce4d4" />
                {/* Chunky tiger head */}
                <circle cx="56.5" cy="29.5" r="12.6" fill="#ee8434" stroke="#201a16" strokeWidth="2.0" />
                {/* Cream snout cheeks */}
                <ellipse cx="52.5" cy="33.5" rx="4.5" ry="3.5" fill="#fbf2e2" stroke="#201a16" strokeWidth="1.1" />
                <ellipse cx="60.5" cy="33.5" rx="4.5" ry="3.5" fill="#fbf2e2" stroke="#201a16" strokeWidth="1.1" />
                {/* Bold ink tiger stripes */}
                <path d="M52 18 L56.5 23 L61 18" fill="none" stroke="#201a16" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M45 28 L49 28.5 M45 32 L48.5 31.8 M68 28 L64 28.5 M68 32 L64.5 31.8" stroke="#201a16" strokeWidth="1.8" strokeLinecap="round" />
                {/* Wide fierce-yet-goofy eyes */}
                <ellipse cx="52" cy="26.5" rx="2.6" ry="2.9" fill="#fffdf8" stroke="#201a16" strokeWidth="1.2" />
                <ellipse cx="61" cy="26.5" rx="2.6" ry="2.9" fill="#fffdf8" stroke="#201a16" strokeWidth="1.2" />
                <circle cx="51.2" cy="26.5" r="1.4" fill="#201a16" />
                <circle cx="60.2" cy="26.5" r="1.4" fill="#201a16" />
                {/* Triangle nose & roaring grin */}
                <polygon points="54.3,31 58.7,31 56.5,33.5" fill="#eb788e" stroke="#201a16" strokeWidth="1.1" strokeLinejoin="round" />
                <path d="M50 35.5 Q56.5 42 63 35.5 Z" fill="#8f2424" stroke="#201a16" strokeWidth="1.3" strokeLinejoin="round" />
                {/* Cartoon fangs */}
                <polygon points="52.2,35.7 54.4,35.7 53.3,38.2" fill="#fffdf8" />
                <polygon points="58.6,35.7 60.8,35.7 59.7,38.2" fill="#fffdf8" />
              </g>

              {/* ROAR! comic pop */}
              <g className="tn-tr-roar">
                <rect x="40" y="-1" width="38" height="14" rx="4" fill="#d9533f" stroke="#201a16" strokeWidth="1.6" />
                <text x="59" y="6" textAnchor="middle" dominantBaseline="central" fontSize="7.4" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#fffdf8">
                  ROAR!
                </text>
              </g>

              {/* Zzz! pop after comical faint */}
              <g className="tn-tr-thud">
                <rect x="0" y="15" width="30" height="13" rx="4" fill="#f2c44e" stroke="#201a16" strokeWidth="1.6" />
                <text x="15" y="21.5" textAnchor="middle" dominantBaseline="central" fontSize="7.2" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#201a16">
                  Zzz!
                </text>
              </g>
            </>
          )}
        </svg>

        {/* Clean stacked editorial lockup: "DSA" / "Algo.Quest" */}
        <span className="relative z-10 flex flex-col justify-center leading-none pt-1">
          <span
            className={`text-[12.5px] font-medium uppercase tracking-[0.04em] leading-none transition-colors ${
              tigerGag ? 'text-[#c0392b] font-bold' : 'text-[#1c1e22]'
            }`}
            style={{ fontFamily: "'Space Grotesk', var(--font-display), system-ui, sans-serif" }}
          >
            {tigerGag ? 'TIGER!' : 'DSA'}
          </span>
          <span
            className="font-bold text-[26px] tracking-[-0.03em] leading-[1.06] text-[#14161a] whitespace-nowrap"
            style={{ fontFamily: "'Space Grotesk', var(--font-display), system-ui, sans-serif" }}
          >
            Algo.Quest
          </span>
        </span>
      </span>
    </span>
  );
};
