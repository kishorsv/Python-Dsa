"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { PROBLEMS } from "@/data/problems";
import { PATTERNS } from "@/data/patterns";
import { COMPANIES } from "@/data/companies";
import type { Difficulty } from "@/data/types";
import { Button, Card, Chip, DifficultyBadge, EmptyState, Reveal, SectionLabel, Tabs } from "@/components/ui";
import { Bookmark, Code2, Filter, RefreshCw, Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export default function PracticePage() {
  const { progress } = useApp();
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [topic, setTopic] = useState("all");
  const [pattern, setPattern] = useState("all");
  const [company, setCompany] = useState("all");
  const [status, setStatus] = useState("all");
  const [tab, setTab] = useState("browse");

  const topics = useMemo(() => Array.from(new Set(PROBLEMS.map((p) => p.topic))).sort(), []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROBLEMS.filter((p) => {
      if (difficulty !== "all" && p.difficulty !== difficulty) return false;
      if (topic !== "all" && p.topic !== topic) return false;
      if (pattern !== "all" && !p.patterns.includes(pattern)) return false;
      if (company !== "all" && !p.companies.includes(company)) return false;
      const st = progress.problems[p.slug]?.status;
      if (status === "solved" && st !== "solved") return false;
      if (status === "unsolved" && st) return false;
      if (status === "failed" && st !== "failed") return false;
      if (status === "bookmarked" && !progress.bookmarks[p.slug]) return false;
      if (status === "revision" && !progress.revision.some((r) => r.kind === "problem" && r.refId === p.slug)) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q) && !p.patterns.join(" ").includes(q)) return false;
      return true;
    });
  }, [query, difficulty, topic, pattern, company, status, progress]);

  // Smart generator: pick from weak topics / never attempted, honoring filters.
  const generated = useMemo(() => {
    const q = query.trim().toLowerCase();
    const candidates = PROBLEMS.filter((p) => {
      if (difficulty !== "all" && p.difficulty !== difficulty) return false;
      if (topic !== "all" && p.topic !== topic) return false;
      if (pattern !== "all" && !p.patterns.includes(pattern)) return false;
      if (company !== "all" && !p.companies.includes(company)) return false;
      if (status === "solved" && progress.problems[p.slug]?.status !== "solved") return false;
      if (status === "unsolved" && progress.problems[p.slug]?.status) return false;
      if (status === "failed" && progress.problems[p.slug]?.status !== "failed") return false;
      if (status === "revision" && !progress.revision.some((r) => r.kind === "problem" && r.refId === p.slug)) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
      return true;
    });
    // Weight: never attempted > failed > revision-due > weakest topic > random
    const score = (p: (typeof PROBLEMS)[number]): number => {
      const rec = progress.problems[p.slug];
      let s = Math.random();
      if (!rec) s += 10;
      if (rec?.status === "failed") s += 7;
      if (progress.revision.some((r) => r.kind === "problem" && r.refId === p.slug)) s += 3;
      if (rec?.status === "solved" && status === "solved") s += 2;
      return s;
    };
    return [...candidates].sort((a, b) => score(b) - score(a))[0] ?? null;
  }, [query, difficulty, topic, pattern, company, status, progress]);

  const reset = () => {
    setQuery("");
    setDifficulty("all");
    setTopic("all");
    setPattern("all");
    setCompany("all");
    setStatus("all");
  };

  const activeFilters = [difficulty, topic, pattern, company, status].filter((x) => x !== "all").length;

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel className="flex items-center gap-1.5"><Code2 size={13} /> Problem library</SectionLabel>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Practice, attempt, learn</h1>
            <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">{filtered.length} problems · validated test cases · AI hints & review</p>
          </div>
          <Tabs tabs={[{ id: "browse", label: "Browse" }, { id: "generate", label: "✨ Smart pick" }]} active={tab} onChange={setTab} />
        </div>
      </Reveal>

      {/* Filters */}
      <Reveal delay={60}>
        <Card className="mb-5 p-4">
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px] flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search problems, patterns…" className="input !pl-9" aria-label="Search problems" />
            </div>
            <select className="input !w-auto" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty | "all")} aria-label="Difficulty">
              <option value="all">All difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
            <select className="input !w-auto" value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Topic">
              <option value="all">All topics</option>
              {topics.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
            <select className="input !w-auto" value={pattern} onChange={(e) => setPattern(e.target.value)} aria-label="Pattern">
              <option value="all">All patterns</option>
              {PATTERNS.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            </select>
            <select className="input !w-auto" value={company} onChange={(e) => setCompany(e.target.value)} aria-label="Company">
              <option value="all">All companies</option>
              {COMPANIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
            <select className="input !w-auto" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status">
              <option value="all">Any status</option>
              <option value="unsolved">Unsolved</option>
              <option value="solved">Solved</option>
              <option value="failed">Failed</option>
              <option value="bookmarked">Bookmarked</option>
              <option value="revision">In revision</option>
            </select>
            {activeFilters > 0 && (
              <button onClick={reset} className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[12px] font-semibold text-ink-400 hover:text-error-500">
                <RefreshCw size={13} /> Clear ({activeFilters})
              </button>
            )}
          </div>
        </Card>
      </Reveal>

      {tab === "generate" ? (
        <Reveal>
          <Card className="p-6 text-center">
            <Sparkles size={28} className="mx-auto text-accent-500" />
            <h2 className="mt-2 text-lg font-bold text-ink-900 dark:text-white">Smart question pick</h2>
            <p className="mx-auto mt-1 max-w-md text-[13.5px] text-ink-400">
              Uses your current filters and prioritizes problems you've never attempted, failed before, or have due for revision.
            </p>
            {generated ? (
              <div className="mt-5">
                <ProblemRow p={generated} />
              </div>
            ) : (
              <EmptyState emoji="🎛️" title="No problems match these filters" subtitle="Loosen a filter or two to find your next challenge." />
            )}
          </Card>
        </Reveal>
      ) : filtered.length === 0 ? (
        <EmptyState emoji="🔍" title="No problems match" subtitle="Try clearing some filters." action={<Button variant="secondary" onClick={reset}>Clear filters</Button>} />
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map((p, i) => (
            <Reveal key={p.slug} delay={Math.min(i * 20, 300)}>
              <ProblemRow p={p} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

function ProblemRow({ p }: { p: (typeof PROBLEMS)[number] }) {
  const { progress, actions } = useApp();
  const st = progress.problems[p.slug]?.status;
  const bm = progress.bookmarks[p.slug] != null;
  return (
    <div className="card card-hover flex items-center gap-3 p-4">
      <Link href={`/practice/${p.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
        <span
          className={cn(
            "h-3.5 w-3.5 shrink-0 rounded-full border-2",
            st === "solved" ? "border-success-500 bg-success-500" : st === "failed" ? "border-error-500 bg-error-500/30" : "border-ink-300 dark:border-ink-600"
          )}
        />
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-[14px] font-bold text-ink-900 dark:text-white group-hover:text-accent-600">{p.title}</p>
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            <DifficultyBadge difficulty={p.difficulty} />
            <Chip>{p.topic}</Chip>
            {p.patterns.slice(0, 2).map((pat) => <Chip key={pat} tone="violet" className="hidden sm:inline-flex">{pat.replace(/-/g, " ")}</Chip>)}
            {p.companies.slice(0, 2).map((c) => <Chip key={c} tone="accent" className="hidden md:inline-flex">{c}</Chip>)}
            {st === "solved" && <Chip tone="success">Solved</Chip>}
            {st === "failed" && <Chip tone="error">Failed · retry</Chip>}
          </div>
        </div>
      </Link>
      <button
        onClick={() => actions.toggleBookmark("problem", p.slug, p.title)}
        className={cn("rounded-lg p-2 transition-colors", bm ? "text-warning-500" : "text-ink-300 hover:text-warning-500 dark:text-ink-600")}
        aria-label="Bookmark problem"
      >
        <Bookmark size={16} fill={bm ? "currentColor" : "none"} />
      </button>
    </div>
  );
}
