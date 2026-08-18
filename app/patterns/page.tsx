"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { PATTERNS } from "@/data/patterns";
import { Card, Chip, SectionLabel, Reveal } from "@/components/ui";
import { Shapes } from "lucide-react";
import { useMemo } from "react";

export default function PatternsPage() {
  const { progress } = useApp();
  const categories = useMemo(() => Array.from(new Set(PATTERNS.map((p) => p.category))), []);

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel className="flex items-center gap-1.5"><Shapes size={13} /> Pattern library</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Think in patterns</h1>
          <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">
            Every pattern page has: concept → recognition → template → easy/medium/hard problems → interview application.
          </p>
        </div>
      </Reveal>

      {categories.map((cat, ci) => (
        <div key={cat} className="mb-8">
          <Reveal delay={ci * 40}>
            <h2 className="mb-3 text-[15px] font-bold uppercase tracking-wider text-ink-400">{cat}</h2>
          </Reveal>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {PATTERNS.filter((p) => p.category === cat).map((p, i) => {
              const solved = p.easy.concat(p.medium, p.hard).filter((slug) => progress.problems[slug]?.status === "solved").length;
              const total = p.easy.length + p.medium.length + p.hard.length;
              return (
                <Reveal key={p.slug} delay={i * 40}>
                  <Link href={`/patterns/${p.slug}`}>
                    <Card hover className="h-full p-5">
                      <div className="flex items-center justify-between">
                        <span className="text-2xl">{p.emoji}</span>
                        <Chip tone="success">{solved}/{total} solved</Chip>
                      </div>
                      <h3 className="mt-2.5 font-bold text-ink-900 dark:text-white">{p.name}</h3>
                      <p className="mt-1 line-clamp-2 text-[12.5px] text-ink-500 dark:text-ink-300">{p.summary}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        <Chip tone="accent">{p.complexity.time}</Chip>
                        <Chip>{p.easy.length} easy</Chip>
                        <Chip tone="warning">{p.medium.length} medium</Chip>
                        <Chip tone="error">{p.hard.length} hard</Chip>
                      </div>
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
