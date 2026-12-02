# DSA Mastery

**Learn Python. Think in Algorithms. Crack DSA Interviews.**

🚀 Live Website

Visit: https://python-dsa-eta.vercel.app/

An AI-powered Python + Data Structures & Algorithms learning platform that takes you from your first Python line to interview-ready — one connected journey: **Python → DSA → Patterns → Problems → Visualization → AI Tutor → Revision → Analytics → Company Preparation → Mock Interview**.

![stack](https://img.shields.io/badge/Next.js%2014-React%20%2B%20TypeScript-000000) ![stack](https://img.shields.io/badge/Tailwind%20CSS-v3-38bdf8) ![stack](https://img.shields.io/badge/Python%20in%20browser-Pyodide-3776AB)

## What's inside

- **Interactive lessons** — every concept follows the same 10-part structure: concept → why it exists → how it works → syntax → example → common mistakes → complexity → visualization → practice → mini challenge.
- **Problem engine** — 67 curated problems (Easy / Medium / Hard, pattern- and company-tagged) with **313 test cases validated against reference solutions** in real Python. A Monaco split-screen solver with a Pyodide runner, timer, progressive hints, and AI code review.
- **Algorithm visualizer** — binary search, two pointers, sliding window, stack, queue, sorting, trees, heaps, BFS/DFS, Dijkstra, DP — with play / pause / step / reset / speed controls.
- **DSA Mentor** — a local AI tutor (explain, simplify, hints, debug, complexity, compare, Socratic, interview modes). Optionally wires to any OpenAI-compatible endpoint via env vars.
- **Revision center** — spaced repetition (Day 1 → 3 → 7 → 14 → 30) tied to your mistakes.
- **Mistake notebook** — failed submissions are captured with AI explanations and related practice.
- **Progress analytics** — mastery per topic/pattern, accuracy, streak, XP/levels, and an interview-readiness score.
- **Company preparation** — pattern-focused dashboards for Google, Amazon, Microsoft, Meta, Apple (clearly labeled as preparation patterns, not guarantees).
- **Mock interview simulator** — timed AI interview (1 easy → 2 medium → 1 hard), scored on problem solving, algorithm selection, code quality, complexity, edge cases, and communication.
- Plus: notes, bookmarks, daily challenge, cheat sheets, Python playground, global search, dark/light themes.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

### Optional: connect a real LLM

The built-in DSA Mentor is a fully local, deterministic engine. To upgrade to an LLM-backed tutor, set these env vars (`.env.local`):

```
NEXT_PUBLIC_LLM_ENDPOINT=https://api.openai.com/v1/chat/completions
NEXT_PUBLIC_LLM_API_KEY=sk-...
NEXT_PUBLIC_LLM_MODEL=gpt-4o-mini
```

The local engine remains the fallback, so the app works with no configuration.

## Validating the problem database

Every problem's test cases are verified against its reference solution:

```bash
npx tsx scripts/export-problems.ts   # emits scripts/problems.json
python scripts/validate_problems.py  # runs all 313 test cases
```

## Tech stack

- **Next.js 14 (App Router) + TypeScript**
- **Tailwind CSS** with a dark-first glassmorphism design system
- **Monaco Editor** + **Pyodide** (WebAssembly Python in the browser — no server-side code execution)
- **Canvas/SVG** visualizations, lucide icons, recharts-style custom SVG charts
- Progress, notes, bookmarks, revision, mistakes, XP/streaks persisted in `localStorage` (auth scaffold is client-side; swap in your own backend for multi-device sync)

## Project structure

```
app/          # routes: landing, dashboard, learn, practice, visualizer, mentor,
              # notes, bookmarks, revision, mistakes, patterns, cheat-sheets,
              # companies, progress, profile, interview, challenge, playground
components/   # UI kit, app shell, charts, visualizer views, landing sections
data/         # curriculum, lessons, patterns, problems, companies, cheat sheets
lib/          # store, AI engine, Pyodide runner, gamification, visualizer engine
scripts/      # problem export + Python validation pipeline
```

## Roadmap

The learning path mirrors the classic interview-prep progression: Python fundamentals → Python for DSA → arrays → strings → hashing → linked lists → stack/queue → recursion → binary search → sorting → trees → heap → graphs → greedy → DP → advanced DSA → interview mode.

---

Built for learners, by learners. Not affiliated with any company mentioned.
