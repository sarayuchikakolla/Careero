import { isEqual, makeResult, show, type TestCase, type Compare } from "@/lib/codeHarness";

const ctx = self as unknown as { postMessage(m: unknown): void; onmessage: ((e: MessageEvent) => void) | null };
const PYODIDE = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pyodide: any = null;
let loading: Promise<void> | null = null;

async function ensurePyodide() {
  if (pyodide) return;
  if (!loading) {
    loading = (async () => {
      ctx.postMessage({ type: "loading" });
      const mod = await import(/* @vite-ignore */ `${PYODIDE}pyodide.mjs`);
      pyodide = await mod.loadPyodide({ indexURL: PYODIDE });
    })();
  }
  await loading;
}

ctx.onmessage = async (e: MessageEvent) => {
  const { code, pyName, tests, compare } = e.data as { code: string; pyName: string; tests: TestCase[]; compare: Compare };
  try {
    await ensurePyodide();
  } catch (err) {
    ctx.postMessage({ type: "fatal", error: `Could not load the Python runtime (check your internet connection). ${err instanceof Error ? err.message : ""}` });
    return;
  }
  ctx.postMessage({ type: "ready" });

  let logs: string[] = [];
  pyodide.setStdout({ batched: (s: string) => { if (logs.length < 20) logs.push(String(s).slice(0, 300)); } });
  pyodide.setStderr({ batched: (s: string) => { if (logs.length < 20) logs.push(String(s).slice(0, 300)); } });

  const ns = pyodide.globals.get("dict")();
  try {
    pyodide.runPython(code, { globals: ns });
    if (!ns.has(pyName)) throw new Error(`Function "${pyName}" was not found. Keep the function name from the starter code.`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    ctx.postMessage({ type: "fatal", error: msg.split("\n").slice(-4).join("\n") });
    return;
  }

  tests.forEach((t, i) => {
    logs = [];
    ctx.postMessage({ type: "start", index: i });
    const start = performance.now();
    try {
      ns.set("__args", JSON.stringify(t.args));
      const out = pyodide.runPython(`import json as __json\n__json.dumps(${pyName}(*__json.loads(__args)))`, { globals: ns });
      const actual = out === undefined || out === null ? undefined : JSON.parse(String(out));
      const ok = isEqual(actual, t.expected, compare);
      ctx.postMessage({ type: "result", result: makeResult(i, t, ok ? "passed" : "failed", show(actual), logs, performance.now() - start) });
    } catch (err) {
      const msg = (err instanceof Error ? err.message : String(err)).trim().split("\n").slice(-3).join("\n");
      ctx.postMessage({ type: "result", result: makeResult(i, t, "error", "", logs, performance.now() - start, msg) });
    }
  });
  ctx.postMessage({ type: "done" });
};
