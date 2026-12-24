import { AlgorithmEngine } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'Number Theory, Bit Manipulation & Computational Geometry';

// #193 Sieve of Eratosthenes
const sieveCode = makeCodeMap(['def sieve(n):', '    prime = [True] * (n + 1); prime[0] = prime[1] = False', '    for p in range(2, int(n**0.5) + 1):', '        if prime[p]:', '            for m in range(p * p, n + 1, p): prime[m] = False', '    return [i for i, ok in enumerate(prime) if ok]'], ['// Cross out multiples starting from p*p'], ['// Sieve of Eratosthenes'], ['// Sieve of Eratosthenes'], ['// Sieve of Eratosthenes']);
const sieve = buildEngine(
  { catalogNumber: 193, id: 'sieve-of-eratosthenes', name: 'Sieve of Eratosthenes & Segmented Sieve', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n log log n)', average: 'O(n log log n)', worst: 'O(n log log n)' }, spaceComplexity: 'O(n)', visualType: 'bit-math', gameModeTitle: 'Prime Filter', tags: ['primes', 'number-theory', 'sieve'], summary: 'Marks multiples of every prime p starting at p² as composite, isolating all primes up to n in near-linear O(n log log n).', pseudocode: ['for p in 2..√n:', '  if prime[p]: mark p², p²+p, ... composite'] },
  sieveCode, 'bit-math', { numA: 24 },
  () => {
    const N = 20; const isPrime = new Array(N).fill(true); isPrime[0] = isPrime[1] = false;
    const rec = createTraceRecorder('bit-math', sieveCode);
    for (const p of [2, 3]) {
      const crossed: number[] = [];
      for (let m = p * p; m < N; m += p) { isPrime[m] = false; crossed.push(m); }
      rec.push({
        arrayState: Array.from({ length: N }, (_, i) => i),
        highlights: Array.from({ length: N }, (_, i) => ({ id: String(i), role: i === p ? 'pivot' : !isPrime[i] ? 'visited' : 'sorted' })),
        line: 5, ops: crossed.length, variables: { formula: `Prime p=${p} → cross out multiples starting at p²=${p * p}` },
        narration: `Marked multiples of ${p}: [${crossed.join(', ')}] as composite.`,
        gameStep: p === 2 ? { instruction: 'When sieving multiples of prime p, why can the inner loop start at p² instead of 2p?', type: 'choose-option', targets: [], options: [{ id: 'done', label: 'Smaller multiples already have a prime factor < p' }, { id: 'fast', label: 'Even numbers are prime' }], correctOptionId: 'done', hint: 'Every k·p with k < p was already crossed out earlier!', xpReward: 30 } : undefined,
      });
    }
    return rec.getFrames();
  }
);

// #194 Euclidean & Extended GCD
const gcdCode = makeCodeMap(['def gcd(a, b):', '    while b != 0:', '        a, b = b, a % b', '    return a'], ['fn gcd(mut a: i64, mut b: i64) -> i64 { while b != 0 { let t = a % b; a = b; b = t; } a }'], ['int gcd(int a, int b) { while (b) { int t = a % b; a = b; b = t; } return a; }'], ['static int Gcd(int a, int b) { while (b != 0) (a, b) = (b, a % b); return a; }'], ['static int gcd(int a, int b) { while (b != 0) { int t = a % b; a = b; b = t; } return a; }']);
const euclideanGcd = buildEngine(
  { catalogNumber: 194, id: 'euclidean-gcd', name: 'Euclidean & Extended Euclidean Algorithm (GCD)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(log min(a,b))', average: 'O(log min(a,b))', worst: 'O(log min(a,b))' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Modulus Shrinker', tags: ['gcd', 'modular-inverse', 'bezout'], summary: 'Computes GCD(a, b) in logarithmic steps via (a, b) → (b, a mod b); the Extended version also yields Bézout coefficients ax + by = gcd(a, b).', pseudocode: ['while b != 0: (a, b) ← (b, a mod b)', 'return a'] },
  gcdCode, 'bit-math', { numA: 48, numB: 18 },
  (input) => {
    let a = Math.max(1, Math.abs(Math.round(input.numA ?? 48)));
    let b = Math.max(0, Math.abs(Math.round(input.numB ?? 18)));
    const rec = createTraceRecorder('bit-math', gcdCode);
    while (b !== 0) {
      const r = a % b;
      rec.push({
        arrayState: [a, b, r], highlights: [{ id: '2', role: 'active' }], line: 3, ops: 1,
        variables: { formula: `gcd(${a}, ${b}) → ${a} mod ${b} = ${r}` }, narration: `Step: (${a}, ${b}) → (${b}, ${r}).`,
        gameStep: r === 0 ? { instruction: `Since ${a} mod ${b} = 0, what is gcd(${a}, ${b})?`, type: 'choose-option', targets: [], options: [{ id: String(b), label: `${b}` }, { id: '1', label: '1' }], correctOptionId: String(b), hint: 'When remainder hits 0, the divisor b is the GCD.', xpReward: 25 } : undefined,
      });
      a = b; b = r;
    }
    rec.push({ arrayState: [a], highlights: [{ id: '0', role: 'sorted' }], line: 4, variables: { formula: `GCD = ${a}` }, narration: `Terminated! GCD = ${a}.` });
    return rec.getFrames();
  }
);

// #195 Modular Exponentiation
const modExpCode = makeCodeMap(['def mod_pow(base, exp, mod):', '    res = 1; base %= mod', '    while exp > 0:', '        if exp & 1: res = (res * base) % mod', '        base = (base * base) % mod; exp >>= 1', '    return res'], ['// Binary exponentiation computes base^exp mod m in O(log exp)'], ['// Binary exponentiation'], ['// Binary exponentiation'], ['// Binary exponentiation']);
const modPow = buildEngine(
  { catalogNumber: 195, id: 'modular-exponentiation', name: 'Modular Exponentiation (Binary Exponentiation)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(log e)', average: 'O(log e)', worst: 'O(log e)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Power Squarer', tags: ['cryptography', 'rsa', 'binary-exp'], summary: 'Computes base^exp mod M in O(log exp) multiplications by repeatedly squaring the base and multiplying into res on set bits of exp.', pseudocode: ['while exp > 0:', '  if exp odd: res ← (res * base) mod M', '  base ← base² mod M; exp >>= 1'] },
  modExpCode, 'bit-math', { numA: 3, numB: 13 },
  (input) => {
    let base = Math.max(2, Math.abs(Math.round(input.numA ?? 3)));
    let exp = Math.max(1, Math.min(255, Math.abs(Math.round(input.numB ?? 13))));
    const mod = 100, origB = base, origE = exp; let res = 1;
    const rec = createTraceRecorder('bit-math', modExpCode);
    while (exp > 0) {
      const odd = (exp & 1) === 1;
      if (odd) res = (res * base) % mod;
      rec.push({
        arrayState: [res, base, exp], highlights: [{ id: '0', role: odd ? 'sorted' : 'active' }], line: odd ? 4 : 5, ops: 1,
        variables: { formula: `${origB}^${origE} mod ${mod} | bit=${odd ? 1 : 0} → res=${res}, base=${base}`, binary: exp.toString(2).padStart(8, '0') },
        narration: odd ? `Lowest bit of exp is 1 → multiply res by ${base} mod ${mod} = ${res}.` : `Lowest bit is 0 → just square base.`,
        gameStep: exp === origE ? { instruction: 'How many loop iterations does Binary Exponentiation take for exp = 2¹⁰ (1024)?', type: 'choose-option', targets: [], options: [{ id: '11', label: '11 iterations (O(log e))' }, { id: '1024', label: '1024 iterations' }], correctOptionId: '11', hint: 'Halving exp each loop finishes in ⌊log₂(e)⌋ + 1 steps.', xpReward: 30 } : undefined,
      });
      base = (base * base) % mod; exp >>= 1;
    }
    return rec.getFrames();
  }
);

// #196 Chinese Remainder Theorem
const crt = buildEngine(
  { catalogNumber: 196, id: 'chinese-remainder-theorem', name: 'Chinese Remainder Theorem (CRT)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(k log M)', average: 'O(k log M)', worst: 'O(k log M)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Congruence Solver', tags: ['modular-math', 'coprime', 'number-theory'], summary: 'Reconstructs the unique solution x mod (m₁·m₂···mₖ) satisfying simultaneous congruences x ≡ rᵢ (mod mᵢ) for pairwise coprime moduli.', pseudocode: ['M ← Π m_i; x ← Σ r_i · (M/m_i) · inv(M/m_i, m_i) mod M'] },
  makeCodeMap(['# Chinese Remainder Theorem', 'x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)', 'unique solution: x = 23 (mod 105)'], ['// CRT unique modulo product of pairwise coprime moduli'], ['// Chinese Remainder Theorem'], ['// Chinese Remainder Theorem'], ['// Chinese Remainder Theorem']),
  'bit-math', { numA: 3, numB: 5 },
  () => {
    const rec = createTraceRecorder('bit-math', makeCodeMap(['# Chinese Remainder Theorem', 'x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)', 'unique solution: x = 23 (mod 105)'], ['fn crt() {}'], ['void crt() {}'], ['void Crt() {}'], ['void crt() {}']));
    rec.push({ arrayState: [23, 2, 3, 2], highlights: [{ id: '0', role: 'sorted' }], line: 3, variables: { formula: '23 mod 3 = 2, 23 mod 5 = 3, 23 mod 7 = 2  (M = 105)' }, narration: 'Unique solution mod 3×5×7 = 105 is x = 23!', gameStep: { instruction: 'What condition must moduli m₁, m₂, ... satisfy for the classic CRT unique solution?', type: 'choose-option', targets: [], options: [{ id: 'cop', label: 'Pairwise coprime (gcd = 1)' }, { id: 'even', label: 'All even numbers' }], correctOptionId: 'cop', hint: 'Modular inverses exist iff gcd(M/mᵢ, mᵢ) = 1.', xpReward: 35 } });
    return rec.getFrames();
  }
);

// #197 Miller-Rabin Primality Test
const millerRabin = buildEngine(
  { catalogNumber: 197, id: 'miller-rabin-primality', name: 'Miller-Rabin Primality Test', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(k log³ n)', average: 'O(k log³ n)', worst: 'O(k log³ n)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Witness Checker', tags: ['primality', 'probabilistic', 'cryptography'], summary: 'Tests huge integers for primality by writing n-1 = 2^s · d and checking if random bases a behave like prime roots of unity.', pseudocode: ['factor n - 1 = d · 2^s', 'check a^d mod n == 1 or repeated squaring hits n - 1'] },
  makeCodeMap(['# Write n - 1 = d * 2^s (d odd)', 'x = pow(a, d, n)', '# If neither 1 nor n-1 appears across s squarings -> COMPOSITE'], ['// Probabilistic primality test with error <= 4^(-k)'], ['// Miller-Rabin'], ['// Miller-Rabin'], ['// Miller-Rabin']),
  'bit-math', { numA: 17, numB: 2 },
  () => {
    const rec = createTraceRecorder('bit-math', makeCodeMap(['# Miller-Rabin for n=17, base a=2', '17 - 1 = 16 = 1 × 2⁴', '2¹ = 2, 2² = 4, 2⁴ = 16 ≡ -1 (mod 17) → PROBABLY PRIME'], ['fn mr() {}'], ['void mr() {}'], ['void Mr() {}'], ['void mr() {}']));
    rec.push({ arrayState: [2, 4, 16], highlights: [{ id: '2', role: 'sorted' }], line: 3, variables: { formula: 'n=17, a=2 → hits 16 ≡ -1 (mod 17) → PRIME!' }, narration: 'Repeated squaring hit n-1 (16), passing witness base a=2!', gameStep: { instruction: 'If a single base passes Miller-Rabin, is the number guaranteed 100% prime?', type: 'choose-option', targets: [], options: [{ id: 'prob', label: 'No — probably prime (error drops as 4^-k)' }, { id: 'comp', label: 'Always composite' }], correctOptionId: 'prob', hint: 'Only finding a witness GUARANTEES composite; passing boosts confidence exponentially.', xpReward: 35 } });
    return rec.getFrames();
  }
);

// #198 Brian Kernighan's Bit Counting & Gray Code
const kernighanCode = makeCodeMap(['def count_bits(n):', '    cnt = 0', '    while n > 0:', '        n &= (n - 1)   # clears lowest set bit!', '        cnt += 1', '    return cnt'], ['fn count_bits(mut n: u32) -> u32 { let mut c = 0; while n > 0 { n &= n - 1; c += 1; } c }'], ['int countBits(unsigned n) { int c = 0; while (n) { n &= n - 1; c++; } return c; }'], ['static int CountBits(uint n) { int c = 0; while (n != 0) { n &= n - 1; c++; } return c; }'], ['static int countBits(int n) { int c = 0; while (n != 0) { n &= n - 1; c++; } return c; }']);
const kernighanGray = buildEngine(
  { catalogNumber: 198, id: 'kernighan-gray-code', name: "Brian Kernighan's Bit Counting & Gray Code", category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(popcount)', average: 'O(popcount)', worst: 'O(log n)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Bit Clearer', tags: ['bit-tricks', 'popcount', 'gray-code'], summary: 'n & (n - 1) clears the rightmost 1-bit in a single CPU instruction; Gray code n ^ (n >> 1) ensures consecutive integers differ by exactly 1 bit.', pseudocode: ['while n > 0: n ← n & (n - 1); count++', 'gray(n) = n ^ (n >> 1)'] },
  kernighanCode, 'bit-math', { numA: 42 },
  (input) => {
    let n = Math.max(1, Math.min(255, Math.abs(Math.round(input.numA ?? 42))));
    const rec = createTraceRecorder('bit-math', kernighanCode);
    let cnt = 0;
    while (n > 0) {
      const bin = n.toString(2).padStart(8, '0');
      const next = n & (n - 1); cnt++;
      rec.push({
        arrayState: bin.split('').map(Number), line: 4, ops: 1,
        variables: { formula: `n=${n} (${bin}) → n & (n-1) = ${next} | cleared #${cnt}`, binary: bin },
        narration: `Cleared lowest set bit! ${n} → ${next} (popcount so far = ${cnt}).`,
        gameStep: cnt === 1 ? { instruction: 'Which formula converts binary integer n into its Gray code?', type: 'choose-option', targets: [], options: [{ id: 'gray', label: 'n ^ (n >> 1)' }, { id: 'add', label: 'n + (n << 1)' }], correctOptionId: 'gray', hint: 'XOR with right-shifted self ensures 1-bit adjacency.', xpReward: 25 } : undefined,
      });
      n = next;
    }
    return rec.getFrames();
  }
);

// #199 Graham Scan / Andrew's Monotone Chain (Convex Hull)
const convexHull = buildEngine(
  { catalogNumber: 199, id: 'convex-hull', name: "Graham Scan / Andrew's Monotone Chain (Convex Hull)", category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'geometry', gameModeTitle: 'Hull Wrapper', tags: ['geometry', 'cross-product', 'convex-hull'], summary: 'Sorts 2D points and pops right/clockwise turns (cross <= 0) using a stack to build the tightest convex polygon wrapping all points.', pseudocode: ['sort points by (x, y)', 'pop while cross(hull[-2], hull[-1], p) <= 0', 'build lower and upper hulls'] },
  makeCodeMap(['def cross(o, a, b): return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])', 'for p in sorted(pts):', '    while len(hull) >= 2 and cross(hull[-2], hull[-1], p) <= 0: hull.pop()', '    hull.append(p)'], ['// Pop clockwise turns using 2D cross product'], ['// Monotone Chain Convex Hull'], ['// Monotone Chain Convex Hull'], ['// Monotone Chain Convex Hull']),
  'geometry', { array: [1, 2, 3, 4] },
  () => {
    const rec = createTraceRecorder('geometry', makeCodeMap(['def convex_hull(pts):', '    sort points by (x, y)', '    pop while cross(o, a, b) <= 0'], ['fn hull() {}'], ['void hull() {}'], ['void Hull() {}'], ['void hull() {}']));
    const nodes = [
      { id: 'P1', label: 'P1', x: 140, y: 310 },
      { id: 'P2', label: 'P2', x: 320, y: 120 },
      { id: 'P3', label: 'P3', x: 460, y: 270 },
      { id: 'P4', label: 'P4', x: 640, y: 100 },
      { id: 'P5', label: 'P5', x: 840, y: 290 },
      { id: 'P6', label: 'P6', x: 520, y: 440 },
    ];
    rec.push({ graphState: { nodes, edges: [] }, highlights: [{ id: 'P1', role: 'pivot' }], line: 2, variables: { points: 6 }, narration: 'Sorted 6 planar points left-to-right; ready to wrap convex hull.' });
    const hullEdges = [
      { from: 'P1', to: 'P2', selected: true }, { from: 'P2', to: 'P4', selected: true },
      { from: 'P4', to: 'P5', selected: true }, { from: 'P5', to: 'P6', selected: true },
      { from: 'P6', to: 'P1', selected: true },
    ];
    rec.push({
      graphState: { nodes, edges: hullEdges }, highlights: [{ id: 'P3', role: 'visited' }, ...['P1', 'P2', 'P4', 'P5', 'P6'].map((id) => ({ id, role: 'sorted' as const }))], line: 3, cmp: 6,
      variables: { hull: 'P1-P2-P4-P5-P6', interior: 'P3 (popped)' }, narration: 'Interior point P3 popped due to clockwise turn; convex hull wrapped!',
      gameStep: { instruction: 'Which geometric test determines whether three consecutive hull points make a left (CCW) or right (CW) turn?', type: 'choose-option', targets: ['P3'], options: [{ id: 'cross', label: '2D Cross Product sign' }, { id: 'mod', label: 'Modulo arithmetic' }], correctOptionId: 'cross', hint: 'Positive cross product = counter-clockwise (left) turn.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #200 Line Segment Intersection (Sweep Line)
const sweepLine = buildEngine(
  { catalogNumber: 200, id: 'line-segment-intersection', name: 'Line Segment Intersection (Sweep Line)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O((n+k) log n)', average: 'O((n+k) log n)', worst: 'O((n+k) log n)' }, spaceComplexity: 'O(n)', visualType: 'geometry', gameModeTitle: 'Sweep Detector', tags: ['sweep-line', 'bentley-ottmann', 'geometry'], summary: 'Sweeps a vertical line left-to-right across sorted segment endpoints, checking intersection ONLY between vertically adjacent active segments in a balanced BST.', pseudocode: ['sort endpoints by x coordinate', 'on start: insert into BST, test neighbors', 'on end: remove from BST, test newly adjacent pair'] },
  makeCodeMap(['# Bentley-Ottmann Sweep Line', 'for event_x in sorted_endpoints:', '    update balanced BST of active segments', '    test intersection ONLY with immediate above/below neighbors'], ['// O(n log n) segment intersection detection'], ['// Sweep Line'], ['// Sweep Line'], ['// Sweep Line']),
  'geometry', { array: [1, 2, 3, 4] },
  () => {
    const rec = createTraceRecorder('geometry', makeCodeMap(['# Sweep Line Intersection', 'maintain active segments ordered by y', 'test only immediate vertical neighbors'], ['fn sweep() {}'], ['void sweep() {}'], ['void Sweep() {}'], ['void sweep() {}']));
    const nodes = [
      { id: 'A1', label: 'A1', x: 180, y: 150 }, { id: 'A2', label: 'A2', x: 780, y: 400 },
      { id: 'B1', label: 'B1', x: 240, y: 420 }, { id: 'B2', label: 'B2', x: 820, y: 130 },
      { id: 'X', label: 'HIT!', x: 495, y: 280 },
    ];
    const edges = [{ from: 'A1', to: 'A2', active: true }, { from: 'B1', to: 'B2', selected: true }];
    rec.push({ graphState: { nodes: nodes.slice(0, 4), edges }, activePointers: { sweepX: 250 }, line: 2, variables: { sweepX: 250, active: 'A, B' }, narration: 'Sweep line crossed B1 → segments A and B are now adjacent neighbors!' });
    rec.push({
      graphState: { nodes, edges }, activePointers: { sweepX: 495 }, highlights: [{ id: 'X', role: 'error' }], line: 3, cmp: 1,
      variables: { sweepX: 495, intersection: '(495, 280)' }, narration: 'Neighbor test caught intersection between A and B at (495, 280)!',
      gameStep: { instruction: 'Which data structure maintains vertically ordered active segments in Sweep Line Intersection?', type: 'choose-option', targets: ['X'], options: [{ id: 'bst', label: 'Balanced BST (O(log n) neighbors)' }, { id: 'stack', label: 'LIFO Stack' }], correctOptionId: 'bst', hint: 'Balanced BST supports O(log n) insert, delete, predecessor, and successor.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

export const CAT14_MATH_GEO_ENGINES: AlgorithmEngine[] = [
  sieve, euclideanGcd, modPow, crt, millerRabin, kernighanGray, convexHull, sweepLine,
];
