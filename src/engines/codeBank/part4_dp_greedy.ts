import { AlgorithmCodeMap } from '../../types/trace';

const c = (python: string, rust: string, cc: string, csharp: string, java: string): AlgorithmCodeMap => ({
  python,
  rust,
  c: cc,
  csharp,
  java,
});

export const CODE_BANK_PART4: Record<string, AlgorithmCodeMap> = {
  'fibonacci-dp': c(
`def fibonacci_dp(n):
    if n <= 1:
        return n
    dp = [0] * (n + 1)
    dp[1] = 1
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]`,
`fn fibonacci_dp(n: usize) -> u64 {
    if n <= 1 {
        return n as u64;
    }
    let mut dp = vec![0u64; n + 1];
    dp[1] = 1;
    for i in 2..=n {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    dp[n]
}`,
`long long fibonacci_dp(int n) {
    if (n <= 1) return n;
    long long dp[n + 1];
    dp[0] = 0; dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}`,
`static long FibonacciDp(int n) {
    if (n <= 1) return n;
    long[] dp = new long[n + 1];
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}`,
`static long fibonacciDp(int n) {
    if (n <= 1) return n;
    long[] dp = new long[n + 1];
    dp[1] = 1;
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    return dp[n];
}`
  ),

  'climbing-stairs': c(
`def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
`fn climb_stairs(n: usize) -> u64 {
    if n <= 2 {
        return n as u64;
    }
    let (mut a, mut b) = (1u64, 2u64);
    for _ in 3..=n {
        let next = a + b;
        a = b;
        b = next;
    }
    b
}`,
`int climb_stairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int next = a + b;
        a = b;
        b = next;
    }
    return b;
}`,
`static int ClimbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        (a, b) = (b, a + b);
    }
    return b;
}`,
`static int climbStairs(int n) {
    if (n <= 2) return n;
    int a = 1, b = 2;
    for (int i = 3; i <= n; i++) {
        int next = a + b;
        a = b;
        b = next;
    }
    return b;
}`
  ),

  'coin-change-min': c(
`def coin_change_min(coins, amount):
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)
    return -1 if dp[amount] == float('inf') else dp[amount]`,
`fn coin_change_min(coins: &[usize], amount: usize) -> i32 {
    let inf = amount as i32 + 1;
    let mut dp = vec![inf; amount + 1];
    dp[0] = 0;
    for a in 1..=amount {
        for &c in coins {
            if c <= a { dp[a] = dp[a].min(dp[a - c] + 1); }
        }
    }
    if dp[amount] > amount as i32 { -1 } else { dp[amount] }
}`,
`int coin_change_min(const int* coins, int n, int amt) {
    int dp[amt + 1]; dp[0] = 0;
    for (int a = 1; a <= amt; a++) {
        dp[a] = amt + 1;
        for (int i = 0; i < n; i++)
            if (coins[i] <= a && dp[a - coins[i]] + 1 < dp[a])
                dp[a] = dp[a - coins[i]] + 1;
    }
    return dp[amt] > amt ? -1 : dp[amt];
}`,
`static int CoinChangeMin(int[] coins, int amt) {
    int[] dp = Enumerable.Repeat(amt + 1, amt + 1).ToArray();
    dp[0] = 0;
    for (int a = 1; a <= amt; a++)
        foreach (int c in coins)
            if (c <= a) dp[a] = Math.Min(dp[a], dp[a - c] + 1);
    return dp[amt] > amt ? -1 : dp[amt];
}`,
`static int coinChangeMin(int[] coins, int amt) {
    int[] dp = new int[amt + 1]; Arrays.fill(dp, amt + 1);
    dp[0] = 0;
    for (int a = 1; a <= amt; a++)
        for (int c : coins)
            if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
    return dp[amt] > amt ? -1 : dp[amt];
}`
  ),

  'coin-change-ways': c(
`def coin_change_ways(coins, amount):
    dp = [0] * (amount + 1)
    dp[0] = 1
    for c in coins:
        for a in range(c, amount + 1):
            dp[a] += dp[a - c]
    return dp[amount]`,
`fn coin_change_ways(coins: &[usize], amount: usize) -> u64 {
    let mut dp = vec![0u64; amount + 1];
    dp[0] = 1;
    for &c in coins {
        for a in c..=amount {
            dp[a] += dp[a - c];
        }
    }
    dp[amount]
}`,
`int coin_change_ways(const int* coins, int n, int amt) {
    int dp[amt + 1]; memset(dp, 0, sizeof(dp));
    dp[0] = 1;
    for (int i = 0; i < n; i++)
        for (int a = coins[i]; a <= amt; a++)
            dp[a] += dp[a - coins[i]];
    return dp[amt];
}`,
`static int CoinChangeWays(int[] coins, int amt) {
    int[] dp = new int[amt + 1];
    dp[0] = 1;
    foreach (int c in coins)
        for (int a = c; a <= amt; a++)
            dp[a] += dp[a - c];
    return dp[amt];
}`,
`static int coinChangeWays(int[] coins, int amt) {
    int[] dp = new int[amt + 1];
    dp[0] = 1;
    for (int c : coins)
        for (int a = c; a <= amt; a++)
            dp[a] += dp[a - c];
    return dp[amt];
}`
  ),

  'knapsack-01': c(
`def knapsack_01(wt, val, cap):
    n = len(wt)
    dp = [[0] * (cap + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        for w in range(1, cap + 1):
            dp[i][w] = dp[i - 1][w]
            if wt[i - 1] <= w:
                take = val[i - 1] + dp[i - 1][w - wt[i - 1]]
                dp[i][w] = max(dp[i][w], take)
    return dp[n][cap]`,
`fn knapsack_01(wt: &[usize], val: &[i32], cap: usize) -> i32 {
    let n = wt.len();
    let mut dp = vec![vec![0i32; cap + 1]; n + 1];
    for i in 1..=n {
        for w in 1..=cap {
            dp[i][w] = dp[i - 1][w];
            if wt[i - 1] <= w {
                dp[i][w] = dp[i][w].max(val[i - 1] + dp[i - 1][w - wt[i - 1]]);
            }
        }
    }
    dp[n][cap]
}`,
`int knapsack_01(const int* wt, const int* val, int n, int cap) {
    int dp[n + 1][cap + 1]; memset(dp, 0, sizeof(dp));
    for (int i = 1; i <= n; i++) {
        for (int w = 1; w <= cap; w++) {
            dp[i][w] = dp[i - 1][w];
            if (wt[i - 1] <= w) {
                int take = val[i - 1] + dp[i - 1][w - wt[i - 1]];
                if (take > dp[i][w]) dp[i][w] = take;
            }
        }
    }
    return dp[n][cap];
}`,
`static int Knapsack01(int[] wt, int[] val, int cap) {
    int n = wt.Length;
    int[,] dp = new int[n + 1, cap + 1];
    for (int i = 1; i <= n; i++)
        for (int w = 1; w <= cap; w++) {
            dp[i, w] = dp[i - 1, w];
            if (wt[i - 1] <= w)
                dp[i, w] = Math.Max(dp[i, w], val[i - 1] + dp[i - 1, w - wt[i - 1]]);
        }
    return dp[n, cap];
}`,
`static int knapsack01(int[] wt, int[] val, int cap) {
    int n = wt.length;
    int[][] dp = new int[n + 1][cap + 1];
    for (int i = 1; i <= n; i++)
        for (int w = 1; w <= cap; w++) {
            dp[i][w] = dp[i - 1][w];
            if (wt[i - 1] <= w)
                dp[i][w] = Math.max(dp[i][w], val[i - 1] + dp[i - 1][w - wt[i - 1]]);
        }
    return dp[n][cap];
}`
  ),

  'unbounded-knapsack': c(
`def rod_cutting(prices, n):
    dp = [0] * (n + 1)
    for length in range(1, n + 1):
        for cut in range(1, length + 1):
            dp[length] = max(dp[length], prices[cut - 1] + dp[length - cut])
    return dp[n]`,
`fn rod_cutting(prices: &[i32], n: usize) -> i32 {
    let mut dp = vec![0i32; n + 1];
    for len in 1..=n {
        for cut in 1..=len {
            dp[len] = dp[len].max(prices[cut - 1] + dp[len - cut]);
        }
    }
    dp[n]
}`,
`int rod_cutting(const int* prices, int n) {
    int dp[n + 1]; dp[0] = 0;
    for (int len = 1; len <= n; len++) {
        dp[len] = 0;
        for (int cut = 1; cut <= len; cut++) {
            int cand = prices[cut - 1] + dp[len - cut];
            if (cand > dp[len]) dp[len] = cand;
        }
    }
    return dp[n];
}`,
`static int RodCutting(int[] prices, int n) {
    int[] dp = new int[n + 1];
    for (int len = 1; len <= n; len++)
        for (int cut = 1; cut <= len; cut++)
            dp[len] = Math.Max(dp[len], prices[cut - 1] + dp[len - cut]);
    return dp[n];
}`,
`static int rodCutting(int[] prices, int n) {
    int[] dp = new int[n + 1];
    for (int len = 1; len <= n; len++)
        for (int cut = 1; cut <= len; cut++)
            dp[len] = Math.max(dp[len], prices[cut - 1] + dp[len - cut]);
    return dp[n];
}`
  ),

  'subset-sum': c(
`def subset_sum(nums, target):
    dp = [False] * (target + 1)
    dp[0] = True
    for x in nums:
        for s in range(target, x - 1, -1):
            dp[s] = dp[s] or dp[s - x]
    return dp[target]`,
`fn subset_sum(nums: &[usize], target: usize) -> bool {
    let mut dp = vec![false; target + 1];
    dp[0] = true;
    for &x in nums {
        for s in (x..=target).rev() {
            dp[s] = dp[s] || dp[s - x];
        }
    }
    dp[target]
}`,
`int subset_sum(const int* nums, int n, int target) {
    int dp[target + 1]; memset(dp, 0, sizeof(dp));
    dp[0] = 1;
    for (int i = 0; i < n; i++)
        for (int s = target; s >= nums[i]; s--)
            dp[s] = dp[s] || dp[s - nums[i]];
    return dp[target];
}`,
`static bool SubsetSum(int[] nums, int target) {
    bool[] dp = new bool[target + 1];
    dp[0] = true;
    foreach (int x in nums)
        for (int s = target; s >= x; s--)
            dp[s] |= dp[s - x];
    return dp[target];
}`,
`static boolean subsetSum(int[] nums, int target) {
    boolean[] dp = new boolean[target + 1];
    dp[0] = true;
    for (int x : nums)
        for (int s = target; s >= x; s--)
            dp[s] |= dp[s - x];
    return dp[target];
}`
  ),

  'partition-equal-subset': c(
`def can_partition(nums):
    total = sum(nums)
    if total % 2 == 1:
        return False
    half = total // 2
    dp = [False] * (half + 1)
    dp[0] = True
    for x in nums:
        for s in range(half, x - 1, -1):
            dp[s] = dp[s] or dp[s - x]
    return dp[half]`,
`fn can_partition(nums: &[usize]) -> bool {
    let total: usize = nums.iter().sum();
    if total % 2 == 1 { return false; }
    let half = total / 2;
    let mut dp = vec![false; half + 1]; dp[0] = true;
    for &x in nums {
        for s in (x..=half).rev() { dp[s] |= dp[s - x]; }
    }
    dp[half]
}`,
`int can_partition(const int* nums, int n) {
    int total = 0;
    for (int i = 0; i < n; i++) total += nums[i];
    if (total & 1) return 0;
    int half = total / 2, dp[half + 1]; memset(dp, 0, sizeof(dp));
    dp[0] = 1;
    for (int i = 0; i < n; i++)
        for (int s = half; s >= nums[i]; s--) dp[s] |= dp[s - nums[i]];
    return dp[half];
}`,
`static bool CanPartition(int[] nums) {
    int total = nums.Sum();
    if (total % 2 == 1) return false;
    int half = total / 2;
    bool[] dp = new bool[half + 1]; dp[0] = true;
    foreach (int x in nums) for (int s = half; s >= x; s--) dp[s] |= dp[s - x];
    return dp[half];
}`,
`static boolean canPartition(int[] nums) {
    int total = 0; for (int x : nums) total += x;
    if (total % 2 == 1) return false;
    int half = total / 2;
    boolean[] dp = new boolean[half + 1]; dp[0] = true;
    for (int x : nums) for (int s = half; s >= x; s--) dp[s] |= dp[s - x];
    return dp[half];
}`
  ),

  'longest-common-subsequence': c(
`def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
`fn lcs(a: &str, b: &str) -> usize {
    let (ab, bb) = (a.as_bytes(), b.as_bytes());
    let (m, n) = (ab.len(), bb.len());
    let mut dp = vec![vec![0usize; n + 1]; m + 1];
    for i in 1..=m {
        for j in 1..=n {
            dp[i][j] = if ab[i - 1] == bb[j - 1] {
                dp[i - 1][j - 1] + 1
            } else {
                dp[i - 1][j].max(dp[i][j - 1])
            };
        }
    }
    dp[m][n]
}`,
`int lcs(const char* a, const char* b) {
    int m = (int)strlen(a), n = (int)strlen(b);
    int dp[m + 1][n + 1]; memset(dp, 0, sizeof(dp));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = (a[i - 1] == b[j - 1])
                ? dp[i - 1][j - 1] + 1
                : (dp[i - 1][j] > dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1]);
    return dp[m][n];
}`,
`static int Lcs(string a, string b) {
    int m = a.Length, n = b.Length;
    int[,] dp = new int[m + 1, n + 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i, j] = a[i - 1] == b[j - 1]
                ? dp[i - 1, j - 1] + 1
                : Math.Max(dp[i - 1, j], dp[i, j - 1]);
    return dp[m, n];
}`,
`static int lcs(String a, String b) {
    int m = a.length(), n = b.length();
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1)
                ? dp[i - 1][j - 1] + 1
                : Math.max(dp[i - 1][j], dp[i][j - 1]);
    return dp[m][n];
}`
  ),

  'longest-common-substring': c(
`def longest_common_substring(a, b):
    m, n, best = len(a), len(b), 0
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
                best = max(best, dp[i][j])
            else:
                dp[i][j] = 0
    return best`,
`fn longest_common_substring(a: &str, b: &str) -> usize {
    let (ab, bb) = (a.as_bytes(), b.as_bytes());
    let (m, n, mut best) = (ab.len(), bb.len(), 0usize);
    let mut dp = vec![vec![0usize; n + 1]; m + 1];
    for i in 1..=m {
        for j in 1..=n {
            if ab[i - 1] == bb[j - 1] {
                dp[i][j] = dp[i - 1][j - 1] + 1;
                best = best.max(dp[i][j]);
            }
        }
    }
    best
}`,
`int longest_common_substring(const char* a, const char* b) {
    int m = (int)strlen(a), n = (int)strlen(b), best = 0;
    int dp[m + 1][n + 1]; memset(dp, 0, sizeof(dp));
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (a[i - 1] == b[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
                if (dp[i][j] > best) best = dp[i][j];
            }
    return best;
}`,
`static int LongestCommonSubstring(string a, string b) {
    int m = a.Length, n = b.Length, best = 0;
    int[,] dp = new int[m + 1, n + 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (a[i - 1] == b[j - 1]) {
                dp[i, j] = dp[i - 1, j - 1] + 1;
                best = Math.Max(best, dp[i, j]);
            }
    return best;
}`,
`static int longestCommonSubstring(String a, String b) {
    int m = a.length(), n = b.length(), best = 0;
    int[][] dp = new int[m + 1][n + 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (a.charAt(i - 1) == b.charAt(j - 1)) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
                best = Math.max(best, dp[i][j]);
            }
    return best;
}`
  ),

  'longest-increasing-subsequence': c(
`import bisect

def lis_length(nums):
    tails = []
    for x in nums:
        idx = bisect.bisect_left(tails, x)
        if idx == len(tails):
            tails.append(x)
        else:
            tails[idx] = x
    return len(tails)`,
`fn lis_length(nums: &[i32]) -> usize {
    let mut tails = Vec::new();
    for &x in nums {
        let idx = tails.partition_point(|&v| v < x);
        if idx == tails.len() {
            tails.push(x);
        } else {
            tails[idx] = x;
        }
    }
    tails.len()
}`,
`int lis_length(const int* nums, int n) {
    int tails[n], len = 0;
    for (int i = 0; i < n; i++) {
        int lo = 0, hi = len;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (tails[mid] < nums[i]) lo = mid + 1; else hi = mid;
        }
        tails[lo] = nums[i];
        if (lo == len) len++;
    }
    return len;
}`,
`static int LisLength(int[] nums) {
    var tails = new List<int>();
    foreach (int x in nums) {
        int idx = tails.BinarySearch(x);
        if (idx < 0) idx = ~idx;
        if (idx == tails.Count) tails.Add(x);
        else tails[idx] = x;
    }
    return tails.Count;
}`,
`static int lisLength(int[] nums) {
    int[] tails = new int[nums.length]; int len = 0;
    for (int x : nums) {
        int idx = Arrays.binarySearch(tails, 0, len, x);
        if (idx < 0) idx = -(idx + 1);
        tails[idx] = x;
        if (idx == len) len++;
    }
    return len;
}`
  ),

  'edit-distance': c(
`def edit_distance(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1): dp[i][0] = i
    for j in range(n + 1): dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`,
`fn edit_distance(a: &str, b: &str) -> usize {
    let (ab, bb) = (a.as_bytes(), b.as_bytes());
    let (m, n) = (ab.len(), bb.len());
    let mut dp = vec![vec![0usize; n + 1]; m + 1];
    for i in 0..=m { dp[i][0] = i; }
    for j in 0..=n { dp[0][j] = j; }
    for i in 1..=m {
        for j in 1..=n {
            dp[i][j] = if ab[i - 1] == bb[j - 1] { dp[i - 1][j - 1] }
                else { 1 + dp[i - 1][j].min(dp[i][j - 1]).min(dp[i - 1][j - 1]) };
        }
    }
    dp[m][n]
}`,
`int edit_distance(const char* a, const char* b) {
    int m = (int)strlen(a), n = (int)strlen(b), dp[m + 1][n + 1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (a[i - 1] == b[j - 1]) dp[i][j] = dp[i - 1][j - 1];
            else {
                int mn = dp[i - 1][j] < dp[i][j - 1] ? dp[i - 1][j] : dp[i][j - 1];
                dp[i][j] = 1 + (mn < dp[i - 1][j - 1] ? mn : dp[i - 1][j - 1]);
            }
    return dp[m][n];
}`,
`static int EditDistance(string a, string b) {
    int m = a.Length, n = b.Length; int[,] dp = new int[m + 1, n + 1];
    for (int i = 0; i <= m; i++) dp[i, 0] = i;
    for (int j = 0; j <= n; j++) dp[0, j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i, j] = a[i - 1] == b[j - 1] ? dp[i - 1, j - 1]
                : 1 + Math.Min(dp[i - 1, j - 1], Math.Min(dp[i - 1, j], dp[i, j - 1]));
    return dp[m, n];
}`,
`static int editDistance(String a, String b) {
    int m = a.length(), n = b.length(); int[][] dp = new int[m + 1][n + 1];
    for (int i = 0; i <= m; i++) dp[i][0] = i;
    for (int j = 0; j <= n; j++) dp[0][j] = j;
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            dp[i][j] = a.charAt(i - 1) == b.charAt(j - 1) ? dp[i - 1][j - 1]
                : 1 + Math.min(dp[i - 1][j - 1], Math.min(dp[i - 1][j], dp[i][j - 1]));
    return dp[m][n];
}`
  ),

  'matrix-chain-multiplication': c(
`def matrix_chain(p):
    n = len(p) - 1
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length - 1
            dp[i][j] = float('inf')
            for k in range(i, j):
                cost = dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]
                dp[i][j] = min(dp[i][j], cost)
    return dp[0][n - 1]`,
`fn matrix_chain(p: &[i64]) -> i64 {
    let n = p.len() - 1;
    let mut dp = vec![vec![0i64; n]; n];
    for len in 2..=n {
        for i in 0..=n - len {
            let j = i + len - 1;
            dp[i][j] = i64::MAX / 2;
            for k in i..j {
                let cost = dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1];
                dp[i][j] = dp[i][j].min(cost);
            }
        }
    }
    dp[0][n - 1]
}`,
`int matrix_chain(const int* p, int n) {
    int dp[n][n]; memset(dp, 0, sizeof(dp));
    for (int len = 2; len <= n; len++)
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1; dp[i][j] = 1e9;
            for (int k = i; k < j; k++) {
                int cost = dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1];
                if (cost < dp[i][j]) dp[i][j] = cost;
            }
        }
    return dp[0][n - 1];
}`,
`static int MatrixChain(int[] p) {
    int n = p.Length - 1; int[,] dp = new int[n, n];
    for (int len = 2; len <= n; len++)
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1; dp[i, j] = int.MaxValue / 2;
            for (int k = i; k < j; k++)
                dp[i, j] = Math.Min(dp[i, j], dp[i, k] + dp[k + 1, j] + p[i] * p[k + 1] * p[j + 1]);
        }
    return dp[0, n - 1];
}`,
`static int matrixChain(int[] p) {
    int n = p.length - 1; int[][] dp = new int[n][n];
    for (int len = 2; len <= n; len++)
        for (int i = 0; i <= n - len; i++) {
            int j = i + len - 1; dp[i][j] = Integer.MAX_VALUE / 2;
            for (int k = i; k < j; k++)
                dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + p[i] * p[k + 1] * p[j + 1]);
        }
    return dp[0][n - 1];
}`
  ),

  'longest-palindromic-subsequence': c(
`def longest_pal_subseq(s):
    n = len(s)
    dp = [[0] * n for _ in range(n)]
    for i in range(n - 1, -1, -1):
        dp[i][i] = 1
        for j in range(i + 1, n):
            if s[i] == s[j]:
                dp[i][j] = 2 + dp[i + 1][j - 1]
            else:
                dp[i][j] = max(dp[i + 1][j], dp[i][j - 1])
    return dp[0][n - 1]`,
`fn longest_pal_subseq(s: &str) -> usize {
    let b = s.as_bytes(); let n = b.len();
    let mut dp = vec![vec![0usize; n]; n];
    for i in (0..n).rev() {
        dp[i][i] = 1;
        for j in i + 1..n {
            dp[i][j] = if b[i] == b[j] { 2 + dp[i + 1][j - 1] }
                else { dp[i + 1][j].max(dp[i][j - 1]) };
        }
    }
    dp[0][n - 1]
}`,
`int longest_pal_subseq(const char* s) {
    int n = (int)strlen(s), dp[n][n]; memset(dp, 0, sizeof(dp));
    for (int i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (int j = i + 1; j < n; j++)
            dp[i][j] = (s[i] == s[j]) ? 2 + dp[i + 1][j - 1]
                : (dp[i + 1][j] > dp[i][j - 1] ? dp[i + 1][j] : dp[i][j - 1]);
    }
    return dp[0][n - 1];
}`,
`static int LongestPalSubseq(string s) {
    int n = s.Length; int[,] dp = new int[n, n];
    for (int i = n - 1; i >= 0; i--) {
        dp[i, i] = 1;
        for (int j = i + 1; j < n; j++)
            dp[i, j] = s[i] == s[j] ? 2 + dp[i + 1, j - 1] : Math.Max(dp[i + 1, j], dp[i, j - 1]);
    }
    return dp[0, n - 1];
}`,
`static int longestPalSubseq(String s) {
    int n = s.length(); int[][] dp = new int[n][n];
    for (int i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (int j = i + 1; j < n; j++)
            dp[i][j] = s.charAt(i) == s.charAt(j) ? 2 + dp[i + 1][j - 1] : Math.max(dp[i + 1][j], dp[i][j - 1]);
    }
    return dp[0][n - 1];
}`
  ),

  'wildcard-regex-matching': c(
`def is_match(s, p):
    m, n = len(s), len(p)
    dp = [[False] * (n + 1) for _ in range(m + 1)]
    dp[0][0] = True
    for j in range(1, n + 1):
        if p[j - 1] == '*': dp[0][j] = dp[0][j - 1]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if p[j - 1] == '*':
                dp[i][j] = dp[i][j - 1] or dp[i - 1][j]
            elif p[j - 1] in ('?', s[i - 1]):
                dp[i][j] = dp[i - 1][j - 1]
    return dp[m][n]`,
`fn is_match(s: &str, p: &str) -> bool {
    let (sb, pb) = (s.as_bytes(), p.as_bytes());
    let (m, n) = (sb.len(), pb.len());
    let mut dp = vec![vec![false; n + 1]; m + 1];
    dp[0][0] = true;
    for j in 1..=n { if pb[j - 1] == b'*' { dp[0][j] = dp[0][j - 1]; } }
    for i in 1..=m {
        for j in 1..=n {
            if pb[j - 1] == b'*' { dp[i][j] = dp[i][j - 1] || dp[i - 1][j]; }
            else if pb[j - 1] == b'?' || pb[j - 1] == sb[i - 1] { dp[i][j] = dp[i - 1][j - 1]; }
        }
    }
    dp[m][n]
}`,
`int is_match(const char* s, const char* p) {
    int m = (int)strlen(s), n = (int)strlen(p), dp[m + 1][n + 1];
    memset(dp, 0, sizeof(dp)); dp[0][0] = 1;
    for (int j = 1; j <= n; j++) if (p[j - 1] == '*') dp[0][j] = dp[0][j - 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (p[j - 1] == '*') dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
            else if (p[j - 1] == '?' || p[j - 1] == s[i - 1]) dp[i][j] = dp[i - 1][j - 1];
    return dp[m][n];
}`,
`static bool IsMatch(string s, string p) {
    int m = s.Length, n = p.Length; bool[,] dp = new bool[m + 1, n + 1]; dp[0, 0] = true;
    for (int j = 1; j <= n; j++) if (p[j - 1] == '*') dp[0, j] = dp[0, j - 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (p[j - 1] == '*') dp[i, j] = dp[i, j - 1] || dp[i - 1, j];
            else if (p[j - 1] == '?' || p[j - 1] == s[i - 1]) dp[i, j] = dp[i - 1, j - 1];
    return dp[m, n];
}`,
`static boolean isMatch(String s, String p) {
    int m = s.length(), n = p.length(); boolean[][] dp = new boolean[m + 1][n + 1]; dp[0][0] = true;
    for (int j = 1; j <= n; j++) if (p.charAt(j - 1) == '*') dp[0][j] = dp[0][j - 1];
    for (int i = 1; i <= m; i++)
        for (int j = 1; j <= n; j++)
            if (p.charAt(j - 1) == '*') dp[i][j] = dp[i][j - 1] || dp[i - 1][j];
            else if (p.charAt(j - 1) == '?' || p.charAt(j - 1) == s.charAt(i - 1)) dp[i][j] = dp[i - 1][j - 1];
    return dp[m][n];
}`
  ),

  'egg-dropping': c(
`def super_egg_drop(eggs, floors):
    dp = [0] * (eggs + 1)
    moves = 0
    while dp[eggs] < floors:
        moves += 1
        for k in range(eggs, 0, -1):
            dp[k] = dp[k] + dp[k - 1] + 1
    return moves`,
`fn super_egg_drop(eggs: usize, floors: usize) -> usize {
    let mut dp = vec![0usize; eggs + 1];
    let mut moves = 0;
    while dp[eggs] < floors {
        moves += 1;
        for k in (1..=eggs).rev() {
            dp[k] = dp[k] + dp[k - 1] + 1;
        }
    }
    moves
}`,
`int super_egg_drop(int eggs, int floors) {
    int dp[eggs + 1]; memset(dp, 0, sizeof(dp));
    int moves = 0;
    while (dp[eggs] < floors) {
        moves++;
        for (int k = eggs; k >= 1; k--) {
            dp[k] = dp[k] + dp[k - 1] + 1;
        }
    }
    return moves;
}`,
`static int SuperEggDrop(int eggs, int floors) {
    int[] dp = new int[eggs + 1];
    int moves = 0;
    while (dp[eggs] < floors) {
        moves++;
        for (int k = eggs; k >= 1; k--) {
            dp[k] = dp[k] + dp[k - 1] + 1;
        }
    }
    return moves;
}`,
`static int superEggDrop(int eggs, int floors) {
    int[] dp = new int[eggs + 1];
    int moves = 0;
    while (dp[eggs] < floors) {
        moves++;
        for (int k = eggs; k >= 1; k--) {
            dp[k] = dp[k] + dp[k - 1] + 1;
        }
    }
    return moves;
}`
  ),

  'burst-balloons': c(
`def max_coins(nums):
    a = [1] + nums + [1]
    n = len(a)
    dp = [[0] * n for _ in range(n)]
    for length in range(2, n):
        for l in range(0, n - length):
            r = l + length
            for k in range(l + 1, r):
                coins = a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]
                dp[l][r] = max(dp[l][r], coins)
    return dp[0][n - 1]`,
`fn max_coins(nums: &[i32]) -> i32 {
    let mut a = vec![1]; a.extend_from_slice(nums); a.push(1);
    let n = a.len();
    let mut dp = vec![vec![0; n]; n];
    for len in 2..n {
        for l in 0..n - len {
            let r = l + len;
            for k in l + 1..r {
                dp[l][r] = dp[l][r].max(a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);
            }
        }
    }
    dp[0][n - 1]
}`,
`int max_coins(const int* nums, int m) {
    int n = m + 2, a[n], dp[n][n]; memset(dp, 0, sizeof(dp));
    a[0] = a[n - 1] = 1;
    for (int i = 0; i < m; i++) a[i + 1] = nums[i];
    for (int len = 2; len < n; len++)
        for (int l = 0; l < n - len; l++) {
            int r = l + len;
            for (int k = l + 1; k < r; k++) {
                int c = a[l] * a[k] * a[r] + dp[l][k] + dp[k][r];
                if (c > dp[l][r]) dp[l][r] = c;
            }
        }
    return dp[0][n - 1];
}`,
`static int MaxCoins(int[] nums) {
    int[] a = new[] { 1 }.Concat(nums).Append(1).ToArray();
    int n = a.Length; int[,] dp = new int[n, n];
    for (int len = 2; len < n; len++)
        for (int l = 0; l < n - len; l++) {
            int r = l + len;
            for (int k = l + 1; k < r; k++)
                dp[l, r] = Math.Max(dp[l, r], a[l] * a[k] * a[r] + dp[l, k] + dp[k, r]);
        }
    return dp[0, n - 1];
}`,
`static int maxCoins(int[] nums) {
    int n = nums.length + 2; int[] a = new int[n];
    a[0] = a[n - 1] = 1; System.arraycopy(nums, 0, a, 1, nums.length);
    int[][] dp = new int[n][n];
    for (int len = 2; len < n; len++)
        for (int l = 0; l < n - len; l++) {
            int r = l + len;
            for (int k = l + 1; k < r; k++)
                dp[l][r] = Math.max(dp[l][r], a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);
        }
    return dp[0][n - 1];
}`
  ),

  'held-karp-tsp': c(
`def held_karp_tsp(dist):
    n = len(dist)
    INF = float('inf')
    dp = [[INF] * n for _ in range(1 << n)]
    dp[1][0] = 0
    for mask in range(1 << n):
        for u in range(n):
            if not (mask & (1 << u)) or dp[mask][u] == INF: continue
            for v in range(n):
                if mask & (1 << v): continue
                nm = mask | (1 << v)
                dp[nm][v] = min(dp[nm][v], dp[mask][u] + dist[u][v])
    full = (1 << n) - 1
    return min(dp[full][u] + dist[u][0] for u in range(1, n))`,
`fn held_karp_tsp(dist: &[Vec<i32>]) -> i32 {
    let (n, inf) = (dist.len(), i32::MAX / 2);
    let mut dp = vec![vec![inf; n]; 1 << n];
    dp[1][0] = 0;
    for mask in 0..(1 << n) {
        for u in 0..n {
            if (mask & (1 << u)) == 0 || dp[mask][u] == inf { continue; }
            for v in 0..n {
                if (mask & (1 << v)) == 0 {
                    let nm = mask | (1 << v);
                    dp[nm][v] = dp[nm][v].min(dp[mask][u] + dist[u][v]);
                }
            }
        }
    }
    let full = (1 << n) - 1;
    (1..n).map(|u| dp[full][u] + dist[u][0]).min().unwrap()
}`,
`int held_karp(int n, int dist[n][n]) {
    int dp[1 << n][n];
    for (int m = 0; m < (1 << n); m++) for (int u = 0; u < n; u++) dp[m][u] = 1e9;
    dp[1][0] = 0;
    for (int m = 0; m < (1 << n); m++)
        for (int u = 0; u < n; u++) if ((m & (1 << u)) && dp[m][u] < 1e9)
            for (int v = 0; v < n; v++) if (!(m & (1 << v))) {
                int cand = dp[m][u] + dist[u][v];
                if (cand < dp[m | (1 << v)][v]) dp[m | (1 << v)][v] = cand;
            }
    int full = (1 << n) - 1, ans = 1e9;
    for (int u = 1; u < n; u++) if (dp[full][u] + dist[u][0] < ans) ans = dp[full][u] + dist[u][0];
    return ans;
}`,
`static int HeldKarp(int[,] dist) {
    int n = dist.GetLength(0), full = (1 << n) - 1, inf = int.MaxValue / 2;
    int[,] dp = new int[1 << n, n];
    for (int m = 0; m <= full; m++) for (int u = 0; u < n; u++) dp[m, u] = inf;
    dp[1, 0] = 0;
    for (int m = 0; m <= full; m++)
        for (int u = 0; u < n; u++) if ((m & (1 << u)) != 0 && dp[m, u] < inf)
            for (int v = 0; v < n; v++) if ((m & (1 << v)) == 0)
                dp[m | (1 << v), v] = Math.Min(dp[m | (1 << v), v], dp[m, u] + dist[u, v]);
    int ans = inf;
    for (int u = 1; u < n; u++) ans = Math.Min(ans, dp[full, u] + dist[u, 0]);
    return ans;
}`,
`static int heldKarp(int[][] dist) {
    int n = dist.length, full = (1 << n) - 1, inf = Integer.MAX_VALUE / 2;
    int[][] dp = new int[1 << n][n];
    for (int[] row : dp) Arrays.fill(row, inf);
    dp[1][0] = 0;
    for (int m = 0; m <= full; m++)
        for (int u = 0; u < n; u++) if ((m & (1 << u)) != 0 && dp[m][u] < inf)
            for (int v = 0; v < n; v++) if ((m & (1 << v)) == 0)
                dp[m | (1 << v)][v] = Math.min(dp[m | (1 << v)][v], dp[m][u] + dist[u][v]);
    int ans = inf;
    for (int u = 1; u < n; u++) ans = Math.min(ans, dp[full][u] + dist[u][0]);
    return ans;
}`
  ),

  'house-robber': c(
`def house_robber(nums):
    prev2 = prev1 = 0
    for money in nums:
        cur = max(prev1, prev2 + money)
        prev2, prev1 = prev1, cur
    return prev1`,
`fn house_robber(nums: &[i32]) -> i32 {
    let (mut prev2, mut prev1) = (0, 0);
    for &money in nums {
        let cur = prev1.max(prev2 + money);
        prev2 = prev1;
        prev1 = cur;
    }
    prev1
}`,
`int house_robber(const int* nums, int n) {
    int prev2 = 0, prev1 = 0;
    for (int i = 0; i < n; i++) {
        int take = prev2 + nums[i];
        int cur = take > prev1 ? take : prev1;
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
`static int HouseRobber(int[] nums) {
    int prev2 = 0, prev1 = 0;
    foreach (int money in nums) {
        int cur = Math.Max(prev1, prev2 + money);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`,
`static int houseRobber(int[] nums) {
    int prev2 = 0, prev1 = 0;
    for (int money : nums) {
        int cur = Math.max(prev1, prev2 + money);
        prev2 = prev1;
        prev1 = cur;
    }
    return prev1;
}`
  ),

  'word-break': c(
`def word_break(s, word_dict):
    words = set(word_dict)
    n = len(s)
    dp = [False] * (n + 1)
    dp[0] = True
    for i in range(1, n + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[n]`,
`use std::collections::HashSet;

fn word_break(s: &str, dict: &[&str]) -> bool {
    let words: HashSet<&str> = dict.iter().copied().collect();
    let n = s.len();
    let mut dp = vec![false; n + 1];
    dp[0] = true;
    for i in 1..=n {
        for j in 0..i {
            if dp[j] && words.contains(&s[j..i]) { dp[i] = true; break; }
        }
    }
    dp[n]
}`,
`int word_break(const char* s, const char** dict, int d) {
    int n = (int)strlen(s), dp[n + 1]; memset(dp, 0, sizeof(dp));
    dp[0] = 1;
    for (int i = 1; i <= n; i++)
        for (int j = 0; j < i && !dp[i]; j++)
            if (dp[j])
                for (int k = 0; k < d; k++)
                    if ((int)strlen(dict[k]) == i - j && strncmp(s + j, dict[k], i - j) == 0)
                        dp[i] = 1;
    return dp[n];
}`,
`static bool WordBreak(string s, IEnumerable<string> dict) {
    var words = new HashSet<string>(dict);
    bool[] dp = new bool[s.Length + 1]; dp[0] = true;
    for (int i = 1; i <= s.Length; i++)
        for (int j = 0; j < i; j++)
            if (dp[j] && words.Contains(s[j..i])) { dp[i] = true; break; }
    return dp[s.Length];
}`,
`static boolean wordBreak(String s, List<String> dict) {
    Set<String> words = new HashSet<>(dict);
    boolean[] dp = new boolean[s.length() + 1]; dp[0] = true;
    for (int i = 1; i <= s.length(); i++)
        for (int j = 0; j < i; j++)
            if (dp[j] && words.contains(s.substring(j, i))) { dp[i] = true; break; }
    return dp[s.length()];
}`
  ),

  'activity-selection': c(
`def activity_selection(intervals):
    intervals = sorted(intervals, key=lambda x: x[1])
    chosen, last_end = [], float('-inf')
    for start, end in intervals:
        if start >= last_end:
            chosen.append((start, end))
            last_end = end
    return chosen`,
`fn activity_selection(mut intervals: Vec<(i32, i32)>) -> Vec<(i32, i32)> {
    intervals.sort_by_key(|x| x.1);
    let (mut chosen, mut last_end) = (Vec::new(), i32::MIN);
    for (start, end) in intervals {
        if start >= last_end {
            chosen.push((start, end));
            last_end = end;
        }
    }
    chosen
}`,
`int activity_selection(int iv[][2], int n) {
    int count = 0, last_end = -1000000000;
    for (int i = 0; i < n; i++) {
        if (iv[i][0] >= last_end) {
            count++;
            last_end = iv[i][1];
        }
    }
    return count;
}`,
`static int ActivitySelection((int s, int e)[] iv) {
    Array.Sort(iv, (a, b) => a.e.CompareTo(b.e));
    int count = 0, lastEnd = int.MinValue;
    foreach (var (s, e) in iv) {
        if (s >= lastEnd) { count++; lastEnd = e; }
    }
    return count;
}`,
`static int activitySelection(int[][] iv) {
    Arrays.sort(iv, Comparator.comparingInt(a -> a[1]));
    int count = 0, lastEnd = Integer.MIN_VALUE;
    for (int[] a : iv) {
        if (a[0] >= lastEnd) { count++; lastEnd = a[1]; }
    }
    return count;
}`
  ),

  'fractional-knapsack': c(
`def fractional_knapsack(items, cap):
    items = sorted(items, key=lambda it: it[1] / it[0], reverse=True)
    value = 0.0
    for w, v in items:
        if cap == 0: break
        take = min(w, cap)
        value += take * (v / w)
        cap -= take
    return value`,
`fn fractional_knapsack(mut items: Vec<(f64, f64)>, mut cap: f64) -> f64 {
    items.sort_by(|a, b| (b.1 / b.0).partial_cmp(&(a.1 / a.0)).unwrap());
    let mut value = 0.0;
    for (w, v) in items {
        if cap <= 0.0 { break; }
        let take = w.min(cap);
        value += take * (v / w);
        cap -= take;
    }
    value
}`,
`double fractional_knapsack(double w[], double v[], int n, double cap) {
    double value = 0.0;
    for (int i = 0; i < n && cap > 0; i++) {
        double take = w[i] < cap ? w[i] : cap;
        value += take * (v[i] / w[i]);
        cap -= take;
    }
    return value;
}`,
`static double FractionalKnapsack((double w, double v)[] items, double cap) {
    Array.Sort(items, (a, b) => (b.v / b.w).CompareTo(a.v / a.w));
    double value = 0;
    foreach (var (w, v) in items) {
        if (cap <= 0) break;
        double take = Math.Min(w, cap);
        value += take * (v / w);
        cap -= take;
    }
    return value;
}`,
`static double fractionalKnapsack(double[][] items, double cap) {
    Arrays.sort(items, (a, b) -> Double.compare(b[1] / b[0], a[1] / a[0]));
    double value = 0;
    for (double[] it : items) {
        if (cap <= 0) break;
        double take = Math.min(it[0], cap);
        value += take * (it[1] / it[0]);
        cap -= take;
    }
    return value;
}`
  ),

  'huffman-coding': c(
`import heapq

def huffman_tree(freqs):
    pq = [(f, i, None, None) for i, f in enumerate(freqs)]
    heapq.heapify(pq)
    uid = len(freqs)
    while len(pq) > 1:
        f1, _, l, _ = heapq.heappop(pq)
        f2, _, r, _ = heapq.heappop(pq)
        heapq.heappush(pq, (f1 + f2, uid, l, r))
        uid += 1
    return pq[0]`,
`use std::cmp::Reverse;
use std::collections::BinaryHeap;

fn huffman_cost(freqs: &[u64]) -> u64 {
    let mut pq: BinaryHeap<Reverse<u64>> = freqs.iter().map(|&f| Reverse(f)).collect();
    let mut total = 0;
    while pq.len() > 1 {
        let Reverse(a) = pq.pop().unwrap();
        let Reverse(b) = pq.pop().unwrap();
        total += a + b;
        pq.push(Reverse(a + b));
    }
    total
}`,
`void huffman_merge(int* pq, int* n) {
    int a = pq[0]; pq[0] = pq[--(*n)];
    int b = pq[0]; pq[0] = pq[--(*n)];
    pq[(*n)++] = a + b;
}`,
`static int HuffmanCost(int[] freqs) {
    var pq = new PriorityQueue<int, int>();
    foreach (int f in freqs) pq.Enqueue(f, f);
    int total = 0;
    while (pq.Count > 1) {
        int a = pq.Dequeue(), b = pq.Dequeue();
        total += a + b;
        pq.Enqueue(a + b, a + b);
    }
    return total;
}`,
`static int huffmanCost(int[] freqs) {
    PriorityQueue<Integer> pq = new PriorityQueue<>();
    for (int f : freqs) pq.add(f);
    int total = 0;
    while (pq.size() > 1) {
        int a = pq.poll(), b = pq.poll();
        total += a + b;
        pq.add(a + b);
    }
    return total;
}`
  ),

  'job-sequencing-deadlines': c(
`def job_sequencing(jobs):
    jobs = sorted(jobs, key=lambda j: j[2], reverse=True)
    max_d = max(j[1] for j in jobs)
    slots = [None] * (max_d + 1)
    profit = 0
    for jid, deadline, p in jobs:
        for d in range(deadline, 0, -1):
            if slots[d] is None:
                slots[d] = jid
                profit += p
                break
    return profit, slots[1:]`,
`fn job_sequencing(mut jobs: Vec<(usize, i32)>) -> i32 {
    jobs.sort_by(|a, b| b.1.cmp(&a.1));
    let max_d = jobs.iter().map(|j| j.0).max().unwrap_or(0);
    let mut used = vec![false; max_d + 1];
    let mut profit = 0;
    for (deadline, p) in jobs {
        for d in (1..=deadline).rev() {
            if !used[d] { used[d] = true; profit += p; break; }
        }
    }
    profit
}`,
`int job_sequencing(int dl[], int pr[], int n, int max_d) {
    int used[max_d + 1]; memset(used, 0, sizeof(used));
    int profit = 0;
    for (int i = 0; i < n; i++) {
        for (int d = dl[i]; d >= 1; d--) {
            if (!used[d]) { used[d] = 1; profit += pr[i]; break; }
        }
    }
    return profit;
}`,
`static int JobSequencing((int d, int p)[] jobs) {
    Array.Sort(jobs, (a, b) => b.p.CompareTo(a.p));
    int maxD = jobs.Max(j => j.d), profit = 0;
    bool[] used = new bool[maxD + 1];
    foreach (var (dl, p) in jobs)
        for (int d = dl; d >= 1; d--)
            if (!used[d]) { used[d] = true; profit += p; break; }
    return profit;
}`,
`static int jobSequencing(int[][] jobs) {
    Arrays.sort(jobs, (a, b) -> Integer.compare(b[1], a[1]));
    int maxD = 0; for (int[] j : jobs) maxD = Math.max(maxD, j[0]);
    boolean[] used = new boolean[maxD + 1]; int profit = 0;
    for (int[] j : jobs)
        for (int d = j[0]; d >= 1; d--)
            if (!used[d]) { used[d] = true; profit += j[1]; break; }
    return profit;
}`
  ),

  'gas-station': c(
`def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    tank = start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            start = i + 1
            tank = 0
    return start`,
`fn can_complete_circuit(gas: &[i32], cost: &[i32]) -> i32 {
    let (mut total, mut tank, mut start) = (0, 0, 0);
    for i in 0..gas.len() {
        let diff = gas[i] - cost[i];
        total += diff;
        tank += diff;
        if tank < 0 { start = i + 1; tank = 0; }
    }
    if total >= 0 { start as i32 } else { -1 }
}`,
`int can_complete_circuit(const int* gas, const int* cost, int n) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < n; i++) {
        int diff = gas[i] - cost[i];
        total += diff; tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
}`,
`static int CanCompleteCircuit(int[] gas, int[] cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.Length; i++) {
        int diff = gas[i] - cost[i];
        total += diff; tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
}`,
`static int canCompleteCircuit(int[] gas, int[] cost) {
    int total = 0, tank = 0, start = 0;
    for (int i = 0; i < gas.length; i++) {
        int diff = gas[i] - cost[i];
        total += diff; tank += diff;
        if (tank < 0) { start = i + 1; tank = 0; }
    }
    return total >= 0 ? start : -1;
}`
  ),

  'jump-game': c(
`def can_jump(nums):
    farthest = 0
    for i, step in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + step)
    return True`,
`fn can_jump(nums: &[usize]) -> bool {
    let mut farthest = 0;
    for (i, &step) in nums.iter().enumerate() {
        if i > farthest {
            return false;
        }
        farthest = farthest.max(i + step);
    }
    true
}`,
`int can_jump(const int* nums, int n) {
    int farthest = 0;
    for (int i = 0; i < n; i++) {
        if (i > farthest) return 0;
        if (i + nums[i] > farthest) farthest = i + nums[i];
    }
    return 1;
}`,
`static bool CanJump(int[] nums) {
    int farthest = 0;
    for (int i = 0; i < nums.Length; i++) {
        if (i > farthest) return false;
        farthest = Math.Max(farthest, i + nums[i]);
    }
    return true;
}`,
`static boolean canJump(int[] nums) {
    int farthest = 0;
    for (int i = 0; i < nums.length; i++) {
        if (i > farthest) return false;
        farthest = Math.max(farthest, i + nums[i]);
    }
    return true;
}`
  ),

  'n-queens': c(
`def solve_n_queens(n):
    cols, d1, d2, count = set(), set(), set(), 0
    def dfs(r):
        nonlocal count
        if r == n: count += 1; return
        for c in range(n):
            if c in cols or (r - c) in d1 or (r + c) in d2: continue
            cols.add(c); d1.add(r - c); d2.add(r + c)
            dfs(r + 1)
            cols.remove(c); d1.remove(r - c); d2.remove(r + c)
    dfs(0)
    return count`,
`fn n_queens(r: usize, n: usize, cols: u32, d1: u32, d2: u32) -> usize {
    if r == n { return 1; }
    let mut count = 0;
    for c in 0..n {
        let (cm, m1, m2) = (1u32 << c, 1u32 << (r + n - c), 1u32 << (r + c));
        if (cols & cm) != 0 || (d1 & m1) != 0 || (d2 & m2) != 0 { continue; }
        count += n_queens(r + 1, n, cols | cm, d1 | m1, d2 | m2);
    }
    count
}`,
`int n_queens(int r, int n, int cols, int d1, int d2) {
    if (r == n) return 1;
    int count = 0;
    for (int c = 0; c < n; c++) {
        int cm = 1 << c, m1 = 1 << (r - c + n), m2 = 1 << (r + c);
        if ((cols & cm) || (d1 & m1) || (d2 & m2)) continue;
        count += n_queens(r + 1, n, cols | cm, d1 | m1, d2 | m2);
    }
    return count;
}`,
`static int NQueens(int r, int n, int cols, int d1, int d2) {
    if (r == n) return 1;
    int count = 0;
    for (int c = 0; c < n; c++) {
        int cm = 1 << c, m1 = 1 << (r - c + n), m2 = 1 << (r + c);
        if ((cols & cm) != 0 || (d1 & m1) != 0 || (d2 & m2) != 0) continue;
        count += NQueens(r + 1, n, cols | cm, d1 | m1, d2 | m2);
    }
    return count;
}`,
`static int nQueens(int r, int n, int cols, int d1, int d2) {
    if (r == n) return 1;
    int count = 0;
    for (int c = 0; c < n; c++) {
        int cm = 1 << c, m1 = 1 << (r - c + n), m2 = 1 << (r + c);
        if ((cols & cm) != 0 || (d1 & m1) != 0 || (d2 & m2) != 0) continue;
        count += nQueens(r + 1, n, cols | cm, d1 | m1, d2 | m2);
    }
    return count;
}`
  ),

  'sudoku-solver': c(
`def solve_sudoku(board):
    for r in range(9):
        for c in range(9):
            if board[r][c] == 0:
                for val in range(1, 10):
                    if is_safe(board, r, c, val):
                        board[r][c] = val
                        if solve_sudoku(board): return True
                        board[r][c] = 0
                return False
    return True`,
`fn solve_sudoku(b: &mut [[u8; 9]; 9]) -> bool {
    for r in 0..9 {
        for c in 0..9 {
            if b[r][c] == 0 {
                for v in 1..=9 {
                    if is_safe(b, r, c, v) {
                        b[r][c] = v;
                        if solve_sudoku(b) { return true; }
                        b[r][c] = 0;
                    }
                }
                return false;
            }
        }
    }
    true
}`,
`int solve_sudoku(int b[9][9]) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (b[r][c] == 0) {
                for (int v = 1; v <= 9; v++) {
                    if (is_safe(b, r, c, v)) {
                        b[r][c] = v;
                        if (solve_sudoku(b)) return 1;
                        b[r][c] = 0;
                    }
                }
                return 0;
            }
    return 1;
}`,
`static bool SolveSudoku(int[,] b) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (b[r, c] == 0) {
                for (int v = 1; v <= 9; v++) {
                    if (IsSafe(b, r, c, v)) {
                        b[r, c] = v;
                        if (SolveSudoku(b)) return true;
                        b[r, c] = 0;
                    }
                }
                return false;
            }
    return true;
}`,
`static boolean solveSudoku(int[][] b) {
    for (int r = 0; r < 9; r++)
        for (int c = 0; c < 9; c++)
            if (b[r][c] == 0) {
                for (int v = 1; v <= 9; v++) {
                    if (isSafe(b, r, c, v)) {
                        b[r][c] = v;
                        if (solveSudoku(b)) return true;
                        b[r][c] = 0;
                    }
                }
                return false;
            }
    return true;
}`
  ),

  'rat-in-a-maze': c(
`def rat_maze(maze, r, c, path, paths):
    n = len(maze)
    if r < 0 or c < 0 or r >= n or c >= n or maze[r][c] == 0:
        return
    if r == n - 1 and c == n - 1:
        paths.append(path); return
    maze[r][c] = 0
    for dr, dc, ch in [(1,0,'D'), (0,1,'R'), (-1,0,'U'), (0,-1,'L')]:
        rat_maze(maze, r + dr, c + dc, path + ch, paths)
    maze[r][c] = 1`,
`fn rat_maze(m: &mut [Vec<u8>], r: isize, c: isize, path: &mut String, out: &mut Vec<String>) {
    let n = m.len() as isize;
    if r < 0 || c < 0 || r >= n || c >= n || m[r as usize][c as usize] == 0 { return; }
    if r == n - 1 && c == n - 1 { out.push(path.clone()); return; }
    m[r as usize][c as usize] = 0;
    for (dr, dc, ch) in [(1,0,'D'), (0,1,'R'), (-1,0,'U'), (0,-1,'L')] {
        path.push(ch); rat_maze(m, r + dr, c + dc, path, out); path.pop();
    }
    m[r as usize][c as usize] = 1;
}`,
`int rat_maze(int n, int m[n][n], int r, int c) {
    if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] == 0) return 0;
    if (r == n - 1 && c == n - 1) return 1;
    m[r][c] = 0;
    int ok = rat_maze(n, m, r + 1, c) || rat_maze(n, m, r, c + 1)
          || rat_maze(n, m, r - 1, c) || rat_maze(n, m, r, c - 1);
    m[r][c] = 1;
    return ok;
}`,
`static bool RatMaze(int[][] m, int r, int c) {
    int n = m.Length;
    if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] == 0) return false;
    if (r == n - 1 && c == n - 1) return true;
    m[r][c] = 0;
    bool ok = RatMaze(m, r + 1, c) || RatMaze(m, r, c + 1) || RatMaze(m, r - 1, c) || RatMaze(m, r, c - 1);
    m[r][c] = 1;
    return ok;
}`,
`static boolean ratMaze(int[][] m, int r, int c) {
    int n = m.length;
    if (r < 0 || c < 0 || r >= n || c >= n || m[r][c] == 0) return false;
    if (r == n - 1 && c == n - 1) return true;
    m[r][c] = 0;
    boolean ok = ratMaze(m, r + 1, c) || ratMaze(m, r, c + 1) || ratMaze(m, r - 1, c) || ratMaze(m, r, c - 1);
    m[r][c] = 1;
    return ok;
}`
  ),

  'knights-tour': c(
`MOVES = [(2,1),(1,2),(-1,2),(-2,1),(-2,-1),(-1,-2),(1,-2),(2,-1)]

def knights_tour(board, r, c, step, n):
    if step == n * n:
        return True
    nxt = [(r + dr, c + dc) for dr, dc in MOVES
           if 0 <= r + dr < n and 0 <= c + dc < n and board[r + dr][c + dc] == -1]
    nxt.sort(key=lambda p: sum(0 <= p[0]+dr < n and 0 <= p[1]+dc < n and board[p[0]+dr][p[1]+dc] == -1 for dr, dc in MOVES))
    for nr, nc in nxt:
        board[nr][nc] = step
        if knights_tour(board, nr, nc, step + 1, n): return True
        board[nr][nc] = -1
    return False`,
`const MOVES: [(isize, isize); 8] = [(2,1),(1,2),(-1,2),(-2,1),(-2,-1),(-1,-2),(1,-2),(2,-1)];

fn knights_tour(b: &mut [Vec<i32>], r: isize, c: isize, step: i32) -> bool {
    let n = b.len() as isize;
    if step == n * n { return true; }
    for (dr, dc) in MOVES {
        let (nr, nc) = (r + dr, c + dc);
        if nr >= 0 && nc >= 0 && nr < n && nc < n && b[nr as usize][nc as usize] == -1 {
            b[nr as usize][nc as usize] = step;
            if knights_tour(b, nr, nc, step + 1) { return true; }
            b[nr as usize][nc as usize] = -1;
        }
    }
    false
}`,
`int knights_tour(int n, int b[n][n], int r, int c, int step) {
    static int dr[8] = {2,1,-1,-2,-2,-1,1,2}, dc[8] = {1,2,2,1,-1,-2,-2,-1};
    if (step == n * n) return 1;
    for (int k = 0; k < 8; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && b[nr][nc] == -1) {
            b[nr][nc] = step;
            if (knights_tour(n, b, nr, nc, step + 1)) return 1;
            b[nr][nc] = -1;
        }
    }
    return 0;
}`,
`static bool KnightsTour(int[,] b, int r, int c, int step, int n) {
    int[] dr = { 2, 1, -1, -2, -2, -1, 1, 2 }, dc = { 1, 2, 2, 1, -1, -2, -2, -1 };
    if (step == n * n) return true;
    for (int k = 0; k < 8; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && b[nr, nc] == -1) {
            b[nr, nc] = step;
            if (KnightsTour(b, nr, nc, step + 1, n)) return true;
            b[nr, nc] = -1;
        }
    }
    return false;
}`,
`static boolean knightsTour(int[][] b, int r, int c, int step, int n) {
    int[] dr = {2, 1, -1, -2, -2, -1, 1, 2}, dc = {1, 2, 2, 1, -1, -2, -2, -1};
    if (step == n * n) return true;
    for (int k = 0; k < 8; k++) {
        int nr = r + dr[k], nc = c + dc[k];
        if (nr >= 0 && nc >= 0 && nr < n && nc < n && b[nr][nc] == -1) {
            b[nr][nc] = step;
            if (knightsTour(b, nr, nc, step + 1, n)) return true;
            b[nr][nc] = -1;
        }
    }
    return false;
}`
  ),

  'm-coloring': c(
`def m_coloring(graph, m, n):
    color = [0] * n
    def safe(u, c):
        return all(color[v] != c for v in graph[u])
    def dfs(u):
        if u == n: return True
        for c in range(1, m + 1):
            if safe(u, c):
                color[u] = c
                if dfs(u + 1): return True
                color[u] = 0
        return False
    return color if dfs(0) else None`,
`fn m_color(u: usize, g: &[Vec<usize>], m: u8, color: &mut [u8]) -> bool {
    if u == g.len() { return true; }
    for c in 1..=m {
        if g[u].iter().all(|&v| color[v] != c) {
            color[u] = c;
            if m_color(u + 1, g, m, color) { return true; }
            color[u] = 0;
        }
    }
    false
}`,
`int m_color(int u, int n, int** g, int* deg, int m, int* color) {
    if (u == n) return 1;
    for (int c = 1; c <= m; c++) {
        int ok = 1;
        for (int i = 0; i < deg[u]; i++) if (color[g[u][i]] == c) ok = 0;
        if (ok) {
            color[u] = c;
            if (m_color(u + 1, n, g, deg, m, color)) return 1;
            color[u] = 0;
        }
    }
    return 0;
}`,
`static bool MColor(int u, List<int>[] g, int m, int[] color) {
    if (u == g.Length) return true;
    for (int c = 1; c <= m; c++) {
        if (g[u].All(v => color[v] != c)) {
            color[u] = c;
            if (MColor(u + 1, g, m, color)) return true;
            color[u] = 0;
        }
    }
    return false;
}`,
`static boolean mColor(int u, List<List<Integer>> g, int m, int[] color) {
    if (u == g.size()) return true;
    for (int c = 1; c <= m; c++) {
        boolean ok = true;
        for (int v : g.get(u)) if (color[v] == c) { ok = false; break; }
        if (ok) {
            color[u] = c;
            if (mColor(u + 1, g, m, color)) return true;
            color[u] = 0;
        }
    }
    return false;
}`
  ),

  'subsets-permutations-heaps': c(
`def heaps_permute(a, k, out):
    if k == 1:
        out.append(a[:]); return
    heaps_permute(a, k - 1, out)
    for i in range(k - 1):
        if k % 2 == 0:
            a[i], a[k - 1] = a[k - 1], a[i]
        else:
            a[0], a[k - 1] = a[k - 1], a[0]
        heaps_permute(a, k - 1, out)`,
`fn heaps_permute(a: &mut [i32], k: usize, out: &mut Vec<Vec<i32>>) {
    if k == 1 { out.push(a.to_vec()); return; }
    heaps_permute(a, k - 1, out);
    for i in 0..k - 1 {
        if k % 2 == 0 { a.swap(i, k - 1); } else { a.swap(0, k - 1); }
        heaps_permute(a, k - 1, out);
    }
}`,
`void heaps_permute(int* a, int k, int n) {
    if (k == 1) { emit(a, n); return; }
    heaps_permute(a, k - 1, n);
    for (int i = 0; i < k - 1; i++) {
        int j = (k % 2 == 0) ? i : 0;
        int t = a[j]; a[j] = a[k - 1]; a[k - 1] = t;
        heaps_permute(a, k - 1, n);
    }
}`,
`static void HeapsPermute(int[] a, int k, List<int[]> outList) {
    if (k == 1) { outList.Add((int[])a.Clone()); return; }
    HeapsPermute(a, k - 1, outList);
    for (int i = 0; i < k - 1; i++) {
        int j = k % 2 == 0 ? i : 0;
        (a[j], a[k - 1]) = (a[k - 1], a[j]);
        HeapsPermute(a, k - 1, outList);
    }
}`,
`static void heapsPermute(int[] a, int k, List<int[]> out) {
    if (k == 1) { out.add(a.clone()); return; }
    heapsPermute(a, k - 1, out);
    for (int i = 0; i < k - 1; i++) {
        int j = (k % 2 == 0) ? i : 0;
        int t = a[j]; a[j] = a[k - 1]; a[k - 1] = t;
        heapsPermute(a, k - 1, out);
    }
}`
  ),
};
