import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "knapsack",
  "chapterId": 12,
  "lessonIdx": 3,
  "totalInChapter": 8,
  "title": "0/1 Knapsack",
  "insightLabel": "2D Capacity Table",
  "pseudocode": [
    "function knapsack(weights, values, W):",
    "    dp = table of size (N + 1) × (W + 1), initialized to 0",
    "    for i from 1 to N:",
    "        for w from 0 to W:",
    "            if weights[i - 1] <= w:",
    "                dp[i][w] = max(dp[i - 1][w], values[i - 1] + dp[i - 1][w - weights[i - 1]])",
    "            else: dp[i][w] = dp[i - 1][w]",
    "    return dp[N][W]"
  ],
  "steps": [
    {
      "id": "ks-goal",
      "title": "Goal & Sample Input: 3 Items, Capacity W = 5",
      "tag": "SETUP",
      "body": [
        "Given items with given weights and values, find the subset of items that maximizes total value without exceeding bag capacity W.",
        "Items (1-indexed):",
        "• Item 1: wt = 2, val = $3",
        "• Item 2: wt = 3, val = $4",
        "• Item 3: wt = 4, val = $5",
        "Capacity W = 5. Table rows = items 0..3, columns = capacity 0..5."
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
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              0,
              0
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Capacity W",
          "value": "5"
        },
        {
          "label": "Items",
          "value": "3"
        },
        {
          "label": "Max Possible",
          "value": "Unknown"
        }
      ]
    },
    {
      "id": "ks-row1",
      "title": "Consider Item 1 (wt: 2, val: 3)",
      "tag": "DP",
      "body": [
        "For capacity w < 2, Item 1 cannot fit: dp[1][w] = dp[0][w] = 0.",
        "For w >= 2, we can include Item 1: value is 3 + dp[0][w - 2] = 3.",
        "Row 1 becomes: [0, 0, 3, 3, 3, 3]."
      ],
      "pseudoLines": [
        3,
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              3,
              3,
              3,
              3
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              1,
              2
            ],
            [
              1,
              3
            ],
            [
              1,
              4
            ],
            [
              1,
              5
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Item 1",
          "value": "wt: 2, val: $3"
        },
        {
          "label": "dp[1][5]",
          "value": "$3"
        }
      ]
    },
    {
      "id": "ks-row2",
      "title": "Consider Item 2 (wt: 3, val: 4)",
      "tag": "DP",
      "body": [
        "For w = 3: max(dp[1][3] = 3, val 4 + dp[1][0] = 4) = 4.",
        "For w = 5: item 2 fits along with leftover capacity 5 - 3 = 2!",
        "dp[2][5] = max(dp[1][5] = 3, val 4 + dp[1][2] = 4 + 3 = 7) = $7!",
        "Row 2 becomes: [0, 0, 3, 4, 4, 7]."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              3,
              3,
              3,
              3
            ],
            [
              0,
              0,
              3,
              4,
              4,
              7
            ],
            [
              0,
              0,
              0,
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              2,
              3
            ],
            [
              2,
              5
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Item 2",
          "value": "wt: 3, val: $4"
        },
        {
          "label": "dp[2][5]",
          "value": "$7 (Items 1+2)",
          "highlight": true
        }
      ]
    },
    {
      "id": "ks-row3",
      "title": "Consider Item 3 (wt: 4, val: 5)",
      "tag": "DP",
      "body": [
        "For w = 4: max(dp[2][4] = 4, val 5 + dp[2][0] = 5) = 5.",
        "For w = 5: max(dp[2][5] = 7, val 5 + dp[2][1] = 5 + 0 = 5) = 7.",
        "Item 3 alone gives $5, but taking Items 1 + 2 gives $7, so taking Item 3 at capacity 5 is rejected."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              3,
              3,
              3,
              3
            ],
            [
              0,
              0,
              3,
              4,
              4,
              7
            ],
            [
              0,
              0,
              3,
              4,
              5,
              7
            ]
          ],
          "highlighted": [
            [
              3,
              4
            ],
            [
              3,
              5
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Item 3",
          "value": "wt: 4, val: $5"
        },
        {
          "label": "dp[3][5]",
          "value": "$7",
          "highlight": true
        }
      ]
    },
    {
      "id": "ks-backtrack",
      "title": "Backtrack Solution: Items 1 and 2 Chosen",
      "tag": "FOUND",
      "body": [
        "Traceback to identify selected items:",
        "• At (3, 5): dp[3][5] == dp[2][5] == 7 -> Item 3 was NOT taken.",
        "• At (2, 5): dp[2][5] (7) != dp[1][5] (3) -> Item 2 WAS taken! Remaining capacity = 5 - 3 = 2.",
        "• At (1, 2): dp[1][2] (3) != dp[0][2] (0) -> Item 1 WAS taken! Remaining capacity = 2 - 2 = 0.",
        "Optimal subset: {Item 1, Item 2} with total weight 5 and total value $7."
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
              0,
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              3,
              3,
              3,
              3
            ],
            [
              0,
              0,
              3,
              4,
              4,
              7
            ],
            [
              0,
              0,
              3,
              4,
              5,
              7
            ]
          ],
          "highlighted": [
            [
              1,
              2
            ],
            [
              2,
              5
            ],
            [
              3,
              5
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Selected Items",
          "value": "{Item 1, Item 2}",
          "highlight": true
        },
        {
          "label": "Total Weight",
          "value": "5 / 5"
        },
        {
          "label": "Total Value",
          "value": "$7"
        }
      ]
    },
    {
      "id": "ks-space-opt",
      "title": "1D Array Space Optimization",
      "tag": "DP",
      "body": [
        "Because row i depends only on row i - 1, we can use a single 1D array of size W + 1.",
        "Crucial requirement: iterate capacity w BACKWARDS from W down to weight[i]! If we iterated forward, we would reuse the same item multiple times (solving Unbounded Knapsack instead of 0/1 Knapsack)."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              3,
              4,
              5,
              7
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
          "label": "1D Table Size",
          "value": "W + 1 = 6"
        },
        {
          "label": "Iteration Order",
          "value": "Backwards (W -> wt)",
          "highlight": true
        }
      ]
    },
    {
      "id": "ks-done",
      "title": "Pseudo-Polynomial Complexity",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(N × W). Space Complexity: O(W) using the 1D backward trick.",
        "Note on NP-Completeness: Knapsack is NP-hard. O(N × W) is pseudo-polynomial because W is a numeric value whose input size in bits is log(W). If W is exponentially large (e.g. 2^64), DP becomes impractical and branch-and-bound or approximation schemes (FPTAS) are used."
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
              0,
              3,
              4,
              5,
              7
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
          "label": "Time Complexity",
          "value": "O(N × W)"
        },
        {
          "label": "Space Complexity",
          "value": "O(W)"
        },
        {
          "label": "Class",
          "value": "Pseudo-Polynomial"
        }
      ]
    }
  ]
};

export default lesson;
