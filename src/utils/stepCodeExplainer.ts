import {
  AlgorithmEngine,
  ExecutionFrame,
  LanguageKey,
} from '../types/trace';

export interface VariableDiff {
  key: string;
  prevValue?: string;
  nextValue: string;
  kind: 'added' | 'changed';
}

export type StepPhase =
  | 'INIT'
  | 'COMPARE'
  | 'SWAP'
  | 'LOOP'
  | 'BRANCH'
  | 'UPDATE'
  | 'RECURSION'
  | 'DP'
  | 'COMPLETE';

export interface StepCodeExplanation {
  stepIndex: number;
  phase: StepPhase;
  phaseBg: string;
  activeLines: number[];
  snippetLines: Array<{ lineNum: number; text: string }>;
  codeExplanation: string;
  visualizerExplanation: string;
  variableDiffs: VariableDiff[];
  stackDelta?: { action: 'push' | 'pop'; entry: string };
  metricsDelta: { cmp: number; swp: number; ops: number };
}

const PHASE_BG: Record<StepPhase, string> = {
  INIT: '#ece6ff',
  COMPARE: '#fff4c2',
  SWAP: '#ffe0e0',
  LOOP: '#ddf0ff',
  BRANCH: '#ffe8d6',
  UPDATE: '#dcf8e5',
  RECURSION: '#ffe1ee',
  DP: '#d6c7ff',
  COMPLETE: '#8fe3a8',
};

function detectPhase(
  frame: ExecutionFrame,
  prevFrame: ExecutionFrame | undefined,
  totalFrames: number,
  joinedCode: string,
  swpDelta: number,
  cmpDelta: number,
  stackAction?: 'push' | 'pop'
): StepPhase {
  if (totalFrames > 1 && frame.stepIndex === totalFrames - 1) return 'COMPLETE';
  if (frame.stepIndex === 0 && !prevFrame) return 'INIT';
  if (swpDelta > 0 || frame.highlights.some((h) => h.role === 'swap')) return 'SWAP';
  if (frame.visualType === 'matrix' || /\bdp\[|\bmemo\b/i.test(joinedCode)) return 'DP';
  if (stackAction || /\b(dfs|recurse|helper|merge_sort|quick_sort)\(/i.test(joinedCode)) {
    return 'RECURSION';
  }
  if (cmpDelta > 0 || frame.highlights.some((h) => h.role === 'compare')) return 'COMPARE';
  if (/^\s*(if|else|elif|switch|match)\b/m.test(joinedCode)) return 'BRANCH';
  if (/^\s*(for|while|loop)\b/m.test(joinedCode)) return 'LOOP';
  return 'UPDATE';
}

function summarizeArrayChanges(
  prevArr: number[] | undefined,
  nextArr: number[] | undefined
): string | null {
  if (!nextArr) return null;
  if (!prevArr) {
    return `Array initialized with ${nextArr.length} element${nextArr.length === 1 ? '' : 's'}: [${nextArr.join(', ')}].`;
  }
  if (prevArr.length !== nextArr.length) {
    return `Array resized from ${prevArr.length} to ${nextArr.length} elements ([${nextArr.join(', ')}]).`;
  }
  const diffs: Array<{ idx: number; from: number; to: number }> = [];
  for (let i = 0; i < nextArr.length; i++) {
    if (prevArr[i] !== nextArr[i]) diffs.push({ idx: i, from: prevArr[i], to: nextArr[i] });
  }
  if (diffs.length === 0) return null;
  if (diffs.length === 2 && diffs[0].from === diffs[1].to && diffs[0].to === diffs[1].from) {
    return `Swapped index ${diffs[0].idx} (${diffs[0].from}) ↔ index ${diffs[1].idx} (${diffs[1].from}).`;
  }
  const shown = diffs.slice(0, 4).map((d) => `[${d.idx}]: ${d.from}→${d.to}`).join(', ');
  return `Updated ${diffs.length} slot${diffs.length === 1 ? '' : 's'}: ${shown}${diffs.length > 4 ? ', …' : ''}.`;
}

function summarizeMatrixChanges(
  prev: ExecutionFrame['matrixState'],
  next: ExecutionFrame['matrixState']
): string | null {
  if (!next) return null;
  if (!prev) return `Matrix initialized (${next.cells.length}×${next.cells[0]?.length ?? 0}).`;
  const changed: string[] = [];
  for (let r = 0; r < next.cells.length; r++) {
    const row = next.cells[r];
    for (let c = 0; c < row.length; c++) {
      if (prev.cells[r]?.[c] !== row[c]) {
        changed.push(`(${r},${c}): ${String(prev.cells[r]?.[c] ?? '∅')}→${String(row[c] ?? '∅')}`);
      }
    }
  }
  if (changed.length === 0) return null;
  return `DP cells written: ${changed.slice(0, 3).join(', ')}${changed.length > 3 ? ` (+${changed.length - 3} more)` : ''}.`;
}

function summarizeGraphChanges(
  prev: ExecutionFrame['graphState'],
  next: ExecutionFrame['graphState']
): string | null {
  if (!next) return null;
  const parts: string[] = [];
  const prevVisited = new Set(prev?.visited ?? []);
  const newlyVisited = (next.visited ?? []).filter((v) => !prevVisited.has(v));
  if (newlyVisited.length > 0) {
    parts.push(`visited ${newlyVisited.join(', ')}`);
  }
  const prevActiveEdges = new Set(
    (prev?.edges ?? []).filter((e) => e.active || e.selected).map((e) => `${e.from}->${e.to}`)
  );
  const newActiveEdges = next.edges.filter(
    (e) => (e.active || e.selected) && !prevActiveEdges.has(`${e.from}->${e.to}`)
  );
  if (newActiveEdges.length > 0) {
    parts.push(
      `highlighted edge${newActiveEdges.length === 1 ? '' : 's'} ${newActiveEdges
        .slice(0, 2)
        .map((e) => `${e.from}–${e.to}`)
        .join(', ')}`
    );
  }
  const qPrev = prev?.queueOrStack ?? [];
  const qNext = next.queueOrStack ?? [];
  if (qPrev.join(',') !== qNext.join(',')) {
    parts.push(`frontier queue/stack is now [${qNext.join(', ')}]`);
  }
  return parts.length > 0 ? `Graph update: ${parts.join('; ')}.` : null;
}

function summarizeTreeChanges(
  prev: ExecutionFrame['treeState'],
  next: ExecutionFrame['treeState']
): string | null {
  if (!next) return null;
  const parts: string[] = [];
  if (!prev) {
    parts.push(`tree initialized with ${next.nodes.length} node${next.nodes.length === 1 ? '' : 's'}`);
  } else if (prev.nodes.length !== next.nodes.length) {
    parts.push(`node count ${prev.nodes.length} → ${next.nodes.length}`);
  }
  const heapDiff = summarizeArrayChanges(prev?.heapArray, next.heapArray);
  if (heapDiff) parts.push(heapDiff.replace(/\.$/, ''));
  return parts.length > 0 ? `Tree update: ${parts.join('; ')}.` : null;
}

function buildCodeExplanation(
  phase: StepPhase,
  activeLines: number[],
  joinedCode: string,
  variableDiffs: VariableDiff[],
  stackDelta?: { action: 'push' | 'pop'; entry: string }
): string {
  const lineLabel =
    activeLines.length === 0
      ? 'current step'
      : activeLines.length === 1
      ? `line ${activeLines[0]}`
      : `lines ${activeLines[0]}–${activeLines[activeLines.length - 1]}`;

  const compactCode = joinedCode.trim().replace(/\s+/g, ' ').slice(0, 96);
  const diffHint =
    variableDiffs.length > 0
      ? ` Runtime state changes: ${variableDiffs
          .slice(0, 3)
          .map((d) => (d.kind === 'added' ? `${d.key}=${d.nextValue}` : `${d.key}: ${d.prevValue}→${d.nextValue}`))
          .join(', ')}.`
      : '';

  if (phase === 'COMPLETE') {
    return `Execution reaches completion at ${lineLabel}. All loops/recursions have finished and the final invariant holds.${diffHint}`;
  }
  if (phase === 'INIT') {
    return `Setup at ${lineLabel} (\`${compactCode}\`): initializes starting state and variables before iterating.${diffHint}`;
  }
  if (stackDelta?.action === 'push') {
    return `At ${lineLabel}, pushes \`${stackDelta.entry}\` onto the call stack to solve a smaller subproblem.${diffHint}`;
  }
  if (stackDelta?.action === 'pop') {
    return `At ${lineLabel}, returns from \`${stackDelta.entry}\` and pops its frame back to the caller.${diffHint}`;
  }
  if (phase === 'SWAP') {
    return `Executing ${lineLabel} (\`${compactCode}\`): reorders elements in memory so the algorithm moves closer to its target invariant.${diffHint}`;
  }
  if (phase === 'COMPARE') {
    return `Evaluating condition at ${lineLabel} (\`${compactCode}\`): tests the active elements/pointers to decide the next branch.${diffHint}`;
  }
  if (phase === 'DP') {
    return `Transition at ${lineLabel} (\`${compactCode}\`): combines previously solved subproblem values to fill the current state.${diffHint}`;
  }
  if (phase === 'LOOP') {
    return `Loop control at ${lineLabel} (\`${compactCode}\`): advances the iteration boundary or index pointer.${diffHint}`;
  }
  if (phase === 'BRANCH') {
    return `Branch check at ${lineLabel} (\`${compactCode}\`): chooses which execution path runs for the current input values.${diffHint}`;
  }
  return `Running ${lineLabel} (\`${compactCode}\`): updates program state and prepares the next transition.${diffHint}`;
}

function buildVisualizerExplanation(
  frame: ExecutionFrame,
  prevFrame: ExecutionFrame | undefined
): string {
  const parts: string[] = [];

  if (frame.narration) {
    parts.push(frame.narration);
  }

  const dataChange =
    summarizeArrayChanges(prevFrame?.arrayState, frame.arrayState) ??
    summarizeMatrixChanges(prevFrame?.matrixState, frame.matrixState) ??
    summarizeGraphChanges(prevFrame?.graphState, frame.graphState) ??
    summarizeTreeChanges(prevFrame?.treeState, frame.treeState);
  if (dataChange) parts.push(dataChange);

  const prevPtrs = prevFrame?.activePointers ?? {};
  const movedPtrs = Object.entries(frame.activePointers).filter(
    ([k, v]) => String(prevPtrs[k]) !== String(v)
  );
  if (movedPtrs.length > 0) {
    parts.push(
      `Pointers moved: ${movedPtrs
        .map(([k, v]) => (prevPtrs[k] !== undefined ? `${k}: ${prevPtrs[k]}→${v}` : `${k}=${v}`))
        .join(', ')}.`
    );
  }

  if (frame.highlights.length > 0) {
    const byRole = new Map<string, Array<string | number>>();
    for (const h of frame.highlights) {
      const list = byRole.get(h.role) ?? [];
      list.push(h.id);
      byRole.set(h.role, list);
    }
    const roleSummary = Array.from(byRole.entries())
      .slice(0, 3)
      .map(([role, ids]) => `${role} [${ids.slice(0, 4).join(', ')}${ids.length > 4 ? '…' : ''}]`)
      .join(', ');
    parts.push(`Stage highlights: ${roleSummary}.`);
  }

  return parts.join(' ');
}

export function explainExecutionStep(
  engine: AlgorithmEngine,
  frame: ExecutionFrame,
  prevFrame: ExecutionFrame | undefined,
  language: LanguageKey,
  totalFrames: number
): StepCodeExplanation {
  const allCodeLines = (engine.code[language] ?? '').split('\n');
  const rawLines = frame.lineMap?.[language] ?? [];
  const activeLines = rawLines
    .filter((ln) => ln >= 1 && ln <= allCodeLines.length)
    .sort((a, b) => a - b);

  const snippetLines = activeLines.map((lineNum) => ({
    lineNum,
    text: allCodeLines[lineNum - 1] ?? '',
  }));
  const joinedCode = snippetLines.map((l) => l.text).join('\n');

  const variableDiffs: VariableDiff[] = [];
  for (const [key, val] of Object.entries(frame.variables ?? {})) {
    const nextStr = String(val);
    const prevRaw = prevFrame?.variables?.[key];
    if (prevFrame === undefined || prevRaw === undefined) {
      variableDiffs.push({ key, nextValue: nextStr, kind: 'added' });
    } else if (String(prevRaw) !== nextStr) {
      variableDiffs.push({ key, prevValue: String(prevRaw), nextValue: nextStr, kind: 'changed' });
    }
  }

  const prevStack = prevFrame?.callStack ?? [];
  const nextStack = frame.callStack ?? [];
  let stackDelta: { action: 'push' | 'pop'; entry: string } | undefined;
  if (nextStack.length > prevStack.length) {
    stackDelta = { action: 'push', entry: nextStack[nextStack.length - 1] };
  } else if (nextStack.length < prevStack.length) {
    stackDelta = { action: 'pop', entry: prevStack[prevStack.length - 1] };
  }

  const metricsDelta = {
    cmp: Math.max(0, frame.metrics.comparisons - (prevFrame?.metrics.comparisons ?? 0)),
    swp: Math.max(0, frame.metrics.swaps - (prevFrame?.metrics.swaps ?? 0)),
    ops: Math.max(0, frame.metrics.operations - (prevFrame?.metrics.operations ?? 0)),
  };

  const phase = detectPhase(
    frame,
    prevFrame,
    totalFrames,
    joinedCode,
    metricsDelta.swp,
    metricsDelta.cmp,
    stackDelta?.action
  );

  return {
    stepIndex: frame.stepIndex,
    phase,
    phaseBg: PHASE_BG[phase],
    activeLines,
    snippetLines,
    codeExplanation: buildCodeExplanation(phase, activeLines, joinedCode, variableDiffs, stackDelta),
    visualizerExplanation: buildVisualizerExplanation(frame, prevFrame),
    variableDiffs,
    stackDelta,
    metricsDelta,
  };
}
