"""Problem-bank DSL. Every expected output is computed by `solve`, and cross-checked by `brute` where given."""
import random, math, itertools, collections, heapq, bisect, json

PROBLEMS = []
MAX_INPUT = 100_000


def nl(s):
    return s if s.endswith("\n") else s + "\n"


def add(id, title, diff, cat, topics, desc, infmt, outfmt, cons, samples, solve, gen,
        hand=(), brute=None, hints=(), nsmall=6, nbig=1, tl=2):
    PROBLEMS.append(dict(id=id, title=title, diff=diff, cat=cat, topics=list(topics), desc=desc, infmt=infmt,
                         outfmt=outfmt, cons=list(cons), samples=list(samples), solve=solve, gen=gen,
                         hand=list(hand), brute=brute, hints=list(hints), nsmall=nsmall, nbig=nbig, tl=tl))


def build(p):
    r = random.Random(p["id"])
    sam = [nl(s[0]) for s in p["samples"]]
    hidden = [nl(h) for h in p["hand"]]
    for _ in range(p["nsmall"]):
        hidden.append(nl(p["gen"](r, False)))
    for _ in range(p["nbig"]):
        hidden.append(nl(p["gen"](r, True)))
    tests, seen = [], set()
    for s in sam:
        seen.add(s)
        tests.append((s, True))
    for h in hidden:
        if h in seen:
            continue
        seen.add(h)
        tests.append((h, False))
    out = []
    for inp, sample in tests:
        o = p["solve"](inp)
        o = o.rstrip("\n")
        assert o.strip() != "", f"{p['id']}: empty output for {inp[:60]!r}"
        assert len(inp) <= MAX_INPUT, f"{p['id']}: input too large ({len(inp)})"
        if p["brute"] is not None and len(inp) < 6000:
            b = p["brute"](inp).rstrip("\n")
            assert b == o, f"{p['id']}: solve/brute mismatch on {inp[:120]!r}\n solve={o[:80]!r}\n brute={b[:80]!r}"
        out.append(dict(input=inp, output=o, sample=sample))
    assert sum(1 for t in out if not t["sample"]) >= 3, f"{p['id']}: needs >=3 hidden tests"
    return out


# ---- tiny helpers used by problem files ----
def ints(s):
    return list(map(int, s.split()))


def fa(a):
    return " ".join(map(str, a))


def arr(r, n, lo, hi):
    return [r.randint(lo, hi) for _ in range(n)]


def words(r, n, alpha="abcdefghijklmnopqrstuvwxyz", lo=1, hi=8):
    return ["".join(r.choice(alpha) for _ in range(r.randint(lo, hi))) for _ in range(n)]


def rstr(r, n, alpha="abcdefghijklmnopqrstuvwxyz"):
    return "".join(r.choice(alpha) for _ in range(n))
