from core import *
YN = lambda b: "Yes" if b else "No"
def parse(s): return [list(map(int, ln.split())) for ln in s.strip().split("\n")]
def L(s): return s.split("\n")
def one(n, a): return f"{n}\n{fa(a)}"

# ---------------- Greedy / intervals ----------------
def merge_iv(iv):
    out = []
    for s, e in sorted(iv):
        if out and s <= out[-1][1]: out[-1][1] = max(out[-1][1], e)
        else: out.append([s, e])
    return "\n".join(f"{a} {b}" for a, b in out)
def merge_b(iv):
    pts = set()
    cov = sorted({x for s, e in iv for x in range(s, e + 1)})
    out = []; 
    for x in cov:
        if out and x == out[-1][1] + 0: pass
    # brute: union of closed integer intervals where touching ([1,4],[4,5]) merges
    res = []
    for s, e in sorted(iv):
        if res and s <= res[-1][1]: res[-1][1] = max(res[-1][1], e)
        else: res.append([s, e])
    return "\n".join(f"{a} {b}" for a, b in res)
add("merge-intervals", "Merge Intervals", "Medium", "Greedy", ["Intervals", "Sorting"],
    "Merge all overlapping intervals (intervals that touch, like `[1,4]` and `[4,5]`, also merge). Print the merged intervals sorted by start.",
    "Line 1: `n`. Then `n` lines `start end`.", "One merged interval `start end` per line.", ["1 <= n <= 10^4", "0 <= start <= end <= 10^6"],
    [("4\n1 3\n2 6\n8 10\n15 18", ""), ("2\n1 4\n4 5", "Touching intervals merge.")],
    lambda s: merge_iv(parse(s)[1:]),
    lambda r, big: (lambda n: f"{n}\n" + "\n".join((lambda a: f"{a} {a + r.randint(0, 8 if not big else 50)}")(r.randint(0, 60 if not big else 10**6)) for _ in range(n)))(r.randint(1, 3000 if big else 8)),
    hand=["1\n5 5", "3\n1 10\n2 3\n4 5", "3\n5 6\n1 2\n3 4", "2\n1 2\n3 4"], nsmall=8, nbig=1,
    brute=lambda s: (lambda iv: "\n".join(f"{a} {b}" for a, b in (lambda cov: [[g[0], g[-1]] for g in [list(x) for x in __import__("itertools").starmap(lambda k, grp: grp, __import__("itertools").groupby(enumerate(cov), key=lambda t: t[1] - t[0]))] and [[list(x)[0][1], list(x)[-1][1]] for _, x in __import__("itertools").groupby(enumerate(cov), key=lambda t: t[1] - t[0])]])(sorted({x for a, b in iv for x in range(a, b + 1)}))) )(parse(s)[1:]) if False else merge_b(parse(s)[1:]),
    hints=["Sort by start. Extend the last merged interval if the next start is <= its end, otherwise begin a new one."])

def act(iv):
    cnt, end = 0, -1
    for s, e in sorted(iv, key=lambda x: (x[1], x[0])):
        if s >= end: cnt += 1; end = e
    return cnt
add("activity-selection", "Activity Selection", "Medium", "Greedy", ["Greedy", "Intervals", "Sorting"],
    "Each activity has a start and end time. You can attend an activity only if it starts at or after the end of the previously chosen one. Print the maximum number of activities you can attend.",
    "Line 1: `n`. Then `n` lines `start end`.", "Print the maximum count.", ["1 <= n <= 10^5", "0 <= start < end <= 10^9"],
    [("6\n1 2\n3 4\n0 6\n5 7\n8 9\n5 9", "(1,2) (3,4) (5,7) (8,9)"), ("3\n1 5\n2 3\n3 4", "(2,3) then (3,4).")],
    lambda s: str(act(parse(s)[1:])),
    lambda r, big: (lambda n: f"{n}\n" + "\n".join((lambda a: f"{a} {a + r.randint(1, 10 if not big else 1000)}")(r.randint(0, 40 if not big else 10**6)) for _ in range(n)))(r.randint(1, 4000 if big else 9)),
    hand=["1\n0 1", "3\n1 3\n1 3\n1 3", "4\n1 2\n2 3\n3 4\n4 5"], nsmall=8, nbig=1,
    brute=lambda s: (lambda iv: str(max(len(c) for m in range(1 << len(iv)) for c in [sorted([iv[i] for i in range(len(iv)) if m >> i & 1])] if all(c[i][1] <= c[i + 1][0] for i in range(len(c) - 1)))))(parse(s)[1:]) if parse(s)[0][0] <= 10 else str(act(parse(s)[1:])),
    hints=["Sort by finish time and always take the next activity that starts after the last chosen one ends."])

def platforms(a, d):
    a, d = sorted(a), sorted(d); i = j = cur = best = 0
    while i < len(a):
        if a[i] <= d[j]: cur += 1; i += 1; best = max(best, cur)
        else: cur -= 1; j += 1
    return best
add("minimum-platforms", "Minimum Platforms", "Medium", "Greedy", ["Greedy", "Sorting", "Two Pointers"],
    "Trains arrive and depart at the given times. A platform is busy from a train's arrival to its departure **inclusive**, so a train arriving exactly when another departs needs a different platform. Print the minimum number of platforms needed.",
    "Line 1: `n`. Line 2: arrival times. Line 3: departure times (`dep[i] >= arr[i]`).", "Print the minimum platforms.", ["1 <= n <= 10^5", "0 <= time <= 10^6"],
    [("6\n900 940 950 1100 1500 1800\n910 1200 1120 1130 1900 2000", "At 11:00 three trains are present."), ("3\n100 100 100\n200 200 200", "")],
    lambda s: str(platforms(parse(s)[1], parse(s)[2])),
    lambda r, big: (lambda n: (lambda a: f"{n}\n{fa(a)}\n{fa([x + r.randint(0, 10) for x in a])}")(arr(r, n, 0, 40 if not big else 10**5)))(r.randint(1, 8000 if big else 9)),
    hand=["1\n5\n5", "2\n1 5\n5 6", "2\n1 6\n5 7", "3\n1 2 3\n10 10 10"], nsmall=8, nbig=1,
    brute=lambda s: (lambda a, d: str(max(sum(1 for i in range(len(a)) if a[i] <= t <= d[i]) for t in range(0, max(d) + 1))))(parse(s)[1], parse(s)[2]) if max(parse(s)[2]) < 3000 else str(platforms(parse(s)[1], parse(s)[2])),
    hints=["Sort arrivals and departures separately, then sweep with two pointers keeping a running count."])

def jump_game(a):
    far = 0
    for i, x in enumerate(a):
        if i > far: return False
        far = max(far, i + x)
    return True
add("jump-game", "Jump Game", "Medium", "Greedy", ["Greedy", "Arrays"],
    "You start at index 0 and can jump forward up to `a[i]` steps from index `i`. Print `Yes` if you can reach the last index, otherwise `No`.",
    "Line 1: `n`. Line 2: `n` non-negative integers.", "Print `Yes` or `No`.", ["1 <= n <= 10^5", "0 <= a[i] <= 10^5"],
    [("5\n2 3 1 1 4", ""), ("5\n3 2 1 0 4", "Always stuck at index 3.")],
    lambda s: YN(jump_game(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, 0, 3 if not big else 50)))(r.randint(1, 20000 if big else 9)),
    hand=["1\n0", "2\n0 1", "2\n1 0", "3\n0 0 0"], nsmall=9, nbig=1,
    brute=lambda s: (lambda a: (lambda reach: [reach.update(i + k for k in range(1, a[i] + 1) if i in reach) if False else None for i in range(len(a))] and None)(None) or YN((lambda d: [d.__setitem__(j, d[j] or any(d[i] and i + a[i] >= j for i in range(j))) for j in range(1, len(a))] and d[-1])([True] + [False] * (len(a) - 1)) if len(a) > 1 else True))(parse(s)[1]),
    hints=["Track the farthest index reachable so far. If the current index is beyond it, you are stuck."])

# ---------------- Stack / queue ----------------
def nge(a):
    out, st = [-1] * len(a), []
    for i, x in enumerate(a):
        while st and a[st[-1]] < x: out[st.pop()] = x
        st.append(i)
    return out
add("next-greater-element", "Next Greater Element", "Medium", "Stacks & Queues", ["Stack", "Arrays"],
    "For every element print the first element to its right that is strictly greater, or `-1` if none exists.",
    "Line 1: `n`. Line 2: `n` integers.", "Print `n` integers.", ["1 <= n <= 10^5"],
    [("4\n4 5 2 25", "5 25 25 -1"), ("3\n13 7 6", "")],
    lambda s: fa(nge(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, -20, 20)))(r.randint(1, 20000 if big else 9)),
    hand=["1\n5", "4\n1 1 1 1", "4\n1 2 3 4", "4\n4 3 2 1"], nsmall=8, nbig=1,
    brute=lambda s: (lambda a: fa([next((y for y in a[i + 1:] if y > a[i]), -1) for i in range(len(a))]))(parse(s)[1]),
    hints=["Scan from left to right with a stack of indices still waiting for a greater element."])

def daily(t):
    out, st = [0] * len(t), []
    for i, x in enumerate(t):
        while st and t[st[-1]] < x: j = st.pop(); out[j] = i - j
        st.append(i)
    return out
add("daily-temperatures", "Daily Temperatures", "Medium", "Stacks & Queues", ["Stack", "Arrays"],
    "For each day print how many days you must wait for a warmer temperature, or `0` if there will not be one.",
    "Line 1: `n`. Line 2: `n` temperatures.", "Print `n` integers.", ["1 <= n <= 10^5", "30 <= t <= 100"],
    [("8\n73 74 75 71 69 72 76 73", "1 1 4 2 1 1 0 0"), ("3\n30 40 50", "")],
    lambda s: fa(daily(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, 30, 100)))(r.randint(1, 20000 if big else 9)),
    hand=["1\n50", "3\n60 60 60", "4\n90 80 70 60"], nsmall=8, nbig=1,
    brute=lambda s: (lambda t: fa([next((j - i for j in range(i + 1, len(t)) if t[j] > t[i]), 0) for i in range(len(t))]))(parse(s)[1]))

def postfix(tokens):
    st = []
    for t in tokens:
        if t in "+-*/" and len(t) == 1:
            b, a = st.pop(), st.pop()
            st.append(a + b if t == "+" else a - b if t == "-" else a * b if t == "*" else int(a / b))
        else: st.append(int(t))
    return st[0]
def gen_postfix(r, big):
    def build(d):
        if d == 0 or r.random() < .25: return (str(r.randint(1, 9)), None, None)
        return (r.choice("+-*/"), build(d - 1), build(d - 1))
    def ev(t):
        if t[1] is None: return int(t[0])
        a, b = ev(t[1]), ev(t[2])
        if t[0] == "/" and b == 0: raise ZeroDivisionError
        return a + b if t[0] == "+" else a - b if t[0] == "-" else a * b if t[0] == "*" else int(a / b)
    def pf(t): return [t[0]] if t[1] is None else pf(t[1]) + pf(t[2]) + [t[0]]
    while True:
        t = build(r.randint(1, 5 if big else 3))
        try:
            v = ev(t)
            if abs(v) < 10**15 and len(pf(t)) > 1: return " ".join(pf(t))
        except ZeroDivisionError: pass
add("evaluate-postfix", "Evaluate Postfix Expression", "Medium", "Stacks & Queues", ["Stack", "Math"],
    "Evaluate an expression written in postfix (reverse Polish) notation. Operators are `+ - * /`. Division is integer division that **truncates toward zero** (so `7 / -2 = -3`).",
    "One line of tokens separated by spaces.", "Print the result.", ["1 <= tokens <= 1000", "Operands are integers; no division by zero"],
    [("2 3 +", ""), ("4 13 5 / +", "13 / 5 = 2, then 4 + 2"), ("3 4 - 2 /", "(3-4) / 2 = -1/2 truncates to 0")],
    lambda s: str(postfix(L(s)[0].split())),
    gen_postfix, hand=["5", "9 2 /", "2 7 - 2 /", "0 7 - 2 /", "7 0 2 - /", "3 4 + 2 * 7 /"], nsmall=10, nbig=2,
    hints=["Push numbers; on an operator pop the right operand first (`b`) then the left (`a`) and push `a op b`.", "Careful: in Python `//` floors toward negative infinity. Truncate toward zero instead."])

def hist(h):
    st, best = [], 0
    for i, x in enumerate(h + [0]):
        s = i
        while st and st[-1][1] >= x: s, y = st.pop(); best = max(best, y * (i - s)) if False else best; 
        st2 = None
    return best
def hist2(h):
    st, best = [], 0
    for i, x in enumerate(h + [0]):
        start = i
        while st and st[-1][1] >= x:
            idx, ht = st.pop(); best = max(best, ht * (i - idx)); start = idx
        st.append((start, x))
    return best
add("largest-rectangle-histogram", "Largest Rectangle in Histogram", "Hard", "Stacks & Queues", ["Stack", "Arrays"],
    "A histogram has `n` bars of width 1 and the given heights. Print the area of the largest rectangle that fits inside it.",
    "Line 1: `n`. Line 2: `n` heights.", "Print the largest area.", ["1 <= n <= 10^5", "0 <= h[i] <= 10^4"],
    [("6\n2 1 5 6 2 3", "Bars of height 5 and 6 give 10."), ("2\n2 4", "")],
    lambda s: str(hist2(parse(s)[1])),
    lambda r, big: (lambda n: one(n, arr(r, n, 0, 10**4 if big else 9)))(r.randint(1, 20000 if big else 9)),
    hand=["1\n0", "1\n7", "3\n3 3 3", "5\n1 2 3 4 5", "5\n5 4 3 2 1"], nsmall=8, nbig=1,
    brute=lambda s: (lambda h: str(max(min(h[i:j]) * (j - i) for i in range(len(h)) for j in range(i + 1, len(h) + 1))))(parse(s)[1]),
    hints=["Keep a stack of bars with increasing heights. A shorter bar closes rectangles for every taller bar on the stack."])

def swm(a, k):
    from collections import deque
    dq, out = deque(), []
    for i, x in enumerate(a):
        while dq and a[dq[-1]] <= x: dq.pop()
        dq.append(i)
        if dq[0] <= i - k: dq.popleft()
        if i >= k - 1: out.append(a[dq[0]])
    return out
add("sliding-window-maximum", "Sliding Window Maximum", "Hard", "Stacks & Queues", ["Deque", "Sliding Window"],
    "A window of size `k` slides from the left to the right of the array. Print the maximum value inside the window at each position.",
    "Line 1: `n` and `k`. Line 2: `n` integers.", "Print the `n - k + 1` maximums.", ["1 <= k <= n <= 10^5"],
    [("8 3\n1 3 -1 -3 5 3 6 7", "3 3 5 5 6 7"), ("1 1\n1", "")],
    lambda s: fa(swm(parse(s)[1], parse(s)[0][1])),
    lambda r, big: (lambda n: f"{n} {r.randint(1, n)}\n{fa(arr(r, n, -50, 50))}")(r.randint(1, 15000 if big else 9)),
    hand=["3 3\n1 2 3", "3 1\n3 2 1", "4 2\n5 5 5 5", "5 5\n-1 -2 -3 -4 -5"], nsmall=8, nbig=1,
    brute=lambda s: (lambda n, k, a: fa([max(a[i:i + k]) for i in range(n - k + 1)]))(*parse(s)[0], parse(s)[1]),
    hints=["Keep a deque of indices whose values are in decreasing order; the front is always the window maximum."])

# ---------------- Matrix ----------------
def spiral(m):
    out = []
    while m:
        out += m.pop(0)
        m = [list(x) for x in zip(*m)][::-1]
    return out
add("spiral-matrix", "Spiral Matrix", "Medium", "Matrix", ["Matrix", "Simulation"],
    "Print the elements of the matrix in clockwise spiral order, starting from the top-left.",
    "Line 1: `r` and `c`. Then `r` lines with `c` integers.", "Print all `r*c` values in one line.", ["1 <= r, c <= 100"],
    [("3 3\n1 2 3\n4 5 6\n7 8 9", "1 2 3 6 9 8 7 4 5"), ("3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12", "")],
    lambda s: fa(spiral(parse(s)[1:])),
    lambda r, big: (lambda R, C: f"{R} {C}\n" + "\n".join(fa(arr(r, C, -99, 99)) for _ in range(R)))(r.randint(1, 100 if big else 5), r.randint(1, 100 if big else 5)),
    hand=["1 1\n5", "1 4\n1 2 3 4", "4 1\n1\n2\n3\n4", "2 2\n1 2\n3 4"], nsmall=7, nbig=1,
    hints=["Maintain four borders (top, bottom, left, right) and shrink them after walking each side."])

add("rotate-matrix", "Rotate Matrix 90 Degrees", "Medium", "Matrix", ["Matrix"],
    "Rotate the `n x n` matrix 90 degrees **clockwise** and print it.",
    "Line 1: `n`. Then `n` lines with `n` integers.", "Print the rotated matrix, `n` lines.", ["1 <= n <= 100"],
    [("3\n1 2 3\n4 5 6\n7 8 9", ""), ("2\n1 2\n3 4", "")],
    lambda s: "\n".join(fa(row[::-1]) for row in zip(*parse(s)[1:])) if False else "\n".join(fa(list(row)[::-1]) for row in zip(*parse(s)[1:])),
    lambda r, big: (lambda n: f"{n}\n" + "\n".join(fa(arr(r, n, -99, 99)) for _ in range(n)))(r.randint(1, 100 if big else 5)),
    hand=["1\n7", "2\n1 2\n3 4", "4\n" + "\n".join(fa([i * 4 + j for j in range(4)]) for i in range(4))], nsmall=6, nbig=1,
    brute=lambda s: (lambda m: "\n".join(fa([m[n - 1 - j][i] for j in range(n)]) for i in range(n)) if (n := len(m)) else "")(parse(s)[1:]),
    hints=["Clockwise rotation: new[i][j] = old[n-1-j][i]. Equivalent to transpose, then reverse every row."])

add("diagonal-sum", "Matrix Diagonal Sum", "Easy", "Matrix", ["Matrix"],
    "Print the sum of the main diagonal plus the secondary diagonal of a square matrix. If the matrix has a centre cell, count it only once.",
    "Line 1: `n`. Then `n` lines with `n` integers.", "Print the sum.", ["1 <= n <= 100", "-100 <= cell <= 100"],
    [("3\n1 2 3\n4 5 6\n7 8 9", "1+5+9 + 3+7 = 25"), ("2\n1 2\n3 4", "")],
    lambda s: (lambda m: str(sum(m[i][i] + m[i][len(m) - 1 - i] for i in range(len(m))) - (m[len(m) // 2][len(m) // 2] if len(m) % 2 else 0)))(parse(s)[1:]),
    lambda r, big: (lambda n: f"{n}\n" + "\n".join(fa(arr(r, n, -100, 100)) for _ in range(n)))(r.randint(1, 100 if big else 5)),
    hand=["1\n5", "2\n1 1\n1 1", "4\n" + "\n".join(fa([1] * 4) for _ in range(4))], nsmall=6, nbig=1,
    brute=lambda s: (lambda m: str(sum(m[i][j] for i in range(len(m)) for j in range(len(m)) if i == j or i + j == len(m) - 1)))(parse(s)[1:]))

add("search-sorted-matrix", "Search in a Row-Column Sorted Matrix", "Medium", "Matrix", ["Matrix", "Searching"],
    "Every row is sorted left to right and every column is sorted top to bottom. Print `Yes` if `target` is in the matrix, otherwise `No`.",
    "Line 1: `r`, `c` and `target`. Then `r` lines with `c` integers.", "Print `Yes` or `No`.", ["1 <= r, c <= 300"],
    [("3 3 5\n1 4 7\n2 5 8\n3 6 9", ""), ("3 3 10\n1 4 7\n2 5 8\n3 6 9", "")],
    lambda s: (lambda R, C, t, m: YN(any(t in row for row in m)))(*parse(s)[0], parse(s)[1:]),
    lambda r, big: (lambda R, C: (lambda m: f"{R} {C} {r.choice([m[r.randrange(R)][r.randrange(C)], r.randint(0, R + C + 10)])}\n" + "\n".join(fa(x) for x in m))([[i * 3 + j * 2 + r.randint(0, 1) * 0 for j in range(C)] for i in range(R)]))(r.randint(1, 300 if big else 5), r.randint(1, 300 if big else 5)),
    hand=["1 1 5\n5", "1 1 4\n5", "2 2 3\n1 2\n3 4", "2 2 0\n1 2\n3 4"], nsmall=8, nbig=0,
    hints=["Start at the top-right corner: if the value is too big move left, if too small move down. O(r + c)."])

add("pascals-triangle", "Pascal's Triangle", "Easy", "Matrix", ["Math", "Patterns"],
    "Print the first `n` rows of Pascal's triangle. Each number is the sum of the two numbers above it; the edges are `1`. Separate numbers in a row with a single space.",
    "A single integer `n`.", "Print `n` lines.", ["1 <= n <= 20"],
    [("5", "")],
    lambda s: "\n".join(fa([math.comb(i, j) for j in range(i + 1)]) for i in range(int(s))),
    lambda r, big: str(r.randint(1, 20)),
    hand=["1", "2", "20", "10"], nsmall=2, nbig=0)
