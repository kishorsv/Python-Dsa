"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/store";
import { useTheme } from "@/lib/theme";
import { levelFromXp, levelTitle } from "@/lib/gamification";
import { GREETING, cn } from "@/lib/utils";
import { CommandPalette } from "./CommandPalette";
import { Button, Chip, Kbd, ProgressBar } from "./ui";
import {
  LayoutDashboard, Map, BookOpen, Code2, Shapes, Bot, TerminalSquare, CalendarDays, StickyNote,
  Bookmark, AlertTriangle, LineChart, User, Building2, ScrollText, Mic, Search, Sun, Moon,
  Menu, X, Flame, Zap, GraduationCap, Sparkles
} from "lucide-react";

const NAV = [
  {
    label: "Learn",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/roadmap", label: "Roadmap", icon: Map },
      { href: "/learn", label: "Learn", icon: BookOpen },
      { href: "/practice", label: "Practice", icon: Code2 },
      { href: "/visualizer", label: "Visualizer", icon: Shapes },
      { href: "/patterns", label: "Patterns", icon: Sparkles }
    ]
  },
  {
    label: "Tools",
    items: [
      { href: "/mentor", label: "AI Mentor", icon: Bot },
      { href: "/playground", label: "Playground", icon: TerminalSquare },
      { href: "/interview", label: "Mock Interview", icon: Mic },
      { href: "/challenge", label: "Daily Challenge", icon: CalendarDays }
    ]
  },
  {
    label: "Manage",
    items: [
      { href: "/revision", label: "Revision", icon: CalendarDays },
      { href: "/notes", label: "Notes", icon: StickyNote },
      { href: "/bookmarks", label: "Bookmarks", icon: Bookmark },
      { href: "/mistakes", label: "Mistakes", icon: AlertTriangle },
      { href: "/progress", label: "Progress", icon: LineChart },
      { href: "/profile", label: "Profile", icon: User }
    ]
  },
  {
    label: "Resources",
    items: [
      { href: "/companies", label: "Company Prep", icon: Building2 },
      { href: "/cheat-sheets", label: "Cheat Sheets", icon: ScrollText }
    ]
  }
];

const MOBILE_NAV = [
  { href: "/dashboard", label: "Home", icon: LayoutDashboard },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/practice", label: "Practice", icon: Code2 },
  { href: "/visualizer", label: "Visualizer", icon: Shapes },
  { href: "/mentor", label: "AI", icon: Bot },
  { href: "/progress", label: "Progress", icon: LineChart }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { session, progress, summary, actions } = useApp();
  const { theme, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [showAssessment, setShowAssessment] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    if (session && !session.assessmentDone && pathname !== "/") setShowAssessment(true);
  }, [pathname, session]);

  const level = levelFromXp(summary.xp);

  // The landing page is a standalone cinematic experience with its own
  // glass navigation — render it without the app chrome.
  if (pathname === "/") return <>{children}</>;

  if (!session) {
    if (pathname !== "/") {
      return (
        <div className="min-h-screen">
          <TopBarSimple onOpenPalette={() => setPaletteOpen(true)} />
          <AuthScreen />
        </div>
      );
    }
    return (
      <div className="min-h-screen">
        <TopBarSimple onOpenPalette={() => setPaletteOpen(true)} />
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6">{children}</div>
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-ink-100 dark:border-ink-800 bg-white/80 dark:bg-ink-900/60 backdrop-blur-xl lg:flex">
        <Link href="/dashboard" className="flex items-center gap-2.5 px-5 py-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-violet-600 text-white shadow-glow">
            <GraduationCap size={20} />
          </div>
          <div>
            <p className="text-[15px] font-bold tracking-tight text-ink-900 dark:text-white">DSA Mastery</p>
            <p className="text-[11px] font-medium text-ink-400">Python + Algorithms</p>
          </div>
        </Link>
        <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Main navigation">
          {NAV.map((group) => (
            <div key={group.label} className="mt-4">
              <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">{group.label}</p>
              {group.items.map((item) => {
                const active = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "group relative mb-0.5 flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-medium transition-colors",
                      active ? "bg-accent-500/10 text-accent-700 dark:text-accent-300" : "text-ink-600 hover:bg-ink-100 dark:text-ink-300 dark:hover:bg-ink-800"
                    )}
                  >
                    <item.icon size={17} className={active ? "text-accent-500" : "text-ink-400 group-hover:text-ink-600 dark:group-hover:text-ink-200"} />
                    {item.label}
                    {active && <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-accent-500" />}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="border-t border-ink-100 dark:border-ink-800 p-4">
          <Link href="/profile" className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-ink-100 dark:hover:bg-ink-800">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-violet-600 text-sm font-bold text-white">
              {session.name.slice(0, 1).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-semibold text-ink-900 dark:text-white">{session.name}</p>
              <p className="text-[11px] text-ink-400">Level {level.level} · {levelTitle(level.level)}</p>
            </div>
            <Zap size={15} className="text-warning-500" />
            <span className="text-[12px] font-bold text-ink-700 dark:text-ink-200">{summary.xp.toLocaleString()}</span>
          </Link>
          <div className="mt-2 px-2">
            <div className="mb-1 flex justify-between text-[11px] text-ink-400">
              <span>Level {level.level}</span>
              <span>{level.into}/{level.needed} XP</span>
            </div>
            <ProgressBar value={(level.into / level.needed) * 100} />
          </div>
        </div>
      </aside>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-ink-100 dark:border-ink-800 bg-white/70 dark:bg-ink-900/70 px-4 backdrop-blur-xl sm:px-6">
          <button className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <Link href="/dashboard" className="flex items-center gap-2 lg:hidden">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-violet-600 text-white">
              <GraduationCap size={15} />
            </div>
          </Link>
          <button
            onClick={() => setPaletteOpen(true)}
            className="ml-1 hidden flex-1 items-center gap-2 rounded-xl border border-ink-200 dark:border-ink-700 bg-ink-50 dark:bg-ink-800 px-3 py-1.5 text-[13px] text-ink-400 transition-colors hover:border-accent-500/40 sm:flex sm:max-w-md"
          >
            <Search size={14} />
            <span>Search anything…</span>
            <span className="ml-auto flex gap-1">
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </span>
          </button>
          <div className="ml-auto flex items-center gap-1.5">
            <Link href="/challenge" className="hidden items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-warning-600 dark:text-warning-400 hover:bg-warning-500/10 sm:flex" title="Daily challenge">
              <CalendarDays size={15} />
            </Link>
            <div className="hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-ink-600 dark:text-ink-300 sm:flex" title="Streak">
              <Flame size={15} className="text-warning-500" />
              {summary.streak}
            </div>
            <div className="hidden items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-ink-600 dark:text-ink-300 sm:flex" title="XP">
              <Zap size={15} className="text-accent-500" />
              {summary.xp.toLocaleString()}
            </div>
            <button onClick={toggle} className="rounded-lg p-2 text-ink-500 hover:bg-ink-100 dark:hover:bg-ink-800" aria-label="Toggle theme">
              {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <Link href="/profile" className="ml-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-violet-600 text-[13px] font-bold text-white">
              {session.name.slice(0, 1).toUpperCase()}
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
        <footer className="border-t border-ink-100 dark:border-ink-800 px-6 py-4 text-center text-[12px] text-ink-400">
          DSA Mastery — learn Python & algorithms the interactive way. {GREETING()}, {session.name.split(" ")[0]}.
        </footer>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 animate-fade-in overflow-y-auto border-r border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-850 p-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-bold text-ink-900 dark:text-white">DSA Mastery</p>
              <button onClick={() => setMenuOpen(false)} className="rounded-lg p-1.5 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800" aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            {NAV.map((group) => (
              <div key={group.label} className="mt-2">
                <p className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-ink-400">{group.label}</p>
                {group.items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link key={item.href} href={item.href} className={cn("mb-0.5 flex items-center gap-2.5 rounded-xl px-3 py-2 text-[13.5px] font-medium", active ? "bg-accent-500/10 text-accent-600 dark:text-accent-300" : "text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800")}>
                      <item.icon size={17} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            ))}
            <Button variant="secondary" className="mt-4 w-full" onClick={actions.signOut}>
              Sign out
            </Button>
          </div>
        </div>
      )}

      {/* Mobile bottom nav */}
      <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t border-ink-200 dark:border-ink-800 bg-white/85 dark:bg-ink-900/85 backdrop-blur-xl lg:hidden" aria-label="Mobile navigation">
        {MOBILE_NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link key={item.href} href={item.href} className={cn("flex flex-1 flex-col items-center gap-0.5 py-2 text-[10px] font-semibold", active ? "text-accent-500" : "text-ink-400")}>
              <item.icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      {showAssessment && <AssessmentModal onClose={() => setShowAssessment(false)} />}
    </div>
  );
}

// ---------------- Auth screen ----------------

function AuthScreen() {
  const { actions } = useApp();
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const submit = () => {
    setError("");
    if (mode === "signup" && name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    actions.signIn({
      name: name.trim() || email.split("@")[0],
      email: email.trim().toLowerCase(),
      provider: "local",
      joinedAt: Date.now(),
      assessmentDone: false
    });
    router.push("/dashboard");
  };

  const google = () => {
    actions.signIn({
      name: "Kishor",
      email: "kishor@dsamastery.local",
      provider: "google",
      joinedAt: Date.now(),
      assessmentDone: false
    });
    router.push("/dashboard");
  };

  return (
    <div className="relative flex min-h-[calc(100vh-56px)] items-center justify-center overflow-hidden px-4 py-12">
      <div className="bg-grid absolute inset-0 opacity-60" aria-hidden />
      <div className="bg-radial-glow absolute inset-0" aria-hidden />
      <div className="relative w-full max-w-md animate-scale-in">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-violet-600 text-white shadow-glow-violet">
            <GraduationCap size={28} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-ink-900 dark:text-white">
            {mode === "signup" ? "Start your DSA journey" : "Welcome back"}
          </h1>
          <p className="mt-1.5 text-sm text-ink-400">Python → Patterns → Problems → Interviews. All in one place.</p>
        </div>

        <div className="card p-6">
          <div className="mb-5 grid grid-cols-2 gap-1 rounded-xl bg-ink-100 dark:bg-ink-800 p-1">
            {(["signup", "signin"] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={cn(
                  "rounded-lg py-1.5 text-[13px] font-semibold transition-all",
                  mode === m ? "bg-white dark:bg-ink-700 text-ink-900 dark:text-white shadow-sm" : "text-ink-400"
                )}
              >
                {m === "signup" ? "Create account" : "Sign in"}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit();
            }}
            className="flex flex-col gap-3"
          >
            {mode === "signup" && (
              <input className="input" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} aria-label="Name" autoComplete="name" />
            )}
            <input className="input" type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" autoComplete="email" />
            <input className="input" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} aria-label="Password" autoComplete={mode === "signup" ? "new-password" : "current-password"} />
            {error && <p className="text-[13px] font-medium text-error-500">{error}</p>}
            <Button type="submit" size="lg" className="mt-1">
              {mode === "signup" ? "Create my account" : "Sign in"}
            </Button>
          </form>
          <div className="my-4 flex items-center gap-3">
            <div className="divider flex-1" />
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">or</span>
            <div className="divider flex-1" />
          </div>
          <Button variant="secondary" className="w-full" onClick={google}>
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.1c-.22-.66-.35-1.36-.35-2.1s.13-1.44.35-2.1V7.06H2.18A11 11 0 0 0 1 12c0 1.77.43 3.45 1.18 4.94l3.66-2.84z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            Continue with Google
          </Button>
          <p className="mt-4 text-center text-[12px] leading-relaxed text-ink-400">
            Demo mode: accounts are stored locally in your browser. No personal data leaves your device.
          </p>
        </div>
      </div>
    </div>
  );
}

function TopBarSimple({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-ink-100 dark:border-ink-800 bg-white/70 dark:bg-ink-900/70 px-4 backdrop-blur-xl sm:px-6">
      <Link href="/" className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-violet-600 text-white">
          <GraduationCap size={17} />
        </div>
        <span className="font-bold tracking-tight text-ink-900 dark:text-white">DSA Mastery</span>
      </Link>
      <button onClick={onOpenPalette} className="ml-auto flex items-center gap-2 rounded-xl border border-ink-200 dark:border-ink-700 px-3 py-1.5 text-[13px] text-ink-400">
        <Search size={14} /> Search
      </button>
    </header>
  );
}

// ---------------- Skill assessment ----------------

const ASSESSMENT_STEPS = [
  {
    key: "python",
    title: "How comfortable are you with Python?",
    options: [
      { value: "beginner", label: "Beginner", desc: "I know basic syntax and simple scripts" },
      { value: "intermediate", label: "Intermediate", desc: "I write functions, classes and use collections" },
      { value: "advanced", label: "Advanced", desc: "I'm fluent — comprehensions, decorators, stdlib" }
    ]
  },
  {
    key: "dsa",
    title: "How experienced are you with DSA?",
    options: [
      { value: "beginner", label: "Beginner", desc: "Arrays and loops are my comfort zone" },
      { value: "intermediate", label: "Intermediate", desc: "I know trees, graphs and basic DP" },
      { value: "advanced", label: "Advanced", desc: "I solve mediums and some hards comfortably" }
    ]
  },
  {
    key: "timeline",
    title: "When are you targeting interviews?",
    options: [
      { value: "3 months", label: "0–3 months", desc: "Intense prep, revision-heavy" },
      { value: "6 months", label: "3–6 months", desc: "Steady structured pace" },
      { value: "12 months", label: "6–12 months", desc: "Deep foundations first" },
      { value: "exploring", label: "Just exploring", desc: "No fixed deadline" }
    ]
  },
  {
    key: "preferredDifficulty",
    title: "What difficulty do you want to start with?",
    options: [
      { value: "easy", label: "Easy", desc: "Build confidence with fundamentals" },
      { value: "medium", label: "Medium", desc: "Challenge myself right away" }
    ]
  }
];

function AssessmentModal({ onClose }: { onClose: () => void }) {
  const { actions } = useApp();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [known, setKnown] = useState<string[]>([]);

  const current = ASSESSMENT_STEPS[step];
  const topics = ["Arrays", "Strings", "Hashing", "Trees", "Graphs", "Dynamic Programming", "Recursion", "Linked Lists"];

  const finish = () => {
    actions.completeAssessment({
      python: (answers.python as "beginner" | "intermediate" | "advanced") ?? "beginner",
      dsa: (answers.dsa as "beginner" | "intermediate" | "advanced") ?? "beginner",
      timeline: answers.timeline ?? "6 months",
      preferredDifficulty: (answers.preferredDifficulty as "easy" | "medium") ?? "easy",
      knownTopics: known
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Skill assessment">
      <div className="absolute inset-0 bg-ink-950/70 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg animate-scale-in overflow-hidden rounded-3xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-850 shadow-modal">
        <div className="border-b border-ink-100 dark:border-ink-800 px-6 py-5">
          <div className="mb-3 flex items-center justify-between">
            <p className="section-label">Personalize your path</p>
            <button onClick={onClose} className="rounded-lg p-1 text-ink-400 hover:bg-ink-100 dark:hover:bg-ink-800" aria-label="Skip assessment">
              Skip
            </button>
          </div>
          <div className="flex gap-1.5">
            {ASSESSMENT_STEPS.map((_, i) => (
              <div key={i} className={cn("h-1 flex-1 rounded-full transition-colors", i <= step ? "bg-accent-500" : "bg-ink-200 dark:bg-ink-700")} />
            ))}
          </div>
        </div>
        <div className="px-6 py-6">
          {step < ASSESSMENT_STEPS.length ? (
            <>
              <h3 className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">{current.title}</h3>
              <div className="mt-4 flex flex-col gap-2.5">
                {current.options.map((o) => (
                  <button
                    key={o.value}
                    onClick={() => {
                      setAnswers((a) => ({ ...a, [current.key]: o.value }));
                      setStep((s) => s + 1);
                    }}
                    className={cn(
                      "rounded-2xl border p-4 text-left transition-all",
                      answers[current.key] === o.value
                        ? "border-accent-500 bg-accent-500/5 shadow-glow"
                        : "border-ink-200 dark:border-ink-700 hover:border-accent-500/50 hover:bg-accent-500/5"
                    )}
                  >
                    <p className="font-semibold text-ink-900 dark:text-white">{o.label}</p>
                    <p className="mt-0.5 text-[13px] text-ink-400">{o.desc}</p>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <h3 className="text-lg font-bold tracking-tight text-ink-900 dark:text-white">Which topics do you already know?</h3>
              <p className="mt-1 text-[13px] text-ink-400">We'll skip ahead past what you've mastered.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {topics.map((t) => {
                  const on = known.includes(t);
                  return (
                    <button
                      key={t}
                      onClick={() => setKnown((k) => (on ? k.filter((x) => x !== t) : [...k, t]))}
                      className={cn("chip !text-[13px] !py-1.5 !px-3 transition-all", on && "border-accent-500 bg-accent-500/10 text-accent-600 dark:text-accent-300")}
                    >
                      {t} {on ? "✓" : "+"}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <Button variant="ghost" onClick={onClose}>Skip</Button>
                <Button onClick={finish}>Build my roadmap →</Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
