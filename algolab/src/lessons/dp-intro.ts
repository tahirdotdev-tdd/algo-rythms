import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "dp-intro",
  "chapterId": 12,
  "lessonIdx": 1,
  "totalInChapter": 8,
  "title": "DP Introduction",
  "insightLabel": "Overlapping Subproblems",
  "pseudocode": [
    "function fibMemo(n, memo = {}):",
    "    if n in memo: return memo[n] // 1. Cache hit",
    "    if n <= 1: return n",
    "    memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo)",
    "    return memo[n]               // 2. Cache store"
  ],
  "steps": [
    {
      "id": "dpi-goal",
      "title": "Goal: Eliminate Exponential Redundant Work",
      "tag": "SETUP",
      "body": [
        "Dynamic Programming (DP) is an optimization technique that solves problems by breaking them down into overlapping subproblems and remembering their solutions.",
        "Naive recursive Fibonacci F(5) makes 15 calls: F(3) is recomputed twice, F(2) three times, and F(1) five times! The recursion tree explodes at O(2^n).",
        "DP stores intermediate answers in a memoization cache or tabulation table, reducing work to O(n)."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              "?",
              "?",
              "?",
              "?",
              "?",
              "?"
            ]
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "Target",
          "value": "F(5)"
        },
        {
          "label": "Naive Calls",
          "value": "15 calls (O(2ⁿ))"
        },
        {
          "label": "DP Calls",
          "value": "6 states (O(n))",
          "highlight": true
        }
      ]
    },
    {
      "id": "dpi-base",
      "title": "Base Cases: memo[0] = 0, memo[1] = 1",
      "tag": "DP",
      "body": [
        "Base cases are known directly without computation: F(0) = 0 and F(1) = 1.",
        "We store them into our memo array: memo[0] = 0, memo[1] = 1."
      ],
      "pseudoLines": [
        3
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              "?",
              "?",
              "?",
              "?"
            ]
          ],
          "highlighted": [
            [
              0,
              0
            ],
            [
              0,
              1
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "memo[0]",
          "value": "0"
        },
        {
          "label": "memo[1]",
          "value": "1"
        }
      ]
    },
    {
      "id": "dpi-f2",
      "title": "Solve Subproblem F(2): memo[1] + memo[0] = 1",
      "tag": "DP",
      "body": [
        "To compute F(2), we look up memo[1] (1) and memo[0] (0):",
        "F(2) = 1 + 0 = 1. We store memo[2] = 1.",
        "Any future call requiring F(2) will return in O(1) time directly from the cache."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              1,
              "?",
              "?",
              "?"
            ]
          ],
          "highlighted": [
            [
              0,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "memo[2]",
          "value": "1",
          "highlight": true
        },
        {
          "label": "Subproblems Solved",
          "value": "3 / 6"
        }
      ]
    },
    {
      "id": "dpi-f3",
      "title": "Solve Subproblem F(3): memo[2] + memo[1] = 2",
      "tag": "DP",
      "body": [
        "F(3) requires F(2) and F(1). Both are already computed!",
        "F(3) = memo[2] + memo[1] = 1 + 1 = 2. Store memo[3] = 2."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              1,
              2,
              "?",
              "?"
            ]
          ],
          "highlighted": [
            [
              0,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "memo[3]",
          "value": "2",
          "highlight": true
        },
        {
          "label": "Subproblems Solved",
          "value": "4 / 6"
        }
      ]
    },
    {
      "id": "dpi-f4",
      "title": "Solve Subproblem F(4): memo[3] + memo[2] = 3",
      "tag": "DP",
      "body": [
        "F(4) requires F(3) and F(2). Both lookups take O(1) constant time.",
        "F(4) = 2 + 1 = 3. Store memo[4] = 3."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              1,
              2,
              3,
              "?"
            ]
          ],
          "highlighted": [
            [
              0,
              4
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "memo[4]",
          "value": "3",
          "highlight": true
        },
        {
          "label": "Subproblems Solved",
          "value": "5 / 6"
        }
      ]
    },
    {
      "id": "dpi-f5",
      "title": "Solve Target F(5): memo[4] + memo[3] = 5",
      "tag": "FOUND",
      "body": [
        "Final state F(5) combines memo[4] (3) and memo[3] (2):",
        "F(5) = 3 + 2 = 5. Store memo[5] = 5. All subproblems required for F(5) are complete!"
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              1,
              2,
              3,
              5
            ]
          ],
          "highlighted": [
            [
              0,
              5
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target F(5)",
          "value": "5",
          "highlight": true
        },
        {
          "label": "Status",
          "value": "Solved"
        }
      ]
    },
    {
      "id": "dpi-done",
      "title": "Two Pillars of DP & Complexity",
      "tag": "DONE",
      "body": [
        "Two Conditions for DP to Apply:",
        "1. Overlapping Subproblems: The same subproblems are solved multiple times.",
        "2. Optimal Substructure: An optimal solution to the problem can be constructed from optimal solutions to its subproblems.",
        "Top-down (memoization) starts at the target and recurses down as needed. Bottom-up (tabulation) fills an iterative table from base cases up."
      ],
      "pseudoLines": [
        1,
        2,
        3,
        4,
        5
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              1,
              2,
              3,
              5
            ]
          ],
          "highlighted": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              0,
              4
            ],
            [
              0,
              5
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(n)"
        },
        {
          "label": "Pillars",
          "value": "Subproblems + Substructure",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
