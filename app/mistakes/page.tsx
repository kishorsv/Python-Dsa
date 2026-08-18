"use client";

import Link from "next/link";
import { useApp } from "@/lib/store";
import { PROBLEMS } from "@/data/problems";
import { Button, Card, Chip, CodeBlock, EmptyState, SectionLabel, Reveal } from "@/components/ui";
import { AlertTriangle, Bot, Trash2 } from "lucide-react";
import { cn, timeAgo } from "@/lib/utils";
import { useState } from "react";

export default function MistakesPage() {
  const { progress, actions } = useApp();
  const [expanded, setExpanded] = useState<string | null>(null);

  const mistakes = [...progress.mistakes].sort((a, b) => b.createdAt - a.createdAt);
  const categories = Array.from(new Set(mistakes.map((m) => m.category)));

  const relatedFor = (m: (typeof mistakes)[number]) => {
    const p = PROBLEMS.find((x) => x.slug === m.problemId);
    if (!p) return [];
    return p.relatedProblems
      .map((slug) => PROBLEMS.find((x) => x.slug === slug))
      .filter((x): x is (typeof PROBLEMS)[number] => !!x)
      .slice(0, 3);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel className="flex items-center gap-1.5"><AlertTriangle size={13} /> Mistake notebook</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">My weaknesses</h1>
          <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">
            Every failed attempt is captured here with an explanation — turning mistakes into a revision plan.
          </p>
        </div>
      </Reveal>

      {categories.length > 0 && (
        <Reveal delay={40}>
          <div className="mb-5 flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <Chip key={c} tone="error">{c} · {mistakes.filter((m) => m.category === c).length}</Chip>
            ))}
          </div>
        </Reveal>
      )}

      {mistakes.length === 0 ? (
        <EmptyState emoji="🛡️" title="No mistakes recorded yet" subtitle="Keep solving — when you slip up, we'll capture it here and help you fix it for good." />
      ) : (
        <div className="flex flex-col gap-3">
          {mistakes.map((m) => (
            <Reveal key={m.id}>
              <Card className={cn("overflow-hidden", expanded === m.id && "border-error-500/40")}>
                <button onClick={() => setExpanded(expanded === m.id ? null : m.id)} className="flex w-full items-center gap-3 p-4 text-left">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-error-500/10 text-error-500">
                    <AlertTriangle size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-ink-900 dark:text-white">{m.problemTitle}</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                      <Chip tone="error">{m.category}</Chip>
                      <span className="text-[11px] text-ink-400">{m.topic} · {timeAgo(m.createdAt)}</span>
                    </div>
                  </div>
                  <span className="text-[12px] font-semibold text-ink-400">{expanded === m.id ? "Hide" : "View"}</span>
                </button>
                {expanded === m.id && (
                  <div className="border-t border-ink-100 dark:border-ink-800 p-4">
                    <div className="flex items-start gap-2.5 rounded-2xl border border-violet-500/25 bg-violet-500/5 p-4">
                      <Bot size={16} className="mt-0.5 shrink-0 text-violet-500" />
                      <p className="text-[13.5px] leading-relaxed text-ink-600 dark:text-ink-200">{m.aiExplanation}</p>
                    </div>
                    <div className="mt-3">
                      <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-400">Your attempted code</p>
                      <CodeBlock code={m.code} />
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <Link href={`/practice/${m.problemId}`}>
                        <Button size="sm">Retry problem</Button>
                      </Link>
                      {relatedFor(m).map((p) => (
                        <Link key={p.slug} href={`/practice/${p.slug}`}>
                          <Button size="sm" variant="secondary">Practice: {p.title}</Button>
                        </Link>
                      ))}
                      <button onClick={() => actions.deleteMistake(m.id)} className="ml-auto rounded-lg p-2 text-ink-300 hover:text-error-500 dark:text-ink-600" aria-label="Dismiss mistake">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                )}
              </Card>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
