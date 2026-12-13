// Pure helpers for running + judging coding problems. No DOM, no workers, so Vitest can test them.

export type Compare = "exact" | "unordered" | "unordered-nested";

export interface TestCase {
  args: unknown[];
  expected: unknown;
  hidden?: boolean;
}

export type TestStatus = "passed" | "failed" | "error" | "timeout" | "skipped";

export interface TestResult {
  index: number;
  hidden: boolean;
  status: TestStatus;
  passed: boolean;
  input: string;
  expected: string;
  actual: string;
  error?: string;
  logs: string[];
  ms: number;
}

const stable = (v: unknown) => JSON.stringify(v);

/** Make results comparable. Handles problems where several answers are equally correct. */
export function normalize(value: unknown, mode: Compare): unknown {
  if (!Array.isArray(value)) return value;
  if (mode === "unordered") return [...value].sort((a, b) => (stable(a) < stable(b) ? -1 : stable(a) > stable(b) ? 1 : 0));
  if (mode === "unordered-nested") {
    return value
      .map((g) => (Array.isArray(g) ? [...g].sort() : g))
      .sort((a, b) => (stable(a) < stable(b) ? -1 : stable(a) > stable(b) ? 1 : 0));
  }
  return value;
}

export function isEqual(actual: unknown, expected: unknown, mode: Compare): boolean {
  if (actual === undefined) return false; // a function that returns nothing is never correct
  return stable(normalize(actual, mode)) === stable(normalize(expected, mode));
}

export const show = (v: unknown) => {
  try {
    const s = JSON.stringify(v);
    return s === undefined ? "undefined" : s.length > 400 ? s.slice(0, 400) + "…" : s;
  } catch {
    return String(v);
  }
};

export const makeResult = (
  index: number,
  test: TestCase,
  status: TestStatus,
  actual: string,
  logs: string[],
  ms: number,
  error?: string,
): TestResult => ({
  index,
  hidden: !!test.hidden,
  status,
  passed: status === "passed",
  input: test.args.map(show).join(", "),
  expected: show(test.expected),
  actual,
  error,
  logs,
  ms: Math.round(ms * 10) / 10,
});

/** Compile the user's JS and return the target function, or throw a readable error. */
export function compileJs(code: string, fnName: string): (...args: unknown[]) => unknown {
  const factory = new Function(`${code}\n;return typeof ${fnName} === "function" ? ${fnName} : undefined;`);
  const fn = factory();
  if (typeof fn !== "function") throw new Error(`Function "${fnName}" was not found. Keep the function name from the starter code.`);
  return fn as (...args: unknown[]) => unknown;
}

const cloneArgs = (args: unknown[]) => JSON.parse(JSON.stringify(args)) as unknown[];

/** Run one test in the current context (used inside the JS worker, and directly by unit tests). */
export function runJsTest(fn: (...a: unknown[]) => unknown, test: TestCase, index: number, compare: Compare, logs: string[]): TestResult {
  const start = performance.now();
  try {
    const actual = fn(...cloneArgs(test.args)); // clone so a solution that mutates its input cannot affect later tests
    const ok = isEqual(actual, test.expected, compare);
    return makeResult(index, test, ok ? "passed" : "failed", show(actual), logs, performance.now() - start);
  } catch (e) {
    return makeResult(index, test, "error", "", logs, performance.now() - start, e instanceof Error ? `${e.name}: ${e.message}` : String(e));
  }
}

export interface Summary {
  passed: number;
  total: number;
  score: number; // 0-100, purely passed / total
  solved: boolean;
}

export const summarize = (results: TestResult[], total = results.length): Summary => {
  const passed = results.filter((r) => r.passed).length;
  return { passed, total, score: total ? Math.round((passed / total) * 100) : 0, solved: total > 0 && passed === total };
};
