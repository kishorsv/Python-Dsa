"use client";

import type { Problem } from "../data/types";
import { buildProgram } from "./pyenv";
import { deepEqual } from "./compare";

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/pyodide.mjs";
const PYODIDE_DIR = "https://cdn.jsdelivr.net/pyodide/v0.25.1/full/";

let pyodidePromise: Promise<any> | null = null;

async function loadPyodideRuntime(): Promise<any> {
  // webpackIgnore keeps this a NATIVE browser import. Without it, webpack
  // constant-folds the URL string and rewrites import() through its
  // "lazy recursive" loader, which wraps the ESM namespace and breaks
  // loadPyodide ("z.default.parse is not a function").
  // indexURL must also be explicit or the loader can't locate its .wasm
  // and stdlib files.
  const { loadPyodide } = await import(/* webpackIgnore: true */ PYODIDE_URL);
  const py = await loadPyodide({ indexURL: PYODIDE_DIR });
  // Pyodide 0.25.x can stall its main-thread scheduler during the first batch
  // of runPythonAsync calls (starving the timeout timer, so correct code looks
  // like an infinite loop). Warm the interpreter up before any timed test runs.
  await Promise.race([
    py.runPythonAsync("import json\n1 + 1"),
    new Promise((_, reject) => setTimeout(() => reject(new Error("runtime warm-up timed out")), 30000))
  ]);
  return py;
}

async function getPyodide(): Promise<any> {
  if (!pyodidePromise) {
    pyodidePromise = loadPyodideRuntime().catch((e) => {
      pyodidePromise = null; // allow the next attempt to retry with a fresh instance
      throw e;
    });
  }
  return pyodidePromise;
}

/** Drop the cached interpreter so the next call loads a fresh one. */
export function resetRuntime(): void {
  pyodidePromise = null;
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

const RUN_TIMEOUT_MS = 6000;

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
    // A stalled interpreter can't be trusted; the next run gets a fresh one.
    resetRuntime();
  }
  const timeMs = performance.now() - start;

  if (timedOut) {
    return {
      label: tc.label ?? "case",
      passed: false,
      expected: prettify(tc.expected),
      got: "⏱ timeout — likely too slow",
      error: "Execution timed out. If your code looks correct, hit Run again (the in-browser runtime sometimes stalls on its first use).",
      timeMs
    };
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
  } catch (e) {
    return {
      passed: false,
      testsPassed: 0,
      testsTotal: problem.testCases.length,
      cases: [],
      error: `Couldn't load the Python runtime (${String(e).slice(0, 160)}). Check your connection and try again.`,
      totalTimeMs: 0,
      timedOut: false
    };
  }

  const cases: CaseResult[] = [];
  const start = performance.now();
  for (let i = 0; i < problem.testCases.length; i++) {
    onStatus?.(`Running test ${i + 1}/${problem.testCases.length}…`);
    let res: CaseResult;
    try {
      res = await runOne(pyodide, problem, problem.testCases[i], userCode);
    } catch (e) {
      // One broken case must never abort the whole run or leave the UI stuck.
      res = {
        label: problem.testCases[i].label ?? `Test ${i + 1}`,
        passed: false,
        expected: prettify(problem.testCases[i].expected),
        got: "(runner error)",
        error: String(e).slice(0, 300),
        timeMs: 0
      };
    }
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
