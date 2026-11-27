import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. DP INTRO ──────────────────────────────────────────────────────────────
const dpIntro: LessonDef = {
  id: 'dp-intro',
  chapterId: 12,
  lessonIdx: 1,
  totalInChapter: 8,
  title: 'DP Introduction',
  insightLabel: 'Overlapping Subproblems',
  pseudocode: [
    'function fibMemo(n, memo = {}):',
    '    if n in memo: return memo[n] // 1. Cache hit',
    '    if n <= 1: return n',
    '    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo)',
    '    return memo[n]               // 2. Cache store',
  ],
  steps: [
    {
      id: 'dpi-goal',
      title: 'Goal: Eliminate Exponential Redundant Work',
      tag: 'SETUP',
      body: [
        'Dynamic Programming (DP) is an optimization technique that solves problems by breaking them down into overlapping subproblems and remembering their solutions.',
        'Naive recursive Fibonacci F(5) makes 15 calls: F(3) is recomputed twice, F(2) three times, and F(1) five times! The recursion tree explodes at O(2^n).',
        'DP stores intermediate answers in a memoization cache or tabulation table, reducing work to O(n).',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            ['?', '?', '?', '?', '?', '?'],
          ],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Target', value: 'F(5)' },
        { label: 'Naive Calls', value: '15 calls (O(2ⁿ))' },
        { label: 'DP Calls', value: '6 states (O(n))', highlight: true },
      ],
    },
    {
      id: 'dpi-base',
      title: 'Base Cases: memo[0] = 0, memo[1] = 1',
      tag: 'DP',
      body: [
        'Base cases are known directly without computation: F(0) = 0 and F(1) = 1.',
        'We store them into our memo array: memo[0] = 0, memo[1] = 1.',
      ],
      pseudoLines: [3],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, '?', '?', '?', '?'],
          ],
          highlighted: [[0, 0], [0, 1]],
        },
      },
      insightValues: [
        { label: 'memo[0]', value: '0' },
        { label: 'memo[1]', value: '1' },
      ],
    },
    {
      id: 'dpi-f2',
      title: 'Solve Subproblem F(2): memo[1] + memo[0] = 1',
      tag: 'DP',
      body: [
        'To compute F(2), we look up memo[1] (1) and memo[0] (0):',
        'F(2) = 1 + 0 = 1. We store memo[2] = 1.',
        'Any future call requiring F(2) will return in O(1) time directly from the cache.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, '?', '?', '?'],
          ],
          highlighted: [[0, 2]],
        },
      },
      insightValues: [
        { label: 'memo[2]', value: '1', highlight: true },
        { label: 'Subproblems Solved', value: '3 / 6' },
      ],
    },
    {
      id: 'dpi-f3',
      title: 'Solve Subproblem F(3): memo[2] + memo[1] = 2',
      tag: 'DP',
      body: [
        'F(3) requires F(2) and F(1). Both are already computed!',
        'F(3) = memo[2] + memo[1] = 1 + 1 = 2. Store memo[3] = 2.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, '?', '?'],
          ],
          highlighted: [[0, 3]],
        },
      },
      insightValues: [
        { label: 'memo[3]', value: '2', highlight: true },
        { label: 'Subproblems Solved', value: '4 / 6' },
      ],
    },
    {
      id: 'dpi-f4',
      title: 'Solve Subproblem F(4): memo[3] + memo[2] = 3',
      tag: 'DP',
      body: [
        'F(4) requires F(3) and F(2). Both lookups take O(1) constant time.',
        'F(4) = 2 + 1 = 3. Store memo[4] = 3.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 3, '?'],
          ],
          highlighted: [[0, 4]],
        },
      },
      insightValues: [
        { label: 'memo[4]', value: '3', highlight: true },
        { label: 'Subproblems Solved', value: '5 / 6' },
      ],
    },
    {
      id: 'dpi-f5',
      title: 'Solve Target F(5): memo[4] + memo[3] = 5',
      tag: 'FOUND',
      body: [
        'Final state F(5) combines memo[4] (3) and memo[3] (2):',
        'F(5) = 3 + 2 = 5. Store memo[5] = 5. All subproblems required for F(5) are complete!',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 3, 5],
          ],
          highlighted: [[0, 5]],
        },
      },
      insightValues: [
        { label: 'Target F(5)', value: '5', highlight: true },
        { label: 'Status', value: 'Solved' },
      ],
    },
    {
      id: 'dpi-done',
      title: 'Two Pillars of DP & Complexity',
      tag: 'DONE',
      body: [
        'Two Conditions for DP to Apply:',
        '1. Overlapping Subproblems: The same subproblems are solved multiple times.',
        '2. Optimal Substructure: An optimal solution to the problem can be constructed from optimal solutions to its subproblems.',
        'Top-down (memoization) starts at the target and recurses down as needed. Bottom-up (tabulation) fills an iterative table from base cases up.',
      ],
      pseudoLines: [1, 2, 3, 4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 3, 5],
          ],
          highlighted: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5]],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(n)' },
        { label: 'Pillars', value: 'Subproblems + Substructure', highlight: true },
      ],
    },
  ],
};

// ── 2. FIBONACCI WITH DP ─────────────────────────────────────────────────────
const fibonacciDp: LessonDef = {
  id: 'fibonacci-dp',
  chapterId: 12,
  lessonIdx: 2,
  totalInChapter: 8,
  title: 'Fibonacci with DP',
  insightLabel: 'Tabulation & Space Optimization',
  pseudocode: [
    'function fibTabulated(n):',
    '    if n <= 1: return n',
    '    prev2 = 0; prev1 = 1',
    '    for i from 2 to n:',
    '        curr = prev1 + prev2',
    '        prev2 = prev1',
    '        prev1 = curr',
    '    return prev1',
  ],
  steps: [
    {
      id: 'fdp-goal',
      title: 'Goal & Iterative Tabulation: Compute F(7)',
      tag: 'SETUP',
      body: [
        'Bottom-up tabulation computes DP states sequentially in dependency order, avoiding recursion overhead and stack overflow.',
        'Target: compute F(7). Table size n + 1 = 8 cells.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, '?', '?', '?', '?', '?', '?'],
          ],
          highlighted: [[0, 0], [0, 1]],
        },
      },
      insightValues: [
        { label: 'Target', value: 'F(7)' },
        { label: 'Base dp[0]', value: '0' },
        { label: 'Base dp[1]', value: '1' },
      ],
    },
    {
      id: 'fdp-step-2-3',
      title: 'Fill dp[2] and dp[3]',
      tag: 'DP',
      body: [
        'dp[2] = dp[1] + dp[0] = 1 + 0 = 1.',
        'dp[3] = dp[2] + dp[1] = 1 + 1 = 2.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, '?', '?', '?', '?'],
          ],
          highlighted: [[0, 2], [0, 3]],
        },
      },
      insightValues: [
        { label: 'dp[2]', value: '1' },
        { label: 'dp[3]', value: '2', highlight: true },
      ],
    },
    {
      id: 'fdp-step-4-5',
      title: 'Fill dp[4] and dp[5]',
      tag: 'DP',
      body: [
        'dp[4] = dp[3] + dp[2] = 2 + 1 = 3.',
        'dp[5] = dp[4] + dp[3] = 3 + 2 = 5.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 3, 5, '?', '?'],
          ],
          highlighted: [[0, 4], [0, 5]],
        },
      },
      insightValues: [
        { label: 'dp[4]', value: '3' },
        { label: 'dp[5]', value: '5', highlight: true },
      ],
    },
    {
      id: 'fdp-step-6',
      title: 'Fill dp[6] = dp[5] + dp[4] = 8',
      tag: 'DP',
      body: [
        'dp[6] = 5 + 3 = 8. One step away from our target!',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 3, 5, 8, '?'],
          ],
          highlighted: [[0, 6]],
        },
      },
      insightValues: [
        { label: 'dp[6]', value: '8', highlight: true },
        { label: 'Remaining', value: '1 step' },
      ],
    },
    {
      id: 'fdp-step-7',
      title: 'Target Reached: dp[7] = dp[6] + dp[5] = 13',
      tag: 'FOUND',
      body: [
        'dp[7] = 8 + 5 = 13. The 7th Fibonacci number is 13.',
        'All 8 cells are filled iteratively in exactly 7 addition operations.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 3, 5, 8, 13],
          ],
          highlighted: [[0, 7]],
        },
      },
      insightValues: [
        { label: 'F(7)', value: '13', highlight: true },
        { label: 'Total Additions', value: '6' },
      ],
    },
    {
      id: 'fdp-space-opt',
      title: 'O(1) Space Optimization Trick',
      tag: 'DP',
      body: [
        'Observe that to calculate dp[i], we only ever need dp[i - 1] and dp[i - 2]. Older values (dp[i - 3], etc.) are never referenced again!',
        'Therefore, we can replace the entire array of size n with just two integer variables: prev1 and prev2.',
        'This reduces space complexity from O(n) to O(1) auxiliary memory.',
      ],
      pseudoLines: [3, 4, 5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: ['prev2: 5', 'prev1: 8', 'curr: 13'],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Array Space', value: 'O(n)' },
        { label: 'Optimized Space', value: 'O(1) memory', highlight: true },
      ],
    },
    {
      id: 'fdp-done',
      title: 'Complexity & Matrix Exponentiation',
      tag: 'DONE',
      body: [
        'Tabulation Complexity: Time O(n), Space O(1).',
        'Advanced Frontier: Using matrix exponentiation on [[1, 1], [1, 0]]^n, Fibonacci can be solved in O(log n) time using binary exponentiation.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 3, 5, 8, 13],
          ],
          highlighted: [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7]],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(1)' },
        { label: 'Logarithmic Matrix', value: 'O(log n)' },
      ],
    },
  ],
};

// ── 3. 0/1 KNAPSACK ──────────────────────────────────────────────────────────
const knapsack: LessonDef = {
  id: 'knapsack',
  chapterId: 12,
  lessonIdx: 3,
  totalInChapter: 8,
  title: '0/1 Knapsack',
  insightLabel: '2D Capacity Table',
  pseudocode: [
    'function knapsack(weights, values, W):',
    '    dp = table of size (N + 1) × (W + 1), initialized to 0',
    '    for i from 1 to N:',
    '        for w from 0 to W:',
    '            if weights[i - 1] <= w:',
    '                dp[i][w] = max(dp[i - 1][w], values[i - 1] + dp[i - 1][w - weights[i - 1]])',
    '            else: dp[i][w] = dp[i - 1][w]',
    '    return dp[N][W]',
  ],
  steps: [
    {
      id: 'ks-goal',
      title: 'Goal & Sample Input: 3 Items, Capacity W = 5',
      tag: 'SETUP',
      body: [
        'Given items with given weights and values, find the subset of items that maximizes total value without exceeding bag capacity W.',
        'Items (1-indexed):',
        '• Item 1: wt = 2, val = $3',
        '• Item 2: wt = 3, val = $4',
        '• Item 3: wt = 4, val = $5',
        'Capacity W = 5. Table rows = items 0..3, columns = capacity 0..5.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
          ],
          highlighted: [[0, 0]],
        },
      },
      insightValues: [
        { label: 'Capacity W', value: '5' },
        { label: 'Items', value: '3' },
        { label: 'Max Possible', value: 'Unknown' },
      ],
    },
    {
      id: 'ks-row1',
      title: 'Consider Item 1 (wt: 2, val: 3)',
      tag: 'DP',
      body: [
        'For capacity w < 2, Item 1 cannot fit: dp[1][w] = dp[0][w] = 0.',
        'For w >= 2, we can include Item 1: value is 3 + dp[0][w - 2] = 3.',
        'Row 1 becomes: [0, 0, 3, 3, 3, 3].',
      ],
      pseudoLines: [3, 4, 5, 6],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 3, 3, 3, 3],
            [0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0],
          ],
          highlighted: [[1, 2], [1, 3], [1, 4], [1, 5]],
        },
      },
      insightValues: [
        { label: 'Item 1', value: 'wt: 2, val: $3' },
        { label: 'dp[1][5]', value: '$3' },
      ],
    },
    {
      id: 'ks-row2',
      title: 'Consider Item 2 (wt: 3, val: 4)',
      tag: 'DP',
      body: [
        'For w = 3: max(dp[1][3] = 3, val 4 + dp[1][0] = 4) = 4.',
        'For w = 5: item 2 fits along with leftover capacity 5 - 3 = 2!',
        'dp[2][5] = max(dp[1][5] = 3, val 4 + dp[1][2] = 4 + 3 = 7) = $7!',
        'Row 2 becomes: [0, 0, 3, 4, 4, 7].',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 3, 3, 3, 3],
            [0, 0, 3, 4, 4, 7],
            [0, 0, 0, 0, 0, 0],
          ],
          highlighted: [[2, 3], [2, 5]],
        },
      },
      insightValues: [
        { label: 'Item 2', value: 'wt: 3, val: $4' },
        { label: 'dp[2][5]', value: '$7 (Items 1+2)', highlight: true },
      ],
    },
    {
      id: 'ks-row3',
      title: 'Consider Item 3 (wt: 4, val: 5)',
      tag: 'DP',
      body: [
        'For w = 4: max(dp[2][4] = 4, val 5 + dp[2][0] = 5) = 5.',
        'For w = 5: max(dp[2][5] = 7, val 5 + dp[2][1] = 5 + 0 = 5) = 7.',
        'Item 3 alone gives $5, but taking Items 1 + 2 gives $7, so taking Item 3 at capacity 5 is rejected.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 3, 3, 3, 3],
            [0, 0, 3, 4, 4, 7],
            [0, 0, 3, 4, 5, 7],
          ],
          highlighted: [[3, 4], [3, 5]],
        },
      },
      insightValues: [
        { label: 'Item 3', value: 'wt: 4, val: $5' },
        { label: 'dp[3][5]', value: '$7', highlight: true },
      ],
    },
    {
      id: 'ks-backtrack',
      title: 'Backtrack Solution: Items 1 and 2 Chosen',
      tag: 'FOUND',
      body: [
        'Traceback to identify selected items:',
        '• At (3, 5): dp[3][5] == dp[2][5] == 7 -> Item 3 was NOT taken.',
        '• At (2, 5): dp[2][5] (7) != dp[1][5] (3) -> Item 2 WAS taken! Remaining capacity = 5 - 3 = 2.',
        '• At (1, 2): dp[1][2] (3) != dp[0][2] (0) -> Item 1 WAS taken! Remaining capacity = 2 - 2 = 0.',
        'Optimal subset: {Item 1, Item 2} with total weight 5 and total value $7.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0, 0, 0],
            [0, 0, 3, 3, 3, 3],
            [0, 0, 3, 4, 4, 7],
            [0, 0, 3, 4, 5, 7],
          ],
          highlighted: [[1, 2], [2, 5], [3, 5]],
        },
      },
      insightValues: [
        { label: 'Selected Items', value: '{Item 1, Item 2}', highlight: true },
        { label: 'Total Weight', value: '5 / 5' },
        { label: 'Total Value', value: '$7' },
      ],
    },
    {
      id: 'ks-space-opt',
      title: '1D Array Space Optimization',
      tag: 'DP',
      body: [
        'Because row i depends only on row i - 1, we can use a single 1D array of size W + 1.',
        'Crucial requirement: iterate capacity w BACKWARDS from W down to weight[i]! If we iterated forward, we would reuse the same item multiple times (solving Unbounded Knapsack instead of 0/1 Knapsack).',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 3, 4, 5, 7],
          ],
          highlighted: [[0, 2], [0, 3], [0, 4], [0, 5]],
        },
      },
      insightValues: [
        { label: '1D Table Size', value: 'W + 1 = 6' },
        { label: 'Iteration Order', value: 'Backwards (W -> wt)', highlight: true },
      ],
    },
    {
      id: 'ks-done',
      title: 'Pseudo-Polynomial Complexity',
      tag: 'DONE',
      body: [
        'Time Complexity: O(N × W). Space Complexity: O(W) using the 1D backward trick.',
        'Note on NP-Completeness: Knapsack is NP-hard. O(N × W) is pseudo-polynomial because W is a numeric value whose input size in bits is log(W). If W is exponentially large (e.g. 2^64), DP becomes impractical and branch-and-bound or approximation schemes (FPTAS) are used.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 3, 4, 5, 7],
          ],
          highlighted: [[0, 5]],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(N × W)' },
        { label: 'Space Complexity', value: 'O(W)' },
        { label: 'Class', value: 'Pseudo-Polynomial' },
      ],
    },
  ],
};

// ── 4. LONGEST COMMON SUBSEQUENCE ───────────────────────────────────────────
const lcs: LessonDef = {
  id: 'longest-common-subsequence',
  chapterId: 12,
  lessonIdx: 4,
  totalInChapter: 8,
  title: 'Longest Common Subsequence',
  insightLabel: '2D Match Grid',
  pseudocode: [
    'function lcs(s1, s2):',
    '    m = s1.length; n = s2.length',
    '    dp = table of size (m + 1) × (n + 1), initialized to 0',
    '    for i from 1 to m:',
    '        for j from 1 to n:',
    '            if s1[i - 1] == s2[j - 1]:',
    '                dp[i][j] = 1 + dp[i - 1][j - 1] // Match: diagonal + 1',
    '            else:',
    '                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) // Mismatch: max(top, left)',
    '    return dp[m][n]',
  ],
  steps: [
    {
      id: 'lcs-goal',
      title: 'Goal & Sample Input: "ABCDE" vs "ACE"',
      tag: 'SETUP',
      body: [
        'A subsequence is derived by deleting zero or more characters without changing the relative order of remaining characters.',
        'Sample strings: s1 = "ABCDE" (m = 5) and s2 = "ACE" (n = 3).',
        'We construct an (m+1) × (n+1) = 6×4 grid with row 0 and col 0 initialized to 0.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
          ],
          highlighted: [[0, 0]],
        },
      },
      insightValues: [
        { label: 's1', value: '"ABCDE"' },
        { label: 's2', value: '"ACE"' },
        { label: 'Grid Size', value: '6×4' },
      ],
    },
    {
      id: 'lcs-match-a',
      title: 'Match \'A\': dp[1][1] = 1 + dp[0][0] = 1',
      tag: 'DP',
      body: [
        'At i=1 (\'A\') and j=1 (\'A\'): characters match!',
        'dp[1][1] = 1 + dp[0][0] = 1 + 0 = 1. Characters propagating to the right in row 1 carry this value.',
        'Row 1 becomes [0, 1, 1, 1].',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0],
            [0, 1, 1, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
          ],
          highlighted: [[1, 1]],
        },
      },
      insightValues: [
        { label: 'Matched', value: '\'A\'' },
        { label: 'Current LCS', value: '1 ("A")', highlight: true },
      ],
    },
    {
      id: 'lcs-skip-b',
      title: 'Mismatch \'B\' at Row 2',
      tag: 'DP',
      body: [
        'At i=2 (\'B\'): \'B\' does not match any character in "ACE".',
        'At each cell, dp[2][j] = max(dp[1][j], dp[2][j-1]). Values from row 1 copy down.',
        'Row 2 becomes [0, 1, 1, 1].',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0],
            [0, 1, 1, 1],
            [0, 1, 1, 1],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
          ],
          highlighted: [[2, 1], [2, 2], [2, 3]],
        },
      },
      insightValues: [
        { label: 'Row 2 (\'B\')', value: 'No match' },
        { label: 'Carried Value', value: '1' },
      ],
    },
    {
      id: 'lcs-match-c',
      title: 'Match \'C\': dp[3][2] = 1 + dp[2][1] = 2',
      tag: 'DP',
      body: [
        'At i=3 (\'C\') and j=2 (\'C\'): characters match!',
        'dp[3][2] = 1 + dp[2][1] = 1 + 1 = 2! Subsequence "AC" has length 2.',
        'Row 3 becomes [0, 1, 2, 2].',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0],
            [0, 1, 1, 1],
            [0, 1, 1, 1],
            [0, 1, 2, 2],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
          ],
          highlighted: [[3, 2]],
        },
      },
      insightValues: [
        { label: 'Matched', value: '\'C\'' },
        { label: 'Current LCS', value: '2 ("AC")', highlight: true },
      ],
    },
    {
      id: 'lcs-match-e',
      title: 'Row 4 (\'D\') & Match \'E\' at Row 5',
      tag: 'DP',
      body: [
        'Row 4 (\'D\') mismatches and copies values: [0, 1, 2, 2].',
        'At i=5 (\'E\') and j=3 (\'E\'): characters match!',
        'dp[5][3] = 1 + dp[4][2] = 1 + 2 = 3! Subsequence "ACE" has length 3.',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0],
            [0, 1, 1, 1],
            [0, 1, 1, 1],
            [0, 1, 2, 2],
            [0, 1, 2, 2],
            [0, 1, 2, 3],
          ],
          highlighted: [[5, 3]],
        },
      },
      insightValues: [
        { label: 'Matched', value: '\'E\'' },
        { label: 'Final LCS Length', value: '3', highlight: true },
      ],
    },
    {
      id: 'lcs-traceback',
      title: 'Traceback: Reconstruct "ACE"',
      tag: 'FOUND',
      body: [
        'Traceback starting from dp[5][3] = 3:',
        '• (5, 3): s1[4] == s2[2] == \'E\' -> Append \'E\', move to (4, 2).',
        '• (4, 2): s1[3] (\'D\') != s2[1] (\'C\'), dp[4][2] == dp[3][2] -> Move up to (3, 2).',
        '• (3, 2): s1[2] == s2[1] == \'C\' -> Append \'C\', move to (2, 1).',
        '• (2, 1): Move up to (1, 1).',
        '• (1, 1): s1[0] == s2[0] == \'A\' -> Append \'A\', move to (0, 0).',
        'Reversed sequence = "ACE".',
      ],
      pseudoLines: [10],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0],
            [0, 1, 1, 1],
            [0, 1, 1, 1],
            [0, 1, 2, 2],
            [0, 1, 2, 2],
            [0, 1, 2, 3],
          ],
          highlighted: [[1, 1], [3, 2], [5, 3]],
        },
      },
      insightValues: [
        { label: 'LCS String', value: '"ACE"', highlight: true },
        { label: 'Length', value: '3' },
      ],
    },
    {
      id: 'lcs-done',
      title: 'Complexity & Practical Applications',
      tag: 'DONE',
      body: [
        'Time Complexity: O(m × n). Space Complexity: O(m × n) full table, or O(min(m, n)) space using two alternating rows if only the length is needed.',
        'Real-World Applications:',
        '• git diff: finds minimum line edits between revisions.',
        '• DNA sequencing: compares genetic alignment across genomes.',
      ],
      pseudoLines: [10],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 0, 0, 0],
            [0, 1, 1, 1],
            [0, 1, 1, 1],
            [0, 1, 2, 2],
            [0, 1, 2, 2],
            [0, 1, 2, 3],
          ],
          highlighted: [[5, 3]],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(m × n)' },
        { label: 'Space Complexity', value: 'O(m × n)' },
        { label: 'Core Use Case', value: 'Diffing & DNA Alignment', highlight: true },
      ],
    },
  ],
};

// ── 5. LONGEST INCREASING SUBSEQUENCE ─────────────────────────────────────────
const lis: LessonDef = {
  id: 'longest-increasing-subsequence',
  chapterId: 12,
  lessonIdx: 5,
  totalInChapter: 8,
  title: 'Longest Increasing Subsequence',
  insightLabel: 'Subsequence Endings',
  pseudocode: [
    'function lis(nums):',
    '    n = nums.length',
    '    dp = array of size n, filled with 1',
    '    for i from 1 to n - 1:',
    '        for j from 0 to i - 1:',
    '            if nums[j] < nums[i]:',
    '                dp[i] = max(dp[i], dp[j] + 1)',
    '    return max(dp)',
  ],
  steps: [
    {
      id: 'lis-goal',
      title: 'Goal & Sample Input: [10, 9, 2, 5, 3, 7, 101, 18]',
      tag: 'SETUP',
      body: [
        'The Longest Increasing Subsequence (LIS) problem finds the length of the longest subsequence in an array such that all elements are strictly increasing.',
        'Sample input: [10, 9, 2, 5, 3, 7, 101, 18] (length n = 8).',
        'dp[i] stores the length of the longest increasing subsequence ending at index i. Initially, every element forms an increasing subsequence of length 1 by itself: dp = [1, 1, 1, 1, 1, 1, 1, 1].',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 1, 1, 1, 1, 1, 1, 1],
          ],
          highlighted: [[0, 0]],
        },
      },
      insightValues: [
        { label: 'Array Length', value: '8' },
        { label: 'Base dp', value: 'All 1s' },
        { label: 'Target', value: 'max(dp)' },
      ],
    },
    {
      id: 'lis-idx-3',
      title: 'Index 3 (num 5): dp[3] = max(1, dp[2] + 1) = 2',
      tag: 'DP',
      body: [
        'Indices 0 (10) and 1 (9) have no smaller preceding elements.',
        'At index 2 (val 2): no smaller element.',
        'At index 3 (val 5): index 2 has val 2 < 5! dp[3] = max(1, dp[2] + 1) = 1 + 1 = 2.',
        'Subsequence ending here: [2, 5].',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 1, 1, 2, 1, 1, 1, 1],
          ],
          highlighted: [[0, 3]],
        },
      },
      insightValues: [
        { label: 'nums[3]', value: '5' },
        { label: 'dp[3]', value: '2 ([2, 5])', highlight: true },
      ],
    },
    {
      id: 'lis-idx-4',
      title: 'Index 4 (num 3): dp[4] = max(1, dp[2] + 1) = 2',
      tag: 'DP',
      body: [
        'At index 4 (val 3):',
        'Compare with index 2 (val 2): 2 < 3, so dp[4] = dp[2] + 1 = 2.',
        'Subsequence ending here: [2, 3].',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 1, 1, 2, 2, 1, 1, 1],
          ],
          highlighted: [[0, 4]],
        },
      },
      insightValues: [
        { label: 'nums[4]', value: '3' },
        { label: 'dp[4]', value: '2 ([2, 3])', highlight: true },
      ],
    },
    {
      id: 'lis-idx-5',
      title: 'Index 5 (num 7): dp[5] = max(dp[3], dp[4]) + 1 = 3',
      tag: 'DP',
      body: [
        'At index 5 (val 7):',
        'Both 5 (idx 3) and 3 (idx 4) are < 7. Both have dp = 2.',
        'dp[5] = max(dp[3] + 1, dp[4] + 1) = 2 + 1 = 3.',
        'Subsequence ending here: [2, 5, 7] or [2, 3, 7].',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 1, 1, 2, 2, 3, 1, 1],
          ],
          highlighted: [[0, 5]],
        },
      },
      insightValues: [
        { label: 'nums[5]', value: '7' },
        { label: 'dp[5]', value: '3 ([2, 3, 7])', highlight: true },
      ],
    },
    {
      id: 'lis-idx-6-7',
      title: 'Indices 6 & 7: dp[6] = 4, dp[7] = 4',
      tag: 'DP',
      body: [
        'At index 6 (val 101): 7 < 101, so dp[6] = dp[5] + 1 = 4 ([2, 3, 7, 101]).',
        'At index 7 (val 18): 7 < 18, so dp[7] = dp[5] + 1 = 4 ([2, 3, 7, 18]).',
        'All dp table values computed: [1, 1, 1, 2, 2, 3, 4, 4].',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 1, 1, 2, 2, 3, 4, 4],
          ],
          highlighted: [[0, 6], [0, 7]],
        },
      },
      insightValues: [
        { label: 'dp[6]', value: '4' },
        { label: 'dp[7]', value: '4' },
        { label: 'Max Length', value: '4', highlight: true },
      ],
    },
    {
      id: 'lis-solution',
      title: 'Solution: Max LIS Length = 4',
      tag: 'FOUND',
      body: [
        'Global max in dp is 4. One valid LIS of length 4 is [2, 3, 7, 101] (another is [2, 3, 7, 18]).',
        'Notice that elements do not need to be contiguous, only strictly increasing.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 3, 7, 101],
          highlighted: [0, 1, 2, 3],
        },
      },
      insightValues: [
        { label: 'LIS Length', value: '4', highlight: true },
        { label: 'Subsequence', value: '[2, 3, 7, 101]' },
      ],
    },
    {
      id: 'lis-done',
      title: 'Complexity & O(n log n) Patience Sorting',
      tag: 'DONE',
      body: [
        'Standard DP Complexity: Time O(n^2), Space O(n).',
        'Optimization (Patience Sorting): By maintaining the smallest tail of all increasing subsequences of various lengths in an array `tails`, we can binary search each incoming element in O(log n) time.',
        'This cuts total runtime down from O(n^2) to O(n log n).',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 1, 1, 2, 2, 3, 4, 4],
          ],
          highlighted: [[0, 6], [0, 7]],
        },
      },
      insightValues: [
        { label: 'DP Time', value: 'O(n²)' },
        { label: 'Binary Search Time', value: 'O(n log n)', highlight: true },
        { label: 'Space', value: 'O(n)' },
      ],
    },
  ],
};

// ── 6. COIN CHANGE ───────────────────────────────────────────────────────────
const coinChange: LessonDef = {
  id: 'coin-change',
  chapterId: 12,
  lessonIdx: 6,
  totalInChapter: 8,
  title: 'Coin Change',
  insightLabel: 'Min Coin Subproblem Table',
  pseudocode: [
    'function coinChange(coins, amount):',
    '    dp = array of size (amount + 1), filled with inf',
    '    dp[0] = 0',
    '    for i from 1 to amount:',
    '        for c in coins:',
    '            if i >= c:',
    '                dp[i] = min(dp[i], dp[i - c] + 1)',
    '    return dp[amount] == inf ? -1 : dp[amount]',
  ],
  steps: [
    {
      id: 'cc-goal',
      title: 'Goal & Sample Input: Target 11 with Coins [1, 2, 5]',
      tag: 'SETUP',
      body: [
        'Find the fewest number of coins needed to make up a given amount. If that amount cannot be made up by any combination of coins, return -1.',
        'Denominations: [1, 2, 5], Target amount: 11.',
        'dp[i] represents the minimum coins needed for amount i. We initialize dp[0] = 0, and all other cells to ∞.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞'],
          ],
          highlighted: [[0, 0]],
        },
      },
      insightValues: [
        { label: 'Target Amount', value: '11' },
        { label: 'Coins Available', value: '[1, 2, 5]' },
        { label: 'dp[0]', value: '0' },
      ],
    },
    {
      id: 'cc-step-1-3',
      title: 'Compute Amounts 1, 2, 3',
      tag: 'DP',
      body: [
        '• Amount 1: dp[1] = dp[1 - 1] + 1 = 1 (one 1¢ coin).',
        '• Amount 2: min(dp[1] + 1, dp[0] + 1) = 1 (one 2¢ coin).',
        '• Amount 3: min(dp[2] + 1, dp[1] + 1) = 2 (2¢ + 1¢).',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, '∞', '∞', '∞', '∞', '∞', '∞', '∞', '∞'],
          ],
          highlighted: [[0, 1], [0, 2], [0, 3]],
        },
      },
      insightValues: [
        { label: 'dp[1]', value: '1' },
        { label: 'dp[2]', value: '1' },
        { label: 'dp[3]', value: '2' },
      ],
    },
    {
      id: 'cc-step-4-5',
      title: 'Compute Amounts 4 and 5',
      tag: 'DP',
      body: [
        '• Amount 4: min(dp[3]+1, dp[2]+1) = 1 + 1 = 2 (two 2¢ coins).',
        '• Amount 5: coin 5 becomes available! min(dp[4]+1, dp[3]+1, dp[0]+1) = 0 + 1 = 1 (single 5¢ coin!).',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 2, 1, '∞', '∞', '∞', '∞', '∞', '∞'],
          ],
          highlighted: [[0, 4], [0, 5]],
        },
      },
      insightValues: [
        { label: 'dp[4]', value: '2' },
        { label: 'dp[5]', value: '1 (5¢)', highlight: true },
      ],
    },
    {
      id: 'cc-step-6-8',
      title: 'Compute Amounts 6, 7, 8',
      tag: 'DP',
      body: [
        '• dp[6] = dp[6 - 5] + 1 = dp[1] + 1 = 2 (5¢ + 1¢).',
        '• dp[7] = dp[7 - 5] + 1 = dp[2] + 1 = 2 (5¢ + 2¢).',
        '• dp[8] = dp[8 - 5] + 1 = dp[3] + 1 = 3 (5¢ + 2¢ + 1¢).',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 2, 1, 2, 2, 3, '∞', '∞', '∞'],
          ],
          highlighted: [[0, 6], [0, 7], [0, 8]],
        },
      },
      insightValues: [
        { label: 'dp[6]', value: '2' },
        { label: 'dp[7]', value: '2' },
        { label: 'dp[8]', value: '3' },
      ],
    },
    {
      id: 'cc-step-9-11',
      title: 'Compute Amounts 9, 10, 11',
      tag: 'DP',
      body: [
        '• dp[9] = dp[9 - 5] + 1 = dp[4] + 1 = 3 (5¢ + 2¢ + 2¢).',
        '• dp[10] = dp[10 - 5] + 1 = dp[5] + 1 = 2 (5¢ + 5¢!).',
        '• dp[11] = dp[11 - 5] + 1 = dp[6] + 1 = 2 + 1 = 3 (5¢ + 5¢ + 1¢).',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3],
          ],
          highlighted: [[0, 9], [0, 10], [0, 11]],
        },
      },
      insightValues: [
        { label: 'dp[10]', value: '2 (5+5)' },
        { label: 'dp[11]', value: '3 (5+5+1)', highlight: true },
      ],
    },
    {
      id: 'cc-solution',
      title: 'Optimal Coins: 3 Coins (5 + 5 + 1)',
      tag: 'FOUND',
      body: [
        'Minimum coins needed for amount 11 is 3.',
        'Coins chosen: 5¢ + 5¢ + 1¢ = 11¢.',
        'If the coin set were non-canonical (e.g. [1, 6, 7, 9, 11]), DP guarantees the true minimum whereas greedy would often choose suboptimally.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'array',
        data: {
          values: [5, 5, 1],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Coins Picked', value: '[5¢, 5¢, 1¢]', highlight: true },
        { label: 'Count', value: '3 coins' },
      ],
    },
    {
      id: 'cc-done',
      title: 'Complexity & Unreachable State Handling',
      tag: 'DONE',
      body: [
        'Time Complexity: O(amount × num_coins) — two nested loops.',
        'Space Complexity: O(amount) for the 1D dp array.',
        'Pitfall: If amount cannot be formed (e.g. amount = 7 with coins [2, 4]), dp[amount] remains ∞; the algorithm correctly returns -1.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 1, 2, 2, 1, 2, 2, 3, 3, 2, 3],
          ],
          highlighted: [[0, 11]],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(A × C)' },
        { label: 'Space Complexity', value: 'O(A)' },
        { label: 'Unreachable Handling', value: 'Returns -1 on inf' },
      ],
    },
  ],
};

// ── 7. EDIT DISTANCE ─────────────────────────────────────────────────────────
const editDistance: LessonDef = {
  id: 'edit-distance',
  chapterId: 12,
  lessonIdx: 7,
  totalInChapter: 8,
  title: 'Edit Distance',
  insightLabel: 'Levenshtein Matrix',
  pseudocode: [
    'function minDistance(word1, word2):',
    '    m = word1.length; n = word2.length',
    '    dp = table of size (m + 1) × (n + 1)',
    '    for i from 0 to m: dp[i][0] = i // deletions',
    '    for j from 0 to n: dp[0][j] = j // insertions',
    '    for i from 1 to m:',
    '        for j from 1 to n:',
    '            if word1[i - 1] == word2[j - 1]:',
    '                dp[i][j] = dp[i - 1][j - 1] // No-op',
    '            else:',
    '                dp[i][j] = 1 + min(dp[i - 1][j],    // Delete',
    '                                   dp[i][j - 1],    // Insert',
    '                                   dp[i - 1][j - 1])// Replace',
    '    return dp[m][n]',
  ],
  steps: [
    {
      id: 'ed-goal',
      title: 'Goal & Sample Input: "HORSE" -> "ROS"',
      tag: 'SETUP',
      body: [
        'Edit Distance (Levenshtein Distance) measures the minimum number of single-character operations (insert, delete, replace) required to convert word1 into word2.',
        'word1 = "HORSE" (m = 5), word2 = "ROS" (n = 3).',
        'Base cases: converting empty string to word2 requires j insertions (row 0 = [0, 1, 2, 3]); converting word1 to empty requires i deletions (col 0 = [0, 1, 2, 3, 4, 5]).',
      ],
      pseudoLines: [1, 2, 3, 4, 5],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 2, 3],
            [1, '?', '?', '?'],
            [2, '?', '?', '?'],
            [3, '?', '?', '?'],
            [4, '?', '?', '?'],
            [5, '?', '?', '?'],
          ],
          highlighted: [[0, 0], [0, 1], [0, 2], [0, 3]],
        },
      },
      insightValues: [
        { label: 'word1', value: '"HORSE"' },
        { label: 'word2', value: '"ROS"' },
        { label: 'Grid Size', value: '6×4' },
      ],
    },
    {
      id: 'ed-row1',
      title: 'Row 1 (\'H\'): Replace & Mismatches',
      tag: 'DP',
      body: [
        '• dp[1][1] (\'H\' vs \'R\'): 1 + min(insert 2, delete 1, replace 0) = 1 (Replace \'H\' with \'R\').',
        '• dp[1][2] (\'H\' vs \'O\'): 1 + min(1, 1, 1) = 2.',
        '• dp[1][3] (\'H\' vs \'S\'): 1 + min(2, 2, 2) = 3.',
        'Row 1 becomes: [1, 1, 2, 3].',
      ],
      pseudoLines: [8, 9, 10, 11, 12, 13],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 2, 3],
            [1, 1, 2, 3],
            [2, '?', '?', '?'],
            [3, '?', '?', '?'],
            [4, '?', '?', '?'],
            [5, '?', '?', '?'],
          ],
          highlighted: [[1, 1], [1, 2], [1, 3]],
        },
      },
      insightValues: [
        { label: 'Row 1', value: '\'H\'' },
        { label: 'dp[1][1]', value: '1 (Replace)', highlight: true },
      ],
    },
    {
      id: 'ed-row2',
      title: 'Row 2 (\'O\'): Match at dp[2][2]',
      tag: 'DP',
      body: [
        'At i=2 (\'O\') and j=2 (\'O\'): characters match!',
        'dp[2][2] = dp[1][1] = 1 (0 additional cost because characters match!).',
        'Row 2 becomes: [2, 2, 1, 2].',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 2, 3],
            [1, 1, 2, 3],
            [2, 2, 1, 2],
            [3, '?', '?', '?'],
            [4, '?', '?', '?'],
            [5, '?', '?', '?'],
          ],
          highlighted: [[2, 2]],
        },
      },
      insightValues: [
        { label: 'Matched', value: '\'O\' == \'O\'' },
        { label: 'dp[2][2]', value: '1 (Copy diag)', highlight: true },
      ],
    },
    {
      id: 'ed-row3',
      title: 'Row 3 (\'R\'): Match at dp[3][1]',
      tag: 'DP',
      body: [
        'At i=3 (\'R\') and j=1 (\'R\'): characters match! dp[3][1] = dp[2][0] = 2.',
        'dp[3][2] = 1 + min(2, 2, 1) = 2.',
        'dp[3][3] = 1 + min(2, 3, 1) = 2.',
        'Row 3 becomes: [3, 2, 2, 2].',
      ],
      pseudoLines: [8, 9, 10],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 2, 3],
            [1, 1, 2, 3],
            [2, 2, 1, 2],
            [3, 2, 2, 2],
            [4, '?', '?', '?'],
            [5, '?', '?', '?'],
          ],
          highlighted: [[3, 1], [3, 2], [3, 3]],
        },
      },
      insightValues: [
        { label: 'Row 3', value: '\'R\'' },
        { label: 'dp[3][3]', value: '2' },
      ],
    },
    {
      id: 'ed-row4-5',
      title: 'Rows 4 & 5: Complete Grid and dp[5][3] = 3',
      tag: 'DP',
      body: [
        'Row 4 (\'S\'): matches \'S\' at j=3! dp[4][3] = dp[3][2] = 2.',
        'Row 5 (\'E\'): final cell dp[5][3] = 1 + min(dp[4][3]=2, dp[5][2]=3, dp[4][2]=3) = 1 + 2 = 3.',
        'Target cell reached: dp[5][3] = 3.',
      ],
      pseudoLines: [8, 9, 10, 11, 12, 13],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 2, 3],
            [1, 1, 2, 3],
            [2, 2, 1, 2],
            [3, 2, 2, 2],
            [4, 3, 3, 2],
            [5, 4, 4, 3],
          ],
          highlighted: [[5, 3]],
        },
      },
      insightValues: [
        { label: 'dp[5][3]', value: '3 edits', highlight: true },
        { label: 'Table Status', value: 'Complete' },
      ],
    },
    {
      id: 'ed-traceback',
      title: 'Traceback: 3 Operations Identified',
      tag: 'FOUND',
      body: [
        'Traceback path from (5, 3) to (0, 0):',
        '1. (5, 3) -> (4, 3): Delete \'E\' from "HORSE" -> "HORS" (cost +1).',
        '2. (4, 3) -> (3, 2): Delete \'R\' from "HORS" -> "HOS" (cost +1).',
        '3. (3, 2) -> (2, 2): Match \'O\' (cost 0).',
        '4. (2, 2) -> (1, 1): Replace \'H\' with \'R\' -> "ROS" (cost +1).',
        'Total operations = 3.',
      ],
      pseudoLines: [14],
      diagramState: {
        type: 'array',
        data: {
          values: ['"HORSE"', 'replace H->R ("RORSE")', 'delete R ("ROSE")', 'delete E ("ROS")'],
          highlighted: [0, 1, 2, 3],
        },
      },
      insightValues: [
        { label: 'Total Operations', value: '3 edits', highlight: true },
        { label: 'Steps', value: 'Replace H->R, Del R, Del E' },
      ],
    },
    {
      id: 'ed-done',
      title: 'Complexity & Applications',
      tag: 'DONE',
      body: [
        'Time Complexity: O(m × n). Space Complexity: O(m × n) full matrix, or O(n) space using single previous row.',
        'Applications: Autocorrect, spellcheck fuzzy search, voice recognition phonetic string matching.',
      ],
      pseudoLines: [14],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1, 2, 3],
            [1, 1, 2, 3],
            [2, 2, 1, 2],
            [3, 2, 2, 2],
            [4, 3, 3, 2],
            [5, 4, 4, 3],
          ],
          highlighted: [[5, 3]],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(m × n)' },
        { label: 'Space Complexity', value: 'O(m × n)' },
        { label: 'Applications', value: 'NLP & Spell Checking' },
      ],
    },
  ],
};

// ── 8. MATRIX CHAIN MULTIPLICATION ──────────────────────────────────────────
const matrixChain: LessonDef = {
  id: 'matrix-chain',
  chapterId: 12,
  lessonIdx: 8,
  totalInChapter: 8,
  title: 'Matrix Chain Multiplication',
  insightLabel: 'Interval DP Table',
  pseudocode: [
    'function matrixChainOrder(p):',
    '    n = p.length - 1 // Number of matrices',
    '    m = n × n table, initialized to 0 along diagonal',
    '    for len from 2 to n:',
    '        for i from 1 to n - len + 1:',
    '            j = i + len - 1',
    '            m[i][j] = inf',
    '            for k from i to j - 1:',
    '                cost = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j]',
    '                m[i][j] = min(m[i][j], cost)',
    '    return m[1][n]',
  ],
  steps: [
    {
      id: 'mcm-goal',
      title: 'Goal & Associativity: 3 Matrices A1, A2, A3',
      tag: 'SETUP',
      body: [
        'Matrix multiplication is associative: (A × B) × C = A × (B × C). However, the order of parenthesization drastically affects the number of scalar multiplications required!',
        'Given 3 matrices with dimensions: p = [10, 30, 5, 60]:',
        '• A1 is 10×30',
        '• A2 is 30×5',
        '• A3 is 5×60',
        'Goal: find parenthesization that minimizes total scalar multiplications.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, '?', '?'],
            [0, 0, '?'],
            [0, 0, 0],
          ],
          highlighted: [[0, 0], [1, 1], [2, 2]],
        },
      },
      insightValues: [
        { label: 'Matrices', value: 'A1, A2, A3' },
        { label: 'Dimensions', value: '10×30, 30×5, 5×60' },
        { label: 'Diagonal m[i][i]', value: '0' },
      ],
    },
    {
      id: 'mcm-chain-2-12',
      title: 'Length 2: Cost m[1][2] for A1 × A2',
      tag: 'DP',
      body: [
        'Multiplying A1 (10×30) and A2 (30×5):',
        'Cost = p[0] × p[1] × p[2] = 10 × 30 × 5 = 1,500 operations.',
        'Resulting matrix (A1 A2) has dimensions 10×5. Store m[1][2] = 1,500.',
      ],
      pseudoLines: [4, 5, 6, 7, 8, 9, 10],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1500, '?'],
            [0, 0, '?'],
            [0, 0, 0],
          ],
          highlighted: [[0, 1]],
        },
      },
      insightValues: [
        { label: 'm[1][2]', value: '1,500 ops', highlight: true },
        { label: 'Split', value: 'A1 × A2' },
      ],
    },
    {
      id: 'mcm-chain-2-23',
      title: 'Length 2: Cost m[2][3] for A2 × A3',
      tag: 'DP',
      body: [
        'Multiplying A2 (30×5) and A3 (5×60):',
        'Cost = p[1] × p[2] × p[3] = 30 × 5 × 60 = 9,000 operations.',
        'Resulting matrix (A2 A3) has dimensions 30×60. Store m[2][3] = 9,000.',
      ],
      pseudoLines: [4, 5, 6, 7, 8, 9, 10],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1500, '?'],
            [0, 0, 9000],
            [0, 0, 0],
          ],
          highlighted: [[1, 2]],
        },
      },
      insightValues: [
        { label: 'm[2][3]', value: '9,000 ops', highlight: true },
        { label: 'Split', value: 'A2 × A3' },
      ],
    },
    {
      id: 'mcm-chain-3-split1',
      title: 'Length 3: Test Split k = 1: A1 × (A2 × A3)',
      tag: 'COMPARE',
      body: [
        'Now evaluate full product A1 × A2 × A3 (m[1][3]).',
        'Split k = 1: A1 × (A2 A3).',
        'Cost = m[1][1] + m[2][3] + p[0] × p[1] × p[3]',
        'Cost = 0 + 9,000 + (10 × 30 × 60) = 9,000 + 18,000 = 27,000 scalar operations.',
      ],
      pseudoLines: [8, 9, 10],
      diagramState: {
        type: 'array',
        data: {
          values: ['m[1][1]: 0', 'm[2][3]: 9000', 'mult: 18000', 'Total: 27000'],
          highlighted: [3],
        },
      },
      insightValues: [
        { label: 'Split k = 1', value: 'A1 × (A2 A3)' },
        { label: 'Cost', value: '27,000 ops' },
      ],
    },
    {
      id: 'mcm-chain-3-split2',
      title: 'Length 3: Test Split k = 2: (A1 × A2) × A3',
      tag: 'COMPARE',
      body: [
        'Split k = 2: (A1 A2) × A3.',
        'Cost = m[1][2] + m[3][3] + p[0] × p[2] × p[3]',
        'Cost = 1,500 + 0 + (10 × 5 × 60) = 1,500 + 3,000 = 4,500 operations!',
        '4,500 is 6× fewer operations than 27,000!',
      ],
      pseudoLines: [8, 9, 10],
      diagramState: {
        type: 'array',
        data: {
          values: ['m[1][2]: 1500', 'm[3][3]: 0', 'mult: 3000', 'Total: 4500'],
          highlighted: [3],
        },
      },
      insightValues: [
        { label: 'Split k = 2', value: '(A1 A2) × A3' },
        { label: 'Cost', value: '4,500 ops', highlight: true },
      ],
    },
    {
      id: 'mcm-solution',
      title: 'Optimal Choice: m[1][3] = 4,500',
      tag: 'FOUND',
      body: [
        'We store the minimum cost: m[1][3] = min(27000, 4500) = 4,500 operations, with optimal split point k = 2.',
        'Parenthesization: ((A1 × A2) × A3).',
        'By choosing the right order, we save 22,500 redundant multiplications!',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1500, 4500],
            [0, 0, 9000],
            [0, 0, 0],
          ],
          highlighted: [[0, 2]],
        },
      },
      insightValues: [
        { label: 'Optimal Cost', value: '4,500 ops', highlight: true },
        { label: 'Optimal Order', value: '((A1 A2) A3)' },
        { label: 'Speedup', value: '6× faster' },
      ],
    },
    {
      id: 'mcm-done',
      title: 'Complexity & Interval DP Paradigm',
      tag: 'DONE',
      body: [
        'Time Complexity: O(n^3) due to three nested loops (chain length l from 2 to n, starting index i, split point k).',
        'Space Complexity: O(n^2) for the n×n interval cost and split tables.',
        'Interval DP: This pattern (solving sub-intervals [i..j] by iterating over all partition boundaries k) also solves Burst Balloons, Optimal BST, and Boolean Parenthesization.',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [0, 1500, 4500],
            [0, 0, 9000],
            [0, 0, 0],
          ],
          highlighted: [[0, 1], [1, 2], [0, 2]],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n³)' },
        { label: 'Space Complexity', value: 'O(n²)' },
        { label: 'Pattern', value: 'Interval DP' },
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

writeLesson(dpIntro);
writeLesson(fibonacciDp);
writeLesson(knapsack);
writeLesson(lcs);
writeLesson(lis);
writeLesson(coinChange);
writeLesson(editDistance);
writeLesson(matrixChain);

console.log('Chapter 12 Dynamic Programming successfully generated (all 8 lessons).');
