"use client";

import type { Frame } from "@/lib/visualizer";
import { cn } from "@/lib/utils";

export function ArrayView({ frame, height = 200 }: { frame: Frame; height?: number }) {
  const arr = frame.array!;
  const max = Math.max(...arr.values, 1);
  const min = Math.min(...arr.values, 0);
  const span = max - min || 1;
  const [winStart, winEnd] = arr.window ?? [-1, -1];
  return (
    <div className="flex items-end justify-center gap-1.5" style={{ height }}>
      {arr.values.map((v, i) => {
        const highlighted = arr.highlight?.includes(i);
        const inWindow = i >= winStart && i <= winEnd;
        const pointer = arr.pointers?.find((p) => p.index === i);
        return (
          <div key={i} className="flex w-full max-w-[64px] flex-col items-center">
            <span className="mb-1 font-mono text-[11px] font-bold text-ink-600 dark:text-ink-300">{v}</span>
            <div
              className={cn(
                "w-full rounded-t-md border border-b-0 transition-all duration-300",
                highlighted ? "border-success-400 bg-success-500/70" : inWindow ? "border-violet-400 bg-violet-500/50" : "border-ink-300 dark:border-ink-600 bg-accent-500/20"
              )}
              style={{ height: Math.max(12, ((v - min) / span) * (height - 60)) }}
            />
            {pointer ? (
              <span className="mt-1 rounded-md px-1.5 py-0.5 font-mono text-[11px] font-bold text-white" style={{ background: pointer.color }}>
                {pointer.label}
              </span>
            ) : (
              <span className="mt-1 h-5" />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function StackView({ frame }: { frame: Frame }) {
  const s = frame.stack!;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex min-h-[180px] flex-col justify-end gap-1 rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40 p-3">
        {s.values.length === 0 && <p className="pb-8 text-center text-[12px] text-ink-400">(empty stack)</p>}
        {s.values.map((v, i) => (
          <div
            key={i}
            className={cn(
              "flex h-11 w-24 items-center justify-center rounded-lg border-2 font-mono text-[14px] font-bold transition-all",
              s.highlight === i ? "border-success-400 bg-success-500/15 text-success-600 dark:text-success-300" : "border-accent-500/40 bg-accent-500/10 text-ink-700 dark:text-ink-200"
            )}
          >
            {v}
          </div>
        ))}
        {s.operation && <div className="mt-2 text-center font-mono text-[12px] text-accent-500">{s.operation}</div>}
      </div>
      <p className="text-[12px] font-semibold text-ink-400">↑ top of stack</p>
    </div>
  );
}

export function QueueView({ frame }: { frame: Frame }) {
  const q = frame.queue!;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex min-h-[120px] flex-col gap-1 rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50/60 dark:bg-ink-800/40 p-4">
        <div className="flex items-end justify-center gap-1.5">
          {q.values.length === 0 && <p className="py-6 text-[12px] text-ink-400">(empty queue)</p>}
          {q.values.map((v, i) => (
            <div
              key={i}
              className={cn(
                "flex h-11 min-w-[52px] items-center justify-center rounded-lg border-2 px-2 font-mono text-[14px] font-bold transition-all",
                q.front === i ? "border-success-400 bg-success-500/15 text-success-600 dark:text-success-300" : "border-accent-500/40 bg-accent-500/10 text-ink-700 dark:text-ink-200"
              )}
            >
              {v}
            </div>
          ))}
        </div>
        {q.operation && <div className="mt-2 text-center font-mono text-[12px] text-accent-500">{q.operation}</div>}
      </div>
      <div className="flex w-64 justify-between text-[11px] font-semibold text-ink-400">
        <span>← front (oldest)</span>
        <span>back (newest) →</span>
      </div>
    </div>
  );
}

export function TreeView({ frame, height = 260 }: { frame: Frame; height?: number }) {
  const t = frame.tree!;
  const width = 560;
  const nodes: { i: number; val: number; x: number; y: number }[] = [];
  const edges: { x1: number; y1: number; x2: number; y2: number }[] = [];
  const depthOf = (i: number) => Math.floor(Math.log2(i + 1));
  const maxDepth = t.values.length ? depthOf(t.values.length - 1) : 0;
  for (let i = 0; i < t.values.length; i++) {
    if (t.values[i] === null) continue;
    const d = depthOf(i);
    const levelCount = 2 ** d;
    const posInLevel = i - (2 ** d - 1);
    const x = ((posInLevel + 0.5) / levelCount) * width;
    const y = 28 + (d / Math.max(1, maxDepth)) * (height - 70);
    nodes.push({ i, val: t.values[i]!, x, y });
    const parent = Math.floor((i - 1) / 2);
    if (parent >= 0 && t.values[parent] !== null) {
      const pd = depthOf(parent);
      const pp = parent - (2 ** pd - 1);
      const px = ((pp + 0.5) / 2 ** pd) * width;
      const py = 28 + (pd / Math.max(1, maxDepth)) * (height - 70);
      edges.push({ x1: px, y1: py, x2: x, y2: y });
    }
  }
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }} role="img" aria-label="Binary tree">
      {edges.map((e, i) => (
        <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="rgb(var(--border))" strokeWidth={1.5} />
      ))}
      {nodes.map((n) => {
        const hl = t.highlight?.includes(n.i);
        const visited = t.visited?.includes(n.i);
        return (
          <g key={n.i}>
            <circle
              cx={n.x}
              cy={n.y}
              r={17}
              className={cn("transition-all duration-300", hl ? "fill-success-500" : visited ? "fill-accent-500" : "fill-ink-700")}
              stroke={hl ? "#22c55e" : visited ? "#4d6bf3" : "rgb(var(--border))"}
              strokeWidth={2}
            />
            <text x={n.x} y={n.y + 4.5} textAnchor="middle" className="fill-white text-[11px] font-bold">
              {n.val}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function GraphView({ frame, height = 280 }: { frame: Frame; height?: number }) {
  const g = frame.graph!;
  const width = 560;
  const cx = width / 2;
  const cy = height / 2;
  const R = Math.min(width, height) / 2 - 40;
  const pos = Array.from({ length: g.nodes }, (_, i) => {
    const angle = (i / g.nodes) * Math.PI * 2 - Math.PI / 2;
    return { x: cx + R * Math.cos(angle), y: cy + R * Math.sin(angle) };
  });
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }} role="img" aria-label="Graph">
      {g.edges.map(([u, v], i) => (
        <line key={i} x1={pos[u].x} y1={pos[u].y} x2={pos[v].x} y2={pos[v].y} stroke="rgb(var(--border))" strokeWidth={1.5} />
      ))}
      {pos.map((p, i) => {
        const visited = g.visited?.includes(i);
        const inFrontier = g.frontier?.includes(i);
        const current = g.current === i;
        return (
          <g key={i}>
            <circle
              cx={p.x}
              cy={p.y}
              r={22}
              className={cn("transition-all duration-300", current ? "fill-success-500" : visited ? "fill-accent-500" : inFrontier ? "fill-violet-500" : "fill-ink-700")}
              stroke="rgb(var(--border))"
              strokeWidth={2}
            />
            <text x={p.x} y={p.y + 4.5} textAnchor="middle" className="fill-white text-[12px] font-bold">
              {i}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function FrameVisual({ frame, height }: { frame: Frame; height?: number }) {
  if (frame.array) return <ArrayView frame={frame} height={height} />;
  if (frame.stack) return <StackView frame={frame} />;
  if (frame.queue) return <QueueView frame={frame} />;
  if (frame.tree) return <TreeView frame={frame} height={height} />;
  if (frame.graph) return <GraphView frame={frame} height={height} />;
  return null;
}
