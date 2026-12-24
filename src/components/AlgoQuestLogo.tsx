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

  /* LIGHT MODE — Peeking Deerstalker Detective & Rounded "Algo.Quest" Pill
     Matches the vintage illustrated badge lockup while keeping the articulated
     hover gag: search → surprise tiger ("ROAR!") → comical faint! */
  return (
    <span
      onMouseEnter={triggerTiger}
      className="relative inline-flex items-end h-[66px] shrink-0 select-none overflow-visible translate-y-[6px]"
      role="img"
      aria-label="Algo.Quest"
    >
      <span
        className={`tn-logo-wrap tn-logo-wrap--light relative inline-flex items-end justify-center overflow-visible ${
          tigerGag ? 'tn-tr-plate-jolt' : ''
        }`}
      >
        {/* Peeking Detective SVG tucked behind the rounded Algo.Quest pill */}
        <svg
          key={`tr-${tigerNonce}`}
          viewBox="0 0 116 58"
          className="pointer-events-none absolute bottom-[19px] left-1/2 -translate-x-1/2 z-10 w-[116px] h-[58px] overflow-visible"
          aria-hidden="true"
        >
          {/* Articulated detective body: searches, shocks, then comically faints! */}
          <g className={tigerGag ? 'tn-tr-body' : ''}>
            {/* Tan double-breasted trench coat shoulders & high collar */}
            <path
              d="M34 58 Q33 44 41 40 Q48 37 56 39 Q63 41 66 58 Z"
              fill="#c5945e"
              stroke="#241a12"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* Coat shading folds & lapel seams */}
            <path
              d="M39 45 Q38 51 39 58 M61 45 Q62 51 61 58 M55 43 Q58 48 58 58"
              fill="none"
              stroke="#6e4b26"
              strokeWidth="1"
              opacity="0.65"
            />
            {/* White shirt V-neck & reddish-brown knotted tie */}
            <path d="M46 40 L51 51 L55 40 Z" fill="#fbf6eb" stroke="#241a12" strokeWidth="1.1" strokeLinejoin="round" />
            <path d="M49.5 41.2 L52.6 41.2 L52 43.4 L50.1 43.4 Z" fill="#c94f30" />
            <path d="M50.1 43.4 L52 43.4 L52.7 49.6 L51.1 51.8 L49.4 49.6 Z" fill="#c94f30" stroke="#241a12" strokeWidth="0.65" />
            {/* Trench coat lapels */}
            <path d="M41.5 38 Q37 41 36.2 46 L42.8 46.2 L48 51.5 L47 41 Z" fill="#d3a56f" stroke="#241a12" strokeWidth="1.35" strokeLinejoin="round" />
            <path d="M55.8 39 Q60 41 60.8 45.8 L54.6 46.4 L51.8 51.5 L53.6 41 Z" fill="#c99962" stroke="#241a12" strokeWidth="1.35" strokeLinejoin="round" />
            {/* Left shoulder cuff behind pill-gripping glove */}
            <path d="M35 58 Q33 49 36.5 47 Q40 47 42 56 Z" fill="#b88652" stroke="#241a12" strokeWidth="1.35" />

            {/* Neck + chin shadow */}
            <path d="M45.5 35.5 H54.5 L54 41.5 Q50 43.5 46 41.5 Z" fill="#f3d2b3" stroke="#241a12" strokeWidth="1.3" />
            <path d="M46.2 36 Q50.5 39 54.4 36 L54 38.2 Q50.4 40.2 46 38 Z" fill="#d6ac88" />

            {/* Ears */}
            <path d="M41.5 27 C38.2 26.8 38.2 32.8 41.8 33" fill="#f7d7b8" stroke="#241a12" strokeWidth="1.35" strokeLinecap="round" />
            <path d="M39.8 29 Q39.2 30.8 40.8 31.4" fill="none" stroke="#8a5f3e" strokeWidth="0.9" />

            {/* Illustrated detective head */}
            <path
              d="M42 23 C41.8 18 46.8 15.8 53 17 C57 17.8 58.6 22.5 58 28.5 C57.5 34.4 54.2 38.2 49.8 38.2 C45.4 38.2 42.2 35.2 42 29.8 Z"
              fill="#f8d9ba"
              stroke="#241a12"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Warm subtle cheek tint */}
            <ellipse cx="44.8" cy="30.2" rx="2.3" ry="1.4" fill="#df8b74" opacity="0.34" />
            <ellipse cx="55.6" cy="29.8" rx="1.8" ry="1.2" fill="#df8b74" opacity="0.32" />
            {/* Dark brown hair peeking below deerstalker */}
            <path d="M41.6 23.2 C41.4 26 42.4 28.4 42.3 31 C40.8 29 40 26.2 40.5 23 Z" fill="#442b1c" stroke="#241a12" strokeWidth="0.8" />
            <path d="M57 22 Q58.5 24 57.8 26.8" fill="none" stroke="#442b1c" strokeWidth="1.6" strokeLinecap="round" />

            {/* Expressions swap across Idle → Shock → Comical Faint */}
            {!tigerGag ? (
              <>
                <path d="M45.8 23.6 Q47.8 22.2 49.6 23.2 M52.6 23.1 Q54.4 22 56.2 23.4" fill="none" stroke="#362216" strokeWidth="1.35" strokeLinecap="round" />
                <g className="tn-lg-blink">
                  <circle cx="48.2" cy="26.4" r="1.25" fill="#1e1712" />
                  <circle cx="54.2" cy="26.2" r="1.2" fill="#1e1712" />
                </g>
                {/* Classic sculpted nose */}
                <path d="M51.5 26.8 Q53.4 29.5 51.6 30.8" fill="none" stroke="#241a12" strokeWidth="1.2" strokeLinecap="round" />
                {/* Iconic dark handlebar mustache! */}
                <path
                  d="M44.6 32.0 Q47.8 30.6 51.4 31.8 Q54.8 30.4 58.2 31.7 Q59.6 30.8 59.8 29.6 Q60.8 31.8 58.2 33.4 Q55.0 34.4 51.4 32.8 Q47.6 34.6 44.6 33.5 Q42.4 32.6 43.2 30.6 Q43.8 31.6 44.6 32.0 Z"
                  fill="#3b2517"
                  stroke="#1c120c"
                  strokeWidth="0.9"
                  strokeLinejoin="round"
                />
                <path d="M49.5 34.8 Q51.4 35.8 53.3 34.6" fill="none" stroke="#6e422e" strokeWidth="1.05" strokeLinecap="round" />
              </>
            ) : (
              <>
                {/* Startled wide eyes + gasp beneath handlebar mustache */}
                <g className="tn-tr-eyes-shock">
                  <path d="M45 21.8 Q47.6 20 50 21.6 M52 21.5 Q54.6 19.8 57 21.8" fill="none" stroke="#362216" strokeWidth="1.3" strokeLinecap="round" />
                  <ellipse cx="48" cy="26.2" rx="2.3" ry="2.7" fill="#fffdf8" stroke="#241a12" strokeWidth="1.15" />
                  <ellipse cx="54.2" cy="26.0" rx="2.2" ry="2.6" fill="#fffdf8" stroke="#241a12" strokeWidth="1.15" />
                  <circle cx="48.8" cy="26.2" r="1.0" fill="#1e1712" />
                  <circle cx="55.0" cy="26.0" r="1.0" fill="#1e1712" />
                  <path
                    d="M44.6 32.0 Q47.8 30.4 51.4 31.6 Q54.8 30.2 58.2 31.5 Q59.6 30.6 59.8 29.4 Q60.8 31.6 58.2 33.2 Q55.0 34.2 51.4 32.6 Q47.6 34.4 44.6 33.3 Q42.4 32.4 43.2 30.4 Z"
                    fill="#3b2517"
                    stroke="#1c120c"
                    strokeWidth="0.9"
                  />
                  <ellipse cx="51.4" cy="35.3" rx="1.8" ry="2.1" fill="#241a12" />
                </g>
                {/* Comical unconscious X eyes + handlebar mustache + drooping tongue */}
                <g className="tn-tr-eyes-ko">
                  <path d="M46.2 24.4 L49.8 28 M49.8 24.4 L46.2 28" stroke="#1e1712" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M52.4 24.2 L56 27.8 M56 24.2 L52.4 27.8" stroke="#1e1712" strokeWidth="1.5" strokeLinecap="round" />
                  <path
                    d="M44.6 32.6 Q47.8 31.2 51.4 32.4 Q54.8 31.0 58.2 32.3 Q59.6 31.4 59.8 30.2 Q60.8 32.4 58.2 34.0 Q55.0 35.0 51.4 33.4 Q47.6 35.2 44.6 34.1 Q42.4 33.2 43.2 31.2 Z"
                    fill="#3b2517"
                    stroke="#1c120c"
                    strokeWidth="0.9"
                  />
                  <path d="M51.5 34.2 Q52.8 38.4 55.2 36.4 Q55.0 34.0 52.3 33.9 Z" fill="#ea788d" stroke="#241a12" strokeWidth="0.95" />
                </g>
              </>
            )}

            {/* Classic Brown Plaid Deerstalker Hat (pops straight off in shock!) */}
            <g className={tigerGag ? 'tn-tr-hat' : ''}>
              {/* Back ear-flap curve & brim visor */}
              <path d="M36.5 23.6 Q44 19 52 19 Q59 19 61 23 Q51 22.8 36.5 23.6 Z" fill="#9c6e40" stroke="#241a12" strokeWidth="1.4" strokeLinejoin="round" />
              {/* Rounded tweed dome */}
              <path
                d="M39.5 22.4 C39.5 11.2 45 7.4 50.4 7.4 C56.2 7.4 59.6 12.2 59.8 21.8 Z"
                fill="#ba8b58"
                stroke="#241a12"
                strokeWidth="1.45"
                strokeLinejoin="round"
              />
              {/* Plaid tweed check cross-hatching */}
              <path
                d="M44 10 V21.8 M49.5 7.8 V21.6 M54.5 9.2 V21.6 M40.6 15 H59 M41.2 18.8 H59.6"
                fill="none"
                stroke="#6b4424"
                strokeWidth="0.85"
                opacity="0.58"
              />
              {/* Center bow/ribbon tie button */}
              <circle cx="50" cy="7.4" r="1.8" fill="#7d5330" stroke="#241a12" strokeWidth="1" />
              {/* Curved front visor peak */}
              <path d="M44 21.8 Q54 19.6 62 22.6 Q53 24.4 44 21.8 Z" fill="#9a6b3d" stroke="#241a12" strokeWidth="1.2" strokeLinejoin="round" />
            </g>

            {/* Right leather-gloved hand holding upright steel/blue magnifying glass! */}
            <g className={tigerGag ? 'tn-tr-lens' : ''}>
              {/* Trench coat forearm & dark leather cuff */}
              <path d="M61 58 Q62 46 66 43 Q71 42 71.5 58 Z" fill="#b88652" stroke="#241a12" strokeWidth="1.35" strokeLinejoin="round" />
              {/* Metallic handle */}
              <line x1="69" y1="36.5" x2="67.5" y2="49" stroke="#242c34" strokeWidth="4.6" strokeLinecap="round" />
              <line x1="69" y1="36.5" x2="67.5" y2="49" stroke="#859aa8" strokeWidth="2.1" strokeLinecap="round" />
              {/* Brown leather glove curled over handle */}
              <rect x="64.5" y="38.5" width="7.2" height="10.2" rx="3" fill="#6d472b" stroke="#22160d" strokeWidth="1.3" />
              <line x1="64.8" y1="41.8" x2="71.4" y2="41.8" stroke="#2b1b10" strokeWidth="0.9" />
              <line x1="64.8" y1="44.8" x2="71.4" y2="44.8" stroke="#2b1b10" strokeWidth="0.9" />
              {/* Steel-rimmed round blue glass lens */}
              <ellipse cx="70.2" cy="28.2" rx="7.2" ry="8.4" fill="rgba(186,216,232,0.58)" stroke="#242c34" strokeWidth="3.8" />
              <ellipse cx="70.2" cy="28.2" rx="7.2" ry="8.4" fill="none" stroke="#99b0c0" strokeWidth="1.7" />
              <ellipse cx="70.2" cy="28.2" rx="5.8" ry="7" fill="none" stroke="#36414b" strokeWidth="0.8" opacity="0.65" />
              <path d="M66.8 24.4 Q68.4 22 70.8 22" fill="none" stroke="#ffffff" strokeWidth="1.65" strokeLinecap="round" opacity="0.88" />
              <circle cx="66.2" cy="27.2" r="0.95" fill="#ffffff" opacity="0.75" className="tn-lg-spark" />
            </g>
          </g>

          {/* Hover Sequence FX: Orbiting dizzy stars, Tiger popping nose-to-nose, ROAR! & Zzz! */}
          {tigerGag && (
            <>
              <g className="tn-tr-dizzy">
                <g className="tn-tr-stars-orbit">
                  <polygon points="22,22 23.4,25 26.4,25.5 24,27.5 24.6,30.6 22,29 19.4,30.6 20,27.5 17.6,25.5 20.6,25" fill="#f5c64a" stroke="#241a12" strokeWidth="0.9" />
                  <circle cx="34" cy="27" r="2.2" fill="#eb8ea0" stroke="#241a12" strokeWidth="0.85" />
                  <circle cx="10" cy="29" r="2.0" fill="#88cfa0" stroke="#241a12" strokeWidth="0.85" />
                </g>
              </g>

              {/* Surprise goofy Cartoon Tiger leaping up nose-to-nose! */}
              <g className="tn-tr-tiger">
                <circle cx="76" cy="20" r="4.6" fill="#ee8434" stroke="#241a12" strokeWidth="1.6" />
                <circle cx="76" cy="20" r="2" fill="#fce4d4" />
                <circle cx="92" cy="20" r="4.6" fill="#ee8434" stroke="#241a12" strokeWidth="1.6" />
                <circle cx="92" cy="20" r="2" fill="#fce4d4" />
                <circle cx="84" cy="30" r="12" fill="#ee8434" stroke="#241a12" strokeWidth="1.9" />
                <ellipse cx="80.2" cy="33.8" rx="4.2" ry="3.2" fill="#fbf2e2" stroke="#241a12" strokeWidth="1" />
                <ellipse cx="87.8" cy="33.8" rx="4.2" ry="3.2" fill="#fbf2e2" stroke="#241a12" strokeWidth="1" />
                <path d="M79.5 19 L84 24 L88.5 19" fill="none" stroke="#241a12" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M72.8 28.6 L76.6 29 M72.8 32.2 L76 32 M95.2 28.6 L91.4 29 M95.2 32.2 L92 32" stroke="#241a12" strokeWidth="1.7" strokeLinecap="round" />
                <ellipse cx="79.8" cy="27.2" rx="2.4" ry="2.7" fill="#fffdf8" stroke="#241a12" strokeWidth="1.15" />
                <ellipse cx="88.2" cy="27.2" rx="2.4" ry="2.7" fill="#fffdf8" stroke="#241a12" strokeWidth="1.15" />
                <circle cx="79" cy="27.2" r="1.3" fill="#241a12" />
                <circle cx="87.4" cy="27.2" r="1.3" fill="#241a12" />
                <polygon points="82,31.4 86,31.4 84,33.6" fill="#eb788e" stroke="#241a12" strokeWidth="1" strokeLinejoin="round" />
                <path d="M78 35.6 Q84 41.6 90 35.6 Z" fill="#8f2424" stroke="#241a12" strokeWidth="1.2" strokeLinejoin="round" />
                <polygon points="80,35.8 82.1,35.8 81,38.1" fill="#fffdf8" />
                <polygon points="85.9,35.8 88,35.8 87,38.1" fill="#fffdf8" />
              </g>

              <g className="tn-tr-roar">
                <rect x="68" y="4" width="36" height="13.5" rx="4" fill="#d9533f" stroke="#241a12" strokeWidth="1.4" />
                <text x="86" y="10.8" textAnchor="middle" dominantBaseline="central" fontSize="7.2" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#fffdf8">
                  ROAR!
                </text>
              </g>

              <g className="tn-tr-thud">
                <rect x="6" y="8" width="30" height="13" rx="4" fill="#f5c64a" stroke="#241a12" strokeWidth="1.4" />
                <text x="21" y="14.5" textAnchor="middle" dominantBaseline="central" fontSize="7" fontWeight="900" fontFamily="JetBrains Mono, monospace" fill="#241a12">
                  Zzz!
                </text>
              </g>
            </>
          )}
        </svg>

        {/* Rounded Cream "Algo.Quest" Pill Badge with bold dark ink frame */}
        <span
          className="relative z-20 inline-flex items-center justify-center h-[35px] px-5 rounded-full border-[2.6px] border-[#141920] shadow-[2.5px_3px_0_#141920] overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #fffdf8 0%, #f9eccf 100%)',
          }}
        >
          <span
            aria-hidden="true"
            className="logo-pill-sheen pointer-events-none absolute inset-0 rounded-full overflow-hidden"
          />
          <span
            className="relative z-10 font-bold text-[19.5px] tracking-[-0.025em] leading-none text-[#141920] whitespace-nowrap"
            style={{ fontFamily: "'Fredoka', var(--font-display), system-ui, sans-serif" }}
          >
            Algo
            <span className="inline-block mx-[0.5px] text-[#d15838] transition-transform duration-200 group-hover:scale-125">
              .
            </span>
            Quest
          </span>
        </span>

        {/* Foreground brown leather-gloved fingers gripping the top rim of the pill! */}
        {!tigerGag && (
          <svg
            viewBox="0 0 22 10"
            className="pointer-events-none absolute bottom-[30px] left-[calc(50%-21px)] z-30 w-[20px] h-[9px] overflow-visible"
            aria-hidden="true"
          >
            <rect x="0" y="1" width="17" height="7.5" rx="3.4" fill="#6d472b" stroke="#22160d" strokeWidth="1.35" />
            <line x1="5" y1="1.5" x2="5" y2="8.2" stroke="#2b1b10" strokeWidth="1" />
            <line x1="9.2" y1="1.5" x2="9.2" y2="8.2" stroke="#2b1b10" strokeWidth="1" />
            <line x1="13" y1="1.5" x2="13" y2="8.2" stroke="#2b1b10" strokeWidth="1" />
          </svg>
        )}
      </span>
    </span>
  );
};
