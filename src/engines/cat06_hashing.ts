import { AlgorithmEngine } from '../types/trace';
import { buildCircularNodes, buildEngine, createTraceRecorder, makeCodeMap, sanitizeNumberArray } from './helpers';

const CAT = 'Hashing & Probabilistic Data Structures';

function hashCode(name: string, body: string): ReturnType<typeof makeCodeMap> {
  return makeCodeMap(
    [`def ${name}(keys, size):`, `    # ${body}`, '    for k in keys:', '        h = k % size', '        insert(table, h, k)'],
    [`fn ${name}(keys: &[i32], size: usize) {`, `    // ${body}`, '    for &k in keys { let h = (k as usize) % size; insert(table, h, k); }', '}'],
    [`void ${name}(int keys[], int n, int size) {`, `    // ${body}`, '    for (int i = 0; i < n; i++) { int h = keys[i] % size; insert(table, h, keys[i]); }', '}'],
    [`static void ${name}(int[] keys, int size) {`, `    // ${body}`, '    foreach (int k in keys) { int h = k % size; Insert(table, h, k); }', '}'],
    [`static void ${name}(int[] keys, int size) {`, `    // ${body}`, '    for (int k : keys) { int h = k % size; insert(table, h, k); }', '}']
  );
}

// #71 Separate Chaining
const separateChaining = buildEngine(
  { catalogNumber: 71, id: 'separate-chaining', name: 'Separate Chaining Hash Table', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(n)' }, spaceComplexity: 'O(n + m)', visualType: 'bit-math', gameModeTitle: 'Bucket Chainer', tags: ['hash-table', 'collision', 'buckets'], summary: 'Resolves hash collisions by storing a linked bucket list inside each table slot h(k) = k mod m.', pseudocode: ['h ← k mod m', 'append k to bucket[h]'] },
  hashCode('separate_chaining', 'Append colliding keys into bucket[k % size]'), 'array', { array: [14, 21, 7, 18, 25, 11] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [14, 21, 7, 18, 25, 11], 3, 8);
    const m = 7; const buckets: string[][] = Array.from({ length: m }, () => []);
    const rec = createTraceRecorder('bit-math', hashCode('separate_chaining', 'Append colliding keys into bucket[k % size]'));
    for (const k of keys) {
      const h = k % m; buckets[h].push(String(k));
      rec.push({
        matrixState: { rowHeaders: ['Bucket'], colHeaders: buckets.map((_, i) => `[${i}]`), cells: [buckets.map((b) => (b.length ? b.join('→') : '·'))] },
        highlights: [{ id: `0,${h}`, role: buckets[h].length > 1 ? 'swap' : 'sorted' }], line: 4, swp: 1,
        variables: { formula: `h(${k}) = ${k} mod ${m} = ${h}`, loadFactor: (keys.indexOf(k) + 1) / m },
        narration: `Inserted ${k} into chain [${h}]${buckets[h].length > 1 ? ' (collision resolved via chaining!)' : ''}.`,
        gameStep: k === 21 ? { instruction: `h(21) = 21 mod 7 = ?`, type: 'choose-option', targets: [], options: [{ id: '0', label: 'Bucket [0]' }, { id: '3', label: 'Bucket [3]' }], correctOptionId: '0', hint: '21 is divisible by 7.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #72 Linear Probing
const linearProbing = buildEngine(
  { catalogNumber: 72, id: 'linear-probing', name: 'Linear Probing (Open Addressing)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(n)' }, spaceComplexity: 'O(m)', visualType: 'bit-math', gameModeTitle: 'Next Slot Probe', tags: ['open-addressing', 'clustering', 'hash'], summary: 'On collision at h(k), scans sequentially (h + 1, h + 2, ...) mod m to place the key in the next empty slot.', pseudocode: ['i ← k mod m', 'while table[i] occupied: i ← (i + 1) mod m', 'table[i] ← k'] },
  hashCode('linear_probing', 'Probe (h + step) % size linearly until empty'), 'array', { array: [14, 21, 28, 17, 24] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [14, 21, 28, 17, 24], 3, 6);
    const m = 7; const tbl = new Array(m).fill(0);
    const rec = createTraceRecorder('bit-math', hashCode('linear_probing', 'Probe (h + step) % size linearly until empty'));
    for (const k of keys) {
      let i = k % m, probes = 0;
      while (tbl[i] !== 0) { i = (i + 1) % m; probes++; }
      tbl[i] = k;
      rec.push({
        arrayState: tbl, highlights: [{ id: i, role: probes > 0 ? 'swap' : 'sorted' }], line: 4, cmp: probes + 1, swp: 1,
        variables: { formula: `h(${k})=${k % m}, placed at [${i}] (+${probes} probe${probes === 1 ? '' : 's'})` },
        narration: `Placed ${k} at slot [${i}] after ${probes} linear collision probe(s).`,
        gameStep: probes === 1 ? { instruction: `Slot [0] is occupied! Linear probing tries which slot next?`, type: 'select-node', targets: [1], hint: '(0 + 1) mod 7 = 1.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #73 Quadratic Probing
const quadraticProbing = buildEngine(
  { catalogNumber: 73, id: 'quadratic-probing', name: 'Quadratic Probing', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(n)' }, spaceComplexity: 'O(m)', visualType: 'bit-math', gameModeTitle: 'Square Jump Hash', tags: ['open-addressing', 'quadratic', 'clustering'], summary: 'Reduces primary clustering by probing at offsets +1², +2², +3² mod m instead of +1 steps.', pseudocode: ['h ← k mod m', 'for j = 0,1,2,...: idx ← (h + j²) mod m'] },
  hashCode('quadratic_probing', 'Probe (h + j*j) % size to reduce primary clustering'), 'array', { array: [14, 21, 28, 35, 16] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [14, 21, 28, 35, 16], 3, 6);
    const m = 7; const tbl = new Array(m).fill(0);
    const rec = createTraceRecorder('bit-math', hashCode('quadratic_probing', 'Probe (h + j*j) % size'));
    for (const k of keys) {
      const h = k % m; let j = 0; let idx = h;
      while (tbl[idx] !== 0 && j < m) { j++; idx = (h + j * j) % m; }
      tbl[idx] = k;
      rec.push({
        arrayState: tbl, highlights: [{ id: idx, role: j > 0 ? 'compare' : 'sorted' }], line: 4, cmp: j + 1, swp: 1,
        variables: { formula: `(${h} + ${j}²) mod ${m} = ${idx}` }, narration: `Inserted ${k} at [${idx}] using offset j²=${j * j}.`,
        gameStep: j === 2 ? { instruction: `Base hash h=0, collision #2 (j=2). Quadratic probe offset is:`, type: 'choose-option', targets: [idx], options: [{ id: '4', label: '0 + 2² = 4' }, { id: '2', label: '0 + 2 = 2' }], correctOptionId: '4', hint: 'Quadratic probing squares the step counter j.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #74 Double Hashing
const doubleHashing = buildEngine(
  { catalogNumber: 74, id: 'double-hashing', name: 'Double Hashing', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(n)' }, spaceComplexity: 'O(m)', visualType: 'bit-math', gameModeTitle: 'Dual Hash Stepper', tags: ['open-addressing', 'two-hashes', 'hash'], summary: 'Eliminates both primary and secondary clustering by computing each key’s unique step size via a second hash h2(k) = R - (k mod R).', pseudocode: ['h1 ← k mod m; h2 ← 5 - (k mod 5)', 'probe (h1 + j * h2) mod m'] },
  hashCode('double_hashing', 'Use h2(k) = 5 - (k % 5) as key-specific probe stride'), 'array', { array: [14, 21, 28, 19, 31] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [14, 21, 28, 19, 31], 3, 6);
    const m = 7; const tbl = new Array(m).fill(0);
    const rec = createTraceRecorder('bit-math', hashCode('double_hashing', 'Double hashing stride'));
    for (const k of keys) {
      const h1 = k % m, h2 = 5 - (k % 5); let j = 0; let idx = h1;
      while (tbl[idx] !== 0 && j < m) { j++; idx = (h1 + j * h2) % m; }
      tbl[idx] = k;
      rec.push({
        arrayState: tbl, highlights: [{ id: idx, role: j > 0 ? 'swap' : 'sorted' }], line: 4, cmp: j + 1, swp: 1,
        variables: { formula: `(${h1} + ${j}×${h2}) mod ${m} = ${idx}`, h1, h2 }, narration: `Inserted ${k} at [${idx}] with stride h2=${h2}.`,
        gameStep: j === 1 ? { instruction: 'Why must h2(k) NEVER return 0?', type: 'choose-option', targets: [], options: [{ id: 'loop', label: '0 stride causes infinite probing on same slot' }, { id: 'neg', label: 'Negative array index' }], correctOptionId: 'loop', hint: 'h1 + j*0 stays stuck on h1 forever!', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #75 Robin Hood Hashing
const robinHood = buildEngine(
  { catalogNumber: 75, id: 'robin-hood-hashing', name: 'Robin Hood Hashing', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(log n)' }, spaceComplexity: 'O(m)', visualType: 'bit-math', gameModeTitle: 'Rich-to-Poor Swap', tags: ['open-addressing', 'psl', 'variance'], summary: 'Minimizes probe-sequence length (PSL) variance by stealing a slot from a "rich" key (smaller PSL) whenever the incoming key has traveled further.', pseudocode: ['if probeDist(incoming) > probeDist(resident):', '  swap incoming with resident and continue probing'] },
  hashCode('robin_hood', 'Steal slot from resident with smaller probe distance'), 'array', { array: [14, 21, 15, 22, 28] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [14, 21, 15, 22, 28], 3, 6);
    const m = 7;
    const tbl = new Array(m).fill(0);
    const psl = new Array(m).fill(0);
    const rec = createTraceRecorder('bit-math', hashCode('robin_hood', 'Equalize probe distances'));
    let asked = false;
    for (const rawKey of keys) {
      let cur = rawKey, curPsl = 0;
      let idx = ((cur % m) + m) % m;
      let stole = false;
      for (let step = 0; step < m; step++) {
        if (tbl[idx] === 0) {
          tbl[idx] = cur; psl[idx] = curPsl;
          rec.push({
            arrayState: tbl, highlights: [{ id: idx, role: stole ? 'swap' : 'sorted' }], line: stole ? 4 : 3, cmp: step + 1, swp: 1,
            variables: { formula: `insert(${rawKey}) → slot [${idx}] (PSL=${curPsl})`, pslMap: tbl.map((v, i) => (v ? `[${i}]:${v}(p${psl[i]})` : '')).filter(Boolean).join(' ') },
            narration: stole ? `Stolen slot shifted ${cur} into [${idx}] with PSL=${curPsl}.` : `Inserted ${cur} into empty slot [${idx}] (PSL=${curPsl}).`,
            gameStep: !asked && (stole || step >= 1 || rawKey === keys[keys.length - 1]) ? { instruction: 'In Robin Hood Hashing, who wins the contested slot?', type: 'choose-option', targets: [idx], options: [{ id: 'poor', label: 'Key farther from home (higher PSL)' }, { id: 'rich', label: 'Key closer to home (lower PSL)' }], correctOptionId: 'poor', hint: 'Take from the rich (low PSL), give to the poor (high PSL).', xpReward: 35 } : undefined,
          });
          if (stole || step >= 1 || rawKey === keys[keys.length - 1]) asked = true;
          break;
        }
        if (curPsl > psl[idx]) {
          const oldVal = tbl[idx], oldPsl = psl[idx];
          tbl[idx] = cur; psl[idx] = curPsl;
          rec.push({
            arrayState: tbl, highlights: [{ id: idx, role: 'swap' }], line: 4, cmp: 1, swp: 2,
            variables: { formula: `${cur} (PSL=${curPsl}) STOLE slot [${idx}] from ${oldVal} (PSL=${oldPsl})!` },
            narration: `Robin Hood swap at [${idx}]: ${cur} (PSL=${curPsl}) displaced ${oldVal} (PSL=${oldPsl}).`,
          });
          cur = oldVal; curPsl = oldPsl; stole = true;
        }
        idx = (idx + 1) % m; curPsl++;
      }
    }
    return rec.getFrames();
  }
);

// #76 Cuckoo Hashing
const cuckoo = buildEngine(
  { catalogNumber: 76, id: 'cuckoo-hashing', name: 'Cuckoo Hashing', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(n)', visualType: 'bit-math', gameModeTitle: 'Two-Nest Evictor', tags: ['worst-case-o1', 'two-tables', 'eviction'], summary: 'Guarantees O(1) worst-case lookups by allowing each key exactly two candidate slots across two hash tables—evicting occupants on insert.', pseudocode: ['check T1[h1(k)] and T2[h2(k)]', 'on insert: kick occupant to its alternate table'] },
  hashCode('cuckoo_hash', 'Guaranteed O(1) lookup in T1[h1(k)] or T2[h2(k)]'), 'array', { array: [10, 20, 15, 25, 11] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [10, 20, 15, 25, 11], 3, 7);
    const m = 5;
    const t1: Array<number | string> = new Array(m).fill('·');
    const t2: Array<number | string> = new Array(m).fill('·');
    const h1 = (k: number) => ((k % m) + m) % m;
    const h2 = (k: number) => ((Math.floor(Math.abs(k) / m) * 2 + 1) % m);
    const rec = createTraceRecorder('bit-math', hashCode('cuckoo_hash', 'Two-table eviction'));
    let asked = false;
    for (const key of keys) {
      let cur = key;
      let table = 0;
      let evictions = 0;
      for (let kick = 0; kick < 6; kick++) {
        const pos = table === 0 ? h1(cur) : h2(cur);
        const arr = table === 0 ? t1 : t2;
        if (arr[pos] === '·') {
          arr[pos] = cur;
          rec.push({
            matrixState: { rowHeaders: ['Table 1', 'Table 2'], colHeaders: ['[0]', '[1]', '[2]', '[3]', '[4]'], cells: [t1.slice(), t2.slice()] },
            highlights: [{ id: `${table},${pos}`, role: evictions > 0 ? 'swap' : 'sorted' }], line: 3, swp: 1,
            variables: { formula: `insert(${key}) → T${table + 1}[${pos}] = ${cur} (kicks=${evictions})`, h1: `${cur}%${m}=${h1(cur)}`, h2: h2(cur) },
            narration: `Placed ${cur} into empty nest T${table + 1}[${pos}] after ${evictions} eviction(s).`,
            gameStep: !asked && (evictions > 0 || key === keys[keys.length - 1]) ? { instruction: 'How many slots must Cuckoo Hashing inspect in the worst case during a lookup?', type: 'choose-option', targets: [], options: [{ id: '2', label: 'Exactly 2 slots' }, { id: 'n', label: 'Up to n slots' }], correctOptionId: '2', hint: 'One probe in T1 and one in T2.', xpReward: 30 } : undefined,
          });
          if (evictions > 0 || key === keys[keys.length - 1]) asked = true;
          break;
        }
        const displaced = arr[pos] as number;
        arr[pos] = cur;
        rec.push({
          matrixState: { rowHeaders: ['Table 1', 'Table 2'], colHeaders: ['[0]', '[1]', '[2]', '[3]', '[4]'], cells: [t1.slice(), t2.slice()] },
          highlights: [{ id: `${table},${pos}`, role: 'swap' }], line: 4, swp: 1,
          variables: { formula: `${cur} evicted ${displaced} from T${table + 1}[${pos}] → T${2 - table}[${table === 0 ? h2(displaced) : h1(displaced)}]` },
          narration: `Collision at T${table + 1}[${pos}]! ${cur} kicked out ${displaced} to alternate table T${2 - table}.`,
        });
        cur = displaced; table = 1 - table; evictions++;
      }
    }
    return rec.getFrames();
  }
);

// #77 Polynomial Rolling Hash
const polyHash = buildEngine(
  { catalogNumber: 77, id: 'polynomial-rolling-hash', name: 'Polynomial Rolling Hash', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(n)', average: 'O(n)', worst: 'O(n)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Base-P Encoder', tags: ['rolling-hash', 'strings', 'modulo'], summary: 'Encodes strings as base-p polynomials mod M so sliding window hashes update in O(1) without rehashing the whole substring.', pseudocode: ['h ← (h * p + ord(ch)) mod M'] },
  makeCodeMap(
    ['def rolling_hash(s, p=31, m=10**9+7):', '    h = 0', '    for ch in s:', '        h = (h * p + ord(ch) - 64) % m', '    return h'],
    ['fn rolling_hash(s: &str) -> u64 { let mut h = 0; for b in s.bytes() { h = (h * 31 + b as u64) % 1_000_000_007; } h }'],
    ['long rollingHash(const char* s) { long h = 0; while (*s) h = (h * 31 + *s++) % 1000000007; return h; }'],
    ['static long RollingHash(string s) { long h = 0; foreach (char c in s) h = (h * 31 + c) % 1_000_000_007; return h; }'],
    ['static long rollingHash(String s) { long h = 0; for (char c : s.toCharArray()) h = (h * 31 + c) % 1_000_000_007; return h; }']
  ),
  'string-match', { text: 'ALGO', pattern: '' },
  (input) => {
    const s = (input.text ?? 'ALGO').toUpperCase().slice(0, 8) || 'ALGO';
    const p = 31, mod = 10007; let h = 0;
    const rec = createTraceRecorder('bit-math', makeCodeMap(['def rolling_hash(s):', '    h = 0', '    for ch in s: h = (h * 31 + ord(ch)) % 10007', '    return h'], ['fn rolling_hash() {}'], ['long rollingHash() {}'], ['long RollingHash() {}'], ['long rollingHash() {}']));
    const hist: number[] = [];
    for (let i = 0; i < s.length; i++) {
      const code = s.charCodeAt(i) - 64; const prev = h;
      h = (h * p + code) % mod; hist.push(h);
      rec.push({
        arrayState: hist, highlights: [{ id: i, role: 'sorted' }], line: 3, ops: 2,
        variables: { formula: `(${prev} × 31 + ${code} ['${s[i]}']) mod ${mod} = ${h}`, hash: h },
        narration: `Absorbed '${s[i]}' (${code}) → rolling hash = ${h}.`,
        gameStep: i === 1 ? { instruction: 'Why do we take modulo a large prime M in Polynomial Rolling Hash?', type: 'choose-option', targets: [], options: [{ id: 'ovf', label: 'Prevent integer overflow & reduce collisions' }, { id: 'sort', label: 'Keep characters sorted' }], correctOptionId: 'ovf', hint: 'Large prime modulus distributes values uniformly within fixed bit width.', xpReward: 25 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #78 Consistent Hashing
const consistentHash = buildEngine(
  { catalogNumber: 78, id: 'consistent-hashing', name: 'Consistent Hashing', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(log n)' }, spaceComplexity: 'O(n)', visualType: 'graph', gameModeTitle: 'Hash Ring Architect', tags: ['distributed-systems', 'ring', 'minimal-remap'], summary: 'Maps both servers and keys onto a 0..359° circular ring; each key routes clockwise to the next node so adding/removing a server remaps only ~1/n keys.', pseudocode: ['place nodes at hash(node) mod 360', 'route key clockwise to next server node'] },
  hashCode('consistent_hash', 'Binary search clockwise on hash ring 0..359'), 'array', { array: [12, 45, 78, 25] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [12, 45, 78, 25], 3, 5);
    const servers = [{ id: 'S1', deg: 30 }, { id: 'S2', deg: 150 }, { id: 'S3', deg: 270 }];
    const keyItems = keys.map((k, idx) => ({ id: `K${idx + 1}`, key: k, deg: (k * 37 + idx * 19) % 360 }));
    const owner = (deg: number, srvs: Array<{ id: string; deg: number }>) => {
      const sorted = [...srvs].sort((a, b) => a.deg - b.deg);
      return sorted.find((s) => s.deg >= deg) ?? sorted[0];
    };
    const buildRing = (srvs: Array<{ id: string; deg: number }>, activeKeyId?: string) => {
      const all = [
        ...srvs.map((s) => ({ id: `${s.id}:${s.deg}°`, deg: s.deg, badge: 'SRV' })),
        ...keyItems.map((k) => ({ id: `${k.id}:${k.deg}°`, deg: k.deg, badge: `k=${k.key}` })),
      ].sort((a, b) => a.deg - b.deg);
      const nodes = buildCircularNodes(all.map((a) => a.id), 500, 270, 185, undefined, Object.fromEntries(all.map((a) => [a.id, a.badge])));
      const edges = all.map((a, i) => ({
        from: a.id, to: all[(i + 1) % all.length].id, directed: true,
        active: activeKeyId ? a.id.startsWith(activeKeyId) : false,
        selected: a.badge === 'SRV',
      }));
      return { nodes, edges };
    };
    const rec = createTraceRecorder('graph', hashCode('consistent_hash', 'Ring clockwise lookup'));
    const mapping1 = keyItems.map((k) => `${k.id}→${owner(k.deg, servers).id}`);
    rec.push({ graphState: { ...buildRing(servers), queueOrStack: mapping1 }, highlights: servers.map((s) => ({ id: `${s.id}:${s.deg}°`, role: 'sorted' })), line: 2, variables: { ringSize: '360°', servers: 3, keys: keys.length }, narration: 'Placed 3 servers (S1:30°, S2:150°, S3:270°) and hashed keys onto the 360° ring.' });
    for (let i = 0; i < keyItems.length; i++) {
      const k = keyItems[i]; const srv = owner(k.deg, servers);
      rec.push({
        graphState: { ...buildRing(servers, k.id), queueOrStack: mapping1.slice(0, i + 1), visited: [srv.id] },
        highlights: [{ id: `${k.id}:${k.deg}°`, role: 'active' }, { id: `${srv.id}:${srv.deg}°`, role: 'sorted' }], line: 4, cmp: 1,
        variables: { key: `${k.id}(${k.key})`, angle: `${k.deg}°`, owner: `${srv.id}(${srv.deg}°)` },
        narration: `Key ${k.id} at ${k.deg}° walks clockwise to owner server ${srv.id} (${srv.deg}°).`,
        gameStep: i === 0 ? { instruction: 'If 1 server joins a 4-server Consistent Hash ring, roughly what fraction of keys remap?', type: 'choose-option', targets: [`${srv.id}:${srv.deg}°`], options: [{ id: 'kn', label: '~1/5 (K/N)' }, { id: 'all', label: 'Nearly 100%' }], correctOptionId: 'kn', hint: 'Only keys immediately preceding the new node move.', xpReward: 30 } : undefined,
      });
    }
    const servers2 = [...servers, { id: 'S4', deg: 210 }];
    const mapping2 = keyItems.map((k) => `${k.id}→${owner(k.deg, servers2).id}`);
    const remapped = keyItems.filter((k) => owner(k.deg, servers).id !== owner(k.deg, servers2).id).length;
    rec.push({
      graphState: { ...buildRing(servers2), queueOrStack: mapping2, visited: ['S4'] },
      highlights: [{ id: 'S4:210°', role: 'pivot' }], line: 5, swp: remapped,
      variables: { addedServer: 'S4:210°', remappedKeys: `${remapped}/${keyItems.length}`, newOwners: mapping2.join(', ') },
      narration: `Added S4 at 210°! Only ${remapped}/${keyItems.length} key(s) needed remapping!`,
    });
    return rec.getFrames();
  }
);

// #79 Bloom Filter
const bloomFilter = buildEngine(
  { catalogNumber: 79, id: 'bloom-filter', name: 'Bloom Filter', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(k)', average: 'O(k)', worst: 'O(k)' }, spaceComplexity: 'O(m bits)', visualType: 'bit-math', gameModeTitle: 'Probabilistic Gate', tags: ['probabilistic', 'bit-array', 'zero-false-neg'], summary: 'Uses k independent hash functions setting bits in a compact array: guarantees ZERO false negatives while allowing tunable false positives.', pseudocode: ['add(x): for each h_i: bits[h_i(x)] ← 1', 'contains(x): return all(bits[h_i(x)] == 1)'] },
  hashCode('bloom_filter', 'k hash functions set bits; 0 means definitely absent'), 'array', { array: [12, 27, 43] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [12, 27, 43], 3, 4);
    const m = 10; const bits = new Array(m).fill(0);
    const hashes = (k: number) => [(k * 3 + 1) % m, (k * 5 + 2) % m, (k * 7 + 3) % m];
    const rec = createTraceRecorder('bit-math', hashCode('bloom_filter', 'Zero false negatives'));
    for (const k of keys) {
      const idxs = hashes(k);
      idxs.forEach((i) => { bits[i] = 1; });
      rec.push({
        arrayState: bits, highlights: idxs.map((id) => ({ id, role: 'sorted' })), line: 4, swp: idxs.length,
        variables: { formula: `add(${k}) → bits [${idxs.join(', ')}] = 1`, binary: bits.join('') },
        narration: `Inserted key ${k}: flipped bits ${idxs.join(', ')} to 1.`,
      });
    }
    // Query present key
    const presentKey = keys[0]; const pIdxs = hashes(presentKey);
    rec.push({
      arrayState: bits, highlights: pIdxs.map((id) => ({ id, role: 'active' })), line: 4, cmp: 3,
      variables: { formula: `query(${presentKey}) → bits [${pIdxs.join(', ')}] all 1 → PROBABLY PRESENT`, binary: bits.join('') },
      narration: `Query(${presentKey}): all 3 hashed bits are 1 → probably present (zero false negatives).`,
      gameStep: { instruction: 'If ALL k hashed bits for query("xyz") are 1, what does a Bloom Filter guarantee?', type: 'choose-option', targets: [], options: [{ id: 'maybe', label: 'Probably present (possible false positive)' }, { id: 'sure', label: '100% definitely present' }], correctOptionId: 'maybe', hint: 'Multiple keys can overlap the same bit positions.', xpReward: 30 },
    });
    // Query absent key
    let absentKey = 5;
    for (let c = 1; c < 99; c++) { if (hashes(c).some((i) => bits[i] === 0)) { absentKey = c; break; } }
    const aIdxs = hashes(absentKey);
    const hasZero = aIdxs.some((i) => bits[i] === 0);
    rec.push({
      arrayState: bits, highlights: aIdxs.map((id) => ({ id, role: bits[id] === 0 ? 'error' : 'compare' })), line: 4, cmp: 3,
      variables: { formula: `query(${absentKey}) → bits [${aIdxs.join(', ')}] → ${hasZero ? 'DEFINITELY ABSENT' : 'PROBABLY PRESENT'}`, binary: bits.join('') },
      narration: hasZero ? `Query(${absentKey}) hit a 0-bit → DEFINITELY NOT in the set!` : `Query(${absentKey}) hit a false positive (all 1s)!`,
    });
    return rec.getFrames();
  }
);

// #80 Count-Min Sketch
const countMin = buildEngine(
  { catalogNumber: 80, id: 'count-min-sketch', name: 'Count-Min Sketch', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(d)', average: 'O(d)', worst: 'O(d)' }, spaceComplexity: 'O(d·w)', visualType: 'bit-math', gameModeTitle: 'Stream Counter', tags: ['streaming', 'probabilistic', 'sketch'], summary: 'Estimates heavy-hitter frequencies in massive data streams using d hash rows of width w, returning min_r(grid[r][h_r(x)]) to bound overestimates.', pseudocode: ['add(x): for r in 0..d-1: grid[r][h_r(x)]++', 'estimate(x): return min(grid[r][h_r(x)])'] },
  hashCode('count_min', 'Return minimum counter across d independent hash rows'), 'array', { array: [7, 14, 7, 22, 7, 14] },
  (input) => {
    const stream = sanitizeNumberArray(input.array, [7, 14, 7, 22, 7, 14], 3, 8);
    const w = 6;
    const grid = [new Array(w).fill(0), new Array(w).fill(0), new Array(w).fill(0)];
    const hf = (r: number, x: number) => ((x * (r * 2 + 1) + r * 3) % w + w) % w;
    const rec = createTraceRecorder('bit-math', hashCode('count_min', 'Min across d rows'));
    for (let i = 0; i < stream.length; i++) {
      const x = stream[i];
      const cols = [hf(0, x), hf(1, x), hf(2, x)];
      cols.forEach((c, r) => { grid[r][c]++; });
      rec.push({
        matrixState: { rowHeaders: ['h1', 'h2', 'h3'], colHeaders: ['0', '1', '2', '3', '4', '5'], cells: grid.map((r) => [...r]) },
        highlights: cols.map((c, r) => ({ id: `${r},${c}`, role: 'active' })), line: 3, ops: 3,
        variables: { formula: `add(${x}) → increment h1[${cols[0]}], h2[${cols[1]}], h3[${cols[2]}]` },
        narration: `Streamed item ${x}: incremented 3 hash counters at columns [${cols.join(', ')}].`,
      });
    }
    const q = stream[0];
    const qCols = [hf(0, q), hf(1, q), hf(2, q)];
    const vals = qCols.map((c, r) => grid[r][c]);
    const est = Math.min(...vals);
    rec.push({
      matrixState: { rowHeaders: ['h1', 'h2', 'h3'], colHeaders: ['0', '1', '2', '3', '4', '5'], cells: grid.map((r) => [...r]) },
      highlights: qCols.map((c, r) => ({ id: `${r},${c}`, role: grid[r][c] === est ? 'sorted' : 'compare' })), line: 4, cmp: 3,
      variables: { formula: `estimate(${q}) = min(${vals.join(', ')}) = ${est}`, actual: stream.filter((v) => v === q).length },
      narration: `Query(${q}): min across rows = ${est} (tightest upper bound on true count!).`,
      gameStep: { instruction: 'Count-Min Sketch frequency estimates can only:', type: 'choose-option', targets: [], options: [{ id: 'over', label: 'Overestimate (never underestimate)' }, { id: 'under', label: 'Underestimate' }], correctOptionId: 'over', hint: 'Counters are only incremented, never decremented on collision.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #81 HyperLogLog
const hll = buildEngine(
  { catalogNumber: 81, id: 'hyperloglog', name: 'HyperLogLog', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(m)', visualType: 'bit-math', gameModeTitle: 'Cardinality Oracle', tags: ['cardinality', 'probabilistic', 'redis'], summary: 'Estimates billions of unique elements in kilobytes of RAM by tracking the maximum run of leading zeros inside m hash-indexed registers.', pseudocode: ['bucket ← first p bits of hash(x)', 'zeros ← leadingZeros(remaining bits) + 1', 'reg[bucket] ← max(reg[bucket], zeros)', 'harmonic mean across registers'] },
  hashCode('hyperloglog', 'Track max leading-zero run per bucket register'), 'array', { array: [13, 28, 41, 56, 72, 91] },
  (input) => {
    const keys = sanitizeNumberArray(input.array, [13, 28, 41, 56, 72, 91], 3, 8);
    const m = 4;
    const regs = new Array(m).fill(0);
    const rec = createTraceRecorder('bit-math', hashCode('hyperloglog', 'Harmonic mean of 2^maxZeros'));
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const h = ((k * 73 + 17) ^ (k * 29)) & 0xff;
      const bin = h.toString(2).padStart(8, '0');
      const bucket = h & 0x3;
      const tail = bin.slice(0, 6);
      const lz = tail.indexOf('1') === -1 ? 6 : tail.indexOf('1') + 1;
      const updated = lz > regs[bucket];
      if (updated) regs[bucket] = lz;
      rec.push({
        arrayState: regs, highlights: [{ id: bucket, role: updated ? 'sorted' : 'compare' }], line: 3, ops: 1,
        variables: { formula: `hash(${k})=${bin}₂ → bucket[${bucket}], ρ=${lz} → reg[${bucket}]=${regs[bucket]}`, binary: bin },
        narration: `Key ${k}: leading-zero run ρ=${lz} in bucket [${bucket}]${updated ? ' (NEW MAX!)' : ''}.`,
      });
    }
    const harm = regs.reduce((acc, r) => acc + Math.pow(2, -r), 0);
    const est = Math.round((0.673 * m * m) / Math.max(0.01, harm));
    rec.push({
      arrayState: regs, highlights: regs.map((_, i) => ({ id: i, role: 'sorted' })), line: 4,
      variables: { formula: `E = α·m² / Σ2^(-reg[j]) ≈ ${est} unique`, actualUnique: new Set(keys).size },
      narration: `Harmonic mean estimate ≈ ${est} distinct items across ${m} tiny registers!`,
      gameStep: { instruction: 'HyperLogLog uses which mean across bucket registers to suppress outlier skew?', type: 'choose-option', targets: [], options: [{ id: 'harm', label: 'Harmonic Mean' }, { id: 'arith', label: 'Simple Arithmetic Mean' }], correctOptionId: 'harm', hint: 'Harmonic mean dramatically reduces variance from rare high-zero hashes.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #82 Zobrist Hashing
const zobrist = buildEngine(
  { catalogNumber: 82, id: 'zobrist-hashing', name: 'Zobrist Hashing', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(1)', average: 'O(1)', worst: 'O(1)' }, spaceComplexity: 'O(B·P)', visualType: 'bit-math', gameModeTitle: 'XOR Board Fingerprint', tags: ['xor', 'game-ai', 'chess'], summary: 'Hashes board states (chess/go) in O(1) per move by XORing pre-generated 64-bit random numbers for each (square, piece) pair.', pseudocode: ['h ^= Z[fromSquare][piece]', 'h ^= Z[toSquare][piece]'] },
  makeCodeMap(
    ['def move_piece(h, frm, to, piece):', '    h ^= Z[frm][piece]   # remove piece', '    h ^= Z[to][piece]    # place piece', '    return h'],
    ['fn move_piece(mut h: u64, frm: usize, to: usize, p: usize) -> u64 { h ^= Z[frm][p]; h ^= Z[to][p]; h }'],
    ['uint64_t movePiece(uint64_t h, int f, int t, int p) { return h ^ Z[f][p] ^ Z[t][p]; }'],
    ['static ulong MovePiece(ulong h, int f, int t, int p) => h ^ Z[f, p] ^ Z[t, p];'],
    ['static long movePiece(long h, int f, int t, int p) { return h ^ Z[f][p] ^ Z[t][p]; }']
  ),
  'array', { array: [18, 42, 73, 29] },
  (input) => {
    const moves = sanitizeNumberArray(input.array, [18, 42, 73, 29], 3, 6);
    const rec = createTraceRecorder('bit-math', makeCodeMap(['def move_piece(h):', '    h ^= Z[from][piece]', '    h ^= Z[to][piece]', '    return h'], ['fn move_piece() {}'], ['void movePiece() {}'], ['void MovePiece() {}'], ['void movePiece() {}']));
    let h = 0b10110010;
    const toBits = (v: number) => (v & 0xff).toString(2).padStart(8, '0').split('').map(Number);
    rec.push({ arrayState: toBits(h), line: 1, variables: { formula: `Initial Zobrist board hash = ${h}`, binary: (h & 0xff).toString(2).padStart(8, '0') }, narration: `Initial 8-bit board fingerprint = ${h}.` });
    for (let i = 0; i < moves.length; i++) {
      const zVal = ((moves[i] * 31 + 17) & 0xff) || 19;
      const prev = h; h = (h ^ zVal) & 0xff;
      rec.push({
        arrayState: toBits(h), highlights: toBits(prev ^ h).map((b, idx) => (b ? { id: idx, role: 'active' as const } : { id: idx, role: 'visited' as const })),
        line: 2, swp: 1, variables: { formula: `h ^= Z[move ${moves[i]}]=${zVal} → ${h}`, binary: h.toString(2).padStart(8, '0') },
        narration: `Applied move ${moves[i]} (Z=${zVal}) in O(1): hash ${prev} → ${h}.`,
        gameStep: i === 0 ? { instruction: 'Which algebraic property makes Zobrist hash updates reversible in O(1)?', type: 'choose-option', targets: [], options: [{ id: 'xor', label: 'XOR self-inverse (A ^ B ^ B = A)' }, { id: 'mod', label: 'Modulo prime' }], correctOptionId: 'xor', hint: 'Applying the same XOR twice restores the original hash bit-for-bit.', xpReward: 30 } : undefined,
      });
    }
    const lastZ = ((moves[moves.length - 1] * 31 + 17) & 0xff) || 19;
    h = (h ^ lastZ) & 0xff;
    rec.push({ arrayState: toBits(h), highlights: toBits(h).map((_, idx) => ({ id: idx, role: 'sorted' })), line: 3, swp: 1, variables: { formula: `UNDO last move: h ^= ${lastZ} → restored ${h}!`, binary: h.toString(2).padStart(8, '0') }, narration: `Self-inverse undo restored previous board hash ${h} in 1 XOR op!` });
    return rec.getFrames();
  }
);

export const CAT06_HASHING_ENGINES: AlgorithmEngine[] = [
  separateChaining, linearProbing, quadraticProbing, doubleHashing, robinHood, cuckoo,
  polyHash, consistentHash, bloomFilter, countMin, hll, zobrist,
];
