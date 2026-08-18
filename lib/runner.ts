"use client";

import type { Problem } from "../data/types";
import { buildProgram } from "./pyenv";
import { deepEqual } from "./compare";

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.mjs";
const PYODIDE_DIR = "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/";

let pyodidePromise: Promise<any> | null = null;

async function getPyodide(): Promise<any> {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      // dynamic CDN import; indexURL must be explicit or the loader can't locate
      // its .wasm / stdlib files ("z.default.parse is not a function" otherwise)
      const { loadPyodide } = await import(PYODIDE_URL);
      return loadPyodide({ indexURL: PYODIDE_DIR });
    })();
  }
  return pyodidePromise;
}

export interface CaseResult {
  label: string;
  passed: boolean;
  expected: string;
  got: string;
  error?: string;
  stdout?: string;
  timeMs: number;
}

export interface RunResult {
  passed: boolean;
  testsPassed: number;
  testsTotal: number;
  cases: CaseResult[];
  error?: string;
  totalTimeMs: number;
  timedOut: boolean;
}

function prettify(v: unknown): string {
  if (v === null || v === undefined) return "None";
  if (typeof v === "string") return `'${v}'`;
  if (typeof v === "boolean") return v ? "True" : "False";
  if (Array.isArray(v)) return `[${v.map(prettify).join(", ")}]`;
  if (typeof v === "object") return `{${Object.entries(v as Record<string, unknown>).map(([k, x]) => `${k}: ${prettify(x)}`).join(", ")}}`;
  return String(v);
}

function parseResult(stdout: string): { ok: boolean; value?: unknown; missing: boolean } {
  for (const line of stdout.split("\n")) {
    if (line.startsWith("__RESULT__")) {
      const raw = line.slice("__RESULT__".length);
      try {
        return { ok: true, value: JSON.parse(raw), missing: false };
      } catch {
        return { ok: false, missing: false };
      }
    }
  }
  return { ok: false, missing: true };
}

const RUN_TIMEOUT_MS = 4000;

async function runOne(pyodide: any, problem: Problem, tc: { args: unknown[]; expected: unknown; label?: string }, userCode: string): Promise<CaseResult> {
  const program = buildProgram(problem, tc, userCode);
  const start = performance.now();
  let stdout = "";
  let timedOut = false;

  pyodide.setStdout({ batched: (s: string) => (stdout += s + "\n") });
  const pythonPromise = pyodide.runPythonAsync(program);

  const result = await Promise.race([
    pythonPromise.then(() => ({ timeout: false as const })),
    new Promise<{ timeout: true }>((resolve) => setTimeout(() => resolve({ timeout: true }), RUN_TIMEOUT_MS))
  ]);

  if (result.timeout) {
    timedOut = true;
    // Try to interrupt; the interpreter may need a fresh reload next time.
    try {
      pyodide._module._PyErr_Clear?.();
    } catch {
      /* ignore */
    }
  }
  const timeMs = performance.now() - start;

  if (timedOut) {
    return { label: tc.label ?? "case", passed: false, expected: prettify(tc.expected), got: "⏱ timeout — likely too slow", error: "Execution timed out. Is your complexity optimal?", timeMs };
  }

  // capture stderr from exceptions
  let error: string | undefined;
  try {
    if (stdout.includes("Traceback") || stdout.includes("Error")) {
      error = stdout.trim().split("\n").slice(-4).join("\n");
    }
  } catch {
    /* ignore */
  }

  const parsed = parseResult(stdout);
  let passed = false;
  let got = "—";
  if (parsed.ok) {
    passed = deepEqual(parsed.value, tc.expected, problem.compare ?? "exact");
    got = prettify(parsed.value);
  } else if (parsed.missing) {
    got = stdout.trim() || "(no output)";
    error = error ?? "Your function did not produce a result. Did you define it with the right name?";
  } else {
    got = "(unparseable result)";
    error = error ?? "Could not read the result. Check for stray prints?";
  }

  return {
    label: tc.label ?? "case",
    passed,
    expected: prettify(tc.expected),
    got,
    error,
    stdout: stdout.trim(),
    timeMs: Math.round(timeMs)
  };
}

export async function runAllTests(problem: Problem, userCode: string, onStatus?: (msg: string) => void): Promise<RunResult> {
  onStatus?.("Loading Python runtime…");
  let pyodide: any;
  try {
    pyodide = await getPyodide();
  } catch {
    return {
      passed: false,
      testsPassed: 0,
      testsTotal: problem.testCases.length,
      cases: [],
      error: "Couldn't load the Python runtime (network). Check your connection and try again.",
      totalTimeMs: 0,
      timedOut: false
    };
  }

  const cases: CaseResult[] = [];
  const start = performance.now();
  for (let i = 0; i < problem.testCases.length; i++) {
    onStatus?.(`Running test ${i + 1}/${problem.testCases.length}…`);
    const res = await runOne(pyodide, problem, problem.testCases[i], userCode);
    cases.push(res);
  }
  const passed = cases.filter((c) => c.passed).length;
  const anyError = cases.find((c) => c.error);
  return {
    passed: passed === cases.length,
    testsPassed: passed,
    testsTotal: cases.length,
    cases,
    error: anyError?.error,
    totalTimeMs: Math.round(performance.now() - start),
    timedOut: cases.some((c) => c.error?.includes("timeout"))
  };
}

/** Minimal execution for the playground: run a full script, return stdout/stderr. */
export async function runScript(code: string, onStatus?: (msg: string) => void): Promise<{ stdout: string; error?: string; timeMs: number }> {
  onStatus?.("Loading Python runtime…");
  let pyodide: any;
  try {
    pyodide = await getPyodide();
  } catch {
    return { stdout: "", error: "Couldn't load the Python runtime (network). Check your connection and try again.", timeMs: 0 };
  }
  let stdout = "";
  pyodide.setStdout({ batched: (s: string) => (stdout += s + "\n") });
  const start = performance.now();
  let error: string | undefined;
  const runner = pyodide.runPythonAsync(code).then(
    () => undefined,
    (e: unknown) => {
      error = String(e);
    }
  );
  const timedOut = await Promise.race([
    runner.then(() => false),
    new Promise<boolean>((resolve) => setTimeout(() => resolve(true), RUN_TIMEOUT_MS * 2))
  ]);
  if (timedOut) error = "Execution timed out (8s). Check for infinite loops.";
  return { stdout: stdout.trim(), error, timeMs: Math.round(performance.now() - start) };
}
