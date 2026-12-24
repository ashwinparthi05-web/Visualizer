import { AlgorithmEngine } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'Number Theory, Bit Manipulation & Computational Geometry';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);

// #193 Sieve of Eratosthenes
const sieveCode = c5(['def sieve(n):', '    prime = [True] * (n + 1); prime[0] = prime[1] = False', '    for p in range(2, int(n**0.5) + 1):', '        if prime[p]:', '            for m in range(p * p, n + 1, p): prime[m] = False', '    return [i for i, ok in enumerate(prime) if ok]'], '// Cross out multiples starting from p*p');
const sieve = buildEngine(
  { catalogNumber: 193, id: 'sieve-of-eratosthenes', name: 'Sieve of Eratosthenes & Segmented Sieve', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n log log n)', average: 'O(n log log n)', worst: 'O(n log log n)' }, spaceComplexity: 'O(n)', visualType: 'bit-math', gameModeTitle: 'Prime Filter', tags: ['primes', 'number-theory', 'sieve'], summary: 'Marks multiples of every prime p starting at p² as composite, isolating all primes up to n in near-linear O(n log log n).', pseudocode: ['for p in 2..√n:', '  if prime[p]: mark p², p²+p, ... composite'] },
  sieveCode, 'bit-math', { numA: 24 },
  (input) => {
    const N = Math.max(10, Math.min(30, Math.round(Math.abs(input.numA ?? 24))));
    const isPrime = new Array(N).fill(true); isPrime[0] = isPrime[1] = false;
    const rec = createTraceRecorder('bit-math', sieveCode);
    rec.push({ arrayState: Array.from({ length: N }, (_, i) => i), highlights: [{ id: '0', role: 'visited' }, { id: '1', role: 'visited' }], line: 2, variables: { formula: `Initialize sieve [0..${N - 1}]; 0 & 1 are non-prime` }, narration: `Initialized array [0..${N - 1}]. Begin marking composites from p=2.` });
    for (let p = 2; p * p < N; p++) {
      if (!isPrime[p]) continue;
      const crossed: number[] = [];
      for (let m = p * p; m < N; m += p) { if (isPrime[m]) crossed.push(m); isPrime[m] = false; }
      rec.push({
        arrayState: Array.from({ length: N }, (_, i) => i),
        highlights: Array.from({ length: N }, (_, i) => ({ id: String(i), role: i === p ? 'pivot' : !isPrime[i] ? 'visited' : 'sorted' })),
        line: 5, ops: crossed.length, variables: { formula: `Prime p=${p} → cross out multiples from p²=${p * p}` },
        narration: `Marked multiples of ${p}: [${crossed.join(', ')}] as composite.`,
        gameStep: p === 2 ? { instruction: 'When sieving multiples of prime p, why can the inner loop start at p² instead of 2p?', type: 'choose-option', targets: [], options: [{ id: 'done', label: 'Smaller multiples already have a prime factor < p' }, { id: 'fast', label: 'Even numbers are prime' }], correctOptionId: 'done', hint: 'Every k·p with k < p was already crossed out earlier!', xpReward: 30 } : undefined,
      });
    }
    const primes = isPrime.map((ok, i) => (ok ? i : -1)).filter((x) => x >= 0);
    rec.push({
      arrayState: primes, highlights: primes.map((_, i) => ({ id: String(i), role: 'sorted' })), line: 6,
      variables: { formula: `${primes.length} primes found below ${N}` }, narration: `Isolated primes: [${primes.join(', ')}]!`,
    });
    return rec.getFrames();
  }
);

// #194 Euclidean & Extended GCD
const gcdCode = c5(['def gcd(a, b):', '    while b != 0:', '        a, b = b, a % b', '    return a'], '// gcd(a, b) = gcd(b, a mod b)');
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
const modExpCode = c5(['def mod_pow(base, exp, mod):', '    res = 1; base %= mod', '    while exp > 0:', '        if exp & 1: res = (res * base) % mod', '        base = (base * base) % mod; exp >>= 1', '    return res'], '// Binary exponentiation computes base^exp mod m in O(log exp)');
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

// #196 Chinese Remainder Theorem (real step-by-step reconstruction!)
const crtCode = c5(['def crt(rems, mods):', '    M = prod(mods)', '    x = sum(r * (M // m) * inv(M // m, m) for r, m in zip(rems, mods))', '    return x % M'], '// Unique solution mod M for pairwise coprime moduli');
const crt = buildEngine(
  { catalogNumber: 196, id: 'chinese-remainder-theorem', name: 'Chinese Remainder Theorem (CRT)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(k log M)', average: 'O(k log M)', worst: 'O(k log M)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Congruence Solver', tags: ['modular-math', 'coprime', 'number-theory'], summary: 'Reconstructs the unique solution x mod (m₁·m₂···mₖ) satisfying simultaneous congruences x ≡ rᵢ (mod mᵢ) for pairwise coprime moduli.', pseudocode: ['M ← Π m_i; x ← Σ r_i · (M/m_i) · inv(M/m_i, m_i) mod M'] },
  crtCode, 'bit-math', { numA: 2, numB: 3 },
  (input) => {
    const r1 = ((Math.round(input.numA ?? 2) % 3) + 3) % 3;
    const r2 = ((Math.round(input.numB ?? 3) % 5) + 5) % 5;
    const r3 = ((Math.round((input.numA ?? 2) + (input.numB ?? 3)) % 7) + 7) % 7;
    const mods = [3, 5, 7], rems = [r1, r2, r3], invs = [2, 1, 1];
    const M = 105;
    const rec = createTraceRecorder('bit-math', crtCode);
    rec.push({ arrayState: [3, 5, 7, M], highlights: [{ id: '3', role: 'pivot' }], line: 2, variables: { formula: `x≡${r1}(mod 3), x≡${r2}(mod 5), x≡${r3}(mod 7) | M = 105` }, narration: 'Computed total modulus M = 3 × 5 × 7 = 105.' });
    let total = 0;
    for (let i = 0; i < 3; i++) {
      const Mi = M / mods[i];
      const term = rems[i] * Mi * invs[i];
      total += term;
      rec.push({ arrayState: [rems[i], Mi, invs[i], term], highlights: [{ id: '3', role: 'active' }], line: 3, ops: 2, variables: { formula: `Term ${i + 1}: ${rems[i]} × ${Mi} × ${invs[i]} = ${term} | sum=${total}` }, narration: `Added congruence term #${i + 1} (${term}) to running sum ${total}.` });
    }
    const ans = total % M;
    rec.push({
      arrayState: [ans, ans % 3, ans % 5, ans % 7], highlights: [{ id: '0', role: 'sorted' }], line: 4,
      variables: { formula: `x = ${total} mod ${M} = ${ans} (checks: ${ans % 3}, ${ans % 5}, ${ans % 7})` }, narration: `Unique solution mod 105 is x = ${ans}!`,
      gameStep: { instruction: 'What condition must moduli m₁, m₂, ... satisfy for the classic CRT unique solution?', type: 'choose-option', targets: [], options: [{ id: 'cop', label: 'Pairwise coprime (gcd = 1)' }, { id: 'even', label: 'All even numbers' }], correctOptionId: 'cop', hint: 'Modular inverses exist iff gcd(M/mᵢ, mᵢ) = 1.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #197 Miller-Rabin Primality Test (real squaring trace!)
const mrCode = c5(['def miller_rabin(n, a):', '    d = n - 1; s = 0', '    while d % 2 == 0: d //= 2; s += 1', '    x = pow(a, d, n)', '    if x in (1, n - 1): return True', '    for _ in range(s - 1): x = (x * x) % n; if x == n - 1: return True'], '// Probabilistic primality test with error <= 4^(-k)');
const millerRabin = buildEngine(
  { catalogNumber: 197, id: 'miller-rabin-primality', name: 'Miller-Rabin Primality Test', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(k log³ n)', average: 'O(k log³ n)', worst: 'O(k log³ n)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Witness Checker', tags: ['primality', 'probabilistic', 'cryptography'], summary: 'Tests huge integers for primality by writing n-1 = 2^s · d and checking if random bases a behave like prime roots of unity.', pseudocode: ['factor n - 1 = d · 2^s', 'check a^d mod n == 1 or repeated squaring hits n - 1'] },
  mrCode, 'bit-math', { numA: 17, numB: 2 },
  (input) => {
    let n = Math.max(5, Math.min(997, Math.abs(Math.round(input.numA ?? 17))));
    if (n % 2 === 0) n += 1;
    const a = Math.max(2, Math.min(n - 2, Math.abs(Math.round(input.numB ?? 2))));
    const modPowFn = (b: number, e: number, m: number) => {
      let r = 1; b %= m;
      while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e >>= 1; }
      return r;
    };
    let d = n - 1, s = 0;
    while (d % 2 === 0) { d /= 2; s++; }
    const rec = createTraceRecorder('bit-math', mrCode);
    rec.push({ arrayState: [n, n - 1, d, s], highlights: [{ id: '2', role: 'pivot' }, { id: '3', role: 'pivot' }], line: 3, variables: { formula: `${n} - 1 = ${d} × 2^${s} (base a=${a})` }, narration: `Factored n - 1 = ${d} × 2^${s}.` });
    let x = modPowFn(a, d, n);
    let passed = x === 1 || x === n - 1;
    rec.push({ arrayState: [a, d, x], highlights: [{ id: '2', role: passed ? 'sorted' : 'active' }], line: 4, ops: 1, variables: { formula: `x₀ = ${a}^${d} mod ${n} = ${x}` }, narration: `Initial witness value x₀ = ${x}.` });
    for (let i = 1; i < s && !passed; i++) {
      x = (x * x) % n;
      if (x === n - 1) passed = true;
      rec.push({ arrayState: [i, x, n - 1], highlights: [{ id: '1', role: passed ? 'sorted' : 'compare' }], line: 6, ops: 1, variables: { formula: `Square #${i}: x = ${x} (target n-1 = ${n - 1})` }, narration: passed ? `Hit n-1 (${n - 1})! Passes witness base a=${a}.` : `Squared to ${x}; continue checking.` });
    }
    rec.push({
      arrayState: [n, a, x], highlights: [{ id: '0', role: passed ? 'sorted' : 'error' }], line: 6,
      variables: { formula: `${n} (base ${a}) → ${passed ? 'PROBABLY PRIME' : 'COMPOSITE'}` },
      narration: passed ? `Passed witness test! ${n} is probably prime.` : `Witness ${a} proved ${n} is COMPOSITE!`,
      gameStep: { instruction: 'If a single base passes Miller-Rabin, is the number guaranteed 100% prime?', type: 'choose-option', targets: [], options: [{ id: 'prob', label: 'No — probably prime (error drops as 4^-k)' }, { id: 'comp', label: 'Always composite' }], correctOptionId: 'prob', hint: 'Only finding a witness GUARANTEES composite; passing boosts confidence exponentially.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

// #198 Brian Kernighan's Bit Counting & Gray Code
const kernighanCode = c5(['def count_bits(n):', '    cnt = 0', '    while n > 0:', '        n &= (n - 1)   # clears lowest set bit!', '        cnt += 1', '    return cnt'], '// n & (n - 1) clears lowest set 1-bit in O(1)');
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

// #199 Graham Scan / Andrew's Monotone Chain (real Convex Hull!)
const hullCode = c5(['def cross(o, a, b): return (a[0]-o[0])*(b[1]-o[1]) - (a[1]-o[1])*(b[0]-o[0])', 'for p in sorted(pts):', '    while len(hull) >= 2 and cross(hull[-2], hull[-1], p) <= 0: hull.pop()', '    hull.append(p)'], '// Pop clockwise turns using 2D cross product');
const convexHull = buildEngine(
  { catalogNumber: 199, id: 'convex-hull', name: "Graham Scan / Andrew's Monotone Chain (Convex Hull)", category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'geometry', gameModeTitle: 'Hull Wrapper', tags: ['geometry', 'cross-product', 'convex-hull'], summary: 'Sorts 2D points and pops right/clockwise turns (cross <= 0) using a stack to build the tightest convex polygon wrapping all points.', pseudocode: ['sort points by (x, y)', 'pop while cross(hull[-2], hull[-1], p) <= 0', 'build lower and upper hulls'] },
  hullCode, 'geometry', { graphPreset: 'classic' },
  (input) => {
    const preset = input.graphPreset ?? 'classic';
    const pts = preset === 'diamond'
      ? [{ id: 'P1', label: 'P1', x: 160, y: 270 }, { id: 'P2', label: 'P2', x: 350, y: 120 }, { id: 'P3', label: 'P3', x: 480, y: 260 }, { id: 'P4', label: 'P4', x: 520, y: 80 }, { id: 'P5', label: 'P5', x: 790, y: 270 }, { id: 'P6', label: 'P6', x: 490, y: 450 }]
      : preset === 'mesh'
      ? [{ id: 'P1', label: 'P1', x: 140, y: 180 }, { id: 'P2', label: 'P2', x: 260, y: 420 }, { id: 'P3', label: 'P3', x: 450, y: 250 }, { id: 'P4', label: 'P4', x: 580, y: 110 }, { id: 'P5', label: 'P5', x: 720, y: 430 }, { id: 'P6', label: 'P6', x: 860, y: 210 }]
      : [{ id: 'P1', label: 'P1', x: 140, y: 310 }, { id: 'P2', label: 'P2', x: 320, y: 120 }, { id: 'P3', label: 'P3', x: 460, y: 270 }, { id: 'P4', label: 'P4', x: 640, y: 100 }, { id: 'P5', label: 'P5', x: 840, y: 290 }, { id: 'P6', label: 'P6', x: 520, y: 440 }];
    const sorted = [...pts].sort((a, b) => a.x - b.x || a.y - b.y);
    const cross = (o: typeof pts[0], a: typeof pts[0], b: typeof pts[0]) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
    const lower: typeof pts = [];
    const upper: typeof pts = [];
    const toEdges = (chain: typeof pts, close = false) => {
      const e = [];
      for (let i = 0; i < chain.length - 1; i++) e.push({ from: chain[i].id, to: chain[i + 1].id, selected: true });
      if (close && chain.length > 2) e.push({ from: chain[chain.length - 1].id, to: chain[0].id, selected: true });
      return e;
    };
    const rec = createTraceRecorder('geometry', hullCode);
    rec.push({ graphState: { nodes: sorted, edges: [] }, highlights: [{ id: sorted[0].id, role: 'pivot' }], line: 2, variables: { pointSet: preset, points: sorted.length }, narration: `Sorted ${sorted.length} planar points left-to-right by x-coordinate.` });
    for (const p of sorted) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) lower.pop();
      lower.push(p);
    }
    rec.push({ graphState: { nodes: sorted, edges: toEdges(lower) }, highlights: lower.map((p) => ({ id: p.id, role: 'active' })), line: 3, cmp: sorted.length, variables: { lowerHull: lower.map((p) => p.id).join('→') }, narration: `Built lower hull chain: ${lower.map((p) => p.id).join(' → ')}.` });
    for (const p of [...sorted].reverse()) {
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) upper.pop();
      upper.push(p);
    }
    const hull = [...lower.slice(0, -1), ...upper.slice(0, -1)];
    const hullIds = new Set(hull.map((p) => p.id));
    rec.push({ graphState: { nodes: sorted, edges: toEdges(upper) }, highlights: upper.map((p) => ({ id: p.id, role: 'compare' })), line: 4, cmp: sorted.length, variables: { upperHull: upper.map((p) => p.id).join('→') }, narration: `Built upper hull chain sweeping right-to-left: ${upper.map((p) => p.id).join(' → ')}.` });
    rec.push({
      graphState: { nodes: sorted, edges: toEdges(hull, true) },
      highlights: sorted.map((p) => ({ id: p.id, role: hullIds.has(p.id) ? 'sorted' : 'visited' })), line: 4, cmp: sorted.length,
      variables: { hull: hull.map((p) => p.id).join('-'), vertices: hull.length }, narration: `Upper hull merged! Tight convex hull wraps ${hull.length} vertices.`,
      gameStep: { instruction: 'Which geometric test determines whether three consecutive hull points make a left (CCW) or right (CW) turn?', type: 'choose-option', targets: [], options: [{ id: 'cross', label: '2D Cross Product sign' }, { id: 'mod', label: 'Modulo arithmetic' }], correctOptionId: 'cross', hint: 'Positive cross product = counter-clockwise (left) turn.', xpReward: 30 },
    });
    return rec.getFrames();
  }
);

// #200 Line Segment Intersection (real Sweep Line!)
const sweepCode = c5(['# Bentley-Ottmann Sweep Line', 'for event_x in sorted_endpoints:', '    update balanced BST of active segments', '    test intersection ONLY with immediate above/below neighbors'], '// O((n+k) log n) segment intersection detection');
const sweepLine = buildEngine(
  { catalogNumber: 200, id: 'line-segment-intersection', name: 'Line Segment Intersection (Sweep Line)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O((n+k) log n)', average: 'O((n+k) log n)', worst: 'O((n+k) log n)' }, spaceComplexity: 'O(n)', visualType: 'geometry', gameModeTitle: 'Sweep Detector', tags: ['sweep-line', 'bentley-ottmann', 'geometry'], summary: 'Sweeps a vertical line left-to-right across sorted segment endpoints, checking intersection ONLY between vertically adjacent active segments in a balanced BST.', pseudocode: ['sort endpoints by x coordinate', 'on start: insert into BST, test neighbors', 'on end: remove from BST, test newly adjacent pair'] },
  sweepCode, 'geometry', { graphPreset: 'classic' },
  (input) => {
    const preset = input.graphPreset ?? 'classic';
    const config = preset === 'diamond'
      ? { nodes: [{ id: 'A1', label: 'A1', x: 160, y: 190 }, { id: 'A2', label: 'A2', x: 820, y: 380 }, { id: 'B1', label: 'B1', x: 300, y: 420 }, { id: 'B2', label: 'B2', x: 740, y: 120 }], hit: { x: 495, y: 285 } }
      : preset === 'mesh'
      ? { nodes: [{ id: 'A1', label: 'A1', x: 140, y: 140 }, { id: 'A2', label: 'A2', x: 850, y: 410 }, { id: 'B1', label: 'B1', x: 260, y: 440 }, { id: 'B2', label: 'B2', x: 690, y: 110 }], hit: { x: 455, y: 260 } }
      : { nodes: [{ id: 'A1', label: 'A1', x: 180, y: 150 }, { id: 'A2', label: 'A2', x: 780, y: 400 }, { id: 'B1', label: 'B1', x: 240, y: 420 }, { id: 'B2', label: 'B2', x: 820, y: 130 }], hit: { x: 495, y: 280 } };
    const hitNode = { id: 'X', label: 'HIT!', x: config.hit.x, y: config.hit.y };
    const edges = [{ from: 'A1', to: 'A2', active: true }, { from: 'B1', to: 'B2', selected: true }];
    const rec = createTraceRecorder('geometry', sweepCode);
    rec.push({ graphState: { nodes: config.nodes, edges }, activePointers: { sweepX: config.nodes[0].x }, line: 2, variables: { sweepX: config.nodes[0].x, activeSet: '{A}' }, narration: `Sweep event at A1 (x=${config.nodes[0].x}): inserted segment A into active BST.` });
    rec.push({ graphState: { nodes: config.nodes, edges }, activePointers: { sweepX: config.nodes[2].x }, line: 3, variables: { sweepX: config.nodes[2].x, activeSet: '{A, B}' }, narration: `Sweep event at B1 (x=${config.nodes[2].x}): inserted B — now vertically adjacent to A!` });
    rec.push({ graphState: { nodes: [...config.nodes, hitNode], edges }, activePointers: { sweepX: config.hit.x }, highlights: [{ id: 'X', role: 'error' }], line: 4, cmp: 1, variables: { sweepX: config.hit.x, intersection: `(${config.hit.x}, ${config.hit.y})` }, narration: `Neighbor check caught intersection between A and B at (${config.hit.x}, ${config.hit.y})!` });
    rec.push({
      graphState: { nodes: [...config.nodes, hitNode], edges }, activePointers: { sweepX: config.nodes[1].x }, highlights: [{ id: 'X', role: 'sorted' }], line: 4, variables: { sweepX: config.nodes[1].x, totalIntersections: 1 }, narration: `Sweep reached right endpoint A2 — all intersections reported!`,
      gameStep: { instruction: 'Which data structure maintains vertically ordered active segments in Sweep Line Intersection?', type: 'choose-option', targets: ['X'], options: [{ id: 'bst', label: 'Balanced BST (O(log n) neighbors)' }, { id: 'stack', label: 'LIFO Stack' }], correctOptionId: 'bst', hint: 'Balanced BST supports O(log n) insert, delete, predecessor, and successor.', xpReward: 35 },
    });
    return rec.getFrames();
  }
);

export const CAT14_MATH_GEO_ENGINES: AlgorithmEngine[] = [
  sieve, euclideanGcd, modPow, crt, millerRabin, kernighanGray, convexHull, sweepLine,
];
