from core import *
YN = lambda b: "Yes" if b else "No"
def parse(s):
    return [list(map(int, ln.split())) for ln in s.strip().split("\n")]
def A(r, n, lo, hi): return arr(r, n, lo, hi)
def one(n, a): return f"{n}\n{fa(a)}"
def N(r, big, small=8, large=5000): return r.randint(1, large if big else small)

# ---- Two Sum (exactly one pair guaranteed) ----
def two_sum(s):
    (n, t), a = parse(s)
    seen = {}
    for i, x in enumerate(a):
        if t - x in seen: return f"{seen[t - x]} {i}"
        seen[x] = i
def two_sum_b(s):
    (n, t), a = parse(s)
    return next(f"{i} {j}" for i in range(n) for j in range(i + 1, n) if a[i] + a[j] == t)
def gen_two_sum(r, big):
    while True:
        n = r.randint(2, 4000 if big else 8)
        a = A(r, n, -10**6 if big else -20, 10**6 if big else 20)
        i, j = sorted(r.sample(range(n), 2)); t = a[i] + a[j]
        if sum(1 for x in range(n) for y in range(x + 1, n) if a[x] + a[y] == t) == 1 if n <= 300 else (len(set(a)) == n and sum(1 for x in a if t - x in set(a) and t - x != x) == 2):
            return f"{n} {t}\n{fa(a)}"
add("two-sum", "Two Sum", "Easy", "Arrays", ["Arrays", "Hash Map"],
    "Given an array and a target, find the two different positions `i < j` whose values add up to the target. Exactly one such pair exists. Print the indices (0-based).",
    "Line 1: `n` and `target`. Line 2: `n` integers.", "Print `i j` with `i < j`.", ["2 <= n <= 10^4", "-10^9 <= a[i], target <= 10^9", "Exactly one valid pair exists"],
    [("4 9\n2 7 11 15", "a[0] + a[1] = 9"), ("3 6\n3 2 4", "a[1] + a[2] = 6")],
    two_sum, gen_two_sum, hand=["2 5\n2 3", "5 0\n-3 4 3 90 7", "4 8\n4 4 1 7"], nsmall=6, nbig=1, brute=two_sum_b,
    hints=["For each number, check whether `target - number` was seen before. A hash map makes this O(n)."])

def kadane(a):
    best = cur = a[0]
    for x in a[1:]: cur = max(x, cur + x); best = max(best, cur)
    return best
add("maximum-subarray", "Maximum Subarray Sum", "Medium", "Arrays", ["Arrays", "DP", "Kadane"],
    "Find the contiguous, non-empty subarray with the largest sum and print that sum.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the maximum sum.", ["1 <= n <= 10^5", "-10^4 <= a[i] <= 10^4"],
    [("9\n-2 1 -3 4 -1 2 1 -5 4", "[4, -1, 2, 1] = 6"), ("3\n-3 -1 -2", "All negative: the best is -1.")],
    lambda s: str(kadane(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, -10**4 if big else -10, 10**4 if big else 10)))(N(r, big, 9, 20000)),
    hand=["1\n5", "1\n-5", "4\n-1 -2 -3 -4", "5\n5 4 -1 7 8"], nsmall=6, nbig=1,
    brute=lambda s: (lambda a: str(max(sum(a[i:j]) for i in range(len(a)) for j in range(i + 1, len(a) + 1))))(parse(s)[1]),
    hints=["Kadane: `cur = max(x, cur + x)`, and keep the best `cur` seen. Start from the first element, not 0 (all numbers may be negative)."])

add("move-zeroes", "Move Zeroes to End", "Easy", "Arrays", ["Arrays", "Two Pointers"],
    "Move all `0`s to the end of the array while keeping the relative order of the non-zero elements. Print the resulting array.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the array, space separated.", ["1 <= n <= 10^5"],
    [("5\n0 1 0 3 12", ""), ("1\n0", "")],
    lambda s: fa([x for x in parse(s)[1] if x] + [0] * parse(s)[1].count(0)),
    lambda r, big: (lambda n: one(n, A(r, n, -3, 3)))(N(r, big, 10, 20000)),
    hand=["1\n7", "3\n0 0 0", "4\n1 2 3 4"], nsmall=6, nbig=1,
    brute=lambda s: fa(sorted(parse(s)[1], key=lambda x: x == 0)))

add("rotate-array", "Rotate Array Right", "Easy", "Arrays", ["Arrays"],
    "Rotate the array to the right by `k` steps and print it.",
    "Line 1: `n` and `k`. Line 2: `n` integers.", "Print the rotated array.", ["1 <= n <= 10^5", "0 <= k <= 10^9"],
    [("7 3\n1 2 3 4 5 6 7", "[5,6,7,1,2,3,4]"), ("2 5\n-1 -100", "")],
    lambda s: (lambda n, k, a: fa(a[-(k % n):] + a[:-(k % n)] if k % n else a))(*parse(s)[0], parse(s)[1]),
    lambda r, big: (lambda n: f"{n} {r.randint(0, 10**9)}\n{fa(A(r, n, -100, 100))}")(N(r, big, 9, 20000)),
    hand=["1 100\n5", "3 0\n1 2 3", "3 3\n1 2 3", "4 1000000000\n1 2 3 4"], nsmall=6, nbig=1,
    brute=lambda s: (lambda n, k, a: fa([a[(i - k) % n] for i in range(n)]))(*parse(s)[0], parse(s)[1]),
    hints=["Only `k % n` matters.", "The result is `a[-k:] + a[:-k]`."])

def gen_missing(r, big):
    n = r.randint(1, 20000 if big else 10); p = list(range(n + 1)); r.shuffle(p); p.pop()
    return one(n, p)
add("missing-number", "Missing Number", "Easy", "Arrays", ["Arrays", "Math", "Bit Manipulation"],
    "An array holds `n` distinct numbers taken from `0..n`, so exactly one number is missing. Print it.",
    "Line 1: `n`. Line 2: `n` distinct integers.", "Print the missing number.", ["1 <= n <= 10^5"],
    [("3\n3 0 1", "2 is missing."), ("2\n0 1", "")],
    lambda s: str(sum(range(parse(s)[0][0] + 1)) - sum(parse(s)[1])),
    gen_missing, hand=["1\n0", "1\n1", "4\n4 0 3 1"], nsmall=6, nbig=1,
    brute=lambda s: str(next(x for x in range(parse(s)[0][0] + 1) if x not in set(parse(s)[1]))),
    hints=["Expected sum of 0..n is `n(n+1)/2`; subtract the actual sum."])

def gen_major(r, big):
    n = r.randint(1, 20000 if big else 11); m = r.randint(-5, 5); c = n // 2 + 1 + r.randint(0, (n - n // 2 - 1))
    a = [m] * c + [x for x in A(r, n - c, -5, 5)]; r.shuffle(a); return one(n, a)
add("majority-element", "Majority Element", "Easy", "Arrays", ["Arrays", "Hash Map"],
    "An element that appears **more than n/2 times** always exists in the array. Print it.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the majority element.", ["1 <= n <= 10^5"],
    [("3\n3 2 3", ""), ("7\n2 2 1 1 1 2 2", "")],
    lambda s: str(collections.Counter(parse(s)[1]).most_common(1)[0][0]),
    gen_major, hand=["1\n9", "3\n-1 -1 5", "5\n1 2 2 2 3"], nsmall=7, nbig=1,
    brute=lambda s: str(next(x for x in set(parse(s)[1]) if parse(s)[1].count(x) > len(parse(s)[1]) // 2)),
    hints=["Boyer-Moore voting uses O(1) memory: keep a candidate and a counter."])

def pes(a):
    return [math.prod(a[:i] + a[i + 1:]) for i in range(len(a))]
add("product-except-self", "Product of Array Except Self", "Medium", "Arrays", ["Arrays", "Prefix Sum"],
    "For every index `i` print the product of all elements except `a[i]`. Try to solve it without division.",
    "Line 1: `n`. Line 2: `n` integers.", "Print `n` integers.", ["2 <= n <= 30", "-3 <= a[i] <= 3"],
    [("4\n1 2 3 4", "24 12 8 6"), ("5\n-1 1 0 -3 3", "0 0 9 0 0")],
    lambda s: fa(pes(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, -3, 3)))(r.randint(2, 30 if big else 8)),
    hand=["2\n5 -5", "3\n0 0 0", "4\n1 1 1 1", "30\n" + " ".join(["3"] * 30)], nsmall=6, nbig=1,
    hints=["Build prefix products going right, then multiply by suffix products going left.", "Products can reach 3^29 - use 64-bit integers."])

add("remove-duplicates-sorted", "Remove Duplicates from Sorted Array", "Easy", "Arrays", ["Arrays", "Two Pointers"],
    "The array is sorted in non-decreasing order. Remove the duplicates and print how many distinct values remain, then the distinct values.",
    "Line 1: `n`. Line 2: `n` sorted integers.", "Line 1: the count `k`. Line 2: the `k` distinct values.", ["1 <= n <= 10^5"],
    [("6\n1 1 2 2 2 3", "Distinct: 1 2 3"), ("1\n4", "")],
    lambda s: (lambda d: f"{len(d)}\n{fa(d)}")(sorted(set(parse(s)[1]))),
    lambda r, big: (lambda n: one(n, sorted(A(r, n, -6, 6))))(N(r, big, 12, 20000)),
    hand=["3\n2 2 2", "4\n-3 -1 0 5", "2\n0 0"], nsmall=6, nbig=1)

add("merge-sorted-arrays", "Merge Two Sorted Arrays", "Easy", "Arrays", ["Arrays", "Two Pointers"],
    "Merge two sorted arrays into one sorted array and print it.",
    "Line 1: `n` and `m`. Line 2: `n` sorted integers. Line 3: `m` sorted integers.", "Print the merged array.", ["1 <= n, m <= 10^5"],
    [("3 3\n1 3 5\n2 4 6", ""), ("2 1\n1 1\n1", "")],
    lambda s: fa(sorted(parse(s)[1] + parse(s)[2])),
    lambda r, big: (lambda n, m: f"{n} {m}\n{fa(sorted(A(r, n, -50, 50)))}\n{fa(sorted(A(r, m, -50, 50)))}")(N(r, big, 7, 8000), N(r, big, 7, 8000)),
    hand=["1 1\n5\n1", "2 2\n1 2\n3 4", "2 2\n3 4\n1 2"], nsmall=6, nbig=1)

def leaders(a):
    out, mx = [], None
    for x in reversed(a):
        if mx is None or x > mx: out.append(x); mx = x
    return out[::-1]
add("leaders-in-array", "Leaders in an Array", "Easy", "Arrays", ["Arrays"],
    "An element is a *leader* if it is strictly greater than every element to its right (the last element is always a leader). Print all leaders in their original order.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the leaders, space separated.", ["1 <= n <= 10^5"],
    [("6\n16 17 4 3 5 2", "17, 5 and 2 are leaders."), ("3\n5 4 3", "")],
    lambda s: fa(leaders(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, -20, 20)))(N(r, big, 9, 20000)),
    hand=["1\n7", "4\n1 2 3 4", "4\n4 4 4 4"], nsmall=6, nbig=1,
    brute=lambda s: (lambda a: fa([a[i] for i in range(len(a)) if all(a[i] > a[j] for j in range(i + 1, len(a)))]))(parse(s)[1]))

def equil(a):
    tot, left = sum(a), 0
    for i, x in enumerate(a):
        if left == tot - left - x: return i
        left += x
    return -1
add("equilibrium-index", "Equilibrium Index", "Easy", "Arrays", ["Arrays", "Prefix Sum"],
    "Find the smallest index where the sum of the elements to its left equals the sum of the elements to its right (an empty side counts as 0). Print `-1` if none exists.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the index or `-1`.", ["1 <= n <= 10^5", "-10^4 <= a[i] <= 10^4"],
    [("6\n1 7 3 6 5 6", "left = 11, right = 11 at index 3"), ("3\n1 2 3", "")],
    lambda s: str(equil(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, -3, 3)))(N(r, big, 9, 20000)),
    hand=["1\n5", "2\n0 0", "3\n2 1 -1", "5\n0 0 0 0 0"], nsmall=7, nbig=1,
    brute=lambda s: (lambda a: str(next((i for i in range(len(a)) if sum(a[:i]) == sum(a[i + 1:])), -1)))(parse(s)[1]))

def sub_k(a, k):
    pre, c, cnt = 0, collections.Counter({0: 1}), 0
    for x in a: pre += x; cnt += c[pre - k]; c[pre] += 1
    return cnt
add("subarray-sum-equals-k", "Subarray Sum Equals K", "Medium", "Arrays", ["Arrays", "Hash Map", "Prefix Sum"],
    "Count the contiguous subarrays whose sum is exactly `k`. The array may contain negative numbers.",
    "Line 1: `n` and `k`. Line 2: `n` integers.", "Print the count.", ["1 <= n <= 2 * 10^4", "-1000 <= a[i] <= 1000", "-10^7 <= k <= 10^7"],
    [("3 2\n1 1 1", "Two subarrays: [1,1] at positions 0-1 and 1-2."), ("3 3\n1 2 3", "[1,2] and [3].")],
    lambda s: str(sub_k(parse(s)[1], parse(s)[0][1])),
    lambda r, big: (lambda n: f"{n} {r.randint(-5, 5)}\n{fa(A(r, n, -3, 3))}")(N(r, big, 10, 15000)),
    hand=["1 0\n0", "4 0\n0 0 0 0", "5 -2\n-1 -1 1 -2 2", "1 5\n4"], nsmall=7, nbig=1,
    brute=lambda s: (lambda k, a: str(sum(1 for i in range(len(a)) for j in range(i, len(a)) if sum(a[i:j + 1]) == k)))(parse(s)[0][1], parse(s)[1]),
    hints=["Prefix sums: a subarray ending here has sum k if an earlier prefix equals `current - k`. Count prefixes in a hash map (start with prefix 0 seen once)."])

def longest_consec(a):
    st, best = set(a), 0
    for x in st:
        if x - 1 not in st:
            y = x
            while y + 1 in st: y += 1
            best = max(best, y - x + 1)
    return best
add("longest-consecutive-sequence", "Longest Consecutive Sequence", "Medium", "Arrays", ["Arrays", "Hash Set"],
    "Find the length of the longest run of consecutive integers (like 4, 5, 6, 7) that can be formed from the array's values. Duplicates are ignored; the order in the array does not matter. Aim for O(n).",
    "Line 1: `n`. Line 2: `n` integers.", "Print the length.", ["1 <= n <= 10^5", "-10^9 <= a[i] <= 10^9"],
    [("6\n100 4 200 1 3 2", "1,2,3,4 has length 4."), ("5\n5 5 5 5 5", "")],
    lambda s: str(longest_consec(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, -15, 15) if not big else A(r, n, -10**9, 10**9)))(N(r, big, 12, 6000)),
    hand=["1\n0", "3\n1000000000 999999999 999999998", "4\n-1 -2 -3 7"], nsmall=7, nbig=1,
    brute=lambda s: (lambda a: str(max(len([x for x in range(v, v + len(a) + 1) if all(y in set(a) for y in range(v, x + 1))]) for v in set(a))))(parse(s)[1]),
    hints=["Put everything in a set. Only start counting from numbers whose predecessor `x - 1` is absent."])

def stock(p):
    lo, best = p[0], 0
    for x in p[1:]: lo = min(lo, x); best = max(best, x - lo)
    return best
add("best-time-to-buy-sell-stock", "Best Time to Buy and Sell Stock", "Easy", "Arrays", ["Arrays", "Greedy"],
    "Prices of a stock on `n` days are given. Buy on one day and sell on a **later** day to maximise profit. Print the maximum profit (`0` if no profit is possible).",
    "Line 1: `n`. Line 2: `n` prices.", "Print the maximum profit.", ["1 <= n <= 10^5", "0 <= price <= 10^4"],
    [("6\n7 1 5 3 6 4", "Buy at 1, sell at 6."), ("5\n7 6 4 3 1", "Prices only fall.")],
    lambda s: str(stock(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, 0, 10**4 if big else 12)))(N(r, big, 10, 20000)),
    hand=["1\n5", "2\n1 2", "2\n2 1", "4\n3 3 3 3"], nsmall=7, nbig=1,
    brute=lambda s: (lambda a: str(max([0] + [a[j] - a[i] for i in range(len(a)) for j in range(i + 1, len(a))])))(parse(s)[1]))

def water(h):
    l, r_, best = 0, len(h) - 1, 0
    while l < r_:
        best = max(best, min(h[l], h[r_]) * (r_ - l))
        if h[l] < h[r_]: l += 1
        else: r_ -= 1
    return best
add("container-with-most-water", "Container With Most Water", "Medium", "Arrays", ["Arrays", "Two Pointers"],
    "Vertical lines stand at positions `0..n-1` with the given heights. Pick two lines that, together with the x-axis, hold the most water. Print the maximum area (width x the shorter height).",
    "Line 1: `n`. Line 2: `n` heights.", "Print the maximum area.", ["2 <= n <= 10^5", "0 <= h[i] <= 10^4"],
    [("9\n1 8 6 2 5 4 8 3 7", "Lines of height 8 and 7 give 7 x 7 = 49."), ("2\n1 1", "")],
    lambda s: str(water(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, 0, 10**4)))(r.randint(2, 20000 if big else 9)),
    hand=["2\n0 0", "3\n5 5 5", "4\n1 2 4 3"], nsmall=7, nbig=1,
    brute=lambda s: (lambda h: str(max(min(h[i], h[j]) * (j - i) for i in range(len(h)) for j in range(i + 1, len(h)))))(parse(s)[1]),
    hints=["Two pointers from both ends; always move the pointer at the shorter line."])

def rain(h):
    l, r_, lm, rm, t = 0, len(h) - 1, 0, 0, 0
    while l < r_:
        if h[l] < h[r_]: lm = max(lm, h[l]); t += lm - h[l]; l += 1
        else: rm = max(rm, h[r_]); t += rm - h[r_]; r_ -= 1
    return t
add("trapping-rain-water", "Trapping Rain Water", "Hard", "Arrays", ["Arrays", "Two Pointers", "Stack"],
    "Bars of the given heights (each of width 1) stand side by side. After rain, how many units of water are trapped between them?",
    "Line 1: `n`. Line 2: `n` heights.", "Print the trapped water.", ["1 <= n <= 10^5", "0 <= h[i] <= 10^4"],
    [("12\n0 1 0 2 1 0 1 3 2 1 2 1", "6 units"), ("6\n4 2 0 3 2 5", "9 units")],
    lambda s: str(rain(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, 0, 10 if not big else 10**4)))(N(r, big, 12, 20000)),
    hand=["1\n5", "2\n3 1", "3\n3 0 3", "5\n1 2 3 4 5"], nsmall=7, nbig=1,
    brute=lambda s: (lambda h: str(sum(max(0, min(max(h[:i + 1]), max(h[i:])) - h[i]) for i in range(len(h)))))(parse(s)[1]),
    hints=["Water above bar `i` = min(tallest bar to the left, tallest bar to the right) - h[i].", "Two pointers with running maxima solves it in O(n) time and O(1) memory."])

add("kth-largest-element", "Kth Largest Element", "Medium", "Arrays", ["Arrays", "Heap", "Sorting"],
    "Print the `k`-th largest element of the array (duplicates count separately, so in `[5,5,4]` the 2nd largest is `5`).",
    "Line 1: `n` and `k`. Line 2: `n` integers.", "Print the k-th largest value.", ["1 <= k <= n <= 10^5"],
    [("6 2\n3 2 1 5 6 4", ""), ("9 4\n3 2 3 1 2 4 5 5 6", "")],
    lambda s: str(sorted(parse(s)[1], reverse=True)[parse(s)[0][1] - 1]),
    lambda r, big: (lambda n: f"{n} {r.randint(1, n)}\n{fa(A(r, n, -50, 50))}")(N(r, big, 10, 20000)),
    hand=["1 1\n42", "3 3\n1 2 3", "3 1\n-1 -1 -1"], nsmall=6, nbig=1,
    brute=lambda s: (lambda k, a: str(heapq.nlargest(k, a)[-1]))(parse(s)[0][1], parse(s)[1]))

def inv(a):
    def ms(x):
        if len(x) < 2: return x, 0
        m = len(x) // 2; l, cl = ms(x[:m]); r_, cr = ms(x[m:]); out, i, j, c = [], 0, 0, cl + cr
        while i < len(l) and j < len(r_):
            if l[i] <= r_[j]: out.append(l[i]); i += 1
            else: out.append(r_[j]); j += 1; c += len(l) - i
        return out + l[i:] + r_[j:], c
    return ms(a)[1]
add("count-inversions", "Count Inversions", "Hard", "Arrays", ["Arrays", "Merge Sort", "Divide and Conquer"],
    "An inversion is a pair of positions `i < j` with `a[i] > a[j]`. Count all inversions in the array.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the number of inversions (it may exceed 32 bits).", ["1 <= n <= 10^5", "0 <= a[i] <= 10^6"],
    [("5\n2 4 1 3 5", "(2,1), (4,1), (4,3)"), ("3\n3 2 1", "")],
    lambda s: str(inv(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, 0, 10**6 if big else 9)))(12000 if big else r.randint(1, 10)),
    hand=["1\n0", "4\n1 2 3 4", "5\n5 4 3 2 1", "5\n1 1 1 1 1"], nsmall=6, nbig=1,
    brute=lambda s: (lambda a: str(sum(1 for i in range(len(a)) for j in range(i + 1, len(a)) if a[i] > a[j])))(parse(s)[1]),
    hints=["Counting pairs one by one is O(n^2). Piggy-back on merge sort: when you take an element from the right half, it jumps over every remaining left element.", "Use a 64-bit counter."], tl=3)

add("sort-0-1-2", "Sort an Array of 0s, 1s and 2s", "Easy", "Arrays", ["Arrays", "Two Pointers", "Sorting"],
    "The array only contains `0`, `1` and `2`. Sort it in ascending order without using a library sort (one pass is possible).",
    "Line 1: `n`. Line 2: `n` integers.", "Print the sorted array.", ["1 <= n <= 10^5"],
    [("6\n2 0 2 1 1 0", "")],
    lambda s: fa(sorted(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, 0, 2)))(N(r, big, 10, 20000)),
    hand=["1\n1", "3\n2 2 2", "4\n0 0 0 0", "5\n2 1 0 2 1"], nsmall=6, nbig=1,
    hints=["Dutch national flag: keep `low`, `mid`, `high` pointers and swap into place."])

def three_sum(a):
    a = sorted(a); res = set()
    for i in range(len(a) - 2):
        l, r_ = i + 1, len(a) - 1
        while l < r_:
            t = a[i] + a[l] + a[r_]
            if t == 0: res.add((a[i], a[l], a[r_])); l += 1; r_ -= 1
            elif t < 0: l += 1
            else: r_ -= 1
    return len(res)
add("three-sum-count", "3Sum - Count Unique Triplets", "Medium", "Arrays", ["Arrays", "Two Pointers", "Sorting"],
    "Count the **unique** triplets of values `(a, b, c)` taken from different positions with `a + b + c = 0`. Triplets with the same values in any order count once.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the number of unique triplets.", ["1 <= n <= 1000", "-10^5 <= a[i] <= 10^5"],
    [("6\n-1 0 1 2 -1 -4", "(-1,-1,2) and (-1,0,1)"), ("3\n0 0 0", "")],
    lambda s: str(three_sum(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, -6, 6) if not big else A(r, n, -100, 100)))(r.randint(1, 600 if big else 12)),
    hand=["1\n0", "2\n1 -1", "5\n0 0 0 0 0", "4\n-2 0 1 1", "6\n-4 -2 -2 -2 0 1"], nsmall=7, nbig=1,
    brute=lambda s: str(len({tuple(sorted(c)) for c in itertools.combinations(parse(s)[1], 3) if sum(c) == 0})),
    hints=["Sort, fix the first number, then use two pointers; skip duplicate values."])

def next_perm(a):
    a = a[:]; i = len(a) - 2
    while i >= 0 and a[i] >= a[i + 1]: i -= 1
    if i < 0: return sorted(a)
    j = len(a) - 1
    while a[j] <= a[i]: j -= 1
    a[i], a[j] = a[j], a[i]; a[i + 1:] = reversed(a[i + 1:]); return a
def next_perm_b(a):
    ps = sorted(set(itertools.permutations(a))); cur = tuple(a); i = ps.index(cur)
    return list(ps[i + 1]) if i + 1 < len(ps) else list(ps[0])
add("next-permutation", "Next Permutation", "Medium", "Arrays", ["Arrays", "Two Pointers"],
    "Print the next lexicographically greater arrangement of the array. If the array is already the greatest arrangement, print it sorted in ascending order.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the resulting array.", ["1 <= n <= 10^5", "0 <= a[i] <= 100"],
    [("3\n1 2 3", "[1,3,2]"), ("3\n3 2 1", "Already largest: ascending order."), ("3\n1 1 5", "")],
    lambda s: fa(next_perm(parse(s)[1])),
    lambda r, big: (lambda n: one(n, A(r, n, 0, 4 if not big else 100)))(r.randint(1, 5000 if big else 7)),
    hand=["1\n9", "2\n1 2", "2\n2 1", "4\n1 3 2 2", "5\n2 3 1 3 3"], nsmall=8, nbig=1,
    brute=lambda s: fa(next_perm_b(parse(s)[1])),
    hints=["Find the last position `i` with `a[i] < a[i+1]`, swap it with the smallest larger value to its right, then reverse the tail."])

def gen_dup(r, big):
    n = r.randint(1, 12000 if big else 9); d = r.randint(1, n); k = r.randint(2, n + 1)
    others = r.sample([x for x in range(1, n + 1) if x != d], n + 1 - k) if n > 1 else []
    a = [d] * k + others
    if len(a) != n + 1: a = [d, d] + [x for x in range(1, n + 1) if x != d][:n - 1]
    r.shuffle(a); return one(n + 1, a).replace(f"{n + 1}\n", f"{n}\n", 1)
add("find-the-duplicate", "Find the Duplicate Number", "Medium", "Arrays", ["Arrays", "Hash Set", "Math"],
    "An array has `n + 1` integers, each between `1` and `n`. Exactly one value is repeated (possibly more than twice). Print it.",
    "Line 1: `n`. Line 2: `n + 1` integers.", "Print the repeated value.", ["1 <= n <= 10^5"],
    [("4\n1 3 4 2 2", ""), ("3\n3 1 3 3", "3 appears three times.")],
    lambda s: str(next(x for x, c in collections.Counter(parse(s)[1]).items() if c > 1)),
    gen_dup, hand=["1\n1 1", "2\n2 2 1", "2\n1 1 1"], nsmall=7, nbig=1,
    brute=lambda s: str(next(x for x in parse(s)[1] if parse(s)[1].count(x) > 1)),
    hints=["A hash set finds it in O(n) time. For O(1) memory think about Floyd's cycle detection."])
