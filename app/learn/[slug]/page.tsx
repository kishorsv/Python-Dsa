"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { lessonBySlug, lessonsByPhase } from "@/data/lessons";
import { PROBLEMS } from "@/data/problems";
import { PATTERNS } from "@/data/patterns";
import { Inline } from "@/components/Inline";
import { Button, Card, Chip, CodeBlock, DifficultyBadge, ProgressBar, Reveal, SectionLabel } from "@/components/ui";
import { ArrowLeft, ArrowRight, Bookmark, Bot, CheckCircle2, ChevronDown, Lightbulb, Play } from "lucide-react";
import type { LessonSection } from "@/data/types";

export default function LessonPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { progress, actions } = useApp();
  const lesson = lessonBySlug(params.slug);
  const [completedFlash, setCompletedFlash] = useState(false);

  if (!lesson) notFound();

  const isDone = progress.lessonsCompleted[lesson.slug] != null;
  const isBookmarked = progress.bookmarks[lesson.slug] != null;
  const phaseLessons = lessonsByPhase(lesson.phase);
  const idx = phaseLessons.findIndex((l) => l.slug === lesson.slug);
  const nextLesson = phaseLessons[idx + 1];
  const relatedProblems = lesson.problems.map((s) => PROBLEMS.find((p) => p.slug === s)).filter((p): p is (typeof PROBLEMS)[number] => !!p);
  const relatedPatterns = lesson.patterns.map((s) => PATTERNS.find((p) => p.slug === s)).filter((p): p is (typeof PATTERNS)[number] => !!p);

  const complete = () => {
    actions.completeLesson(lesson);
    setCompletedFlash(true);
    setTimeout(() => setCompletedFlash(false), 1800);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Reveal>
        <button onClick={() => router.back()} className="mb-5 flex items-center gap-1.5 text-[13px] font-semibold text-ink-400 hover:text-accent-500">
          <ArrowLeft size={15} /> Back
        </button>
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl">{lesson.emoji}</span>
              <SectionLabel>{lesson.phase.replace(/-/g, " ")}</SectionLabel>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">{lesson.title}</h1>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-500 dark:text-ink-300">{lesson.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Chip>⏱ {lesson.minutes} min</Chip>
              <Chip tone="accent">+{lesson.xp} XP</Chip>
              {isDone && <Chip tone="success">✓ Completed</Chip>}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <button
              onClick={() => actions.toggleBookmark("lesson", lesson.slug, lesson.title)}
              className={`rounded-xl border p-2.5 transition-colors ${isBookmarked ? "border-warning-500/50 bg-warning-500/10 text-warning-500" : "border-ink-200 dark:border-ink-700 text-ink-400 hover:text-warning-500"}`}
              aria-label="Bookmark lesson"
            >
              <Bookmark size={17} fill={isBookmarked ? "currentColor" : "none"} />
            </button>
            <Link href={`/mentor?topic=${lesson.slug}`}>
              <Button size="sm" variant="secondary"><Bot size={14} /> Ask Mentor</Button>
            </Link>
          </div>
        </div>
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-6 flex items-center gap-3">
          <ProgressBar value={isDone ? 100 : 20} className="flex-1" tone={isDone ? "success" : "accent"} />
          <span className="text-[12px] font-semibold text-ink-400">{isDone ? "Completed" : "In progress"}</span>
        </div>
      </Reveal>

      <div className="prose-dsa mt-6">
        {lesson.sections.map((s, i) => (
          <SectionRenderer key={i} section={s} />
        ))}
      </div>

      {lesson.visualization && (
        <Reveal>
          <Card className="mt-8 overflow-hidden">
            <div className="flex items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-5 py-3.5">
              <Play size={15} className="text-accent-500" />
              <p className="font-bold text-ink-900 dark:text-white">Interactive visualization</p>
              <span className="ml-auto text-[12px] text-ink-400">{lesson.visualization.algo}</span>
            </div>
            <div className="px-5 py-4">
              <p className="text-[13.5px] text-ink-500 dark:text-ink-300">{lesson.visualization.description}</p>
              <Link href={`/visualizer?algo=${lesson.visualization.algo}`} className="mt-3 inline-block">
                <Button size="sm"><Play size={13} /> Open in Visualizer</Button>
              </Link>
            </div>
          </Card>
        </Reveal>
      )}

      {/* Practice */}
      <Reveal>
        <Card className="mt-8">
          <div className="flex items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-5 py-3.5">
            <Lightbulb size={16} className="text-warning-500" />
            <p className="font-bold text-ink-900 dark:text-white">Practice — check your understanding</p>
          </div>
          <div className="flex flex-col divide-y divide-ink-100 dark:divide-ink-800">
            {lesson.practice.map((q, i) => (
              <PracticeQuestion key={i} q={q} index={i} />
            ))}
          </div>
        </Card>
      </Reveal>

      {/* Challenge */}
      <Reveal>
        <Card className="mt-8 overflow-hidden border-accent-500/30">
          <div className="flex items-center gap-2 bg-gradient-to-r from-accent-500/10 to-violet-500/10 px-5 py-3.5">
            <CheckCircle2 size={16} className="text-accent-500" />
            <p className="font-bold text-ink-900 dark:text-white">Mini challenge · {lesson.challenge.title}</p>
          </div>
          <div className="px-5 py-4">
            <p className="text-[14px] leading-relaxed text-ink-600 dark:text-ink-200">{lesson.challenge.prompt}</p>
            {lesson.challenge.starter && <CodeBlock code={lesson.challenge.starter} className="mt-3" />}
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/playground?code=${encodeURIComponent(lesson.challenge.starter ?? "")}`}>
                <Button size="sm"><Play size={13} /> Code it in the playground</Button>
              </Link>
              <Link href={`/mentor?topic=${lesson.slug}`}>
                <Button size="sm" variant="secondary"><Bot size={13} /> Ask for a hint</Button>
              </Link>
            </div>
          </div>
        </Card>
      </Reveal>

      {/* Related */}
      {(relatedProblems.length > 0 || relatedPatterns.length > 0) && (
        <Reveal>
          <div className="mt-8">
            <p className="section-label">Connect to practice</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {relatedProblems.map((p) => (
                <Link key={p.slug} href={`/practice/${p.slug}`}>
                  <Card hover className="p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[13.5px] font-bold text-ink-900 dark:text-white">{p.title}</p>
                      <DifficultyBadge difficulty={p.difficulty} />
                    </div>
                    <p className="mt-1 text-[12px] text-ink-400">{p.patterns.map((x) => x.replace(/-/g, " ")).join(" · ")}</p>
                  </Card>
                </Link>
              ))}
              {relatedPatterns.map((p) => (
                <Link key={p.slug} href={`/patterns/${p.slug}`}>
                  <Card hover className="p-4">
                    <p className="text-[13.5px] font-bold text-ink-900 dark:text-white">{p.emoji} {p.name}</p>
                    <p className="mt-1 line-clamp-2 text-[12px] text-ink-400">{p.summary}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      )}

      {/* Footer actions */}
      <Reveal>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 dark:border-ink-800 pt-6">
          {idx > 0 ? (
            <Link href={`/learn/${phaseLessons[idx - 1].slug}`}>
              <Button variant="ghost"><ArrowLeft size={15} /> Previous</Button>
            </Link>
          ) : <span />}
          <div className="flex items-center gap-2">
            {isDone ? (
              <Chip tone="success">Completed · +{lesson.xp} XP earned</Chip>
            ) : (
              <Button onClick={complete} className={completedFlash ? "!bg-success-500" : ""}>
                {completedFlash ? <><CheckCircle2 size={16} /> +{lesson.xp} XP!</> : "Mark lesson complete"}
              </Button>
            )}
          </div>
          {nextLesson && (
            <Link href={`/learn/${nextLesson.slug}`}>
              <Button variant="secondary">Next: {nextLesson.title.slice(0, 22)}{nextLesson.title.length > 22 ? "…" : ""} <ArrowRight size={15} /></Button>
            </Link>
          )}
        </div>
      </Reveal>
    </div>
  );
}

function SectionRenderer({ section }: { section: LessonSection }) {
  switch (section.type) {
    case "heading":
      return <h2>{section.title}</h2>;
    case "paragraph":
      return <p><Inline text={section.text ?? ""} /></p>;
    case "list":
      return (
        <ul>
          {section.items?.map((item, i) => (
            <li key={i}><Inline text={item} /></li>
          ))}
        </ul>
      );
    case "code":
      return <CodeBlock code={section.code ?? ""} language={section.language ?? "python"} className="my-4" />;
    case "callout": {
      const tones = {
        info: "border-accent-500/30 bg-accent-500/5 text-accent-600 dark:text-accent-300",
        tip: "border-violet-500/30 bg-violet-500/5 text-violet-600 dark:text-violet-300",
        warning: "border-warning-500/30 bg-warning-500/5 text-warning-600 dark:text-warning-300",
        success: "border-success-500/30 bg-success-500/5 text-success-600 dark:text-success-300"
      };
      return (
        <div className={`my-5 rounded-2xl border px-5 py-4 ${tones[section.tone ?? "info"]}`}>
          {section.title && <p className="mb-1 text-[13px] font-bold">{section.title}</p>}
          <p className="text-[13.5px] leading-relaxed"><Inline text={section.text ?? ""} /></p>
        </div>
      );
    }
    case "warning":
      return (
        <div className="my-5 rounded-2xl border border-error-500/30 bg-error-500/5 px-5 py-4">
          <p className="text-[13.5px] leading-relaxed text-error-600 dark:text-error-300"><Inline text={section.text ?? ""} /></p>
        </div>
      );
    case "table":
      return (
        <table>
          <thead>
            <tr>{section.table?.headers.map((h, i) => <th key={i}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {section.table?.rows.map((row, i) => (
              <tr key={i}>{row.map((c, j) => <td key={j}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      );
    case "formula":
      return (
        <div className="my-5 rounded-2xl border border-accent-500/25 bg-ink-50 dark:bg-ink-800/50 px-5 py-4 text-center font-mono text-[14px] font-semibold text-accent-700 dark:text-accent-300">
          {section.text}
        </div>
      );
    case "example":
      return (
        <div className="my-5 rounded-2xl border border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40 px-5 py-4">
          <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-500">Example</p>
          <p className="text-[13.5px] leading-relaxed"><Inline text={section.text ?? ""} /></p>
          {section.code && <CodeBlock code={section.code} className="mt-3" />}
        </div>
      );
    default:
      return null;
  }
}

function PracticeQuestion({ q, index }: { q: { question: string; hint?: string; answer?: string }; index: number }) {
  const [open, setOpen] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div className="px-5 py-4">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-3 text-left">
        <p className="text-[14px] font-semibold text-ink-900 dark:text-white">
          <span className="mr-2 text-[12px] font-bold text-accent-500">Q{index + 1}</span>
          {q.question}
        </p>
        <ChevronDown size={16} className={`shrink-0 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="mt-3 flex flex-col gap-2.5">
          {q.hint && (
            <p className="rounded-xl bg-warning-500/10 px-4 py-2.5 text-[13px] text-warning-600 dark:text-warning-300">
              💡 {q.hint}
            </p>
          )}
          {q.answer && !showAnswer && (
            <div>
              <Button size="sm" variant="secondary" onClick={() => setShowAnswer(true)}>Reveal answer</Button>
            </div>
          )}
          {q.answer && showAnswer && (
            <p className="rounded-xl bg-success-500/10 px-4 py-2.5 text-[13px] text-success-700 dark:text-success-300">
              ✅ {q.answer}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
