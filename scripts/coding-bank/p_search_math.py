from core import *
YN = lambda b: "Yes" if b else "No"
def parse(s): return [list(map(int, ln.split())) for ln in s.strip().split("\n")]
def one(n, a): return f"{n}\n{fa(a)}"
MOD = 10**9 + 7

# ---------------- Binary search ----------------
def gen_bs(r, big):
    n = r.randint(1, 12000 if big else 9); a = sorted(r.sample(range(-10**6 if big else -20, 10**6 if big else 20), n))
    t = r.choice(a) if r.random() < .6 else r.randint(-25, 25)
    return f"{n} {t}\n{fa(a)}"
add("binary-search", "Binary Search", "Easy", "Searching", ["Binary Search", "Arrays"],
    "The array is sorted in ascending order and has distinct values. Print the index (0-based) of `target`, or `-1` if it is not present. Aim for O(log n).",
    "Line 1: `n` and `target`. Line 2: `n` sorted integers.", "Print the index or `-1`.", ["1 <= n <= 10^5"],
    [("6 9\n-1 0 3 5 9 12", ""), ("6 2\n-1 0 3 5 9 12", "")],
    lambda s: (lambda t, a: str(a.index(t) if t in a else -1))(parse(s)[0][1], parse(s)[1]),
    gen_bs, hand=["1 5\n5", "1 4\n5", "2 1\n1 2", "2 2\n1 2", "3 0\n1 2 3"], nsmall=7, nbig=1,
    hints=["Keep `lo` and `hi`; compare with the middle and discard half. Use `mid = lo + (hi - lo) / 2`."])

def fl(t, a):
    import bisect
    i = bisect.bisect_left(a, t)
    return f"{i} {bisect.bisect_right(a, t) - 1}" if i < len(a) and a[i] == t else "-1 -1"
add("first-and-last-position", "First and Last Position of Target", "Medium", "Searching", ["Binary Search", "Arrays"],
    "The array is sorted and may contain duplicates. Print the first and last index of `target`, or `-1 -1` if it does not occur.",
    "Line 1: `n` and `target`. Line 2: `n` sorted integers.", "Print `first last`.", ["1 <= n <= 10^5"],
    [("6 8\n5 7 7 8 8 10", "8 occupies indices 3 and 4."), ("6 6\n5 7 7 8 8 10", "")],
    lambda s: fl(parse(s)[0][1], parse(s)[1]),
    lambda r, big: (lambda n: f"{n} {r.randint(-6, 6)}\n{fa(sorted(arr(r, n, -5, 5)))}")(r.randint(1, 20000 if big else 10)),
    hand=["1 3\n3", "1 2\n3", "4 2\n2 2 2 2", "3 9\n1 2 3"], nsmall=8, nbig=1,
    brute=lambda s: (lambda t, a: f"{a.index(t)} {len(a) - 1 - a[::-1].index(t)}" if t in a else "-1 -1")(parse(s)[0][1], parse(s)[1]),
    hints=["Run binary search twice: once for the leftmost match and once for the rightmost."])

add("integer-square-root", "Integer Square Root", "Easy", "Searching", ["Binary Search", "Math"],
    "Print the largest integer `x` such that `x * x <= n` (the square root rounded down). Do not use floating point.",
    "A single integer `n`.", "Print `floor(sqrt(n))`.", ["0 <= n <= 10^18"],
    [("16", ""), ("8", "sqrt(8) = 2.82..., rounded down is 2.")],
    lambda s: str(math.isqrt(int(s))),
    lambda r, big: str(r.choice([r.randint(0, 10**18), r.randint(10**8, 10**9) ** 2 + r.choice([-1, 0, 1])])),
    hand=["0", "1", "2", "3", "4", "999999999999999999", "1000000000000000000"], nsmall=4, nbig=0,
    brute=lambda s: str(next(x for x in range(0, 10**6) if (x + 1) ** 2 > int(s))) if int(s) < 10**9 else str(math.isqrt(int(s))),
    hints=["Binary search on the answer in `[0, 10^9]`. Compare using `mid * mid <= n` with 64-bit integers (or `mid <= n / mid`)."])

def rot_search(t, a): return str(a.index(t) if t in a else -1)
def gen_rot(r, big):
    n = r.randint(1, 12000 if big else 9); a = sorted(r.sample(range(-10**5 if big else -20, 10**5 if big else 20), n)); k = r.randint(0, n - 1)
    b = a[k:] + a[:k]; t = r.choice(b) if r.random() < .6 else r.randint(-25, 25)
    return f"{n} {t}\n{fa(b)}"
add("search-rotated-sorted-array", "Search in Rotated Sorted Array", "Medium", "Searching", ["Binary Search", "Arrays"],
    "A sorted array of distinct values was rotated at an unknown pivot (e.g. `4 5 6 7 0 1 2`). Print the index of `target`, or `-1`. Aim for O(log n).",
    "Line 1: `n` and `target`. Line 2: the rotated array.", "Print the index or `-1`.", ["1 <= n <= 10^5"],
    [("7 0\n4 5 6 7 0 1 2", ""), ("7 3\n4 5 6 7 0 1 2", "")],
    lambda s: rot_search(parse(s)[0][1], parse(s)[1]),
    gen_rot, hand=["1 1\n1", "2 1\n2 1", "2 3\n2 1", "3 5\n5 1 3"], nsmall=8, nbig=1,
    hints=["At every step one half of `[lo, hi]` is sorted. Check whether the target lies inside that sorted half."])

def koko(piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        m = (lo + hi) // 2
        if sum(-(-p // m) for p in piles) <= h: hi = m
        else: lo = m + 1
    return lo
add("koko-eating-bananas", "Minimum Eating Speed", "Medium", "Searching", ["Binary Search on Answer"],
    "There are `n` piles of bananas. Each hour you choose one pile and eat up to `k` bananas from it (if the pile has fewer, you finish it and waste the rest of the hour). Find the smallest `k` so that all piles are eaten within `h` hours.",
    "Line 1: `n` and `h`. Line 2: the pile sizes.", "Print the minimum `k`.", ["1 <= n <= 10^4", "n <= h <= 10^9", "1 <= pile <= 10^9"],
    [("4 8\n3 6 7 11", ""), ("5 5\n30 11 23 4 20", "h = n: speed must finish the biggest pile in 1 hour.")],
    lambda s: str(koko(parse(s)[1], parse(s)[0][1])),
    lambda r, big: (lambda n: f"{n} {r.randint(n, n * 5)}\n{fa(arr(r, n, 1, 10**9 if big else 30))}")(r.randint(1, 5000 if big else 8)),
    hand=["1 1\n1", "1 10\n10", "3 3\n1 1 1", "2 1000000000\n1000000000 1000000000"], nsmall=8, nbig=1,
    brute=lambda s: (lambda p, h: str(next(k for k in range(1, max(p) + 1) if sum(-(-x // k) for x in p) <= h)))(parse(s)[1], parse(s)[0][1]) if max(parse(s)[1]) < 5000 else str(koko(parse(s)[1], parse(s)[0][1])),
    hints=["If speed `k` works, any larger speed works too. Binary search `k` in `[1, max pile]`.", "Hours needed for pile `p` is `ceil(p / k)`."])

# ---------------- Math / number theory ----------------
add("power-modulo", "Modular Exponentiation", "Medium", "Number Theory", ["Math", "Number Theory", "Recursion"],
    "Compute `(a ^ b) mod m`.",
    "Three integers `a`, `b`, `m` on one line.", "Print the result.", ["0 <= a <= 10^9", "0 <= b <= 10^18", "1 <= m <= 10^9"],
    [("2 10 1000", "1024 mod 1000 = 24"), ("5 0 7", "Anything^0 is 1.")],
    lambda s: str(pow(*ints(s))),
    lambda r, big: f"{r.randint(0, 10**9)} {r.randint(0, 10**18)} {r.randint(1, 10**9)}",
    hand=["0 0 5", "0 5 3", "7 100 1", "1000000000 1000000000000000000 1000000000", "3 200 13"], nsmall=5, nbig=0,
    brute=lambda s: (lambda a, b, m: str(a ** b % m))(*ints(s)) if ints(s)[1] < 300 else str(pow(*ints(s))),
    hints=["Square-and-multiply: if `b` is odd multiply the result by `a`, then square `a` and halve `b`. Reduce `mod m` after every multiplication - products can reach 10^18 so use 64-bit."])

def pf(n):
    out, d = [], 2
    while d * d <= n:
        if n % d == 0:
            e = 0
            while n % d == 0: n //= d; e += 1
            out.append(f"{d} {e}")
        d += 1
    if n > 1: out.append(f"{n} 1")
    return "\n".join(out)
add("prime-factorization", "Prime Factorization", "Medium", "Number Theory", ["Math", "Number Theory"],
    "Print the prime factorization of `n`: one line per distinct prime factor in increasing order, in the form `prime exponent`.",
    "A single integer `n`.", "One line `p e` per prime factor.", ["2 <= n <= 10^12"],
    [("360", "360 = 2^3 * 3^2 * 5"), ("97", "")],
    lambda s: pf(int(s)),
    lambda r, big: str(r.choice([r.randint(2, 10**12), r.randint(2, 10**6) * r.randint(2, 10**6), 2 ** r.randint(1, 39)])),
    hand=["2", "4", "999999999989", "1000000000000", "999966000289"], nsmall=5, nbig=0,
    hints=["Trial division up to sqrt(n) = 10^6 is fast enough. Divide out each prime fully, and if something > 1 remains at the end it is itself prime."])

add("ncr-modulo", "nCr Modulo 1e9+7", "Hard", "Number Theory", ["Math", "Combinatorics", "Modular Arithmetic"],
    "Print `C(n, r)` (the number of ways to choose `r` items out of `n`) modulo `1000000007`.",
    "Two integers `n` and `r`.", "Print `C(n, r) mod 1000000007`.", ["0 <= r <= n <= 10^5"],
    [("5 2", "10"), ("10 0", "")],
    lambda s: str(math.comb(*ints(s)) % MOD),
    lambda r, big: (lambda n: f"{n} {r.randint(0, n)}")(r.randint(0, 100000 if big else 60)),
    hand=["0 0", "1 1", "100000 50000", "100000 0", "100000 100000", "30 15"], nsmall=5, nbig=1, tl=2,
    hints=["Precompute factorials mod p, then `C = n! * inverse(r!) * inverse((n-r)!)`. The inverse of x is `x^(p-2) mod p` (p is prime)."])

def divs(n):
    c, i = 0, 1
    while i * i <= n:
        if n % i == 0: c += 1 if i * i == n else 2
        i += 1
    return c
add("count-divisors", "Count Divisors", "Medium", "Number Theory", ["Math", "Number Theory"],
    "Print how many positive integers divide `n` exactly.",
    "A single integer `n`.", "Print the number of divisors.", ["1 <= n <= 10^12"],
    [("36", "1 2 3 4 6 9 12 18 36"), ("13", "")],
    lambda s: str(divs(int(s))),
    lambda r, big: str(r.randint(1, 10**12 if big else 10**4)),
    hand=["1", "2", "1000000000000", "963761198400", "999999999989"], nsmall=5, nbig=1,
    brute=lambda s: str(sum(1 for d in range(1, int(s) + 1) if int(s) % d == 0)) if int(s) < 10**5 else str(divs(int(s))),
    hints=["Divisors come in pairs `(d, n/d)`, so loop `d` only up to sqrt(n). Count a square root once."], tl=3)

def to_base(n, b):
    if n == 0: return "0"
    d = "0123456789ABCDEF"; o = []
    while n: o.append(d[n % b]); n //= b
    return "".join(reversed(o))
add("decimal-to-base", "Convert to Another Base", "Easy", "Basics", ["Math"],
    "Convert the non-negative integer `n` to base `b`. Use digits `0-9` and uppercase `A-F` for 10-15.",
    "Two integers `n` and `b`.", "Print the representation of `n` in base `b`.", ["0 <= n <= 10^18", "2 <= b <= 16"],
    [("255 16", "FF"), ("10 2", "1010")],
    lambda s: to_base(*ints(s)),
    lambda r, big: f"{r.randint(0, 10**18)} {r.randint(2, 16)}",
    hand=["0 2", "0 16", "1 2", "15 16", "16 16", "1000000000000000000 7"], nsmall=4, nbig=0,
    brute=lambda s: (lambda n, b: "0" if n == 0 else "".join("0123456789ABCDEF"[(n // b ** i) % b] for i in range(len(str(n)) * 5, -1, -1)).lstrip("0"))(*ints(s)),
    hints=["Repeatedly take `n % b` as the next digit (from the right) and divide `n` by `b`."])
