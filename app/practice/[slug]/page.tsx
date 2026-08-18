"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useApp, xpForProblem } from "@/lib/store";
import { PROBLEMS } from "@/data/problems";
import { runAllTests } from "@/lib/runner";
import { askMentor } from "@/lib/ai";
import { Button, Card, Chip, CodeBlock, DifficultyBadge, EmptyState, Reveal, SectionLabel } from "@/components/ui";
import { fmtClock } from "@/lib/utils";
import {
  AlertTriangle, ArrowLeft, Bot, Bookmark, CheckCircle2, ChevronDown, Clock, Code2, Lightbulb, Play, RotateCcw, Send, TerminalSquare, XCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false, loading: () => <div className="skeleton h-full w-full" /> });

export default function SolverPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { progress, actions } = useApp();
  const problem = PROBLEMS.find((p) => p.slug === params.slug);
  const [code, setCode] = useState<string>("");
  const [runResult, setRunResult] = useState<Awaited<ReturnType<typeof runAllTests>> | null>(null);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState("");
  const [hintLevel, setHintLevel] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [review, setReview] = useState<string | null>(null);
  const [reviewing, setReviewing] = useState(false);
  const [tabs, setTabs] = useState<"tests" | "console">("tests");
  const [solutionUnlocked, setSolutionUnlocked] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!problem) return;
    setCode(`def ${problem.functionName.split("(")[0]}(${problem.params.join(", ")}):\n    # Write your solution here\n    pass`);
    setRunResult(null);
    setHintLevel(0);
    setShowSolution(false);
    setElapsed(0);
    setReview(null);
    setSolutionUnlocked(progress.problems[problem.slug]?.attempts ? progress.problems[problem.slug]!.attempts > 0 : false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [problem?.slug]);

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const record = (res: Awaited<ReturnType<typeof runAllTests>>) => {
    if (!problem) return;
    actions.recordAttempt({
      problem,
      passed: res.passed,
      timeMs: elapsed * 1000,
      code,
      testsPassed: res.testsPassed,
      testsTotal: res.testsTotal,
      error: res.error
    });
    setSolutionUnlocked(true);
  };

  const run = async () => {
    if (!problem || running) return;
    setRunning(true);
    setReview(null);
    try {
      const res = await runAllTests(problem, code, setStatus);
      setRunResult(res);
      setTabs("tests");
    } finally {
      setRunning(false);
      setStatus("");
    }
  };

  const submit = async () => {
    if (!problem || running) return;
    setRunning(true);
    setReview(null);
    try {
      const res = await runAllTests(problem, code, setStatus);
      setRunResult(res);
      setTabs("tests");
      record(res);
      if (res.passed) {
        // celebrate
      }
    } finally {
      setRunning(false);
      setStatus("");
    }
  };

  const doReview = async () => {
    if (!problem || !runResult) return;
    setReviewing(true);
    const ai = await askMentor({
      mode: "debug",
      message: "Review my code and test results.",
      problemSlug: problem.slug,
      code,
      runResult: {
        passed: runResult.passed,
        testsPassed: runResult.testsPassed,
        testsTotal: runResult.testsTotal,
        error: runResult.error,
        firstFailed: runResult.cases.find((c) => !c.passed)?.label
      }
    });
    setReview(ai.text);
    setReviewing(false);
  };

  const solved = progress.problems[problem?.slug ?? ""]?.status === "solved";
  const bookmarked = problem ? progress.bookmarks[problem.slug] != null : false;

  if (!problem) notFound();
  const signature = problem.functionName;

  return (
    <div className="flex h-[calc(100vh-56px)] flex-col gap-0">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-4 py-2.5">
        <button onClick={() => router.back()} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800" aria-label="Back">
          <ArrowLeft size={17} />
        </button>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 truncate text-[14px] font-bold text-ink-900 dark:text-white">
            {problem.title}
            <DifficultyBadge difficulty={problem.difficulty} />
            {solved && <Chip tone="success">✓</Chip>}
          </p>
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-ink-400">
            <span>{problem.topic}</span>
            {problem.patterns.map((p) => <span key={p} className="rounded bg-violet-500/10 px-1.5 py-0.5 text-violet-500">{p.replace(/-/g, " ")}</span>)}
          </div>
        </div>
        <div className="flex items-center gap-1.5 rounded-lg bg-ink-100 px-2.5 py-1.5 font-mono text-[13px] font-bold text-ink-600 dark:bg-ink-800 dark:text-ink-200">
          <Clock size={14} className="text-accent-500" /> {fmtClock(elapsed * 1000)}
        </div>
        <button
          onClick={() => actions.toggleBookmark("problem", problem.slug, problem.title)}
          className={cn("rounded-lg p-2 transition-colors", bookmarked ? "text-warning-500" : "text-ink-300 hover:text-warning-500 dark:text-ink-600")}
          aria-label="Bookmark"
        >
          <Bookmark size={16} fill={bookmarked ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
        {/* Left — problem */}
        <div className="min-h-0 overflow-y-auto border-b border-ink-100 dark:border-ink-800 p-5 lg:border-b-0 lg:border-r">
          <div className="space-y-5">
            <div>
              <SectionLabel>Problem</SectionLabel>
              <p className="mt-2 whitespace-pre-line text-[14px] leading-relaxed text-ink-600 dark:text-ink-200">{problem.description}</p>
            </div>

            <div>
              <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-ink-400">Examples</p>
              <div className="flex flex-col gap-2.5">
                {problem.examples.map((ex, i) => (
                  <div key={i} className="rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40 p-3.5">
                    <p className="font-mono text-[12px] text-ink-600 dark:text-ink-300"><span className="text-ink-400">Input:</span> {ex.input}</p>
                    <p className="mt-1 font-mono text-[12px] text-ink-600 dark:text-ink-300"><span className="text-ink-400">Output:</span> {ex.output}</p>
                    {ex.explanation && <p className="mt-1.5 text-[12px] text-ink-400">{ex.explanation}</p>}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-ink-400">Constraints</p>
              <ul className="flex flex-col gap-1 text-[12.5px] text-ink-500 dark:text-ink-300">
                {problem.constraints.map((c, i) => <li key={i}>• {c}</li>)}
              </ul>
            </div>

            <div className="rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40 p-3.5 font-mono text-[12.5px] text-ink-600 dark:text-ink-300">
              <span className="text-ink-400">Signature:</span> {signature}
              <br />
              <span className="text-ink-400">Expected:</span> {problem.expectedComplexity.time} time · {problem.expectedComplexity.space} space
            </div>

            {/* Hints */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-bold uppercase tracking-wider text-ink-400">Hints</p>
                <span className="text-[11px] text-ink-400">{hintLevel}/{problem.hints.length}</span>
              </div>
              <div className="mt-2 flex flex-col gap-2">
                {problem.hints.slice(0, hintLevel).map((h, i) => (
                  <div key={i} className="rounded-xl border border-warning-500/25 bg-warning-500/5 p-3.5 text-[13px] text-warning-700 dark:text-warning-300">
                    <span className="font-bold">Hint {i + 1}:</span> {h}
                  </div>
                ))}
                {hintLevel < problem.hints.length && (
                  <Button size="sm" variant="secondary" onClick={() => setHintLevel((h) => h + 1)}>
                    <Lightbulb size={13} /> Reveal hint {hintLevel + 1}
                  </Button>
                )}
              </div>
            </div>

            {/* Solution — protected */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-bold uppercase tracking-wider text-ink-400">Solution</p>
                {!solutionUnlocked && <Chip tone="warning">🔒 Attempt first</Chip>}
              </div>
              {!solutionUnlocked ? (
                <div className="mt-2 rounded-xl border border-dashed border-ink-300 dark:border-ink-600 p-4 text-center text-[13px] text-ink-400">
                  Run or submit at least once to unlock the reference solution — attempting it yourself is where the learning happens.
                </div>
              ) : showSolution ? (
                <div className="mt-2">
                  <CodeBlock code={problem.solution} />
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-500 dark:text-ink-300">{problem.solutionExplanation}</p>
                  {problem.alternativeSolution && (
                    <details className="mt-2">
                      <summary className="cursor-pointer text-[13px] font-semibold text-accent-500">Alternative approach</summary>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-ink-500 dark:text-ink-300">{problem.alternativeSolution}</p>
                    </details>
                  )}
                  {problem.commonMistakes.length > 0 && (
                    <div className="mt-2 rounded-xl border border-error-500/20 bg-error-500/5 p-3">
                      <p className="text-[12px] font-bold uppercase tracking-wider text-error-500">Common mistakes</p>
                      <ul className="mt-1.5 flex flex-col gap-1 text-[12.5px] text-ink-500 dark:text-ink-300">
                        {problem.commonMistakes.map((m, i) => <li key={i}>• {m}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <Button size="sm" variant="secondary" className="mt-2" onClick={() => setShowSolution(true)}>
                  Reveal solution
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Right — editor + console */}
        <div className="flex min-h-0 flex-col">
          <div className="flex items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-3 py-2">
            <Chip className="!font-mono">main.py</Chip>
            <span className="text-[12px] text-ink-400">Python 3 · Pyodide</span>
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" variant="ghost" onClick={() => setCode(`def ${problem.functionName.split("(")[0]}(${problem.params.join(", ")}):\n    # Write your solution here\n    pass`)}>
                <RotateCcw size={13} /> Reset
              </Button>
              <Button size="sm" variant="secondary" onClick={run} disabled={running}>
                <Play size={13} /> {running ? "Running…" : "Run"}
              </Button>
              <Button size="sm" onClick={submit} disabled={running}>
                <Send size={13} /> Submit
              </Button>
            </div>
          </div>
          <div className="h-[40vh] min-h-[240px] lg:h-[42%]">
            <MonacoEditor
              height="100%"
              language="python"
              theme="vs-dark"
              value={code}
              onChange={(v) => setCode(v ?? "")}
              options={{
                fontSize: 13,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                padding: { top: 12 },
                tabSize: 4,
                automaticLayout: true,
                fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace"
              }}
            />
          </div>

          {/* Console */}
          <div className="flex min-h-0 flex-1 flex-col border-t border-ink-100 dark:border-ink-800">
            <div className="flex items-center gap-1 border-b border-ink-100 dark:border-ink-800 px-3 py-1.5">
              <button
                onClick={() => setTabs("tests")}
                className={cn("rounded-lg px-3 py-1 text-[12.5px] font-semibold transition-colors", tabs === "tests" ? "bg-accent-500/10 text-accent-600 dark:text-accent-300" : "text-ink-400 hover:text-ink-600")}
              >
                Test results {runResult && <span className={runResult.passed ? "text-success-500" : "text-error-500"}>· {runResult.testsPassed}/{runResult.testsTotal}</span>}
              </button>
              <button
                onClick={() => setTabs("console")}
                className={cn("rounded-lg px-3 py-1 text-[12.5px] font-semibold transition-colors", tabs === "console" ? "bg-accent-500/10 text-accent-600 dark:text-accent-300" : "text-ink-400 hover:text-ink-600")}
              >
                Console
              </button>
              <div className="ml-auto flex items-center gap-2">
                {status && <span className="animate-pulse-soft text-[12px] text-ink-400">{status}</span>}
                {runResult && (
                  <Button size="sm" variant="secondary" onClick={doReview} disabled={reviewing}>
                    <Bot size={13} /> {reviewing ? "Reviewing…" : "AI review"}
                  </Button>
                )}
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              {!runResult && !review && (
                <EmptyState emoji="▶️" title="Ready when you are" subtitle="Write your solution, then hit Run to test or Submit to grade." />
              )}
              {runResult && tabs === "tests" && (
                <div className="flex flex-col gap-1.5">
                  {runResult.cases.length === 0 && runResult.error && (
                    <div className="flex items-start gap-2 rounded-xl border border-error-500/25 bg-error-500/10 px-4 py-3 text-[13px] text-error-600 dark:text-error-400">
                      <AlertTriangle size={16} className="mt-0.5 shrink-0" />
                      <span>{runResult.error}</span>
                    </div>
                  )}
                  {runResult.passed && (
                    <div className="mb-2 flex items-center gap-2 rounded-xl border border-success-500/30 bg-success-500/10 px-4 py-3 text-[14px] font-bold text-success-600 dark:text-success-400">
                      <CheckCircle2 size={17} /> All {runResult.testsTotal} tests passed! +{xpForProblem(problem)} XP
                    </div>
                  )}
                  {runResult.cases.map((c, i) => (
                    <div key={i} className={cn("rounded-xl border p-3", c.passed ? "border-success-500/20 bg-success-500/5" : "border-error-500/25 bg-error-500/5")}>
                      <div className="flex items-center gap-2">
                        {c.passed ? <CheckCircle2 size={15} className="text-success-500" /> : <XCircle size={15} className="text-error-500" />}
                        <span className="text-[12.5px] font-bold text-ink-900 dark:text-white">{c.label || `Test ${i + 1}`}</span>
                        <span className="ml-auto font-mono text-[11px] text-ink-400">{c.timeMs}ms</span>
                      </div>
                      {!c.passed && (
                        <div className="mt-2 grid gap-1 font-mono text-[12px]">
                          <p className="text-ink-500 dark:text-ink-300"><span className="text-ink-400">expected:</span> {c.expected}</p>
                          <p className="text-error-500"><span className="text-ink-400">got:</span> {c.got}</p>
                          {c.error && <pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-ink-950 p-2 text-[11.5px] text-error-300">{c.error}</pre>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {runResult && tabs === "console" && (
                <pre className="code-block min-h-full whitespace-pre-wrap p-3 text-[12.5px]">{runResult.cases.map((c) => c.stdout).filter(Boolean).join("\n") || "— no output —"}</pre>
              )}
              {review && (
                <div className="rounded-xl border border-violet-500/25 bg-violet-500/5 p-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-violet-500"><Bot size={13} /> DSA Mentor review</p>
                  <div className="prose-dsa !text-[13px] whitespace-pre-wrap">{review}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
