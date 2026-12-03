import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. BINARY TREES ─────────────────────────────────────────────────────────
const binaryTrees: LessonDef = {
  id: 'binary-trees',
  chapterId: 6,
  lessonIdx: 1,
  totalInChapter: 8,
  title: 'Binary Trees',
  insightLabel: 'Tree Structure & Hierarchy',
  pseudocode: [
    'class TreeNode:',
    '    val, left = null, right = null',
    '',
    '// Height calculation:',
    'function height(node):',
    '    if node == null: return -1',
    '    return 1 + max(height(node.left), height(node.right))',
  ],
  steps: [
    {
      id: 'bt-setup',
      title: 'Goal & Sample Input: Hierarchical Tree',
      tag: 'SETUP',
      body: [
        'A Binary Tree is a hierarchical data structure where each node has at most two children, referred to as the left child and right child.',
        'We construct a binary tree starting from Root Node 1.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '1', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Root Node', value: 'Node 1' },
        { label: 'Node Count', value: '1' },
        { label: 'Tree Height', value: '0' },
      ],
    },
    {
      id: 'bt-add-children',
      title: 'Add Children 2 and 3: Left & Right',
      tag: 'PUSH',
      body: [
        'Node 1 gains a left child (Node 2) and a right child (Node 3). Node 1 is now a parent node.',
        'Nodes 2 and 3 are sibling nodes on level 1.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: null, right: null },
            { val: '3', left: null, right: null },
          ],
          highlighted: [1, 2],
        },
      },
      insightValues: [
        { label: 'Left Child', value: 'Node 2' },
        { label: 'Right Child', value: 'Node 3' },
        { label: 'Tree Height', value: '1' },
      ],
    },
    {
      id: 'bt-add-leaf-4',
      title: 'Add Leaf Node 4 to Node 2',
      tag: 'PUSH',
      body: [
        'Add Node 4 as the left child of Node 2. A node with no children is called a leaf node.',
        'Node 4 is currently a leaf at depth 2.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: null },
            { val: '3', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [3],
        },
      },
      insightValues: [
        { label: 'New Leaf', value: 'Node 4', highlight: true },
        { label: 'Node 4 Depth', value: '2' },
      ],
    },
    {
      id: 'bt-add-nodes-5-6',
      title: 'Add Nodes 5 and 6: Full Tree Growth',
      tag: 'PUSH',
      body: [
        'Node 5 is added as right child of Node 2, and Node 6 as left child of Node 3.',
        'The tree now has 6 nodes fanning out level by level.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [4, 5],
        },
      },
      insightValues: [
        { label: 'Total Nodes', value: '6' },
        { label: 'Leaves', value: 'Nodes 4, 5, 6' },
      ],
    },
    {
      id: 'bt-subtrees',
      title: 'Subtrees and Levels',
      tag: 'VISIT',
      body: [
        'Every node defines a subtree. The left subtree of Root 1 contains {2, 4, 5}. The right subtree contains {3, 6}.',
        'Levels: Level 0 = {1}, Level 1 = {2, 3}, Level 2 = {4, 5, 6}.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [1, 3, 4],
        },
      },
      insightValues: [
        { label: 'Left Subtree Size', value: '3 nodes' },
        { label: 'Right Subtree Size', value: '2 nodes' },
      ],
    },
    {
      id: 'bt-height',
      title: 'Height Computation: h = 2',
      tag: 'COMPARE',
      body: [
        'Tree height is the number of edges on the longest root-to-leaf path.',
        'h(1) = 1 + max(h(2), h(3)) = 1 + max(1, 1) = 2. Longest path: 1 -> 2 -> 4.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [0, 1, 3],
        },
      },
      insightValues: [
        { label: 'Longest Path', value: '1 -> 2 -> 4' },
        { label: 'Tree Height', value: '2', highlight: true },
      ],
    },
    {
      id: 'bt-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'A balanced binary tree with n nodes has height O(log n), allowing operations from root to leaf to run in O(log n) time.',
        'Common Pitfall: Unbalanced insertions degenerating a tree into a linked list with height O(n), destroying logarithmic performance.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [0, 1, 2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Balanced Height', value: 'O(log n)', highlight: true },
        { label: 'Skewed Height', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(n)' },
      ],
    },
  ],
};

// ── 2. BINARY SEARCH TREES ──────────────────────────────────────────────────
const bst: LessonDef = {
  id: 'bst',
  chapterId: 6,
  lessonIdx: 2,
  totalInChapter: 8,
  title: 'Binary Search Trees',
  insightLabel: 'BST Invariant & Search Paths',
  pseudocode: [
    'function search(root, target):',
    '    if root == null or root.val == target:',
    '        return root',
    '    if target < root.val:',
    '        return search(root.left, target)',
    '    else:',
    '        return search(root.right, target)',
  ],
  steps: [
    {
      id: 'bst-setup',
      title: 'Goal & Sample Input: The BST Invariant',
      tag: 'SETUP',
      body: [
        'A Binary Search Tree (BST) enforces the ordering invariant: for every node X, all keys in left(X) are < X.val, and all keys in right(X) are > X.val.',
        'We construct a BST with keys: 8, 3, 10, 1, 6, 14, and then search for target 6.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '8', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Root Key', value: '8' },
        { label: 'Target Search', value: '6' },
        { label: 'Invariant', value: 'left < root < right' },
      ],
    },
    {
      id: 'bst-insert-3-10',
      title: 'Insert 3 and 10: First Level Branches',
      tag: 'PUSH',
      body: [
        '3 < 8: inserted as left child of 8.',
        '10 > 8: inserted as right child of 8.',
      ],
      pseudoLines: [4, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '8', left: 1, right: 2 },
            { val: '3', left: null, right: null },
            { val: '10', left: null, right: null },
          ],
          highlighted: [1, 2],
        },
      },
      insightValues: [
        { label: '3 < 8', value: 'Left child' },
        { label: '10 > 8', value: 'Right child' },
      ],
    },
    {
      id: 'bst-insert-1-6',
      title: 'Insert 1 and 6 under Node 3',
      tag: 'PUSH',
      body: [
        '1 < 8, 1 < 3: inserted as left child of 3.',
        '6 < 8, 6 > 3: inserted as right child of 3.',
      ],
      pseudoLines: [4, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '8', left: 1, right: 2 },
            { val: '3', left: 3, right: 4 },
            { val: '10', left: null, right: null },
            { val: '1', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [3, 4],
        },
      },
      insightValues: [
        { label: '1 < 3', value: 'Left of 3' },
        { label: '6 > 3', value: 'Right of 3', highlight: true },
      ],
    },
    {
      id: 'bst-insert-14',
      title: 'Insert 14: BST Construction Complete',
      tag: 'PUSH',
      body: [
        '14 > 8, 14 > 10: inserted as right child of 10.',
        'The BST is complete with 6 nodes. In-order traversal visits: 1, 3, 6, 8, 10, 14 (strictly sorted!).',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '8', left: 1, right: 2 },
            { val: '3', left: 3, right: 4 },
            { val: '10', left: null, right: 5 },
            { val: '1', left: null, right: null },
            { val: '6', left: null, right: null },
            { val: '14', left: null, right: null },
          ],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'In-order Traversal', value: '[1, 3, 6, 8, 10, 14]', highlight: true },
      ],
    },
    {
      id: 'bst-search-root',
      title: 'Search for 6: Compare with Root 8',
      tag: 'COMPARE',
      body: [
        'Call search(root, 6). Compare target 6 with root 8.',
        '6 < 8. The invariant guarantees 6 cannot be in the right subtree. Prune right subtree and go left!',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '8', left: 1, right: 2 },
            { val: '3', left: 3, right: 4 },
            { val: '10', left: null, right: 5 },
            { val: '1', left: null, right: null },
            { val: '6', left: null, right: null },
            { val: '14', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Compare', value: '6 < 8' },
        { label: 'Action', value: 'Go Left to Node 3' },
        { label: 'Pruned', value: 'Right subtree {10, 14}' },
      ],
    },
    {
      id: 'bst-search-node3',
      title: 'Compare with Node 3: 6 > 3 -> Go Right',
      tag: 'COMPARE',
      body: [
        'Inspect Node 3. Compare target 6 with 3.',
        '6 > 3. Prune left child (1) and go right to Node 6!',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '8', left: 1, right: 2 },
            { val: '3', left: 3, right: 4 },
            { val: '10', left: null, right: 5 },
            { val: '1', left: null, right: null },
            { val: '6', left: null, right: null },
            { val: '14', left: null, right: null },
          ],
          highlighted: [1],
        },
      },
      insightValues: [
        { label: 'Compare', value: '6 > 3' },
        { label: 'Action', value: 'Go Right to Node 6' },
      ],
    },
    {
      id: 'bst-found-6',
      title: 'Target Matched: Node 6 Found!',
      tag: 'FOUND',
      body: [
        'Inspect Node 6. target == node.val (6 == 6)!',
        'Target found in 2 comparisons instead of scanning 6 nodes.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '8', left: 1, right: 2 },
            { val: '3', left: 3, right: 4 },
            { val: '10', left: null, right: 5 },
            { val: '1', left: null, right: null },
            { val: '6', left: null, right: null },
            { val: '14', left: null, right: null },
          ],
          highlighted: [4],
        },
      },
      insightValues: [
        { label: 'Result', value: 'Node 6 Found', highlight: true },
        { label: 'Comparisons', value: '2' },
      ],
    },
    {
      id: 'bst-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'A balanced BST achieves average O(log n) search, insertion, and deletion.',
        'Common Pitfall: Inserting already sorted data without rebalancing (e.g., 1, 2, 3, 4, 5) creates a degenerate linear chain with O(n) search time. Self-balancing trees (AVL, Red-Black) prevent this.',
      ],
      pseudoLines: [1, 2, 4, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '8', left: 1, right: 2 },
            { val: '3', left: 3, right: 4 },
            { val: '10', left: null, right: 5 },
            { val: '1', left: null, right: null },
            { val: '6', left: null, right: null },
            { val: '14', left: null, right: null },
          ],
          highlighted: [0, 1, 4],
        },
      },
      insightValues: [
        { label: 'Average Search', value: 'O(log n)', highlight: true },
        { label: 'Worst-case Search', value: 'O(n) if unbalanced' },
        { label: 'Space Complexity', value: 'O(n)' },
      ],
    },
  ],
};

// ── 3. TREE TRAVERSALS ──────────────────────────────────────────────────────
const treeTraversals: LessonDef = {
  id: 'tree-traversals',
  chapterId: 6,
  lessonIdx: 3,
  totalInChapter: 8,
  title: 'Tree Traversals',
  insightLabel: 'Visited Sequences',
  pseudocode: [
    '// Pre-order: Root, Left, Right',
    'function preOrder(node):',
    '    if node: visit(node); preOrder(node.left); preOrder(node.right)',
    '',
    '// In-order: Left, Root, Right',
    'function inOrder(node):',
    '    if node: inOrder(node.left); visit(node); inOrder(node.right)',
    '',
    '// Post-order: Left, Right, Root',
    'function postOrder(node):',
    '    if node: postOrder(node.left); postOrder(node.right); visit(node)',
  ],
  steps: [
    {
      id: 'tt-setup',
      title: 'Goal & Sample Input: 4 Traversal Strategies',
      tag: 'SETUP',
      body: [
        'Tree traversal systematically visits every node in a tree exactly once. Depth-First Search (DFS) yields 3 orderings: Pre-order, In-order, and Post-order.',
        'We examine a 6-node tree: Root 1, left 2 (children 4, 5), right 3 (child 6).',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Tree Nodes', value: '6' },
        { label: 'Strategy', value: 'DFS & BFS' },
      ],
    },
    {
      id: 'tt-preorder',
      title: 'Pre-Order Traversal (Root, Left, Right)',
      tag: 'VISIT',
      body: [
        'Pre-order visits the current node before traversing children.',
        'Sequence: 1 -> 2 -> 4 -> 5 -> 3 -> 6. Pre-order is ideal for serializing and cloning tree structures.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [0, 1, 3, 4, 2, 5],
        },
      },
      insightValues: [
        { label: 'Pre-Order Output', value: '1, 2, 4, 5, 3, 6', highlight: true },
        { label: 'Discipline', value: 'Root -> Left -> Right' },
      ],
    },
    {
      id: 'tt-inorder',
      title: 'In-Order Traversal (Left, Root, Right)',
      tag: 'VISIT',
      body: [
        'In-order traverses the left subtree, visits the node, then traverses the right subtree.',
        'Sequence: 4 -> 2 -> 5 -> 1 -> 6 -> 3. When run on a BST, in-order produces keys in strictly ascending sorted order!',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [3, 1, 4, 0, 5, 2],
        },
      },
      insightValues: [
        { label: 'In-Order Output', value: '4, 2, 5, 1, 6, 3', highlight: true },
        { label: 'BST Invariant', value: 'Sorted ascending' },
      ],
    },
    {
      id: 'tt-postorder',
      title: 'Post-Order Traversal (Left, Right, Root)',
      tag: 'VISIT',
      body: [
        'Post-order visits children before visiting the parent node.',
        'Sequence: 4 -> 5 -> 2 -> 6 -> 3 -> 1. Ideal for bottom-up computation (e.g. tree height, directory size calculation, memory deallocation).',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [3, 4, 1, 5, 2, 0],
        },
      },
      insightValues: [
        { label: 'Post-Order Output', value: '4, 5, 2, 6, 3, 1', highlight: true },
        { label: 'Use Case', value: 'Bottom-up cleanup / math' },
      ],
    },
    {
      id: 'tt-bfs-level0-1',
      title: 'Level-Order (BFS): Levels 0 and 1',
      tag: 'MOVE',
      body: [
        'Level-order traverses horizontally level by level using a FIFO queue.',
        'Level 0: [1]. Dequeue 1, enqueue children 2 and 3. Level 1: [2, 3].',
      ],
      pseudoLines: [2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Level 0', value: '[1]' },
        { label: 'Level 1', value: '[2, 3]' },
      ],
    },
    {
      id: 'tt-bfs-level2',
      title: 'Level-Order (BFS): Level 2',
      tag: 'MOVE',
      body: [
        'Dequeue 2: enqueue children 4 and 5. Dequeue 3: enqueue child 6.',
        'Level 2: [4, 5, 6]. Full Level-Order sequence: 1, 2, 3, 4, 5, 6.',
      ],
      pseudoLines: [2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Level-Order Output', value: '1, 2, 3, 4, 5, 6', highlight: true },
      ],
    },
    {
      id: 'tt-comparison',
      title: 'Summary of Traversal Sequences',
      tag: 'FOUND',
      body: [
        'Pre-Order:  1, 2, 4, 5, 3, 6\nIn-Order:   4, 2, 5, 1, 6, 3\nPost-Order: 4, 5, 2, 6, 3, 1\nLevel-Order: 1, 2, 3, 4, 5, 6',
      ],
      pseudoLines: [2, 6, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [0, 1, 2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Pre-order', value: 'Root first' },
        { label: 'In-order', value: 'Root middle' },
        { label: 'Post-order', value: 'Root last' },
      ],
    },
    {
      id: 'tt-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'All traversals visit each node exactly once in O(n) time and require O(h) auxiliary memory (for the recursion call stack in DFS, or queue width in BFS).',
        'Common Pitfall: Calling recursion on unbalanced trees with depth > 10,000, causing a call stack overflow. Use an explicit iterative stack for ultra-deep trees.',
      ],
      pseudoLines: [2, 6, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: 3, right: 4 },
            { val: '3', left: 5, right: null },
            { val: '4', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
          ],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n) linear', highlight: true },
        { label: 'DFS Space', value: 'O(h) call stack' },
        { label: 'BFS Space', value: 'O(w) queue width' },
      ],
    },
  ],
};

// ── 4. AVL TREES ────────────────────────────────────────────────────────────
const avlTrees: LessonDef = {
  id: 'avl-trees',
  chapterId: 6,
  lessonIdx: 4,
  totalInChapter: 8,
  title: 'AVL Trees',
  insightLabel: 'Balance Factors & Rotations',
  pseudocode: [
    '// Balance Factor: BF(node) = height(left) - height(right)',
    '// Right Rotation (fixes Left-Left imbalance):',
    'function rightRotate(y):',
    '    x = y.left',
    '    T2 = x.right',
    '    x.right = y',
    '    y.left = T2',
    '    updateHeight(y); updateHeight(x)',
    '    return x // new root',
  ],
  steps: [
    {
      id: 'avl-setup',
      title: 'Goal & Invariant: Strict Balance Factor',
      tag: 'SETUP',
      body: [
        'An AVL tree is a self-balancing BST where the heights of the two child subtrees of any node differ by at most one: Balance Factor = height(left) - height(right) in {-1, 0, 1}.',
        'We insert keys 30, 20, 10 in descending order. Without balancing, this would create an unbalanced chain.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '30', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Node 30 BF', value: '0 (balanced)' },
        { label: 'Allowed BF', value: '{-1, 0, +1}' },
      ],
    },
    {
      id: 'avl-insert-20',
      title: 'Insert 20: BF(30) = +1',
      tag: 'PUSH',
      body: [
        'Insert 20: 20 < 30, inserted as left child of 30.',
        'BF(30) = h(20) - (-1) = 0 - (-1) = +1. Still balanced.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '30', left: 1, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [1],
        },
      },
      insightValues: [
        { label: 'BF(30)', value: '+1' },
        { label: 'BF(20)', value: '0' },
        { label: 'Balanced?', value: 'Yes' },
      ],
    },
    {
      id: 'avl-insert-10-imbalance',
      title: 'Insert 10: Imbalance at Root! BF(30) = +2',
      tag: 'COMPARE',
      body: [
        'Insert 10: 10 < 20, inserted as left child of 20.',
        'Now compute balance factors: BF(20) = 0 - (-1) = +1. BF(30) = h(20) - (-1) = 1 - (-1) = +2! Node 30 violates the AVL invariant!',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '30', left: 1, right: null },
            { val: '20', left: 2, right: null },
            { val: '10', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'BF(30)', value: '+2 (IMBALANCE)', highlight: true },
        { label: 'Case Detected', value: 'Left-Left (LL)' },
      ],
    },
    {
      id: 'avl-diagnose-ll',
      title: 'Diagnose Left-Left (LL) Case',
      tag: 'COMPARE',
      body: [
        'The imbalance at Node 30 is caused by an insertion in the left child of its left subtree (Node 10 is left of 20, which is left of 30).',
        'Left-Left imbalance is resolved with a single Right Rotation around Node 30.',
      ],
      pseudoLines: [3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '30', left: 1, right: null },
            { val: '20', left: 2, right: null },
            { val: '10', left: null, right: null },
          ],
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Imbalance Node', value: '30' },
        { label: 'Pivot Node', value: '20' },
        { label: 'Fix Operation', value: 'rightRotate(30)', highlight: true },
      ],
    },
    {
      id: 'avl-rotate-right',
      title: 'Execute Right Rotation around 30',
      tag: 'SWAP',
      body: [
        'Node 20 pivots upward to become the new root.',
        'Node 30 rotates down to become the right child of 20. Node 10 remains the left child of 20.',
      ],
      pseudoLines: [4, 5, 6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '20', left: 1, right: 2 },
            { val: '10', left: null, right: null },
            { val: '30', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'New Root', value: 'Node 20', highlight: true },
        { label: 'Left Child', value: 'Node 10' },
        { label: 'Right Child', value: 'Node 30' },
      ],
    },
    {
      id: 'avl-verify-balance',
      title: 'Verify Balance: All BFs = 0',
      tag: 'FOUND',
      body: [
        'BF(10) = 0, BF(30) = 0, BF(20) = 0 - 0 = 0.',
        'Tree height reduced from 2 to 1! The tree is now perfectly balanced and preserves the BST invariant (10 < 20 < 30).',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '20', left: 1, right: 2 },
            { val: '10', left: null, right: null },
            { val: '30', left: null, right: null },
          ],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'BF(20)', value: '0' },
        { label: 'BF(10)', value: '0' },
        { label: 'BF(30)', value: '0' },
        { label: 'New Height', value: '1', highlight: true },
      ],
    },
    {
      id: 'avl-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'By performing O(1) rotations whenever balance factors exceed +/-1, AVL trees guarantee strict O(log n) height in the worst case.',
        'Common Pitfall: Double rotations (Left-Right or Right-Left) are required when the child has an opposite-sign balance factor. A single rotation in those cases fails to restore balance.',
      ],
      pseudoLines: [1, 3, 9],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '20', left: 1, right: 2 },
            { val: '10', left: null, right: null },
            { val: '30', left: null, right: null },
          ],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Max Height', value: '<= 1.44 log2(n)', highlight: true },
        { label: 'Search Time', value: 'O(log n) guaranteed' },
        { label: 'Rotation Cost', value: 'O(1) pointer updates' },
      ],
    },
  ],
};

// ── 5. TRIE ─────────────────────────────────────────────────────────────────
const trie: LessonDef = {
  id: 'trie',
  chapterId: 6,
  lessonIdx: 5,
  totalInChapter: 8,
  title: 'Trie',
  insightLabel: 'Trie Prefixes & Nodes',
  pseudocode: [
    'class TrieNode:',
    '    children = HashMap() // char -> TrieNode',
    '    isEndOfWord = false',
    '',
    'function insert(word):',
    '    curr = root',
    '    for char in word:',
    '        if char not in curr.children: curr.children[char] = new TrieNode()',
    '        curr = curr.children[char]',
    '    curr.isEndOfWord = true',
  ],
  steps: [
    {
      id: 'trie-setup',
      title: 'Goal & Sample Input: Prefix Tree Structure',
      tag: 'SETUP',
      body: [
        'A Trie (Prefix Tree) stores strings where nodes along a path share common prefixes. Lookup time depends strictly on key length L, independent of total words n.',
        'We insert words "CAT", "CAR", and "DOG" into an empty Trie.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: 'ROOT', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Words to Insert', value: '"CAT", "CAR", "DOG"' },
        { label: 'Root Node', value: 'Empty prefix' },
      ],
    },
    {
      id: 'trie-insert-cat',
      title: 'insert("CAT"): Create Branch C -> A -> T',
      tag: 'PUSH',
      body: [
        'Insert "CAT": create nodes for \'C\', then \'A\', then \'T\'.',
        'Mark node \'T\' as isEndOfWord = true. Path ROOT -> C -> A -> T represents "CAT".',
      ],
      pseudoLines: [5, 6, 7, 8, 9, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'ROOT', left: 1, right: null },
            { val: 'C', left: 2, right: null },
            { val: 'A', left: 3, right: null },
            { val: 'T*', left: null, right: null },
          ],
          highlighted: [3],
        },
      },
      insightValues: [
        { label: 'Inserted Word', value: '"CAT"' },
        { label: 'End of Word', value: 'Node T*' },
      ],
    },
    {
      id: 'trie-insert-car',
      title: 'insert("CAR"): Share Prefix "CA"',
      tag: 'PUSH',
      body: [
        'Insert "CAR": \'C\' and \'A\' already exist in the trie!',
        'We reuse existing nodes C and A, branching only at \'R\'. Node \'R\' is marked as end-of-word.',
      ],
      pseudoLines: [7, 8, 9, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'ROOT', left: 1, right: null },
            { val: 'C', left: 2, right: null },
            { val: 'A', left: 3, right: 4 },
            { val: 'T*', left: null, right: null },
            { val: 'R*', left: null, right: null },
          ],
          highlighted: [4],
        },
      },
      insightValues: [
        { label: 'Shared Prefix', value: '"CA"', highlight: true },
        { label: 'Branches under A', value: 'T*, R*' },
      ],
    },
    {
      id: 'trie-insert-dog',
      title: 'insert("DOG"): New Branch from Root',
      tag: 'PUSH',
      body: [
        'Insert "DOG": \'D\' does not exist under ROOT. Create new branch: D -> O -> G*.',
        'The Trie now stores all 3 words with shared prefix compression.',
      ],
      pseudoLines: [7, 8, 9, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'ROOT', left: 1, right: 5 },
            { val: 'C', left: 2, right: null },
            { val: 'A', left: 3, right: 4 },
            { val: 'T*', left: null, right: null },
            { val: 'R*', left: null, right: null },
            { val: 'D', left: 6, right: null },
            { val: 'O', left: 7, right: null },
            { val: 'G*', left: null, right: null },
          ],
          highlighted: [7],
        },
      },
      insightValues: [
        { label: 'Total Words', value: '3 ("CAT", "CAR", "DOG")' },
        { label: 'Trie Branches', value: '2 (\'C\', \'D\')' },
      ],
    },
    {
      id: 'trie-search-word',
      title: 'search("CAT"): Walk C -> A -> T (Valid Word)',
      tag: 'VISIT',
      body: [
        'Search for "CAT": follow C -> A -> T. Node T has isEndOfWord = true.',
        'Result: true! Completed in 3 steps (word length L = 3).',
      ],
      pseudoLines: [5, 6, 9],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'ROOT', left: 1, right: 5 },
            { val: 'C', left: 2, right: null },
            { val: 'A', left: 3, right: 4 },
            { val: 'T*', left: null, right: null },
            { val: 'R*', left: null, right: null },
            { val: 'D', left: 6, right: null },
            { val: 'O', left: 7, right: null },
            { val: 'G*', left: null, right: null },
          ],
          highlighted: [1, 2, 3],
        },
      },
      insightValues: [
        { label: 'Query', value: '"CAT"' },
        { label: 'Match Found', value: 'true', highlight: true },
        { label: 'Steps', value: '3 hops' },
      ],
    },
    {
      id: 'trie-prefix-search',
      title: 'startsWith("CA"): Prefix Found!',
      tag: 'FOUND',
      body: [
        'Autocomplete query: startsWith("CA"). Follow C -> A.',
        'Node A exists. Therefore, at least one word starts with "CA" (both "CAT" and "CAR").',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'ROOT', left: 1, right: 5 },
            { val: 'C', left: 2, right: null },
            { val: 'A', left: 3, right: 4 },
            { val: 'T*', left: null, right: null },
            { val: 'R*', left: null, right: null },
            { val: 'D', left: 6, right: null },
            { val: 'O', left: 7, right: null },
            { val: 'G*', left: null, right: null },
          ],
          highlighted: [1, 2],
        },
      },
      insightValues: [
        { label: 'Prefix', value: '"CA"' },
        { label: 'Autocomplete Candidates', value: '["CAT", "CAR"]', highlight: true },
      ],
    },
    {
      id: 'trie-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Tries achieve O(L) search, insert, and prefix matching time, where L is the length of the string.',
        'Common Pitfall: High memory consumption when each node allocates an array of 26 pointers. Using HashMaps or Radix Trees (compressed edges) drastically reduces memory overhead.',
      ],
      pseudoLines: [1, 5, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'ROOT', left: 1, right: 5 },
            { val: 'C', left: 2, right: null },
            { val: 'A', left: 3, right: 4 },
            { val: 'T*', left: null, right: null },
            { val: 'R*', left: null, right: null },
            { val: 'D', left: 6, right: null },
            { val: 'O', left: 7, right: null },
            { val: 'G*', left: null, right: null },
          ],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Search Time', value: 'O(L) word length', highlight: true },
        { label: 'Prefix Search', value: 'O(P) prefix length', highlight: true },
        { label: 'Primary Use Case', value: 'Autocomplete, IP routing' },
      ],
    },
  ],
};

// ── 6. SEGMENT TREE ─────────────────────────────────────────────────────────
const segmentTree: LessonDef = {
  id: 'segment-tree',
  chapterId: 6,
  lessonIdx: 6,
  totalInChapter: 8,
  title: 'Segment Tree',
  insightLabel: 'Segment Range Intervals',
  pseudocode: [
    '// Build segment tree over arr[0..n-1]',
    'function build(node, l, r):',
    '    if l == r: tree[node] = arr[l]; return',
    '    mid = (l + r) / 2',
    '    build(2*node, l, mid)',
    '    build(2*node+1, mid+1, r)',
    '    tree[node] = tree[2*node] + tree[2*node+1]',
  ],
  steps: [
    {
      id: 'st-setup',
      title: 'Goal & Sample Input: Dynamic Range Queries',
      tag: 'SETUP',
      body: [
        'A Segment Tree answers range queries (e.g. range sum) and processes point updates both in O(log n) time.',
        'Prefix sums answer range queries in O(1) but cost O(n) to update. Segment trees balance both operations at O(log n). Sample array: [2, 5, 1, 4].',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '[0..3]', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Array', value: '[2, 5, 1, 4]' },
        { label: 'Root Interval', value: '[0..3]' },
      ],
    },
    {
      id: 'st-build-leaves',
      title: 'Leaf Nodes: Base Array Elements',
      tag: 'PUSH',
      body: [
        'Leaf nodes correspond to single-element intervals [i..i]:',
        'arr[0]=2, arr[1]=5, arr[2]=1, arr[3]=4.',
      ],
      pseudoLines: [3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '?', left: 1, right: 2 },
            { val: '?', left: 3, right: 4 },
            { val: '?', left: 5, right: 6 },
            { val: '2', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '1', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Leaves', value: '2, 5, 1, 4' },
        { label: 'Base Intervals', value: '[0], [1], [2], [3]' },
      ],
    },
    {
      id: 'st-build-internals',
      title: 'Internal Nodes: Sum of Left & Right',
      tag: 'PUSH',
      body: [
        'Compute interval [0..1]: 2 + 5 = 7.',
        'Compute interval [2..3]: 1 + 4 = 5.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '?', left: 1, right: 2 },
            { val: '7', left: 3, right: 4 },
            { val: '5', left: 5, right: 6 },
            { val: '2', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '1', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [1, 2],
        },
      },
      insightValues: [
        { label: 'Sum[0..1]', value: '7' },
        { label: 'Sum[2..3]', value: '5' },
      ],
    },
    {
      id: 'st-build-root',
      title: 'Root Value: 7 + 5 = 12 (Total Array Sum)',
      tag: 'PUSH',
      body: [
        'Root interval [0..3] combines both halves: 7 + 5 = 12.',
        'The segment tree is fully built with 7 nodes across 3 levels.',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '12', left: 1, right: 2 },
            { val: '7', left: 3, right: 4 },
            { val: '5', left: 5, right: 6 },
            { val: '2', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '1', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Root Sum [0..3]', value: '12', highlight: true },
      ],
    },
    {
      id: 'st-query-range',
      title: 'Query rangeSum(1, 3): 5 + 1 + 4 = 10',
      tag: 'COMPARE',
      body: [
        'Query range [1..3]. Decomposes into node [1] (val 5) and interval node [2..3] (val 5).',
        'Total sum = 5 + 5 = 10. Found in O(log n) time by inspecting only 2 nodes instead of 3.',
      ],
      pseudoLines: [4, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '12', left: 1, right: 2 },
            { val: '7', left: 3, right: 4 },
            { val: '5', left: 5, right: 6 },
            { val: '2', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '1', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [4, 2],
        },
      },
      insightValues: [
        { label: 'Queried Range', value: '[1..3]' },
        { label: 'Computed Sum', value: '5 + 5 = 10', highlight: true },
      ],
    },
    {
      id: 'st-point-update',
      title: 'Point Update: arr[2] changed from 1 to 6',
      tag: 'SWAP',
      body: [
        'Update arr[2] = 6. We update leaf node [2] from 1 to 6.',
        'Only ancestors along the path to the root need updating: node [2..3] and root [0..3].',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '17', left: 1, right: 2 },
            { val: '7', left: 3, right: 4 },
            { val: '10', left: 5, right: 6 },
            { val: '2', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [5, 2, 0],
        },
      },
      insightValues: [
        { label: 'Updated Leaf', value: '6' },
        { label: 'Updated Parent', value: '6 + 4 = 10' },
        { label: 'Updated Root', value: '7 + 10 = 17', highlight: true },
      ],
    },
    {
      id: 'st-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Segment trees execute both range queries and point updates in O(log n) time with O(n) space.',
        'Common Pitfall: Memory allocation. Storing a segment tree in an array requires up to 4n size to avoid index out-of-bounds errors on complete binary representation.',
      ],
      pseudoLines: [1, 2, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '17', left: 1, right: 2 },
            { val: '7', left: 3, right: 4 },
            { val: '10', left: 5, right: 6 },
            { val: '2', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '6', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Range Query Time', value: 'O(log n)', highlight: true },
        { label: 'Point Update Time', value: 'O(log n)', highlight: true },
        { label: 'Tree Array Size', value: '4n' },
      ],
    },
  ],
};

// ── 7. LOWEST COMMON ANCESTOR ───────────────────────────────────────────────
const lowestCommonAncestor: LessonDef = {
  id: 'lowest-common-ancestor',
  chapterId: 6,
  lessonIdx: 7,
  totalInChapter: 8,
  title: 'Lowest Common Ancestor',
  insightLabel: 'LCA Subtree Split',
  pseudocode: [
    'function lowestCommonAncestor(root, p, q):',
    '    if root == null or root == p or root == q:',
    '        return root',
    '    left = lowestCommonAncestor(root.left, p, q)',
    '    right = lowestCommonAncestor(root.right, p, q)',
    '    if left != null and right != null:',
    '        return root // split point = LCA!',
    '    return left != null ? left : right',
  ],
  steps: [
    {
      id: 'lca-setup',
      title: 'Goal & Sample Input: Deepest Shared Ancestor',
      tag: 'SETUP',
      body: [
        'The Lowest Common Ancestor (LCA) of two nodes p and q is the deepest node in the tree that has both p and q as descendants.',
        'We find LCA(6, 2) and LCA(6, 1) in a binary tree rooted at Node 3.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '3', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '1', left: 5, right: 6 },
            { val: '6', left: null, right: null },
            { val: '2', left: null, right: null },
            { val: '0', left: null, right: null },
            { val: '8', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Root', value: 'Node 3' },
        { label: 'Query 1', value: 'LCA(6, 2)' },
        { label: 'Query 2', value: 'LCA(6, 1)' },
      ],
    },
    {
      id: 'lca-target-highlight',
      title: 'Target Nodes p=6 and q=2',
      tag: 'VISIT',
      body: [
        'Highlight p = Node 6 and q = Node 2. Both nodes reside within the left subtree of root 3, underneath Node 5.',
      ],
      pseudoLines: [4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '3', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '1', left: 5, right: 6 },
            { val: '6', left: null, right: null },
            { val: '2', left: null, right: null },
            { val: '0', left: null, right: null },
            { val: '8', left: null, right: null },
          ],
          highlighted: [3, 4],
        },
      },
      insightValues: [
        { label: 'Target p', value: 'Node 6' },
        { label: 'Target q', value: 'Node 2' },
      ],
    },
    {
      id: 'lca-search-left-right',
      title: 'Recursion at Node 5: Left returns 6, Right returns 2',
      tag: 'COMPARE',
      body: [
        'At Node 5: left recursive call finds Node 6. Right recursive call finds Node 2.',
        'Both left != null and right != null evaluate true at Node 5!',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '3', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '1', left: 5, right: 6 },
            { val: '6', left: null, right: null },
            { val: '2', left: null, right: null },
            { val: '0', left: null, right: null },
            { val: '8', left: null, right: null },
          ],
          highlighted: [1, 3, 4],
        },
      },
      insightValues: [
        { label: 'left search', value: 'Node 6' },
        { label: 'right search', value: 'Node 2' },
        { label: 'Split Condition', value: 'Met at Node 5', highlight: true },
      ],
    },
    {
      id: 'lca-found-5',
      title: 'LCA(6, 2) = Node 5',
      tag: 'FOUND',
      body: [
        'Since both subtrees returned non-null, Node 5 is the split point and the Lowest Common Ancestor of 6 and 2!',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '3', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '1', left: 5, right: 6 },
            { val: '6', left: null, right: null },
            { val: '2', left: null, right: null },
            { val: '0', left: null, right: null },
            { val: '8', left: null, right: null },
          ],
          highlighted: [1],
        },
      },
      insightValues: [
        { label: 'LCA(6, 2)', value: 'Node 5', highlight: true },
      ],
    },
    {
      id: 'lca-query-6-1',
      title: 'Query 2: LCA(6, 1) Across Subtrees',
      tag: 'COMPARE',
      body: [
        'Now consider p = 6 and q = 1. Node 6 is in the left subtree of root 3. Node 1 is the right child of root 3.',
        'At root 3: left recursive call returns 6. Right recursive call returns 1.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '3', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '1', left: 5, right: 6 },
            { val: '6', left: null, right: null },
            { val: '2', left: null, right: null },
            { val: '0', left: null, right: null },
            { val: '8', left: null, right: null },
          ],
          highlighted: [3, 2],
        },
      },
      insightValues: [
        { label: 'Left return', value: 'Node 6' },
        { label: 'Right return', value: 'Node 1' },
      ],
    },
    {
      id: 'lca-found-3',
      title: 'LCA(6, 1) = Root Node 3',
      tag: 'FOUND',
      body: [
        'Because left != null and right != null at Root 3, Root 3 is the Lowest Common Ancestor of 6 and 1.',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '3', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '1', left: 5, right: 6 },
            { val: '6', left: null, right: null },
            { val: '2', left: null, right: null },
            { val: '0', left: null, right: null },
            { val: '8', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'LCA(6, 1)', value: 'Node 3', highlight: true },
      ],
    },
    {
      id: 'lca-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'LCA runs in a single O(n) post-order pass with O(h) recursion stack space.',
        'Common Pitfall: Assuming both p and q exist in the tree. The standard algorithm returns a single found node even if the second node does not exist; verify presence if not guaranteed.',
      ],
      pseudoLines: [1, 2, 6, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '3', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '1', left: 5, right: 6 },
            { val: '6', left: null, right: null },
            { val: '2', left: null, right: null },
            { val: '0', left: null, right: null },
            { val: '8', left: null, right: null },
          ],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n) single pass', highlight: true },
        { label: 'Space Complexity', value: 'O(h) call stack' },
        { label: 'BST Shortcut', value: 'O(h) without DFS' },
      ],
    },
  ],
};

// ── 8. SERIALIZE & DESERIALIZE TREE ─────────────────────────────────────────
const serializeTree: LessonDef = {
  id: 'serialize-tree',
  chapterId: 6,
  lessonIdx: 8,
  totalInChapter: 8,
  title: 'Serialize & Deserialize Tree',
  insightLabel: 'Pre-Order Stream Tokens',
  pseudocode: [
    '// Serialization:',
    'function serialize(root):',
    '    if root == null: return "#"',
    '    return root.val + "," + serialize(root.left) + "," + serialize(root.right)',
    '',
    '// Deserialization:',
    'function deserialize(tokens):',
    '    val = tokens.dequeue()',
    '    if val == "#": return null',
    '    node = new TreeNode(val)',
    '    node.left = deserialize(tokens)',
    '    node.right = deserialize(tokens)',
    '    return node',
  ],
  steps: [
    {
      id: 'ser-setup',
      title: 'Goal & Sample Input: Pointer Persistence',
      tag: 'SETUP',
      body: [
        'Trees exist in memory as non-contiguous pointer graphs. To save a tree to disk or send it across a network, we must serialize it into a string and reconstruct it.',
        'We serialize a tree with Root 1, left child 2, and right child 3 (having right child 4). We use pre-order traversal with "#" for null pointers.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: null, right: null },
            { val: '3', left: null, right: 3 },
            { val: '4', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Null Sentinel', value: '"#"' },
        { label: 'Delimiter', value: '","' },
      ],
    },
    {
      id: 'ser-encode-root-left',
      title: 'Serialize Root 1 and Left Child 2',
      tag: 'PUSH',
      body: [
        'Visit Root 1 -> string starts "1,". Go to left child 2 -> append "2,".',
        'Node 2 has two null children -> append "#,#". Stream so far: "1,2,#,#,".',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: null, right: null },
            { val: '3', left: null, right: 3 },
            { val: '4', left: null, right: null },
          ],
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Current Stream', value: '"1,2,#,#,"', highlight: true },
      ],
    },
    {
      id: 'ser-encode-right',
      title: 'Serialize Right Subtree: Node 3 and 4',
      tag: 'PUSH',
      body: [
        'Visit Node 3 -> append "3,". Left child is null -> append "#,".',
        'Visit right child 4 -> append "4,#,#". Complete serialized string: "1,2,#,#,3,#,4,#,#".',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: null, right: null },
            { val: '3', left: null, right: 3 },
            { val: '4', left: null, right: null },
          ],
          highlighted: [2, 3],
        },
      },
      insightValues: [
        { label: 'Final Serialized String', value: '"1,2,#,#,3,#,4,#,#"', highlight: true },
      ],
    },
    {
      id: 'deser-dequeue-root',
      title: 'Deserialization: Dequeue "1" as Root',
      tag: 'MOVE',
      body: [
        'To reconstruct, split the string into a queue of tokens.',
        'Dequeue "1". Since it is not "#", create TreeNode(1). Recursively build left and right subtrees.',
      ],
      pseudoLines: [7, 8, 9, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '1', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Dequeued', value: '"1"' },
        { label: 'Created', value: 'Root 1' },
      ],
    },
    {
      id: 'deser-build-left',
      title: 'Reconstruct Left Child: Node 2',
      tag: 'PUSH',
      body: [
        'Dequeue "2" -> create Node 2 as left child of 1.',
        'Next two tokens are "#" and "#" -> set node2.left = null and node2.right = null.',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: null },
            { val: '2', left: null, right: null },
          ],
          highlighted: [1],
        },
      },
      insightValues: [
        { label: 'Built', value: 'Node 2 (leaves null)' },
      ],
    },
    {
      id: 'deser-build-right',
      title: 'Reconstruct Right Subtree: Node 3 and 4',
      tag: 'PUSH',
      body: [
        'Dequeue "3" -> create Node 3 as right child of 1.',
        'Dequeue "#" -> node3.left = null. Dequeue "4" -> create Node 4 as right child of 3.',
        'Dequeue "#", "#" -> node4 leaves null. Tree reconstruction is complete!',
      ],
      pseudoLines: [12],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: null, right: null },
            { val: '3', left: null, right: 3 },
            { val: '4', left: null, right: null },
          ],
          highlighted: [2, 3],
        },
      },
      insightValues: [
        { label: 'Reconstructed', value: 'Identical Tree', highlight: true },
      ],
    },
    {
      id: 'ser-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Both serialization and deserialization run in strictly O(n) time and O(n) space.',
        'Common Pitfall: Omitting null sentinels. Without explicit null markers (like "#"), a single traversal sequence cannot uniquely reconstruct a binary tree.',
      ],
      pseudoLines: [2, 4, 7, 13],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '2', left: null, right: null },
            { val: '3', left: null, right: 3 },
            { val: '4', left: null, right: null },
          ],
          highlighted: [0, 1, 2, 3],
        },
      },
      insightValues: [
        { label: 'Serialization Time', value: 'O(n)' },
        { label: 'Deserialization Time', value: 'O(n)' },
        { label: 'Null Marker Necessity', value: 'Guarantees uniqueness', highlight: true },
      ],
    },
  ],
};

// ── EXECUTE FILE GENERATION ──────────────────────────────────────────────────
const lessonsDir = path.resolve(process.cwd(), 'src/lessons');

function writeLesson(lesson: LessonDef) {
  const filePath = path.join(lessonsDir, `${lesson.id}.ts`);
  const content = `import type { LessonDef } from '../types';\n\nconst lesson: LessonDef = ${JSON.stringify(lesson, null, 2)};\n\nexport default lesson;\n`;
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Generated and updated ${lesson.id}.ts (${lesson.steps.length} steps)`);
}

writeLesson(binaryTrees);
writeLesson(bst);
writeLesson(treeTraversals);
writeLesson(avlTrees);
writeLesson(trie);
writeLesson(segmentTree);
writeLesson(lowestCommonAncestor);
writeLesson(serializeTree);

console.log('Chapter 6 Trees successfully generated.');
