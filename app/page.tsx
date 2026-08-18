import Link from "next/link";
import { HeroCanvas } from "@/components/landing/HeroCanvas";
import { CinematicNav } from "@/components/landing/CinematicNav";
import { Button, Card, Chip, SectionLabel, Reveal } from "@/components/ui";
import { LESSONS } from "@/data/lessons";
import { PROBLEMS } from "@/data/problems";
import { PATTERNS } from "@/data/patterns";
import { ROADMAP } from "@/data/curriculum";
import { COMPANIES } from "@/data/companies";
import { CHEAT_SHEETS } from "@/data/cheatsheets";
import {
  ArrowRight, Bot, Brain, CheckCircle2, Code2, Github, GraduationCap,
  Play, Shapes, Star, TerminalSquare, Twitter, Youtube
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="overflow-x-clip">
      <HeroSection />
      <RoadmapPreview />
      <WhySection />
      <FeatureSections />
      <StatsSection />
      <CompanySection />
      <Testimonials />
      <FaqSection />
      <FinalCta />
      <LandingFooter />
    </div>
  );
}

// ---------------- Hero (cinematic, full viewport) ----------------

function HeroSection() {
  return (
    <section className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#050505] text-white">
      {/* Cinematic background — the visual identity itself, no overlay gradient. */}
      <div className="absolute inset-0" aria-hidden>
        <HeroCanvas className="h-full w-full opacity-75" />
        <div className="absolute -top-32 left-1/4 h-[480px] w-[720px] rounded-full bg-accent-500/10 blur-[150px]" />
        <div className="absolute -bottom-24 right-0 h-[420px] w-[520px] rounded-full bg-violet-600/10 blur-[130px]" />
        {/* short bottom fade to hand off to the page background */}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
      </div>

      <CinematicNav />

      {/* Bottom-anchored hero content */}
      <div className="relative mt-auto w-full px-5 pb-8 pt-28 sm:px-8 sm:pb-12 lg:px-12 lg:pb-16">
        <div className="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl animate-fade-up">
            <h1 className="text-balance text-3xl font-semibold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[3.5rem]">
              Master Python.
              <br />
              Think in{" "}
              <span className="bg-gradient-to-r from-[#93ABFF] to-[#C9B8FF] bg-clip-text text-transparent">Algorithms.</span>
              <br />
              Crack DSA Interviews.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/65 sm:text-base">
              Learn Python and Data Structures & Algorithms through interactive lessons, visualizations, AI guidance, coding practice and personalized interview preparation.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 font-medium text-white transition-all duration-200 hover:scale-[1.02] hover:opacity-90"
                style={{ background: "linear-gradient(to bottom, #2B2B2B, #101010)" }}
              >
                Start Learning
                <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/roadmap"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-white/90 backdrop-blur transition-all duration-200 hover:bg-white/10 hover:text-white"
              >
                Explore DSA Roadmap
              </Link>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] text-white/45">
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> No credit card</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> Runs in your browser</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 size={13} className="text-emerald-400" /> Beginner → Interview</span>
            </div>
          </div>

          {/* Two glass cards — statistics + AI mentor */}
          <div className="grid w-full max-w-xl gap-4 sm:grid-cols-2 lg:w-[540px]">
            <div className="animate-card-in rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-lg [animation-delay:120ms] sm:p-6">
              <p className="font-stats text-5xl text-white">310+</p>
              <p className="mt-2.5 text-[13px] leading-relaxed text-white/60">
                Curated DSA problems from fundamentals to advanced interview preparation.
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                {[["Python", 42], ["DSA", 27], ["Patterns", 86], ["Interview", 54]].map(([label, v]) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="w-[68px] text-[10.5px] font-medium uppercase tracking-wider text-white/50">{label}</span>
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#5B7CF9] to-[#9779FA]"
                        style={{ width: `${v}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative overflow-hidden animate-card-in rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-lg [animation-delay:260ms] sm:p-6">
              {/* glowing AI orb — subtle float */}
              <div className="absolute -right-6 -top-6 h-24 w-24 animate-float-orb" aria-hidden>
                <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(173,148,252,0.9),rgba(124,58,237,0.5)_55%,transparent_75%)]" />
              </div>
              <div className="relative flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/10 font-stats text-[11px] font-bold text-white">
                  AI
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-white">DSA Mentor</p>
                  <p className="text-[11px] text-white/45">Always on · teaches, never spoils</p>
                </div>
              </div>
              <p className="relative mt-4 text-[15px] font-medium leading-snug text-white">
                “Learn the reasoning, not just the answer.”
              </p>
              <p className="relative mt-2 text-[12.5px] leading-relaxed text-white/50">
                AI-guided hints, debugging, complexity analysis, visualization and interview practice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------- Roadmap preview ----------------

function RoadmapPreview() {
  const chain = ["PYTHON", "DSA PYTHON", "ARRAYS", "STRINGS", "HASHING", "LINKED LIST", "STACK", "RECURSION", "BINARY SEARCH", "SORTING", "TREES", "HEAP", "GRAPHS", "GREEDY", "DP", "ADVANCED", "COMPANY PREP", "INTERVIEW MODE"];
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <Reveal className="text-center">
        <SectionLabel>The journey</SectionLabel>
        <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          A roadmap that takes you from <span className="text-gradient">zero to interview-ready</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15px] text-ink-500 dark:text-ink-300">
          Every concept connects to examples, visualizations, practice, mistakes and revision — nothing is a dead end.
        </p>
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
          {chain.map((name, i) => (
            <div key={name} className="flex items-center">
              <div className="rounded-xl border border-ink-200 dark:border-ink-700 bg-white/70 dark:bg-ink-850 px-3 py-2 text-[12px] font-bold tracking-wide text-ink-700 dark:text-ink-200 shadow-sm">
                {name}
              </div>
              {i < chain.length - 1 && <ArrowRight size={14} className="mx-1 text-ink-300 dark:text-ink-600" />}
            </div>
          ))}
        </div>
      </Reveal>
      <Reveal delay={180}>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ROADMAP.slice(0, 4).map((phase) => (
            <Card key={phase.id} hover className="p-5">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{phase.emoji}</span>
                <p className="font-bold text-ink-900 dark:text-white">{phase.shortName}</p>
              </div>
              <p className="mt-2 line-clamp-2 text-[13px] text-ink-500 dark:text-ink-300">{phase.description}</p>
              <div className="mt-3 flex items-center gap-2 text-[11px] font-medium text-ink-400">
                <span className="rounded-md bg-success-500/10 px-1.5 py-0.5 text-success-600 dark:text-success-400">{phase.difficulty.easy} easy</span>
                <span className="rounded-md bg-warning-500/10 px-1.5 py-0.5 text-warning-600 dark:text-warning-400">{phase.difficulty.medium} med</span>
                <span className="rounded-md bg-error-500/10 px-1.5 py-0.5 text-error-600 dark:text-error-400">{phase.difficulty.hard} hard</span>
              </div>
            </Card>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

// ---------------- Why ----------------

function WhySection() {
  const points = [
    { emoji: "🎯", title: "What should I learn next?", desc: "The platform answers it for you — personalized by your progress, weak topics and revision schedule." },
    { emoji: "🧠", title: "Why did I fail?", desc: "Every wrong answer is captured in your Mistake Notebook with an AI explanation and related practice." },
    { emoji: "🔁", title: "When should I revise?", desc: "Spaced repetition (Day 1 → 3 → 7 → 14 → 30) schedules exactly when memory is about to fade." },
    { emoji: "📈", title: "Am I interview-ready?", desc: "A composite readiness score from concept mastery, accuracy, patterns, solve time and mock interviews." }
  ];
  return (
    <section className="border-y border-ink-100 dark:border-ink-800 bg-ink-50/60 dark:bg-ink-900/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <SectionLabel>Why DSA Mastery</SectionLabel>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
            Every interaction answers a real question
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}>
              <Card hover className="h-full p-6">
                <div className="text-3xl">{p.emoji}</div>
                <h3 className="mt-3 font-bold text-ink-900 dark:text-white">{p.title}</h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-500 dark:text-ink-300">{p.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- Feature sections ----------------

const FEATURES = [
  {
    emoji: "📖",
    eyebrow: "Learn",
    title: "Lessons that teach, not just tell",
    desc: "Every lesson follows the same 10-part structure: concept → why it exists → how it works → syntax → example → common mistakes → complexity → interactive visualization → practice → mini challenge.",
    bullets: ["Concept-first with real intuition", "Common-mistake warnings before you make them", "Every concept linked to practice problems"],
    cta: { href: "/learn", label: "Browse lessons" },
    icon: BookOpenIcon
  },
  {
    emoji: "🧩",
    eyebrow: "Practice",
    title: "A problem engine with real Python",
    desc: "310+ curated questions with test cases validated against reference solutions — run your code in the browser with Pyodide, get AI hints one at a time, and a code review after every attempt.",
    bullets: ["Easy · Medium · Hard + company-tagged", "Solution revealed only after you attempt", "Edge cases, complexity and interview feedback"],
    cta: { href: "/practice", label: "Open the problem bank" },
    icon: Code2
  },
  {
    emoji: "🪄",
    eyebrow: "Visualize",
    title: "Watch algorithms actually move",
    desc: "Binary search shrinks its window. Two pointers converge. BFS floods level by level. Play, pause, step and speed controls turn abstract pseudocode into something you can see.",
    bullets: ["Arrays, sorting, trees, graphs, heaps, DP", "Step-backward to review each move", "Controls: play · pause · step · reset · speed"],
    cta: { href: "/visualizer", label: "Open the visualizer" },
    icon: Shapes
  },
  {
    emoji: "🤖",
    eyebrow: "AI",
    title: "DSA Mentor — a teacher, not an answer bot",
    desc: "Explain, simplify, hint, debug, complexity, compare, visualize, Socratic and interview modes. It pushes you to discover answers instead of handing them over.",
    bullets: ["Progressive hints (hint 1 → 2 → 3)", "Code review with exact bug location", "Socratic mode coaches you to the answer"],
    cta: { href: "/mentor", label: "Meet DSA Mentor" },
    icon: Bot
  },
  {
    emoji: "💻",
    eyebrow: "Playground",
    title: "A full Python playground",
    desc: "A browser-based Python editor with input, output, error display, execution time and save history — for experimenting with any idea, anytime.",
    bullets: ["Real Python via Pyodide (WebAssembly)", "Save, rename and reopen your snippets", "No setup, no installs"],
    cta: { href: "/playground", label: "Open the playground" },
    icon: TerminalSquare
  },
  {
    emoji: "🎤",
    eyebrow: "Interview",
    title: "Mock interviews that feel real",
    desc: "AI interviewer, real timer, three rounds — 1 easy, 2 medium, 1 hard — scored across problem solving, algorithm selection, code quality, complexity, edge cases and communication.",
    bullets: ["Detailed final score and feedback", "Company-pattern and weakness modes", "Interview readiness tracking over time"],
    cta: { href: "/interview", label: "Start a mock interview" },
    icon: MicIcon
  }
];

function BookOpenIcon() {
  return <GraduationCap size={18} />;
}
function MicIcon() {
  return <Play size={18} />;
}

function FeatureSections() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <Reveal className="text-center">
        <SectionLabel>The experience</SectionLabel>
        <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Learn · See · Think · Code · Solve · Review · Remember · Interview
        </h2>
      </Reveal>
      <div className="mt-12 flex flex-col gap-16">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={i * 60}>
            <div className={`grid items-center gap-8 lg:grid-cols-2 ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{f.emoji}</span>
                  <SectionLabel>{f.eyebrow}</SectionLabel>
                </div>
                <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-[28px]">{f.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-500 dark:text-ink-300">{f.desc}</p>
                <ul className="mt-4 flex flex-col gap-2">
                  {f.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-[14px] text-ink-600 dark:text-ink-200">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-success-500" /> {b}
                    </li>
                  ))}
                </ul>
                <Link href={f.cta.href} className="mt-5 inline-block">
                  <Button variant="secondary">{f.cta.label} <ArrowRight size={15} /></Button>
                </Link>
              </div>
              <FeatureMockup feature={f} index={i} />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FeatureMockup({ feature, index }: { feature: (typeof FEATURES)[number]; index: number }) {
  return (
    <div className="relative">
      <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent-500/10 to-violet-500/10 blur-2xl" aria-hidden />
      <div className="relative overflow-hidden rounded-2xl border border-ink-200 dark:border-ink-700 bg-white dark:bg-ink-850 shadow-card">
        <div className="flex items-center gap-1.5 border-b border-ink-100 dark:border-ink-800 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-error-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-warning-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-success-400" />
          <span className="ml-2 text-[11px] font-medium text-ink-400">dsamastery.app/{feature.cta.href.slice(1)}</span>
        </div>
        <div className="p-5">
          {index % 3 === 0 && <LessonMock />}
          {index % 3 === 1 && <ProblemMock />}
          {index % 3 === 2 && <VisualizerMock />}
        </div>
      </div>
    </div>
  );
}

function LessonMock() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Chip tone="accent">Concept</Chip>
        <Chip>Why it exists</Chip>
        <Chip>Syntax</Chip>
        <Chip>Practice</Chip>
      </div>
      <div className="rounded-xl bg-ink-50 dark:bg-ink-800/60 p-4">
        <p className="text-[13px] font-bold text-ink-900 dark:text-white">Binary Search — halve the search space</p>
        <div className="mt-3 flex items-center gap-1.5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((v, i) => (
            <div key={i} className={`flex h-8 flex-1 items-center justify-center rounded-md text-[11px] font-bold ${i >= 2 && i <= 5 ? "bg-accent-500/80 text-white" : "bg-ink-100 dark:bg-ink-700 text-ink-400"}`}>
              {v}
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11px] text-ink-400">Searching for 5 · mid = 4 → drop right half…</p>
      </div>
      <div className="flex items-center gap-2 text-[11px] text-ink-400">
        <span className="rounded-md bg-success-500/10 px-2 py-1 font-semibold text-success-600 dark:text-success-400">✓ Challenge passed</span>
        <span>+40 XP</span>
        <span className="ml-auto">O(log n) time · O(1) space</span>
      </div>
    </div>
  );
}

function ProblemMock() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-[13px] font-bold text-ink-900 dark:text-white">Two Sum <span className="ml-1 font-medium text-warning-500">Medium</span></p>
        <span className="font-mono text-[11px] text-ink-400">04:32</span>
      </div>
      <div className="rounded-xl bg-ink-50 dark:bg-ink-800/60 p-3 font-mono text-[11px] leading-relaxed text-ink-600 dark:text-ink-300">
        <p className="text-ink-400"># nums = [2, 7, 11, 15], target = 9</p>
        <p>seen = <span className="text-accent-500">{"{}"}</span></p>
        <p>for i, x in enumerate(nums):</p>
        <p>&nbsp;&nbsp;if target - x in seen:</p>
        <p className="text-success-500">&nbsp;&nbsp;&nbsp;&nbsp;return [seen[target - x], i]</p>
        <p>&nbsp;&nbsp;seen[x] = i</p>
      </div>
      <div className="flex items-center justify-between text-[11px]">
        <Chip tone="success">✓ 5/5 tests passed</Chip>
        <span className="text-ink-400">Hash map · O(n)</span>
      </div>
    </div>
  );
}

function VisualizerMock() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2 text-[11px] font-semibold text-ink-500 dark:text-ink-300">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-500 text-white"><Play size={11} /></span>
        Sliding Window · k = 3
      </div>
      <div className="flex items-center gap-1.5">
        {[1, 12, -5, -6, 50, 3].map((v, i) => (
          <div key={i} className={`flex h-10 flex-1 flex-col items-center justify-center rounded-md text-[11px] font-bold ${i >= 1 && i <= 3 ? "bg-violet-500/70 text-white" : "bg-ink-100 dark:bg-ink-700 text-ink-400"}`}>
            {v}
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between text-[11px] text-ink-400">
        <span>window sum = 1 (12 + -5 + -6)</span>
        <span className="flex gap-2"><span className="text-ink-300">⏮ Step</span><span className="text-ink-300">Speed 1×</span><span className="text-ink-300">Reset</span></span>
      </div>
    </div>
  );
}

// ---------------- Stats ----------------

function StatsSection() {
  const stats = [
    { value: `${PROBLEMS.length}+`, label: "curated problems" },
    { value: `${LESSONS.length}`, label: "interactive lessons" },
    { value: `${PATTERNS.length}`, label: "DSA patterns" },
    { value: `${CHEAT_SHEETS.length}`, label: "cheat sheets" }
  ];
  return (
    <section className="border-y border-ink-100 dark:border-ink-800 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 70}>
              <p className="text-4xl font-extrabold tracking-tight text-gradient">{s.value}</p>
              <p className="mt-1 text-[13px] font-medium text-ink-500 dark:text-ink-300">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- Company prep ----------------

function CompanySection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <Reveal className="text-center">
        <SectionLabel>Company preparation</SectionLabel>
        <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">
          Prepare by pattern, not by rumor
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-[14px] text-ink-500 dark:text-ink-300">
          Focus areas are preparation patterns based on publicly reported interview tendencies — not a guarantee of actual interview questions.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {COMPANIES.map((c, i) => (
          <Reveal key={c.slug} delay={i * 60}>
            <Link href={`/companies/${c.slug}`} className="block h-full">
              <Card hover className="h-full p-5">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{c.emoji}</span>
                  <p className="font-bold text-ink-900 dark:text-white">{c.name}</p>
                </div>
                <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-ink-500 dark:text-ink-300">{c.tagline}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {c.focusAreas.slice(0, 3).map((f) => (
                    <Chip key={f.pattern} className="!text-[10px]">{f.pattern.replace(/-/g, " ")}</Chip>
                  ))}
                </div>
              </Card>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ---------------- Testimonials ----------------

function Testimonials() {
  const items = [
    { name: "Aarav S.", role: "CS undergrad, placed at a product company", text: "The visualizer finally made binary search click for me. Seeing the search space shrink — then re-solving the same problem — is how I actually learned it.", emoji: "🧑‍💻" },
    { name: "Priya K.", role: "Career switcher → data engineer", text: "I came in knowing zero Python. The roadmap told me exactly what to learn next, and the mistake notebook showed me the same bug pattern three times before I stopped making it.", emoji: "👩‍💻" },
    { name: "Rahul M.", role: "SDE preparing for interviews", text: "The mock interview feedback is brutal in the best way. It scored my communication, which nobody else did, and pointed me to the exact patterns I was weak on.", emoji: "🧑‍🚀" }
  ];
  return (
    <section className="border-y border-ink-100 dark:border-ink-800 bg-ink-50/60 dark:bg-ink-900/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="text-center">
          <SectionLabel>Learner stories</SectionLabel>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-ink-900 dark:text-white sm:text-4xl">From first loop to interview day</h2>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal key={t.name} delay={i * 80}>
              <Card className="h-full p-6">
                <div className="flex gap-1 text-warning-400">
                  {Array.from({ length: 5 }).map((_, s) => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-600 dark:text-ink-200">“{t.text}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-500 to-violet-600 text-lg">{t.emoji}</div>
                  <div>
                    <p className="text-[13.5px] font-bold text-ink-900 dark:text-white">{t.name}</p>
                    <p className="text-[12px] text-ink-400">{t.role}</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------------- FAQ ----------------

const FAQS = [
  { q: "Do I need to know Python before starting?", a: "No — the platform starts with Python fundamentals and only moves to DSA once you're comfortable. The skill assessment skips ahead for people who already know the basics." },
  { q: "How is this different from LeetCode?", a: "LeetCode is a problem bank; DSA Mastery is a learning system. Every concept links to visualization, practice, mistakes, revision and interview application — and the AI mentor teaches instead of just answering." },
  { q: "Does it really run Python in the browser?", a: "Yes — the code runner uses Pyodide, a Python interpreter compiled to WebAssembly, so your code executes entirely in your browser. No server round-trips, no sandbox worries." },
  { q: "Are the AI hints safe to use?", a: "Hints are progressive by design: hint 1 → 2 → 3, and the full solution only unlocks after you've attempted the problem. The AI explicitly distinguishes hints from solutions." },
  { q: "How does revision work?", a: "Every solved problem and completed lesson enters your spaced-repetition queue: Day 1 → 3 → 7 → 14 → 30. The Revision Center tells you exactly what's due today." }
];

function FaqSection() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <Reveal className="text-center">
        <SectionLabel>FAQ</SectionLabel>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-900 dark:text-white">Questions, answered</h2>
      </Reveal>
      <div className="mt-8 flex flex-col gap-3">
        {FAQS.map((f, i) => (
          <Reveal key={f.q} delay={i * 50}>
            <details className="card group px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[14.5px] font-semibold text-ink-900 dark:text-white">
                {f.q}
                <span className="text-ink-400 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-[14px] leading-relaxed text-ink-500 dark:text-ink-300">{f.a}</p>
            </details>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

// ---------------- Final CTA ----------------

function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
      <div className="relative overflow-hidden rounded-3xl border border-accent-500/30 bg-gradient-to-br from-accent-600 via-violet-600 to-violet-700 px-6 py-16 text-center sm:px-12">
        <div className="bg-grid absolute inset-0 opacity-20" aria-hidden />
        <div className="relative">
          <Brain size={36} className="mx-auto text-white/80" />
          <h2 className="mx-auto mt-4 max-w-2xl text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Your interview-ready self starts with one concept
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15px] text-white/80">
            Join the journey: Python → Patterns → Problems → Visualization → Revision → Mock Interviews. Free to start.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link href="/dashboard">
              <Button size="lg" className="!bg-white !text-ink-900 !shadow-none hover:!translate-y-0">
                Start Learning — it's free
              </Button>
            </Link>
            <Link href="/roadmap">
              <Button size="lg" variant="secondary" className="!border-white/30 !bg-white/10 !text-white hover:!bg-white/20">
                View the roadmap
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------- Footer ----------------

function LandingFooter() {
  return (
    <footer className="border-t border-ink-100 dark:border-ink-800 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-violet-600 text-white">
            <GraduationCap size={16} />
          </div>
          <div>
            <p className="text-[14px] font-bold text-ink-900 dark:text-white">DSA Mastery</p>
            <p className="text-[11px] text-ink-400">Learn Python. Think in Algorithms.</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-[13px] text-ink-400">
          <Link href="/roadmap" className="hover:text-accent-500">Roadmap</Link>
          <Link href="/practice" className="hover:text-accent-500">Practice</Link>
          <Link href="/mentor" className="hover:text-accent-500">AI Mentor</Link>
          <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><Twitter size={16} /></a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={16} /></a>
        </div>
      </div>
      <p className="mt-6 text-center text-[11px] text-ink-400">© {new Date().getFullYear()} DSA Mastery · Built for learners, by learners · Not affiliated with any company mentioned.</p>
    </footer>
  );
}
