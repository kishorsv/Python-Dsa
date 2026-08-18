"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { LESSONS } from "@/data/lessons";
import { PROBLEMS } from "@/data/problems";
import { PATTERNS } from "@/data/patterns";
import { CHEAT_SHEETS } from "@/data/cheatsheets";
import { useApp } from "@/lib/store";
import type { GlobalSearchResult } from "@/data/types";
import { cn } from "@/lib/utils";
import { Search, FileText, Code2, Shapes, ScrollText, Bookmark, StickyNote, CornerDownLeft } from "lucide-react";

const KIND_META = {
  lesson: { icon: FileText, label: "Lessons" },
  problem: { icon: Code2, label: "Problems" },
  pattern: { icon: Shapes, label: "Patterns" },
  cheatsheet: { icon: ScrollText, label: "Cheat Sheets" },
  note: { icon: StickyNote, label: "Notes" },
  bookmark: { icon: Bookmark, label: "Bookmarks" }
} as const;

export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const { progress, session } = useApp();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const results = useMemo<GlobalSearchResult[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const out: GlobalSearchResult[] = [];
    const push = (kind: GlobalSearchResult["kind"], slug: string, title: string, subtitle: string, emoji: string, url: string) => {
      if (title.toLowerCase().includes(q) || subtitle.toLowerCase().includes(q) || slug.includes(q)) {
        out.push({ kind, slug, title, subtitle, emoji, url });
      }
    };
    for (const l of LESSONS) push("lesson", l.slug, l.title, `${l.summary.slice(0, 60)}`, l.emoji, `/learn/${l.slug}`);
    for (const p of PROBLEMS) push("problem", p.slug, p.title, `${p.difficulty} · ${p.topic}`, "🧩", `/practice/${p.slug}`);
    for (const p of PATTERNS) push("pattern", p.slug, p.name, `${p.category} pattern`, p.emoji, `/patterns/${p.slug}`);
    for (const c of CHEAT_SHEETS) push("cheatsheet", c.slug, c.title, c.description.slice(0, 60), c.emoji, `/cheat-sheets/${c.slug}`);
    if (session) {
      for (const n of progress.notes) push("note", n.id, n.title, n.content.slice(0, 60), "📝", `/notes?note=${n.id}`);
      for (const [refId, b] of Object.entries(progress.bookmarks)) {
        const title = b.kind === "problem" ? PROBLEMS.find((p) => p.slug === refId)?.title : b.kind === "lesson" ? LESSONS.find((l) => l.slug === refId)?.title : PATTERNS.find((p) => p.slug === refId)?.name ?? refId;
        push("bookmark", refId, title ?? refId, b.kind, "🔖", b.kind === "problem" ? `/practice/${refId}` : b.kind === "lesson" ? `/learn/${refId}` : `/patterns/${refId}`);
      }
    }
    return out.slice(0, 24);
  }, [query, progress, session]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setActive((a) => Math.min(a + 1, Math.max(results.length - 1, 0)));
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
      }
      if (e.key === "Enter" && results[active]) {
        router.push(results[active].url);
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, results, active, router, onClose]);

  const grouped = useMemo(() => {
    const groups = new Map<string, GlobalSearchResult[]>();
    for (const r of results) {
      const key = KIND_META[r.kind].label;
      groups.set(key, [...(groups.get(key) ?? []), r]);
    }
    return [...groups.entries()];
  }, [results]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[95] flex items-start justify-center pt-[12vh] px-4" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className="relative w-full max-w-xl animate-scale-in overflow-hidden rounded-2xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-850 shadow-modal">
        <div className="flex items-center gap-3 border-b border-ink-100 dark:border-ink-800 px-4">
          <Search size={18} className="text-ink-400" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search lessons, problems, patterns, notes…"
            className="w-full bg-transparent py-4 text-[15px] outline-none placeholder:text-ink-400 dark:placeholder:text-ink-500"
            aria-label="Search everything"
          />
          <kbd className="rounded-md border border-ink-200 dark:border-ink-700 px-1.5 py-0.5 text-[11px] text-ink-400">esc</kbd>
        </div>
        <div className="max-h-[50vh] overflow-y-auto p-2">
          {!query && <p className="px-3 py-8 text-center text-sm text-ink-400">Type to search everything — lessons, problems, patterns, notes…</p>}
          {query && results.length === 0 && <p className="px-3 py-8 text-center text-sm text-ink-400">No results for “{query}”.</p>}
          {grouped.map(([label, items]) => (
            <div key={label} className="mb-1">
              <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-ink-400">{label}</p>
              {items.map((r, i) => {
                const globalIndex = results.indexOf(r);
                const Icon = KIND_META[r.kind].icon;
                return (
                  <button
                    key={r.slug + r.kind}
                    onMouseEnter={() => setActive(globalIndex)}
                    onClick={() => {
                      router.push(r.url);
                      onClose();
                    }}
                    className={cn("flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors", globalIndex === active && "bg-accent-500/10")}
                  >
                    <span className="text-lg leading-none">{r.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-ink-900 dark:text-white">{r.title}</span>
                      <span className="block truncate text-xs text-ink-400">{r.subtitle}</span>
                    </span>
                    {globalIndex === active && <CornerDownLeft size={14} className="text-accent-500" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
