"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/lib/store";
import { Button, Card, Chip, EmptyState, Modal, SectionLabel, Reveal } from "@/components/ui";
import { timeAgo } from "@/lib/utils";
import { BookmarkPlus, Pin, Plus, Search, StickyNote, Trash2 } from "lucide-react";
import type { Note } from "@/data/types";
import { cn } from "@/lib/utils";

const KINDS = [
  { id: "all", label: "All" },
  { id: "problem", label: "Problems" },
  { id: "lesson", label: "Lessons" },
  { id: "pattern", label: "Patterns" },
  { id: "general", label: "General" }
] as const;

export default function NotesPage() {
  const search = useSearchParams();
  const { progress, actions } = useApp();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("all");
  const [editing, setEditing] = useState<Note | null>(null);
  const [creating, setCreating] = useState(false);
  const focusNote = search.get("note");

  const notes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...progress.notes]
      .sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.updatedAt - a.updatedAt)
      .filter((n) => {
        if (kind !== "all" && n.kind !== kind) return false;
        if (q && !n.title.toLowerCase().includes(q) && !n.content.toLowerCase().includes(q) && !n.tags.join(" ").toLowerCase().includes(q)) return false;
        return true;
      });
  }, [progress.notes, query, kind]);

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <SectionLabel className="flex items-center gap-1.5"><StickyNote size={13} /> Notes</SectionLabel>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Your learning notes</h1>
            <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">Capture insights for lessons, problems, patterns — with tags, pinning and search.</p>
          </div>
          <Button onClick={() => { setCreating(true); setEditing({ id: "new", title: "", content: "", tags: [], pinned: false, kind: "general", createdAt: 0, updatedAt: 0 }); }}>
            <Plus size={15} /> New note
          </Button>
        </div>
      </Reveal>

      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search notes and tags…" className="input !pl-9" aria-label="Search notes" />
        </div>
        <div className="flex gap-1.5">
          {KINDS.map((k) => (
            <button key={k.id} onClick={() => setKind(k.id)} className={cn("chip", kind === k.id && "border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-300")}>
              {k.label}
            </button>
          ))}
        </div>
      </div>

      {notes.length === 0 ? (
        <EmptyState
          emoji="📝"
          title="No notes yet"
          subtitle="Capture your first insight — every concept, mistake or 'aha' you write down compounds."
          action={<Button onClick={() => { setCreating(true); setEditing({ id: "new", title: "", content: "", tags: [], pinned: false, kind: "general", createdAt: 0, updatedAt: 0 }); }}><Plus size={15} /> Create a note</Button>}
        />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((n) => (
            <Card key={n.id} hover className={cn("flex flex-col p-5", focusNote === n.id && "border-accent-500/60")}>
              <div className="flex items-start justify-between gap-2">
                <Chip tone={n.kind === "problem" ? "accent" : n.kind === "lesson" ? "violet" : n.kind === "pattern" ? "success" : "neutral"}>{n.kind}</Chip>
                <div className="flex gap-1">
                  <button onClick={() => actions.togglePinNote(n.id)} className={cn("rounded-lg p-1.5 transition-colors", n.pinned ? "text-warning-500" : "text-ink-300 hover:text-warning-500 dark:text-ink-600")} aria-label="Pin note">
                    <Pin size={14} fill={n.pinned ? "currentColor" : "none"} />
                  </button>
                  <button onClick={() => setEditing(n)} className="rounded-lg p-1.5 text-ink-300 hover:text-accent-500 dark:text-ink-600" aria-label="Edit note">
                    <BookmarkPlus size={14} />
                  </button>
                  <button onClick={() => actions.deleteNote(n.id)} className="rounded-lg p-1.5 text-ink-300 hover:text-error-500 dark:text-ink-600" aria-label="Delete note">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
              <h3 className="mt-2.5 font-bold text-ink-900 dark:text-white">{n.title || "Untitled"}</h3>
              <p className="mt-1.5 line-clamp-4 whitespace-pre-wrap text-[13px] leading-relaxed text-ink-500 dark:text-ink-300">{n.content}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {n.tags.map((t) => <Chip key={t}>#{t}</Chip>)}
              </div>
              <p className="mt-auto pt-3 text-[11px] text-ink-400">{timeAgo(n.updatedAt)}</p>
            </Card>
          ))}
        </div>
      )}

      <NoteModal
        note={editing}
        open={creating || (editing != null && editing.id !== "new")}
        onClose={() => { setCreating(false); setEditing(null); }}
        onSave={(title, content, tags, kind, pinned) => {
          if (editing && editing.id !== "new") {
            actions.updateNote(editing.id, { title, content, tags, kind, pinned });
          } else {
            actions.addNote({ title, content, tags, kind, pinned });
          }
          setCreating(false);
          setEditing(null);
        }}
      />
    </div>
  );
}

function NoteModal({
  note,
  open,
  onClose,
  onSave
}: {
  note: Note | null;
  open: boolean;
  onClose: () => void;
  onSave: (title: string, content: string, tags: string[], kind: Note["kind"], pinned: boolean) => void;
}) {
  const key = note?.id ?? (open ? "new" : "closed");

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={note?.id === "new" || note == null ? "New note" : "Edit note"}
      wide
    >
      <NoteFormShell
        key={key}
        note={note}
        onSave={(t, c, tagsArr, k, p) => {
          onSave(t, c, tagsArr, k, p);
        }}
        onClose={onClose}
      />
    </Modal>
  );
}

function NoteFormShell({ note, onSave, onClose }: { note: Note | null; onSave: (title: string, content: string, tags: string[], kind: Note["kind"], pinned: boolean) => void; onClose: () => void }) {
  const [title, setTitle] = useState(note?.title ?? "");
  const [content, setContent] = useState(note?.content ?? "");
  const [tags, setTags] = useState(note?.tags.join(", ") ?? "");
  const [kind, setKind] = useState<Note["kind"]>(note?.kind ?? "general");
  const [pinned, setPinned] = useState(note?.pinned ?? false);

  return (
    <div className="flex flex-col gap-3">
      <input className="input !font-semibold" placeholder="Note title" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Note title" />
      <textarea className="input min-h-[220px] resize-y" placeholder="Write your insight… (markdown-style supported: `code`, **bold**)" value={content} onChange={(e) => setContent(e.target.value)} aria-label="Note content" />
      <div className="flex flex-wrap items-center gap-2">
        <input className="input !w-56" placeholder="Tags, comma separated" value={tags} onChange={(e) => setTags(e.target.value)} aria-label="Tags" />
        <select className="input !w-auto" value={kind} onChange={(e) => setKind(e.target.value as Note["kind"])} aria-label="Note kind">
          <option value="general">General</option>
          <option value="problem">Problem</option>
          <option value="lesson">Lesson</option>
          <option value="pattern">Pattern</option>
        </select>
        <button
          onClick={() => setPinned((p) => !p)}
          className={cn("flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors", pinned ? "bg-warning-500/10 text-warning-500" : "bg-ink-100 text-ink-400 dark:bg-ink-800")}
        >
          <Pin size={14} fill={pinned ? "currentColor" : "none"} /> {pinned ? "Pinned" : "Pin"}
        </button>
      </div>
      <div className="mt-1 flex justify-end gap-2">
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
        <Button
          onClick={() =>
            onSave(
              title,
              content,
              tags.split(",").map((t) => t.trim()).filter(Boolean),
              kind,
              pinned
            )
          }
        >
          Save note
        </Button>
      </div>
    </div>
  );
}
