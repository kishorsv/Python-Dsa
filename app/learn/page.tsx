"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { ROADMAP } from "@/data/curriculum";
import { lessonsByPhase } from "@/data/lessons";
import { pct } from "@/lib/utils";
import { Card, Chip, ProgressBar, Reveal, SectionLabel } from "@/components/ui";
import { BookOpen, CheckCircle2, Lock } from "lucide-react";

export default function LearnPage() {
  const { progress } = useApp();

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-8">
          <SectionLabel className="flex items-center gap-1.5"><BookOpen size={13} /> Learn</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Interactive lessons</h1>
          <p className="mt-2 max-w-2xl text-[14px] text-ink-500 dark:text-ink-300">
            Every lesson follows the same structure: concept → why it exists → how it works → syntax → example → mistakes → complexity → visualization → practice → challenge.
          </p>
        </div>
      </Reveal>

      <div className="flex flex-col gap-6">
        {ROADMAP.map((phase, i) => {
          const lessons = lessonsByPhase(phase.id);
          if (!lessons.length) return null;
          const done = lessons.filter((l) => progress.lessonsCompleted[l.slug]).length;
          const unlocked = phase.requires.every((r) => {
            const reqLessons = lessonsByPhase(r);
            return reqLessons.length === 0 || reqLessons.every((l) => progress.lessonsCompleted[l.slug]);
          });
          return (
            <Reveal key={phase.id} delay={Math.min(i * 30, 200)}>
              <Card className="overflow-hidden">
                <div className="flex flex-wrap items-center gap-3 border-b border-ink-100 dark:border-ink-800 px-5 py-4">
                  <span className="text-2xl">{phase.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-black tracking-[0.14em] text-ink-400">{phase.code}</p>
                    <h2 className="font-bold text-ink-900 dark:text-white">{phase.name}</h2>
                  </div>
                  {!unlocked && i > 0 && <Chip tone="warning"><Lock size={11} /> Complete previous phase</Chip>}
                  <div className="flex w-32 items-center gap-2">
                    <ProgressBar value={pct(done, lessons.length)} />
                    <span className="text-[12px] font-bold text-ink-600 dark:text-ink-300">{done}/{lessons.length}</span>
                  </div>
                </div>
                <div className="grid gap-2 p-4 sm:grid-cols-2 lg:grid-cols-3">
                  {lessons.map((l) => {
                    const isDone = progress.lessonsCompleted[l.slug] != null;
                    return (
                      <Link
                        key={l.slug}
                        href={`/learn/${l.slug}`}
                        className="group rounded-xl border border-ink-200 dark:border-ink-700 p-4 transition-all hover:border-accent-500/40 hover:shadow-card-hover"
                      >
                        <div className="flex items-start justify-between">
                          <span className="text-2xl">{l.emoji}</span>
                          {isDone ? <CheckCircle2 size={17} className="text-success-500" /> : <span className="text-[11px] font-semibold text-ink-400">{l.minutes}m</span>}
                        </div>
                        <p className="mt-2.5 text-[13.5px] font-bold leading-snug text-ink-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-300">
                          {l.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-ink-400">{l.summary}</p>
                        <div className="mt-3 flex items-center gap-2">
                          <Chip tone="accent">+{l.xp} XP</Chip>
                          {isDone && <Chip tone="success">Done</Chip>}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
