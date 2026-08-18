"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { PROBLEMS } from "@/data/problems";
import { runAllTests } from "@/lib/runner";
import { askMentor } from "@/lib/ai";
import { Button, Card, Chip, CodeBlock, DifficultyBadge, EmptyState, SectionLabel, Reveal } from "@/components/ui";
import { fmtClock } from "@/lib/utils";
import { Bot, CheckCircle2, Mic, SkipForward, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false, loading: () => <div className="skeleton h-full w-full" /> });

interface InterviewProblem {
  problem: (typeof PROBLEMS)[number];
  round: number;
  slot: number;
}

const DIMENSIONS = ["Problem Solving", "Algorithm Selection", "Code Quality", "Python Knowledge", "Complexity", "Edge Cases", "Communication"] as const;

const MODES = [
  { id: "30", label: "30-minute", desc: "Quick pace, ideal for practice" },
  { id: "45", label: "45-minute", desc: "The classic interview length" },
  { id: "60", label: "60-minute", desc: "Full-length, harder problems" },
  { id: "hard", label: "Hard mode", desc: "All rounds pulled from hards" },
  { id: "company", label: "Company-pattern", desc: "Tagged by company focus" }
] as const;

export default function InterviewPage() {
  const { actions } = useApp();
  const [phase, setPhase] = useState<"setup" | "running" | "results">("setup");
  const [mode, setMode] = useState<string>("45");
  const [problems, setProblems] = useState<InterviewProblem[]>([]);
  const [current, setCurrent] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [totalElapsed, setTotalElapsed] = useState(0);
  const [code, setCode] = useState("");
  const [runResult, setRunResult] = useState<Awaited<ReturnType<typeof runAllTests>> | null>(null);
  const [running, setRunning] = useState(false);
  const [results, setResults] = useState<{ problem: InterviewProblem; passed: boolean; testsPassed: number; testsTotal: number }[]>([]);
  const [aiFeedback, setAiFeedback] = useState<string>("");
  const [feedbackFor, setFeedbackFor] = useState<string>("");

  const pickProblems = (m: string): InterviewProblem[] => {
    const pool = (difficulty: (typeof PROBLEMS)[number]["difficulty"]) => {
      let ps = PROBLEMS.filter((p) => p.difficulty === difficulty);
      if (m === "hard") return ps.length ? ps : PROBLEMS.filter((p) => p.difficulty === "medium");
      if (m === "company") {
        const tagged = ps.filter((p) => p.companies.length > 0);
        if (tagged.length) return tagged;
      }
      return ps;
    };
    const pick = (arr: (typeof PROBLEMS)[number][]) => {
      const r = Math.floor(Math.random() * arr.length);
      return arr[r];
    };
    const out: InterviewProblem[] = [];
    const easy = pool("easy");
    const medium = pool("medium");
    const hard = pool("hard");
    const used = new Set<string>();
    const add = (p: (typeof PROBLEMS)[number] | undefined, round: number, slot: number) => {
      if (!p || used.has(p.slug)) return;
      used.add(p.slug);
      out.push({ problem: p, round, slot });
    };
    if (m === "hard") {
      const hards = pool("hard");
      for (let i = 0; i < 4; i++) add(hards[Math.floor(Math.random() * hards.length)], i < 1 ? 1 : i < 3 ? 2 : 3, i);
      // fill fallbacks if fewer than 4
      while (out.length < 4) add(medium[Math.floor(Math.random() * medium.length)], out.length < 1 ? 1 : out.length < 3 ? 2 : 3, out.length);
      return out;
    }
    add(easy[Math.floor(Math.random() * easy.length)], 1, 0);
    add(medium[Math.floor(Math.random() * medium.length)], 2, 0);
    add(medium[Math.floor(Math.random() * medium.length)], 2, 1);
    add(hard[Math.floor(Math.random() * hard.length)], 3, 0);
    // fallbacks
    const fallbacks = [easy, medium, medium, hard];
    for (let i = 0; i < 4; i++) if (out.length <= i) add(fallbacks[i]?.[0], out.length + 1, out.length);
    return out;
  };

  const start = () => {
    const ps = pickProblems(mode);
    setProblems(ps);
    setCurrent(0);
    setResults([]);
    setElapsed(0);
    setTotalElapsed(0);
    setRunResult(null);
    setAiFeedback("");
    setPhase("running");
    setCode(`def ${ps[0].problem.functionName.split("(")[0]}(${ps[0].problem.params.join(", ")}):\n    # Your solution\n    pass`);
  };

  useEffect(() => {
    if (phase !== "running") return;
    const t = setInterval(() => {
      setElapsed((e) => e + 1);
      setTotalElapsed((e) => e + 1);
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  const cur = problems[current];

  const evaluate = async () => {
    if (!cur || running) return;
    setRunning(true);
    setRunResult(null);
    setAiFeedback("");
    const res = await runAllTests(cur.problem, code);
    setRunResult(res);
    setResults((r) => [...r, { problem: cur, passed: res.passed, testsPassed: res.testsPassed, testsTotal: res.testsTotal }]);
    const ai = await askMentor({
      mode: "interview",
      message: `Review my solution to ${cur.problem.title} as an interviewer.`,
      problemSlug: cur.problem.slug,
      code,
      runResult: { passed: res.passed, testsPassed: res.testsPassed, testsTotal: res.testsTotal, error: res.error }
    });
    setAiFeedback(ai.text);
    setFeedbackFor(cur.problem.slug);
    setRunning(false);
  };

  const next = () => {
    if (current < problems.length - 1) {
      setCurrent((c) => c + 1);
      setElapsed(0);
      setRunResult(null);
      setAiFeedback("");
      setCode(`def ${problems[current + 1].problem.functionName.split("(")[0]}(${problems[current + 1].problem.params.join(", ")}):\n    # Your solution\n    pass`);
    } else {
      finish();
    }
  };

  const skip = () => {
    if (!cur) return;
    setResults((r) => [...r, { problem: cur, passed: false, testsPassed: 0, testsTotal: cur.problem.testCases.length }]);
    next();
  };

  const finish = () => {
    const solved = results.filter((r) => r.passed).length;
    const total = results.length || 1;
    const ratio = solved / total;
    const avgTests = results.length ? results.reduce((s, r) => s + (r.testsPassed / r.testsTotal) * 100, 0) / results.length : 0;
    const dim = (base: number, boost: number) => Math.max(20, Math.min(100, Math.round(base + boost)));
    const scores: Record<string, number> = {
      "Problem Solving": dim(35, ratio * 60),
      "Algorithm Selection": dim(40, ratio * 50),
      "Code Quality": dim(30, avgTests * 0.65),
      "Python Knowledge": dim(45, avgTests * 0.5),
      Complexity: dim(50, ratio * 40),
      "Edge Cases": dim(30, avgTests * 0.6),
      Communication: dim(50, ratio * 40)
    };
    const overall = Math.round(DIMENSIONS.reduce((s, d) => s + scores[d], 0) / DIMENSIONS.length);
    actions.addInterviewResult({
      mode,
      durationMin: Math.max(1, Math.round(totalElapsed / 60)),
      scores,
      overall,
      problems: problems.map((p) => p.problem.slug)
    });
    setPhase("results");
  };

  const roundLabel = cur ? (cur.round === 1 ? "Round 1 · Easy" : cur.round === 2 ? `Round 2 · Medium (${cur.slot + 1}/2)` : "Round 3 · Hard") : "";

  // ---------------- Setup ----------------
  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="mb-6">
            <SectionLabel className="flex items-center gap-1.5"><Mic size={13} /> AI mock interview</SectionLabel>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Simulate the real thing</h1>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-ink-500 dark:text-ink-300">
              Round 1: one easy problem. Round 2: two medium problems. Round 3: one hard problem. The AI interviewer times you, reviews your code, and scores you across 7 dimensions.
            </p>
          </div>
        </Reveal>
        <Reveal delay={60}>
          <Card className="p-6">
            <p className="mb-3 text-[13px] font-bold uppercase tracking-wider text-ink-400">Choose your mode</p>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={cn("rounded-2xl border p-4 text-left transition-all", mode === m.id ? "border-accent-500 bg-accent-500/5 shadow-glow" : "border-ink-200 dark:border-ink-700 hover:border-accent-500/40")}
                >
                  <p className="font-bold text-ink-900 dark:text-white">{m.label}</p>
                  <p className="mt-0.5 text-[12.5px] text-ink-400">{m.desc}</p>
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-2xl border border-violet-500/25 bg-violet-500/5 p-4">
              <p className="flex items-center gap-1.5 text-[13px] font-bold text-violet-500"><Bot size={14} /> How it works</p>
              <ul className="mt-2 flex flex-col gap-1 text-[12.5px] text-ink-500 dark:text-ink-300">
                <li>• Write Python for each problem — the platform runs real test cases.</li>
                <li>• Pass a problem to move on; skip or fail and the interviewer notes it.</li>
                <li>• You'll get a detailed score with what to improve and what to revise next.</li>
              </ul>
            </div>
            <Button size="lg" className="mt-5 w-full" onClick={start}>
              <Mic size={16} /> Start interview
            </Button>
          </Card>
        </Reveal>
      </div>
    );
  }

  // ---------------- Results ----------------
  if (phase === "results") {
    const solved = results.filter((r) => r.passed).length;
    const overall = computedOverall(results);
    return (
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="text-center">
            <SectionLabel>Interview complete</SectionLabel>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-900 dark:text-white">Your performance</h1>
            <p className="mt-1 text-[14px] text-ink-400">{solved}/{results.length} problems solved · {fmtClock(totalElapsed * 1000)}</p>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <Card className="mt-6 p-6">
            <div className="flex items-center justify-center">
              <ScoreRing score={overall} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {DIMENSIONS.map((d) => (
                <DimensionCell key={d} name={d} score={computedScores(results)[d]} />
              ))}
            </div>
          </Card>
        </Reveal>
        <Reveal delay={140}>
          <Card className="mt-4 p-6">
            <p className="mb-3 text-[13px] font-bold uppercase tracking-wider text-ink-400">Per-problem breakdown</p>
            <div className="flex flex-col gap-2">
              {results.map((r, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl border border-ink-200 dark:border-ink-700 p-3">
                  {r.passed ? <CheckCircle2 size={17} className="text-success-500" /> : <XCircle size={17} className="text-error-500" />}
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13.5px] font-semibold text-ink-900 dark:text-white">{r.problem.problem.title}</p>
                    <div className="mt-0.5 flex items-center gap-2"><DifficultyBadge difficulty={r.problem.problem.difficulty} /><span className="text-[11px] text-ink-400">{r.testsPassed}/{r.testsTotal} tests</span></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link href="/revision"><Button>Review missed topics</Button></Link>
              <Link href="/practice"><Button variant="secondary">More practice</Button></Link>
              <Button variant="ghost" onClick={() => setPhase("setup")}>Take another interview</Button>
            </div>
          </Card>
        </Reveal>
      </div>
    );
  }

  // ---------------- Running ----------------
  return (
    <div className="flex h-[calc(100vh-56px)] flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-4 py-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-violet-600 text-white"><Mic size={15} /></div>
        <div className="min-w-0 flex-1">
          <p className="text-[13px] font-bold text-ink-900 dark:text-white">{roundLabel}</p>
          <div className="flex gap-1 pt-1">
            {problems.map((p, i) => (
              <span key={i} className={cn("h-1.5 flex-1 rounded-full", i < current ? "bg-success-500" : i === current ? "bg-accent-500" : "bg-ink-200 dark:bg-ink-700")} />
            ))}
          </div>
        </div>
        <Chip tone="accent" className="!font-mono">{fmtClock(elapsed * 1000)}</Chip>
        <span className="text-[11px] text-ink-400">problem {current + 1}/{problems.length}</span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
        <div className="min-h-0 overflow-y-auto border-b border-ink-100 dark:border-ink-800 p-5 lg:border-b-0 lg:border-r">
          {cur && (
            <>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">{cur.problem.title}</h2>
                <DifficultyBadge difficulty={cur.problem.difficulty} />
              </div>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {cur.problem.patterns.map((p) => <Chip key={p} tone="violet">{p.replace(/-/g, " ")}</Chip>)}
              </div>
              <p className="mt-4 whitespace-pre-line text-[14px] leading-relaxed text-ink-600 dark:text-ink-200">{cur.problem.description}</p>
              <div className="mt-4 flex flex-col gap-2">
                {cur.problem.examples.map((ex, i) => (
                  <div key={i} className="rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40 p-3">
                    <p className="font-mono text-[12px]"><span className="text-ink-400">Input:</span> {ex.input}</p>
                    <p className="mt-0.5 font-mono text-[12px]"><span className="text-ink-400">Output:</span> {ex.output}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[12.5px] text-ink-400">Expected: {cur.problem.expectedComplexity.time} · {cur.problem.expectedComplexity.space}</p>
              <div className="mt-4 rounded-xl border border-ink-200 dark:border-ink-700 p-3">
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">Constraints</p>
                <ul className="mt-1 flex flex-col gap-0.5 text-[12px] text-ink-500 dark:text-ink-300">
                  {cur.problem.constraints.map((c, i) => <li key={i}>• {c}</li>)}
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="flex min-h-0 flex-col">
          <div className="flex h-[35vh] min-h-[200px]">
            <MonacoEditor height="100%" language="python" theme="vs-dark" value={code} onChange={(v) => setCode(v ?? "")} options={{ fontSize: 13, minimap: { enabled: false }, automaticLayout: true }} />
          </div>
          <div className="flex min-h-0 flex-1 flex-col border-t border-ink-100 dark:border-ink-800">
            <div className="flex items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-3 py-2">
              {runResult && (
                <Chip tone={runResult.passed ? "success" : "error"}>{runResult.passed ? `✓ ${runResult.testsPassed}/${runResult.testsTotal} passed` : `✗ ${runResult.testsPassed}/${runResult.testsTotal} passed`}</Chip>
              )}
              <div className="ml-auto flex gap-2">
                <Button size="sm" variant="ghost" onClick={skip}><SkipForward size={13} /> Skip</Button>
                <Button size="sm" variant="secondary" onClick={evaluate} disabled={running}>
                  {running ? "Evaluating…" : "Submit for review"}
                </Button>
                <Button size="sm" onClick={next} disabled={!runResult}>Next →</Button>
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              {runResult && !aiFeedback && (
                <div className="flex flex-col gap-1.5">
                  {runResult.cases.map((c, i) => (
                    <div key={i} className={cn("rounded-lg border p-2.5 text-[12px]", c.passed ? "border-success-500/20 bg-success-500/5" : "border-error-500/25 bg-error-500/5")}>
                      <span className={cn("font-bold", c.passed ? "text-success-500" : "text-error-500")}>{c.passed ? "✓" : "✗"}</span>{" "}
                      <span className="text-ink-600 dark:text-ink-300">{c.label || `Test ${i + 1}`}: expected {c.expected}, got {c.got}</span>
                    </div>
                  ))}
                </div>
              )}
              {aiFeedback && (
                <div className="rounded-xl border border-violet-500/25 bg-violet-500/5 p-4">
                  <p className="mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-violet-500"><Bot size={12} /> Interviewer feedback</p>
                  <div className="prose-dsa !text-[13px] whitespace-pre-wrap">{aiFeedback}</div>
                  <Button className="mt-3" size="sm" onClick={next}>{current < problems.length - 1 ? "Next problem →" : "Finish interview →"}</Button>
                </div>
              )}
              {!runResult && !aiFeedback && (
                <EmptyState emoji="🎙️" title="The interviewer is waiting" subtitle="Write your solution, then submit for review. The AI evaluates code, complexity and edge cases." />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function computedScores(results: { passed: boolean; testsPassed: number; testsTotal: number }[]) {
  const solved = results.filter((r) => r.passed).length;
  const total = results.length || 1;
  const ratio = solved / total;
  const avg = results.length ? results.reduce((s, r) => s + (r.testsPassed / r.testsTotal) * 100, 0) / results.length : 0;
  const dim = (base: number, boost: number) => Math.max(20, Math.min(100, Math.round(base + boost)));
  return {
    "Problem Solving": dim(35, ratio * 60),
    "Algorithm Selection": dim(40, ratio * 50),
    "Code Quality": dim(30, avg * 0.65),
    "Python Knowledge": dim(45, avg * 0.5),
    Complexity: dim(50, ratio * 40),
    "Edge Cases": dim(30, avg * 0.6),
    Communication: dim(50, ratio * 40)
  } as Record<string, number>;
}

function computedOverall(results: { passed: boolean; testsPassed: number; testsTotal: number }[]) {
  const s = computedScores(results);
  return Math.round(DIMENSIONS.reduce((a, d) => a + s[d], 0) / DIMENSIONS.length);
}

function ScoreRing({ score }: { score: number }) {
  const r = 64;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative flex h-40 w-40 items-center justify-center">
      <svg width={160} height={160} className="-rotate-90">
        <circle cx={80} cy={80} r={r} fill="none" strokeWidth={10} className="stroke-ink-100 dark:stroke-ink-800" />
        <circle
          cx={80}
          cy={80}
          r={r}
          fill="none"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (score / 100) * c}
          className={score >= 70 ? "stroke-success-500" : score >= 50 ? "stroke-warning-500" : "stroke-accent-500"}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-4xl font-extrabold text-ink-900 dark:text-white">{score}</p>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">/ 100</p>
      </div>
    </div>
  );
}

function DimensionCell({ name, score }: { name: string; score: number }) {
  return (
    <div className="rounded-2xl border border-ink-200 dark:border-ink-700 p-3 text-center">
      <p className="text-lg font-extrabold text-ink-900 dark:text-white">{score}</p>
      <p className="mt-0.5 text-[11px] font-semibold text-ink-400">{name}</p>
    </div>
  );
}
