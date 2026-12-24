import { AlgorithmEngine, FrameHighlight } from '../types/trace';
import { NaryTreeNodeInput, buildEngine, buildNaryTreeLayout, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'String Matching, Alignment & Compression';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);

// #183 Naive String Matching
const naiveCode = c5(
  [
    'def naive_search(text, pat):',
    '    n, m = len(text), len(pat)',
    '    hits = []',
    '    for i in range(n - m + 1):',
    '        j = 0',
    '        while j < m and text[i + j] == pat[j]:',
    '            j += 1',
    '        if j == m:',
    '            hits.append(i)',
    '    return hits',
  ],
  '// Slide pattern 1 char at a time: O(n * m) worst case'
);
const naiveMatch = buildEngine(
  { catalogNumber: 183, id: 'naive-string-matching', name: 'Naive String Matching', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n·m)' }, spaceComplexity: 'O(1)', visualType: 'string', gameModeTitle: 'Sliding Tape', tags: ['baseline', 'brute-force', 'pattern'], summary: 'Slides the pattern across the text one index at a time checking character-by-character from scratch on every shift.', pseudocode: ['for i in 0..n-m: compare text[i..i+m] with pattern'] },
  naiveCode, 'string-match', { text: 'ABABCABAB', pattern: 'ABAB' },
  (input) => {
    const text = (input.text ?? 'ABABCABAB').toUpperCase().replace(/[^A-Z0-9$]/g, '').slice(0, 14) || 'ABABCABAB';
    const pat = (input.pattern ?? 'ABAB').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'ABAB';
    const rec = createTraceRecorder('string', naiveCode);
    const hits: number[] = [];

    if (pat.length > text.length) {
      rec.push({
        line: 10,
        variables: { text, pattern: pat, offset: 0, output: 'No match (pattern longer than text)' },
        narration: `Pattern "${pat}" (len=${pat.length}) is longer than text "${text}" (len=${text.length}) — 0 shifts possible.`,
      });
      return rec.getFrames();
    }

    const maxShift = text.length - pat.length;
    for (let i = 0; i <= maxShift; i++) {
      let j = 0;
      while (j < pat.length && text[i + j] === pat[j]) j++;
      const hit = j === pat.length;
      if (hit) hits.push(i);
      const hl: FrameHighlight[] = [];
      for (let k = 0; k < j; k++) {
        hl.push({ id: String(i + k), role: hit ? 'sorted' : 'compare' });
        hl.push({ id: `p${k}`, role: hit ? 'sorted' : 'compare' });
      }
      if (!hit) {
        hl.push({ id: String(i + j), role: 'error' });
        hl.push({ id: `p${j}`, role: 'error' });
      }

      rec.push({
        activePointers: { i, ...(hit ? {} : { 'i+j': i + j }) },
        highlights: hl,
        line: hit ? 9 : j > 0 ? 7 : 6,
        cmp: hit ? pat.length : j + 1,
        variables: {
          text,
          pattern: pat,
          offset: i,
          compared: hit ? pat.length : j + 1,
          hits: hits.length ? `[${hits.join(', ')}]` : '[]',
        },
        narration: hit
          ? `Shift i=${i}: all ${pat.length} chars matched! Added ${i} to hits = [${hits.join(', ')}].`
          : `Shift i=${i}: matched ${j} char(s), then mismatch text[${i + j}]='${text[i + j]}' ≠ pat[${j}]='${pat[j]}'.`,
        gameStep:
          i === Math.min(1, maxShift)
            ? {
                instruction: `At shift i=${i} in "${text}", does "${pat}" match?`,
                type: 'choose-option',
                targets: [i],
                options: [
                  { id: 'no', label: 'Mismatch — shift +1' },
                  { id: 'yes', label: 'Exact Match' },
                ],
                correctOptionId: hit ? 'yes' : 'no',
                hint: `Compare window "${text.slice(i, i + pat.length)}" vs "${pat}".`,
                xpReward: 20,
              }
            : undefined,
      });
    }

    const finalHl: FrameHighlight[] = [];
    for (const h of hits) {
      for (let k = 0; k < pat.length; k++) finalHl.push({ id: String(h + k), role: 'sorted' });
    }
    rec.push({
      highlights: finalHl,
      line: 10,
      variables: {
        text,
        pattern: '',
        output: hits.length ? `Matches at index [${hits.join(', ')}]` : 'No match found',
      },
      narration: hits.length
        ? `Done! Found ${hits.length} match(es) at [${hits.join(', ')}].`
        : `Done! Pattern "${pat}" was not found in "${text}".`,
    });
    return rec.getFrames();
  }
);

// #184 KMP
const kmpCode = c5(
  [
    'def kmp_search(text, pat):',
    '    lps = [0] * len(pat)',
    '    length, i = 0, 1',
    '    while i < len(pat):',
    '        if pat[i] == pat[length]:',
    '            length += 1; lps[i] = length; i += 1',
    '        elif length > 0:',
    '            length = lps[length - 1]',
    '        else:',
    '            i += 1',
    '    i = j = 0',
    '    while i < len(text):',
    '        if text[i] == pat[j]:',
    '            i += 1; j += 1',
    '            if j == len(pat): return i - j',
    '        elif j > 0:',
    '            j = lps[j - 1]',
    '        else:',
    '            i += 1',
    '    return -1',
  ],
  '// LPS table eliminates rewinding text pointer i'
);
const kmp = buildEngine(
  { catalogNumber: 184, id: 'kmp-search', name: 'Knuth-Morris-Pratt (KMP)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' }, spaceComplexity: 'O(m)', visualType: 'string', gameModeTitle: 'LPS Jumper', tags: ['lps-table', 'linear-time', 'no-rewind'], summary: 'Precomputes Longest Proper Prefix-Suffix (LPS) table so mismatches jump j = lps[j-1] without EVER rewinding text pointer i.', pseudocode: ['build lps[0..m-1]', 'on mismatch: j ← lps[j-1] (i never decreases!)'] },
  kmpCode, 'string-match', { text: 'ABABDABACABAB', pattern: 'ABAB' },
  (input) => {
    const text = (input.text ?? 'ABABDABACABAB').toUpperCase().replace(/[^A-Z0-9$]/g, '').slice(0, 14) || 'ABABDABACABAB';
    const pat = (input.pattern ?? 'ABAB').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'ABAB';
    const lps = new Array(pat.length).fill(0);
    const rec = createTraceRecorder('string', kmpCode);

    // Phase 1: LPS table construction
    rec.push({
      arrayState: [...lps],
      highlights: [{ id: 'a0', role: 'visited' }],
      line: 2,
      variables: { text, pattern: pat, offset: 0, auxLabel: 'Phase 1: LPS Table (lps[0] = 0)' },
      narration: `Initialized LPS table for "${pat}": [${lps.join(', ')}].`,
    });
    for (let i = 1, len = 0; i < pat.length; ) {
      if (pat[i] === pat[len]) {
        lps[i] = ++len;
        rec.push({
          arrayState: [...lps],
          highlights: [
            { id: `p${len - 1}`, role: 'sorted' },
            { id: `p${i}`, role: 'sorted' },
            { id: `a${i}`, role: 'pivot' },
          ],
          line: 6,
          cmp: 1,
          ops: 1,
          variables: { text, pattern: pat, offset: 0, i, length: len, auxLabel: 'Building LPS Table' },
          narration: `pat[${i}]=='${pat[i]}' matches prefix pat[${len - 1}] → lps[${i}] = ${len}.`,
        });
        i++;
      } else if (len > 0) {
        const old = len;
        len = lps[len - 1];
        rec.push({
          arrayState: [...lps],
          highlights: [{ id: `a${old - 1}`, role: 'active' }, { id: `p${i}`, role: 'compare' }],
          line: 8,
          cmp: 1,
          variables: { text, pattern: pat, offset: 0, i, length: `${old}→${len}`, auxLabel: 'Building LPS Table' },
          narration: `LPS mismatch at pat[${i}]='${pat[i]}' → fallback length ${old} → lps[${old - 1}]=${len}.`,
        });
      } else {
        lps[i] = 0;
        rec.push({
          arrayState: [...lps],
          highlights: [{ id: `a${i}`, role: 'visited' }, { id: `p${i}`, role: 'compare' }],
          line: 10,
          cmp: 1,
          variables: { text, pattern: pat, offset: 0, i, auxLabel: 'Building LPS Table' },
          narration: `No prefix match for pat[${i}]='${pat[i]}' → lps[${i}] = 0.`,
        });
        i++;
      }
    }

    if (pat.length > text.length) {
      rec.push({
        arrayState: [...lps],
        line: 20,
        variables: { text, pattern: pat, offset: 0, auxLabel: 'LPS Table', output: 'No match (pattern longer than text)' },
        narration: `Pattern "${pat}" is longer than text "${text}" — 0 matches.`,
      });
      return rec.getFrames();
    }

    // Phase 2: Full linear KMP scan (never truncated!)
    let i = 0, j = 0;
    const hits: number[] = [];
    let asked = false;
    let runStart = -1;
    let runLen = 0;

    const flushMatchRun = () => {
      if (runLen > 0 && runStart >= 0 && j < pat.length) {
        const hl: FrameHighlight[] = [];
        for (let k = 0; k < j; k++) {
          hl.push({ id: String(i - j + k), role: 'compare' });
          hl.push({ id: `p${k}`, role: 'compare' });
        }
        hl.push({ id: 'a0', role: 'visited' });
        rec.push({
          arrayState: [...lps],
          activePointers: { i: Math.min(text.length - 1, i - 1) },
          highlights: hl,
          line: 14,
          cmp: runLen,
          variables: { text, pattern: pat, offset: Math.max(0, i - j), i, j, auxLabel: 'LPS Table (matching)' },
          narration: `Matched prefix "${pat.slice(0, j)}" ending before text[${i}] (i=${i}, j=${j}).`,
        });
      }
      runStart = -1;
      runLen = 0;
    };

    while (i < text.length) {
      if (text[i] === pat[j]) {
        if (runStart < 0) runStart = i;
        runLen++;
        i++;
        j++;
        if (j === pat.length) {
          const matchedAt = i - j;
          hits.push(matchedAt);
          const hl: FrameHighlight[] = [];
          for (let k = 0; k < pat.length; k++) {
            hl.push({ id: String(matchedAt + k), role: 'sorted' });
            hl.push({ id: `p${k}`, role: 'sorted' });
          }
          hl.push({ id: `a${pat.length - 1}`, role: 'pivot' });
          rec.push({
            arrayState: [...lps],
            activePointers: { i: Math.min(text.length - 1, i - 1) },
            highlights: hl,
            line: 15,
            cmp: runLen,
            variables: {
              text,
              pattern: pat,
              offset: matchedAt,
              auxLabel: 'LPS Table',
              hits: `[${hits.join(', ')}]`,
              output: `MATCH @ ${matchedAt}`,
            },
            narration: `Exact match found at index ${matchedAt}! Continuing scan with j = lps[${pat.length - 1}] = ${lps[pat.length - 1]}.`,
          });
          j = lps[j - 1];
          runStart = -1;
          runLen = 0;
        }
      } else if (j > 0) {
        flushMatchRun();
        const oldJ = j;
        j = lps[j - 1];
        const askNow = !asked;
        if (askNow) asked = true;
        rec.push({
          arrayState: [...lps],
          activePointers: { i },
          highlights: [
            { id: String(i), role: 'error' },
            { id: `p${oldJ}`, role: 'error' },
            { id: `a${oldJ - 1}`, role: 'active' },
          ],
          line: 17,
          cmp: 1,
          variables: {
            text,
            pattern: pat,
            offset: Math.max(0, i - j),
            i,
            fallback: `j: ${oldJ} → ${j}`,
            auxLabel: 'LPS Fallback Jump',
          },
          narration: `Mismatch at text[${i}]='${text[i]}' ≠ pat[${oldJ}]='${pat[oldJ]}': i stays at ${i}, j jumps ${oldJ} → lps[${oldJ - 1}]=${j}!`,
          gameStep: askNow
            ? {
                instruction: 'On a mismatch inside KMP, how does the text pointer i move?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: 'never', label: 'i NEVER rewinds backward' },
                  { id: 'back', label: 'i resets to shift + 1' },
                ],
                correctOptionId: 'never',
                hint: 'Only pattern pointer j falls back via lps[j - 1]!',
                xpReward: 35,
              }
            : undefined,
        });
      } else {
        rec.push({
          arrayState: [...lps],
          activePointers: { i },
          highlights: [
            { id: String(i), role: 'error' },
            { id: 'p0', role: 'error' },
            { id: 'a0', role: 'visited' },
          ],
          line: 19,
          cmp: 1,
          variables: { text, pattern: pat, offset: i, i, j: 0, auxLabel: 'LPS Table' },
          narration: `text[${i}]='${text[i]}' ≠ pat[0]='${pat[0]}' with j=0 → advance i to ${i + 1}.`,
        });
        i++;
      }
    }

    const finalHl: FrameHighlight[] = [];
    for (const h of hits) {
      for (let k = 0; k < pat.length; k++) finalHl.push({ id: String(h + k), role: 'sorted' });
    }
    lps.forEach((_, idx) => finalHl.push({ id: `a${idx}`, role: 'visited' }));
    rec.push({
      arrayState: [...lps],
      highlights: finalHl,
      line: 20,
      variables: {
        text,
        pattern: '',
        auxLabel: 'Final LPS Table',
        output: hits.length ? `Matches at [${hits.join(', ')}]` : 'No match found',
      },
      narration: `KMP complete in O(n + m)! ${hits.length ? `Found matches at [${hits.join(', ')}].` : 'No matches found.'}`,
      gameStep: !asked
        ? {
            instruction: 'On a mismatch inside KMP, how does the text pointer i move?',
            type: 'choose-option',
            targets: [],
            options: [
              { id: 'never', label: 'i NEVER rewinds backward' },
              { id: 'back', label: 'i resets to shift + 1' },
            ],
            correctOptionId: 'never',
            hint: 'Only pattern pointer j falls back via lps[j - 1]!',
            xpReward: 35,
          }
        : undefined,
    });
    return rec.getFrames();
  }
);

// #185 Rabin-Karp (true O(1) rolling hash matching codeBank base=256, mod=101!)
const rkCode = c5(
  [
    'def rabin_karp(text, pat, base=256, mod=101):',
    '    n, m = len(text), len(pat)',
    '    h = pow(base, m - 1, mod)',
    '    ph = th = 0',
    '    for i in range(m):',
    '        ph = (ph * base + ord(pat[i])) % mod',
    '        th = (th * base + ord(text[i])) % mod',
    '    for i in range(n - m + 1):',
    '        if ph == th and text[i:i + m] == pat:',
    '            return i',
    '        if i < n - m:',
    '            th = ((th - ord(text[i]) * h) * base + ord(text[i + m])) % mod',
    '    return -1',
  ],
  '// Rolling hash comparison filters mismatches in O(1)'
);
const rk = buildEngine(
  { catalogNumber: 185, id: 'rabin-karp', name: 'Rabin-Karp (Rolling Hash Search)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n·m)' }, spaceComplexity: 'O(1)', visualType: 'string', gameModeTitle: 'Hash Window Match', tags: ['rolling-hash', 'multi-pattern', 'fingerprint'], summary: 'Compares O(1) rolling hashes between pattern and sliding text window, verifying characters only when hashes collide/match.', pseudocode: ['compute hash(pat) and initial window hash', 'slide updating hash in O(1); verify chars only on hash match'] },
  rkCode, 'string-match', { text: 'ABCGEEKGEEK', pattern: 'GEEK' },
  (input) => {
    const text = (input.text ?? 'ABCGEEKGEEK').toUpperCase().replace(/[^A-Z0-9$]/g, '').slice(0, 14) || 'ABCGEEKGEEK';
    const pat = (input.pattern ?? 'GEEK').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'GEEK';
    const BASE = 256;
    const MOD = 101;
    const rec = createTraceRecorder('string', rkCode);

    if (pat.length > text.length) {
      rec.push({
        line: 13,
        variables: { text, pattern: pat, offset: 0, output: 'No match (pattern longer than text)' },
        narration: `Pattern "${pat}" is longer than text "${text}" — 0 shifts.`,
      });
      return rec.getFrames();
    }

    const m = pat.length;
    const n = text.length;
    let h = 1;
    for (let i = 0; i < m - 1; i++) h = (h * BASE) % MOD;
    let ph = 0;
    let th = 0;
    for (let i = 0; i < m; i++) {
      ph = (ph * BASE + pat.charCodeAt(i)) % MOD;
      th = (th * BASE + text.charCodeAt(i)) % MOD;
    }

    rec.push({
      arrayState: [ph, th],
      highlights: [
        { id: 'a0', role: 'pivot' },
        { id: 'a1', role: 'active' },
      ],
      line: 7,
      ops: m,
      variables: {
        text,
        pattern: pat,
        offset: 0,
        base: BASE,
        mod: MOD,
        h,
        auxLabel: `[patternHash, windowHash] (base=${BASE}, mod=${MOD})`,
      },
      narration: `Initialized hashes: h = ${BASE}^${m - 1} mod ${MOD} = ${h}, hash("${pat}") = ${ph}, initial window "${text.slice(0, m)}" = ${th}.`,
    });

    const hits: number[] = [];
    let collisions = 0;
    const maxShift = n - m;
    for (let i = 0; i <= maxShift; i++) {
      const sub = text.slice(i, i + m);
      const hashEq = th === ph;
      const hit = hashEq && sub === pat;
      if (hit) hits.push(i);
      else if (hashEq) collisions++;

      const hl: FrameHighlight[] = [
        { id: 'a0', role: 'pivot' },
        { id: 'a1', role: hit ? 'sorted' : hashEq ? 'active' : 'compare' },
      ];
      for (let k = 0; k < m; k++) {
        hl.push({ id: String(i + k), role: hit ? 'sorted' : hashEq ? 'active' : 'compare' });
        hl.push({ id: `p${k}`, role: hit ? 'sorted' : hashEq ? 'active' : 'visited' });
      }

      const nextTh =
        i < maxShift
          ? (((th - text.charCodeAt(i) * h) * BASE + text.charCodeAt(i + m)) % MOD + MOD) % MOD
          : th;

      rec.push({
        arrayState: [ph, th],
        activePointers: { i },
        highlights: hl,
        line: hashEq ? 9 : 12,
        cmp: hit ? m : 1,
        variables: {
          text,
          pattern: pat,
          offset: i,
          auxLabel: `[patternHash, windowHash] (${ph} vs ${th})`,
          roll: i < maxShift ? `-${text[i]} +${text[i + m]} → next=${nextTh}` : 'end',
          output: hit ? `MATCH @ ${i}` : hashEq ? `SPURIOUS HIT @ ${i}` : `skip (hash ${th}≠${ph})`,
        },
        narration: hit
          ? `Hash match (${th}==${ph}) & verified "${sub}" == "${pat}" at index ${i}!`
          : hashEq
          ? `Spurious hash collision (${th}==${ph}) at ${i}, but "${sub}" ≠ "${pat}" — rejected!`
          : `Shift ${i}: window "${sub}" hash ${th} ≠ ${ph} — skip in O(1)!`,
        gameStep:
          i === Math.min(1, maxShift)
            ? {
                instruction: 'When text window hash == pattern hash, why must we still verify characters?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: 'col', label: 'Possible hash collision (spurious hit)' },
                  { id: 'sort', label: 'Verify alphabetical order' },
                ],
                correctOptionId: 'col',
                hint: 'Modulo hashing is many-to-one.',
                xpReward: 25,
              }
            : undefined,
      });

      th = nextTh;
    }

    const finalHl: FrameHighlight[] = [
      { id: 'a0', role: 'pivot' },
      { id: 'a1', role: 'sorted' },
    ];
    for (const pos of hits) {
      for (let k = 0; k < m; k++) finalHl.push({ id: String(pos + k), role: 'sorted' });
    }
    rec.push({
      arrayState: [ph, hits.length],
      highlights: finalHl,
      line: 13,
      variables: {
        text,
        pattern: '',
        collisions,
        auxLabel: '[patternHash, totalMatches]',
        output: hits.length ? `Matches at [${hits.join(', ')}] (collisions: ${collisions})` : `No match (collisions: ${collisions})`,
      },
      narration: `Rabin-Karp done! Found ${hits.length} match(es) [${hits.join(', ')}] with ${collisions} hash collision(s).`,
    });
    return rec.getFrames();
  }
);

// #186 Z-Algorithm (supports optional pattern via P + "$" + T!)
const zCode = c5(
  [
    'def build_z(s):',
    '    n = len(s)',
    '    z = [0] * n',
    '    l = r = 0',
    '    for i in range(1, n):',
    '        if i <= r:',
    '            z[i] = min(r - i + 1, z[i - l])',
    '        while i + z[i] < n and s[z[i]] == s[i + z[i]]:',
    '            z[i] += 1',
    '        if i + z[i] - 1 > r:',
    '            l, r = i, i + z[i] - 1',
    '    return z',
  ],
  '// Rightmost [L, R] Z-box guarantees O(n) total comparisons'
);
const zAlgo = buildEngine(
  { catalogNumber: 186, id: 'z-algorithm', name: 'Z-Algorithm', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' }, spaceComplexity: 'O(n + m)', visualType: 'string', gameModeTitle: 'Z-Box Expander', tags: ['z-array', 'linear-time', 'prefix-match'], summary: 'Computes Z[i] = length of longest substring starting at i that matches a prefix of S by maintaining the rightmost [L, R] Z-box in O(n).', pseudocode: ['reuse Z[i - L] when inside Z-box [L, R]', 'expand R matching S[R] == S[R - L]'] },
  zCode, 'string-match', { text: 'AABXAAB', pattern: '' },
  (input) => {
    const rawText = (input.text ?? 'AABXAAB').toUpperCase().replace(/[^A-Z0-9$]/g, '').slice(0, 12) || 'AABXAAB';
    const rawPat = (input.pattern ?? '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    const usePat = rawPat.length > 0;
    const s = usePat ? `${rawPat}$${rawText}`.slice(0, 16) : rawText;
    const z = new Array(s.length).fill(0);
    const rec = createTraceRecorder('string', zCode);
    const matches: number[] = [];

    rec.push({
      arrayState: [...z],
      highlights: [{ id: 'a0', role: 'visited' }],
      line: 4,
      variables: {
        text: s,
        zBox: '[0, 0]',
        ...(usePat ? { mode: `Search "${rawPat}" via P$T` } : { mode: 'Z-array on text' }),
        auxLabel: 'Z-Array (prefix match length at i)',
      },
      narration: usePat
        ? `Built sentinel string "${s}" (P + "$" + T). Any Z[i] == ${rawPat.length} is a match!`
        : `Initialized Z = [${z.join(', ')}] and Z-box [0, 0] for "${s}".`,
    });

    let l = 0, r = 0;
    for (let i = 1; i < s.length; i++) {
      const wasInsideBox = i <= r;
      if (wasInsideBox) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) z[i]++;
      const extended = i + z[i] - 1 > r;
      if (extended) {
        l = i;
        r = i + z[i] - 1;
      }
      const isPatMatch = usePat && i > rawPat.length && z[i] === rawPat.length;
      if (isPatMatch) matches.push(i - rawPat.length - 1);

      const hl: FrameHighlight[] = [];
      for (let k = l; k <= r && r > 0; k++) hl.push({ id: String(k), role: 'visited' });
      for (let k = 0; k < z[i]; k++) hl.push({ id: String(k), role: 'compare' });
      hl.push({ id: String(i), role: isPatMatch ? 'sorted' : z[i] > 0 ? 'active' : 'error' });
      hl.push({ id: `a${i}`, role: isPatMatch ? 'sorted' : z[i] > 0 ? 'active' : 'visited' });

      rec.push({
        arrayState: [...z],
        activePointers: r > 0 ? { i, L: l, R: r } : { i },
        highlights: hl,
        line: extended ? 11 : wasInsideBox ? 7 : 9,
        cmp: Math.max(1, z[i]),
        variables: {
          text: s,
          i,
          zVal: z[i],
          zBox: `[${l}, ${r}]`,
          auxLabel: 'Z-Array (prefix match length at i)',
          ...(isPatMatch ? { output: `MATCH @ text[${i - rawPat.length - 1}]` } : {}),
        },
        narration: isPatMatch
          ? `i=${i}: Z[${i}] = ${z[i]} == len("${rawPat}") → Pattern match at text index ${i - rawPat.length - 1}!`
          : `i=${i}: ${wasInsideBox ? 'inside Z-box, mirrored seed; ' : ''}Z[${i}] = ${z[i]}${extended ? `, extended Z-box to [${l}..${r}]` : ''}.`,
        gameStep:
          i === s.length - 1
            ? {
                instruction: 'To search pattern P inside text T using Z-Algorithm, what concatenated string is built?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: 'sep', label: 'P + "$" + T (sentinel separator)' },
                  { id: 'no', label: 'T + P with no separator' },
                ],
                correctOptionId: 'sep',
                hint: 'The sentinel "$" stops prefix matches from bleeding across P into T.',
                xpReward: 35,
              }
            : undefined,
      });
    }

    const finalHl: FrameHighlight[] = z.map((v, idx) => ({
      id: `a${idx}`,
      role: (usePat && idx > rawPat.length && v === rawPat.length) ? 'sorted' : v > 0 ? 'compare' : 'visited',
    }));
    rec.push({
      arrayState: [...z],
      highlights: finalHl,
      line: 12,
      variables: {
        text: s,
        auxLabel: 'Final Z-Array',
        output: usePat
          ? matches.length
            ? `Matches in text: [${matches.join(', ')}]`
            : `No match for "${rawPat}"`
          : `Z = [${z.join(', ')}]`,
      },
      narration: usePat
        ? `Z-Algorithm done! ${matches.length ? `Found "${rawPat}" at text index [${matches.join(', ')}].` : `"${rawPat}" not found.`}`
        : `Z-Algorithm complete! Z = [${z.join(', ')}].`,
    });
    return rec.getFrames();
  }
);

// #187 Boyer-Moore (Bad Character)
const bmCode = c5(
  [
    'def boyer_moore(text, pat):',
    '    last = {ch: i for i, ch in enumerate(pat)}',
    '    n, m, shift = len(text), len(pat), 0',
    '    while shift <= n - m:',
    '        j = m - 1',
    '        while j >= 0 and pat[j] == text[shift + j]:',
    '            j -= 1',
    '        if j < 0:',
    '            return shift',
    '        bad = last.get(text[shift + j], -1)',
    '        shift += max(1, j - bad)',
    '    return -1',
  ],
  '// Scan right-to-left; jump past mismatched bad characters'
);
const bmString = buildEngine(
  { catalogNumber: 187, id: 'boyer-moore-bad-char', name: 'Boyer-Moore (Bad Character Heuristic)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n/m)', average: 'O(n/m)', worst: 'O(n·m)' }, spaceComplexity: 'O(Σ)', visualType: 'string', gameModeTitle: 'Right-to-Left Skipper', tags: ['sublinear', 'bad-char', 'grep'], summary: 'Scans the pattern RIGHT-TO-LEFT so mismatches jump far ahead using the Bad Character shift table—often sublinear O(n/m) in practice.', pseudocode: ['match pattern right-to-left (j = m-1 down to 0)', 'on mismatch: shift += max(1, j - lastOccur[text[i+j]])'] },
  bmCode, 'string-match', { text: 'ABAAABCDABC', pattern: 'ABC' },
  (input) => {
    const text = (input.text ?? 'ABAAABCDABC').toUpperCase().replace(/[^A-Z0-9$]/g, '').slice(0, 14) || 'ABAAABCDABC';
    const pat = (input.pattern ?? 'ABC').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'ABC';
    const last: Record<string, number> = {};
    for (let i = 0; i < pat.length; i++) last[pat[i]] = i;
    const rec = createTraceRecorder('string', bmCode);

    if (pat.length > text.length) {
      rec.push({
        line: 12,
        variables: { text, pattern: pat, offset: 0, output: 'No match (pattern longer than text)' },
        narration: `Pattern "${pat}" (len=${pat.length}) is longer than text "${text}" (len=${text.length}) — 0 matches.`,
      });
      return rec.getFrames();
    }

    const lastSummary = Object.entries(last).map(([k, v]) => `${k}:${v}`).join(' ');
    const hits: number[] = [];
    let s = 0;
    let asked = false;
    while (s <= text.length - pat.length) {
      let j = pat.length - 1;
      while (j >= 0 && pat[j] === text[s + j]) j--;
      const hl: FrameHighlight[] = [];
      for (let k = pat.length - 1; k > j; k--) {
        hl.push({ id: String(s + k), role: 'sorted' });
        hl.push({ id: `p${k}`, role: 'sorted' });
      }
      if (j < 0) {
        hits.push(s);
        rec.push({
          activePointers: { shift: s },
          highlights: hl,
          line: 9,
          cmp: pat.length,
          variables: { text, pattern: pat, offset: s, lastTable: lastSummary, output: `MATCH @ ${s}` },
          narration: `Right-to-left match at shift s=${s}! Recorded match #${hits.length}.`,
        });
        s += 1;
      } else {
        const badChar = text[s + j];
        const badPos = last[badChar] ?? -1;
        const skip = Math.max(1, j - badPos);
        hl.push({ id: String(s + j), role: 'error' });
        hl.push({ id: `p${j}`, role: 'error' });
        const askNow = !asked;
        if (askNow) asked = true;
        rec.push({
          activePointers: { shift: s, 's+j': s + j },
          highlights: hl,
          line: 11,
          cmp: pat.length - j,
          variables: {
            text,
            pattern: pat,
            offset: s,
            lastTable: lastSummary,
            badChar: `'${badChar}' (last=${badPos})`,
            skipFormula: `max(1, ${j}-${badPos}) = +${skip}`,
          },
          narration: `Mismatch at text[${s + j}]='${badChar}' (last=${badPos}) → jump forward +${skip}!`,
          gameStep: askNow
            ? {
                instruction: 'Which direction does Boyer-Moore compare characters inside the current pattern window?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: 'rtl', label: 'Right-to-Left' },
                  { id: 'ltr', label: 'Left-to-Right' },
                ],
                correctOptionId: 'rtl',
                hint: 'Scanning from the end unlocks huge bad-character skips.',
                xpReward: 30,
              }
            : undefined,
        });
        s += skip;
      }
    }

    const finalHl: FrameHighlight[] = [];
    for (const h of hits) {
      for (let k = 0; k < pat.length; k++) finalHl.push({ id: String(h + k), role: 'sorted' });
    }
    rec.push({
      highlights: finalHl,
      line: 12,
      variables: {
        text,
        pattern: '',
        lastTable: lastSummary,
        output: hits.length ? `Matches at [${hits.join(', ')}]` : 'No match found',
      },
      narration: `Boyer-Moore complete! ${hits.length ? `Found matches at [${hits.join(', ')}].` : 'No match found.'}`,
      gameStep: !asked
        ? {
            instruction: 'Which direction does Boyer-Moore compare characters inside the current pattern window?',
            type: 'choose-option',
            targets: [],
            options: [
              { id: 'rtl', label: 'Right-to-Left' },
              { id: 'ltr', label: 'Left-to-Right' },
            ],
            correctOptionId: 'rtl',
            hint: 'Scanning from the end unlocks huge bad-character skips.',
            xpReward: 30,
          }
        : undefined,
    });
    return rec.getFrames();
  }
);

// #188 Aho-Corasick (real Trie + real BFS failure links + full text stream!)
const ahoCode = c5(
  [
    'from collections import deque',
    '',
    'def build_aho(words):',
    '    trie = [{}]',
    '    fail = [0]',
    '    out = [[]]',
    '    for w in words:',
    '        u = 0',
    '        for ch in w:',
    '            if ch not in trie[u]:',
    '                trie[u][ch] = len(trie)',
    '                trie.append({}); fail.append(0); out.append([])',
    '            u = trie[u][ch]',
    '        out[u].append(w)',
    '    q = deque(trie[0].values())',
    '    while q:',
    '        u = q.popleft()',
    '        for ch, v in trie[u].items():',
    '            f = fail[u]',
    '            while f and ch not in trie[f]: f = fail[f]',
    '            fail[v] = trie[f].get(ch, 0)',
    '            out[v] += out[fail[v]]',
    '            q.append(v)',
    '    return trie, fail, out',
  ],
  '// Trie + KMP Failure Links = Multi-pattern linear scan'
);
const aho = buildEngine(
  { catalogNumber: 188, id: 'aho-corasick', name: 'Aho-Corasick Automaton', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n + m + z)', average: 'O(n + m + z)', worst: 'O(n + m + z)' }, spaceComplexity: 'O(Σ·m)', visualType: 'trie', gameModeTitle: 'Multi-Pattern Automaton', tags: ['trie', 'kmp', 'failure-links'], summary: 'Combines a Trie of ALL dictionary patterns with KMP-style failure links to match thousands of keywords simultaneously in ONE single pass.', pseudocode: ['insert all patterns into Trie', 'BFS builds failure links to longest proper suffix in Trie', 'stream text emitting out[state] matches'] },
  ahoCode, 'string-match', { text: 'USHERS', pattern: 'SHE' },
  (input) => {
    const text = (input.text ?? 'USHERS').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 10) || 'USHERS';
    const p1 = (input.pattern ?? 'SHE').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) || 'SHE';
    const wordSet = new Set<string>([p1]);
    if (p1 === 'SHE') {
      wordSet.add('HE');
      wordSet.add('HERS');
      wordSet.add('HIS');
    } else {
      if (p1.length > 1) wordSet.add(p1.slice(1));
      if (p1.length > 2) wordSet.add(p1.slice(0, 2));
    }
    const words = Array.from(wordSet);

    // Real integer-indexed Aho-Corasick automaton
    const next: Array<Record<string, number>> = [{}];
    const fail: number[] = [0];
    const out: string[][] = [[]];
    const labelOf: string[] = ['root'];
    const pathOf: string[] = ['ε'];

    for (const w of words) {
      let u = 0;
      for (let i = 0; i < w.length; i++) {
        const ch = w[i];
        if (next[u][ch] === undefined) {
          const v = next.length;
          next[u][ch] = v;
          next.push({});
          fail.push(0);
          out.push([]);
          labelOf.push(ch);
          pathOf.push(pathOf[u] === 'ε' ? ch : pathOf[u] + ch);
        }
        u = next[u][ch];
      }
      out[u].push(w);
    }

    // Build layout once via N-ary tree helper
    const naryNodes: NaryTreeNodeInput[] = next.map((childrenMap, u) => ({
      id: String(u),
      label: labelOf[u],
      badge: out[u].length ? out[u].join(',') : undefined,
      children: Object.entries(childrenMap).map(([ch, v]) => ({ id: String(v), edgeLabel: ch })),
    }));
    const baseLay = buildNaryTreeLayout(naryNodes, '0');

    const rec = createTraceRecorder('trie', ahoCode);
    rec.push({
      graphState: { ...baseLay, queueOrStack: [] },
      line: 14,
      variables: { patterns: words.join(', '), nodes: next.length, phase: '1: Build Trie' },
      narration: `Inserted ${words.length} patterns (${words.join(', ')}) into Aho-Corasick Trie (${next.length} states).`,
    });

    // Real BFS failure link construction
    const q: number[] = [];
    for (const v of Object.values(next[0])) {
      fail[v] = 0;
      q.push(v);
    }
    const failEdges: Array<{ from: string; to: string; directed: boolean; active: boolean; label: string }> = [];
    while (q.length > 0) {
      const u = q.shift()!;
      for (const [ch, v] of Object.entries(next[u])) {
        let f = fail[u];
        while (f !== 0 && next[f][ch] === undefined) f = fail[f];
        fail[v] = next[f][ch] ?? 0;
        if (out[fail[v]].length > 0) {
          for (const w of out[fail[v]]) {
            if (!out[v].includes(w)) out[v].push(w);
          }
        }
        if (fail[v] !== 0) {
          failEdges.push({ from: String(v), to: String(fail[v]), directed: true, active: true, label: 'fail' });
        }
        q.push(v);
      }
    }

    const withFails = {
      nodes: baseLay.nodes.map((n) => ({
        ...n,
        badge: out[Number(n.id)].length ? out[Number(n.id)].join(',') : undefined,
      })),
      edges: [...baseLay.edges, ...failEdges],
    };
    rec.push({
      graphState: {
        ...withFails,
        queueOrStack: failEdges.map((e) => `${pathOf[Number(e.from)]}⇢${pathOf[Number(e.to)]}`),
      },
      highlights: failEdges.flatMap((e) => [
        { id: e.from, role: 'active' as const },
        { id: e.to, role: 'pivot' as const },
      ]),
      line: 22,
      variables: {
        failLinks: failEdges.length
          ? failEdges.map((e) => `${pathOf[Number(e.from)]}⇢${pathOf[Number(e.to)]}`).join(', ')
          : 'all → root',
        phase: '2: BFS Fail Links',
      },
      narration: `BFS computed failure links for all ${next.length} states and propagated dictionary outputs!`,
    });

    // Real single-pass automaton stream over ALL characters of text
    let state = 0;
    const found: Array<{ word: string; end: number }> = [];
    const matchedNodes = new Set<string>();
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      let usedFail = false;
      while (state !== 0 && next[state][ch] === undefined) {
        state = fail[state];
        usedFail = true;
      }
      state = next[state][ch] ?? 0;
      const emitted = out[state];
      if (emitted.length) {
        matchedNodes.add(String(state));
        for (const w of emitted) found.push({ word: w, end: i });
      }
      rec.push({
        graphState: {
          ...withFails,
          queueOrStack: emitted.length ? emitted : [],
          visited: Array.from(matchedNodes).map((id) => pathOf[Number(id)]),
        },
        highlights: [
          ...Array.from(matchedNodes).map((id) => ({ id, role: 'sorted' as const })),
          { id: String(state), role: emitted.length ? 'sorted' : usedFail ? 'compare' : 'active' },
        ],
        line: emitted.length ? 22 : usedFail ? 20 : 18,
        cmp: 1,
        variables: {
          stream: text.slice(0, i + 1),
          char: ch,
          state: pathOf[state],
          emitted: emitted.length ? emitted.join(', ') : '—',
        },
        narration: emitted.length
          ? `Read '${ch}' → state "${pathOf[state]}" EMITTED [${emitted.join(', ')}] at index ${i}!`
          : `Read '${ch}'${usedFail ? ' (followed fail link)' : ''} → state "${pathOf[state]}".`,
      });
    }

    const foundSummary = found.map((f) => `${f.word}@${f.end - f.word.length + 1}`).join(', ');
    rec.push({
      graphState: {
        ...withFails,
        visited: found.map((f) => f.word),
      },
      highlights: Array.from(matchedNodes).map((id) => ({ id, role: 'sorted' })),
      line: 24,
      variables: {
        text,
        patterns: words.join(', '),
        matchesFound: foundSummary || 'none',
      },
      narration: found.length
        ? `Single-pass scan of "${text}" complete! Found: ${foundSummary}.`
        : `Single-pass scan of "${text}" complete! No dictionary patterns matched.`,
      gameStep: {
        instruction: 'Aho-Corasick fuses a Trie with which string algorithm’s fallback concept?',
        type: 'choose-option',
        targets: [next.length > 1 ? '1' : '0'],
        options: [
          { id: 'kmp', label: 'KMP Failure Links' },
          { id: 'bm', label: 'Counting Sort' },
        ],
        correctOptionId: 'kmp',
        hint: 'Fallback transitions jump to the longest proper suffix in the Trie.',
        xpReward: 35,
      },
    });
    return rec.getFrames();
  }
);

// #189 Manacher's Algorithm (real mirror expansion highlighting full palindrome span!)
const manCode = c5(
  [
    'def manacher(s):',
    "    t = '#' + '#'.join(s) + '#'",
    '    n = len(t)',
    '    p = [0] * n',
    '    center = right = 0',
    '    for i in range(n):',
    '        if i < right:',
    '            p[i] = min(right - i, p[2 * center - i])',
    '        while i + p[i] + 1 < n and i - p[i] - 1 >= 0 and t[i + p[i] + 1] == t[i - p[i] - 1]:',
    '            p[i] += 1',
    '        if i + p[i] > right:',
    '            center, right = i, i + p[i]',
    '    return max(p)',
  ],
  '// Strict O(n) longest palindromic substring via mirroring'
);
const manacher = buildEngine(
  { catalogNumber: 189, id: 'manachers-algorithm', name: "Manacher's Algorithm (Longest Palindromic Substring)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Mirror Radii', tags: ['palindrome', 'linear-time', 'symmetry'], summary: 'Inserts "#" separators to unify odd/even palindromes and mirrors known radii inside the rightmost palindrome [C-R, C+R] for strict O(n) runtime.', pseudocode: ['transform s → "#a#b#a#"', 'mirror radius p[i] = min(R - i, p[2*C - i])', 'expand around i; update C, R'] },
  manCode, 'string-match', { text: 'ABABA', pattern: '' },
  (input) => {
    const raw = (input.text ?? 'ABABA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'ABABA';
    const t = '#' + raw.split('').join('#') + '#';
    const p = new Array(t.length).fill(0);
    let c = 0, r = 0, bestR = 0, bestC = 0;
    const rec = createTraceRecorder('string', manCode);

    rec.push({
      arrayState: [...p],
      highlights: [{ id: 'a0', role: 'visited' }],
      line: 2,
      variables: { text: t, center: 0, right: 0, auxLabel: 'Transformed "#"-sentinel string & radii p[]' },
      narration: `Transformed "${raw}" → "${t}" (len=${t.length}) so every palindrome has an odd center.`,
    });

    for (let i = 1; i < t.length - 1; i++) {
      const mirrored = i < r;
      const mirrorIdx = mirrored ? 2 * c - i : -1;
      const seed = mirrored ? Math.min(r - i, p[mirrorIdx]) : 0;
      p[i] = seed;
      while (i - 1 - p[i] >= 0 && i + 1 + p[i] < t.length && t[i - 1 - p[i]] === t[i + 1 + p[i]]) p[i]++;
      if (i + p[i] > r) {
        c = i;
        r = i + p[i];
      }
      const isNewBest = p[i] > bestR;
      if (isNewBest) {
        bestR = p[i];
        bestC = i;
      }

      if (t[i] !== '#' || p[i] > 0) {
        const hl: FrameHighlight[] = [];
        for (let k = i - p[i]; k <= i + p[i]; k++) {
          hl.push({ id: String(k), role: isNewBest ? 'sorted' : 'compare' });
        }
        hl.push({ id: String(i), role: 'active' });
        hl.push({ id: `a${i}`, role: isNewBest ? 'sorted' : 'active' });

        rec.push({
          arrayState: [...p],
          activePointers: r > 0 ? { i, c, r } : { i },
          highlights: hl,
          line: mirrored ? 8 : 10,
          cmp: p[i] + 1,
          variables: {
            text: t,
            i,
            mirror: mirrored ? `${mirrorIdx} (seed=${seed})` : 'none',
            center: c,
            right: r,
            radius: p[i],
            bestPal: `"${t.slice(bestC - bestR, bestC + bestR + 1).replace(/#/g, '')}" (len ${bestR})`,
            auxLabel: 'Palindrome Radii p[i]',
          },
          narration: `Center i=${i} ('${t[i]}'): ${mirrored ? `mirrored p[${mirrorIdx}]=${p[mirrorIdx]} → ` : ''}expanded radius = ${p[i]} ("${t.slice(i - p[i], i + p[i] + 1).replace(/#/g, '')}").`,
        });
      }
    }

    const longest = t.slice(bestC - bestR, bestC + bestR + 1).replace(/#/g, '');
    const finalHl: FrameHighlight[] = [{ id: `a${bestC}`, role: 'sorted' }];
    for (let k = bestC - bestR; k <= bestC + bestR; k++) {
      finalHl.push({ id: String(k), role: 'sorted' });
    }
    rec.push({
      arrayState: [...p],
      activePointers: { best: bestC },
      highlights: finalHl,
      line: 13,
      variables: {
        text: t,
        output: `"${longest}" (len ${bestR})`,
        auxLabel: 'Final Radii p[i]',
      },
      narration: `Longest palindromic substring = "${longest}" (length ${bestR})!`,
      gameStep: {
        instruction: 'Why does Manacher insert "#" between characters?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'uni', label: 'Treat odd & even palindromes identically' },
          { id: 'hash', label: 'Compute rolling hash' },
        ],
        correctOptionId: 'uni',
        hint: 'Every palindrome becomes odd-length with a single center.',
        xpReward: 35,
      },
    });
    return rec.getFrames();
  }
);

// #190 Suffix Array & LCP (real Kasai's O(n) algorithm with ASCII sort!)
const saCode = c5(
  [
    'def build_suffix_and_lcp(s):',
    '    n = len(s)',
    '    sa = sorted(range(n), key=lambda i: s[i:])',
    '    rank = [0] * n',
    '    for i, idx in enumerate(sa):',
    '        rank[idx] = i',
    '    lcp, k = [0] * n, 0',
    '    for i in range(n):',
    '        if rank[i] == 0:',
    '            k = 0; continue',
    '        j = sa[rank[i] - 1]',
    '        while i + k < n and j + k < n and s[i + k] == s[j + k]:',
    '            k += 1',
    '        lcp[rank[i]] = k',
    '        if k > 0: k -= 1',
    '    return sa, lcp',
  ],
  '// Sort suffixes & compute adjacent LCP via Kasai in O(n)'
);
const suffixArray = buildEngine(
  { catalogNumber: 190, id: 'suffix-array-lcp', name: "Suffix Array & LCP Array (Kasai's Algorithm)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Suffix Sorter', tags: ['suffix-array', 'kasai', 'lcp'], summary: 'Sorts all starting indices of a string’s suffixes lexicographically and computes Longest Common Prefix (LCP) between adjacent suffixes in O(n) via Kasai.', pseudocode: ['SA ← indices 0..n-1 sorted by s[i:]', 'Kasai: iterate i in text order maintaining overlap k'] },
  saCode, 'string-match', { text: 'BANANA', pattern: '' },
  (input) => {
    const s = (input.text ?? 'BANANA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'BANANA';
    const n = s.length;
    const sa = Array.from({ length: n }, (_, i) => i).sort((a, b) => {
      const saStr = s.slice(a);
      const sbStr = s.slice(b);
      return saStr < sbStr ? -1 : saStr > sbStr ? 1 : 0;
    });
    const rec = createTraceRecorder('string', saCode);

    rec.push({
      arrayState: [...sa],
      highlights: sa.map((_, idx) => ({ id: `a${idx}`, role: 'pivot' })),
      line: 3,
      variables: {
        text: s,
        SA: `[${sa.join(', ')}]`,
        sortedSuffixes: sa.map((i) => s.slice(i)).join(', '),
        auxLabel: 'Phase 1: Sorted Suffix Indices SA[]',
      },
      narration: `Sorted all ${n} suffixes ASCII-lexicographically: SA = [${sa.join(', ')}] (${sa.map((i) => s.slice(i)).join(', ')}).`,
    });

    const rank = new Array(n).fill(0);
    for (let i = 0; i < n; i++) rank[sa[i]] = i;
    const lcp = new Array(n).fill(0);
    let k = 0;

    for (let i = 0; i < n; i++) {
      if (rank[i] === 0) {
        k = 0;
        rec.push({
          arrayState: [...lcp],
          activePointers: { i },
          highlights: [{ id: String(i), role: 'visited' }, { id: 'a0', role: 'visited' }],
          line: 10,
          variables: { text: s, i, rank: 0, k: 0, SA: `[${sa.join(', ')}]`, auxLabel: 'Phase 2: Kasai LCP[]' },
          narration: `Suffix "${s.slice(i)}" (i=${i}) has rank 0 (smallest) → LCP[0] = 0.`,
        });
        continue;
      }
      const j = sa[rank[i] - 1];
      const startK = k;
      while (i + k < n && j + k < n && s[i + k] === s[j + k]) k++;
      lcp[rank[i]] = k;

      const hl: FrameHighlight[] = [{ id: `a${rank[i]}`, role: k > 0 ? 'sorted' : 'active' }];
      for (let t = 0; t < k; t++) {
        hl.push({ id: String(i + t), role: 'compare' });
        hl.push({ id: String(j + t), role: 'compare' });
      }
      hl.push({ id: String(i), role: 'active' });
      hl.push({ id: String(j), role: 'pivot' });

      rec.push({
        arrayState: [...lcp],
        activePointers: { i, j },
        highlights: hl,
        line: k > 0 ? 13 : 14,
        cmp: k - startK + 1,
        variables: {
          text: s,
          SA: `[${sa.join(', ')}]`,
          pair: `"${s.slice(j)}" vs "${s.slice(i)}"`,
          reuseK: startK,
          auxLabel: 'Phase 2: Kasai LCP[]',
          output: `LCP[${rank[i]}] = ${k}`,
        },
        narration: `Kasai i=${i} (rank ${rank[i]}, reused k=${startK}): "${s.slice(j)}" & "${s.slice(i)}" share LCP = ${k}.`,
        gameStep:
          i === n - 1
            ? {
                instruction: 'How fast does Kasai’s Algorithm build the LCP array given a Suffix Array?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: 'on', label: 'O(n)' },
                  { id: 'n2', label: 'O(n²)' },
                ],
                correctOptionId: 'on',
                hint: 'Overlap k drops by at most 1 per iteration.',
                xpReward: 35,
              }
            : undefined,
      });
      if (k > 0) k--;
    }

    rec.push({
      arrayState: [...lcp],
      highlights: lcp.map((v, idx) => ({ id: `a${idx}`, role: v > 0 ? 'sorted' : 'visited' })),
      line: 16,
      variables: {
        text: s,
        SA: `[${sa.join(', ')}]`,
        LCP: `[${lcp.join(', ')}]`,
        auxLabel: 'Final Kasai LCP[] Array',
        output: `SA=[${sa.join(',')}] LCP=[${lcp.join(',')}]`,
      },
      narration: `Done! SA = [${sa.join(', ')}], LCP = [${lcp.join(', ')}].`,
    });
    return rec.getFrames();
  }
);

// #191 Burrows-Wheeler Transform (visualized as real sorted cyclic rotation matrix!)
const bwtCode = c5(
  [
    'def bwt_encode(text):',
    "    s = text + '$'",
    '    n = len(s)',
    "    rotations = sorted(s[i:] + s[:i] for i in range(n))",
    "    return ''.join(row[-1] for row in rotations)",
  ],
  '// Reversible transform used inside bzip2'
);
const bwt = buildEngine(
  { catalogNumber: 191, id: 'burrows-wheeler-transform', name: 'Burrows-Wheeler Transform (BWT)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'matrix', gameModeTitle: 'Cluster Compressor', tags: ['bzip2', 'reversible', 'compression'], summary: 'Reversibly permutes characters by sorting all cyclic rotations and taking the LAST column—clustering identical letters together for massive compression.', pseudocode: ['generate all cyclic rotations of s + "$"', 'sort lexicographically; output last column'] },
  bwtCode, 'string-match', { text: 'BANANA', pattern: '' },
  (input) => {
    const raw = (input.text ?? 'BANANA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7) || 'BANANA';
    const t = raw + '$';
    const n = t.length;
    const rots = Array.from({ length: n }, (_, i) => t.slice(i) + t.slice(0, i));
    const sorted = [...rots].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
    const cH = Array.from({ length: n }, (_, j) => (j === n - 1 ? 'L*' : String(j)));
    const rec = createTraceRecorder('matrix', bwtCode);

    rec.push({
      matrixState: {
        rowHeaders: rots.map((_, i) => `r${i}`),
        colHeaders: cH,
        cells: rots.map((r) => r.split('')),
      },
      highlights: rots.map((_, r) => ({ id: `${r},0`, role: 'visited' as const })),
      line: 2,
      variables: { text: t, rotations: n, phase: '1: Cyclic Rotations' },
      narration: `Appended sentinel '$' → generated all ${n} cyclic rotations of "${t}".`,
    });

    rec.push({
      matrixState: {
        rowHeaders: sorted.map((_, i) => `s${i}`),
        colHeaders: cH,
        cells: sorted.map((r) => r.split('')),
      },
      highlights: sorted.map((_, r) => ({ id: `${r},${n - 1}`, role: 'pivot' as const })),
      line: 4,
      cmp: n,
      variables: { text: t, phase: '2: Sorted Matrix', note: '"$" sorts before A–Z' },
      narration: `Sorted all ${n} rotations lexicographically! Now reading the highlighted last column (L*).`,
    });

    let lastCol = '';
    for (let r = 0; r < n; r++) {
      lastCol += sorted[r][n - 1];
      const hl: FrameHighlight[] = [];
      for (let prev = 0; prev < r; prev++) hl.push({ id: `${prev},${n - 1}`, role: 'sorted' });
      hl.push({ id: `${r},${n - 1}`, role: 'active' });
      rec.push({
        matrixState: {
          rowHeaders: sorted.map((_, i) => `s${i}`),
          colHeaders: cH,
          cells: sorted.map((row) => row.split('')),
        },
        highlights: hl,
        line: 5,
        ops: 1,
        variables: { text: t, row: r, picked: `'${sorted[r][n - 1]}'`, BWT: `"${lastCol}"` },
        narration: `Row s${r} ("${sorted[r]}") → last char '${sorted[r][n - 1]}' → BWT = "${lastCol}".`,
      });
    }

    rec.push({
      matrixState: {
        rowHeaders: sorted.map((_, i) => `s${i}`),
        colHeaders: cH,
        cells: sorted.map((row) => row.split('')),
      },
      highlights: sorted.map((_, r) => ({ id: `${r},${n - 1}`, role: 'sorted' as const })),
      line: 5,
      variables: { text: t, BWT: `"${lastCol}"`, complete: true },
      narration: `Complete! BWT("${t}") = "${lastCol}" (notice repeated letters clustered together!).`,
      gameStep: {
        instruction: 'Is the Burrows-Wheeler Transform lossless and completely reversible?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'yes', label: 'Yes — 100% lossless & reversible' },
          { id: 'no', label: 'No — discards information' },
        ],
        correctOptionId: 'yes',
        hint: 'LF-mapping reconstructs the exact original string from the last column.',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #192 LZW & RLE
const rleCode = c5(
  [
    'def rle_encode(s):',
    '    if not s: return []',
    '    out, count = [], 1',
    '    for i in range(1, len(s)):',
    '        if s[i] == s[i - 1]:',
    '            count += 1',
    '        else:',
    '            out.append((s[i - 1], count))',
    '            count = 1',
    '    out.append((s[-1], count))',
    '    return out',
  ],
  '// Collapse contiguous repeated characters into count+char'
);
const lzwRle = buildEngine(
  { catalogNumber: 192, id: 'lzw-rle-compression', name: 'LZW & Run-Length Encoding (RLE)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Run Compactor', tags: ['compression', 'lossless', 'dictionary'], summary: 'RLE collapses consecutive repeated characters into (char, count) pairs; LZW builds a dynamic phrase dictionary emitting integer codes.', pseudocode: ['RLE: count runs of identical chars', 'LZW: emit dictionary code for longest seen prefix, add prefix+next'] },
  rleCode, 'string-match', { text: 'AAAABBBCCD', pattern: '' },
  (input) => {
    const s = (input.text ?? 'AAAABBBCCD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 14) || 'AAAABBBCCD';
    const runs: number[] = [];
    let encoded = '';
    const rec = createTraceRecorder('string', rleCode);

    rec.push({
      activePointers: { i: 0 },
      highlights: [{ id: '0', role: 'active' }],
      line: 3,
      variables: { text: s, length: s.length, output: 'scanning runs...' },
      narration: `Ready to run-length encode "${s}" (${s.length} characters).`,
    });

    let i = 0;
    while (i < s.length) {
      let j = i;
      while (j < s.length && s[j] === s[i]) j++;
      const count = j - i;
      runs.push(count);
      encoded += `${count}${s[i]}`;
      const hl: FrameHighlight[] = [
        ...Array.from({ length: count }, (_, k) => ({ id: String(i + k), role: 'sorted' as const })),
        { id: `a${runs.length - 1}`, role: 'active' as const },
      ];
      rec.push({
        arrayState: [...runs],
        activePointers: { start: i, end: j - 1 },
        highlights: hl,
        line: j < s.length ? 8 : 10,
        cmp: count,
        variables: {
          text: s,
          run: `${count} × '${s[i]}'`,
          auxLabel: 'Run Lengths Collected',
          output: encoded,
        },
        narration: `Run of ${count} × '${s[i]}' → emitted "${count}${s[i]}" (total: "${encoded}").`,
      });
      i = j;
    }

    const deltaPct = Math.round(((s.length - encoded.length) / s.length) * 100);
    const ratioLabel = deltaPct >= 0 ? `${deltaPct}% smaller` : `${Math.abs(deltaPct)}% larger (low repetition)`;
    rec.push({
      arrayState: [...runs],
      highlights: [
        ...s.split('').map((_, idx) => ({ id: String(idx), role: 'sorted' as const })),
        ...runs.map((_, idx) => ({ id: `a${idx}`, role: 'sorted' as const })),
      ],
      line: 11,
      variables: {
        text: s,
        auxLabel: 'Final Run Lengths',
        output: `${encoded} (${s.length}→${encoded.length} chars, ${ratioLabel})`,
      },
      narration: `RLE complete: "${s}" → "${encoded}" (${ratioLabel}).`,
      gameStep: {
        instruction: 'Run-Length Encoding of "WWWAA" produces:',
        type: 'choose-option',
        targets: [],
        options: [
          { id: '3w2a', label: '3W2A' },
          { id: 'wa5', label: 'WA5' },
        ],
        correctOptionId: '3w2a',
        hint: 'Count each contiguous run independently.',
        xpReward: 20,
      },
    });
    return rec.getFrames();
  }
);

export const CAT13_STRINGS_ENGINES: AlgorithmEngine[] = [
  naiveMatch, kmp, rk, zAlgo, bmString, aho, manacher, suffixArray, bwt, lzwRle,
];
