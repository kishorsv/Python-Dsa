"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/lib/store";
import { askMentor } from "@/lib/ai";
import type { TutorMessage, TutorMode } from "@/data/types";
import { Button, Chip, SectionLabel } from "@/components/ui";
import { Bot, Eraser, Send, Sparkles, User } from "lucide-react";
import { cn } from "@/lib/utils";

const MODES: { id: TutorMode; label: string; emoji: string }[] = [
  { id: "explain", label: "Explain", emoji: "📖" },
  { id: "simplify", label: "Simplify", emoji: "🧒" },
  { id: "hint", label: "Hint", emoji: "💡" },
  { id: "debug", label: "Debug", emoji: "🐛" },
  { id: "complexity", label: "Big-O", emoji: "📈" },
  { id: "compare", label: "Compare", emoji: "⚖️" },
  { id: "visualize", label: "Visualize", emoji: "🪄" },
  { id: "socratic", label: "Socratic", emoji: "🎓" },
  { id: "interview", label: "Interview", emoji: "🎤" }
];

const QUICK_PROMPTS = [
  "Explain binary search",
  "Explain hash maps like I'm a beginner",
  "What's the big-O of two nested loops?",
  "Compare BFS vs DFS",
  "Visualize sliding window",
  "Go socratic on two-sum"
];

export default function MentorPage() {
  const search = useSearchParams();
  const topic = search.get("topic");
  const { actions } = useApp();
  const [mode, setMode] = useState<TutorMode>("explain");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [streaming, setStreaming] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    if (topic) {
      const slug = topic;
      const msg = `Explain this lesson in depth: ${slug}`;
      send(msg, "explain", true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streaming]);

  const typewriter = async (text: string) => {
    setStreaming("");
    // Stream in chunks for a typing effect.
    const chunk = Math.max(6, Math.floor(text.length / 40));
    for (let i = 0; i < text.length; i += chunk) {
      setStreaming(text.slice(0, i + chunk));
      await new Promise((r) => setTimeout(r, 12));
    }
    return text;
  };

  const send = async (raw: string, forcedMode?: TutorMode, silent = false) => {
    const content = raw.trim();
    if (!content || busy) return;
    if (!silent) {
      setMessages((m) => [...m, { id: `u${idRef.current++}`, role: "user", content, mode: forcedMode ?? mode, time: Date.now() }]);
    }
    setInput("");
    setBusy(true);
    actions.logAiConversation();
    const ai = await askMentor({ mode: forcedMode ?? mode, message: content });
    const full = await typewriter(ai.text);
    setMessages((m) => [...m, { id: `a${idRef.current++}`, role: "assistant", content: full, mode: forcedMode ?? mode, time: Date.now(), sources: ai.sources }]);
    setStreaming("");
    setBusy(false);
  };

  const quick = useMemo(() => QUICK_PROMPTS, []);
  const starter = messages.length === 0;

  return (
    <div className="mx-auto flex h-[calc(100vh-56px)] max-w-4xl flex-col">
      <div className="flex items-center gap-3 border-b border-ink-100 dark:border-ink-800 px-4 py-3">
        <div className="relative">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-accent-600 text-white shadow-glow-violet">
            <Bot size={20} />
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-success-500 dark:border-ink-850" />
        </div>
        <div>
          <p className="flex items-center gap-1.5 font-bold text-ink-900 dark:text-white">DSA Mentor <Sparkles size={13} className="text-violet-500" /></p>
          <p className="text-[12px] text-ink-400">A teacher, not an answer bot — I guide, hint and coach.</p>
        </div>
      </div>

      {/* Mode selector */}
      <div className="flex gap-1.5 overflow-x-auto border-b border-ink-100 dark:border-ink-800 px-4 py-2.5">
        {MODES.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-all",
              mode === m.id ? "bg-accent-500/12 text-accent-600 dark:text-accent-300 shadow-sm" : "text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
            )}
          >
            <span>{m.emoji}</span> {m.label}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-5">
        {starter && (
          <div className="mx-auto max-w-lg py-10 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-accent-600 text-white shadow-glow-violet">
              <Bot size={26} />
            </div>
            <h2 className="mt-4 text-lg font-bold text-ink-900 dark:text-white">What shall we work on?</h2>
            <p className="mt-1 text-[13.5px] text-ink-400">Explain a concept, hint a problem, review code, or quiz me. Pick a mode above or start typing.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {quick.map((q) => (
                <button key={q} onClick={() => send(q)} className="chip !py-1.5 !px-3 text-[12.5px] hover:border-accent-500/50">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="flex flex-col gap-4">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex gap-3", m.role === "user" && "flex-row-reverse")}>
              <div
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg",
                  m.role === "user" ? "bg-accent-500/15 text-accent-500" : "bg-violet-500/15 text-violet-500"
                )}
              >
                {m.role === "user" ? <User size={15} /> : <Bot size={15} />}
              </div>
              <div className={cn("max-w-[80%] rounded-2xl border px-4 py-3", m.role === "user" ? "border-accent-500/30 bg-accent-500/8" : "border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40")}>
                <div className="prose-dsa !text-[13.5px] whitespace-pre-wrap">{m.content}</div>
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {m.sources.map((s) => (
                      <Link
                        key={s.slug + s.type}
                        href={s.type === "lesson" ? `/learn/${s.slug}` : s.type === "pattern" ? `/patterns/${s.slug}` : `/practice/${s.slug}`}
                        className="chip hover:border-accent-500/50"
                      >
                        {s.type === "lesson" ? "📖" : s.type === "pattern" ? "✨" : "🧩"} {s.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          {streaming && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-500">
                <Bot size={15} />
              </div>
              <div className="max-w-[80%] rounded-2xl border border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40 px-4 py-3">
                <div className="prose-dsa !text-[13.5px] whitespace-pre-wrap">
                  {streaming}
                  <span className="terminal-cursor ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-accent-500" />
                </div>
              </div>
            </div>
          )}
          {busy && !streaming && (
            <div className="flex gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/15 text-violet-500">
                <Bot size={15} />
              </div>
              <div className="flex items-center gap-1.5 rounded-2xl border border-ink-200 dark:border-ink-700 px-4 py-3">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1.5 w-1.5 animate-typing-dot rounded-full bg-accent-500" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <div className="border-t border-ink-100 dark:border-ink-800 px-4 py-3">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask in ${mode} mode…`}
            className="input flex-1"
            aria-label="Message DSA Mentor"
          />
          <Button type="submit" disabled={busy || !input.trim()} className="!px-3.5">
            <Send size={16} />
            <span className="sr-only">Send</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setMessages([]);
              setStreaming("");
            }}
            aria-label="Clear conversation"
          >
            <Eraser size={16} />
          </Button>
        </form>
        <p className="mt-1.5 text-center text-[11px] text-ink-400">
          Hints are progressive — I'll never dump a full solution unless you explicitly ask. AI answers can be imperfect; verify against the lessons.
        </p>
      </div>
    </div>
  );
}
