import { compileJs, runJsTest, type TestCase, type Compare } from "@/lib/codeHarness";

const ctx = self as unknown as { postMessage(m: unknown): void; onmessage: ((e: MessageEvent) => void) | null };

ctx.onmessage = (e: MessageEvent) => {
  const { code, fnName, tests, compare } = e.data as { code: string; fnName: string; tests: TestCase[]; compare: Compare };
  let logs: string[] = [];
  const push = (...a: unknown[]) => {
    if (logs.length < 20) logs.push(a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" ").slice(0, 300));
  };
  console.log = push;
  console.info = push;
  console.warn = push;

  let fn: (...a: unknown[]) => unknown;
  try {
    fn = compileJs(code, fnName);
  } catch (err) {
    ctx.postMessage({ type: "fatal", error: err instanceof Error ? `${err.name}: ${err.message}` : String(err) });
    return;
  }
  tests.forEach((t, i) => {
    logs = [];
    ctx.postMessage({ type: "start", index: i });
    ctx.postMessage({ type: "result", result: runJsTest(fn, t, i, compare, logs) });
  });
  ctx.postMessage({ type: "done" });
};
