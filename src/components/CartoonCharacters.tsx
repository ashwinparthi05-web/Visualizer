import React, { useCallback, useEffect, useRef, useState } from 'react';
import bytebotImg from '../assets/mascot-bytebot.png';
import nodefoxImg from '../assets/mascot-nodefox.png';
import stackcatImg from '../assets/mascot-stackcat.png';
import bigoowlImg from '../assets/mascot-bigoowl.png';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import './cartoonMascots.css';

export type MascotKind = 'bytebot' | 'nodefox' | 'stackcat' | 'bigoowl';

interface MascotProps {
  size?: number;
  className?: string;
  crowned?: boolean;
  float?: boolean;
  /** Enables hover 3D tilt, click reaction burst, and witty quip bubble (default: size >= 36) */
  interactive?: boolean;
}

const MASCOT_META: Record<
  MascotKind,
  {
    label: string;
    img: string;
    accent: string;
    quips: readonly string[];
  }
> = {
  bytebot: {
    label: 'ByteBot — Eager Rookie Engineer',
    img: bytebotImg,
    accent: '#7ff0a8',
    quips: [
      'Beep boop — O(1)!',
      'Let’s trace it!',
      'Zero bugs today!',
      'Compiling hype...',
    ],
  },
  nodefox: {
    label: 'NodeFox — Street-Smart Graph Scout',
    img: nodefoxImg,
    accent: '#5bc8b8',
    quips: [
      'Shortest path!',
      'Mark visited!',
      'BFS > guessing',
      'Follow the edge!',
    ],
  },
  stackcat: {
    label: 'StackCat — Chill LIFO Acrobat',
    img: stackcatImg,
    accent: '#f472b6',
    quips: [
      'LIFO life.',
      'No overflow pls.',
      'Purr-fect push!',
      'Pop goes top!',
    ],
  },
  bigoowl: {
    label: 'Big-O Owl — Wise Deadpan Professor',
    img: bigoowlImg,
    accent: '#f2b84b',
    quips: [
      'Beat O(n²)?',
      'Prove it!',
      'Time × Space',
      'Hoo needs brute force?',
    ],
  },
};

const LiveMascotBase: React.FC<{
  kind: MascotKind;
  size: number;
  className?: string;
  crowned?: boolean;
  float?: boolean;
  interactive?: boolean;
}> = ({
  kind,
  size,
  className = '',
  crowned = false,
  float = true,
  interactive,
}) => {
  const meta = MASCOT_META[kind];
  const isInteractive = interactive ?? size >= 36;
  const showDetailFx = size >= 40;
  const rootRef = useRef<HTMLSpanElement | null>(null);
  const reactRef = useRef<HTMLSpanElement | null>(null);
  const quipIndexRef = useRef<number>(0);
  const quipTimerRef = useRef<number | undefined>(undefined);
  const [quip, setQuip] = useState<{ text: string; nonce: number } | null>(null);
  const [burstNonce, setBurstNonce] = useState<number>(0);

  useEffect(() => {
    return () => {
      if (quipTimerRef.current !== undefined) {
        window.clearTimeout(quipTimerRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLSpanElement>) => {
      if (!isInteractive) return;
      const el = rootRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      el.style.setProperty('--m-ry', `${(nx * 14).toFixed(2)}deg`);
      el.style.setProperty('--m-rx', `${(-ny * 12).toFixed(2)}deg`);
      el.style.setProperty('--m-tx', `${(nx * 2.6).toFixed(2)}px`);
      el.style.setProperty('--m-ty', `${(ny * 2.2).toFixed(2)}px`);
    },
    [isInteractive]
  );

  const handlePointerLeave = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    el.style.setProperty('--m-ry', '0deg');
    el.style.setProperty('--m-rx', '0deg');
    el.style.setProperty('--m-tx', '0px');
    el.style.setProperty('--m-ty', '0px');
  }, []);

  const triggerPersonality = useCallback(() => {
    if (!isInteractive) return;
    const node = reactRef.current;
    const cls = `cm-react-${kind}`;
    if (node) {
      node.classList.remove(cls);
      void node.offsetWidth;
      node.classList.add(cls);
    }

    const nextText = meta.quips[quipIndexRef.current % meta.quips.length];
    quipIndexRef.current += 1;
    setBurstNonce((n) => n + 1);
    setQuip((prev) => ({ text: nextText, nonce: (prev?.nonce ?? 0) + 1 }));

    if (quipTimerRef.current !== undefined) {
      window.clearTimeout(quipTimerRef.current);
    }
    quipTimerRef.current = window.setTimeout(() => {
      setQuip(null);
    }, 2200);
  }, [isInteractive, kind, meta.quips]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLSpanElement>) => {
      if (!isInteractive) return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerPersonality();
      }
    },
    [isInteractive, triggerPersonality]
  );

  return (
    <span
      ref={rootRef}
      role={isInteractive ? 'button' : 'img'}
      tabIndex={isInteractive ? 0 : undefined}
      aria-label={meta.label}
      title={isInteractive ? `${meta.label} — hover & click!` : meta.label}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={triggerPersonality}
      onKeyDown={handleKeyDown}
      style={
        {
          width: size,
          height: size,
          '--cm-accent': meta.accent,
        } as React.CSSProperties
      }
      className={`cm-mascot cm-mascot--${kind} ${
        float ? '' : 'cm-mascot--calm'
      } ${isInteractive ? 'cm-mascot--interactive' : ''} ${className}`}
    >
      <span className="cm-mascot-tilt">
        <span ref={reactRef} className="cm-mascot-react block">
          <span className={`cm-mascot-rig cm-rig--${kind} block`}>
            {/* Contact shadow */}
            <span className="cm-mascot-shadow" aria-hidden="true" />

            {/* Realistic 3D figurine base */}
            <img
              src={meta.img}
              alt=""
              draggable={false}
              className="cm-mascot-img"
              width={size}
              height={size}
            />

            {/* Per-character LIVE animated overlays */}
            {kind === 'bytebot' && (
              <>
                <span className="cm-bot-visor" aria-hidden="true">
                  <span className="cm-bot-scanline" />
                </span>
                {showDetailFx && (
                  <>
                    <span className="cm-bot-antenna-pulse" aria-hidden="true" />
                    <span
                      className="cm-bot-antenna-pulse cm-bot-antenna-pulse--delayed"
                      aria-hidden="true"
                    />
                    <span className="cm-bot-bit cm-bot-bit--1" aria-hidden="true">
                      1
                    </span>
                    <span className="cm-bot-bit cm-bot-bit--2" aria-hidden="true">
                      0
                    </span>
                  </>
                )}
                {crowned && (
                  <svg
                    viewBox="0 0 40 28"
                    className="cm-bot-crown"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="cm-crown-gold" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fff099" />
                        <stop offset="55%" stopColor="#f5c03b" />
                        <stop offset="100%" stopColor="#c98818" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M4 23 L6 7 L14 15 L20 4 L26 15 L34 7 L36 23 Z"
                      fill="url(#cm-crown-gold)"
                      stroke="#1f1d2b"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    <rect
                      x="5"
                      y="20"
                      width="30"
                      height="5"
                      rx="2"
                      fill="#e3a724"
                      stroke="#1f1d2b"
                      strokeWidth="2"
                    />
                    <circle cx="20" cy="14" r="2.7" fill="#f43f5e" stroke="#1f1d2b" strokeWidth="1.2" />
                    <circle cx="19" cy="13" r="0.9" fill="#ffffff" />
                  </svg>
                )}
              </>
            )}

            {kind === 'nodefox' && (
              <svg
                viewBox="0 0 48 44"
                className="cm-fox-graph"
                aria-hidden="true"
              >
                <line x1="12" y1="30" x2="34" y2="13" className="cm-fox-edge" />
                {showDetailFx && (
                  <>
                    <line x1="34" y1="13" x2="37" y2="33" className="cm-fox-edge" />
                    <line x1="12" y1="30" x2="37" y2="33" className="cm-fox-edge" />
                  </>
                )}
                {/* Live traveling BFS packet dot */}
                <circle r="2.6" fill="#ffd84d" stroke="#1f1d2b" strokeWidth="1">
                  <animateMotion
                    dur="2.4s"
                    repeatCount="indefinite"
                    path={
                      showDetailFx
                        ? 'M12,30 L34,13 L37,33 Z'
                        : 'M12,30 L34,13 L12,30'
                    }
                  />
                </circle>
                <circle
                  cx="12"
                  cy="30"
                  r="5.2"
                  fill="#ffd84d"
                  stroke="#1f1d2b"
                  strokeWidth="2"
                  className="cm-fox-node cm-fox-node--a"
                />
                <circle
                  cx="34"
                  cy="13"
                  r="6"
                  fill="#8fe3a8"
                  stroke="#1f1d2b"
                  strokeWidth="2"
                  className="cm-fox-node cm-fox-node--b"
                />
                <circle cx="32.4" cy="11.2" r="1.4" fill="#ffffff" opacity="0.85" />
                {showDetailFx && (
                  <circle
                    cx="37"
                    cy="33"
                    r="4.6"
                    fill="#8ecbff"
                    stroke="#1f1d2b"
                    strokeWidth="2"
                    className="cm-fox-node cm-fox-node--c"
                  />
                )}
              </svg>
            )}

            {kind === 'stackcat' && (
              <span className="cm-cat-stack" aria-hidden="true">
                <span className="cm-stack-block cm-stack-block--1" />
                <span className="cm-stack-block cm-stack-block--2" />
                <span className="cm-stack-block cm-stack-block--3" />
              </span>
            )}

            {kind === 'bigoowl' && (
              <>
                <span className="cm-owl-lens cm-owl-lens--left" aria-hidden="true" />
                <span className="cm-owl-lens cm-owl-lens--right" aria-hidden="true" />
                {showDetailFx && (
                  <>
                    <span className="cm-owl-glyph cm-owl-glyph--1" aria-hidden="true">
                      O(1)
                    </span>
                    <span className="cm-owl-glyph cm-owl-glyph--2" aria-hidden="true">
                      log n
                    </span>
                  </>
                )}
              </>
            )}

            {/* Click radial burst ring */}
            {burstNonce > 0 && (
              <span
                key={`ring-${burstNonce}`}
                className="cm-burst-ring"
                aria-hidden="true"
              />
            )}
          </span>
        </span>
      </span>

      {/* Interactive witty quip bubble */}
      {quip && (
        <span key={`q-${quip.nonce}`} className="cm-quip-bubble" role="status">
          {quip.text}
        </span>
      )}
    </span>
  );
};

/** ByteBot — Cheerful realistic 3D robot buddy with OLED visor scan & antenna pulse */
export const ByteBot: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  crowned = false,
  float = true,
  interactive,
}) => (
  <LiveMascotBase
    kind="bytebot"
    size={size}
    className={className}
    crowned={crowned}
    float={float}
    interactive={interactive}
  />
);

/** NodeFox — Clever realistic 3D fox scout with live pulsing graph constellation */
export const NodeFox: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  float = true,
  interactive,
}) => (
  <LiveMascotBase
    kind="nodefox"
    size={size}
    className={className}
    float={float}
    interactive={interactive}
  />
);

/** StackCat — Chill realistic 3D lilac cat balancing live animated LIFO blocks */
export const StackCat: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  float = true,
  interactive,
}) => (
  <LiveMascotBase
    kind="stackcat"
    size={size}
    className={className}
    float={float}
    interactive={interactive}
  />
);

/** BigOOwl — Wise realistic 3D professor owl with sweeping spectacles glint & Big-O glyphs */
export const BigOOwl: React.FC<MascotProps> = ({
  size = 64,
  className = '',
  float = true,
  interactive,
}) => (
  <LiveMascotBase
    kind="bigoowl"
    size={size}
    className={className}
    float={float}
    interactive={interactive}
  />
);

export const MascotSpeech: React.FC<{
  mascot: MascotKind;
  name: string;
  message: string;
  bg?: string;
  size?: number;
  crowned?: boolean;
}> = ({ mascot, name, message, bg = '#fffdf7', size = 62, crowned = false }) => {
  const { isDark } = useTheme();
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
    <div className="flex items-center gap-3.5">
      {icon}
      <div
        className="cm-speech-card relative px-4 py-2.5 rounded-[14px] text-xs leading-snug max-w-md"
        style={{ backgroundColor: themeSurface(bg, isDark) }}
      >
        <span className="cm-speech-name font-mono font-bold text-[10px] uppercase tracking-wider block">
          {name}
        </span>
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
};
