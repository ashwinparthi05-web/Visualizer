import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Globe,
  Layers,
  ListChecks,
  Maximize2,
  Minimize2,
  Play,
  X,
} from 'lucide-react';
import {
  AlgorithmEngine,
  AlgorithmInputValues,
  ExecutionFrame,
  LANGUAGE_LABELS,
  LANGUAGE_ORDER,
  LanguageKey,
} from '../types/trace';
import { useTheme } from '../context/ThemeContext';
import { TOKEN_COLOR_CLASSES, tokenizeLine } from '../utils/syntaxHighlight';
import { AdvCodingPanel } from './AdvCodingPanel';
import { AlgorithmOverviewSection } from './AlgorithmOverviewSection';

interface CodeFollowerPanelProps {
  engine: AlgorithmEngine;
  frame: ExecutionFrame;
  prevFrame?: ExecutionFrame;
  frames?: ExecutionFrame[];
  runId?: number;
  isPlaying?: boolean;
  onSelectStep?: (stepIndex: number) => void;
  language: LanguageKey;
  onLanguageChange: (lang: LanguageKey) => void;
  onApplyInput?: (next: AlgorithmInputValues) => void;
  arenaMode?: boolean;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

type InspectorTab = 'variables' | 'stack' | 'adv-coding' | 'overview';

const LANG_EXT: Record<LanguageKey, string> = {
  python: 'py',
  rust: 'rs',
  c: 'c',
  csharp: 'cs',
  java: 'java',
};

export const CodeFollowerPanel: React.FC<CodeFollowerPanelProps> = ({
  engine,
  frame,
  prevFrame,
  frames,
  runId = 0,
  isPlaying = false,
  onSelectStep,
  language,
  onLanguageChange,
  onApplyInput,
  arenaMode = false,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const { isDark } = useTheme();
  const [width, setWidth] = useState(448);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<InspectorTab>('variables');
  const [inspectorExpanded, setInspectorExpanded] = useState(false);
  const [recordedStepIndices, setRecordedStepIndices] = useState<number[]>(() => [frame.stepIndex]);
  const resetKeyRef = useRef({ engineId: engine.meta.id, frames, runId });
  const draggingRef = useRef(false);
  const activeLineRef = useRef<HTMLDivElement | null>(null);

  const handleSelectTab = (nextTab: InspectorTab) => {
    setTab(nextTab);
    setInspectorExpanded(nextTab === 'overview' || nextTab === 'adv-coding');
  };

  useEffect(() => {
    const prevKey = resetKeyRef.current;
    const shouldReset =
      prevKey.engineId !== engine.meta.id ||
      prevKey.frames !== frames ||
      prevKey.runId !== runId;

    if (shouldReset) {
      resetKeyRef.current = { engineId: engine.meta.id, frames, runId };
      setRecordedStepIndices([frame.stepIndex]);
      return;
    }

    setRecordedStepIndices((prev) => {
      if (prev.length === 0) return [frame.stepIndex];
      const maxRecorded = prev[prev.length - 1];
      if (frame.stepIndex <= maxRecorded) return prev;
      const next = [...prev];
      for (let i = maxRecorded + 1; i <= frame.stepIndex; i++) {
        next.push(i);
      }
      return next;
    });
  }, [engine.meta.id, frames, runId, frame.stepIndex]);

  const codeText = engine.code[language];
  const lines = codeText.split('\n');
  const activeLines = new Set(frame.lineMap[language] ?? []);

  useEffect(() => {
    activeLineRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [frame.stepIndex, language]);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (!draggingRef.current) return;
      const next = Math.max(360, Math.min(560, window.innerWidth - e.clientX));
      setWidth(next);
    };
    const onMouseUp = () => {
      draggingRef.current = false;
      document.body.style.cursor = '';
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore
    }
  };

  const variableEntries = Object.entries(frame.variables);
  const callStack = frame.callStack ?? [];
  const firstActiveLineNum = (frame.lineMap[language] ?? [])[0];

  const panelInner = (
    <div
      className={`h-full w-full flex flex-col select-none ${
        isDark
          ? 'bg-[#0D1C33]/95 border-l border-[#5A87A8]/70'
          : 'bg-[#FFFDF8] border-l-2 border-[#1C2129]'
      }`}
    >
      {/* Top 5-Language Tabs */}
      <div
        className={`px-2 py-2 flex items-center justify-between gap-2 shrink-0 ${
          isDark
            ? 'border-b border-[#214069] bg-[#102442]'
            : 'border-b-2 border-[#1C2129] bg-[#EFE8D9]'
        }`}
      >
        <div className="flex items-center gap-1 overflow-x-auto">
          {LANGUAGE_ORDER.map((langKey) => {
            const active = langKey === language;
            return (
              <button
                key={langKey}
                type="button"
                onClick={() => onLanguageChange(langKey)}
                className={`px-2.5 py-1 text-[11px] font-mono font-bold transition-all whitespace-nowrap ${
                  active
                    ? isDark
                      ? 'rounded-[4px] bg-[#133154] border border-[#7FD8FF] text-[#7FD8FF] shadow-[0_0_8px_rgba(127,216,255,0.2)]'
                      : 'rounded-[8px] bg-[#E6A832] border-2 border-[#1C2129] shadow-[1.5px_1.5px_0_#1C2129] text-[#1C2129]'
                    : isDark
                    ? 'rounded-[4px] bg-transparent border border-transparent text-[#9FB9D3] hover:text-[#EAF4FF] hover:border-[#5A87A8]/60'
                    : 'rounded-[8px] bg-[#FFFDF8] border border-transparent text-[#434A54] hover:border-[#1C2129]'
                }`}
              >
                {LANGUAGE_LABELS[langKey]}
              </button>
            );
          })}
        </div>

        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden btn-sm bg-white p-1"
            aria-label="Close code panel"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filename & Actions Sub-Bar */}
      <div className="px-4 py-1.5 border-b-2 border-[#e7e4f0] bg-white flex items-center justify-between gap-2 text-[11px] font-mono text-[#4a4760] shrink-0">
        <span className="truncate font-semibold">
          {engine.meta.id}.{LANG_EXT[language]}
        </span>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-[#77738c]">
            <Globe className="w-3 h-3" /> In-browser
          </span>
          <button
            type="button"
            onClick={handleCopy}
            title="Copy source code"
            className="btn-sm bg-[#fffdf7] p-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#0f8a5f]" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Arena Prompt Banner */}
      {arenaMode && frame.gameStep && (
        <div className="px-4 py-2 bg-[#dcf8e5] border-b-2 border-[#1f1d2b] flex items-center gap-2 text-[11px] font-mono font-bold text-[#1f1d2b]">
          <Play className="w-3 h-3 fill-current shrink-0" />
          <span className="uppercase tracking-wide">You execute the highlighted line!</span>
        </div>
      )}

      {/* Code Viewport */}
      <div
        className={`flex-1 min-h-[210px] overflow-auto py-3 font-mono text-[12px] leading-[1.7] select-text ${
          isDark ? 'bg-[#091424]' : 'bg-[#FFFDF8]'
        }`}
      >
        {lines.map((line, idx) => {
          const lineNum = idx + 1;
          const isActive = activeLines.has(lineNum);
          const isFirstActive = lineNum === firstActiveLineNum;
          const tokens = tokenizeLine(line, language);

          return (
            <div
              key={`${language}-${lineNum}`}
              ref={isFirstActive ? activeLineRef : undefined}
              className={`relative flex items-start px-3 py-0.5 transition-colors ${
                isActive
                  ? isDark
                    ? 'bg-[#7FD8FF]/[0.15] border-l-4 border-[#7FD8FF]'
                    : 'watercolor-wash-active border-l-4 border-[#1C2129]'
                  : isDark
                  ? 'border-l-4 border-transparent hover:bg-[#7FD8FF]/[0.05]'
                  : 'border-l-4 border-transparent hover:bg-[#EFE8D9]/55'
              }`}
            >
              <span
                className={`w-7 pr-2 text-right text-[11px] tabular-nums select-none shrink-0 ${
                  isActive
                    ? isDark
                      ? 'text-[#7FD8FF] font-bold'
                      : 'text-[#1C2129] font-bold'
                    : isDark
                    ? 'text-[#527292]'
                    : 'text-[#727780]'
                }`}
              >
                {isActive && isDark && isFirstActive ? '→' : lineNum}
              </span>
              <code className="whitespace-pre flex-1">
                {tokens.map((tok, tIdx) => (
                  <span key={tIdx} className={TOKEN_COLOR_CLASSES[tok.type]}>
                    {tok.text}
                  </span>
                ))}
              </code>
              {!isDark && isFirstActive && !arenaMode && (
                <span className="ml-2 shrink-0 text-[10px] font-mono font-bold text-[#1C2129]/75 select-none">
                  &lt;--
                </span>
              )}
              {arenaMode && frame.gameStep && isFirstActive && (
                <span className="ml-2 shrink-0 px-1.5 py-0.5 rounded bg-[#8fe3a8] border border-[#1f1d2b] text-[9px] font-bold uppercase text-[#1f1d2b]">
                  EXEC
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Status Footer */}
      <div className="px-4 py-1.5 border-t-2 border-[#e7e4f0] bg-white flex items-center justify-between text-[11px] font-mono shrink-0">
        <span className="inline-flex items-center gap-1.5 text-[#0f8a5f] font-bold tabular-nums">
          <CheckCircle2 className="w-3.5 h-3.5" />
          Step {frame.stepIndex + 1} synced
        </span>
        <span className="text-[#77738c] truncate ml-2">{LANGUAGE_LABELS[language]}</span>
      </div>

      {/* Lower Inspection Panel */}
      <div
        className={`${
          inspectorExpanded ? 'h-[56%] min-h-[320px]' : 'h-[220px]'
        } border-t-2 border-[#1f1d2b] flex flex-col shrink-0 bg-white transition-[height] duration-200`}
      >
        <div className="px-2.5 py-2 border-b-2 border-[#e7e4f0] flex items-center justify-between gap-1.5 bg-[#fffdf7]">
          <div className="flex items-center gap-1 overflow-x-auto min-w-0">
            {(
              [
                { id: 'variables', label: 'Variables', icon: ListChecks },
                { id: 'stack', label: `Stack (${callStack.length})`, icon: Layers },
                { id: 'adv-coding', label: 'Adv Coding', icon: Code2 },
                { id: 'overview', label: 'Overview', icon: BookOpen },
              ] as Array<{
                id: InspectorTab;
                label: string;
                icon: React.ComponentType<{ className?: string }>;
              }>
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectTab(item.id)}
                className={`flex items-center gap-1 px-2 py-1 rounded-[8px] text-[10px] font-mono font-bold uppercase border-2 transition-colors whitespace-nowrap shrink-0 ${
                  tab === item.id
                    ? 'bg-[#8ecbff] border-[#1f1d2b] text-[#1f1d2b]'
                    : 'bg-transparent border-transparent text-[#4a4760] hover:bg-[#fff4c2]'
                }`}
              >
                <item.icon className="w-3 h-3 shrink-0" />
                {item.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setInspectorExpanded((prev) => !prev)}
            title={inspectorExpanded ? 'Compact inspector' : 'Expand inspector'}
            aria-label={inspectorExpanded ? 'Compact inspector panel' : 'Expand inspector panel'}
            className="shrink-0 p-1 rounded-[7px] bg-white hover:bg-[#fff4c2] border-[1.5px] border-[#1f1d2b] text-[#4a4760] hover:text-[#1f1d2b] transition-colors"
          >
            {inspectorExpanded ? (
              <Minimize2 className="w-3 h-3" />
            ) : (
              <Maximize2 className="w-3 h-3" />
            )}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5">
          {tab === 'variables' && (
            <div>
              {variableEntries.length === 0 ? (
                <p className="text-xs font-mono text-[#77738c]">No active variables in this frame.</p>
              ) : (
                <table className="w-full text-xs font-mono">
                  <tbody>
                    {variableEntries.map(([key, value]) => {
                      const prevVal = prevFrame?.variables[key];
                      const changed = prevFrame !== undefined && String(prevVal) !== String(value);
                      return (
                        <tr
                          key={key}
                          className={`border-b ${
                            isDark ? 'border-[#214069]' : 'border-[#DCD3C2]'
                          } ${
                            changed
                              ? isDark
                                ? 'bg-[#7FD8FF]/15'
                                : 'bg-[#F7E5BC]'
                              : ''
                          }`}
                        >
                          <td className="py-1.5 pr-3 text-[#4a4760] whitespace-nowrap font-semibold">{key}</td>
                          <td
                            className={`py-1.5 text-right tabular-nums break-all font-bold ${
                              changed
                                ? isDark
                                  ? 'text-[#7FD8FF]'
                                  : 'text-[#D16A4C]'
                                : isDark
                                ? 'text-[#EAF4FF]'
                                : 'text-[#1C2129]'
                            }`}
                          >
                            {isDark ? `→ ${String(value)}` : String(value)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          )}

          {tab === 'stack' && (
            <div className="space-y-1.5">
              {callStack.length === 0 ? (
                <p className="text-xs font-mono text-[#77738c]">Call stack is empty.</p>
              ) : (
                [...callStack].reverse().map((entry, idx) => (
                  <div
                    key={`${entry}-${idx}`}
                    className={`px-3 py-1.5 rounded-[8px] border-2 border-[#1f1d2b] font-mono text-xs font-bold flex items-center justify-between ${
                      idx === 0 ? 'bg-[#ffd84d]' : 'bg-[#fffdf7]'
                    }`}
                  >
                    <span>{entry}</span>
                    {idx === 0 && <span className="text-[9px] uppercase">top</span>}
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'adv-coding' && (
            <AdvCodingPanel
              engine={engine}
              frames={frames ?? [frame]}
              recordedStepIndices={frames ? recordedStepIndices : [0]}
              currentStepIndex={frames ? frame.stepIndex : 0}
              language={language}
              isPlaying={isPlaying}
              onSelectStep={onSelectStep}
            />
          )}

          {tab === 'overview' && (
            <AlgorithmOverviewSection
              engine={engine}
              onApplyInput={onApplyInput}
              arenaMode={arenaMode}
            />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden lg:flex h-full shrink-0 relative" style={{ width }}>
        <div
          onMouseDown={() => {
            draggingRef.current = true;
            document.body.style.cursor = 'col-resize';
          }}
          title="Drag to resize code panel"
          className="absolute left-0 top-0 bottom-0 w-1.5 -translate-x-1/2 z-20 cursor-col-resize hover:bg-[#ffd84d]/70 transition-colors"
        />
        {panelInner}
      </div>

      {isOpenMobile && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end">
          <div className="fixed inset-0 bg-[#1f1d2b]/45" onClick={onCloseMobile} />
          <div className="relative z-10 h-[72vh] rounded-t-2xl overflow-hidden border-t-[2.5px] border-[#1f1d2b] shadow-2xl">
            {panelInner}
          </div>
        </div>
      )}
    </>
  );
};
