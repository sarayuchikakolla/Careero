from core import *
from functools import lru_cache
import sys
sys.setrecursionlimit(10000)
YN = lambda b: "Yes" if b else "No"
def parse(s): return [list(map(int, ln.split())) for ln in s.strip().split("\n")]
def L(s): return s.split("\n")
def one(n, a): return f"{n}\n{fa(a)}"
MOD = 10**9 + 7

def climb(n):
    a, b = 1, 1
    for _ in range(n): a, b = b, a + b
    return a
add("climbing-stairs", "Climbing Stairs", "Easy", "Dynamic Programming", ["DP", "Math"],
    "You climb a staircase with `n` steps, taking 1 or 2 steps at a time. In how many distinct ways can you reach the top?",
    "A single integer `n`.", "Print the number of ways.", ["1 <= n <= 80"],
    [("2", "1+1 or 2"), ("5", "")],
    lambda s: str(climb(int(s))),
    lambda r, big: str(r.randint(1, 80)),
    hand=["1", "3", "10", "80", "45"], nsmall=3, nbig=0,
    brute=lambda s: str((lambda f: f(f, int(s)))(lambda f, n: 1 if n <= 1 else f(f, n - 1) + f(f, n - 2))) if int(s) <= 20 else str(climb(int(s))),
    hints=["ways(n) = ways(n-1) + ways(n-2): you arrive from one step below or two steps below.", "ways(80) needs a 64-bit integer."])

def rob(a):
    p = c = 0
    for x in a: p, c = c, max(c, p + x)
    return c
add("house-robber", "House Robber", "Medium", "Dynamic Programming", ["DP"],
    "Houses are in a row and house `i` holds `a[i]` money. You cannot rob two adjacent houses. Print the maximum amount you can rob.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the maximum money.", ["1 <= n <= 10^5", "0 <= a[i] <= 10^4"],
    [("4\n1 2 3 1", "Rob houses 0 and 2."), ("5\n2 7 9 3 1", "2 + 9 + 1 = 12")],
    lambda s: str(rob(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, 0, 10**4 if big else 9)))(r.randint(1, 20000 if big else 9)),
    hand=["1\n7", "2\n2 1", "3\n5 1 5", "4\n0 0 0 0"], nsmall=7, nbig=1,
    brute=lambda s: (lambda a: str(max(sum(a[i] for i in range(len(a)) if m >> i & 1) for m in range(1 << len(a)) if not (m & (m >> 1)))))(parse(s)[1]),
    hints=["best[i] = max(best[i-1], best[i-2] + a[i]). Only the last two values are needed."])

def coin_min(a, coins):
    INF = 10**9; d = [0] + [INF] * a
    for x in range(1, a + 1):
        for c in coins:
            if c <= x and d[x - c] + 1 < d[x]: d[x] = d[x - c] + 1
    return d[a] if d[a] < INF else -1
def coin_min_b(a, coins):
    seen, fr, step = {0}, [0], 0
    while fr:
        if a in seen: return step
        nxt = []
        for v in fr:
            for c in coins:
                if v + c <= a and v + c not in seen: seen.add(v + c); nxt.append(v + c)
        fr = nxt; step += 1
    return -1
add("coin-change-min-coins", "Coin Change - Minimum Coins", "Medium", "Dynamic Programming", ["DP", "Unbounded Knapsack"],
    "Given coin denominations (unlimited supply of each) and an amount, print the fewest coins needed to make that amount, or `-1` if it is impossible.",
    "Line 1: `n` and `amount`. Line 2: the `n` coin values.", "Print the minimum number of coins or `-1`.", ["1 <= n <= 12", "1 <= coin <= 10^4", "0 <= amount <= 10^4"],
    [("3 11\n1 2 5", "5 + 5 + 1"), ("1 3\n2", "Cannot make 3 with only 2s.")],
    lambda s: str(coin_min(parse(s)[0][1], parse(s)[1])),
    lambda r, big: (lambda n: f"{n} {r.randint(0, 10000 if big else 40)}\n{fa(r.sample(range(1, 10**4 if big else 15), n))}")(r.randint(1, 8 if not big else 12)),
    hand=["1 0\n1", "2 6\n1 3", "3 9\n3 6 9", "2 7\n2 4", "3 6249\n186 419 83", "2 10000\n9999 1"], nsmall=8, nbig=1,
    brute=lambda s: str(coin_min_b(parse(s)[0][1], parse(s)[1])) if parse(s)[0][1] <= 3000 else str(coin_min(parse(s)[0][1], parse(s)[1])),
    hints=["dp[x] = 1 + min(dp[x - c]) over every coin `c <= x`. Use a big sentinel for unreachable amounts."])

def coin_ways(a, coins):
    d = [1] + [0] * a
    for c in coins:
        for x in range(c, a + 1): d[x] = (d[x] + d[x - c]) % MOD
    return d[a]
def coin_ways_b(a, coins):
    @lru_cache(None)
    def f(i, rem):
        if rem == 0: return 1
        if i == len(coins) or rem < 0: return 0
        return f(i, rem - coins[i]) + f(i + 1, rem)
    return f(0, a) % MOD
add("coin-change-ways", "Coin Change - Number of Ways", "Medium", "Dynamic Programming", ["DP", "Unbounded Knapsack"],
    "Count how many different **combinations** of coins (order does not matter, unlimited supply) add up to `amount`. Print the count modulo `1000000007`.",
    "Line 1: `n` and `amount`. Line 2: the `n` distinct coin values.", "Print the number of combinations mod 1000000007.", ["1 <= n <= 50", "1 <= coin <= 5000", "0 <= amount <= 5000"],
    [("3 5\n1 2 5", "4 ways: 5, 2+2+1, 2+1+1+1, 1x5"), ("1 3\n2", "")],
    lambda s: str(coin_ways(parse(s)[0][1], parse(s)[1])),
    lambda r, big: (lambda n: f"{n} {r.randint(0, 5000 if big else 30)}\n{fa(r.sample(range(1, 5000 if big else 12), n))}")(r.randint(1, 50 if big else 5)),
    hand=["1 0\n7", "2 4\n1 2", "3 10\n2 5 3", "4 100\n1 5 10 25"], nsmall=8, nbig=1,
    brute=lambda s: str(coin_ways_b(parse(s)[0][1], tuple(parse(s)[1]))) if parse(s)[0][1] <= 60 else str(coin_ways(parse(s)[0][1], parse(s)[1])),
    hints=["Loop over coins in the OUTER loop and amounts in the inner loop: `dp[x] += dp[x - c]`. That counts combinations, not permutations."])

def lis(a):
    t = []
    for x in a:
        i = bisect.bisect_left(t, x)
        if i == len(t): t.append(x)
        else: t[i] = x
    return len(t)
add("longest-increasing-subsequence", "Longest Increasing Subsequence", "Medium", "Dynamic Programming", ["DP", "Binary Search"],
    "Print the length of the longest strictly increasing subsequence (elements need not be adjacent).",
    "Line 1: `n`. Line 2: `n` integers.", "Print the length.", ["1 <= n <= 2000", "-10^4 <= a[i] <= 10^4"],
    [("8\n10 9 2 5 3 7 101 18", "2 3 7 18 -> length 4"), ("4\n7 7 7 7", "Strictly increasing: equal values do not count.")],
    lambda s: str(lis(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, -10**4 if big else -10, 10**4 if big else 10)))(r.randint(1, 2000 if big else 10)),
    hand=["1\n5", "5\n1 2 3 4 5", "5\n5 4 3 2 1", "6\n1 3 6 7 9 4"], nsmall=7, nbig=1,
    brute=lambda s: (lambda a: str(max(len(c) for k in range(len(a) + 1) for c in itertools.combinations(a, k) if all(c[i] < c[i + 1] for i in range(len(c) - 1)))))(parse(s)[1]) if len(parse(s)[1]) <= 12 else (lambda a: str(max((lambda d: [d.__setitem__(i, 1 + max([d[j] for j in range(i) if a[j] < a[i]], default=0)) for i in range(len(a))] and max(d))([0] * len(a)), 1)))(parse(s)[1]),
    hints=["O(n^2): `dp[i] = 1 + max(dp[j])` for `j < i` with `a[j] < a[i]`.", "O(n log n): keep the smallest tail for every length and binary search it."])

def lcs(a, b):
    d = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i in range(1, len(a) + 1):
        for j in range(1, len(b) + 1):
            d[i][j] = d[i - 1][j - 1] + 1 if a[i - 1] == b[j - 1] else max(d[i - 1][j], d[i][j - 1])
    return d[-1][-1]
def subseqs(s):
    return {"".join(c) for k in range(len(s) + 1) for c in itertools.combinations(s, k)}
add("longest-common-subsequence", "Longest Common Subsequence", "Medium", "Dynamic Programming", ["DP", "Strings"],
    "Print the length of the longest subsequence that appears in both strings (characters keep their order but need not be adjacent).",
    "Line 1: string `a`. Line 2: string `b` (lowercase).", "Print the length.", ["1 <= length <= 1000"],
    [("abcde\nace", "\"ace\""), ("abc\ndef", "")],
    lambda s: str(lcs(L(s)[0], L(s)[1])),
    lambda r, big: (lambda n, m: f"{rstr(r, n, 'abc' if not big else 'abcdefgh')}\n{rstr(r, m, 'abc' if not big else 'abcdefgh')}")(r.randint(1, 1000 if big else 8), r.randint(1, 1000 if big else 8)),
    hand=["a\na", "a\nb", "abc\nabc", "abcdgh\naedfhr", "aaaa\naa"], nsmall=7, nbig=1, tl=3,
    brute=lambda s: str(max(len(x) for x in subseqs(L(s)[0]) & subseqs(L(s)[1]))) if len(L(s)[0]) <= 12 and len(L(s)[1]) <= 12 else str(lcs(L(s)[0], L(s)[1])),
    hints=["dp[i][j] = dp[i-1][j-1] + 1 if the characters match, else max(dp[i-1][j], dp[i][j-1])."])

def knap(W, w, v):
    d = [0] * (W + 1)
    for wi, vi in zip(w, v):
        for c in range(W, wi - 1, -1): d[c] = max(d[c], d[c - wi] + vi)
    return d[W]
add("knapsack-01", "0/1 Knapsack", "Medium", "Dynamic Programming", ["DP", "Knapsack"],
    "Each item can be taken at most once. Choose items with total weight at most `W` to maximise the total value. Print that maximum value.",
    "Line 1: `n` and `W`. Line 2: the `n` weights. Line 3: the `n` values.", "Print the maximum value.", ["1 <= n <= 100", "1 <= W <= 1000", "1 <= weight, value <= 1000"],
    [("3 50\n10 20 30\n60 100 120", "Take items 2 and 3 = 220."), ("2 1\n2 3\n10 20", "Nothing fits.")],
    lambda s: str(knap(parse(s)[0][1], parse(s)[1], parse(s)[2])),
    lambda r, big: (lambda n: f"{n} {r.randint(1, 1000 if big else 30)}\n{fa(arr(r, n, 1, 1000 if big else 15))}\n{fa(arr(r, n, 1, 1000 if big else 20))}")(r.randint(1, 100 if big else 8)),
    hand=["1 5\n5\n9", "1 4\n5\n9", "3 4\n1 3 4\n15 20 30", "4 7\n1 3 4 5\n1 4 5 7"], nsmall=8, nbig=1,
    brute=lambda s: (lambda W, w, v: str(max(sum(v[i] for i in range(len(w)) if m >> i & 1) for m in range(1 << len(w)) if sum(w[i] for i in range(len(w)) if m >> i & 1) <= W)))(parse(s)[0][1], parse(s)[1], parse(s)[2]) if parse(s)[0][0] <= 12 else str(knap(parse(s)[0][1], parse(s)[1], parse(s)[2])),
    hints=["dp[c] = best value with capacity c. For each item loop capacity from high to low so the item is used once."])

def edit(a, b):
    d = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        p, d[0] = d[0], i
        for j in range(1, len(b) + 1):
            t = d[j]; d[j] = min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] != b[j - 1])); p = t
    return d[-1]
def edit_b(a, b):
    @lru_cache(None)
    def f(i, j):
        if i == 0: return j
        if j == 0: return i
        if a[i - 1] == b[j - 1]: return f(i - 1, j - 1)
        return 1 + min(f(i - 1, j), f(i, j - 1), f(i - 1, j - 1))
    return f(len(a), len(b))
add("edit-distance", "Edit Distance", "Hard", "Dynamic Programming", ["DP", "Strings"],
    "Find the minimum number of operations (insert a character, delete a character, replace a character) needed to turn string `a` into string `b`.",
    "Line 1: string `a`. Line 2: string `b` (lowercase).", "Print the minimum number of operations.", ["1 <= length <= 500"],
    [("horse\nros", "horse -> rorse -> rose -> ros"), ("intention\nexecution", "")],
    lambda s: str(edit(L(s)[0], L(s)[1])),
    lambda r, big: (lambda n, m: f"{rstr(r, n, 'abcd')}\n{rstr(r, m, 'abcd')}")(r.randint(1, 500 if big else 9), r.randint(1, 500 if big else 9)),
    hand=["a\na", "a\nb", "abc\nabc", "abc\nxyz", "kitten\nsitting"], nsmall=8, nbig=1, tl=3,
    brute=lambda s: str(edit_b(L(s)[0], L(s)[1])),
    hints=["dp[i][j] = edit distance between the first i chars of `a` and first j chars of `b`.", "If the characters match, copy dp[i-1][j-1]; otherwise 1 + min(insert, delete, replace)."])

add("unique-paths", "Unique Paths in a Grid", "Medium", "Dynamic Programming", ["DP", "Combinatorics"],
    "A robot starts at the top-left of an `m x n` grid and can only move right or down. How many different paths lead to the bottom-right corner?",
    "Two integers `m` and `n`.", "Print the number of paths.", ["1 <= m, n <= 17"],
    [("3 7", "28"), ("3 2", "")],
    lambda s: str(math.comb(sum(ints(s)) - 2, ints(s)[0] - 1)),
    lambda r, big: f"{r.randint(1, 17)} {r.randint(1, 17)}",
    hand=["1 1", "1 17", "17 1", "17 17", "2 2"], nsmall=3, nbig=0,
    brute=lambda s: (lambda m, n: str((lambda d: [[d[i].__setitem__(j, 1 if i == 0 or j == 0 else d[i - 1][j] + d[i][j - 1]) for j in range(n)] for i in range(m)] and d[m - 1][n - 1])([[0] * n for _ in range(m)])))(*ints(s)))

def part(a):
    t = sum(a)
    if t % 2: return False
    d = {0}
    for x in a: d |= {y + x for y in d}
    return t // 2 in d
add("partition-equal-subset-sum", "Partition Equal Subset Sum", "Medium", "Dynamic Programming", ["DP", "Subset Sum"],
    "Can the array be split into two groups with exactly the same sum? Print `Yes` or `No`.",
    "Line 1: `n`. Line 2: `n` positive integers.", "Print `Yes` or `No`.", ["1 <= n <= 100", "1 <= a[i] <= 100"],
    [("4\n1 5 11 5", "11 = 1 + 5 + 5"), ("4\n1 2 3 5", "")],
    lambda s: YN(part(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, 1, 100 if big else 9)))(r.randint(1, 100 if big else 9)),
    hand=["1\n1", "2\n1 1", "2\n1 2", "3\n3 3 3", "5\n1 1 1 1 4"], nsmall=8, nbig=1,
    brute=lambda s: (lambda a: YN(any(sum(a[i] for i in range(len(a)) if m >> i & 1) * 2 == sum(a) for m in range(1 << len(a)))))(parse(s)[1]) if len(parse(s)[1]) <= 14 else YN(part(parse(s)[1])),
    hints=["Total must be even. Then it is a subset-sum question: can some subset reach `total / 2`?"])

def mps(g):
    r_, c = len(g), len(g[0]); d = [[0] * c for _ in range(r_)]
    for i in range(r_):
        for j in range(c):
            d[i][j] = g[i][j] + (0 if i == j == 0 else min(d[i - 1][j] if i else 10**18, d[i][j - 1] if j else 10**18))
    return d[-1][-1]
def mps_b(g, i=0, j=0):
    if i == len(g) - 1 and j == len(g[0]) - 1: return g[i][j]
    opts = []
    if i + 1 < len(g): opts.append(mps_b(g, i + 1, j))
    if j + 1 < len(g[0]): opts.append(mps_b(g, i, j + 1))
    return g[i][j] + min(opts)
add("minimum-path-sum", "Minimum Path Sum", "Medium", "Dynamic Programming", ["DP", "Matrix"],
    "Starting at the top-left of a grid of non-negative numbers, move only right or down to reach the bottom-right. Print the smallest possible sum of the numbers along the path.",
    "Line 1: `r` and `c`. Then `r` lines with `c` numbers each.", "Print the minimum path sum.", ["1 <= r, c <= 100", "0 <= cell <= 100"],
    [("3 3\n1 3 1\n1 5 1\n4 2 1", "1 -> 3 -> 1 -> 1 -> 1 = 7"), ("1 3\n1 2 3", "")],
    lambda s: str(mps(parse(s)[1:])),
    lambda r, big: (lambda R, C: f"{R} {C}\n" + "\n".join(fa(arr(r, C, 0, 100)) for _ in range(R)))(r.randint(1, 100 if big else 5), r.randint(1, 100 if big else 5)),
    hand=["1 1\n7", "2 2\n1 2\n3 4", "3 1\n1\n2\n3"], nsmall=7, nbig=1,
    brute=lambda s: str(mps_b(parse(s)[1:])) if parse(s)[0][0] * parse(s)[0][1] <= 20 else str(mps(parse(s)[1:])))

def wb(s, ws):
    d = [True] + [False] * len(s)
    for i in range(1, len(s) + 1): d[i] = any(d[i - len(w)] and s[i - len(w):i] == w for w in ws if len(w) <= i)
    return d[-1]
def wb_b(s, ws):
    if not s: return True
    return any(s.startswith(w) and wb_b(s[len(w):], ws) for w in ws)
add("word-break", "Word Break", "Medium", "Dynamic Programming", ["DP", "Strings"],
    "Given a string and a dictionary of words, can the string be split into a sequence of dictionary words (words may be reused)? Print `Yes` or `No`.",
    "Line 1: string `s`. Line 2: number of words `k`. Line 3: the `k` dictionary words.", "Print `Yes` or `No`.", ["1 <= length of s <= 300", "1 <= k <= 100", "1 <= word length <= 20"],
    [("leetcode\n2\nleet code", ""), ("catsandog\n5\ncats dog sand and cat", "")],
    lambda s: YN(wb(L(s)[0], L(s)[2].split())),
    lambda r, big: (lambda ws: (lambda sp: f"{sp}\n{len(ws)}\n{' '.join(ws)}")(("".join(r.choice(ws) for _ in range(r.randint(1, 5))) + ("" if r.random() < .6 else r.choice("ab")))))(sorted({rstr(r, r.randint(1, 3), "ab") for _ in range(r.randint(1, 5))})),
    hand=["a\n1\na", "a\n1\nb", "aaaaaaa\n2\naaaa aaa", "abcd\n4\na abc b cd"], nsmall=10, nbig=0,
    brute=lambda s: YN(wb_b(L(s)[0], L(s)[2].split())) if len(L(s)[0]) <= 16 else YN(wb(L(s)[0], L(s)[2].split())))

def jumps(a):
    n = len(a)
    if n == 1: return 0
    far = cur = j = 0
    for i in range(n - 1):
        far = max(far, i + a[i])
        if i == cur:
            if far <= i: return -1
            j += 1; cur = far
            if cur >= n - 1: return j
    return -1 if cur < n - 1 else j
def jumps_b(a):
    n = len(a); INF = 10**9; d = [INF] * n; d[0] = 0
    for i in range(n):
        if d[i] < INF:
            for k in range(1, a[i] + 1):
                if i + k < n: d[i + k] = min(d[i + k], d[i] + 1)
    return d[-1] if d[-1] < INF else -1
add("minimum-jumps", "Minimum Jumps to Reach the End", "Medium", "Greedy", ["Greedy", "DP", "Arrays"],
    "You start at index 0. From index `i` you may jump forward up to `a[i]` positions. Print the minimum number of jumps to reach the last index, or `-1` if it is impossible.",
    "Line 1: `n`. Line 2: `n` non-negative integers.", "Print the minimum jumps or `-1`.", ["1 <= n <= 10^5", "0 <= a[i] <= 1000"],
    [("5\n2 3 1 1 4", "0 -> 1 -> 4"), ("4\n3 2 1 0", "Stuck at the 0.")],
    lambda s: str(jumps(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, 0, 3 if not big else 40)))(r.randint(1, 20000 if big else 10)),
    hand=["1\n0", "2\n1 0", "2\n0 5", "3\n2 0 0", "6\n1 1 1 1 1 1"], nsmall=9, nbig=1,
    brute=lambda s: str(jumps_b(parse(s)[1])),
    hints=["Greedy BFS by levels: track the farthest index reachable with the current number of jumps."])

def mps2(a):
    best = cmax = cmin = a[0]
    for x in a[1:]:
        c = (x, cmax * x, cmin * x); cmax, cmin = max(c), min(c); best = max(best, cmax)
    return best
add("maximum-product-subarray", "Maximum Product Subarray", "Medium", "Dynamic Programming", ["DP", "Arrays"],
    "Find the contiguous non-empty subarray with the largest product and print that product.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the maximum product.", ["1 <= n <= 18", "-10 <= a[i] <= 10"],
    [("4\n2 3 -2 4", "[2,3] = 6"), ("3\n-2 0 -1", "")],
    lambda s: str(mps2(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, -10, 10)))(r.randint(1, 18 if big else 8)),
    hand=["1\n-5", "2\n-2 -3", "3\n-2 3 -4", "4\n0 0 0 0", "18\n" + " ".join(["10"] * 18), "18\n" + " ".join(["-10"] * 18)], nsmall=8, nbig=1,
    brute=lambda s: (lambda a: str(max(math.prod(a[i:j]) for i in range(len(a)) for j in range(i + 1, len(a) + 1))))(parse(s)[1]),
    hints=["A negative number can flip the smallest product into the largest. Track both the running max and running min."])
