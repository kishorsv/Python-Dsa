import type { Company } from "./types";

// Focus areas are preparation patterns based on publicly reported interview
// tendencies. They are NOT a guarantee that a specific company asks a
// specific question. The UI states this clearly.
export const COMPANIES: Company[] = [
  {
    slug: "google",
    name: "Google",
    emoji: "🔵",
    tagline: "Depth over speed — expect to design, prove, and optimize.",
    focusAreas: [
      { pattern: "arrays", weight: 5, note: "Prefix sums, subarray problems, in-place manipulation" },
      { pattern: "hash-map", weight: 5, note: "Seen-before and counting patterns dominate" },
      { pattern: "trees", weight: 4, note: "Traversals, BST validation, LCA" },
      { pattern: "graphs", weight: 4, note: "BFS/DFS on grids and adjacency lists, topological sort" },
      { pattern: "dynamic-programming", weight: 4, note: "1D and 2D recurrences with clean state definitions" },
      { pattern: "binary-search", weight: 3, note: "Boundary variants and search on the answer" },
      { pattern: "backtracking", weight: 3, note: "Subsets, permutations, constraint problems" },
      { pattern: "heap", weight: 2, note: "Top-K and k-way merges" }
    ],
    problemIds: [
      "two-sum", "maximum-subarray", "longest-substring-without-repeating", "container-with-most-water",
      "three-sum", "product-of-array-except-self", "subarray-sum-equals-k", "max-sliding-window",
      "group-anagrams", "course-schedule", "number-of-islands", "validate-binary-search-tree",
      "climbing-stairs", "house-robber", "fibonacci-number", "search-in-rotated-sorted-array",
      "koko-eating-bananas", "k-closest-points-to-origin", "letter-combinations-of-a-phone-number", "word-break"
    ],
    tips: [
      "Always state your brute force first, then the optimized approach with complexity.",
      "Google interviews reward clean, provable reasoning — practice explaining the 'why' of each step.",
      "Test your code on a small example out loud before running it."
    ]
  },
  {
    slug: "amazon",
    name: "Amazon",
    emoji: "🟠",
    tagline: "Breadth and volume — clean code on a wide range of classics.",
    focusAreas: [
      { pattern: "arrays", weight: 5, note: "Two pointers, sliding window, Kadane" },
      { pattern: "hash-map", weight: 5, note: "Two Sum-style lookups and frequency maps" },
      { pattern: "strings", weight: 4, note: "Anagrams, substrings, palindrome variants" },
      { pattern: "stack", weight: 3, note: "Monotonic stack, valid parentheses" },
      { pattern: "linked-lists", weight: 3, note: "Reversal, merging, cycle detection" },
      { pattern: "trees", weight: 3, note: "Level order, max depth, zigzag" },
      { pattern: "greedy", weight: 3, note: "Interval scheduling and optimization" }
    ],
    problemIds: [
      "two-sum", "best-time-to-buy-and-sell-stock", "maximum-subarray", "longest-substring-without-repeating",
      "valid-anagram", "group-anagrams", "three-sum", "product-of-array-except-self", "subarray-sum-equals-k",
      "container-with-most-water", "maximum-average-subarray", "valid-palindrome", "valid-parentheses",
      "reverse-linked-list", "merge-two-sorted-lists", "middle-of-linked-list", "binary-tree-level-order",
      "max-depth-of-binary-tree", "invert-binary-tree", "meeting-rooms-ii", "insert-interval",
      "number-of-islands", "top-k-frequent-elements", "jump-game", "house-robber"
    ],
    tips: [
      "Amazon emphasizes working, well-organized code over cleverness — keep functions small.",
      "Be ready for follow-ups that add constraints (memory, single pass, in-place).",
      "Practice the 'two sum family': two sum, three sum, subarray sum equals k."
    ]
  },
  {
    slug: "microsoft",
    name: "Microsoft",
    emoji: "🟢",
    tagline: "Solid fundamentals — arrays, strings, and careful edge-case handling.",
    focusAreas: [
      { pattern: "arrays", weight: 5, note: "Rotation, duplicates, in-place tricks" },
      { pattern: "strings", weight: 4, note: "Parsing, anagrams, substring search" },
      { pattern: "hash-map", weight: 3, note: "Frequency and seen-before patterns" },
      { pattern: "linked-lists", weight: 3, note: "Reversal and merging" },
      { pattern: "sorting", weight: 3, note: "Dutch flag, interval merging" },
      { pattern: "binary-search", weight: 3, note: "Classic and boundary variants" }
    ],
    problemIds: [
      "two-sum", "best-time-to-buy-and-sell-stock", "maximum-subarray", "rotate-array", "majority-element",
      "three-sum", "sort-colors", "subarray-sum-equals-k", "valid-anagram", "fizz-buzz", "reverse-string",
      "valid-parentheses", "binary-search", "reverse-linked-list", "max-depth-of-binary-tree",
      "binary-tree-level-order", "climbing-stairs", "kth-largest-element", "merge-two-sorted-lists"
    ],
    tips: [
      "Microsoft interviewers value talking through edge cases (empty, single, duplicates, negatives).",
      "Rotate array and remove-duplicates are frequent — know the O(1)-space versions.",
      "Be ready to trade approaches: hash map vs sorting vs two pointers."
    ]
  },
  {
    slug: "meta",
    name: "Meta",
    emoji: "🔷",
    tagline: "Fast, fluent coding — patterns you can write without hesitation.",
    focusAreas: [
      { pattern: "arrays", weight: 5, note: "Sliding window and subarray classics" },
      { pattern: "hash-map", weight: 5, note: "Lookup and counting patterns" },
      { pattern: "strings", weight: 4, note: "Anagram and substring problems" },
      { pattern: "dp", weight: 3, note: "1D linear recurrences" },
      { pattern: "graphs", weight: 3, note: "BFS/DFS on grids" },
      { pattern: "greedy", weight: 3, note: "Interval and optimization choices" }
    ],
    problemIds: [
      "two-sum", "best-time-to-buy-and-sell-stock", "maximum-subarray", "longest-substring-without-repeating",
      "container-with-most-water", "three-sum", "product-of-array-except-self", "subarray-sum-equals-k",
      "move-zeroes", "group-anagrams", "max-sliding-window", "valid-palindrome", "valid-parentheses",
      "binary-tree-level-order", "invert-binary-tree", "number-of-islands", "course-schedule",
      "climbing-stairs", "house-robber", "fibonacci-number", "k-closest-points-to-origin",
      "jump-game", "merge-intervals", "generate-parentheses"
    ],
    tips: [
      "Meta interviews move fast — practice writing full solutions in 20 minutes.",
      "You'll likely get follow-ups; keep solutions simple enough to extend.",
      "Master the sliding window family cold."
    ]
  },
  {
    slug: "apple",
    name: "Apple",
    emoji: "⚪",
    tagline: "Clean engineering — edge cases, memory, and pragmatic trade-offs.",
    focusAreas: [
      { pattern: "arrays", weight: 4, note: "In-place manipulation, rotations" },
      { pattern: "strings", weight: 4, note: "Parsing and manipulation" },
      { pattern: "hash-map", weight: 3, note: "Counting and lookup" },
      { pattern: "trees", weight: 3, note: "Traversals and structural checks" },
      { pattern: "greedy", weight: 2, note: "Scheduling and selection" }
    ],
    problemIds: [
      "two-sum", "best-time-to-buy-and-sell-stock", "maximum-subarray", "remove-duplicates-from-sorted-array",
      "majority-element", "valid-anagram", "max-sliding-window", "max-depth-of-binary-tree",
      "insert-interval", "product-of-array-except-self", "merge-intervals", "longest-common-subsequence"
    ],
    tips: [
      "Apple values memory-conscious solutions — be ready to discuss space complexity.",
      "Edge-case coverage is a differentiator: test empty, single, and boundary inputs out loud.",
      "Know when a simpler O(n log n) solution is the right engineering call."
    ]
  }
];

export const companyBySlug = (slug: string) => COMPANIES.find((c) => c.slug === slug);
