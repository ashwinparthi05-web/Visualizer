import { AlgorithmCodeMap } from '../../types/trace';

const c = (python: string, rust: string, cc: string, csharp: string, java: string): AlgorithmCodeMap => ({
  python,
  rust,
  c: cc,
  csharp,
  java,
});

export const CODE_BANK_PART1: Record<string, AlgorithmCodeMap> = {
  'cycle-sort': c(
`def cycle_sort(arr):
    n = len(arr)
    for start in range(n - 1):
        item = arr[start]
        pos = start
        for i in range(start + 1, n):
            if arr[i] < item:
                pos += 1
        if pos == start:
            continue
        while item == arr[pos]:
            pos += 1
        arr[pos], item = item, arr[pos]
        while pos != start:
            pos = start
            for i in range(start + 1, n):
                if arr[i] < item:
                    pos += 1
            while item == arr[pos]:
                pos += 1
            arr[pos], item = item, arr[pos]
    return arr`,
`fn cycle_sort(arr: &mut [i32]) {
    let n = arr.len();
    for start in 0..n.saturating_sub(1) {
        let mut item = arr[start];
        let mut pos = start;
        for i in (start + 1)..n {
            if arr[i] < item { pos += 1; }
        }
        if pos == start { continue; }
        while item == arr[pos] { pos += 1; }
        std::mem::swap(&mut item, &mut arr[pos]);
        while pos != start {
            pos = start;
            for i in (start + 1)..n {
                if arr[i] < item { pos += 1; }
            }
            while item == arr[pos] { pos += 1; }
            std::mem::swap(&mut item, &mut arr[pos]);
        }
    }
}`,
`void cycle_sort(int arr[], int n) {
    for (int start = 0; start < n - 1; start++) {
        int item = arr[start], pos = start;
        for (int i = start + 1; i < n; i++)
            if (arr[i] < item) pos++;
        if (pos == start) continue;
        while (item == arr[pos]) pos++;
        int tmp = arr[pos]; arr[pos] = item; item = tmp;
        while (pos != start) {
            pos = start;
            for (int i = start + 1; i < n; i++)
                if (arr[i] < item) pos++;
            while (item == arr[pos]) pos++;
            tmp = arr[pos]; arr[pos] = item; item = tmp;
        }
    }
}`,
`static void CycleSort(int[] arr) {
    int n = arr.Length;
    for (int start = 0; start < n - 1; start++) {
        int item = arr[start], pos = start;
        for (int i = start + 1; i < n; i++)
            if (arr[i] < item) pos++;
        if (pos == start) continue;
        while (item == arr[pos]) pos++;
        (arr[pos], item) = (item, arr[pos]);
        while (pos != start) {
            pos = start;
            for (int i = start + 1; i < n; i++)
                if (arr[i] < item) pos++;
            while (item == arr[pos]) pos++;
            (arr[pos], item) = (item, arr[pos]);
        }
    }
}`,
`static void cycleSort(int[] arr) {
    int n = arr.length;
    for (int start = 0; start < n - 1; start++) {
        int item = arr[start], pos = start;
        for (int i = start + 1; i < n; i++)
            if (arr[i] < item) pos++;
        if (pos == start) continue;
        while (item == arr[pos]) pos++;
        int tmp = arr[pos]; arr[pos] = item; item = tmp;
        while (pos != start) {
            pos = start;
            for (int i = start + 1; i < n; i++)
                if (arr[i] < item) pos++;
            while (item == arr[pos]) pos++;
            tmp = arr[pos]; arr[pos] = item; item = tmp;
        }
    }
}`
  ),

  'doubly-linked-list': c(
`class DNode:
    def __init__(self, val):
        self.val = val
        self.prev = None
        self.next = None

def delete_node(head, node):
    if node.prev:
        node.prev.next = node.next
    else:
        head = node.next
    if node.next:
        node.next.prev = node.prev
    return head`,
`struct DNode { val: i32, prev: Option<usize>, next: Option<usize> }

fn delete_node(pool: &mut [DNode], head: Option<usize>, idx: usize) -> Option<usize> {
    let p = pool[idx].prev;
    let n = pool[idx].next;
    let mut new_head = head;
    if let Some(pi) = p { pool[pi].next = n; } else { new_head = n; }
    if let Some(ni) = n { pool[ni].prev = p; }
    pool[idx].prev = None;
    pool[idx].next = None;
    new_head
}`,
`typedef struct DNode { int val; struct DNode *prev, *next; } DNode;

DNode* delete_node(DNode* head, DNode* node) {
    if (node->prev != NULL)
        node->prev->next = node->next;
    else
        head = node->next;
    if (node->next != NULL)
        node->next->prev = node->prev;
    node->prev = NULL;
    node->next = NULL;
    return head;
}`,
`class DNode { public int Val; public DNode? Prev, Next; }

static DNode? DeleteNode(DNode? head, DNode node) {
    if (node.Prev != null) node.Prev.Next = node.Next;
    else head = node.Next;
    if (node.Next != null) node.Next.Prev = node.Prev;
    node.Prev = null;
    node.Next = null;
    return head;
}`,
`class DNode { int val; DNode prev, next; }

static DNode deleteNode(DNode head, DNode node) {
    if (node.prev != null) node.prev.next = node.next;
    else head = node.next;
    if (node.next != null) node.next.prev = node.prev;
    node.prev = null;
    node.next = null;
    return head;
}`
  ),

  'cycle-entry-point': c(
`def detect_cycle_entry(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            entry = head
            while entry is not slow:
                entry = entry.next
                slow = slow.next
            return entry
    return None`,
`fn detect_cycle_entry(next: &[Option<usize>], head: usize) -> Option<usize> {
    let (mut slow, mut fast) = (Some(head), Some(head));
    while let Some(f) = fast {
        fast = next[f].and_then(|mid| next[mid]);
        slow = slow.and_then(|s| next[s]);
        if fast.is_some() && slow == fast {
            let mut entry = head;
            let mut s = slow.unwrap();
            while entry != s {
                entry = next[entry].unwrap();
                s = next[s].unwrap();
            }
            return Some(entry);
        }
    }
    None
}`,
`Node* detect_cycle_entry(Node* head) {
    Node *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            Node* entry = head;
            while (entry != slow) {
                entry = entry->next;
                slow = slow->next;
            }
            return entry;
        }
    }
    return NULL;
}`,
`static Node? DetectCycleEntry(Node? head) {
    Node? slow = head, fast = head;
    while (fast != null && fast.Next != null) {
        slow = slow!.Next;
        fast = fast.Next.Next;
        if (slow == fast) {
            Node entry = head!;
            while (entry != slow) {
                entry = entry.Next!;
                slow = slow!.Next;
            }
            return entry;
        }
    }
    return null;
}`,
`static Node detectCycleEntry(Node head) {
    Node slow = head, fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow == fast) {
            Node entry = head;
            while (entry != slow) {
                entry = entry.next;
                slow = slow.next;
            }
            return entry;
        }
    }
    return null;
}`
  ),

  'middle-of-linked-list': c(
`def middle_node(head):
    slow = head
    fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
`fn middle_node(next: &[Option<usize>], head: Option<usize>) -> Option<usize> {
    let mut slow = head;
    let mut fast = head;
    while let Some(f) = fast {
        if let Some(f1) = next[f] {
            slow = slow.and_then(|s| next[s]);
            fast = next[f1];
        } else { break; }
    }
    slow
}`,
`Node* middle_node(Node* head) {
    Node* slow = head;
    Node* fast = head;
    while (fast != NULL && fast->next != NULL) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
`static Node? MiddleNode(Node? head) {
    Node? slow = head;
    Node? fast = head;
    while (fast != null && fast.Next != null) {
        slow = slow!.Next;
        fast = fast.Next.Next;
    }
    return slow;
}`,
`static Node middleNode(Node head) {
    Node slow = head;
    Node fast = head;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}`
  ),

  'merge-two-sorted-lists': c(
`def merge_two_lists(a, b):
    dummy = tail = Node(0)
    while a and b:
        if a.val <= b.val:
            tail.next = a
            a = a.next
        else:
            tail.next = b
            b = b.next
        tail = tail.next
    tail.next = a if a else b
    return dummy.next`,
`fn merge_two_lists(a: &[i32], b: &[i32]) -> Vec<i32> {
    let mut out = Vec::with_capacity(a.len() + b.len());
    let (mut i, mut j) = (0, 0);
    while i < a.len() && j < b.len() {
        if a[i] <= b[j] {
            out.push(a[i]);
            i += 1;
        } else {
            out.push(b[j]);
            j += 1;
        }
    }
    out.extend_from_slice(&a[i..]);
    out.extend_from_slice(&b[j..]);
    out
}`,
`Node* merge_two_lists(Node* a, Node* b) {
    Node dummy = {0, NULL};
    Node* tail = &dummy;
    while (a != NULL && b != NULL) {
        if (a->val <= b->val) {
            tail->next = a;
            a = a->next;
        } else {
            tail->next = b;
            b = b->next;
        }
        tail = tail->next;
    }
    tail->next = (a != NULL) ? a : b;
    return dummy.next;
}`,
`static Node? MergeTwoLists(Node? a, Node? b) {
    Node dummy = new Node(0);
    Node tail = dummy;
    while (a != null && b != null) {
        if (a.Val <= b.Val) { tail.Next = a; a = a.Next; }
        else { tail.Next = b; b = b.Next; }
        tail = tail.Next;
    }
    tail.Next = a ?? b;
    return dummy.Next;
}`,
`static Node mergeTwoLists(Node a, Node b) {
    Node dummy = new Node(0);
    Node tail = dummy;
    while (a != null && b != null) {
        if (a.val <= b.val) { tail.next = a; a = a.next; }
        else { tail.next = b; b = b.next; }
        tail = tail.next;
    }
    tail.next = (a != null) ? a : b;
    return dummy.next;
}`
  ),

  'k-way-merge-lists': c(
`import heapq

def merge_k_lists(lists):
    heap = []
    for i, lst in enumerate(lists):
        if lst:
            heapq.heappush(heap, (lst[0], i, 0))
    out = []
    while heap:
        val, li, idx = heapq.heappop(heap)
        out.append(val)
        if idx + 1 < len(lists[li]):
            heapq.heappush(heap, (lists[li][idx + 1], li, idx + 1))
    return out`,
`use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn merge_k_lists(lists: &[Vec<i32>]) -> Vec<i32> {
    let mut heap = BinaryHeap::new();
    for (i, lst) in lists.iter().enumerate() {
        if !lst.is_empty() { heap.push(Reverse((lst[0], i, 0))); }
    }
    let mut out = Vec::new();
    while let Some(Reverse((val, li, idx))) = heap.pop() {
        out.push(val);
        if idx + 1 < lists[li].len() {
            heap.push(Reverse((lists[li][idx + 1], li, idx + 1)));
        }
    }
    out
}`,
`int merge_k_lists(int** lists, int* sizes, int k, int* out) {
    int pos[k];
    for (int i = 0; i < k; i++) pos[i] = 0;
    int len = 0;
    while (1) {
        int best = -1;
        for (int i = 0; i < k; i++) {
            if (pos[i] < sizes[i] && (best == -1 || lists[i][pos[i]] < lists[best][pos[best]]))
                best = i;
        }
        if (best == -1) break;
        out[len++] = lists[best][pos[best]++];
    }
    return len;
}`,
`static List<int> MergeKLists(int[][] lists) {
    var pq = new PriorityQueue<(int val, int li, int idx), int>();
    for (int i = 0; i < lists.Length; i++)
        if (lists[i].Length > 0) pq.Enqueue((lists[i][0], i, 0), lists[i][0]);
    var outList = new List<int>();
    while (pq.Count > 0) {
        var cur = pq.Dequeue();
        outList.Add(cur.val);
        if (cur.idx + 1 < lists[cur.li].Length) {
            int nv = lists[cur.li][cur.idx + 1];
            pq.Enqueue((nv, cur.li, cur.idx + 1), nv);
        }
    }
    return outList;
}`,
`static List<Integer> mergeKLists(int[][] lists) {
    PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
    for (int i = 0; i < lists.length; i++)
        if (lists[i].length > 0) pq.add(new int[]{lists[i][0], i, 0});
    List<Integer> out = new ArrayList<>();
    while (!pq.isEmpty()) {
        int[] cur = pq.poll();
        out.add(cur[0]);
        if (cur[2] + 1 < lists[cur[1]].length)
            pq.add(new int[]{lists[cur[1]][cur[2] + 1], cur[1], cur[2] + 1});
    }
    return out;
}`
  ),

  'lru-cache': c(
`from collections import OrderedDict

class LRUCache:
    def __init__(self, cap):
        self.cap = cap
        self.map = OrderedDict()

    def get(self, key):
        if key not in self.map:
            return -1
        self.map.move_to_end(key)
        return self.map[key]

    def put(self, key, val):
        if key in self.map:
            self.map.move_to_end(key)
        self.map[key] = val
        if len(self.map) > self.cap:
            self.map.popitem(last=False)`,
`use std::collections::{HashMap, VecDeque};

struct LRUCache { cap: usize, map: HashMap<i32, i32>, order: VecDeque<i32> }

impl LRUCache {
    fn get(&mut self, key: i32) -> i32 {
        if let Some(&v) = self.map.get(&key) {
            self.order.retain(|&k| k != key);
            self.order.push_back(key);
            return v;
        }
        -1
    }
    fn put(&mut self, key: i32, val: i32) {
        self.order.retain(|&k| k != key);
        self.order.push_back(key);
        self.map.insert(key, val);
        if self.order.len() > self.cap {
            if let Some(old) = self.order.pop_front() { self.map.remove(&old); }
        }
    }
}`,
`typedef struct LNode { int key, val; struct LNode *prev, *next; } LNode;

void move_to_front(LNode* head, LNode* node) {
    node->prev->next = node->next;
    node->next->prev = node->prev;
    node->next = head->next;
    node->prev = head;
    head->next->prev = node;
    head->next = node;
}

int lru_get(LNode* head, LNode** table, int key) {
    LNode* node = table[key];
    if (!node) return -1;
    move_to_front(head, node);
    return node->val;
}`,
`class LRUCache {
    private readonly int cap;
    private readonly Dictionary<int, LinkedListNode<(int k, int v)>> map = new();
    private readonly LinkedList<(int k, int v)> list = new();
    public LRUCache(int capacity) => cap = capacity;
    public int Get(int key) {
        if (!map.TryGetValue(key, out var node)) return -1;
        list.Remove(node); list.AddFirst(node);
        return node.Value.v;
    }
    public void Put(int key, int val) {
        if (map.TryGetValue(key, out var old)) { list.Remove(old); map.Remove(key); }
        var node = list.AddFirst((key, val)); map[key] = node;
        if (list.Count > cap) { map.Remove(list.Last!.Value.k); list.RemoveLast(); }
    }
}`,
`class LRUCache extends LinkedHashMap<Integer, Integer> {
    private final int cap;
    LRUCache(int cap) {
        super(cap, 0.75f, true);
        this.cap = cap;
    }
    public int getVal(int key) {
        return getOrDefault(key, -1);
    }
    public void putVal(int key, int val) {
        put(key, val);
    }
    @Override protected boolean removeEldestEntry(Map.Entry<Integer, Integer> e) {
        return size() > cap;
    }
}`
  ),

  'lfu-cache': c(
`from collections import defaultdict, OrderedDict

class LFUCache:
    def __init__(self, cap):
        self.cap = cap
        self.val = {}
        self.freq = {}
        self.buckets = defaultdict(OrderedDict)
        self.minf = 0

    def _touch(self, key):
        f = self.freq[key]
        del self.buckets[f][key]
        if f == self.minf and not self.buckets[f]:
            self.minf += 1
        self.freq[key] = f + 1
        self.buckets[f + 1][key] = None

    def get(self, key):
        if key not in self.val: return -1
        self._touch(key)
        return self.val[key]`,
`use std::collections::{BTreeMap, HashMap, VecDeque};

struct LFUCache { cap: usize, min_f: usize, val: HashMap<i32, (i32, usize)>, buckets: BTreeMap<usize, VecDeque<i32>> }

impl LFUCache {
    fn touch(&mut self, k: i32) {
        if let Some((v, f)) = self.val.get_mut(&k) {
            if let Some(q) = self.buckets.get_mut(f) { q.retain(|&x| x != k); }
            if *f == self.min_f && self.buckets.get(f).map_or(true, |q| q.is_empty()) { self.min_f += 1; }
            *f += 1;
            self.buckets.entry(*f).or_default().push_back(k);
            let _ = v;
        }
    }
}`,
`typedef struct { int key, val, freq, stamp; } LFUEntry;

int evict_lfu(LFUEntry* items, int n) {
    int victim = 0;
    for (int i = 1; i < n; i++) {
        if (items[i].freq < items[victim].freq ||
           (items[i].freq == items[victim].freq && items[i].stamp < items[victim].stamp)) {
            victim = i;
        }
    }
    return victim;
}`,
`class LFUCache {
    private readonly int cap;
    private int minF = 0;
    private readonly Dictionary<int, (int v, int f)> map = new();
    private readonly Dictionary<int, LinkedList<int>> buckets = new();
    public LFUCache(int c) => cap = c;
    private void Touch(int k) {
        var (v, f) = map[k];
        buckets[f].Remove(k);
        if (f == minF && buckets[f].Count == 0) minF++;
        map[k] = (v, f + 1);
        if (!buckets.ContainsKey(f + 1)) buckets[f + 1] = new();
        buckets[f + 1].AddLast(k);
    }
}`,
`class LFUCache {
    int cap, minF = 0;
    Map<Integer, Integer> vals = new HashMap<>(), freq = new HashMap<>();
    Map<Integer, LinkedHashSet<Integer>> buckets = new HashMap<>();
    LFUCache(int cap) { this.cap = cap; }
    void touch(int key) {
        int f = freq.get(key);
        buckets.get(f).remove(key);
        if (f == minF && buckets.get(f).isEmpty()) minF++;
        freq.put(key, f + 1);
        buckets.computeIfAbsent(f + 1, k -> new LinkedHashSet<>()).add(key);
    }
}`
  ),

  'double-ended-queue': c(
`class Deque:
    def __init__(self, cap):
        self.buf = [0] * cap
        self.head = 0
        self.size = 0
        self.cap = cap

    def push_front(self, x):
        self.head = (self.head - 1) % self.cap
        self.buf[self.head] = x
        self.size += 1

    def push_back(self, x):
        tail = (self.head + self.size) % self.cap
        self.buf[tail] = x
        self.size += 1`,
`struct Deque { buf: Vec<i32>, head: usize, len: usize }

impl Deque {
    fn push_front(&mut self, x: i32) {
        let cap = self.buf.len();
        self.head = (self.head + cap - 1) % cap;
        self.buf[self.head] = x;
        self.len += 1;
    }
    fn push_back(&mut self, x: i32) {
        let cap = self.buf.len();
        let tail = (self.head + self.len) % cap;
        self.buf[tail] = x;
        self.len += 1;
    }
}`,
`typedef struct { int *buf, head, size, cap; } Deque;

void push_front(Deque* d, int x) {
    d->head = (d->head - 1 + d->cap) % d->cap;
    d->buf[d->head] = x;
    d->size++;
}

void push_back(Deque* d, int x) {
    int tail = (d->head + d->size) % d->cap;
    d->buf[tail] = x;
    d->size++;
}`,
`class RingDeque {
    private readonly int[] buf;
    private int head = 0, size = 0;
    public RingDeque(int cap) => buf = new int[cap];
    public void PushFront(int x) {
        head = (head - 1 + buf.Length) % buf.Length;
        buf[head] = x;
        size++;
    }
    public void PushBack(int x) {
        int tail = (head + size) % buf.Length;
        buf[tail] = x;
        size++;
    }
}`,
`class RingDeque {
    private final int[] buf;
    private int head = 0, size = 0;
    RingDeque(int cap) { buf = new int[cap]; }
    void pushFront(int x) {
        head = (head - 1 + buf.length) % buf.length;
        buf[head] = x;
        size++;
    }
    void pushBack(int x) {
        int tail = (head + size) % buf.length;
        buf[tail] = x;
        size++;
    }
}`
  ),

  'min-max-stack': c(
`class MinStack:
    def __init__(self):
        self.st = []
        self.mins = []

    def push(self, x):
        self.st.append(x)
        cur = x if not self.mins else min(x, self.mins[-1])
        self.mins.append(cur)

    def pop(self):
        self.mins.pop()
        return self.st.pop()

    def get_min(self):
        return self.mins[-1]`,
`struct MinStack { st: Vec<i32>, mins: Vec<i32> }

impl MinStack {
    fn push(&mut self, x: i32) {
        self.st.push(x);
        let cur = self.mins.last().map_or(x, |&m| m.min(x));
        self.mins.push(cur);
    }
    fn pop(&mut self) -> Option<i32> {
        self.mins.pop();
        self.st.pop()
    }
    fn get_min(&self) -> Option<i32> {
        self.mins.last().copied()
    }
}`,
`typedef struct { int st[1024], mins[1024], top; } MinStack;

void ms_push(MinStack* s, int x) {
    int m = (s->top == 0 || x < s->mins[s->top - 1]) ? x : s->mins[s->top - 1];
    s->st[s->top] = x;
    s->mins[s->top] = m;
    s->top++;
}

int ms_pop(MinStack* s) {
    return s->st[--s->top];
}

int ms_min(const MinStack* s) {
    return s->mins[s->top - 1];
}`,
`class MinStack {
    private readonly Stack<int> st = new(), mins = new();
    public void Push(int x) {
        st.Push(x);
        mins.Push(mins.Count == 0 ? x : Math.Min(x, mins.Peek()));
    }
    public int Pop() {
        mins.Pop();
        return st.Pop();
    }
    public int GetMin() => mins.Peek();
}`,
`class MinStack {
    private final Deque<Integer> st = new ArrayDeque<>(), mins = new ArrayDeque<>();
    void push(int x) {
        st.push(x);
        mins.push(mins.isEmpty() ? x : Math.min(x, mins.peek()));
    }
    int pop() {
        mins.pop();
        return st.pop();
    }
    int getMin() {
        return mins.peek();
    }
}`
  ),

  'monotonic-increasing-stack': c(
`def monotonic_increasing_stack(arr):
    st = []
    for x in arr:
        while st and st[-1] > x:
            st.pop()
        st.append(x)
    return st`,
`fn monotonic_increasing_stack(arr: &[i32]) -> Vec<i32> {
    let mut st = Vec::new();
    for &x in arr {
        while st.last().map_or(false, |&top| top > x) {
            st.pop();
        }
        st.push(x);
    }
    st
}`,
`int monotonic_inc_stack(const int* arr, int n, int* st) {
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && st[top - 1] > arr[i]) {
            top--;
        }
        st[top++] = arr[i];
    }
    return top;
}`,
`static Stack<int> MonotonicIncreasing(int[] arr) {
    var st = new Stack<int>();
    foreach (int x in arr) {
        while (st.Count > 0 && st.Peek() > x) {
            st.Pop();
        }
        st.Push(x);
    }
    return st;
}`,
`static Deque<Integer> monotonicIncreasing(int[] arr) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int x : arr) {
        while (!st.isEmpty() && st.peek() > x) {
            st.pop();
        }
        st.push(x);
    }
    return st;
}`
  ),

  'monotonic-decreasing-stack': c(
`def monotonic_decreasing_stack(arr):
    st = []
    for x in arr:
        while st and st[-1] < x:
            st.pop()
        st.append(x)
    return st`,
`fn monotonic_decreasing_stack(arr: &[i32]) -> Vec<i32> {
    let mut st = Vec::new();
    for &x in arr {
        while st.last().map_or(false, |&top| top < x) {
            st.pop();
        }
        st.push(x);
    }
    st
}`,
`int monotonic_dec_stack(const int* arr, int n, int* st) {
    int top = 0;
    for (int i = 0; i < n; i++) {
        while (top > 0 && st[top - 1] < arr[i]) {
            top--;
        }
        st[top++] = arr[i];
    }
    return top;
}`,
`static Stack<int> MonotonicDecreasing(int[] arr) {
    var st = new Stack<int>();
    foreach (int x in arr) {
        while (st.Count > 0 && st.Peek() < x) {
            st.Pop();
        }
        st.Push(x);
    }
    return st;
}`,
`static Deque<Integer> monotonicDecreasing(int[] arr) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int x : arr) {
        while (!st.isEmpty() && st.peek() < x) {
            st.pop();
        }
        st.push(x);
    }
    return st;
}`
  ),

  'next-greater-element': c(
`def next_greater(arr):
    ans = [-1] * len(arr)
    st = []
    for i, x in enumerate(arr):
        while st and arr[st[-1]] < x:
            idx = st.pop()
            ans[idx] = x
        st.append(i)
    return ans`,
`fn next_greater(arr: &[i32]) -> Vec<i32> {
    let mut ans = vec![-1; arr.len()];
    let mut st = Vec::new();
    for (i, &x) in arr.iter().enumerate() {
        while st.last().map_or(false, |&idx| arr[idx] < x) {
            ans[st.pop().unwrap()] = x;
        }
        st.push(i);
    }
    ans
}`,
`void next_greater(const int* arr, int n, int* ans) {
    int st[n], top = 0;
    for (int i = 0; i < n; i++) ans[i] = -1;
    for (int i = 0; i < n; i++) {
        while (top > 0 && arr[st[top - 1]] < arr[i]) {
            ans[st[--top]] = arr[i];
        }
        st[top++] = i;
    }
}`,
`static int[] NextGreater(int[] arr) {
    int[] ans = Enumerable.Repeat(-1, arr.Length).ToArray();
    var st = new Stack<int>();
    for (int i = 0; i < arr.Length; i++) {
        while (st.Count > 0 && arr[st.Peek()] < arr[i])
            ans[st.Pop()] = arr[i];
        st.Push(i);
    }
    return ans;
}`,
`static int[] nextGreater(int[] arr) {
    int[] ans = new int[arr.length];
    Arrays.fill(ans, -1);
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < arr.length; i++) {
        while (!st.isEmpty() && arr[st.peek()] < arr[i])
            ans[st.pop()] = arr[i];
        st.push(i);
    }
    return ans;
}`
  ),

  'largest-rectangle-histogram': c(
`def largest_rectangle(heights):
    st, best = [], 0
    for i, h in enumerate(heights + [0]):
        while st and heights[st[-1]] > h:
            ht = heights[st.pop()]
            left = st[-1] + 1 if st else 0
            best = max(best, ht * (i - left))
        st.append(i)
    return best`,
`fn largest_rectangle(heights: &[i32]) -> i32 {
    let (mut st, mut best) = (Vec::new(), 0);
    for i in 0..=heights.len() {
        let h = if i == heights.len() { 0 } else { heights[i] };
        while let Some(&top) = st.last() {
            if heights[top] <= h { break; }
            st.pop();
            let width = st.last().map_or(i, |&p| i - p - 1) as i32;
            best = best.max(heights[top] * width);
        }
        st.push(i);
    }
    best
}`,
`int largest_rectangle(const int* h, int n) {
    int st[n + 1], top = 0, best = 0;
    for (int i = 0; i <= n; i++) {
        int cur = (i == n) ? 0 : h[i];
        while (top > 0 && h[st[top - 1]] > cur) {
            int ht = h[st[--top]];
            int width = (top == 0) ? i : (i - st[top - 1] - 1);
            if (ht * width > best) best = ht * width;
        }
        st[top++] = i;
    }
    return best;
}`,
`static int LargestRectangle(int[] h) {
    var st = new Stack<int>();
    int best = 0;
    for (int i = 0; i <= h.Length; i++) {
        int cur = i == h.Length ? 0 : h[i];
        while (st.Count > 0 && h[st.Peek()] > cur) {
            int ht = h[st.Pop()];
            int width = st.Count == 0 ? i : i - st.Peek() - 1;
            best = Math.Max(best, ht * width);
        }
        st.Push(i);
    }
    return best;
}`,
`static int largestRectangle(int[] h) {
    Deque<Integer> st = new ArrayDeque<>();
    int best = 0;
    for (int i = 0; i <= h.length; i++) {
        int cur = (i == h.length) ? 0 : h[i];
        while (!st.isEmpty() && h[st.peek()] > cur) {
            int ht = h[st.pop()];
            int width = st.isEmpty() ? i : i - st.peek() - 1;
            best = Math.max(best, ht * width);
        }
        st.push(i);
    }
    return best;
}`
  ),

  'shunting-yard': c(
`def infix_to_postfix(tokens):
    prec = {'+': 1, '-': 1, '*': 2, '/': 2, '^': 3}
    out, ops = [], []
    for tok in tokens:
        if tok.isalnum():
            out.append(tok)
        elif tok == '(':
            ops.append(tok)
        elif tok == ')':
            while ops and ops[-1] != '(':
                out.append(ops.pop())
            ops.pop()
        else:
            while ops and ops[-1] != '(' and prec.get(ops[-1], 0) >= prec[tok]:
                out.append(ops.pop())
            ops.append(tok)
    while ops:
        out.append(ops.pop())
    return out`,
`fn prec(op: char) -> i32 {
    match op { '+' | '-' => 1, '*' | '/' => 2, '^' => 3, _ => 0 }
}
fn infix_to_postfix(expr: &str) -> String {
    let (mut out, mut ops) = (String::new(), Vec::new());
    for ch in expr.chars().filter(|c| !c.is_whitespace()) {
        if ch.is_alphanumeric() { out.push(ch); }
        else if ch == '(' { ops.push(ch); }
        else if ch == ')' {
            while let Some(op) = ops.pop() {
                if op == '(' { break; }
                out.push(op);
            }
        } else {
            while ops.last().map_or(false, |&t| t != '(' && prec(t) >= prec(ch)) {
                out.push(ops.pop().unwrap());
            }
            ops.push(ch);
        }
    }
    while let Some(op) = ops.pop() { out.push(op); }
    out
}`,
`int prec(char op) { return (op == '+' || op == '-') ? 1 : (op == '*' || op == '/') ? 2 : 0; }

void shunting_yard(const char* expr, char* out) {
    char ops[128]; int top = 0, k = 0;
    for (int i = 0; expr[i]; i++) {
        char c = expr[i];
        if (isalnum(c)) out[k++] = c;
        else if (c == '(') ops[top++] = c;
        else if (c == ')') {
            while (top > 0 && ops[top - 1] != '(') out[k++] = ops[--top];
            if (top > 0) top--;
        } else if (prec(c) > 0) {
            while (top > 0 && prec(ops[top - 1]) >= prec(c)) out[k++] = ops[--top];
            ops[top++] = c;
        }
    }
    while (top > 0) out[k++] = ops[--top];
    out[k] = '\\0';
}`,
`static int Prec(char op) => op is '+' or '-' ? 1 : op is '*' or '/' ? 2 : 0;

static string InfixToPostfix(string expr) {
    var outSb = new StringBuilder();
    var ops = new Stack<char>();
    foreach (char c in expr) {
        if (char.IsLetterOrDigit(c)) outSb.Append(c);
        else if (c == '(') ops.Push(c);
        else if (c == ')') {
            while (ops.Peek() != '(') outSb.Append(ops.Pop());
            ops.Pop();
        } else if (Prec(c) > 0) {
            while (ops.Count > 0 && Prec(ops.Peek()) >= Prec(c)) outSb.Append(ops.Pop());
            ops.Push(c);
        }
    }
    while (ops.Count > 0) outSb.Append(ops.Pop());
    return outSb.ToString();
}`,
`static int prec(char op) { return (op == '+' || op == '-') ? 1 : (op == '*' || op == '/') ? 2 : 0; }

static String infixToPostfix(String expr) {
    StringBuilder out = new StringBuilder();
    Deque<Character> ops = new ArrayDeque<>();
    for (char c : expr.toCharArray()) {
        if (Character.isLetterOrDigit(c)) out.append(c);
        else if (c == '(') ops.push(c);
        else if (c == ')') {
            while (ops.peek() != '(') out.append(ops.pop());
            ops.pop();
        } else if (prec(c) > 0) {
            while (!ops.isEmpty() && prec(ops.peek()) >= prec(c)) out.append(ops.pop());
            ops.push(c);
        }
    }
    while (!ops.isEmpty()) out.append(ops.pop());
    return out.toString();
}`
  ),

  'postfix-evaluation': c(
`def eval_postfix(tokens):
    st = []
    for t in tokens:
        if t in "+-*/":
            b, a = st.pop(), st.pop()
            if t == '+': st.append(a + b)
            elif t == '-': st.append(a - b)
            elif t == '*': st.append(a * b)
            else: st.append(int(a / b))
        else:
            st.append(int(t))
    return st[-1]`,
`fn eval_postfix(tokens: &[&str]) -> i32 {
    let mut st = Vec::new();
    for &t in tokens {
        match t {
            "+" | "-" | "*" | "/" => {
                let b = st.pop().unwrap();
                let a = st.pop().unwrap();
                st.push(match t {
                    "+" => a + b, "-" => a - b, "*" => a * b, _ => a / b
                });
            }
            num => st.push(num.parse::<i32>().unwrap()),
        }
    }
    st[0]
}`,
`int eval_postfix(const char* tokens[], int n) {
    int st[128], top = 0;
    for (int i = 0; i < n; i++) {
        char c = tokens[i][0];
        if (isdigit(c) || (c == '-' && isdigit(tokens[i][1]))) {
            st[top++] = atoi(tokens[i]);
        } else {
            int b = st[--top], a = st[--top];
            if (c == '+') st[top++] = a + b;
            else if (c == '-') st[top++] = a - b;
            else if (c == '*') st[top++] = a * b;
            else st[top++] = a / b;
        }
    }
    return st[0];
}`,
`static int EvalPostfix(string[] tokens) {
    var st = new Stack<int>();
    foreach (string t in tokens) {
        if (t is "+" or "-" or "*" or "/") {
            int b = st.Pop(), a = st.Pop();
            st.Push(t switch { "+" => a + b, "-" => a - b, "*" => a * b, _ => a / b });
        } else {
            st.Push(int.Parse(t));
        }
    }
    return st.Pop();
}`,
`static int evalPostfix(String[] tokens) {
    Deque<Integer> st = new ArrayDeque<>();
    for (String t : tokens) {
        if ("+-*/".contains(t)) {
            int b = st.pop(), a = st.pop();
            if (t.equals("+")) st.push(a + b);
            else if (t.equals("-")) st.push(a - b);
            else if (t.equals("*")) st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(Integer.parseInt(t));
        }
    }
    return st.pop();
}`
  ),

  'sliding-window-maximum': c(
`from collections import deque

def sliding_window_max(nums, k):
    dq, out = deque(), []
    for i, x in enumerate(nums):
        if dq and dq[0] <= i - k:
            dq.popleft()
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if i >= k - 1:
            out.append(nums[dq[0]])
    return out`,
`use std::collections::VecDeque;

fn sliding_window_max(nums: &[i32], k: usize) -> Vec<i32> {
    let (mut dq, mut out) = (VecDeque::new(), Vec::new());
    for (i, &x) in nums.iter().enumerate() {
        if dq.front().map_or(false, |&f| f + k <= i) { dq.pop_front(); }
        while dq.back().map_or(false, |&b| nums[b] <= x) { dq.pop_back(); }
        dq.push_back(i);
        if i + 1 >= k { out.push(nums[dq[0]]); }
    }
    out
}`,
`int sliding_window_max(const int* nums, int n, int k, int* out) {
    int dq[n], head = 0, tail = 0, m = 0;
    for (int i = 0; i < n; i++) {
        if (head < tail && dq[head] <= i - k) head++;
        while (head < tail && nums[dq[tail - 1]] <= nums[i]) tail--;
        dq[tail++] = i;
        if (i >= k - 1) out[m++] = nums[dq[head]];
    }
    return m;
}`,
`static List<int> SlidingWindowMax(int[] nums, int k) {
    var dq = new LinkedList<int>();
    var outList = new List<int>();
    for (int i = 0; i < nums.Length; i++) {
        if (dq.Count > 0 && dq.First!.Value <= i - k) dq.RemoveFirst();
        while (dq.Count > 0 && nums[dq.Last!.Value] <= nums[i]) dq.RemoveLast();
        dq.AddLast(i);
        if (i >= k - 1) outList.Add(nums[dq.First!.Value]);
    }
    return outList;
}`,
`static int[] slidingWindowMax(int[] nums, int k) {
    Deque<Integer> dq = new ArrayDeque<>();
    int[] out = new int[nums.length - k + 1];
    for (int i = 0; i < nums.length; i++) {
        if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();
        while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();
        dq.addLast(i);
        if (i >= k - 1) out[i - k + 1] = nums[dq.peekFirst()];
    }
    return out;
}`
  ),

  'balanced-parentheses': c(
`def is_balanced(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    st = []
    for ch in s:
        if ch in '([{':
            st.append(ch)
        elif ch in pairs:
            if not st or st.pop() != pairs[ch]:
                return False
    return len(st) == 0`,
`fn is_balanced(s: &str) -> bool {
    let mut st = Vec::new();
    for ch in s.chars() {
        match ch {
            '(' | '[' | '{' => st.push(ch),
            ')' => if st.pop() != Some('(') { return false; },
            ']' => if st.pop() != Some('[') { return false; },
            '}' => if st.pop() != Some('{') { return false; },
            _ => {}
        }
    }
    st.is_empty()
}`,
`int is_balanced(const char* s) {
    char st[1024]; int top = 0;
    for (int i = 0; s[i]; i++) {
        char c = s[i];
        if (c == '(' || c == '[' || c == '{') st[top++] = c;
        else if (c == ')') { if (top == 0 || st[--top] != '(') return 0; }
        else if (c == ']') { if (top == 0 || st[--top] != '[') return 0; }
        else if (c == '}') { if (top == 0 || st[--top] != '{') return 0; }
    }
    return top == 0;
}`,
`static bool IsBalanced(string s) {
    var st = new Stack<char>();
    foreach (char c in s) {
        if (c is '(' or '[' or '{') st.Push(c);
        else if (c == ')' && (st.Count == 0 || st.Pop() != '(')) return false;
        else if (c == ']' && (st.Count == 0 || st.Pop() != '[')) return false;
        else if (c == '}' && (st.Count == 0 || st.Pop() != '{')) return false;
    }
    return st.Count == 0;
}`,
`static boolean isBalanced(String s) {
    Deque<Character> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(' || c == '[' || c == '{') st.push(c);
        else if (c == ')' && (st.isEmpty() || st.pop() != '(')) return false;
        else if (c == ']' && (st.isEmpty() || st.pop() != '[')) return false;
        else if (c == '}' && (st.isEmpty() || st.pop() != '{')) return false;
    }
    return st.isEmpty();
}`
  ),

  'separate-chaining': c(
`class HashTable:
    def __init__(self, size=7):
        self.size = size
        self.buckets = [[] for _ in range(size)]

    def put(self, key, val):
        idx = key % self.size
        bucket = self.buckets[idx]
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, val)
                return
        bucket.append((key, val))`,
`struct HashTable { buckets: Vec<Vec<(i32, i32)>> }

impl HashTable {
    fn put(&mut self, key: i32, val: i32) {
        let idx = (key as usize) % self.buckets.len();
        for pair in &mut self.buckets[idx] {
            if pair.0 == key { pair.1 = val; return; }
        }
        self.buckets[idx].push((key, val));
    }
    fn get(&self, key: i32) -> Option<i32> {
        let idx = (key as usize) % self.buckets.len();
        self.buckets[idx].iter().find(|p| p.0 == key).map(|p| p.1)
    }
}`,
`typedef struct Entry { int key, val; struct Entry* next; } Entry;

void ht_put(Entry** buckets, int size, int key, int val) {
    int h = ((key % size) + size) % size;
    for (Entry* cur = buckets[h]; cur; cur = cur->next) {
        if (cur->key == key) { cur->val = val; return; }
    }
    Entry* node = malloc(sizeof(Entry));
    node->key = key; node->val = val;
    node->next = buckets[h];
    buckets[h] = node;
}`,
`class ChainedHash {
    private readonly List<(int k, int v)>[] buckets;
    public ChainedHash(int size) {
        buckets = Enumerable.Range(0, size).Select(_ => new List<(int, int)>()).ToArray();
    }
    public void Put(int key, int val) {
        int h = ((key % buckets.Length) + buckets.Length) % buckets.Length;
        for (int i = 0; i < buckets[h].Count; i++)
            if (buckets[h][i].k == key) { buckets[h][i] = (key, val); return; }
        buckets[h].Add((key, val));
    }
}`,
`class ChainedHash {
    private final List<int[]>[] buckets;
    ChainedHash(int size) {
        buckets = new ArrayList[size];
        for (int i = 0; i < size; i++) buckets[i] = new ArrayList<>();
    }
    void put(int key, int val) {
        int h = Math.floorMod(key, buckets.length);
        for (int[] e : buckets[h])
            if (e[0] == key) { e[1] = val; return; }
        buckets[h].add(new int[]{key, val});
    }
}`
  ),

  'linear-probing': c(
`def linear_insert(table, key):
    m = len(table)
    h = key % m
    for step in range(m):
        idx = (h + step) % m
        if table[idx] is None:
            table[idx] = key
            return idx
    return -1`,
`fn linear_insert(table: &mut [Option<i32>], key: i32) -> Option<usize> {
    let m = table.len();
    let h = (key.rem_euclid(m as i32)) as usize;
    for step in 0..m {
        let idx = (h + step) % m;
        if table[idx].is_none() {
            table[idx] = Some(key);
            return Some(idx);
        }
    }
    None
}`,
`int linear_insert(int* table, int m, int key) {
    int h = ((key % m) + m) % m;
    for (int step = 0; step < m; step++) {
        int idx = (h + step) % m;
        if (table[idx] == -1) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`,
`static int LinearInsert(int?[] table, int key) {
    int m = table.Length;
    int h = ((key % m) + m) % m;
    for (int step = 0; step < m; step++) {
        int idx = (h + step) % m;
        if (table[idx] == null) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`,
`static int linearInsert(Integer[] table, int key) {
    int m = table.length;
    int h = Math.floorMod(key, m);
    for (int step = 0; step < m; step++) {
        int idx = (h + step) % m;
        if (table[idx] == null) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`
  ),

  'quadratic-probing': c(
`def quadratic_insert(table, key):
    m = len(table)
    h = key % m
    for j in range(m):
        idx = (h + j * j) % m
        if table[idx] is None:
            table[idx] = key
            return idx
    return -1`,
`fn quadratic_insert(table: &mut [Option<i32>], key: i32) -> Option<usize> {
    let m = table.len();
    let h = (key.rem_euclid(m as i32)) as usize;
    for j in 0..m {
        let idx = (h + j * j) % m;
        if table[idx].is_none() {
            table[idx] = Some(key);
            return Some(idx);
        }
    }
    None
}`,
`int quadratic_insert(int* table, int m, int key) {
    int h = ((key % m) + m) % m;
    for (int j = 0; j < m; j++) {
        int idx = (h + j * j) % m;
        if (table[idx] == -1) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`,
`static int QuadraticInsert(int?[] table, int key) {
    int m = table.Length;
    int h = ((key % m) + m) % m;
    for (int j = 0; j < m; j++) {
        int idx = (h + j * j) % m;
        if (table[idx] == null) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`,
`static int quadraticInsert(Integer[] table, int key) {
    int m = table.length;
    int h = Math.floorMod(key, m);
    for (int j = 0; j < m; j++) {
        int idx = (h + j * j) % m;
        if (table[idx] == null) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`
  ),

  'double-hashing': c(
`def double_hash_insert(table, key):
    m = len(table)
    h1 = key % m
    h2 = 5 - (key % 5)
    for j in range(m):
        idx = (h1 + j * h2) % m
        if table[idx] is None:
            table[idx] = key
            return idx
    return -1`,
`fn double_hash_insert(table: &mut [Option<i32>], key: i32) -> Option<usize> {
    let m = table.len();
    let h1 = (key.rem_euclid(m as i32)) as usize;
    let h2 = 5 - (key.rem_euclid(5)) as usize;
    for j in 0..m {
        let idx = (h1 + j * h2) % m;
        if table[idx].is_none() {
            table[idx] = Some(key);
            return Some(idx);
        }
    }
    None
}`,
`int double_hash_insert(int* table, int m, int key) {
    int h1 = ((key % m) + m) % m;
    int h2 = 5 - (((key % 5) + 5) % 5);
    for (int j = 0; j < m; j++) {
        int idx = (h1 + j * h2) % m;
        if (table[idx] == -1) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`,
`static int DoubleHashInsert(int?[] table, int key) {
    int m = table.Length;
    int h1 = ((key % m) + m) % m;
    int h2 = 5 - (((key % 5) + 5) % 5);
    for (int j = 0; j < m; j++) {
        int idx = (h1 + j * h2) % m;
        if (table[idx] == null) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`,
`static int doubleHashInsert(Integer[] table, int key) {
    int m = table.length;
    int h1 = Math.floorMod(key, m);
    int h2 = 5 - Math.floorMod(key, 5);
    for (int j = 0; j < m; j++) {
        int idx = (h1 + j * h2) % m;
        if (table[idx] == null) {
            table[idx] = key;
            return idx;
        }
    }
    return -1;
}`
  ),

  'robin-hood-hashing': c(
`def robin_hood_insert(table, psl, key):
    m = len(table)
    idx = key % m
    dist = 0
    while table[idx] is not None:
        if dist > psl[idx]:
            table[idx], key = key, table[idx]
            psl[idx], dist = dist, psl[idx]
        idx = (idx + 1) % m
        dist += 1
    table[idx] = key
    psl[idx] = dist`,
`fn robin_hood_insert(table: &mut [Option<i32>], psl: &mut [usize], mut key: i32) {
    let m = table.len();
    let mut idx = (key as usize) % m;
    let mut dist = 0;
    while let Some(res) = table[idx] {
        if dist > psl[idx] {
            table[idx] = Some(key);
            key = res;
            std::mem::swap(&mut psl[idx], &mut dist);
        }
        idx = (idx + 1) % m;
        dist += 1;
    }
    table[idx] = Some(key);
    psl[idx] = dist;
}`,
`void robin_hood_insert(int* table, int* psl, int m, int key) {
    int idx = ((key % m) + m) % m, dist = 0;
    while (table[idx] != -1) {
        if (dist > psl[idx]) {
            int tk = table[idx]; table[idx] = key; key = tk;
            int td = psl[idx]; psl[idx] = dist; dist = td;
        }
        idx = (idx + 1) % m;
        dist++;
    }
    table[idx] = key;
    psl[idx] = dist;
}`,
`static void RobinHoodInsert(int?[] table, int[] psl, int key) {
    int m = table.Length, idx = ((key % m) + m) % m, dist = 0;
    while (table[idx] != null) {
        if (dist > psl[idx]) {
            (table[idx], key) = (key, table[idx]!.Value);
            (psl[idx], dist) = (dist, psl[idx]);
        }
        idx = (idx + 1) % m;
        dist++;
    }
    table[idx] = key;
    psl[idx] = dist;
}`,
`static void robinHoodInsert(Integer[] table, int[] psl, int key) {
    int m = table.length, idx = Math.floorMod(key, m), dist = 0;
    while (table[idx] != null) {
        if (dist > psl[idx]) {
            int tk = table[idx]; table[idx] = key; key = tk;
            int td = psl[idx]; psl[idx] = dist; dist = td;
        }
        idx = (idx + 1) % m;
        dist++;
    }
    table[idx] = key;
    psl[idx] = dist;
}`
  ),

  'cuckoo-hashing': c(
`def cuckoo_insert(t1, t2, key, max_kicks=16):
    m = len(t1)
    for _ in range(max_kicks):
        i1 = key % m
        if t1[i1] is None:
            t1[i1] = key; return True
        key, t1[i1] = t1[i1], key
        i2 = (key // m) % m
        if t2[i2] is None:
            t2[i2] = key; return True
        key, t2[i2] = t2[i2], key
    return False`,
`fn cuckoo_insert(t1: &mut [Option<i32>], t2: &mut [Option<i32>], mut key: i32) -> bool {
    let m = t1.len();
    for _ in 0..16 {
        let i1 = (key as usize) % m;
        if t1[i1].is_none() { t1[i1] = Some(key); return true; }
        key = t1[i1].replace(key).unwrap();
        let i2 = ((key as usize) / m) % m;
        if t2[i2].is_none() { t2[i2] = Some(key); return true; }
        key = t2[i2].replace(key).unwrap();
    }
    false
}`,
`int cuckoo_insert(int* t1, int* t2, int m, int key) {
    for (int step = 0; step < 16; step++) {
        int i1 = key % m;
        if (t1[i1] == -1) { t1[i1] = key; return 1; }
        int tmp = t1[i1]; t1[i1] = key; key = tmp;
        int i2 = (key / m) % m;
        if (t2[i2] == -1) { t2[i2] = key; return 1; }
        tmp = t2[i2]; t2[i2] = key; key = tmp;
    }
    return 0;
}`,
`static bool CuckooInsert(int?[] t1, int?[] t2, int key) {
    int m = t1.Length;
    for (int step = 0; step < 16; step++) {
        int i1 = key % m;
        if (t1[i1] == null) { t1[i1] = key; return true; }
        (key, t1[i1]) = (t1[i1]!.Value, key);
        int i2 = (key / m) % m;
        if (t2[i2] == null) { t2[i2] = key; return true; }
        (key, t2[i2]) = (t2[i2]!.Value, key);
    }
    return false;
}`,
`static boolean cuckooInsert(Integer[] t1, Integer[] t2, int key) {
    int m = t1.length;
    for (int step = 0; step < 16; step++) {
        int i1 = key % m;
        if (t1[i1] == null) { t1[i1] = key; return true; }
        int tmp = t1[i1]; t1[i1] = key; key = tmp;
        int i2 = (key / m) % m;
        if (t2[i2] == null) { t2[i2] = key; return true; }
        tmp = t2[i2]; t2[i2] = key; key = tmp;
    }
    return false;
}`
  ),

  'polynomial-rolling-hash': c(
`def rolling_hash(s, base=31, mod=1_000_000_007):
    h = 0
    for ch in s:
        h = (h * base + (ord(ch) - ord('a') + 1)) % mod
    return h`,
`fn rolling_hash(s: &str, base: u64, modulo: u64) -> u64 {
    let mut h = 0u64;
    for b in s.bytes() {
        let val = (b - b'a' + 1) as u64;
        h = (h * base + val) % modulo;
    }
    h
}`,
`long long rolling_hash(const char* s, long long base, long long mod) {
    long long h = 0;
    for (int i = 0; s[i]; i++) {
        long long v = s[i] - 'a' + 1;
        h = (h * base + v) % mod;
    }
    return h;
}`,
`static long RollingHash(string s, long b = 31, long mod = 1_000_000_007) {
    long h = 0;
    foreach (char ch in s) {
        h = (h * b + (ch - 'a' + 1)) % mod;
    }
    return h;
}`,
`static long rollingHash(String s, long base, long mod) {
    long h = 0;
    for (int i = 0; i < s.length(); i++) {
        long v = s.charAt(i) - 'a' + 1;
        h = (h * base + v) % mod;
    }
    return h;
}`
  ),

  'consistent-hashing': c(
`import bisect

def find_node(ring_positions, nodes_by_pos, key_hash):
    idx = bisect.bisect_left(ring_positions, key_hash)
    if idx == len(ring_positions):
        idx = 0
    return nodes_by_pos[ring_positions[idx]]`,
`fn find_node<'a>(ring: &[(u32, &'a str)], key_hash: u32) -> &'a str {
    let idx = ring.partition_point(|&(pos, _)| pos < key_hash);
    if idx == ring.len() {
        ring[0].1
    } else {
        ring[idx].1
    }
}`,
`int find_ring_node(const int* pos, int n, int key_hash) {
    int lo = 0, hi = n;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (pos[mid] < key_hash) lo = mid + 1;
        else hi = mid;
    }
    return (lo == n) ? 0 : lo;
}`,
`static int FindRingNode(int[] pos, int keyHash) {
    int lo = 0, hi = pos.Length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (pos[mid] < keyHash) lo = mid + 1;
        else hi = mid;
    }
    return lo == pos.Length ? 0 : lo;
}`,
`static int findRingNode(int[] pos, int keyHash) {
    int lo = 0, hi = pos.length;
    while (lo < hi) {
        int mid = lo + (hi - lo) / 2;
        if (pos[mid] < keyHash) lo = mid + 1;
        else hi = mid;
    }
    return lo == pos.length ? 0 : lo;
}`
  ),

  'bloom-filter': c(
`class BloomFilter:
    def __init__(self, m=64):
        self.m = m
        self.bits = [0] * m

    def _hashes(self, key):
        return [(key * 31) % self.m, (key * 17 + 7) % self.m, (key * 53 + 11) % self.m]

    def add(self, key):
        for h in self._hashes(key):
            self.bits[h] = 1

    def might_contain(self, key):
        return all(self.bits[h] == 1 for h in self._hashes(key))`,
`struct BloomFilter { bits: Vec<bool> }

impl BloomFilter {
    fn hashes(&self, key: usize) -> [usize; 3] {
        let m = self.bits.len();
        [(key * 31) % m, (key * 17 + 7) % m, (key * 53 + 11) % m]
    }
    fn add(&mut self, key: usize) {
        for h in self.hashes(key) { self.bits[h] = true; }
    }
    fn might_contain(&self, key: usize) -> bool {
        self.hashes(key).iter().all(|&h| self.bits[h])
    }
}`,
`void bloom_add(int* bits, int m, int key) {
    bits[(key * 31) % m] = 1;
    bits[(key * 17 + 7) % m] = 1;
    bits[(key * 53 + 11) % m] = 1;
}

int bloom_check(const int* bits, int m, int key) {
    return bits[(key * 31) % m]
        && bits[(key * 17 + 7) % m]
        && bits[(key * 53 + 11) % m];
}`,
`class BloomFilter {
    private readonly bool[] bits;
    public BloomFilter(int m) => bits = new bool[m];
    public void Add(int key) {
        int m = bits.Length;
        bits[(key * 31) % m] = true;
        bits[(key * 17 + 7) % m] = true;
        bits[(key * 53 + 11) % m] = true;
    }
    public bool MightContain(int key) {
        int m = bits.Length;
        return bits[(key * 31) % m] && bits[(key * 17 + 7) % m] && bits[(key * 53 + 11) % m];
    }
}`,
`class BloomFilter {
    private final boolean[] bits;
    BloomFilter(int m) { bits = new boolean[m]; }
    void add(int key) {
        int m = bits.length;
        bits[(key * 31) % m] = true;
        bits[(key * 17 + 7) % m] = true;
        bits[(key * 53 + 11) % m] = true;
    }
    boolean mightContain(int key) {
        int m = bits.length;
        return bits[(key * 31) % m] && bits[(key * 17 + 7) % m] && bits[(key * 53 + 11) % m];
    }
}`
  ),

  'count-min-sketch': c(
`class CountMinSketch:
    def __init__(self, d=3, w=8):
        self.d, self.w = d, w
        self.tbl = [[0] * w for _ in range(d)]

    def add(self, key):
        for r in range(self.d):
            c = (key * (31 + r * 17) + r * 7) % self.w
            self.tbl[r][c] += 1

    def estimate(self, key):
        return min(self.tbl[r][(key * (31 + r * 17) + r * 7) % self.w] for r in range(self.d))`,
`struct CountMinSketch { tbl: Vec<Vec<u32>> }

impl CountMinSketch {
    fn col(&self, r: usize, key: usize) -> usize {
        (key * (31 + r * 17) + r * 7) % self.tbl[r].len()
    }
    fn add(&mut self, key: usize) {
        for r in 0..self.tbl.len() { let c = self.col(r, key); self.tbl[r][c] += 1; }
    }
    fn estimate(&self, key: usize) -> u32 {
        (0..self.tbl.len()).map(|r| self.tbl[r][self.col(r, key)]).min().unwrap_or(0)
    }
}`,
`void cms_add(int tbl[3][8], int key) {
    for (int r = 0; r < 3; r++) {
        int c = (key * (31 + r * 17) + r * 7) % 8;
        tbl[r][c]++;
    }
}

int cms_estimate(int tbl[3][8], int key) {
    int ans = 1e9;
    for (int r = 0; r < 3; r++) {
        int v = tbl[r][(key * (31 + r * 17) + r * 7) % 8];
        if (v < ans) ans = v;
    }
    return ans;
}`,
`class CountMinSketch {
    private readonly int[,] tbl = new int[3, 8];
    public void Add(int key) {
        for (int r = 0; r < 3; r++)
            tbl[r, (key * (31 + r * 17) + r * 7) % 8]++;
    }
    public int Estimate(int key) {
        int ans = int.MaxValue;
        for (int r = 0; r < 3; r++)
            ans = Math.Min(ans, tbl[r, (key * (31 + r * 17) + r * 7) % 8]);
        return ans;
    }
}`,
`class CountMinSketch {
    private final int[][] tbl = new int[3][8];
    void add(int key) {
        for (int r = 0; r < 3; r++)
            tbl[r][(key * (31 + r * 17) + r * 7) % 8]++;
    }
    int estimate(int key) {
        int ans = Integer.MAX_VALUE;
        for (int r = 0; r < 3; r++)
            ans = Math.min(ans, tbl[r][(key * (31 + r * 17) + r * 7) % 8]);
        return ans;
    }
}`
  ),

  'hyperloglog': c(
`def hll_add(regs, x, p=4):
    m = len(regs)
    bucket = x & (m - 1)
    rem = x >> p
    rho = 1
    while rem and (rem & 1) == 0:
        rho += 1
        rem >>= 1
    regs[bucket] = max(regs[bucket], rho)

def hll_estimate(regs):
    m = len(regs)
    alpha = 0.673 if m == 16 else 0.7213 / (1 + 1.079 / m)
    return alpha * m * m / sum(2 ** (-r) for r in regs)`,
`fn hll_add(regs: &mut [u8], x: u64, p: u32) {
    let bucket = (x as usize) & (regs.len() - 1);
    let rem = x >> p;
    let rho = (rem.trailing_zeros() + 1) as u8;
    regs[bucket] = regs[bucket].max(rho);
}

fn hll_estimate(regs: &[u8]) -> f64 {
    let m = regs.len() as f64;
    let z: f64 = regs.iter().map(|&r| 2f64.powi(-(r as i32))).sum();
    0.7213 / (1.0 + 1.079 / m) * m * m / z
}`,
`void hll_add(int* regs, int m, unsigned int x, int p) {
    int bucket = x & (m - 1);
    unsigned int rem = x >> p;
    int rho = 1;
    while (rem && (rem & 1U) == 0U) { rho++; rem >>= 1; }
    if (rho > regs[bucket]) regs[bucket] = rho;
}

double hll_estimate(const int* regs, int m) {
    double sum = 0.0;
    for (int i = 0; i < m; i++) sum += ldexp(1.0, -regs[i]);
    return (0.7213 / (1.0 + 1.079 / m)) * m * m / sum;
}`,
`static void HllAdd(int[] regs, uint x, int p) {
    int bucket = (int)(x & (uint)(regs.Length - 1));
    uint rem = x >> p;
    int rho = 1;
    while (rem != 0 && (rem & 1) == 0) { rho++; rem >>= 1; }
    regs[bucket] = Math.Max(regs[bucket], rho);
}

static double HllEstimate(int[] regs) {
    double m = regs.Length, sum = 0;
    foreach (int r in regs) sum += Math.Pow(2.0, -r);
    return (0.7213 / (1.0 + 1.079 / m)) * m * m / sum;
}`,
`static void hllAdd(int[] regs, int x, int p) {
    int bucket = x & (regs.length - 1);
    int rem = x >>> p;
    int rho = 1;
    while (rem != 0 && (rem & 1) == 0) { rho++; rem >>>= 1; }
    regs[bucket] = Math.max(regs[bucket], rho);
}

static double hllEstimate(int[] regs) {
    double m = regs.length, sum = 0;
    for (int r : regs) sum += Math.pow(2.0, -r);
    return (0.7213 / (1.0 + 1.079 / m)) * m * m / sum;
}`
  ),

  'zobrist-hashing': c(
`def zobrist_move(board_hash, zobrist, frm, to, piece, captured=None):
    h = board_hash
    h ^= zobrist[frm][piece]
    if captured is not None:
        h ^= zobrist[to][captured]
    h ^= zobrist[to][piece]
    return h`,
`fn zobrist_move(mut h: u64, z: &[[u64; 12]; 64], frm: usize, to: usize, piece: usize, cap: Option<usize>) -> u64 {
    h ^= z[frm][piece];
    if let Some(c) = cap {
        h ^= z[to][c];
    }
    h ^= z[to][piece];
    h
}`,
`unsigned long long zobrist_move(unsigned long long h, unsigned long long z[64][12],
                                int frm, int to, int piece, int cap) {
    h ^= z[frm][piece];
    if (cap >= 0) {
        h ^= z[to][cap];
    }
    h ^= z[to][piece];
    return h;
}`,
`static ulong ZobristMove(ulong h, ulong[,] z, int frm, int to, int piece, int cap) {
    h ^= z[frm, piece];
    if (cap >= 0) {
        h ^= z[to, cap];
    }
    h ^= z[to, piece];
    return h;
}`,
`static long zobristMove(long h, long[][] z, int frm, int to, int piece, int cap) {
    h ^= z[frm][piece];
    if (cap >= 0) {
        h ^= z[to][cap];
    }
    h ^= z[to][piece];
    return h;
}`
  ),
};
