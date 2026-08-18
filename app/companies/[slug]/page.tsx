"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { companyBySlug } from "@/data/companies";
import { PROBLEMS } from "@/data/problems";
import { useApp } from "@/lib/store";
import { Card, Chip, DifficultyBadge, ProgressBar, Reveal, SectionLabel } from "@/components/ui";
import { ArrowLeft, ShieldAlert, Target } from "lucide-react";

export default function CompanyPage() {
  const params = useParams<{ slug: string }>();
  const { progress } = useApp();
  const company = companyBySlug(params.slug);
  if (!company) notFound();

  const problems = company.problemIds.map((s) => PROBLEMS.find((p) => p.slug === s)).filter((p): p is (typeof PROBLEMS)[number] => !!p);
  const solved = problems.filter((p) => progress.problems[p.slug]?.status === "solved").length;

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <Link href="/companies" className="mb-5 flex items-center gap-1.5 text-[13px] font-semibold text-ink-400 hover:text-accent-500">
          <ArrowLeft size={15} /> Company preparation
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{company.emoji}</span>
          <div>
            <SectionLabel>Company prep dashboard</SectionLabel>
            <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">{company.name}</h1>
          </div>
        </div>
        <p className="mt-2 max-w-2xl text-[14px] text-ink-500 dark:text-ink-300">{company.tagline}</p>
        <div className="mt-4 flex max-w-sm items-center gap-3">
          <ProgressBar value={problems.length ? (solved / problems.length) * 100 : 0} tone="accent" />
          <span className="text-[13px] font-bold text-ink-700 dark:text-ink-200">{solved}/{problems.length}</span>
        </div>
      </Reveal>

      <Reveal delay={40}>
        <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-warning-500/30 bg-warning-500/5 p-4">
          <ShieldAlert size={16} className="mt-0.5 shrink-0 text-warning-500" />
          <p className="text-[12.5px] leading-relaxed text-warning-700 dark:text-warning-300">
            These focus areas are preparation patterns based on publicly reported interview tendencies — not a guarantee of actual interview questions.
          </p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 flex items-center gap-2 text-[15px] font-bold text-ink-900 dark:text-white"><Target size={16} className="text-accent-500" /> Focus areas</h2>
          <div className="flex flex-col gap-2.5">
            {company.focusAreas.map((f, i) => (
              <Reveal key={f.pattern} delay={i * 40}>
                <Card className="p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-bold capitalize text-ink-900 dark:text-white">{f.pattern.replace(/-/g, " ")}</p>
                    <Chip tone="accent">weight {f.weight}/5</Chip>
                  </div>
                  <p className="mt-1 text-[12.5px] text-ink-400">{f.note}</p>
                  <div className="mt-2"><ProgressBar value={f.weight * 20} /></div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
        <div>
          <h2 className="mb-3 text-[15px] font-bold text-ink-900 dark:text-white">Practice set</h2>
          <div className="flex flex-col gap-2">
            {problems.map((p, i) => {
              const st = progress.problems[p.slug]?.status;
              return (
                <Reveal key={p.slug} delay={Math.min(i * 25, 200)}>
                  <Link href={`/practice/${p.slug}`}>
                    <Card hover className="flex items-center gap-3 p-3.5">
                      <span className={`h-3 w-3 shrink-0 rounded-full border-2 ${st === "solved" ? "border-success-500 bg-success-500" : st === "failed" ? "border-error-500 bg-error-500/30" : "border-ink-300 dark:border-ink-600"}`} />
                      <p className="min-w-0 flex-1 truncate text-[13.5px] font-semibold text-ink-900 dark:text-white">{p.title}</p>
                      {p.patterns.slice(0, 1).map((pat) => <Chip key={pat} tone="violet" className="hidden md:inline-flex">{pat.replace(/-/g, " ")}</Chip>)}
                      <DifficultyBadge difficulty={p.difficulty} />
                    </Card>
                  </Link>
                </Reveal>
              );
            })}
          </div>
          <Card className="mt-4 p-5">
            <p className="mb-2 text-[12px] font-bold uppercase tracking-wider text-ink-400">Tips for {company.name}</p>
            <ul className="flex flex-col gap-1.5 text-[13px] text-ink-500 dark:text-ink-300">
              {company.tips.map((t, i) => <li key={i}>• {t}</li>)}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
