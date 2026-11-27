import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "matrix-chain",
  "chapterId": 12,
  "lessonIdx": 8,
  "totalInChapter": 8,
  "title": "Matrix Chain Multiplication",
  "insightLabel": "Interval DP Table",
  "pseudocode": [
    "function matrixChainOrder(p):",
    "    n = p.length - 1 // Number of matrices",
    "    m = n × n table, initialized to 0 along diagonal",
    "    for len from 2 to n:",
    "        for i from 1 to n - len + 1:",
    "            j = i + len - 1",
    "            m[i][j] = inf",
    "            for k from i to j - 1:",
    "                cost = m[i][k] + m[k + 1][j] + p[i - 1] * p[k] * p[j]",
    "                m[i][j] = min(m[i][j], cost)",
    "    return m[1][n]"
  ],
  "steps": [
    {
      "id": "mcm-goal",
      "title": "Goal & Associativity: 3 Matrices A1, A2, A3",
      "tag": "SETUP",
      "body": [
        "Matrix multiplication is associative: (A × B) × C = A × (B × C). However, the order of parenthesization drastically affects the number of scalar multiplications required!",
        "Given 3 matrices with dimensions: p = [10, 30, 5, 60]:",
        "• A1 is 10×30",
        "• A2 is 30×5",
        "• A3 is 5×60",
        "Goal: find parenthesization that minimizes total scalar multiplications."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              "?",
              "?"
            ],
            [
              0,
              0,
              "?"
            ],
            [
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              0,
              0
            ],
            [
              1,
              1
            ],
            [
              2,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Matrices",
          "value": "A1, A2, A3"
        },
        {
          "label": "Dimensions",
          "value": "10×30, 30×5, 5×60"
        },
        {
          "label": "Diagonal m[i][i]",
          "value": "0"
        }
      ]
    },
    {
      "id": "mcm-chain-2-12",
      "title": "Length 2: Cost m[1][2] for A1 × A2",
      "tag": "DP",
      "body": [
        "Multiplying A1 (10×30) and A2 (30×5):",
        "Cost = p[0] × p[1] × p[2] = 10 × 30 × 5 = 1,500 operations.",
        "Resulting matrix (A1 A2) has dimensions 10×5. Store m[1][2] = 1,500."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1500,
              "?"
            ],
            [
              0,
              0,
              "?"
            ],
            [
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "m[1][2]",
          "value": "1,500 ops",
          "highlight": true
        },
        {
          "label": "Split",
          "value": "A1 × A2"
        }
      ]
    },
    {
      "id": "mcm-chain-2-23",
      "title": "Length 2: Cost m[2][3] for A2 × A3",
      "tag": "DP",
      "body": [
        "Multiplying A2 (30×5) and A3 (5×60):",
        "Cost = p[1] × p[2] × p[3] = 30 × 5 × 60 = 9,000 operations.",
        "Resulting matrix (A2 A3) has dimensions 30×60. Store m[2][3] = 9,000."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1500,
              "?"
            ],
            [
              0,
              0,
              9000
            ],
            [
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              1,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "m[2][3]",
          "value": "9,000 ops",
          "highlight": true
        },
        {
          "label": "Split",
          "value": "A2 × A3"
        }
      ]
    },
    {
      "id": "mcm-chain-3-split1",
      "title": "Length 3: Test Split k = 1: A1 × (A2 × A3)",
      "tag": "COMPARE",
      "body": [
        "Now evaluate full product A1 × A2 × A3 (m[1][3]).",
        "Split k = 1: A1 × (A2 A3).",
        "Cost = m[1][1] + m[2][3] + p[0] × p[1] × p[3]",
        "Cost = 0 + 9,000 + (10 × 30 × 60) = 9,000 + 18,000 = 27,000 scalar operations."
      ],
      "pseudoLines": [
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "m[1][1]: 0",
            "m[2][3]: 9000",
            "mult: 18000",
            "Total: 27000"
          ],
          "highlighted": [
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Split k = 1",
          "value": "A1 × (A2 A3)"
        },
        {
          "label": "Cost",
          "value": "27,000 ops"
        }
      ]
    },
    {
      "id": "mcm-chain-3-split2",
      "title": "Length 3: Test Split k = 2: (A1 × A2) × A3",
      "tag": "COMPARE",
      "body": [
        "Split k = 2: (A1 A2) × A3.",
        "Cost = m[1][2] + m[3][3] + p[0] × p[2] × p[3]",
        "Cost = 1,500 + 0 + (10 × 5 × 60) = 1,500 + 3,000 = 4,500 operations!",
        "4,500 is 6× fewer operations than 27,000!"
      ],
      "pseudoLines": [
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "m[1][2]: 1500",
            "m[3][3]: 0",
            "mult: 3000",
            "Total: 4500"
          ],
          "highlighted": [
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Split k = 2",
          "value": "(A1 A2) × A3"
        },
        {
          "label": "Cost",
          "value": "4,500 ops",
          "highlight": true
        }
      ]
    },
    {
      "id": "mcm-solution",
      "title": "Optimal Choice: m[1][3] = 4,500",
      "tag": "FOUND",
      "body": [
        "We store the minimum cost: m[1][3] = min(27000, 4500) = 4,500 operations, with optimal split point k = 2.",
        "Parenthesization: ((A1 × A2) × A3).",
        "By choosing the right order, we save 22,500 redundant multiplications!"
      ],
      "pseudoLines": [
        11
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1500,
              4500
            ],
            [
              0,
              0,
              9000
            ],
            [
              0,
              0,
              0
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
          "label": "Optimal Cost",
          "value": "4,500 ops",
          "highlight": true
        },
        {
          "label": "Optimal Order",
          "value": "((A1 A2) A3)"
        },
        {
          "label": "Speedup",
          "value": "6× faster"
        }
      ]
    },
    {
      "id": "mcm-done",
      "title": "Complexity & Interval DP Paradigm",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(n^3) due to three nested loops (chain length l from 2 to n, starting index i, split point k).",
        "Space Complexity: O(n^2) for the n×n interval cost and split tables.",
        "Interval DP: This pattern (solving sub-intervals [i..j] by iterating over all partition boundaries k) also solves Burst Balloons, Optimal BST, and Boolean Parenthesization."
      ],
      "pseudoLines": [
        11
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1500,
              4500
            ],
            [
              0,
              0,
              9000
            ],
            [
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ],
            [
              1,
              2
            ],
            [
              0,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n³)"
        },
        {
          "label": "Space Complexity",
          "value": "O(n²)"
        },
        {
          "label": "Pattern",
          "value": "Interval DP"
        }
      ]
    }
  ]
};

export default lesson;
