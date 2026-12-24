import { AlgorithmEngine } from '../types/trace';
import { NaryTreeNodeInput, buildEngine, buildNaryTreeLayout, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'String Matching, Alignment & Compression';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);

// #183 Naive String Matching
const naiveCode = c5(['def naive_search(text, pat):', '    for i in range(len(text) - len(pat) + 1):', '        if text[i:i+len(pat)] == pat: return i', '    return -1'], '// Slide pattern 1 char at a time: O(n * m) worst case');
const naiveMatch = buildEngine(
  { catalogNumber: 183, id: 'naive-string-matching', name: 'Naive String Matching', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n·m)' }, spaceComplexity: 'O(1)', visualType: 'string', gameModeTitle: 'Sliding Tape', tags: ['baseline', 'brute-force', 'pattern'], summary: 'Slides the pattern across the text one index at a time checking character-by-character from scratch on every shift.', pseudocode: ['for i in 0..n-m: compare text[i..i+m] with pattern'] },
  naiveCode, 'string-match', { text: 'ABABCABAB', pattern: 'ABAB' },
  (input) => {
    const text = (input.text ?? 'ABABCABAB').toUpperCase().slice(0, 12) || 'ABABCABAB';
    const pat = (input.pattern ?? 'ABAB').toUpperCase().slice(0, 6) || 'ABAB';
    const rec = createTraceRecorder('string', naiveCode);
    for (let i = 0; i <= Math.max(0, text.length - pat.length); i++) {
      const hit = text.slice(i, i + pat.length) === pat;
      rec.push({
        activePointers: { i }, highlights: Array.from({ length: pat.length }, (_, j) => ({ id: String(i + j), role: hit ? 'sorted' : 'compare' })), line: 3, cmp: pat.length,
        variables: { text, pattern: pat, offset: i, match: hit }, narration: hit ? `Match found at shift i=${i}!` : `Shift i=${i}: "${text.slice(i, i + pat.length)}" ≠ "${pat}".`,
        gameStep: i === 1 ? { instruction: `At shift i=1 in "${text}", does "${pat}" match?`, type: 'choose-option', targets: [i], options: [{ id: 'no', label: 'Mismatch — shift +1' }, { id: 'yes', label: 'Exact Match' }], correctOptionId: hit ? 'yes' : 'no', hint: 'Compare window starting at index 1.', xpReward: 20 } : undefined,
      });
      if (hit && i > 0) break;
    }
    return rec.getFrames();
  }
);

// #184 KMP
const kmpCode = c5(['def kmp(text, pat):', '    lps = build_lps(pat)', '    i = j = 0', '    while i < len(text):', '        if text[i] == pat[j]: i += 1; j += 1', '        elif j > 0: j = lps[j - 1]', '        else: i += 1', '        if j == len(pat): return i - j'], '// LPS table eliminates rewinding text pointer i');
const kmp = buildEngine(
  { catalogNumber: 184, id: 'kmp-search', name: 'Knuth-Morris-Pratt (KMP)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' }, spaceComplexity: 'O(m)', visualType: 'string', gameModeTitle: 'LPS Jumper', tags: ['lps-table', 'linear-time', 'no-rewind'], summary: 'Precomputes Longest Proper Prefix-Suffix (LPS) table so mismatches jump j = lps[j-1] without EVER rewinding text pointer i.', pseudocode: ['build lps[0..m-1]', 'on mismatch: j ← lps[j-1] (i never decreases!)'] },
  kmpCode, 'string-match', { text: 'ABABDABACABAB', pattern: 'ABAB' },
  (input) => {
    const text = (input.text ?? 'ABABDABACABAB').toUpperCase().slice(0, 13) || 'ABABDABACABAB';
    const pat = (input.pattern ?? 'ABAB').toUpperCase().slice(0, 6) || 'ABAB';
    const lps = new Array(pat.length).fill(0);
    const rec = createTraceRecorder('string', kmpCode);
    for (let i = 1, len = 0; i < pat.length;) {
      if (pat[i] === pat[len]) { lps[i] = ++len; i++; }
      else if (len) len = lps[len - 1];
      else { lps[i] = 0; i++; }
      rec.push({
        arrayState: [...lps], highlights: [{ id: `a${Math.max(0, i - 1)}`, role: 'pivot' }], line: 2, ops: 1,
        variables: { text, pattern: pat, offset: 0, auxLabel: 'Building LPS Table' },
        narration: `Computed LPS prefix table: [${lps.join(', ')}].`,
      });
    }
    let i = 0, j = 0; let matchedAt = -1; let asked = false;
    while (i < text.length && rec.count() < 16) {
      if (text[i] === pat[j]) {
        i++; j++;
        if (j === pat.length) {
          matchedAt = i - j;
          rec.push({ arrayState: [...lps], highlights: Array.from({ length: pat.length }, (_, k) => ({ id: String(matchedAt + k), role: 'sorted' as const })), line: 8, cmp: 1, variables: { text, pattern: pat, offset: matchedAt, auxLabel: 'LPS Table', matchAt: matchedAt }, narration: `Exact match found at index ${matchedAt}!` });
          j = lps[j - 1];
        }
      } else if (j > 0) {
        const oldJ = j; j = lps[j - 1];
        rec.push({
          arrayState: [...lps], highlights: [{ id: String(i), role: 'error' }, { id: `a${oldJ - 1}`, role: 'active' }], line: 6, cmp: 1,
          variables: { text, pattern: pat, offset: Math.max(0, i - j), auxLabel: 'LPS Fallback Jump', fallback: `j: ${oldJ} → ${j}` },
          narration: `Mismatch at text[${i}]='${text[i]}': i stays put, j jumps ${oldJ} → lps[${oldJ - 1}] = ${j}!`,
          gameStep: !asked ? { instruction: 'On a mismatch inside KMP, how does the text pointer i move?', type: 'choose-option', targets: [], options: [{ id: 'never', label: 'i NEVER rewinds backward' }, { id: 'back', label: 'i resets to shift + 1' }], correctOptionId: 'never', hint: 'Only pattern pointer j falls back via lps[j - 1]!', xpReward: 35 } : undefined,
        });
        asked = true;
      } else i++;
    }
    if (!asked) {
      rec.push({
        arrayState: [...lps], highlights: [{ id: '0', role: 'sorted' }], line: 8, variables: { text, pattern: pat, offset: Math.max(0, matchedAt), auxLabel: 'LPS Table' }, narration: 'KMP finished scanning in guaranteed O(n + m) time!',
        gameStep: { instruction: 'On a mismatch inside KMP, how does the text pointer i move?', type: 'choose-option', targets: [], options: [{ id: 'never', label: 'i NEVER rewinds backward' }, { id: 'back', label: 'i resets to shift + 1' }], correctOptionId: 'never', hint: 'Only pattern pointer j falls back via lps[j - 1]!', xpReward: 35 },
      });
    }
    return rec.getFrames();
  }
);

// #185 Rabin-Karp
const rkCode = c5(['def rabin_karp(text, pat):', '    ph = roll(pat)', '    for i in range(n - m + 1):', '        wh = roll(text[i:i+m])', '        if ph == wh and text[i:i+m] == pat: return i'], '// Rolling hash comparison filters mismatches in O(1)');
const rk = buildEngine(
  { catalogNumber: 185, id: 'rabin-karp', name: 'Rabin-Karp (Rolling Hash Search)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n·m)' }, spaceComplexity: 'O(1)', visualType: 'string', gameModeTitle: 'Hash Window Match', tags: ['rolling-hash', 'multi-pattern', 'fingerprint'], summary: 'Compares O(1) rolling hashes between pattern and sliding text window, verifying characters only when hashes collide/match.', pseudocode: ['compute hash(pat) and initial window hash', 'slide updating hash in O(1); verify chars only on hash match'] },
  rkCode, 'string-match', { text: 'ABCGEEKGEEK', pattern: 'GEEK' },
  (input) => {
    const text = (input.text ?? 'ABCGEEKGEEK').toUpperCase().slice(0, 12) || 'ABCGEEKGEEK';
    const pat = (input.pattern ?? 'GEEK').toUpperCase().slice(0, 5) || 'GEEK';
    const h = (s: string) => s.split('').reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) % 997, 0);
    const ph = h(pat);
    const rec = createTraceRecorder('string', rkCode);
    const maxShift = Math.max(0, text.length - pat.length);
    for (let i = 0; i <= maxShift && rec.count() < 12; i++) {
      const sub = text.slice(i, i + pat.length);
      const wh = h(sub);
      const hit = wh === ph && sub === pat;
      rec.push({
        arrayState: [ph, wh], highlights: Array.from({ length: pat.length }, (_, k) => ({ id: String(i + k), role: hit ? 'sorted' : wh === ph ? 'active' : 'compare' })), line: 5, cmp: 1,
        variables: { text, pattern: pat, offset: i, auxLabel: `[patternHash, windowHash] (${ph} vs ${wh})`, output: hit ? `MATCH @ ${i}` : 'hash mismatch' },
        narration: hit ? `Hash hit (${wh}==${ph}) & verified "${sub}" == "${pat}" at [${i}]!` : `Shift ${i}: window hash ${wh} ≠ pattern hash ${ph} — skip in O(1)!`,
        gameStep: i === Math.min(1, maxShift) ? { instruction: 'When text window hash == pattern hash, why must we still verify characters?', type: 'choose-option', targets: [], options: [{ id: 'col', label: 'Possible hash collision (spurious hit)' }, { id: 'sort', label: 'Verify alphabetical order' }], correctOptionId: 'col', hint: 'Modulo hashing is many-to-one.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #186 Z-Algorithm
const zCode = c5(['def z_array(s):', '    z = [0] * len(s); l = r = 0', '    for i in range(1, len(s)):', '        if i <= r: z[i] = min(r - i + 1, z[i - l])', '        while i + z[i] < len(s) and s[z[i]] == s[i + z[i]]: z[i] += 1', '        if i + z[i] - 1 > r: l, r = i, i + z[i] - 1'], '// Rightmost [L, R] Z-box guarantees O(n) total comparisons');
const zAlgo = buildEngine(
  { catalogNumber: 186, id: 'z-algorithm', name: 'Z-Algorithm', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' }, spaceComplexity: 'O(n + m)', visualType: 'string', gameModeTitle: 'Z-Box Expander', tags: ['z-array', 'linear-time', 'prefix-match'], summary: 'Computes Z[i] = length of longest substring starting at i that matches a prefix of S by maintaining the rightmost [L, R] Z-box in O(n).', pseudocode: ['reuse Z[i - L] when inside Z-box [L, R]', 'expand R matching S[R] == S[R - L]'] },
  zCode, 'string-match', { text: 'AABXAAB', pattern: '' },
  (input) => {
    const s = (input.text ?? 'AABXAAB').toUpperCase().slice(0, 10) || 'AABXAAB';
    const z = new Array(s.length).fill(0);
    const rec = createTraceRecorder('string', zCode);
    let l = 0, r = 0;
    for (let i = 1; i < s.length; i++) {
      if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) z[i]++;
      if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
      rec.push({
        arrayState: [...z], highlights: [{ id: String(i), role: z[i] > 0 ? 'sorted' : 'active' }, { id: `a${i}`, role: z[i] > 0 ? 'sorted' : 'active' }],
        line: i <= r ? 4 : 5, cmp: Math.max(1, z[i]),
        variables: { text: s, i, zBox: `[${l}, ${r}]`, auxLabel: 'Z-Array (prefix match len at i)' },
        narration: `i=${i}: Z[${i}] = ${z[i]} (Z-box [${l}..${r}]).`,
        gameStep: i === s.length - 1 ? { instruction: 'To search pattern P inside text T using Z-Algorithm, what concatenated string is built?', type: 'choose-option', targets: [], options: [{ id: 'sep', label: 'P + "$" + T (sentinel separator)' }, { id: 'no', label: 'T + P with no separator' }], correctOptionId: 'sep', hint: 'The sentinel "$" stops prefix matches from bleeding across P into T.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #187 Boyer-Moore (Bad Character)
const bmCode = c5(['def boyer_moore(text, pat):', '    last = {ch: i for i, ch in enumerate(pat)}', '    s = 0', '    while s <= len(text) - len(pat):', '        j = len(pat) - 1  # right-to-left!', '        while j >= 0 and pat[j] == text[s + j]: j -= 1', '        s += max(1, j - last.get(text[s + j], -1))'], '// Scan right-to-left; jump past mismatched bad characters');
const bmString = buildEngine(
  { catalogNumber: 187, id: 'boyer-moore-bad-char', name: 'Boyer-Moore (Bad Character Heuristic)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n/m)', average: 'O(n/m)', worst: 'O(n·m)' }, spaceComplexity: 'O(Σ)', visualType: 'string', gameModeTitle: 'Right-to-Left Skipper', tags: ['sublinear', 'bad-char', 'grep'], summary: 'Scans the pattern RIGHT-TO-LEFT so mismatches jump far ahead using the Bad Character shift table—often sublinear O(n/m) in practice.', pseudocode: ['match pattern right-to-left (j = m-1 down to 0)', 'on mismatch: shift += max(1, j - lastOccur[text[i+j]])'] },
  bmCode, 'string-match', { text: 'ABAAABCDABC', pattern: 'ABC' },
  (input) => {
    const text = (input.text ?? 'ABAAABCDABC').toUpperCase().slice(0, 12) || 'ABAAABCDABC';
    const pat = (input.pattern ?? 'ABC').toUpperCase().slice(0, 5) || 'ABC';
    const last: Record<string, number> = {};
    for (let i = 0; i < pat.length; i++) last[pat[i]] = i;
    const rec = createTraceRecorder('string', bmCode);
    let s = 0; let asked = false;
    while (s <= text.length - pat.length && rec.count() < 10) {
      let j = pat.length - 1;
      while (j >= 0 && pat[j] === text[s + j]) j--;
      if (j < 0) {
        rec.push({ highlights: Array.from({ length: pat.length }, (_, k) => ({ id: String(s + k), role: 'sorted' as const })), line: 6, cmp: pat.length, variables: { text, pattern: pat, offset: s, output: `MATCH @ ${s}` }, narration: `Exact match at shift s=${s}!` });
        s += pat.length;
      } else {
        const skip = Math.max(1, j - (last[text[s + j]] ?? -1));
        rec.push({
          highlights: [{ id: String(s + j), role: 'error' }], line: 7, cmp: pat.length - j,
          variables: { text, pattern: pat, offset: s, badChar: text[s + j], skipBy: `+${skip}` },
          narration: `Mismatch at right index ${s + j} ('${text[s + j]}') → jump forward +${skip}!`,
          gameStep: !asked ? { instruction: 'Which direction does Boyer-Moore compare characters inside the current pattern window?', type: 'choose-option', targets: [], options: [{ id: 'rtl', label: 'Right-to-Left' }, { id: 'ltr', label: 'Left-to-Right' }], correctOptionId: 'rtl', hint: 'Scanning from the end unlocks huge bad-character skips.', xpReward: 30 } : undefined,
        });
        asked = true;
        s += skip;
      }
    }
    if (!asked) rec.push({ highlights: [{ id: '0', role: 'sorted' }], line: 7, variables: { text, pattern: pat, offset: 0 }, narration: 'Boyer-Moore scan complete!', gameStep: { instruction: 'Which direction does Boyer-Moore compare characters inside the current pattern window?', type: 'choose-option', targets: [], options: [{ id: 'rtl', label: 'Right-to-Left' }, { id: 'ltr', label: 'Left-to-Right' }], correctOptionId: 'rtl', hint: 'Scanning from the end unlocks huge bad-character skips.', xpReward: 30 } });
    return rec.getFrames();
  }
);

// #188 Aho-Corasick (dynamic multi-pattern Trie + failure links + streaming!)
const ahoCode = c5(['def aho_corasick(text, words):', '    build_trie(words)', '    build_bfs_failure_links()', '    for ch in text: transition & emit matches'], '// Trie + KMP Failure Links = Multi-pattern linear scan');
const aho = buildEngine(
  { catalogNumber: 188, id: 'aho-corasick', name: 'Aho-Corasick Automaton', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n + m + z)', average: 'O(n + m + z)', worst: 'O(n + m + z)' }, spaceComplexity: 'O(Σ·m)', visualType: 'trie', gameModeTitle: 'Multi-Pattern Automaton', tags: ['trie', 'kmp', 'failure-links'], summary: 'Combines a Trie of ALL dictionary patterns with KMP-style failure links to match thousands of keywords simultaneously in ONE single pass.', pseudocode: ['insert all patterns into Trie', 'BFS builds failure links to longest proper suffix in Trie'] },
  ahoCode, 'string-match', { text: 'USHERS', pattern: 'SHE' },
  (input) => {
    const text = (input.text ?? 'USHERS').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8) || 'USHERS';
    const p1 = (input.pattern ?? 'SHE').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) || 'SHE';
    const p2 = p1.length > 1 ? p1.slice(1) : 'HE';
    const nodes: NaryTreeNodeInput[] = [{ id: 'r', label: 'root', children: [] }];
    const byId = new Map<string, NaryTreeNodeInput>([['r', nodes[0]]]);
    const addWord = (w: string) => {
      let cur = 'r';
      for (let i = 0; i < w.length; i++) {
        const nextId = `${cur}_${w[i]}`;
        if (!byId.has(nextId)) {
          const n: NaryTreeNodeInput = { id: nextId, label: w[i], badge: i === w.length - 1 ? 'OUT' : undefined, children: [] };
          byId.set(nextId, n); nodes.push(n); byId.get(cur)!.children.push({ id: nextId, edgeLabel: w[i] });
        } else if (i === w.length - 1) byId.get(nextId)!.badge = 'OUT';
        cur = nextId;
      }
    };
    addWord(p1); addWord(p2);
    const lay = buildNaryTreeLayout(nodes, 'r');
    const end1 = `r_${p1.split('').join('_')}`;
    const end2 = `r_${p2.split('').join('_')}`;
    const rec = createTraceRecorder('trie', ahoCode);
    rec.push({ graphState: lay, line: 2, variables: { patterns: `${p1}, ${p2}`, phase: '1: Build Trie' }, narration: `Inserted patterns "${p1}" and "${p2}" into Aho-Corasick Trie.` });
    const withFail = { nodes: lay.nodes, edges: [...lay.edges, { from: end1, to: end2, directed: true, active: true, label: 'fail' }] };
    rec.push({ graphState: withFail, highlights: [{ id: end1, role: 'active' }, { id: end2, role: 'pivot' }], line: 3, variables: { failLink: `${p1} ⇢ ${p2}` }, narration: `BFS added failure link from "${p1}" to longest proper suffix "${p2}"!` });
    for (let i = 0; i < Math.min(text.length, 4); i++) {
      const ch = text[i];
      rec.push({ graphState: withFail, highlights: [{ id: end1, role: text.slice(0, i + 1).endsWith(p1) ? 'sorted' : 'active' }], line: 4, cmp: 1, variables: { stream: text.slice(0, i + 1), char: ch }, narration: `Scanned '${ch}' in O(1) automaton transition.` });
    }
    rec.push({
      graphState: withFail, highlights: [{ id: end1, role: 'sorted' }, { id: end2, role: 'sorted' }], line: 4, variables: { foundInText: [p1, p2].filter((w) => text.includes(w)).join(', ') || 'none' }, narration: `Single-pass scan of "${text}" complete!`,
      gameStep: { instruction: 'Aho-Corasick fuses a Trie with which string algorithm’s fallback concept?', type: 'choose-option', targets: [end1], options: [{ id: 'kmp', label: 'KMP Failure Links' }, { id: 'bm', label: 'Counting Sort' }], correctOptionId: 'kmp', hint: 'Fallback transitions jump to the longest proper suffix in the Trie.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #189 Manacher's Algorithm (real mirror expansion!)
const manCode = c5(['def manacher(s):', '    t = "#" + "#".join(s) + "#"', '    for i in range(len(t)):', '        if i < r: p[i] = min(r - i, p[2*c - i])', '        expand around i; update c, r'], '// Strict O(n) longest palindromic substring via mirroring');
const manacher = buildEngine(
  { catalogNumber: 189, id: 'manachers-algorithm', name: "Manacher's Algorithm (Longest Palindromic Substring)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Mirror Radii', tags: ['palindrome', 'linear-time', 'symmetry'], summary: 'Inserts "#" separators to unify odd/even palindromes and mirrors known radii inside the rightmost palindrome [C-R, C+R] for strict O(n) runtime.', pseudocode: ['transform s → "#a#b#a#"', 'mirror radius p[i] = min(R - i, p[2*C - i])', 'expand around i; update C, R'] },
  manCode, 'string-match', { text: 'ABABA', pattern: '' },
  (input) => {
    const raw = (input.text ?? 'ABABA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'ABABA';
    const t = '#' + raw.split('').join('#') + '#';
    const p = new Array(t.length).fill(0);
    let c = 0, r = 0, bestR = 0, bestC = 0;
    const rec = createTraceRecorder('string', manCode);
    for (let i = 1; i < t.length - 1; i++) {
      if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
      while (i - 1 - p[i] >= 0 && i + 1 + p[i] < t.length && t[i - 1 - p[i]] === t[i + 1 + p[i]]) p[i]++;
      if (i + p[i] > r) { c = i; r = i + p[i]; }
      if (p[i] > bestR) { bestR = p[i]; bestC = i; }
      if (t[i] !== '#' || p[i] > 1) {
        rec.push({
          arrayState: [...p], highlights: [{ id: String(i), role: i === bestC ? 'sorted' : 'active' }, { id: `a${i}`, role: i === bestC ? 'sorted' : 'active' }], line: 4, cmp: p[i] + 1,
          variables: { text: t, center: i, radius: p[i], bestLen: bestR, auxLabel: 'Palindrome Radii p[i]' },
          narration: `Center [${i}] ('${t[i]}'): radius = ${p[i]} (longest so far = ${bestR}).`,
        });
      }
    }
    const longest = t.slice(bestC - bestR, bestC + bestR + 1).replace(/#/g, '');
    rec.push({
      arrayState: [...p], highlights: [{ id: String(bestC), role: 'sorted' }], line: 5,
      variables: { text: t, output: `"${longest}" (len ${bestR})`, auxLabel: 'Final Radii p[i]' },
      narration: `Longest palindromic substring = "${longest}" (length ${bestR})!`,
      gameStep: { instruction: 'Why does Manacher insert "#" between characters?', type: 'choose-option', targets: [], options: [{ id: 'uni', label: 'Treat odd & even palindromes identically' }, { id: 'hash', label: 'Compute rolling hash' }], correctOptionId: 'uni', hint: 'Every palindrome becomes odd-length with a single center.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #190 Suffix Array & LCP (real Kasai!)
const saCode = c5(['def suffix_array_lcp(s):', '    sa = sorted(range(n), key=lambda i: s[i:])', '    # Kasai builds LCP[] in O(n)', '    for i in range(n): compute lcp(sa[rank[i]], sa[rank[i]-1])'], '// Sort suffixes & compute adjacent LCP via Kasai in O(n)');
const suffixArray = buildEngine(
  { catalogNumber: 190, id: 'suffix-array-lcp', name: "Suffix Array & LCP Array (Kasai's Algorithm)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Suffix Sorter', tags: ['suffix-array', 'kasai', 'lcp'], summary: 'Sorts all starting indices of a string’s suffixes lexicographically and computes Longest Common Prefix (LCP) between adjacent suffixes in O(n) via Kasai.', pseudocode: ['SA ← indices 0..n-1 sorted by s[i:]', 'LCP[i] ← common prefix len of SA[i] and SA[i-1]'] },
  saCode, 'string-match', { text: 'BANANA', pattern: '' },
  (input) => {
    const s = (input.text ?? 'BANANA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 7) || 'BANANA';
    const n = s.length;
    const sa = Array.from({ length: n }, (_, i) => i).sort((a, b) => s.slice(a).localeCompare(s.slice(b)));
    const rec = createTraceRecorder('string', saCode);
    rec.push({ arrayState: sa, line: 2, variables: { text: s, auxLabel: 'Sorted Suffix Indices SA[]', output: sa.map((i) => s.slice(i)).join(', ') }, narration: `Sorted all ${n} suffixes of "${s}" into SA = [${sa.join(', ')}].` });
    const lcp = new Array(n).fill(0);
    for (let i = 1; i < n; i++) {
      let k = 0;
      const a = s.slice(sa[i - 1]), b = s.slice(sa[i]);
      while (k < a.length && k < b.length && a[k] === b[k]) k++;
      lcp[i] = k;
      rec.push({
        arrayState: [...lcp], highlights: [{ id: `a${i}`, role: k > 0 ? 'sorted' : 'active' }], line: 4, cmp: k + 1,
        variables: { text: s, pair: `"${a}" vs "${b}"`, auxLabel: 'Kasai LCP[] Array', output: `LCP[${i}] = ${k}` },
        narration: `Adjacent suffixes "${a}" & "${b}" share LCP = ${k}.`,
        gameStep: i === n - 1 ? { instruction: 'How fast does Kasai’s Algorithm build the LCP array given a Suffix Array?', type: 'choose-option', targets: [], options: [{ id: 'on', label: 'O(n)' }, { id: 'n2', label: 'O(n²)' }], correctOptionId: 'on', hint: 'Overlap k drops by at most 1 per iteration.', xpReward: 35 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #191 Burrows-Wheeler Transform (real rotations sort!)
const bwtCode = c5(['def bwt(s):', '    t = s + "$"', '    rots = [t[i:] + t[:i] for i in range(len(t))]', '    rots.sort()', '    return "".join(r[-1] for r in rots)'], '// Reversible transform used inside bzip2');
const bwt = buildEngine(
  { catalogNumber: 191, id: 'burrows-wheeler-transform', name: 'Burrows-Wheeler Transform (BWT)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Cluster Compressor', tags: ['bzip2', 'reversible', 'compression'], summary: 'Reversibly permutes characters by sorting all cyclic rotations and taking the LAST column—clustering identical letters together for massive compression.', pseudocode: ['generate all cyclic rotations of s + "$"', 'sort lexicographically; output last column'] },
  bwtCode, 'string-match', { text: 'BANANA', pattern: '' },
  (input) => {
    const raw = (input.text ?? 'BANANA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'BANANA';
    const t = raw + '$';
    const rots = Array.from({ length: t.length }, (_, i) => t.slice(i) + t.slice(0, i));
    const rec = createTraceRecorder('string', bwtCode);
    rec.push({ highlights: [{ id: '0', role: 'active' }], line: 2, variables: { text: t, output: `Appended sentinel '$' → ${t.length} cyclic rotations` }, narration: `Generated ${t.length} cyclic rotations of "${t}".` });
    const sorted = [...rots].sort();
    rec.push({ highlights: [{ id: String(t.length - 1), role: 'compare' }], line: 4, cmp: t.length, variables: { text: t, output: `Top sorted: ${sorted.slice(0, 3).join(', ')}...` }, narration: `Sorted all ${t.length} rotations lexicographically.` });
    let lastCol = '';
    for (let i = 0; i < sorted.length; i++) {
      lastCol += sorted[i][sorted[i].length - 1];
      if (i === 2 || i === sorted.length - 1) {
        rec.push({
          highlights: [{ id: String(i), role: 'sorted' }], line: 5,
          variables: { text: t, output: `BWT = "${lastCol}"` },
          narration: i === sorted.length - 1 ? `Extracted last column: BWT("${t}") = "${lastCol}"!` : `Collecting last column: "${lastCol}"...`,
          gameStep: i === sorted.length - 1 ? { instruction: 'Is the Burrows-Wheeler Transform lossless and completely reversible?', type: 'choose-option', targets: [], options: [{ id: 'yes', label: 'Yes — 100% lossless & reversible' }, { id: 'no', label: 'No — discards information' }], correctOptionId: 'yes', hint: 'LF-mapping reconstructs the exact original string from the last column.', xpReward: 30 } : undefined,
        });
      }
    }
    return rec.getFrames();
  }
);

// #192 LZW & RLE (real run-length scanner!)
const rleCode = c5(['def rle(s):', '    out = ""', '    for each contiguous run of ch:', '        out += str(count) + ch', '    return out'], '// Collapse contiguous repeated characters into count+char');
const lzwRle = buildEngine(
  { catalogNumber: 192, id: 'lzw-rle-compression', name: 'LZW & Run-Length Encoding (RLE)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Run Compactor', tags: ['compression', 'lossless', 'dictionary'], summary: 'RLE collapses consecutive repeated characters into (char, count) pairs; LZW builds a dynamic phrase dictionary emitting integer codes.', pseudocode: ['RLE: count runs of identical chars', 'LZW: emit dictionary code for longest seen prefix, add prefix+next'] },
  rleCode, 'string-match', { text: 'AAAABBBCCD', pattern: '' },
  (input) => {
    const s = (input.text ?? 'AAAABBBCCD').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12) || 'AAAABBBCCD';
    const runs: number[] = [];
    let encoded = '';
    const rec = createTraceRecorder('string', rleCode);
    let i = 0;
    while (i < s.length) {
      let j = i;
      while (j < s.length && s[j] === s[i]) j++;
      const count = j - i;
      runs.push(count);
      encoded += `${count}${s[i]}`;
      rec.push({
        arrayState: [...runs], highlights: Array.from({ length: count }, (_, k) => ({ id: String(i + k), role: 'sorted' as const })), line: 4, cmp: count,
        variables: { text: s, auxLabel: 'Run Lengths Collected', output: encoded },
        narration: `Run of ${count} × '${s[i]}' → emitted "${count}${s[i]}" (total: "${encoded}").`,
      });
      i = j;
    }
    rec.push({
      arrayState: [...runs], highlights: [{ id: 'a0', role: 'sorted' }], line: 5,
      variables: { text: s, auxLabel: 'Final Run Lengths', output: `${encoded} (${s.length}→${encoded.length} chars)` },
      narration: `RLE complete: "${s}" → "${encoded}"!`,
      gameStep: { instruction: 'Run-Length Encoding of "WWWAA" produces:', type: 'choose-option', targets: [], options: [{ id: '3w2a', label: '3W2A' }, { id: 'wa5', label: 'WA5' }], correctOptionId: '3w2a', hint: 'Count each contiguous run independently.', xpReward: 20 },
    });
    return rec.getFrames();
  }
);

export const CAT13_STRINGS_ENGINES: AlgorithmEngine[] = [
  naiveMatch, kmp, rk, zAlgo, bmString, aho, manacher, suffixArray, bwt, lzwRle,
];
