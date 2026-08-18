"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { ROADMAP, phaseById } from "@/data/curriculum";
import { LESSONS, lessonsByPhase } from "@/data/lessons";
import { PROBLEMS } from "@/data/problems";
import { pct, cn } from "@/lib/utils";
import { Card, Chip, DifficultyBadge, ProgressBar, SectionLabel, Reveal } from "@/components/ui";
import { CheckCircle2, ChevronDown, Lock, Map as MapIcon } from "lucide-react";
import type { UserProgress } from "@/data/types";

interface PhaseView {
  id: string;
  name: string;
  code: string;
  emoji: string;
  description: string;
  lessons: { slug: string; title: string; emoji: string; minutes: number }[];
  doneLessons: number;
  lessonPct: number;
  probPct: number;
  overall: number;
  uniqueProblems: typeof PROBLEMS;
  solvedProblems: number;
  unlocked: boolean;
  patterns: string[];
  gradient: string;
}

function buildPhases(progress: UserProgress): PhaseView[] {
  return ROADMAP.map((phase) => {
    const lessons = lessonsByPhase(phase.id);
    const doneLessons = lessons.filter((l) => progress.lessonsCompleted[l.slug]).length;
    const lessonPct = lessons.length ? pct(doneLessons, lessons.length) : 0;
    const related = PROBLEMS.filter(
      (p) => lessons.some((l) => l.problems.includes(p.slug)) || phase.patterns.some((pat) => p.patterns.includes(pat))
    );
    const uniqueProblems = Array.from(new Map(related.map((p) => [p.slug, p] as const)).values());
    const solvedProblems = uniqueProblems.filter((p) => progress.problems[p.slug]?.status === "solved").length;
    const probPct = uniqueProblems.length ? pct(solvedProblems, uniqueProblems.length) : 0;
    const overall = Math.round((lessonPct * 0.6 + probPct * 0.4) || 0);
    const unlocked = phase.requires.every((r) => {
      const req = phaseById(r);
      if (!req) return true;
      const reqLessons = LESSONS.filter((l) => l.phase === r);
      return reqLessons.length === 0 || reqLessons.every((l) => progress.lessonsCompleted[l.slug]);
    });
    return {
      id: phase.id,
      name: phase.name,
      code: phase.code,
      emoji: phase.emoji,
      description: phase.description,
      lessons,
      doneLessons,
      lessonPct,
      probPct,
      overall,
      uniqueProblems,
      solvedProblems,
      unlocked,
      patterns: phase.patterns,
      gradient: phase.gradient
    };
  });
}

export default function RoadmapPage() {
  const { progress } = useApp();
  const phases = useMemo(() => buildPhases(progress), [progress]);
  const overallPct = Math.round(phases.reduce((s, p) => s + p.overall, 0) / phases.length);

  return (
    <div className="mx-auto max-w-4xl">
      <Reveal>
        <div className="mb-8">
          <SectionLabel className="flex items-center gap-1.5">
            <MapIcon size={13} /> Learning roadmap
          </SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Your journey to interview-ready</h1>
          <p className="mt-2 max-w-2xl text-[14px] text-ink-500 dark:text-ink-300">
            Follow the path in order — each phase unlocks the next. Every node shows lessons completed, problems solved and revision status.
          </p>
          <div className="mt-4 flex max-w-sm items-center gap-3">
            <ProgressBar value={overallPct} />
            <span className="text-[13px] font-bold text-ink-700 dark:text-ink-200">{overallPct}%</span>
          </div>
        </div>
      </Reveal>

      <div className="relative flex flex-col gap-3">
        <div className="absolute bottom-8 left-[27px] top-8 hidden w-px bg-gradient-to-b from-accent-500/60 via-violet-500/40 to-transparent sm:block" aria-hidden />
        {phases.map((p, i) => (
          <Reveal key={p.id} delay={Math.min(i * 40, 300)}>
            <PhaseNode p={p} index={i} progress={progress} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function PhaseNode({ p, index, progress }: { p: PhaseView; index: number; progress: UserProgress }) {
  const locked = !p.unlocked && index > 0;
  const done = p.overall >= 100;
  return (
    <div className={cn("relative flex gap-4", locked && "opacity-60")}>
      <div className="relative z-10 hidden sm:block">
        <div
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-2xl border-2 text-xl shadow-card transition-all",
            done ? "border-success-500 bg-success-500/15" : locked ? "border-ink-700 bg-ink-850" : "border-accent-500/60 bg-ink-850 shadow-glow"
          )}
        >
          {done ? <CheckCircle2 size={22} className="text-success-500" /> : locked ? <Lock size={18} className="text-ink-500" /> : p.emoji}
        </div>
      </div>
      <Card className={cn("group flex-1 overflow-hidden", !locked && "card-hover")}>
        <details className="group/phase" open={!locked && p.overall < 100}>
          <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:p-5">
            <span className="text-2xl sm:hidden">{p.emoji}</span>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] font-black tracking-[0.14em] text-ink-400">{p.code}</p>
                {locked && <Chip tone="warning">Locked</Chip>}
                {done && <Chip tone="success">Complete</Chip>}
              </div>
              <h2 className="mt-0.5 font-bold tracking-tight text-ink-900 dark:text-white">{p.name}</h2>
              <p className="mt-0.5 hidden text-[12.5px] text-ink-400 sm:block">{p.description}</p>
            </div>
            <div className="w-24 shrink-0">
              <div className="mb-1 flex justify-between text-[11px] font-semibold">
                <span className="text-ink-400">{p.overall}%</span>
                <ChevronDown size={13} className="text-ink-400 transition-transform group-open/phase:rotate-180" />
              </div>
              <ProgressBar value={p.overall} tone={done ? "success" : "accent"} />
            </div>
          </summary>
          <div className="border-t border-ink-100 dark:border-ink-800 px-4 pb-5 pt-4 sm:px-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">Concepts · {p.doneLessons}/{p.lessons.length}</p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {p.lessons.map((l) => {
                    const doneL = progress.lessonsCompleted[l.slug] != null;
                    return (
                      <Link
                        key={l.slug}
                        href={`/learn/${l.slug}`}
                        className={cn(
                          "flex items-center gap-2 rounded-lg border border-ink-200 dark:border-ink-700 px-3 py-2 text-[12.5px] font-medium transition-colors hover:border-accent-500/40",
                          doneL && "border-success-500/30 bg-success-500/5 text-ink-600 dark:text-ink-200"
                        )}
                      >
                        <span className={cn("h-4 w-4 shrink-0 rounded-full border-2", doneL ? "border-success-500 bg-success-500" : "border-ink-300 dark:border-ink-600")} />
                        {l.emoji} {l.title}
                        <span className="ml-auto text-[11px] text-ink-400">{l.minutes}m</span>
                      </Link>
                    );
                  })}
                  {p.lessons.length === 0 && <p className="text-[12.5px] text-ink-400">Practice-focused phase — solve the problems below.</p>}
                </div>
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400">Problems · {p.solvedProblems}/{p.uniqueProblems.length}</p>
                <div className="mt-2 flex flex-col gap-1.5">
                  {p.uniqueProblems.slice(0, 6).map((pr) => {
                    const status = progress.problems[pr.slug]?.status;
                    return (
                      <Link key={pr.slug} href={`/practice/${pr.slug}`} className="flex items-center gap-2 rounded-lg border border-ink-200 dark:border-ink-700 px-3 py-2 text-[12.5px] font-medium transition-colors hover:border-accent-500/40">
                        <span className={cn("h-4 w-4 shrink-0 rounded-full border-2", status === "solved" ? "border-success-500 bg-success-500" : "border-ink-300 dark:border-ink-600")} />
                        <span className="truncate">{pr.title}</span>
                        <span className="ml-auto"><DifficultyBadge difficulty={pr.difficulty} /></span>
                      </Link>
                    );
                  })}
                  {p.uniqueProblems.length === 0 && <p className="text-[12.5px] text-ink-400">No linked problems yet — check related phases.</p>}
                </div>
                {p.patterns.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.patterns.map((pat) => (
                      <Link key={pat} href={`/patterns/${pat}`}>
                        <Chip tone="violet" className="hover:border-violet-500/50">✦ {pat.replace(/-/g, " ")}</Chip>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </details>
      </Card>
    </div>
  );
}
