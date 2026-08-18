"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import dynamic from "next/dynamic";
import { runScript } from "@/lib/runner";
import { Button, Card, Chip, EmptyState, SectionLabel } from "@/components/ui";
import { FolderOpen, Play, RotateCcw, Save, TerminalSquare, Trash2 } from "lucide-react";
import { cn, timeAgo, uid } from "@/lib/utils";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), { ssr: false, loading: () => <div className="skeleton h-full w-full" /> });

interface SavedSnippet {
  id: string;
  name: string;
  code: string;
  savedAt: number;
}

const DEFAULT_CODE = `# Welcome to the DSA Mastery playground
# Write any Python — run it right here.

def is_prime(n):
    if n < 2:
        return False
    for d in range(2, int(n ** 0.5) + 1):
        if n % d == 0:
            return False
    return True

primes = [n for n in range(2, 30) if is_prime(n)]
print("Primes under 30:", primes)
print("Count:", len(primes))
`;

export default function PlaygroundPage() {
  const search = useSearchParams();
  const initial = search.get("code");
  const [code, setCode] = useState(initial ? initial : DEFAULT_CODE);
  const [output, setOutput] = useState<{ stdout: string; error?: string; timeMs: number } | null>(null);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState("");
  const [snippets, setSnippets] = useState<SavedSnippet[]>([]);
  const [snippetName, setSnippetName] = useState("untitled.py");
  const [showHistory, setShowHistory] = useState(false);
  const [tab, setTab] = useState<"output" | "history">("output");

  useEffect(() => {
    try {
      setSnippets(JSON.parse(localStorage.getItem("dsa.snippets") ?? "[]"));
    } catch {
      /* ignore */
    }
  }, []);

  const save = (silent = false) => {
    const list: SavedSnippet[] = [
      { id: uid(), name: snippetName, code, savedAt: Date.now() },
      ...snippets.filter((s) => s.name !== snippetName || s.code !== code)
    ].slice(0, 20);
    setSnippets(list);
    try {
      localStorage.setItem("dsa.snippets", JSON.stringify(list));
    } catch {
      /* ignore */
    }
    if (!silent) setShowHistory(true);
  };

  const run = async () => {
    setRunning(true);
    const res = await runScript(code, setStatus);
    setOutput(res);
    setRunning(false);
    setStatus("");
    setTab("output");
    save(true);
  };

  const load = (s: SavedSnippet) => {
    setCode(s.code);
    setSnippetName(s.name);
    setShowHistory(false);
  };

  return (
    <div className="mx-auto flex h-[calc(100vh-56px)] max-w-6xl flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-ink-100 dark:border-ink-800 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <SectionLabel className="flex items-center gap-1.5"><TerminalSquare size={13} /> Playground</SectionLabel>
          <input value={snippetName} onChange={(e) => setSnippetName(e.target.value)} className="input !w-44 !py-1.5 !font-mono !text-[12.5px]" aria-label="Snippet name" />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Button size="sm" variant="ghost" onClick={() => setShowHistory(true)}>
            <FolderOpen size={14} /> History
          </Button>
          <Button size="sm" variant="secondary" onClick={() => setCode(DEFAULT_CODE)}>
            <RotateCcw size={14} /> Reset
          </Button>
          <Button size="sm" variant="secondary" onClick={() => save()}>
            <Save size={14} /> Save
          </Button>
          <Button size="sm" onClick={run} disabled={running}>
            <Play size={14} /> {running ? "Running…" : "Run"}
          </Button>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-2">
        <div className="min-h-[300px] border-b border-ink-100 dark:border-ink-800 lg:border-b-0 lg:border-r">
          <MonacoEditor
            height="100%"
            language="python"
            theme="vs-dark"
            value={code}
            onChange={(v) => setCode(v ?? "")}
            options={{ fontSize: 13, minimap: { enabled: false }, scrollBeyondLastLine: false, padding: { top: 12 }, automaticLayout: true }}
          />
        </div>
        <div className="flex min-h-0 flex-col">
          <div className="flex items-center gap-1 border-b border-ink-100 dark:border-ink-800 px-3 py-1.5">
            <button onClick={() => setTab("output")} className={cn("rounded-lg px-3 py-1 text-[12.5px] font-semibold", tab === "output" ? "bg-accent-500/10 text-accent-600 dark:text-accent-300" : "text-ink-400")}>
              Output
            </button>
            <button onClick={() => setTab("history")} className={cn("rounded-lg px-3 py-1 text-[12.5px] font-semibold", tab === "history" ? "bg-accent-500/10 text-accent-600 dark:text-accent-300" : "text-ink-400")}>
              History ({snippets.length})
            </button>
            {status && <span className="ml-auto animate-pulse-soft text-[12px] text-ink-400">{status}</span>}
            {output && tab === "output" && <span className="ml-auto font-mono text-[11px] text-ink-400">{output.timeMs}ms</span>}
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            {tab === "output" &&
              (output ? (
                <pre className={cn("code-block min-h-full whitespace-pre-wrap p-4 text-[13px]", output.error && "!text-error-300")}>
                  {output.error ? output.error : output.stdout || "(no output)"}
                </pre>
              ) : (
                <EmptyState emoji="🖥️" title="Your output appears here" subtitle="Hit Run to execute your Python in the browser." />
              ))}
            {tab === "history" &&
              (snippets.length === 0 ? (
                <EmptyState emoji="📂" title="No saved snippets yet" subtitle="Save code to keep a history of your experiments." />
              ) : (
                <div className="flex flex-col gap-2">
                  {snippets.map((s) => (
                    <div key={s.id} className="card flex items-center gap-3 p-3">
                      <button onClick={() => load(s)} className="min-w-0 flex-1 text-left">
                        <p className="truncate font-mono text-[13px] font-semibold text-ink-900 dark:text-white">{s.name}</p>
                        <p className="truncate font-mono text-[11px] text-ink-400">{s.code.split("\n")[0]}</p>
                        <p className="text-[11px] text-ink-400">{timeAgo(s.savedAt)}</p>
                      </button>
                      <button
                        onClick={() => {
                          const list = snippets.filter((x) => x.id !== s.id);
                          setSnippets(list);
                          localStorage.setItem("dsa.snippets", JSON.stringify(list));
                        }}
                        className="rounded-lg p-2 text-ink-300 hover:text-error-500"
                        aria-label="Delete snippet"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
      <div className="border-t border-ink-100 dark:border-ink-800 px-4 py-2 text-center text-[11px] text-ink-400">
        Runs real Python via Pyodide (WebAssembly) — your code never leaves the browser.
      </div>
    </div>
  );
}
