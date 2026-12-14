"""Validates the whole problem bank (every expected output is recomputed and cross-checked with a brute force).
Usage:  python3 scripts/coding-bank/check.py"""
import importlib, sys
from core import PROBLEMS, build
MODS = ["p_basics", "p_strings", "p_arrays", "p_search_math", "p_dp", "p_misc", "p_graph"]
for m in MODS: importlib.import_module(m)
bad = 0
for p in PROBLEMS:
    try: build(p)
    except AssertionError as e: bad += 1; print("FAIL", p["id"], str(e)[:300])
print(len(PROBLEMS), "problems,", bad, "failures"); sys.exit(1 if bad else 0)
