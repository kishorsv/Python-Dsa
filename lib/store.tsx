"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type {
  BookmarkKind,
  Difficulty,
  InterviewResult,
  Lesson,
  Mistake,
  Note,
  Problem,
  ProblemRecord,
  ProgressState,
  RevisionCard,
  UserProgress
} from "../data/types";
import { PROBLEMS } from "../data/problems";
import { LESSONS } from "../data/lessons";
import { PATTERNS } from "../data/patterns";
import { awardXp, bumpStreak, earnedBadges, levelFromXp, nextRevisionStage, type ProgressSummary } from "./gamification";
import { addDays, todayKey, uid } from "./utils";
import { mistakeCategory, mistakeExplanation } from "./ai";

// ---------------- Session ----------------

export interface Session {
  name: string;
  email: string;
  provider: "local" | "google";
  joinedAt: number;
  assessmentDone: boolean;
}

const SESSION_KEY = "dsa.session";
const PROGRESS_KEY = "dsa.progress.v1";

const GUEST: Session | null = null;

function loadSession(): Session | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as Session) : GUEST;
  } catch {
    return GUEST;
  }
}

function emptyProgress(userId: string): UserProgress {
  return {
    userId,
    xp: 0,
    streak: 0,
    lastActiveDate: null,
    dailyLog: {},
    problems: {},
    lessonsCompleted: {},
    bookmarks: {},
    notes: [],
    mistakes: [],
    revision: [],
    badges: [],
    challengeHistory: {},
    interviews: [],
    aiConversations: 0,
    lastDailyChallengeDate: null
  };
}

function loadProgress(userId: string): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as UserProgress;
      if (parsed.userId === userId) return { ...emptyProgress(userId), ...parsed };
    }
  } catch {
    /* ignore */
  }
  return emptyProgress(userId);
}

// ---------------- Derived stats ----------------

export function computeSummary(p: UserProgress): ProgressSummary {
  const records = Object.values(p.problems);
  const solved = records.filter((r) => r.status === "solved" || r.status === "interview-ready");
  const attempts = records.reduce((n, r) => n + r.attempts, 0);
  const passed = records.reduce((n, r) => n + r.passed, 0);
  const accuracy = attempts > 0 ? Math.round((passed / attempts) * 100) : 0;
  const hardSolved = PROBLEMS.filter((pr) => pr.difficulty === "hard" && p.problems[pr.slug]?.status === "solved").length;
  const interviews = p.interviews.length;
  const lastInterview = p.interviews[p.interviews.length - 1];
  const revisionDone = p.revision.filter((r) => r.stage >= 5).length;
  const topicsMastered = Array.from(new Set(PROBLEMS.map((pr) => pr.topic))).filter((t) => {
    const topicProblems = PROBLEMS.filter((pr) => pr.topic === t);
    const done = topicProblems.filter((pr) => p.problems[pr.slug]?.status === "solved").length;
    return topicProblems.length > 0 && done / topicProblems.length >= 0.5;
  }).length;
  const { level } = levelFromXp(p.xp);
  return {
    xp: p.xp,
    level,
    problemsSolved: solved.length,
    problemsTotal: PROBLEMS.length,
    streak: p.streak,
    lessonsCompleted: Object.keys(p.lessonsCompleted).length,
    lessonsTotal: LESSONS.length,
    accuracy,
    interviews,
    interviewScore: lastInterview?.overall ?? 0,
    revisionDone,
    hardSolved,
    topicsMastered,
    mistakesFixed: p.mistakes.length
  };
}

export interface StatBreakdown {
  byDifficulty: Record<Difficulty, { total: number; solved: number }>;
  byTopic: Record<string, { total: number; solved: number }>;
  byPattern: Record<string, { total: number; solved: number }>;
}

export function computeBreakdown(p: UserProgress): StatBreakdown {
  const byDifficulty: StatBreakdown["byDifficulty"] = { easy: { total: 0, solved: 0 }, medium: { total: 0, solved: 0 }, hard: { total: 0, solved: 0 } };
  const byTopic: StatBreakdown["byTopic"] = {};
  const byPattern: StatBreakdown["byPattern"] = {};
  for (const pr of PROBLEMS) {
    byDifficulty[pr.difficulty].total++;
    if (p.problems[pr.slug]?.status === "solved") byDifficulty[pr.difficulty].solved++;
    byTopic[pr.topic] ??= { total: 0, solved: 0 };
    byTopic[pr.topic].total++;
    if (p.problems[pr.slug]?.status === "solved") byTopic[pr.topic].solved++;
    for (const pat of pr.patterns) {
      byPattern[pat] ??= { total: 0, solved: 0 };
      byPattern[pat].total++;
      if (p.problems[pr.slug]?.status === "solved") byPattern[pat].solved++;
    }
  }
  return { byDifficulty, byTopic, byPattern };
}

export function interviewReadiness(p: UserProgress): number {
  const s = computeSummary(p);
  const b = computeBreakdown(p);
  const mastery = s.problemsTotal > 0 ? (s.problemsSolved / s.problemsTotal) * 100 : 0;
  const patternCoverage = (() => {
    const pats = Object.values(b.byPattern);
    if (!pats.length) return 0;
    return (pats.filter((x) => x.solved > 0).length / pats.length) * 100;
  })();
  const avgSolve = (() => {
    const times = Object.values(p.problems).filter((r) => r.bestTimeMs != null).map((r) => r.bestTimeMs!);
    if (!times.length) return 50;
    const avg = times.reduce((a, b) => a + b, 0) / times.length;
    return Math.max(20, Math.min(100, 100 - avg / 6000));
  })();
  const mock = s.interviews > 0 ? s.interviewScore : 0;
  const revisionConsistency = Math.min(100, s.revisionDone * 10);
  const weak = 100 - Math.min(100, s.topicsMastered * 12);
  const score =
    mastery * 0.25 + patternCoverage * 0.2 + s.accuracy * 0.15 + avgSolve * 0.1 + mock * 0.15 + revisionConsistency * 0.1 + weak * 0.05;
  return Math.round(Math.max(0, Math.min(100, score)));
}

// ---------------- Context ----------------

interface AppActions {
  signIn: (session: Session) => void;
  signOut: () => void;
  completeAssessment: (a: UserProgress["assessment"]) => void;
  recordAttempt: (opts: {
    problem: Problem;
    passed: boolean;
    timeMs: number;
    code: string;
    testsPassed: number;
    testsTotal: number;
    error?: string;
  }) => void;
  completeLesson: (lesson: Lesson, minutes?: number) => void;
  toggleBookmark: (kind: BookmarkKind, refId: string, title: string) => void;
  addNote: (n: Omit<Note, "id" | "createdAt" | "updatedAt">) => void;
  updateNote: (id: string, patch: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePinNote: (id: string) => void;
  deleteMistake: (id: string) => void;
  reviewRevision: (cardId: string, result: "good" | "again") => void;
  removeRevision: (cardId: string) => void;
  addInterviewResult: (r: Omit<InterviewResult, "id" | "completedAt">) => void;
  recordChallenge: (slug: string, solved: boolean, timeMs: number, xp: number) => void;
  logAiConversation: () => void;
}

interface AppContextValue {
  session: Session | null;
  progress: UserProgress;
  summary: ProgressSummary;
  breakdown: StatBreakdown;
  readiness: number;
  actions: AppActions;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [progress, setProgress] = useState<UserProgress>(() => emptyProgress("local"));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const s = loadSession();
    setSession(s);
    if (s) setProgress(loadProgress(s.email));
    setHydrated(true);
  }, []);

  const persist = useCallback((p: UserProgress) => {
    setProgress(p);
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
    } catch {
      /* storage full — ignore */
    }
  }, []);

  const withBadges = useCallback(
    (p: UserProgress): UserProgress => {
      const earned = earnedBadges(computeSummary(p));
      const missing = earned.filter((b) => !p.badges.includes(b));
      if (!missing.length) return p;
      return { ...p, badges: [...p.badges, ...missing] };
    },
    []
  );

  const actions = useMemo<AppActions>(
    () => ({
      signIn: (s) => {
        localStorage.setItem(SESSION_KEY, JSON.stringify(s));
        setSession(s);
        setProgress(loadProgress(s.email));
      },
      signOut: () => {
        localStorage.removeItem(SESSION_KEY);
        setSession(null);
      },
      completeAssessment: (a) => {
        setSession((prev) => {
          if (!prev) return prev;
          const next = { ...prev, assessmentDone: true };
          localStorage.setItem(SESSION_KEY, JSON.stringify(next));
          return next;
        });
        setProgress((prev) => {
          const next = withBadges({ ...prev, assessment: a });
          persist(next);
          return next;
        });
      },
      recordAttempt: ({ problem, passed, timeMs, code, testsPassed, testsTotal, error }) => {
        setProgress((prev) => {
          let p = bumpStreak(prev);
          const existing = p.problems[problem.slug];
          const record: ProblemRecord = {
            status: passed ? (existing?.status === "solved" ? "solved" : "solved") : "failed",
            attempts: (existing?.attempts ?? 0) + 1,
            passed: (existing?.passed ?? 0) + (passed ? 1 : 0),
            failed: (existing?.failed ?? 0) + (passed ? 0 : 1),
            bestTimeMs: existing?.bestTimeMs != null ? Math.min(existing.bestTimeMs, timeMs) : timeMs,
            lastTimeMs: timeMs,
            xpEarned: (existing?.xpEarned ?? 0) + (passed ? xpForProblem(problem) : 2),
            firstSolvedAt: existing?.firstSolvedAt ?? (passed ? Date.now() : undefined),
            lastAttemptAt: Date.now()
          };
          p = {
            ...p,
            problems: { ...p.problems, [problem.slug]: record },
            revision: upsertRevision(p.revision, "problem", problem.slug, problem.title)
          };
          p = awardXp(p, passed ? xpForProblem(problem) : 2, { minutes: Math.round(timeMs / 60000) });
          // Mistake notebook: record failures once per problem (update in place).
          if (!passed && error) {
            const category = mistakeCategory({ error, passed: false });
            const existingMistake = p.mistakes.find((m) => m.problemId === problem.slug);
            const mistake: Mistake = {
              id: existingMistake?.id ?? uid(),
              problemId: problem.slug,
              problemTitle: problem.title,
              topic: problem.topic,
              category,
              aiExplanation: mistakeExplanation(problem, category),
              code,
              createdAt: existingMistake?.createdAt ?? Date.now()
            };
            p = {
              ...p,
              mistakes: existingMistake
                ? p.mistakes.map((m) => (m.id === existingMistake.id ? mistake : m))
                : [...p.mistakes, mistake]
            };
          }
          p = withBadges(p);
          persist(p);
          return p;
        });
      },
      completeLesson: (lesson, minutes = lesson.minutes) => {
        setProgress((prev) => {
          let p = bumpStreak(prev);
          const already = prev.lessonsCompleted[lesson.slug] != null;
          p = {
            ...p,
            lessonsCompleted: { ...p.lessonsCompleted, [lesson.slug]: Date.now() },
            revision: upsertRevision(p.revision, "lesson", lesson.slug, lesson.title)
          };
          p = awardXp(p, already ? Math.round(lesson.xp / 2) : lesson.xp, { minutes, lessons: already ? 0 : 1 });
          p = withBadges(p);
          persist(p);
          return p;
        });
      },
      toggleBookmark: (kind, refId, title) => {
        setProgress((prev) => {
          const has = prev.bookmarks[refId] != null;
          const bookmarks = { ...prev.bookmarks };
          if (has) delete bookmarks[refId];
          else bookmarks[refId] = { kind, at: Date.now() };
          const next = { ...prev, bookmarks };
          persist(next);
          return next;
        });
      },
      addNote: (n) => {
        setProgress((prev) => {
          const note: Note = { ...n, id: uid(), createdAt: Date.now(), updatedAt: Date.now() };
          const next = { ...prev, notes: [note, ...prev.notes] };
          persist(next);
          return next;
        });
      },
      updateNote: (id, patch) => {
        setProgress((prev) => {
          const next = {
            ...prev,
            notes: prev.notes.map((n) => (n.id === id ? { ...n, ...patch, updatedAt: Date.now() } : n))
          };
          persist(next);
          return next;
        });
      },
      deleteNote: (id) => {
        setProgress((prev) => {
          const next = { ...prev, notes: prev.notes.filter((n) => n.id !== id) };
          persist(next);
          return next;
        });
      },
      togglePinNote: (id) => {
        setProgress((prev) => {
          const next = {
            ...prev,
            notes: prev.notes.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n))
          };
          persist(next);
          return next;
        });
      },
      deleteMistake: (id) => {
        setProgress((prev) => {
          const next = { ...prev, mistakes: prev.mistakes.filter((m) => m.id !== id) };
          persist(next);
          return next;
        });
      },
      reviewRevision: (cardId, result) => {
        setProgress((prev) => {
          const next = {
            ...prev,
            revision: prev.revision.map((c): RevisionCard => {
              if (c.id !== cardId) return c;
              if (result === "again") return { ...c, stage: 1, lastResult: "again" };
              const stage = nextRevisionStage(c.stage);
              return { ...c, stage, lastResult: "good", correctStreak: c.correctStreak + 1, dueAt: dueForStage(stage) };
            })
          };
          const completed = next.revision.filter((c) => c.id === cardId && c.stage >= 5).length > 0;
          let p = awardXp(next, completed ? 30 : 10);
          p = withBadges(p);
          persist(p);
          return p;
        });
      },
      removeRevision: (cardId) => {
        setProgress((prev) => {
          const next = { ...prev, revision: prev.revision.filter((c) => c.id !== cardId) };
          persist(next);
          return next;
        });
      },
      addInterviewResult: (r) => {
        setProgress((prev) => {
          const result: InterviewResult = { ...r, id: uid(), completedAt: Date.now() };
          let p = { ...prev, interviews: [...prev.interviews, result] };
          p = awardXp(p, Math.round(r.overall), { minutes: r.durationMin });
          p = withBadges(p);
          persist(p);
          return p;
        });
      },
      recordChallenge: (slug, solved, timeMs, xp) => {
        setProgress((prev) => {
          let p = bumpStreak(prev);
          p = {
            ...p,
            lastDailyChallengeDate: todayKey(),
            challengeHistory: { ...p.challengeHistory, [slug]: { solved, timeMs, xp } }
          };
          p = awardXp(p, xp, { minutes: Math.round(timeMs / 60000) });
          persist(p);
          return p;
        });
      },
      logAiConversation: () => {
        setProgress((prev) => {
          const next = { ...prev, aiConversations: prev.aiConversations + 1 };
          persist(next);
          return next;
        });
      }
    }),
    [persist, withBadges]
  );

  const summary = useMemo(() => (session ? computeSummary(progress) : computeSummary(emptyProgress("guest"))), [progress, session]);
  const breakdown = useMemo(() => computeBreakdown(progress), [progress]);
  const readiness = useMemo(() => interviewReadiness(progress), [progress]);

  const value = useMemo<AppContextValue>(
    () => ({ session, progress, summary, breakdown, readiness, actions }),
    [session, progress, summary, breakdown, readiness, actions]
  );

  if (!hydrated) {
    // Avoid hydration mismatch: render children only after localStorage read.
    return <div className="min-h-screen bg-bg" aria-hidden />;
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

// ---------------- Helpers ----------------

export function xpForProblem(problem: Problem): number {
  return problem.difficulty === "easy" ? 20 : problem.difficulty === "medium" ? 40 : 60;
}

function dueForStage(stage: number): number {
  const days = [1, 3, 7, 14, 30][Math.min(stage - 1, 4)];
  return Date.now() + days * 86_400_000;
}

export function upsertRevision(
  revision: RevisionCard[],
  kind: RevisionCard["kind"],
  refId: string,
  title: string
): RevisionCard[] {
  const existing = revision.find((c) => c.kind === kind && c.refId === refId);
  if (existing) return revision;
  return [...revision, { id: uid(), kind, refId, title, stage: 1, dueAt: dueForStage(1), correctStreak: 0, createdAt: Date.now() }];
}

// ---------------- Topic / lesson helpers ----------------

export function lessonProgress(slug: string, p: UserProgress): { done: boolean; at: number } {
  const at = p.lessonsCompleted[slug];
  return { done: at != null, at: at ?? 0 };
}

export function problemState(slug: string, p: UserProgress): ProgressState | "unsolved" {
  return p.problems[slug]?.status ?? "unsolved";
}

export function bookmarkTitle(kind: BookmarkKind, refId: string): string {
  if (kind === "problem") return PROBLEMS.find((p) => p.slug === refId)?.title ?? refId;
  if (kind === "lesson") return LESSONS.find((l) => l.slug === refId)?.title ?? refId;
  if (kind === "pattern") return PATTERNS.find((p) => p.slug === refId)?.name ?? refId;
  return refId;
}

export function scheduledRevisionCard(kind: RevisionCard["kind"], refId: string, p: UserProgress): RevisionCard | undefined {
  return p.revision.find((c) => c.kind === kind && c.refId === refId);
}

export { addDays };
