import type { UserProgress } from "../data/types";
import { todayKey } from "./utils";

/** XP required to go from level n to n+1. */
export function xpForLevel(level: number): number {
  return 100 + (level - 1) * 50;
}

export function levelFromXp(xp: number): { level: number; into: number; needed: number } {
  let level = 1;
  let remaining = xp;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level++;
  }
  return { level, into: remaining, needed: xpForLevel(level) };
}

export const LEVEL_TITLES: Record<number, string> = {
  1: "Novice Coder",
  2: "Syntax Explorer",
  3: "Loop Runner",
  4: "Array Apprentice",
  5: "Pointer Wielder",
  6: "Hash Mapper",
  7: "Recursion Rookie",
  8: "Tree Climber",
  9: "Graph Navigator",
  10: "DP Challenger",
  11: "Algorithm Alchemist",
  12: "Interview Ready"
};

export function levelTitle(level: number): string {
  const t = LEVEL_TITLES[Math.min(level, 12)];
  return t ?? "DSA Master";
}

export interface BadgeDef {
  id: string;
  name: string;
  emoji: string;
  description: string;
  /** predicate receives the progress summary */
  check: (s: ProgressSummary) => boolean;
}

export interface ProgressSummary {
  xp: number;
  level: number;
  problemsSolved: number;
  problemsTotal: number;
  streak: number;
  lessonsCompleted: number;
  lessonsTotal: number;
  accuracy: number; // 0..100
  interviews: number;
  interviewScore: number; // 0..100
  revisionDone: number;
  hardSolved: number;
  topicsMastered: number;
  mistakesFixed: number;
}

export const BADGES: BadgeDef[] = [
  {
    id: "first-code",
    name: "First Steps",
    emoji: "🐣",
    description: "Solve your first problem",
    check: (s) => s.problemsSolved >= 1
  },
  {
    id: "python-beginner",
    name: "Python Beginner",
    emoji: "🐍",
    description: "Complete 3 Python lessons",
    check: (s) => s.lessonsCompleted >= 3
  },
  {
    id: "streak-3",
    name: "On a Roll",
    emoji: "🔥",
    description: "Keep a 3-day streak",
    check: (s) => s.streak >= 3
  },
  {
    id: "streak-7",
    name: "Unstoppable",
    emoji: "⚡",
    description: "Keep a 7-day streak",
    check: (s) => s.streak >= 7
  },
  {
    id: "problems-10",
    name: "Double Digits",
    emoji: "🔟",
    description: "Solve 10 problems",
    check: (s) => s.problemsSolved >= 10
  },
  {
    id: "problems-50",
    name: "Problem Solver",
    emoji: "🧩",
    description: "Solve 50 problems",
    check: (s) => s.problemsSolved >= 50
  },
  {
    id: "problems-100",
    name: "Century Club",
    emoji: "💯",
    description: "Solve 100 problems",
    check: (s) => s.problemsSolved >= 100
  },
  {
    id: "problems-250",
    name: "Marathon Runner",
    emoji: "🏃",
    description: "Solve 250 problems",
    check: (s) => s.problemsSolved >= 250
  },
  {
    id: "level-5",
    name: "Level 5",
    emoji: "🌟",
    description: "Reach level 5",
    check: (s) => s.level >= 5
  },
  {
    id: "level-10",
    name: "Level 10",
    emoji: "👑",
    description: "Reach level 10",
    check: (s) => s.level >= 10
  },
  {
    id: "hard-solver",
    name: "Hard Mode",
    emoji: "💎",
    description: "Solve a hard problem",
    check: (s) => s.hardSolved >= 1
  },
  {
    id: "interview-1",
    name: "Mock Interviewer",
    emoji: "🎤",
    description: "Complete a mock interview",
    check: (s) => s.interviews >= 1
  },
  {
    id: "interview-80",
    name: "Interview Ready",
    emoji: "🚀",
    description: "Score 80+ in a mock interview",
    check: (s) => s.interviewScore >= 80
  },
  {
    id: "accuracy-80",
    name: "Sharpshooter",
    emoji: "🎯",
    description: "Hold 80%+ accuracy",
    check: (s) => s.accuracy >= 80 && s.problemsSolved >= 10
  },
  {
    id: "revision-10",
    name: "Revision Master",
    emoji: "🔁",
    description: "Complete 10 revisions",
    check: (s) => s.revisionDone >= 10
  },
  {
    id: "all-rounder",
    name: "All-Rounder",
    emoji: "🌐",
    description: "Master 5+ topics",
    check: (s) => s.topicsMastered >= 5
  }
];

/** Earned badge ids given a summary. */
export function earnedBadges(summary: ProgressSummary): string[] {
  return BADGES.filter((b) => b.check(summary)).map((b) => b.id);
}

export function awardXp(p: UserProgress, xp: number, activity: { minutes?: number; problems?: number; lessons?: number } = {}): UserProgress {
  const today = todayKey();
  const log = p.dailyLog[today] ?? { date: today, xp: 0, problemsSolved: 0, minutes: 0, lessons: 0 };
  return {
    ...p,
    xp: p.xp + xp,
    dailyLog: {
      ...p.dailyLog,
      [today]: {
        ...log,
        xp: log.xp + xp,
        minutes: log.minutes + (activity.minutes ?? 0),
        problemsSolved: log.problemsSolved + (activity.problems ?? 0),
        lessons: log.lessons + (activity.lessons ?? 0)
      }
    }
  };
}

/** Update the streak based on activity today. */
export function bumpStreak(p: UserProgress): UserProgress {
  const today = todayKey();
  if (p.lastActiveDate === today) return p;
  let streak = p.streak;
  if (p.lastActiveDate === null) streak = 1;
  else {
    const y = new Date(today + "T00:00:00Z");
    y.setUTCDate(y.getUTCDate() - 1);
    streak = p.lastActiveDate === todayKey(y) ? p.streak + 1 : 1;
  }
  return { ...p, streak, lastActiveDate: today };
}

export const REVISION_CYCLE_DAYS = [1, 3, 7, 14, 30];

/** Next stage in the 1/3/7/14/30 cycle (1-based index). */
export function nextRevisionStage(current: number): number {
  if (current >= REVISION_CYCLE_DAYS.length) return REVISION_CYCLE_DAYS.length;
  return current + 1;
}

export const MISSION_DEFAULTS = {
  concepts: 1,
  easyProblems: 3,
  mediumProblems: 1,
  revisionMinutes: 15,
  challenge: 1
};
