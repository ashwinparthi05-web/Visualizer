import React from 'react';
import { Activity, ArrowLeftRight, Compass, Cpu } from 'lucide-react';
import { AlgorithmMeta, ExecutionFrame } from '../../types/trace';
import { ArrayVisualizer, VisualizerProps } from './ArrayVisualizer';
import { BitMathVisualizer } from './BitMathVisualizer';
import { GeometryVisualizer } from './GeometryVisualizer';
import { GraphVisualizer } from './GraphVisualizer';
import { LinkedListVisualizer } from './LinkedListVisualizer';
import { MatrixVisualizer } from './MatrixVisualizer';
import { StackQueueVisualizer } from './StackQueueVisualizer';
import { StringVisualizer } from './StringVisualizer';
import { TreeHeapVisualizer } from './TreeHeapVisualizer';

interface VisualizerStageProps extends Omit<VisualizerProps, 'frame'> {
  meta: AlgorithmMeta;
  frame: ExecutionFrame;
  totalFrames: number;
  headerRight?: React.ReactNode;
}

const LEGEND_ITEMS = [
  { label: 'Active', color: '#8ecbff' },
  { label: 'Compare', color: '#ffd84d' },
  { label: 'Swap / Write', color: '#ff7a7a' },
  { label: 'Sorted', color: '#8fe3a8' },
  { label: 'Visited', color: '#c3b1ff' },
];

export const VisualizerStage: React.FC<VisualizerStageProps> = ({
  meta,
  frame,
  totalFrames,
  durationMs,
  interactive = false,
  selectedIds = [],
  errorTargetId = null,
  onTargetClick,
  headerRight,
}) => {
  const renderVisualizer = () => {
    const props: VisualizerProps = {
      frame,
      durationMs,
      interactive,
      selectedIds,
      errorTargetId,
      onTargetClick,
    };

    switch (frame.visualType) {
      case 'array': return <ArrayVisualizer {...props} />;
      case 'graph':
      case 'trie': return <GraphVisualizer {...props} />;
      case 'tree':
      case 'heap': return <TreeHeapVisualizer {...props} />;
      case 'matrix': return <MatrixVisualizer {...props} />;
      case 'linked-list': return <LinkedListVisualizer {...props} />;
      case 'stack-queue': return <StackQueueVisualizer {...props} />;
      case 'string': return <StringVisualizer {...props} />;
      case 'geometry': return <GeometryVisualizer {...props} />;
      case 'bit-math': return <BitMathVisualizer {...props} />;
      default: return <ArrayVisualizer {...props} />;
    }
  };

  return (
    <div className="flex-1 min-h-[460px] flex flex-col p-3 sm:p-4 gap-3 overflow-hidden">
      {/* Light Comic Telemetry Strip */}
      <div className="card-flat bg-[#fffdf7] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-[10px] bg-[#ffd84d] border-2 border-[#1f1d2b] flex items-center justify-center shrink-0">
            <Cpu className="w-4 h-4 text-[#1f1d2b]" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              {meta.catalogNumber !== undefined && (
                <span className="pill bg-[#ece6ff] px-2 py-0.5 text-[10px] font-mono font-bold tabular-nums shrink-0">
                  #{String(meta.catalogNumber).padStart(3, '0')}
                </span>
              )}
              <span className="text-base font-bold text-[#1f1d2b] truncate">{meta.name}</span>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#4a4760] tabular-nums">
              <span className="truncate">{meta.category}</span>
              <span>·</span>
              <span className="font-bold text-[#2251c7] shrink-0">
                Step {frame.stepIndex + 1} / {totalFrames}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="pill bg-[#fff4c2] px-2.5 py-1 flex items-center gap-1 text-[11px] font-mono tabular-nums">
            <Compass className="w-3 h-3" /> CMP <b>{frame.metrics.comparisons}</b>
          </div>
          <div className="pill bg-[#ffe0e0] px-2.5 py-1 flex items-center gap-1 text-[11px] font-mono tabular-nums">
            <ArrowLeftRight className="w-3 h-3" /> SWP <b>{frame.metrics.swaps}</b>
          </div>
          <div className="pill bg-[#ddf0ff] px-2.5 py-1 flex items-center gap-1 text-[11px] font-mono tabular-nums">
            <Activity className="w-3 h-3" /> OPS <b>{frame.metrics.operations}</b>
          </div>
          {headerRight}
        </div>
      </div>

      {/* Light Playful Sketchbook Stage for all 9 visualizers */}
      <div className="flex-1 min-h-[290px] rounded-[18px] border-[2.5px] border-[#1f1d2b] shadow-[4px_4px_0_#1f1d2b] stage-dot-grid flex flex-col justify-center relative overflow-hidden">
        {renderVisualizer()}
      </div>

      {/* Light Comic Narration & Legend */}
      <div className="card-flat bg-[#fff4c2] px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
        <p className="font-hand text-xl text-[#1f1d2b] leading-snug">
          💡 {frame.narration}
        </p>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {LEGEND_ITEMS.map((item) => (
            <div key={item.label} className="flex items-center gap-1 text-[10px] font-mono font-bold text-[#1f1d2b]">
              <span
                className="w-2.5 h-2.5 rounded-full border border-[#1f1d2b]"
                style={{ backgroundColor: item.color }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
