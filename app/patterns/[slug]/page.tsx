"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { patternBySlug } from "@/data/patterns";
import { PROBLEMS } from "@/data/problems";
import { useApp } from "@/lib/store";
import { Button, Card, Chip, CodeBlock, DifficultyBadge, SectionLabel, Reveal } from "@/components/ui";
import { ArrowLeft, Lightbulb, Target } from "lucide-react";

export default function PatternPage() {
  const params = useParams<{ slug: string }>();
  const { progress, actions } = useApp();
  const pattern = patternBySlug(params.slug);
  if (!pattern) notFound();

  const bookmarkable = pattern.slug;
  const bookmarked = progress.bookmarks[pattern.slug] != null;

  const groups = [
    { title: "Easy", slugs: pattern.easy, tone: "success" as const },
    { title: "Medium", slugs: pattern.medium, tone: "warning" as const },
    { title: "Hard", slugs: pattern.hard, tone: "error" as const }
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <Reveal>
        <Link href="/patterns" className="mb-5 flex items-center gap-1.5 text-[13px] font-semibold text-ink-400 hover:text-accent-500">
          <ArrowLeft size={15} /> Patterns
        </Link>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl">{pattern.emoji}</span>
              <SectionLabel>{pattern.category}</SectionLabel>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">{pattern.name}</h1>
            <p className="mt-2 max-w-2xl text-[14px] text-ink-500 dark:text-ink-300">{pattern.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Chip tone="accent">⏱ {pattern.complexity.time}</Chip>
              <Chip>💾 {pattern.complexity.space}</Chip>
              <button
                onClick={() => actions.toggleBookmark("pattern", bookmarkable, pattern.name)}
                className={`chip transition-colors ${bookmarked ? "border-warning-500/50 text-warning-500" : "hover:border-warning-500/50"}`}
              >
                {bookmarked ? "🔖 Bookmarked" : "🔖 Bookmark"}
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={60}>
        <div className="mt-6 rounded-2xl border border-accent-500/25 bg-accent-500/5 p-5">
          <p className="mb-2 flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wider text-accent-500"><Target size={13} /> Recognize it when</p>
          <ul className="flex flex-col gap-1.5 text-[13.5px] text-ink-600 dark:text-ink-200">
            {pattern.recognition.map((r, i) => <li key={i}>• {r}</li>)}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <Card className="mt-5">
          <div className="flex items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-5 py-3.5">
            <Lightbulb size={15} className="text-warning-500" />
            <p className="font-bold text-ink-900 dark:text-white">Python template</p>
          </div>
          <div className="p-5">
            <CodeBlock code={pattern.template} />
          </div>
        </Card>
      </Reveal>

      <Reveal delay={140}>
        <Card className="mt-5 p-5">
          <p className="text-[13px] leading-relaxed text-ink-600 dark:text-ink-200">
            <span className="font-bold text-ink-900 dark:text-white">Interview application: </span>
            {pattern.interview}
          </p>
        </Card>
      </Reveal>

      <div className="mt-8">
        {groups.map((g, gi) => {
          const problems = g.slugs.map((s) => PROBLEMS.find((p) => p.slug === s)).filter((p): p is (typeof PROBLEMS)[number] => !!p);
          if (!problems.length) return null;
          return (
            <Reveal key={g.title} delay={gi * 60}>
              <h2 className="mb-3 mt-6 text-[15px] font-bold text-ink-900 dark:text-white">{g.title}</h2>
              <div className="flex flex-col gap-2">
                {problems.map((p) => {
                  const solved = progress.problems[p.slug]?.status === "solved";
                  return (
                    <Link key={p.slug} href={`/practice/${p.slug}`}>
                      <Card hover className="flex items-center gap-3 p-3.5">
                        <span className={`h-3 w-3 rounded-full border-2 ${solved ? "border-success-500 bg-success-500" : "border-ink-300 dark:border-ink-600"}`} />
                        <p className="flex-1 text-[13.5px] font-semibold text-ink-900 dark:text-white">{p.title}</p>
                        {p.companies.slice(0, 2).map((c) => <Chip key={c} tone="accent" className="hidden sm:inline-flex">{c}</Chip>)}
                        <DifficultyBadge difficulty={p.difficulty} />
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={120}>
        <div className="mt-8 rounded-2xl border border-ink-200 dark:border-ink-700 p-5">
          <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-ink-400">Related patterns</p>
          <div className="flex flex-wrap gap-2">
            {pattern.relatedPatterns.map((s) => (
              <Link key={s} href={`/patterns/${s}`}><Chip className="hover:border-accent-500/50">{s.replace(/-/g, " ")}</Chip></Link>
            ))}
          </div>
        </div>
      </Reveal>
    </div>
  );
}
