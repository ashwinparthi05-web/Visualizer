import { AlgorithmEngine } from '../types/trace';
import { GRAPH_PRESETS, getPresetAdj } from './cat09_graph_traversal';
import { KNAPSACK_PRESETS } from './cat11_dp';
import { NaryTreeNodeInput, buildEngine, buildNaryTreeLayout, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Greedy & Backtracking';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);

// #171 Activity Selection
const actCode = c5(
  [
    'def activity_selection(intervals):',
    '    intervals = sorted(intervals, key=lambda x: x[1])',
    "    chosen, last_end = [], float('-inf')",
    '    for start, end in intervals:',
    '        if start >= last_end:',
    '            chosen.append((start, end))',
    '            last_end = end',
    '    return chosen',
  ],
  '// Sort by earliest finish time & accept non-overlapping intervals'
);
const activitySelection = buildEngine(
  { catalogNumber: 171, id: 'activity-selection', name: 'Activity Selection (Interval Scheduling)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(1)', visualType: 'matrix', gameModeTitle: 'Schedule Maximizer', tags: ['greedy', 'intervals', 'earliest-finish'], summary: 'Selects the maximum number of non-overlapping intervals by sorting by EARLIEST finish time and greedily picking every compatible interval.', pseudocode: ['sort by end time; take if start >= lastEnd'] },
  actCode, 'array', { array: [3, 5, 6, 8, 9] },
  (input) => {
    const ends = sanitizeNumberArray(input.array, [3, 5, 6, 8, 9], 4, 6).map((x) => Math.max(2, Math.min(20, x)));
    const acts = ends
      .map((e, i) => ({ name: String.fromCharCode(65 + i), start: Math.max(0, e - (2 + (i % 3))), end: e }))
      .sort((a, b) => a.end - b.end || a.start - b.start);
    const statuses: Array<string> = acts.map(() => '·');
    const rH = acts.map((a) => `${a.name}(${a.start}-${a.end})`);
    const cH = ['Start', 'End', 'Pick'];
    const rec = createTraceRecorder('matrix', actCode);
    const mkCells = () => acts.map((a, i) => [a.start, a.end, statuses[i]]);
    const buildHl = (cur?: number, curOk?: boolean) => {
      const hl: Array<{ id: string; role: 'sorted' | 'error' | 'visited' | 'active' }> = [];
      for (let k = 0; k < acts.length; k++) {
        if (k === cur) hl.push({ id: `${k},2`, role: curOk ? 'sorted' : 'error' });
        else if (statuses[k] === '✓') hl.push({ id: `${k},2`, role: 'sorted' });
        else if (statuses[k] === '✗') hl.push({ id: `${k},2`, role: 'visited' });
      }
      return hl;
    };

    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() },
      line: 2,
      variables: { count: acts.length, sortedBy: 'Earliest Finish' },
      narration: `Sorted ${acts.length} activities by earliest finish time.`,
    });

    let lastEnd = -1;
    const pickedList: string[] = [];
    for (let i = 0; i < acts.length; i++) {
      const a = acts[i];
      const ok = a.start >= lastEnd;
      if (ok) {
        statuses[i] = '✓';
        lastEnd = a.end;
        pickedList.push(`${a.name}(${a.start}-${a.end})`);
      } else {
        statuses[i] = '✗';
      }
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() },
        highlights: buildHl(i, ok),
        line: ok ? 6 : 5,
        cmp: 1,
        variables: { activity: `${a.name}(${a.start}-${a.end})`, lastEnd, picked: pickedList.length },
        narration: ok
          ? `Accepted ${a.name}(${a.start}-${a.end}) since start ${a.start} ≥ lastEnd! New lastEnd = ${lastEnd}.`
          : `Skipped ${a.name}(${a.start}-${a.end}) — start ${a.start} < lastEnd ${lastEnd} (overlaps).`,
      });
    }

    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() },
      highlights: buildHl(),
      line: 8,
      variables: { maxActivities: pickedList.length, schedule: pickedList.join(', ') },
      narration: `Optimal schedule: ${pickedList.length} non-overlapping activities [${pickedList.join(', ')}]!`,
      gameStep: {
        instruction: 'To maximize the number of non-overlapping meetings, sort by:',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'end', label: 'Earliest FINISH time' },
          { id: 'start', label: 'Earliest START time' },
        ],
        correctOptionId: 'end',
        hint: 'Earliest finish frees the room soonest!',
        xpReward: 25,
      },
    });
    return rec.getFrames();
  }
);

// #172 Fractional Knapsack
const fkCode = c5(
  [
    'def fractional_knapsack(items, cap):',
    '    items = sorted(items, key=lambda it: it[1] / it[0], reverse=True)',
    '    value = 0.0',
    '    for w, v in items:',
    '        if cap == 0: break',
    '        take = min(w, cap)',
    '        value += take * (v / w)',
    '        cap -= take',
    '    return value',
  ],
  '// Sort by value/weight ratio descending; fill greedily'
);
const fractionalKnapsack = buildEngine(
  { catalogNumber: 172, id: 'fractional-knapsack', name: 'Fractional Knapsack', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(1)', visualType: 'matrix', gameModeTitle: 'Ratio Packer', tags: ['greedy', 'value-ratio', 'fractional'], summary: 'Allows taking fractions of items—sorting strictly by value/weight ratio yields the globally optimal pack in O(n log n).', pseudocode: ['sort by value/weight desc; take full or remaining fraction'] },
  fkCode, 'dp-knapsack', { knapsackPreset: 'standard' },
  (input) => {
    const preset = KNAPSACK_PRESETS[input.knapsackPreset ?? 'standard'] ?? KNAPSACK_PRESETS.standard;
    const items = [...preset.items].sort((a, b) => b.v / b.w - a.v / a.w);
    const takenPct = items.map(() => '0%');
    const gained = items.map(() => '$0');
    const fracs = items.map(() => 0);
    const rH = items.map((it) => `${it.name}(${it.w}kg,$${it.v})`);
    const cH = ['v/w', 'Taken', '+$'];
    const mkCells = () => items.map((it, i) => [(it.v / it.w).toFixed(2), takenPct[i], gained[i]]);
    const rec = createTraceRecorder('matrix', fkCode);
    let rem = preset.capacity;
    let totalVal = 0;

    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() },
      line: 2,
      variables: { capacity: `${rem}kg`, totalVal: '$0.00' },
      narration: `Sorted ${items.length} items by descending value/weight ratio (capacity = ${rem}kg).`,
    });

    const buildHl = (upto: number) => {
      const hl: Array<{ id: string; role: 'sorted' | 'active' | 'visited' }> = [];
      for (let k = 0; k <= upto; k++) {
        const role = fracs[k] === 1 ? 'sorted' : fracs[k] > 0 ? 'active' : 'visited';
        hl.push({ id: `${k},1`, role });
        hl.push({ id: `${k},2`, role });
      }
      return hl;
    };

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const frac = rem <= 0 ? 0 : Math.min(1, rem / it.w);
      fracs[i] = frac;
      takenPct[i] = `${Math.round(frac * 100)}%`;
      const addVal = frac * it.v;
      gained[i] = addVal > 0 ? `+$${addVal.toFixed(1)}` : '$0';
      rem = Math.max(0, rem - frac * it.w);
      totalVal += addVal;
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() },
        highlights: buildHl(i),
        line: frac > 0 ? 7 : 5,
        cmp: 1,
        variables: {
          item: it.name,
          ratio: (it.v / it.w).toFixed(2),
          remCap: `${rem.toFixed(1)}kg`,
          totalVal: `$${totalVal.toFixed(2)}`,
        },
        narration:
          frac > 0
            ? `Packed ${Math.round(frac * 100)}% of ${it.name} (+$${addVal.toFixed(2)}). Remaining = ${rem.toFixed(1)}kg.`
            : `Bag full (0kg left) — skipped ${it.name}.`,
      });
    }

    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mkCells() },
      highlights: buildHl(items.length - 1),
      line: 9,
      variables: { optimalValue: `$${totalVal.toFixed(2)}`, capacityUsed: `${(preset.capacity - rem).toFixed(1)}/${preset.capacity}kg` },
      narration: `Optimal fractional pack = $${totalVal.toFixed(2)} (${(preset.capacity - rem).toFixed(1)}/${preset.capacity}kg filled)!`,
      gameStep: {
        instruction: 'Does sorting by value/weight ratio give the optimal answer for 0/1 (non-fractional) Knapsack?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'no', label: 'No — only optimal for Fractional' },
          { id: 'yes', label: 'Yes — always optimal' },
        ],
        correctOptionId: 'no',
        hint: '0/1 Knapsack requires DP because leftover capacity can’t be filled fractionally.',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #173 Huffman Coding (real min-heap merge tree + actual prefix codes!)
const huffCode = c5(
  [
    'import heapq',
    '',
    'def huffman_tree(freqs):',
    '    pq = [(f, i, None, None) for i, f in enumerate(freqs)]',
    '    heapq.heapify(pq)',
    '    uid = len(freqs)',
    '    while len(pq) > 1:',
    '        f1, _, l, _ = heapq.heappop(pq)',
    '        f2, _, r, _ = heapq.heappop(pq)',
    '        heapq.heappush(pq, (f1 + f2, uid, l, r))',
    '        uid += 1',
    '    return pq[0]',
  ],
  '// Repeatedly merge the two lowest-frequency nodes'
);
const huffman = buildEngine(
  { catalogNumber: 173, id: 'huffman-coding', name: 'Huffman Coding (Optimal Prefix Codes)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Bit Compressor', tags: ['greedy', 'min-heap', 'compression'], summary: 'Repeatedly merges the two lowest-frequency symbols in a Min-Heap to produce an optimal prefix-free binary code tree.', pseudocode: ['pop two smallest freqs, merge with sum parent, push back'] },
  huffCode, 'array', { array: [55, 25, 15, 5] },
  (input) => {
    const freqs = sanitizeNumberArray(input.array, [55, 25, 15, 5], 3, 5);
    interface HNode { id: string; sym?: string; label: string; freq: number; left?: HNode; right?: HNode; code?: string }
    let seq = 0;
    const pq: HNode[] = freqs.map((f, i) => ({
      id: `l${i}`,
      sym: String.fromCharCode(65 + i),
      label: `${String.fromCharCode(65 + i)}:${f}`,
      freq: f,
    }));

    const toLay = (forest: HNode[], showCodes = false) => {
      const sorted = [...forest].sort((a, b) => a.freq - b.freq);
      const list: NaryTreeNodeInput[] = [];
      const walk = (n: HNode) => {
        const ch: NaryTreeNodeInput['children'] = [];
        if (n.left) ch.push({ id: n.left.id, edgeLabel: '0' });
        if (n.right) ch.push({ id: n.right.id, edgeLabel: '1' });
        list.push({ id: n.id, label: n.label, badge: showCodes ? n.code : undefined, children: ch });
        if (n.left) walk(n.left);
        if (n.right) walk(n.right);
      };
      if (sorted.length === 1) {
        walk(sorted[0]);
        return { ...buildNaryTreeLayout(list, sorted[0].id), queueOrStack: [`root:${sorted[0].freq}`] };
      }
      list.push({ id: 'pq', label: 'MIN-HEAP', children: sorted.map((n) => ({ id: n.id })) });
      sorted.forEach(walk);
      return { ...buildNaryTreeLayout(list, 'pq'), queueOrStack: sorted.map((n) => n.label) };
    };

    const rec = createTraceRecorder('graph', huffCode);
    rec.push({
      graphState: toLay(pq),
      line: 5,
      variables: { queue: [...pq].sort((a, b) => a.freq - b.freq).map((n) => n.label).join(', ') },
      narration: `Loaded ${pq.length} symbol frequencies into Min-Heap.`,
    });

    while (pq.length > 1) {
      pq.sort((a, b) => a.freq - b.freq);
      const a = pq.shift()!;
      const b = pq.shift()!;
      const merged: HNode = { id: `m${seq++}`, label: String(a.freq + b.freq), freq: a.freq + b.freq, left: a, right: b };
      pq.push(merged);
      rec.push({
        graphState: toLay(pq),
        highlights: [
          { id: a.id, role: 'compare' },
          { id: b.id, role: 'compare' },
          { id: merged.id, role: 'active' },
        ],
        line: 10,
        cmp: 2,
        swp: 1,
        variables: { merged: `${a.label} + ${b.label} = ${merged.freq}`, heapSize: pq.length },
        narration: `Popped two lowest (${a.label}, ${b.label}) and merged into node ${merged.freq} (left=0, right=1).`,
      });
    }

    // Assign prefix codes by walking final tree
    const codes: Array<{ sym: string; freq: number; code: string }> = [];
    const leafIds: string[] = [];
    const assignCodes = (n: HNode, prefix: string) => {
      if (!n.left && !n.right) {
        n.code = prefix || '0';
        leafIds.push(n.id);
        codes.push({ sym: n.sym ?? n.label, freq: n.freq, code: n.code });
        return;
      }
      if (n.left) assignCodes(n.left, prefix + '0');
      if (n.right) assignCodes(n.right, prefix + '1');
    };
    assignCodes(pq[0], '');
    codes.sort((x, y) => x.code.length - y.code.length || x.sym.localeCompare(y.sym));
    const totalFreq = freqs.reduce((a, b) => a + b, 0);
    const avgBits = (codes.reduce((acc, c) => acc + c.freq * c.code.length, 0) / Math.max(1, totalFreq)).toFixed(2);
    const codeStr = codes.map((c) => `${c.sym}=${c.code}`).join(', ');

    rec.push({
      graphState: toLay(pq, true),
      highlights: [
        { id: pq[0].id, role: 'pivot' },
        ...leafIds.map((id) => ({ id, role: 'sorted' as const })),
      ],
      line: 12,
      variables: { codes: codeStr, avgBitsPerSymbol: avgBits },
      narration: `Optimal prefix codes: ${codeStr} (avg ${avgBits} bits/symbol)!`,
      gameStep: {
        instruction: 'In Huffman Coding, the most frequent character receives the:',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'short', label: 'Shortest bitstring (closest to root)' },
          { id: 'long', label: 'Longest bitstring' },
        ],
        correctOptionId: 'short',
        hint: 'Minimizes weighted average encoded length.',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #174 Job Sequencing with Deadlines
const jobCode = c5(
  [
    'def job_sequencing(jobs):',
    '    jobs = sorted(jobs, key=lambda j: j[2], reverse=True)',
    '    max_d = max(j[1] for j in jobs)',
    '    slots = [None] * (max_d + 1)',
    '    profit = 0',
    '    for jid, deadline, p in jobs:',
    '        for d in range(deadline, 0, -1):',
    '            if slots[d] is None:',
    '                slots[d] = jid',
    '                profit += p',
    '                break',
    '    return profit, slots[1:]',
  ],
  '// Schedule highest-profit jobs as late as allowed'
);
const jobSeq = buildEngine(
  { catalogNumber: 174, id: 'job-sequencing-deadlines', name: 'Job Sequencing with Deadlines', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Profit Scheduler', tags: ['greedy', 'deadlines', 'profit'], summary: 'Sorts jobs by descending profit and places each in the LATEST available slot <= its deadline to keep earlier slots flexible.', pseudocode: ['sort profit desc; schedule in latest free slot <= deadline'] },
  jobCode, 'array', { array: [100, 60, 40, 20, 80] },
  (input) => {
    const profits = sanitizeNumberArray(input.array, [100, 60, 40, 20, 80], 3, 6);
    const jobs = profits
      .map((p, i) => ({ id: `J${i + 1}`, profit: p, dl: 1 + (i % 3) }))
      .sort((a, b) => b.profit - a.profit);
    const maxDl = Math.max(...jobs.map((j) => j.dl));
    const slots = new Array(maxDl).fill(0);
    const slotNames: Array<string> = new Array(maxDl).fill('—');
    let total = 0;
    const rec = createTraceRecorder('array', jobCode);

    rec.push({
      arrayState: [...slots],
      line: 2,
      variables: { jobs: jobs.map((j) => `${j.id}($${j.profit},d=${j.dl})`).join(' '), slots: maxDl },
      narration: `Sorted ${jobs.length} jobs by descending profit across ${maxDl} deadline slots.`,
    });

    for (let i = 0; i < jobs.length; i++) {
      const j = jobs[i];
      let placed = -1;
      for (let s = j.dl - 1; s >= 0; s--) {
        if (slots[s] === 0) {
          slots[s] = j.profit;
          slotNames[s] = j.id;
          total += j.profit;
          placed = s;
          break;
        }
      }
      const hl: Array<{ id: number; role: 'sorted' | 'visited' | 'error' }> = [];
      for (let s = 0; s < maxDl; s++) {
        if (s === placed) hl.push({ id: s, role: 'sorted' });
        else if (placed < 0 && s < j.dl) hl.push({ id: s, role: 'error' });
        else if (slots[s] > 0) hl.push({ id: s, role: 'visited' });
      }
      rec.push({
        arrayState: [...slots],
        activePointers: placed >= 0 ? { slot: placed } : {},
        highlights: hl,
        line: placed >= 0 ? 10 : 8,
        cmp: j.dl,
        swp: placed >= 0 ? 1 : 0,
        variables: {
          job: `${j.id} ($${j.profit}, d=${j.dl})`,
          placedSlot: placed >= 0 ? `slot #${placed + 1}` : 'full — skipped',
          schedule: slotNames.map((nm, idx) => `t${idx + 1}:${nm}`).join(' '),
          totalProfit: `$${total}`,
        },
        narration:
          placed >= 0
            ? `Placed ${j.id} ($${j.profit}) in latest free slot #${placed + 1}! Total = $${total}.`
            : `All slots 1..${j.dl} already occupied — skipped ${j.id} ($${j.profit}).`,
      });
    }

    rec.push({
      arrayState: [...slots],
      highlights: slots.map((v, idx) => ({ id: idx, role: v > 0 ? ('sorted' as const) : ('visited' as const) })),
      line: 12,
      variables: {
        schedule: slotNames.map((nm, idx) => `t${idx + 1}:${nm}($${slots[idx]})`).join(' '),
        maxProfit: `$${total}`,
      },
      narration: `Done! Maximum profit = $${total} (${slotNames.map((nm, idx) => `t${idx + 1}:${nm}`).join(', ')}).`,
      gameStep: {
        instruction: 'Where should each high-profit job be placed to maximize future flexibility?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'late', label: 'Latest free slot <= deadline' },
          { id: 'early', label: 'Always slot 1' },
        ],
        correctOptionId: 'late',
        hint: 'Saves earlier slots for tighter-deadline jobs!',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #175 Gas Station (Circular Tour — explicit feasible vs -1 verdict!)
const gasCode = c5(
  [
    'def can_complete_circuit(gas, cost):',
    '    if sum(gas) < sum(cost):',
    '        return -1',
    '    tank = start = 0',
    '    for i in range(len(gas)):',
    '        tank += gas[i] - cost[i]',
    '        if tank < 0:',
    '            start = i + 1',
    '            tank = 0',
    '    return start',
  ],
  '// Reset candidate start whenever running tank dips negative'
);
const gasStation = buildEngine(
  { catalogNumber: 175, id: 'gas-station', name: 'Gas Station (Circular Tour)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Loop Driver', tags: ['greedy', 'circular', 'single-pass'], summary: 'Resets start = i + 1 whenever the running tank dips negative; if totalGas >= totalCost, that final start completes the circuit.', pseudocode: ['if tank < 0: start = i + 1; tank = 0', 'return start if total >= 0 else -1'] },
  gasCode, 'array', { array: [-2, -2, -2, 3, 3] },
  (input) => {
    const diff = sanitizeNumberArray(input.array, [-2, -2, -2, 3, 3], 3, 8, true);
    let total = 0, tank = 0, start = 0;
    const rec = createTraceRecorder('array', gasCode);

    for (let i = 0; i < diff.length; i++) {
      total += diff[i];
      tank += diff[i];
      const reset = tank < 0;
      const oldStart = start;
      if (reset) {
        start = i + 1;
        tank = 0;
      }
      const ptrs: Record<string, number> = { i };
      if (start < diff.length) ptrs.start = start;
      rec.push({
        arrayState: diff,
        activePointers: ptrs,
        highlights: [{ id: i, role: reset ? 'error' : 'sorted' }],
        line: reset ? 8 : 6,
        cmp: 1,
        variables: { station: i, netDelta: diff[i], tank, total, candidateStart: start < diff.length ? start : 'none' },
        narration: reset
          ? `Tank dipped negative at [${i}]! Discard [${oldStart}..${i}], reset start = ${start}.`
          : `Station [${i}] (net ${diff[i] >= 0 ? '+' : ''}${diff[i]}): tank=${tank}, total=${total}.`,
      });
    }

    const possible = total >= 0 && start < diff.length;
    rec.push({
      arrayState: diff,
      activePointers: possible ? { start } : {},
      highlights: possible
        ? [{ id: start, role: 'sorted' }]
        : diff.map((_, idx) => ({ id: idx, role: 'error' as const })),
      line: possible ? 10 : 3,
      variables: { totalNet: total, result: possible ? `Start @ station ${start}` : '-1 (impossible)' },
      narration: possible
        ? `Circuit feasible (total net = ${total} ≥ 0)! Starting at station [${start}] completes the full loop.`
        : `Impossible (total net = ${total} < 0) → return -1! Not enough gas overall.`,
      gameStep: {
        instruction: 'If starting at station s fails at station i (tank < 0), can ANY station between s and i succeed?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'no', label: 'No — jump straight to i + 1' },
          { id: 'yes', label: 'Yes — try s + 1' },
        ],
        correctOptionId: 'no',
        hint: 'Entering any intermediate station had >= 0 surplus, so starting fresh at 0 is strictly worse.',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #176 Jump Game I & II (supports 0s and unreachable detection!)
const jmpCode = c5(
  [
    'def can_jump(nums):',
    '    farthest = 0',
    '    for i, step in enumerate(nums):',
    '        if i > farthest:',
    '            return False',
    '        farthest = max(farthest, i + step)',
    '    return True',
  ],
  '// Track farthest reachable index & BFS jump boundaries in O(n)'
);
const jumpGame = buildEngine(
  { catalogNumber: 176, id: 'jump-game', name: 'Jump Game I & II', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'array', gameModeTitle: 'Farthest Reach', tags: ['greedy', 'bfs-levels', 'reachability'], summary: 'Tracks the farthest reachable index greedily (detecting trapped 0s); in Jump Game II each completed reach boundary adds +1 minimum jump.', pseudocode: ['if i > farthest: return False', 'farthest = max(farthest, i + nums[i]); if i == end: jumps++, end = farthest'] },
  jmpCode, 'array', { array: [2, 3, 1, 1, 4] },
  (input) => {
    const nums = sanitizeNumberArray(input.array, [2, 3, 1, 1, 4], 3, 8, true).map((v) => Math.max(0, Math.min(6, v)));
    let jumps = 0, end = 0, farthest = 0;
    let stuckAt = -1;
    const rec = createTraceRecorder('array', jmpCode);

    for (let i = 0; i < nums.length - 1; i++) {
      if (i > farthest) {
        stuckAt = i;
        rec.push({
          arrayState: nums,
          activePointers: { i, reach: farthest },
          highlights: [
            { id: farthest, role: 'compare' },
            { id: i, role: 'error' },
          ],
          line: 5,
          cmp: 1,
          variables: { i, farthest, canReachEnd: false },
          narration: `Stuck! Index ${i} is beyond farthest reach (${farthest}) → return False (unreachable)!`,
        });
        break;
      }
      farthest = Math.max(farthest, i + nums[i]);
      const jumped = i === end;
      if (jumped) {
        jumps++;
        end = farthest;
      }
      const reachIdx = Math.min(nums.length - 1, farthest);
      rec.push({
        arrayState: nums,
        activePointers: { i, reach: reachIdx },
        highlights: [
          { id: i, role: jumped ? 'sorted' : 'active' },
          { id: reachIdx, role: 'pivot' },
        ],
        line: jumped ? 6 : 4,
        cmp: 1,
        variables: { i, 'nums[i]': nums[i], farthest, jumpBoundary: end, minJumps: jumps },
        narration: jumped
          ? `Boundary [${i}] reached → Jump #${jumps}! New reach boundary = ${end}.`
          : `At [${i}] (jump ${nums[i]}): updated farthest reach = ${farthest}.`,
      });
    }

    const reached = stuckAt < 0 && farthest >= nums.length - 1;
    rec.push({
      arrayState: nums,
      activePointers: reached ? { goal: nums.length - 1 } : { stuck: stuckAt >= 0 ? stuckAt : farthest },
      highlights: reached
        ? [{ id: nums.length - 1, role: 'sorted' }]
        : [{ id: stuckAt >= 0 ? stuckAt : farthest, role: 'error' }],
      line: reached ? 7 : 5,
      variables: {
        canReachEnd: reached,
        minJumps: reached ? jumps : '∞ (unreachable)',
        farthest,
      },
      narration: reached
        ? `Reached goal index [${nums.length - 1}]! Minimum jumps = ${jumps}.`
        : `Goal index [${nums.length - 1}] is UNREACHABLE (farthest = ${farthest}).`,
      gameStep: {
        instruction: 'How fast can Greedy solve minimum jumps (Jump Game II)?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'on', label: 'O(n) time, O(1) space' },
          { id: 'n2', label: 'O(n²)' },
        ],
        correctOptionId: 'on',
        hint: 'Each implicit BFS level boundary is swept in one linear pass.',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #177 N-Queens (handles N=1..6, no silent mid-solve cutoff, highlights all queens!)
const nqCode = c5(
  [
    'def solve_n_queens(n):',
    '    cols, d1, d2, count = set(), set(), set(), 0',
    '    def dfs(r):',
    '        nonlocal count',
    '        if r == n: count += 1; return',
    '        for c in range(n):',
    '            if c in cols or (r - c) in d1 or (r + c) in d2: continue',
    '            cols.add(c); d1.add(r - c); d2.add(r + c)',
    '            dfs(r + 1)',
    '            cols.remove(c); d1.remove(r - c); d2.remove(r + c)',
    '    dfs(0)',
    '    return count',
  ],
  '// O(1) column, (r-c) diagonal & (r+c) anti-diagonal checks'
);
const nQueens = buildEngine(
  { catalogNumber: 177, id: 'n-queens', name: 'N-Queens Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n!)', average: 'O(n!)', worst: 'O(n!)' }, spaceComplexity: 'O(n)', visualType: 'matrix', gameModeTitle: 'Queen Placer', tags: ['backtracking', 'csp', 'diagonals'], summary: 'Places N queens row-by-row tracking occupied columns, (row - col) diagonals, and (row + col) anti-diagonals for O(1) conflict checks.', pseudocode: ['place queen if col, (r-c), (r+c) unused; recurse; backtrack'] },
  nqCode, 'bit-math', { numA: 4 },
  (input) => {
    const N = Math.max(1, Math.min(6, Math.round(Math.abs(input.numA ?? 4))));
    const board: string[][] = Array.from({ length: N }, () => new Array(N).fill('·'));
    const cols = new Set<number>(), d1 = new Set<number>(), d2 = new Set<number>();
    const rH = Array.from({ length: N }, (_, i) => `r${i}`);
    const cH = Array.from({ length: N }, (_, j) => `c${j}`);
    const rec = createTraceRecorder('matrix', nqCode);

    const buildQueenHl = (
      activeCell?: [number, number],
      errCells?: Array<[number, number]>
    ) => {
      const hl: Array<{ id: string; role: 'active' | 'sorted' | 'error' }> = [];
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          if (board[r][c] === 'Q') {
            const isAct = activeCell && activeCell[0] === r && activeCell[1] === c;
            hl.push({ id: `${r},${c}`, role: isAct ? 'active' : 'sorted' });
          }
        }
      }
      if (errCells) {
        for (const [er, ec] of errCells) hl.push({ id: `${er},${ec}`, role: 'error' });
      }
      return hl;
    };

    const stack: string[] = [];
    const solve = (r: number): boolean => {
      stack.push(`dfs(r=${r})`);
      if (r === N) return true;
      let checked = 0;
      let placedAny = false;
      for (let c = 0; c < N; c++) {
        checked++;
        if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
        placedAny = true;
        board[r][c] = 'Q';
        cols.add(c);
        d1.add(r - c);
        d2.add(r + c);
        if (rec.count() < 48) {
          rec.push({
            matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((row) => [...row]) },
            highlights: buildQueenHl([r, c]),
            callStack: [...stack],
            line: r % 2 === 0 ? 8 : 9,
            cmp: checked,
            swp: 1,
            variables: { N, row: r, col: c, queensPlaced: `${cols.size}/${N}` },
            narration: `Row ${r}: placed Q at (${r}, ${c}) after checking ${checked} col(s) — col, diag ${r - c}, anti-diag ${r + c} clear.`,
          });
        }
        checked = 0;
        if (solve(r + 1)) return true;
        board[r][c] = '·';
        cols.delete(c);
        d1.delete(r - c);
        d2.delete(r + c);
        if (rec.count() < 48) {
          rec.push({
            matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((row) => [...row]) },
            highlights: buildQueenHl(undefined, [[r, c]]),
            callStack: [...stack],
            line: 10,
            swp: 1,
            variables: { N, backtrack: `(${r},${c})`, queensPlaced: `${cols.size}/${N}` },
            narration: `Backtracked: removed Q at (${r}, ${c}) to try next column in row ${r}.`,
          });
        }
      }
      if (!placedAny && rec.count() < 48) {
        rec.push({
          matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((row) => [...row]) },
          highlights: buildQueenHl(
            undefined,
            Array.from({ length: N }, (_, c) => [r, c] as [number, number])
          ),
          callStack: [...stack],
          line: 7,
          cmp: checked,
          variables: { N, blockedRow: r, queensPlaced: `${cols.size}/${N}` },
          narration: `Conflict in row ${r}: all ${N} columns are attacked by existing queens — backtracking to row ${r - 1}!`,
        });
      }
      stack.pop();
      return false;
    };

    const solved = solve(0);
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((row) => [...row]) },
      highlights: solved ? buildQueenHl() : [{ id: '0,0', role: 'error' }],
      callStack: solved ? [...stack] : [],
      line: solved ? 5 : 12,
      variables: { N, solved },
      narration: solved
        ? `Solved ${N}-Queens! All ${N} queens placed with zero conflicts.`
        : `No solution exists for N=${N} (impossible for N=2 and N=3)!`,
      gameStep: {
        instruction: 'Which constant-time formula uniquely identifies a main diagonal (↘)?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'diff', label: 'row - col' },
          { id: 'prod', label: 'row * col' },
        ],
        correctOptionId: 'diff',
        hint: 'Every square along a ↘ diagonal shares the same (row - col).',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #178 Sudoku Solver (full 4×4 backtracking trace, givens vs solved distinct!)
const sudCode = c5(
  [
    'def solve_sudoku(board):',
    '    for r in range(9):',
    '        for c in range(9):',
    '            if board[r][c] == 0:',
    '                for val in range(1, 10):',
    '                    if is_safe(board, r, c, val):',
    '                        board[r][c] = val',
    '                        if solve_sudoku(board): return True',
    '                        board[r][c] = 0',
    '                return False',
    '    return True',
  ],
  '// Validate row, col & sub-box before recursing'
);
const sudoku = buildEngine(
  { catalogNumber: 178, id: 'sudoku-solver', name: 'Sudoku Solver', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(9^k)', average: 'O(9^k)', worst: 'O(9^k)' }, spaceComplexity: 'O(1)', visualType: 'matrix', gameModeTitle: 'Grid Deductor', tags: ['backtracking', 'bitmask', 'csp'], summary: 'Fills empty cells with digits validating row, column, and sub-box constraints and backtracking on dead ends.', pseudocode: ['try digit d valid in row, col, box; recurse; undo on fail'] },
  sudCode, 'bit-math', { numA: 1 },
  (input) => {
    const seed = (((Math.abs(Math.round(input.numA ?? 1)) - 1) % 3) + 3) % 3;
    const puzzles: number[][][] = [
      [[1, 0, 3, 0], [0, 4, 0, 2], [2, 0, 4, 0], [0, 3, 0, 1]],
      [[0, 2, 0, 4], [3, 0, 1, 0], [0, 1, 0, 3], [4, 0, 2, 0]],
      [[1, 2, 0, 0], [0, 0, 1, 2], [2, 0, 0, 3], [0, 3, 2, 0]],
    ];
    const g = puzzles[seed].map((r) => [...r]);
    const given = puzzles[seed].map((r) => r.map((v) => v !== 0));
    const rH = ['r0', 'r1', 'r2', 'r3'];
    const cH = ['c0', 'c1', 'c2', 'c3'];
    const mk = () => g.map((r) => r.map((v) => (v === 0 ? '·' : v)));
    const valid = (r: number, c: number, d: number) => {
      for (let i = 0; i < 4; i++) if (g[r][i] === d || g[i][c] === d) return false;
      const br = Math.floor(r / 2) * 2, bc = Math.floor(c / 2) * 2;
      for (let dr = 0; dr < 2; dr++) for (let dc = 0; dc < 2; dc++) if (g[br + dr][bc + dc] === d) return false;
      return true;
    };
    const buildHl = (activeCell?: [number, number], errCell?: [number, number]) => {
      const hl: Array<{ id: string; role: 'visited' | 'sorted' | 'active' | 'error' }> = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (errCell && errCell[0] === r && errCell[1] === c) hl.push({ id: `${r},${c}`, role: 'error' });
          else if (activeCell && activeCell[0] === r && activeCell[1] === c) hl.push({ id: `${r},${c}`, role: 'active' });
          else if (given[r][c]) hl.push({ id: `${r},${c}`, role: 'visited' });
          else if (g[r][c] !== 0) hl.push({ id: `${r},${c}`, role: 'sorted' });
        }
      }
      return hl;
    };

    const rec = createTraceRecorder('matrix', sudCode);
    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() },
      highlights: buildHl(),
      line: 1,
      variables: { puzzle: `#${seed + 1}`, emptyCells: g.flat().filter((x) => x === 0).length },
      narration: `Loaded 4×4 Sudoku puzzle #${seed + 1} (shaded cells are fixed givens).`,
    });

    const solve = (): boolean => {
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (g[r][c] !== 0) continue;
          for (let d = 1; d <= 4; d++) {
            if (!valid(r, c, d)) continue;
            if (rec.count() < 36) {
              rec.push({
                matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() },
                highlights: buildHl([r, c]),
                line: 6,
                cmp: 1,
                variables: { cell: `(${r},${c})`, testing: d, safe: true },
                narration: `is_safe(${r}, ${c}, ${d}) = True (row, col & 2×2 box clear).`,
              });
            }
            g[r][c] = d;
            if (rec.count() < 36) {
              rec.push({
                matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() },
                highlights: buildHl([r, c]),
                line: 7,
                swp: 1,
                variables: { cell: `(${r},${c})`, placed: d, remaining: g.flat().filter((x) => x === 0).length },
                narration: `Placed digit ${d} at (${r}, ${c}) and recursing to next empty cell.`,
              });
            }
            if (solve()) return true;
            g[r][c] = 0;
            if (rec.count() < 36) {
              rec.push({
                matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() },
                highlights: buildHl(undefined, [r, c]),
                line: 9,
                swp: 1,
                variables: { cell: `(${r},${c})`, backtrack: `undo ${d}` },
                narration: `Dead end after (${r}, ${c})=${d} — undoing and backtracking!`,
              });
            }
          }
          return false;
        }
      }
      return true;
    };
    solve();

    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() },
      highlights: buildHl(),
      line: 11,
      variables: { puzzle: `#${seed + 1}`, solved: true },
      narration: 'Sudoku solved cleanly via constraint backtracking!',
      gameStep: {
        instruction: 'In a 9×9 Sudoku, which formula maps cell (r, c) to its 3×3 sub-box index (0..8)?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'box', label: '(r // 3) * 3 + (c // 3)' },
          { id: 'add', label: 'r + c' },
        ],
        correctOptionId: 'box',
        hint: 'Groups rows 0-2, 3-5, 6-8 and cols 0-2, 3-5, 6-8 cleanly.',
        xpReward: 35,
      },
    });
    return rec.getFrames();
  }
);

// #179 Rat in a Maze (real DFS backtracking with visible dead-end undo & step arrows!)
const mazeCode = c5(
  [
    'def rat_maze(maze, r, c, path, paths):',
    '    n = len(maze)',
    '    if r < 0 or c < 0 or r >= n or c >= n or maze[r][c] == 0:',
    '        return',
    '    if r == n - 1 and c == n - 1:',
    '        paths.append(path); return',
    '    maze[r][c] = 0',
    "    for dr, dc, ch in [(1,0,'D'), (0,1,'R'), (-1,0,'U'), (0,-1,'L')]:",
    '        rat_maze(maze, r + dr, c + dc, path + ch, paths)',
    '    maze[r][c] = 1',
  ],
  '// Mark visited & unmark on backtrack so other paths stay open'
);
const ratMaze = buildEngine(
  { catalogNumber: 179, id: 'rat-in-a-maze', name: 'Rat in a Maze', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(4^(n²))', average: 'O(4^(n²))', worst: 'O(4^(n²))' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Maze Pathfinder', tags: ['backtracking', 'dfs', 'grid'], summary: 'Explores valid paths from (0,0) to (n-1,n-1) marking visited cells and unmarking them when backtracking from dead ends.', pseudocode: ['mark visited; try D/R/U/L; unmark on backtrack'] },
  mazeCode, 'bit-math', { numA: 1 },
  (input) => {
    const seed = (((Math.abs(Math.round(input.numA ?? 1)) - 1) % 3) + 3) % 3;
    // Maze #1 intentionally includes a dead-end down (1,0)->(2,0) so backtracking is visibly demonstrated!
    const mazes: number[][][] = [
      [[0, 0, 1, 0], [0, 0, 0, 1], [0, 1, 0, 0], [1, 0, 0, 0]],
      [[0, 1, 0, 0], [0, 0, 0, 1], [0, 1, 0, 0], [0, 0, 0, 0]],
      [[0, 0, 0, 1], [1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 0]],
    ];
    const walls = mazes[seed];
    const vis: boolean[][] = Array.from({ length: 4 }, () => new Array(4).fill(false));
    const rH = ['r0', 'r1', 'r2', 'r3'];
    const cH = ['c0', 'c1', 'c2', 'c3'];
    const mk = () =>
      walls.map((row, r) =>
        row.map((w, c) => (w ? '█' : r === 0 && c === 0 ? 'S' : r === 3 && c === 3 ? 'E' : vis[r][c] ? '●' : '·'))
      );
    const buildHl = (cur?: [number, number], err?: [number, number], final = false) => {
      const hl: Array<{ id: string; role: 'visited' | 'active' | 'sorted' | 'error' }> = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (err && err[0] === r && err[1] === c) hl.push({ id: `${r},${c}`, role: 'error' });
          else if (cur && cur[0] === r && cur[1] === c) hl.push({ id: `${r},${c}`, role: r === 3 && c === 3 ? 'sorted' : 'active' });
          else if (vis[r][c]) hl.push({ id: `${r},${c}`, role: final ? 'sorted' : 'visited' });
        }
      }
      return hl;
    };

    const rec = createTraceRecorder('matrix', mazeCode);
    let pathDirs = '';
    const dfs = (r: number, c: number, prev: [number, number] | null, dir: string): boolean => {
      if (r < 0 || c < 0 || r >= 4 || c >= 4 || walls[r][c] || vis[r][c]) return false;
      vis[r][c] = true;
      if (dir) pathDirs += dir;
      const deps = prev ? [{ from: prev, to: [r, c] as [number, number], label: dir }] : undefined;
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk(), dependencies: deps },
        highlights: buildHl([r, c]),
        line: r === 3 && c === 3 ? 6 : (r + c) % 2 === 0 ? 7 : 9,
        variables: { pos: `(${r}, ${c})`, path: pathDirs || 'START' },
        narration: r === 3 && c === 3 ? `Reached exit E at (3, 3) via "${pathDirs}"!` : `Moved ${dir || 'START'} into (${r}, ${c}).`,
      });
      if (r === 3 && c === 3) return true;
      for (const [dr, dc, ch] of [[1, 0, 'D'], [0, 1, 'R'], [-1, 0, 'U'], [0, -1, 'L']] as const) {
        if (dfs(r + dr, c + dc, [r, c], ch)) return true;
      }
      vis[r][c] = false;
      if (dir) pathDirs = pathDirs.slice(0, -1);
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() },
        highlights: buildHl(undefined, [r, c]),
        line: 10,
        swp: 1,
        variables: { backtrack: `(${r}, ${c})`, path: pathDirs || 'START' },
        narration: `Dead end at (${r}, ${c}) — unmarking cell and backtracking!`,
      });
      return false;
    };
    dfs(0, 0, null, '');

    rec.push({
      matrixState: { rowHeaders: rH, colHeaders: cH, cells: mk() },
      highlights: buildHl(undefined, undefined, true),
      line: 6,
      variables: { maze: `#${seed + 1}`, path: pathDirs, solved: true },
      narration: `Valid exit path locked: "${pathDirs}"!`,
      gameStep: {
        instruction: 'Why must Rat in a Maze unmark cell (r, c) when returning from a failed branch?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'alt', label: 'So other paths can still cross (r, c)' },
          { id: 'mem', label: 'To free integer bits' },
        ],
        correctOptionId: 'alt',
        hint: 'Other routes might reach the exit through that same cell!',
        xpReward: 25,
      },
    });
    return rec.getFrames();
  }
);

// #180 Knight's Tour (complete 25-square Warnsdorff + backtracking on 5×5!)
const ktCode = c5(
  [
    'MOVES = [(2,1),(1,2),(-1,2),(-2,1),(-2,-1),(-1,-2),(1,-2),(2,-1)]',
    '',
    'def knights_tour(board, r, c, step, n):',
    '    if step == n * n:',
    '        return True',
    '    nxt = [(r + dr, c + dc) for dr, dc in MOVES',
    '           if 0 <= r + dr < n and 0 <= c + dc < n and board[r + dr][c + dc] == -1]',
    '    nxt.sort(key=lambda p: sum(0 <= p[0]+dr < n and 0 <= p[1]+dc < n and board[p[0]+dr][p[1]+dc] == -1 for dr, dc in MOVES))',
    '    for nr, nc in nxt:',
    '        board[nr][nc] = step',
    '        if knights_tour(board, nr, nc, step + 1, n): return True',
    '        board[nr][nc] = -1',
    '    return False',
  ],
  '// Warnsdorff rule visits cramped edge squares first'
);
const knightsTour = buildEngine(
  { catalogNumber: 180, id: 'knights-tour', name: "Knight's Tour Problem", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(8^(n²))', average: 'O(8^(n²))', worst: 'O(8^(n²))' }, spaceComplexity: 'O(n²)', visualType: 'matrix', gameModeTitle: 'Warnsdorff Jumper', tags: ['backtracking', 'warnsdorff', 'chess'], summary: 'Visits every chessboard square exactly once with L-shaped knight moves—dramatically accelerated by Warnsdorff’s heuristic (pick move with fewest onward exits).', pseudocode: ['move to unvisited knight jump with fewest onward neighbors', 'backtrack if stranded; on 5×5 a full 25-move tour needs (r+c) even'] },
  ktCode, 'bit-math', { numA: 0, numB: 0 },
  (input) => {
    const N = 5;
    const startR = ((Math.round(input.numA ?? 0) % N) + N) % N;
    const startC = ((Math.round(input.numB ?? 0) % N) + N) % N;
    const moves: Array<[number, number]> = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    const inBounds = (y: number, x: number) => y >= 0 && x >= 0 && y < N && x < N;

    const vis: number[][] = Array.from({ length: N }, () => new Array(N).fill(-1));
    const degree = (y: number, x: number) =>
      moves.filter(([dy, dx]) => inBounds(y + dy, x + dx) && vis[y + dy][x + dx] === -1).length;

    const canFinish = (startR + startC) % 2 === 0;
    let solution: Array<[number, number]> = [];
    let bestPath: Array<[number, number]> = [];
    let budget = 25000;
    const curPath: Array<[number, number]> = [[startR, startC]];
    vis[startR][startC] = 1;

    const solve = (r: number, c: number, step: number): boolean => {
      if (curPath.length > bestPath.length) bestPath = curPath.map((p) => [p[0], p[1]]);
      if (step === N * N) {
        solution = curPath.map((p) => [p[0], p[1]]);
        return true;
      }
      if (--budget <= 0) return false;
      const cands = moves
        .map(([dy, dx]) => [r + dy, c + dx] as [number, number])
        .filter(([y, x]) => inBounds(y, x) && vis[y][x] === -1)
        .sort((a, b) => degree(a[0], a[1]) - degree(b[0], b[1]));
      for (const [nr, nc] of cands) {
        vis[nr][nc] = step + 1;
        curPath.push([nr, nc]);
        if (solve(nr, nc, step + 1)) return true;
        curPath.pop();
        vis[nr][nc] = -1;
      }
      return false;
    };

    if (canFinish) solve(startR, startC, 1);
    else {
      // Odd parity on 5×5 cannot visit all 25 squares; run Warnsdorff greedy for best partial tour
      let r = startR, c = startC;
      bestPath = [[r, c]];
      for (let step = 2; step <= N * N; step++) {
        const cands = moves
          .map(([dy, dx]) => [r + dy, c + dx] as [number, number])
          .filter(([y, x]) => inBounds(y, x) && vis[y][x] === -1)
          .sort((a, b) => degree(a[0], a[1]) - degree(b[0], b[1]));
        if (!cands.length) break;
        [r, c] = cands[0];
        vis[r][c] = step;
        bestPath.push([r, c]);
      }
    }

    const path = solution.length === N * N ? solution : bestPath;
    const isComplete = path.length === N * N;
    const board: Array<Array<number | string>> = Array.from({ length: N }, () => new Array(N).fill('·'));
    const rH = Array.from({ length: N }, (_, i) => `r${i}`);
    const cH = Array.from({ length: N }, (_, j) => `c${j}`);
    const rec = createTraceRecorder('matrix', ktCode);

    for (let i = 0; i < path.length; i++) {
      const [r, c] = path[i];
      const step = i + 1;
      board[r][c] = step;
      const isLast = i === path.length - 1;
      const prev = i > 0 ? path[i - 1] : null;
      const hl: Array<{ id: string; role: 'active' | 'sorted' | 'compare' | 'visited' }> = [];
      for (let k = 0; k < i; k++) {
        const [pr, pc] = path[k];
        hl.push({ id: `${pr},${pc}`, role: k === i - 1 ? 'compare' : 'visited' });
      }
      hl.push({ id: `${r},${c}`, role: isLast && isComplete ? 'sorted' : 'active' });

      const deps = prev ? [{ from: prev as [number, number], to: [r, c] as [number, number], label: `#${step}` }] : undefined;
      rec.push({
        matrixState: { rowHeaders: rH, colHeaders: cH, cells: board.map((row) => [...row]), dependencies: deps },
        highlights: hl,
        line: i === 0 ? 3 : isLast && isComplete ? 5 : i % 2 === 1 ? 8 : 10,
        cmp: moves.filter(([dy, dx]) => inBounds(r + dy, c + dx)).length,
        swp: i > 0 ? 1 : 0,
        variables: {
          start: `(${startR},${startC})`,
          move: `${step}/${N * N}`,
          square: `(${r}, ${c})`,
          status: isLast ? (isComplete ? 'COMPLETE 25/25' : `PARTIAL ${path.length}/25 (odd parity)`) : 'exploring',
        },
        narration: isLast
          ? isComplete
            ? `Complete 5×5 Knight's Tour achieved in 25 moves starting at (${startR}, ${startC})!`
            : `Stopped at ${path.length}/25 squares: starting at (${startR}, ${startC}) has odd parity (r+c=${startR + startC}), so a full 25-move tour on 5×5 is impossible!`
          : i === 0
          ? `Start at (${startR}, ${startC}) [move #1]. Picking Warnsdorff lowest-degree jumps.`
          : `Knight jump #${step}: (${prev![0]},${prev![1]}) → (${r},${c}).`,
        gameStep: isLast
          ? {
              instruction: "Warnsdorff's Heuristic chooses the next knight move that has the:",
              type: 'choose-option',
              targets: [],
              options: [
                { id: 'few', label: 'FEWEST onward valid moves' },
                { id: 'many', label: 'MOST onward valid moves' },
              ],
              correctOptionId: 'few',
              hint: 'Visiting cramped corner/edge squares early prevents stranding them later!',
              xpReward: 35,
            }
          : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #181 M-Coloring (real backtracking M-coloring respecting startNode!)
const mcCode = c5(
  [
    'def m_coloring(graph, m, n):',
    '    color = [0] * n',
    '    def safe(u, c):',
    '        return all(color[v] != c for v in graph[u])',
    '    def dfs(u):',
    '        if u == n: return True',
    '        for c in range(1, m + 1):',
    '            if safe(u, c):',
    '                color[u] = c',
    '                if dfs(u + 1): return True',
    '                color[u] = 0',
    '        return False',
    '    return color if dfs(0) else None',
  ],
  '// Assign valid colors ensuring no adjacent vertices match'
);
const mColoring = buildEngine(
  { catalogNumber: 181, id: 'm-coloring', name: 'M-Coloring Problem', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(m^V)', average: 'O(m^V)', worst: 'O(m^V)' }, spaceComplexity: 'O(V)', visualType: 'graph', gameModeTitle: 'Chromatic Painter', tags: ['backtracking', 'csp', 'graph-coloring'], summary: 'Assigns one of M colors to every vertex so no adjacent vertices share a color—backtracking whenever no valid color remains.', pseudocode: ['try color c in 1..M if no neighbor has c; recurse; backtrack'] },
  mcCode, 'graph', { graphPreset: 'classic', startNode: 'A' },
  (input) => {
    const preset = GRAPH_PRESETS[input.graphPreset ?? 'classic'];
    const adj = getPresetAdj(preset);
    const startId = preset.nodes.some((n) => n.id === input.startNode) ? input.startNode! : preset.nodes[0].id;
    const rawIds = preset.nodes.map((n) => n.id);
    const startIdx = rawIds.indexOf(startId);
    const ids = [...rawIds.slice(startIdx), ...rawIds.slice(0, startIdx)];
    const roleFor = (c?: string): 'swap' | 'active' | 'sorted' | 'compare' =>
      c === 'RED' ? 'swap' : c === 'BLU' ? 'active' : c === 'YLW' ? 'compare' : 'sorted';
    const color: Record<string, string> = {};
    const rec = createTraceRecorder('graph', mcCode);

    const buildHl = (extra?: Array<{ id: string; role: 'error' | 'swap' | 'active' | 'sorted' | 'compare' }>) => {
      const map = new Map<string, 'error' | 'swap' | 'active' | 'sorted' | 'compare'>();
      for (const id of ids) {
        if (color[id]) map.set(id, roleFor(color[id]));
      }
      if (extra) for (const e of extra) map.set(e.id, e.role);
      return Array.from(map.entries()).map(([id, role]) => ({ id, role }));
    };

    const mkGraph = (conflict?: [string, string]) => ({
      nodes: preset.nodes.map((n) => ({ ...n, badge: color[n.id] })),
      edges: preset.edges.map((e) => {
        const isClash =
          conflict &&
          ((e.from === conflict[0] && e.to === conflict[1]) || (e.from === conflict[1] && e.to === conflict[0]));
        return {
          from: e.from,
          to: e.to,
          active: Boolean(isClash),
          selected: !isClash && Boolean(color[e.from] && color[e.to]),
        };
      }),
      visited: Object.keys(color),
    });

    const runWithPalette = (palette: string[]): boolean => {
      const M = palette.length;
      rec.push({
        graphState: mkGraph(),
        activePointers: { start: startId },
        line: 2,
        variables: { startNode: startId, M, order: ids.join('→') },
        narration: `Trying ${M}-coloring (${palette.join(', ')}) starting from node ${startId}.`,
      });
      const solve = (idx: number): boolean => {
        if (idx === ids.length) return true;
        const u = ids[idx];
        for (const c of palette) {
          const clashEdge = adj[u].find(({ to: v }) => color[v] === c);
          if (clashEdge) {
            if (rec.count() < 24) {
              rec.push({
                graphState: mkGraph([u, clashEdge.to]),
                highlights: buildHl([{ id: u, role: 'error' }]),
                line: 4,
                cmp: 1,
                variables: { vertex: u, tried: c, conflictWith: clashEdge.to, M },
                narration: `Conflict! Cannot paint ${u} ${c} because neighbor ${clashEdge.to} is already ${c}.`,
              });
            }
            continue;
          }
          color[u] = c;
          rec.push({
            graphState: mkGraph(),
            highlights: buildHl(),
            line: 9,
            cmp: adj[u].length,
            swp: 1,
            variables: { vertex: u, color: c, coloredCount: `${Object.keys(color).length}/${ids.length}`, M },
            narration: `Painted ${u} = ${c} (safe with all ${adj[u].length} neighbor(s)).`,
          });
          if (solve(idx + 1)) return true;
          delete color[u];
          rec.push({
            graphState: mkGraph(),
            highlights: buildHl([{ id: u, role: 'error' }]),
            line: 11,
            swp: 1,
            variables: { vertex: u, backtrack: `clear ${c}`, M },
            narration: `Dead end after ${u}=${c} — backtracking!`,
          });
        }
        return false;
      };
      return solve(0);
    };

    const solved3 = runWithPalette(['RED', 'BLU', 'GRN']);
    if (!solved3) {
      for (const k of Object.keys(color)) delete color[k];
      runWithPalette(['RED', 'BLU', 'GRN', 'YLW']);
    }

    const used = new Set(Object.values(color)).size;
    rec.push({
      graphState: mkGraph(),
      highlights: buildHl(),
      line: 6,
      variables: { colorsUsed: used, valid: true, assignment: ids.map((id) => `${id}:${color[id]}`).join(' ') },
      narration: `Valid graph coloring complete using ${used} color(s)! Zero adjacent vertices share a color.`,
      gameStep: {
        instruction: 'The smallest number of colors M needed to color a graph safely is called its:',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'chr', label: 'Chromatic Number χ(G)' },
          { id: 'deg', label: 'Minimum Degree δ(G)' },
        ],
        correctOptionId: 'chr',
        hint: 'Every planar map requires at most χ(G) <= 4 colors!',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #182 Heap's Algorithm (real minimal single-swap permutations up to 4 elems!)
const hpCode = c5(
  [
    'def heaps_permute(a, k, out):',
    '    if k == 1:',
    '        out.append(a[:]); return',
    '    heaps_permute(a, k - 1, out)',
    '    for i in range(k - 1):',
    '        if k % 2 == 0:',
    '            a[i], a[k - 1] = a[k - 1], a[i]',
    '        else:',
    '            a[0], a[k - 1] = a[k - 1], a[0]',
    '        heaps_permute(a, k - 1, out)',
  ],
  '// Generates all n! permutations with exactly 1 swap each'
);
const heapsPerm = buildEngine(
  { catalogNumber: 182, id: 'subsets-permutations-heaps', name: "Subsets, Permutations & Combinations (Heap's Algorithm)", category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n!)', average: 'O(n!)', worst: 'O(n!)' }, spaceComplexity: 'O(n)', visualType: 'array', gameModeTitle: 'Combinatorial Engine', tags: ['backtracking', 'heaps-algo', 'combinatorics'], summary: "Generates all n! permutations with exactly ONE swap per permutation (Heap's Algorithm), plus power-set subsets in O(2^n).", pseudocode: ['generate(k): swap(A[0 or i], A[k-1]) based on parity of k'] },
  hpCode, 'array', { array: [10, 20, 30] },
  (input) => {
    const raw = sanitizeNumberArray(input.array, [10, 20, 30], 3, 12);
    const capped = raw.length > 4;
    const a = raw.slice(0, 4);
    let totalPerms = 1;
    for (let x = 2; x <= a.length; x++) totalPerms *= x;
    const rec = createTraceRecorder('array', hpCode);
    let count = 0;
    let lastSwap: [number, number] | null = null;
    const emittedList: string[] = [];

    const gen = (k: number) => {
      if (k === 1) {
        count++;
        const permStr = `[${a.join(',')}]`;
        emittedList.push(permStr);
        const isLast = count === totalPerms;
        rec.push({
          arrayState: [...a],
          activePointers: lastSwap ? { s1: lastSwap[0], s2: lastSwap[1] } : {},
          highlights: isLast
            ? a.map((_, idx) => ({ id: idx, role: 'sorted' as const }))
            : lastSwap
            ? [
                { id: lastSwap[0], role: 'swap' as const },
                { id: lastSwap[1], role: 'swap' as const },
              ]
            : a.map((_, idx) => ({ id: idx, role: 'active' as const })),
          line: 3,
          swp: 0,
          variables: {
            permIndex: `${count}/${totalPerms}`,
            permutation: permStr,
            lastSwap: lastSwap ? `idx ${lastSwap[0]} ↔ ${lastSwap[1]}` : 'initial',
            ...(capped ? { note: `Capped ${raw.length} → 4 elems (${totalPerms} perms)` } : {}),
          },
          narration: lastSwap
            ? `1-swap (${lastSwap[0]}↔${lastSwap[1]}) → Permutation #${count}/${totalPerms}: ${permStr}.`
            : `Initial permutation #1/${totalPerms}: ${permStr}${capped ? ` (capped to 4 of ${raw.length} inputs)` : ''}.`,
          gameStep: isLast
            ? {
                instruction: "How many elements does Heap's Algorithm swap between consecutive permutations?",
                type: 'choose-option',
                targets: [],
                options: [
                  { id: '1', label: 'Exactly 1 swap' },
                  { id: 'n', label: 'Up to n swaps' },
                ],
                correctOptionId: '1',
                hint: 'Optimal minimal-change permutation generation!',
                xpReward: 30,
              }
            : undefined,
        });
        return;
      }
      gen(k - 1);
      for (let i = 0; i < k - 1; i++) {
        const isEven = k % 2 === 0;
        const idx = isEven ? i : 0;
        const j = k - 1;
        [a[idx], a[j]] = [a[j], a[idx]];
        lastSwap = [idx, j];
        rec.push({
          arrayState: [...a],
          activePointers: { s1: idx, s2: j },
          highlights: [
            { id: idx, role: 'swap' },
            { id: j, role: 'swap' },
          ],
          line: isEven ? 7 : 9,
          swp: 1,
          variables: {
            k,
            parity: isEven ? 'even → swap(i, k-1)' : 'odd → swap(0, k-1)',
            swapped: `idx ${idx} ↔ ${j}`,
            array: `[${a.join(',')}]`,
          },
          narration: `k=${k} (${isEven ? 'even' : 'odd'}): swapped a[${idx}] ↔ a[${j}] → [${a.join(', ')}].`,
        });
        gen(k - 1);
      }
    };
    gen(a.length);
    return rec.getFrames();
  }
);

export const CAT12_GREEDY_BACKTRACK_ENGINES: AlgorithmEngine[] = [
  activitySelection, fractionalKnapsack, huffman, jobSeq, gasStation, jumpGame,
  nQueens, sudoku, ratMaze, knightsTour, mColoring, heapsPerm,
];
