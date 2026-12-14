import { describe, it, expect } from "vitest";
import {
  LANGS, limitsFor, outputsMatch, pickLanguageId, runOutcome, judgeOne, summarize, toB64, fromB64,
} from "../../supabase/functions/_shared/judge";
import { headline, type ProblemRunResult } from "@/lib/codeRunner";

const list = [
  { id: 50, name: "C (GCC 9.2.0)" }, { id: 75, name: "C (Clang 7.0.1)" }, { id: 54, name: "C++ (GCC 9.2.0)" },
  { id: 71, name: "Python (3.8.1)" }, { id: 70, name: "Python (2.7.17)" }, { id: 100, name: "Python (3.12.5)" }, { id: 88, name: "Python for ML (3.7.7)" },
  { id: 62, name: "Java (OpenJDK 13.0.1)" }, { id: 91, name: "Java (JDK 17.0.6)" }, { id: 96, name: "JavaFX (OpenJDK 17.0.6)" },
  { id: 51, name: "C# (Mono 6.6.0.161)" }, { id: 63, name: "JavaScript (Node.js 12.14.0)" }, { id: 97, name: "JavaScript (Node.js 20.17.0)" },
];

describe("language ids", () => {
  it("picks the newest matching version and ignores look-alikes", () => {
    expect(pickLanguageId(list, "python")?.id).toBe(100); // not 2.7, not "Python for ML"
    expect(pickLanguageId(list, "java")?.id).toBe(91); // not JavaFX
    expect(pickLanguageId(list, "c")?.id).toBe(50); // GCC, not Clang
    expect(pickLanguageId(list, "cpp")?.id).toBe(54);
    expect(pickLanguageId(list, "javascript")?.id).toBe(97);
    expect(pickLanguageId(list, "csharp")?.id).toBe(51);
    expect(pickLanguageId(list, "go")).toBeNull();
    expect(pickLanguageId(list, "nope")).toBeNull();
  });
  it("every language has a fallback id", () => {
    Object.values(LANGS).forEach((l) => expect(l.fallbackId).toBeGreaterThan(0));
  });
});

describe("limits", () => {
  it("gives slower languages more time and caps at the judge maximum", () => {
    expect(limitsFor("cpp", 2).cpu_time_limit).toBe(2);
    expect(limitsFor("python", 2).cpu_time_limit).toBe(6);
    expect(limitsFor("python", 10).cpu_time_limit).toBe(15);
    expect(limitsFor("java", 2).memory_limit).toBeGreaterThan(200000);
    expect(limitsFor("cpp", 2).memory_limit).toBeUndefined();
  });
});

describe("output comparison", () => {
  it("ignores trailing spaces, trailing blank lines and CRLF", () => {
    expect(outputsMatch("1 2 3 \n4\n\n", "1 2 3\n4")).toBe(true);
    expect(outputsMatch("a\r\nb\r\n", "a\nb")).toBe(true);
  });
  it("is strict about everything else", () => {
    expect(outputsMatch("1 2", "1  2")).toBe(false);
    expect(outputsMatch("yes", "Yes")).toBe(false);
    expect(outputsMatch("1\n2", "1")).toBe(false);
    expect(outputsMatch("", "0")).toBe(false);
    expect(outputsMatch(" 5", "5")).toBe(false); // leading spaces count
  });
});

describe("base64 + verdicts", () => {
  it("round-trips unicode", () => {
    expect(fromB64(toB64("héllo ✓\nline2"))).toBe("héllo ✓\nline2");
    expect(fromB64(null)).toBe("");
  });
  it("maps judge status ids", () => {
    expect(runOutcome(3)).toBe("ok");
    expect(runOutcome(5)).toBe("time_limit");
    expect(runOutcome(6)).toBe("compile_error");
    expect(runOutcome(11)).toBe("runtime_error");
    expect(runOutcome(13)).toBe("error");
    expect(runOutcome(undefined)).toBe("error");
  });
  it("hidden tests never reveal input, expected or actual output", () => {
    const raw = { status: { id: 3 }, stdout: toB64("zzz-actual"), time: "0.010" };
    const hidden = judgeOne(4, raw, "secret-input", "secret-answer", false);
    expect(hidden.passed).toBe(false);
    expect(hidden.status).toBe("wrong_answer");
    expect(JSON.stringify(hidden)).not.toMatch(/secret|zzz/);
    const visible = judgeOne(0, raw, "in", "out", true);
    expect(visible).toMatchObject({ input: "in", expected: "out", actual: "zzz-actual" });
    expect(judgeOne(0, { status: { id: 3 }, stdout: toB64("out\n") }, "in", "out", false).passed).toBe(true);
  });
  it("scores = passed / total", () => {
    const v = [1, 2, 3, 4].map((i) => judgeOne(i, { status: { id: 3 }, stdout: toB64(i <= 3 ? "ok" : "no") }, "", "ok", false));
    expect(summarize(v)).toEqual({ passed: 3, total: 4, score: 75, solved: false });
    expect(summarize([], 5).score).toBe(0);
  });
});

describe("headline", () => {
  const base = (over: Partial<ProblemRunResult>): ProblemRunResult => ({
    mode: "submit", language: "cpp", results: [], summary: { passed: 0, total: 1, score: 0, solved: false }, ...over,
  });
  const r = (status: any) => ({ index: 0, hidden: false, status, passed: false, time_ms: 1, memory_kb: 1 });
  it("picks the most useful headline", () => {
    expect(headline(base({ compile_error: "x" })).label).toBe("Compilation Error");
    expect(headline(base({ summary: { passed: 1, total: 1, score: 100, solved: true } })).ok).toBe(true);
    expect(headline(base({ results: [r("wrong_answer"), r("runtime_error")] })).label).toBe("Runtime Error");
    expect(headline(base({ results: [r("wrong_answer"), r("time_limit")] })).label).toBe("Time Limit Exceeded");
    expect(headline(base({ results: [r("wrong_answer")] })).label).toBe("Wrong Answer");
  });
});
