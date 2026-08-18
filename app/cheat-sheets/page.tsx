"use client";

import Link from "next/link";
import { CHEAT_SHEETS } from "@/data/cheatsheets";
import { Card, Reveal, SectionLabel } from "@/components/ui";
import { ScrollText } from "lucide-react";

export default function CheatSheetsPage() {
  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel className="flex items-center gap-1.5"><ScrollText size={13} /> Cheat sheets</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">One-page references</h1>
          <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">Everything you need at a glance — for learning, and for the 5 minutes before an interview.</p>
        </div>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CHEAT_SHEETS.map((c, i) => (
          <Reveal key={c.slug} delay={i * 50}>
            <Link href={`/cheat-sheets/${c.slug}`} className="block h-full">
              <Card hover className="flex h-full flex-col p-5">
                <span className="text-3xl">{c.emoji}</span>
                <h2 className="mt-3 font-bold text-ink-900 dark:text-white">{c.title}</h2>
                <p className="mt-1.5 line-clamp-2 text-[13px] text-ink-500 dark:text-ink-300">{c.description}</p>
                <p className="mt-auto pt-3 text-[12px] font-semibold text-accent-500">{c.sections.length} sections →</p>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
