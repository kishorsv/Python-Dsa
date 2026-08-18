import type { Lesson, LessonSection, LessonPracticeQuestion } from "./types";

// ---------------- Builder DSL ----------------

type S = LessonSection;
export const P = (text: string): S => ({ type: "paragraph", text });
export const H = (title: string): S => ({ type: "heading", title });
export const C = (code: string, language = "python"): S => ({ type: "code", code, language });
export const L = (items: string[]): S => ({ type: "list", items });
export const CALL = (tone: "info" | "tip" | "warning" | "success", title: string, text: string): S => ({ type: "callout", tone, title, text });
export const W = (text: string): S => ({ type: "warning", text });
export const T = (headers: string[], rows: string[][]): S => ({ type: "table", table: { headers, rows } });
export const F = (text: string): S => ({ type: "formula", text });
export const EX = (text: string, code?: string): S => ({ type: "example", text, code });

export function lesson(
  slug: string,
  title: string,
  phase: string,
  topic: string,
  emoji: string,
  summary: string,
  minutes: number,
  xp: number,
  sections: S[],
  practice: LessonPracticeQuestion[],
  challenge: { title: string; prompt: string; starter?: string },
  problems: string[],
  patterns: string[],
  requires: string[]
): Lesson {
  return { slug, title, phase, topic, emoji, summary, minutes, xp, sections, practice, challenge, problems, patterns, requires };
}

// ---------------- PYTHON FUNDAMENTALS ----------------

export const LESSONS_CORE: Lesson[] = [
  lesson(
    "python-basics",
    "Python Basics",
    "python-fundamentals",
    "python",
    "🐍",
    "Variables, data types, conditions, loops and input/output — the vocabulary every Python program is built from.",
    12,
    30,
    [
      P("Python is a **high-level, interpreted language** designed for readability. Code you write reads almost like English — which is why it's the #1 language for learning DSA and for interviews."),
      CALL("info", "Why does it exist?", "Python exists to let you **translate ideas into working programs fast**. You don't manage memory or declare types — you describe what you want and Python figures out the mechanics."),
      H("How it works"),
      P("A Python program is executed **line by line** by the interpreter. Values live in variables; the `=` sign binds a name to a value. The core building blocks are:"),
      L([
        "**Variables** — `x = 5`, `name = \"Ada\"` (no type declaration needed)",
        "**Conditions** — `if`, `elif`, `else` branch on truthiness",
        "**Loops** — `for` iterates over sequences, `while` repeats until a condition is false",
        "**Functions** — `def add(a, b):` packages reusable logic"
      ]),
      C(`# Variables and types
count = 10            # int
price = 3.99          # float
name = "binary"       # str
done = False          # bool
nothing = None        # NoneType

# Condition
if count > 5 and not done:
    print("a lot left to do")
elif count > 0:
    print("almost done")
else:
    print("done!")

# Loop over a range
for i in range(3):
    print(i, end=" ")   # 0 1 2

# While loop
n = 5
while n > 0:
    n -= 1`),
      EX("Read a number, print whether it's even or odd:", `n = int(input("Enter a number: "))
if n % 2 == 0:
    print("even")
else:
    print("odd")`),
      W("**Common mistakes:** using `=` instead of `==` in conditions (assignment always \"succeeds\"); `range(n)` starts at 0 not 1; forgetting that `input()` returns a **string**, so you must `int()` it before arithmetic."),
      T(["Operation", "Python", "Notes"], [
        ["Input", "input()", "Always returns str"],
        ["Output", "print(*args, sep=' ')", "sep and end are customizable"],
        ["Comments", "# text", "Explain why, not what"],
        ["F-string", "f\"{x:.2f}\"", "Best way to format"]
      ]),
      F("A program = input → processing → output. Every problem you solve is this shape.")
    ],
    [
      { question: "What does range(3) produce, and why does it start at 0?", hint: "Python is 0-indexed, like arrays.", answer: "range(3) → [0, 1, 2]. It generates values from 0 up to (but not including) 3." },
      { question: "Why must input() results be converted before math?", hint: "What type does input() return?", answer: "input() always returns a string, so '5' + '3' is '53' (concatenation). Convert with int() or float()." },
      { question: "What is the difference between = and ==?", hint: "One assigns, one compares.", answer: "= binds a value to a name; == compares two values and yields a boolean." }
    ],
    { title: "Fizz Buzz warm-up", prompt: "Write code that prints numbers 1 to 15, but prints 'Fizz' for multiples of 3, 'Buzz' for multiples of 5, and 'FizzBuzz' for both.", starter: "for i in range(1, 16):\n    pass  # your code" },
    ["fizz-buzz", "reverse-string"],
    [],
    []
  ),
  lesson(
    "python-collections",
    "Python Collections",
    "python-fundamentals",
    "python",
    "📦",
    "Lists, tuples, sets and dictionaries — the four workhorse containers of Python, and when to use each.",
    15,
    35,
    [
      P("Interviews live and die by choosing the **right container**. Python gives you four core ones, each with a distinct contract:"),
      T(["Container", "Ordered?", "Mutable?", "Duplicates?", "Best for"], [
        ["list", "✅", "✅", "✅", "Sequences, stacks, iteration"],
        ["tuple", "✅", "❌", "✅", "Fixed records, hashable keys"],
        ["set", "❌", "✅", "❌", "Membership, uniqueness"],
        ["dict", "✅ (insertion)", "✅", "keys unique", "Key → value lookup"]
      ]),
      C(`nums = [1, 2, 3]        # list — dynamic array
nums.append(4)          # add to end: O(1)
nums[0] = 9             # index: O(1)

point = (3, 4)          # tuple — immutable
# point[0] = 5          # ❌ TypeError

seen = {1, 2, 3}        # set — O(1) membership
2 in seen               # True

ages = {"ada": 36}      # dict — key → value
ages["alan"] = 41
ages.get("grace", 0)    # 0 if missing`),
      CALL("tip", "Why it exists", "Each container is a different **trade-off**: lists give you positional access, sets give you instant membership, dicts give you instant lookup by key. Pick the one whose superpower matches the operation you repeat most."),
      EX("Count the unique characters in a string:", `text = "abracadabra"
len(set(text))          # 5 — set drops duplicates instantly`),
      W("**Common mistakes:** using a list where a set is needed (O(n) `in` checks instead of O(1)); mutating a list while iterating over it; using a list as a dict key (unhashable — tuples are the fix)."),
      H("Indexing recap"),
      L([
        "`nums[-1]` — last element (negative indexing)",
        "`nums[1:4]` — slice from index 1 to 3",
        "`nums[::-1]` — reversed copy",
        "`enumerate(nums)` — (index, value) pairs"
      ]),
      F("Lookup cost: list O(n) · set O(1) · dict O(1) average.")
    ],
    [
      { question: "When would you choose a tuple over a list?", hint: "Think: can the data change? Does it need to be a key?", answer: "Tuples are immutable — use them for fixed records and when you need a hashable key (e.g. coordinates in a dict)." },
      { question: "Why is `x in my_list` slow but `x in my_set` fast?", hint: "How does each find an element?", answer: "A list scans element by element (O(n)); a set hashes the value and jumps straight to its bucket (O(1) average)." },
      { question: "What does nums[::-1] do, and what does it NOT do?", hint: "Think about whether the original list changes.", answer: "It returns a new reversed list. It does not mutate nums in place." }
    ],
    { title: "Uniquify", prompt: "Given a list of numbers, return a new list with duplicates removed while preserving first-occurrence order.", starter: "def dedupe(nums):\n    return []  # your code" },
    ["valid-anagram", "two-sum"],
    ["hash-map", "hash-set"],
    ["python-basics"]
  ),
  lesson(
    "python-functions",
    "Python Functions",
    "python-fundamentals",
    "python",
    "🧩",
    "def, parameters, return values, scope, *args and **kwargs — structuring code into reusable pieces.",
    14,
    30,
    [
      P("A **function** packages logic under a name so you can call it anywhere, any number of times. Every problem solution you write in interviews is one or more functions."),
      C(`def average(nums, *, round_to=2):
    """Return the mean of nums, rounded."""
    if not nums:
        return 0.0
    total = sum(nums)
    return round(total / len(nums), round_to)

average([1, 2, 3])            # 2.0
average([1, 2, 3], round_to=1)  # 2.0

def log(*args, **kwargs):    # *args: any positionals, **kwargs: any keywords
    print("args:", args, "kwargs:", kwargs)

log(1, 2, key="value")`),
      CALL("info", "Why does it exist?", "Functions create **boundaries**: inputs in, outputs out, no surprise side effects. They turn a wall of code into a set of named ideas — and let you test each idea in isolation."),
      H("Scope"),
      P("Names defined **inside** a function are local; names at the top level are global. Read a global, but use `global` to reassign one. Parameters are always local."),
      C(`x = 10                      # global

def f(a):
    b = a + x               # reads global x fine
    return b

def g():
    global x
    x = 99                  # now changes the global`),
      W("**Common mistakes:** forgetting `return` (function yields None); mutating a mutable default like `def f(items=[])`; shadowing a built-in name (`list`, `sum`, `input`) with a variable."),
      EX("Default argument trap — why this behaves oddly:", `def add_item(item, bag=[]):
    bag.append(item)
    return bag

add_item("a")   # ['a']
add_item("b")   # ['a', 'b']  ← the SAME list persists!`),
      T(["Concept", "Python"], [
        ["Return one value", "return x"],
        ["Return multiple", "return a, b  (a tuple)"],
        ["Keyword-only", "def f(*, x):"],
        ["Default value", "def f(x=10):"],
        ["Type hint", "def f(n: int) -> bool:"]
      ]),
      F("Signature = name + parameters + return. Read it like a contract: given these inputs, you get this output.")
    ],
    [
      { question: "What does a function return if it has no return statement?", hint: "Run one and print the result.", answer: "None." },
      { question: "Why is a mutable default argument dangerous?", hint: "When is the default evaluated?", answer: "Defaults are evaluated once at definition time, so the same list object is shared across calls — mutations leak between calls." },
      { question: "What do *args and **kwargs capture?", hint: "Positionals vs keywords.", answer: "*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict." }
    ],
    { title: "Documented helper", prompt: "Write a function is_palindrome(s) with a docstring that returns True when s reads the same forwards and backwards, ignoring case." },
    ["reverse-string", "valid-palindrome"],
    [],
    ["python-basics"]
  ),
  lesson(
    "python-io-and-errors",
    "I/O, Errors & Exceptions",
    "python-fundamentals",
    "python",
    "🚦",
    "Reading input, printing output, and handling errors gracefully with try/except.",
    10,
    25,
    [
      P("Every coding platform feeds your function input and reads its return value — but standalone scripts need `input()` and `print()`. Robust code also **anticipates failure** with exceptions."),
      C(`# Reading structured input
line = input()                  # "1 2 3 4"
nums = list(map(int, line.split()))

# Multi-line input until EOF
for line in sys.stdin:
    process(line)

# Handling errors
try:
    value = int(input())
except ValueError:
    print("Not a number!")
except Exception as e:
    print("Something else:", e)
else:
    print("Parsed", value)
finally:
    print("Always runs")`),
      CALL("info", "Why does it exist?", "Programs meet bad data constantly — missing keys, non-numeric input, missing files. Exceptions let the **caller** decide how to recover instead of crashing."),
      W("**Common mistakes:** catching bare `except:` (swallows bugs); catching and ignoring; raising inside `finally` (overrides the original error); parsing input without `.strip()`."),
      EX("Parse 'name=ada age=36' into a dict:", `parts = "name=ada age=36".split()
info = dict(p.split("=") for p in parts)   # {'name': 'ada', 'age': '36'}`),
      T(["Exception", "When"], [
        ["ValueError", "int(\"abc\") — wrong value type"],
        ["KeyError", "dict[missing_key]"],
        ["IndexError", "list[out_of_range]"],
        ["TypeError", "adding str + int"],
        ["ZeroDivisionError", "x / 0"]
      ]),
      F("Fail loudly, recover locally: catch the specific exception you can handle; let the rest propagate.")
    ],
    [
      { question: "Why is `except:` without a type discouraged?", hint: "What might you accidentally hide?", answer: "It catches everything, including KeyboardInterrupt and real bugs — making problems invisible and hard to debug." },
      { question: "What does int('5') vs int('5.5') do?", hint: "One raises.", answer: "int('5') → 5; int('5.5') raises ValueError because '5.5' isn't an integer literal." }
    ],
    { title: "Safe parser", prompt: "Write a loop that reads lines 'name score', and prints the name + score*2, skipping lines that fail to parse.", starter: "import sys\nfor line in sys.stdin:\n    pass  # your code" },
    [],
    [],
    ["python-basics"]
  ),
  lesson(
    "python-comprehensions",
    "Comprehensions",
    "python-fundamentals",
    "python",
    "🌀",
    "List, dict and set comprehensions — Python's most expressive one-liners, and when to avoid them.",
    10,
    30,
    [
      P("A **comprehension** builds a new collection from an existing one in a single expression. It reads like math notation and usually beats explicit loops for both clarity and speed."),
      C(`squares = [x * x for x in range(10)]
evens = [x for x in range(10) if x % 2 == 0]
pairs = {(a, b) for a in range(3) for b in range(3) if a != b}
counts = {ch: text.count(ch) for ch in set(text)}
matrix = [[0] * 3 for _ in range(3)]   # NOT [[0]*3]*3`),
      CALL("tip", "Why it exists", "Comprehensions make the **shape of the transformation visible**: `[f(x) for x in items if cond]` is read once as \"apply f to each item that passes cond\". They're also faster than append-loops because the list grows in one shot."),
      W("**Common mistakes:** `[[0]*3]*3` creates **three references to the same row** — mutating one row mutates all; nesting too deep (2 levels is fine, 4 is unreadable); using a comprehension purely for side effects (use a loop instead)."),
      EX("Conditional expression inside a comprehension:", `vals = [1, -2, 3, -4]
signed = ["+" if v > 0 else "-" for v in vals]  # ['+', '-', '+', '-']`),
      T(["Loop", "Comprehension"], [
        ["out = []\nfor x in it:\n    out.append(f(x))", "[f(x) for x in it]"],
        ["+ filter", "[f(x) for x in it if ok(x)]"],
        ["build dict", "{k: v for k, v in pairs}"],
        ["build set", "{x for x in it}"]
      ]),
      F("Comprehension = expression + for + optional if. One pass, one new container.")
    ],
    [
      { question: "Why does [[0]*3]*3 create three shared rows?", hint: "What does [0]*3 create, and what does *3 do to a list of lists?", answer: "[0]*3 is one list; *3 repeats the *reference* three times, so all three rows point to the same list." },
      { question: "Rewrite 'collect all words longer than 5 chars' as a comprehension.", hint: "Filter goes after the for.", answer: "[w for w in words if len(w) > 5]" }
    ],
    { title: "Frequency table", prompt: "Given a string, build a dict mapping each character to its count using a comprehension (or Counter).", starter: "def char_counts(s):\n    return {}  # your code" },
    ["valid-anagram", "group-anagrams"],
    ["hash-map"],
    ["python-basics", "python-collections"]
  ),
  lesson(
    "python-for-dsa",
    "Python for DSA",
    "python-fundamentals",
    "python",
    "⚙️",
    "The Python idioms that make DSA solutions short and correct: slicing, unpacking, sorting keys, and the collections you'll reach for in every problem.",
    16,
    40,
    [
      P("DSA in Python has its own dialect: **slicing** for reversing, **sorted with keys** for custom order, **tuple unpacking** for swaps, and the collections module for the structures you actually need. Learn the idioms and solutions stop being a translation exercise."),
      C(`nums = [3, 1, 4, 1, 5]
nums.sort()                 # in place
sorted(nums, reverse=True)  # new list
nums[::2]                   # every other element
nums[::-1]                  # reversed copy

# Tuple unpacking — swap without a temp
nums[0], nums[1] = nums[1], nums[0]

# Sorting with a key — sort by absolute value
sorted([-4, 1, -2, 3], key=abs)      # [1, -2, 3, -4]

# Sorting by multiple criteria
sorted(items, key=lambda p: (-p[1], p[0]))  # score desc, name asc`),
      CALL("info", "Why does it exist?", "Python's expressiveness turns 'algorithm' into 'idiom': reversing is `[::-1]`, grouping is `Counter`, a stack is a list, a queue is a deque. Knowing the idiom lets you *think* in Python instead of translating from Java/C++."),
      H("The interview toolbox"),
      L([
        "**list** — the dynamic array; stack via append/pop",
        "**tuple** — immutable records, hashable dict keys",
        "**set** — O(1) membership, dedup",
        "**dict** — value→index and value→count maps",
        "**deque** — O(1) both ends, queue for BFS",
        "**heapq** — priority queue, Top-K",
        "**Counter / defaultdict** — frequency and grouping"
      ]),
      C(`# The one-liners that show up everywhere
most_freq = Counter(nums).most_common(1)
groups = defaultdict(list)
max_two = heapq.nlargest(2, nums)
mid = nums[len(nums) // 2]`),
      W("**Common mistakes:** using `list.pop(0)` as a queue (O(n)); forgetting `key=` exists and writing comparison classes; mutating a list while iterating it; using `sorted` inside a loop (re-sorting every pass)."),
      EX("Count word frequencies and rank them:", `from collections import Counter
words = "the quick brown fox the lazy dog the".split()
Counter(words).most_common(2)
# [('the', 3), ('quick', 1)]`),
      T(["Need", "Python idiom"], [
        ["Reverse a list/string", "x[::-1]"],
        ["Remove duplicates (keep order)", "list(dict.fromkeys(xs))"],
        ["Most common elements", "Counter(xs).most_common(k)"],
        ["Two best values", "heapq.nlargest(2, xs)"],
        ["Swap two variables", "a, b = b, a"],
        ["Flatten one level", "[y for row in m for y in row]"]
      ]),
      F("Idiom-first, algorithm-second: once the algorithm is clear, write it in the shortest correct Python you know.")
    ],
    [
      { question: "What's the difference between nums.sort() and sorted(nums)?", hint: "One mutates, one copies.", answer: "sort() mutates the list in place and returns None; sorted() returns a new list and leaves nums untouched." },
      { question: "How do you keep insertion order while deduplicating?", hint: "Dicts remember order.", answer: "list(dict.fromkeys(xs)) — dict keys are unique and keep first-insertion order." },
      { question: "What data structure is a Python list when used with append/pop?", hint: "LIFO.", answer: "A stack — append pushes, pop() removes the most recent." }
    ],
    { title: "Idiom quiz", prompt: "Write a one-liner that returns the top 3 most frequent characters in a string.", starter: "from collections import Counter\n\ndef top3(s):\n    return [ch for ch, _ in Counter(s).most_common(3)]" },
    ["valid-anagram", "top-k-frequent-elements", "two-sum"],
    ["hash-map", "heap"],
    ["python-basics", "python-collections"]
  ),
  lesson(
    "big-o-basics",
    "Big-O Basics",
    "dsa-python",
    "python",
    "📈",
    "Time and space complexity — how to measure algorithms without a stopwatch.",
    15,
    40,
    [
      P("Big-O describes how an algorithm's cost **grows** as the input size n grows. It ignores constants and focuses on the shape of the curve — because that's what separates \"works for 10 items\" from \"works for 10 million\"."),
      CALL("info", "Why does it exist?", "Two solutions can both be \"correct\" yet one times out in production. Big-O is the **language for comparing algorithms** before you run them — and the first thing interviewers ask about."),
      H("The growth ladder"),
      T(["Notation", "Name", "Grows like", "Example"], [
        ["O(1)", "constant", "doesn't grow", "dict lookup, array index"],
        ["O(log n)", "logarithmic", "halves each step", "binary search"],
        ["O(n)", "linear", "one pass", "scan a list"],
        ["O(n log n)", "linearithmic", "divide + merge", "merge sort"],
        ["O(n²)", "quadratic", "all pairs", "nested loops"],
        ["O(2ⁿ)", "exponential", "doubles each step", "naive recursion"]
      ]),
      C(`# O(n) — one pass
def linear(nums):
    total = 0
    for x in nums:        # n iterations
        total += x
    return total

# O(n²) — nested loops over the same input
def quadratic(nums):
    for i in range(len(nums)):
        for j in range(len(nums)):   # n × n
            pass

# O(log n) — halving
def log_steps(n):
    steps = 0
    while n > 1:
        n //= 2           # halves each time
        steps += 1
    return steps          # ≈ log2(n)`),
      W("**Common mistakes:** counting a `sorted()` call as O(n) (it's O(n log n)); saying \"O(n)\" when two independent loops run sequentially (still O(n)); ignoring space — building a copy of the input is O(n) space."),
      EX("Analyze this: does it matter that there are two loops?", `for x in nums:      # O(n)
    print(x)
for y in nums:      # another O(n)
    print(y)
# Total: O(n) + O(n) = O(n)  — sequential loops ADD, nested loops MULTIPLY`),
      F("Find the dominant term: drop constants and lower-order terms. 3n² + 10n + 5 → O(n²).")
    ],
    [
      { question: "Is O(2n) the same as O(n)?", hint: "What do we drop?", answer: "Yes — constants are dropped. 2n grows linearly, so it's O(n)." },
      { question: "Why is binary search O(log n)?", hint: "What happens to the search space each step?", answer: "Each comparison halves the remaining space, so you need log2(n) steps to reach one element." },
      { question: "A function builds a new list of size n. What's its space complexity?", hint: "Space counts extra memory beyond the input.", answer: "O(n) — the copy grows linearly with the input." }
    ],
    { title: "Classify it", prompt: "For each snippet, state the time complexity and justify: (a) for i in range(n): print(i); (b) while n > 1: n //= 2; (c) for i in range(n): for j in range(n): print(i, j)." },
    [],
    [],
    ["python-basics"]
  ),
  lesson(
    "builtins-and-modules",
    "Built-ins & Modules for DSA",
    "dsa-python",
    "python",
    "🧰",
    "The standard library toolbox: collections, heapq, bisect, itertools, functools and math.",
    15,
    35,
    [
      P("Interview code should use the standard library like a pro — `collections.Counter`, `heapq`, `bisect`, `itertools` and `functools` solve most problems in a few lines."),
      C(`from collections import Counter, defaultdict, deque
from heapq import heappush, heappop, heapify
from bisect import bisect_left, bisect_right
from functools import lru_cache

# Counter — frequency maps
Counter("mississippi").most_common(2)   # [('i', 4), ('s', 4)]

# defaultdict — never KeyError
groups = defaultdict(list)
groups["a"].append(1)                    # works even if key missing

# deque — O(1) both ends
dq = deque([1, 2, 3]); dq.appendleft(0)

# heapq — min-heap
heap = [5, 2, 8]; heapify(heap)
heappop(heap)                            # 2 (smallest)

# bisect — binary search on sorted lists
bisect_left([1, 3, 3, 5], 3)             # 1 (first 3)

# lru_cache — memoization in one line
@lru_cache(None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)`),
      CALL("tip", "Why it exists", "These modules encode **battle-tested implementations** of the structures you'll study — heaps, deques, balanced-search behavior — so you can focus on the algorithm, not re-implementing machinery."),
      W("**Common mistakes:** `heapq` is min-heap only (negate values for max); `bisect` requires a **sorted** list; `lru_cache` needs hashable arguments; `Counter.most_common` is O(n log n)."),
      T(["Task", "Module", "Signature"], [
        ["Frequency count", "collections.Counter", "Counter(iterable)"],
        ["Missing-key default", "collections.defaultdict", "defaultdict(list)"],
        ["FIFO / double-ended", "collections.deque", "deque(maxlen=k)"],
        ["Push/pop min", "heapq", "heappush, heappop"],
        ["Find insertion point", "bisect", "bisect_left(a, x)"],
        ["Memoize", "functools.lru_cache", "@lru_cache(None)"],
        ["Cartesian product", "itertools.product", "product(a, b)"]
      ]),
      F("One line of stdlib beats twenty lines of hand-rolled code — and is less likely to be wrong.")
    ],
    [
      { question: "How do you get the 3 most frequent elements with Counter?", hint: "There's a method for this.", answer: "Counter(data).most_common(3)." },
      { question: "heapq gives you a min-heap. How do you get a max-heap?", hint: "You can negate.", answer: "Push negated values (-x) and negate when popping." },
      { question: "What does bisect_left([1,3,3,5], 3) return and why?", hint: "It's the leftmost insertion point.", answer: "1 — the index of the first 3." }
    ],
    { title: "Top-K with heapq", prompt: "Write top_k(nums, k) that returns the k largest numbers using a heap of size k.", starter: "from heapq import heappush, heappop, heapify\n\ndef top_k(nums, k):\n    return []  # your code" },
    ["kth-largest-element", "top-k-frequent-elements"],
    ["heap"],
    ["big-o-basics"]
  ),
  lesson(
    "arrays-intro",
    "Arrays & Lists",
    "arrays",
    "arrays",
    "📊",
    "The dynamic array — indexing, appending, slicing, and where its O(n) operations hide.",
    14,
    35,
    [
      P("A Python **list** is a dynamic array: contiguous storage with O(1) access by index. It's the backbone of most DSA problems — every \"array\" problem is really a list problem."),
      CALL("info", "Why does it exist?", "Arrays give you the two superpowers algorithms need most: **random access** (jump to any position in O(1)) and **cache-friendly sequential scans**. The price: insertions and deletions in the middle are O(n)."),
      H("The cost model you must internalize"),
      T(["Operation", "Python", "Cost"], [
        ["Index / assign", "a[i] = x", "O(1)"],
        ["Append", "a.append(x)", "O(1) amortized"],
        ["Pop from end", "a.pop()", "O(1)"],
        ["Insert middle", "a.insert(i, x)", "O(n)"],
        ["Delete middle", "del a[i]", "O(n)"],
        ["Membership", "x in a", "O(n)"],
        ["Slice copy", "a[i:j]", "O(j - i)"]
      ]),
      C(`nums = [3, 1, 4, 1, 5]
nums.append(9)            # O(1)
nums.sort()               # O(n log n), in place
nums[2]                   # 4 — O(1) random access
nums[::-1]                # reversed copy, O(n)
first, *rest = nums       # unpacking`),
      W("**Common mistakes:** `x in list` inside a loop turns O(n) into O(n²); mutating a list while iterating (iterate over a copy); confusing `nums[i:j]` (copy) with `nums[i:j] = ...` (in-place replace)."),
      EX("The classic \"is x present\" trap:", `# Slow: O(n²) — scanning for each query
for q in queries:
    if q in nums:          # O(n) each → total O(n·m)

# Fast: build a set once
seen = set(nums)           # O(n)
for q in queries:
    if q in seen:          # O(1) each`),
      F("Random access is free; shifts are expensive. Design loops that scan forward and never delete from the middle.")
    ],
    [
      { question: "Why is inserting at the front of a list O(n)?", hint: "What has to happen to all other elements?", answer: "Every element must shift one slot to the right to make room — n moves." },
      { question: "What's the complexity of nums.sort() and nums[::-1]?", hint: "One is comparison-based sorting.", answer: "sort() is O(n log n); slicing a reverse copy is O(n)." },
      { question: "When is 'x in list' acceptable?", hint: "Think about how often you call it.", answer: "For a one-off check it's fine (O(n)); inside a loop it becomes a quadratic trap — use a set instead." }
    ],
    { title: "Two-pointer scan", prompt: "Given a sorted list, return True if any two numbers sum to a target — in one pass with two pointers, no nested loop.", starter: "def has_pair(nums, target):\n    left, right = 0, len(nums) - 1\n    while left < right:\n        pass  # your code\n    return False" },
    ["two-sum", "best-time-to-buy-and-sell-stock", "maximum-subarray"],
    ["two-pointers"],
    ["python-collections", "big-o-basics"]
  ),
  lesson(
    "prefix-sum",
    "Prefix Sum",
    "arrays",
    "arrays",
    "➕",
    "Precompute cumulative sums to answer range-sum queries in O(1).",
    12,
    35,
    [
      P("A **prefix sum** array stores running totals: `pref[i] = sum(nums[0..i-1])`. Once built, the sum of any subarray `nums[l..r]` is `pref[r+1] - pref[l]` — an O(1) answer to a question that would otherwise take O(n)."),
      CALL("info", "Why does it exist?", "Range-sum questions repeat the same expensive addition over and over. Prefix sums **precompute once, query forever** — the canonical example of trading a little setup for massive query speed."),
      C(`nums = [3, 1, 4, 1, 5]
pref = [0]
for x in nums:
    pref.append(pref[-1] + x)
# pref = [0, 3, 4, 8, 9, 14]

def range_sum(l, r):      # inclusive
    return pref[r + 1] - pref[l]

range_sum(1, 3)           # 1+4+1 = 6 ✅`),
      EX("Subarray sum equals k uses this idea:", `# sum of nums[i..j] == k  ⇔  pref[j+1] - pref[i] == k
# With a hash map of prefix sums seen so far, count matches in one pass.`),
      W("**Common mistakes:** off-by-one — `pref[i]` covers the first i elements, so sum(0..r) is `pref[r+1]`; forgetting the leading 0 (which makes `pref[0]=0` represent the empty prefix); mutating nums after building pref."),
      T(["Query", "Formula"], [
        ["Sum nums[l..r]", "pref[r+1] - pref[l]"],
        ["Sum nums[0..r]", "pref[r+1]"],
        ["Subarray sum == k count", "map of prefix counts"],
        ["Product except self", "prefix × suffix products"]
      ]),
      F("Build once O(n), query O(1) — every repeated range question is a prefix-sum disguise.")
    ],
    [
      { question: "Why does pref need a leading 0?", hint: "What does pref[0] represent?", answer: "It represents the sum of zero elements — without it, range_sum(0, r) would be pref[r+1] - pref[0] where pref[0] = nums[0], double-counting." },
      { question: "What's the total cost of answering 1000 range-sum queries on a 10⁵ array with prefix sums?", hint: "Build once, query cheap.", answer: "O(n) build + O(1) per query → about 10⁵ + 1000 operations, instead of 10⁸." }
    ],
    { title: "Range sum service", prompt: "Write a class/closure that precomputes prefix sums and answers inclusive range-sum queries in O(1).", starter: "def make_range_summer(nums):\n    pref = []\n    # build prefix\n    def query(l, r):\n        return 0  # your code\n    return query" },
    ["product-of-array-except-self", "subarray-sum-equals-k", "range-sum-query"],
    ["prefix-sum"],
    ["arrays-intro"]
  ),
  lesson(
    "two-pointers",
    "Two Pointers",
    "arrays",
    "arrays",
    "👆👆",
    "One loop, two indices — turning O(n²) pair searches into O(n) scans.",
    15,
    40,
    [
      P("Two pointers runs **one** loop with **two** indices that move toward each other (or together). It exploits **sorted order** or **monotonic structure** to skip vast regions of the search space."),
      CALL("info", "Why does it exist?", "The naive way to find a pair is nested loops — O(n²). Two pointers notice that when the sum is too small, *every* pair with the left pointer is too small; you can skip them all at once."),
      C(`def pair_sum(nums, target):      # nums sorted
    left, right = 0, len(nums) - 1
    while left < right:
        total = nums[left] + nums[right]
        if total == target:
            return (left, right)
        if total < target:
            left += 1        # sum too small → move left up
        else:
            right -= 1       # sum too big → move right down
    return None`),
      EX("Why skipping is safe:", `nums = [1, 2, 3, 7, 11, 15], target = 9
left=0(1) right=5(15): 16 > 9 → right--
left=0(1) right=4(11): 12 > 9 → right--
left=0(1) right=3(7):  8 < 9 → left++
left=1(2) right=3(7):  9 == 9 ✅
# We never checked pairs like (3, 11) — and never needed to.`),
      W("**Common mistakes:** using two pointers on an **unsorted** array (the skipping argument breaks); moving both pointers on a match (can skip the only valid pair); infinite loops when left never advances past right."),
      T(["Problem shape", "Pointer strategy"], [
        ["Two values sum to target", "converge from both ends (sorted)"],
        ["Remove duplicates in place", "slow = write, fast = scan"],
        ["Container with most water", "move the shorter line inward"],
        ["Palindrome check", "converge from both ends"]
      ]),
      F("When the array is sorted (or sortable), ask: *can I prove some pairs are useless?* If yes — two pointers.")
    ],
    [
      { question: "Why must the array be sorted for the converging pair-sum approach?", hint: "What does sortedness guarantee about moving left/right?", answer: "It guarantees moving left increases the sum and moving right decreases it — so the skip is provably safe. Unsorted, you might skip the answer." },
      { question: "What's the complexity of the two-pointer scan?", hint: "How many times can each pointer move?", answer: "Each pointer moves at most n times, so O(n) total — versus O(n²) for nested loops." }
    ],
    { title: "Move the pointers", prompt: "Given a sorted list, count the number of pairs whose sum is exactly target in O(n) using two pointers.", starter: "def count_pairs(nums, target):\n    left, right = 0, len(nums) - 1\n    count = 0\n    while left < right:\n        pass  # your code\n    return count" },
    ["two-sum", "three-sum", "container-with-most-water", "remove-duplicates-from-sorted-array"],
    ["two-pointers"],
    ["arrays-intro", "sorting-intro"]
  ),
  lesson(
    "sliding-window",
    "Sliding Window",
    "arrays",
    "arrays",
    "🪟",
    "Maintain a window of consecutive elements, updating it in O(1) per step instead of rebuilding.",
    15,
    40,
    [
      P("A **sliding window** keeps a contiguous segment of the array and slides its boundaries. Each step, you add one element on the right and (for fixed-size windows) remove one on the left — O(1) work per position instead of O(k) recomputation."),
      CALL("info", "Why does it exist?", "Whenever the question involves a *contiguous* subarray, rebuilding the window each step is O(n·k) waste. The window turns that into O(n) by **reusing** the previous window's state."),
      C(`# Fixed window of size k — max average
def max_average(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]   # slide: add right, drop left
        best = max(best, window)
    return best / k

# Shrinking window — longest subarray with sum <= limit
left = 0
total = 0
best = 0
for right, x in enumerate(nums):
    total += x
    while total > limit:       # shrink until valid again
        total -= nums[left]
        left += 1
    best = max(best, right - left + 1)`),
      EX("Fixed window animation:", `nums = [1, 12, -5, -6, 50, 3], k = 4
window = [1, 12, -5, -6] sum 2
slide → [12, -5, -6, 50] sum 51   (add 50, drop 1)
slide → [-5, -6, 50, 3]  sum 42   (add 3, drop 12)
best sum = 51 → max average = 12.75`),
      W("**Common mistakes:** using a window when the problem doesn't require contiguity; forgetting to shrink when the window must stay valid (the `while` loop); computing `sum(nums[i:i+k])` inside the loop — that's the O(n·k) trap you're avoiding."),
      T(["Kind of window", "When", "Pattern"], [
        ["Fixed size k", "\"subarray of length exactly k\"", "add right, drop left"],
        ["Shrinking", "\"longest subarray satisfying X\"", "grow right, shrink while invalid"],
        ["Max in window", "\"maximum of each window\"", "monotonic deque"]
      ]),
      F("Contiguous + repeated recomputation → slide. Add the newcomer, drop the leaver, done.")
    ],
    [
      { question: "When is the while-shrink loop needed?", hint: "What if the window can never be invalid?", answer: "Only when validity is a constraint — e.g. sum ≤ limit. If any window is valid, no shrink loop is needed." },
      { question: "What's the amortized cost of the shrinking while loop?", hint: "How many times can left move?", answer: "Left moves at most n times across the whole run, so the while loop is O(n) total — the whole algorithm stays O(n)." }
    ],
    { title: "Longest valid window", prompt: "Given nums and k, return the length of the longest subarray whose sum is at most k.", starter: "def longest_subarray(nums, k):\n    left, total, best = 0, 0, 0\n    for right, x in enumerate(nums):\n        pass  # your code\n    return best" },
    ["maximum-average-subarray", "longest-substring-without-repeating", "max-sliding-window"],
    ["sliding-window"],
    ["arrays-intro"]
  ),
  lesson(
    "kadane",
    "Kadane's Algorithm",
    "arrays",
    "arrays",
    "🧮",
    "Find the maximum subarray sum in one pass — the classic DP-in-disguise.",
    12,
    40,
    [
      P("Kadane's algorithm finds the **maximum sum of any contiguous subarray** in O(n). The insight: the best subarray *ending at index i* is either `nums[i]` alone, or `nums[i]` extended from the best subarray ending at `i-1`."),
      CALL("info", "Why does it exist?", "The naive solution checks every start/end pair — O(n²). Kadane notices that a negative running sum **can never help a future subarray**, so you reset instead of carrying dead weight."),
      C(`def max_subarray(nums):
    best = current = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)   # start fresh or extend?
        best = max(best, current)
    return best

max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])  # 6`),
      EX("Trace:", `[-2, 1, -3, 4, -1, 2, 1, -5, 4]
current: -2 → 1 → -2 → 4 → 3 → 5 → 6 → 1 → 5
best:    6   (the subarray [4, -1, 2, 1])`),
      W("**Common mistakes:** initializing `current = 0` — the all-negative array then returns 0 instead of the least-negative value; resetting when `current < 0` (works only because `max(x, current+x)` already handles it); tracking the window but forgetting `best`."),
      T(["Variant", "Change"], [
        ["All-negative input", "init current = best = nums[0]"],
        ["Maximum circular subarray", "max(normal, total - min_subarray)"],
        ["Return the subarray itself", "track start/end indices"],
        ["Max product subarray", "track min too (negatives flip)"]
      ]),
      F("\"Extend or restart?\" — if a prefix of your subarray is negative, throw it away. That single rule is the whole algorithm.")
    ],
    [
      { question: "Why must current start at nums[0] rather than 0?", hint: "Consider an all-negative array.", answer: "Starting at 0 makes current = max(0, ...) which returns 0 for all-negative input — but the answer should be the largest negative number." },
      { question: "What is the space complexity?", hint: "How many variables do we keep?", answer: "O(1) — just best and current." }
    ],
    { title: "Kadane variant", prompt: "Return the maximum subarray *and* its start/end indices, not just the sum.", starter: "def max_subarray_range(nums):\n    # returns (best_sum, start, end)\n    return (0, 0, 0)  # your code" },
    ["maximum-subarray", "best-time-to-buy-and-sell-stock"],
    ["greedy", "dynamic-programming"],
    ["arrays-intro", "dp-intro"]
  ),
  lesson(
    "strings-intro",
    "Strings",
    "strings",
    "strings",
    "🔤",
    "Immutability, slicing, frequency counting, and the string algorithms that recur in interviews.",
    12,
    30,
    [
      P("Strings are **immutable sequences of characters**. Every \"modification\" creates a new string — which matters for both correctness and complexity."),
      C(`s = "interview"
s[0]               # 'i'
s[::-1]            # 'weivretni' — reversed copy
s.upper(), s.lower()
" ".join(["a", "b"])     # 'a b'
s.split("e")       # ['int', 'rvi', 'w']
s.count("e")       # 2

# Character frequencies — the single most useful trick
from collections import Counter
Counter(s)         # Counter({'i': 2, 'e': 2, ...})`),
      CALL("info", "Why does it exist?", "String problems are array problems with three twists: **immutability** (no in-place edits), **character frequencies** (a tiny 26-slot alphabet for lowercase), and **substring structure** (prefixes, suffixes, palindromes)."),
      W("**Common mistakes:** building strings with `+` in a loop (O(n²) — use join); forgetting strings are immutable when a problem implies in-place; treating 'a' and 'A' as equal when case matters."),
      EX("Anagram check — the frequency trick:", `from collections import Counter
Counter("listen") == Counter("silent")   # True — same multiset of chars`),
      T(["Technique", "Use case"], [
        ["Counter / 26-count array", "anagrams, frequency"],
        ["Two pointers", "palindromes, reverse in place (as list)"],
        ["Sliding window", "longest substring with property"],
        ["Prefix hashing / trie", "prefix search"]
      ]),
      F("String ≠ char array: you read freely, but every write copies. Plan around that.")
    ],
    [
      { question: "Why is building a string with += in a loop O(n²)?", hint: "What happens on each append?", answer: "Each += allocates a brand-new string copying everything so far — total copies are 1+2+...+n = O(n²). join() precomputes the size and copies once." },
      { question: "How would you reverse a string in O(1) space?", hint: "Strings are immutable — what's the workaround?", answer: "Convert to a list, swap with two pointers, then ''.join(...). The reversal itself uses O(1) extra space beyond the list." }
    ],
    { title: "Palindromic checker", prompt: "Write is_palindrome(s) that ignores spaces and case, using two pointers.", starter: "def is_palindrome(s):\n    left, right = 0, len(s) - 1\n    while left < right:\n        pass  # your code\n    return True" },
    ["valid-palindrome", "valid-anagram", "longest-substring-without-repeating"],
    ["two-pointers", "hash-map", "sliding-window"],
    ["arrays-intro"]
  ),
  lesson(
    "string-patterns",
    "String Patterns",
    "strings",
    "strings",
    "🧵",
    "Anagrams, palindromes, substrings and the decision rules for choosing the right technique.",
    12,
    35,
    [
      P("Most string problems are one of a handful of **shapes**. Identify the shape first, and the technique follows:"),
      T(["Shape", "Tell-tale phrase", "Technique"], [
        ["Anagram", "\"same letters, different order\"", "frequency map / sort"],
        ["Palindrome", "\"reads the same backwards\"", "two pointers from ends"],
        ["Substring / window", "\"longest substring with...\"", "sliding window"],
        ["Prefix queries", "\"starts with\", many queries", "trie"],
        ["Edit distance", "\"minimum operations to transform\"", "DP"]
      ]),
      C(`# Palindrome via two pointers
def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return False
        left += 1
        right -= 1
    return True

# Group anagrams via sorted key
groups = {}
for word in strs:
    groups.setdefault("".join(sorted(word)), []).append(word)`),
      CALL("tip", "Why it exists", "Interviewers rarely invent new string problems — they combine these shapes. Naming the shape out loud (\"this is a sliding-window longest-substring problem\") is half the interview answer."),
      W("**Common mistakes:** using a set for anagram checks (loses counts — 'aab' vs 'abb'); palindrome checks that ignore the middle element; substring problems solved by slicing instead of sliding."),
      F("Frequency → Counter. Palindrome → pointers. Substring → window. Prefix → trie. Transform → DP.")
    ],
    [
      { question: "Why does set(s) == set(t) fail as an anagram check?", hint: "Counts vs presence.", answer: "'aab' and 'abb' have the same set {a, b} but different frequencies — anagrams need equal counts, so Counter (or sorted) is required." },
      { question: "A problem asks for the longest substring with at most k distinct characters. Which shape and technique?", hint: "Substring + longest.", answer: "Sliding window (shrinking when distinct > k)." }
    ],
    { title: "Shape sorter", prompt: "Write a function that takes a problem description string and returns the technique you'd use ('window', 'pointers', 'counter', 'dp', or 'trie') based on keywords." },
    ["group-anagrams", "longest-substring-without-repeating", "valid-palindrome"],
    ["sliding-window", "hash-map", "two-pointers"],
    ["strings-intro"]
  ),
  lesson(
    "hashing-intro",
    "Hashing",
    "hashing",
    "python",
    "🗂️",
    "The O(1) lookup superpower — how hash tables work and what they cost.",
    14,
    40,
    [
      P("A **hash table** (Python's `dict` and `set`) maps keys to values using a **hash function** — a number computed from the key that determines where it lives. Lookup, insert and delete all become O(1) on average."),
      CALL("info", "Why does it exist?", "\"Have I seen this before?\" is the most common question in DSA. A list answers it in O(n) per query; a hash table answers in O(1) — the difference between O(n²) and O(n) algorithms."),
      H("How it works"),
      P("The hash function turns the key into a bucket index. Collisions (two keys, same bucket) are resolved with chaining. Python's dicts are highly optimized open-addressing tables; you never manage this — you just enjoy the speed."),
      C(`seen = {}                    # dict
seen["ada"] = 36
"ada" in seen                # O(1)
seen.get("grace", 0)         # 0 — safe lookup

visited = set()              # set — just keys, no values
visited.add(5)
5 in visited                 # O(1)

# When the key is a composite value
pairs = {(1, 2): "a"}        # tuples are hashable — lists are not`),
      W("**Common mistakes:** using a list as a dict key (unhashable — use a tuple); relying on insertion order for logic that should use values; forgetting that `dict.get(k, default)` is safer than `dict[k]` when the key may be missing."),
      EX("The canonical trade:", `# Before hashing: O(n) per check → O(n²) total
for x in nums:
    if target - x in nums: ...

# After: O(1) per check → O(n) total
seen = set(nums)
for x in nums:
    if target - x in seen: ...`),
      T(["Structure", "Best for"], [
        ["set", "membership, uniqueness"],
        ["dict", "key → value lookup"],
        ["Counter", "frequency counting"],
        ["defaultdict", "missing keys default to a value"]
      ]),
      F("Hash tables trade memory for time: O(n) space buys O(1) average lookups. That's almost always a good deal.")
    ],
    [
      { question: "Why can't a list be a dict key?", hint: "Hashability and mutability.", answer: "Keys must be hashable and lists are mutable — a list's hash would change when its contents change, breaking lookups. Tuples are immutable, so they're hashable." },
      { question: "What's the worst-case for hash table operations?", hint: "Think collisions.", answer: "If every key collides into one bucket, lookups degrade to O(n). Python's hash randomization makes this practically impossible for strings/ints." }
    ],
    { title: "First duplicate", prompt: "Given a list, return the first value that appears more than once, using a set — O(n).", starter: "def first_duplicate(nums):\n    seen = set()\n    for x in nums:\n        pass  # your code\n    return None" },
    ["two-sum", "valid-anagram", "majority-element"],
    ["hash-map", "hash-set"],
    ["python-collections"]
  ),
  lesson(
    "hash-map",
    "Hash Map Pattern",
    "hashing",
    "python",
    "🗺️",
    "The value→index and value→count patterns that solve most \"seen before\" problems.",
    12,
    35,
    [
      P("Two hash-map patterns dominate interviews: **value → index** (remember where I saw it) and **value → count** (how many times did I see it). Both are one-pass O(n)."),
      C(`# Pattern 1: value → index (Two Sum)
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i

# Pattern 2: value → count (frequencies)
from collections import Counter
counts = Counter(nums)
most_common = counts.most_common(1)[0]   # (value, count)`),
      CALL("info", "Why does it exist?", "The map remembers everything you've seen **for free** as you scan. Problems that look like \"find a pair\" are really \"ask the past about the present\" — and the map is your memory."),
      W("**Common mistakes:** checking the map for x itself (allowing self-pairing — `[3,3]` with target 6); recording the value before checking the complement; using a set when you need the index back."),
      EX("Same idea, counting subarrays:", `# prefix-sum counts: how many subarrays sum to k
counts = {0: 1}
total = 0
for x in nums:
    total += x
    # subarrays ending here that sum to k
    answer += counts.get(total - k, 0)
    counts[total] = counts.get(total, 0) + 1`),
      F("Ask yourself: *do I need to remember values, or count them?* index-map for the first, counter for the second.")
    ],
    [
      { question: "In Two Sum, why do you check the map before inserting the current value?", hint: "What would happen with [3, 3] and target 6?", answer: "Inserting first would let an element pair with itself — index 0 would match complement 3 immediately. Check-then-insert guarantees distinct elements." },
      { question: "When do you need a dict instead of a set?", hint: "Sets only answer 'seen?'.", answer: "When you need the *index*, the *count*, or any associated data — a set only tells you presence." }
    ],
    { title: "Majority vote", prompt: "Given nums where one element appears more than n/2 times, return it — using a Counter (or Boyer-Moore).", starter: "from collections import Counter\n\ndef majority(nums):\n    return None  # your code" },
    ["two-sum", "majority-element", "subarray-sum-equals-k", "top-k-frequent-elements"],
    ["hash-map"],
    ["hashing-intro"]
  ),
  lesson(
    "hash-set",
    "Hash Set Pattern",
    "hashing",
    "python",
    "🪪",
    "Uniqueness and membership — when a set is the whole solution.",
    10,
    25,
    [
      P("A **set** is a dict without values: O(1) add, O(1) membership, automatic deduplication. When a problem mentions *unique*, *distinct*, *seen before*, or *no repeats*, a set is usually the answer."),
      C(`seen = set()
for x in nums:
    if x in seen:      # duplicate detected
        return x
    seen.add(x)

# Dedupe preserving order
unique = list(dict.fromkeys(nums))   # dict remembers insertion order`),
      CALL("tip", "Why it exists", "Sets are the simplest possible 'have I seen this?' machine. They also power dedup, difference, intersection and union in one line."),
      EX("Set algebra:", `a = {1, 2, 3}
b = {2, 3, 4}
a & b    # {2, 3} intersection
a | b    # {1, 2, 3, 4} union
a - b    # {1} difference`),
      W("**Common mistakes:** using a list for dedup (`x not in result` is O(n²)); assuming sets preserve order (they don't — use dict.fromkeys); forgetting sets only hold hashable values."),
      F("Seen-before → set. Unique values → set. Order-preserving dedup → dict.fromkeys.")
    ],
    [
      { question: "How would you return all elements that appear in both of two lists, without duplicates?", hint: "Set intersection.", answer: "set(a) & set(b) — O(n+m)." },
      { question: "Why is dedup with 'if x not in result' slow?", hint: "What does the membership check cost?", answer: "'not in' on a list is O(n), and you do it n times → O(n²). A set makes membership O(1)." }
    ],
    { title: "Contains duplicate", prompt: "Given nums, return True if any value appears at least twice, else False — O(n).", starter: "def has_duplicate(nums):\n    return False  # your code" },
    ["longest-consecutive-sequence", "valid-anagram"],
    ["hash-set"],
    ["hashing-intro"]
  ),
  lesson(
    "linked-lists-intro",
    "Linked Lists",
    "linked-lists",
    "linked-lists",
    "🔗",
    "Nodes and pointers — where O(1) insertion beats arrays, and where arrays win back.",
    14,
    35,
    [
      P("A linked list stores elements in **nodes**, each pointing to the next. There's no contiguous memory — just a chain of pointers. Python has no built-in linked list, so problems define a `ListNode` class and you operate on it directly."),
      C(`class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

# Build 1 → 2 → 3
head = ListNode(1)
head.next = ListNode(2)
head.next.next = ListNode(3)

# Traverse
node = head
while node:
    print(node.val)
    node = node.next`),
      CALL("info", "Why does it exist?", "Linked lists make **insertion and deletion at the head** O(1) — no shifting. The cost: no random access (finding element i is O(n)) and a pointer of overhead per element."),
      T(["Operation", "Array (list)", "Linked list"], [
        ["Access by index", "O(1)", "O(n)"],
        ["Insert at head", "O(n)", "O(1)"],
        ["Insert at tail (known)", "O(1) amortized", "O(1) with tail ptr"],
        ["Delete known node", "O(n) shift", "O(1)"],
        ["Memory per element", "small", "+ pointer"]
      ]),
      W("**Common mistakes:** losing the head (always keep a reference); dereferencing None (`node.next` when node is None); mutating the input when the problem expects a fresh list; missing the difference between *changing a pointer* and *changing a value*."),
      EX("Reverse in place — the three-pointer dance:", `def reverse(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next     # save the way forward
        cur.next = prev    # flip the arrow
        prev = cur         # advance
        cur = nxt
    return prev            # new head`),
      F("Pointers are arrows, not values. Draw the picture — linked-list bugs are almost always picture bugs.")
    ],
    [
      { question: "Why is inserting at the head of a linked list O(1) but O(n) for an array?", hint: "What does each structure have to move?", answer: "A linked list only rewires the new node's pointer (O(1)). An array must shift every element right to free slot 0 (O(n))." },
      { question: "Why does traversal need a separate 'current' variable?", hint: "What happens to head if you advance it?", answer: "Advancing head destroys your only reference to the list start — you'd never find the beginning again." }
    ],
    { title: "Build and print", prompt: "Write a function list_to_ll(values) that builds a linked list from a Python list and returns its head.", starter: "def list_to_ll(values):\n    head = None\n    # your code\n    return head" },
    ["reverse-linked-list", "middle-of-linked-list", "merge-two-sorted-lists"],
    [],
    ["python-collections"]
  ),
  lesson(
    "fast-slow-pointers",
    "Fast & Slow Pointers",
    "linked-lists",
    "linked-lists",
    "🐢🐇",
    "The tortoise and hare — detecting cycles and finding middles without extra memory.",
    12,
    35,
    [
      P("Two pointers move at **different speeds** — typically 1 step and 2 steps. When the fast pointer laps the slow one, you've found a **cycle**; when the fast one hits the end, the slow one is at the **middle**."),
      CALL("info", "Why does it exist?", "Detecting a cycle naively needs a visited set — O(n) memory. Floyd's algorithm uses **two pointers and zero extra space**, and its correctness proof is a classic interview discussion."),
      C(`def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next        # 1 step
        fast = fast.next.next   # 2 steps
        if slow is fast:        # lapped → cycle!
            return True
    return False                # fast hit the end → no cycle

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow                 # exactly the middle`),
      EX("Why the hare always catches the tortoise:", `Inside a cycle of length L, each step the hare gains 1 on the tortoise.
The gap starts at some d < L; after d steps the hare is exactly
behind the tortoise — collision guaranteed, no matter the cycle shape.`),
      W("**Common mistakes:** not checking `fast.next` before `fast.next.next` (AttributeError on None); comparing values instead of node identity (`is`, not `==`); assuming the cycle starts at the head."),
      T(["Problem", "Trick"], [
        ["Cycle detection", "1x and 2x, meet → cycle"],
        ["Middle element", "1x and 2x, fast ends → slow is middle"],
        ["Cycle entry point", "reset one to head, both 1x"],
        ["Kth from end", "advance one by k, then both"]
      ]),
      F("Different speeds, same track: speed difference turns 'will we meet?' into a simple chase.")
    ],
    [
      { question: "Why compare nodes with `is` rather than `==` in cycle detection?", hint: "Identity vs equality.", answer: "Two distinct nodes can have equal values; the cycle is about *revisiting the same node object*, which only `is` detects." },
      { question: "What's the space complexity of Floyd's algorithm?", hint: "How much extra memory?", answer: "O(1) — just two pointers." }
    ],
    { title: "Detect the cycle", prompt: "Given head, return the node where the cycle begins, or None. Use Floyd's algorithm with O(1) space.", starter: "def cycle_start(head):\n    slow = fast = head\n    # phase 1: detect\n    # phase 2: find entry\n    return None" },
    ["linked-list-cycle", "middle-of-linked-list"],
    ["fast-slow-pointers"],
    ["linked-lists-intro"]
  ),
  lesson(
    "stack-intro",
    "Stacks",
    "stacks-queues",
    "stack",
    "🗃️",
    "LIFO — push, pop, peek — and the problems where 'most recent first' is the answer.",
    12,
    30,
    [
      P("A **stack** is LIFO: the last item pushed is the first popped. Python lists make perfect stacks — `append` is push, `pop()` is pop, `[-1]` is peek."),
      C(`stack = []
stack.append(1)     # push
stack.append(2)
top = stack[-1]     # peek → 2
stack.pop()         # pop → 2`),
      CALL("info", "Why does it exist?", "Some processes are naturally *nested*: matching brackets, undo history, function calls, parsing. A stack is the exact data structure for 'the most recent thing is the most relevant thing'."),
      EX("Balanced parentheses — the canonical stack problem:", `def is_balanced(s):
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs.values():
            stack.append(ch)          # opening → push
        elif ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False          # mismatched close
    return not stack                  # nothing left open`),
      W("**Common mistakes:** popping from an empty stack (check first); forgetting that nested structures need *order* — a counter alone can't verify '([)]' is invalid; using a queue when the problem needs the most-recent item."),
      T(["Problem", "Stack role"], [
        ["Parentheses", "match closers to openers"],
        ["Undo / history", "most recent action"],
        ["Monotonic stack", "next greater/smaller element"],
        ["DFS (iterative)", "frontier of nodes"]
      ]),
      F("LIFO = 'undo', 'nesting', 'most recent'. When the answer needs the *latest* thing, reach for a stack.")
    ],
    [
      { question: "Why can't a simple counter verify balanced brackets?", hint: "Try '([)]'.", answer: "A counter only checks totals, not *order* — '([)]' has equal opens/closes but is invalid because ')' closes '(' before ']' closes '['." },
      { question: "What are push, pop and peek, and their costs?", hint: "Python list operations.", answer: "append (push) O(1) amortized, pop() O(1), peek via [-1] O(1)." }
    ],
    { title: "Valid parens", prompt: "Write is_valid(s) for parentheses, brackets and braces — return True if well-formed.", starter: "def is_valid(s):\n    stack = []\n    for ch in s:\n        pass  # your code\n    return len(stack) == 0" },
    ["valid-parentheses", "min-stack"],
    ["stack"],
    ["python-collections"]
  ),
  lesson(
    "queue-intro",
    "Queues & Deques",
    "stacks-queues",
    "stack",
    "🚶",
    "FIFO with deque — BFS's best friend.",
    10,
    25,
    [
      P("A **queue** is FIFO: first in, first out. Python's `collections.deque` gives O(1) operations on both ends — the list's `pop(0)` is O(n), so never use it as a queue."),
      C(`from collections import deque
q = deque()
q.append(1)         # enqueue at right
q.append(2)
front = q.popleft()  # dequeue from left → 1 (O(1))
q.appendleft(0)     # also O(1) — deques do both ends`),
      CALL("info", "Why does it exist?", "Breadth-first search processes nodes **level by level** — exactly the order a queue delivers. Scheduling, streaming, and 'oldest first' systems all use FIFO."),
      EX("BFS skeleton:", `def bfs(start, neighbors):
    from collections import deque
    q = deque([start])
    visited = {start}
    while q:
        node = q.popleft()
        for nxt in neighbors(node):
            if nxt not in visited:
                visited.add(nxt)
                q.append(nxt)`),
      W("**Common mistakes:** using list.pop(0) as dequeue — O(n) each, O(n²) total; forgetting the visited set (infinite loops on cycles); confusing popleft with pop (LIFO vs FIFO)."),
      T(["Structure", "Order", "Best for"], [
        ["Stack (list)", "LIFO", "nesting, undo, DFS"],
        ["Queue (deque)", "FIFO", "BFS, scheduling"],
        ["Deque", "both", "sliding windows, palindrome from ends"]
      ]),
      F("FIFO = 'levels', 'rounds', 'oldest first'. BFS without a queue is like DFS without a stack.")
    ],
    [
      { question: "Why is list.pop(0) slow?", hint: "What must happen to the remaining elements?", answer: "Every remaining element shifts left by one — O(n) per pop, O(n²) total for n pops." },
      { question: "When does BFS need a visited set?", hint: "What if the graph has a cycle?", answer: "Without it, cycles cause infinite revisits. Even in trees it prevents re-enqueuing shared nodes." }
    ],
    { title: "Rotate the queue", prompt: "Given a list, rotate it k positions to the left using a deque in O(n).", starter: "from collections import deque\n\ndef rotate_left(nums, k):\n    dq = deque(nums)\n    # your code\n    return list(dq)" },
    ["binary-tree-level-order", "number-of-islands"],
    ["queue", "bfs"],
    ["stack-intro"]
  ),
  lesson(
    "monotonic-stack",
    "Monotonic Stack",
    "stacks-queues",
    "stack",
    "📉",
    "Next greater / next smaller element — the stack that stays sorted.",
    15,
    45,
    [
      P("A **monotonic stack** keeps its elements in sorted order (increasing or decreasing) as you push. It answers *'what's the next greater element to the right?'* for every index in O(n) — the naive answer is O(n²)."),
      C(`def next_greater(nums):
    """For each index, the next index to the right with a bigger value."""
    stack = []                 # holds indices, values decreasing
    result = [-1] * len(nums)
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            result[stack.pop()] = i    # x is their next greater
        stack.append(i)
    return result

next_greater([2, 1, 4, 3])   # [2, 2, -1, -1]`),
      CALL("info", "Why does it exist?", "Naively, each element scans right — O(n²). The insight: when a bigger element arrives, it *answers* every smaller element still waiting, and those get popped forever. Each element enters and leaves the stack once → O(n)."),
      EX("Trace:", `nums = [2, 1, 4, 3]
i=0: stack=[0]
i=1: 1 < 2 → stack=[0, 1]
i=2: 4 > 1 → pop 1, answer[1]=2; 4 > 2 → pop 0, answer[0]=2; stack=[2]
i=3: 3 < 4 → stack=[2, 3]
result = [2, 2, -1, -1]`),
      W("**Common mistakes:** popping with `<=` instead of `<` (or vice versa) — this decides whether equal values count; storing values instead of indices; forgetting the -1 default for elements with no greater neighbor."),
      T(["Variant", "Condition"], [
        ["Next greater (right)", "pop while top < x"],
        ["Next smaller (right)", "pop while top > x"],
        ["Previous greater (left)", "scan reversed, same rule"],
        ["Daily temperatures", "distance instead of index"]
      ]),
      F("When every element needs 'the next bigger/smaller thing', the monotonic stack answers all of them in one pass.")
    ],
    [
      { question: "Why is the total work O(n) even with the inner while loop?", hint: "How many times can each element be popped?", answer: "Each element is pushed once and popped at most once — so total pops across the whole run ≤ n." },
      { question: "What changes to find the *previous* greater element?", hint: "Direction.", answer: "Scan the array from right to left (or reverse the result), keeping the same decreasing-stack rule." }
    ],
    { title: "Daily temperatures", prompt: "Given daily temperatures, return for each day how many days until a warmer day (0 if none).", starter: "def daily_temperatures(temps):\n    stack = []\n    result = [0] * len(temps)\n    for i, t in enumerate(temps):\n        pass  # your code\n    return result" },
    ["daily-temperatures", "max-sliding-window", "largest-rectangle-in-histogram"],
    ["monotonic-stack", "stack"],
    ["stack-intro"]
  ),
  lesson(
    "priority-queue",
    "Priority Queue & Heap",
    "stacks-queues",
    "heap",
    "⛰️",
    "Always pop the most important item — the heap in heapq.",
    12,
    35,
    [
      P("A **priority queue** pops items by *priority* rather than arrival order. Python's `heapq` implements a min-heap: `heappop` always returns the smallest element, in O(log n)."),
      C(`from heapq import heappush, heappop, heapify, heapreplace

heap = []
heappush(heap, 5)
heappush(heap, 1)
heappush(heap, 3)
heappop(heap)          # 1 — always the smallest

# Max-heap via negation
max_heap = []
heappush(max_heap, -x)          # store negatives
largest = -heappop(max_heap)

# Heapify an existing list in O(n)
nums = [4, 1, 7, 3]
heapify(nums)`),
      CALL("info", "Why does it exist?", "Sometimes you don't need everything sorted — just the **best k** items or the *next* task. A heap delivers the top item in O(log n) while a full sort costs O(n log n) up front."),
      EX("Top-K in O(n log k):", `def top_k(nums, k):
    heap = []
    for x in nums:
        heappush(heap, x)
        if len(heap) > k:
            heappop(heap)      # evict the smallest → keep k largest
    return heap`),
      W("**Common mistakes:** forgetting heapq is a **min**-heap (negate for max); modifying heap contents after push without re-heapifying; using a list and calling min() each time — O(n) per pop."),
      T(["Operation", "Cost"], [
        ["heappush / heappop", "O(log n)"],
        ["peek (heap[0])", "O(1)"],
        ["heapify(list)", "O(n)"],
        ["heapreplace", "O(log n)"]
      ]),
      F("Sort gives you everything, ordered. The heap gives you *just enough* — the top, again and again.")
    ],
    [
      { question: "How do you get a max-heap from heapq?", hint: "Numbers have a sign.", answer: "Negate values on push and negate on pop — heapq stays a min-heap but you read it as a max-heap." },
      { question: "Why is heapify O(n) when sorting is O(n log n)?", hint: "What does each guarantee?", answer: "Heapify only establishes the heap invariant (parent ≤ children) — much weaker than full sorted order, so it's faster." }
    ],
    { title: "Kth largest", prompt: "Given nums and k, return the kth largest element using a heap of size k.", starter: "from heapq import heappush, heappop\n\ndef kth_largest(nums, k):\n    heap = []\n    for x in nums:\n        pass  # your code\n    return heap[0]" },
    ["kth-largest-element", "k-closest-points-to-origin", "top-k-frequent-elements"],
    ["heap"],
    ["python-collections", "big-o-basics"]
  ),
  lesson(
    "recursion-intro",
    "Recursion",
    "recursion",
    "recursion",
    "🪞",
    "Base case + recursive case — solving a problem by solving a smaller version of itself.",
    15,
    40,
    [
      P("**Recursion** is when a function calls itself. Every recursive function needs two parts: a **base case** (when to stop) and a **recursive case** (how to shrink the problem). The call stack keeps track of where each call left off."),
      C(`def factorial(n):
    if n <= 1:          # base case — stop
        return 1
    return n * factorial(n - 1)   # recursive case — shrink

def fibonacci(n):
    if n < 2:           # base cases
        return n
    return fibonacci(n - 1) + fibonacci(n - 2)`),
      CALL("info", "Why does it exist?", "Some structures are *defined recursively* — trees, nested lists, divide-and-conquer. Recursion mirrors the structure, so the code writes itself: 'solve the left, solve the right, combine.'"),
      H("The call stack"),
      P("Each call pauses with its own local variables, then resumes after the inner call returns. Trace `factorial(3)`: `factorial(3) → 3 · factorial(2) → 2 · factorial(1) → 1`. The unwinding multiplies: 1 → 2 → 6."),
      W("**Common mistakes:** missing the base case (infinite recursion → RecursionError); forgetting to *return* the recursive result; naive fibonacci is O(2ⁿ) because the same subproblems recompute — memoize."),
      EX("Think recursively — 'what's the answer for n, given the answer for n-1?'", `def sum_to(n):
    if n == 0:
        return 0
    return n + sum_to(n - 1)`),
      T(["Component", "Question to answer"], [
        ["Base case", "What input needs no recursion?"],
        ["Recursive case", "How does this input reduce to a smaller one?"],
        ["Combining", "How do sub-answers build the final answer?"]
      ]),
      F("Trust the recursion: assume the smaller call works, then combine. Check the base case first, always.")
    ],
    [
      { question: "Why is naive fibonacci O(2ⁿ)?", hint: "Draw the recursion tree for fib(5).", answer: "fib(n) calls fib(n-1) and fib(n-2), each calling two more... the tree has ~2ⁿ nodes, and most subproblems are computed many times. Memoization collapses it to O(n)." },
      { question: "What happens without a base case?", hint: "The stack.", answer: "Infinite recursion until Python raises RecursionError — the call stack fills up." }
    ],
    { title: "Recursive reverse", prompt: "Write reverse(s) recursively: reverse(s) = reverse(s[1:]) + s[0].", starter: "def reverse(s):\n    if len(s) <= 1:\n        return s\n    return s  # your code" },
    ["fibonacci-number", "climbing-stairs", "reverse-linked-list"],
    ["recursion"],
    ["python-functions"]
  ),
  lesson(
    "backtracking-intro",
    "Backtracking",
    "recursion",
    "recursion",
    "🌲",
    "Explore a decision tree, and when a branch fails — backtrack and try another.",
    15,
    45,
    [
      P("**Backtracking** is recursion over *choices*: at each step you try an option, recurse, then **undo** (pop) and try the next. It explores a decision tree whose leaves are complete solutions."),
      C(`def subsets(nums):
    result = []
    def backtrack(start, path):
        result.append(path[:])          # snapshot the current subset
        for i in range(start, len(nums)):
            path.append(nums[i])        # choose
            backtrack(i + 1, path)      # explore
            path.pop()                  # un-choose (backtrack!)
    backtrack(0, [])
    return result`),
      CALL("info", "Why does it exist?", "When a problem asks for *all* combinations, permutations or subsets, brute force over the decision tree is the only way — backtracking makes that exploration clean and memory-frugal."),
      EX("Trace subsets([1,2]):", `[] → [1] → [1,2] → [2]
Each arrow down = choose; each return = pop.
The path[:] copy is essential — without it you'd store
references to the *same mutating list*.`),
      W("**Common mistakes:** forgetting `path[:]` (the live list keeps changing); not popping after the recursive call (state leaks between branches); missing pruning — skip duplicates by sorting first and skipping equal neighbors."),
      T(["Problem", "Decision"], [
        ["Subsets", "include or skip each element"],
        ["Permutations", "which unused element next"],
        ["N-Queens", "which column for this row"],
        ["Combination sum", "which coin value next"]
      ]),
      F("Choose → explore → un-choose. If you don't undo, your branches share state and the tree collapses into nonsense.")
    ],
    [
      { question: "Why do we copy path before appending it?", hint: "What happens to path after return?", answer: "path is a single list reused across branches — by the end it's empty. path[:] snapshots the state at the moment the leaf was reached." },
      { question: "How do you avoid duplicate subsets when nums has repeats?", hint: "Order matters in skipping.", answer: "Sort nums first, then skip an element when it equals its predecessor and the predecessor wasn't chosen." }
    ],
    { title: "Generate parens", prompt: "Given n pairs of parentheses, generate all valid combinations (e.g. n=2 → ['(())', '()()']) using backtracking.", starter: "def generate_parentheses(n):\n    result = []\n    def backtrack(open_count, close_count, path):\n        pass  # your code\n    backtrack(0, 0, \"\")\n    return result" },
    ["generate-parentheses", "letter-combinations-of-a-phone-number", "subsets"],
    ["backtracking"],
    ["recursion-intro"]
  )
];
