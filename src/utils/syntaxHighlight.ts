import { LanguageKey } from '../types/trace';

export type SyntaxLang = LanguageKey | 'cpp';

export type TokenType = 'keyword' | 'type' | 'number' | 'string' | 'comment' | 'func' | 'plain';

export interface CodeToken {
  text: string;
  type: TokenType;
}

const KEYWORDS: Record<SyntaxLang, Set<string>> = {
  python: new Set([
    'def', 'return', 'for', 'while', 'in', 'if', 'elif', 'else', 'and', 'or', 'not',
    'True', 'False', 'None', 'class', 'break', 'continue', 'import', 'from', 'as', 'pass',
  ]),
  rust: new Set([
    'fn', 'let', 'mut', 'for', 'while', 'in', 'if', 'else', 'return', 'match', 'true',
    'false', 'struct', 'impl', 'pub', 'use', 'Some', 'None', 'Ok', 'Err', 'break',
    'continue', 'as', 'ref', 'const', 'loop', 'where',
  ]),
  c: new Set([
    'if', 'else', 'for', 'while', 'return', 'break', 'continue', 'struct', 'typedef',
    'const', 'NULL', 'true', 'false', 'sizeof', 'switch', 'case', 'default', 'do',
    'static', 'enum', 'union', 'extern', 'inline',
  ]),
  csharp: new Set([
    'public', 'private', 'static', 'class', 'struct', 'return', 'if', 'else', 'for',
    'foreach', 'while', 'in', 'new', 'var', 'null', 'true', 'false', 'break', 'continue',
    'void', 'using', 'namespace', 'ref', 'out',
  ]),
  java: new Set([
    'public', 'private', 'static', 'class', 'return', 'if', 'else', 'for', 'while',
    'new', 'null', 'true', 'false', 'break', 'continue', 'void', 'final', 'import',
    'this', 'extends', 'implements',
  ]),
  cpp: new Set([
    'class', 'struct', 'public', 'private', 'protected', 'virtual', 'override', 'final',
    'template', 'typename', 'namespace', 'using', 'new', 'delete', 'nullptr', 'auto',
    'this', 'const', 'static', 'return', 'if', 'else', 'for', 'while', 'void', 'true',
    'false', 'explicit', 'mutable', 'operator', 'friend', 'enum', 'inline', 'throw',
    'try', 'catch', 'noexcept', 'break', 'continue',
  ]),
};

const TYPES: Record<SyntaxLang, Set<string>> = {
  python: new Set(['int', 'str', 'float', 'bool', 'list', 'dict', 'set', 'tuple', 'deque', 'heapq']),
  rust: new Set([
    'i32', 'i64', 'usize', 'isize', 'u32', 'u64', 'bool', 'char', 'String', 'Vec',
    'VecDeque', 'HashSet', 'HashMap', 'BinaryHeap', 'Reverse', 'Option', 'Box', 'Node',
  ]),
  c: new Set([
    'int', 'char', 'void', 'bool', 'size_t', 'long', 'double', 'float', 'Node', 'Edge',
    'uint8_t', 'int32_t', 'FILE',
  ]),
  csharp: new Set([
    'int', 'string', 'char', 'bool', 'double', 'List', 'Dictionary', 'HashSet', 'Queue',
    'Stack', 'PriorityQueue', 'Node', 'Tuple', 'StringBuilder', 'Math',
  ]),
  java: new Set([
    'int', 'boolean', 'char', 'String', 'Integer', 'List', 'ArrayList', 'Map', 'HashMap',
    'Set', 'HashSet', 'Queue', 'ArrayDeque', 'Stack', 'Deque', 'PriorityQueue', 'Node',
    'Math', 'Arrays', 'Collections',
  ]),
  cpp: new Set([
    'int', 'double', 'float', 'bool', 'char', 'string', 'vector', 'map', 'unordered_map',
    'set', 'unique_ptr', 'shared_ptr', 'weak_ptr', 'optional', 'size_t', 'ostream',
    'cout', 'endl', 'std',
  ]),
};

export function tokenizeLine(line: string, lang: SyntaxLang): CodeToken[] {
  if (line.length === 0) return [{ text: '', type: 'plain' }];

  const tokens: CodeToken[] = [];
  const commentMarker = lang === 'python' ? '#' : '//';
  const keywords = KEYWORDS[lang];
  const types = TYPES[lang];

  let i = 0;
  const n = line.length;

  const pushPlain = (str: string) => {
    if (!str) return;
    const prev = tokens[tokens.length - 1];
    if (prev && prev.type === 'plain') {
      prev.text += str;
    } else {
      tokens.push({ text: str, type: 'plain' });
    }
  };

  while (i < n) {
    // Line comments
    if (line.startsWith(commentMarker, i)) {
      tokens.push({ text: line.slice(i), type: 'comment' });
      break;
    }

    const ch = line[i];

    // Strings (single/double quote)
    if (ch === '"' || ch === "'") {
      // Rust lifetimes like 'a should not be treated as strings
      if (lang === 'rust' && ch === "'" && i + 2 < n && /[a-zA-Z_]/.test(line[i + 1]) && line[i + 2] !== "'") {
        pushPlain(ch);
        i++;
        continue;
      }
      const quote = ch;
      let j = i + 1;
      while (j < n) {
        if (line[j] === '\\' && j + 1 < n) {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j++;
          break;
        }
        j++;
      }
      tokens.push({ text: line.slice(i, j), type: 'string' });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch) && (i === 0 || !/[a-zA-Z0-9_]/.test(line[i - 1]))) {
      let j = i + 1;
      while (j < n && /[0-9._]/.test(line[j])) j++;
      tokens.push({ text: line.slice(i, j), type: 'number' });
      i = j;
      continue;
    }

    // Identifiers / keywords / types / function calls
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i + 1;
      while (j < n && /[a-zA-Z0-9_]/.test(line[j])) j++;
      const word = line.slice(i, j);
      if (keywords.has(word)) {
        tokens.push({ text: word, type: 'keyword' });
      } else if (types.has(word)) {
        tokens.push({ text: word, type: 'type' });
      } else if (line[j] === '(' || (lang === 'rust' && line[j] === '!')) {
        tokens.push({ text: word, type: 'func' });
      } else {
        pushPlain(word);
      }
      i = j;
      continue;
    }

    pushPlain(ch);
    i++;
  }

  return tokens;
}

export const TOKEN_COLOR_CLASSES: Record<TokenType, string> = {
  keyword: 'text-[#8b3fd9] font-semibold',
  type: 'text-[#0b7fb3]',
  number: 'text-[#0f8a5f]',
  string: 'text-[#c2410c]',
  comment: 'text-[#8f8aa3] italic',
  func: 'text-[#2251c7] font-semibold',
  plain: 'text-[#1f1d2b]',
};
