"use client";

import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { CHEAT_SHEETS } from "@/data/cheatsheets";
import { Card, CodeBlock, SectionLabel, Reveal } from "@/components/ui";
import { ArrowLeft } from "lucide-react";

export default function CheatSheetPage() {
  const params = useParams<{ slug: string }>();
  const sheet = CHEAT_SHEETS.find((c) => c.slug === params.slug);
  if (!sheet) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <Reveal>
        <Link href="/cheat-sheets" className="mb-5 flex items-center gap-1.5 text-[13px] font-semibold text-ink-400 hover:text-accent-500">
          <ArrowLeft size={15} /> Cheat sheets
        </Link>
        <div className="flex items-center gap-3">
          <span className="text-4xl">{sheet.emoji}</span>
          <div>
            <SectionLabel>Cheat sheet</SectionLabel>
            <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">{sheet.title}</h1>
          </div>
        </div>
        <p className="mt-3 text-[14px] text-ink-500 dark:text-ink-300">{sheet.description}</p>
      </Reveal>

      <div className="mt-8 flex flex-col gap-5">
        {sheet.sections.map((s, i) => (
          <Reveal key={i} delay={i * 50}>
            <Card className="p-5">
              <h2 className="font-bold text-ink-900 dark:text-white">{s.title}</h2>
              {s.body && <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500 dark:text-ink-300">{s.body}</p>}
              {s.code && <CodeBlock code={s.code} className="mt-3" />}
              {s.columns && s.columns.length > 0 && (
                <div className="mt-3 overflow-x-auto">
                  <table className="prose-dsa">
                    <thead>
                      <tr>
                        {s.columns[0].map((h, ci) => <th key={ci}>{h}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {s.columns.slice(1).map((row, ri) => (
                        <tr key={ri}>
                          {row.map((c, ci) => <td key={ci}>{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
