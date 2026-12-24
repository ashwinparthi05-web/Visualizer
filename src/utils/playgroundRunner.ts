export type PlaygroundLang = 'typescript' | 'javascript' | 'python' | 'java' | 'cpp' | 'c';

export type PlaygroundDifficulty = 'Warm-up' | 'Easy' | 'Medium' | 'Hard' | 'Expert';

export const PLAYGROUND_LANG_ORDER: PlaygroundLang[] = [
  'typescript',
  'javascript',
  'python',
  'java',
  'cpp',
  'c',
];

export const PLAYGROUND_LANG_META: Record<PlaygroundLang, { label: string; short: string; ext: string; executable: boolean }> = {
  typescript: { label: 'TypeScript', short: 'TYPESCRIPT', ext: 'ts', executable: true },
  javascript: { label: 'JavaScript', short: 'JAVASCRIPT', ext: 'js', executable: true },
  python: { label: 'Python', short: 'PYTHON', ext: 'py', executable: false },
  java: { label: 'Java', short: 'JAVA', ext: 'java', executable: false },
  cpp: { label: 'C++', short: 'C++', ext: 'cpp', executable: false },
  c: { label: 'C', short: 'C', ext: 'c', executable: false },
};

export interface PlaygroundTestCase {
  label: string;
  args: unknown[];
  expected: unknown;
  hidden?: boolean;
}

export interface TestCaseResult {
  label: string;
  passed: boolean;
  args: unknown[];
  expected: unknown;
  actual: unknown;
  error?: string;
  durationMs: number;
  hidden?: boolean;
}

export interface PlaygroundRunResult {
  executable: boolean;
  message?: string;
  compileError?: string;
  results: TestCaseResult[];
  passedCount: number;
  totalCount: number;
  logs: string[];
}

export interface SandboxRunResult {
  logs: string[];
  error?: string;
  durationMs: number;
}

function findMatchingDelim(src: string, start: number, open: string, close: string): number {
  let depth = 0;
  for (let i = start; i < src.length; i++) {
    const ch = src[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch;
      i++;
      while (i < src.length) {
        if (src[i] === '\\') { i += 2; continue; }
        if (src[i] === quote) break;
        i++;
      }
      continue;
    }
    if (ch === open) depth++;
    else if (ch === close) {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function stripParamAnnotations(paramList: string): string {
  const parts: string[] = [];
  let cur = '';
  let angle = 0;
  let paren = 0;
  let bracket = 0;
  let brace = 0;
  for (let i = 0; i < paramList.length; i++) {
    const ch = paramList[i];
    if (ch === '<') angle++;
    else if (ch === '>' && angle > 0) angle--;
    else if (ch === '(') paren++;
    else if (ch === ')') paren--;
    else if (ch === '[') bracket++;
    else if (ch === ']') bracket--;
    else if (ch === '{') brace++;
    else if (ch === '}') brace--;
    if (ch === ',' && angle === 0 && paren === 0 && bracket === 0 && brace === 0) {
      parts.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) parts.push(cur);

  return parts
    .map((raw) => {
      const trimmed = raw.trim();
      if (!trimmed) return '';
      // Split default value at top level "=" (not "=>")
      let eqIdx = -1;
      let a = 0, p = 0, br = 0, bc = 0;
      for (let i = 0; i < trimmed.length; i++) {
        const ch = trimmed[i];
        if (ch === '<') a++;
        else if (ch === '>' && a > 0) a--;
        else if (ch === '(') p++;
        else if (ch === ')') p--;
        else if (ch === '[') br++;
        else if (ch === ']') br--;
        else if (ch === '{') bc++;
        else if (ch === '}') bc--;
        else if (ch === '=' && trimmed[i + 1] !== '>' && trimmed[i - 1] !== '!' && trimmed[i - 1] !== '=' && a === 0 && p === 0 && br === 0 && bc === 0) {
          eqIdx = i;
          break;
        }
      }
      const left = eqIdx >= 0 ? trimmed.slice(0, eqIdx).trim() : trimmed;
      const right = eqIdx >= 0 ? trimmed.slice(eqIdx) : '';

      // Find top-level ":" in param declaration
      let colIdx = -1;
      a = 0; p = 0; br = 0; bc = 0;
      for (let i = 0; i < left.length; i++) {
        const ch = left[i];
        if (ch === '<') a++;
        else if (ch === '>' && a > 0) a--;
        else if (ch === '(') p++;
        else if (ch === ')') p--;
        else if (ch === '[') br++;
        else if (ch === ']') br--;
        else if (ch === '{') bc++;
        else if (ch === '}') bc--;
        else if (ch === ':' && a === 0 && p === 0 && br === 0 && bc === 0) {
          colIdx = i;
          break;
        }
      }
      let name = colIdx >= 0 ? left.slice(0, colIdx).trim() : left;
      if (name.endsWith('?')) name = name.slice(0, -1).trim();
      return name + (right ? ' ' + right : '');
    })
    .join(', ');
}

function stripVariableAnnotations(src: string): string {
  // Walk lines/statements handling `const|let|var a: T1 = ..., b: T2 = ...;`
  const declRe = /\b(const|let|var)\s+/g;
  let out = '';
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = declRe.exec(src)) !== null) {
    out += src.slice(last, m.index + m[0].length);
    let i = m.index + m[0].length;
    let expectingIdent = true;
    while (i < src.length) {
      while (i < src.length && (src[i] === ' ' || src[i] === '\t')) { out += src[i++]; }
      if (expectingIdent && /[A-Za-z_$]/.test(src[i] ?? '')) {
        while (i < src.length && /[\w$]/.test(src[i])) out += src[i++];
        let k = i;
        while (k < src.length && (src[k] === ' ' || src[k] === '\t')) k++;
        if (src[k] === ':') {
          // Skip TS type annotation respecting balanced {}, <>, (), [] until top-level = , ; or newline
          let j = k + 1;
          let a = 0, p = 0, br = 0, bc = 0;
          while (j < src.length) {
            const ch = src[j];
            if (ch === '<') a++;
            else if (ch === '>' && a > 0) a--;
            else if (ch === '(') p++;
            else if (ch === ')') p--;
            else if (ch === '[') br++;
            else if (ch === ']') br--;
            else if (ch === '{') bc++;
            else if (ch === '}') { if (bc > 0) bc--; else break; }
            else if ((ch === '=' || ch === ';' || ch === ',' || ch === '\n') && a === 0 && p === 0 && br === 0 && bc === 0) break;
            j++;
          }
          i = j;
        }
        expectingIdent = false;
      }
      // Advance through initializer until top-level `,` or `;` or end of line (if no opener open)
      let a = 0, p = 0, br = 0, bc = 0;
      let ended = false;
      while (i < src.length) {
        const ch = src[i];
        if (ch === '<') a++;
        else if (ch === '>' && a > 0) a--;
        else if (ch === '(') p++;
        else if (ch === ')') { if (p > 0) p--; else { out += src[i++]; ended = true; break; } }
        else if (ch === '[') br++;
        else if (ch === ']') br--;
        else if (ch === '{') bc++;
        else if (ch === '}') { if (bc > 0) bc--; else { ended = true; break; } }
        else if (ch === ';' && a === 0 && p === 0 && br === 0 && bc === 0) { out += src[i++]; ended = true; break; }
        else if (ch === ',' && a === 0 && p === 0 && br === 0 && bc === 0) { out += src[i++]; expectingIdent = true; break; }
        else if (ch === '\n' && a === 0 && p === 0 && br === 0 && bc === 0) { out += src[i++]; ended = true; break; }
        out += src[i++];
      }
      if (ended || i >= src.length) break;
    }
    last = i;
    declRe.lastIndex = i;
  }
  out += src.slice(last);
  return out;
}

function stripFunctionSignatures(src: string): string {
  // Handle: function name<T>(params): ReturnType {
  // and:    const fn = (params): ReturnType =>
  let out = src;

  // Strip `export ` prefix if present
  out = out.replace(/^\s*export\s+(?=(?:function|const|let|var|interface|type|class)\b)/gm, '');

  // Pass 1: named functions
  const fnRe = /\bfunction\s+([A-Za-z_$][\w$]*)\s*(<[^>{};]+>)?\s*\(/g;
  let result = '';
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  while ((match = fnRe.exec(out)) !== null) {
    const openParen = match.index + match[0].length - 1;
    const closeParen = findMatchingDelim(out, openParen, '(', ')');
    if (closeParen === -1) continue;
    result += out.slice(lastIdx, match.index);
    const params = stripParamAnnotations(out.slice(openParen + 1, closeParen));
    // Find opening `{` after optional `: ReturnType`
    let after = closeParen + 1;
    while (after < out.length && /\s/.test(out[after])) after++;
    let bodyStart = after;
    if (out[after] === ':') {
      let i = after + 1;
      let a = 0, p = 0, br = 0, bc = 0;
      while (i < out.length) {
        const ch = out[i];
        if (ch === '<') a++;
        else if (ch === '>' && out[i - 1] !== '=' && a > 0) a--;
        else if (ch === '(') p++;
        else if (ch === ')') p--;
        else if (ch === '[') br++;
        else if (ch === ']') br--;
        else if (ch === '{') {
          if (a === 0 && p === 0 && br === 0 && bc === 0) break;
          bc++;
        } else if (ch === '}') {
          if (bc > 0) bc--;
        }
        i++;
      }
      bodyStart = i;
    }
    result += `function ${match[1]}(${params}) `;
    lastIdx = bodyStart;
    fnRe.lastIndex = bodyStart;
  }
  result += out.slice(lastIdx);

  // Pass 2: arrow functions with typed params and/or return type: (a: number, b: string): boolean =>
  let arrowOut = '';
  let i = 0;
  while (i < result.length) {
    const ch = result[i];
    if (ch === "'" || ch === '"' || ch === '`') {
      const q = ch;
      arrowOut += q;
      i++;
      while (i < result.length) {
        if (result[i] === '\\' && i + 1 < result.length) {
          arrowOut += result[i] + result[i + 1];
          i += 2;
          continue;
        }
        arrowOut += result[i];
        if (result[i] === q) { i++; break; }
        i++;
      }
      continue;
    }
    if (ch === '(') {
      const close = findMatchingDelim(result, i, '(', ')');
      if (close !== -1) {
        let k = close + 1;
        while (k < result.length && (result[k] === ' ' || result[k] === '\t')) k++;
        let arrowPos = -1;
        if (result.slice(k, k + 2) === '=>') {
          arrowPos = k;
        } else if (result[k] === ':') {
          let j = k + 1;
          let a = 0, p = 0, br = 0, bc = 0;
          while (j < result.length && result[j] !== '\n') {
            const c2 = result[j];
            if (c2 === '=' && result[j + 1] === '>' && a === 0 && p === 0 && br === 0 && bc === 0) {
              arrowPos = j;
              break;
            }
            if (c2 === '<') a++;
            else if (c2 === '>' && a > 0) a--;
            else if (c2 === '(') p++;
            else if (c2 === ')') p--;
            else if (c2 === '[') br++;
            else if (c2 === ']') br--;
            else if (c2 === '{') bc++;
            else if (c2 === '}') bc--;
            j++;
          }
        }
        if (arrowPos !== -1) {
          const inner = result.slice(i + 1, close);
          if (inner.includes(':') || result[k] === ':') {
            arrowOut += `(${stripParamAnnotations(inner)}) =>`;
            i = arrowPos + 2;
            continue;
          }
        }
      }
    }
    arrowOut += ch;
    i++;
  }

  return arrowOut;
}

/**
 * Lightweight, comment- and string-safe TypeScript -> JavaScript stripper
 * supporting interfaces, type aliases, typed params/returns, typed variables,
 * generic constructors/calls, `as` assertions, and non-null `!`.
 */
export function transpileTypeScriptLite(code: string): string {
  // Mask string literals and comments so type stripping never corrupts them
  const masks: string[] = [];
  const mask = (text: string) => {
    const token = `\u0000M${masks.length}\u0000`;
    masks.push(text);
    return token;
  };

  let src = '';
  let i = 0;
  while (i < code.length) {
    const ch = code[i];
    const next = code[i + 1];
    if (ch === '/' && next === '/') {
      const end = code.indexOf('\n', i);
      const slice = end === -1 ? code.slice(i) : code.slice(i, end);
      src += mask(slice);
      i = end === -1 ? code.length : end;
      continue;
    }
    if (ch === '/' && next === '*') {
      const end = code.indexOf('*/', i + 2);
      const slice = end === -1 ? code.slice(i) : code.slice(i, end + 2);
      src += mask(slice);
      i = end === -1 ? code.length : end + 2;
      continue;
    }
    if (ch === "'" || ch === '"' || ch === '`') {
      const quote = ch;
      let j = i + 1;
      while (j < code.length) {
        if (code[j] === '\\') { j += 2; continue; }
        if (code[j] === quote) { j++; break; }
        j++;
      }
      src += mask(code.slice(i, j));
      i = j;
      continue;
    }
    src += ch;
    i++;
  }

  // Remove `interface Foo { ... }` blocks
  while (true) {
    const m = /\binterface\s+[A-Za-z_$][\w$]*(?:<[^>{}]*>)?(?:\s+extends\s+[^{}]+)?\s*\{/.exec(src);
    if (!m) break;
    const braceStart = m.index + m[0].length - 1;
    const braceEnd = findMatchingDelim(src, braceStart, '{', '}');
    if (braceEnd === -1) break;
    src = src.slice(0, m.index) + src.slice(braceEnd + 1);
  }

  // Remove `type Foo = ...;` declarations
  src = src.replace(/^\s*type\s+[A-Za-z_$][\w$]*(?:<[^=]+>)?\s*=[^;]*;/gm, '');

  // Strip function and arrow signatures
  src = stripFunctionSignatures(src);

  // Strip variable type annotations (including inline `{ ... }` types and comma-separated decls)
  src = stripVariableAnnotations(src);

  // Strip generic constructor / helper calls: new Map<number, number>(, new Set<string>(, Array<number>(
  src = src.replace(/\b(new\s+(?:Map|Set|WeakMap|WeakSet|Array)|Array)\s*<[^()=;]+>(?=\s*\()/g, '$1');

  // Strip `as Type` assertions (e.g., `as number[]`, `as Record<string, any>`, `as const`)
  src = src.replace(/\s+\bas\s+(?:const|[A-Za-z_$][\w$<>,\s[\]|&?.]*?)(?=\s*[,);\n\]]|$)/g, '');

  // Strip non-null assertions `x!` (never touch `!=` or `!==`)
  src = src.replace(/([A-Za-z_$)\]])!(?![=])/g, '$1');

  // Restore masked strings and comments
  src = src.replace(/\u0000M(\d+)\u0000/g, (_, idx) => masks[Number(idx)] ?? '');
  return src;
}

function canonicalSortKey(val: unknown): string {
  return JSON.stringify(val);
}

export function deepEqual(a: unknown, b: unknown, unordered = false): boolean {
  if (Object.is(a, b)) return true;
  if (typeof a === 'number' && typeof b === 'number') {
    if (Number.isNaN(a) && Number.isNaN(b)) return true;
    return Math.abs(a - b) < 1e-6;
  }
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    if (unordered) {
      const sa = a.map(canonicalSortKey).sort();
      const sb = b.map(canonicalSortKey).sort();
      return sa.every((v, idx) => v === sb[idx]);
    }
    return a.every((item, idx) => deepEqual(item, b[idx], false));
  }
  const ka = Object.keys(a as Record<string, unknown>);
  const kb = Object.keys(b as Record<string, unknown>);
  if (ka.length !== kb.length) return false;
  return ka.every((k) =>
    deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], false)
  );
}

function formatLogArg(arg: unknown): string {
  if (typeof arg === 'string') return arg;
  try {
    return JSON.stringify(arg);
  } catch {
    return String(arg);
  }
}

export function runPlaygroundTests(
  code: string,
  lang: PlaygroundLang,
  functionName: string,
  testCases: PlaygroundTestCase[],
  unorderedOutput = false
): PlaygroundRunResult {
  if (lang !== 'typescript' && lang !== 'javascript') {
    return {
      executable: false,
      message:
        'Live test execution runs TypeScript & JavaScript natively in your browser. Switch to TypeScript or JavaScript to run tests live, or explore the 5-language Visualizer Studio & Reference Solutions.',
      results: [],
      passedCount: 0,
      totalCount: testCases.length,
      logs: [],
    };
  }

  const logs: string[] = [];
  const fakeConsole = {
    log: (...args: unknown[]) => logs.push(args.map(formatLogArg).join(' ')),
    warn: (...args: unknown[]) => logs.push('[warn] ' + args.map(formatLogArg).join(' ')),
    error: (...args: unknown[]) => logs.push('[error] ' + args.map(formatLogArg).join(' ')),
    info: (...args: unknown[]) => logs.push(args.map(formatLogArg).join(' ')),
  };

  let jsCode = code;
  if (lang === 'typescript') {
    try {
      jsCode = transpileTypeScriptLite(code);
    } catch (err) {
      return {
        executable: true,
        compileError: `TypeScript strip error: ${err instanceof Error ? err.message : String(err)}`,
        results: [],
        passedCount: 0,
        totalCount: testCases.length,
        logs,
      };
    }
  }

  let userFn: ((...args: unknown[]) => unknown) | null = null;
  try {
    const factory = new Function(
      'console',
      `"use strict";\n${jsCode}\nreturn typeof ${functionName} === "function" ? ${functionName} : null;`
    ) as (c: typeof fakeConsole) => ((...args: unknown[]) => unknown) | null;
    userFn = factory(fakeConsole);
  } catch (err) {
    return {
      executable: true,
      compileError: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      results: [],
      passedCount: 0,
      totalCount: testCases.length,
      logs,
    };
  }

  if (!userFn) {
    return {
      executable: true,
      compileError: `Function "${functionName}" was not found. Make sure you keep the signature: function ${functionName}(...)`,
      results: [],
      passedCount: 0,
      totalCount: testCases.length,
      logs,
    };
  }

  const results: TestCaseResult[] = testCases.map((tc) => {
    const clonedArgs = JSON.parse(JSON.stringify(tc.args)) as unknown[];
    const start = performance.now();
    try {
      const actual = userFn!(...clonedArgs);
      const durationMs = Math.max(0.01, Math.round((performance.now() - start) * 100) / 100);
      const passed = deepEqual(actual, tc.expected, unorderedOutput);
      return {
        label: tc.label,
        passed,
        args: tc.args,
        expected: tc.expected,
        actual,
        durationMs,
        hidden: tc.hidden,
      };
    } catch (err) {
      const durationMs = Math.max(0.01, Math.round((performance.now() - start) * 100) / 100);
      return {
        label: tc.label,
        passed: false,
        args: tc.args,
        expected: tc.expected,
        actual: undefined,
        error: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
        durationMs,
        hidden: tc.hidden,
      };
    }
  });

  const passedCount = results.filter((r) => r.passed).length;
  return {
    executable: true,
    results,
    passedCount,
    totalCount: testCases.length,
    logs,
  };
}

export function runSandboxSnippet(
  code: string,
  lang: 'typescript' | 'javascript'
): SandboxRunResult {
  const logs: string[] = [];
  const fakeConsole = {
    log: (...args: unknown[]) => logs.push(args.map(formatLogArg).join(' ')),
    warn: (...args: unknown[]) => logs.push('[warn] ' + args.map(formatLogArg).join(' ')),
    error: (...args: unknown[]) => logs.push('[error] ' + args.map(formatLogArg).join(' ')),
    info: (...args: unknown[]) => logs.push(args.map(formatLogArg).join(' ')),
  };
  const start = performance.now();
  try {
    const jsCode = lang === 'typescript' ? transpileTypeScriptLite(code) : code;
    const fn = new Function('console', `"use strict";\n${jsCode}`) as (c: typeof fakeConsole) => unknown;
    const ret = fn(fakeConsole);
    if (ret !== undefined) logs.push(`→ ${formatLogArg(ret)}`);
    return { logs, durationMs: Math.round((performance.now() - start) * 100) / 100 };
  } catch (err) {
    return {
      logs,
      error: err instanceof Error ? `${err.name}: ${err.message}` : String(err),
      durationMs: Math.round((performance.now() - start) * 100) / 100,
    };
  }
}
