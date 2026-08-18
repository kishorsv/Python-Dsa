// ============ Core domain types ============

export type Difficulty = "easy" | "medium" | "hard";

export type ProgressState = "solved" | "failed" | "resolved" | "need-revision" | "interview-ready";

export interface TopicMeta {
  slug: string;
  name: string;
  emoji: string;
  /** Short description shown in cards */
  blurb: string;
}

// ============ Curriculum / Roadmap ============

export interface RoadmapPhase {
  id: string;
  /** Display order */
  index: number;
  name: string;
  shortName: string;
  /** e.g. "PYTHON", "ARRAYS" */
  code: string;
  emoji: string;
  description: string;
  /** Lesson slugs in this phase */
  lessons: string[];
  /** Pattern slugs most relevant here */
  patterns: string[];
  /** Difficulty mix example */
  difficulty: { easy: number; medium: number; hard: number };
  /** Icon name for roadmap node */
  icon: string;
  /** Conceptual prerequisites (phase ids) */
  requires: string[];
  gradient: string;
}

// ============ Lessons ============

export interface LessonSection {
  type:
    | "paragraph"
    | "heading"
    | "code"
    | "list"
    | "callout"
    | "table"
    | "formula"
    | "example"
    | "warning";
  /** Paragraph text; supports **bold** and `code` inline */
  text?: string;
  /** For heading / section headings */
  title?: string;
  /** For code blocks */
  code?: string;
  language?: string;
  /** For lists */
  items?: string[];
  /** For callouts */
  tone?: "info" | "tip" | "warning" | "success";
  /** For tables: header row + rows */
  table?: { headers: string[]; rows: string[][] };
}

export interface LessonPracticeQuestion {
  question: string;
  hint?: string;
  answer?: string;
}

export interface Lesson {
  slug: string;
  title: string;
  phase: string;
  topic: string;
  emoji: string;
  summary: string;
  minutes: number;
  xp: number;
  /** Ordered sections */
  sections: LessonSection[];
  /** Concept -> example -> visualization -> practice flow */
  visualization?: {
    algo: string;
    description: string;
  };
  practice: LessonPracticeQuestion[];
  challenge: {
    title: string;
    prompt: string;
    starter?: string;
  };
  /** Related problem slugs */
  problems: string[];
  /** Related pattern slugs */
  patterns: string[];
  /** Prerequisite lesson slugs */
  requires: string[];
}

// ============ Patterns ============

export interface Pattern {
  slug: string;
  name: string;
  emoji: string;
  category: string;
  summary: string;
  /** When to recognize this pattern */
  recognition: string[];
  /** Python template code */
  template: string;
  /** Complexity notes */
  complexity: { time: string; space: string };
  /** Related problem slugs grouped by difficulty */
  easy: string[];
  medium: string[];
  hard: string[];
  /** Interview application */
  interview: string;
  commonMistakes: string[];
  relatedPatterns: string[];
}

// ============ Problems ============

export interface TestCase {
  /** Arguments passed positionally to the solution function */
  args: unknown[];
  expected: unknown;
  /** Optional label, e.g. "Example 1" */
  label?: string;
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  topic: string;
  patterns: string[];
  companies: string[];
  description: string;
  /** Signature users should implement, e.g. "def two_sum(nums, target)" */
  functionName: string;
  /** Parameter names to show */
  params: string[];
  constraints: string[];
  examples: { input: string; output: string; explanation?: string }[];
  testCases: TestCase[];
  hints: string[];
  expectedComplexity: { time: string; space: string };
  /** Comparison mode for the runner. Defaults to exact. */
  compare?: "exact" | "anyOrder" | "float";
  /** Reference solution (used for validation + reveal) */
  solution: string;
  /** Explanation of the solution approach */
  solutionExplanation: string;
  alternativeSolution?: string;
  commonMistakes: string[];
  relatedProblems: string[];
  prerequisites: string[];
}

// ============ Companies ============

export interface Company {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
  focusAreas: { pattern: string; weight: number; note: string }[];
  problemIds: string[];
  tips: string[];
}

// ============ Cheat sheets ============

export interface CheatSection {
  title: string;
  body?: string;
  code?: string;
  columns?: string[][];
}

export interface CheatSheet {
  slug: string;
  title: string;
  emoji: string;
  description: string;
  sections: CheatSection[];
}

// ============ AI tutor ============

export type TutorMode =
  | "explain"
  | "simplify"
  | "hint"
  | "debug"
  | "complexity"
  | "compare"
  | "visualize"
  | "socratic"
  | "interview";

export interface TutorMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  mode?: TutorMode;
  time: number;
  sources?: { type: "lesson" | "pattern" | "problem" | "cheatsheet"; slug: string; title: string }[];
}

// ============ Revision ============

export interface RevisionCard {
  id: string;
  kind: "problem" | "lesson" | "pattern";
  refId: string;
  title: string;
  /** Day in the 1/3/7/14/30 cycle */
  stage: number;
  dueAt: number;
  correctStreak: number;
  lastResult?: "good" | "again";
  createdAt: number;
}

// ============ Notes / Bookmarks / Mistakes ============

export interface Note {
  id: string;
  title: string;
  content: string;
  tags: string[];
  pinned: boolean;
  kind: "problem" | "lesson" | "pattern" | "general";
  refId?: string;
  createdAt: number;
  updatedAt: number;
}

export type BookmarkKind = "problem" | "lesson" | "pattern" | "revision";

export interface Mistake {
  id: string;
  problemId: string;
  problemTitle: string;
  topic: string;
  /** Auto-detected mistake category */
  category: string;
  aiExplanation: string;
  code: string;
  createdAt: number;
}

// ============ Gamification ============

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
  /** Predicate on progress summary */
  check: string;
}

// ============ Progress / state ============

export interface ProblemRecord {
  status: ProgressState;
  attempts: number;
  passed: number;
  failed: number;
  bestTimeMs: number | null;
  lastTimeMs: number | null;
  xpEarned: number;
  firstSolvedAt?: number;
  lastAttemptAt: number;
}

export interface DayLog {
  date: string; // YYYY-MM-DD
  xp: number;
  problemsSolved: number;
  minutes: number;
  lessons: number;
}

export interface InterviewResult {
  id: string;
  mode: string;
  durationMin: number;
  scores: Record<string, number>; // dimension -> 0..100
  overall: number;
  problems: string[];
  completedAt: number;
}

export interface UserProgress {
  userId: string;
  xp: number;
  streak: number;
  lastActiveDate: string | null;
  dailyLog: Record<string, DayLog>;
  problems: Record<string, ProblemRecord>;
  lessonsCompleted: Record<string, number>; // lesson slug -> completedAt
  bookmarks: Record<string, { kind: BookmarkKind; at: number }>;
  notes: Note[];
  mistakes: Mistake[];
  revision: RevisionCard[];
  badges: string[];
  challengeHistory: Record<string, { solved: boolean; timeMs: number; xp: number }>;
  interviews: InterviewResult[];
  aiConversations: number;
  lastDailyChallengeDate: string | null;
  assessment?: {
    python: "beginner" | "intermediate" | "advanced";
    dsa: "beginner" | "intermediate" | "advanced";
    timeline: string;
    preferredDifficulty: Difficulty;
    knownTopics: string[];
  };
}

// ============ Misc ============

export interface GlobalSearchResult {
  kind: "lesson" | "problem" | "pattern" | "cheatsheet" | "note" | "bookmark";
  slug: string;
  title: string;
  subtitle: string;
  emoji: string;
  url: string;
}
