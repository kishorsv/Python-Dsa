"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { REVISION_CYCLE_DAYS } from "@/lib/gamification";
import { Button, Card, Chip, EmptyState, ProgressRing, SectionLabel, Reveal } from "@/components/ui";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export default function RevisionPage() {
  const { progress, actions } = useApp();

  const cards = [...progress.revision].sort((a, b) => a.dueAt - b.dueAt);
  const due = cards.filter((c) => c.dueAt <= Date.now());
  const upcoming = cards.filter((c) => c.dueAt > Date.now());
  const mastered = cards.filter((c) => c.stage >= 5);
  const now = Date.now();

  const stageDue = (stage: number) => {
    const days = REVISION_CYCLE_DAYS[Math.min(stage - 1, 4)];
    return days;
  };

  const hrefFor = (kind: string, refId: string) =>
    kind === "problem" ? `/practice/${refId}` : kind === "lesson" ? `/learn/${refId}` : `/patterns/${refId}`;

  return (
    <div className="mx-auto max-w-4xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel>Revision center</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Spaced repetition</h1>
          <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">
            Review at day 1 → 3 → 7 → 14 → 30. When you answer "good", the next review is scheduled further out; "again" resets the cycle.
          </p>
        </div>
      </Reveal>

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card className="flex items-center gap-3 p-4">
          <ProgressRing value={due.length ? 0 : 100} size={44} stroke={5} tone="warning" />
          <div>
            <p className="text-lg font-bold text-ink-900 dark:text-white">{due.length}</p>
            <p className="text-[12px] text-ink-400">due today</p>
          </div>
        </Card>
        <Card className="flex items-center gap-3 p-4">
          <ProgressRing value={0} size={44} stroke={5} tone="accent" />
          <div>
            <p className="text-lg font-bold text-ink-900 dark:text-white">{upcoming.length}</p>
            <p className="text-[12px] text-ink-400">scheduled</p>
          </div>
        </Card>
        <Card className="flex items-center gap-3 p-4">
          <ProgressRing value={100} size={44} stroke={5} tone="success" />
          <div>
            <p className="text-lg font-bold text-ink-900 dark:text-white">{mastered.length}</p>
            <p className="text-[12px] text-ink-400">mastered</p>
          </div>
        </Card>
        <Card className="flex items-center gap-3 p-4">
          <ProgressRing value={cards.length ? (mastered.length / cards.length) * 100 : 100} size={44} stroke={5} tone="violet" />
          <div>
            <p className="text-lg font-bold text-ink-900 dark:text-white">{cards.length}</p>
            <p className="text-[12px] text-ink-400">total cards</p>
          </div>
        </Card>
      </div>

      {cards.length === 0 && (
        <EmptyState emoji="🎉" title="No revision cards yet" subtitle="Solve problems and complete lessons — they automatically join your spaced-repetition queue." />
      )}

      {due.length > 0 && (
        <div className="mb-8">
          <h2 className="mb-3 flex items-center gap-2 text-[15px] font-bold text-ink-900 dark:text-white">
            Due now <Chip tone="warning">{due.length}</Chip>
          </h2>
          <div className="flex flex-col gap-2.5">
            {due.map((c) => (
              <Card key={c.id} className={cn("p-4", c.dueAt < now - 86400000 && "border-error-500/40")}>
                <div className="flex flex-wrap items-center gap-3">
                  <Link href={hrefFor(c.kind, c.refId)} className="min-w-0 flex-1">
                    <p className="font-bold text-ink-900 dark:text-white hover:text-accent-600">{c.title}</p>
                    <div className="mt-1 flex items-center gap-2 text-[12px] text-ink-400">
                      <Chip tone="accent">Stage {c.stage}/5 · {stageDue(c.stage)}d</Chip>
                      {c.dueAt < now && <span className="font-semibold text-error-500">overdue</span>}
                    </div>
                  </Link>
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="secondary" onClick={() => actions.reviewRevision(c.id, "again")}>
                      <RotateCcw size={13} /> Again
                    </Button>
                    <Button size="sm" variant="success" onClick={() => actions.reviewRevision(c.id, "good")}>
                      <CheckCircle2 size={13} /> Good
                    </Button>
                    <button onClick={() => actions.removeRevision(c.id)} className="rounded-lg p-1.5 text-ink-300 hover:text-error-500 dark:text-ink-600" aria-label="Remove card">
                      <XCircle size={15} />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {upcoming.length > 0 && (
        <div>
          <h2 className="mb-3 text-[15px] font-bold text-ink-900 dark:text-white">Upcoming</h2>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {upcoming.map((c) => {
              const daysLeft = Math.ceil((c.dueAt - now) / 86400000);
              return (
                <Link key={c.id} href={hrefFor(c.kind, c.refId)}>
                  <Card hover className="flex items-center gap-3 p-4">
                    <span className="text-xl">{c.kind === "problem" ? "🧩" : c.kind === "lesson" ? "📖" : "✨"}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13.5px] font-bold text-ink-900 dark:text-white">{c.title}</p>
                      <p className="text-[12px] text-ink-400">Stage {c.stage}/5 · in {daysLeft} day{daysLeft === 1 ? "" : "s"}</p>
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
