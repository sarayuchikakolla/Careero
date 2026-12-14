import json, sys, importlib, os
from core import PROBLEMS, build
MODS = ["p_basics", "p_strings", "p_arrays", "p_search_math", "p_dp", "p_misc", "p_graph"]
for m in MODS: importlib.import_module(m)

out_dir = sys.argv[1] if len(sys.argv) > 1 else "."
client, server = [], {}
ids = set()
for p in PROBLEMS:
    assert p["id"] not in ids, p["id"]; ids.add(p["id"])
    tests = build(p)
    samples = [t for t in tests if t["sample"]]
    client.append({
        "id": p["id"], "title": p["title"], "difficulty": p["diff"], "category": p["cat"], "topics": p["topics"],
        "description": p["desc"], "inputFormat": p["infmt"], "outputFormat": p["outfmt"], "constraints": p["cons"],
        "examples": [{"input": t["input"].rstrip("\n"), "output": t["output"], **({"explanation": e} if e else {})}
                     for t, (_, e) in zip(samples, p["samples"])],
        "totalTests": len(tests), "timeLimit": p["tl"], "hints": p["hints"],
    })
    server[p["id"]] = {"timeLimit": p["tl"], "tests": [[t["input"], t["output"], 1 if t["sample"] else 0] for t in tests]}

order = {"Easy": 0, "Medium": 1, "Hard": 2}
HEADER = "// GENERATED FILE - do not edit by hand. Source: scripts/coding-bank (python3 scripts/coding-bank/emit.py).\n"

ts = HEADER + '''export type Difficulty = "Easy" | "Medium" | "Hard";

export interface ProblemExample { input: string; output: string; explanation?: string }

/** What the browser needs to show a problem. Hidden test cases are NOT here - they live on the server. */
export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: string;
  topics: string[];
  description: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  examples: ProblemExample[]; // the visible sample tests
  totalTests: number; // samples + hidden tests (used for the score)
  timeLimit: number; // seconds, for a C++-speed solution (slower languages get a multiplier)
  hints: string[];
}

export const PROBLEMS: Problem[] = ''' + json.dumps(client, indent=1, ensure_ascii=False) + ''';

export const CATEGORIES: string[] = Array.from(new Set(PROBLEMS.map((p) => p.category)));

export const getProblem = (id: string | undefined): Problem | undefined => PROBLEMS.find((p) => p.id === id);
'''
os.makedirs(os.path.join(out_dir, "src/lib"), exist_ok=True)
open(os.path.join(out_dir, "src/lib/codingProblems.ts"), "w").write(ts)

tsv = HEADER + '''// Every test case for every problem: [input, expected output, isSample]. Runs on the server only.
export type TestCase = [input: string, output: string, isSample: 0 | 1];
export const PROBLEM_TESTS: Record<string, { timeLimit: number; tests: TestCase[] }> = ''' + json.dumps(server, ensure_ascii=False, separators=(",", ":")) + ''';
'''
os.makedirs(os.path.join(out_dir, "supabase/functions/_shared"), exist_ok=True)
open(os.path.join(out_dir, "supabase/functions/_shared/problemTests.ts"), "w").write(tsv)

from collections import Counter
print(len(client), "problems")
print(Counter(c["difficulty"] for c in client))
print(Counter(c["category"] for c in client))
print("tests:", sum(c["totalTests"] for c in client), " client file KB:", len(ts)//1024, " server file KB:", len(tsv)//1024)
