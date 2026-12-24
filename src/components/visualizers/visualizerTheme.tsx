import React from 'react';
import { HighlightRole } from '../../types/trace';

export interface RolePalette {
  fill: string;
  stroke: string;
  text: string;
  shadow: string;
  glow: string;
  badgeBg: string;
  badgeText: string;
  lift: boolean;
  hatchPatternKey: 'cyan' | 'amber' | 'coral' | 'mint' | 'blue' | 'none';
}

const LIGHT_PALETTES: Record<HighlightRole | 'idle', RolePalette> = {
  idle: {
    fill: '#FFFDF8',
    stroke: '#1C2129',
    text: '#1C2129',
    shadow: '2.5px 2.5px 0 #1C2129',
    glow: 'none',
    badgeBg: '#EFE8D9',
    badgeText: '#1C2129',
    lift: false,
    hatchPatternKey: 'none',
  },
  active: {
    fill: '#E6A832',
    stroke: '#1C2129',
    text: '#1C2129',
    shadow: '3.5px 3.5px 0 #1C2129',
    glow: '0 0 0 3px rgba(230, 168, 50, 0.35)',
    badgeBg: '#E6A832',
    badgeText: '#1C2129',
    lift: true,
    hatchPatternKey: 'none',
  },
  pivot: {
    fill: '#E6A832',
    stroke: '#1C2129',
    text: '#1C2129',
    shadow: '3.5px 3.5px 0 #1C2129',
    glow: '0 0 0 3px rgba(230, 168, 50, 0.35)',
    badgeBg: '#F7E5BC',
    badgeText: '#1C2129',
    lift: true,
    hatchPatternKey: 'none',
  },
  compare: {
    fill: '#D16A4C',
    stroke: '#1C2129',
    text: '#FFFDF8',
    shadow: '3.5px 3.5px 0 #1C2129',
    glow: '0 0 0 3px rgba(209, 106, 76, 0.3)',
    badgeBg: '#F2D2C6',
    badgeText: '#1C2129',
    lift: true,
    hatchPatternKey: 'none',
  },
  swap: {
    fill: '#D9533F',
    stroke: '#1C2129',
    text: '#FFFDF8',
    shadow: '3.5px 3.5px 0 #1C2129',
    glow: '0 0 0 3px rgba(217, 83, 63, 0.32)',
    badgeBg: '#F6CFC7',
    badgeText: '#1C2129',
    lift: true,
    hatchPatternKey: 'none',
  },
  sorted: {
    fill: '#5B8A8C',
    stroke: '#1C2129',
    text: '#FFFDF8',
    shadow: '2.5px 2.5px 0 #1C2129',
    glow: 'none',
    badgeBg: '#D3E3E3',
    badgeText: '#1C2129',
    lift: false,
    hatchPatternKey: 'none',
  },
  visited: {
    fill: '#C9D9C8',
    stroke: '#1C2129',
    text: '#1C2129',
    shadow: '2px 2px 0 #1C2129',
    glow: 'none',
    badgeBg: '#C9D9C8',
    badgeText: '#1C2129',
    lift: false,
    hatchPatternKey: 'none',
  },
  frontier: {
    fill: '#E3BE78',
    stroke: '#1C2129',
    text: '#1C2129',
    shadow: '2.5px 2.5px 0 #1C2129',
    glow: 'none',
    badgeBg: '#F7E5BC',
    badgeText: '#1C2129',
    lift: false,
    hatchPatternKey: 'none',
  },
  error: {
    fill: '#C93B2B',
    stroke: '#7A1C12',
    text: '#FFFDF8',
    shadow: '3px 3px 0 #7A1C12',
    glow: '0 0 0 3px rgba(201, 59, 43, 0.3)',
    badgeBg: '#F6CFC7',
    badgeText: '#7A1C12',
    lift: true,
    hatchPatternKey: 'none',
  },
};

const DARK_PALETTES: Record<HighlightRole | 'idle', RolePalette> = {
  idle: {
    fill: '#132D4F',
    stroke: '#5A87A8',
    text: '#EAF4FF',
    shadow: '0 0 0 1px rgba(90, 135, 168, 0.2)',
    glow: 'none',
    badgeBg: '#102442',
    badgeText: '#9FB9D3',
    lift: false,
    hatchPatternKey: 'blue',
  },
  active: {
    fill: '#1C4B75',
    stroke: '#7FD8FF',
    text: '#EAF4FF',
    shadow: '0 0 14px rgba(127, 216, 255, 0.45)',
    glow: '0 0 14px rgba(127, 216, 255, 0.5)',
    badgeBg: '#0E2947',
    badgeText: '#7FD8FF',
    lift: true,
    hatchPatternKey: 'cyan',
  },
  pivot: {
    fill: '#1C4B75',
    stroke: '#7FD8FF',
    text: '#EAF4FF',
    shadow: '0 0 14px rgba(127, 216, 255, 0.45)',
    glow: '0 0 14px rgba(127, 216, 255, 0.5)',
    badgeBg: '#0E2947',
    badgeText: '#7FD8FF',
    lift: true,
    hatchPatternKey: 'cyan',
  },
  compare: {
    fill: '#3A311B',
    stroke: '#F2B84B',
    text: '#FFF2D6',
    shadow: '0 0 12px rgba(242, 184, 75, 0.35)',
    glow: '0 0 12px rgba(242, 184, 75, 0.38)',
    badgeBg: '#2B2414',
    badgeText: '#F2B84B',
    lift: true,
    hatchPatternKey: 'amber',
  },
  swap: {
    fill: '#402620',
    stroke: '#FF9466',
    text: '#FFEAE0',
    shadow: '0 0 14px rgba(255, 148, 102, 0.42)',
    glow: '0 0 14px rgba(255, 148, 102, 0.42)',
    badgeBg: '#2D1A16',
    badgeText: '#FF9466',
    lift: true,
    hatchPatternKey: 'coral',
  },
  sorted: {
    fill: '#133B3B',
    stroke: '#5CE1C6',
    text: '#DFFDF6',
    shadow: '0 0 10px rgba(92, 225, 198, 0.3)',
    glow: '0 0 10px rgba(92, 225, 198, 0.32)',
    badgeBg: '#0D292A',
    badgeText: '#5CE1C6',
    lift: false,
    hatchPatternKey: 'mint',
  },
  visited: {
    fill: '#1A3E63',
    stroke: '#6FA4CC',
    text: '#D8EBFA',
    shadow: 'none',
    glow: 'none',
    badgeBg: '#112B4A',
    badgeText: '#9FB9D3',
    lift: false,
    hatchPatternKey: 'blue',
  },
  frontier: {
    fill: '#2B364A',
    stroke: '#7FD8FF',
    text: '#EAF4FF',
    shadow: '0 0 8px rgba(127, 216, 255, 0.28)',
    glow: 'none',
    badgeBg: '#102442',
    badgeText: '#7FD8FF',
    lift: false,
    hatchPatternKey: 'cyan',
  },
  error: {
    fill: '#451D24',
    stroke: '#FF6B6B',
    text: '#FFE4E4',
    shadow: '0 0 14px rgba(255, 107, 107, 0.45)',
    glow: '0 0 14px rgba(255, 107, 107, 0.45)',
    badgeBg: '#2E1318',
    badgeText: '#FF8585',
    lift: true,
    hatchPatternKey: 'coral',
  },
};

export function getRolePalette(role: HighlightRole | 'idle' | undefined, isDark: boolean): RolePalette {
  const key = role ?? 'idle';
  return isDark ? DARK_PALETTES[key] : LIGHT_PALETTES[key];
}

export function getLegendItems(isDark: boolean): Array<{ label: string; color: string; border: string }> {
  if (isDark) {
    return [
      { label: 'Active', color: '#7FD8FF', border: '#7FD8FF' },
      { label: 'Compare', color: '#F2B84B', border: '#F2B84B' },
      { label: 'Swap / Write', color: '#FF9466', border: '#FF9466' },
      { label: 'Sorted', color: '#5CE1C6', border: '#5CE1C6' },
      { label: 'Visited', color: '#2D6A9F', border: '#6FA4CC' },
    ];
  }
  return [
    { label: 'Active', color: '#E6A832', border: '#1C2129' },
    { label: 'Compare', color: '#D16A4C', border: '#1C2129' },
    { label: 'Swap / Write', color: '#D9533F', border: '#1C2129' },
    { label: 'Sorted', color: '#5B8A8C', border: '#1C2129' },
    { label: 'Visited', color: '#C9D9C8', border: '#1C2129' },
  ];
}

/** Shared SVG <defs> for Blueprint hatching/glow and Sunday Comic ink shadows */
export const VisualizerSvgDefs: React.FC<{ prefix: string; isDark: boolean }> = ({ prefix, isDark }) => (
  <defs>
    {/* Light comic crisp offset shadow */}
    <filter id={`${prefix}-shadow`} x="-25%" y="-25%" width="160%" height="160%">
      {isDark ? (
        <>
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </>
      ) : (
        <feDropShadow dx="2.5" dy="2.5" stdDeviation="0" floodColor="#1C2129" floodOpacity="1" />
      )}
    </filter>

    <filter id={`${prefix}-cyan-glow`} x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#7FD8FF" floodOpacity="0.65" />
    </filter>

    {/* Blueprint diagonal pencil hatching patterns */}
    <pattern id={`${prefix}-hatch-cyan`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <rect width="7" height="7" fill="#1C4B75" />
      <line x1="0" y1="0" x2="0" y2="7" stroke="#7FD8FF" strokeWidth="1" strokeOpacity="0.28" />
    </pattern>
    <pattern id={`${prefix}-hatch-amber`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <rect width="7" height="7" fill="#3A311B" />
      <line x1="0" y1="0" x2="0" y2="7" stroke="#F2B84B" strokeWidth="1" strokeOpacity="0.28" />
    </pattern>
    <pattern id={`${prefix}-hatch-coral`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <rect width="7" height="7" fill="#402620" />
      <line x1="0" y1="0" x2="0" y2="7" stroke="#FF9466" strokeWidth="1" strokeOpacity="0.3" />
    </pattern>
    <pattern id={`${prefix}-hatch-mint`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <rect width="7" height="7" fill="#133B3B" />
      <line x1="0" y1="0" x2="0" y2="7" stroke="#5CE1C6" strokeWidth="1" strokeOpacity="0.28" />
    </pattern>
    <pattern id={`${prefix}-hatch-blue`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(42)">
      <rect width="7" height="7" fill="#132D4F" />
      <line x1="0" y1="0" x2="0" y2="7" stroke="#7FD8FF" strokeWidth="0.9" strokeOpacity="0.16" />
    </pattern>

    {/* Subtle comic crosshatch shadow */}
    <pattern id={`${prefix}-comic-hatch`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <line x1="0" y1="0" x2="0" y2="6" stroke="#1C2129" strokeWidth="0.8" strokeOpacity="0.14" />
    </pattern>

    {/* Arrows */}
    <marker id={`${prefix}-arrow-idle`} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
      <path d="M0,1 L8.5,4.5 L0,8 Z" fill={isDark ? '#6FA4CC' : '#1C2129'} />
    </marker>
    <marker id={`${prefix}-arrow-active`} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
      <path d="M0,1 L8.5,4.5 L0,8 Z" fill={isDark ? '#7FD8FF' : '#D16A4C'} />
    </marker>
    <marker id={`${prefix}-arrow-done`} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
      <path d="M0,1 L8.5,4.5 L0,8 Z" fill={isDark ? '#5CE1C6' : '#5B8A8C'} />
    </marker>
    <marker id={`${prefix}-arrow-swap`} markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto">
      <path d="M0,1 L8.5,4.5 L0,8 Z" fill={isDark ? '#FF9466' : '#D9533F'} />
    </marker>
  </defs>
);

export function getEdgeStroke(
  edge: { active?: boolean; selected?: boolean },
  isDark: boolean
): { stroke: string; marker: 'active' | 'done' | 'idle' } {
  if (edge.active) {
    return { stroke: isDark ? '#7FD8FF' : '#D16A4C', marker: 'active' };
  }
  if (edge.selected) {
    return { stroke: isDark ? '#5CE1C6' : '#5B8A8C', marker: 'done' };
  }
  return { stroke: isDark ? '#5A87A8' : '#1C2129', marker: 'idle' };
}
