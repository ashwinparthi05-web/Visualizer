import { AlgorithmEngine } from '../types/trace';
import { buildEngine, createTraceRecorder, makeCodeMap } from './helpers';

const CAT = 'Number Theory, Bit Manipulation & Computational Geometry';
const c5 = (py: string[], note: string) => makeCodeMap(py, [note], [note], [note], [note]);

// #193 Sieve of Eratosthenes (inclusive [0..N], distinct newly crossed highlights!)
const sieveCode = c5(
  [
    'def sieve(n):',
    '    is_prime = [True] * (n + 1)',
    '    is_prime[0] = is_prime[1] = False',
    '    p = 2',
    '    while p * p <= n:',
    '        if is_prime[p]:',
    '            for mult in range(p * p, n + 1, p):',
    '                is_prime[mult] = False',
    '        p += 1',
    '    return [i for i in range(2, n + 1) if is_prime[i]]',
  ],
  '// Cross out multiples starting from p*p'
);
const sieve = buildEngine(
  { catalogNumber: 193, id: 'sieve-of-eratosthenes', name: 'Sieve of Eratosthenes & Segmented Sieve', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(n log log n)', average: 'O(n log log n)', worst: 'O(n log log n)' }, spaceComplexity: 'O(n)', visualType: 'bit-math', gameModeTitle: 'Prime Filter', tags: ['primes', 'number-theory', 'sieve'], summary: 'Marks multiples of every prime p starting at p² as composite, isolating all primes up to n inclusive in near-linear O(n log log n).', pseudocode: ['for p in 2..√n:', '  if prime[p]: mark p², p²+p, ... composite'] },
  sieveCode, 'bit-math', { numA: 24 },
  (input) => {
    const N = Math.max(10, Math.min(35, Math.round(Math.abs(input.numA ?? 24))));
    const isPrime = new Array(N + 1).fill(true);
    isPrime[0] = isPrime[1] = false;
    const nums = Array.from({ length: N + 1 }, (_, i) => i);
    const rec = createTraceRecorder('bit-math', sieveCode);

    rec.push({
      arrayState: nums,
      highlights: [
        { id: '0', role: 'visited' },
        { id: '1', role: 'visited' },
      ],
      line: 3,
      variables: { formula: `Initialize sieve [0..${N}] inclusive; 0 & 1 are non-prime`, n: N },
      narration: `Initialized [0..${N}]. Marking multiples of each prime p up to √${N} ≈ ${Math.floor(Math.sqrt(N))}.`,
    });

    for (let p = 2; p * p <= N; p++) {
      if (!isPrime[p]) continue;
      const newlyCrossed: number[] = [];
      for (let m = p * p; m <= N; m += p) {
        if (isPrime[m]) newlyCrossed.push(m);
        isPrime[m] = false;
      }
      const newlySet = new Set(newlyCrossed);
      rec.push({
        arrayState: nums,
        highlights: nums
          .filter((i) => i === p || newlySet.has(i) || !isPrime[i])
          .map((i) => ({
            id: String(i),
            role: (i === p ? 'pivot' : newlySet.has(i) ? 'error' : 'visited') as
              | 'pivot'
              | 'error'
              | 'visited',
          })),
        line: 8,
        ops: newlyCrossed.length,
        variables: {
          prime: p,
          crossed: newlyCrossed.join(', ') || 'none',
          formula: `Prime p=${p} → cross multiples from p²=${p * p}`,
        },
        narration: `p=${p}: crossed out [${newlyCrossed.join(', ') || 'none (already marked)'}].`,
        gameStep:
          p === 2
            ? {
                instruction: 'When sieving multiples of prime p, why can the inner loop start at p² instead of 2p?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: 'done', label: 'Smaller multiples already have a prime factor < p' },
                  { id: 'fast', label: 'Even numbers are prime' },
                ],
                correctOptionId: 'done',
                hint: 'Every k·p with k < p was already crossed out earlier!',
                xpReward: 30,
              }
            : undefined,
      });
    }

    const primes = nums.filter((i) => isPrime[i]);
    rec.push({
      arrayState: nums,
      highlights: nums.map((i) => ({
        id: String(i),
        role: isPrime[i] ? 'sorted' : 'visited',
      })),
      line: 10,
      variables: {
        count: primes.length,
        primes: primes.join(', '),
        formula: `${primes.length} primes in [2..${N}]: ${primes.join(', ')}`,
      },
      narration: `Isolated all ${primes.length} primes ≤ ${N}: [${primes.join(', ')}]!`,
    });
    return rec.getFrames();
  }
);

// #194 Euclidean & Extended Euclidean Algorithm (GCD + Bézout coeffs!)
const gcdCode = c5(
  [
    'def gcd(a, b):',
    '    while b != 0:',
    '        a, b = b, a % b',
    '    return a',
    '',
    'def ext_gcd(a, b):',
    '    if b == 0:',
    '        return a, 1, 0',
    '    g, x1, y1 = ext_gcd(b, a % b)',
    '    return g, y1, x1 - (a // b) * y1',
  ],
  '// gcd(a, b) = gcd(b, a mod b)'
);
const euclideanGcd = buildEngine(
  { catalogNumber: 194, id: 'euclidean-gcd', name: 'Euclidean & Extended Euclidean Algorithm (GCD)', category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(log min(a,b))', average: 'O(log min(a,b))', worst: 'O(log min(a,b))' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Modulus Shrinker', tags: ['gcd', 'modular-inverse', 'bezout'], summary: 'Computes GCD(a, b) in logarithmic steps via (a, b) → (b, a mod b); the Extended version also yields Bézout coefficients ax + by = gcd(a, b).', pseudocode: ['while b != 0: (a, b) ← (b, a mod b)', 'ext_gcd yields x, y such that ax + by = gcd(a, b)'] },
  gcdCode, 'bit-math', { numA: 48, numB: 18 },
  (input) => {
    const origA = Math.max(0, Math.abs(Math.round(input.numA ?? 48)));
    const origB = Math.max(0, Math.abs(Math.round(input.numB ?? 18)));
    let a = origA;
    let b = origB;
    const rec = createTraceRecorder('bit-math', gcdCode);

    if (origA === 0 && origB === 0) {
      rec.push({
        arrayState: [0, 0, 0],
        line: 4,
        variables: { arrayLabels: 'a,b,gcd', formula: 'gcd(0, 0) = 0' },
        narration: 'Both inputs are 0, so gcd(0, 0) = 0.',
      });
      return rec.getFrames();
    }

    rec.push({
      arrayState: [a, b],
      highlights: [{ id: '0', role: 'active' }, { id: '1', role: 'compare' }],
      line: 1,
      variables: { arrayLabels: 'a,b', formula: `Start: gcd(${a}, ${b})` },
      narration: `Starting Euclidean algorithm with a=${a}, b=${b}.`,
    });

    while (b !== 0) {
      const q = Math.floor(a / b);
      const r = a % b;
      rec.push({
        arrayState: [a, b, q, r],
        highlights: [{ id: '3', role: r === 0 ? 'sorted' : 'active' }],
        line: 3,
        ops: 1,
        variables: {
          arrayLabels: 'a,b,q,r',
          formula: `${a} = ${q}×${b} + ${r}  →  gcd(${b}, ${r})`,
        },
        narration: `${a} mod ${b} = ${r} (quotient ${q}). Next pair: (${b}, ${r}).`,
        gameStep:
          r === 0
            ? {
                instruction: `Since ${a} mod ${b} = 0, what is gcd(${a}, ${b})?`,
                type: 'choose-option',
                targets: [],
                options: [
                  { id: String(b), label: `${b}` },
                  { id: String(b === 1 ? 2 : 1), label: `${b === 1 ? 2 : 1}` },
                ],
                correctOptionId: String(b),
                hint: 'When remainder hits 0, the divisor b is the GCD.',
                xpReward: 25,
              }
            : undefined,
      });
      a = b;
      b = r;
    }

    // Extended Euclidean Algorithm for Bézout coefficients
    const extGcd = (x: number, y: number): [number, number, number] => {
      if (y === 0) return [x, 1, 0];
      const [g, x1, y1] = extGcd(y, x % y);
      return [g, y1, x1 - Math.floor(x / y) * y1];
    };
    const [g, bx, by] = extGcd(origA, origB);
    rec.push({
      arrayState: [g, bx, by],
      highlights: [{ id: '0', role: 'sorted' }, { id: '1', role: 'pivot' }, { id: '2', role: 'pivot' }],
      line: 10,
      variables: {
        arrayLabels: 'gcd,x,y',
        bezout: `${origA}(${bx}) + ${origB}(${by}) = ${g}`,
        formula: `GCD = ${g}  |  Bézout: ${origA}·(${bx}) + ${origB}·(${by}) = ${g}`,
      },
      narration: `Done! gcd(${origA}, ${origB}) = ${g}, and Extended Euclid finds ${origA}×(${bx}) + ${origB}×(${by}) = ${g}.`,
    });
    return rec.getFrames();
  }
);

// #195 Modular Exponentiation (honest base/exp handling + LSB register highlight!)
const modExpCode = c5(
  [
    'def mod_pow(base, exp, mod):',
    '    res = 1',
    '    base %= mod',
    '    while exp > 0:',
    '        if exp & 1:',
    '            res = (res * base) % mod',
    '        base = (base * base) % mod',
    '        exp >>= 1',
    '    return res',
  ],
  '// Binary exponentiation computes base^exp mod m in O(log exp)'
);
const modPow = buildEngine(
  { catalogNumber: 195, id: 'modular-exponentiation', name: 'Modular Exponentiation (Binary Exponentiation)', category: CAT, difficulty: 'Intermediate', timeComplexity: { best: 'O(log e)', average: 'O(log e)', worst: 'O(log e)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Power Squarer', tags: ['cryptography', 'rsa', 'binary-exp'], summary: 'Computes base^exp mod M in O(log exp) multiplications by repeatedly squaring the base and multiplying into res on set bits of exp.', pseudocode: ['while exp > 0:', '  if exp odd: res ← (res * base) mod M', '  base ← base² mod M; exp >>= 1'] },
  modExpCode, 'bit-math', { numA: 3, numB: 13 },
  (input) => {
    const origB = Math.max(0, Math.abs(Math.round(input.numA ?? 3)));
    const origE = Math.max(0, Math.min(255, Math.abs(Math.round(input.numB ?? 13))));
    const mod = 100;
    let base = origB % mod;
    let exp = origE;
    let res = 1;
    const rec = createTraceRecorder('bit-math', modExpCode);

    rec.push({
      arrayState: [res, base, exp, mod],
      highlights: [{ id: '0', role: 'pivot' }],
      line: 3,
      variables: {
        arrayLabels: 'res,base,exp,mod',
        binary: exp.toString(2).padStart(8, '0'),
        formula: `Compute ${origB}^${origE} mod ${mod}  (base mod ${mod} = ${base})`,
      },
      narration: `Initialized res=1, base=${base}, exp=${exp} (binary ${exp.toString(2)}).`,
    });

    while (exp > 0) {
      const bin = exp.toString(2).padStart(8, '0');
      const odd = (exp & 1) === 1;
      const oldRes = res;
      const oldBase = base;
      if (odd) res = (res * base) % mod;
      const nextBase = (base * base) % mod;
      const nextExp = exp >> 1;

      rec.push({
        arrayState: [res, oldBase, exp, mod],
        highlights: [
          ...(odd ? [{ id: '0', role: 'sorted' as const }] : []),
          { id: '1', role: 'active' as const },
          { id: 'b7', role: odd ? ('active' as const) : ('compare' as const) },
        ],
        line: odd ? 6 : 7,
        ops: 1,
        variables: {
          arrayLabels: 'res,base,exp,mod',
          binary: bin,
          formula: odd
            ? `LSB=1: res = (${oldRes}×${oldBase}) % ${mod} = ${res} | next base=${nextBase}`
            : `LSB=0: skip multiply | square base → ${oldBase}² % ${mod} = ${nextBase}`,
        },
        narration: odd
          ? `exp=${exp} (LSB=1): res = ${res}, then square base ${oldBase} → ${nextBase}, shift exp → ${nextExp}.`
          : `exp=${exp} (LSB=0): keep res=${res}, square base ${oldBase} → ${nextBase}, shift exp → ${nextExp}.`,
        gameStep:
          exp === origE
            ? {
                instruction: 'How many loop iterations does Binary Exponentiation take for exp = 2¹⁰ (1024)?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: '11', label: '11 iterations (O(log e))' },
                  { id: '1024', label: '1024 iterations' },
                ],
                correctOptionId: '11',
                hint: 'Halving exp each loop finishes in ⌊log₂(e)⌋ + 1 steps.',
                xpReward: 30,
              }
            : undefined,
      });
      base = nextBase;
      exp = nextExp;
    }

    rec.push({
      arrayState: [res, mod],
      highlights: [{ id: '0', role: 'sorted' }],
      line: 9,
      variables: {
        arrayLabels: 'result,mod',
        binary: '00000000',
        formula: `${origB}^${origE} mod ${mod} = ${res}`,
      },
      narration: `Complete! ${origB}^${origE} mod ${mod} = ${res}.`,
    });
    return rec.getFrames();
  }
);

// #196 Chinese Remainder Theorem (real Extended Euclid modular inverse!)
const crtCode = c5(
  [
    'def crt(remainders, moduli):',
    '    M = 1',
    '    for m in moduli:',
    '        M *= m',
    '    total = 0',
    '    for a, m in zip(remainders, moduli):',
    '        Mi = M // m',
    '        inv = pow(Mi, -1, m)',
    '        total = (total + a * Mi * inv) % M',
    '    return total',
  ],
  '// Unique solution mod M for pairwise coprime moduli'
);
const crt = buildEngine(
  { catalogNumber: 196, id: 'chinese-remainder-theorem', name: 'Chinese Remainder Theorem (CRT)', category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(k log M)', average: 'O(k log M)', worst: 'O(k log M)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Congruence Solver', tags: ['modular-math', 'coprime', 'number-theory'], summary: 'Reconstructs the unique solution x mod (m₁·m₂···mₖ) satisfying simultaneous congruences x ≡ rᵢ (mod mᵢ) for pairwise coprime moduli.', pseudocode: ['M ← Π m_i; x ← Σ r_i · (M/m_i) · inv(M/m_i, m_i) mod M'] },
  crtCode, 'bit-math', { numA: 2, numB: 3 },
  (input) => {
    const r1 = ((Math.round(input.numA ?? 2) % 3) + 3) % 3;
    const r2 = ((Math.round(input.numB ?? 3) % 5) + 5) % 5;
    const r3 = ((Math.round((input.numA ?? 2) + (input.numB ?? 3)) % 7) + 7) % 7;
    const mods = [3, 5, 7];
    const rems = [r1, r2, r3];
    const modInv = (a: number, m: number) => {
      let t = 0, newT = 1, r = m, newR = ((a % m) + m) % m;
      while (newR !== 0) {
        const q = Math.floor(r / newR);
        [t, newT] = [newT, t - q * newT];
        [r, newR] = [newR, r - q * newR];
      }
      return t < 0 ? t + m : t;
    };
    const M = mods.reduce((acc, m) => acc * m, 1);
    const rec = createTraceRecorder('bit-math', crtCode);

    rec.push({
      arrayState: [...mods, M],
      highlights: [{ id: '3', role: 'pivot' }],
      line: 4,
      variables: {
        arrayLabels: 'm1,m2,m3,M',
        formula: `x≡${r1}(mod 3), x≡${r2}(mod 5), x≡${r3}(mod 7)  |  M = 105`,
      },
      narration: `Computed total modulus M = 3 × 5 × 7 = ${M} (pairwise coprime!).`,
    });

    let total = 0;
    for (let i = 0; i < mods.length; i++) {
      const Mi = M / mods[i];
      const inv = modInv(Mi, mods[i]);
      const term = rems[i] * Mi * inv;
      total = (total + term) % M;
      rec.push({
        arrayState: [rems[i], Mi, inv, term, total],
        highlights: [{ id: '2', role: 'pivot' }, { id: '3', role: 'active' }, { id: '4', role: 'sorted' }],
        line: 9,
        ops: 2,
        variables: {
          arrayLabels: 'r,Mi,inv,term,sum',
          formula: `i=${i + 1}: ${rems[i]}×${Mi}×inv(${Mi} mod ${mods[i]}=${inv}) = ${term}  →  sum mod ${M} = ${total}`,
        },
        narration: `Congruence #${i + 1}: inv(${Mi}, ${mods[i]}) = ${inv}, added ${term}, running sum mod ${M} = ${total}.`,
      });
    }

    rec.push({
      arrayState: [total, total % 3, total % 5, total % 7],
      highlights: [{ id: '0', role: 'sorted' }, { id: '1', role: 'sorted' }, { id: '2', role: 'sorted' }, { id: '3', role: 'sorted' }],
      line: 10,
      variables: {
        arrayLabels: 'x,%3,%5,%7',
        formula: `Unique x = ${total} (mod 105)  ✓  ${total}%3=${total % 3}, ${total}%5=${total % 5}, ${total}%7=${total % 7}`,
      },
      narration: `Solved! Unique solution is x ≡ ${total} (mod ${M}), verified against all 3 remainders!`,
      gameStep: {
        instruction: 'What condition must moduli m₁, m₂, ... satisfy for the classic CRT unique solution?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'cop', label: 'Pairwise coprime (gcd = 1)' },
          { id: 'even', label: 'All even numbers' },
        ],
        correctOptionId: 'cop',
        hint: 'Modular inverses exist iff gcd(M/mᵢ, mᵢ) = 1.',
        xpReward: 35,
      },
    });
    return rec.getFrames();
  }
);

// #197 Miller-Rabin Primality Test (no silent +1 on evens, tests all bases 2,3,5,7!)
const mrCode = c5(
  [
    'def is_probably_prime(n, bases=(2, 3, 5, 7)):',
    '    if n < 2: return False',
    '    d, s = n - 1, 0',
    '    while d % 2 == 0:',
    '        d //= 2; s += 1',
    '    for a in bases:',
    '        if a >= n: continue',
    '        x = pow(a, d, n)',
    '        if x in (1, n - 1): continue',
    '        for _ in range(s - 1):',
    '            x = (x * x) % n',
    '            if x == n - 1: break',
    '        else:',
    '            return False',
    '    return True',
  ],
  '// Probabilistic primality test with error <= 4^(-k)'
);
const millerRabin = buildEngine(
  { catalogNumber: 197, id: 'miller-rabin-primality', name: 'Miller-Rabin Primality Test', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O(k log³ n)', average: 'O(k log³ n)', worst: 'O(k log³ n)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Witness Checker', tags: ['primality', 'probabilistic', 'cryptography'], summary: 'Tests huge integers for primality by writing n-1 = 2^s · d and checking if witness bases a behave like prime roots of unity.', pseudocode: ['factor n - 1 = d · 2^s', 'for base a in (2, 3, 5, 7): check a^d mod n == 1 or repeated squaring hits n - 1'] },
  mrCode, 'bit-math', { numA: 17, numB: 2 },
  (input) => {
    const n = Math.min(997, Math.abs(Math.round(input.numA ?? 17)));
    const userBase = Math.max(2, Math.abs(Math.round(input.numB ?? 2)));
    const rec = createTraceRecorder('bit-math', mrCode);

    if (n < 2) {
      rec.push({
        arrayState: [n],
        highlights: [{ id: '0', role: 'error' }],
        line: 2,
        variables: { arrayLabels: 'n', formula: `n=${n} < 2 → NOT PRIME` },
        narration: `${n} is less than 2, so it is NOT prime.`,
      });
      return rec.getFrames();
    }
    if (n === 2 || n === 3) {
      rec.push({
        arrayState: [n],
        highlights: [{ id: '0', role: 'sorted' }],
        line: 15,
        variables: { arrayLabels: 'n', formula: `n=${n} → PRIME (small base case)` },
        narration: `${n} is prime!`,
      });
      return rec.getFrames();
    }
    if (n % 2 === 0) {
      rec.push({
        arrayState: [n, 2, n / 2],
        highlights: [{ id: '0', role: 'error' }],
        line: 2,
        variables: { arrayLabels: 'n,div,quot', formula: `${n} = 2 × ${n / 2} → COMPOSITE (even > 2)` },
        narration: `${n} is even and greater than 2, so it is immediately COMPOSITE (2 × ${n / 2})!`,
      });
      return rec.getFrames();
    }

    const modPowFn = (b: number, e: number, m: number) => {
      let r = 1;
      b %= m;
      while (e > 0) {
        if (e & 1) r = (r * b) % m;
        b = (b * b) % m;
        e >>= 1;
      }
      return r;
    };

    let d = n - 1, s = 0;
    while (d % 2 === 0) {
      d /= 2;
      s++;
    }
    rec.push({
      arrayState: [n, n - 1, d, s],
      highlights: [{ id: '2', role: 'pivot' }, { id: '3', role: 'pivot' }],
      line: 5,
      variables: {
        arrayLabels: 'n,n-1,d,s',
        formula: `Factor: ${n} − 1 = ${d} × 2^${s}`,
      },
      narration: `Wrote n − 1 = ${d} × 2^${s}. Testing witness bases starting with a=${Math.min(userBase, n - 2)}.`,
    });

    const rawBases = [Math.min(userBase, n - 2), 2, 3, 5, 7];
    const bases = Array.from(new Set(rawBases.filter((b) => b >= 2 && b < n)));
    let compositeWitness: number | null = null;

    for (const a of bases) {
      let x = modPowFn(a, d, n);
      let passed = x === 1 || x === n - 1;
      rec.push({
        arrayState: [a, d, x, n - 1],
        highlights: [{ id: '2', role: passed ? 'sorted' : 'active' }],
        line: 8,
        ops: 1,
        variables: {
          arrayLabels: 'base,d,x,n-1',
          formula: `Base a=${a}: x₀ = ${a}^${d} mod ${n} = ${x}${passed ? ' ✓' : ''}`,
        },
        narration: passed
          ? `Base a=${a}: x₀=${x} ∈ {1, ${n - 1}} — passes witness check.`
          : `Base a=${a}: x₀=${x} — squaring up to ${s - 1} time(s) looking for ${n - 1}...`,
      });

      if (!passed) {
        for (let r = 1; r < s; r++) {
          x = (x * x) % n;
          if (x === n - 1) {
            passed = true;
            rec.push({
              arrayState: [a, r, x, n - 1],
              highlights: [{ id: '2', role: 'sorted' }],
              line: 12,
              ops: 1,
              variables: { arrayLabels: 'base,sq#,x,n-1', formula: `Base a=${a}, square #${r}: x = ${x} == n−1 ✓` },
              narration: `Hit n−1 (${n - 1})! Base a=${a} passes.`,
            });
            break;
          }
          rec.push({
            arrayState: [a, r, x, n - 1],
            highlights: [{ id: '2', role: 'compare' }],
            line: 11,
            ops: 1,
            variables: { arrayLabels: 'base,sq#,x,n-1', formula: `Base a=${a}, square #${r}: x = ${x} ≠ ${n - 1}` },
            narration: `Squared to ${x} (still not ${n - 1}).`,
          });
        }
      }

      if (!passed) {
        compositeWitness = a;
        break;
      }
    }

    const isPrimeResult = compositeWitness === null;
    rec.push({
      arrayState: [n, ...(compositeWitness ? [compositeWitness] : bases.slice(0, 3))],
      highlights: [{ id: '0', role: isPrimeResult ? 'sorted' : 'error' }],
      line: isPrimeResult ? 15 : 14,
      variables: {
        arrayLabels: compositeWitness ? 'n,witness' : 'n,b1,b2,b3',
        formula: isPrimeResult
          ? `${n} passed bases [${bases.join(', ')}] → PRIME (deterministic < 1000)`
          : `Witness a=${compositeWitness} proved ${n} is COMPOSITE!`,
      },
      narration: isPrimeResult
        ? `${n} passed all bases [${bases.join(', ')}]! (For n < 2,047, base 2 alone is deterministic.)`
        : `Composite! Witness a=${compositeWitness} caught ${n} failing the prime root-of-unity test.`,
      gameStep: {
        instruction: 'If a single base passes Miller-Rabin, is the number guaranteed 100% prime?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'prob', label: 'No — probably prime (error drops as 4^-k)' },
          { id: 'comp', label: 'Always composite' },
        ],
        correctOptionId: 'prob',
        hint: 'Only finding a witness GUARANTEES composite; passing boosts confidence exponentially.',
        xpReward: 35,
      },
    });
    return rec.getFrames();
  }
);

// #198 Brian Kernighan's Bit Counting & Gray Code (highlights cleared bit + real Gray Code!)
const kernighanCode = c5(
  [
    'def count_bits_kernighan(n):',
    '    count = 0',
    '    while n > 0:',
    '        n &= n - 1',
    '        count += 1',
    '    return count',
    '',
    'def to_gray(n):',
    '    return n ^ (n >> 1)',
  ],
  '// n & (n - 1) clears lowest set 1-bit in O(1)'
);
const kernighanGray = buildEngine(
  { catalogNumber: 198, id: 'kernighan-gray-code', name: "Brian Kernighan's Bit Counting & Gray Code", category: CAT, difficulty: 'Beginner', timeComplexity: { best: 'O(popcount)', average: 'O(popcount)', worst: 'O(log n)' }, spaceComplexity: 'O(1)', visualType: 'bit-math', gameModeTitle: 'Bit Clearer', tags: ['bit-tricks', 'popcount', 'gray-code'], summary: 'n & (n - 1) clears the rightmost 1-bit in a single CPU instruction; Gray code n ^ (n >> 1) ensures consecutive integers differ by exactly 1 bit.', pseudocode: ['while n > 0: n ← n & (n - 1); count++', 'gray(n) = n ^ (n >> 1)'] },
  kernighanCode, 'bit-math', { numA: 42 },
  (input) => {
    const origN = Math.max(0, Math.min(255, Math.abs(Math.round(input.numA ?? 42))));
    let n = origN;
    const rec = createTraceRecorder('bit-math', kernighanCode);
    let cnt = 0;

    if (origN === 0) {
      rec.push({
        arrayState: [0, 0, 0],
        highlights: [{ id: '0', role: 'sorted' }],
        line: 6,
        variables: {
          arrayLabels: 'n,bits,gray',
          binary: '00000000',
          formula: 'n=0 → popcount=0, gray(0) = 0 ^ 0 = 0',
        },
        narration: 'n=0 has 0 set bits and Gray code 00000000 (0).',
      });
      return rec.getFrames();
    }

    while (n > 0) {
      const bin = n.toString(2).padStart(8, '0');
      const lsbIdx = bin.lastIndexOf('1');
      const next = n & (n - 1);
      const nMinus1 = (n - 1).toString(2).padStart(8, '0');
      cnt++;
      rec.push({
        arrayState: [n, n - 1, next, cnt],
        highlights: [
          { id: '2', role: 'active' },
          { id: '3', role: 'sorted' },
          ...(lsbIdx >= 0 ? [{ id: `b${lsbIdx}`, role: 'error' as const }] : []),
        ],
        line: 4,
        ops: 1,
        variables: {
          arrayLabels: 'n,n-1,next,count',
          binary: bin,
          formula: `${n} (${bin}) & ${n - 1} (${nMinus1}) = ${next}  |  cleared bit #${7 - lsbIdx}`,
        },
        narration: `Cleared lowest set bit b${7 - lsbIdx}: ${n} → ${next} (popcount = ${cnt}).`,
        gameStep:
          cnt === 1
            ? {
                instruction: 'Which formula converts binary integer n into its Gray code?',
                type: 'choose-option',
                targets: [],
                options: [
                  { id: 'gray', label: 'n ^ (n >> 1)' },
                  { id: 'add', label: 'n + (n << 1)' },
                ],
                correctOptionId: 'gray',
                hint: 'XOR with right-shifted self ensures 1-bit adjacency.',
                xpReward: 25,
              }
            : undefined,
      });
      n = next;
    }

    const gray = origN ^ (origN >> 1);
    const origBin = origN.toString(2).padStart(8, '0');
    const shiftedBin = (origN >> 1).toString(2).padStart(8, '0');
    const grayBin = gray.toString(2).padStart(8, '0');
    rec.push({
      arrayState: [origN, cnt, origN >> 1, gray],
      highlights: [
        { id: '1', role: 'sorted' as const },
        { id: '3', role: 'pivot' as const },
        ...grayBin
          .split('')
          .map((b, idx) => (b === '1' ? { id: `b${idx}`, role: 'pivot' as const } : null))
          .filter((x): x is { id: string; role: 'pivot' } => x !== null),
      ],
      line: 9,
      variables: {
        arrayLabels: 'n,popcnt,n>>1,gray',
        binary: grayBin,
        formula: `popcount(${origN}) = ${cnt}  |  gray(${origN}) = ${origBin} ^ ${shiftedBin} = ${grayBin} (${gray})`,
      },
      narration: `Complete! ${origN} has ${cnt} set bit(s), and Gray code n ^ (n >> 1) = ${gray} (${grayBin}).`,
    });
    return rec.getFrames();
  }
);

// #199 Graham Scan / Andrew's Monotone Chain (step-by-step Convex Hull in Cartesian y-up coords!)
const hullCode = c5(
  [
    'def cross(o, a, b):',
    '    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])',
    '',
    'def convex_hull(pts):',
    '    pts = sorted(set(pts))',
    '    lower, upper = [], []',
    '    for p in pts:',
    '        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:',
    '            lower.pop()',
    '        lower.append(p)',
    '    for p in reversed(pts):',
    '        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:',
    '            upper.pop()',
    '        upper.append(p)',
    '    return lower[:-1] + upper[:-1]',
  ],
  '// Pop clockwise turns using 2D cross product'
);
const convexHull = buildEngine(
  { catalogNumber: 199, id: 'convex-hull', name: "Graham Scan / Andrew's Monotone Chain (Convex Hull)", category: CAT, difficulty: 'Advanced', timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' }, spaceComplexity: 'O(n)', visualType: 'geometry', gameModeTitle: 'Hull Wrapper', tags: ['geometry', 'cross-product', 'convex-hull'], summary: 'Sorts 2D points and pops right/clockwise turns (cross <= 0) using a stack to build the tightest convex polygon wrapping all points.', pseudocode: ['sort points by (x, y)', 'pop while cross(hull[-2], hull[-1], p) <= 0', 'build lower and upper hulls'] },
  hullCode, 'geometry', { graphPreset: 'classic' },
  (input) => {
    const preset = input.graphPreset ?? 'classic';
    const rawPts = preset === 'diamond'
      ? [{ id: 'P1', label: 'P1', x: 160, y: 270 }, { id: 'P2', label: 'P2', x: 350, y: 120 }, { id: 'P3', label: 'P3', x: 480, y: 260 }, { id: 'P4', label: 'P4', x: 520, y: 80 }, { id: 'P5', label: 'P5', x: 790, y: 270 }, { id: 'P6', label: 'P6', x: 490, y: 450 }]
      : preset === 'mesh'
      ? [{ id: 'P1', label: 'P1', x: 140, y: 180 }, { id: 'P2', label: 'P2', x: 260, y: 420 }, { id: 'P3', label: 'P3', x: 450, y: 250 }, { id: 'P4', label: 'P4', x: 580, y: 110 }, { id: 'P5', label: 'P5', x: 720, y: 430 }, { id: 'P6', label: 'P6', x: 860, y: 210 }]
      : [{ id: 'P1', label: 'P1', x: 140, y: 310 }, { id: 'P2', label: 'P2', x: 320, y: 120 }, { id: 'P3', label: 'P3', x: 460, y: 270 }, { id: 'P4', label: 'P4', x: 640, y: 100 }, { id: 'P5', label: 'P5', x: 840, y: 290 }, { id: 'P6', label: 'P6', x: 520, y: 440 }];

    // Sort left-to-right by x, then bottom-to-top in Cartesian coords (larger SVG y first)
    const sorted = [...rawPts].sort((a, b) => a.x - b.x || b.y - a.y);
    // Compute cross product in standard math Cartesian y-up coords (SVG y increases downward)
    const cartY = (p: typeof rawPts[0]) => 540 - p.y;
    const cross = (o: typeof rawPts[0], a: typeof rawPts[0], b: typeof rawPts[0]) =>
      (a.x - o.x) * (cartY(b) - cartY(o)) - (cartY(a) - cartY(o)) * (b.x - o.x);

    const chainEdges = (chain: typeof rawPts, role: 'selected' | 'active', close = false) => {
      const e: Array<{ from: string; to: string; selected?: boolean; active?: boolean }> = [];
      for (let i = 0; i < chain.length - 1; i++) {
        e.push({ from: chain[i].id, to: chain[i + 1].id, [role]: true });
      }
      if (close && chain.length > 2) {
        e.push({ from: chain[chain.length - 1].id, to: chain[0].id, [role]: true });
      }
      return e;
    };

    const rec = createTraceRecorder('geometry', hullCode);
    const lower: typeof rawPts = [];
    const upper: typeof rawPts = [];

    rec.push({
      graphState: { nodes: sorted, edges: [] },
      activePointers: { sweepX: sorted[0].x },
      highlights: [{ id: sorted[0].id, role: 'pivot' }],
      line: 5,
      variables: { pointSet: preset, sorted: sorted.map((p) => p.id).join('→') },
      narration: `Sorted ${sorted.length} points left-to-right (Cartesian y-up). Ready to build lower hull.`,
    });

    // Phase 1: Lower hull (left -> right, bottom edge on screen!)
    for (const p of sorted) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], p) <= 0) {
        const a = lower[lower.length - 2];
        const b = lower[lower.length - 1];
        const cv = cross(a, b, p);
        rec.push({
          graphState: {
            nodes: sorted,
            edges: [...chainEdges(lower, 'selected'), { from: b.id, to: p.id, active: true }],
          },
          activePointers: { sweepX: p.x },
          highlights: [
            { id: a.id, role: 'visited' },
            { id: b.id, role: 'error' },
            { id: p.id, role: 'compare' },
          ],
          line: 9,
          cmp: 1,
          variables: { phase: 'lower', test: `${a.id}→${b.id}→${p.id}`, cross: cv, action: `pop ${b.id}` },
          narration: `Lower hull CW turn: cross(${a.id}, ${b.id}, ${p.id}) = ${cv} ≤ 0 → pop ${b.id}!`,
        });
        lower.pop();
      }
      lower.push(p);
      rec.push({
        graphState: { nodes: sorted, edges: chainEdges(lower, 'selected') },
        activePointers: { sweepX: p.x },
        highlights: [
          ...lower.slice(0, -1).map((q) => ({ id: q.id, role: 'sorted' as const })),
          { id: p.id, role: 'active' },
        ],
        line: 10,
        cmp: 1,
        variables: { phase: 'lower', added: p.id, lowerHull: lower.map((q) => q.id).join('→') },
        narration: `Lower hull push ${p.id}: chain is now ${lower.map((q) => q.id).join(' → ')}.`,
      });
    }

    // Phase 2: Upper hull (right -> left, top edge on screen!) — keep lower visible!
    const lockedLowerEdges = chainEdges(lower, 'selected');
    for (const p of [...sorted].reverse()) {
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], p) <= 0) {
        const a = upper[upper.length - 2];
        const b = upper[upper.length - 1];
        const cv = cross(a, b, p);
        rec.push({
          graphState: {
            nodes: sorted,
            edges: [...lockedLowerEdges, ...chainEdges(upper, 'active'), { from: b.id, to: p.id, active: true }],
          },
          activePointers: { sweepX: p.x },
          highlights: [
            { id: a.id, role: 'visited' },
            { id: b.id, role: 'error' },
            { id: p.id, role: 'compare' },
          ],
          line: 13,
          cmp: 1,
          variables: { phase: 'upper', test: `${a.id}→${b.id}→${p.id}`, cross: cv, action: `pop ${b.id}` },
          narration: `Upper hull CW turn: cross(${a.id}, ${b.id}, ${p.id}) = ${cv} ≤ 0 → pop ${b.id}!`,
        });
        upper.pop();
      }
      upper.push(p);
      rec.push({
        graphState: {
          nodes: sorted,
          edges: [...lockedLowerEdges, ...chainEdges(upper, 'active')],
        },
        activePointers: { sweepX: p.x },
        highlights: [
          ...upper.slice(0, -1).map((q) => ({ id: q.id, role: 'compare' as const })),
          { id: p.id, role: 'active' },
        ],
        line: 14,
        cmp: 1,
        variables: { phase: 'upper', added: p.id, upperHull: upper.map((q) => q.id).join('→') },
        narration: `Upper hull push ${p.id}: chain is now ${upper.map((q) => q.id).join(' → ')}.`,
      });
    }

    const hull = [...lower.slice(0, -1), ...upper.slice(0, -1)];
    const hullIds = new Set(hull.map((p) => p.id));
    rec.push({
      graphState: { nodes: sorted, edges: chainEdges(hull, 'selected', true) },
      activePointers: { closedHull: 1 },
      highlights: sorted.map((p) => ({ id: p.id, role: hullIds.has(p.id) ? 'sorted' : 'visited' })),
      line: 15,
      variables: {
        lower: lower.map((q) => q.id).join('→'),
        upper: upper.map((q) => q.id).join('→'),
        hullVertices: hull.length,
        hull: hull.map((q) => q.id).join(' → '),
      },
      narration: `Done! Merged lower & upper hulls into closed CCW polygon: ${hull.map((q) => q.id).join(' → ')} (${hull.length} vertices).`,
      gameStep: {
        instruction: 'Which geometric test determines whether three consecutive hull points make a left (CCW) or right (CW) turn?',
        type: 'choose-option',
        targets: [],
        options: [
          { id: 'cross', label: '2D Cross Product sign' },
          { id: 'mod', label: 'Modulo arithmetic' },
        ],
        correctOptionId: 'cross',
        hint: 'Positive cross product (in Cartesian y-up) = counter-clockwise (left) turn.',
        xpReward: 30,
      },
    });
    return rec.getFrames();
  }
);

// #200 Line Segment Intersection (exact mathematical Sweep Line!)
const sweepCode = c5(
  [
    'def orient(a, b, c):',
    '    v = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])',
    '    return 0 if v == 0 else (1 if v > 0 else -1)',
    '',
    'def segments_intersect(p1, p2, q1, q2):',
    '    o1 = orient(p1, p2, q1)',
    '    o2 = orient(p1, p2, q2)',
    '    o3 = orient(q1, q2, p1)',
    '    o4 = orient(q1, q2, p2)',
    '    return o1 != o2 and o3 != o4',
  ],
  '// O((n+k) log n) segment intersection detection'
);
const sweepLine = buildEngine(
  { catalogNumber: 200, id: 'line-segment-intersection', name: 'Line Segment Intersection (Sweep Line)', category: CAT, difficulty: 'Expert', timeComplexity: { best: 'O((n+k) log n)', average: 'O((n+k) log n)', worst: 'O((n+k) log n)' }, spaceComplexity: 'O(n)', visualType: 'geometry', gameModeTitle: 'Sweep Detector', tags: ['sweep-line', 'bentley-ottmann', 'geometry'], summary: 'Sweeps a vertical line left-to-right across sorted segment endpoints, checking intersection ONLY between vertically adjacent active segments in a balanced BST.', pseudocode: ['sort endpoints by x coordinate', 'on start: insert into BST, test neighbors', 'on end: remove from BST, test newly adjacent pair'] },
  sweepCode, 'geometry', { graphPreset: 'classic' },
  (input) => {
    const preset = input.graphPreset ?? 'classic';
    type Pt = { id: string; label: string; x: number; y: number };
    type Seg = { id: string; p1: Pt; p2: Pt };

    const segs: Seg[] =
      preset === 'diamond'
        ? [
            { id: 'A', p1: { id: 'A1', label: 'A1', x: 150, y: 190 }, p2: { id: 'A2', label: 'A2', x: 840, y: 360 } },
            { id: 'B', p1: { id: 'B1', label: 'B1', x: 260, y: 430 }, p2: { id: 'B2', label: 'B2', x: 730, y: 110 } },
            { id: 'C', p1: { id: 'C1', label: 'C1', x: 520, y: 130 }, p2: { id: 'C2', label: 'C2', x: 890, y: 405 } },
          ]
        : preset === 'mesh'
        ? [
            { id: 'A', p1: { id: 'A1', label: 'A1', x: 140, y: 150 }, p2: { id: 'A2', label: 'A2', x: 860, y: 410 } },
            { id: 'B', p1: { id: 'B1', label: 'B1', x: 250, y: 440 }, p2: { id: 'B2', label: 'B2', x: 690, y: 110 } },
            { id: 'C', p1: { id: 'C1', label: 'C1', x: 430, y: 120 }, p2: { id: 'C2', label: 'C2', x: 880, y: 290 } },
          ]
        : [
            { id: 'A', p1: { id: 'A1', label: 'A1', x: 140, y: 140 }, p2: { id: 'A2', label: 'A2', x: 780, y: 390 } },
            { id: 'B', p1: { id: 'B1', label: 'B1', x: 220, y: 420 }, p2: { id: 'B2', label: 'B2', x: 820, y: 120 } },
            { id: 'C', p1: { id: 'C1', label: 'C1', x: 420, y: 445 }, p2: { id: 'C2', label: 'C2', x: 880, y: 305 } },
          ];

    const segMap = new Map(segs.map((s) => [s.id, s]));
    const yAtX = (s: Seg, x: number) => {
      const dx = s.p2.x - s.p1.x;
      if (Math.abs(dx) < 1e-6) return s.p1.y;
      return s.p1.y + ((x - s.p1.x) / dx) * (s.p2.y - s.p1.y);
    };

    const intersectSegments = (a: Seg, b: Seg): { x: number; y: number } | null => {
      const rX = a.p2.x - a.p1.x;
      const rY = a.p2.y - a.p1.y;
      const sX = b.p2.x - b.p1.x;
      const sY = b.p2.y - b.p1.y;
      const denom = rX * sY - rY * sX;
      if (Math.abs(denom) < 1e-9) return null;
      const qpx = b.p1.x - a.p1.x;
      const qpy = b.p1.y - a.p1.y;
      const t = (qpx * sY - qpy * sX) / denom;
      const u = (qpx * rY - qpy * rX) / denom;
      if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
        return {
          x: Math.round(a.p1.x + t * rX),
          y: Math.round(a.p1.y + t * rY),
        };
      }
      return null;
    };

    type SweepEvent =
      | { x: number; kind: 'start'; segId: string }
      | { x: number; kind: 'end'; segId: string }
      | { x: number; y: number; kind: 'hit'; s1: string; s2: string };

    const events: SweepEvent[] = [];
    for (const s of segs) {
      events.push({ x: s.p1.x, kind: 'start', segId: s.id });
      events.push({ x: s.p2.x, kind: 'end', segId: s.id });
    }
    const baseNodes: Pt[] = segs.flatMap((s) => [s.p1, s.p2]);
    const foundHits: Pt[] = [];
    const seenPairs = new Set<string>();
    const activeIds: string[] = [];
    const rec = createTraceRecorder('geometry', sweepCode);
    let hitCounter = 0;

    const buildEdges = (highlightPair?: [string, string]) =>
      segs.map((s) => {
        const isPair =
          highlightPair && (s.id === highlightPair[0] || s.id === highlightPair[1]);
        const isActive = activeIds.includes(s.id);
        return {
          from: s.p1.id,
          to: s.p2.id,
          active: Boolean(isPair),
          selected: !isPair && isActive,
        };
      });

    const sortActiveAt = (x: number) => {
      activeIds.sort((idA, idB) => yAtX(segMap.get(idA)!, x) - yAtX(segMap.get(idB)!, x));
    };

    const scheduleNeighborCheck = (id1: string, id2: string, sweepX: number) => {
      const key = id1 < id2 ? `${id1}|${id2}` : `${id2}|${id1}`;
      if (seenPairs.has(key)) return;
      const pt = intersectSegments(segMap.get(id1)!, segMap.get(id2)!);
      if (pt && pt.x >= sweepX - 1) {
        seenPairs.add(key);
        events.push({ x: pt.x, y: pt.y, kind: 'hit', s1: id1, s2: id2 });
        events.sort((a, b) => a.x - b.x || (a.kind === 'start' ? -1 : b.kind === 'start' ? 1 : 0));
      }
    };

    events.sort((a, b) => a.x - b.x);
    let askedQuiz = false;

    while (events.length > 0) {
      const ev = events.shift()!;
      if (ev.kind === 'start') {
        activeIds.push(ev.segId);
        sortActiveAt(ev.x + 0.5);
        const pos = activeIds.indexOf(ev.segId);
        const above = pos > 0 ? activeIds[pos - 1] : null;
        const below = pos < activeIds.length - 1 ? activeIds[pos + 1] : null;
        if (above) scheduleNeighborCheck(above, ev.segId, ev.x);
        if (below) scheduleNeighborCheck(ev.segId, below, ev.x);

        rec.push({
          graphState: { nodes: [...baseNodes, ...foundHits], edges: buildEdges() },
          activePointers: { sweepX: ev.x },
          highlights: [
            { id: `${ev.segId}1`, role: 'active' },
            ...foundHits.map((h) => ({ id: h.id, role: 'sorted' as const })),
          ],
          line: above || below ? 6 : 2,
          cmp: (above ? 1 : 0) + (below ? 1 : 0),
          variables: {
            sweepX: ev.x,
            event: `START ${ev.segId}`,
            activeBST: `{${activeIds.join(', ')}}`,
            tested: [above, below].filter(Boolean).map((n) => `${ev.segId}×${n}`).join(', ') || 'none',
          },
          narration: `Event x=${ev.x}: segment ${ev.segId} enters active BST {${activeIds.join(', ')}}. Tested neighbors: ${[above, below].filter(Boolean).join(', ') || 'none'}.`,
        });
      } else if (ev.kind === 'hit') {
        hitCounter++;
        const hitPt: Pt = { id: `X${hitCounter}`, label: `X${hitCounter} (${ev.x},${ev.y})`, x: ev.x, y: ev.y };
        foundHits.push(hitPt);
        sortActiveAt(ev.x + 1);
        for (let i = 0; i < activeIds.length - 1; i++) {
          scheduleNeighborCheck(activeIds[i], activeIds[i + 1], ev.x);
        }
        const askNow = !askedQuiz;
        if (askNow) askedQuiz = true;

        rec.push({
          graphState: { nodes: [...baseNodes, ...foundHits], edges: buildEdges([ev.s1, ev.s2]) },
          activePointers: { sweepX: ev.x },
          highlights: [
            ...foundHits.slice(0, -1).map((h) => ({ id: h.id, role: 'sorted' as const })),
            { id: hitPt.id, role: 'error' },
          ],
          line: 10,
          cmp: 1,
          variables: {
            sweepX: ev.x,
            event: `HIT ${ev.s1} ∩ ${ev.s2}`,
            coords: `(${ev.x}, ${ev.y})`,
            activeBST: `{${activeIds.join(', ')}}`,
            hitsFound: foundHits.length,
          },
          narration: `Intersection #${hitCounter}: ${ev.s1} crosses ${ev.s2} at exact point (${ev.x}, ${ev.y})! Swapped order in BST.`,
          gameStep: askNow
            ? {
                instruction: 'Which data structure maintains vertically ordered active segments in Sweep Line Intersection?',
                type: 'choose-option',
                targets: [hitPt.id],
                options: [
                  { id: 'bst', label: 'Balanced BST (O(log n) neighbors)' },
                  { id: 'stack', label: 'LIFO Stack' },
                ],
                correctOptionId: 'bst',
                hint: 'Balanced BST supports O(log n) insert, delete, predecessor, and successor.',
                xpReward: 35,
              }
            : undefined,
        });
      } else {
        const pos = activeIds.indexOf(ev.segId);
        const above = pos > 0 ? activeIds[pos - 1] : null;
        const below = pos >= 0 && pos < activeIds.length - 1 ? activeIds[pos + 1] : null;
        if (pos >= 0) activeIds.splice(pos, 1);
        if (above && below) scheduleNeighborCheck(above, below, ev.x);

        rec.push({
          graphState: { nodes: [...baseNodes, ...foundHits], edges: buildEdges() },
          activePointers: { sweepX: ev.x },
          highlights: [
            { id: `${ev.segId}2`, role: 'visited' },
            ...foundHits.map((h) => ({ id: h.id, role: 'sorted' as const })),
          ],
          line: above && below ? 10 : 5,
          cmp: above && below ? 1 : 0,
          variables: {
            sweepX: ev.x,
            event: `END ${ev.segId}`,
            activeBST: activeIds.length ? `{${activeIds.join(', ')}}` : '{}',
            hitsFound: foundHits.length,
          },
          narration: `Event x=${ev.x}: segment ${ev.segId} leaves active BST. ${above && below ? `Checked newly adjacent pair (${above}, ${below}).` : `Total intersections so far: ${foundHits.length}.`}`,
        });
      }
    }

    // Final summary frame with all intersections highlighted
    rec.push({
      graphState: { nodes: [...baseNodes, ...foundHits], edges: buildEdges() },
      activePointers: { sweepX: 920 },
      highlights: foundHits.map((h) => ({ id: h.id, role: 'sorted' as const })),
      line: 10,
      variables: {
        status: 'COMPLETE',
        totalIntersections: foundHits.length,
        points: foundHits.map((h) => `(${h.x},${h.y})`).join(', ') || 'none',
      },
      narration: `Sweep complete! Found ${foundHits.length} exact intersection${foundHits.length === 1 ? '' : 's'}: ${foundHits.map((h) => `(${h.x}, ${h.y})`).join(', ') || 'none'}.`,
    });

    return rec.getFrames();
  }
);

export const CAT14_MATH_GEO_ENGINES: AlgorithmEngine[] = [
  sieve, euclideanGcd, modPow, crt, millerRabin, kernighanGray, convexHull, sweepLine,
];
