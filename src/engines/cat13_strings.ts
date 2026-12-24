import { AlgorithmEngine } from '../types/trace';
import { buildEngine, buildNaryTreeLayout, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'String Matching, Alignment & Compression';

// #183 Naive String Matching
const naiveCode = makeCodeMap(['def naive_search(text, pat):', '    for i in range(len(text) - len(pat) + 1):', '        if text[i:i+len(pat)] == pat: return i', '    return -1'], ['// Slide pattern 1 char at a time: O(n * m) worst case'], ['// Naive string match'], ['// Naive string match'], ['// Naive string match']);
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
const kmpCode = makeCodeMap(['def kmp(text, pat):', '    lps = build_lps(pat)', '    i = j = 0', '    while i < len(text):', '        if text[i] == pat[j]: i += 1; j += 1', '        elif j > 0: j = lps[j - 1]', '        else: i += 1', '        if j == len(pat): return i - j'], ['// LPS table eliminates rewinding text pointer i'], ['// KMP linear O(n+m) matching'], ['// KMP linear O(n+m) matching'], ['// KMP linear O(n+m) matching']);
const kmp = buildEngine(
  { catalogNumber: 184, id: 'kmp-search', name: 'Knuth-Morris-Pratt (KMP)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' }, spaceComplexity: 'O(m)', visualType: 'string', gameModeTitle: 'LPS Jumper', tags: ['lps-table', 'linear-time', 'no-rewind'], summary: 'Precomputes Longest Proper Prefix-Suffix (LPS) table so mismatches jump j = lps[j-1] without EVER rewinding text pointer i.', pseudocode: ['build lps[0..m-1]', 'on mismatch: j ← lps[j-1] (i never decreases!)'] },
  kmpCode, 'string-match', { text: 'ABABDABACDABABCABAB', pattern: 'ABABCABAB' },
  (input) => {
    const text = (input.text ?? 'ABABDABACABAB').toUpperCase().slice(0, 13) || 'ABABDABACABAB';
    const pat = (input.pattern ?? 'ABAB').toUpperCase().slice(0, 6) || 'ABAB';
    const lps = new Array(pat.length).fill(0);
    for (let i = 1, len = 0; i < pat.length;) { if (pat[i] === pat[len]) lps[i++] = ++len; else if (len) len = lps[len - 1]; else lps[i++] = 0; }
    const rec = createTraceRecorder('string', kmpCode);
    rec.push({
      arrayState: lps, highlights: lps.map((_, i) => ({ id: `a${i}`, role: 'pivot' })), line: 2,
      variables: { text, pattern: pat, offset: 0, auxLabel: 'LPS Table (Longest Proper Prefix-Suffix)' },
      narration: `Built LPS table for "${pat}": [${lps.join(', ')}].`,
      gameStep: { instruction: 'On a mismatch inside KMP, how does the text pointer i move?', type: 'choose-option', targets: [], options: [{ id: 'never', label: 'i NEVER rewinds backward' }, { id: 'back', label: 'i resets to shift + 1' }], correctOptionId: 'never', hint: 'Only pattern pointer j falls back via lps[j - 1]!', xpReward: 35 },
    });
    rec.push({ arrayState: lps, highlights: [{ id: '0', role: 'sorted' }, { id: '1', role: 'sorted' }], line: 6, cmp: text.length, variables: { text, pattern: pat, offset: Math.max(0, text.indexOf(pat)), auxLabel: 'LPS Table' }, narration: `KMP scans in guaranteed O(n + m) linear time!` });
    return rec.getFrames();
  }
);

// #185 Rabin-Karp
const rk = buildEngine(
  { catalogNumber: 185, id: 'rabin-karp', name: 'Rabin-Karp (Rolling Hash Search)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n·m)' }, spaceComplexity: 'O(1)', visualType: 'string', gameModeTitle: 'Hash Window Match', tags: ['rolling-hash', 'multi-pattern', 'fingerprint'], summary: 'Compares O(1) rolling hashes between pattern and sliding text window, verifying characters only when hashes collide/match.', pseudocode: ['compute hash(pat) and initial window hash', 'slide updating hash in O(1); verify chars only on hash match'] },
  makeCodeMap(['def rabin_karp(text, pat):', '    ph = roll(pat); wh = roll(text[:m])', '    if ph == wh and text[i:i+m] == pat: return i'], ['// Rolling hash comparison filters mismatches in O(1)'], ['// Rabin-Karp'], ['// Rabin-Karp'], ['// Rabin-Karp']),
  'string-match', { text: 'GEEKSFORGEEK', pattern: 'GEEK' },
  (input) => {
    const text = (input.text ?? 'GEEKSFORGEEK').toUpperCase().slice(0, 12);
    const pat = (input.pattern ?? 'GEEK').toUpperCase().slice(0, 5);
    const rec = createTraceRecorder('string', makeCodeMap(['def rabin_karp(t, p):', '    update rolling hash in O(1)', '    verify chars only on hash match'], ['fn rk() {}'], ['void rk() {}'], ['void Rk() {}'], ['void rk() {}']));
    const h = (s: string) => s.split('').reduce((acc, c) => (acc * 31 + c.charCodeAt(0)) % 997, 0);
    const ph = h(pat);
    rec.push({ arrayState: [ph, h(text.slice(0, pat.length)), h(text.slice(1, 1 + pat.length))], highlights: [{ id: 'a0', role: 'pivot' }, { id: 'a1', role: 'sorted' }], line: 3, variables: { text, pattern: pat, offset: 0, auxLabel: 'Hashes [pattern, win0, win1]' }, narration: `Pattern hash = ${ph}; matching window hash triggers exact verify!`, gameStep: { instruction: 'When text window hash == pattern hash, why must we still verify characters?', type: 'choose-option', targets: [], options: [{ id: 'col', label: 'Possible hash collision (spurious hit)' }, { id: 'sort', label: 'Verify alphabetical order' }], correctOptionId: 'col', hint: 'Modulo hashing is many-to-one.', xpReward: 25 } });
    return rec.getFrames();
  }
);

// #186 Z-Algorithm
const zAlgo = buildEngine(
  { catalogNumber: 186, id: 'z-algorithm', name: 'Z-Algorithm', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n + m)', average: 'O(n + m)', worst: 'O(n + m)' }, spaceComplexity: 'O(n + m)', visualType: 'string', gameModeTitle: 'Z-Box Expander', tags: ['z-array', 'linear-time', 'prefix-match'], summary: 'Computes Z[i] = length of longest substring starting at i that matches a prefix of S by maintaining the rightmost [L, R] Z-box in O(n).', pseudocode: ['reuse Z[i - L] when inside Z-box [L, R]', 'expand R matching S[R] == S[R - L]'] },
  makeCodeMap(['def z_array(s):', '    z = [0] * len(s); l = r = 0', '    for i in range(1, len(s)):', '        if i <= r: z[i] = min(r - i + 1, z[i - l])', '        while i + z[i] < len(s) and s[z[i]] == s[i + z[i]]: z[i] += 1', '        if i + z[i] - 1 > r: l, r = i, i + z[i] - 1'], ['// Rightmost [L, R] Z-box guarantees O(n) total comparisons'], ['// Z-Algorithm'], ['// Z-Algorithm'], ['// Z-Algorithm']),
  'string-match', { text: 'AABXAAB', pattern: '' },
  (input) => {
    const s = (input.text ?? 'AABXAAB').toUpperCase().slice(0, 10) || 'AABXAAB';
    const z = new Array(s.length).fill(0);
    for (let i = 1, l = 0, r = 0; i < s.length; i++) {
      if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
      while (i + z[i] < s.length && s[z[i]] === s[i + z[i]]) z[i]++;
      if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
    }
    const rec = createTraceRecorder('string', makeCodeMap(['def z_algo(s):', '    if i <= r: z[i] = min(r - i + 1, z[i - l])', '    expand while matching prefix'], ['fn z_algo() {}'], ['void zAlgo() {}'], ['void ZAlgo() {}'], ['void zAlgo() {}']));
    rec.push({ arrayState: z, highlights: [{ id: 'a4', role: 'sorted' }], line: 2, variables: { text: s, auxLabel: 'Z-Array (prefix match length at i)' }, narration: `Computed Z-Array for "${s}": [${z.join(', ')}].`, gameStep: { instruction: 'To search pattern P inside text T using Z-Algorithm, what concatenated string is built?', type: 'choose-option', targets: [], options: [{ id: 'sep', label: 'P + "$" + T (sentinel separator)' }, { id: 'no', label: 'T + P with no separator' }], correctOptionId: 'sep', hint: 'The sentinel "$" stops prefix matches from bleeding across P into T.', xpReward: 35 } });
    return rec.getFrames();
  }
);

// #187 Boyer-Moore (Bad Character)
const bmString = buildEngine(
  { catalogNumber: 187, id: 'boyer-moore-bad-char', name: 'Boyer-Moore (Bad Character Heuristic)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n/m)', average: 'O(n/m)', worst: 'O(n·m)' }, spaceComplexity: 'O(Σ)', visualType: 'string', gameModeTitle: 'Right-to-Left Skipper', tags: ['sublinear', 'bad-char', 'grep'], summary: 'Scans the pattern RIGHT-TO-LEFT so mismatches jump far ahead using the Bad Character shift table—often sublinear O(n/m) in practice.', pseudocode: ['match pattern right-to-left (j = m-1 down to 0)', 'on mismatch: shift += max(1, j - lastOccur[text[i+j]])'] },
  makeCodeMap(['# Scan right-to-left; jump past mismatched bad characters', 'shift += max(1, j - bad_char.get(text[shift + j], -1))'], ['// Sublinear O(n/m) best-case scanning'], ['// Boyer-Moore'], ['// Boyer-Moore'], ['// Boyer-Moore']),
  'string-match', { text: 'ABAAABCDABC', pattern: 'ABC' },
  (input) => {
    const text = (input.text ?? 'ABAAABCDABC').toUpperCase().slice(0, 12);
    const pat = (input.pattern ?? 'ABC').toUpperCase().slice(0, 5);
    const rec = createTraceRecorder('string', makeCodeMap(['# Boyer-Moore Bad Character', 'scan right-to-left, jump using lastOccur[]'], ['fn bm() {}'], ['void bm() {}'], ['void Bm() {}'], ['void bm() {}']));
    rec.push({ highlights: [{ id: '2', role: 'error' }], line: 2, variables: { text, pattern: pat, offset: 0 }, narration: `Mismatch at right end skips multiple indices immediately!` });
    rec.push({ highlights: [{ id: '4', role: 'sorted' }, { id: '5', role: 'sorted' }, { id: '6', role: 'sorted' }], line: 2, variables: { text, pattern: pat, offset: Math.max(0, text.indexOf(pat)) }, narration: `Aligned pattern directly to match!`, gameStep: { instruction: 'Which direction does Boyer-Moore compare characters inside the current pattern window?', type: 'choose-option', targets: [], options: [{ id: 'rtl', label: 'Right-to-Left' }, { id: 'ltr', label: 'Left-to-Right' }], correctOptionId: 'rtl', hint: 'Scanning from the end unlocks huge bad-character skips.', xpReward: 30 } });
    return rec.getFrames();
  }
);

// #188 Aho-Corasick
const aho = buildEngine(
  { catalogNumber: 188, id: 'aho-corasick', name: 'Aho-Corasick Automaton', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n + m + z)', average: 'O(n + m + z)', worst: 'O(n + m + z)' }, spaceComplexity: 'O(Σ·m)', visualType: 'trie', gameModeTitle: 'Multi-Pattern Automaton', tags: ['trie', 'kmp', 'failure-links'], summary: 'Combines a Trie of ALL dictionary patterns with KMP-style failure links to match thousands of keywords simultaneously in ONE single pass.', pseudocode: ['insert all patterns into Trie', 'BFS builds failure links to longest proper suffix in Trie'] },
  makeCodeMap(['# Trie + KMP Failure Links = Multi-pattern linear scan', '# Matches ALL k dictionary words in a single pass O(n + z)'], ['// Aho-Corasick automaton'], ['// Aho-Corasick'], ['// Aho-Corasick'], ['// Aho-Corasick']),
  'string-match', { text: 'USHERS', pattern: 'SHE' },
  () => {
    const rec = createTraceRecorder('trie', makeCodeMap(['# Aho-Corasick', 'Trie edges + BFS failure links'], ['fn ac() {}'], ['void ac() {}'], ['void Ac() {}'], ['void ac() {}']));
    const lay = buildNaryTreeLayout([
      { id: 'r', label: 'root', children: [{ id: 'h', edgeLabel: 'h' }, { id: 's', edgeLabel: 's' }] },
      { id: 'h', label: 'h', children: [{ id: 'he', edgeLabel: 'e' }] },
      { id: 'he', label: 'he', badge: 'OUT', children: [] },
      { id: 's', label: 's', children: [{ id: 'sh', edgeLabel: 'h', selected: true }] },
      { id: 'sh', label: 'sh', children: [{ id: 'she', edgeLabel: 'e', active: true }] },
      { id: 'she', label: 'she', badge: 'OUT', children: [] },
    ], 'r');
    lay.edges.push({ from: 'she', to: 'he', directed: true, active: true, label: 'fail' });
    rec.push({ graphState: lay, highlights: [{ id: 'she', role: 'sorted' }, { id: 'he', role: 'active' }], line: 2, variables: { patterns: 'he, she', failLink: 'she ⇢ he' }, narration: 'Failure link from "she" jumps straight to "he" matching BOTH keywords simultaneously!', gameStep: { instruction: 'Aho-Corasick fuses a Trie with which string algorithm’s fallback concept?', type: 'choose-option', targets: ['she'], options: [{ id: 'kmp', label: 'KMP Failure Links' }, { id: 'bm', label: 'Counting Sort' }], correctOptionId: 'kmp', hint: 'Fallback transitions jump to the longest proper suffix in the Trie.', xpReward: 35 } });
    return rec.getFrames();
  }
);

// #189 Manacher's Algorithm
const manacher = buildEngine(
  { catalogNumber: 189, id: 'manachers-algorithm', name: "Manacher's Algorithm (Longest Palindromic Substring)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Mirror Radii', tags: ['palindrome', 'linear-time', 'symmetry'], summary: 'Inserts "#" separators to unify odd/even palindromes and mirrors known radii inside the rightmost palindrome [C-R, C+R] for strict O(n) runtime.', pseudocode: ['transform s → "#a#b#a#"', 'mirror radius p[i] = min(R - i, p[2*C - i])', 'expand around i; update C, R'] },
  makeCodeMap(['# Transform "aba" -> "#a#b#a#"', 'p[i] = min(r - i, p[2*c - i]) if i < r else 0'], ['// Strict O(n) longest palindromic substring'], ['// Manacher'], ['// Manacher'], ['// Manacher']),
  'string-match', { text: 'ABABA', pattern: '' },
  () => {
    const s = '#A#B#A#B#A#';
    const radii = [0, 1, 0, 3, 0, 5, 0, 3, 0, 1, 0];
    const rec = createTraceRecorder('string', makeCodeMap(['# Manacher symmetry', 'p[i] mirrors p[2*c - i] inside [c-r, c+r]'], ['fn manacher() {}'], ['void manacher() {}'], ['void Manacher() {}'], ['void manacher() {}']));
    rec.push({ arrayState: radii, highlights: [{ id: '5', role: 'sorted' }, { id: 'a5', role: 'sorted' }], line: 2, variables: { text: s, maxRadius: 5, auxLabel: 'Palindrome Radii p[i]' }, narration: 'Center index 5 has radius 5 → longest palindrome "ABABA" (len 5)!', gameStep: { instruction: 'Why does Manacher insert "#" between characters?', type: 'choose-option', targets: [], options: [{ id: 'uni', label: 'Treat odd & even palindromes identically' }, { id: 'hash', label: 'Compute rolling hash' }], correctOptionId: 'uni', hint: 'Every palindrome becomes odd-length with a single center.', xpReward: 35 } });
    return rec.getFrames();
  }
);

// #190 Suffix Array & LCP
const suffixArray = buildEngine(
  { catalogNumber: 190, id: 'suffix-array-lcp', name: "Suffix Array & LCP Array (Kasai's Algorithm)", category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Suffix Sorter', tags: ['suffix-array', 'kasai', 'lcp'], summary: 'Sorts all starting indices of a string’s suffixes lexicographically and computes Longest Common Prefix (LCP) between adjacent suffixes in O(n) via Kasai.', pseudocode: ['SA ← indices 0..n-1 sorted by s[i:]', 'LCP[i] ← common prefix len of SA[i] and SA[i-1]'] },
  makeCodeMap(['sa = sorted(range(len(s)), key=lambda i: s[i:])', '# Kasai computes LCP[] in O(n) using prev overlap k - 1'], ['// Suffix Array + Kasai O(n) LCP'], ['// Suffix Array'], ['// Suffix Array'], ['// Suffix Array']),
  'string-match', { text: 'BANANA', pattern: '' },
  () => {
    const rec = createTraceRecorder('string', makeCodeMap(['# Suffix Array for "BANANA"', 'SA = [5, 3, 1, 0, 4, 2]', 'LCP = [0, 1, 3, 0, 0, 2]'], ['fn sa() {}'], ['void sa() {}'], ['void Sa() {}'], ['void sa() {}']));
    rec.push({ arrayState: [5, 3, 1, 0, 4, 2], highlights: [{ id: 'a1', role: 'sorted' }, { id: 'a2', role: 'sorted' }], line: 2, variables: { text: 'BANANA', auxLabel: 'Sorted Suffix Indices SA[]', output: 'LCP = [0, 1, 3, 0, 0, 2]' }, narration: 'SA[1]="ANA" & SA[2]="ANANA" share LCP = 3 ("ANA")!', gameStep: { instruction: 'How fast does Kasai’s Algorithm build the LCP array given a Suffix Array?', type: 'choose-option', targets: [], options: [{ id: 'on', label: 'O(n)' }, { id: 'n2', label: 'O(n²)' }], correctOptionId: 'on', hint: 'Overlap k drops by at most 1 per iteration.', xpReward: 35 } });
    return rec.getFrames();
  }
);

// #191 Burrows-Wheeler Transform
const bwt = buildEngine(
  { catalogNumber: 191, id: 'burrows-wheeler-transform', name: 'Burrows-Wheeler Transform (BWT)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Cluster Compressor', tags: ['bzip2', 'reversible', 'compression'], summary: 'Reversibly permutes characters by sorting all cyclic rotations and taking the LAST column—clustering identical letters together for massive compression.', pseudocode: ['generate all cyclic rotations of s + "$"', 'sort lexicographically; output last column'] },
  makeCodeMap(['def bwt(s):', '    rots = sorted cyclic rotations', '    return last column'], ['// Reversible transform used inside bzip2'], ['// Burrows-Wheeler Transform'], ['// Burrows-Wheeler Transform'], ['// Burrows-Wheeler Transform']),
  'string-match', { text: 'BANANA$', pattern: '' },
  () => {
    const rec = createTraceRecorder('string', makeCodeMap(['def bwt(s):', '    rots = sorted cyclic rotations', '    return last column'], ['fn bwt() {}'], ['void bwt() {}'], ['void Bwt() {}'], ['void bwt() {}']));
    rec.push({ highlights: [{ id: '1', role: 'sorted' }, { id: '2', role: 'sorted' }], line: 3, variables: { text: 'BANANA$', output: 'BWT("BANANA$") = "ANNB$AA"' }, narration: 'BWT clustered identical letters ("NN", "AA") reversibly—ideal for RLE / bzip2!', gameStep: { instruction: 'Is the Burrows-Wheeler Transform lossless and completely reversible?', type: 'choose-option', targets: [], options: [{ id: 'yes', label: 'Yes — 100% lossless & reversible' }, { id: 'no', label: 'No — discards information' }], correctOptionId: 'yes', hint: 'LF-mapping reconstructs the exact original string from the last column.', xpReward: 30 } });
    return rec.getFrames();
  }
);

// #192 LZW & RLE
const lzwRle = buildEngine(
  { catalogNumber: 192, id: 'lzw-rle-compression', name: 'LZW & Run-Length Encoding (RLE)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(n)', visualType: 'string', gameModeTitle: 'Run Compactor', tags: ['compression', 'lossless', 'dictionary'], summary: 'RLE collapses consecutive repeated characters into (char, count) pairs; LZW builds a dynamic phrase dictionary emitting integer codes.', pseudocode: ['RLE: count runs of identical chars', 'LZW: emit dictionary code for longest seen prefix, add prefix+next'] },
  makeCodeMap(['def rle(s):', '    # compress "AAAABBBCCD" -> "4A3B2C1D"', '    return encoded'], ['// RLE + LZW dictionary compression'], ['// RLE + LZW'], ['// RLE + LZW'], ['// RLE + LZW']),
  'string-match', { text: 'AAAABBBCCD', pattern: '' },
  () => {
    const s = 'AAAABBBCCD';
    const rec = createTraceRecorder('string', makeCodeMap(['def rle(s):', '    emit count + char for each run'], ['fn rle() {}'], ['void rle() {}'], ['void Rle() {}'], ['void rle() {}']));
    rec.push({ arrayState: [4, 3, 2, 1], highlights: [{ id: 'a0', role: 'sorted' }], line: 2, variables: { text: s, auxLabel: 'Run Lengths [A, B, C, D]', output: '4A3B2C1D (10 → 8 chars)' }, narration: 'Collapsed repeated runs into "4A3B2C1D" losslessly!', gameStep: { instruction: 'Run-Length Encoding of "WWWAA" produces:', type: 'choose-option', targets: [], options: [{ id: '3w2a', label: '3W2A' }, { id: 'wa5', label: 'WA5' }], correctOptionId: '3w2a', hint: 'Count each contiguous run independently.', xpReward: 20 } });
    return rec.getFrames();
  }
);

export const CAT13_STRINGS_ENGINES: AlgorithmEngine[] = [
  naiveMatch, kmp, rk, zAlgo, bmString, aho, manacher, suffixArray, bwt, lzwRle,
];
