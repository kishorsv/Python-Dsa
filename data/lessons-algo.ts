import type { Lesson } from "./types";
import { lesson, P, H, C, L, CALL, W, T, F, EX } from "./lessons-core";

export const LESSONS_ALGO: Lesson[] = [
  lesson(
    "binary-search-intro",
    "Binary Search",
    "binary-search",
    "binary-search",
    "🔎",
    "Halve the search space at every step — O(log n) search on sorted data.",
    15,
    45,
    [
      P("**Binary search** repeatedly compares the target against the **middle** of a sorted range and discards the half that cannot contain it. Each step halves the search space, so finding one element among a million takes ~20 comparisons."),
      CALL("info", "Why does it exist?", "Linear search is O(n) — fine for small inputs, brutal at scale. Binary search exploits **sorted order** to answer 'is it here?' in O(log n), and the same halving trick extends to *searching for answers* (binary search on the answer)."),
      C(`def binary_search(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            left = mid + 1      # target is right of mid
        else:
            right = mid - 1     # target is left of mid
    return -1`),
      EX("Trace on [-1, 0, 3, 5, 9, 12], target 9:", `left=0 right=5 mid=2 → 3 < 9 → left=3
left=3 right=5 mid=4 → 9 == 9 → return 4
Two steps. Linear search would take six.`),
      W("**Common mistakes:** the off-by-one in `left <= right` vs `left < right`; `mid = (left + right) // 2` overflowing in other languages (use `left + (right - left)//2`); updating only one bound; using binary search on an unsorted array."),
      T(["Situation", "Loop condition", "Update"], [
        ["Exact match", "left <= right", "mid ± 1"],
        ["First occurrence", "left < right", "right = mid"],
        ["Last occurrence", "left < right", "left = mid (+1)"],
        ["Insertion point", "left < right", "right = mid"]
      ]),
      F("Sorted + search → halve. The loop invariant: the answer is always inside [left, right].")
    ],
    [
      { question: "Why must the array be sorted?", hint: "What makes discarding a half safe?", answer: "Sortedness is what lets you *prove* the target can't be in the discarded half — comparing to the middle splits the array into 'definitely smaller' and 'definitely larger' regions." },
      { question: "How many steps for n = 1,000,000?", hint: "log2(n).", answer: "About 20 — log2(10⁶) ≈ 19.9." },
      { question: "What does 'binary search on the answer' mean?", hint: "Search a range of possible answers.", answer: "When the answer is a number in a range and feasibility is monotonic (if x works, x+1 works), binary search the *answer space* instead of the array — e.g. minimum capacity that ships all packages in D days." }
    ],
    { title: "Lower bound", prompt: "Write lower_bound(nums, target) returning the index of the first element >= target (len(nums) if none).", starter: "def lower_bound(nums, target):\n    left, right = 0, len(nums)\n    while left < right:\n        mid = (left + right) // 2\n        pass  # your code\n    return left" },
    ["binary-search", "first-and-last-position", "search-in-rotated-sorted-array"],
    ["binary-search"],
    ["arrays-intro"]
  ),
  lesson(
    "binary-search-advanced",
    "Binary Search on the Answer",
    "binary-search",
    "binary-search",
    "🧭",
    "When the answer itself is monotonic — search the answer space.",
    15,
    50,
    [
      P("Some problems ask for the *smallest/largest value* that satisfies a condition (\"minimum capacity\", \"maximum minimum distance\"). If feasibility is **monotonic** — once a value works, every larger (or smaller) one works — you can binary search the **answer space** and test feasibility in O(n)."),
      CALL("info", "Why does it exist?", "The brute force tries every candidate answer — O(range × n). Binary search on the answer makes it O(log range × n). That's the difference between minutes and milliseconds."),
      C(`def min_capacity(weights, days):
    def feasible(cap):
        d, load = 1, 0
        for w in weights:
            if load + w > cap:
                d += 1
                load = 0
            load += w
        return d <= days

    left, right = max(weights), sum(weights)   # answer lives in here
    while left < right:
        mid = (left + right) // 2
        if feasible(mid):
            right = mid          # try smaller
        else:
            left = mid + 1       # too small → try bigger
    return left`),
      EX("Why monotonicity matters:", `If capacity C ships in 5 days, any capacity > C also ships in ≤ 5 days.
So 'ships in ≤ days' is True, True, ..., False — a sorted boolean
array. Binary search finds the first True.`),
      W("**Common mistakes:** wrong bounds (answer may be below min(array) or above max); a feasibility function that's not monotonic; off-by-one in the condition (`d <= days` vs `<`)."),
      T(["Problem", "Answer space", "Feasibility"], [
        ["Ship packages in D days", "capacity", "days needed ≤ D"],
        ["Koko eats bananas", "speed", "hours needed ≤ H"],
        ["Split array largest sum", "max subarray sum", "pieces ≤ k"],
        ["Magnetic balls distance", "min distance", "can place m balls"]
      ]),
      F("Detect it: 'minimize X such that condition holds' + monotonic feasibility → binary search the answer.")
    ],
    [
      { question: "What makes a feasibility function monotonic?", hint: "Direction of the predicate.", answer: "Once it flips from False to True (or True to False) it never flips back — e.g. more capacity never needs more days." },
      { question: "What are the safe initial bounds for capacity in the shipping problem?", hint: "Single package, all packages.", answer: "Left = max(weights) (one day must hold the biggest package), right = sum(weights) (one trip fits everything)." }
    ],
    { title: "Koko speed", prompt: "Koko eats piles[i] bananas at speed k bananas/hour, taking ceil(piles[i]/k) hours per pile. Find the minimum k to finish in h hours.", starter: "import math\n\ndef min_eating_speed(piles, h):\n    def feasible(k):\n        return sum(math.ceil(p / k) for p in piles) <= h\n    left, right = 1, max(piles)\n    while left < right:\n        mid = (left + right) // 2\n        pass  # your code\n    return left" },
    ["koko-eating-bananas", "split-array-largest-sum"],
    ["binary-search"],
    ["binary-search-intro"]
  ),
  lesson(
    "sorting-intro",
    "Sorting",
    "sorting",
    "sorting",
    "🔄",
    "Bubble, selection, insertion and counting sort — and when Python's built-in wins.",
    15,
    35,
    [
      P("Sorting arranges data into order — and unlocks two-pointer, binary search and greedy patterns. You'll rarely *write* a sort in an interview (Python's `sorted()` is O(n log n) and battle-tested), but you must know how they work and when they matter."),
      C(`# Python's built-in — always the default
nums.sort()                 # in place, O(n log n)
sorted(nums, key=lambda x: -x)   # new list, custom key

# Insertion sort — O(n²), but O(n) on nearly-sorted data
def insertion_sort(nums):
    for i in range(1, len(nums)):
        j = i
        while j > 0 and nums[j] < nums[j - 1]:
            nums[j], nums[j - 1] = nums[j - 1], nums[j]
            j -= 1
    return nums`),
      CALL("info", "Why does it exist?", "Sorted data is *searchable* (binary search), *pair-friendly* (two pointers), and *greedy-ready* (process in order). Sorting is the preprocessing step that unlocks half of interview patterns."),
      T(["Sort", "Best / worst", "Notes"], [
        ["Bubble", "O(n) / O(n²)", "adjacent swaps, simple"],
        ["Selection", "O(n²) / O(n²)", "pick min each pass"],
        ["Insertion", "O(n) / O(n²)", "great on nearly sorted"],
        ["Merge", "O(n log n)", "stable, O(n) space"],
        ["Quick", "O(n log n) / O(n²)", "in place, pivot-based"],
        ["Counting", "O(n + k)", "integers in small range"]
      ]),
      W("**Common mistakes:** calling sorted() inside a loop (O(n log n) each time); sorting when a heap or Counter would do; forgetting stability matters for multi-key sorts (use key tuples: `sorted(xs, key=lambda p: (p[1], p[0]))`)."),
      F("Sort first is a *technique*, not a cop-out: 'sort, then...' is the opening move of two-pointers, intervals, and greedy.")
    ],
    [
      { question: "When is insertion sort faster than merge sort?", hint: "Nearly sorted input.", answer: "On nearly-sorted arrays insertion sort runs in ~O(n) — each element moves only a few spots. Python's TimSort exploits exactly this." },
      { question: "What's the complexity of sorted() and why don't you usually write your own?", hint: "Comparison lower bound.", answer: "O(n log n) — provably optimal for comparison sorts, and Python's implementation is heavily optimized C." }
    ],
    { title: "Custom sort key", prompt: "Sort a list of (name, score) tuples by score descending, then name ascending.", starter: "def rank(players):\n    return sorted(players, key=...)  # your code" },
    ["sort-colors", "three-sum"],
    ["sorting"],
    ["arrays-intro", "big-o-basics"]
  ),
  lesson(
    "merge-sort",
    "Merge Sort",
    "sorting",
    "sorting",
    "🧬",
    "Divide, sort each half, merge — the O(n log n) template for divide and conquer.",
    15,
    45,
    [
      P("**Merge sort** splits the array in half, recursively sorts each half, then **merges** the two sorted halves into one. The merge step is the heart: two sorted lists combine in O(n) by always taking the smaller front element."),
      C(`def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])      # divide
    right = merge_sort(nums[mid:])     # divide
    return merge(left, right)          # conquer

def merge(a, b):
    out = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    out.extend(a[i:])
    out.extend(b[j:])
    return out`),
      CALL("info", "Why does it exist?", "Merge sort is the cleanest template for **divide and conquer**, and its merge step reappears in problems: counting inversions, merging k sorted lists, and 'smaller elements to the right'."),
      EX("The merge in action:", `a = [1, 4, 7], b = [2, 3, 9]
1 ≤ 2 → [1]; 4 > 2 → [1,2]; 4 > 3 → [1,2,3];
4 ≤ 9 → [1,2,3,4]; 7 ≤ 9 → [1,2,3,4,7]; + [9]
→ [1, 2, 3, 4, 7, 9]`),
      W("**Common mistakes:** the merge loop dropping the tail of a or b (extend after the while); slicing making it O(n log n) space as well as time; unstable comparison when you need stability (use <=)."),
      T(["Property", "Merge sort"], [
        ["Time", "O(n log n) always"],
        ["Space", "O(n) — aux arrays"],
        ["Stable", "Yes (with <=)"],
        ["In place", "No"]
      ]),
      F("Divide until trivial, conquer by merging. If a problem asks for *counts of ordered pairs*, think merge-sort's merge step.")
    ],
    [
      { question: "Why is merge sort always O(n log n), unlike quicksort?", hint: "Where does quicksort's worst case come from?", answer: "Merge sort always splits exactly in half (log n levels) and merges each level in O(n). Quicksort's worst case comes from bad pivots splitting unevenly." },
      { question: "Why does the merge step take O(n) time and O(n) space?", hint: "One pass, one output array.", answer: "Each element is compared and placed once (O(n) time); the output array holds all n elements (O(n) space)." }
    ],
    { title: "Merge two sorted lists", prompt: "Write merge(a, b) that merges two sorted lists without using sorted().", starter: "def merge(a, b):\n    out = []\n    i = j = 0\n    while i < len(a) and j < len(b):\n        pass  # your code\n    return out" },
    ["merge-two-sorted-lists", "sort-an-array"],
    ["divide-and-conquer"],
    ["sorting-intro", "recursion-intro"]
  ),
  lesson(
    "quick-sort",
    "Quick Sort",
    "sorting",
    "sorting",
    "⚡",
    "Partition around a pivot — the in-place O(n log n) workhorse.",
    14,
    40,
    [
      P("**Quick sort** picks a **pivot**, partitions the array so smaller elements go left and larger go right, then recursively sorts each side. The partition itself — done in place with two pointers — is the technique to master."),
      C(`def quicksort(nums, lo=0, hi=None):
    if hi is None:
        hi = len(nums) - 1
    if lo >= hi:
        return nums
    p = partition(nums, lo, hi)
    quicksort(nums, lo, p - 1)
    quicksort(nums, p + 1, hi)
    return nums

def partition(nums, lo, hi):
    pivot = nums[hi]
    i = lo                       # boundary of the 'small' region
    for j in range(lo, hi):
        if nums[j] < pivot:
            nums[i], nums[j] = nums[j], nums[i]
            i += 1
    nums[i], nums[hi] = nums[hi], nums[i]   # pivot to its place
    return i`),
      CALL("info", "Why does it exist?", "Quick sort is *in place* (O(log n) stack space) and cache-friendly, making it the fastest general sort in practice. Its partition idea is also a standalone technique — **quickselect** finds the kth smallest in O(n) average."),
      EX("Partition trace (pivot = last element):", `[3, 1, 4, 1, 5, 9, 2, 6]  pivot 6
swap 3↔? ... after partition: [3, 1, 4, 1, 5, 2, 6, 9]
All < 6 on the left of the pivot's final index 6.`),
      W("**Common mistakes:** worst case O(n²) on already-sorted input with naive pivots (pick median-of-three or random); partition off-by-ones with `<` vs `<=`; infinite recursion when the pivot doesn't advance."),
      T(["Property", "Quick sort"], [
        ["Average time", "O(n log n)"],
        ["Worst time", "O(n²) (bad pivots)"],
        ["Space", "O(log n) stack"],
        ["Stable", "No"]
      ]),
      F("Partition = 'everything small left, everything big right.' Quickselect: skip the side you don't need → O(n).")
    ],
    [
      { question: "Why can quicksort degrade to O(n²)?", hint: "Think of sorted input with a fixed pivot.", answer: "If the pivot is always the min or max, one side is empty and each level only removes one element — n levels instead of log n." },
      { question: "How does quickselect use partitioning?", hint: "Which side contains the answer?", answer: "After partitioning, the pivot is in its final sorted position. If its index is k, done; if k is smaller, recurse only left — average O(n)." }
    ],
    { title: "Kth smallest", prompt: "Implement quickselect to find the kth smallest element (0-indexed) in O(n) average.", starter: "def quickselect(nums, k):\n    def partition(lo, hi):\n        pass  # your code\n    lo, hi = 0, len(nums) - 1\n    while True:\n        pass  # your code" },
    ["kth-largest-element", "sort-colors"],
    ["divide-and-conquer"],
    ["sorting-intro"]
  ),
  lesson(
    "trees-intro",
    "Binary Trees",
    "trees",
    "trees",
    "🌳",
    "Nodes, children and recursion — the data structure that is 100% recursion.",
    15,
    40,
    [
      P("A **binary tree** is a node with a value and up to two children (left, right). Every node is itself the root of a subtree — which is why **recursion is the natural language of trees**."),
      C(`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

# Height of a tree — the classic recursive definition
def height(root):
    if root is None:
        return 0
    return 1 + max(height(root.left), height(root.right))`),
      CALL("info", "Why does it exist?", "Trees model **hierarchies** — file systems, HTML, org charts, decision processes — and give fast search when balanced (BST: O(log n)). Most tree problems test your recursion muscle, not the structure itself."),
      H("Recursion on trees"),
      P("Almost every tree algorithm has the same skeleton: handle the empty node, then combine answers from the left and right subtrees."),
      EX("Count nodes:", `def count(root):
    if root is None:
        return 0
    return 1 + count(root.left) + count(root.right)`),
      W("**Common mistakes:** forgetting the `None` check (AttributeError); treating the tree as a graph (no cycles, single parent — no visited set needed); building trees in tests vs solving them — master level-order construction."),
      T(["Term", "Meaning"], [
        ["root", "top node"],
        ["leaf", "node with no children"],
        ["height", "longest root→leaf path"],
        ["depth", "edges from root to node"],
        ["balanced", "left/right heights differ by ≤ 1"]
      ]),
      F("Trees = recursion made visible. Empty node → answer; otherwise combine left and right answers.")
    ],
    [
      { question: "Why is a tree perfectly suited to recursion?", hint: "What is a subtree?", answer: "Every subtree is itself a tree, so solving 'this node' reduces to solving 'its children' — the exact recursive structure." },
      { question: "What's the height of an empty tree?", hint: "Base case.", answer: "0 — that's the base case that stops the recursion." }
    ],
    { title: "Max depth", prompt: "Write max_depth(root) returning the number of nodes on the longest root-to-leaf path.", starter: "def max_depth(root):\n    if root is None:\n        return 0\n    return 0  # your code" },
    ["max-depth-of-binary-tree", "invert-binary-tree", "validate-binary-search-tree"],
    ["dfs", "bfs"],
    ["recursion-intro"]
  ),
  lesson(
    "tree-traversals",
    "Tree Traversals",
    "trees",
    "trees",
    "🧭",
    "Preorder, inorder, postorder and level order — and what each order is for.",
    15,
    45,
    [
      P("Traversal = visiting every node in a defined order. **DFS** (preorder, inorder, postorder) uses a stack (explicitly or via recursion); **level order** (BFS) uses a queue."),
      C(`def preorder(root):      # node → left → right
    return [] if root is None else [root.val] + preorder(root.left) + preorder(root.right)

def inorder(root):        # left → node → right  (sorted for BST!)
    return [] if root is None else inorder(root.left) + [root.val] + inorder(root.right)

def postorder(root):      # left → right → node
    return [] if root is None else postorder(root.left) + postorder(root.right) + [root.val]

def level_order(root):    # BFS with a queue
    from collections import deque
    if not root:
        return []
    out, q = [], deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left: q.append(node.left)
            if node.right: q.append(node.right)
        out.append(level)
    return out`),
      CALL("info", "Why does it exist?", "The order you visit nodes *is* the algorithm: **inorder on a BST yields sorted values**; preorder serializes a tree; level order finds shortest paths and minimum depth; postorder computes bottom-up values."),
      EX("On the tree 1(2(4,5),3):", `preorder:  1, 2, 4, 5, 3
inorder:   4, 2, 5, 1, 3
postorder: 4, 5, 2, 3, 1
level:     [[1], [2, 3], [4, 5]]`),
      W("**Common mistakes:** recursion on deep trees hitting the recursion limit (switch to iterative with an explicit stack); postorder/level-order mix-ups; forgetting that inorder on a BST is the sorted-order check for 'validate BST'."),
      T(["Order", "Visit", "Classic use"], [
        ["Preorder", "node, left, right", "serialize / copy tree"],
        ["Inorder", "left, node, right", "sorted order (BST)"],
        ["Postorder", "left, right, node", "bottom-up DP on trees"],
        ["Level order", "row by row", "shortest path, min depth"]
      ]),
      F("Which order? Sorted → inorder. Levels → BFS. Children before parent → postorder. Copy → preorder.")
    ],
    [
      { question: "Why does inorder traversal of a BST give sorted values?", hint: "The BST invariant.", answer: "Every left subtree holds smaller values and every right subtree larger ones, so left→node→right visits values in increasing order." },
      { question: "How would you do preorder iteratively?", hint: "What replaces the call stack?", answer: "Use an explicit stack: push right then left, so left pops first." }
    ],
    { title: "Level order printer", prompt: "Return a list of lists, one per level, using BFS.", starter: "from collections import deque\n\ndef level_order(root):\n    out = []\n    # your code\n    return out" },
    ["binary-tree-level-order", "invert-binary-tree", "max-depth-of-binary-tree"],
    ["bfs", "dfs"],
    ["trees-intro"]
  ),
  lesson(
    "bst-intro",
    "Binary Search Trees",
    "trees",
    "trees",
    "🌲",
    "The sorted tree — O(log n) search, insert and delete when balanced.",
    14,
    40,
    [
      P("A **BST** keeps its values ordered: every left descendant < node value < every right descendant. This invariant makes search, insert and delete O(log n) on balanced trees — the tree version of binary search."),
      C(`def search(root, val):
    if root is None or root.val == val:
        return root
    if val < root.val:
        return search(root.left, val)   # go left — smaller
    return search(root.right, val)      # go right — larger

def insert(root, val):
    if root is None:
        return TreeNode(val)
    if val < root.val:
        root.left = insert(root.left, val)
    else:
        root.right = insert(root.right, val)
    return root`),
      CALL("info", "Why does it exist?", "Sorted data with O(log n) insert — a hash map can't iterate in order, and a sorted array can't insert cheaply. The BST (especially self-balancing like AVL/Red-Black) bridges the gap."),
      EX("Search for 7 in a BST:", `       8
     /   \\
    3     10
   / \\      \\
  1   6      14
     / \\
    4   7

7 < 8 → left; 7 > 3 → right; 7 > 6 → right → found!
Three steps for seven nodes — log2(7) ≈ 3.`),
      W("**Common mistakes:** forgetting the invariant when inserting duplicates; naive insert on sorted input builds a degenerate *linked list* (O(n) search) — that's why balanced trees exist; validating a BST by checking only immediate children."),
      T(["Operation", "Balanced BST", "Sorted array"], [
        ["Search", "O(log n)", "O(log n)"],
        ["Insert", "O(log n)", "O(n) shift"],
        ["Delete", "O(log n)", "O(n) shift"],
        ["Sorted iterate", "O(n)", "O(n)"]
      ]),
      F("BST = binary search with cheap inserts. The invariant is the whole game: left < node < right, at *every* node.")
    ],
    [
      { question: "How do you validate a BST properly?", hint: "Ranges, not neighbors.", answer: "Pass a (lo, hi) range down the recursion: each node must be within (lo, hi), then recurse with tightened bounds — checking only children misses deep violations." },
      { question: "What happens if you insert sorted values 1..n into a naive BST?", hint: "Shape.", answer: "Every value goes to the right → a chain of n nodes. Height becomes n, search becomes O(n) — the degenerate tree." }
    ],
    { title: "BST checker", prompt: "Write is_valid_bst(root) that returns True if the tree satisfies the BST invariant at every node.", starter: "def is_valid_bst(root):\n    def check(node, lo, hi):\n        pass  # your code\n    return check(root, float('-inf'), float('inf'))" },
    ["validate-binary-search-tree", "binary-tree-level-order"],
    ["dfs"],
    ["trees-intro", "tree-traversals"]
  ),
  lesson(
    "heap-intro",
    "Heaps",
    "heap",
    "heap",
    "⛰️",
    "The complete tree that keeps its smallest (or largest) value on top — heapq in Python.",
    14,
    40,
    [
      P("A **heap** is a complete binary tree with the *heap property*: every parent is ≤ its children (min-heap). The smallest value is always at the root — peek is O(1), push/pop are O(log n). Python's `heapq` implements this as a list."),
      C(`from heapq import heappush, heappop, heapify

heap = [5, 2, 8, 1]
heapify(heap)                # O(n) — arrange into a valid heap
heappop(heap)                # 1 — always the smallest
heappush(heap, 0)            # O(log n)

# Internal list order is NOT sorted:
# heap = [1, 2, 8, 5]  — only the parent≤child rule holds`),
      CALL("info", "Why does it exist?", "A full sort gives you everything; a heap gives you *just the best one, repeatedly* — Top-K, Dijkstra, merging k streams, and 'always process the most urgent task' all rely on it."),
      EX("How pop works (sift down):", `Replace root with the last leaf, then bubble it down
swapping with the smaller child until the heap property holds.
That's why push/pop are O(log n): the tree height is log n.`),
      W("**Common mistakes:** expecting heap[1] to be the second smallest (it isn't — heaps aren't sorted lists); mutating elements after push without reheapifying; forgetting Python's heapq is min-only (negate for max)."),
      T(["Structure", "Peek", "Push/Pop"], [
        ["Heap", "O(1)", "O(log n)"],
        ["Sorted list", "O(1)", "O(n) insert"],
        ["Priority queue", "O(1) front", "O(log n)"]
      ]),
      F("Need the best k, again and again → heap. The tree shape is implicit in the list: children of i are at 2i+1 and 2i+2.")
    ],
    [
      { question: "Why is heapify O(n) instead of O(n log n)?", hint: "How many nodes are near the bottom?", answer: "Most nodes sit in the bottom levels where sift-down work is tiny — the sum of heights is O(n), not O(n log n)." },
      { question: "How do you find the second smallest with a heap?", hint: "Pop once, then peek.", answer: "heappop once (removes the root), then heap[0] is the next smallest. But note: the second-smallest was never guaranteed to be at index 1 before popping." }
    ],
    { title: "Heap of k largest", prompt: "Write top_k(nums, k) keeping a heap of size k, returning the k largest values unsorted.", starter: "from heapq import heappush, heappop\n\ndef top_k(nums, k):\n    heap = []\n    for x in nums:\n        pass  # your code\n    return heap" },
    ["kth-largest-element", "k-closest-points-to-origin", "last-stone-weight"],
    ["heap"],
    ["priority-queue"]
  ),
  lesson(
    "top-k-pattern",
    "Top-K Pattern",
    "heap",
    "heap",
    "🏆",
    "Keep a small heap of the best k — O(n log k) instead of O(n log n).",
    12,
    40,
    [
      P("For 'return the k largest / most frequent / closest', keep a **heap of size k**: push each new element, and when the heap exceeds k, pop the smallest. You never store more than k candidates, so each operation is O(log k)."),
      C(`from collections import Counter
from heapq import heappush, heappop

def top_k_frequent(nums, k):
    counts = Counter(nums)          # O(n)
    heap = []                       # (count, value) — min-heap by count
    for value, count in counts.items():
        heappush(heap, (count, value))
        if len(heap) > k:
            heappop(heap)           # evict the least frequent
    return [value for _, value in heap]`),
      CALL("info", "Why does it exist?", "Sorting everything is O(n log n) even when you only need the top k. The size-k heap is O(n log k) time and **O(k) memory** — the standard answer for every Top-K question."),
      EX("Why evicting the min works:", `Heap holds the k best seen so far. When a newcomer arrives,
either it's better than the worst in the heap (replace it)
or it isn't (ignore it). Popping the min = replacing the worst.`),
      W("**Common mistakes:** pushing everything then popping k times (O(n log n)); forgetting to heapify the initial k for O(k); storing (value) instead of (count, value) so the heap orders by the wrong key."),
      T(["Problem", "Heap content"], [
        ["k largest numbers", "values"],
        ["k most frequent", "(count, value)"],
        ["k closest points", "(distance, point)"],
        ["kth smallest", "heap of size k"]
      ]),
      F("Top-K = bounded heap. The moment you hear 'k largest/frequent/closest', reach for heapq and a size-k cap.")
    ],
    [
      { question: "Why is the size-k heap O(n log k) not O(n log n)?", hint: "Heap size.", answer: "Every push/pop costs O(log k) since the heap never exceeds k elements — n operations at O(log k) each." },
      { question: "When would sorting be the better answer anyway?", hint: "Think of k ≈ n.", answer: "When k is close to n, O(n log n) sorting is simpler and comparably fast; the heap wins when k << n." }
    ],
    { title: "K closest", prompt: "Given points and k, return the k closest to the origin using a size-k heap.", starter: "from heapq import heappush, heappop\n\ndef k_closest(points, k):\n    heap = []\n    for x, y in points:\n        d = x * x + y * y\n        pass  # your code\n    return [[x, y] for _, x, y in heap]" },
    ["top-k-frequent-elements", "k-closest-points-to-origin", "kth-largest-element"],
    ["heap"],
    ["heap-intro"]
  ),
  lesson(
    "graphs-intro",
    "Graphs",
    "graphs",
    "graphs",
    "🕸️",
    "Nodes and edges — adjacency lists, and why most graph problems are really BFS/DFS in disguise.",
    15,
    40,
    [
      P("A **graph** is nodes (vertices) connected by edges. The Python representation that matters is the **adjacency list** — a dict mapping each node to its neighbors. Most interview graphs are small and sparse; adjacency lists fit them perfectly."),
      C(`# Adjacency list — the default representation
graph = {
    "A": ["B", "C"],
    "B": ["A", "D"],
    "C": ["A", "D"],
    "D": ["B", "C"]
}

# Build from edge list
from collections import defaultdict
adj = defaultdict(list)
for u, v in edges:
    adj[u].append(v)
    adj[v].append(u)      # undirected — add both directions`),
      CALL("info", "Why does it exist?", "Relationships *between* things — friends, dependencies, roads, state transitions — are graphs. Trees are graphs without cycles; grids are graphs in disguise. BFS and DFS on an adjacency list solve the vast majority of interview graph problems."),
      T(["Concept", "Meaning"], [
        ["Node / vertex", "a thing (often an int 0..n-1)"],
        ["Edge", "a relationship"],
        ["Adjacency list", "node → list of neighbors"],
        ["Directed", "edges have direction (u→v)"],
        ["Weighted", "edges carry cost/distance"]
      ]),
      W("**Common mistakes:** forgetting to add *both* directions for undirected graphs; using an adjacency matrix for sparse graphs (O(n²) memory); not tracking visited → infinite loops; 0- vs 1-indexed node numbering mix-ups."),
      EX("Grids are graphs:", `A 2D grid cell (r, c) connects to its 4 neighbors:
(r-1,c), (r+1,c), (r,c-1), (r,c+1) — bounded by the edges.
Most 'islands' problems are graph traversal on a grid.`),
      F("Graph problem checklist: build adjacency → pick BFS (shortest/levels) or DFS (paths/components) → visited set → traverse.")
    ],
    [
      { question: "Why is an adjacency matrix bad for sparse graphs?", hint: "Memory growth.", answer: "A matrix is n×n regardless of edge count — O(n²) memory. An adjacency list uses O(n + e), matching the actual graph." },
      { question: "How do you avoid revisiting nodes?", hint: "One word.", answer: "A visited set (or marking nodes in place on grids) — without it, cycles cause infinite traversal." }
    ],
    { title: "Build adjacency", prompt: "Given edges like [[0,1],[1,2],[2,0]] (undirected), build and return an adjacency list as a dict of lists.", starter: "from collections import defaultdict\n\ndef build_adj(n, edges):\n    adj = defaultdict(list)\n    for u, v in edges:\n        pass  # your code\n    return adj" },
    ["number-of-islands", "course-schedule", "clone-graph"],
    ["bfs", "dfs"],
    ["queue-intro", "recursion-intro"]
  ),
  lesson(
    "bfs",
    "Breadth-First Search",
    "graphs",
    "graphs",
    "🌊",
    "Level by level with a queue — shortest paths in unweighted graphs.",
    15,
    45,
    [
      P("**BFS** explores a graph **level by level**: all nodes at distance 1, then distance 2, and so on. Because of that order, the first time BFS reaches a node is via a **shortest path** (in unweighted graphs)."),
      C(`from collections import deque

def bfs(start, adj):
    q = deque([start])
    visited = {start}
    while q:
        node = q.popleft()
        for nxt in adj[node]:
            if nxt not in visited:
                visited.add(nxt)
                q.append(nxt)

# Shortest distances: track level as you go
def shortest_distances(start, adj):
    dist = {start: 0}
    q = deque([start])
    while q:
        node = q.popleft()
        for nxt in adj[node]:
            if nxt not in dist:
                dist[nxt] = dist[node] + 1
                q.append(nxt)
    return dist`),
      CALL("info", "Why does it exist?", "'Shortest number of steps', 'minimum moves', 'nearest X' — whenever distance means *number of edges*, BFS is the answer. It also solves level-order problems on trees and multi-source flooding on grids."),
      EX("Levels of BFS:", `graph: 0—1—2, 0—3
q=[0]      level 0: {0}
q=[1,3]    level 1: {1, 3}
q=[2]      level 2: {2}
The level of each node = its shortest distance from 0.`),
      W("**Common mistakes:** marking visited *when popping* instead of when enqueuing (same node enqueued many times — quadratic blow-up on dense graphs); using DFS where BFS is required (BFS ≠ recursion); forgetting multi-source BFS seeds all sources at distance 0."),
      T(["BFS vs DFS", "BFS"], [
        ["Order", "level by level"],
        ["Structure", "queue"],
        ["Shortest path (unweighted)", "✅ first discovery is shortest"],
        ["Memory", "frontier can be wide"]
      ]),
      F("Edges = steps → BFS. Distance array + queue + visited-at-enqueue. That's the whole pattern.")
    ],
    [
      { question: "Why must you mark nodes visited when enqueuing, not when popping?", hint: "Dupes in the queue.", answer: "Without the check at enqueue time, a node can be enqueued multiple times before it's popped — blowing up the queue on dense graphs." },
      { question: "How do you find the shortest path *and* the path itself with BFS?", hint: "Remember where you came from.", answer: "Track a 'parent' map: when discovering nxt from node, set parent[nxt] = node. After BFS, walk parents backward from the target." }
    ],
    { title: "Nearest zero", prompt: "Given a 0/1 grid, return a grid where each cell holds its distance to the nearest 0. Use multi-source BFS.", starter: "from collections import deque\n\ndef update_matrix(grid):\n    rows, cols = len(grid), len(grid[0])\n    dist = [[None] * cols for _ in range(rows)]\n    q = deque()\n    # seed all zeros at distance 0\n    pass  # your code\n    return dist" },
    ["number-of-islands", "binary-tree-level-order", "clone-graph"],
    ["bfs"],
    ["graphs-intro"]
  ),
  lesson(
    "dfs",
    "Depth-First Search",
    "graphs",
    "graphs",
    "🕳️",
    "Dive deep with a stack (or recursion) — components, paths and cycle detection.",
    15,
    45,
    [
      P("**DFS** explores as deep as possible before backtracking. It's naturally recursive (or uses an explicit stack) and is the tool for **connectivity** (islands, components), **path existence**, and **cycle detection**."),
      C(`def dfs(node, adj, visited):
    visited.add(node)
    for nxt in adj[node]:
        if nxt not in visited:
            dfs(nxt, adj, visited)

# Iterative — explicit stack
def dfs_iter(start, adj):
    visited = {start}
    stack = [start]
    while stack:
        node = stack.pop()
        for nxt in adj[node]:
            if nxt not in visited:
                visited.add(nxt)
                stack.append(nxt)`),
      CALL("info", "Why does it exist?", "Some questions need *depth before breadth*: 'is there a path?', 'how many islands?', 'is there a cycle?', topological order. DFS explores whole regions cheaply — O(n + e) with no frontier memory blow-up."),
      EX("Counting connected components:", `for node in all_nodes:
    if node not in visited:
        dfs(node, adj, visited)   # one full region
        components += 1           # each DFS = one component`),
      W("**Common mistakes:** recursion depth on big graphs (use an explicit stack); missing the visited set; confusing DFS-order with BFS-order; in directed cycle detection you need *three* states (unvisited / in-stack / done), not two."),
      T(["Situation", "Use"], [
        ["Connectivity / components", "DFS from each unvisited node"],
        ["Path existence", "DFS to target"],
        ["Cycle (directed)", "3-state DFS (white/gray/black)"],
        ["Topological sort", "DFS post-order, reversed"]
      ]),
      F("DFS = 'go as far as you can, then backtrack'. Components, cycles, topo-sort — all post-order thinking.")
    ],
    [
      { question: "Why does cycle detection in directed graphs need three states?", hint: "Forward vs back edge.", answer: "With two states you can't tell a *back edge* (to an ancestor still on the stack → cycle) from a *cross edge* (to an already-done node → fine). The 'in-stack' state makes the distinction." },
      { question: "What's DFS's time complexity on an adjacency list?", hint: "Nodes + edges.", answer: "O(n + e) — each node is visited once and each edge examined once." }
    ],
    { title: "Island counter", prompt: "Given a grid of '1' (land) and '0' (water), count the number of islands (4-directionally connected land).", starter: "def num_islands(grid):\n    if not grid:\n        return 0\n    rows, cols = len(grid), len(grid[0])\n    def sink(r, c):\n        pass  # your code\n    count = 0\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == \"1\":\n                count += 1\n                sink(r, c)\n    return count" },
    ["number-of-islands", "course-schedule", "clone-graph"],
    ["dfs"],
    ["graphs-intro"]
  ),
  lesson(
    "graph-advanced",
    "Advanced Graph Algorithms",
    "graphs",
    "graphs",
    "🧠",
    "Topological sort, Dijkstra and Union-Find — the three heavy hitters.",
    20,
    60,
    [
      P("Three algorithms round out interview graphs: **topological sort** (order a DAG — course prerequisites), **Dijkstra** (shortest path with weights), and **Union-Find** (dynamic connectivity — friend circles, redundant connections)."),
      C(`# Topological sort via Kahn's algorithm (BFS on in-degrees)
from collections import deque, defaultdict
def topo_sort(n, edges):
    adj = defaultdict(list); indeg = [0] * n
    for u, v in edges:
        adj[u].append(v); indeg[v] += 1
    q = deque([i for i in range(n) if indeg[i] == 0])
    order = []
    while q:
        u = q.popleft(); order.append(u)
        for v in adj[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []   # [] = cycle!

# Dijkstra — shortest path, weighted non-negative
from heapq import heappush, heappop
def dijkstra(start, adj):
    dist = {start: 0}
    heap = [(0, start)]
    while heap:
        d, u = heappop(heap)
        if d > dist.get(u, float("inf")):
            continue
        for v, w in adj[u]:
            nd = d + w
            if nd < dist.get(v, float("inf")):
                dist[v] = nd
                heappush(heap, (nd, v))
    return dist`),
      CALL("info", "Why does it exist?", "Real questions hide these: 'order courses' = topo sort; 'cheapest flight / network delay' = Dijkstra; 'friend circles / redundant connection' = Union-Find. Recognizing the disguise is the skill."),
      EX("Union-Find — find + union with path compression:", `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]  # halving
            x = self.parent[x]
        return x
    def union(self, a, b):
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.rank[ra] < self.rank[rb]:
            ra, rb = rb, ra
        self.parent[rb] = ra
        if self.rank[ra] == self.rank[rb]:
            self.rank[ra] += 1
        return True`),
      W("**Common mistakes:** Dijkstra with negative weights (use Bellman-Ford); topo sort returning a partial order when a cycle exists (check length); Union-Find without path compression (O(n) finds); forgetting visited/finalized sets in Dijkstra."),
      T(["Algorithm", "Detect by", "Cost"], [
        ["Topo sort", "'prerequisites', 'order', DAG", "O(n + e)"],
        ["Dijkstra", "'shortest/cheapest path', weights", "O((n+e) log n)"],
        ["Union-Find", "'connected', 'groups', 'redundant edge'", "O(α(n)) ≈ O(1)"]
      ]),
      F("Learn to name the disguise: order → topo, weighted shortest → Dijkstra, dynamic connectivity → DSU.")
    ],
    [
      { question: "Why does Dijkstra fail with negative edge weights?", hint: "The finalized-node assumption.", answer: "Dijkstra finalizes a node's distance when popped, assuming later paths can only be longer. A negative edge can make a *later* path shorter, breaking that assumption." },
      { question: "How does Kahn's algorithm detect a cycle?", hint: "Node count.", answer: "If the produced order has fewer than n nodes, some nodes never reached in-degree 0 — a cycle is blocking them." }
    ],
    { title: "Course order", prompt: "Given num_courses and prerequisites [[a,b]] meaning 'b before a', return a valid order or [] if impossible.", starter: "from collections import deque, defaultdict\n\ndef find_order(num_courses, prerequisites):\n    adj = defaultdict(list)\n    indeg = [0] * num_courses\n    for a, b in prerequisites:\n        adj[b].append(a)\n        indeg[a] += 1\n    q = deque([i for i in range(num_courses) if indeg[i] == 0])\n    order = []\n    while q:\n        pass  # your code\n    return order if len(order) == num_courses else []" },
    ["course-schedule", "number-of-islands", "network-delay-time"],
    ["topological-sort", "union-find", "dfs", "bfs"],
    ["graphs-intro", "bfs", "dfs"]
  ),
  lesson(
    "greedy-intro",
    "Greedy",
    "greedy",
    "greedy",
    "🎯",
    "Make the locally optimal choice at each step — and prove it's globally optimal.",
    14,
    40,
    [
      P("A **greedy** algorithm makes the best choice *right now* and never revisits it. It works only when local optimality guarantees global optimality — the proof is the hard part, and it's what interviewers probe."),
      CALL("info", "Why does it exist?", "Some problems have a structure where the locally-best move is always safe — coin systems, scheduling, interval coverage. Greedy turns exponential search into a single pass, and recognizing *when* it applies is a core interview skill."),
      C(`# Classic: maximum number of non-overlapping intervals
def erase_overlap(intervals):
    intervals.sort(key=lambda x: x[1])   # sort by end time
    end = float("-inf")
    kept = 0
    for s, e in intervals:
        if s >= end:                     # doesn't overlap what we kept
            kept += 1
            end = e
    return len(intervals) - kept`),
      CALL("tip", "When does greedy work?", "Test it: the **exchange argument** — if an optimal solution differs from your greedy choice, you can swap in the greedy choice without making it worse. If you can't make that swap, greedy is wrong (and you probably need DP)."),
      EX("Why 'earliest finish' is optimal for intervals:", `The interval that ends earliest leaves the most room for everything
else. Any optimal solution can be adjusted to include it first
without dropping anything — that's the exchange argument.`),
      W("**Common mistakes:** applying greedy without checking counterexamples (coins {1,3,4} with 6: greedy gives 4+1+1, optimal is 3+3); sorting by the wrong key; missing the tie-break rule."),
      T(["Problem", "Greedy choice"], [
        ["Interval scheduling", "earliest finish time"],
        ["Jump game", "furthest reachable"],
        ["Coin change (canonical)", "largest coin ≤ remaining"],
        ["Huffman coding", "merge two smallest"]
      ]),
      F("Greedy = one decision, never undone. Always hunt for a counterexample before trusting it.")
    ],
    [
      { question: "Give a counterexample where greedy coin change fails.", hint: "Non-canonical coin system.", answer: "Coins {1, 3, 4}, amount 6: greedy picks 4 then 1 then 1 (3 coins), but 3+3 is 2 coins. Greedy needs the coin system to be canonical." },
      { question: "How do you verify a greedy choice is safe?", hint: "The proof technique.", answer: "Exchange argument: show any optimal solution can be transformed to include your greedy choice without losing optimality." }
    ],
    { title: "Jump game", prompt: "Given nums where nums[i] is the max jump length from i, return True if you can reach the last index.", starter: "def can_jump(nums):\n    furthest = 0\n    for i, jump in enumerate(nums):\n        if i > furthest:\n            return False\n        pass  # your code\n    return True" },
    ["jump-game", "best-time-to-buy-and-sell-stock", "non-overlapping-intervals"],
    ["greedy"],
    ["sorting-intro"]
  ),
  lesson(
    "intervals",
    "Intervals",
    "greedy",
    "greedy",
    "📅",
    "Sort by start or end, then sweep — the interval playbook.",
    12,
    35,
    [
      P("Interval problems (meetings, ranges, schedules) all follow a playbook: **sort**, then **sweep** once, tracking the current merged range or overlap condition. The sort key (start vs end) depends on the question."),
      C(`# Merge overlapping intervals
def merge_intervals(intervals):
    intervals.sort()                     # sort by start
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)   # extend
        else:
            merged.append([start, end])               # new range
    return merged`),
      CALL("info", "Why does it exist?", "Sorted intervals become a single left-to-right sweep — each new interval only needs to talk to the *previous* one. That's O(n log n) for sorting + O(n) sweep instead of O(n²) pairwise checks."),
      EX("The three comparison cases:", `previous:  [1, 5]
candidate:  [2, 3]  contained → merge (no change)
            [2, 8]  overlaps  → extend end to 8
            [6, 9]  disjoint  → new interval
Overlap test: start <= prev_end`),
      W("**Common mistakes:** forgetting the input may be unsorted; using `start < end` when inclusive bounds need `<=`; mutating the input list while iterating; sorting by end when the merge needs start-order."),
      T(["Problem", "Sort key", "Trick"], [
        ["Merge intervals", "start", "extend last end"],
        ["Meeting rooms (count)", "start", "heap of end times"],
        ["Max non-overlapping", "end", "greedy earliest finish"],
        ["Insert interval", "start", "three-phase walk"]
      ]),
      F("Intervals = sort + sweep. Overlap ⇔ `start <= prev_end`. Everything else is a variation.")
    ],
    [
      { question: "Why sort by start for merging but by end for max-non-overlapping?", hint: "What does each sort enable?", answer: "Merging needs to know what comes next spatially (start order). Scheduling needs the earliest-finishing interval to leave maximum room (end order)." },
      { question: "How do you count the minimum meeting rooms needed?", hint: "Think of start = +1, end = -1.", answer: "Sort all events, sweep counting active meetings: +1 on start, -1 on end; the running max is the rooms needed. (Or use a min-heap of end times.)" }
    ],
    { title: "Meeting rooms", prompt: "Given intervals [start, end], return the minimum number of conference rooms required.", starter: "from heapq import heappush, heappop\n\ndef min_rooms(intervals):\n    intervals.sort(key=lambda x: x[0])\n    heap = []\n    for s, e in intervals:\n        pass  # your code\n    return len(heap)" },
    ["meeting-rooms-ii", "insert-interval", "non-overlapping-intervals"],
    ["intervals", "greedy", "heap"],
    ["greedy-intro", "priority-queue"]
  ),
  lesson(
    "dp-intro",
    "Dynamic Programming",
    "dp",
    "dp",
    "🧠",
    "Overlapping subproblems + optimal substructure — memoize, then tabulate.",
    18,
    50,
    [
      P("**Dynamic programming** solves problems by breaking them into overlapping subproblems and **storing** their answers. Two ingredients: **optimal substructure** (the best answer for n builds from best answers for smaller inputs) and **overlapping subproblems** (the same smaller inputs get recomputed)."),
      C(`# Step 1: recursion (correct but exponential)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

# Step 2: memoization — store answers (top-down)
from functools import lru_cache
@lru_cache(None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

# Step 3: tabulation — build bottom-up (iterative)
def fib(n):
    if n < 2:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`),
      CALL("info", "Why does it exist?", "Naive recursion recomputes the same subproblems exponentially. DP recognizes that fib(3) is asked again and again — compute each subproblem **once**, and the exponential tree collapses to linear work."),
      H("How to discover the state"),
      P("Ask: *what information about the past determines the future?* That's your DP state. For 'climb stairs', the answer to step i depends only on steps i-1 and i-2 — the state is a single index."),
      EX("Climbing stairs — the template:", `# ways(i) = ways(i-1) + ways(i-2)
def climb(n):
    if n <= 2:
        return n
    a, b = 1, 2          # ways(1), ways(2)
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`),
      W("**Common mistakes:** skipping the brute-force/recursive step (DP without understanding the recurrence is memorization, not learning); wrong base cases; forgetting the state variables that actually matter (index alone is often not enough — include the carry, the sum, the remaining capacity)."),
      T(["Stage", "Question"], [
        ["State", "What past info determines the future?"],
        ["Transition", "How does dp[i] build from smaller dp values?"],
        ["Base case", "What are the trivial inputs?"],
        ["Final answer", "Which dp cell holds the result?"]
      ]),
      F("DP = recursion + memoization. Master the recurrence first; tabulation is just an optimization.")
    ],
    [
      { question: "What's the difference between memoization and tabulation?", hint: "Top-down vs bottom-up.", answer: "Memoization is recursive with cached answers (only computes what's needed); tabulation is iterative, filling the table in order (no recursion overhead, easier space optimization)." },
      { question: "How do you know a problem is DP?", hint: "Two ingredients.", answer: "Optimal substructure (best(n) from best(smaller)) + overlapping subproblems (same subproblems recomputed). If no overlap, plain recursion/divide-conquer suffices." }
    ],
    { title: "House robber", prompt: "Given money in houses along a street (no two adjacent), return the max you can rob. dp[i] = max(dp[i-1], nums[i] + dp[i-2]).", starter: "def rob(nums):\n    if not nums:\n        return 0\n    if len(nums) == 1:\n        return nums[0]\n    prev2, prev1 = nums[0], max(nums[0], nums[1])\n    for x in nums[2:]:\n        pass  # your code\n    return prev1" },
    ["house-robber", "climbing-stairs", "fibonacci-number"],
    ["dynamic-programming"],
    ["recursion-intro", "big-o-basics"]
  ),
  lesson(
    "dp-1d",
    "1D Dynamic Programming",
    "dp",
    "dp",
    "📏",
    "One-index state DP — climbing, robbing, jumping, breaking words.",
    15,
    45,
    [
      P("**1D DP** has a single state dimension — usually the position in an array. The recurrence looks back at a constant number of earlier cells. Mastering it builds the muscle for 2D and beyond."),
      C(`# House robber — two-state decision
def rob(nums):
    if not nums:
        return 0
    prev2, prev1 = 0, nums[0]
    for x in nums[1:]:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1

# Word break — reachability over prefixes
def word_break(s, words):
    words = set(words)
    dp = [False] * (len(s) + 1)
    dp[0] = True
    for i in range(1, len(s) + 1):
        for w in words:
            if i >= len(w) and dp[i - len(w)] and s[i-len(w):i] == w:
                dp[i] = True
                break
    return dp[-1]`),
      CALL("info", "Why does it exist?", "Decisions along a sequence — rob or skip, take or not, split or not — have an elegant one-dimensional state. The recurrence *is* the algorithm; the loop is just bookkeeping."),
      EX("Space optimization pattern:", `dp[i] depends only on dp[i-1] and dp[i-2]?
Then keep two variables instead of the whole array:
O(n) time, O(1) space — interviewers love this flourish.`),
      W("**Common mistakes:** confusing 'max' with 'count' recurrences; forgetting the empty-input base case; slicing strings in the inner loop making word-break O(n²·k) without noticing; not verifying dp[0] (empty prefix) semantics."),
      T(["Problem", "State", "Recurrence"], [
        ["Climbing stairs", "i", "dp[i] = dp[i-1] + dp[i-2]"],
        ["House robber", "i", "dp[i] = max(dp[i-1], x + dp[i-2])"],
        ["Word break", "i (prefix)", "dp[i] = any(dp[i-len(w)] and match)"],
        ["Max subarray", "i (ending here)", "cur = max(x, cur + x)"]
      ]),
      F("1D DP = define dp[i] in one sentence, write the recurrence, then ask: *can I drop the table to two variables?*")
    ],
    [
      { question: "When can you drop the DP array to O(1) space?", hint: "Look at the recurrence's reach.", answer: "When dp[i] only references a constant window of earlier cells (i-1, i-2), keep just those as rolling variables." },
      { question: "In word break, what does dp[i] represent and what's the base case?", hint: "Prefixes.", answer: "dp[i] = 'the first i characters are segmentable'. dp[0] = True (empty prefix)." }
    ],
    { title: "Min cost climbing", prompt: "Given cost[i] to step on stair i, return the min cost to reach the top (can start at 0 or 1, climb 1 or 2 steps).", starter: "def min_cost(cost):\n    a, b = cost[0], cost[1]\n    for c in cost[2:]:\n        pass  # your code\n    return min(a, b)" },
    ["climbing-stairs", "house-robber", "word-break"],
    ["dynamic-programming"],
    ["dp-intro"]
  ),
  lesson(
    "dp-2d",
    "2D Dynamic Programming",
    "dp",
    "dp",
    "📐",
    "Two-index states — grids, strings, knapsack — and the table that makes DP visible.",
    18,
    60,
    [
      P("**2D DP** has two state dimensions: position in a grid, or indices into two strings, or (item, capacity) in a knapsack. The recurrence typically looks **up** and **left** in the table."),
      C(`# Unique paths on a grid — dp[r][c] = ways to reach (r, c)
def unique_paths(m, n):
    dp = [[1] * n for _ in range(m)]
    for r in range(1, m):
        for c in range(1, n):
            dp[r][c] = dp[r-1][c] + dp[r][c-1]
    return dp[m-1][n-1]

# LCS — longest common subsequence
def lcs(a, b):
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i-1] == b[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    return dp[m][n]`),
      CALL("info", "Why does it exist?", "The state needs two pieces of past information — where you are in each string, or what you've considered and how much capacity remains. The 2D table *is* the state space made visible."),
      EX("Why the +1 row/column:", `dp[i][j] with i or j = 0 means 'empty prefix' — the base case is
0 (nothing to match). Padding the table with a zero row and
column removes all boundary conditionals.`),
      W("**Common mistakes:** forgetting the padding row/column (index-out-of-range at boundaries); using 1-based indexing in the recurrence but 0-based in the data; copying rows instead of building fresh (`[[0]*n]*m` shares rows!); choosing the wrong state (e.g. tracking sum instead of capacity)."),
      T(["Problem", "State", "Table size"], [
        ["Unique paths", "(r, c)", "m × n"],
        ["LCS", "(i, j)", "(m+1) × (n+1)"],
        ["Knapsack", "(item, capacity)", "n × (cap+1)"],
        ["Edit distance", "(i, j)", "(m+1) × (n+1)"]
      ]),
      F("2D DP = what two facts about the past matter? Grid→position, strings→indices, knapsack→item+capacity.")
    ],
    [
      { question: "Why do LCS tables use (m+1)×(n+1) with a zero border?", hint: "Base case.", answer: "dp[0][j] and dp[i][0] represent empty prefixes — LCS length 0. The border encodes base cases without if-statements." },
      { question: "What's the complexity of the LCS solution?", hint: "Two nested loops.", answer: "O(m·n) time and space — every cell in the table filled once." }
    ],
    { title: "Min path sum", prompt: "Given an m×n grid of non-negative numbers, find the min sum along a path from (0,0) to (m-1,n-1), moving only down or right.", starter: "def min_path_sum(grid):\n    rows, cols = len(grid), len(grid[0])\n    dp = [[0] * cols for _ in range(rows)]\n    dp[0][0] = grid[0][0]\n    for c in range(1, cols):\n        dp[0][c] = dp[0][c-1] + grid[0][c]\n    for r in range(1, rows):\n        dp[r][0] = dp[r-1][0] + grid[r][0]\n    for r in range(1, rows):\n        for c in range(1, cols):\n            pass  # your code\n    return dp[rows-1][cols-1]" },
    ["unique-paths", "longest-common-subsequence", "edit-distance"],
    ["dynamic-programming"],
    ["dp-intro", "dp-1d"]
  ),
  lesson(
    "dp-patterns",
    "DP Patterns",
    "dp",
    "dp",
    "🧭",
    "Recognize the recurrence family before you write a single line.",
    15,
    45,
    [
      P("DP problems cluster into **families** with recognizable states and recurrences. Name the family first and the recurrence nearly writes itself."),
      T(["Family", "State", "Tell-tale"], [
        ["Linear sequence", "i", "rob, climb, max subarray"],
        ["Two sequences", "(i, j)", "LCS, edit distance"],
        ["Grid paths", "(r, c)", "unique paths, min path sum"],
        ["Knapsack 0/1", "(i, cap)", "take-or-skip with capacity"],
        ["Partition", "i with target sum", "can we split evenly?"],
        ["Interval DP", "(l, r)", "burst balloons, palindromic splits"]
      ]),
      C(`# 0/1 knapsack — the take-or-skip skeleton
def knapsack(weights, values, capacity):
    n = len(weights)
    dp = [0] * (capacity + 1)
    for i in range(n):
        for cap in range(capacity, weights[i] - 1, -1):  # backwards!
            dp[cap] = max(dp[cap], dp[cap - weights[i]] + values[i])
    return dp[capacity]`),
      CALL("info", "Why does it exist?", "Interviews rarely ask 'solve this knapsack' — they ask *disguised* versions ('split array with equal sum', 'minimum difference of subsets'). Pattern recognition is what turns the disguise back into the family."),
      EX("Why the inner loop runs backwards:", `dp[cap] = max(dp[cap], dp[cap - w] + v) reads a *previous row* value.
Running forward would let one item be used multiple times
(unbounded knapsack). Backwards = 0/1.`),
      W("**Common mistakes:** forward loop turning 0/1 into unbounded knapsack; checking items in the wrong order for partition problems; forcing DP onto problems that are greedy (sorting-based) or two-pointer; skipping the space-optimization conversation when the recurrence only needs the last row."),
      F("Name the family → write the recurrence → pad the base cases → optimize the space. Four steps, every time.")
    ],
    [
      { question: "What's the difference between 0/1 and unbounded knapsack in code?", hint: "Loop direction.", answer: "0/1 iterates capacity *backwards* so each item is used at most once; unbounded iterates *forwards*, letting items repeat." },
      { question: "'Can we partition the array into two equal-sum subsets?' — which family?", hint: "Target sum.", answer: "0/1 knapsack: can a subset reach sum/2? dp[cap] = True if reachable with some subset." }
    ],
    { title: "Partition check", prompt: "Return True if nums can be partitioned into two subsets with equal sum (0/1 knapsack on target = sum/2).", starter: "def can_partition(nums):\n    total = sum(nums)\n    if total % 2:\n        return False\n    target = total // 2\n    dp = [False] * (target + 1)\n    dp[0] = True\n    for x in nums:\n        pass  # your code\n    return dp[target]" },
    ["partition-equal-subset-sum", "coin-change", "longest-increasing-subsequence"],
    ["dynamic-programming"],
    ["dp-2d"]
  ),
  lesson(
    "trie-intro",
    "Tries",
    "advanced-dsa",
    "trees",
    "🔠",
    "The prefix tree — autocomplete, word search and prefix queries in O(length).",
    14,
    40,
    [
      P("A **trie** (prefix tree) stores strings along paths: each node holds children keyed by characters, and a flag marking word ends. Lookup, insert and prefix queries all run in **O(length of the string)** — independent of how many strings are stored."),
      C(`class TrieNode:
    def __init__(self):
        self.children = {}
        self.is_end = False

class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):
        node = self.root
        for ch in word:
            node = node.children.setdefault(ch, TrieNode())
        node.is_end = True

    def search(self, word):
        node = self.root
        for ch in word:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return node.is_end

    def starts_with(self, prefix):
        node = self.root
        for ch in prefix:
            if ch not in node.children:
                return False
            node = node.children[ch]
        return True`),
      CALL("info", "Why does it exist?", "A set of strings answers 'is this word present?' in O(length) via hashing — but *prefix* queries ('all words starting with ap') need a structure that shares prefixes. The trie shares them, making autocomplete, word squares and dictionary searches fast."),
      EX("Sharing prefixes:", `Insert "app" then "apple":
root —a—p—p—(end)
            └—l—e—(end)
The second insert reuses the first three nodes. Storage is
proportional to total characters, not words × length.`),
      W("**Common mistakes:** forgetting the is_end flag (search('app') would match the prefix of 'apple'); not creating child nodes on insert; mixing trie semantics with hash-set semantics (trie wins only for prefix queries)."),
      T(["Operation", "Cost"], [
        ["Insert", "O(L)"],
        ["Search exact", "O(L)"],
        ["Prefix query", "O(L)"],
        ["Space", "O(total characters)"]
      ]),
      F("Prefixes → trie. The node *is* a character; the path *is* the word.")
    ],
    [
      { question: "Why can't a hash set answer prefix queries efficiently?", hint: "What would you have to scan?", answer: "A set gives exact matches in O(L), but 'starts with ap' means scanning every word — O(total length). The trie answers it in O(L) by walking the shared prefix path." },
      { question: "What marks a word's end in a trie?", hint: "Not the node's existence.", answer: "A boolean is_end flag on the node — the node itself only marks a character position, and 'app' must be distinguishable from a prefix of 'apple'." }
    ],
    { title: "Word dictionary", prompt: "Implement a trie with insert, search and starts_with.", starter: "class Trie:\n    def __init__(self):\n        self.children = {}\n        self.is_end = False\n    def insert(self, word):\n        pass  # your code" },
    ["implement-trie", "word-search-ii"],
    ["trie"],
    ["strings-intro", "hash-set"]
  ),
  lesson(
    "advanced-topics",
    "Advanced Topics",
    "advanced-dsa",
    "advanced",
    "🚀",
    "Segment trees, Fenwick trees, bit manipulation and string matching — the interview-extras tier.",
    18,
    60,
    [
      P("These appear less often, but when they do, knowing the *idea* — not the full implementation — sets you apart. Segment/Fenwick trees answer **range queries with updates**; bit manipulation is a bag of fast tricks; KMP/Rabin-Karp do pattern matching faster than naive scanning."),
      C(`# Bit manipulation — the core tricks
x & 1            # last bit (odd check)
x & (x - 1)      # clears lowest set bit (count bits!)
x | (1 << i)     # set bit i
x & ~(1 << i)    # clear bit i
x ^ y            # XOR — toggles; x ^ x == 0

# Fenwick tree (BIT) — prefix sums with point updates
class BIT:
    def __init__(self, n):
        self.n = n
        self.tree = [0] * (n + 1)
    def add(self, i, delta):          # point update
        i += 1
        while i <= self.n:
            self.tree[i] += delta
            i += i & -i
    def prefix(self, i):              # sum [0..i]
        i += 1
        s = 0
        while i > 0:
            s += self.tree[i]
            i -= i & -i
        return s`),
      CALL("info", "Why does it exist?", "Naive range-sum queries are O(n) each; with updates mixed in, prefix-sum precomputation breaks. Fenwick/segment trees answer both in O(log n). Bit tricks make common checks branchless and elegant — and XOR is the answer to half of 'find the odd one out' problems."),
      EX("Count set bits — the trick:", `def popcount(x):
    count = 0
    while x:
        x &= x - 1      # drop the lowest 1-bit
        count += 1
    return count`),
      W("**Common mistakes:** treating the Fenwick tree as 0-indexed internally (it's 1-indexed — add 1); applying bit tricks to negative numbers without care (Python ints are unbounded); jumping to segment trees when a simple prefix sum or sort suffices."),
      T(["Topic", "Signals", "Cost"], [
        ["Fenwick tree", "'range sum + point update'", "O(log n) each"],
        ["Segment tree", "'range query + range update'", "O(log n) each"],
        ["KMP / Rabin-Karp", "'find pattern in text'", "O(n + m)"],
        ["Bit manipulation", "XOR, subsets, flags", "O(1) / O(2ⁿ) subsets"]
      ]),
      F("Range query + update → Fenwick. Pattern match → KMP/Rabin-Karp. Odd-one-out → XOR. Reach for these only after the simpler tool is ruled out.")
    ],
    [
      { question: "When would you choose a Fenwick tree over a plain prefix-sum array?", hint: "Mutations.", answer: "Prefix sums answer queries in O(1) but rebuilding after an update is O(n). Fenwick supports both query and update in O(log n) — it wins when the array changes between queries." },
      { question: "Why does x & (x-1) clear the lowest set bit?", hint: "Borrowing in binary.", answer: "Subtracting 1 borrows through trailing zeros, flipping the lowest 1 to 0 and all zeros below it to 1; AND-ing keeps the higher bits and drops that lowest 1." }
    ],
    { title: "Single number", prompt: "Given nums where every element appears twice except one, return the lone element using XOR.", starter: "def single_number(nums):\n    result = 0\n    for x in nums:\n        pass  # your code\n    return result" },
    ["single-number", "range-sum-query"],
    [],
    ["big-o-basics"]
  )
];
