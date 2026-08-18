// Frame-based algorithm animations. Every algorithm produces a list of
// frames; the studio plays them with play/pause/step/speed controls.

export type AlgoKind =
  | "binary-search"
  | "two-pointers"
  | "sliding-window"
  | "stack"
  | "queue"
  | "bubble-sort"
  | "insertion-sort"
  | "merge-sort"
  | "tree-traversal"
  | "bfs"
  | "dfs";

export interface Frame {
  message: string;
  array?: { values: number[]; highlight?: number[]; pointers?: { label: string; index: number; color?: string }[]; window?: [number, number] };
  stack?: { values: (number | string)[]; highlight?: number; operation?: string };
  queue?: { values: (number | string)[]; front?: number; operation?: string };
  tree?: { values: (number | null)[]; highlight?: number[]; visited?: number[] };
  graph?: { nodes: number; edges: [number, number][]; visited: number[]; frontier: number[]; current?: number };
}

export const ALGO_META: Record<AlgoKind, { name: string; emoji: string; description: string; defaultInput: () => unknown }> = {
  "binary-search": {
    name: "Binary Search",
    emoji: "🔎",
    description: "Halve the search space until the target is found — O(log n).",
    defaultInput: () => ({ values: [-1, 0, 3, 5, 9, 12], target: 9 })
  },
  "two-pointers": {
    name: "Two Pointers",
    emoji: "👆👆",
    description: "Converge two pointers to find a pair summing to target.",
    defaultInput: () => ({ values: [1, 2, 3, 7, 11, 15], target: 9 })
  },
  "sliding-window": {
    name: "Sliding Window",
    emoji: "🪟",
    description: "Slide a fixed window, updating the sum in O(1) per step.",
    defaultInput: () => ({ values: [1, 12, -5, -6, 50, 3], k: 4 })
  },
  stack: {
    name: "Stack (LIFO)",
    emoji: "🗃️",
    description: "Push and pop — the most recent item comes out first.",
    defaultInput: () => ({ ops: ["push 5", "push 3", "push 8", "pop", "peek", "pop", "push 2", "pop"] })
  },
  queue: {
    name: "Queue (FIFO)",
    emoji: "🚶",
    description: "Enqueue and dequeue — the oldest item comes out first.",
    defaultInput: () => ({ ops: ["enqueue 5", "enqueue 3", "enqueue 8", "dequeue", "dequeue", "enqueue 2", "dequeue"] })
  },
  "bubble-sort": {
    name: "Bubble Sort",
    emoji: "🫧",
    description: "Adjacent swaps bubble the largest value to the end.",
    defaultInput: () => ({ values: [5, 1, 4, 2, 8] })
  },
  "insertion-sort": {
    name: "Insertion Sort",
    emoji: "🔀",
    description: "Grow a sorted prefix by inserting each new element in place.",
    defaultInput: () => ({ values: [5, 1, 4, 2, 8] })
  },
  "merge-sort": {
    name: "Merge Sort",
    emoji: "🧬",
    description: "Divide, sort each half, merge — O(n log n).",
    defaultInput: () => ({ values: [5, 1, 4, 2, 8, 3] })
  },
  "tree-traversal": {
    name: "Tree Traversal",
    emoji: "🌳",
    description: "Inorder, preorder or postorder walk of a binary tree.",
    defaultInput: () => ({ values: [8, 3, 10, 1, 6, null, 14, null, null, 4, 7], order: "inorder" })
  },
  bfs: {
    name: "BFS",
    emoji: "🌊",
    description: "Breadth-first search floods level by level with a queue.",
    defaultInput: () => ({ nodes: 6, edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]], start: 0 })
  },
  dfs: {
    name: "DFS",
    emoji: "🕳️",
    description: "Depth-first search dives as deep as possible before backtracking.",
    defaultInput: () => ({ nodes: 6, edges: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 5]], start: 0 })
  }
};

// ---------------- Generators ----------------

export function generateFrames(kind: AlgoKind, input: unknown): Frame[] {
  switch (kind) {
    case "binary-search":
      return binarySearch(input as { values: number[]; target: number });
    case "two-pointers":
      return twoPointers(input as { values: number[]; target: number });
    case "sliding-window":
      return slidingWindow(input as { values: number[]; k: number });
    case "stack":
      return stackOps(input as { ops: string[] });
    case "queue":
      return queueOps(input as { ops: string[] });
    case "bubble-sort":
      return bubbleSort(input as { values: number[] });
    case "insertion-sort":
      return insertionSort(input as { values: number[] });
    case "merge-sort":
      return mergeSort(input as { values: number[] });
    case "tree-traversal":
      return treeTraversal(input as { values: (number | null)[]; order: string });
    case "bfs":
      return bfs(input as { nodes: number; edges: [number, number][]; start: number });
    case "dfs":
      return dfs(input as { nodes: number; edges: [number, number][]; start: number });
  }
}

function binarySearch({ values, target }: { values: number[]; target: number }): Frame[] {
  const frames: Frame[] = [];
  frames.push({ message: `Search for ${target} in the sorted array.`, array: { values, highlight: [], pointers: [{ label: "lo", index: 0, color: "#4d6bf3" }, { label: "hi", index: values.length - 1, color: "#4d6bf3" }] } });
  let lo = 0;
  let hi = values.length - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    frames.push({
      message: `mid = (${lo} + ${hi}) / 2 = ${mid} → value ${values[mid]}${values[mid] === target ? " — found!" : values[mid] < target ? " < target, search right" : " > target, search left"}`,
      array: { values, highlight: [mid], pointers: [{ label: "lo", index: lo, color: "#4d6bf3" }, { label: "mid", index: mid, color: "#22c55e" }, { label: "hi", index: hi, color: "#4d6bf3" }] }
    });
    if (values[mid] === target) return frames;
    if (values[mid] < target) lo = mid + 1;
    else hi = mid - 1;
    frames.push({ message: `Search space is now [${lo}, ${hi}].`, array: { values, highlight: [], pointers: [{ label: "lo", index: lo, color: "#4d6bf3" }, { label: "hi", index: hi, color: "#4d6bf3" }] } });
  }
  frames.push({ message: `${target} is not in the array.`, array: { values, highlight: [], pointers: [] } });
  return frames;
}

function twoPointers({ values, target }: { values: number[]; target: number }): Frame[] {
  const frames: Frame[] = [];
  let l = 0;
  let r = values.length - 1;
  frames.push({ message: `Find two numbers that sum to ${target}.`, array: { values, pointers: [{ label: "L", index: l, color: "#22c55e" }, { label: "R", index: r, color: "#ef4444" }] } });
  while (l < r) {
    const sum = values[l] + values[r];
    frames.push({
      message: `L=${values[l]} + R=${values[r]} = ${sum} ${sum === target ? "→ match!" : sum < target ? "< target → move L right" : "> target → move R left"}`,
      array: { values, highlight: [l, r], pointers: [{ label: "L", index: l, color: "#22c55e" }, { label: "R", index: r, color: "#ef4444" }] }
    });
    if (sum === target) return frames;
    if (sum < target) l += 1;
    else r -= 1;
  }
  frames.push({ message: "No pair found.", array: { values, pointers: [] } });
  return frames;
}

function slidingWindow({ values, k }: { values: number[]; k: number }): Frame[] {
  const frames: Frame[] = [];
  let window = values.slice(0, k).reduce((a, b) => a + b, 0);
  let best = window;
  frames.push({ message: `Initial window [0..${k - 1}], sum = ${window}.`, array: { values, window: [0, k - 1], highlight: [0] } });
  for (let i = k; i < values.length; i++) {
    const prev = window;
    window += values[i] - values[i - k];
    best = Math.max(best, window);
    frames.push({
      message: `Slide: add ${values[i]}, drop ${values[i - k]}. Sum ${prev} → ${window}. Best = ${best}.`,
      array: { values, window: [i - k + 1, i], highlight: [i] }
    });
  }
  frames.push({ message: `Max average = ${best} / ${k} = ${(best / k).toFixed(2)}.`, array: { values, window: [0, k - 1], highlight: [] } });
  return frames;
}

function stackOps({ ops }: { ops: string[] }): Frame[] {
  const frames: Frame[] = [];
  const stack: (number | string)[] = [];
  frames.push({ message: "A stack: push adds to the top, pop removes from the top (LIFO).", stack: { values: [...stack] } });
  for (const op of ops) {
    const [action, raw] = op.split(" ");
    const value = action === "peek" ? undefined : Number(raw);
    if (action === "push") {
      stack.push(value!);
      frames.push({ message: `push(${value}) → stack top is now ${value}.`, stack: { values: [...stack], highlight: stack.length - 1, operation: `push ${value}` } });
    } else if (action === "pop") {
      const v = stack.pop();
      frames.push({ message: `pop() → removed ${v} (the most recent item).`, stack: { values: [...stack], operation: `pop → ${v}` } });
    } else if (action === "peek") {
      frames.push({ message: `peek() → top is ${stack[stack.length - 1]} (viewed, not removed).`, stack: { values: [...stack], highlight: stack.length - 1, operation: "peek" } });
    }
  }
  return frames;
}

function queueOps({ ops }: { ops: string[] }): Frame[] {
  const frames: Frame[] = [];
  const q: (number | string)[] = [];
  frames.push({ message: "A queue: enqueue adds to the back, dequeue removes from the front (FIFO).", queue: { values: [...q] } });
  for (const op of ops) {
    const [action, raw] = op.split(" ");
    const value = Number(raw);
    if (action === "enqueue") {
      q.push(value);
      frames.push({ message: `enqueue(${value}) → added to the back.`, queue: { values: [...q], front: 0, operation: `enqueue ${value}` } });
    } else {
      const v = q.shift();
      frames.push({ message: `dequeue() → removed ${v} (the oldest item).`, queue: { values: [...q], front: 0, operation: `dequeue → ${v}` } });
    }
  }
  return frames;
}

function bubbleSort({ values }: { values: number[] }): Frame[] {
  const frames: Frame[] = [];
  const a = [...values];
  frames.push({ message: "Bubble sort: compare adjacent pairs, swap when out of order.", array: { values: [...a] } });
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      frames.push({ message: `Compare ${a[j]} and ${a[j + 1]}${a[j] > a[j + 1] ? " → swap!" : " → already in order"}.`, array: { values: [...a], highlight: [j, j + 1] } });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        frames.push({ message: `Swapped: ${a[j]} now before ${a[j + 1]}.`, array: { values: [...a], highlight: [j, j + 1] } });
      }
    }
    frames.push({ message: `Pass ${i + 1} done — ${a[a.length - 1 - i]} is locked in place.`, array: { values: [...a] } });
  }
  frames.push({ message: "Sorted!", array: { values: [...a] } });
  return frames;
}

function insertionSort({ values }: { values: number[] }): Frame[] {
  const frames: Frame[] = [];
  const a = [...values];
  frames.push({ message: "Insertion sort: grow a sorted prefix, inserting each element in place.", array: { values: [...a] } });
  for (let i = 1; i < a.length; i++) {
    let j = i;
    frames.push({ message: `Take ${a[i]} and slide it left into the sorted prefix.`, array: { values: [...a], highlight: [i] } });
    while (j > 0 && a[j] < a[j - 1]) {
      [a[j], a[j - 1]] = [a[j - 1], a[j]];
      frames.push({ message: `${a[j]} < ${a[j - 1]} → swap.`, array: { values: [...a], highlight: [j, j - 1] } });
      j -= 1;
    }
    frames.push({ message: `${a[j]} is in position — prefix [0..${i}] sorted.`, array: { values: [...a] } });
  }
  frames.push({ message: "Sorted!", array: { values: [...a] } });
  return frames;
}

function mergeSort({ values }: { values: number[] }): Frame[] {
  const frames: Frame[] = [];
  const a = [...values];
  frames.push({ message: "Merge sort: divide in half, recursively sort each half, then merge.", array: { values: [...a] } });

  const merge = (arr: number[], lo: number, mid: number, hi: number) => {
    const left = arr.slice(lo, mid + 1);
    const right = arr.slice(mid + 1, hi + 1);
    let i = 0;
    let j = 0;
    let k = lo;
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) {
        arr[k] = left[i];
        i += 1;
      } else {
        arr[k] = right[j];
        j += 1;
      }
      k += 1;
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
    frames.push({ message: `Merged [${lo}..${hi}] → ${arr.slice(lo, hi + 1).join(", ")}`, array: { values: [...a], highlight: Array.from({ length: hi - lo + 1 }, (_, x) => lo + x) } });
  };

  const sort = (arr: number[], lo: number, hi: number) => {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    frames.push({ message: `Divide [${lo}..${hi}] into [${lo}..${mid}] and [${mid + 1}..${hi}].`, array: { values: [...a], highlight: [mid] } });
    sort(arr, lo, mid);
    sort(arr, mid + 1, hi);
    merge(arr, lo, mid, hi);
  };
  sort(a, 0, a.length - 1);
  frames.push({ message: "Sorted!", array: { values: [...a] } });
  return frames;
}

function treeTraversal({ values, order }: { values: (number | null)[]; order: string }): Frame[] {
  const frames: Frame[] = [];
  const visited: number[] = [];
  const push = (msg: string, highlight: number[]) => {
    visited.push(...highlight);
    frames.push({ message: msg, tree: { values, highlight, visited: [...visited] } });
  };
  push(`Tree traversal: ${order} order.`, []);

  const rec = (i: number) => {
    if (i >= values.length || values[i] === null) return;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    if (order === "preorder") push(`Preorder: visit node ${values[i]}.`, [i]);
    rec(left);
    if (order === "inorder") push(`Inorder: after the left subtree, visit node ${values[i]}.`, [i]);
    rec(right);
    if (order === "postorder") push(`Postorder: after both subtrees, visit node ${values[i]}.`, [i]);
  };
  rec(0);
  frames.push({ message: `Traversal complete: ${visited.map((i) => values[i]).join(" → ")}`, tree: { values, highlight: [], visited } });
  return frames;
}

function bfs({ nodes, edges, start }: { nodes: number; edges: [number, number][]; start: number }): Frame[] {
  const frames: Frame[] = [];
  const adj: number[][] = Array.from({ length: nodes }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const visited: number[] = [];
  const frontier: number[] = [start];
  visited.push(start);
  frames.push({ message: `BFS from node ${start}: visit, then explore neighbors level by level (queue).`, graph: { nodes, edges, visited: [...visited], frontier: [...frontier], current: start } });
  const q = [start];
  while (q.length) {
    const u = q.shift()!;
    for (const v of adj[u]) {
      if (!visited.includes(v)) {
        visited.push(v);
        q.push(v);
        frames.push({ message: `From ${u}, discover ${v} → enqueue.`, graph: { nodes, edges, visited: [...visited], frontier: [...q], current: v } });
      }
    }
    frames.push({ message: `Done exploring ${u}. Queue: ${q.join(", ") || "empty"}.`, graph: { nodes, edges, visited: [...visited], frontier: [...q] } });
  }
  frames.push({ message: "BFS complete — nodes discovered in shortest-distance order.", graph: { nodes, edges, visited, frontier: [] } });
  return frames;
}

function dfs({ nodes, edges, start }: { nodes: number; edges: [number, number][]; start: number }): Frame[] {
  const frames: Frame[] = [];
  const adj: number[][] = Array.from({ length: nodes }, () => []);
  for (const [u, v] of edges) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const visited: number[] = [];
  const stack: number[] = [start];
  frames.push({ message: `DFS from node ${start}: dive deep before backtracking (stack).`, graph: { nodes, edges, visited: [], frontier: [start], current: start } });
  while (stack.length) {
    const u = stack.pop()!;
    if (visited.includes(u)) continue;
    visited.push(u);
    frames.push({ message: `Visit node ${u}.`, graph: { nodes, edges, visited: [...visited], frontier: [...stack], current: u } });
    for (const v of [...adj[u]].reverse()) {
      if (!visited.includes(v)) stack.push(v);
    }
    frames.push({ message: `Stack of next candidates: ${stack.join(", ") || "empty"}.`, graph: { nodes, edges, visited: [...visited], frontier: [...stack] } });
  }
  frames.push({ message: "DFS complete — every reachable node visited.", graph: { nodes, edges, visited, frontier: [] } });
  return frames;
}
