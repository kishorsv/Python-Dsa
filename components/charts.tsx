"use client";

import { cn } from "@/lib/utils";

export function Sparkline({ data, className, stroke = "rgb(var(--accent))", fill = true, height = 40 }: { data: number[]; className?: string; stroke?: string; fill?: boolean; height?: number }) {
  if (data.length < 2) {
    return (
      <div className={cn("flex items-end gap-[2px]", className)} style={{ height }}>
        {(data.length ? data : [0]).map((v, i) => (
          <div key={i} className="w-full rounded-sm bg-accent-500/30" style={{ height: `${Math.max(8, v)}%` }} />
        ))}
      </div>
    );
  }
  const w = 100;
  const max = Math.max(...data, 1);
  const min = Math.min(...data, 0);
  const pts = data.map((v, i) => `${(i / (data.length - 1)) * w},${height - ((v - min) / (max - min || 1)) * (height - 6) - 3}`);
  const area = `0,${height} ${pts.join(" ")} ${w},${height}`;
  return (
    <svg viewBox={`0 0 ${w} ${height}`} preserveAspectRatio="none" className={cn("w-full", className)} style={{ height }} aria-hidden>
      {fill && <polygon points={area} fill={stroke} opacity={0.12} />}
      <polyline points={pts.join(" ")} fill="none" stroke={stroke} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Bars({ data, className, height = 120, color }: { data: { label: string; value: number; color?: string }[]; className?: string; height?: number; color?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className={cn("flex items-end gap-2", className)} style={{ height }} aria-hidden>
      {data.map((d, i) => (
        <div key={i} className="group flex h-full flex-1 flex-col items-center justify-end gap-1.5">
          <span className="text-[10px] font-semibold text-ink-400 opacity-0 transition-opacity group-hover:opacity-100">{d.value}</span>
          <div
            className="w-full rounded-t-md transition-all duration-500 ease-spring"
            style={{ height: `${Math.max(4, (d.value / max) * 78)}%`, background: d.color ?? color ?? "linear-gradient(180deg, rgb(var(--accent)), rgb(var(--violet)))" }}
          />
          <span className="text-[10px] font-medium text-ink-400">{d.label}</span>
        </div>
      ))}
    </div>
  );
}

export function Donut({ segments, size = 140, thickness = 18, center }: { segments: { value: number; color: string }[]; size?: number; thickness?: number; center?: React.ReactNode }) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const r = (size - thickness) / 2;
  const c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={thickness} className="stroke-ink-100 dark:stroke-ink-800" />
        {segments
          .filter((s) => s.value > 0)
          .map((s, i) => {
            const len = (s.value / total) * c;
            const el = (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={r}
                fill="none"
                stroke={s.color}
                strokeWidth={thickness}
                strokeDasharray={`${len} ${c - len}`}
                strokeDashoffset={-offset}
              />
            );
            offset += len;
            return el;
          })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{center}</div>
    </div>
  );
}

export function Heatmap({ weeks, today }: { weeks: (number | null)[][]; today: string }) {
  const max = Math.max(...weeks.flat().map((v) => v ?? 0), 1);
  return (
    <div className="flex gap-[3px]" role="img" aria-label="Learning activity calendar">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-[3px]">
          {week.map((v, di) => (
            <div
              key={di}
              title={v ? `${v} XP` : "No activity"}
              className={cn("h-[10px] w-[10px] rounded-[3px] transition-colors", v == null ? "bg-transparent" : v === 0 ? "bg-ink-100 dark:bg-ink-800" : "bg-accent-500")}
              style={v ? { opacity: 0.35 + (v / max) * 0.65 } : undefined}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
