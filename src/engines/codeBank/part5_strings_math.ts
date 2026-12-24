import { AlgorithmCodeMap } from '../../types/trace';

const c = (python: string, rust: string, cc: string, csharp: string, java: string): AlgorithmCodeMap => ({
  python,
  rust,
  c: cc,
  csharp,
  java,
});

export const CODE_BANK_PART5: Record<string, AlgorithmCodeMap> = {
  'naive-string-matching': c(
`def naive_search(text, pat):
    n, m = len(text), len(pat)
    hits = []
    for i in range(n - m + 1):
        j = 0
        while j < m and text[i + j] == pat[j]:
            j += 1
        if j == m:
            hits.append(i)
    return hits`,
`fn naive_search(text: &str, pat: &str) -> Vec<usize> {
    let (tb, pb) = (text.as_bytes(), pat.as_bytes());
    let mut hits = Vec::new();
    if pb.len() > tb.len() { return hits; }
    for i in 0..=(tb.len() - pb.len()) {
        if &tb[i..i + pb.len()] == pb {
            hits.push(i);
        }
    }
    hits
}`,
`int naive_search(const char* text, const char* pat, int* hits) {
    int n = (int)strlen(text), m = (int)strlen(pat), cnt = 0;
    for (int i = 0; i <= n - m; i++) {
        int j = 0;
        while (j < m && text[i + j] == pat[j]) j++;
        if (j == m) hits[cnt++] = i;
    }
    return cnt;
}`,
`static List<int> NaiveSearch(string text, string pat) {
    var hits = new List<int>();
    for (int i = 0; i <= text.Length - pat.Length; i++) {
        int j = 0;
        while (j < pat.Length && text[i + j] == pat[j]) j++;
        if (j == pat.Length) hits.Add(i);
    }
    return hits;
}`,
`static List<Integer> naiveSearch(String text, String pat) {
    List<Integer> hits = new ArrayList<>();
    for (int i = 0; i <= text.length() - pat.length(); i++) {
        int j = 0;
        while (j < pat.length() && text.charAt(i + j) == pat.charAt(j)) j++;
        if (j == pat.length()) hits.add(i);
    }
    return hits;
}`
  ),

  'kmp-search': c(
`def kmp_search(text, pat):
    lps = [0] * len(pat)
    length, i = 0, 1
    while i < len(pat):
        if pat[i] == pat[length]:
            length += 1; lps[i] = length; i += 1
        elif length > 0:
            length = lps[length - 1]
        else:
            i += 1
    i = j = 0
    while i < len(text):
        if text[i] == pat[j]:
            i += 1; j += 1
            if j == len(pat): return i - j
        elif j > 0:
            j = lps[j - 1]
        else:
            i += 1
    return -1`,
`fn kmp_search(text: &str, pat: &str) -> Option<usize> {
    let (tb, pb) = (text.as_bytes(), pat.as_bytes());
    let mut lps = vec![0usize; pb.len()];
    let (mut len, mut i) = (0, 1);
    while i < pb.len() {
        if pb[i] == pb[len] { len += 1; lps[i] = len; i += 1; }
        else if len > 0 { len = lps[len - 1]; }
        else { i += 1; }
    }
    let (mut ti, mut j) = (0, 0);
    while ti < tb.len() {
        if tb[ti] == pb[j] {
            ti += 1; j += 1;
            if j == pb.len() { return Some(ti - j); }
        } else if j > 0 { j = lps[j - 1]; }
        else { ti += 1; }
    }
    None
}`,
`int kmp_search(const char* text, const char* pat) {
    int n = (int)strlen(text), m = (int)strlen(pat);
    int lps[m]; lps[0] = 0;
    for (int i = 1, len = 0; i < m; ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (text[i] == pat[j]) { i++; j++; if (j == m) return i - j; }
        else if (j > 0) j = lps[j - 1];
        else i++;
    }
    return -1;
}`,
`static int KmpSearch(string text, string pat) {
    int[] lps = new int[pat.Length];
    for (int i = 1, len = 0; i < pat.Length; ) {
        if (pat[i] == pat[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else i++;
    }
    for (int i = 0, j = 0; i < text.Length; ) {
        if (text[i] == pat[j]) { i++; j++; if (j == pat.Length) return i - j; }
        else if (j > 0) j = lps[j - 1];
        else i++;
    }
    return -1;
}`,
`static int kmpSearch(String text, String pat) {
    int[] lps = new int[pat.length()];
    for (int i = 1, len = 0; i < pat.length(); ) {
        if (pat.charAt(i) == pat.charAt(len)) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else i++;
    }
    for (int i = 0, j = 0; i < text.length(); ) {
        if (text.charAt(i) == pat.charAt(j)) { i++; j++; if (j == pat.length()) return i - j; }
        else if (j > 0) j = lps[j - 1];
        else i++;
    }
    return -1;
}`
  ),

  'rabin-karp': c(
`def rabin_karp(text, pat, base=256, mod=101):
    n, m = len(text), len(pat)
    h = pow(base, m - 1, mod)
    ph = th = 0
    for i in range(m):
        ph = (ph * base + ord(pat[i])) % mod
        th = (th * base + ord(text[i])) % mod
    for i in range(n - m + 1):
        if ph == th and text[i:i + m] == pat:
            return i
        if i < n - m:
            th = ((th - ord(text[i]) * h) * base + ord(text[i + m])) % mod
    return -1`,
`fn rabin_karp(text: &str, pat: &str) -> Option<usize> {
    let (t, p) = (text.as_bytes(), pat.as_bytes());
    let (n, m, b, q) = (t.len(), p.len(), 256i64, 101i64);
    let (mut h, mut ph, mut th) = (1i64, 0i64, 0i64);
    for _ in 0..(m - 1) { h = (h * b) % q; }
    for i in 0..m { ph = (ph * b + p[i] as i64) % q; th = (th * b + t[i] as i64) % q; }
    for i in 0..=(n - m) {
        if ph == th && &t[i..i + m] == p { return Some(i); }
        if i < n - m {
            th = ((th - t[i] as i64 * h) * b + t[i + m] as i64).rem_euclid(q);
        }
    }
    None
}`,
`int rabin_karp(const char* t, const char* p) {
    int n = (int)strlen(t), m = (int)strlen(p), b = 256, q = 101;
    int h = 1, ph = 0, th = 0;
    for (int i = 0; i < m - 1; i++) h = (h * b) % q;
    for (int i = 0; i < m; i++) { ph = (ph * b + p[i]) % q; th = (th * b + t[i]) % q; }
    for (int i = 0; i <= n - m; i++) {
        if (ph == th && strncmp(t + i, p, m) == 0) return i;
        if (i < n - m) {
            th = ((th - t[i] * h) * b + t[i + m]) % q;
            if (th < 0) th += q;
        }
    }
    return -1;
}`,
`static int RabinKarp(string t, string p) {
    int n = t.Length, m = p.Length, b = 256, q = 101, h = 1, ph = 0, th = 0;
    for (int i = 0; i < m - 1; i++) h = (h * b) % q;
    for (int i = 0; i < m; i++) { ph = (ph * b + p[i]) % q; th = (th * b + t[i]) % q; }
    for (int i = 0; i <= n - m; i++) {
        if (ph == th && t.Substring(i, m) == p) return i;
        if (i < n - m) {
            th = ((th - t[i] * h) * b + t[i + m]) % q;
            if (th < 0) th += q;
        }
    }
    return -1;
}`,
`static int rabinKarp(String t, String p) {
    int n = t.length(), m = p.length(), b = 256, q = 101, h = 1, ph = 0, th = 0;
    for (int i = 0; i < m - 1; i++) h = (h * b) % q;
    for (int i = 0; i < m; i++) { ph = (ph * b + p.charAt(i)) % q; th = (th * b + t.charAt(i)) % q; }
    for (int i = 0; i <= n - m; i++) {
        if (ph == th && t.substring(i, i + m).equals(p)) return i;
        if (i < n - m) {
            th = ((th - t.charAt(i) * h) * b + t.charAt(i + m)) % q;
            if (th < 0) th += q;
        }
    }
    return -1;
}`
  ),

  'z-algorithm': c(
`def build_z(s):
    n = len(s)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i <= r:
            z[i] = min(r - i + 1, z[i - l])
        while i + z[i] < n and s[z[i]] == s[i + z[i]]:
            z[i] += 1
        if i + z[i] - 1 > r:
            l, r = i, i + z[i] - 1
    return z`,
`fn build_z(s: &str) -> Vec<usize> {
    let b = s.as_bytes();
    let n = b.len();
    let (mut z, mut l, mut r) = (vec![0; n], 0, 0);
    for i in 1..n {
        if i <= r { z[i] = (r - i + 1).min(z[i - l]); }
        while i + z[i] < n && b[z[i]] == b[i + z[i]] { z[i] += 1; }
        if i + z[i] > r + 1 { l = i; r = i + z[i] - 1; }
    }
    z
}`,
`void build_z(const char* s, int* z) {
    int n = (int)strlen(s), l = 0, r = 0;
    z[0] = 0;
    for (int i = 1; i < n; i++) {
        z[i] = (i <= r) ? ((r - i + 1 < z[i - l]) ? r - i + 1 : z[i - l]) : 0;
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
    }
}`,
`static int[] BuildZ(string s) {
    int n = s.Length, l = 0, r = 0;
    int[] z = new int[n];
    for (int i = 1; i < n; i++) {
        if (i <= r) z[i] = Math.Min(r - i + 1, z[i - l]);
        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) z[i]++;
        if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
    }
    return z;
}`,
`static int[] buildZ(String s) {
    int n = s.length(), l = 0, r = 0;
    int[] z = new int[n];
    for (int i = 1; i < n; i++) {
        if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
        while (i + z[i] < n && s.charAt(z[i]) == s.charAt(i + z[i])) z[i]++;
        if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
    }
    return z;
}`
  ),

  'boyer-moore-bad-char': c(
`def boyer_moore(text, pat):
    last = {ch: i for i, ch in enumerate(pat)}
    n, m, shift = len(text), len(pat), 0
    while shift <= n - m:
        j = m - 1
        while j >= 0 and pat[j] == text[shift + j]:
            j -= 1
        if j < 0:
            return shift
        bad = last.get(text[shift + j], -1)
        shift += max(1, j - bad)
    return -1`,
`fn boyer_moore(text: &str, pat: &str) -> Option<usize> {
    let (t, p) = (text.as_bytes(), pat.as_bytes());
    let mut last = [-1isize; 256];
    for (i, &b) in p.iter().enumerate() { last[b as usize] = i as isize; }
    let (n, m, mut s) = (t.len(), p.len(), 0usize);
    while s + m <= n {
        let mut j = m as isize - 1;
        while j >= 0 && p[j as usize] == t[s + j as usize] { j -= 1; }
        if j < 0 { return Some(s); }
        let skip = (j - last[t[s + j as usize] as usize]).max(1) as usize;
        s += skip;
    }
    None
}`,
`int boyer_moore(const char* t, const char* p) {
    int last[256]; for (int i = 0; i < 256; i++) last[i] = -1;
    int n = (int)strlen(t), m = (int)strlen(p), s = 0;
    for (int i = 0; i < m; i++) last[(unsigned char)p[i]] = i;
    while (s <= n - m) {
        int j = m - 1;
        while (j >= 0 && p[j] == t[s + j]) j--;
        if (j < 0) return s;
        int skip = j - last[(unsigned char)t[s + j]];
        s += (skip > 1) ? skip : 1;
    }
    return -1;
}`,
`static int BoyerMoore(string t, string p) {
    int[] last = Enumerable.Repeat(-1, 256).ToArray();
    for (int i = 0; i < p.Length; i++) last[p[i]] = i;
    int s = 0;
    while (s <= t.Length - p.Length) {
        int j = p.Length - 1;
        while (j >= 0 && p[j] == t[s + j]) j--;
        if (j < 0) return s;
        s += Math.Max(1, j - last[t[s + j]]);
    }
    return -1;
}`,
`static int boyerMoore(String t, String p) {
    int[] last = new int[256]; Arrays.fill(last, -1);
    for (int i = 0; i < p.length(); i++) last[p.charAt(i)] = i;
    int s = 0;
    while (s <= t.length() - p.length()) {
        int j = p.length() - 1;
        while (j >= 0 && p.charAt(j) == t.charAt(s + j)) j--;
        if (j < 0) return s;
        s += Math.max(1, j - last[t.charAt(s + j)]);
    }
    return -1;
}`
  ),

  'aho-corasick': c(
`from collections import deque

def build_aho(words):
    trie = [{}]
    fail = [0]
    out = [[]]
    for w in words:
        u = 0
        for ch in w:
            if ch not in trie[u]:
                trie[u][ch] = len(trie)
                trie.append({}); fail.append(0); out.append([])
            u = trie[u][ch]
        out[u].append(w)
    q = deque(trie[0].values())
    while q:
        u = q.popleft()
        for ch, v in trie[u].items():
            f = fail[u]
            while f and ch not in trie[f]: f = fail[f]
            fail[v] = trie[f].get(ch, 0)
            out[v] += out[fail[v]]
            q.append(v)
    return trie, fail, out`,
`use std::collections::{HashMap, VecDeque};

struct AhoNode { next: HashMap<u8, usize>, fail: usize, out: Vec<usize> }

fn build_aho(words: &[&str]) -> Vec<AhoNode> {
    let mut nodes = vec![AhoNode { next: HashMap::new(), fail: 0, out: Vec::new() }];
    for (wi, w) in words.iter().enumerate() {
        let mut u = 0;
        for &b in w.as_bytes() {
            let nxt = if let Some(&v) = nodes[u].next.get(&b) { v } else {
                let v = nodes.len();
                nodes.push(AhoNode { next: HashMap::new(), fail: 0, out: Vec::new() });
                nodes[u].next.insert(b, v); v
            };
            u = nxt;
        }
        nodes[u].out.push(wi);
    }
    let mut q: VecDeque<usize> = nodes[0].next.values().copied().collect();
    while let Some(u) = q.pop_front() {
        let edges: Vec<(u8, usize)> = nodes[u].next.iter().map(|(&k, &v)| (k, v)).collect();
        for (ch, v) in edges {
            let mut f = nodes[u].fail;
            while f != 0 && !nodes[f].next.contains_key(&ch) { f = nodes[f].fail; }
            nodes[v].fail = *nodes[f].next.get(&ch).unwrap_or(&0);
            let extra = nodes[nodes[v].fail].out.clone();
            nodes[v].out.extend(extra);
            q.push_back(v);
        }
    }
    nodes
}`,
`typedef struct { int next[26], fail, out_mask; } AhoNode;

void build_aho_fail(AhoNode* t, int n) {
    int q[n], h = 0, tail = 0;
    for (int c = 0; c < 26; c++)
        if (t[0].next[c]) q[tail++] = t[0].next[c];
    while (h < tail) {
        int u = q[h++];
        for (int c = 0; c < 26; c++) {
            int v = t[u].next[c];
            if (!v) continue;
            int f = t[u].fail;
            while (f && !t[f].next[c]) f = t[f].fail;
            t[v].fail = t[f].next[c];
            t[v].out_mask |= t[t[v].fail].out_mask;
            q[tail++] = v;
        }
    }
}`,
`class AhoNode { public int[] Next = new int[26]; public int Fail; public List<string> Out = new(); }

static void BuildFailLinks(List<AhoNode> t) {
    var q = new Queue<int>();
    for (int c = 0; c < 26; c++)
        if (t[0].Next[c] != 0) q.Enqueue(t[0].Next[c]);
    while (q.Count > 0) {
        int u = q.Dequeue();
        for (int c = 0; c < 26; c++) {
            int v = t[u].Next[c];
            if (v == 0) continue;
            int f = t[u].Fail;
            while (f != 0 && t[f].Next[c] == 0) f = t[f].Fail;
            t[v].Fail = t[f].Next[c];
            t[v].Out.AddRange(t[t[v].Fail].Out);
            q.Enqueue(v);
        }
    }
}`,
`class AhoNode { int[] next = new int[26]; int fail; List<String> out = new ArrayList<>(); }

static void buildFailLinks(List<AhoNode> t) {
    Queue<Integer> q = new ArrayDeque<>();
    for (int c = 0; c < 26; c++)
        if (t.get(0).next[c] != 0) q.add(t.get(0).next[c]);
    while (!q.isEmpty()) {
        int u = q.poll();
        for (int c = 0; c < 26; c++) {
            int v = t.get(u).next[c];
            if (v == 0) continue;
            int f = t.get(u).fail;
            while (f != 0 && t.get(f).next[c] == 0) f = t.get(f).fail;
            t.get(v).fail = t.get(f).next[c];
            t.get(v).out.addAll(t.get(t.get(v).fail).out);
            q.add(v);
        }
    }
}`
  ),

  'manachers-algorithm': c(
`def manacher(s):
    t = '#' + '#'.join(s) + '#'
    n = len(t)
    p = [0] * n
    center = right = 0
    for i in range(n):
        if i < right:
            p[i] = min(right - i, p[2 * center - i])
        while i + p[i] + 1 < n and i - p[i] - 1 >= 0 and t[i + p[i] + 1] == t[i - p[i] - 1]:
            p[i] += 1
        if i + p[i] > right:
            center, right = i, i + p[i]
    return max(p)`,
`fn manacher(s: &str) -> usize {
    let mut t = vec![b'#'];
    for &ch in s.as_bytes() { t.push(ch); t.push(b'#'); }
    let (n, mut c, mut r) = (t.len(), 0usize, 0usize);
    let mut p = vec![0usize; n];
    for i in 0..n {
        if i < r { p[i] = (r - i).min(p[2 * c - i]); }
        while i + p[i] + 1 < n && i >= p[i] + 1 && t[i + p[i] + 1] == t[i - p[i] - 1] {
            p[i] += 1;
        }
        if i + p[i] > r { c = i; r = i + p[i]; }
    }
    *p.iter().max().unwrap_or(&0)
}`,
`int manacher(const char* s) {
    int len = (int)strlen(s), n = 2 * len + 1;
    char t[n + 1]; int p[n], c = 0, r = 0, best = 0;
    for (int i = 0; i < n; i++) t[i] = (i % 2 == 0) ? '#' : s[i / 2];
    for (int i = 0; i < n; i++) {
        p[i] = (i < r) ? ((r - i < p[2 * c - i]) ? r - i : p[2 * c - i]) : 0;
        while (i + p[i] + 1 < n && i - p[i] - 1 >= 0 && t[i + p[i] + 1] == t[i - p[i] - 1]) p[i]++;
        if (i + p[i] > r) { c = i; r = i + p[i]; }
        if (p[i] > best) best = p[i];
    }
    return best;
}`,
`static int Manacher(string s) {
    string t = "#" + string.Join("#", s.ToCharArray()) + "#";
    int n = t.Length, c = 0, r = 0, best = 0;
    int[] p = new int[n];
    for (int i = 0; i < n; i++) {
        if (i < r) p[i] = Math.Min(r - i, p[2 * c - i]);
        while (i + p[i] + 1 < n && i - p[i] - 1 >= 0 && t[i + p[i] + 1] == t[i - p[i] - 1]) p[i]++;
        if (i + p[i] > r) { c = i; r = i + p[i]; }
        best = Math.Max(best, p[i]);
    }
    return best;
}`,
`static int manacher(String s) {
    StringBuilder sb = new StringBuilder("#");
    for (char ch : s.toCharArray()) sb.append(ch).append('#');
    int n = sb.length(), c = 0, r = 0, best = 0;
    int[] p = new int[n];
    for (int i = 0; i < n; i++) {
        if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
        while (i + p[i] + 1 < n && i - p[i] - 1 >= 0 && sb.charAt(i + p[i] + 1) == sb.charAt(i - p[i] - 1)) p[i]++;
        if (i + p[i] > r) { c = i; r = i + p[i]; }
        best = Math.max(best, p[i]);
    }
    return best;
}`
  ),

  'suffix-array-lcp': c(
`def build_suffix_and_lcp(s):
    n = len(s)
    sa = sorted(range(n), key=lambda i: s[i:])
    rank = [0] * n
    for i, idx in enumerate(sa):
        rank[idx] = i
    lcp, k = [0] * n, 0
    for i in range(n):
        if rank[i] == 0:
            k = 0; continue
        j = sa[rank[i] - 1]
        while i + k < n and j + k < n and s[i + k] == s[j + k]:
            k += 1
        lcp[rank[i]] = k
        if k > 0: k -= 1
    return sa, lcp`,
`fn build_lcp(s: &[u8], sa: &[usize]) -> Vec<usize> {
    let n = s.len();
    let mut rank = vec![0usize; n];
    for (i, &idx) in sa.iter().enumerate() { rank[idx] = i; }
    let (mut lcp, mut k) = (vec![0usize; n], 0usize);
    for i in 0..n {
        if rank[i] == 0 { k = 0; continue; }
        let j = sa[rank[i] - 1];
        while i + k < n && j + k < n && s[i + k] == s[j + k] { k += 1; }
        lcp[rank[i]] = k;
        k = k.saturating_sub(1);
    }
    lcp
}`,
`void kasai_lcp(const char* s, const int* sa, int n, int* lcp) {
    int rank[n];
    for (int i = 0; i < n; i++) rank[sa[i]] = i;
    int k = 0;
    for (int i = 0; i < n; i++) {
        if (rank[i] == 0) { lcp[0] = 0; k = 0; continue; }
        int j = sa[rank[i] - 1];
        while (i + k < n && j + k < n && s[i + k] == s[j + k]) k++;
        lcp[rank[i]] = k;
        if (k > 0) k--;
    }
}`,
`static int[] KasaiLcp(string s, int[] sa) {
    int n = s.Length, k = 0;
    int[] rank = new int[n], lcp = new int[n];
    for (int i = 0; i < n; i++) rank[sa[i]] = i;
    for (int i = 0; i < n; i++) {
        if (rank[i] == 0) { k = 0; continue; }
        int j = sa[rank[i] - 1];
        while (i + k < n && j + k < n && s[i + k] == s[j + k]) k++;
        lcp[rank[i]] = k;
        if (k > 0) k--;
    }
    return lcp;
}`,
`static int[] kasaiLcp(String s, int[] sa) {
    int n = s.length(), k = 0;
    int[] rank = new int[n], lcp = new int[n];
    for (int i = 0; i < n; i++) rank[sa[i]] = i;
    for (int i = 0; i < n; i++) {
        if (rank[i] == 0) { k = 0; continue; }
        int j = sa[rank[i] - 1];
        while (i + k < n && j + k < n && s.charAt(i + k) == s.charAt(j + k)) k++;
        lcp[rank[i]] = k;
        if (k > 0) k--;
    }
    return lcp;
}`
  ),

  'burrows-wheeler-transform': c(
`def bwt_encode(text):
    s = text + '$'
    n = len(s)
    rotations = sorted(s[i:] + s[:i] for i in range(n))
    return ''.join(row[-1] for row in rotations)`,
`fn bwt_encode(text: &str) -> String {
    let s = format!("{}$", text);
    let n = s.len();
    let mut rots: Vec<String> = (0..n)
        .map(|i| format!("{}{}", &s[i..], &s[..i]))
        .collect();
    rots.sort();
    rots.iter().filter_map(|r| r.chars().last()).collect()
}`,
`void bwt_encode(const char* s, const int* sa, int n, char* out) {
    for (int i = 0; i < n; i++) {
        int prev = (sa[i] - 1 + n) % n;
        out[i] = s[prev];
    }
    out[n] = '\\0';
}`,
`static string BwtEncode(string text) {
    string s = text + "$";
    int n = s.Length;
    var rots = Enumerable.Range(0, n)
        .Select(i => s[i..] + s[..i])
        .OrderBy(r => r, StringComparer.Ordinal);
    return new string(rots.Select(r => r[^1]).ToArray());
}`,
`static String bwtEncode(String text) {
    String s = text + "$";
    int n = s.length();
    List<String> rots = new ArrayList<>();
    for (int i = 0; i < n; i++)
        rots.add(s.substring(i) + s.substring(0, i));
    Collections.sort(rots);
    StringBuilder out = new StringBuilder();
    for (String r : rots) out.append(r.charAt(n - 1));
    return out.toString();
}`
  ),

  'lzw-rle-compression': c(
`def rle_encode(s):
    if not s: return []
    out, count = [], 1
    for i in range(1, len(s)):
        if s[i] == s[i - 1]:
            count += 1
        else:
            out.append((s[i - 1], count))
            count = 1
    out.append((s[-1], count))
    return out`,
`fn rle_encode(s: &str) -> Vec<(char, usize)> {
    let mut out = Vec::new();
    let mut chars = s.chars();
    let Some(mut cur) = chars.next() else { return out; };
    let mut cnt = 1;
    for ch in chars {
        if ch == cur { cnt += 1; }
        else { out.push((cur, cnt)); cur = ch; cnt = 1; }
    }
    out.push((cur, cnt));
    out
}`,
`int rle_encode(const char* s, char* out_ch, int* out_cnt) {
    int n = (int)strlen(s), k = 0;
    for (int i = 0; i < n; ) {
        int j = i;
        while (j < n && s[j] == s[i]) j++;
        out_ch[k] = s[i];
        out_cnt[k++] = j - i;
        i = j;
    }
    return k;
}`,
`static List<(char ch, int count)> RleEncode(string s) {
    var res = new List<(char, int)>();
    for (int i = 0; i < s.Length; ) {
        int j = i;
        while (j < s.Length && s[j] == s[i]) j++;
        res.Add((s[i], j - i));
        i = j;
    }
    return res;
}`,
`static String rleEncode(String s) {
    StringBuilder out = new StringBuilder();
    for (int i = 0; i < s.length(); ) {
        int j = i;
        while (j < s.length() && s.charAt(j) == s.charAt(i)) j++;
        out.append(s.charAt(i)).append(j - i);
        i = j;
    }
    return out.toString();
}`
  ),

  'sieve-of-eratosthenes': c(
`def sieve(n):
    is_prime = [True] * (n + 1)
    is_prime[0] = is_prime[1] = False
    p = 2
    while p * p <= n:
        if is_prime[p]:
            for mult in range(p * p, n + 1, p):
                is_prime[mult] = False
        p += 1
    return [i for i in range(2, n + 1) if is_prime[i]]`,
`fn sieve(n: usize) -> Vec<usize> {
    let mut is_prime = vec![true; n + 1];
    is_prime[0] = false; is_prime[1] = false;
    let mut p = 2;
    while p * p <= n {
        if is_prime[p] {
            for m in (p * p..=n).step_by(p) { is_prime[m] = false; }
        }
        p += 1;
    }
    (2..=n).filter(|&i| is_prime[i]).collect()
}`,
`void sieve(int n, int* is_prime) {
    for (int i = 0; i <= n; i++) is_prime[i] = (i >= 2);
    for (int p = 2; p * p <= n; p++) {
        if (is_prime[p]) {
            for (int m = p * p; m <= n; m += p)
                is_prime[m] = 0;
        }
    }
}`,
`static bool[] Sieve(int n) {
    bool[] isPrime = Enumerable.Repeat(true, n + 1).ToArray();
    isPrime[0] = isPrime[1] = false;
    for (int p = 2; p * p <= n; p++) {
        if (isPrime[p])
            for (int m = p * p; m <= n; m += p) isPrime[m] = false;
    }
    return isPrime;
}`,
`static boolean[] sieve(int n) {
    boolean[] isPrime = new boolean[n + 1];
    Arrays.fill(isPrime, true);
    isPrime[0] = isPrime[1] = false;
    for (int p = 2; p * p <= n; p++) {
        if (isPrime[p])
            for (int m = p * p; m <= n; m += p) isPrime[m] = false;
    }
    return isPrime;
}`
  ),

  'euclidean-gcd': c(
`def gcd(a, b):
    while b != 0:
        a, b = b, a % b
    return a

def ext_gcd(a, b):
    if b == 0:
        return a, 1, 0
    g, x1, y1 = ext_gcd(b, a % b)
    return g, y1, x1 - (a // b) * y1`,
`fn gcd(mut a: i64, mut b: i64) -> i64 {
    while b != 0 {
        let t = a % b;
        a = b;
        b = t;
    }
    a
}
fn ext_gcd(a: i64, b: i64) -> (i64, i64, i64) {
    if b == 0 { return (a, 1, 0); }
    let (g, x1, y1) = ext_gcd(b, a % b);
    (g, y1, x1 - (a / b) * y1)
}`,
`long long gcd(long long a, long long b) {
    while (b != 0) {
        long long t = a % b;
        a = b;
        b = t;
    }
    return a;
}`,
`static long Gcd(long a, long b) {
    while (b != 0) {
        (a, b) = (b, a % b);
    }
    return a;
}`,
`static long gcd(long a, long b) {
    while (b != 0) {
        long t = a % b;
        a = b;
        b = t;
    }
    return a;
}`
  ),

  'modular-exponentiation': c(
`def mod_pow(base, exp, mod):
    res = 1
    base %= mod
    while exp > 0:
        if exp & 1:
            res = (res * base) % mod
        base = (base * base) % mod
        exp >>= 1
    return res`,
`fn mod_pow(mut base: u64, mut exp: u64, modulo: u64) -> u64 {
    let mut res = 1;
    base %= modulo;
    while exp > 0 {
        if exp & 1 == 1 { res = (res * base) % modulo; }
        base = (base * base) % modulo;
        exp >>= 1;
    }
    res
}`,
`long long mod_pow(long long base, long long exp, long long mod) {
    long long res = 1;
    base %= mod;
    while (exp > 0) {
        if (exp & 1LL) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}`,
`static long ModPow(long b, long exp, long mod) {
    long res = 1;
    b %= mod;
    while (exp > 0) {
        if ((exp & 1) == 1) res = (res * b) % mod;
        b = (b * b) % mod;
        exp >>= 1;
    }
    return res;
}`,
`static long modPow(long base, long exp, long mod) {
    long res = 1;
    base %= mod;
    while (exp > 0) {
        if ((exp & 1L) == 1L) res = (res * base) % mod;
        base = (base * base) % mod;
        exp >>= 1;
    }
    return res;
}`
  ),

  'chinese-remainder-theorem': c(
`def crt(remainders, moduli):
    M = 1
    for m in moduli:
        M *= m
    total = 0
    for a, m in zip(remainders, moduli):
        Mi = M // m
        inv = pow(Mi, -1, m)
        total = (total + a * Mi * inv) % M
    return total`,
`fn crt(rems: &[i64], mods: &[i64]) -> i64 {
    let m_all: i64 = mods.iter().product();
    let mut total = 0i64;
    for (&a, &m) in rems.iter().zip(mods.iter()) {
        let mi = m_all / m;
        let inv = mod_inv(mi % m, m);
        total = (total + a * mi * inv).rem_euclid(m_all);
    }
    total
}`,
`long long crt(const long long* r, const long long* m, int k) {
    long long M = 1, total = 0;
    for (int i = 0; i < k; i++) M *= m[i];
    for (int i = 0; i < k; i++) {
        long long Mi = M / m[i];
        long long inv = mod_inv(Mi % m[i], m[i]);
        total = (total + r[i] * Mi % M * inv) % M;
    }
    return total;
}`,
`static long Crt(long[] r, long[] m) {
    long M = m.Aggregate(1L, (acc, x) => acc * x), total = 0;
    for (int i = 0; i < m.Length; i++) {
        long Mi = M / m[i];
        long inv = ModInv(Mi % m[i], m[i]);
        total = (total + r[i] * Mi * inv) % M;
    }
    return total;
}`,
`static long crt(long[] r, long[] m) {
    long M = 1, total = 0;
    for (long x : m) M *= x;
    for (int i = 0; i < m.length; i++) {
        long Mi = M / m[i];
        long inv = modInv(Mi % m[i], m[i]);
        total = (total + r[i] * Mi * inv) % M;
    }
    return total;
}`
  ),

  'miller-rabin-primality': c(
`def is_probably_prime(n, bases=(2, 3, 5, 7)):
    if n < 2: return False
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2; s += 1
    for a in bases:
        if a >= n: continue
        x = pow(a, d, n)
        if x in (1, n - 1): continue
        for _ in range(s - 1):
            x = (x * x) % n
            if x == n - 1: break
        else:
            return False
    return True`,
`fn is_probably_prime(n: u64) -> bool {
    if n < 2 { return false; }
    let (mut d, mut s) = (n - 1, 0);
    while d % 2 == 0 { d /= 2; s += 1; }
    for &a in &[2u64, 3, 5, 7] {
        if a >= n { continue; }
        let mut x = mod_pow(a, d, n);
        if x == 1 || x == n - 1 { continue; }
        let mut witness = true;
        for _ in 0..(s - 1) {
            x = ((x as u128 * x as u128) % n as u128) as u64;
            if x == n - 1 { witness = false; break; }
        }
        if witness { return false; }
    }
    true
}`,
`int miller_rabin(long long n) {
    if (n < 2) return 0;
    long long d = n - 1; int s = 0;
    while ((d & 1) == 0) { d >>= 1; s++; }
    int bases[] = {2, 3, 5, 7};
    for (int k = 0; k < 4; k++) {
        if (bases[k] >= n) continue;
        long long x = mod_pow(bases[k], d, n);
        if (x == 1 || x == n - 1) continue;
        int ok = 0;
        for (int r = 1; r < s; r++) {
            x = (x * x) % n;
            if (x == n - 1) { ok = 1; break; }
        }
        if (!ok) return 0;
    }
    return 1;
}`,
`static bool MillerRabin(long n) {
    if (n < 2) return false;
    long d = n - 1; int s = 0;
    while ((d & 1) == 0) { d >>= 1; s++; }
    foreach (long a in new long[] { 2, 3, 5, 7 }) {
        if (a >= n) continue;
        long x = ModPow(a, d, n);
        if (x == 1 || x == n - 1) continue;
        bool ok = false;
        for (int r = 1; r < s; r++) {
            x = (x * x) % n;
            if (x == n - 1) { ok = true; break; }
        }
        if (!ok) return false;
    }
    return true;
}`,
`static boolean millerRabin(long n) {
    if (n < 2) return false;
    long d = n - 1; int s = 0;
    while ((d & 1) == 0) { d >>= 1; s++; }
    for (long a : new long[]{2, 3, 5, 7}) {
        if (a >= n) continue;
        long x = modPow(a, d, n);
        if (x == 1 || x == n - 1) continue;
        boolean ok = false;
        for (int r = 1; r < s; r++) {
            x = (x * x) % n;
            if (x == n - 1) { ok = true; break; }
        }
        if (!ok) return false;
    }
    return true;
}`
  ),

  'kernighan-gray-code': c(
`def count_bits_kernighan(n):
    count = 0
    while n > 0:
        n &= n - 1
        count += 1
    return count

def to_gray(n):
    return n ^ (n >> 1)`,
`fn count_bits_kernighan(mut n: u32) -> u32 {
    let mut count = 0;
    while n != 0 {
        n &= n - 1;
        count += 1;
    }
    count
}
fn to_gray(n: u32) -> u32 { n ^ (n >> 1) }`,
`int count_bits_kernighan(unsigned int n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}
unsigned int to_gray(unsigned int n) { return n ^ (n >> 1); }`,
`static int CountBitsKernighan(uint n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}
static uint ToGray(uint n) => n ^ (n >> 1);`,
`static int countBitsKernighan(int n) {
    int count = 0;
    while (n != 0) {
        n &= (n - 1);
        count++;
    }
    return count;
}
static int toGray(int n) { return n ^ (n >>> 1); }`
  ),

  'convex-hull': c(
`def cross(o, a, b):
    return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

def convex_hull(pts):
    pts = sorted(set(pts))
    lower, upper = [], []
    for p in pts:
        while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
            lower.pop()
        lower.append(p)
    for p in reversed(pts):
        while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
            upper.pop()
        upper.append(p)
    return lower[:-1] + upper[:-1]`,
`fn cross(o: (i64, i64), a: (i64, i64), b: (i64, i64)) -> i64 {
    (a.0 - o.0) * (b.1 - o.1) - (a.1 - o.1) * (b.0 - o.0)
}
fn convex_hull(mut pts: Vec<(i64, i64)>) -> Vec<(i64, i64)> {
    pts.sort(); pts.dedup();
    let (mut lo, mut hi) = (Vec::new(), Vec::new());
    for &p in &pts {
        while lo.len() >= 2 && cross(lo[lo.len()-2], lo[lo.len()-1], p) <= 0 { lo.pop(); }
        lo.push(p);
    }
    for &p in pts.iter().rev() {
        while hi.len() >= 2 && cross(hi[hi.len()-2], hi[hi.len()-1], p) <= 0 { hi.pop(); }
        hi.push(p);
    }
    lo.pop(); hi.pop(); lo.extend(hi); lo
}`,
`long long cross(Pt o, Pt a, Pt b) {
    return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
}
int convex_hull(Pt* pts, int n, Pt* hull) {
    int k = 0;
    for (int i = 0; i < n; i++) {
        while (k >= 2 && cross(hull[k - 2], hull[k - 1], pts[i]) <= 0) k--;
        hull[k++] = pts[i];
    }
    for (int i = n - 2, t = k + 1; i >= 0; i--) {
        while (k >= t && cross(hull[k - 2], hull[k - 1], pts[i]) <= 0) k--;
        hull[k++] = pts[i];
    }
    return k - 1;
}`,
`static long Cross(Pt o, Pt a, Pt b) => (a.X - o.X) * (b.Y - o.Y) - (a.Y - o.Y) * (b.X - o.X);

static List<Pt> ConvexHull(List<Pt> pts) {
    pts.Sort((a, b) => a.X != b.X ? a.X.CompareTo(b.X) : a.Y.CompareTo(b.Y));
    var hull = new List<Pt>();
    foreach (var p in pts) {
        while (hull.Count >= 2 && Cross(hull[^2], hull[^1], p) <= 0) hull.RemoveAt(hull.Count - 1);
        hull.Add(p);
    }
    int t = hull.Count + 1;
    for (int i = pts.Count - 2; i >= 0; i--) {
        while (hull.Count >= t && Cross(hull[^2], hull[^1], pts[i]) <= 0) hull.RemoveAt(hull.Count - 1);
        hull.Add(pts[i]);
    }
    hull.RemoveAt(hull.Count - 1);
    return hull;
}`,
`static long cross(Pt o, Pt a, Pt b) { return (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x); }

static List<Pt> convexHull(List<Pt> pts) {
    pts.sort(Comparator.comparingLong((Pt p) -> p.x).thenComparingLong(p -> p.y));
    List<Pt> hull = new ArrayList<>();
    for (Pt p : pts) {
        while (hull.size() >= 2 && cross(hull.get(hull.size() - 2), hull.get(hull.size() - 1), p) <= 0)
            hull.remove(hull.size() - 1);
        hull.add(p);
    }
    int t = hull.size() + 1;
    for (int i = pts.size() - 2; i >= 0; i--) {
        while (hull.size() >= t && cross(hull.get(hull.size() - 2), hull.get(hull.size() - 1), pts.get(i)) <= 0)
            hull.remove(hull.size() - 1);
        hull.add(pts.get(i));
    }
    hull.remove(hull.size() - 1);
    return hull;
}`
  ),

  'line-segment-intersection': c(
`def orient(a, b, c):
    v = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
    return 0 if v == 0 else (1 if v > 0 else -1)

def segments_intersect(p1, p2, q1, q2):
    o1 = orient(p1, p2, q1)
    o2 = orient(p1, p2, q2)
    o3 = orient(q1, q2, p1)
    o4 = orient(q1, q2, p2)
    return o1 != o2 and o3 != o4`,
`fn orient(a: (i64, i64), b: (i64, i64), c: (i64, i64)) -> i8 {
    let v = (b.0 - a.0) * (c.1 - a.1) - (b.1 - a.1) * (c.0 - a.0);
    v.signum() as i8
}
fn segments_intersect(p1: (i64, i64), p2: (i64, i64), q1: (i64, i64), q2: (i64, i64)) -> bool {
    let (o1, o2) = (orient(p1, p2, q1), orient(p1, p2, q2));
    let (o3, o4) = (orient(q1, q2, p1), orient(q1, q2, p2));
    o1 != o2 && o3 != o4
}`,
`int orient(Pt a, Pt b, Pt c) {
    long long v = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    return (v == 0) ? 0 : (v > 0 ? 1 : -1);
}
int segments_intersect(Pt p1, Pt p2, Pt q1, Pt q2) {
    int o1 = orient(p1, p2, q1), o2 = orient(p1, p2, q2);
    int o3 = orient(q1, q2, p1), o4 = orient(q1, q2, p2);
    return o1 != o2 && o3 != o4;
}`,
`static int Orient(Pt a, Pt b, Pt c) {
    long v = (b.X - a.X) * (c.Y - a.Y) - (b.Y - a.Y) * (c.X - a.X);
    return v == 0 ? 0 : (v > 0 ? 1 : -1);
}
static bool SegmentsIntersect(Pt p1, Pt p2, Pt q1, Pt q2) =>
    Orient(p1, p2, q1) != Orient(p1, p2, q2) &&
    Orient(q1, q2, p1) != Orient(q1, q2, p2);`,
`static int orient(Pt a, Pt b, Pt c) {
    long v = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    return Long.signum(v);
}
static boolean segmentsIntersect(Pt p1, Pt p2, Pt q1, Pt q2) {
    return orient(p1, p2, q1) != orient(p1, p2, q2)
        && orient(q1, q2, p1) != orient(q1, q2, p2);
}`
  ),
};
