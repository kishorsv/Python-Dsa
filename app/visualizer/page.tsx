"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ALGO_META, generateFrames, type AlgoKind } from "@/lib/visualizer";
import { FrameVisual } from "@/components/visualizer/Views";
import { Button, Card, Chip, SectionLabel, Reveal } from "@/components/ui";
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VisualizerPage() {
  const search = useSearchParams();
  const initialAlgo = (search.get("algo") as AlgoKind | null) ?? "binary-search";
  const [algo, setAlgo] = useState<AlgoKind>(initialAlgo);
  const [inputText, setInputText] = useState("");
  const [frames, setFrames] = useState<ReturnType<typeof generateFrames>>([]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const parseInput = (kind: AlgoKind): unknown => {
    const meta = ALGO_META[kind];
    const raw = inputText.trim();
    if (!raw) return meta.defaultInput();
    try {
      const parsed = JSON.parse(raw);
      if (kind === "tree-traversal" && typeof parsed === "object" && parsed !== null && !("order" in parsed)) {
        return { values: parsed.values ?? parsed, order: "inorder" };
      }
      return parsed;
    } catch {
      return meta.defaultInput();
    }
  };

  const rebuild = (kind: AlgoKind, text: string) => {
    const parsed = (() => {
      const t = text.trim();
      if (!t) return ALGO_META[kind].defaultInput();
      try {
        const p = JSON.parse(t);
        if (kind === "tree-traversal" && typeof p === "object" && p !== null && !("order" in p)) return { values: p.values ?? p, order: "inorder" };
        return p;
      } catch {
        return ALGO_META[kind].defaultInput();
      }
    })();
    setFrames(generateFrames(kind, parsed));
    setIndex(0);
    setPlaying(false);
  };

  useEffect(() => {
    const meta = ALGO_META[algo];
    const def = meta.defaultInput();
    setInputText(JSON.stringify(def));
    rebuild(algo, JSON.stringify(def));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algo]);

  useEffect(() => {
    if (!playing) return;
    timer.current = setTimeout(() => {
      setIndex((i) => {
        if (i >= frames.length - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, Math.max(120, 900 / speed));
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, index, frames.length, speed]);

  const frame = frames[index];

  const setInput = (text: string) => {
    setInputText(text);
    rebuild(algo, text);
  };

  return (
    <div className="mx-auto max-w-5xl">
      <Reveal>
        <div className="mb-6">
          <SectionLabel>Visualizer studio</SectionLabel>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-3xl">Watch algorithms move</h1>
          <p className="mt-1 text-[14px] text-ink-500 dark:text-ink-300">Pick an algorithm, edit the input, then play it frame by frame until it clicks.</p>
        </div>
      </Reveal>

      <div className="grid gap-4 lg:grid-cols-4">
        {/* Algorithm list */}
        <Reveal>
          <Card className="p-3 lg:sticky lg:top-20">
            <div className="flex flex-wrap gap-1.5 lg:flex-col">
              {(Object.keys(ALGO_META) as AlgoKind[]).map((k) => (
                <button
                  key={k}
                  onClick={() => setAlgo(k)}
                  className={cn(
                    "flex items-center gap-2 rounded-xl px-3 py-2 text-left text-[13px] font-semibold transition-all",
                    algo === k ? "bg-accent-500/10 text-accent-600 dark:text-accent-300" : "text-ink-500 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800"
                  )}
                >
                  <span>{ALGO_META[k].emoji}</span> {ALGO_META[k].name}
                </button>
              ))}
            </div>
          </Card>
        </Reveal>

        {/* Stage */}
        <div className="flex flex-col gap-4 lg:col-span-3">
          <Reveal delay={60}>
            <Card className="overflow-hidden">
              <div className="flex items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-5 py-3">
                <span className="text-xl">{ALGO_META[algo].emoji}</span>
                <div>
                  <p className="font-bold text-ink-900 dark:text-white">{ALGO_META[algo].name}</p>
                  <p className="text-[12px] text-ink-400">{ALGO_META[algo].description}</p>
                </div>
              </div>
              <div className="flex min-h-[300px] items-center justify-center p-5">
                {frame && <FrameVisual frame={frame} height={260} />}
              </div>
              <div className="border-t border-ink-100 dark:border-ink-800 px-5 py-3">
                <p className="text-center text-[13.5px] font-medium text-ink-600 dark:text-ink-200">
                  <span className="mr-1.5 font-mono text-[11px] text-accent-500">{index}/{Math.max(frames.length - 1, 0)}</span>
                  {frame?.message}
                </p>
              </div>
            </Card>
          </Reveal>

          {/* Controls */}
          <Reveal delay={100}>
            <Card className="flex flex-wrap items-center justify-center gap-2 p-4">
              <Button size="sm" variant="secondary" onClick={() => setIndex(0)} aria-label="Reset">
                <SkipBack size={14} /> Reset
              </Button>
              <Button size="sm" variant="secondary" onClick={() => setIndex((i) => Math.max(0, i - 1))} disabled={index === 0} aria-label="Step back">
                <RotateCcw size={14} /> Step back
              </Button>
              <Button size="sm" onClick={() => setPlaying((p) => !p)}>
                {playing ? <Pause size={14} /> : <Play size={14} />} {playing ? "Pause" : "Play"}
              </Button>
              <Button size="sm" variant="secondary" onClick={() => setIndex((i) => Math.min(frames.length - 1, i + 1))} disabled={index >= frames.length - 1} aria-label="Step forward">
                <SkipForward size={14} /> Step
              </Button>
              <div className="ml-2 flex items-center gap-1.5">
                <span className="text-[12px] font-semibold text-ink-400">Speed</span>
                {[0.5, 1, 2, 4].map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpeed(s)}
                    className={cn("rounded-lg px-2 py-1 font-mono text-[12px] font-bold transition-colors", speed === s ? "bg-accent-500/15 text-accent-600 dark:text-accent-300" : "text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800")}
                  >
                    {s}×
                  </button>
                ))}
              </div>
            </Card>
          </Reveal>

          {/* Input editor */}
          <Reveal delay={140}>
            <Card className="p-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[12px] font-bold uppercase tracking-wider text-ink-400">Input (JSON)</p>
                <Chip tone="accent">Edit then watch</Chip>
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInput(e.target.value)}
                spellCheck={false}
                rows={3}
                className="input !font-mono !text-[12.5px]"
                aria-label="Algorithm input"
              />
              <div className="mt-2 flex flex-wrap gap-2">
                <Button size="sm" variant="secondary" onClick={() => setInput(JSON.stringify(ALGO_META[algo].defaultInput()))}>
                  Reset input
                </Button>
                {algo === "tree-traversal" && (
                  <>
                    {["inorder", "preorder", "postorder"].map((o) => (
                      <button
                        key={o}
                        onClick={() => setInput(JSON.stringify({ ...JSON.parse(inputText || "{}"), order: o }))}
                        className="rounded-lg bg-violet-500/10 px-2.5 py-1 text-[12px] font-semibold capitalize text-violet-500"
                      >
                        {o}
                      </button>
                    ))}
                  </>
                )}
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
