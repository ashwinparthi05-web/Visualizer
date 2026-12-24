import React, { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  SkipBack,
  SkipForward,
  SlidersHorizontal,
  StepBack,
  StepForward,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { GRAPH_PRESETS, KNAPSACK_PRESETS } from '../engines/registry';
import {
  AlgorithmEngine,
  AlgorithmInputValues,
  GraphPresetKey,
  KnapsackPresetKey,
} from '../types/trace';

interface StudioControlsProps {
  engine: AlgorithmEngine;
  input: AlgorithmInputValues;
  onApplyInput: (next: AlgorithmInputValues) => void;
  stepIndex: number;
  totalFrames: number;
  isPlaying: boolean;
  speed: number;
  onPlayPause: () => void;
  onStepBack: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onJumpEnd: () => void;
  onScrub: (idx: number) => void;
  onSpeedChange: (speed: number) => void;
}

const SPEED_OPTIONS = [0.25, 0.5, 1, 1.5, 2, 4];

function parseArrayString(raw: string): number[] | null {
  const parts = raw
    .split(/[,\s]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length < 3) return null;
  const nums = parts.map((p) => Number(p));
  if (nums.some((n) => !Number.isFinite(n))) return null;
  return nums.slice(0, 12).map((n) => Math.max(-99, Math.min(99, Math.round(n))));
}

function randomArray(len: number, sorted = false): number[] {
  const vals: number[] = [];
  while (vals.length < len) {
    const candidate = 6 + Math.floor(Math.random() * 88);
    if (!vals.includes(candidate)) vals.push(candidate);
  }
  return sorted ? vals.sort((a, b) => a - b) : vals;
}

export const StudioControls: React.FC<StudioControlsProps> = ({
  engine,
  input,
  onApplyInput,
  stepIndex,
  totalFrames,
  isPlaying,
  speed,
  onPlayPause,
  onStepBack,
  onStepForward,
  onReset,
  onJumpEnd,
  onScrub,
  onSpeedChange,
}) => {
  const { isDark } = useTheme();
  const [arrayText, setArrayText] = useState((input.array ?? []).join(', '));
  const [targetText, setTargetText] = useState(String(input.target ?? 68));
  const [strAText, setStrAText] = useState(input.strA ?? 'ABCBD');
  const [strBText, setStrBText] = useState(input.strB ?? 'BDCAB');
  const [bracketsText, setBracketsText] = useState(input.brackets ?? '{[()]}');
  const [textVal, setTextVal] = useState(input.text ?? 'ABABCABAB');
  const [patternVal, setPatternVal] = useState(input.pattern ?? 'ABAB');
  const [numAText, setNumAText] = useState(String(input.numA ?? 48));
  const [numBText, setNumBText] = useState(String(input.numB ?? 18));

  useEffect(() => {
    setArrayText((input.array ?? []).join(', '));
    setTargetText(String(input.target ?? 68));
    setStrAText(input.strA ?? 'ABCBD');
    setStrBText(input.strB ?? 'BDCAB');
    setBracketsText(input.brackets ?? '{[()]}');
    setTextVal(input.text ?? 'ABABCABAB');
    setPatternVal(input.pattern ?? 'ABAB');
    setNumAText(String(input.numA ?? 48));
    setNumBText(String(input.numB ?? 18));
  }, [engine.meta.id, input]);

  const kind = engine.inputKind;

  const renderInputEditor = () => {
    if (kind === 'array' || kind === 'tree' || kind === 'heap' || kind === 'linked-list') {
      const handleApply = () => {
        const parsed = parseArrayString(arrayText);
        if (parsed) onApplyInput({ ...input, array: parsed });
      };
      const handleRandom = () => {
        const len = kind === 'linked-list' ? 5 : kind === 'tree' || kind === 'heap' ? 6 : 7;
        onApplyInput({ ...input, array: randomArray(len) });
      };

      return (
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#1f1d2b]" />
            <span>Input</span>
          </div>
          <input
            type="text"
            value={arrayText}
            onChange={(e) => setArrayText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApply()}
            aria-label="Comma separated numbers"
            className="w-48 sm:w-64 px-2.5 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] focus:border-[#7DD3C0]/60 focus:outline-none text-xs font-mono text-[#1f1d2b] tabular-nums"
          />
          <button
            type="button"
            onClick={handleApply}
            className="px-2.5 py-1.5 rounded-lg bg-[#8fe3a8] hover:bg-[#7DD3C0]/25 border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-semibold transition-colors"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={handleRandom}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#fff4c2] border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Random
          </button>
          {kind === 'array' && (
            <>
              <button
                type="button"
                onClick={() => onApplyInput({ ...input, array: [75, 62, 48, 35, 22, 14, 7] })}
                className="px-2 py-1.5 rounded-lg bg-white hover:bg-[#fff4c2] border-2 border-[#1f1d2b] text-[11px] font-mono text-[#4a4760] transition-colors"
              >
                Reversed
              </button>
              <button
                type="button"
                onClick={() => onApplyInput({ ...input, array: [10, 18, 25, 31, 44, 39, 55] })}
                className="px-2 py-1.5 rounded-lg bg-white hover:bg-[#fff4c2] border-2 border-[#1f1d2b] text-[11px] font-mono text-[#4a4760] transition-colors"
              >
                Nearly Sorted
              </button>
            </>
          )}
          {kind === 'tree' && (
            <button
              type="button"
              onClick={() => onApplyInput({ ...input, array: [40, 20, 60, 10, 30, 50, 70] })}
              className="px-2 py-1.5 rounded-lg bg-white hover:bg-[#fff4c2] border-2 border-[#1f1d2b] text-[11px] font-mono text-[#4a4760] transition-colors"
            >
              Balanced
            </button>
          )}
        </div>
      );
    }

    if (kind === 'array-target') {
      const handleApply = () => {
        const parsed = parseArrayString(arrayText);
        const target = Number(targetText);
        onApplyInput({
          array: parsed ?? input.array,
          target: Number.isFinite(target) ? Math.round(target) : 68,
        });
      };
      const handleRandom = () => {
        const nextArr = randomArray(10, false);
        const nextTarget = nextArr[Math.floor(Math.random() * nextArr.length)];
        onApplyInput({ array: nextArr, target: nextTarget });
      };

      return (
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="text"
            value={arrayText}
            onChange={(e) => setArrayText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleApply()}
            aria-label="Sorted array"
            className="w-48 sm:w-64 px-2.5 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] focus:border-[#7DD3C0]/60 focus:outline-none text-xs font-mono text-[#1f1d2b] tabular-nums"
          />
          <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            Target
            <input
              type="number"
              value={targetText}
              onChange={(e) => setTargetText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApply()}
              className="w-16 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] focus:border-[#7DD3C0]/60 focus:outline-none text-xs font-mono text-[#1f1d2b] tabular-nums"
            />
          </label>
          <button
            type="button"
            onClick={handleApply}
            className="px-2.5 py-1.5 rounded-lg bg-[#8fe3a8] hover:bg-[#7DD3C0]/25 border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-semibold transition-colors"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={handleRandom}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-[#fff4c2] border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Random
          </button>
        </div>
      );
    }

    if (kind === 'graph') {
      const presetKey: GraphPresetKey = input.graphPreset ?? 'classic';
      const nodes = GRAPH_PRESETS[presetKey].nodes;
      const hasTarget = engine.defaultInput.targetNode !== undefined;
      const currentStart = nodes.some((n) => n.id === input.startNode) ? input.startNode! : nodes[0].id;
      const currentTarget =
        input.targetNode === 'ALL'
          ? 'ALL'
          : nodes.some((n) => n.id === input.targetNode)
          ? input.targetNode!
          : nodes[nodes.length - 1].id;

      return (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-[#4a4760]">Topology</span>
          {(Object.keys(GRAPH_PRESETS) as GraphPresetKey[]).map((key) => {
            const pNodes = GRAPH_PRESETS[key].nodes;
            return (
              <button
                key={key}
                type="button"
                onClick={() =>
                  onApplyInput({
                    graphPreset: key,
                    startNode: pNodes[0].id,
                    ...(hasTarget ? { targetNode: pNodes[pNodes.length - 1].id } : {}),
                  })
                }
                className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                  presetKey === key
                    ? 'bg-[#8fe3a8] border-[#1f1d2b] text-[#1f1d2b]'
                    : 'bg-white border-[#1f1d2b] text-[#4a4760] hover:bg-[#fff4c2]'
                }`}
              >
                {GRAPH_PRESETS[key].label}
              </button>
            );
          })}
          <span className="text-[11px] font-mono text-[#4a4760] ml-1">Start</span>
          <select
            value={currentStart}
            onChange={(e) => {
              const nextStart = e.target.value;
              let nextTarget = currentTarget;
              if (hasTarget && nextTarget !== 'ALL' && nextTarget === nextStart) {
                nextTarget = nodes[nodes.length - 1].id !== nextStart ? nodes[nodes.length - 1].id : nodes[0].id;
              }
              onApplyInput({
                ...input,
                startNode: nextStart,
                ...(hasTarget ? { targetNode: nextTarget } : {}),
              });
            }}
            aria-label="Start node"
            className="px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] focus:border-[#7DD3C0]/60 focus:outline-none"
          >
            {nodes.map((n) => (
              <option key={n.id} value={n.id}>
                {n.id}
              </option>
            ))}
          </select>
          {hasTarget && (
            <>
              <span className="text-[11px] font-mono text-[#4a4760] ml-1">Target</span>
              <select
                value={currentTarget}
                onChange={(e) => onApplyInput({ ...input, targetNode: e.target.value })}
                aria-label="Target node"
                className="px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] focus:border-[#7DD3C0]/60 focus:outline-none"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.id}
                  </option>
                ))}
                <option value="ALL">All (SPT)</option>
              </select>
            </>
          )}
        </div>
      );
    }

    if (kind === 'dp-lcs') {
      const handleApply = () => {
        onApplyInput({
          strA: strAText.toUpperCase().replace(/[^A-Z0-9*?]/g, '').slice(0, 6) || 'ABCBD',
          strB: strBText.toUpperCase().replace(/[^A-Z0-9*?]/g, '').slice(0, 6) || 'BDCAB',
        });
      };
      return (
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            String A
            <input
              type="text"
              maxLength={6}
              value={strAText}
              onChange={(e) => setStrAText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApply()}
              className="w-24 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] uppercase focus:border-[#7DD3C0]/60 focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            String B
            <input
              type="text"
              maxLength={6}
              value={strBText}
              onChange={(e) => setStrBText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApply()}
              className="w-24 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] uppercase focus:border-[#7DD3C0]/60 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={handleApply}
            className="px-2.5 py-1.5 rounded-lg bg-[#8fe3a8] hover:bg-[#7DD3C0]/25 border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-semibold transition-colors"
          >
            Apply
          </button>
          <button
            type="button"
            onClick={() => onApplyInput({ strA: 'STONE', strB: 'LONGES' })}
            className="px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-[11px] font-mono text-[#4a4760] hover:bg-[#fff4c2]"
          >
            STONE / LONGES
          </button>
        </div>
      );
    }

    if (kind === 'dp-knapsack') {
      const presetKey: KnapsackPresetKey = input.knapsackPreset ?? 'standard';
      return (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-[#4a4760]">Vault Preset</span>
          {(Object.keys(KNAPSACK_PRESETS) as KnapsackPresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onApplyInput({ knapsackPreset: key })}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                presetKey === key
                  ? 'bg-[#8fe3a8] border-[#1f1d2b] text-[#1f1d2b]'
                  : 'bg-white border-[#1f1d2b] text-[#4a4760] hover:bg-[#fff4c2]'
              }`}
            >
              {KNAPSACK_PRESETS[key].label}
            </button>
          ))}
        </div>
      );
    }

    if (kind === 'string-match') {
      const handleApplyStr = () => {
        onApplyInput({
          text: textVal.toUpperCase().replace(/[^A-Z0-9$]/g, '').slice(0, 14) || 'ABABCABAB',
          pattern: patternVal.toUpperCase().replace(/[^A-Z0-9*?]/g, '').slice(0, 6),
        });
      };
      return (
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            Text
            <input
              type="text"
              maxLength={14}
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyStr()}
              className="w-36 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] uppercase focus:border-[#7DD3C0]/60 focus:outline-none"
            />
          </label>
          <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            Pattern
            <input
              type="text"
              maxLength={6}
              value={patternVal}
              onChange={(e) => setPatternVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyStr()}
              className="w-24 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] uppercase focus:border-[#7DD3C0]/60 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={handleApplyStr}
            className="px-2.5 py-1.5 rounded-lg bg-[#8fe3a8] hover:bg-[#7DD3C0]/25 border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-semibold transition-colors"
          >
            Apply
          </button>
        </div>
      );
    }

    if (kind === 'bit-math') {
      const showB = engine.defaultInput.numB !== undefined;
      const handleApplyNum = () => {
        onApplyInput({
          numA: Number.isFinite(Number(numAText)) ? Number(numAText) : 48,
          ...(showB ? { numB: Number.isFinite(Number(numBText)) ? Number(numBText) : 18 } : {}),
        });
      };
      return (
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            {showB ? 'Value A' : 'Value'}
            <input
              type="number"
              value={numAText}
              onChange={(e) => {
                const val = e.target.value;
                setNumAText(val);
                const parsed = Number(val);
                if (val.trim() !== '' && Number.isFinite(parsed)) {
                  onApplyInput({
                    numA: parsed,
                    ...(showB ? { numB: Number.isFinite(Number(numBText)) ? Number(numBText) : 18 } : {}),
                  });
                }
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyNum()}
              className="w-20 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] tabular-nums focus:border-[#7DD3C0]/60 focus:outline-none"
            />
          </label>
          {showB && (
            <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
              Value B
              <input
                type="number"
                value={numBText}
                onChange={(e) => {
                  const val = e.target.value;
                  setNumBText(val);
                  const parsed = Number(val);
                  if (val.trim() !== '' && Number.isFinite(parsed)) {
                    onApplyInput({
                      numA: Number.isFinite(Number(numAText)) ? Number(numAText) : 48,
                      numB: parsed,
                    });
                  }
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleApplyNum()}
                className="w-20 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] tabular-nums focus:border-[#7DD3C0]/60 focus:outline-none"
              />
            </label>
          )}
          <button
            type="button"
            onClick={handleApplyNum}
            className="px-2.5 py-1.5 rounded-lg bg-[#8fe3a8] hover:bg-[#7DD3C0]/25 border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-semibold transition-colors"
          >
            Apply
          </button>
        </div>
      );
    }

    if (kind === 'expression') {
      const handleApplyExpr = () => {
        const clean = textVal.toUpperCase().replace(/[^A-Z0-9+\-*/() ]/g, '').trim().slice(0, 24);
        onApplyInput({ text: clean || input.text || 'A+B*C-D' });
      };
      return (
        <div className="flex flex-wrap items-center gap-2">
          <label className="flex items-center gap-1.5 text-[11px] font-mono text-[#4a4760]">
            Expr
            <input
              type="text"
              maxLength={24}
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleApplyExpr()}
              className="w-40 sm:w-48 px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] uppercase focus:border-[#7DD3C0]/60 focus:outline-none"
            />
          </label>
          <button
            type="button"
            onClick={handleApplyExpr}
            className="px-2.5 py-1.5 rounded-lg bg-[#8fe3a8] hover:bg-[#7DD3C0]/25 border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-semibold transition-colors"
          >
            Apply
          </button>
          {['A+B*C-D', '(A+B)*C', '5 3 2 * +', '9 3 / 2 +'].map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => onApplyInput({ text: preset })}
              className="px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-[11px] font-mono text-[#4a4760] hover:bg-[#fff4c2]"
            >
              {preset}
            </button>
          ))}
        </div>
      );
    }

    if (kind === 'geometry') {
      const presetKey: GraphPresetKey = input.graphPreset ?? 'classic';
      const geoLabels: Record<GraphPresetKey, string> = {
        classic: 'Classic Set',
        diamond: 'Star Set',
        mesh: 'Dense Set',
      };
      return (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-mono text-[#4a4760]">Point Set</span>
          {(['classic', 'diamond', 'mesh'] as GraphPresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => onApplyInput({ ...input, graphPreset: key })}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                presetKey === key
                  ? 'bg-[#8fe3a8] border-[#1f1d2b] text-[#1f1d2b]'
                  : 'bg-white border-[#1f1d2b] text-[#4a4760] hover:bg-[#fff4c2]'
              }`}
            >
              {geoLabels[key]}
            </button>
          ))}
        </div>
      );
    }

    // stack-brackets
    const handleApplyBrackets = () => {
      const clean = bracketsText.replace(/[^()[\]{}]/g, '').slice(0, 12);
      onApplyInput({ brackets: clean || '{[()]}' });
    };
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-mono text-[#4a4760]">Expression</span>
        <input
          type="text"
          maxLength={12}
          value={bracketsText}
          onChange={(e) => setBracketsText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleApplyBrackets()}
          className="w-36 px-2.5 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-xs font-mono text-[#1f1d2b] focus:border-[#7DD3C0]/60 focus:outline-none"
        />
        <button
          type="button"
          onClick={handleApplyBrackets}
          className="px-2.5 py-1.5 rounded-lg bg-[#8fe3a8] hover:bg-[#7DD3C0]/25 border-2 border-[#1f1d2b] text-[#1f1d2b] text-xs font-semibold transition-colors"
        >
          Apply
        </button>
        <button
          type="button"
          onClick={() => onApplyInput({ brackets: '([{}])[]' })}
          className="px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-[11px] font-mono text-[#4a4760] hover:bg-[#fff4c2]"
        >
          Valid Complex
        </button>
        <button
          type="button"
          onClick={() => onApplyInput({ brackets: '([)]' })}
          className="px-2 py-1.5 rounded-lg bg-white border-2 border-[#1f1d2b] text-[11px] font-mono text-rose-300 hover:bg-[#fff4c2]"
        >
          Mismatch
        </button>
      </div>
    );
  };

  return (
    <div
      className={`px-4 sm:px-6 py-3 space-y-3 shrink-0 ${
        isDark
          ? 'border-t border-[#5A87A8]/70 bg-[#0D1C33]/95'
          : 'border-t-2 border-[#1C2129] bg-[#FFFDF8]'
      }`}
    >
      {/* Custom Input Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2">{renderInputEditor()}</div>

      {/* Playback Transport & Timeline Scrubber */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onReset}
            title="Reset (R)"
            aria-label="Reset trace"
            className="p-2 rounded-[4px] bg-white hover:bg-[#fff4c2] border-2 border-[#1f1d2b] text-[#4a4760] hover:text-[#1f1d2b] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onScrub(0)}
            disabled={stepIndex <= 0}
            title="Jump to start"
            aria-label="Jump to start"
            className="p-2 rounded-[4px] bg-white hover:bg-[#fff4c2] disabled:opacity-35 border-2 border-[#1f1d2b] text-[#4a4760] hover:text-[#1f1d2b] transition-colors"
          >
            <SkipBack className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onStepBack}
            disabled={stepIndex <= 0}
            title="Step Back (←)"
            aria-label="Step back"
            className="p-2 rounded-[4px] bg-white hover:bg-[#fff4c2] disabled:opacity-35 border-2 border-[#1f1d2b] text-[#1f1d2b] hover:text-[#1f1d2b] transition-colors"
          >
            <StepBack className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onPlayPause}
            title="Play / Pause (Space)"
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className={`px-4 py-2 font-mono uppercase tracking-[0.08em] font-bold text-[11px] inline-flex items-center gap-1.5 transition-all ${
              isDark
                ? 'rounded-[4px] bg-[#F2B84B] hover:bg-[#f7c768] text-[#0B172A] border border-[#F2B84B] shadow-[0_0_12px_rgba(242,184,75,0.3)]'
                : 'rounded-[8px] bg-[#E6A832] hover:bg-[#d99b26] text-[#1C2129] border-2 border-[#1C2129] shadow-[2px_2px_0_#1C2129]'
            }`}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={onStepForward}
            disabled={stepIndex >= totalFrames - 1}
            title="Step Forward (→)"
            aria-label="Step forward"
            className="p-2 rounded-[4px] bg-white hover:bg-[#fff4c2] disabled:opacity-35 border-2 border-[#1f1d2b] text-[#1f1d2b] hover:text-[#1f1d2b] transition-colors"
          >
            <StepForward className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onJumpEnd}
            disabled={stepIndex >= totalFrames - 1}
            title="Jump to end"
            aria-label="Jump to end"
            className="p-2 rounded-[4px] bg-white hover:bg-[#fff4c2] disabled:opacity-35 border-2 border-[#1f1d2b] text-[#4a4760] hover:text-[#1f1d2b] transition-colors"
          >
            <SkipForward className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Range Scrubber */}
        <div className="flex-1 flex items-center gap-3 min-w-[160px]">
          <input
            type="range"
            min={0}
            max={Math.max(0, totalFrames - 1)}
            value={stepIndex}
            onChange={(e) => onScrub(Number(e.target.value))}
            aria-label="Execution timeline scrubber"
            className="algo-scrubber flex-1"
          />
          <span className="text-[11px] font-mono text-[#4a4760] tabular-nums shrink-0 w-16 text-right">
            {stepIndex + 1}/{totalFrames}
          </span>
        </div>

        {/* Speed Selector */}
        <div className="flex items-center gap-0.5 bg-white p-1 rounded-[4px] border-2 border-[#1f1d2b] shrink-0">
          {SPEED_OPTIONS.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => onSpeedChange(opt)}
              className={`px-2 py-1 text-[10px] font-mono font-bold tabular-nums transition-colors ${
                speed === opt
                  ? isDark
                    ? 'rounded-[3px] bg-[#133154] text-[#7FD8FF] border border-[#7FD8FF]'
                    : 'rounded-[4px] bg-[#5B8A8C] text-[#FFFDF8] border border-[#1C2129]'
                  : 'text-[#77738c] hover:text-[#1f1d2b] border border-transparent'
              }`}
            >
              {opt}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
