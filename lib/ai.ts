// DSA Mentor — a teacher, not an answer generator.
//
// The default engine is fully local and deterministic: it answers from the
// platform's own data layer (lessons, patterns, problems, cheat sheets) with
// Socratic, hint-first pedagogy. When LLM_* env vars are configured, requests
// are sent to an OpenAI-compatible endpoint instead. See README.

import { PROBLEMS } from "../data/problems";
import { LESSONS } from "../data/lessons";
import { PATTERNS } from "../data/patterns";
import { CHEAT_SHEETS } from "../data/cheatsheets";
import type { Problem, TutorMode } from "../data/types";

export interface AiRequest {
  mode?: TutorMode;
  message: string;
  /** Problem being solved, if any */
  problemSlug?: string;
  /** User code for debug/review */
  code?: string;
  /** Run result for review */
  runResult?: { passed: boolean; testsPassed: number; testsTotal: number; error?: string; firstFailed?: string };
  history?: { role: "user" | "assistant"; content: string }[];
}

export interface AiResponse {
  text: string;
  sources?: { type: "lesson" | "pattern" | "problem" | "cheatsheet"; slug: string; title: string }[];
}

const LLM_ENDPOINT = process.env.NEXT_PUBLIC_LLM_ENDPOINT;
const LLM_KEY = process.env.NEXT_PUBLIC_LLM_API_KEY;
const LLM_MODEL = process.env.NEXT_PUBLIC_LLM_MODEL ?? "gpt-4o-mini";

function findLesson(q: string): (typeof LESSONS)[number] | undefined {
  const words = q.toLowerCase();
  return LESSONS.find(
    (l) => words.includes(l.title.toLowerCase()) || words.includes(l.topic.toLowerCase())
  );
}

function findPattern(q: string) {
  const words = q.toLowerCase();
  return PATTERNS.find((p) => words.includes(p.name.toLowerCase()) || words.includes(p.slug.replace(/-/g, " ")));
}

function findProblem(q: string) {
  const words = q.toLowerCase();
  return PROBLEMS.find((p) => words.includes(p.title.toLowerCase()) || words.includes(p.slug.replace(/-/g, " ")));
}

function sourcesFor(lesson?: { slug: string; title: string }, pattern?: { slug: string; name: string }, problem?: Problem) {
  const out: AiResponse["sources"] = [];
  if (lesson) out.push({ type: "lesson", slug: lesson.slug, title: lesson.title });
  if (pattern) out.push({ type: "pattern", slug: pattern.slug, title: pattern.name });
  if (problem) out.push({ type: "problem", slug: problem.slug, title: problem.title });
  return out;
}

const PERSONA =
  "You are DSA Mentor, a patient, precise teacher inside a Python + DSA learning platform. " +
  "Guide the learner to discover answers through questions and hints. Never dump a full solution unless explicitly asked to reveal it. " +
  "Explain uncertainty when unsure. Prefer reasoning over memorization.";

function buildLlmSystem(req: AiRequest): string {
  const mode = req.mode ?? "explain";
  const modeNotes: Record<TutorMode, string> = {
    explain: "Explain the concept clearly with intuition, a small example, and Python code.",
    simplify: "Explain like the learner is a complete beginner: plain words, everyday analogies, no jargon without defining it.",
    hint: "Give ONE progressive hint at a time. Ask what they've tried first if you have no context.",
    debug: "Analyze the learner's Python code. Find the exact bug, explain the logic error, and guide a fix without rewriting the whole solution.",
    complexity: "Explain Big-O: what it means, the complexity of their code, and how to reason about it.",
    compare: "Compare the two data structures / approaches mentioned, with trade-offs and when to pick each.",
    visualize: "Walk through the algorithm step by step as a numbered trace with concrete values.",
    socratic: "Do NOT give answers. Ask a sequence of guiding questions that lead the learner to the solution.",
    interview: "Act as a stern-but-fair interviewer. Ask clarifying questions, evaluate the response, and give feedback."
  };
  return `${PERSONA}\nMode: ${mode}. ${modeNotes[mode]}`;
}

async function askLlm(req: AiRequest): Promise<AiResponse | null> {
  if (!LLM_ENDPOINT || !LLM_KEY) return null;
  try {
    const res = await fetch(LLM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${LLM_KEY}` },
      body: JSON.stringify({
        model: LLM_MODEL,
        messages: [
          { role: "system", content: buildLlmSystem(req) },
          ...(req.history ?? []).slice(-8),
          { role: "user", content: req.message }
        ]
      })
    });
    if (!res.ok) return null;
    const data = await res.json();
    const text: string | undefined = data?.choices?.[0]?.message?.content;
    return text ? { text } : null;
  } catch {
    return null;
  }
}

export async function askMentor(req: AiRequest): Promise<AiResponse> {
  const llm = await askLlm(req);
  if (llm) return llm;
  return localAnswer(req);
}

// ---------------- Local deterministic engine ----------------

function localAnswer(req: AiRequest): AiResponse {
  const q = req.message.toLowerCase();
  const mode = req.mode ?? "explain";
  const problem = req.problemSlug ? PROBLEMS.find((p) => p.slug === req.problemSlug) : findProblem(q);

  // Debug / review mode: analyze the run result + code.
  if (mode === "debug" || (req.runResult && (q.includes("review") || q.includes("debug") || q.includes("fix")))) {
    return reviewCode(req, problem);
  }
  if (mode === "hint") return giveHint(problem, q);
  if (mode === "socratic") return socratic(problem, q);
  if (mode === "interview") return interviewAnswer(problem, q);
  if (mode === "simplify") return simplify(problem, q);

  const lesson = findLesson(q);
  const pattern = findPattern(q);

  if (mode === "complexity" || q.includes("big-o") || q.includes("complexity") || q.includes("big o")) {
    return complexityAnswer(req, problem, pattern, lesson);
  }
  if (mode === "compare" || q.startsWith("compare") || q.includes(" vs ")) {
    return compareAnswer(q);
  }
  if (mode === "visualize" || q.includes("visualize") || q.includes("step by step") || q.includes("walk me through")) {
    return visualizeAnswer(problem, pattern, lesson);
  }
  if (problem && (q.includes("hint") || q.includes("approach") || q.includes("how do i") || q.includes("how to solve"))) {
    return giveHint(problem, q);
  }
  if (problem) return explainProblem(problem, q);
  if (pattern) return explainPattern(pattern, q);
  if (lesson) return explainLesson(lesson, q);

  return {
    text: fallbackText(q),
    sources: []
  };
}

function fallbackText(q: string): string {
  const topics = [
    "Try asking me to **explain** a concept (e.g. \"explain binary search\"),",
    "**simplify** something (\"explain hash maps like I'm a beginner\"),",
    "give a **hint** for a problem you're solving,",
    "**compare** approaches (\"compare hash map vs array\"),",
    "analyze **complexity** (\"what's the big-O of two nested loops?\"),",
    "**visualize** an algorithm (\"visualize sliding window\"),",
    "or go **socratic** and let me coach you to the answer."
  ];
  return `I'm your DSA Mentor. I didn't quite catch that — I'm best at teaching concepts, guiding you through problems, and reviewing code.\n\n${topics.join("\n")}`;
}

function explainLesson(lesson: (typeof LESSONS)[number], q: string): AiResponse {
  const intro = lesson.sections.find((s) => s.type === "paragraph")?.text ?? lesson.summary;
  const code = lesson.sections.find((s) => s.type === "code")?.code;
  return {
    text: `**${lesson.title}** ${lesson.emoji}\n\n${intro ?? lesson.summary}\n\n` +
      (code ? `Here's the core pattern in Python:\n\`\`\`python\n${code}\n\`\`\`\n\n` : "") +
      `Try the interactive visualization in the lesson, then solve the practice questions to lock it in.`,
    sources: sourcesFor(lesson)
  };
}

function explainPattern(pattern: (typeof PATTERNS)[number], q: string): AiResponse {
  return {
    text: `**${pattern.name}** ${pattern.emoji}\n\n${pattern.summary}\n\n**Recognize it when:**\n${pattern.recognition
      .map((r) => `- ${r}`)
      .join("\n")}\n\n\`\`\`python\n${pattern.template}\n\`\`\`\n\n**Complexity:** ${pattern.complexity.time} time, ${pattern.complexity.space} space.`,
    sources: sourcesFor(undefined, pattern)
  };
}

function explainProblem(problem: Problem, q: string): AiResponse {
  const h = problem.hints[0];
  return {
    text: `**${problem.title}** (${problem.difficulty})\n\n${problem.description}\n\nThis problem is best approached with the **${problem.patterns
      .map((p) => p.replace(/-/g, " "))
      .join("**, **")}** pattern${problem.patterns.length > 1 ? "s" : ""}.\n\n` +
      (h ? `First thought: **${h}**\n\n` : "") +
      `Open the problem and try it — I can give you progressive hints (hint 1 → 2 → 3) before we talk solutions.`,
    sources: sourcesFor(undefined, undefined, problem)
  };
}

function giveHint(problem: Problem | undefined, q: string): AiResponse {
  if (!problem) {
    return {
      text: "Which problem are you working on? Open it from Practice and I'll give you hints one at a time — each hint reveals a little more without spoiling the solution.",
      sources: []
    };
  }
  const hints = problem.hints;
  const n = hints.length;
  const m = q.match(/(hint|hint)\s*(\d)/i);
  const idx = m ? Math.min(n - 1, parseInt(m[2], 10) - 1) : 0;
  const text = `**Hint ${idx + 1} of ${n}** for *${problem.title}*:\n\n${hints[idx]}\n\n` +
    (idx < n - 1
      ? `Want the next one? Ask "hint ${idx + 2}" — but try the current hint first.`
      : "That's the deepest hint I'll give. Attempt the problem now, then ask me to **review** your code.");
  return { text, sources: sourcesFor(undefined, undefined, problem) };
}

function socratic(problem: Problem | undefined, q: string): AiResponse {
  if (!problem) {
    return {
      text: "Socratic mode needs a problem to anchor the conversation. Open one from Practice and say \"socratic\" — I'll coach you to the solution through questions only.",
      sources: []
    };
  }
  const p = problem.patterns[0];
  return {
    text: `Let's work through **${problem.title}** together — I'll only ask questions.\n\n` +
      `1. What would a brute-force solution look like? Walk me through the loop structure.\n\n` +
      `2. Is any part of that work **repeated**? Where might we be recomputing the same thing?\n\n` +
      `3. If you had already computed the answer for every element before index i, what single piece of information would answer the problem at i?\n\n` +
      `4. The key pattern here is **${p.replace(/-/g, " ")}**. How does it help you avoid the repeated work?\n\n` +
      `Answer step 1 and we'll go from there.`,
    sources: sourcesFor(undefined, undefined, problem)
  };
}

function interviewAnswer(problem: Problem | undefined, q: string): AiResponse {
  if (!problem) {
    return {
      text: "Interview mode: I'll act as your interviewer. Open a problem and say \"interview mode\" — I'll ask clarifying questions, then evaluate your approach and code.",
      sources: []
    };
  }
  return {
    text: `*Interviewer mode — ${problem.title}*\n\n` +
      `"Tell me how you'd approach this. Before you code, walk me through:\n\n` +
      `1. The constraints you notice (${problem.constraints[0] ?? "read the constraints"}).\n` +
      `2. Your brute-force idea and its complexity.\n` +
      `3. How you'd improve it and the expected complexity (${problem.expectedComplexity.time}).\n\n` +
      `Speak your answer out loud (or type it), and I'll evaluate your reasoning like a real interviewer."`,
    sources: sourcesFor(undefined, undefined, problem)
  };
}

function simplify(problem: Problem | undefined, q: string): AiResponse {
  const lesson = findLesson(q);
  if (lesson) {
    return {
      text: `**${lesson.title}, simplified** 🧒\n\n${lesson.summary}\n\nThink of it like this: you're giving a computer a recipe — one instruction at a time, in the exact order. Everything we learn in DSA is just a smarter way to write those instructions so the computer finishes faster.\n\nStart the lesson and use the visualization — seeing it move makes it click.`,
      sources: sourcesFor(lesson)
    };
  }
  if (problem) {
    return {
      text: `**${problem.title}** in plain words:\n\n${problem.description}\n\n` +
        `The trick: instead of checking every possibility (slow), we use the **${problem.patterns[0]?.replace(/-/g, " ")}** trick to skip most of the work. Try it with the smallest example first.`,
      sources: sourcesFor(undefined, undefined, problem)
    };
  }
  return {
    text: "Here's the beginner lens: **every algorithm is just a recipe** — a list of steps that turn an input into an output. Big-O is the recipe's cooking time. A data structure is your kitchen drawer: the right drawer makes each step faster.\n\nTell me the concept and I'll simplify it specifically.",
    sources: []
  };
}

function complexityAnswer(req: AiRequest, problem?: Problem, pattern?: (typeof PATTERNS)[number], lesson?: (typeof LESSONS)[number]): AiResponse {
  if (req.code) {
    return {
      text: analyzeCodeComplexity(req.code),
      sources: []
    };
  }
  if (problem) {
    return {
      text: `**Complexity of *${problem.title}***\n\nTime: **${problem.expectedComplexity.time}**\nSpace: **${problem.expectedComplexity.space}**\n\nWhy it makes sense: we process each element a constant number of times (or divide the search space in half at each step), and we store only a fixed amount of extra data.\n\nA good interview answer says *why*, not just the symbols — name the operation that dominates.`,
      sources: sourcesFor(undefined, undefined, problem)
    };
  }
  if (pattern) {
    return {
      text: `The **${pattern.name}** pattern runs in **${pattern.complexity.time}** time and **${pattern.complexity.space}** space.\n\nRule of thumb: one pass over n items = O(n); a divide-and-conquer that halves each step = O(log n); nested loops over the same input = O(n²).`,
      sources: sourcesFor(undefined, pattern)
    };
  }
  return {
    text:
      "**Big-O in one minute** ⏱️\n\n" +
      "Big-O describes how runtime *grows* as input size n grows — the shape of the curve, ignoring constants.\n\n" +
      "- **O(1)** — constant: a dictionary lookup, array index.\n" +
      "- **O(log n)** — halving: binary search.\n" +
      "- **O(n)** — one pass: scanning an array.\n" +
      "- **O(n log n)** — efficient sorting: merge/quick sort.\n" +
      "- **O(n²)** — nested loops: checking all pairs.\n" +
      "- **O(2ⁿ)** — exponential: naive recursion, subsets.\n\n" +
      "**How to find it:** count the dominant loop. Nested independent loops multiply; sequential loops add. Space counts extra memory beyond the input.\n\n" +
      "Paste some code and I'll analyze its exact complexity.",
    sources: []
  };
}

function analyzeCodeComplexity(code: string): string {
  const lines = code.split("\n");
  let maxNest = 0;
  let depth = 0;
  for (const line of lines) {
    const stripped = line.trim();
    if (/^(for |while |def |if |elif |else:|with |try:)/.test(stripped)) {
      // only loops nest multiplicatively
      if (/^(for |while )/.test(stripped)) depth++;
      maxNest = Math.max(maxNest, depth);
    }
    // rough dedent tracking
  }
  // re-scan with actual indentation
  let cur = 0;
  maxNest = 0;
  for (const line of lines) {
    if (!line.trim()) continue;
    const indent = line.length - line.trimStart().length;
    if (indent <= cur && /for |while /.test(line.trim())) {
      cur = Math.floor(indent / 2);
    }
    if (/^(for |while )/.test(line.trim())) {
      const d = Math.floor(indent / 2) + 1;
      maxNest = Math.max(maxNest, d);
    }
  }
  const complexities = ["O(1)", "O(n)", "O(n log n)", "O(n²)", "O(n³)"];
  const c = complexities[Math.min(maxNest, 4)];
  const hasRecursion = /\b\w+\(.*\)/.test(code) && code.split("\n").some((l) => /return .*\w+\(/.test(l));
  return `**Complexity analysis of your code**\n\nI see ${maxNest} nested loop${maxNest === 1 ? "" : "s"}${hasRecursion ? " and a recursive call" : ""}.\n\nEstimated time: **${c}**${hasRecursion ? " (recursion needs its own analysis — often exponential without memoization)" : ""}\n\nSpace: depends on the structures you allocate — dicts/sets/lists that grow with the input add O(n).\n\nRule: **the deepest nested loop dominates.** A single pass is O(n); two levels of nesting over n is O(n²).`;
}

function compareAnswer(q: string): AiResponse {
  const low = q.toLowerCase();
  if (low.includes("hash") && (low.includes("array") || low.includes("list"))) {
    return {
      text:
        "**Hash map vs array/list**\n\n" +
        "| | Array | Hash map |\n|---|---|---|\n| Lookup by index | O(1) | O(1) avg |\n| Lookup by value | O(n) scan | O(1) avg |\n| Ordered iteration | ✅ natural | ❌ arbitrary |\n| Memory | minimal | more overhead |\n\n**Why the hash map wins here:** the problem needs \"have I seen this value before?\" — that's a *by-value* lookup. An array forces an O(n) scan per query; a hash map answers in O(1). That single swap turns O(n²) into O(n).\n\n**When the array wins:** you need positional access, sorted order, or minimal memory — e.g. binary search requires an array.",
      sources: []
    };
  }
  if (low.includes("stack") && low.includes("queue")) {
    return {
      text:
        "**Stack vs queue**\n\n" +
        "- **Stack** — LIFO (Last In, First Out). Push/pop at the top. Think: undo history, function call stack, monotonic-stack problems (next greater element).\n" +
        "- **Queue** — FIFO (First In, First Out). Enqueue at back, dequeue at front. Think: BFS, task scheduling.\n\n" +
        "**Decision rule:** if the most recent item is most relevant → stack. If the oldest pending item must be handled first → queue.",
      sources: []
    };
  }
  if (low.includes("bfs") && low.includes("dfs")) {
    return {
      text:
        "**BFS vs DFS**\n\n" +
        "- **BFS** explores level by level using a queue. Finds shortest paths in unweighted graphs, is memory-heavy on wide graphs (O(branching^depth) frontier).\n" +
        "- **DFS** dives deep using a stack/recursion. Uses less memory, natural for path enumeration, topological sort, cycle detection; needs a visited set to avoid infinite loops.\n\n" +
        "**Decision rule:** shortest path / levels → BFS. Exhaustive path search, connectivity, or recursion-friendly → DFS.",
      sources: []
    };
  }
  return {
    text: "Tell me which two things to compare — e.g. \"compare hash map vs array\", \"stack vs queue\", \"BFS vs DFS\" — and I'll lay out the trade-offs and the decision rule.",
    sources: []
  };
}

function visualizeAnswer(problem?: Problem, pattern?: (typeof PATTERNS)[number], lesson?: (typeof LESSONS)[number]): AiResponse {
  if (problem) {
    const ex = problem.examples[0];
    const steps = visualizeTrace(problem, ex?.input ?? "");
    return {
      text: `**Visualizing *${problem.title}***\n\nInput: \`${ex?.input ?? "—"}\`\n\n${steps}`,
      sources: sourcesFor(undefined, undefined, problem)
    };
  }
  if (pattern) {
    return {
      text: `**How ${pattern.name} moves**\n\n1. **Setup** — arrange the input (sort, initialize pointers/structures).\n2. **Core step** — each iteration does a constant amount of work that advances progress toward the answer.\n3. **Invariant** — ${pattern.recognition[0] ?? "the structure stays valid between steps"}.\n4. **Termination** — the loop exhausts the input or the search space.\n\nOpen the Visualizer studio to see this pattern animate with real values.`,
      sources: sourcesFor(undefined, pattern)
    };
  }
  return {
    text: "To visualize an algorithm, open the **Visualizer** studio — it animates binary search, two pointers, sliding window, stacks, queues, sorting, trees, and BFS/DFS with play/step/speed controls.\n\nOr name any algorithm here and I'll walk it through step by step.",
    sources: []
  };
}

function visualizeTrace(problem: Problem, input: string): string {
  const slug = problem.slug;
  if (slug === "binary-search") {
    return "```\narr = [-1, 0, 3, 5, 9, 12], target = 9\nlo=0 hi=5 mid=2 (3)  → 9 > 3, go right\nlo=3 hi=5 mid=4 (9)  → found! index 4\n```";
  }
  if (slug === "two-sum") {
    return "```\nseen = {}\n2 → complement 7? no → seen={2:0}\n7 → complement 2? YES → [0,1]\n```";
  }
  if (slug === "maximum-subarray") {
    return "```\n[-2,1,-3,4,-1,2,1,-5,4]\ncur: -2 → 1 → -2 → 4 → 3 → 5 → 6 → 1 → 5\nbest: 6  (subarray [4,-1,2,1])\n```";
  }
  return `Step through it with real values:\n\n1. Start from the smallest input example and write down the answer by hand.\n2. Trace the algorithm on the second example, annotating each change.\n3. Watch the Visualizer for this pattern — then re-trace.`;
}

function reviewCode(req: AiRequest, problem?: Problem): AiResponse {
  const { code, runResult } = req;
  if (!code) {
    return {
      text: "Paste your code (and tell me the problem) and I'll review it like a senior engineer: correctness, bugs, complexity, edge cases, and how to improve.",
      sources: []
    };
  }
  if (runResult) {
    const { passed, testsPassed, testsTotal, error, firstFailed } = runResult;
    if (error) {
      return {
        text:
          `**Code review — runtime error** 🐞\n\nYour code hit an error on test ${firstFailed ?? "?"}:\n\n\`\`\`\n${error.slice(0, 500)}\n\`\`\`\n\n**Debugging steps:**\n` +
          `1. Read the last line of the traceback — that's where the crash happened.\n` +
          `2. Check for **off-by-one** issues (index out of range) and **unexpected None** values.\n` +
          `3. If it's an infinite loop, your loop condition never becomes false.\n\n` +
          `Fix it and run again — I'll re-review.`,
        sources: sourcesFor(undefined, undefined, problem)
      };
    }
    if (!passed) {
      return {
        text:
          `**Code review — wrong answer** on test *${firstFailed ?? "a hidden case"}* (${testsPassed}/${testsTotal} passed)\n\n` +
          `**Think through these:**\n` +
          `1. Does your algorithm handle the **empty input** and **single element** cases?\n` +
          `2. **Duplicates** — does your logic assume values appear once?\n` +
          `3. **Negatives / zero** — do comparisons and initialization break?\n` +
          `4. If you use a greedy shortcut, is there a case where the locally-best choice isn't globally best?\n\n` +
          `Add a print to inspect the state right before the first wrong test — that will pinpoint the faulty assumption.`,
        sources: sourcesFor(undefined, undefined, problem)
      };
    }
    return {
      text:
        `**Code review — all ${testsTotal} tests pass** ✅\n\n` +
        `Your solution is correct. Now push it further:\n\n` +
        `1. **Complexity:** is it ${problem?.expectedComplexity.time ?? "optimal"}? If you used a nested loop or a full sort, could a hash map or two pointers improve it?\n` +
        `2. **Edge cases:** empty input, one element, duplicates, all-equal, negatives.\n` +
        `3. **Interview delivery:** explain *why* your approach works out loud — e.g. \"the hash map lets me test membership in O(1)\".\n\n` +
        `Review the official solution to compare approaches, then add this to your revision schedule.`,
        sources: sourcesFor(undefined, undefined, problem)
      };
  }
  return {
    text:
      `**Code review**\n\nHere's a senior-engineer pass over what you shared:\n\n` +
      `1. **Correctness** — walk the smallest example by hand; does it produce the expected output?\n` +
      `2. **Complexity** — what's the dominant operation, and can you reduce repeated work (hash map, two pointers, prefix sums)?\n` +
      `3. **Edge cases** — empty input, single element, duplicates, negatives, large values.\n` +
      `4. **Clarity** — name variables meaningfully; add a comment for non-obvious invariants.\n\n` +
      `Run your code and I can review the actual test results.`,
    sources: []
  };
}

// Exported pieces used elsewhere --------------------------------------------

/** Auto-categorize a failure for the mistake notebook. */
export function mistakeCategory(runResult: { error?: string; passed: boolean }): string {
  if (runResult.error) {
    if (/index|subscript|range/.test(runResult.error)) return "Off-by-one / index error";
    if (/TypeError|NoneType/.test(runResult.error)) return "Type or None handling";
    if (/time|Timeout|took too long/.test(runResult.error)) return "Too slow — needs better complexity";
    return "Runtime error";
  }
  return "Wrong logic / edge case missed";
}

/** Generate a mistake explanation from a failed run. */
export function mistakeExplanation(problem: Problem, category: string): string {
  return (
    `You got stuck on **${problem.title}** (${problem.difficulty}). ${category}. ` +
    `The key idea is the **${problem.patterns[0]?.replace(/-/g, " ")}** pattern: ${problem.hints[0] ?? "review the pattern page"}. ` +
    `Revisit it tomorrow via Revision, then re-attempt — re-solving after a failure is where the learning compounds.`
  );
}

export { CHEAT_SHEETS };
