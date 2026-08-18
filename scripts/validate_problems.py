"""Validate every problem's reference solution against its test cases.

Reads scripts/problems.export.json (produced by `npx tsx scripts/export-problems.ts`),
executes each solution, and compares results using each problem's compare mode.

Usage:  python scripts/validate_problems.py
Exit code 0 when everything passes; 1 when any case fails.
"""
import json
import os
import subprocess
import sys
import tempfile
import traceback

EPS = 1e-6


def deep_sort(value):
    if isinstance(value, list):
        items = [deep_sort(v) for v in value]
        # Sort as a multiset: primitives by value, nested structures by their
        # deep-sorted serialized form (so arrays of arrays compare order-free too).
        def key(v):
            if v is None or isinstance(v, (int, float, str, bool)):
                return json.dumps(v, sort_keys=True)
            return json.dumps(deep_sort(v), sort_keys=True)

        items.sort(key=key)
        return items
    if isinstance(value, dict):
        return {k: deep_sort(value[k]) for k in sorted(value)}
    return value


def deep_equal(a, b, mode):
    if mode == "anyOrder":
        return deep_equal(deep_sort(a), deep_sort(b), "exact")
    if isinstance(a, bool) != isinstance(b, bool):
        return False
    if isinstance(a, (int, float)) and isinstance(b, (int, float)):
        if mode == "float":
            return abs(a - b) <= EPS
        return a == b
    if isinstance(a, list) and isinstance(b, list):
        return len(a) == len(b) and all(deep_equal(x, y, mode) for x, y in zip(a, b))
    if isinstance(a, dict) and isinstance(b, dict):
        return a.keys() == b.keys() and all(deep_equal(a[k], b[k], mode) for k in a)
    return a == b


def run_case(case, timeout=10):
    with tempfile.TemporaryDirectory() as td:
        path = os.path.join(td, "case.py")
        with open(path, "w", encoding="utf-8") as f:
            f.write(case["program"])
        proc = subprocess.run(
            [sys.executable, path],
            capture_output=True,
            text=True,
            timeout=timeout,
        )
    return proc


def parse_result(stdout):
    for line in stdout.splitlines():
        if line.startswith("__RESULT__"):
            return json.loads(line[len("__RESULT__"):])
    return None


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    with open(os.path.join(here, "problems.export.json"), encoding="utf-8") as f:
        problems = json.load(f)

    total = 0
    failures = []
    for p in problems:
        for case in p["cases"]:
            total += 1
            try:
                proc = run_case(case)
            except subprocess.TimeoutExpired:
                failures.append((p["slug"], case["label"], "TIMEOUT"))
                continue
            if proc.returncode != 0:
                failures.append((p["slug"], case["label"], "CRASH: " + proc.stderr.strip()[:200]))
                continue
            result = parse_result(proc.stdout)
            if result is None:
                failures.append((p["slug"], case["label"], "NO RESULT LINE"))
                continue
            if not deep_equal(result, case["expected"], p["compare"]):
                failures.append(
                    (p["slug"], case["label"],
                     f"expected {case['expected']!r}, got {result!r}")
                )

    print(f"{total - len(failures)}/{total} test cases passed")
    if failures:
        print("\nFAILURES:")
        for slug, label, reason in failures:
            print(f"  [{slug}] {label}: {reason}")
        sys.exit(1)
    print("All reference solutions validated OK")


if __name__ == "__main__":
    try:
        main()
    except Exception:
        traceback.print_exc()
        sys.exit(1)
