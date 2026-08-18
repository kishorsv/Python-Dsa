import type { Difficulty, Problem } from "./types";

// ============================================================
// Problem database — curated, quality-controlled questions.
// Test cases validated against reference solutions (see scripts/validate.py)
// ============================================================

export const PROBLEMS: Problem[] = [
  // ---------------- PYTHON FUNDAMENTALS ----------------
  {
    id: "p-fizzbuzz",
    slug: "fizz-buzz",
    title: "Fizz Buzz",
    difficulty: "easy",
    topic: "python",
    patterns: ["hash-map"],
    companies: ["microsoft", "amazon"],
    description:
      "Given an integer n, return a list of strings where for each number i from 1 to n:\n- add \"FizzBuzz\" if i is divisible by 3 and 5\n- add \"Fizz\" if i is divisible by 3\n- add \"Buzz\" if i is divisible by 5\n- otherwise add the number as a string",
    functionName: "fizz_buzz",
    params: ["n"],
    constraints: ["1 <= n <= 10^4"],
    examples: [
      { input: "n = 3", output: "['1', '2', 'Fizz']" },
      { input: "n = 5", output: "['1', '2', 'Fizz', '4', 'Buzz']" },
      {
        input: "n = 15",
        output: "['1','2','Fizz','4','Buzz','Fizz','7','8','Fizz','Buzz','11','Fizz','13','14','FizzBuzz']"
      }
    ],
    testCases: [
      { args: [3], expected: ["1", "2", "Fizz"], label: "Example 1" },
      { args: [5], expected: ["1", "2", "Fizz", "4", "Buzz"], label: "Example 2" },
      {
        args: [15],
        expected: [
          "1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz",
          "11", "Fizz", "13", "14", "FizzBuzz"
        ],
        label: "Example 3"
      },
      { args: [1], expected: ["1"], label: "Minimum input" }
    ],
    hints: [
      "Check divisibility by 15 first (3 and 5), then 3, then 5, then fall back to str(i).",
      "Order matters — if you check 3 first, 15 becomes 'Fizz' instead of 'FizzBuzz'."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1) excluding output" },
    solution: `def fizz_buzz(n):
    result = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            result.append("FizzBuzz")
        elif i % 3 == 0:
            result.append("Fizz")
        elif i % 5 == 0:
            result.append("Buzz")
        else:
            result.append(str(i))
    return result`,
    solutionExplanation:
      "Iterate once from 1 to n. The trick is checking the combined condition first: any number divisible by 15 is divisible by both 3 and 5, so it must produce 'FizzBuzz' before the individual checks.",
    alternativeSolution:
      "A string-accumulation approach: start with an empty string, append 'Fizz' if divisible by 3, append 'Buzz' if divisible by 5, and fall back to str(i) when nothing was appended.",
    commonMistakes: [
      "Checking 3 before 15, so 15 becomes 'Fizz' instead of 'FizzBuzz'",
      "Returning ints instead of strings for non-divisible numbers",
      "range(n) instead of range(1, n + 1) — skipping 1 and including 0"
    ],
    relatedProblems: ["valid-anagram"],
    prerequisites: ["python-basics"]
  },
  {
    id: "p-revstring",
    slug: "reverse-string",
    title: "Reverse a String",
    difficulty: "easy",
    topic: "python",
    patterns: ["two-pointers"],
    companies: ["amazon", "microsoft"],
    description: "Given a string s, return the string reversed.",
    functionName: "reverse_string",
    params: ["s"],
    constraints: ["0 <= len(s) <= 10^5"],
    examples: [
      { input: "s = 'hello'", output: "'olleh'" },
      { input: "s = 'a'", output: "'a'" }
    ],
    testCases: [
      { args: ["hello"], expected: "olleh", label: "Example 1" },
      { args: ["a"], expected: "a", label: "Single char" },
      { args: [""], expected: "", label: "Empty string" },
      { args: ["racecar"], expected: "racecar", label: "Palindrome" },
      { args: ["a b c"], expected: "c b a", label: "Spaces" }
    ],
    hints: [
      "Python strings are immutable — build a new string.",
      "The idiom is s[::-1], but for practice, walk two pointers from both ends."
    ],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def reverse_string(s):
    return s[::-1]`,
    solutionExplanation:
      "The slice s[::-1] steps through the string backwards. Each character is visited once, so it's O(n) time, and a new string of length n is built.",
    alternativeSolution: `def reverse_string(s):
    return "".join(reversed(s))`,
    commonMistakes: [
      "Trying s.reverse() — that's a list method, strings don't have it",
      "Forgetting that slicing creates a new string (which is what we want here)"
    ],
    relatedProblems: ["valid-palindrome", "reverse-linked-list"],
    prerequisites: ["python-basics"]
  },
  {
    id: "p-fib",
    slug: "fibonacci-number",
    title: "Fibonacci Number",
    difficulty: "easy",
    topic: "python",
    patterns: ["dynamic-programming", "recursion"],
    companies: ["google", "meta"],
    description:
      "The Fibonacci sequence is defined as F(0) = 0, F(1) = 1, and F(n) = F(n-1) + F(n-2) for n >= 2. Given n, return F(n).",
    functionName: "fib",
    params: ["n"],
    constraints: ["0 <= n <= 30"],
    examples: [
      { input: "n = 2", output: "1" },
      { input: "n = 4", output: "3" },
      { input: "n = 10", output: "55" }
    ],
    testCases: [
      { args: [0], expected: 0, label: "Base case" },
      { args: [1], expected: 1, label: "Base case" },
      { args: [2], expected: 1, label: "Example 1" },
      { args: [4], expected: 3, label: "Example 2" },
      { args: [10], expected: 55, label: "Example 3" },
      { args: [20], expected: 6765, label: "Larger" }
    ],
    hints: [
      "Naive recursion explodes to O(2ⁿ). Notice fib(n) is computed many times.",
      "Iterate bottom-up: keep only the last two values."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def fib(n):
    if n < 2:
        return n
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b`,
    solutionExplanation:
      "We only ever need the previous two values, so we slide a, b forward n-1 times. This avoids the exponential blow-up of naive recursion and uses O(1) space.",
    alternativeSolution: `from functools import lru_cache

@lru_cache(None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)`,
    commonMistakes: [
      "Naive recursion without memoization — O(2ⁿ) time",
      "Returning fib(n-1) + fib(n-1) instead of fib(n-1) + fib(n-2)",
      "Off-by-one in the loop range"
    ],
    relatedProblems: ["climbing-stairs", "house-robber"],
    prerequisites: ["python-basics", "recursion-intro"]
  },
  {
    id: "p-prime",
    slug: "prime-number",
    title: "Prime Number Check",
    difficulty: "easy",
    topic: "python",
    patterns: ["math"],
    companies: [],
    description: "Given an integer n (n > 1), return True if n is prime, False otherwise. A prime is a number greater than 1 with no divisors other than 1 and itself.",
    functionName: "is_prime",
    params: ["n"],
    constraints: ["2 <= n <= 10^6"],
    examples: [
      { input: "n = 7", output: "True" },
      { input: "n = 10", output: "False" }
    ],
    testCases: [
      { args: [2], expected: true, label: "Smallest prime" },
      { args: [3], expected: true, label: "Prime" },
      { args: [7], expected: true, label: "Example 1" },
      { args: [10], expected: false, label: "Example 2" },
      { args: [97], expected: true, label: "Prime" },
      { args: [100], expected: false, label: "Composite" }
    ],
    hints: ["Only need to test divisors up to sqrt(n).", "Check 2 separately, then step by 2 to halve the work."],
    expectedComplexity: { time: "O(√n)", space: "O(1)" },
    solution: `def is_prime(n):
    if n < 2:
        return False
    if n < 4:
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True`,
    solutionExplanation:
      "Any composite n has a divisor ≤ √n, so we only test up to sqrt(n). Testing 2 first then odd numbers halves the candidates.",
    alternativeSolution: "Test all d from 2 to int(n**0.5) — simpler but half the speed.",
    commonMistakes: ["Forgetting that 1 is not prime", "Testing divisors beyond √n", "Missing even-number shortcut"],
    relatedProblems: ["count-primes"],
    prerequisites: ["python-basics"]
  },
  {
    id: "p-anagram",
    slug: "valid-anagram",
    title: "Valid Anagram",
    difficulty: "easy",
    topic: "python",
    patterns: ["hash-map", "hash-set"],
    companies: ["amazon", "google", "microsoft"],
    description: "Given two strings s and t, return True if t is an anagram of s (same letters, same frequencies, possibly different order), False otherwise.",
    functionName: "is_anagram",
    params: ["s", "t"],
    constraints: ["0 <= len(s), len(t) <= 5 * 10^4"],
    examples: [
      { input: "s = 'anagram', t = 'nagaram'", output: "True" },
      { input: "s = 'rat', t = 'car'", output: "False" }
    ],
    testCases: [
      { args: ["anagram", "nagaram"], expected: true, label: "Example 1" },
      { args: ["rat", "car"], expected: false, label: "Example 2" },
      { args: ["", ""], expected: true, label: "Both empty" },
      { args: ["a", "a"], expected: true, label: "Single same" },
      { args: ["ab", "a"], expected: false, label: "Different length" }
    ],
    hints: ["Different lengths can never be anagrams.", "Counter(s) == Counter(t) is the one-liner."],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `from collections import Counter

def is_anagram(s, t):
    if len(s) != len(t):
        return False
    return Counter(s) == Counter(t)`,
    solutionExplanation:
      "Two strings are anagrams exactly when every character appears the same number of times. Counter builds a frequency map in one pass; comparing the two maps is O(n).",
    alternativeSolution: "Sort both strings and compare: sorted(s) == sorted(t), which is O(n log n).",
    commonMistakes: ["Forgetting the length check (cheap early exit)", "Comparing sets instead of counters (loses frequencies)"],
    relatedProblems: ["group-anagrams", "first-unique-character"],
    prerequisites: ["python-collections", "hashing-intro"]
  },

  // ---------------- ARRAYS ----------------
  {
    id: "p-two-sum",
    slug: "two-sum",
    compare: "exact",
    title: "Two Sum",
    difficulty: "easy",
    topic: "arrays",
    patterns: ["hash-map", "two-pointers"],
    companies: ["google", "amazon", "meta", "microsoft", "apple"],
    description:
      "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. You may assume exactly one solution exists, and you may not use the same element twice. Return the indices in any order.",
    functionName: "two_sum",
    params: ["nums", "target"],
    constraints: ["2 <= len(nums) <= 10^4", "-10^9 <= nums[i], target <= 10^9", "Exactly one solution exists"],
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0, 1]" },
      { input: "nums = [3,2,4], target = 6", output: "[1, 2]" },
      { input: "nums = [3,3], target = 6", output: "[0, 1]" }
    ],
    testCases: [
      { args: [[2, 7, 11, 15], 9], expected: [0, 1], label: "Example 1" },
      { args: [[3, 2, 4], 6], expected: [1, 2], label: "Example 2" },
      { args: [[3, 3], 6], expected: [0, 1], label: "Example 3 — duplicates" },
      { args: [[1, 5, 9, 3], 8], expected: [1, 3], label: "Unsorted" },
      { args: [[-3, 4, 3, 90], 0], expected: [0, 2], label: "Negatives" }
    ],
    hints: [
      "Brute force: two nested loops, O(n²). Can you avoid the inner loop?",
      "For each number, ask: have I already seen its complement (target - x)?",
      "A hash map stores value -> index as you walk the array."
    ],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def two_sum(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        complement = target - x
        if complement in seen:
            return [seen[complement], i]
        seen[x] = i
    return []`,
    solutionExplanation:
      "While walking the array, record each value's index. For the current number, its partner must have already been seen — a dictionary lookup is O(1) on average, so the whole pass is O(n).",
    alternativeSolution:
      "Sort the array and use two pointers from both ends, but you must track original indices — the hash map approach is cleaner.",
    commonMistakes: [
      "Checking the map for x itself, allowing an element to pair with itself",
      "Building the full map first and mishandling duplicates ([3,3] with target 6)",
      "Returning the values instead of the indices"
    ],
    relatedProblems: ["two-sum-sorted", "three-sum", "subarray-sum-equals-k"],
    prerequisites: ["hashing-intro", "hash-map"]
  },
  {
    id: "p-buy-sell",
    slug: "best-time-to-buy-and-sell-stock",
    title: "Best Time to Buy and Sell Stock",
    difficulty: "easy",
    topic: "arrays",
    patterns: ["greedy", "sliding-window"],
    companies: ["amazon", "meta", "microsoft", "google"],
    description:
      "You are given an array prices where prices[i] is the price of a stock on day i. You want to maximize profit by choosing a single day to buy and a later day to sell. Return the maximum profit, or 0 if no profit is possible.",
    functionName: "max_profit",
    params: ["prices"],
    constraints: ["1 <= len(prices) <= 10^5", "0 <= prices[i] <= 10^4"],
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5" },
      { input: "prices = [7,6,4,3,1]", output: "0" }
    ],
    testCases: [
      { args: [[7, 1, 5, 3, 6, 4]], expected: 5, label: "Example 1" },
      { args: [[7, 6, 4, 3, 1]], expected: 0, label: "Example 2 — decreasing" },
      { args: [[1]], expected: 0, label: "Single day" },
      { args: [[2, 1]], expected: 0, label: "Only loss possible" },
      { args: [[3, 2, 6, 5, 0, 3]], expected: 4, label: "Buy low at the end" }
    ],
    hints: [
      "Track the cheapest price seen so far as you walk.",
      "Profit today = prices[i] - cheapest_so_far. Keep the max.",
      "The buy must come before the sell — a single forward pass handles that."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def max_profit(prices):
    min_price = float("inf")
    best = 0
    for price in prices:
        min_price = min(min_price, price)
        best = max(best, price - min_price)
    return best`,
    solutionExplanation:
      "One pass, two running values: the lowest price seen so far, and the best profit computed as current price minus that low. Because we scan left to right, the buy always precedes the sell.",
    alternativeSolution: "A sliding-window variant where you shrink when a cheaper buy appears.",
    commonMistakes: [
      "Returning the max-min difference regardless of order (sell before buy)",
      "Using nested loops — O(n²) on 10⁵ elements times out",
      "Forgetting the 0 profit case for decreasing arrays"
    ],
    relatedProblems: ["max-subarray", "jump-game"],
    prerequisites: ["arrays-intro"]
  },
  {
    id: "p-max-subarray",
    slug: "maximum-subarray",
    title: "Maximum Subarray (Kadane's Algorithm)",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["greedy", "dynamic-programming", "prefix-sum"],
    companies: ["amazon", "microsoft", "google", "apple"],
    description:
      "Given an integer array nums, find the contiguous subarray with the largest sum, and return its sum.",
    functionName: "max_subarray",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6" },
      { input: "nums = [1]", output: "1" },
      { input: "nums = [5,4,-1,7,8]", output: "23" }
    ],
    testCases: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, label: "Example 1" },
      { args: [[1]], expected: 1, label: "Example 2" },
      { args: [[5, 4, -1, 7, 8]], expected: 23, label: "Example 3" },
      { args: [[-1]], expected: -1, label: "Single negative" },
      { args: [[-2, -1]], expected: -1, label: "All negative" },
      { args: [[1, 2, 3, 4]], expected: 10, label: "All positive" }
    ],
    hints: [
      "A subarray starting at index 0 can never be optimal if its running sum is negative — why?",
      "Keep a running sum; whenever it drops below 0, reset it to 0 and start fresh.",
      "All-negative input is the only edge case that trips up the reset-to-0 trick."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def max_subarray(nums):
    best = current = nums[0]
    for x in nums[1:]:
        current = max(x, current + x)
        best = max(best, current)
    return best`,
    solutionExplanation:
      "Kadane's insight: the best subarray ending at index i is either just nums[i] or nums[i] plus the best subarray ending at i-1. Keep the best seen anywhere.",
    alternativeSolution: "Divide and conquer with a crossing-split merge — O(n log n), and a great follow-up discussion.",
    commonMistakes: [
      "Starting current = 0 (breaks the all-negative case — answer becomes 0)",
      "Resetting on current < 0 instead of max(x, current + x)",
      "Only tracking the window sum, not the best overall"
    ],
    relatedProblems: ["best-time-to-buy-and-sell-stock", "maximum-average-subarray"],
    prerequisites: ["arrays-intro", "greedy-intro"]
  },
  {
    id: "p-rotate",
    slug: "rotate-array",
    title: "Rotate Array",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["two-pointers"],
    companies: ["microsoft", "amazon"],
    description:
      "Given an array nums, rotate the array to the right by k steps (k may be larger than the array length). Return the rotated array.",
    functionName: "rotate",
    params: ["nums", "k"],
    constraints: ["1 <= len(nums) <= 10^5", "0 <= k <= 10^5"],
    examples: [
      { input: "nums = [1,2,3,4,5,6,7], k = 3", output: "[5,6,7,1,2,3,4]" },
      { input: "nums = [-1,-100,3,99], k = 2", output: "[3,99,-1,-100]" }
    ],
    testCases: [
      { args: [[1, 2, 3, 4, 5, 6, 7], 3], expected: [5, 6, 7, 1, 2, 3, 4], label: "Example 1" },
      { args: [[-1, -100, 3, 99], 2], expected: [3, 99, -1, -100], label: "Example 2" },
      { args: [[1, 2, 3], 0], expected: [1, 2, 3], label: "k = 0" },
      { args: [[1, 2, 3], 3], expected: [1, 2, 3], label: "k = length" },
      { args: [[1, 2, 3, 4], 6], expected: [3, 4, 1, 2], label: "k > length" },
      { args: [[1], 5], expected: [1], label: "Single element" }
    ],
    hints: [
      "First reduce k: rotating by len(nums) does nothing, so k = k % len(nums).",
      "Slice approach: nums[-k:] + nums[:-k].",
      "O(1) space trick: reverse the whole array, then reverse each half."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1) (or O(n) with slicing)" },
    solution: `def rotate(nums, k):
    if not nums:
        return nums
    k = k % len(nums)
    if k == 0:
        return nums
    nums.reverse()
    nums[:k] = reversed(nums[:k])
    nums[k:] = reversed(nums[k:])
    return nums`,
    solutionExplanation:
      "Reverse the whole array, then reverse the first k and the rest independently. Each element moves exactly twice, so it's O(n) time and O(1) extra space.",
    alternativeSolution: "nums[k:] + nums[:k] on a rotated-copy — simpler, but O(n) space.",
    commonMistakes: [
      "Not reducing k modulo len(nums) — k larger than n breaks indexing",
      "Rotating left instead of right",
      "Mutating in place and also returning (double work, but harmless here)"
    ],
    relatedProblems: ["reverse-linked-list", "sort-colors"],
    prerequisites: ["arrays-intro", "two-pointers"]
  },
  {
    id: "p-remove-dupes",
    slug: "remove-duplicates",
    title: "Remove Duplicates from Sorted Array",
    difficulty: "easy",
    topic: "arrays",
    patterns: ["two-pointers"],
    companies: ["amazon", "apple"],
    description:
      "Given a sorted array nums, remove the duplicates in-place such that each unique element appears once. Return the number of unique elements (the new length). The first k elements of nums must hold the unique values in order.",
    functionName: "remove_duplicates",
    params: ["nums"],
    constraints: ["0 <= len(nums) <= 3 * 10^4", "sorted in non-decreasing order"],
    examples: [
      { input: "nums = [1,1,2]", output: "2" },
      { input: "nums = [0,0,1,1,1,2,2,3,3,4]", output: "5" }
    ],
    testCases: [
      { args: [[1, 1, 2]], expected: 2, label: "Example 1" },
      { args: [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]], expected: 5, label: "Example 2" },
      { args: [[]], expected: 0, label: "Empty" },
      { args: [[1]], expected: 1, label: "Single" },
      { args: [[1, 2, 3]], expected: 3, label: "No duplicates" }
    ],
    hints: [
      "Slow pointer marks where the next unique value goes; fast pointer scans.",
      "Since it's sorted, a new value appears whenever nums[fast] != nums[fast - 1]."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def remove_duplicates(nums):
    if not nums:
        return 0
    write = 1
    for read in range(1, len(nums)):
        if nums[read] != nums[read - 1]:
            nums[write] = nums[read]
            write += 1
    return write`,
    solutionExplanation:
      "A slow 'write' pointer and a fast 'read' pointer. Every time the scan sees a new value, it copies it to the write position and advances. The sorted property guarantees this is correct.",
    alternativeSolution: "A hash set for unsorted input — but that's O(n) space and unnecessary here.",
    commonMistakes: ["Using a set (loses the in-place/order requirement)", "Writing to nums[read] instead of nums[write]"],
    relatedProblems: ["move-zeroes", "sort-colors"],
    prerequisites: ["arrays-intro", "two-pointers"]
  },
  {
    id: "p-move-zeroes",
    compare: "exact",
    slug: "move-zeroes",
    title: "Move Zeroes",
    difficulty: "easy",
    topic: "arrays",
    patterns: ["two-pointers"],
    companies: ["amazon", "meta"],
    description:
      "Given an array nums, move all 0s to the end while maintaining the relative order of the non-zero elements. Return the array.",
    functionName: "move_zeroes",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 10^4", "-2^31 <= nums[i] <= 2^31 - 1"],
    examples: [
      { input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]" },
      { input: "nums = [0]", output: "[0]" }
    ],
    testCases: [
      { args: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], label: "Example 1" },
      { args: [[0]], expected: [0], label: "Example 2" },
      { args: [[1, 0]], expected: [1, 0], label: "Zero at end" },
      { args: [[0, 0, 1]], expected: [1, 0, 0], label: "Leading zeros" },
      { args: [[1, 2, 3]], expected: [1, 2, 3], label: "No zeros" }
    ],
    hints: ["Same slow/fast pointer idea as remove-duplicates: write non-zeroes forward, then zero-fill the tail."],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def move_zeroes(nums):
    write = 0
    for read in range(len(nums)):
        if nums[read] != 0:
            nums[write] = nums[read]
            write += 1
    for i in range(write, len(nums)):
        nums[i] = 0
    return nums`,
    solutionExplanation:
      "First pass compacts all non-zero values to the front using a write pointer. Second pass fills the remaining tail with zeros. Order is preserved because the write pointer never jumps ahead of the read pointer.",
    alternativeSolution: "Swap non-zero values with the zero at the write position — avoids the second pass.",
    commonMistakes: ["Stable sort tricks that break order", "Forgetting the zero-fill tail"],
    relatedProblems: ["remove-duplicates-from-sorted-array", "sort-colors"],
    prerequisites: ["arrays-intro", "two-pointers"]
  },
  {
    id: "p-product-except-self",
    slug: "product-of-array-except-self",
    title: "Product of Array Except Self",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["prefix-sum"],
    companies: ["amazon", "meta", "google", "apple"],
    description:
      "Given an integer array nums, return an array answer such that answer[i] is the product of all elements of nums except nums[i]. You must do it in O(n) time without using division.",
    functionName: "product_except_self",
    params: ["nums"],
    constraints: ["2 <= len(nums) <= 10^5", "-30 <= nums[i] <= 30"],
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]" },
      { input: "nums = [-1,1,0,-3,3]", output: "[0,0,9,0,0]" }
    ],
    testCases: [
      { args: [[1, 2, 3, 4]], expected: [24, 12, 8, 6], label: "Example 1" },
      { args: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0], label: "Example 2 — zero" },
      { args: [[2, 3]], expected: [3, 2], label: "Two elements" },
      { args: [[1, 2, 3]], expected: [6, 3, 2], label: "Three elements" }
    ],
    hints: [
      "answer[i] = (product of everything left of i) × (product of everything right of i).",
      "Do two passes: left-to-right building prefix products, right-to-left multiplying suffix products.",
      "The division approach fails with zeros — that's why it's banned."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1) extra (answer array excluded)" },
    solution: `def product_except_self(nums):
    n = len(nums)
    answer = [1] * n
    left = 1
    for i in range(n):
        answer[i] = left
        left *= nums[i]
    right = 1
    for i in range(n - 1, -1, -1):
        answer[i] *= right
        right *= nums[i]
    return answer`,
    solutionExplanation:
      "The first pass writes the prefix product (everything left of i) into answer. The second pass multiplies in the suffix product from the right, so each position ends with everything except itself.",
    alternativeSolution: "Separate prefix and suffix arrays — clearer, but O(n) extra space.",
    commonMistakes: ["Using division (fails on zeros and is explicitly banned)", "Multiplying in the same pass and including nums[i]"],
    relatedProblems: ["range-sum-query", "subarray-sum-equals-k"],
    prerequisites: ["arrays-intro", "prefix-sum"]
  },
  {
    id: "p-majority",
    slug: "majority-element",
    title: "Majority Element",
    difficulty: "easy",
    topic: "arrays",
    patterns: ["hash-map"],
    companies: ["amazon", "microsoft", "google"],
    description:
      "Given an array nums of size n, return the majority element, which appears more than ⌊n/2⌋ times. You may assume the majority element always exists.",
    functionName: "majority_element",
    params: ["nums"],
    constraints: ["n == len(nums)", "1 <= n <= 5 * 10^4"],
    examples: [
      { input: "nums = [3,2,3]", output: "3" },
      { input: "nums = [2,2,1,1,1,2,2]", output: "2" }
    ],
    testCases: [
      { args: [[3, 2, 3]], expected: 3, label: "Example 1" },
      { args: [[2, 2, 1, 1, 1, 2, 2]], expected: 2, label: "Example 2" },
      { args: [[1]], expected: 1, label: "Single" },
      { args: [[1, 1, 1, 2, 2, 3]], expected: 1, label: "More than half" }
    ],
    hints: [
      "A Counter makes this trivial — O(n) time, O(n) space.",
      "Boyer-Moore voting: a candidate survives by counting 'votes' that cancel with non-candidates."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1) with Boyer-Moore" },
    solution: `def majority_element(nums):
    candidate, count = None, 0
    for x in nums:
        if count == 0:
            candidate = x
        count += 1 if x == candidate else -1
    return candidate`,
    solutionExplanation:
      "Boyer-Moore voting: because the majority appears more than half the time, pairing it against every other element still leaves it standing. One pass, O(1) space.",
    alternativeSolution: `from collections import Counter
def majority_element(nums):
    return Counter(nums).most_common(1)[0][0]`,
    commonMistakes: ["Forgetting the majority is guaranteed (voting needs that assumption)", "O(n²) counting per element"],
    relatedProblems: ["top-k-frequent-elements"],
    prerequisites: ["hashing-intro"]
  },
  {
    id: "p-container",
    slug: "container-with-most-water",
    title: "Container With Most Water",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["two-pointers"],
    companies: ["amazon", "google", "meta"],
    description:
      "You are given an integer array height of length n. The i-th vertical line has height[i]. Find two lines that together with the x-axis form a container holding the most water. Return the maximum area.",
    functionName: "max_area",
    params: ["height"],
    constraints: ["n == len(height)", "2 <= n <= 10^5", "0 <= height[i] <= 10^4"],
    examples: [
      { input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" },
      { input: "height = [1,1]", output: "1" }
    ],
    testCases: [
      { args: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49, label: "Example 1" },
      { args: [[1, 1]], expected: 1, label: "Example 2" },
      { args: [[4, 3, 2, 1, 4]], expected: 16, label: "Wide container" },
      { args: [[1, 2, 1]], expected: 2, label: "Middle peak" }
    ],
    hints: [
      "Area = min(height[l], height[r]) × (r - l). Start with the widest pair.",
      "Moving the taller line inward can never improve the area — only moving the shorter one can.",
      "This monotonicity gives you the O(n) two-pointer solution."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def max_area(height):
    left, right = 0, len(height) - 1
    best = 0
    while left < right:
        area = min(height[left], height[right]) * (right - left)
        best = max(best, area)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best`,
    solutionExplanation:
      "The container's height is limited by the shorter line. If we move the taller line inward, width shrinks and the height can't improve — so the only profitable move is toward the shorter line.",
    alternativeSolution: "Brute force over all pairs — O(n²), the thing we're avoiding.",
    commonMistakes: [
      "Computing area as height × width without min()",
      "Moving the taller pointer (never improves the bound)",
      "left <= right in the loop, dividing by zero width"
    ],
    relatedProblems: ["trapping-rain-water", "three-sum"],
    prerequisites: ["arrays-intro", "two-pointers"]
  },
  {
    id: "p-three-sum",
    slug: "three-sum",
    compare: "anyOrder",
    title: "3Sum",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["two-pointers", "hash-set"],
    companies: ["amazon", "google", "meta", "microsoft"],
    description:
      "Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that i, j, k are distinct and nums[i] + nums[j] + nums[k] == 0. The result must not contain duplicate triplets.",
    functionName: "three_sum",
    params: ["nums"],
    constraints: ["3 <= len(nums) <= 3000", "-10^5 <= nums[i] <= 10^5"],
    examples: [
      { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" },
      { input: "nums = [0,1,1]", output: "[]" },
      { input: "nums = [0,0,0]", output: "[[0,0,0]]" }
    ],
    testCases: [
      { args: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]], label: "Example 1" },
      { args: [[0, 1, 1]], expected: [], label: "Example 2" },
      { args: [[0, 0, 0]], expected: [[0, 0, 0]], label: "Example 3" },
      { args: [[-2, 0, 0, 2, 2]], expected: [[-2, 0, 2]], label: "Duplicate candidates" }
    ],
    hints: [
      "Sort first — that unlocks the two-pointer search for the remaining pair.",
      "Fix one number, then find two others summing to its negation.",
      "Skip equal values after each choice to avoid duplicate triplets."
    ],
    expectedComplexity: { time: "O(n²)", space: "O(1) extra (or O(n) for the sort in some languages)" },
    solution: `def three_sum(nums):
    nums.sort()
    result = []
    n = len(nums)
    for i in range(n - 2):
        if i > 0 and nums[i] == nums[i - 1]:
            continue
        target = -nums[i]
        left, right = i + 1, n - 1
        while left < right:
            total = nums[left] + nums[right]
            if total == target:
                result.append([nums[i], nums[left], nums[right]])
                left += 1
                right -= 1
                while left < right and nums[left] == nums[left - 1]:
                    left += 1
                while left < right and nums[right] == nums[right + 1]:
                    right -= 1
            elif total < target:
                left += 1
            else:
                right -= 1
    return result`,
    solutionExplanation:
      "Sort, then fix each element as the first of the triple and run a two-pointer search on the remaining suffix for the complement. Skipping duplicates after each move guarantees unique triplets.",
    alternativeSolution: "A hash set of seen pairs — simpler but usually slower in practice.",
    commonMistakes: [
      "Not skipping duplicates → repeated triplets",
      "Forgetting the array must be sorted before two pointers",
      "Returning indices instead of values"
    ],
    relatedProblems: ["two-sum", "container-with-most-water"],
    prerequisites: ["two-pointers", "sorting-intro"]
  },
  {
    id: "p-sort-colors",
    slug: "sort-colors",
    title: "Sort Colors (Dutch National Flag)",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["two-pointers"],
    companies: ["microsoft", "amazon", "google"],
    description:
      "Given an array nums with n objects colored red (0), white (1), or blue (2), sort them in-place so objects of the same color are adjacent, in the order red, white, blue. Return the sorted array. You must solve it with a single pass using only constant space.",
    functionName: "sort_colors",
    params: ["nums"],
    constraints: ["n == len(nums)", "1 <= n <= 300", "nums[i] is 0, 1, or 2"],
    examples: [
      { input: "nums = [2,0,2,1,1,0]", output: "[0,0,1,1,2,2]" },
      { input: "nums = [2,0,1]", output: "[0,1,2]" }
    ],
    testCases: [
      { args: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2], label: "Example 1" },
      { args: [[2, 0, 1]], expected: [0, 1, 2], label: "Example 2" },
      { args: [[1, 1, 1]], expected: [1, 1, 1], label: "All same" },
      { args: [[0, 2, 1, 0, 2, 1]], expected: [0, 0, 1, 1, 2, 2], label: "Mixed" }
    ],
    hints: [
      "Three regions: [0..low) are 0s, (high..end] are 2s, the middle is scanned once.",
      "Three pointers: low, mid (the scanner), high.",
      "When you swap a 2 to the back, don't advance the scanner — the swapped-in value is unknown."
    ],
    expectedComplexity: { time: "O(n) — single pass", space: "O(1)" },
    solution: `def sort_colors(nums):
    low, mid, high = 0, 0, len(nums) - 1
    while mid <= high:
        if nums[mid] == 0:
            nums[low], nums[mid] = nums[mid], nums[low]
            low += 1
            mid += 1
        elif nums[mid] == 2:
            nums[mid], nums[high] = nums[high], nums[mid]
            high -= 1
        else:
            mid += 1
    return nums`,
    solutionExplanation:
      "The Dutch national flag partition. 0s swap to the left region, 2s swap to the right region, and 1s stay in place. Swapping a 2 in from the right means the scanner must re-examine the incoming value — that's why mid doesn't advance.",
    alternativeSolution: "Counting sort: count 0s/1s/2s and rewrite — two passes, still O(1) space.",
    commonMistakes: [
      "Advancing mid after swapping a 2 (skips the value swapped in)",
      "Using a sort — O(n log n) when O(n) is possible",
      "Forgetting nums[i] can only be 0, 1, or 2"
    ],
    relatedProblems: ["remove-duplicates-from-sorted-array", "move-zeroes"],
    prerequisites: ["two-pointers", "sorting-intro"]
  },
  {
    id: "p-max-avg",
    slug: "maximum-average-subarray",
    compare: "float",
    title: "Maximum Average Subarray I",
    difficulty: "easy",
    topic: "arrays",
    patterns: ["sliding-window"],
    companies: ["amazon"],
    description:
      "Given an integer array nums and an integer k, find a contiguous subarray of length exactly k that has the maximum average value, and return that average (as a float).",
    functionName: "find_max_average",
    params: ["nums", "k"],
    constraints: ["n == len(nums)", "1 <= k <= n <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      { input: "nums = [1,12,-5,-6,50,3], k = 4", output: "12.75" },
      { input: "nums = [5], k = 1", output: "5.0" }
    ],
    testCases: [
      { args: [[1, 12, -5, -6, 50, 3], 4], expected: 12.75, label: "Example 1" },
      { args: [[5], 1], expected: 5.0, label: "Example 2" },
      { args: [[-1, -2, -3], 2], expected: -1.5, label: "All negative" },
      { args: [[3, 3, 3, 3], 4], expected: 3.0, label: "k = n" }
    ],
    hints: [
      "Sliding a fixed-size window: add the incoming element, subtract the outgoing one.",
      "Max average = max sum / k — track the max sum, divide at the end."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def find_max_average(nums, k):
    window = sum(nums[:k])
    best = window
    for i in range(k, len(nums)):
        window += nums[i] - nums[i - k]
        best = max(best, window)
    return best / k`,
    solutionExplanation:
      "Compute the first window's sum, then slide: each step adds one element and removes one, keeping the sum fresh in O(1). Track the maximum and divide by k once.",
    alternativeSolution: "Prefix sums — same complexity, slightly more code.",
    commonMistakes: [
      "Recomputing sum(nums[i:i+k]) each step — O(n·k) total",
      "Integer division (use / not // in Python 3)",
      "Initializing best = 0 (breaks the all-negative case)"
    ],
    relatedProblems: ["max-sliding-window", "longest-substring-without-repeating"],
    prerequisites: ["sliding-window", "prefix-sum"]
  },
  {
    id: "p-max-sliding",
    slug: "max-sliding-window",
    compare: "exact",
    title: "Sliding Window Maximum",
    difficulty: "hard",
    topic: "arrays",
    patterns: ["sliding-window", "monotonic-stack", "deque"],
    companies: ["amazon", "google", "meta", "apple"],
    description:
      "You are given an array nums and a sliding window of size k moving left to right. Return an array of the maximum value in each window.",
    functionName: "max_sliding_window",
    params: ["nums", "k"],
    constraints: ["1 <= k <= len(nums) <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" },
      { input: "nums = [1], k = 1", output: "[1]" }
    ],
    testCases: [
      { args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7], label: "Example 1" },
      { args: [[1], 1], expected: [1], label: "Example 2" },
      { args: [[1, -1], 1], expected: [1, -1], label: "k = 1" },
      { args: [[4, 3, 2, 1], 2], expected: [4, 3, 2], label: "Decreasing" }
    ],
    hints: [
      "A naive approach recomputes max over each window: O(n·k).",
      "Keep a deque of indices whose values are decreasing. The front is always the window max.",
      "Before pushing a new element, pop from the back every index whose value is ≤ it — they can never be a max while it's alive."
    ],
    expectedComplexity: { time: "O(n) — each index enters and leaves the deque once", space: "O(k)" },
    solution: `from collections import deque

def max_sliding_window(nums, k):
    dq = deque()
    result = []
    for i, x in enumerate(nums):
        while dq and nums[dq[-1]] <= x:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            result.append(nums[dq[0]])
    return result`,
    solutionExplanation:
      "The deque holds candidate indices in decreasing value order. New elements evict smaller backlogged values (they can never dominate while the newcomer is in the window), and expired indices leave the front. The front is always the current window's max.",
    alternativeSolution: "A max-heap with lazy deletion — O(n log n), also correct.",
    commonMistakes: [
      "Storing values instead of indices (can't detect expiry)",
      "Only popping the expired index once (a stale index could resurface after being buried)",
      "O(n·k) recomputation — times out on large inputs"
    ],
    relatedProblems: ["longest-substring-without-repeating", "daily-temperatures"],
    prerequisites: ["sliding-window", "queue-intro"]
  },
  {
    id: "p-subarray-sum-k",
    slug: "subarray-sum-equals-k",
    title: "Subarray Sum Equals K",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["prefix-sum", "hash-map"],
    companies: ["amazon", "google", "meta", "microsoft"],
    description:
      "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals k.",
    functionName: "subarray_sum",
    params: ["nums", "k"],
    constraints: ["1 <= len(nums) <= 2 * 10^4", "-1000 <= nums[i] <= 1000", "-10^7 <= k <= 10^7"],
    examples: [
      { input: "nums = [1,1,1], k = 2", output: "2" },
      { input: "nums = [1,2,3], k = 3", output: "2" }
    ],
    testCases: [
      { args: [[1, 1, 1], 2], expected: 2, label: "Example 1" },
      { args: [[1, 2, 3], 3], expected: 2, label: "Example 2" },
      { args: [[1], 0], expected: 0, label: "No match" },
      { args: [[1, -1, 0], 0], expected: 3, label: "Negatives and zero" },
      { args: [[0, 0, 0], 0], expected: 6, label: "All zeros" }
    ],
    hints: [
      "A subarray sum equals pref[j] - pref[i]. You need pairs (i, j) whose prefix difference is k.",
      "Walk once, keeping a map of how many times each prefix sum has occurred.",
      "The map must start with {0: 1} — the empty prefix."
    ],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def subarray_sum(nums, k):
    counts = {0: 1}
    total = 0
    result = 0
    for x in nums:
        total += x
        result += counts.get(total - k, 0)
        counts[total] = counts.get(total, 0) + 1
    return result`,
    solutionExplanation:
      "Each prefix sum total defines subarray sums ending at the current position as total - previous_prefix. Counting how many previous prefixes equal total - k tells us how many valid subarrays end here.",
    alternativeSolution: "Brute force over all (i, j) pairs — O(n²), too slow for 2×10⁴.",
    commonMistakes: [
      "Missing {0: 1} — the subarray starting at index 0",
      "Counting the current prefix before incrementing (counts itself)",
      "Using a set instead of a map (need counts, not presence)"
    ],
    relatedProblems: ["two-sum", "product-of-array-except-self", "contiguous-array"],
    prerequisites: ["prefix-sum", "hash-map"]
  },
  {
    id: "p-longest-consecutive",
    slug: "longest-consecutive-sequence",
    title: "Longest Consecutive Sequence",
    difficulty: "medium",
    topic: "arrays",
    patterns: ["hash-set"],
    companies: ["amazon", "google", "meta", "microsoft"],
    description:
      "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence (consecutive meaning each element is exactly 1 more than the previous). You must write an algorithm that runs in O(n) time.",
    functionName: "longest_consecutive",
    params: ["nums"],
    constraints: ["0 <= len(nums) <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    examples: [
      { input: "nums = [100,4,200,1,3,2]", output: "4" },
      { input: "nums = [0,3,7,2,5,8,4,6,0,1]", output: "9" }
    ],
    testCases: [
      { args: [[100, 4, 200, 1, 3, 2]], expected: 4, label: "Example 1" },
      { args: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9, label: "Example 2" },
      { args: [[]], expected: 0, label: "Empty" },
      { args: [[1, 2, 0, 1]], expected: 3, label: "Duplicate 1s" },
      { args: [[1]], expected: 1, label: "Single" }
    ],
    hints: [
      "Sorting gives O(n log n) — the problem wants O(n).",
      "A set gives O(1) membership. For each number, only start counting if it has no left neighbor.",
      "Each element is visited as the start of a sequence at most once — that's what makes it O(n)."
    ],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def longest_consecutive(nums):
    values = set(nums)
    best = 0
    for x in values:
        if x - 1 in values:
            continue  # not the start of a sequence
        length = 1
        while x + length in values:
            length += 1
        best = max(best, length)
    return best`,
    solutionExplanation:
      "Insert everything into a set. A number only starts a sequence if its predecessor is absent. Walking each sequence from its start means every element is touched a constant number of times overall — O(n) total.",
    alternativeSolution: "Sort and count runs — simpler, but O(n log n).",
    commonMistakes: [
      "Counting sequences from the middle (each element revisited many times)",
      "Not deduplicating before counting (duplicates inflate lengths)",
      "Forgetting the empty-input case"
    ],
    relatedProblems: ["contains-duplicate", "intersection-of-two-arrays"],
    prerequisites: ["hash-set", "arrays-intro"]
  },
  {
    id: "p-trap",
    slug: "trapping-rain-water",
    title: "Trapping Rain Water",
    difficulty: "hard",
    topic: "arrays",
    patterns: ["two-pointers", "monotonic-stack"],
    companies: ["amazon", "google", "meta", "apple"],
    description:
      "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    functionName: "trap",
    params: ["height"],
    constraints: ["n == len(height)", "1 <= n <= 2 * 10^4", "0 <= height[i] <= 10^5"],
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" },
      { input: "height = [4,2,0,3,2,5]", output: "9" }
    ],
    testCases: [
      { args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6, label: "Example 1" },
      { args: [[4, 2, 0, 3, 2, 5]], expected: 9, label: "Example 2" },
      { args: [[1]], expected: 0, label: "Single bar" },
      { args: [[3, 0, 0, 2]], expected: 4, label: "Basin" },
      { args: [[0, 0, 0]], expected: 0, label: "Flat" }
    ],
    hints: [
      "Water above bar i = min(maxLeft(i), maxRight(i)) - height[i].",
      "Two pointers: whichever side's max is smaller is the 'limiting wall' — compute water there and move inward.",
      "You never need the smaller side's future bars, so the smaller max is always decisive."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def trap(height):
    left, right = 0, len(height) - 1
    left_max = right_max = 0
    water = 0
    while left < right:
        if height[left] < height[right]:
            left_max = max(left_max, height[left])
            water += left_max - height[left]
            left += 1
        else:
            right_max = max(right_max, height[right])
            water += right_max - height[right]
            right -= 1
    return water`,
    solutionExplanation:
      "The water at a position is capped by the smaller of the max heights on its two sides. On each step, the side with the smaller current max is fully determined — its limiting wall is known — so we can commit water there and move inward.",
    alternativeSolution: "Precompute left/right max arrays (O(n) space) or a monotonic stack.",
    commonMistakes: [
      "Forgetting to subtract the bar's own height",
      "Using min(left, right) of the current bars instead of running maxes",
      "Treating decreasing-then-increasing profiles as trapping water"
    ],
    relatedProblems: ["container-with-most-water", "largest-rectangle-in-histogram"],
    prerequisites: ["two-pointers", "monotonic-stack"]
  },

  // ---------------- STRINGS ----------------
  {
    id: "p-palindrome",
    slug: "valid-palindrome",
    title: "Valid Palindrome",
    difficulty: "easy",
    topic: "strings",
    patterns: ["two-pointers"],
    companies: ["amazon", "meta", "microsoft", "apple"],
    description:
      "Given a string s, return True if it is a palindrome, considering only alphanumeric characters and ignoring case.",
    functionName: "is_palindrome",
    params: ["s"],
    constraints: ["1 <= len(s) <= 2 * 10^5", "s consists only of printable ASCII characters"],
    examples: [
      { input: "s = 'A man, a plan, a canal: Panama'", output: "True" },
      { input: "s = 'race a car'", output: "False" },
      { input: "s = ' '", output: "True" }
    ],
    testCases: [
      { args: ["A man, a plan, a canal: Panama"], expected: true, label: "Example 1" },
      { args: ["race a car"], expected: false, label: "Example 2" },
      { args: [" "], expected: true, label: "Example 3 — blank" },
      { args: ["ab_a"], expected: true, label: "Underscore ignored" },
      { args: ["0P"], expected: false, label: "Digit vs letter" }
    ],
    hints: [
      "Filter to alphanumerics, lowercase everything, then compare from both ends.",
      "Two pointers: skip non-alphanumerics before comparing."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1) extra (or O(n) for the filtered copy)" },
    solution: `def is_palindrome(s):
    left, right = 0, len(s) - 1
    while left < right:
        while left < right and not s[left].isalnum():
            left += 1
        while left < right and not s[right].isalnum():
            right -= 1
        if s[left].lower() != s[right].lower():
            return False
        left += 1
        right -= 1
    return True`,
    solutionExplanation:
      "Two pointers meet in the middle, skipping anything that isn't a letter or digit. Case is normalized with lower(). No filtered copy needed — constant extra space.",
    alternativeSolution: "Filter + compare: cleaned = ''.join(c.lower() for c in s if c.isalnum()); return cleaned == cleaned[::-1].",
    commonMistakes: [
      "Not skipping punctuation (comparing ',' with letters)",
      "Forgetting case-insensitivity",
      "Comparing the full string to its reverse with punctuation included"
    ],
    relatedProblems: ["reverse-string", "valid-anagram"],
    prerequisites: ["strings-intro", "two-pointers"]
  },
  {
    id: "p-first-uniq",
    slug: "first-unique-character",
    title: "First Unique Character in a String",
    difficulty: "easy",
    topic: "strings",
    patterns: ["hash-map"],
    companies: ["amazon", "microsoft", "google"],
    description:
      "Given a string s, find the first non-repeating character and return its index. If it does not exist, return -1.",
    functionName: "first_uniq_char",
    params: ["s"],
    constraints: ["1 <= len(s) <= 10^5", "s consists of only lowercase English letters"],
    examples: [
      { input: "s = 'leetcode'", output: "0" },
      { input: "s = 'loveleetcode'", output: "2" },
      { input: "s = 'aabb'", output: "-1" }
    ],
    testCases: [
      { args: ["leetcode"], expected: 0, label: "Example 1" },
      { args: ["loveleetcode"], expected: 2, label: "Example 2" },
      { args: ["aabb"], expected: -1, label: "Example 3" },
      { args: ["a"], expected: 0, label: "Single" },
      { args: ["aadadaad"], expected: -1, label: "All repeat" }
    ],
    hints: ["Count frequencies first, then scan again for the first char with count 1.", "Two passes are fine — O(n)."],
    expectedComplexity: { time: "O(n)", space: "O(1) — at most 26 entries" },
    solution: `def first_uniq_char(s):
    from collections import Counter
    counts = Counter(s)
    for i, ch in enumerate(s):
        if counts[ch] == 1:
            return i
    return -1`,
    solutionExplanation:
      "First pass counts each character. Second pass returns the first index whose character has count 1. With lowercase letters the map is bounded by 26, so space is O(1).",
    alternativeSolution: "A single pass storing (index, count) per char, then min index with count 1.",
    commonMistakes: ["Scanning the map instead of the string (loses 'first' order)", "Forgetting the -1 return"],
    relatedProblems: ["valid-anagram", "group-anagrams"],
    prerequisites: ["hashing-intro", "strings-intro"]
  },
  {
    id: "p-group-anagrams",
    slug: "group-anagrams",
    compare: "anyOrder",
    title: "Group Anagrams",
    difficulty: "medium",
    topic: "strings",
    patterns: ["hash-map"],
    companies: ["amazon", "meta", "google", "microsoft"],
    description:
      "Given an array of strings strs, group the anagrams together. Return the groups (each group's internal order does not matter).",
    functionName: "group_anagrams",
    params: ["strs"],
    constraints: ["1 <= len(strs) <= 10^4", "0 <= len(strs[i]) <= 100"],
    examples: [
      { input: "strs = ['eat','tea','tan','ate','nat','bat']", output: "[['bat'],['nat','tan'],['ate','eat','tea']]" },
      { input: "strs = ['' ]", output: "[['']]" },
      { input: "strs = ['a']", output: "[['a']]" }
    ],
    testCases: [
      { args: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]], label: "Example 1" },
      { args: [[""]], expected: [[""]], label: "Example 2" },
      { args: [["a"]], expected: [["a"]], label: "Example 3" },
      { args: [["cab", "bac", "abc"]], expected: [["cab", "bac", "abc"]], label: "Permutations" }
    ],
    hints: ["Two strings are anagrams iff their sorted forms are equal.", "Key the map by the sorted string (or a 26-count tuple)."],
    expectedComplexity: { time: "O(n · k log k) with sorting (k = max word length)", space: "O(n·k)" },
    solution: `def group_anagrams(strs):
    groups = {}
    for word in strs:
        key = "".join(sorted(word))
        groups.setdefault(key, []).append(word)
    return list(groups.values())`,
    solutionExplanation:
      "Sorting each word produces a canonical key; words that are anagrams share a key and land in the same bucket. setdefault keeps the code tight.",
    alternativeSolution: "Key by a tuple of 26 character counts — O(n·k) without sorting.",
    commonMistakes: ["Using a set as the key (loses duplicates/counts)", "Returning dict items instead of values"],
    relatedProblems: ["valid-anagram", "top-k-frequent-elements"],
    prerequisites: ["hashing-intro", "strings-intro"]
  },
  {
    id: "p-longest-substr",
    slug: "longest-substring-without-repeating",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "medium",
    topic: "strings",
    patterns: ["sliding-window", "hash-map"],
    companies: ["amazon", "google", "meta", "microsoft", "apple"],
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    functionName: "length_of_longest_substring",
    params: ["s"],
    constraints: ["0 <= len(s) <= 5 * 10^4", "s consists of English letters, digits, symbols and spaces"],
    examples: [
      { input: "s = 'abcabcbb'", output: "3" },
      { input: "s = 'bbbbb'", output: "1" },
      { input: "s = 'pwwkew'", output: "3" }
    ],
    testCases: [
      { args: ["abcabcbb"], expected: 3, label: "Example 1" },
      { args: ["bbbbb"], expected: 1, label: "Example 2" },
      { args: ["pwwkew"], expected: 3, label: "Example 3" },
      { args: [""], expected: 0, label: "Empty" },
      { args: [" "], expected: 1, label: "Space" },
      { args: ["au"], expected: 2, label: "Two unique" }
    ],
    hints: [
      "A sliding window that always contains unique characters.",
      "When a repeat appears, shrink from the left until it's gone — or jump left past the previous occurrence.",
      "Tracking the last index of each character lets you jump directly."
    ],
    expectedComplexity: { time: "O(n)", space: "O(min(n, charset))" },
    solution: `def length_of_longest_substring(s):
    last_seen = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        if ch in last_seen and last_seen[ch] >= left:
            left = last_seen[ch] + 1
        last_seen[ch] = right
        best = max(best, right - left + 1)
    return best`,
    solutionExplanation:
      "For each character, if we've seen it inside the current window, jump the window's left edge just past that previous occurrence. The window [left, right] is always repeat-free, and its length is a candidate.",
    alternativeSolution: "Variable-window with a counts map and a while-shrink loop — the more general template.",
    commonMistakes: [
      "Only resetting on the exact previous index (need max with left)",
      "O(n²) substring checks",
      "Forgetting the window must be contiguous — a set alone isn't enough"
    ],
    relatedProblems: ["permutation-in-string", "max-sliding-window"],
    prerequisites: ["sliding-window", "hash-map"]
  },
  {
    id: "p-perm-in-string",
    slug: "permutation-in-string",
    title: "Permutation in String",
    difficulty: "medium",
    topic: "strings",
    patterns: ["sliding-window", "hash-map"],
    companies: ["microsoft", "amazon", "google"],
    description:
      "Given two strings s1 and s2, return True if s2 contains a permutation of s1. In other words, one of s1's permutations is a substring of s2.",
    functionName: "check_inclusion",
    params: ["s1", "s2"],
    constraints: ["1 <= len(s1) <= 10^4", "1 <= len(s2) <= 10^4"],
    examples: [
      { input: "s1 = 'ab', s2 = 'eidbaooo'", output: "True" },
      { input: "s1 = 'ab', s2 = 'eidboaoo'", output: "False" }
    ],
    testCases: [
      { args: ["ab", "eidbaooo"], expected: true, label: "Example 1" },
      { args: ["ab", "eidboaoo"], expected: false, label: "Example 2" },
      { args: ["a", "a"], expected: true, label: "Single char" },
      { args: ["abc", "ccccbbbbaaaa"], expected: false, label: "Scattered not contiguous" },
      { args: ["adc", "dcda"], expected: true, label: "At the end" }
    ],
    hints: [
      "A permutation of s1 has the same character counts and length as s1.",
      "Slide a window of length len(s1) over s2 and compare Counter maps."
    ],
    expectedComplexity: { time: "O(len(s1) + len(s2))", space: "O(1) — bounded alphabet" },
    solution: `from collections import Counter

def check_inclusion(s1, s2):
    need = Counter(s1)
    have = Counter()
    left = 0
    for right, ch in enumerate(s2):
        have[ch] += 1
        if right - left + 1 > len(s1):
            have[s2[left]] -= 1
            if have[s2[left]] == 0:
                del have[s2[left]]
            left += 1
        if have == need:
            return True
    return False`,
    solutionExplanation:
      "Slide a fixed-size window of length len(s1). If its character counts ever equal s1's counts, it's a permutation. Maintaining counts incrementally makes each step O(1).",
    alternativeSolution: "Start with a window sized exactly len(s1) and slide: add right char, remove left char, compare counters.",
    commonMistakes: [
      "Not deleting zero-count keys before comparing counters",
      "Checking every window from scratch (O(n·k))",
      "Forgetting the window must be exactly len(s1)"
    ],
    relatedProblems: ["longest-substring-without-repeating", "valid-anagram"],
    prerequisites: ["sliding-window", "hash-map"]
  },

  // ---------------- LINKED LISTS ----------------
  {
    id: "p-cycle",
    slug: "linked-list-cycle",
    title: "Linked List Cycle",
    difficulty: "easy",
    topic: "linked-lists",
    patterns: ["fast-slow-pointers", "hash-set"],
    companies: ["amazon", "microsoft", "google", "apple"],
    description:
      "Given the head of a linked list, return True if the linked list has a cycle in it. A cycle exists if a node can be reached again by following next. (ListNode is provided — you can construct nodes as ListNode(val) and link them with .next.)",
    functionName: "has_cycle",
    params: ["head"],
    constraints: ["0 <= number of nodes <= 10^4", "-10^5 <= Node.val <= 10^5"],
    examples: [
      { input: "head = [3,2,0,-4], cycle at index 1", output: "True" },
      { input: "head = [1,2], cycle at index 0", output: "True" },
      { input: "head = [1], no cycle", output: "False" }
    ],
    testCases: [
      { args: [{ ll: [3, 2, 0, -4], cycleIndex: 1 }], expected: true, label: "Example 1 — tail links to index 1" },
      { args: [{ ll: [1, 2], cycleIndex: 0 }], expected: true, label: "Example 2 — tail links to head" },
      { args: [{ ll: [1], cycleIndex: -1 }], expected: false, label: "Example 3 — no cycle" },
      { args: [{ ll: [], cycleIndex: -1 }], expected: false, label: "Empty list" },
      { args: [{ ll: [1, 2, 3], cycleIndex: -1 }], expected: false, label: "Plain list" }
    ],
    hints: [
      "A hash set of visited nodes works but uses O(n) space.",
      "Floyd's cycle detection: a slow pointer advances 1 step, a fast pointer 2 — if they meet, there's a cycle.",
      "Think of the fast pointer gaining one node per step on the slow one."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
    solutionExplanation:
      "Floyd's tortoise and hare. Inside a cycle the fast pointer closes one node of distance per iteration, so they must meet. If fast hits the end, there's no cycle. Constant extra space.",
    alternativeSolution: "Visited set of nodes — O(n) space but simpler to reason about.",
    commonMistakes: [
      "Accessing fast.next.next without checking fast.next (AttributeError)",
      "Comparing node values instead of node identity",
      "Forgetting the empty-list case"
    ],
    relatedProblems: ["middle-of-linked-list", "find-duplicate"],
    prerequisites: ["linked-lists-intro", "fast-slow-pointers"]
  },
  {
    id: "p-middle-ll",
    slug: "middle-of-linked-list",
    title: "Middle of the Linked List",
    difficulty: "easy",
    topic: "linked-lists",
    patterns: ["fast-slow-pointers"],
    companies: ["amazon", "apple"],
    description:
      "Given the head of a singly linked list, return the middle node. If there are two middle nodes, return the second one. (ListNode is provided; construct with ListNode(val), link with .next. Return the middle node — the runner compares its value chain.)",
    functionName: "middle_node",
    params: ["head"],
    constraints: ["1 <= number of nodes <= 100"],
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[3,4,5] — node 3 onward" },
      { input: "head = [1,2,3,4,5,6]", output: "[4,5,6] — second middle" }
    ],
    testCases: [
      { args: [{ ll: [1, 2, 3, 4, 5], cycleIndex: -1 }], expected: [3, 4, 5], label: "Example 1" },
      { args: [{ ll: [1, 2, 3, 4, 5, 6], cycleIndex: -1 }], expected: [4, 5, 6], label: "Example 2" },
      { args: [{ ll: [1], cycleIndex: -1 }], expected: [1], label: "Single node" },
      { args: [{ ll: [1, 2], cycleIndex: -1 }], expected: [2], label: "Two nodes" }
    ],
    hints: ["Slow moves 1 step, fast moves 2. When fast finishes, slow is at the middle.", "For even lengths, the hare's last move lands past the end — slow is the second middle."],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def middle_node(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow`,
    solutionExplanation:
      "The fast pointer covers twice the distance, so when it reaches the end, slow is exactly halfway — the second middle for even-length lists, which matches the requirement.",
    alternativeSolution: "Two passes: count nodes, then walk to the middle.",
    commonMistakes: ["Returning slow.value instead of the node", "Loop condition missing fast.next check"],
    relatedProblems: ["linked-list-cycle", "reverse-linked-list"],
    prerequisites: ["linked-lists-intro", "fast-slow-pointers"]
  },
  {
    id: "p-reverse-ll",
    slug: "reverse-linked-list",
    title: "Reverse Linked List",
    difficulty: "easy",
    topic: "linked-lists",
    patterns: ["two-pointers"],
    companies: ["amazon", "microsoft", "meta", "google"],
    description:
      "Given the head of a singly linked list, reverse the list and return the new head. (ListNode is provided; construct with ListNode(val), link with .next.)",
    functionName: "reverse_list",
    params: ["head"],
    constraints: ["0 <= number of nodes <= 5000"],
    examples: [
      { input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" },
      { input: "head = [1,2]", output: "[2,1]" },
      { input: "head = []", output: "[]" }
    ],
    testCases: [
      { args: [{ ll: [1, 2, 3, 4, 5], cycleIndex: -1 }], expected: [5, 4, 3, 2, 1], label: "Example 1" },
      { args: [{ ll: [1, 2], cycleIndex: -1 }], expected: [2, 1], label: "Example 2" },
      { args: [{ ll: [], cycleIndex: -1 }], expected: [], label: "Example 3" },
      { args: [{ ll: [1], cycleIndex: -1 }], expected: [1], label: "Single" }
    ],
    hints: [
      "Walk with three references: prev, curr, next.",
      "At each step: save curr.next, point curr.next backward to prev, advance."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def reverse_list(head):
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
    solutionExplanation:
      "Iteratively flip each node's next pointer to the previous node. prev ends up as the new head. No recursion, constant space.",
    alternativeSolution: "Recursive: reverse the tail, then point head.next.next at head and head.next at None.",
    commonMistakes: ["Losing the reference to curr.next before overwriting", "Returning curr (None) instead of prev"],
    relatedProblems: ["middle-of-linked-list", "palindrome-linked-list"],
    prerequisites: ["linked-lists-intro"]
  },
  {
    id: "p-merge-two-ll",
    slug: "merge-two-sorted-lists",
    title: "Merge Two Sorted Lists",
    difficulty: "easy",
    topic: "linked-lists",
    patterns: ["two-pointers", "divide-and-conquer"],
    companies: ["amazon", "microsoft", "google", "apple"],
    description:
      "Given the heads of two sorted linked lists, merge them into one sorted list by splicing together their nodes. Return the head of the merged list. (ListNode is provided.)",
    functionName: "merge_two_lists",
    params: ["list1", "list2"],
    constraints: ["0 <= number of nodes <= 50"],
    examples: [
      { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" },
      { input: "list1 = [], list2 = []", output: "[]" },
      { input: "list1 = [], list2 = [0]", output: "[0]" }
    ],
    testCases: [
      { args: [{ ll: [1, 2, 4], cycleIndex: -1 }, { ll: [1, 3, 4], cycleIndex: -1 }], expected: [1, 1, 2, 3, 4, 4], label: "Example 1" },
      { args: [{ ll: [], cycleIndex: -1 }, { ll: [], cycleIndex: -1 }], expected: [], label: "Example 2" },
      { args: [{ ll: [], cycleIndex: -1 }, { ll: [0], cycleIndex: -1 }], expected: [0], label: "Example 3" },
      { args: [{ ll: [1, 5], cycleIndex: -1 }, { ll: [2, 3, 4], cycleIndex: -1 }], expected: [1, 2, 3, 4, 5], label: "Interleaved" }
    ],
    hints: ["A dummy node avoids special-casing the head.", "Compare the current nodes of each list; attach the smaller one and advance."],
    expectedComplexity: { time: "O(n + m)", space: "O(1) (iterative)" },
    solution: `def merge_two_lists(list1, list2):
    dummy = ListNode(0)
    tail = dummy
    while list1 and list2:
        if list1.val <= list2.val:
            tail.next = list1
            list1 = list1.next
        else:
            tail.next = list2
            list2 = list2.next
        tail = tail.next
    tail.next = list1 or list2
    return dummy.next`,
    solutionExplanation:
      "Walk both lists, always attaching the smaller current node. The dummy node lets the loop write tail.next unconditionally. Whichever list remains is appended whole.",
    alternativeSolution: "Recursion: merge(l1, l2) = l1 if l1.val < l2.val else l2, linked with the recursive result.",
    commonMistakes: ["Special-casing the head (dummy node fixes it)", "Comparing values when one list is exhausted"],
    relatedProblems: ["reverse-linked-list", "sort-an-array"],
    prerequisites: ["linked-lists-intro", "two-pointers"]
  },

  // ---------------- STACK / QUEUE ----------------
  {
    id: "p-parentheses",
    slug: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "easy",
    topic: "stack",
    patterns: ["stack"],
    companies: ["amazon", "microsoft", "meta", "google"],
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid: brackets must close in the correct order and every open bracket has a matching close.",
    functionName: "is_valid",
    params: ["s"],
    constraints: ["1 <= len(s) <= 10^4", "s consists of brackets only"],
    examples: [
      { input: "s = '()'", output: "True" },
      { input: "s = '()[]{}'", output: "True" },
      { input: "s = '(]'", output: "False" }
    ],
    testCases: [
      { args: ["()"], expected: true, label: "Example 1" },
      { args: ["()[]{}"], expected: true, label: "Example 2" },
      { args: ["(]"], expected: false, label: "Example 3" },
      { args: ["([)]"], expected: false, label: "Wrong nesting" },
      { args: ["{[]}"], expected: true, label: "Nested" },
      { args: ["("], expected: false, label: "Unclosed" }
    ],
    hints: ["LIFO matches nesting: the most recent opening must pair with the next closing.", "Push openings; on a closing, pop and check it matches."],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def is_valid(s):
    stack = []
    pairs = {")": "(", "]": "[", "}": "{"}
    for ch in s:
        if ch in pairs:
            if not stack or stack.pop() != pairs[ch]:
                return False
        else:
            stack.append(ch)
    return not stack`,
    solutionExplanation:
      "Every closing bracket must match the most recent unmatched opening — exactly a stack. On a close, pop and verify the pairing; at the end the stack must be empty.",
    alternativeSolution: "A naive replace-loop (''.replace('()','')) — works but O(n²) and not interview-grade.",
    commonMistakes: ["Popping from an empty stack", "Checking only that counts match (misses ordering: '([)]')"],
    relatedProblems: ["daily-temperatures", "evaluate-reverse-polish-notation"],
    prerequisites: ["stack-intro"]
  },
  {
    id: "p-daily-temp",
    slug: "daily-temperatures",
    title: "Daily Temperatures",
    difficulty: "medium",
    topic: "stack",
    patterns: ["monotonic-stack", "stack"],
    companies: ["amazon", "meta", "google"],
    description:
      "Given an array of integers temperatures representing daily temperatures, return an array answer such that answer[i] is the number of days you have to wait after day i to get a warmer temperature. If there is no future day with a warmer temperature, answer[i] = 0.",
    functionName: "daily_temperatures",
    params: ["temperatures"],
    constraints: ["1 <= len(temperatures) <= 10^5", "30 <= temperatures[i] <= 100"],
    examples: [
      { input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]" },
      { input: "temperatures = [30,40,50,60]", output: "[1,1,1,0]" }
    ],
    testCases: [
      { args: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0], label: "Example 1" },
      { args: [[30, 40, 50, 60]], expected: [1, 1, 1, 0], label: "Example 2" },
      { args: [[100]], expected: [0], label: "Single" },
      { args: [[90, 80, 70]], expected: [0, 0, 0], label: "Decreasing" }
    ],
    hints: [
      "Brute force: for each day, scan forward — O(n²).",
      "A monotonic stack of indices whose values are decreasing: when a warmer day arrives, it resolves every cooler day still on the stack.",
      "Each index is pushed and popped exactly once — that's the O(n) argument."
    ],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def daily_temperatures(temperatures):
    n = len(temperatures)
    answer = [0] * n
    stack = []
    for i, t in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < t:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer`,
    solutionExplanation:
      "Keep a stack of indices with decreasing temperatures. When the current temperature is warmer than the top of the stack, it's the first warmer day for everything it pops — the distance is recorded immediately. Amortized O(n).",
    alternativeSolution: "Scan from the right keeping the next-warmer index — same complexity.",
    commonMistakes: [
      "Storing temperatures instead of indices",
      "Using >= in the pop condition (equal temperatures should not pop)",
      "Forgetting days with no warmer future stay 0"
    ],
    relatedProblems: ["valid-parentheses", "max-sliding-window"],
    prerequisites: ["monotonic-stack"]
  },
  {
    id: "p-rpn",
    slug: "evaluate-reverse-polish-notation",
    title: "Evaluate Reverse Polish Notation",
    difficulty: "medium",
    topic: "stack",
    patterns: ["stack"],
    companies: ["amazon", "google", "meta"],
    description:
      "You are given an array of strings tokens that represents an arithmetic expression in Reverse Polish Notation (operators follow their operands). Evaluate the expression and return its integer value. Division truncates toward zero.",
    functionName: "eval_rpn",
    params: ["tokens"],
    constraints: ["1 <= len(tokens) <= 10^4", "tokens represent a valid expression", "answers fit in a 32-bit integer"],
    examples: [
      { input: "tokens = ['2','1','+','3','*']", output: "9" },
      { input: "tokens = ['4','13','5','/','+']", output: "6" },
      { input: "tokens = ['10','6','9','3','+','-11','*','/','*','17','+','5','+']", output: "22" }
    ],
    testCases: [
      { args: [["2", "1", "+", "3", "*"]], expected: 9, label: "Example 1" },
      { args: [["4", "13", "5", "/", "+"]], expected: 6, label: "Example 2" },
      { args: [["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]], expected: 22, label: "Example 3" },
      { args: [["3"]], expected: 3, label: "Single number" }
    ],
    hints: ["An operator applies to the two most recent operands — that's a stack.", "For division, use int(a / b) to truncate toward zero (Python's // floors)."],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def eval_rpn(tokens):
    stack = []
    ops = {"+", "-", "*", "/"}
    for token in tokens:
        if token in ops:
            b = stack.pop()
            a = stack.pop()
            if token == "+":
                stack.append(a + b)
            elif token == "-":
                stack.append(a - b)
            elif token == "*":
                stack.append(a * b)
            else:
                stack.append(int(a / b))
        else:
            stack.append(int(token))
    return stack[0]`,
    solutionExplanation:
      "Numbers push onto the stack; operators pop the two most recent operands, compute, and push the result. int(a / b) truncates toward zero as required.",
    alternativeSolution: "A dict of operator → lambda mapping to shorten the branches.",
    commonMistakes: ["Using // which floors negative results (wrong direction)", "Popping b and a in the wrong order (subtraction/division are not commutative)"],
    relatedProblems: ["valid-parentheses", "basic-calculator"],
    prerequisites: ["stack-intro"]
  },

  // ---------------- RECURSION / BACKTRACKING ----------------
  {
    id: "p-subsets",
    slug: "subsets",
    compare: "anyOrder",
    title: "Subsets",
    difficulty: "medium",
    topic: "recursion",
    patterns: ["backtracking"],
    companies: ["amazon", "meta", "microsoft", "google"],
    description:
      "Given an array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets.",
    functionName: "subsets",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 10", "-10 <= nums[i] <= 10", "all elements are unique"],
    examples: [
      { input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" },
      { input: "nums = [0]", output: "[[],[0]]" }
    ],
    testCases: [
      { args: [[1, 2, 3]], expected: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]], label: "Example 1" },
      { args: [[0]], expected: [[], [0]], label: "Example 2" },
      { args: [[]], expected: [[]], label: "Empty" },
      { args: [[1, 2]], expected: [[], [1], [2], [1, 2]], label: "Two elements" }
    ],
    hints: [
      "Each element is either in the subset or not — a binary decision tree with 2ⁿ leaves.",
      "Backtracking: append, recurse with the next start index, pop."
    ],
    expectedComplexity: { time: "O(2ⁿ)", space: "O(2ⁿ) to store, O(n) recursion depth" },
    solution: `def subsets(nums):
    result = []
    def backtrack(start, path):
        result.append(path[:])
        for i in range(start, len(nums)):
            path.append(nums[i])
            backtrack(i + 1, path)
            path.pop()
    backtrack(0, [])
    return result`,
    solutionExplanation:
      "At each recursion node we snapshot the current path, then branch over every remaining element. path[:] (a copy) is essential — the live list keeps mutating.",
    alternativeSolution: "Iterative: start with [[]], for each element append it to every existing subset.",
    commonMistakes: ["Appending path instead of path[:] — every entry ends up identical", "Using permutations semantics instead of combinations (start index) causing duplicates"],
    relatedProblems: ["permutations", "combination-sum"],
    prerequisites: ["recursion-intro", "backtracking-intro"]
  },
  {
    id: "p-permutations",
    slug: "permutations",
    compare: "anyOrder",
    title: "Permutations",
    difficulty: "medium",
    topic: "recursion",
    patterns: ["backtracking"],
    companies: ["amazon", "meta", "google", "microsoft"],
    description:
      "Given an array nums of distinct integers, return all possible permutations. You can return the answer in any order.",
    functionName: "permute",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 6", "-10 <= nums[i] <= 10", "all integers are unique"],
    examples: [
      { input: "nums = [1,2,3]", output: "6 permutations" },
      { input: "nums = [0,1]", output: "[[0,1],[1,0]]" },
      { input: "nums = [1]", output: "[[1]]" }
    ],
    testCases: [
      { args: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], label: "Example 1 — any order accepted" },
      { args: [[0, 1]], expected: [[0, 1], [1, 0]], label: "Example 2" },
      { args: [[1]], expected: [[1]], label: "Example 3" }
    ],
    hints: ["Every step picks one remaining element and recurses — n! leaves.", "Track used indices (or use a set) so each element appears exactly once per path."],
    expectedComplexity: { time: "O(n!)", space: "O(n!) stored, O(n) depth" },
    solution: `def permute(nums):
    result = []
    def backtrack(path, used):
        if len(path) == len(nums):
            result.append(path[:])
            return
        for i, x in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(x)
            backtrack(path, used)
            path.pop()
            used[i] = False
    backtrack([], [False] * len(nums))
    return result`,
    solutionExplanation:
      "Unlike subsets, order matters and every element must be used. A used[] array prevents reusing an element within one path; the base case is a full-length path.",
    alternativeSolution: "Python's itertools.permutations — good for checking, but implement it manually in interviews.",
    commonMistakes: ["Reusing elements (missing used[]) → fewer than n! results", "Sharing one used[] across branches without undoing"],
    relatedProblems: ["subsets", "generate-parentheses", "n-queens"],
    prerequisites: ["backtracking-intro"]
  },
  {
    id: "p-comb-sum",
    slug: "combination-sum",
    compare: "anyOrder",
    title: "Combination Sum",
    difficulty: "medium",
    topic: "recursion",
    patterns: ["backtracking"],
    companies: ["amazon", "meta", "google", "apple"],
    description:
      "Given an array of distinct integers candidates and a target integer, return all unique combinations of candidates that sum to target. You may reuse each candidate an unlimited number of times. The same combination in a different order counts as the same.",
    functionName: "combination_sum",
    params: ["candidates", "target"],
    constraints: ["1 <= len(candidates) <= 30", "2 <= candidates[i] <= 40", "all candidates distinct", "1 <= target <= 40"],
    examples: [
      { input: "candidates = [2,3,6,7], target = 7", output: "[[2,2,3],[7]]" },
      { input: "candidates = [2,3,5], target = 8", output: "[[2,2,2,2],[2,3,3],[3,5]]" }
    ],
    testCases: [
      { args: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]], label: "Example 1" },
      { args: [[2, 3, 5], 8], expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]], label: "Example 2" },
      { args: [[2], 1], expected: [], label: "Impossible" },
      { args: [[1], 2], expected: [[1, 1]], label: "Reuse allowed" }
    ],
    hints: [
      "Because reuse is allowed, the recursion re-enters at the same index after picking.",
      "Prune when the running sum exceeds target — and sort candidates so you can break early.",
      "The start index prevents permutations of the same combination."
    ],
    expectedComplexity: { time: "O(target/min(candidate)) branches — exponential worst case", space: "O(target/min) depth" },
    solution: `def combination_sum(candidates, target):
    candidates.sort()
    result = []
    def backtrack(start, remaining, path):
        if remaining == 0:
            result.append(path[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > remaining:
                break
            path.append(candidates[i])
            backtrack(i, remaining - candidates[i], path)
            path.pop()
    backtrack(0, target, [])
    return result`,
    solutionExplanation:
      "At each node, choose a candidate (reusing the same index for unlimited reuse) and subtract it from the target. Sorting + break prunes branches where the smallest remaining candidate already exceeds the remainder.",
    alternativeSolution: "DP with backtracking to reconstruct — overkill for this size.",
    commonMistakes: [
      "Reusing index i+1 instead of i (disallows reuse)",
      "Not copying the path",
      "Missing the prune → wasted exponential work"
    ],
    relatedProblems: ["subsets", "coin-change", "generate-parentheses"],
    prerequisites: ["backtracking-intro"]
  },
  {
    id: "p-gen-parens",
    slug: "generate-parentheses",
    compare: "anyOrder",
    title: "Generate Parentheses",
    difficulty: "medium",
    topic: "recursion",
    patterns: ["backtracking"],
    companies: ["amazon", "google", "meta", "microsoft"],
    description:
      "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
    functionName: "generate_parenthesis",
    params: ["n"],
    constraints: ["1 <= n <= 8"],
    examples: [
      { input: "n = 3", output: "5 strings" },
      { input: "n = 1", output: "['()']" }
    ],
    testCases: [
      { args: [3], expected: ["((()))", "(()())", "(())()", "()(())", "()()()"], label: "Example 1" },
      { args: [1], expected: ["()"], label: "Example 2" },
      { args: [2], expected: ["(())", "()()"], label: "Two pairs" }
    ],
    hints: [
      "Build the string left to right with two counters: opens placed and closes placed.",
      "You may only place ')' if more opens than closes are already placed — that's what keeps it well-formed.",
      "The Catalan number C(n) bounds the output size."
    ],
    expectedComplexity: { time: "O(4ⁿ/√n) — Catalan growth", space: "O(n) depth" },
    solution: `def generate_parenthesis(n):
    result = []
    def backtrack(open_count, close_count, path):
        if len(path) == 2 * n:
            result.append(path)
            return
        if open_count < n:
            backtrack(open_count + 1, close_count, path + "(")
        if close_count < open_count:
            backtrack(open_count, close_count + 1, path + ")")
    backtrack(0, 0, "")
    return result`,
    solutionExplanation:
      "At every position we can add '(' while fewer than n are open, and ')' while more '(' than ')' are open. The second rule is exactly the well-formedness invariant, enforced as we build — no validation pass needed.",
    alternativeSolution: "Generate all 2²ⁿ strings and filter valid ones — exponentially wasteful.",
    commonMistakes: ["Allowing ')' when open == close → invalid strings", "Forgetting strings are immutable (use path + ch, not append)"],
    relatedProblems: ["valid-parentheses", "letter-combinations-of-a-phone-number"],
    prerequisites: ["backtracking-intro"]
  },
  {
    id: "p-letter-combo",
    slug: "letter-combinations-of-a-phone-number",
    compare: "anyOrder",
    title: "Letter Combinations of a Phone Number",
    difficulty: "medium",
    topic: "recursion",
    patterns: ["backtracking", "bfs"],
    companies: ["amazon", "microsoft", "meta", "apple"],
    description:
      "Given a string containing digits from 2-9 inclusive, return all possible letter combinations that the number could represent (as on a phone keypad). Return the answer in any order.",
    functionName: "letter_combinations",
    params: ["digits"],
    constraints: ["0 <= len(digits) <= 4", "digits[i] is a digit in ['2','9']"],
    examples: [
      { input: "digits = '23'", output: "['ad','ae','af','bd','be','bf','cd','ce','cf']" },
      { input: "digits = ''", output: "[]" },
      { input: "digits = '2'", output: "['a','b','c']" }
    ],
    testCases: [
      { args: ["23"], expected: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"], label: "Example 1" },
      { args: [""], expected: [], label: "Example 2" },
      { args: ["2"], expected: ["a", "b", "c"], label: "Example 3" },
      { args: ["79"], expected: ["pw", "px", "py", "pz", "qw", "qx", "qy", "qz", "rw", "rx", "ry", "rz", "sw", "sx", "sy", "sz"], label: "7 and 9 have four letters" }
    ],
    hints: ["Each digit contributes its letters to the growing prefixes — a product of choices.", "Backtrack over digit positions, mapping each digit to its letters."],
    expectedComplexity: { time: "O(4ⁿ · n)", space: "O(4ⁿ)" },
    solution: `def letter_combinations(digits):
    if not digits:
        return []
    mapping = {
        "2": "abc", "3": "def", "4": "ghi", "5": "jkl",
        "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"
    }
    result = []
    def backtrack(index, path):
        if index == len(digits):
            result.append(path)
            return
        for ch in mapping[digits[index]]:
            backtrack(index + 1, path + ch)
    backtrack(0, "")
    return result`,
    solutionExplanation:
      "Each recursion level consumes one digit and branches over its letters. When every digit is consumed, the prefix is a complete combination. The empty-input case returns [] — not [\"\"].",
    alternativeSolution: "Iterative BFS: start with [''], repeatedly extend every prefix with the next digit's letters.",
    commonMistakes: ["Returning [\"\"] for empty input", "Including digits 0/1 in the mapping (they have no letters)"],
    relatedProblems: ["generate-parentheses", "subsets"],
    prerequisites: ["backtracking-intro"]
  },

  // ---------------- BINARY SEARCH ----------------
  {
    id: "p-binary-search",
    slug: "binary-search",
    title: "Binary Search",
    difficulty: "easy",
    topic: "binary-search",
    patterns: ["binary-search"],
    companies: ["amazon", "microsoft", "google"],
    description:
      "Given an array of integers nums sorted in ascending order and an integer target, return the index of target, or -1 if it is not present. Write an algorithm with O(log n) runtime.",
    functionName: "binary_search",
    params: ["nums", "target"],
    constraints: ["1 <= len(nums) <= 10^4", "sorted ascending"],
    examples: [
      { input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" },
      { input: "nums = [-1,0,3,5,9,12], target = 2", output: "-1" }
    ],
    testCases: [
      { args: [[-1, 0, 3, 5, 9, 12], 9], expected: 4, label: "Example 1" },
      { args: [[-1, 0, 3, 5, 9, 12], 2], expected: -1, label: "Example 2" },
      { args: [[5], 5], expected: 0, label: "Single match" },
      { args: [[5], 4], expected: -1, label: "Single miss" },
      { args: [[1, 2, 3, 4, 5], 1], expected: 0, label: "First element" },
      { args: [[1, 2, 3, 4, 5], 5], expected: 4, label: "Last element" }
    ],
    hints: ["Each comparison halves the search space.", "Watch the loop invariant: lo <= hi with lo = mid + 1 / hi = mid - 1."],
    expectedComplexity: { time: "O(log n)", space: "O(1)" },
    solution: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    solutionExplanation:
      "Maintain the invariant that target, if present, lies in [lo, hi]. Comparing at mid either finds it or eliminates half the range. lo <= hi keeps the single-element window valid.",
    alternativeSolution: "bisect_left from the bisect module — the built-in version, worth knowing.",
    commonMistakes: ["lo = mid instead of lo = mid + 1 → infinite loop", "hi starting at len(nums) instead of len(nums) - 1"],
    relatedProblems: ["search-insert-position", "first-and-last-position"],
    prerequisites: ["binary-search-intro"]
  },
  {
    id: "p-search-insert",
    slug: "search-insert-position",
    title: "Search Insert Position",
    difficulty: "easy",
    topic: "binary-search",
    patterns: ["binary-search"],
    companies: ["amazon", "google", "microsoft"],
    description:
      "Given a sorted array of distinct integers nums and a target value, return the index where target would be inserted to keep the array sorted.",
    functionName: "search_insert",
    params: ["nums", "target"],
    constraints: ["1 <= len(nums) <= 10^4", "distinct values"],
    examples: [
      { input: "nums = [1,3,5,6], target = 5", output: "2" },
      { input: "nums = [1,3,5,6], target = 2", output: "1" },
      { input: "nums = [1,3,5,6], target = 7", output: "4" }
    ],
    testCases: [
      { args: [[1, 3, 5, 6], 5], expected: 2, label: "Example 1" },
      { args: [[1, 3, 5, 6], 2], expected: 1, label: "Example 2" },
      { args: [[1, 3, 5, 6], 7], expected: 4, label: "Example 3 — beyond end" },
      { args: [[1, 3, 5, 6], 0], expected: 0, label: "Before start" },
      { args: [[1], 0], expected: 0, label: "Single" }
    ],
    hints: ["This is the 'lower bound' question: the first index where nums[i] >= target.", "Return lo when the loop ends — it's exactly the insertion point."],
    expectedComplexity: { time: "O(log n)", space: "O(1)" },
    solution: `def search_insert(nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    solutionExplanation:
      "With hi = len(nums) and the condition nums[mid] < target, the loop converges to the first position where nums[mid] >= target — the lower bound. Because we never test equality explicitly, the found index handles both present and absent targets.",
    alternativeSolution: "bisect_left(nums, target) is the built-in one-liner.",
    commonMistakes: ["hi = len(nums) - 1 (breaks the insert-at-end case)", "Returning -1 for absent targets"],
    relatedProblems: ["binary-search", "first-and-last-position"],
    prerequisites: ["binary-search-intro"]
  },
  {
    id: "p-first-last",
    slug: "first-and-last-position",
    title: "Find First and Last Position of Element in Sorted Array",
    difficulty: "medium",
    topic: "binary-search",
    patterns: ["binary-search"],
    companies: ["amazon", "microsoft", "google", "meta"],
    description:
      "Given an array nums sorted in non-decreasing order and a target, return [first index, last index] of target, or [-1, -1] if target is not present. Must run in O(log n).",
    functionName: "search_range",
    params: ["nums", "target"],
    constraints: ["0 <= len(nums) <= 10^5"],
    examples: [
      { input: "nums = [5,7,7,8,8,10], target = 8", output: "[3,4]" },
      { input: "nums = [5,7,7,8,8,10], target = 6", output: "[-1,-1]" },
      { input: "nums = [], target = 0", output: "[-1,-1]" }
    ],
    testCases: [
      { args: [[5, 7, 7, 8, 8, 10], 8], expected: [3, 4], label: "Example 1" },
      { args: [[5, 7, 7, 8, 8, 10], 6], expected: [-1, -1], label: "Example 2" },
      { args: [[], 0], expected: [-1, -1], label: "Example 3 — empty" },
      { args: [[1], 1], expected: [0, 0], label: "Single match" },
      { args: [[2, 2], 2], expected: [0, 1], label: "All duplicates" }
    ],
    hints: ["Two binary searches: one for the leftmost index, one for the rightmost.", "For the leftmost, move hi left even on a match. For the rightmost, move lo right on a match."],
    expectedComplexity: { time: "O(log n)", space: "O(1)" },
    solution: `def search_range(nums, target):
    def lower_bound():
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < target:
                lo = mid + 1
            else:
                hi = mid
        return lo

    def upper_bound():
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] <= target:
                lo = mid + 1
            else:
                hi = mid
        return lo

    left = lower_bound()
    if left == len(nums) or nums[left] != target:
        return [-1, -1]
    return [left, upper_bound() - 1]`,
    solutionExplanation:
      "lower_bound finds the first index >= target; upper_bound finds the first index > target. If the lower bound isn't the target, it's absent. Otherwise the last occurrence is upper_bound - 1.",
    alternativeSolution: "bisect_left / bisect_right from the bisect module do exactly this.",
    commonMistakes: ["Linear scan for the right edge (O(n) after O(log n))", "Forgetting the absent-target check before upper_bound - 1"],
    relatedProblems: ["binary-search", "search-insert-position"],
    prerequisites: ["binary-search-intro", "binary-search-advanced"]
  },
  {
    id: "p-rotated",
    slug: "search-in-rotated-sorted-array",
    title: "Search in Rotated Sorted Array",
    difficulty: "medium",
    topic: "binary-search",
    patterns: ["binary-search"],
    companies: ["amazon", "google", "meta", "microsoft"],
    description:
      "There is an integer array nums sorted in ascending order, possibly rotated at an unknown pivot (e.g. [0,1,2,4,5,6,7] → [4,5,6,7,0,1,2]). Given nums and a target, return the index of target, or -1. Must be O(log n). All values are unique.",
    functionName: "search_rotated",
    params: ["nums", "target"],
    constraints: ["1 <= len(nums) <= 5000", "all values unique"],
    examples: [
      { input: "nums = [4,5,6,7,0,1,2], target = 0", output: "4" },
      { input: "nums = [4,5,6,7,0,1,2], target = 3", output: "-1" },
      { input: "nums = [1], target = 0", output: "-1" }
    ],
    testCases: [
      { args: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4, label: "Example 1" },
      { args: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1, label: "Example 2" },
      { args: [[1], 0], expected: -1, label: "Example 3" },
      { args: [[1, 3], 3], expected: 1, label: "Two elements" },
      { args: [[3, 1], 3], expected: 0, label: "Rotated two elements" },
      { args: [[5, 1, 3], 3], expected: 2, label: "Pivot in middle" }
    ],
    hints: [
      "At mid, at least one half is fully sorted — check which one.",
      "If the left half is sorted (nums[lo] <= nums[mid]), target is in it iff nums[lo] <= target < nums[mid]. Otherwise search the other side.",
      "The pivot detection and the target search happen in one binary search."
    ],
    expectedComplexity: { time: "O(log n)", space: "O(1)" },
    solution: `def search_rotated(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:          # left half sorted
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        else:                               # right half sorted
            if nums[mid] < target <= nums[hi]:
                lo = mid + 1
            else:
                hi = mid - 1
    return -1`,
    solutionExplanation:
      "The rotation splits the array into two sorted segments. Comparing nums[lo] and nums[mid] tells us which side is fully sorted; if the target lies within that sorted side's range, we search there, otherwise the other side.",
    alternativeSolution: "Find the pivot with a binary search, then run plain binary search on the correct half.",
    commonMistakes: ["Using nums[lo] < nums[mid] and mishandling two-element cases", "Range-checking with <= on both ends"],
    relatedProblems: ["find-peak-element", "binary-search"],
    prerequisites: ["binary-search-intro", "binary-search-advanced"]
  },
  {
    id: "p-peak",
    slug: "find-peak-element",
    title: "Find Peak Element",
    difficulty: "medium",
    topic: "binary-search",
    patterns: ["binary-search"],
    companies: ["google", "amazon", "microsoft"],
    description:
      "A peak element is strictly greater than its neighbors. Given a 0-indexed integer array nums (nums[-1] and nums[n] are treated as -∞), return the index of any peak element. Must run in O(log n).",
    functionName: "find_peak",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 1000", "-2^31 <= nums[i] <= 2^31 - 1"],
    examples: [
      { input: "nums = [1,2,3,1]", output: "2" },
      { input: "nums = [1,2,1,3,5,6,4]", output: "5 (or 1)" }
    ],
    testCases: [
      { args: [[1, 2, 3, 1]], expected: 2, label: "Example 1" },
      { args: [[1, 2, 1, 3, 5, 6, 4]], expected: 5, label: "Example 2 — index 5 is a peak (6)" },
      { args: [[1]], expected: 0, label: "Single" },
      { args: [[2, 1]], expected: 0, label: "Left edge peak" },
      { args: [[1, 2]], expected: 1, label: "Right edge peak" }
    ],
    hints: [
      "The array is NOT sorted, but the peak-finding problem is still amenable to binary search.",
      "If nums[mid] < nums[mid + 1], a peak must exist to the right; otherwise to the left.",
      "That 'must exist' argument is the monotonicity that makes halving valid."
    ],
    expectedComplexity: { time: "O(log n)", space: "O(1)" },
    solution: `def find_peak(nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    solutionExplanation:
      "The key observation: if nums[mid] < nums[mid + 1], the array is rising at mid, so a peak must lie to the right (the sequence can't rise forever — the -∞ boundary forces a peak). Otherwise a peak lies at or left of mid.",
    alternativeSolution: "Linear scan — O(n), correct but misses the point.",
    commonMistakes: ["Trying to compare both neighbors (unnecessary — one comparison per step)", "Not handling single-element arrays"],
    relatedProblems: ["search-in-rotated-sorted-array", "binary-search"],
    prerequisites: ["binary-search-intro", "binary-search-advanced"]
  },

  // ---------------- SORTING / INTERVALS ----------------
  {
    id: "p-sort-array",
    slug: "sort-an-array",
    title: "Sort an Array",
    difficulty: "medium",
    topic: "sorting",
    patterns: ["divide-and-conquer"],
    companies: ["amazon", "microsoft"],
    description:
      "Given an array of integers nums, sort it in ascending order and return the sorted array. Implement a divide-and-conquer sort (merge sort or quick sort) rather than Python's built-in sort.",
    functionName: "sort_array",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 5 * 10^4", "-5 * 10^4 <= nums[i] <= 5 * 10^4"],
    examples: [
      { input: "nums = [5,2,3,1]", output: "[1,2,3,5]" },
      { input: "nums = [5,1,1,2,0,0]", output: "[0,0,1,1,2,5]" }
    ],
    testCases: [
      { args: [[5, 2, 3, 1]], expected: [1, 2, 3, 5], label: "Example 1" },
      { args: [[5, 1, 1, 2, 0, 0]], expected: [0, 0, 1, 1, 2, 5], label: "Example 2" },
      { args: [[]], expected: [], label: "Empty" },
      { args: [[1]], expected: [1], label: "Single" },
      { args: [[1, 2, 3]], expected: [1, 2, 3], label: "Already sorted" },
      { args: [[3, 2, 1]], expected: [1, 2, 3], label: "Reversed" }
    ],
    hints: ["Merge sort: split, sort halves recursively, merge. The merge is where the real work happens.", "Recurrence: T(n) = 2T(n/2) + O(n) → O(n log n)."],
    expectedComplexity: { time: "O(n log n)", space: "O(n)" },
    solution: `def sort_array(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = sort_array(nums[:mid])
    right = sort_array(nums[mid:])
    merged = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            merged.append(left[i]); i += 1
        else:
            merged.append(right[j]); j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged`,
    solutionExplanation:
      "Classic merge sort: recursively sort each half, then merge two sorted lists by repeatedly taking the smaller front element. Each merge is O(n) and there are log n levels, so O(n log n) total.",
    alternativeSolution: "In-place quicksort with Lomuto partition — also O(n log n) average.",
    commonMistakes: ["Infinite recursion without a base case", "Merging with pop(0) — O(n) per pop makes it O(n²)"],
    relatedProblems: ["merge-two-sorted-lists", "kth-largest-element"],
    prerequisites: ["sorting-intro", "merge-sort"]
  },
  {
    id: "p-merge-intervals",
    slug: "merge-intervals",
    title: "Merge Intervals",
    difficulty: "medium",
    topic: "sorting",
    patterns: ["intervals", "sorting"],
    companies: ["amazon", "google", "meta", "microsoft", "apple"],
    description:
      "Given an array of intervals where intervals[i] = [start, end], merge all overlapping intervals and return an array of the non-overlapping intervals that cover all the input intervals.",
    functionName: "merge_intervals",
    params: ["intervals"],
    constraints: ["1 <= len(intervals) <= 10^4", "intervals[i] = [start, end] with start <= end"],
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]" },
      { input: "intervals = [[1,4],[4,5]]", output: "[[1,5]]" }
    ],
    testCases: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]], label: "Example 1" },
      { args: [[[1, 4], [4, 5]]], expected: [[1, 5]], label: "Example 2 — touching" },
      { args: [[[1, 4], [2, 3]]], expected: [[1, 4]], label: "Contained" },
      { args: [[[1, 2], [3, 4]]], expected: [[1, 2], [3, 4]], label: "Disjoint" },
      { args: [[[1, 1]]], expected: [[1, 1]], label: "Single" }
    ],
    hints: ["Sort by start time first — overlap then becomes a single forward pass.", "Keep the current merged interval; extend its end with max() when the next start <= current end."],
    expectedComplexity: { time: "O(n log n)", space: "O(n)" },
    solution: `def merge_intervals(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []
    for start, end in intervals:
        if not merged or start > merged[-1][1]:
            merged.append([start, end])
        else:
            merged[-1][1] = max(merged[-1][1], end)
    return merged`,
    solutionExplanation:
      "After sorting by start, any interval that starts before the current merged end overlaps it and extends the end (taking the max). Otherwise it begins a new merged interval.",
    alternativeSolution: "Sort by end and merge backward — works but less natural.",
    commonMistakes: ["Not sorting first", "Setting merged[-1][1] = end instead of max(current end, end)", "Mutating input intervals"],
    relatedProblems: ["insert-interval", "non-overlapping-intervals", "meeting-rooms-ii"],
    prerequisites: ["intervals", "sorting-intro"]
  },
  {
    id: "p-insert-interval",
    slug: "insert-interval",
    title: "Insert Interval",
    difficulty: "medium",
    topic: "sorting",
    patterns: ["intervals"],
    companies: ["amazon", "google", "meta", "apple"],
    description:
      "You are given a sorted array of non-overlapping intervals and a new interval. Insert newInterval into intervals (merge if necessary) so the result is still sorted and non-overlapping.",
    functionName: "insert_interval",
    params: ["intervals", "new_interval"],
    constraints: ["0 <= len(intervals) <= 10^4", "intervals sorted by start, non-overlapping"],
    examples: [
      { input: "intervals = [[1,3],[6,9]], new = [2,5]", output: "[[1,5],[6,9]]" },
      { input: "intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], new = [4,8]", output: "[[1,2],[3,10],[12,16]]" }
    ],
    testCases: [
      { args: [[[1, 3], [6, 9]], [2, 5]], expected: [[1, 5], [6, 9]], label: "Example 1" },
      { args: [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], expected: [[1, 2], [3, 10], [12, 16]], label: "Example 2" },
      { args: [[], [5, 7]], expected: [[5, 7]], label: "Empty input" },
      { args: [[[1, 5]], [2, 3]], expected: [[1, 5]], label: "Contained" },
      { args: [[[1, 5]], [6, 7]], expected: [[1, 5], [6, 7]], label: "Append at end" }
    ],
    hints: ["Process in three phases: intervals ending before the new one, the overlap zone (merge), intervals starting after it.", "The new interval only merges with intervals where start <= new_end."],
    expectedComplexity: { time: "O(n)", space: "O(n)" },
    solution: `def insert_interval(intervals, new_interval):
    start, end = new_interval
    result = []
    i = 0
    while i < len(intervals) and intervals[i][1] < start:
        result.append(intervals[i])
        i += 1
    while i < len(intervals) and intervals[i][0] <= end:
        start = min(start, intervals[i][0])
        end = max(end, intervals[i][1])
        i += 1
    result.append([start, end])
    result.extend(intervals[i:])
    return result`,
    solutionExplanation:
      "Three passes in one walk: copy intervals fully left of the insertion, merge everything overlapping it (expanding the bounds), then copy the rest. Because the input is sorted and disjoint, this is a clean linear scan.",
    alternativeSolution: "Append newInterval and run merge_intervals — O(n log n), simpler but slower.",
    commonMistakes: ["Merging intervals that only touch at a point when the problem defines them as disjoint (check the definition)", "Forgetting intervals before/after the insertion zone"],
    relatedProblems: ["merge-intervals", "meeting-rooms-ii"],
    prerequisites: ["intervals"]
  },

  // ---------------- TREES ----------------
  {
    id: "p-max-depth",
    slug: "max-depth-of-binary-tree",
    title: "Maximum Depth of Binary Tree",
    difficulty: "easy",
    topic: "trees",
    patterns: ["dfs", "bfs"],
    companies: ["amazon", "microsoft", "meta", "apple"],
    description:
      "Given the root of a binary tree, return its maximum depth — the number of nodes along the longest path from the root down to the farthest leaf. (TreeNode is provided: TreeNode(val), with .left and .right. The runner converts [1,2,3,null,null,4] lists into trees.)",
    functionName: "max_depth",
    params: ["root"],
    constraints: ["0 <= number of nodes <= 10^4"],
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "3" },
      { input: "root = [1,null,2]", output: "2" }
    ],
    testCases: [
      { args: [{ tree: [3, 9, 20, null, null, 15, 7] }], expected: 3, label: "Example 1" },
      { args: [{ tree: [1, null, 2] }], expected: 2, label: "Example 2" },
      { args: [{ tree: [] }], expected: 0, label: "Empty" },
      { args: [{ tree: [1] }], expected: 1, label: "Single node" }
    ],
    hints: ["Depth(root) = 1 + max(depth(left), depth(right)).", "The empty tree has depth 0 — that's the base case."],
    expectedComplexity: { time: "O(n)", space: "O(height) recursion" },
    solution: `def max_depth(root):
    if not root:
        return 0
    return 1 + max(max_depth(root.left), max_depth(root.right))`,
    solutionExplanation:
      "The depth of a tree is one plus the depth of its deeper child, and an empty subtree contributes 0. This recursive definition is the whole algorithm.",
    alternativeSolution: "Iterative BFS counting levels — same complexity, no recursion limit concerns.",
    commonMistakes: ["Returning 1 for null (counts phantom nodes)", "Not taking the max of both children"],
    relatedProblems: ["invert-binary-tree", "binary-tree-level-order"],
    prerequisites: ["trees-intro", "recursion-intro"]
  },
  {
    id: "p-invert",
    slug: "invert-binary-tree",
    title: "Invert Binary Tree",
    difficulty: "easy",
    topic: "trees",
    patterns: ["dfs", "bfs"],
    companies: ["amazon", "microsoft", "google"],
    description:
      "Given the root of a binary tree, invert the tree (swap every left and right child) and return its root.",
    functionName: "invert_tree",
    params: ["root"],
    constraints: ["0 <= number of nodes <= 100"],
    examples: [
      { input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" },
      { input: "root = [2,1,3]", output: "[2,3,1]" }
    ],
    testCases: [
      { args: [{ tree: [4, 2, 7, 1, 3, 6, 9] }], expected: [4, 7, 2, 9, 6, 3, 1], label: "Example 1" },
      { args: [{ tree: [2, 1, 3] }], expected: [2, 3, 1], label: "Example 2" },
      { args: [{ tree: [] }], expected: [], label: "Empty" },
      { args: [{ tree: [1] }], expected: [1], label: "Single" }
    ],
    hints: ["Swap the children, then recurse into both.", "The recursive call returns the (inverted) subtree — assign the results to the swapped slots."],
    expectedComplexity: { time: "O(n)", space: "O(height)" },
    solution: `def invert_tree(root):
    if not root:
        return None
    root.left, root.right = root.right, root.left
    invert_tree(root.left)
    invert_tree(root.right)
    return root`,
    solutionExplanation:
      "Swap a node's children, then invert both subtrees recursively. The returned root is the same node — its entire subtree is now mirrored.",
    alternativeSolution: "Iterative with a stack or queue — swap on dequeue.",
    commonMistakes: ["Swapping values instead of node references", "Forgetting the recursion on both children"],
    relatedProblems: ["max-depth-of-binary-tree", "symmetric-tree"],
    prerequisites: ["trees-intro"]
  },
  {
    id: "p-level-order",
    slug: "binary-tree-level-order",
    title: "Binary Tree Level Order Traversal",
    difficulty: "medium",
    topic: "trees",
    patterns: ["bfs", "queue"],
    companies: ["amazon", "meta", "microsoft", "apple"],
    description:
      "Given the root of a binary tree, return the level order traversal of its nodes' values — each level as its own list.",
    functionName: "level_order",
    params: ["root"],
    constraints: ["0 <= number of nodes <= 2000"],
    examples: [
      { input: "root = [3,9,20,null,null,15,7]", output: "[[3],[9,20],[15,7]]" },
      { input: "root = [1]", output: "[[1]]" },
      { input: "root = []", output: "[]" }
    ],
    testCases: [
      { args: [{ tree: [3, 9, 20, null, null, 15, 7] }], expected: [[3], [9, 20], [15, 7]], label: "Example 1" },
      { args: [{ tree: [1] }], expected: [[1]], label: "Example 2" },
      { args: [{ tree: [] }], expected: [], label: "Example 3" },
      { args: [{ tree: [1, 2, 3, 4, null, null, 5] }], expected: [[1], [2, 3], [4, 5]], label: "Uneven" }
    ],
    hints: ["A queue processes nodes level by level.", "Process the queue in batches: the size of the queue at the start of each batch is exactly the level's width."],
    expectedComplexity: { time: "O(n)", space: "O(n) worst case (widest level)" },
    solution: `from collections import deque

def level_order(root):
    if not root:
        return []
    result = []
    q = deque([root])
    while q:
        level = []
        for _ in range(len(q)):
            node = q.popleft()
            level.append(node.val)
            if node.left:
                q.append(node.left)
            if node.right:
                q.append(node.right)
        result.append(level)
    return result`,
    solutionExplanation:
      "Snapshot len(q) at the start of each iteration — that's the number of nodes in the current level. Process exactly that many, enqueueing their children for the next batch.",
    alternativeSolution: "DFS with a depth parameter appending into result[depth].",
    commonMistakes: ["Not batching — mixing levels into one flat list", "Enqueueing None children"],
    relatedProblems: ["max-depth-of-binary-tree", "number-of-islands"],
    prerequisites: ["bfs", "trees-intro"]
  },
  {
    id: "p-valid-bst",
    slug: "validate-binary-search-tree",
    title: "Validate Binary Search Tree",
    difficulty: "medium",
    topic: "trees",
    patterns: ["dfs"],
    companies: ["amazon", "meta", "microsoft", "google"],
    description:
      "Given the root of a binary tree, determine if it is a valid BST: every node's value is strictly greater than all values in its left subtree and strictly less than all in its right subtree.",
    functionName: "is_valid_bst",
    params: ["root"],
    constraints: ["1 <= number of nodes <= 10^4", "-2^31 <= Node.val <= 2^31 - 1"],
    examples: [
      { input: "root = [2,1,3]", output: "True" },
      { input: "root = [5,1,4,null,null,3,6]", output: "False" }
    ],
    testCases: [
      { args: [{ tree: [2, 1, 3] }], expected: true, label: "Example 1" },
      { args: [{ tree: [5, 1, 4, null, null, 3, 6] }], expected: false, label: "Example 2" },
      { args: [{ tree: [5, 4, 6, null, null, 3, 7] }], expected: false, label: "Subtle violation" },
      { args: [{ tree: [2, 2, 2] }], expected: false, label: "Equal values" },
      { args: [{ tree: [] }], expected: true, label: "Empty" }
    ],
    hints: ["Checking each node against just its parent is NOT enough — grandchildren can violate.", "Pass down the allowed (low, high) range as you recurse.", "Alternative: an in-order traversal of a BST must be strictly increasing."],
    expectedComplexity: { time: "O(n)", space: "O(height)" },
    solution: `def is_valid_bst(root):
    def check(node, low, high):
        if not node:
            return True
        if not (low < node.val < high):
            return False
        return check(node.left, low, node.val) and check(node.right, node.val, high)
    return check(root, float("-inf"), float("inf"))`,
    solutionExplanation:
      "Each subtree must fit within the bounds inherited from its ancestors. The left child gets (low, node.val), the right child (node.val, high). The parent-only check misses cases like 3 sitting under a right child of a subtree rooted at 5.",
    alternativeSolution: "In-order traversal collecting values; a valid BST yields a strictly increasing sequence.",
    commonMistakes: ["Checking only immediate children", "Using <= instead of < (BST requires strict inequality)", "Floating bounds with large int values"],
    relatedProblems: ["max-depth-of-binary-tree", "invert-binary-tree"],
    prerequisites: ["bst-intro", "dfs"]
  },

  // ---------------- HEAP ----------------
  {
    id: "p-kth-largest",
    slug: "kth-largest-element",
    title: "Kth Largest Element in an Array",
    difficulty: "medium",
    topic: "heap",
    patterns: ["heap", "divide-and-conquer"],
    companies: ["amazon", "google", "meta", "microsoft", "apple"],
    description:
      "Given an integer array nums and an integer k, return the k-th largest element in the array. Note it is the k-th largest in sorted order, not the k-th distinct element.",
    functionName: "find_kth_largest",
    params: ["nums", "k"],
    constraints: ["1 <= k <= len(nums) <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      { input: "nums = [3,2,1,5,6,4], k = 2", output: "5" },
      { input: "nums = [3,2,3,1,2,4,5,5,6], k = 4", output: "4" }
    ],
    testCases: [
      { args: [[3, 2, 1, 5, 6, 4], 2], expected: 5, label: "Example 1" },
      { args: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4, label: "Example 2" },
      { args: [[1], 1], expected: 1, label: "Single" },
      { args: [[2, 1], 1], expected: 2, label: "k = 1 is the max" },
      { args: [[2, 1], 2], expected: 1, label: "k = n is the min" }
    ],
    hints: ["A min-heap of size k keeps the k largest seen so far; its top is the k-th largest.", "Each push/pop is O(log k), so total is O(n log k).", "Quickselect gives O(n) average — a good follow-up discussion."],
    expectedComplexity: { time: "O(n log k)", space: "O(k)" },
    solution: `import heapq

def find_kth_largest(nums, k):
    heap = []
    for x in nums:
        heapq.heappush(heap, x)
        if len(heap) > k:
            heapq.heappop(heap)
    return heap[0]`,
    solutionExplanation:
      "Maintain a min-heap capped at size k. Every element smaller than the current top is eventually evicted; the top of the heap is always the k-th largest among everything seen.",
    alternativeSolution: "sorted(nums, reverse=True)[k - 1] — O(n log n), and quickselect for O(n) average.",
    commonMistakes: ["Using a max-heap (need to negate in Python)", "Popping before pushing when size exceeds k (same result, but order matters if k grows)", "Returning sorted order position incorrectly (k-th largest, not k-th smallest)"],
    relatedProblems: ["top-k-frequent-elements", "k-closest-points-to-origin"],
    prerequisites: ["heap-intro", "top-k-pattern"]
  },
  {
    id: "p-top-k-freq",
    slug: "top-k-frequent-elements",
    compare: "anyOrder",
    title: "Top K Frequent Elements",
    difficulty: "medium",
    topic: "heap",
    patterns: ["heap", "hash-map"],
    companies: ["amazon", "meta", "google", "microsoft", "apple"],
    description:
      "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.",
    functionName: "top_k_frequent",
    params: ["nums", "k"],
    constraints: ["1 <= len(nums) <= 10^5", "1 <= k <= number of unique elements"],
    examples: [
      { input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" },
      { input: "nums = [1], k = 1", output: "[1]" }
    ],
    testCases: [
      { args: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2], label: "Example 1" },
      { args: [[1], 1], expected: [1], label: "Example 2" },
      { args: [[1, 2], 2], expected: [1, 2], label: "All unique" },
      { args: [[4, 4, 4, 5, 5, 5, 6], 2], expected: [4, 5], label: "Tie broken by order" }
    ],
    hints: ["Count frequencies with Counter — O(n).", "Then find the top k: a heap of size k keyed by count, or heapq.nlargest."],
    expectedComplexity: { time: "O(n log k)", space: "O(n)" },
    solution: `from collections import Counter
import heapq

def top_k_frequent(nums, k):
    counts = Counter(nums)
    heap = []
    for value, count in counts.items():
        heapq.heappush(heap, (count, value))
        if len(heap) > k:
            heapq.heappop(heap)
    return [value for _, value in heap]`,
    solutionExplanation:
      "Count every element in one pass. Then keep a size-k min-heap keyed by frequency — the least frequent candidates are evicted, leaving the k most frequent.",
    alternativeSolution: "heapq.nlargest(k, counts, key=counts.get) — the built-in shortcut.",
    commonMistakes: ["Forgetting counts can tie (heap tuples compare values too — fine here)", "Using a max-heap with negation unnecessarily"],
    relatedProblems: ["kth-largest-element", "group-anagrams"],
    prerequisites: ["heap-intro", "hash-map"]
  },
  {
    id: "p-k-closest",
    slug: "k-closest-points-to-origin",
    compare: "anyOrder",
    title: "K Closest Points to Origin",
    difficulty: "medium",
    topic: "heap",
    patterns: ["heap", "divide-and-conquer"],
    companies: ["amazon", "google", "meta"],
    description:
      "Given an array of points where points[i] = [x, y] and an integer k, return the k closest points to the origin (0, 0). The distance is Euclidean — you may return the answer in any order.",
    functionName: "k_closest",
    params: ["points", "k"],
    constraints: ["1 <= k <= len(points) <= 10^4"],
    examples: [
      { input: "points = [[1,3],[-2,2]], k = 1", output: "[[-2,2]]" },
      { input: "points = [[3,3],[5,-1],[-2,4]], k = 2", output: "[[3,3],[-2,4]]" }
    ],
    testCases: [
      { args: [[[1, 3], [-2, 2]], 1], expected: [[-2, 2]], label: "Example 1" },
      { args: [[[3, 3], [5, -1], [-2, 4]], 2], expected: [[3, 3], [-2, 4]], label: "Example 2" },
      { args: [[[0, 0]], 1], expected: [[0, 0]], label: "Origin" },
      { args: [[[1, 1], [1, 1]], 2], expected: [[1, 1], [1, 1]], label: "Duplicates" }
    ],
    hints: ["Distance² = x² + y² — comparing squares avoids sqrt.", "A max-heap of size k (by distance) keeps the closest k; evict the farthest when full."],
    expectedComplexity: { time: "O(n log k)", space: "O(k)" },
    solution: `import heapq

def k_closest(points, k):
    heap = []
    for x, y in points:
        dist = x * x + y * y
        heapq.heappush(heap, (-dist, x, y))
        if len(heap) > k:
            heapq.heappop(heap)
    return [[x, y] for _, x, y in heap]`,
    solutionExplanation:
      "Python's heapq is a min-heap, so we negate the distance to simulate a max-heap: the farthest of the current k sits on top and gets evicted when a closer point arrives.",
    alternativeSolution: "Sort by distance and slice — O(n log n); quickselect for O(n) average.",
    commonMistakes: ["Computing sqrt unnecessarily (slow and lossy)", "Not negating for max-heap behavior", "Heap evicting the closest instead of the farthest"],
    relatedProblems: ["kth-largest-element", "top-k-frequent-elements"],
    prerequisites: ["heap-intro"]
  },
  {
    id: "p-last-stone",
    slug: "last-stone-weight",
    title: "Last Stone Weight",
    difficulty: "easy",
    topic: "heap",
    patterns: ["heap"],
    companies: ["amazon", "google"],
    description:
      "You are given an array of integers stones where stones[i] is the weight of the i-th stone. Repeatedly smash the two heaviest stones: if equal, both are destroyed; otherwise the heavier becomes heavier - lighter. Return the weight of the last remaining stone, or 0 if none remain.",
    functionName: "last_stone_weight",
    params: ["stones"],
    constraints: ["1 <= len(stones) <= 30", "1 <= stones[i] <= 1000"],
    examples: [
      { input: "stones = [2,7,4,1,8,1]", output: "1" },
      { input: "stones = [1]", output: "1" }
    ],
    testCases: [
      { args: [[2, 7, 4, 1, 8, 1]], expected: 1, label: "Example 1" },
      { args: [[1]], expected: 1, label: "Example 2" },
      { args: [[2, 2]], expected: 0, label: "Equal pair" },
      { args: [[1, 2, 3]], expected: 0, label: "3 vs 2 → 1 vs 1 → 0" }
    ],
    hints: ["You always need the two largest — that's a max-heap.", "Negate values to fake a max-heap in Python."],
    expectedComplexity: { time: "O(n log n)", space: "O(n)" },
    solution: `import heapq

def last_stone_weight(stones):
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        a = -heapq.heappop(heap)
        b = -heapq.heappop(heap)
        if a != b:
            heapq.heappush(heap, -(a - b))
    return -heap[0] if heap else 0`,
    solutionExplanation:
      "Negated values make heapq behave as a max-heap. Pop the two heaviest, smash them, and push back the remainder — or nothing if they were equal.",
    alternativeSolution: "Repeated sorted() — O(n² log n), fine for n ≤ 30 but not the point.",
    commonMistakes: ["Forgetting the negation when pushing (or double-negating on pop)", "Leaving a 0 in the heap instead of not pushing"],
    relatedProblems: ["kth-largest-element", "top-k-frequent-elements"],
    prerequisites: ["heap-intro"]
  },

  // ---------------- GRAPHS ----------------
  {
    id: "p-islands",
    slug: "number-of-islands",
    title: "Number of Islands",
    difficulty: "medium",
    topic: "graphs",
    patterns: ["bfs", "dfs", "union-find"],
    companies: ["amazon", "google", "meta", "microsoft", "apple"],
    description:
      "Given an m × n 2D binary grid of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally or vertically.",
    functionName: "num_islands",
    params: ["grid"],
    constraints: ["m == len(grid)", "n == len(grid[0])", "1 <= m, n <= 300"],
    examples: [
      { input: "grid = [[\"1\",\"1\",\"1\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"1\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"0\",\"0\"]]", output: "1" },
      { input: "grid = [[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"1\",\"1\",\"0\",\"0\",\"0\"],[\"0\",\"0\",\"1\",\"0\",\"0\"],[\"0\",\"0\",\"0\",\"1\",\"1\"]]", output: "3" }
    ],
    testCases: [
      {
        args: [[["1", "1", "1", "1", "0"], ["1", "1", "0", "1", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "0", "0", "0"]]],
        expected: 1,
        label: "Example 1"
      },
      {
        args: [[["1", "1", "0", "0", "0"], ["1", "1", "0", "0", "0"], ["0", "0", "1", "0", "0"], ["0", "0", "0", "1", "1"]]],
        expected: 3,
        label: "Example 2"
      },
      { args: [[["1"]]], expected: 1, label: "Single cell" },
      { args: [[["0"]]], expected: 0, label: "All water" }
    ],
    hints: [
      "When you find an unvisited '1', that's a new island — flood-fill (DFS/BFS) all the land reachable from it.",
      "Mark visited by flipping '1' → '0' (sink the island) — no extra visited set needed.",
      "4-directional neighbors only: up, down, left, right."
    ],
    expectedComplexity: { time: "O(m·n)", space: "O(m·n) worst case for the recursion/queue" },
    solution: `def num_islands(grid):
    if not grid:
        return 0
    rows, cols = len(grid), len(grid[0])
    count = 0

    def sink(r, c):
        if not (0 <= r < rows and 0 <= c < cols) or grid[r][c] != "1":
            return
        grid[r][c] = "0"
        sink(r + 1, c)
        sink(r - 1, c)
        sink(r, c + 1)
        sink(r, c - 1)

    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == "1":
                count += 1
                sink(r, c)
    return count`,
    solutionExplanation:
      "Every unvisited '1' starts an island. Sinking it — recursively flooding all connected land into water — guarantees each cell is processed once, so the total is O(m·n).",
    alternativeSolution: "BFS with a queue per island, or Union-Find over land cells.",
    commonMistakes: [
      "Missing bounds checks → IndexError",
      "Not marking visited → infinite recursion",
      "Counting diagonal connections (the problem says horizontal/vertical only)"
    ],
    relatedProblems: ["flood-fill", "rotting-oranges", "number-of-provinces"],
    prerequisites: ["bfs", "dfs", "graphs-intro"]
  },
  {
    id: "p-flood-fill",
    slug: "flood-fill",
    title: "Flood Fill",
    difficulty: "easy",
    topic: "graphs",
    patterns: ["bfs", "dfs"],
    companies: ["amazon", "google", "meta"],
    description:
      "An image is represented by an m × n grid of integers. Starting from pixel (sr, sc), change its color to `color`, and repeat for any 4-directionally connected pixel with the same original color. Return the modified image.",
    functionName: "flood_fill",
    params: ["image", "sr", "sc", "color"],
    constraints: ["m == len(image)", "n == len(image[0])", "1 <= m, n <= 50"],
    examples: [
      { input: "image = [[1,1,1],[1,1,0],[1,0,1]], sr = 1, sc = 1, color = 2", output: "[[2,2,2],[2,2,0],[2,0,1]]" },
      { input: "image = [[0,0,0],[0,0,0]], sr = 0, sc = 0, color = 0", output: "[[0,0,0],[0,0,0]]" }
    ],
    testCases: [
      { args: [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2], expected: [[2, 2, 2], [2, 2, 0], [2, 0, 1]], label: "Example 1" },
      { args: [[[0, 0, 0], [0, 0, 0]], 0, 0, 0], expected: [[0, 0, 0], [0, 0, 0]], label: "Example 2 — same color" },
      { args: [[[1, 1], [1, 1]], 0, 0, 3], expected: [[3, 3], [3, 3]], label: "Whole image" },
      { args: [[[1, 2, 1], [2, 1, 2]], 1, 1, 5], expected: [[1, 2, 1], [2, 5, 2]], label: "Single pixel" }
    ],
    hints: [
      "Save the original color of the start pixel — that's the match condition.",
      "If the start pixel already has the target color, return the image unchanged (no infinite loop).",
      "DFS or BFS, same idea as number-of-islands."
    ],
    expectedComplexity: { time: "O(m·n)", space: "O(m·n)" },
    solution: `def flood_fill(image, sr, sc, color):
    rows, cols = len(image), len(image[0])
    original = image[sr][sc]
    if original == color:
        return image

    def fill(r, c):
        if not (0 <= r < rows and 0 <= c < cols):
            return
        if image[r][c] != original:
            return
        image[r][c] = color
        fill(r + 1, c)
        fill(r - 1, c)
        fill(r, c + 1)
        fill(r, c - 1)

    fill(sr, sc)
    return image`,
    solutionExplanation:
      "Capture the original color, then flood-fill only cells still holding it. The early return when the start already has the target color prevents infinite recursion.",
    alternativeSolution: "Iterative BFS with a queue — avoids recursion depth issues on big images.",
    commonMistakes: ["Comparing against image[sr][sc] after mutation (it's already changed)", "Missing the original == color guard", "No visited tracking for large regions (recursion depth)"],
    relatedProblems: ["number-of-islands", "rotting-oranges"],
    prerequisites: ["dfs", "bfs"]
  },
  {
    id: "p-course-schedule",
    slug: "course-schedule",
    title: "Course Schedule",
    difficulty: "medium",
    topic: "graphs",
    patterns: ["topological-sort", "bfs", "dfs"],
    companies: ["amazon", "meta", "google", "microsoft"],
    description:
      "There are numCourses courses labeled 0 to numCourses - 1. You are given prerequisites where prerequisites[i] = [a, b] means you must take course b before course a. Return True if you can finish all courses (i.e., the graph has no cycle).",
    functionName: "can_finish",
    params: ["num_courses", "prerequisites"],
    constraints: ["1 <= numCourses <= 2000", "0 <= len(prerequisites) <= 5000"],
    examples: [
      { input: "numCourses = 2, prerequisites = [[1,0]]", output: "True" },
      { input: "numCourses = 2, prerequisites = [[1,0],[0,1]]", output: "False" }
    ],
    testCases: [
      { args: [2, [[1, 0]]], expected: true, label: "Example 1" },
      { args: [2, [[1, 0], [0, 1]]], expected: false, label: "Example 2 — cycle" },
      { args: [3, [[1, 0], [2, 1]]], expected: true, label: "Chain" },
      { args: [3, [[0, 1], [1, 2], [2, 0]]], expected: false, label: "3-cycle" },
      { args: [1, []], expected: true, label: "No prerequisites" }
    ],
    hints: ["Finishable iff the prerequisite graph is a DAG — no directed cycles.", "Kahn's algorithm: repeatedly remove zero-indegree nodes; leftover nodes = cycle."],
    expectedComplexity: { time: "O(V + E)", space: "O(V + E)" },
    solution: `from collections import deque

def can_finish(num_courses, prerequisites):
    indegree = [0] * num_courses
    adj = [[] for _ in range(num_courses)]
    for a, b in prerequisites:
        adj[b].append(a)
        indegree[a] += 1
    q = deque([i for i, d in enumerate(indegree) if d == 0])
    taken = 0
    while q:
        course = q.popleft()
        taken += 1
        for nxt in adj[course]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                q.append(nxt)
    return taken == num_courses`,
    solutionExplanation:
      "Build the adjacency list and indegrees, then peel off zero-indegree courses in queue order. If every course gets peeled, the graph is acyclic and all courses can be taken; otherwise a cycle blocks the rest.",
    alternativeSolution: "DFS with three states (unvisited / visiting / done) — a back edge to 'visiting' means a cycle.",
    commonMistakes: ["Wrong edge direction (b → a, not a → b)", "Forgetting duplicate prerequisites inflate indegree", "Not comparing taken count at the end"],
    relatedProblems: ["course-schedule-ii", "number-of-islands"],
    prerequisites: ["topological-sort", "graphs-intro"]
  },
  {
    id: "p-rotten",
    slug: "rotting-oranges",
    title: "Rotting Oranges",
    difficulty: "medium",
    topic: "graphs",
    patterns: ["bfs", "queue"],
    companies: ["amazon", "meta", "google", "apple"],
    description:
      "You are given an m × n grid where each cell is 0 (empty), 1 (fresh orange), or 2 (rotten orange). Every minute, any fresh orange adjacent (4-directionally) to a rotten one becomes rotten. Return the minimum number of minutes until no cell has a fresh orange, or -1 if impossible.",
    functionName: "oranges_rotting",
    params: ["grid"],
    constraints: ["m == len(grid)", "n == len(grid[0])", "1 <= m, n <= 10"],
    examples: [
      { input: "grid = [[2,1,1],[1,1,0],[0,1,1]]", output: "4" },
      { input: "grid = [[2,1,1],[0,1,1],[1,0,1]]", output: "-1" },
      { input: "grid = [[0,2]]", output: "0" }
    ],
    testCases: [
      { args: [[[2, 1, 1], [1, 1, 0], [0, 1, 1]]], expected: 4, label: "Example 1" },
      { args: [[[2, 1, 1], [0, 1, 1], [1, 0, 1]]], expected: -1, label: "Example 2 — unreachable" },
      { args: [[[0, 2]]], expected: 0, label: "Example 3 — no fresh" },
      { args: [[[1]]], expected: -1, label: "Only fresh" },
      { args: [[[2, 2, 2], [1, 1, 2]]], expected: 1, label: "One minute" }
    ],
    hints: [
      "Multi-source BFS: seed the queue with ALL rotten oranges at minute 0.",
      "The answer is the deepest BFS level reached while fresh oranges remain.",
      "Track the fresh count; if it never hits zero, return -1."
    ],
    expectedComplexity: { time: "O(m·n)", space: "O(m·n)" },
    solution: `from collections import deque

def oranges_rotting(grid):
    rows, cols = len(grid), len(grid[0])
    q = deque()
    fresh = 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] == 2:
                q.append((r, c, 0))
            elif grid[r][c] == 1:
                fresh += 1
    minutes = 0
    while q and fresh:
        r, c, t = q.popleft()
        for dr, dc in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
            nr, nc = r + dr, c + dc
            if 0 <= nr < rows and 0 <= nc < cols and grid[nr][nc] == 1:
                grid[nr][nc] = 2
                fresh -= 1
                minutes = t + 1
                q.append((nr, nc, t + 1))
    return minutes if fresh == 0 else -1`,
    solutionExplanation:
      "All initial rotten oranges start at time 0. BFS spreads rot one minute at a time; the last recorded minute is the answer — unless fresh oranges remain, meaning some region was never reached.",
    alternativeSolution: "Level-by-level BFS (batch per minute) instead of carrying timestamps.",
    commonMistakes: ["Only seeding one source (multi-source is required)", "Not decrementing fresh count → wrong -1 detection", "Modifying grid values while iterating without a plan"],
    relatedProblems: ["number-of-islands", "flood-fill", "binary-tree-level-order"],
    prerequisites: ["bfs", "queue"]
  },

  // ---------------- GREEDY ----------------
  {
    id: "p-jump-game",
    slug: "jump-game",
    title: "Jump Game",
    difficulty: "medium",
    topic: "greedy",
    patterns: ["greedy", "dynamic-programming"],
    companies: ["amazon", "meta", "google", "microsoft"],
    description:
      "You are given an integer array nums. You start at index 0, and at each index i you can jump forward by at most nums[i]. Return True if you can reach the last index.",
    functionName: "can_jump",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 10^4", "0 <= nums[i] <= 10^5"],
    examples: [
      { input: "nums = [2,3,1,1,4]", output: "True" },
      { input: "nums = [3,2,1,0,4]", output: "False" }
    ],
    testCases: [
      { args: [[2, 3, 1, 1, 4]], expected: true, label: "Example 1" },
      { args: [[3, 2, 1, 0, 4]], expected: false, label: "Example 2 — stuck at 0" },
      { args: [[0]], expected: true, label: "Single — already there" },
      { args: [[1, 1, 1]], expected: true, label: "Step by step" },
      { args: [[2, 0, 0]], expected: true, label: "Jump over the zeros" }
    ],
    hints: [
      "Track the farthest index reachable so far — that's the greedy state.",
      "Walking left to right, if the current index is beyond the farthest reach, you're stuck.",
      "Update farthest = max(farthest, i + nums[i])."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def can_jump(nums):
    farthest = 0
    for i, reach in enumerate(nums):
        if i > farthest:
            return False
        farthest = max(farthest, i + reach)
    return farthest >= len(nums) - 1`,
    solutionExplanation:
      "The greedy invariant: farthest is the best position reachable after considering everything up to index i. If we ever stand beyond farthest, we're stuck. Otherwise we can always reach the end when farthest covers the last index.",
    alternativeSolution: "DP from the right (can index i reach the end?) — O(n²) naive, O(n) with the greedy insight.",
    commonMistakes: ["Not updating farthest with the max (using the current jump only)", "Treating 0 as always a failure (it's fine if already past it)"],
    relatedProblems: ["gas-station", "best-time-to-buy-and-sell-stock"],
    prerequisites: ["greedy-intro"]
  },
  {
    id: "p-gas-station",
    slug: "gas-station",
    title: "Gas Station",
    difficulty: "medium",
    topic: "greedy",
    patterns: ["greedy"],
    companies: ["amazon", "meta", "google", "apple"],
    description:
      "There are n gas stations on a circular route, where the amount of gas at station i is gas[i] and the cost to travel from i to i+1 is cost[i]. Return the starting station index such that you can travel around the circuit once in the clockwise direction, or -1 if impossible. The solution is guaranteed to be unique if it exists.",
    functionName: "can_complete_circuit",
    params: ["gas", "cost"],
    constraints: ["n == len(gas) == len(cost)", "1 <= n <= 10^5"],
    examples: [
      { input: "gas = [1,2,3,4,5], cost = [3,4,5,1,2]", output: "3" },
      { input: "gas = [2,3,4], cost = [3,4,3]", output: "-1" }
    ],
    testCases: [
      { args: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], expected: 3, label: "Example 1" },
      { args: [[2, 3, 4], [3, 4, 3]], expected: -1, label: "Example 2 — insufficient total" },
      { args: [[5], [4]], expected: 0, label: "Single station" },
      { args: [[3, 1, 1], [1, 2, 2]], expected: 0, label: "Start at 0" }
    ],
    hints: [
      "If total gas < total cost, no start exists — early exit.",
      "Key fact: if you can't reach station j from start i, no station between i and j works as a start either.",
      "Reset the candidate start whenever the running tank goes negative."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def can_complete_circuit(gas, cost):
    if sum(gas) < sum(cost):
        return -1
    tank = 0
    start = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            start = i + 1
            tank = 0
    return start`,
    solutionExplanation:
      "A valid circuit exists iff total gas covers total cost. Then, whenever the running tank drops below zero at station i, every station up to i is eliminated as a start — the deficit must be picked up later, so the candidate start jumps to i+1.",
    alternativeSolution: "O(n²) simulation of every start — correct but too slow for 10⁵.",
    commonMistakes: ["Forgetting the total-sum feasibility check", "Resetting tank to the station's gas instead of 0"],
    relatedProblems: ["jump-game", "task-scheduler"],
    prerequisites: ["greedy-intro"]
  },
  {
    id: "p-task-scheduler",
    slug: "task-scheduler",
    title: "Task Scheduler",
    difficulty: "medium",
    topic: "greedy",
    patterns: ["greedy", "heap"],
    companies: ["amazon", "meta", "microsoft", "google"],
    description:
      "Given a characters array tasks representing CPU tasks (same letter = same task type) and an integer n (cooling period: between two same tasks, at least n units of time must pass, each unit does one task or is idle), return the minimum number of units of time needed to finish all tasks.",
    functionName: "least_interval",
    params: ["tasks", "n"],
    constraints: ["1 <= len(tasks) <= 10^4", "0 <= n <= 100"],
    examples: [
      { input: "tasks = ['A','A','A','B','B','B'], n = 2", output: "8" },
      { input: "tasks = ['A','A','A','B','B','B'], n = 0", output: "6" },
      { input: "tasks = ['A','A','A','A','A','A','B','C','D','E','F','G'], n = 2", output: "16" }
    ],
    testCases: [
      { args: [["A", "A", "A", "B", "B", "B"], 2], expected: 8, label: "Example 1" },
      { args: [["A", "A", "A", "B", "B", "B"], 0], expected: 6, label: "Example 2" },
      { args: [["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2], expected: 16, label: "Example 3" },
      { args: [["A"], 5], expected: 1, label: "Single task" }
    ],
    hints: [
      "Only the most frequent task dictates the skeleton: (max_count - 1) full cycles of n+1 slots.",
      "The other tasks fill the gaps; if they overflow, the answer is just len(tasks).",
      "Formula: max(len(tasks), (max_count - 1) * (n + 1) + number_of_tasks_with_max_count)."
    ],
    expectedComplexity: { time: "O(n) — tasks length", space: "O(1) — at most 26 letters" },
    solution: `from collections import Counter

def least_interval(tasks, n):
    counts = Counter(tasks)
    max_count = max(counts.values())
    num_max = sum(1 for c in counts.values() if c == max_count)
    idle_based = (max_count - 1) * (n + 1) + num_max
    return max(len(tasks), idle_based)`,
    solutionExplanation:
      "Arrange the most frequent task with (max_count - 1) gaps of width n. Filling those gaps with other tasks — the ones tied for max fill the last slot — yields a schedule; if there are more tasks than slots, no idle is needed and the answer is len(tasks).",
    alternativeSolution: "Simulate with a max-heap + cooldown queue — more general, same answer.",
    commonMistakes: ["Forgetting tasks tied for the max count fill the final column", "Taking max(len(tasks), ...) after computing a too-small idle-based value"],
    relatedProblems: ["gas-station", "meeting-rooms-ii"],
    prerequisites: ["greedy-intro", "heap-intro"]
  },

  // ---------------- DYNAMIC PROGRAMMING ----------------
  {
    id: "p-climb-stairs",
    slug: "climbing-stairs",
    title: "Climbing Stairs",
    difficulty: "easy",
    topic: "dp",
    patterns: ["dynamic-programming"],
    companies: ["amazon", "microsoft", "google", "apple"],
    description:
      "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. Return the number of distinct ways to reach the top.",
    functionName: "climb_stairs",
    params: ["n"],
    constraints: ["1 <= n <= 45"],
    examples: [
      { input: "n = 2", output: "2" },
      { input: "n = 3", output: "3" }
    ],
    testCases: [
      { args: [2], expected: 2, label: "Example 1" },
      { args: [3], expected: 3, label: "Example 2" },
      { args: [1], expected: 1, label: "Single step" },
      { args: [4], expected: 5, label: "Four steps" },
      { args: [10], expected: 89, label: "Ten steps" }
    ],
    hints: ["Ways to reach step i = ways to reach i-1 (one more 1-step) + ways to reach i-2 (one more 2-step).", "That's exactly the Fibonacci recurrence — F(n) = F(n-1) + F(n-2)."],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def climb_stairs(n):
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
    solutionExplanation:
      "The number of ways to reach step i only depends on the two previous steps, so we slide two variables forward. Base cases: 1 way to step 1, 2 ways to step 2.",
    alternativeSolution: "Memoized recursion or a full DP array — same recurrence, more code/space.",
    commonMistakes: ["Base cases wrong (climb_stairs(0) is 1, not 0, if using a full DP array)", "Recursion without memoization — O(2ⁿ)"],
    relatedProblems: ["fibonacci-number", "house-robber", "min-cost-climbing-stairs"],
    prerequisites: ["dp-intro"]
  },
  {
    id: "p-house-robber",
    slug: "house-robber",
    title: "House Robber",
    difficulty: "medium",
    topic: "dp",
    patterns: ["dynamic-programming"],
    companies: ["amazon", "meta", "microsoft", "google"],
    description:
      "You are a robber planning to rob houses along a street. Each house has nums[i] money, but adjacent houses have security systems that alert if robbed on consecutive nights. Return the maximum amount you can rob without alerting the police.",
    functionName: "rob",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 100", "0 <= nums[i] <= 400"],
    examples: [
      { input: "nums = [1,2,3,1]", output: "4" },
      { input: "nums = [2,7,9,3,1]", output: "12" }
    ],
    testCases: [
      { args: [[1, 2, 3, 1]], expected: 4, label: "Example 1" },
      { args: [[2, 7, 9, 3, 1]], expected: 12, label: "Example 2" },
      { args: [[1]], expected: 1, label: "Single" },
      { args: [[2, 1, 1, 2]], expected: 4, label: "Skip two" },
      { args: [[5, 3, 4, 11, 2]], expected: 16, label: "Mixed" }
    ],
    hints: [
      "At each house, the choice is rob it (add nums[i] + best two houses back) or skip it (best so far).",
      "State: best[i] = max(best[i-1], best[i-2] + nums[i]).",
      "Only the last two values matter — optimize space to O(1)."
    ],
    expectedComplexity: { time: "O(n)", space: "O(1)" },
    solution: `def rob(nums):
    prev2, prev1 = 0, 0
    for x in nums:
        prev2, prev1 = prev1, max(prev1, prev2 + x)
    return prev1`,
    solutionExplanation:
      "Walking the houses, keep the best total two houses back and one house back. Robbing the current house adds x to the two-back total; skipping keeps the one-back total — take the max.",
    alternativeSolution: "Full DP array for clarity: dp[i] = max(dp[i-1], dp[i-2] + nums[i]).",
    commonMistakes: ["Consecutive rob logic — allowing adjacent houses", "Forgetting that skipping can be optimal (max is essential)"],
    relatedProblems: ["climbing-stairs", "min-cost-climbing-stairs"],
    prerequisites: ["dp-intro", "dp-1d"]
  },
  {
    id: "p-coin-change",
    slug: "coin-change",
    title: "Coin Change",
    difficulty: "medium",
    topic: "dp",
    patterns: ["dynamic-programming"],
    companies: ["amazon", "meta", "google", "microsoft", "apple"],
    description:
      "You are given an integer array coins representing coin denominations and an integer amount. Return the fewest number of coins needed to make up that amount, or -1 if impossible. You may use each coin an unlimited number of times.",
    functionName: "coin_change",
    params: ["coins", "amount"],
    constraints: ["1 <= len(coins) <= 12", "1 <= coins[i] <= 2^31 - 1", "0 <= amount <= 10^4"],
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3" },
      { input: "coins = [2], amount = 3", output: "-1" },
      { input: "coins = [1], amount = 0", output: "0" }
    ],
    testCases: [
      { args: [[1, 2, 5], 11], expected: 3, label: "Example 1 — 5+5+1" },
      { args: [[2], 3], expected: -1, label: "Example 2" },
      { args: [[1], 0], expected: 0, label: "Example 3" },
      { args: [[1, 2, 5], 100], expected: 20, label: "Larger amount" },
      { args: [[2, 5, 10, 1], 27], expected: 4, label: "Mixed" }
    ],
    hints: [
      "State: dp[a] = fewest coins to make amount a.",
      "Transition: dp[a] = min(dp[a - coin] + 1) over all coins ≤ a.",
      "Fill bottom-up from 0 to amount. Watch the greedy trap: [1,3,4] with amount 6 — greedy picks 4+1+1 (3 coins), but 3+3 is 2."
    ],
    expectedComplexity: { time: "O(amount × coins)", space: "O(amount)" },
    solution: `def coin_change(coins, amount):
    INF = amount + 1
    dp = [INF] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)
    return dp[amount] if dp[amount] != INF else -1`,
    solutionExplanation:
      "Bottom-up: the fewest coins for amount a is one coin plus the best way to make a - coin. Unreachable amounts keep INF and map to -1 at the end.",
    alternativeSolution: "Memoized recursion with @lru_cache — same recurrence, top-down style.",
    commonMistakes: [
      "Greedy (largest-first) — fails on systems like [1,3,4]",
      "Not handling amount = 0 (answer is 0)",
      "Overflow-style sentinel too small (use amount + 1, it's always > any valid answer)"
    ],
    relatedProblems: ["combination-sum", "climbing-stairs"],
    prerequisites: ["dp-intro", "dp-1d"]
  },
  {
    id: "p-lis",
    slug: "longest-increasing-subsequence",
    title: "Longest Increasing Subsequence",
    difficulty: "medium",
    topic: "dp",
    patterns: ["dynamic-programming"],
    companies: ["amazon", "meta", "google", "microsoft"],
    description:
      "Given an integer array nums, return the length of the longest strictly increasing subsequence (elements in order, not necessarily contiguous).",
    functionName: "length_of_lis",
    params: ["nums"],
    constraints: ["1 <= len(nums) <= 2500", "-10^4 <= nums[i] <= 10^4"],
    examples: [
      { input: "nums = [10,9,2,5,3,7,101,18]", output: "4" },
      { input: "nums = [0,1,0,3,2,3]", output: "4" },
      { input: "nums = [7,7,7,7,7,7,7]", output: "1" }
    ],
    testCases: [
      { args: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4, label: "Example 1" },
      { args: [[0, 1, 0, 3, 2, 3]], expected: 4, label: "Example 2" },
      { args: [[7, 7, 7, 7, 7, 7, 7]], expected: 1, label: "Example 3 — strict" },
      { args: [[1]], expected: 1, label: "Single" },
      { args: [[4, 3, 2, 1]], expected: 1, label: "Decreasing" }
    ],
    hints: [
      "O(n²) DP: dp[i] = 1 + max(dp[j]) over j < i with nums[j] < nums[i].",
      "The O(n log n) trick: maintain 'tails' — the smallest tail of an increasing subsequence of each length.",
      "For strictly increasing, replace with bisect_left; for non-decreasing, bisect_right."
    ],
    expectedComplexity: { time: "O(n log n) with tails, O(n²) with DP", space: "O(n)" },
    solution: `import bisect

def length_of_lis(nums):
    tails = []
    for x in nums:
        i = bisect.bisect_left(tails, x)
        if i == len(tails):
            tails.append(x)
        else:
            tails[i] = x
    return len(tails)`,
    solutionExplanation:
      "tails[k] is the smallest possible last value of an increasing subsequence of length k+1. For each number, replace the first tail ≥ it — or extend — keeping tails sorted. Its length is the LIS length.",
    alternativeSolution: "O(n²) DP: dp[i] = longest increasing subsequence ending at i.",
    commonMistakes: ["Using bisect_right for a strictly increasing problem (allows equals)", "Thinking tails is the actual subsequence (it's not — only its length is meaningful)"],
    relatedProblems: ["house-robber", "maximum-subarray"],
    prerequisites: ["dp-1d", "binary-search"]
  },
  {
    id: "p-unique-paths",
    slug: "unique-paths",
    title: "Unique Paths",
    difficulty: "medium",
    topic: "dp",
    patterns: ["dynamic-programming"],
    companies: ["amazon", "google", "meta", "microsoft"],
    description:
      "A robot is located at the top-left corner of an m × n grid and can only move right or down. It tries to reach the bottom-right corner. Return the number of possible unique paths.",
    functionName: "unique_paths",
    params: ["m", "n"],
    constraints: ["1 <= m, n <= 100"],
    examples: [
      { input: "m = 3, n = 7", output: "28" },
      { input: "m = 3, n = 2", output: "3" }
    ],
    testCases: [
      { args: [3, 7], expected: 28, label: "Example 1" },
      { args: [3, 2], expected: 3, label: "Example 2" },
      { args: [1, 1], expected: 1, label: "Single cell" },
      { args: [7, 3], expected: 28, label: "Symmetric" },
      { args: [1, 5], expected: 1, label: "One row" }
    ],
    hints: ["Ways to reach (r, c) = ways from above + ways from the left.", "You only need the previous row — a single array suffices."],
    expectedComplexity: { time: "O(m·n)", space: "O(n)" },
    solution: `def unique_paths(m, n):
    dp = [1] * n
    for _ in range(1, m):
        for j in range(1, n):
            dp[j] += dp[j - 1]
    return dp[-1]`,
    solutionExplanation:
      "dp[j] holds the ways to reach column j in the current row. Each cell sums the cell above (dp[j], unchanged this row) and the cell to the left (dp[j-1], just updated).",
    alternativeSolution: "Combinatorics: (m+n-2)! / ((m-1)!(n-1)!) — elegant, but DP is the pattern being taught.",
    commonMistakes: ["Initializing the first row/column wrong (must be all 1s)", "Allocating a full 2D array when a 1D one suffices"],
    relatedProblems: ["climbing-stairs", "min-path-sum"],
    prerequisites: ["dp-2d"]
  },
  {
    id: "p-word-break",
    slug: "word-break",
    title: "Word Break",
    difficulty: "medium",
    topic: "dp",
    patterns: ["dynamic-programming", "trie"],
    companies: ["amazon", "meta", "google", "apple"],
    description:
      "Given a string s and a dictionary of strings wordDict, return True if s can be segmented into a space-separated sequence of one or more dictionary words. You may reuse dictionary words.",
    functionName: "word_break",
    params: ["s", "word_dict"],
    constraints: ["1 <= len(s) <= 300", "1 <= len(wordDict) <= 1000", "1 <= len(wordDict[i]) <= 20"],
    examples: [
      { input: "s = 'leetcode', wordDict = ['leet','code']", output: "True" },
      { input: "s = 'applepenapple', wordDict = ['apple','pen']", output: "True" },
      { input: "s = 'catsandog', wordDict = ['cats','dog','sand','and','cat']", output: "False" }
    ],
    testCases: [
      { args: ["leetcode", ["leet", "code"]], expected: true, label: "Example 1" },
      { args: ["applepenapple", ["apple", "pen"]], expected: true, label: "Example 2" },
      { args: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false, label: "Example 3" },
      { args: ["a", ["a"]], expected: true, label: "Single char" },
      { args: ["aaaaaaa", ["aaaa", "aaa"]], expected: true, label: "Overlapping words" }
    ],
    hints: [
      "State: dp[i] = can s[0:i] be segmented?",
      "dp[i] = any(dp[i - len(w)] and s[i-len(w):i] == w) over words w.",
      "Greedy (longest word first) fails — backtracking over segments is exponential."
    ],
    expectedComplexity: { time: "O(n²) with a word set (or O(n × max_word_len))", space: "O(n)" },
    solution: `def word_break(s, word_dict):
    words = set(word_dict)
    dp = [False] * (len(s) + 1)
    dp[0] = True
    for i in range(1, len(s) + 1):
        for j in range(i):
            if dp[j] and s[j:i] in words:
                dp[i] = True
                break
    return dp[len(s)]`,
    solutionExplanation:
      "dp[i] is true if the prefix s[0:i] can be segmented. Checking every split point j: if the prefix is segmentable and the suffix s[j:i] is a word, dp[i] becomes true.",
    alternativeSolution: "BFS over reachable indices, or a trie to check word prefixes in O(n·L).",
    commonMistakes: ["Substring checks against a list instead of a set (O(n) lookup)", "Not short-circuiting with break — fine either way but slower", "Greedy longest-match segmentation"],
    relatedProblems: ["word-search-ii", "coin-change"],
    prerequisites: ["dp-1d"]
  }
];

// ============ Lookups + helpers ============

export const problemBySlug = (slug: string) => PROBLEMS.find((p) => p.slug === slug);
export const problemById = (id: string) => PROBLEMS.find((p) => p.id === id);

export const DIFFICULTY_META: Record<string, { label: string; color: string; dot: string; xp: number }> = {
  easy: { label: "Easy", color: "text-success-500", dot: "bg-success-500", xp: 50 },
  medium: { label: "Medium", color: "text-warning-500", dot: "bg-warning-500", xp: 100 },
  hard: { label: "Hard", color: "text-error-400", dot: "bg-error-400", xp: 150 }
};

export const TOPIC_META: Record<string, { name: string; emoji: string }> = {
  python: { name: "Python", emoji: "🐍" },
  arrays: { name: "Arrays", emoji: "📊" },
  strings: { name: "Strings", emoji: "🔤" },
  "linked-lists": { name: "Linked Lists", emoji: "🔗" },
  stack: { name: "Stack", emoji: "🗃️" },
  recursion: { name: "Recursion", emoji: "🪞" },
  "binary-search": { name: "Binary Search", emoji: "🔎" },
  sorting: { name: "Sorting", emoji: "🔄" },
  trees: { name: "Trees", emoji: "🌳" },
  heap: { name: "Heap", emoji: "⛰️" },
  graphs: { name: "Graphs", emoji: "🕸️" },
  greedy: { name: "Greedy", emoji: "🎯" },
  dp: { name: "Dynamic Programming", emoji: "🧠" }
};

export const COMPANY_META: Record<string, { name: string; emoji: string }> = {
  google: { name: "Google", emoji: "🔵" },
  amazon: { name: "Amazon", emoji: "🟠" },
  microsoft: { name: "Microsoft", emoji: "🟢" },
  meta: { name: "Meta", emoji: "🔷" },
  apple: { name: "Apple", emoji: "⚪" }
};

export const TOPICS = Array.from(new Set(PROBLEMS.map((p) => p.topic)));
export const DIFFICULTIES: Difficulty[] = ["easy", "medium", "hard"];
export const COMPANIES = Array.from(new Set(PROBLEMS.flatMap((p) => p.companies)));
