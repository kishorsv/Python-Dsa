import type { CheatSheet } from "./types";

export const CHEAT_SHEETS: CheatSheet[] = [
  {
    slug: "python-data-structures",
    title: "Python Data Structures",
    emoji: "🐍",
    description: "Every core Python container at a glance — cost, use case, and the gotcha.",
    sections: [
      {
        title: "The big four",
        body: "Choose the container whose superpower matches the operation you repeat most.",
        columns: [
          ["list", "Ordered · mutable · O(1) index", "Sequences, stacks", "Membership is O(n)"],
          ["tuple", "Ordered · immutable · hashable", "Fixed records, dict keys", "Can't modify"],
          ["set", "Unordered · unique · O(1) in", "Membership, dedup", "No order guarantee"],
          ["dict", "Key→value · O(1) get/set", "Maps, counts, indexes", "Keys must be hashable"]
        ]
      },
      {
        title: "Costs you must know",
        body: "These are the numbers interviewers ask about.",
        columns: [
          ["list[i]", "O(1)", "Random access"],
          ["append / pop()", "O(1) amortized", "Stack ops"],
          ["insert / del middle", "O(n)", "Shifting"],
          ["x in list", "O(n)", "Use a set"],
          ["x in set / dict", "O(1) avg", "Hashing"],
          ["sorted() / .sort()", "O(n log n)", "Timsort"],
          ["len()", "O(1)", "Stored"]
        ]
      },
      {
        title: "The collections module",
        body: "Interview solutions use these constantly.",
        code: `from collections import Counter, defaultdict, deque
Counter(iterable)        # frequency map
Counter(x).most_common(k)  # top k
defaultdict(list)        # auto-initialize missing keys
deque([...])             # O(1) append/pop both ends
deque(maxlen=k)          # sliding buffer, auto-drop oldest`,
        columns: []
      }
    ]
  },
  {
    slug: "big-o-cheatsheet",
    title: "Big-O Cheat Sheet",
    emoji: "📈",
    description: "The growth ladder and how to read complexity out of code.",
    sections: [
      {
        title: "The ladder",
        body: "Fastest → slowest. Constants are dropped; the dominant term wins.",
        columns: [
          ["O(1)", "constant", "dict lookup, array index, arithmetic"],
          ["O(log n)", "logarithmic", "binary search, balanced BST ops"],
          ["O(n)", "linear", "single pass over input"],
          ["O(n log n)", "linearithmic", "merge/quick sort, heapify+sort"],
          ["O(n²)", "quadratic", "nested loops over same input"],
          ["O(2ⁿ)", "exponential", "naive recursion, subsets"]
        ]
      },
      {
        title: "Reading it out of code",
        body: "Count the dominant loop. Nested loops multiply, sequential loops add.",
        code: `# O(n) — one loop
for x in arr: ...

# O(n²) — nested loops over n
for i in range(n):
    for j in range(n): ...

# O(log n) — halving
while n > 1:
    n //= 2

# O(n log n) — divide and conquer
merge_sort(arr)`,
        columns: []
      },
      {
        title: "Common pitfalls",
        body: "",
        columns: [
          ["sorted() inside a loop", "O(n log n) per call — hoist it out"],
          ["x in list inside a loop", "O(n²) total — build a set first"],
          ["string += in a loop", "O(n²) — collect in a list, join"],
          ["list.pop(0)", "O(n) per pop — use deque"]
        ]
      }
    ]
  },
  {
    slug: "array-patterns",
    title: "Array Patterns",
    emoji: "📊",
    description: "The five moves that solve most array problems.",
    sections: [
      {
        title: "The moves",
        body: "Identify the move, then the problem solves itself.",
        columns: [
          ["Two pointers", "Sorted array, find a pair", "Converge from both ends"],
          ["Sliding window", "Contiguous subarray", "Add right, drop left"],
          ["Prefix sum", "Range sums / subarray = k", "pref[r+1] - pref[l]"],
          ["Kadane", "Max subarray sum", "max(x, cur + x)"],
          ["Sort + sweep", "Pairs, intervals, kth", "Sort unlocks the rest"]
        ]
      },
      {
        title: "Sliding window template",
        code: `# Fixed size k
window = sum(nums[:k])
best = window
for i in range(k, len(nums)):
    window += nums[i] - nums[i - k]
    best = max(best, window)

# Shrinking window (longest valid)
left = 0
for right, x in enumerate(nums):
    # add x to window state
    while not valid():
        # remove nums[left]; left += 1
    best = max(best, right - left + 1)`,
        columns: []
      }
    ]
  },
  {
    slug: "string-patterns",
    title: "String Patterns",
    emoji: "🔤",
    description: "Anagrams, palindromes, substrings — match the shape to the technique.",
    sections: [
      {
        title: "Shape → technique",
        columns: [
          ["Anagram", "Counter or sorted key", "Counter(a) == Counter(b)"],
          ["Palindrome", "Two pointers from ends", "Compare inward"],
          ["Longest substring", "Sliding window", "Track window validity"],
          ["Prefix queries", "Trie", "Walk the prefix path"],
          ["Edit distance", "2D DP", "dp[i][j] from three moves"]
        ]
      },
      {
        title: "Frequency tricks",
        body: "For lowercase strings, a 26-slot array beats a Counter in speed and is what interviewers expect for O(1) space (fixed alphabet).",
        code: `def freq(s):
    counts = [0] * 26
    for ch in s:
        counts[ord(ch) - ord('a')] += 1
    return counts`,
        columns: []
      }
    ]
  },
  {
    slug: "tree-traversals",
    title: "Tree Traversals",
    emoji: "🌳",
    description: "The four orders, when to use each, and the iterative versions.",
    sections: [
      {
        title: "The four orders",
        columns: [
          ["Preorder", "node → left → right", "Serialize / copy tree"],
          ["Inorder", "left → node → right", "Sorted order (BST)"],
          ["Postorder", "left → right → node", "Bottom-up DP"],
          ["Level order", "row by row (BFS)", "Shortest path, min depth"]
        ]
      },
      {
        title: "Recursive core",
        code: `def inorder(root):
    if root is None:
        return []
    return inorder(root.left) + [root.val] + inorder(root.right)`,
        columns: []
      },
      {
        title: "Iterative (explicit stack)",
        code: `def inorder_iter(root):
    out, stack, cur = [], [], root
    while stack or cur:
        while cur:
            stack.append(cur)
            cur = cur.left
        cur = stack.pop()
        out.append(cur.val)
        cur = cur.right
    return out`,
        columns: []
      }
    ]
  },
  {
    slug: "graph-algorithms",
    title: "Graph Algorithms",
    emoji: "🕸️",
    description: "BFS, DFS, topo sort, Dijkstra and Union-Find — the five you need.",
    sections: [
      {
        title: "Pick the right one",
        columns: [
          ["BFS", "Shortest path (unweighted), levels", "Queue + visited-at-enqueue"],
          ["DFS", "Connectivity, paths, cycles", "Stack / recursion + visited"],
          ["Topo sort", "Order a DAG (prerequisites)", "Kahn's: in-degree 0 queue"],
          ["Dijkstra", "Shortest path with weights", "Min-heap of (dist, node)"],
          ["Union-Find", "Dynamic connectivity", "find with path compression"]
        ]
      },
      {
        title: "The BFS skeleton",
        code: `from collections import deque
q = deque([start])
visited = {start}
while q:
    node = q.popleft()
    for nxt in adj[node]:
        if nxt not in visited:
            visited.add(nxt)
            q.append(nxt)`,
        columns: []
      },
      {
        title: "Union-Find core",
        code: `def find(parent, x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x

def union(parent, rank, a, b):
    ra, rb = find(parent, a), find(parent, b)
    if ra == rb: return False
    if rank[ra] < rank[rb]: ra, rb = rb, ra
    parent[rb] = ra
    if rank[ra] == rank[rb]: rank[ra] += 1
    return True`,
        columns: []
      }
    ]
  },
  {
    slug: "sorting-cheatsheet",
    title: "Sorting",
    emoji: "🔄",
    description: "The sort algorithms, their costs, and when Python's built-in is enough (almost always).",
    sections: [
      {
        title: "Comparison",
        columns: [
          ["Bubble", "O(n) / O(n²)", "Stable", "Teaching only"],
          ["Selection", "O(n²) / O(n²)", "No", "Teaching only"],
          ["Insertion", "O(n) / O(n²)", "Stable", "Nearly-sorted input"],
          ["Merge", "O(n log n)", "Stable, O(n) space", "Divide & conquer"],
          ["Quick", "O(n log n) / O(n²)", "No, in place", "Fastest in practice"],
          ["Counting", "O(n + k)", "Stable (ints)", "Small integer range"]
        ]
      },
      {
        title: "The rule",
        body: "In an interview, use sorted() / .sort() unless the question is about implementing a sort or the constraints forbid it. Sorting is usually *preprocessing* for a bigger algorithm.",
        columns: []
      }
    ]
  },
  {
    slug: "binary-search-cheatsheet",
    title: "Binary Search",
    emoji: "🔎",
    description: "The exact-match and boundary-search templates that never miss.",
    sections: [
      {
        title: "Exact match",
        code: `def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`,
        columns: []
      },
      {
        title: "Lower bound (first >= target)",
        code: `def lower_bound(nums, target):
    left, right = 0, len(nums)
    while left < right:
        mid = (left + right) // 2
        if nums[mid] >= target:
            right = mid
        else:
            left = mid + 1
    return left`,
        columns: []
      },
      {
        title: "Binary search on the answer",
        body: "When the answer is a number and feasibility is monotonic (if x works, everything past it works), search the answer space with a feasible(mid) predicate.",
        columns: []
      }
    ]
  },
  {
    slug: "dp-patterns-cheatsheet",
    title: "DP Patterns",
    emoji: "🧠",
    description: "Name the family, write the recurrence, pad the base case, optimize the space.",
    sections: [
      {
        title: "The families",
        columns: [
          ["Linear sequence", "dp[i] = f(dp[i-1], dp[i-2])", "Climb, rob, max subarray"],
          ["Two sequences", "dp[i][j] from up/left/diag", "LCS, edit distance"],
          ["Grid paths", "dp[r][c] from up + left", "Unique paths, min path sum"],
          ["0/1 knapsack", "dp[cap] backwards", "Take-or-skip with capacity"],
          ["Partition", "reachable subset sums", "Equal-sum split"],
          ["Interval", "dp[l][r] over subranges", "Balloons, palindromic splits"]
        ]
      },
      {
        title: "The 4 questions",
        body: "1. What past info determines the future? (the state)  2. How does dp[i] build from smaller values? (the recurrence)  3. What are the trivial inputs? (base case)  4. Which cell is the answer?",
        columns: []
      },
      {
        title: "Knapsack core",
        code: `dp = [0] * (capacity + 1)
for w, v in items:
    for cap in range(capacity, w - 1, -1):
        dp[cap] = max(dp[cap], dp[cap - w] + v)`,
        columns: []
      }
    ]
  },
  {
    slug: "python-interview-syntax",
    title: "Python Interview Syntax",
    emoji: "✍️",
    description: "The exact snippets to write fast in front of an interviewer.",
    sections: [
      {
        title: "Input / output",
        code: `import sys
data = sys.stdin.read().split()          # all tokens
n = int(data[0])
nums = list(map(int, data[1:1+n]))
for i, x in enumerate(nums):
    print(i, x, sep=", ")`,
        columns: []
      },
      {
        title: "Frequently needed",
        code: `from collections import Counter, defaultdict, deque
from heapq import heappush, heappop, heapify
from bisect import bisect_left, bisect_right
from functools import lru_cache
import math

# reverse, sort with key, dedupe
s[::-1]
sorted(rows, key=lambda r: (-r[1], r[0]))
list(dict.fromkeys(nums))

# grid neighbors
for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):
    nr, nc = r + dr, c + dc

# bisect on sorted list
i = bisect_left(a, x)                     # first >= x
j = bisect_right(a, x)                    # first > x`,
        columns: []
      }
    ]
  }
];
