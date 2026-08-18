"use client";

import Link from "next/link";
import { COMPANIES } from "@/data/companies";
import { PROBLEMS } from "@/data/problems";
import { useApp } from "@/lib/store";
import { Card, Chip, Reveal, SectionLabel } from "@/components/ui";
import { Building2, ShieldAlert } from "lucide-react";

export default function CompaniesPage() {
  const { progress } = useApp();
  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel className="flex items-center gap-1.5"><Building2 size={13} /> Company preparation</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Prepare by pattern</h1>
          <p className="mt-1 max-w-2xl text-[14px] text-ink-500 dark:text-ink-300">
            Focus areas are preparation patterns based on publicly reported interview tendencies. They are not a guarantee of actual interview questions.
          </p>
        </div>
      </Reveal>

      <Reveal delay={40}>
        <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-warning-500/30 bg-warning-500/5 p-4">
          <ShieldAlert size={17} className="mt-0.5 shrink-0 text-warning-500" />
          <p className="text-[13px] leading-relaxed text-warning-700 dark:text-warning-300">
            <span className="font-bold">Interview Pattern Preparation — not a guarantee of actual interview questions.</span>{" "}
            Company tags reflect common patterns from public sources and may be inaccurate or outdated. Use them to prioritize practice, not to predict questions.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2">
        {COMPANIES.map((c, i) => {
          const solved = c.problemIds.filter((slug) => progress.problems[slug]?.status === "solved").length;
          const total = c.problemIds.length;
          return (
            <Reveal key={c.slug} delay={i * 60}>
              <Link href={`/companies/${c.slug}`} className="block h-full">
                <Card hover className="h-full p-6">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{c.emoji}</span>
                    <div>
                      <h2 className="text-lg font-bold text-ink-900 dark:text-white">{c.name}</h2>
                      <p className="text-[12.5px] text-ink-400">{c.tagline}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {c.focusAreas.slice(0, 5).map((f) => (
                      <Chip key={f.pattern} tone="accent">{f.pattern.replace(/-/g, " ")}</Chip>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <Chip tone="success">{solved}/{total} tagged problems solved</Chip>
                    <span className="text-[13px] font-semibold text-accent-500">Open dashboard →</span>
                  </div>
                </Card>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
