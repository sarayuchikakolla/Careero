import JsWorker from "@/workers/jsRunner.worker?worker";
import PyWorker from "@/workers/pyRunner.worker?worker";
import { makeResult, type Compare, type TestCase, type TestResult } from "@/lib/codeHarness";

export type Language = "javascript" | "python";

const PER_TEST_TIMEOUT_MS = 3000;
const PY_LOAD_TIMEOUT_MS = 90000;

let pyWorker: Worker | null = null; // kept alive so the Python runtime only downloads once

export interface RunOptions {
  language: Language;
  code: string;
  fnName: string; // JS function name
  pyName: string; // Python function name
  tests: TestCase[];
  compare: Compare;
  onStatus?: (s: string) => void;
}

export interface RunOutcome {
  results: TestResult[];
  fatalError?: string; // syntax error, missing function, runtime failed to load
}

/** Runs the tests in an isolated worker. Infinite loops are killed after 3 seconds. */
export function runTests(opts: RunOptions): Promise<RunOutcome> {
  const { language, code, tests, compare } = opts;

  return new Promise((resolve) => {
    const worker: Worker = language === "javascript" ? new JsWorker() : pyWorker ?? (pyWorker = new PyWorker());
    const results: TestResult[] = [];
    let current = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let finished = false;

    const finish = (outcome: Partial<RunOutcome> = {}) => {
      if (finished) return;
      finished = true;
      if (timer) clearTimeout(timer);
      worker.removeEventListener("message", onMessage);
      if (language === "javascript") worker.terminate();
      resolve({ results, ...outcome });
    };

    const arm = (ms: number) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        // The code ran too long: kill the worker, mark this test as timed out and the rest as skipped.
        worker.terminate();
        if (language === "python") pyWorker = null;
        if (current < tests.length) {
          results.push(makeResult(current, tests[current], "timeout", "", [], ms, `Time limit exceeded (${PER_TEST_TIMEOUT_MS / 1000}s). Check for an infinite loop or a slow algorithm.`));
          for (let i = current + 1; i < tests.length; i++) results.push(makeResult(i, tests[i], "skipped", "", [], 0, "Not run because an earlier test timed out."));
        }
        finish();
      }, ms);
    };

    function onMessage(e: MessageEvent) {
      const m = e.data as { type: string; index?: number; result?: TestResult; error?: string };
      if (m.type === "loading") {
        opts.onStatus?.("Loading Python runtime (first time only)…");
        arm(PY_LOAD_TIMEOUT_MS);
      } else if (m.type === "ready") {
        opts.onStatus?.("Running tests…");
        arm(PER_TEST_TIMEOUT_MS);
      } else if (m.type === "start") {
        current = m.index ?? current;
        arm(PER_TEST_TIMEOUT_MS);
      } else if (m.type === "result" && m.result) {
        results.push(m.result);
      } else if (m.type === "done") {
        finish();
      } else if (m.type === "fatal") {
        finish({ fatalError: m.error });
      }
    }

    worker.addEventListener("message", onMessage);
    worker.addEventListener("error", (ev) => finish({ fatalError: ev.message || "The code runner crashed." }));
    arm(language === "python" ? PY_LOAD_TIMEOUT_MS : PER_TEST_TIMEOUT_MS * 2);
    worker.postMessage({ code, fnName: opts.fnName, pyName: opts.pyName, tests, compare });
  });
}
