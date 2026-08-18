// Deep comparison for test-case evaluation.
// Modes:
//   exact   — strict deep equality (objects compared by sorted keys)
//   float   — numbers compared within epsilon
//   anyOrder — arrays compared as multisets (deep-sorted first)

export type CompareMode = "exact" | "float" | "anyOrder";

const EPS = 1e-6;

function isNumber(v: unknown): v is number {
  return typeof v === "number";
}

function deepSort(value: unknown): unknown {
  if (Array.isArray(value)) {
    const sorted = value.map(deepSort);
    // Sort the array as a multiset: primitives by value, nested structures by
    // their deep-sorted serialized form (so arrays of arrays compare order-free too).
    const key = (v: unknown): string =>
      v === null || isNumber(v) || typeof v === "string" || typeof v === "boolean"
        ? JSON.stringify(v)
        : JSON.stringify(deepSort(v));
    sorted.sort((a, b) => (key(a) < key(b) ? -1 : key(a) > key(b) ? 1 : 0));
    return sorted;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(value as Record<string, unknown>).sort()) {
      out[k] = deepSort((value as Record<string, unknown>)[k]);
    }
    return out;
  }
  return value;
}

export function deepEqual(a: unknown, b: unknown, mode: CompareMode = "exact"): boolean {
  if (mode === "anyOrder") {
    return deepEqual(deepSort(a), deepSort(b), "exact");
  }
  if (a === b) return true;
  if (isNumber(a) && isNumber(b)) {
    if (mode === "float") return Math.abs(a - b) <= EPS;
    return Object.is(a, b);
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i], mode));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const ka = Object.keys(a as object).sort();
    const kb = Object.keys(b as object).sort();
    if (ka.length !== kb.length || ka.some((k, i) => k !== kb[i])) return false;
    return ka.every((k) => deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k], mode));
  }
  return false;
}

/** Pretty-print a Python literal for display in the UI. */
export function pyrepr(value: unknown): string {
  if (value === null || value === undefined) return "None";
  if (typeof value === "string") return `'${value}'`;
  if (typeof value === "boolean") return value ? "True" : "False";
  if (Array.isArray(value)) return `[${value.map(pyrepr).join(", ")}]`;
  if (typeof value === "object") {
    return `{${Object.entries(value as Record<string, unknown>)
      .map(([k, v]) => `${pyrepr(k)}: ${pyrepr(v)}`)
      .join(", ")}}`;
  }
  return String(value);
}
