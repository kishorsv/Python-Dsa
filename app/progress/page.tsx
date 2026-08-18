"use client";

import { useMemo } from "react";
import { useApp, computeBreakdown } from "@/lib/store";
import { Card, CardHeader, Chip, ProgressBar, SectionLabel, Reveal, StatCard, EmptyState } from "@/components/ui";
import { Bars, Donut, Sparkline } from "@/components/charts";
import { addDays, todayKey, pct } from "@/lib/utils";
import { Activity, Brain, Flame, LineChart, Target, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProgressPage() {
  const { progress, summary, breakdown } = useApp();

  const week = useMemo(() => {
    const days: { label: string; value: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const key = addDays(todayKey(), -i);
      days.push({ label: new Date(key + "T00:00:00Z").toLocaleDateString("en-US", { weekday: "narrow" }), value: progress.dailyLog[key]?.xp ?? 0 });
    }
    return days;
  }, [progress]);

  const topicSorted = useMemo(() => Object.entries(breakdown.byTopic).sort((a, b) => b[1].total - a[1].total), [breakdown]);
  const patternSorted = useMemo(() => Object.entries(breakdown.byPattern).sort((a, b) => b[1].total - a[1].total), [breakdown]);

  const interviews = [...progress.interviews].reverse();
  const bestTopics = topicSorted.filter(([, v]) => v.total >= 2 && pct(v.solved, v.total) >= 60).slice(0, 3);
  const weakTopics = topicSorted.filter(([, v]) => v.total >= 2 && pct(v.solved, v.total) < 50).slice(0, 3);

  const donutSegments = [
    { value: breakdown.byDifficulty.easy.solved, color: "#22c55e" },
    { value: breakdown.byDifficulty.medium.solved, color: "#f59e0b" },
    { value: breakdown.byDifficulty.hard.solved, color: "#ef4444" }
  ];

  const solveTimes = Object.values(progress.problems).filter((r) => r.bestTimeMs != null).map((r) => r.bestTimeMs!);

  return (
    <div className="mx-auto max-w-6xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel className="flex items-center gap-1.5"><LineChart size={13} /> Analytics</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Your progress, quantified</h1>
          <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">Every metric below connects to a recommended next action.</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        <StatCard label="Problems solved" value={summary.problemsSolved} icon={<Target size={17} />} />
        <StatCard label="Accuracy" value={`${summary.accuracy}%`} icon={<Activity size={17} />} tone="success" />
        <StatCard label="Avg solve" value={solveTimes.length ? `${Math.round(solveTimes.reduce((a, b) => a + b, 0) / solveTimes.length / 1000)}s` : "—"} icon={<Zap size={17} />} tone="warning" />
        <StatCard label="Lessons" value={summary.lessonsCompleted} icon={<Brain size={17} />} tone="violet" />
        <StatCard label="Streak" value={`${summary.streak}d`} icon={<Flame size={17} />} tone="warning" />
        <StatCard label="XP" value={summary.xp.toLocaleString()} icon={<Zap size={17} />} />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card>
            <CardHeader title="Learning activity" subtitle="XP per day, last 7 days" />
            <div className="px-5 pb-5">
              <Bars data={week} height={140} />
            </div>
          </Card>
        </Reveal>
        <Reveal>
          <Card className="h-full">
            <CardHeader title="Difficulty mix" subtitle="Solved problems" />
            <div className="flex items-center justify-center px-5 pb-5">
              <Donut
                segments={donutSegments}
                size={150}
                center={<><span className="text-2xl font-extrabold text-ink-900 dark:text-white">{summary.problemsSolved}</span><span className="text-[11px] text-ink-400">solved</span></>}
              />
            </div>
            <div className="flex justify-center gap-4 pb-5 text-[12px]">
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-success-500" /> Easy {breakdown.byDifficulty.easy.solved}</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-warning-500" /> Medium {breakdown.byDifficulty.medium.solved}</span>
              <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-error-500" /> Hard {breakdown.byDifficulty.hard.solved}</span>
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Reveal>
          <Card>
            <CardHeader title="Topic mastery" subtitle="Solved / total per topic" />
            <div className="flex flex-col gap-3 px-5 pb-5">
              {topicSorted.map(([topic, v]) => {
                const p = pct(v.solved, v.total);
                return (
                  <div key={topic}>
                    <div className="mb-1 flex justify-between text-[12.5px]">
                      <span className="font-semibold capitalize text-ink-700 dark:text-ink-200">{topic.replace(/-/g, " ")}</span>
                      <span className="text-ink-400">{v.solved}/{v.total} · {p}%</span>
                    </div>
                    <ProgressBar value={p} tone={p >= 60 ? "success" : p >= 30 ? "warning" : "accent"} />
                  </div>
                );
              })}
            </div>
          </Card>
        </Reveal>
        <Reveal>
          <Card>
            <CardHeader title="Pattern mastery" subtitle="Coverage across the 20 core patterns" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-3 px-5 pb-5">
              {patternSorted.map(([pat, v]) => {
                const p = pct(v.solved, v.total);
                return (
                  <div key={pat}>
                    <div className="mb-1 flex justify-between text-[12px]">
                      <span className="font-semibold capitalize text-ink-700 dark:text-ink-200">{pat.replace(/-/g, " ")}</span>
                      <span className="text-ink-400">{v.solved}/{v.total}</span>
                    </div>
                    <ProgressBar value={p} />
                  </div>
                );
              })}
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Reveal>
          <Card className="h-full">
            <CardHeader title="Interview analytics" subtitle="Mock interview scores" />
            <div className="px-5 pb-5">
              {interviews.length === 0 ? (
                <EmptyState emoji="🎤" title="No interviews yet" subtitle="Complete a mock interview to see your performance trend." />
              ) : (
                <div className="flex flex-col gap-4">
                  {interviews.slice(0, 4).map((iv) => (
                    <div key={iv.id}>
                      <div className="mb-1 flex justify-between text-[12px]">
                        <span className="font-semibold capitalize text-ink-700 dark:text-ink-200">{iv.mode.replace(/-/g, " ")} · {iv.durationMin}min</span>
                        <span className="font-bold text-ink-900 dark:text-white">{iv.overall}/100</span>
                      </div>
                      <ProgressBar value={iv.overall} tone={iv.overall >= 70 ? "success" : iv.overall >= 50 ? "warning" : "accent"} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </Reveal>
        <Reveal>
          <Card className="h-full">
            <CardHeader title="Strengths & weaknesses" subtitle="Based on topic accuracy" />
            <div className="px-5 pb-5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-success-500">Strongest</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {bestTopics.length ? bestTopics.map(([t]) => <Chip key={t} tone="success">{t.replace(/-/g, " ")}</Chip>) : <span className="text-[12px] text-ink-400">Solve more to identify strengths</span>}
              </div>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-error-500">Needs work</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {weakTopics.length ? weakTopics.map(([t]) => <Chip key={t} tone="error">{t.replace(/-/g, " ")}</Chip>) : <span className="text-[12px] text-ink-400">Nothing below 50% — impressive!</span>}
              </div>
            </div>
          </Card>
        </Reveal>
        <Reveal>
          <Card className="h-full">
            <CardHeader title="Revision consistency" subtitle="Spaced-repetition health" />
            <div className="px-5 pb-5">
              <div className="flex items-center gap-4">
                <Sparkline data={progress.revision.map((r) => 100 - Math.min(100, (Date.now() - r.dueAt) / 86400000))} className="flex-1" height={50} />
              </div>
              <p className="mt-3 text-[12.5px] text-ink-500 dark:text-ink-300">
                {progress.revision.length === 0 ? "Nothing in your queue yet — solve a problem to start." : `${progress.revision.filter((r) => r.dueAt <= Date.now()).length} card${progress.revision.filter((r) => r.dueAt <= Date.now()).length === 1 ? "" : "s"} due now.`}
              </p>
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
