import { describe, it, expect } from "vitest";
import { PROBLEMS } from "@/lib/codingProblems";
import { compileJs, runJsTest, summarize, isEqual, normalize } from "@/lib/codeHarness";
import { REFERENCES, WRONG } from "./codingReferences";

const run = (code: string, p: (typeof PROBLEMS)[number]) => {
  const fn = compileJs(code, p.fnName);
  return summarize(p.tests.map((t, i) => runJsTest(fn, t, i, p.compare, [])));
};

describe("problem bank", () => {
  it("has unique ids and a reference solution for every problem", () => {
    expect(new Set(PROBLEMS.map((p) => p.id)).size).toBe(PROBLEMS.length);
    PROBLEMS.forEach((p) => expect(REFERENCES[p.id], p.id).toBeTruthy());
  });

  it("every problem has visible AND hidden tests and starter code in both languages", () => {
    PROBLEMS.forEach((p) => {
      expect(p.tests.some((t) => !t.hidden), p.id).toBe(true);
      expect(p.tests.some((t) => t.hidden), p.id).toBe(true);
      expect(p.starter.javascript).toContain(`function ${p.fnName}`);
      expect(p.starter.python).toContain(`def ${p.pyName}(`);
    });
  });

  PROBLEMS.forEach((p) => {
    it(`${p.title}: the correct JS solution passes every test`, () => {
      const s = run(REFERENCES[p.id].js, p);
      expect(s.passed).toBe(s.total);
      expect(s.score).toBe(100);
    });
    it(`${p.title}: the untouched starter code scores 0`, () => {
      expect(run(p.starter.javascript, p).score).toBe(0);
    });
  });

  it("hidden tests catch plausible wrong solutions", () => {
    for (const id of ["maximum-subarray", "longest-substring", "valid-parentheses"]) {
      const p = PROBLEMS.find((x) => x.id === id)!;
      const s = run(WRONG[id], p);
      expect(s.solved, id).toBe(false);
    }
  });

  it("a solution that mutates its input cannot break later tests", () => {
    const p = PROBLEMS.find((x) => x.id === "binary-search")!;
    const s = run(`function search(nums,t){ const i=nums.indexOf(t); nums.length=0; return i; }`, p);
    expect(s.score).toBe(100);
  });
});

describe("answer comparison", () => {
  it("accepts any order where the problem allows it", () => {
    expect(isEqual([1, 0], [0, 1], "unordered")).toBe(true);
    expect(isEqual([[ "b","a"], ["c"]], [["c"], ["a","b"]], "unordered-nested")).toBe(true);
    expect(isEqual([1, 0], [0, 1], "exact")).toBe(false);
  });
  it("never accepts undefined, and treats -0 like 0", () => {
    expect(isEqual(undefined, undefined, "exact")).toBe(false);
    expect(isEqual([-0, 1], [0, 1], "exact")).toBe(true);
    expect(normalize(5, "exact")).toBe(5);
  });
  it("reports syntax errors and missing functions clearly", () => {
    expect(() => compileJs("function f( {", "f")).toThrow();
    expect(() => compileJs("function g(){}", "f")).toThrow(/not found/);
  });
});
