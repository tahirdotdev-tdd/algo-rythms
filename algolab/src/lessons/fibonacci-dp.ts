import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "fibonacci-dp",
  "chapterId": 12,
  "lessonIdx": 2,
  "totalInChapter": 8,
  "title": "Fibonacci with DP",
  "insightLabel": "Tabulation & Space Optimization",
  "pseudocode": [
    "function fibTabulated(n):",
    "    if n <= 1: return n",
    "    prev2 = 0; prev1 = 1",
    "    for i from 2 to n:",
    "        curr = prev1 + prev2",
    "        prev2 = prev1",
    "        prev1 = curr",
    "    return prev1"
  ],
  "steps": [
    {
      "id": "fdp-goal",
      "title": "Goal & Iterative Tabulation: Compute F(7)",
      "tag": "SETUP",
      "body": [
        "Bottom-up tabulation computes DP states sequentially in dependency order, avoiding recursion overhead and stack overflow.",
        "Target: compute F(7). Table size n + 1 = 8 cells."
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
              1,
              "?",
              "?",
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
          "label": "Target",
          "value": "F(7)"
        },
        {
          "label": "Base dp[0]",
          "value": "0"
        },
        {
          "label": "Base dp[1]",
          "value": "1"
        }
      ]
    },
    {
      "id": "fdp-step-2-3",
      "title": "Fill dp[2] and dp[3]",
      "tag": "DP",
      "body": [
        "dp[2] = dp[1] + dp[0] = 1 + 0 = 1.",
        "dp[3] = dp[2] + dp[1] = 1 + 1 = 2."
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
              "?",
              "?",
              "?"
            ]
          ],
          "highlighted": [
            [
              0,
              2
            ],
            [
              0,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "dp[2]",
          "value": "1"
        },
        {
          "label": "dp[3]",
          "value": "2",
          "highlight": true
        }
      ]
    },
    {
      "id": "fdp-step-4-5",
      "title": "Fill dp[4] and dp[5]",
      "tag": "DP",
      "body": [
        "dp[4] = dp[3] + dp[2] = 2 + 1 = 3.",
        "dp[5] = dp[4] + dp[3] = 3 + 2 = 5."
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
              5,
              "?",
              "?"
            ]
          ],
          "highlighted": [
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
          "label": "dp[4]",
          "value": "3"
        },
        {
          "label": "dp[5]",
          "value": "5",
          "highlight": true
        }
      ]
    },
    {
      "id": "fdp-step-6",
      "title": "Fill dp[6] = dp[5] + dp[4] = 8",
      "tag": "DP",
      "body": [
        "dp[6] = 5 + 3 = 8. One step away from our target!"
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
              5,
              8,
              "?"
            ]
          ],
          "highlighted": [
            [
              0,
              6
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "dp[6]",
          "value": "8",
          "highlight": true
        },
        {
          "label": "Remaining",
          "value": "1 step"
        }
      ]
    },
    {
      "id": "fdp-step-7",
      "title": "Target Reached: dp[7] = dp[6] + dp[5] = 13",
      "tag": "FOUND",
      "body": [
        "dp[7] = 8 + 5 = 13. The 7th Fibonacci number is 13.",
        "All 8 cells are filled iteratively in exactly 7 addition operations."
      ],
      "pseudoLines": [
        7,
        8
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
              5,
              8,
              13
            ]
          ],
          "highlighted": [
            [
              0,
              7
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "F(7)",
          "value": "13",
          "highlight": true
        },
        {
          "label": "Total Additions",
          "value": "6"
        }
      ]
    },
    {
      "id": "fdp-space-opt",
      "title": "O(1) Space Optimization Trick",
      "tag": "DP",
      "body": [
        "Observe that to calculate dp[i], we only ever need dp[i - 1] and dp[i - 2]. Older values (dp[i - 3], etc.) are never referenced again!",
        "Therefore, we can replace the entire array of size n with just two integer variables: prev1 and prev2.",
        "This reduces space complexity from O(n) to O(1) auxiliary memory."
      ],
      "pseudoLines": [
        3,
        4,
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "prev2: 5",
            "prev1: 8",
            "curr: 13"
          ],
          "highlighted": [
            0,
            1,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array Space",
          "value": "O(n)"
        },
        {
          "label": "Optimized Space",
          "value": "O(1) memory",
          "highlight": true
        }
      ]
    },
    {
      "id": "fdp-done",
      "title": "Complexity & Matrix Exponentiation",
      "tag": "DONE",
      "body": [
        "Tabulation Complexity: Time O(n), Space O(1).",
        "Advanced Frontier: Using matrix exponentiation on [[1, 1], [1, 0]]^n, Fibonacci can be solved in O(log n) time using binary exponentiation."
      ],
      "pseudoLines": [
        8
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
              5,
              8,
              13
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
            ],
            [
              0,
              6
            ],
            [
              0,
              7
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
          "value": "O(1)"
        },
        {
          "label": "Logarithmic Matrix",
          "value": "O(log n)"
        }
      ]
    }
  ]
};

export default lesson;
