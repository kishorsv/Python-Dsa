"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useApp, xpForProblem } from "@/lib/store";
import { levelFromXp, levelTitle, MISSION_DEFAULTS } from "@/lib/gamification";
import { GREETING, addDays, todayKey, pct } from "@/lib/utils";
import { Button, Card, CardHeader, Chip, DifficultyBadge, EmptyState, ProgressBar, ProgressRing, SectionLabel, StatCard, Reveal } from "@/components/ui";
import { Bars, Sparkline } from "@/components/charts";
import { LESSONS } from "@/data/lessons";
import { PROBLEMS } from "@/data/problems";
import { PATTERNS } from "@/data/patterns";
import { ROADMAP } from "@/data/curriculum";
import {
  ArrowRight, BookOpen, CalendarDays, CheckCircle2, Code2, Flame, GraduationCap, Sparkles, Target, Zap
} from "lucide-react";

export default function DashboardPage() {
  const { session, progress, summary, breakdown, readiness, actions } = useApp();
  const today = todayKey();

  const mission = useMemo(() => {
    const todayLog = progress.dailyLog[today];
    const concepts = todayLog?.lessons ?? 0;
    const problems = todayLog?.problemsSolved ?? 0;
    const challenge = progress.lastDailyChallengeDate === today;
    return {
      concepts,
      easyProblems: Math.min(MISSION_DEFAULTS.easyProblems, problems),
      mediumProblems: 0,
      revisionMinutes: 0,
      challenge
    };
  }, [progress, today]);

  const pythonPct = useMemo(() => {
    const phases = new Set(["python-fundamentals", "dsa-python"]);
    const all = LESSONS.filter((l) => phases.has(l.phase));
    const done = all.filter((l) => progress.lessonsCompleted[l.slug]).length;
    return pct(done, all.length);
  }, [progress]);

  const dsaPct = useMemo(() => {
    const phases = new Set(["arrays", "strings", "hashing", "linked-lists", "stacks-queues", "recursion", "binary-search", "sorting", "trees", "heap", "graphs", "greedy", "dp", "advanced-dsa"]);
    const all = LESSONS.filter((l) => phases.has(l.phase));
    const done = all.filter((l) => progress.lessonsCompleted[l.slug]).length;
    return pct(done, all.length);
  }, [progress]);

  const week = useMemo(() => {
    const days: { label: string; xp: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const key = addDays(today, -i);
      const d = new Date(key + "T00:00:00Z");
      const label = d.toLocaleDateString("en-US", { weekday: "narrow" });
      days.push({ label, xp: progress.dailyLog[key]?.xp ?? 0 });
    }
    return days;
  }, [progress, today]);

  const recommendation = useMemo(() => {
    const weakest = Object.entries(breakdown.byTopic)
      .filter(([, v]) => v.total >= 3)
      .sort((a, b) => a[1].solved / a[1].total - b[1].solved / b[1].total)[0];
    if (!weakest) return null;
    const [topic, { total, solved }] = weakest;
    const phase = ROADMAP.find((r) => r.lessons.some((l) => LESSONS.find((x) => x.slug === l)?.topic === topic));
    const nextLesson = LESSONS.filter((l) => l.topic === topic && !progress.lessonsCompleted[l.slug])[0];
    const nextProblem = PROBLEMS.filter((p) => p.topic === topic && progress.problems[p.slug]?.status !== "solved")[0];
    return { topic, total, solved, phase, nextLesson, nextProblem };
  }, [breakdown, progress]);

  const dueRevision = useMemo(
    () =>
      progress.revision
        .filter((r) => r.dueAt <= Date.now() + 86400000)
        .sort((a, b) => a.dueAt - b.dueAt)
        .slice(0, 3),
    [progress]
  );

  if (!session) return null;
  const level = levelFromXp(summary.xp);
  const missionItems = [
    { label: "1 concept", done: mission.concepts >= 1, emoji: "📖" },
    { label: "3 easy problems", done: mission.easyProblems >= 3, emoji: "🟢" },
    { label: "1 medium problem", done: false, emoji: "🟠" },
    { label: "15-min revision", done: mission.revisionMinutes >= 15, emoji: "🔁" },
    { label: "Daily challenge", done: mission.challenge, emoji: "⚡" }
  ];

  return (
    <div className="flex flex-col gap-6">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">
              {GREETING()}, {session.name.split(" ")[0]} <span className="align-middle text-xl">👋</span>
            </h1>
            <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">
              Level {level.level} · {levelTitle(level.level)} · {summary.xp.toLocaleString()} XP
            </p>
          </div>
          <Link href="/challenge">
            <Button variant="secondary">
              <CalendarDays size={15} /> Daily Challenge
            </Button>
          </Link>
        </div>
      </Reveal>

      {/* Mission + readiness */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal delay={60} className="lg:col-span-2">
          <Card className="h-full p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target size={17} className="text-accent-500" />
                <h2 className="font-bold text-ink-900 dark:text-white">Today's Mission</h2>
              </div>
              <Chip tone="accent">{missionItems.filter((m) => m.done).length}/{missionItems.length} done</Chip>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {missionItems.map((m) => (
                <div key={m.label} className={`flex flex-col items-center gap-2 rounded-2xl border p-3.5 text-center transition-colors ${m.done ? "border-success-500/40 bg-success-500/5" : "border-ink-200 dark:border-ink-700"}`}>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ${m.done ? "bg-success-500/15 text-success-500" : "bg-ink-100 dark:bg-ink-800 text-ink-400"}`}>
                    {m.done ? <CheckCircle2 size={17} /> : <span className="text-base">{m.emoji}</span>}
                  </span>
                  <span className={`text-[11px] font-semibold ${m.done ? "text-success-600 dark:text-success-400" : "text-ink-500 dark:text-ink-300"}`}>{m.label}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href="/learn"><Button size="sm" variant="secondary"><BookOpen size={14} /> Learn a concept</Button></Link>
              <Link href="/practice"><Button size="sm" variant="secondary"><Code2 size={14} /> Solve problems</Button></Link>
              <Link href="/revision"><Button size="sm" variant="secondary">🔁 Review due cards</Button></Link>
            </div>
          </Card>
        </Reveal>
        <Reveal delay={120}>
          <Card className="flex h-full flex-col items-center justify-center p-5 text-center">
            <SectionLabel>Interview readiness</SectionLabel>
            <div className="mt-3"><ProgressRing value={readiness} size={120} stroke={10} tone="violet" label={<><span className="text-2xl font-extrabold text-ink-900 dark:text-white">{readiness}</span><span className="text-[11px] text-ink-400">/100</span></>} /></div>
            <p className="mt-3 text-[13px] text-ink-500 dark:text-ink-300">Concept mastery, accuracy, patterns, solve time & mocks</p>
            <Link href="/progress" className="mt-3 text-[13px] font-semibold text-accent-500 hover:underline">View analytics →</Link>
          </Card>
        </Reveal>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <StatCard label="Python mastery" value={`${pythonPct}%`} icon={<GraduationCap size={18} />} tone="success" />
        <StatCard label="DSA mastery" value={`${dsaPct}%`} icon={<Sparkles size={18} />} tone="violet" />
        <StatCard label="Problems solved" value={`${summary.problemsSolved} / ${summary.problemsTotal}`} icon={<Code2 size={18} />} sub={`${summary.accuracy}% accuracy`} />
        <StatCard label="Current streak" value={`${summary.streak} days`} icon={<Flame size={18} />} tone="warning" />
        <StatCard label="XP total" value={summary.xp.toLocaleString()} icon={<Zap size={18} />} sub={`${level.into}/${level.needed} to next`} />
      </div>

      {/* Charts + recommendation */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader title="Last 7 days" subtitle="XP earned per day" />
            <div className="px-5 pb-5">
              <Bars data={week.map((d) => ({ label: d.label, value: d.xp }))} height={130} />
            </div>
          </Card>
        </Reveal>
        <Reveal>
          <Card className="h-full">
            <CardHeader title="Difficulty progress" subtitle="Solved vs available" />
            <div className="flex flex-col gap-4 px-5 pb-5">
              {(["easy", "medium", "hard"] as const).map((d) => {
                const v = breakdown.byDifficulty[d];
                return (
                  <div key={d}>
                    <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                      <span className="font-semibold capitalize text-ink-700 dark:text-ink-200">{d}</span>
                      <span className="text-ink-400">{v.solved}/{v.total}</span>
                    </div>
                    <ProgressBar value={pct(v.solved, v.total)} tone={d === "easy" ? "success" : d === "medium" ? "warning" : "accent"} />
                  </div>
                );
              })}
            </div>
          </Card>
        </Reveal>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader title="Recommended next" subtitle="Based on your weakest topic" right={<Sparkles size={16} className="text-accent-500" />} />
            {recommendation ? (
              <div className="flex flex-col gap-3 px-5 pb-5">
                <div className="rounded-2xl border border-warning-500/25 bg-warning-500/5 p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-bold capitalize text-ink-900 dark:text-white">Weakest topic: {recommendation.topic.replace(/-/g, " ")}</p>
                    <Chip tone="warning">{recommendation.solved}/{recommendation.total} solved</Chip>
                  </div>
                  <div className="mt-2.5"><ProgressBar value={pct(recommendation.solved, recommendation.total)} tone="warning" /></div>
                </div>
                {recommendation.nextLesson && (
                  <Link href={`/learn/${recommendation.nextLesson.slug}`} className="group flex items-center gap-3 rounded-xl border border-ink-200 dark:border-ink-700 p-3.5 transition-colors hover:border-accent-500/40">
                    <span className="text-xl">{recommendation.nextLesson.emoji}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold text-ink-900 dark:text-white">{recommendation.nextLesson.title}</p>
                      <p className="text-[12px] text-ink-400">Complete the lesson · +{recommendation.nextLesson.xp} XP</p>
                    </div>
                    <ArrowRight size={16} className="text-ink-300 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
                {recommendation.nextProblem && (
                  <Link href={`/practice/${recommendation.nextProblem.slug}`} className="group flex items-center gap-3 rounded-xl border border-ink-200 dark:border-ink-700 p-3.5 transition-colors hover:border-accent-500/40">
                    <span className="text-xl">🧩</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[13.5px] font-semibold text-ink-900 dark:text-white">{recommendation.nextProblem.title}</p>
                      <div className="mt-0.5 flex items-center gap-2"><DifficultyBadge difficulty={recommendation.nextProblem.difficulty} /><span className="text-[12px] text-ink-400">+{xpForProblem(recommendation.nextProblem)} XP</span></div>
                    </div>
                    <ArrowRight size={16} className="text-ink-300 transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
            ) : (
              <div className="px-5 pb-5"><EmptyState emoji="🎉" title="No weak topics yet" subtitle="Solve a few more problems and I'll build your personalized plan." /></div>
            )}
          </Card>
        </Reveal>
        <Reveal>
          <Card className="h-full">
            <CardHeader title="Revision due" subtitle="Spaced repetition queue" />
            <div className="flex flex-col gap-2.5 px-5 pb-5">
              {dueRevision.length === 0 && <EmptyState emoji="✅" title="You're all caught up" subtitle="New solves and lessons automatically join this queue." />}
              {dueRevision.map((r) => (
                <Link
                  key={r.id}
                  href={r.kind === "problem" ? `/practice/${r.refId}` : r.kind === "lesson" ? `/learn/${r.refId}` : `/patterns/${r.refId}`}
                  className="flex items-center gap-3 rounded-xl border border-ink-200 dark:border-ink-700 p-3 transition-colors hover:border-accent-500/40"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-500/10 text-lg">
                    {r.kind === "problem" ? "🧩" : r.kind === "lesson" ? "📖" : "✨"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-ink-900 dark:text-white">{r.title}</p>
                    <p className="text-[11px] text-ink-400">Stage {r.stage}/5 · {r.dueAt <= Date.now() ? "overdue" : "due soon"}</p>
                  </div>
                </Link>
              ))}
              {dueRevision.length > 0 && <Link href="/revision" className="mt-1 text-center text-[13px] font-semibold text-accent-500 hover:underline">Open revision center →</Link>}
            </div>
          </Card>
        </Reveal>
      </div>
    </div>
  );
}
