import React from 'react';
import { Activity, ArrowLeftRight, Compass, Cpu } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { AlgorithmMeta, ExecutionFrame } from '../../types/trace';
import {
  BlueprintCompassSketch,
  BlueprintCrosshair,
  BlueprintTapeCorners,
  ComicCornerHatch,
  ThemeCalloutBubble,
} from '../ThemeDecorations';
import { ArrayVisualizer, VisualizerProps } from './ArrayVisualizer';
import { BitMathVisualizer } from './BitMathVisualizer';
import { GeometryVisualizer } from './GeometryVisualizer';
import { GraphVisualizer } from './GraphVisualizer';
import { LinkedListVisualizer } from './LinkedListVisualizer';
import { MatrixVisualizer } from './MatrixVisualizer';
import { StackQueueVisualizer } from './StackQueueVisualizer';
import { StringVisualizer } from './StringVisualizer';
import { TreeHeapVisualizer } from './TreeHeapVisualizer';
import { getLegendItems } from './visualizerTheme';

interface VisualizerStageProps extends Omit<VisualizerProps, 'frame'> {
  meta: AlgorithmMeta;
  frame: ExecutionFrame;
  totalFrames: number;
  headerRight?: React.ReactNode;
}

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
  const { isDark } = useTheme();
  const legendItems = getLegendItems(isDark);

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
      case 'array':
        return <ArrayVisualizer {...props} />;
      case 'graph':
      case 'trie':
        return <GraphVisualizer {...props} />;
      case 'tree':
      case 'heap':
        return <TreeHeapVisualizer {...props} />;
      case 'matrix':
        return <MatrixVisualizer {...props} />;
      case 'linked-list':
        return <LinkedListVisualizer {...props} />;
      case 'stack-queue':
        return <StackQueueVisualizer {...props} />;
      case 'string':
        return <StringVisualizer {...props} />;
      case 'geometry':
        return <GeometryVisualizer {...props} />;
      case 'bit-math':
        return <BitMathVisualizer {...props} />;
      default:
        return <ArrayVisualizer {...props} />;
    }
  };

  return (
    <div className="flex-1 min-h-[440px] flex flex-col p-3 sm:p-4 gap-3 overflow-hidden">
      {/* Telemetry Strip */}
      <div
        className={`px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0 ${
          isDark
            ? 'rounded-[6px] bg-[#0E1F38]/90 border border-[#5A87A8] shadow-[0_4px_18px_rgba(3,10,22,0.45)]'
            : 'rounded-[12px_14px_13px_11px] bg-[#FFFDF8] border-2 border-[#1C2129] shadow-[2.5px_2.5px_0_#1C2129]'
        }`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`w-9 h-9 flex items-center justify-center shrink-0 ${
              isDark
                ? 'rounded-[5px] bg-[#133154] border border-[#7FD8FF] text-[#7FD8FF]'
                : 'rounded-[9px] bg-[#E6A832] border-2 border-[#1C2129] text-[#1C2129]'
            }`}
          >
            <Cpu className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              {meta.catalogNumber !== undefined && (
                <span
                  className={`px-2 py-0.5 text-[10px] font-mono font-bold tabular-nums shrink-0 ${
                    isDark
                      ? 'rounded-[3px] bg-[#132A4A] border border-[#7FD8FF]/70 text-[#7FD8FF]'
                      : 'rounded-full bg-[#EFE8D9] border-[1.5px] border-[#1C2129] text-[#1C2129]'
                  }`}
                >
                  #{String(meta.catalogNumber).padStart(3, '0')}
                </span>
              )}
              <span
                className={`text-base font-bold truncate ${
                  isDark ? 'text-[#EAF4FF] font-hand tracking-wide' : 'text-[#1C2129]'
                }`}
              >
                {meta.name}
              </span>
            </div>
            <div
              className={`flex items-center gap-2 text-[11px] font-mono tabular-nums ${
                isDark ? 'text-[#9FB9D3]' : 'text-[#434A54]'
              }`}
            >
              <span className="truncate">{meta.category}</span>
              <span>·</span>
              <span className={`font-bold shrink-0 ${isDark ? 'text-[#7FD8FF]' : 'text-[#5B8A8C]'}`}>
                Step {frame.stepIndex + 1} / {totalFrames}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div
            className={`px-2.5 py-1 flex items-center gap-1 text-[11px] font-mono tabular-nums ${
              isDark
                ? 'rounded-[4px] bg-[#132A4A] border border-[#5A87A8] text-[#EAF4FF]'
                : 'rounded-[7px] bg-[#F7E5BC] border-[1.75px] border-[#1C2129] text-[#1C2129]'
            }`}
          >
            <Compass className="w-3 h-3" /> CMP <b>{frame.metrics.comparisons}</b>
          </div>
          <div
            className={`px-2.5 py-1 flex items-center gap-1 text-[11px] font-mono tabular-nums ${
              isDark
                ? 'rounded-[4px] bg-[#132A4A] border border-[#5A87A8] text-[#F2B84B]'
                : 'rounded-[7px] bg-[#F2D2C6] border-[1.75px] border-[#1C2129] text-[#1C2129]'
            }`}
          >
            <ArrowLeftRight className="w-3 h-3" /> SWP <b>{frame.metrics.swaps}</b>
          </div>
          <div
            className={`px-2.5 py-1 flex items-center gap-1 text-[11px] font-mono tabular-nums ${
              isDark
                ? 'rounded-[4px] bg-[#132A4A] border border-[#5A87A8] text-[#5CE1C6]'
                : 'rounded-[7px] bg-[#D3E3E3] border-[1.75px] border-[#1C2129] text-[#1C2129]'
            }`}
          >
            <Activity className="w-3 h-3" /> OPS <b>{frame.metrics.operations}</b>
          </div>
          {headerRight}
        </div>
      </div>

      {/* Main Drafting / Comic Stage */}
      <div
        className={`flex-1 min-h-[290px] stage-dot-grid flex flex-col justify-center relative overflow-hidden ${
          isDark
            ? 'rounded-[6px] border-[1.5px] border-[#5A87A8] shadow-[0_0_0_1px_rgba(127,216,255,0.1)_inset,0_10px_28px_rgba(3,10,22,0.55)]'
            : 'rounded-[14px_16px_15px_13px] border-2 border-[#1C2129] shadow-[3.5px_3.5px_0_#1C2129]'
        }`}
      >
        <BlueprintTapeCorners />
        <BlueprintCrosshair className="top-3 right-3 z-10" size={32} />
        <BlueprintCompassSketch className="bottom-3 left-3 z-10" />
        <ComicCornerHatch />
        <div className="relative z-[5] w-full h-full flex flex-col justify-center">
          {renderVisualizer()}
        </div>
      </div>

      {/* Integrated Narration Callout & Semantic Legend */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shrink-0">
        <ThemeCalloutBubble text={frame.narration} className="flex-1 min-w-0" />
        <div
          className={`flex flex-wrap items-center gap-2.5 px-3 py-2 shrink-0 ${
            isDark
              ? 'rounded-[5px] bg-[#0E1F38]/85 border border-[#5A87A8]/70'
              : 'rounded-[10px] bg-[#FFFDF8] border-[1.75px] border-[#1C2129] shadow-[2px_2px_0_#1C2129]'
          }`}
        >
          {legendItems.map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-1.5 text-[10.5px] font-mono font-semibold ${
                isDark ? 'text-[#9FB9D3]' : 'text-[#1C2129]'
              }`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{
                  backgroundColor: isDark ? `${item.color}44` : item.color,
                  border: `1.5px solid ${item.border}`,
                  boxShadow: isDark ? `0 0 6px ${item.color}66` : 'none',
                }}
              />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
