"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Difficulty } from "@/data/types";
import { Check, Copy, X } from "lucide-react";

// ---------------- Button ----------------

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "success" | "danger";
  size?: "sm" | "md" | "lg";
};

export function Button({ variant = "primary", size = "md", className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "btn",
        variant === "primary" && "btn-primary",
        variant === "secondary" && "btn-secondary",
        variant === "ghost" && "btn-ghost",
        variant === "success" && "btn-success",
        variant === "danger" && "btn-danger",
        size === "sm" && "btn-sm",
        size === "lg" && "btn-lg",
        className
      )}
      {...props}
    />
  );
}

// ---------------- Card ----------------

export function Card({ className, hover, children, ...rest }: React.HTMLAttributes<HTMLDivElement> & { hover?: boolean }) {
  return (
    <div className={cn("card", hover && "card-hover", className)} {...rest}>
      {children}
    </div>
  );
}

export function CardHeader({ title, subtitle, right, className }: { title: React.ReactNode; subtitle?: React.ReactNode; right?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-start justify-between gap-3 px-5 pt-5 pb-3", className)}>
      <div>
        <h3 className="text-[15px] font-650 font-semibold text-ink-900 dark:text-white tracking-tight">{title}</h3>
        {subtitle && <p className="mt-0.5 text-[13px] text-ink-500 dark:text-ink-300">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

// ---------------- Chip ----------------

export function Chip({ className, children, tone = "neutral", onClick }: { className?: string; children: React.ReactNode; tone?: "neutral" | "accent" | "success" | "warning" | "error" | "violet"; onClick?: () => void }) {
  const tones = {
    neutral: "bg-ink-100 text-ink-600 dark:bg-ink-800 dark:text-ink-300 border-ink-200 dark:border-ink-700",
    accent: "bg-accent-50 text-accent-700 dark:bg-accent-500/10 dark:text-accent-300 border-accent-200 dark:border-accent-500/25",
    success: "bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-300 border-success-200 dark:border-success-500/25",
    warning: "bg-warning-50 text-warning-700 dark:bg-warning-500/10 dark:text-warning-300 border-warning-200 dark:border-warning-500/25",
    error: "bg-error-50 text-error-700 dark:bg-error-500/10 dark:text-error-300 border-error-200 dark:border-error-500/25",
    violet: "bg-violet-100 text-violet-700 dark:bg-violet-500/10 dark:text-violet-300 border-violet-200 dark:border-violet-500/25"
  } as const;
  const El = onClick ? "button" : "span";
  return (
    <El onClick={onClick} className={cn("chip", tones[tone], onClick && "hover:border-current transition-colors", className)}>
      {children}
    </El>
  );
}

export function DifficultyBadge({ difficulty }: { difficulty: Difficulty }) {
  const map = {
    easy: { label: "Easy", tone: "success" as const },
    medium: { label: "Medium", tone: "warning" as const },
    hard: { label: "Hard", tone: "error" as const }
  };
  const m = map[difficulty];
  return <Chip tone={m.tone}>{m.label}</Chip>;
}

// ---------------- Progress ----------------

export function ProgressBar({ value, className, tone = "accent" }: { value: number; className?: string; tone?: "accent" | "success" | "warning" | "violet" }) {
  const colors = {
    accent: "from-accent-500 to-violet-500",
    success: "from-success-500 to-success-400",
    warning: "from-warning-500 to-warning-400",
    violet: "from-violet-500 to-accent-500"
  } as const;
  return (
    <div className={cn("h-1.5 w-full rounded-full bg-ink-100 dark:bg-ink-800 overflow-hidden", className)} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}>
      <div className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-spring", colors[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}

export function ProgressRing({ value, size = 64, stroke = 6, tone = "accent", label }: { value: number; size?: number; stroke?: number; tone?: "accent" | "success" | "violet" | "warning"; label?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const colors = { accent: "stroke-accent-500", success: "stroke-success-500", violet: "stroke-violet-500", warning: "stroke-warning-500" } as const;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }} role="img" aria-label={`${Math.round(value)}%`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} className="stroke-ink-100 dark:stroke-ink-800" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (Math.min(100, Math.max(0, value)) / 100) * c}
          className={cn(colors[tone], "transition-[stroke-dashoffset] duration-700 ease-spring")}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">{label ?? <span className="text-sm font-bold">{Math.round(value)}%</span>}</div>
    </div>
  );
}

export function StatCard({ label, value, icon, sub, tone = "accent" }: { label: string; value: React.ReactNode; icon?: React.ReactNode; sub?: React.ReactNode; tone?: "accent" | "success" | "violet" | "warning" }) {
  const iconTones = {
    accent: "bg-accent-500/10 text-accent-600 dark:text-accent-400",
    success: "bg-success-500/10 text-success-600 dark:text-success-400",
    violet: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
    warning: "bg-warning-500/10 text-warning-600 dark:text-warning-400"
  } as const;
  return (
    <Card className="p-4">
      <div className="flex items-center gap-3">
        {icon && <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", iconTones[tone])}>{icon}</div>}
        <div className="min-w-0">
          <p className="text-[12px] font-medium text-ink-500 dark:text-ink-300">{label}</p>
          <p className="truncate text-xl font-bold tracking-tight text-ink-900 dark:text-white">{value}</p>
          {sub && <p className="text-[12px] text-ink-400 dark:text-ink-400">{sub}</p>}
        </div>
      </div>
    </Card>
  );
}

// ---------------- Empty state ----------------

export function EmptyState({ emoji, title, subtitle, action }: { emoji: string; title: string; subtitle?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink-200 dark:border-ink-700 bg-ink-50/50 dark:bg-ink-900/40 px-6 py-14 text-center">
      <div className="text-4xl">{emoji}</div>
      <h3 className="mt-3 text-base font-semibold text-ink-900 dark:text-white">{title}</h3>
      {subtitle && <p className="mt-1 max-w-sm text-sm text-ink-500 dark:text-ink-300">{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ---------------- Code block ----------------

export function CodeBlock({ code, language = "python", className }: { code: string; language?: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className={cn("code-block relative group", className)}>
      <button
        onClick={copy}
        className="absolute right-2 top-2 rounded-md p-1.5 text-ink-400 opacity-0 transition-opacity hover:bg-white/10 hover:text-white group-hover:opacity-100"
        aria-label="Copy code"
      >
        {copied ? <Check size={14} /> : <Copy size={14} />}
      </button>
      {language && <div className="px-4 pt-2.5 pb-1 text-[11px] font-medium uppercase tracking-wider text-ink-500">{language}</div>}
      <pre className="px-4 pb-4 pt-1">
        <code>{code}</code>
      </pre>
    </div>
  );
}

// ---------------- Modal ----------------

export function Modal({ open, onClose, title, children, wide }: { open: boolean; onClose: () => void; title?: string; children: React.ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div className={cn("relative w-full animate-scale-in rounded-2xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-850 shadow-modal", wide ? "max-w-3xl" : "max-w-md")}>
        <div className="flex items-center justify-between border-b border-ink-100 dark:border-ink-800 px-5 py-4">
          <h3 className="font-semibold text-ink-900 dark:text-white">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="max-h-[80vh] overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

// ---------------- Tabs ----------------

export function Tabs({ tabs, active, onChange }: { tabs: { id: string; label: string }[]; active: string; onChange: (id: string) => void }) {
  return (
    <div className="flex gap-1 rounded-xl bg-ink-100 dark:bg-ink-800 p-1" role="tablist">
      {tabs.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={active === t.id}
          onClick={() => onChange(t.id)}
          className={cn(
            "flex-1 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-all",
            active === t.id
              ? "bg-white dark:bg-ink-700 text-ink-900 dark:text-white shadow-sm"
              : "text-ink-500 dark:text-ink-400 hover:text-ink-800 dark:hover:text-ink-200"
          )}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

// ---------------- Section label ----------------

export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn("section-label", className)}>{children}</p>;
}

// ---------------- Reveal on scroll ----------------

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <div className={cn("animate-fade-up", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

// ---------------- Kbd ----------------

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-md border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800 px-1.5 py-0.5 font-mono text-[11px] text-ink-500 dark:text-ink-300">
      {children}
    </kbd>
  );
}
