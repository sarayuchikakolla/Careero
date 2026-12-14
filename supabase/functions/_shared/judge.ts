// Pure helpers for the online judge. No network, no Deno APIs, so Vitest can test them too.

export interface LangSpec {
  /** Matches the language name used by Judge0, e.g. "C++ (GCC 9.2.0)". The newest matching version is used. */
  pattern: RegExp;
  /** Judge0 CE language id, used only if the instance's language list cannot be read. */
  fallbackId: number;
  /** Multiplies the problem's time limit (slower languages get more time). */
  cpuMult: number;
  /** JVM languages need a bigger memory limit than the Judge0 default. */
  bigMemory?: boolean;
}

export const LANGS: Record<string, LangSpec> = {
  c: { pattern: /^C \(GCC/i, fallbackId: 50, cpuMult: 1 },
  cpp: { pattern: /^C\+\+ \(GCC/i, fallbackId: 54, cpuMult: 1 },
  java: { pattern: /^Java \((OpenJDK|JDK)/i, fallbackId: 62, cpuMult: 2, bigMemory: true },
  python: { pattern: /^Python \(3/i, fallbackId: 71, cpuMult: 3 },
  javascript: { pattern: /^JavaScript \(Node/i, fallbackId: 63, cpuMult: 2 },
  typescript: { pattern: /^TypeScript/i, fallbackId: 74, cpuMult: 2 },
  csharp: { pattern: /^C# \(/i, fallbackId: 51, cpuMult: 2 },
  go: { pattern: /^Go \(/i, fallbackId: 60, cpuMult: 1 },
  kotlin: { pattern: /^Kotlin/i, fallbackId: 78, cpuMult: 2.5, bigMemory: true },
  rust: { pattern: /^Rust/i, fallbackId: 73, cpuMult: 1 },
  swift: { pattern: /^Swift/i, fallbackId: 83, cpuMult: 2 },
  php: { pattern: /^PHP/i, fallbackId: 68, cpuMult: 3 },
  ruby: { pattern: /^Ruby/i, fallbackId: 72, cpuMult: 3 },
  scala: { pattern: /^Scala/i, fallbackId: 81, cpuMult: 2.5, bigMemory: true },
  dart: { pattern: /^Dart/i, fallbackId: 90, cpuMult: 2 },
  r: { pattern: /^R \(/i, fallbackId: 80, cpuMult: 4 },
};

export const LANGUAGE_KEYS = Object.keys(LANGS);

const versionOf = (name: string): number[] => {
  const m = name.match(/\((?:[^)\d]*?)(\d+(?:\.\d+)*)/);
  return m ? m[1].split(".").map(Number) : [0];
};
const cmpVersion = (a: number[], b: number[]) => {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    const d = (a[i] ?? 0) - (b[i] ?? 0);
    if (d) return d;
  }
  return 0;
};

/** Picks the Judge0 language id for one of our language keys from the instance's /languages list. */
export function pickLanguageId(list: { id: number; name: string }[], key: string): { id: number; name: string } | null {
  const spec = LANGS[key];
  if (!spec) return null;
  const hits = list.filter((l) => spec.pattern.test(l.name));
  if (!hits.length) return null;
  hits.sort((a, b) => cmpVersion(versionOf(b.name), versionOf(a.name)));
  return hits[0];
}

/** Judge0 limits for one run. cpu time is in seconds. */
export function limitsFor(key: string, timeLimit: number) {
  const spec = LANGS[key];
  const cpu = Math.min(15, Math.max(1, Math.round(timeLimit * (spec?.cpuMult ?? 1) * 2) / 2));
  return {
    cpu_time_limit: cpu,
    wall_time_limit: Math.min(20, cpu * 2 + 3),
    ...(spec?.bigMemory ? { memory_limit: 256000 } : {}),
  };
}

export type Verdict = "passed" | "wrong_answer" | "runtime_error" | "time_limit" | "compile_error" | "error";

/** Judge0 status id -> what happened to the process (before comparing the output). */
export function runOutcome(statusId: number | undefined): "ok" | Exclude<Verdict, "passed" | "wrong_answer"> {
  if (statusId === 3 || statusId === 4) return "ok";
  if (statusId === 5) return "time_limit";
  if (statusId === 6) return "compile_error";
  if (statusId !== undefined && statusId >= 7 && statusId <= 12) return "runtime_error";
  return "error";
}

const normalizeLines = (s: string) => {
  const lines = s.replace(/\r\n?/g, "\n").split("\n").map((l) => l.replace(/\s+$/, ""));
  while (lines.length && lines[lines.length - 1] === "") lines.pop();
  return lines;
};

/** Output matches if every line is equal after removing trailing spaces and trailing blank lines. */
export function outputsMatch(actual: string, expected: string): boolean {
  const a = normalizeLines(actual), e = normalizeLines(expected);
  return a.length === e.length && a.every((l, i) => l === e[i]);
}

export const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n) + "…" : s);

export const toB64 = (s: string): string => {
  const bytes = new TextEncoder().encode(s);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};

export const fromB64 = (s: string | null | undefined): string => {
  if (!s) return "";
  const bin = atob(s.replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
};

export interface RawResult {
  status?: { id: number; description?: string };
  stdout?: string | null;
  stderr?: string | null;
  compile_output?: string | null;
  message?: string | null;
  time?: string | null;
  memory?: number | null;
}

export interface TestVerdict {
  index: number;
  hidden: boolean;
  status: Verdict;
  passed: boolean;
  time_ms: number | null;
  memory_kb: number | null;
  input?: string;
  expected?: string;
  actual?: string;
  error?: string;
}

/** Turns one Judge0 result into the verdict we send to the browser. Hidden tests never reveal input/expected/actual. */
export function judgeOne(index: number, raw: RawResult, input: string, expected: string, isSample: boolean): TestVerdict {
  const outcome = runOutcome(raw.status?.id);
  const stdout = fromB64(raw.stdout);
  const time_ms = raw.time != null ? Math.round(parseFloat(raw.time) * 1000) : null;
  const base = { index, hidden: !isSample, time_ms, memory_kb: raw.memory ?? null };

  if (outcome !== "ok") {
    const detail = fromB64(raw.stderr) || fromB64(raw.message) || fromB64(raw.compile_output) || raw.status?.description || "";
    return { ...base, status: outcome, passed: false, error: clip(detail, 600), ...(isSample ? { input: clip(input, 400), expected: clip(expected, 400) } : {}) };
  }
  const ok = outputsMatch(stdout, expected);
  return {
    ...base,
    status: ok ? "passed" : "wrong_answer",
    passed: ok,
    ...(isSample ? { input: clip(input, 400), expected: clip(expected, 400), actual: clip(stdout, 400) } : {}),
  };
}

export const summarize = (verdicts: TestVerdict[], total = verdicts.length) => {
  const passed = verdicts.filter((v) => v.passed).length;
  return { passed, total, score: total ? Math.round((passed / total) * 100) : 0, solved: total > 0 && passed === total };
};
