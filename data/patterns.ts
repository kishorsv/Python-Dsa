import type { Pattern } from "./types";

export const PATTERNS: Pattern[] = [
  {
    slug: "two-pointers",
    name: "Two Pointers",
    emoji: "👆",
    category: "Array & String",
    summary: "Use two indices that move toward each other or in the same direction to avoid nested loops.",
    recognition: [
      "Sorted array (or array you can sort) + a pair/sum/target condition",
      "Compare elements from both ends (palindrome, container with most water)",
      "You would otherwise write a nested loop over i and j"
    ],
    template: `# Two pointers — opposite direction
def two_pointers(arr):
    left, right = 0, len(arr) - 1
    while left < right:
        # use arr[left] and arr[right]
        if condition(arr[left], arr[right]):
            left += 1
        else:
            right -= 1
    return result

# Two pointers — same direction (fast/slow)
def same_direction(arr):
    slow = 0
    for fast in range(len(arr)):
        if keep(arr[fast]):
            arr[slow] = arr[fast]
            slow += 1
    return slow  # new length`,
    complexity: { time: "O(n) — each pointer moves at most n steps", space: "O(1)" },
    easy: ["valid-palindrome", "two-sum-sorted", "remove-duplicates"],
    medium: ["three-sum", "container-with-most-water", "sort-colors"],
    hard: ["trapping-rain-water"],
    interview:
      "Name the pattern explicitly ('I'll use two pointers since the array is sorted'). State why it beats the nested loop: O(n²) → O(n).",
    commonMistakes: [
      "Forgetting the array must be sorted for the sum-target variant",
      "Off-by-one in the while condition (use left < right, not left <= right)",
      "Mutating the array while both pointers depend on it"
    ],
    relatedPatterns: ["sliding-window", "fast-slow-pointers"]
  },
  {
    slug: "sliding-window",
    name: "Sliding Window",
    emoji: "🪟",
    category: "Array & String",
    summary: "Maintain a contiguous window that grows and shrinks, tracking a running value.",
    recognition: [
      "'Subarray' / 'substring' + a condition on size or sum",
      "'Longest / shortest / maximum / minimum subarray where…'",
      "Answer is a contiguous range, and expanding/shrinking both ends preserves correctness"
    ],
    template: `# Fixed window
def fixed_window(arr, k):
    window_sum = sum(arr[:k])
    best = window_sum
    for i in range(k, len(arr)):
        window_sum += arr[i] - arr[i - k]   # slide
        best = max(best, window_sum)
    return best

# Variable window — longest valid
def variable_window(arr, k):
    left = 0
    best = 0
    counts = {}
    for right, x in enumerate(arr):
        counts[x] = counts.get(x, 0) + 1
        while not valid(counts):          # shrink until valid
            counts[arr[left]] -= 1
            if counts[arr[left]] == 0:
                del counts[arr[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`,
    complexity: { time: "O(n) — each element enters and leaves the window once", space: "O(k) or O(unique chars)" },
    easy: ["maximum-average-subarray", "contains-duplicate-ii"],
    medium: ["longest-substring-without-repeating", "max-sliding-window", "permutation-in-string"],
    hard: ["minimum-window-substring"],
    interview:
      "Explain the invariant: the window is always valid, so the answer is tracked while sliding. Mention why it's O(n): amortized constant work per element.",
    commonMistakes: [
      "Forgetting to shrink the window when it becomes invalid",
      "Not removing keys from the counter when they hit zero (breaks comparisons)",
      "Using O(n) work inside the shrink loop (e.g., min() over the window)"
    ],
    relatedPatterns: ["two-pointers", "prefix-sum"]
  },
  {
    slug: "fast-slow-pointers",
    name: "Fast & Slow Pointers",
    emoji: "🐢🐇",
    category: "Linked List",
    summary: "Two pointers moving at different speeds to find cycles and midpoints.",
    recognition: [
      "Linked list + 'does it have a cycle?'",
      "'Find the middle of the linked list'",
      "Cycle detection with O(1) space required"
    ],
    template: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False

def middle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
    complexity: { time: "O(n)", space: "O(1) — no hash set needed" },
    easy: ["linked-list-cycle", "middle-of-linked-list"],
    medium: ["palindrome-linked-list", "find-duplicate"],
    hard: [],
    interview:
      "Mention Floyd's cycle detection by name. Be ready to explain why the pointers must meet: the fast pointer gains one node per step.",
    commonMistakes: [
      "Not checking fast.next before fast.next.next (NoneType error)",
      "Using a hash set when the problem demands O(1) space",
      "Confusing the two-entry point of a cycle (tortoise & hare restart trick)"
    ],
    relatedPatterns: ["two-pointers"]
  },
  {
    slug: "prefix-sum",
    name: "Prefix Sum",
    emoji: "➕",
    category: "Array",
    summary: "Precompute cumulative sums so any subarray sum is an O(1) subtraction.",
    recognition: [
      "'Sum of subarray arr[i..j]' queried many times",
      "'Subarray sum equals k' type problems",
      "You need range sums repeatedly"
    ],
    template: `def prefix_sums(arr):
    pref = [0]
    for x in arr:
        pref.append(pref[-1] + x)
    return pref  # sum(arr[i:j]) = pref[j] - pref[i]

def subarray_sum_equals_k(nums, k):
    # counts of prefix sums seen so far
    seen = {0: 1}
    total = ans = 0
    for x in nums:
        total += x
        ans += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return ans`,
    complexity: { time: "O(n) build, O(1) per range query", space: "O(n)" },
    easy: ["range-sum-query", "subarray-sum-equals-k"],
    medium: ["product-of-array-except-self", "contiguous-array"],
    hard: [],
    interview:
      "Say 'I'll build a prefix array so each range sum becomes pref[j] - pref[i], turning O(n) queries into O(1).'",
    commonMistakes: [
      "Off-by-one: pref has length n+1 and pref[i] covers arr[0..i-1]",
      "Forgetting the prefix sum of an empty range",
      "Not seeding seen = {0: 1} in the subarray-sum-k variant"
    ],
    relatedPatterns: ["sliding-window", "hash-map"]
  },
  {
    slug: "hash-map",
    name: "Hash Map",
    emoji: "🗺️",
    category: "Hashing",
    summary: "Trade O(n) space for O(1) average lookups — the most common interview speedup.",
    recognition: [
      "You need to look up something by value while iterating",
      "'Find two elements that sum/complement each other'",
      "Counting frequencies, grouping by key, caching results"
    ],
    template: `# Complement lookup
def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []

# Frequency counting
from collections import Counter
counts = Counter(nums)  # or build manually with dict.get`,
    complexity: { time: "O(n) — one pass, O(1) per lookup", space: "O(n) for the map" },
    easy: ["two-sum", "first-unique-character", "valid-anagram"],
    medium: ["group-anagrams", "top-k-frequent-elements", "longest-consecutive-sequence"],
    hard: [],
    interview:
      "Explain the trade-off out loud: 'The hash map gives me O(1) average lookup, which turns the nested-loop O(n²) into O(n), at the cost of O(n) space.'",
    commonMistakes: [
      "Checking the whole map instead of only past elements (can pair with itself)",
      "dict.get(key, default) vs key in dict — forgetting defaults",
      "Assuming dict iteration order (it's insertion-ordered, not sorted)"
    ],
    relatedPatterns: ["hash-set", "prefix-sum"]
  },
  {
    slug: "hash-set",
    name: "Hash Set",
    emoji: "🎯",
    category: "Hashing",
    summary: "O(1) membership tests and deduplication with a set.",
    recognition: [
      "'Does this value already exist?'",
      "Deduplicate elements, track visited nodes",
      "'Contains duplicate' family of problems"
    ],
    template: `def contains_duplicate(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False

# Dedupe while keeping order
unique = list(dict.fromkeys(nums))`,
    complexity: { time: "O(n)", space: "O(n)" },
    easy: ["contains-duplicate", "intersection-of-two-arrays", "happy-number"],
    medium: ["longest-consecutive-sequence", "valid-sudoku"],
    hard: [],
    interview:
      "Say 'a set gives O(1) membership, so the total is O(n)'. Note when a set is not allowed (needs order → dict, needs counts → Counter).",
    commonMistakes: [
      "Using a list for membership (O(n) per check → O(n²))",
      "Mutating a set while iterating over it",
      "Choosing set when you also need counts or order"
    ],
    relatedPatterns: ["hash-map"]
  },
  {
    slug: "binary-search",
    name: "Binary Search",
    emoji: "🔎",
    category: "Searching",
    summary: "Halve the search space each step — O(log n) on sorted or monotonic domains.",
    recognition: [
      "Sorted array + 'find a value / index'",
      "Search space is monotonic ('find the largest x such that f(x) is true')",
      "n is large (10⁵+) — an O(n) scan hints O(log n) is expected"
    ],
    template: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1

# Binary search on the answer
def can(mid): ...   # monotonic predicate
lo, hi = 0, 10**9
while lo < hi:
    mid = (lo + hi) // 2
    if can(mid): hi = mid
    else: lo = mid + 1
answer = lo`,
    complexity: { time: "O(log n) per search", space: "O(1) iterative" },
    easy: ["binary-search", "search-insert-position", "sqrtx"],
    medium: ["first-and-last-position", "search-in-rotated-sorted-array", "find-peak-element"],
    hard: ["median-of-two-sorted-arrays"],
    interview:
      "State the invariant ('the answer is always inside [lo, hi]') and the loop style you chose. Know when to use lo <= hi vs lo < hi.",
    commonMistakes: [
      "Infinite loops from lo = mid instead of lo = mid + 1",
      "Forgetting the array must be sorted (or the predicate monotonic)",
      "Integer overflow in other languages — irrelevant in Python, but know it",
      "Off-by-one on hi: len(nums) vs len(nums) - 1"
    ],
    relatedPatterns: ["divide-and-conquer"]
  },
  {
    slug: "stack",
    name: "Stack",
    emoji: "🥞",
    category: "Linear Data Structure",
    summary: "LIFO structure for nested/paired logic — parentheses, undo, function calls.",
    recognition: [
      "Nested or paired structures (parentheses, tags, AST)",
      "'Last-in, first-out' ordering is natural",
      "Balanced expressions, parsing, undo history"
    ],
    template: `def is_valid(s):
    stack = []
    pairs = {')': '(', ']': '[', '}': '{'}
    for ch in s:
        if ch in pairs:          # closing
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)     # opening
    return not stack`,
    complexity: { time: "O(n)", space: "O(n) worst case" },
    easy: ["valid-parentheses", "baseball-game"],
    medium: ["min-stack", "daily-temperatures", "evaluate-reverse-polish-notation"],
    hard: ["largest-rectangle-in-histogram"],
    interview:
      "Say 'a stack is the right structure because the most recent opening must match the next closing — LIFO by definition.'",
    commonMistakes: [
      "Popping from an empty stack",
      "Checking the top of the stack without popping when order matters",
      "Using a list with pop(0) (O(n)) instead of a stack (pop() is O(1))"
    ],
    relatedPatterns: ["monotonic-stack", "queue"]
  },
  {
    slug: "monotonic-stack",
    name: "Monotonic Stack",
    emoji: "📈",
    category: "Stack",
    summary: "A stack that stays sorted — used for 'next greater/smaller element' in O(n).",
    recognition: [
      "'Next greater / next smaller element' for every index",
      "'How many days until warmer / taller / greater'",
      "Nested-loop brute force over i and j with a monotonic condition"
    ],
    template: `def next_greater(nums):
    # returns list where out[i] = next greater element to the right
    out = [-1] * len(nums)
    stack = []                      # indices, values decreasing
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            out[stack.pop()] = x
        stack.append(i)
    return out`,
    complexity: { time: "O(n) — each index pushed and popped once", space: "O(n)" },
    easy: [],
    medium: ["daily-temperatures", "next-greater-element"],
    hard: ["largest-rectangle-in-histogram", "trapping-rain-water"],
    interview:
      "The key insight to state: 'each element is pushed once and popped once, so despite the nested-looking loop it's O(n) amortized.'",
    commonMistakes: [
      "Using >= vs > in the while condition (duplicates handling)",
      "Forgetting to store indices, not values",
      "Assuming the stack should be increasing when it should be decreasing"
    ],
    relatedPatterns: ["stack"]
  },
  {
    slug: "queue",
    name: "Queue",
    emoji: "🚶",
    category: "Linear Data Structure",
    summary: "FIFO structure — the backbone of level-order and BFS traversal.",
    recognition: [
      "Process elements in the order they arrived",
      "Level-order traversal of trees",
      "Breadth-first exploration of a graph"
    ],
    template: `from collections import deque

def bfs(start, neighbors):
    q = deque([start])
    seen = {start}
    while q:
        node = q.popleft()           # O(1) — deque, not list
        for nxt in neighbors(node):
            if nxt not in seen:
                seen.add(nxt)
                q.append(nxt)`,
    complexity: { time: "O(V + E) for graph BFS", space: "O(V)" },
    easy: ["number-of-recent-calls"],
    medium: ["binary-tree-level-order", "rotting-oranges", "number-of-islands"],
    hard: ["word-ladder"],
    interview:
      "Use collections.deque and say why: popleft() is O(1), while list.pop(0) is O(n). Always mark visited on enqueue, not dequeue.",
    commonMistakes: [
      "Using a list as a queue (pop(0) is O(n) → O(n²) total)",
      "Marking visited on dequeue instead of enqueue (explodes the frontier)",
      "Forgetting level boundaries when level-order output is needed"
    ],
    relatedPatterns: ["bfs", "stack"]
  },
  {
    slug: "bfs",
    name: "BFS",
    emoji: "🌊",
    category: "Graph & Tree",
    summary: "Level-by-level exploration with a queue — shortest path on unweighted graphs.",
    recognition: [
      "'Shortest path' on an unweighted graph or grid",
      "'Minimum number of steps / moves'",
      "Level-order traversal, spreading processes (rotten oranges, infection)"
    ],
    template: `from collections import deque

def bfs_grid(grid, start):
    rows, cols = len(grid), len(grid[0])
    q = deque([(start, 0)])
    seen = {start}
    dirs = [(1,0),(-1,0),(0,1),(0,-1)]
    while q:
        (r, c), dist = q.popleft()
        for dr, dc in dirs:
            nr, nc = r + dr, c + dc
            if (nr, nc) in seen: continue
            if not (0 <= nr < rows and 0 <= nc < cols): continue
            if blocked(grid, nr, nc): continue
            seen.add((nr, nc))
            q.append(((nr, nc), dist + 1))
    return seen`,
    complexity: { time: "O(V + E) — every node and edge once", space: "O(V) for queue + visited" },
    easy: ["binary-tree-level-order"],
    medium: ["number-of-islands", "rotting-oranges", "course-schedule"],
    hard: ["word-ladder"],
    interview:
      "Explain: 'BFS explores in order of distance, so the first time we reach a node is via the shortest path.' Queue + visited set is the whole algorithm.",
    commonMistakes: [
      "Not marking visited at enqueue time (causes exponential revisits)",
      "Bounds checks missing on grid neighbors",
      "Counting levels wrong when the problem needs distance"
    ],
    relatedPatterns: ["queue", "dfs"]
  },
  {
    slug: "dfs",
    name: "DFS",
    emoji: "🧗",
    category: "Graph & Tree",
    summary: "Explore as deep as possible with a stack (or recursion) — pathfinding, connectivity, tree logic.",
    recognition: [
      "Explore all paths / 'is there a path where…'",
      "Count connected components",
      "Tree problems (naturally recursive)",
      "Cycle detection, topological order (with post-order)"
    ],
    template: `def dfs(node, seen, adj):
    if node in seen:
        return
    seen.add(node)
    for nxt in adj[node]:
        dfs(nxt, seen, adj)

# Iterative — avoids recursion depth limits
def dfs_iter(start, adj):
    stack = [start]
    seen = set()
    while stack:
        node = stack.pop()
        if node in seen: continue
        seen.add(node)
        stack.extend(adj[node] - seen)`,
    complexity: { time: "O(V + E)", space: "O(V) — recursion stack or explicit stack" },
    easy: ["max-depth-of-binary-tree", "invert-binary-tree"],
    medium: ["number-of-islands", "clone-graph", "course-schedule"],
    hard: ["word-search"],
    interview:
      "For recursion, state base case first, then the recursive case. For big graphs, mention switching to an explicit stack to avoid recursion limits.",
    commonMistakes: [
      "Missing the visited check → infinite recursion on cycles",
      "Recursion depth: Python's default limit is ~1000 — use sys.setrecursionlimit or iterate",
      "Adding to visited after exploring instead of before (repeats work)"
    ],
    relatedPatterns: ["recursion", "bfs", "backtracking"]
  },
  {
    slug: "backtracking",
    name: "Backtracking",
    emoji: "🔙",
    category: "Recursion",
    summary: "Build candidates step by step and undo ('backtrack') when a branch fails.",
    recognition: [
      "'Generate all combinations / permutations / subsets'",
      "Decision trees where each choice opens new choices",
      "'Board' problems (N-Queens, Sudoku, word search)",
      "Constraints + 'find all valid configurations'"
    ],
    template: `def subsets(nums):
    result = []
    def backtrack(start, path):
        result.append(path[:])           # snapshot
        for i in range(start, len(nums)):
            path.append(nums[i])         # choose
            backtrack(i + 1, path)       # explore
            path.pop()                   # undo
    backtrack(0, [])
    return result`,
    complexity: { time: "O(2ⁿ) subsets / O(n!) permutations — exponential by nature", space: "O(n) recursion depth" },
    easy: ["letter-case-permutation"],
    medium: ["subsets", "permutations", "combination-sum", "generate-parentheses"],
    hard: ["word-search", "n-queens"],
    interview:
      "Structure your answer: state the recursion tree, the choice at each node, and why pruning cuts branches. Mention the time complexity honestly — exponential is expected here.",
    commonMistakes: [
      "Appending path directly instead of path[:] (mutations leak)",
      "Forgetting to pop() after exploring — state leaks between branches",
      "Not pruning impossible branches early"
    ],
    relatedPatterns: ["dfs", "recursion"]
  },
  {
    slug: "heap",
    name: "Heap / Top K",
    emoji: "⛰️",
    category: "Priority Queue",
    summary: "A priority queue that gives the min/max in O(log n) — ideal for Top-K and streaming.",
    recognition: [
      "'Top K largest / smallest / most frequent'",
      "k << n and you don't need full sort",
      "Streaming data, 'always keep the best m so far'",
      "Merging k sorted lists"
    ],
    template: `import heapq

def kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)      # drop the smallest
    return heap[0]                   # kth largest

def top_k_frequent(nums, k):
    from collections import Counter
    counts = Counter(nums)
    return [x for x, _ in heapq.nlargest(k, counts.items(), key=lambda p: p[1])]`,
    complexity: { time: "O(n log k) — heap capped at k", space: "O(k)" },
    easy: ["kth-largest-element"],
    medium: ["top-k-frequent-elements", "k-closest-points-to-origin", "last-stone-weight"],
    hard: ["find-median-from-data-stream", "merge-k-sorted-lists"],
    interview:
      "Say 'I keep a min-heap of size k, so each push is O(log k) and total is O(n log k) — better than sorting when k is small.'",
    commonMistakes: [
      "Forgetting heapq is a min-heap only (negate for max)",
      "Pushing more than k elements before popping",
      "Using heapq on non-comparable tuples without a key"
    ],
    relatedPatterns: ["priority-queue", "sorting"]
  },
  {
    slug: "intervals",
    name: "Intervals",
    emoji: "📅",
    category: "Greedy / Array",
    summary: "Sort intervals by start (or end) and merge/overlap-check in one pass.",
    recognition: [
      "'Merge intervals' / 'insert interval'",
      "'Minimum rooms / minimum arrows / can attend all'",
      "Meetings, ranges, schedules",
      "'Does [a,b] overlap [c,d]?' — sort by start first"
    ],
    template: `def merge(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []
    for start, end in intervals:
        if not merged or start > merged[-1][1]:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    return merged`,
    complexity: { time: "O(n log n) — dominated by the sort", space: "O(n)" },
    easy: ["merge-intervals"],
    medium: ["insert-interval", "non-overlapping-intervals", "meeting-rooms-ii"],
    hard: ["employee-free-time"],
    interview:
      "Start with 'sorting by start time is the key move — after that the problem becomes a single pass.' Compare sort-by-start vs sort-by-end for scheduling problems.",
    commonMistakes: [
      "Forgetting to sort (overlap detection breaks)",
      "max() on end vs blindly keeping the incoming end",
      "Off-by-one: [1,2] and [2,3] — do they overlap? Know the problem's definition"
    ],
    relatedPatterns: ["greedy", "sorting"]
  },
  {
    slug: "greedy",
    name: "Greedy",
    emoji: "🎯",
    category: "Optimization",
    summary: "Make the locally optimal choice at each step, hoping it's globally optimal — prove it before using it.",
    recognition: [
      "Optimization ('minimize / maximize') over a sequence of choices",
      "Interval scheduling, coin systems, jump games",
      "A counterexample would be hard to construct (or you can prove exchange argument)"
    ],
    template: `# Classic: jump game — can you reach the last index?
def can_jump(nums):
    farthest = 0
    for i, reach in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + reach)
    return farthest >= len(nums) - 1`,
    complexity: { time: "Often O(n log n) after a sort, or O(n)", space: "O(1) or O(n)" },
    easy: ["assign-cookies", "can-place-flowers"],
    medium: ["jump-game", "gas-station", "task-scheduler"],
    hard: ["minimum-number-of-arrows-to-burst-balloons"],
    interview:
      "Greedy is only correct with proof. Say: 'the exchange argument is that swapping any optimal solution's first move with my greedy move never hurts' — even a hand-wavy version shows rigor.",
    commonMistakes: [
      "Using greedy when the problem needs DP (look for overlapping subproblems)",
      "Not sorting when the greedy order requires it",
      "No proof/counterexample check before committing"
    ],
    relatedPatterns: ["intervals", "dynamic-programming"]
  },
  {
    slug: "dynamic-programming",
    name: "Dynamic Programming",
    emoji: "🧠",
    category: "Optimization",
    summary: "Break a problem into overlapping subproblems, solve each once, and combine answers.",
    recognition: [
      "'Maximum / minimum / number of ways' with choices",
      "Overlapping subproblems (same sub-input solved repeatedly in recursion)",
      "Knapsack, LIS, LCS, edit distance, coin change, grid paths",
      "Brute-force recursion is exponential but states are polynomial"
    ],
    template: `# 1D DP — house robber
def rob(nums):
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1

# 2D DP — unique paths
def unique_paths(m, n):
    dp = [1] * n
    for _ in range(1, m):
        for j in range(1, n):
            dp[j] += dp[j - 1]
    return dp[-1]

# Memoized recursion — always start here
from functools import lru_cache
@lru_cache(None)
def solve(i, j):
    if base_case(i, j): return ...
    return max(choose_a(i, j), choose_b(i, j))`,
    complexity: { time: "O(states × transition cost)", space: "O(states), often optimized to O(1)/O(n)" },
    easy: ["climbing-stairs", "min-cost-climbing-stairs", "house-robber"],
    medium: ["coin-change", "longest-increasing-subsequence", "unique-paths", "word-break"],
    hard: ["edit-distance", "burst-balloons"],
    interview:
      "The framework to say out loud: 'state → transition → base case → order of evaluation'. Discover the state from the recursive parameters, then optimize memory.",
    commonMistakes: [
      "Jumping to tabulation without defining the state",
      "Wrong base cases (index 0 vs empty input)",
      "Forgetting space optimization when the recurrence only needs the last row",
      "Not considering that greedy could be simpler"
    ],
    relatedPatterns: ["recursion", "greedy"]
  },
  {
    slug: "union-find",
    name: "Union-Find",
    emoji: "🤝",
    category: "Graph",
    summary: "Track connected components with near-constant-time union and find operations.",
    recognition: [
      "'Are these two nodes connected?'",
      "Dynamic connectivity, number of components",
      "'Redundant connection' — find the edge that closes a cycle",
      "Kruskal's MST"
    ],
    template: `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]  # path halving
            x = self.parent[x]
        return x

    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb: return False
        if self.size[ra] < self.size[rb]: ra, rb = rb, ra
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        return True`,
    complexity: { time: "O(α(n)) ≈ O(1) amortized per op", space: "O(n)" },
    easy: [],
    medium: ["number-of-provinces", "redundant-connection", "number-of-islands"],
    hard: ["accounts-merge"],
    interview:
      "Say 'with path compression and union by size, each operation is inverse-Ackermann — effectively constant.' That's the line interviewers want to hear.",
    commonMistakes: [
      "Forgetting path compression (find stays O(n) in chains)",
      "Not using union by rank/size (tree skews)",
      "Returning False on successful union vs failed — pick one and be consistent"
    ],
    relatedPatterns: ["bfs", "dfs", "graph-advanced"]
  },
  {
    slug: "topological-sort",
    name: "Topological Sort",
    emoji: "🧭",
    category: "Graph",
    summary: "Order the nodes of a DAG so every edge points forward — prerequisites in order.",
    recognition: [
      "'Course schedule' / prerequisites / dependencies",
      "'Can all tasks be finished?' (cycle detection)",
      "'Order of compilation / build'",
      "'Find a valid order given dependencies'"
    ],
    template: `from collections import deque

def can_finish(num_courses, prerequisites):
    indeg = [0] * num_courses
    adj = [[] for _ in range(num_courses)]
    for a, b in prerequisites:      # b -> a
        adj[b].append(a)
        indeg[a] += 1
    q = deque([i for i, d in enumerate(indeg) if d == 0])
    count = 0
    while q:
        node = q.popleft()
        count += 1
        for nxt in adj[node]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                q.append(nxt)
    return count == num_courses     # cycle if fewer`,
    complexity: { time: "O(V + E) — Kahn's algorithm", space: "O(V + E)" },
    easy: [],
    medium: ["course-schedule", "course-schedule-ii", "alien-dictionary"],
    hard: [],
    interview:
      "Mention Kahn's algorithm by name: 'process zero-indegree nodes, decrement neighbors, a leftover node means a cycle.'",
    commonMistakes: [
      "Direction of edges (prerequisite → course vs course → prerequisite)",
      "Not detecting cycles (count < num_courses)",
      "Using DFS post-order but forgetting the visiting-state for cycle detection"
    ],
    relatedPatterns: ["bfs", "dfs"]
  },
  {
    slug: "trie",
    name: "Trie",
    emoji: "🌲",
    category: "String",
    summary: "A prefix tree for fast insert/search/prefix queries over strings.",
    recognition: [
      "'Prefix' queries over many strings",
      "Autocomplete, word dictionary lookups",
      "'Find all words with prefix…' — trie beats binary search on sorted list for prefixes",
      "Longest common prefix"
    ],
    template: `class TrieNode:
    def __init__(self):
        self.children = {}
        self.end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.end = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children: return False
            node = node.children[ch]
        return node.end

    def starts_with(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children: return False
            node = node.children[ch]
        return True`,
    complexity: { time: "O(L) per insert/search — L = word length", space: "O(total characters)" },
    easy: ["implement-trie"],
    medium: ["word-search-ii", "replace-words"],
    hard: ["autocomplete-system"],
    interview:
      "Say 'each operation is O(L) where L is the word length — independent of the number of words, which is what makes prefix queries fast.'",
    commonMistakes: [
      "Forgetting the end-of-word marker (search vs prefix confusion)",
      "Using lists instead of dicts for children (O(26) vs O(1) avg)",
      "Not freeing/pruning nodes (rarely needed in interviews)"
    ],
    relatedPatterns: ["hash-map", "dfs"]
  },
  {
    slug: "divide-and-conquer",
    name: "Divide and Conquer",
    emoji: "⚔️",
    category: "Algorithm Design",
    summary: "Split the problem, solve the halves recursively, merge the results.",
    recognition: [
      "Merge sort / quick sort / binary search structure",
      "'Count inversions' type problems",
      "The answer can be composed from answers to smaller halves",
      "Median of two sorted arrays, maximum subarray (crossing split)"
    ],
    template: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    # merge two sorted halves in O(n)
    return merge(left, right)`,
    complexity: { time: "T(n) = 2T(n/2) + O(n) → O(n log n)", space: "O(n)" },
    easy: ["merge-sorted-array"],
    medium: ["sort-an-array", "kth-largest-element"],
    hard: ["median-of-two-sorted-arrays", "count-of-smaller-numbers-after-self"],
    interview:
      "State the recurrence out loud: 'T(n) = 2T(n/2) + O(n) = O(n log n)'. Identify the merge step as the place where the real work happens.",
    commonMistakes: [
      "Allocating new arrays in a loop (O(n²) memory churn)",
      "Wrong merge loop bounds (off-by-one when halves are unequal)",
      "Using it where a simple sort or two pointers suffices"
    ],
    relatedPatterns: ["merge-sort", "binary-search"]
  }
];

export const patternBySlug = (slug: string) => PATTERNS.find((p) => p.slug === slug);
