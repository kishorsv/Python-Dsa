// Exports the problem database (with reference solutions) to JSON so the
// Python validator can execute every solution against every test case.
// All program-building logic lives in lib/pyenv.ts — Python only runs code
// and compares results, so there's a single source of truth for arg encoding.
import { writeFileSync } from "node:fs";
import { PROBLEMS } from "../data/problems";
import { buildProgram } from "../lib/pyenv";

const out = PROBLEMS.map((p) => ({
  slug: p.slug,
  title: p.title,
  compare: p.compare ?? "exact",
  cases: p.testCases.map((tc) => ({
    label: tc.label ?? "",
    program: buildProgram(p, tc, p.solution),
    expected: tc.expected
  }))
}));

writeFileSync(new URL("./problems.export.json", import.meta.url), JSON.stringify(out, null, 2));
console.log(`Exported ${out.length} problems (${out.reduce((n, p) => n + p.cases.length, 0)} test cases)`);
