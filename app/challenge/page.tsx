"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { PROBLEMS } from "@/data/problems";
import { runAllTests } from "@/lib/runner";
import { Button, Card, Chip, CodeBlock, DifficultyBadge, EmptyState, Reveal, SectionLabel } from "@/components/ui";
import { todayKey, fmtClock } from "@/lib/utils";
import { CalendarDays, CheckCircle2, Flame, Play, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false, loading: () => <div className="skeleton h-full w-full" /> });

function pickDaily(): (typeof PROBLEMS)[number] {
  const key = todayKey();
  const seed = [...key].reduce((a, ch) => (a * 31 + ch.charCodeAt(0)) % 1_000_003, 7);
  const medium = PROBLEMS.filter((p) => p.difficulty === "medium");
  const hard = PROBLEMS.filter((p) => p.difficulty === "hard");
  const pool = seed % 4 === 0 && hard.length ? hard : medium;
  return pool[seed % pool.length];
}

export default function ChallengePage() {
  const { progress, actions } = useApp();
  const problem = useMemo(pickDaily, []);
  const [code, setCode] = useState(() => `def ${problem.functionName.split("(")[0]}(${problem.params.join(", ")}):\n    # Daily challenge\n    pass`);
  const [runResult, setRunResult] = useState<Awaited<ReturnType<typeof runAllTests>> | null>(null);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState("");
  const [elapsed, setElapsed] = useState(0);
  const [started, setStarted] = useState(false);
  const [timer, setTimer] = useState<ReturnType<typeof setInterval> | null>(null);

  const today = todayKey();
  const doneToday = progress.lastDailyChallengeDate === today;
  const record = progress.challengeHistory[problem.slug];

  const run = async () => {
    if (running) return;
    if (!started) {
      setStarted(true);
      const t = setInterval(() => setElapsed((e) => e + 1), 1000);
      setTimer(t);
    }
    setRunning(true);
    const res = await runAllTests(problem, code, setStatus);
    setRunResult(res);
    setRunning(false);
    setStatus("");
    if (res.passed && !doneToday) {
      if (timer) clearInterval(timer);
      setTimer(null);
      actions.recordChallenge(problem.slug, true, elapsed * 1000, 30);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel className="flex items-center gap-1.5"><CalendarDays size={13} /> Daily challenge</SectionLabel>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Today's problem</h1>
            <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">One problem a day keeps the interviewers away. {doneToday && "✓ Completed today — see you tomorrow!"}</p>
          </div>
          <div className="flex items-center gap-2">
            <Chip tone="warning"><Flame size={12} /> Streak: {progress.streak}</Chip>
            {started && <Chip tone="accent" className="!font-mono">{fmtClock(elapsed * 1000)}</Chip>}
          </div>
        </div>
      </Reveal>

      {doneToday && record ? (
        <EmptyState
          emoji="🎉"
          title={`You solved "${problem.title}"`}
          subtitle={record.solved ? "Daily challenge complete — come back tomorrow for a fresh one." : "You attempted today's challenge. Come back tomorrow!"}
          action={<Link href="/practice"><Button>Keep practicing</Button></Link>}
        />
      ) : (
        <Reveal delay={60}>
          <Card className="overflow-hidden">
            <div className="flex flex-wrap items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-5 py-3.5">
              <h2 className="font-bold text-ink-900 dark:text-white">{problem.title}</h2>
              <DifficultyBadge difficulty={problem.difficulty} />
              {problem.patterns.map((p) => <Chip key={p} tone="violet">{p.replace(/-/g, " ")}</Chip>)}
              <span className="ml-auto text-[12px] text-ink-400">+30 XP on solve</span>
            </div>
            <div className="grid gap-0 lg:grid-cols-2">
              <div className="border-b border-ink-100 p-5 dark:border-ink-800 lg:border-b-0 lg:border-r">
                <p className="whitespace-pre-line text-[14px] leading-relaxed text-ink-600 dark:text-ink-200">{problem.description}</p>
                <div className="mt-4 flex flex-col gap-2">
                  {problem.examples.map((ex, i) => (
                    <div key={i} className="rounded-xl border border-ink-200 bg-ink-50/60 p-3 dark:border-ink-700 dark:bg-ink-800/40">
                      <p className="font-mono text-[12px]"><span className="text-ink-400">Input:</span> {ex.input}</p>
                      <p className="mt-0.5 font-mono text-[12px]"><span className="text-ink-400">Output:</span> {ex.output}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col">
                <div className="h-[320px]">
                  <MonacoEditor height="100%" language="python" theme="vs-dark" value={code} onChange={(v) => setCode(v ?? "")} options={{ fontSize: 13, minimap: { enabled: false }, automaticLayout: true }} />
                </div>
                <div className="flex items-center gap-2 border-t border-ink-100 p-3 dark:border-ink-800">
                  <Button onClick={run} disabled={running}><Play size={14} /> {running ? "Running…" : "Run & submit"}</Button>
                  {runResult && (
                    <Chip tone={runResult.passed ? "success" : "error"}>
                      {runResult.passed ? <><CheckCircle2 size={12} /> {runResult.testsPassed}/{runResult.testsTotal} passed · +30 XP</> : <><XCircle size={12} /> {runResult.testsPassed}/{runResult.testsTotal} passed — keep going</>}
                    </Chip>
                  )}
                </div>
              </div>
            </div>
            {runResult && !runResult.passed && (
              <div className="border-t border-ink-100 p-4 dark:border-ink-800">
                <div className="flex flex-col gap-1.5">
                  {runResult.cases.filter((c) => !c.passed).slice(0, 2).map((c, i) => (
                    <div key={i} className="rounded-lg border border-error-500/25 bg-error-500/5 p-2.5 text-[12.5px]">
                      <span className="font-bold text-error-500">{c.label || `Test ${i + 1}`}</span>
                      <p className="font-mono text-[12px] text-ink-500 dark:text-ink-300">expected {c.expected}, got {c.got}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-[12px] text-ink-400">Need help? Ask <Link href={`/mentor?topic=${problem.slug}`} className="font-semibold text-accent-500 hover:underline">DSA Mentor</Link> for a hint.</p>
              </div>
            )}
          </Card>
        </Reveal>
      )}
    </div>
  );
}
