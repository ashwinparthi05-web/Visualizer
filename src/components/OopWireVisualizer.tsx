import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import { OopSubType, OopWireEdge, OopWireNode } from '../data/oopTopics';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { playErrorBuzz, playPointerTick, playSuccessFanfare } from '../utils/audio';
import { RichText, stripMarkdown } from './RichText';

interface OopWireVisualizerProps {
  topicTitle: string;
  cacheKey: string;
  subType: OopSubType;
  stepIndex: number;
  onStepChange: (index: number) => void;
}

const DEFAULT_NODE_WIDTH = 200;

const WATCH_PILL_COLORS = [
  '#E5F3FF',
  '#E4FBE9',
  '#FFF4C2',
  '#EFEAFF',
  '#FFE8D6',
  '#FFE1EE',
];

function getNodeHeight(node: OopWireNode): number {
  const fieldRows = Math.max(1, node.fields.length);
  return 40 + fieldRows * 20 + 12;
}

function getNodeRect(node: OopWireNode) {
  const w = node.width ?? DEFAULT_NODE_WIDTH;
  const h = getNodeHeight(node);
  return { x: node.x, y: node.y, w, h, cx: node.x + w / 2, cy: node.y + h / 2 };
}

function computeEdgeGeometry(fromNode: OopWireNode, toNode: OopWireNode) {
  const a = getNodeRect(fromNode);
  const b = getNodeRect(toNode);
  const dx = b.cx - a.cx;
  const dy = b.cy - a.cy;

  let sx = a.cx;
  let sy = a.cy;
  let ex = b.cx;
  let ey = b.cy;
  let cx = (sx + ex) / 2;
  let cy = (sy + ey) / 2;

  if (Math.abs(dx) >= Math.abs(dy)) {
    if (dx >= 0) {
      sx = a.x + a.w;
      ex = b.x;
    } else {
      sx = a.x;
      ex = b.x + b.w;
    }
    cx = (sx + ex) / 2;
    cy = (sy + ey) / 2 - (Math.abs(dy) < 18 ? 22 : 0);
  } else {
    if (dy >= 0) {
      sy = a.y + a.h;
      ey = b.y;
    } else {
      sy = a.y;
      ey = b.y + b.h;
    }
    cx = (sx + ex) / 2 + (Math.abs(dx) < 18 ? 20 : 0);
    cy = (sy + ey) / 2;
  }

  const d = `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;
  const midX = 0.25 * sx + 0.5 * cx + 0.25 * ex;
  const midY = 0.25 * sy + 0.5 * cy + 0.25 * ey;
  return { d, midX, midY };
}

function edgeVisualProps(edge: OopWireEdge, isDark: boolean) {
  if (edge.style === 'blocked') {
    return { stroke: isDark ? '#ff7b7b' : '#dc2626', dash: '6 5', width: 2.8, marker: 'url(#oop-arrow-blocked)', animated: false };
  }
  if (edge.style === 'inherits' || edge.style === 'implements') {
    return {
      stroke: edge.active ? (isDark ? '#7fd8ff' : '#2251c7') : (isDark ? '#9fb9d3' : '#4a4760'),
      dash: edge.style === 'implements' ? '6 4' : undefined,
      width: edge.active ? 2.8 : 2.2,
      marker: edge.active ? 'url(#oop-arrow-hollow-active)' : 'url(#oop-arrow-hollow)',
      animated: false,
    };
  }
  if (edge.active) {
    return { stroke: isDark ? '#5ce1c6' : '#0f8a5f', dash: undefined, width: 3, marker: 'url(#oop-arrow-active)', animated: true };
  }
  return {
    stroke: isDark ? '#7fa8c9' : '#1E1B24',
    dash: edge.style === 'dashed' ? '5 4' : undefined,
    width: 2.1,
    marker: 'url(#oop-arrow-ink)',
    animated: false,
  };
}

const KIND_LABELS: Record<OopWireNode['kind'], string> = {
  class: 'CLASS',
  object: 'OBJ',
  interface: 'IFACE',
  stack: 'STACK',
  heap: 'HEAP',
  method: 'CALL',
  shield: 'GUARD',
  pattern: 'PAT',
};

export const OopWireVisualizer: React.FC<OopWireVisualizerProps> = ({
  topicTitle,
  cacheKey,
  subType,
  stepIndex,
  onStepChange,
}) => {
  const { isDark } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const hasMountedRef = useRef(false);
  const prevCacheKeyRef = useRef(cacheKey);

  const totalSteps = subType.steps.length;
  const safeIdx = Math.min(Math.max(0, stepIndex), Math.max(0, totalSteps - 1));
  const step = subType.steps[safeIdx];

  useEffect(() => {
    setIsPlaying(false);
    setSelectedNodeId(null);
    prevCacheKeyRef.current = cacheKey;
  }, [cacheKey]);

  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }
    if (prevCacheKeyRef.current !== cacheKey) return;
    if (!step) return;
    if (step.soundHint === 'blocked') {
      playErrorBuzz();
    } else if (step.soundHint === 'success' || safeIdx === totalSteps - 1) {
      playSuccessFanfare();
    } else {
      playPointerTick();
    }
  }, [safeIdx, step, totalSteps, cacheKey]);

  useEffect(() => {
    if (!isPlaying || totalSteps <= 1) return;
    if (safeIdx >= totalSteps - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      onStepChange(safeIdx + 1);
    }, 1650);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeIdx, totalSteps, onStepChange]);

  const nodeMap = useMemo(() => {
    const map = new Map<string, OopWireNode>();
    for (const n of step?.nodes ?? []) map.set(n.id, n);
    return map;
  }, [step]);

  const selectedNode = selectedNodeId ? nodeMap.get(selectedNodeId) ?? null : null;

  if (!step) return null;

  const handleTogglePlay = () => {
    if (totalSteps <= 1) return;
    if (safeIdx >= totalSteps - 1) {
      onStepChange(0);
      setIsPlaying(true);
    } else {
      setIsPlaying((prev) => !prev);
    }
  };

  const action = subType.interactiveAction;
  const isActionTriggered = action ? safeIdx >= action.targetStepIndex : false;

  const calloutBg =
    step.soundHint === 'blocked'
      ? 'bg-[#FFE4E6]'
      : step.soundHint === 'success'
      ? 'bg-[#E4FBE9]'
      : 'bg-[#FFFDF7]';

  const cornerAnnotation =
    step.soundHint === 'blocked'
      ? 'guard / destroyed!'
      : step.soundHint === 'success'
      ? 'step complete ✓'
      : 'memory snapshot →';

  return (
    <div className="rounded-[20px] border-2 border-[#1E1B24] shadow-[4px_4px_0_#1E1B24] bg-white overflow-hidden flex flex-col h-full">
      {/* 1. Top Header Strip */}
      <div className="px-4 py-2.5 border-b-2 border-[#1E1B24] bg-[#FFF8CC] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 min-w-0">
          <span className="pill bg-white px-2.5 py-0.5 text-[11px] font-mono font-bold text-[#1E1B24] shrink-0 tabular-nums">
            Step {safeIdx + 1} of {totalSteps}
          </span>
          <h3 className="text-sm sm:text-[15px] font-bold text-[#1E1B24] leading-snug">
            <RichText text={step.stepTitle} />
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0 flex-wrap">
          {action && (
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                onStepChange(
                  isActionTriggered
                    ? Math.min(totalSteps - 1, Math.max(0, action.resetStepIndex))
                    : Math.min(totalSteps - 1, Math.max(0, action.targetStepIndex))
                );
              }}
              className={`btn btn-sm font-bold ${
                isActionTriggered ? 'bg-[#C5E4FF]' : 'bg-[#FFD1D6]'
              }`}
            >
              {isActionTriggered ? action.resetLabel : action.triggerLabel}
            </button>
          )}
          <span className="hidden sm:inline-block text-[10.5px] font-mono text-[#4a4760] bg-white/80 border border-[#1E1B24]/25 rounded-full px-2 py-0.5 shrink-0">
            Click any box
          </span>
        </div>
      </div>

      {/* 2. Step Explanation Callout + Color-Coded WATCH Pills */}
      <div className={`px-4 py-3 border-b-2 border-[#1E1B24] flex flex-col gap-2.5 ${calloutBg}`}>
        <p className="text-[13px] sm:text-sm leading-relaxed text-[#1E1B24]">
          <span className="mr-1.5" aria-hidden="true">
            {step.soundHint === 'blocked' ? '🛑' : step.soundHint === 'success' ? '✅' : '💡'}
          </span>
          <RichText text={step.narration} />
        </p>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4a4760] mr-0.5">
            WATCH:
          </span>
          {Object.entries(step.memoryWatch).map(([k, v], i) => (
            <span
              key={k}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border-[1.5px] border-[#1E1B24] shadow-[1.5px_1.5px_0_#1E1B24] text-[11px] font-mono tabular-nums"
              style={{ backgroundColor: themeSurface(WATCH_PILL_COLORS[i % WATCH_PILL_COLORS.length], isDark) }}
            >
              <span className="text-[#4a4760] font-semibold">{k}:</span>
              <span className="text-[#1E1B24] font-bold">{v}</span>
            </span>
          ))}
        </div>
      </div>

      {/* 3. Cartoonish Diagram Canvas */}
      <div className="oop-graph-paper relative flex-1 p-3 sm:p-4 flex flex-col justify-center min-h-[270px]">
        <svg
          viewBox="0 0 760 360"
          className="w-full h-auto block select-none"
          role="img"
          aria-label={`${stripMarkdown(topicTitle)} - ${stripMarkdown(subType.title)} step ${safeIdx + 1}: ${stripMarkdown(step.stepTitle)}`}
        >
          <defs>
            <marker id="oop-arrow-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#7fa8c9' : '#1E1B24'} />
            </marker>
            <marker id="oop-arrow-active" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#5ce1c6' : '#0f8a5f'} />
            </marker>
            <marker id="oop-arrow-blocked" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#ff7b7b' : '#dc2626'} />
            </marker>
            <marker id="oop-arrow-hollow" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
              <path d="M 1 1 L 11 6 L 1 11 z" fill={isDark ? '#0b172a' : '#FFFFFF'} stroke={isDark ? '#9fb9d3' : '#4a4760'} strokeWidth="1.8" />
            </marker>
            <marker id="oop-arrow-hollow-active" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
              <path d="M 1 1 L 11 6 L 1 11 z" fill={isDark ? '#0b172a' : '#FFFFFF'} stroke={isDark ? '#7fd8ff' : '#2251c7'} strokeWidth="1.8" />
            </marker>
          </defs>

          {/* Subtle Handwritten Margin Note */}
          <g transform="translate(14, 24) rotate(-2)" opacity={isDark ? 0.92 : 0.82}>
            <text
              x={0}
              y={0}
              fontSize="16"
              fontWeight="700"
              fontFamily="'Patrick Hand', 'Caveat', cursive"
              fill={
                step.soundHint === 'blocked'
                  ? isDark ? '#ff9494' : '#b91c1c'
                  : step.soundHint === 'success'
                  ? isDark ? '#5ce1c6' : '#0f8a5f'
                  : isDark ? '#7fd8ff' : '#6d28d9'
              }
            >
              {cornerAnnotation}
            </text>
          </g>

          {/* Execution Wires / Edges */}
          {step.edges.map((edge, idx) => {
            const fromNode = nodeMap.get(edge.from);
            const toNode = nodeMap.get(edge.to);
            if (!fromNode || !toNode) return null;
            const geom = computeEdgeGeometry(fromNode, toNode);
            const style = edgeVisualProps(edge, isDark);
            const badgeText = edge.style === 'blocked' ? `✕ ${edge.label || 'BLOCKED'}` : edge.label;
            const cleanBadge = badgeText ? stripMarkdown(badgeText) : undefined;
            const badgeWidth = cleanBadge ? Math.max(54, cleanBadge.length * 6.6 + 16) : 0;

            return (
              <g key={`${edge.from}-${edge.to}-${idx}`}>
                <path
                  d={geom.d}
                  fill="none"
                  stroke={style.stroke}
                  strokeWidth={style.width}
                  strokeDasharray={style.dash}
                  strokeLinecap="round"
                  markerEnd={style.marker}
                  className={style.animated ? 'cat-anim-dash' : undefined}
                />
                {cleanBadge && (
                  <g transform={`translate(${geom.midX}, ${geom.midY})`}>
                    <rect
                      x={-badgeWidth / 2}
                      y={-11}
                      width={badgeWidth}
                      height={21}
                      rx={10}
                      fill={
                        edge.style === 'blocked'
                          ? isDark ? '#3a1820' : '#FFE0E0'
                          : edge.active
                          ? isDark ? '#0f3330' : '#E4FBE9'
                          : isDark ? '#0e1f38' : '#FFFFFF'
                      }
                      stroke={
                        edge.style === 'blocked'
                          ? isDark ? '#ff7b7b' : '#dc2626'
                          : edge.active && isDark
                          ? '#5ce1c6'
                          : isDark ? '#5a87a8' : '#1E1B24'
                      }
                      strokeWidth="1.6"
                    />
                    <text
                      x={0}
                      y={3.5}
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                      fill={
                        edge.style === 'blocked'
                          ? isDark ? '#ff9494' : '#b91c1c'
                          : edge.active
                          ? isDark ? '#5ce1c6' : '#0f8a5f'
                          : isDark ? '#eaf4ff' : '#1E1B24'
                      }
                    >
                      {cleanBadge}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Cartoon Wire Nodes */}
          {step.nodes.map((node) => {
            const rect = getNodeRect(node);
            const isSelected = selectedNodeId === node.id;
            const badgeText = stripMarkdown(node.badge ?? KIND_LABELS[node.kind]);
            const badgeW = Math.min(82, Math.max(42, badgeText.length * 6 + 12));
            const safeNodeTitle = stripMarkdown(node.title);

            return (
              <g
                key={node.id}
                onClick={() => setSelectedNodeId((prev) => (prev === node.id ? null : node.id))}
                className="cursor-pointer transition-transform duration-150"
              >
                {/* Active / Blocked Highlight Ring */}
                {(node.active || node.blocked || isSelected) && (
                  <rect
                    x={rect.x - 5}
                    y={rect.y - 5}
                    width={rect.w + 10}
                    height={rect.h + 10}
                    rx={18}
                    fill="none"
                    stroke={
                      node.blocked
                        ? isDark ? '#ff7b7b' : '#dc2626'
                        : isSelected
                        ? isDark ? '#7fd8ff' : '#6d28d9'
                        : isDark ? '#5ce1c6' : '#0f8a5f'
                    }
                    strokeWidth="2.5"
                    strokeDasharray={node.active && !node.blocked ? '7 4' : undefined}
                    opacity={0.9}
                  />
                )}

                {/* Hard Cartoon Offset Shadow */}
                <rect
                  x={rect.x + 4}
                  y={rect.y + 4}
                  width={rect.w}
                  height={rect.h}
                  rx={14}
                  fill={isDark ? '#040a14' : '#1E1B24'}
                  opacity={isDark ? 0.65 : 1}
                />

                {/* Main White Card Body */}
                <rect
                  x={rect.x}
                  y={rect.y}
                  width={rect.w}
                  height={rect.h}
                  rx={14}
                  fill={isDark ? '#102442' : '#FFFFFF'}
                  stroke={
                    node.blocked
                      ? isDark ? '#ff7b7b' : '#dc2626'
                      : isDark ? '#5a87a8' : '#1E1B24'
                  }
                  strokeWidth="2.4"
                />

                {/* Pastel Header Band */}
                <clipPath id={`clip-${cacheKey}-${safeIdx}-${node.id}`}>
                  <rect x={rect.x + 1} y={rect.y + 1} width={rect.w - 2} height={34} rx={13} />
                </clipPath>
                <g clipPath={`url(#clip-${cacheKey}-${safeIdx}-${node.id})`}>
                  <rect
                    x={rect.x}
                    y={rect.y}
                    width={rect.w}
                    height={34}
                    fill={isDark ? themeSurface(node.color, true) : node.color}
                  />
                </g>
                <line
                  x1={rect.x}
                  y1={rect.y + 34}
                  x2={rect.x + rect.w}
                  y2={rect.y + 34}
                  stroke={isDark ? '#5a87a8' : '#1E1B24'}
                  strokeWidth="2"
                />

                {/* Header Title */}
                <text
                  x={rect.x + 10}
                  y={rect.y + 22}
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="Fredoka, system-ui, sans-serif"
                  fill={isDark ? '#eaf4ff' : '#1E1B24'}
                >
                  {safeNodeTitle.length > 18 ? `${safeNodeTitle.slice(0, 17)}…` : safeNodeTitle}
                </text>

                {/* Tiny Role Pill */}
                <rect
                  x={rect.x + rect.w - badgeW - 6}
                  y={rect.y + 8}
                  width={badgeW}
                  height={17}
                  rx={8}
                  fill={isDark ? '#0b172a' : '#FFFFFF'}
                  stroke={isDark ? '#5a87a8' : '#1E1B24'}
                  strokeWidth="1.4"
                />
                <text
                  x={rect.x + rect.w - badgeW / 2 - 6}
                  y={rect.y + 20}
                  textAnchor="middle"
                  fontSize="8.2"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isDark ? '#7fd8ff' : '#1E1B24'}
                >
                  {badgeText.length > 10 ? badgeText.slice(0, 10) : badgeText}
                </text>

                {/* Fields / Lines */}
                {node.fields.map((field, fIdx) => {
                  const cleanField = stripMarkdown(field);
                  return (
                    <text
                      key={fIdx}
                      x={rect.x + 12}
                      y={rect.y + 54 + fIdx * 20}
                      fontSize="11.2"
                      fontWeight="500"
                      fontFamily="JetBrains Mono, monospace"
                      fill={
                        cleanField.includes('❌')
                          ? isDark ? '#ff9494' : '#b91c1c'
                          : cleanField.includes('✓') || cleanField.includes('✅')
                          ? isDark ? '#5ce1c6' : '#0f8a5f'
                          : isDark ? '#d8ebfa' : '#312e42'
                      }
                    >
                      {cleanField.length > 26 ? `${cleanField.slice(0, 25)}…` : cleanField}
                    </text>
                  );
                })}
              </g>
            );
          })}
        </svg>

        {/* Optional Node Inspector Popover */}
        {selectedNode && (
          <div className="mt-2.5 px-3.5 py-2.5 rounded-[14px] border-2 border-[#1E1B24] shadow-[2px_2px_0_#1E1B24] bg-white flex items-start justify-between gap-3 text-xs animate-fade-in">
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="px-2 py-0.5 rounded-full border border-[#1E1B24] font-mono font-bold text-[10px] text-[#1E1B24]"
                  style={{ backgroundColor: isDark ? themeSurface(selectedNode.color, true) : selectedNode.color }}
                >
                  {stripMarkdown(selectedNode.badge ?? KIND_LABELS[selectedNode.kind])}
                </span>
                <span className="font-bold text-[#1E1B24]"><RichText text={selectedNode.title} /></span>
              </div>
              <div className="font-mono text-[11px] text-[#4a4760] flex flex-wrap gap-x-3 gap-y-0.5">
                {selectedNode.fields.map((f, i) => (
                  <span key={i}>• <RichText text={f} /></span>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedNodeId(null)}
              className="text-[11px] font-mono font-bold text-[#6d28d9] hover:underline shrink-0"
            >
              Close
            </button>
          </div>
        )}
      </div>

      {/* 4. Compact Docked Playback Bar */}
      <div className="border-t-2 border-[#1E1B24] bg-[#FDFCF9] px-3.5 py-2.5 flex items-center justify-between gap-2.5 flex-wrap">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              onStepChange(0);
            }}
            className="btn btn-sm bg-white"
            aria-label="Reset visualizer"
            title="Reset to Step 1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              onStepChange(Math.max(0, safeIdx - 1));
            }}
            disabled={safeIdx === 0}
            className="btn btn-sm bg-white"
            aria-label="Previous step"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            type="button"
            onClick={handleTogglePlay}
            className={`btn btn-sm ${isPlaying ? 'bg-[#FFD8BE]' : 'bg-[#FFE047]'}`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : safeIdx >= totalSteps - 1 ? 'Replay' : 'Play'}
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              onStepChange(Math.min(totalSteps - 1, safeIdx + 1));
            }}
            disabled={safeIdx >= totalSteps - 1}
            className="btn btn-sm bg-white"
            aria-label="Next step"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Numbered Step Pills + Step X of Y */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1">
            {subType.steps.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  onStepChange(idx);
                }}
                title={stripMarkdown(s.stepTitle)}
                className={`w-6 h-6 rounded-full border-[1.8px] border-[#1E1B24] font-mono text-[11px] font-bold transition-transform tabular-nums ${
                  idx === safeIdx
                    ? 'bg-[#FFE047] shadow-[1.5px_1.5px_0_#1E1B24] -translate-y-0.5'
                    : idx < safeIdx
                    ? 'bg-[#C3F5D5]'
                    : 'bg-white hover:bg-[#EFEAFF]'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-mono font-bold text-[#4a4760] tabular-nums whitespace-nowrap">
            Step {safeIdx + 1} of {totalSteps}
          </span>
        </div>
      </div>
    </div>
  );
};
