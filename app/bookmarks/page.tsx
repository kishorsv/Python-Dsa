"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { PROBLEMS } from "@/data/problems";
import { LESSONS } from "@/data/lessons";
import { PATTERNS } from "@/data/patterns";
import { Card, DifficultyBadge, EmptyState, SectionLabel, Reveal, Chip } from "@/components/ui";
import { Bookmark as BookmarkIcon, BookmarkX } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "problem", label: "Problems" },
  { id: "lesson", label: "Lessons" },
  { id: "pattern", label: "Patterns" }
] as const;

export default function BookmarksPage() {
  const { progress, actions } = useApp();
  const [filter, setFilter] = useState<string>("all");

  const entries = Object.entries(progress.bookmarks).sort((a, b) => b[1].at - a[1].at);
  const filtered = entries.filter(([, b]) => filter === "all" || b.kind === filter);

  const titleFor = (refId: string, kind: string) => {
    if (kind === "problem") return PROBLEMS.find((p) => p.slug === refId)?.title ?? refId;
    if (kind === "lesson") return LESSONS.find((l) => l.slug === refId)?.title ?? refId;
    if (kind === "pattern") return PATTERNS.find((p) => p.slug === refId)?.name ?? refId;
    return refId;
  };
  const hrefFor = (refId: string, kind: string) =>
    kind === "problem" ? `/practice/${refId}` : kind === "lesson" ? `/learn/${refId}` : `/patterns/${refId}`;

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel className="flex items-center gap-1.5"><BookmarkIcon size={13} /> Bookmarks</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Saved for later</h1>
          <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">Problems, lessons and patterns worth coming back to.</p>
        </div>
      </Reveal>

      <div className="mb-5 flex gap-1.5">
        {FILTERS.map((f) => (
          <button key={f.id} onClick={() => setFilter(f.id)} className={cn("chip", filter === f.id && "border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-300")}>
            {f.label} {f.id !== "all" && `(${entries.filter(([, b]) => b.kind === f.id).length})`}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          emoji="🔖"
          title="Your future interview favorites will appear here"
          subtitle="Bookmark problems, lessons and patterns from anywhere in the app."
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(([refId, b]) => {
            const title = titleFor(refId, b.kind);
            const sub =
              b.kind === "problem"
                ? (() => {
                    const p = PROBLEMS.find((x) => x.slug === refId);
                    return p ? `${p.difficulty} · ${p.patterns.slice(0, 2).map((x) => x.replace(/-/g, " ")).join(", ")}` : "";
                  })()
                : b.kind === "lesson"
                  ? "Lesson"
                  : "Pattern";
            return (
              <Card key={refId} hover className="group flex items-center gap-3 p-4">
                <Link href={hrefFor(refId, b.kind)} className="min-w-0 flex-1">
                  <p className="text-[13.5px] font-bold text-ink-900 dark:text-white group-hover:text-accent-600 dark:group-hover:text-accent-300">{title}</p>
                  <div className="mt-1 flex items-center gap-2">
                    {b.kind === "problem" && <DifficultyBadge difficulty={PROBLEMS.find((x) => x.slug === refId)?.difficulty ?? "easy"} />}
                    <Chip tone={b.kind === "problem" ? "accent" : b.kind === "lesson" ? "violet" : "success"}>{sub}</Chip>
                  </div>
                </Link>
                <button onClick={() => actions.toggleBookmark(b.kind as "problem" | "lesson" | "pattern", refId, title)} className="rounded-lg p-2 text-ink-300 hover:text-error-500 dark:text-ink-600" aria-label="Remove bookmark">
                  <BookmarkX size={15} />
                </button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
