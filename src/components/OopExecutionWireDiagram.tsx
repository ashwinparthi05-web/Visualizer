import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { themeSurface } from '../utils/themeColor';
import { OOP_LANGUAGES, OopLanguageKey, OopSubType } from '../data/oopTopics';
import { RichText, stripMarkdown } from './RichText';

interface OopExecutionWireDiagramProps {
  subType: OopSubType;
  language: OopLanguageKey;
  stepIndex: number;
}

const BOX_COORDS = [
  { x: 18, y: 40, w: 174, h: 102 },
  { x: 228, y: 40, w: 174, h: 102 },
  { x: 438, y: 40, w: 174, h: 102 },
  { x: 648, y: 40, w: 174, h: 102 },
] as const;

const WIRE_COLORS = ['#0f8a5f', '#2251c7', '#c2410c', '#6d28d9'] as const;

function wrapSvgText(text: string, maxChars: number): [string, string] {
  const clean = stripMarkdown(text);
  if (clean.length <= maxChars) return [clean, ''];
  const splitAt = clean.lastIndexOf(' ', maxChars);
  if (splitAt > 4) {
    const line1 = clean.slice(0, splitAt);
    const rest = clean.slice(splitAt + 1);
    return [line1, rest.length > maxChars ? `${rest.slice(0, maxChars - 1)}…` : rest];
  }
  return [clean.slice(0, maxChars - 1) + '…', ''];
}

export const OopExecutionWireDiagram: React.FC<OopExecutionWireDiagramProps> = ({
  subType,
  language,
  stepIndex,
}) => {
  const { isDark } = useTheme();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const langMeta = OOP_LANGUAGES.find((l) => l.id === language) ?? OOP_LANGUAGES[0];
  const { wireDiagram } = subType;
  const profile = wireDiagram.langProfiles[language];
  const pulseIdx = stepIndex % 4;
  const wireColors = isDark
    ? (['#5ce1c6', '#7fd8ff', '#f2b84b', '#c4b5fd'] as const)
    : WIRE_COLORS;

  useEffect(() => {
    setSelectedIdx(null);
  }, [subType.id]);

  const inspectedBox = selectedIdx !== null ? wireDiagram.boxes[selectedIdx] : null;

  return (
    <div className="rounded-[18px] border-2 border-[#1E1B24] shadow-[3px_3px_0_#1E1B24] bg-white overflow-hidden">
      {/* Header */}
      <div className="px-4 py-2.5 border-b-2 border-[#1E1B24] bg-[#EFEAFF] flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 min-w-0 flex-wrap">
          <span className="text-sm font-bold text-[#1E1B24] flex items-center gap-1.5">
            <span>⚡</span>
            <span>How the Code Works (Execution Wire Diagram)</span>
          </span>
          <span className="text-xs font-hand text-[#4a4760] font-semibold">
            — <RichText text={wireDiagram.headline} />
          </span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#FFE047] border-[1.5px] border-[#1E1B24] text-[10.5px] font-mono font-bold text-[#1E1B24]">
            <span>{langMeta.icon}</span>
            <span>{langMeta.label}</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-white border-[1.5px] border-[#1E1B24] text-[10px] font-mono font-bold text-[#6d28d9]">
            {stripMarkdown(profile.execTag)}
          </span>
        </div>
      </div>

      {/* Full-Width Hand-Drawn Inline SVG Wire Circuit */}
      <div className="oop-graph-paper p-3 sm:p-4">
        <div className="overflow-x-auto">
          <svg
            viewBox="0 0 840 215"
            className="w-full min-w-[660px] h-auto block select-none"
            role="img"
            aria-label={`Execution wire diagram for ${stripMarkdown(subType.title)} in ${langMeta.label}`}
          >
            <defs>
              <marker id="exec-w-0" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={wireColors[0]} />
              </marker>
              <marker id="exec-w-1" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={wireColors[1]} />
              </marker>
              <marker id="exec-w-2" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={wireColors[2]} />
              </marker>
              <marker id="exec-w-3" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill={wireColors[3]} />
              </marker>
            </defs>

            {/* Subtle top annotation */}
            <text
              x={18}
              y={22}
              fontSize="14.5"
              fontWeight="700"
              fontFamily="'Patrick Hand', 'Caveat', cursive"
              fill={isDark ? '#9edbff' : '#6d28d9'}
            >
              signal flow ({langMeta.label}) → tap any stage to inspect
            </text>

            {/* Forward Signal Wires: 0->1, 1->2, 2->3 */}
            {[0, 1, 2].map((i) => {
              const fromX = BOX_COORDS[i].x + BOX_COORDS[i].w;
              const toX = BOX_COORDS[i + 1].x - 2;
              const y = 91;
              const midX = (fromX + toX) / 2;
              const lbl = stripMarkdown(profile.wireLabels[i] ?? '');
              const badgeW = Math.max(54, lbl.length * 5.6 + 14);
              return (
                <g key={`fw-${i}`}>
                  <path
                    d={`M ${fromX} ${y} L ${toX} ${y}`}
                    fill="none"
                    stroke={wireColors[i]}
                    strokeWidth="2.6"
                    className="oop-wire-signal"
                    markerEnd={`url(#exec-w-${i})`}
                  />
                  {lbl && (
                    <g transform={`translate(${midX}, ${y - 24})`}>
                      <rect
                        x={-badgeW / 2}
                        y={-9.5}
                        width={badgeW}
                        height={18}
                        rx={9}
                        fill={isDark ? '#0e1f38' : '#FFFFFF'}
                        stroke={isDark ? '#5a87a8' : '#1E1B24'}
                        strokeWidth="1.4"
                      />
                      <text
                        x={0}
                        y={2.5}
                        textAnchor="middle"
                        fontSize="8.2"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        fill={wireColors[i]}
                      >
                        {lbl.length > 18 ? `${lbl.slice(0, 17)}…` : lbl}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* Feedback Return Wire: Box 3 -> Box 0 along the bottom */}
            {(() => {
              const lbl = stripMarkdown(profile.wireLabels[3] ?? '');
              const badgeW = Math.max(76, lbl.length * 5.8 + 18);
              return (
                <g>
                  <path
                    d="M 735 142 L 735 184 Q 735 192 725 192 L 115 192 Q 105 192 105 184 L 105 145"
                    fill="none"
                    stroke={wireColors[3]}
                    strokeWidth="2.4"
                    className="oop-wire-signal"
                    markerEnd="url(#exec-w-3)"
                  />
                  {lbl && (
                    <g transform="translate(420, 192)">
                      <rect
                        x={-badgeW / 2}
                        y={-10}
                        width={badgeW}
                        height={20}
                        rx={10}
                        fill={isDark ? '#132a4a' : '#EFEAFF'}
                        stroke={isDark ? '#5a87a8' : '#1E1B24'}
                        strokeWidth="1.5"
                      />
                      <text
                        x={0}
                        y={3}
                        textAnchor="middle"
                        fontSize="8.6"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                        fill={isDark ? '#c4b5fd' : '#6d28d9'}
                      >
                        {lbl.length > 26 ? `${lbl.slice(0, 25)}…` : lbl}
                      </text>
                    </g>
                  )}
                </g>
              );
            })()}

            {/* 4 Chunky Rounded Runtime Boxes */}
            {wireDiagram.boxes.map((box, idx) => {
              const c = BOX_COORDS[idx];
              const isSelected = selectedIdx === idx;
              const isPulsed = pulseIdx === idx;
              const cleanTitle = stripMarkdown(box.title);
              const cleanBadge = stripMarkdown(box.badge);
              const badgeW = Math.min(72, Math.max(38, cleanBadge.length * 5.3 + 12));
              const [line1, line2] = wrapSvgText(box.detail, 24);

              return (
                <g
                  key={idx}
                  onClick={() => setSelectedIdx((prev) => (prev === idx ? null : idx))}
                  className="cursor-pointer"
                >
                  {(isSelected || isPulsed) && (
                    <rect
                      x={c.x - 4}
                      y={c.y - 4}
                      width={c.w + 8}
                      height={c.h + 8}
                      rx={16}
                      fill="none"
                      stroke={
                        isSelected
                          ? isDark ? '#7fd8ff' : '#6d28d9'
                          : isDark ? '#5ce1c6' : '#0f8a5f'
                      }
                      strokeWidth="2.3"
                      strokeDasharray={isSelected ? undefined : '6 4'}
                    />
                  )}

                  {/* Hard Offset Shadow */}
                  <rect
                    x={c.x + 3.5}
                    y={c.y + 3.5}
                    width={c.w}
                    height={c.h}
                    rx={12}
                    fill={isDark ? '#040a14' : '#1E1B24'}
                    opacity={isDark ? 0.65 : 1}
                  />
                  {/* Main Body */}
                  <rect
                    x={c.x}
                    y={c.y}
                    width={c.w}
                    height={c.h}
                    rx={12}
                    fill={isDark ? '#102442' : '#FFFFFF'}
                    stroke={isDark ? '#5a87a8' : '#1E1B24'}
                    strokeWidth="2.2"
                  />

                  {/* Pastel Header Band */}
                  <clipPath id={`exec-box-clip-${subType.id}-${idx}`}>
                    <rect x={c.x + 1} y={c.y + 1} width={c.w - 2} height={33} rx={11} />
                  </clipPath>
                  <g clipPath={`url(#exec-box-clip-${subType.id}-${idx})`}>
                    <rect
                      x={c.x}
                      y={c.y}
                      width={c.w}
                      height={33}
                      fill={isDark ? themeSurface(box.color, true) : box.color}
                    />
                  </g>
                  <line
                    x1={c.x}
                    y1={c.y + 33}
                    x2={c.x + c.w}
                    y2={c.y + 33}
                    stroke={isDark ? '#5a87a8' : '#1E1B24'}
                    strokeWidth="1.9"
                  />

                  {/* Box Title */}
                  <text
                    x={c.x + 10}
                    y={c.y + 21}
                    fontSize="11.2"
                    fontWeight="700"
                    fontFamily="Fredoka, system-ui, sans-serif"
                    fill={isDark ? '#eaf4ff' : '#1E1B24'}
                  >
                    {cleanTitle.length > 14 ? `${cleanTitle.slice(0, 13)}…` : cleanTitle}
                  </text>

                  {/* Badge Pill */}
                  <rect
                    x={c.x + c.w - badgeW - 6}
                    y={c.y + 8}
                    width={badgeW}
                    height={16}
                    rx={8}
                    fill={isDark ? '#0b172a' : '#FFFFFF'}
                    stroke={isDark ? '#5a87a8' : '#1E1B24'}
                    strokeWidth="1.3"
                  />
                  <text
                    x={c.x + c.w - badgeW / 2 - 6}
                    y={c.y + 18.8}
                    textAnchor="middle"
                    fontSize="6.9"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    fill={isDark ? '#7fd8ff' : '#1E1B24'}
                  >
                    {cleanBadge.length > 10 ? cleanBadge.slice(0, 10) : cleanBadge}
                  </text>

                  {/* Detail Lines */}
                  <text
                    x={c.x + 11}
                    y={c.y + 58}
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                    fill={isDark ? '#eaf4ff' : '#1E1B24'}
                  >
                    {line1}
                  </text>
                  {line2 && (
                    <text
                      x={c.x + 11}
                      y={c.y + 77}
                      fontSize="9.6"
                      fontWeight="500"
                      fontFamily="JetBrains Mono, monospace"
                      fill={isDark ? '#9fb9d3' : '#4a4760'}
                    >
                      {line2}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Plug / Socket Terminal Connectors */}
            {[
              { cx: 192, cy: 91, color: wireColors[0] },
              { cx: 228, cy: 91, color: wireColors[0] },
              { cx: 402, cy: 91, color: wireColors[1] },
              { cx: 438, cy: 91, color: wireColors[1] },
              { cx: 612, cy: 91, color: wireColors[2] },
              { cx: 648, cy: 91, color: wireColors[2] },
              { cx: 735, cy: 142, color: wireColors[3] },
              { cx: 105, cy: 142, color: wireColors[3] },
            ].map((pt, i) => (
              <g key={`plug-${i}`}>
                <circle cx={pt.cx} cy={pt.cy} r={5.5} fill={isDark ? '#0b172a' : '#FFFFFF'} stroke={isDark ? '#5a87a8' : '#1E1B24'} strokeWidth="1.9" />
                <circle cx={pt.cx} cy={pt.cy} r={2.3} fill={pt.color} />
              </g>
            ))}
          </svg>
        </div>

        {/* Dynamic Runtime Summary + Click-to-Inspect Panel */}
        <div className="mt-2.5 rounded-[12px] border-[1.5px] border-[#1E1B24] bg-[#FFFDF7] px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          {inspectedBox ? (
            <div className="flex-1 space-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#1E1B24]">
                  <span
                    className="inline-block w-2.5 h-2.5 rounded-full border border-[#1E1B24]"
                    style={{ backgroundColor: inspectedBox.color }}
                  />
                  <RichText text={inspectedBox.title} /> ({inspectedBox.badge})
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIdx(null)}
                  className="text-[10.5px] font-mono font-bold text-[#6d28d9] hover:underline"
                >
                  Clear
                </button>
              </div>
              <p className="text-[#4a4760] leading-relaxed">
                <RichText text={inspectedBox.detail} />
              </p>
            </div>
          ) : (
            <p className="text-[#1E1B24] leading-relaxed flex-1">
              <span className="font-mono font-bold text-[#2251c7] mr-1.5">
                {langMeta.icon} {langMeta.label} Runtime:
              </span>
              <RichText text={profile.runtimeSummary} />
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
