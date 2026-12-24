import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { BlueprintCrewArt } from './mascots/crewArtBlueprint';
import { ComicCrewArt } from './mascots/crewArtComic';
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
    lightLabel: string;
    darkLabel: string;
    lightAccent: string;
    darkAccent: string;
    lightQuips: readonly string[];
    darkQuips: readonly string[];
  }
> = {
  bytebot: {
    lightLabel: 'ByteBot — Clockwork Explorer Bot',
    darkLabel: 'ByteBot — Cyber-Coil Lab Prototype',
    lightAccent: '#e6a832',
    darkAccent: '#7fd8ff',
    lightQuips: [
      'Onward to O(1)!',
      'Wound up & ready!',
      'Check the map!',
      'Beep boop — tally ho!',
    ],
    darkQuips: [
      'Coil charged — O(1)!',
      'Signal locked!',
      'Voltage optimal!',
      'Compiling sparks...',
    ],
  },
  nodefox: {
    lightLabel: 'NodeFox — Scout Cartographer Fox',
    darkLabel: 'NodeFox — Hologram Telemetry Fox',
    lightAccent: '#e67a3e',
    darkAccent: '#5ce1c6',
    lightQuips: [
      'Map says BFS!',
      'X marks the node!',
      'Follow the trail!',
      'Shortest route found!',
    ],
    darkQuips: [
      'Radar says BFS!',
      'Vertex pinged!',
      'Vector lock!',
      'Zero cycles detected!',
    ],
  },
  stackcat: {
    lightLabel: 'StackCat — Pancake-Balancing Tabby',
    darkLabel: 'StackCat — Quantum Lab Cat',
    lightAccent: '#b5a7c9',
    darkAccent: '#b9a8ff',
    lightQuips: [
      'Pancake LIFO!',
      'Steady paws!',
      'Purr-fect push!',
      'Pop goes top!',
    ],
    darkQuips: [
      'Quantum LIFO!',
      'Slabs levitating.',
      'No stack overflow!',
      'Pop plasma top!',
    ],
  },
  bigoowl: {
    lightLabel: 'Big-O Owl — Storyteller Professor Owl',
    darkLabel: 'Big-O Owl — Mad-Lab Optical Owl',
    lightAccent: '#5e8ec2',
    darkAccent: '#f2b84b',
    lightQuips: [
      'Check the legend!',
      'Beat O(n²)?',
      'Time × Space',
      'Hoo needs brute force?',
    ],
    darkQuips: [
      'Check the equation!',
      'O(log n) verified!',
      'Optics calibrated!',
      'Theorem proven!',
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
  const { isDark } = useTheme();
  const meta = MASCOT_META[kind];
  const label = isDark ? meta.darkLabel : meta.lightLabel;
  const accent = isDark ? meta.darkAccent : meta.lightAccent;
  const quips = isDark ? meta.darkQuips : meta.lightQuips;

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

    const nextText = quips[quipIndexRef.current % quips.length];
    quipIndexRef.current += 1;
    setBurstNonce((n) => n + 1);
    setQuip((prev) => ({ text: nextText, nonce: (prev?.nonce ?? 0) + 1 }));

    if (quipTimerRef.current !== undefined) {
      window.clearTimeout(quipTimerRef.current);
    }
    quipTimerRef.current = window.setTimeout(() => {
      setQuip(null);
    }, 2200);
  }, [isInteractive, kind, quips]);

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
      aria-label={label}
      title={isInteractive ? `${label} — hover & click!` : label}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={triggerPersonality}
      onKeyDown={handleKeyDown}
      style={
        {
          width: size,
          height: size,
          '--cm-accent': accent,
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

            {/* Dual-mode pure vector cartoon character (zero broken PNGs!) */}
            {isDark ? (
              <BlueprintCrewArt
                kind={kind}
                crowned={crowned}
                showDetailFx={showDetailFx}
              />
            ) : (
              <ComicCrewArt
                kind={kind}
                crowned={crowned}
                showDetailFx={showDetailFx}
              />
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

      {/* Interactive theme-matched witty quip bubble */}
      {quip && (
        <span key={`q-${quip.nonce}`} className="cm-quip-bubble" role="status">
          {quip.text}
        </span>
      )}
    </span>
  );
};

/** ByteBot — Clockwork Explorer (Light) / Cyber-Coil Prototype (Dark) */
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

/** NodeFox — Scout Cartographer (Light) / Hologram Telemetry Fox (Dark) */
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

/** StackCat — Pancake-Balancing Tabby (Light) / Quantum Lab Cat (Dark) */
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

/** BigOOwl — Storyteller Professor (Light) / Mad-Lab Optical Owl (Dark) */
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
