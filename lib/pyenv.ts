import type { Problem, TestCase } from "../data/types";
import { pyrepr } from "./compare";

// Python code injected before user solutions so linked-list and tree problems work.
export const PYTHON_PRELUDE = `
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
    def __repr__(self):
        vals = []
        node = self
        while node:
            vals.append(node.val)
            node = node.next
        return str(vals)

class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
    def __repr__(self):
        return "TreeNode(" + str(_tree_to_list(self)) + ")"

def _list_to_ll(items, cycle_index=-1):
    if not items:
        return None
    head = ListNode(items[0])
    cur = head
    nodes = [head]
    for v in items[1:]:
        cur.next = ListNode(v)
        cur = cur.next
        nodes.append(cur)
    if cycle_index >= 0 and cycle_index < len(nodes):
        cur.next = nodes[cycle_index]
    return head

def _ll_to_list(node):
    seen = set()
    out = []
    while node is not None and id(node) not in seen:
        seen.add(id(node))
        out.append(node.val)
        node = node.next
    return out

def _tree_from_list(items):
    if not items:
        return None
    root = TreeNode(items[0])
    q = [root]
    i = 1
    while q and i < len(items):
        node = q.pop(0)
        if i < len(items) and items[i] is not None:
            node.left = TreeNode(items[i])
            q.append(node.left)
        i += 1
        if i < len(items) and items[i] is not None:
            node.right = TreeNode(items[i])
            q.append(node.right)
        i += 1
    return root

def _tree_to_list(root):
    if root is None:
        return []
    out = []
    q = [root]
    while q:
        node = q.pop(0)
        if node is None:
            out.append(None)
        else:
            out.append(node.val)
            q.append(node.left)
            q.append(node.right)
    while out and out[-1] is None:
        out.pop()
    return out
`;

// Which problems take linked-list / tree args, and which return them.
const LL_ARG_PROBLEMS = new Set([
  "linked-list-cycle",
  "middle-of-linked-list",
  "reverse-linked-list",
  "merge-two-sorted-lists"
]);
const TREE_ARG_PROBLEMS = new Set([
  "max-depth-of-binary-tree",
  "invert-binary-tree",
  "binary-tree-level-order",
  "validate-binary-search-tree"
]);
const LL_RESULT_PROBLEMS = new Set(["middle-of-linked-list", "reverse-linked-list", "merge-two-sorted-lists"]);
const TREE_RESULT_PROBLEMS = new Set(["invert-binary-tree"]);

function isLLArg(v: unknown): v is { ll: unknown[]; cycleIndex: number } {
  return !!v && typeof v === "object" && "ll" in (v as object);
}
function isTreeArg(v: unknown): v is { tree: unknown[] } {
  return !!v && typeof v === "object" && "tree" in (v as object);
}

/** Build the Python statement that computes _result for a test case. */
export function buildCall(problem: Problem, testCase: TestCase): string {
  const argExprs = testCase.args.map((arg) => {
    if (isLLArg(arg)) {
      return `_list_to_ll(${pyrepr(arg.ll)}, ${arg.cycleIndex})`;
    }
    if (isTreeArg(arg)) {
      return `_tree_from_list(${pyrepr(arg.tree)})`;
    }
    return pyrepr(arg);
  });
  const call = `${problem.functionName}(${argExprs.join(", ")})`;
  if (LL_RESULT_PROBLEMS.has(problem.slug)) return `_result = _ll_to_list(${call})`;
  if (TREE_RESULT_PROBLEMS.has(problem.slug)) return `_result = _tree_to_list(${call})`;
  return `_result = ${call}`;
}

/** Full Python program for one test case: prelude + user solution + result extraction. */
export function buildProgram(problem: Problem, testCase: TestCase, userCode: string): string {
  return [
    PYTHON_PRELUDE,
    userCode,
    "",
    "_result = None",
    buildCall(problem, testCase),
    "import json",
    "print('__RESULT__' + json.dumps(_result, default=lambda o: _ll_to_list(o) if isinstance(o, ListNode) else (_tree_to_list(o) if isinstance(o, TreeNode) else str(o))))"
  ].join("\n");
}
