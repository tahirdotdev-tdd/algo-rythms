import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "coin-change",
  "chapterId": 12,
  "lessonIdx": 6,
  "totalInChapter": 8,
  "title": "Coin Change",
  "insightLabel": "Min Coin Subproblem Table",
  "pseudocode": [
    "function coinChange(coins, amount):",
    "    dp = array of size (amount + 1), filled with inf",
    "    dp[0] = 0",
    "    for i from 1 to amount:",
    "        for c in coins:",
    "            if i >= c:",
    "                dp[i] = min(dp[i], dp[i - c] + 1)",
    "    return dp[amount] == inf ? -1 : dp[amount]"
  ],
  "steps": [
    {
      "id": "cc-goal",
      "title": "Goal & Sample Input: Target 11 with Coins [1, 2, 5]",
      "tag": "SETUP",
      "body": [
        "Find the fewest number of coins needed to make up a given amount. If that amount cannot be made up by any combination of coins, return -1.",
        "Denominations: [1, 2, 5], Target amount: 11.",
        "dp[i] represents the minimum coins needed for amount i. We initialize dp[0] = 0, and all other cells to ∞."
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
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞"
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
          "label": "Target Amount",
          "value": "11"
        },
        {
          "label": "Coins Available",
          "value": "[1, 2, 5]"
        },
        {
          "label": "dp[0]",
          "value": "0"
        }
      ]
    },
    {
      "id": "cc-step-1-3",
      "title": "Compute Amounts 1, 2, 3",
      "tag": "DP",
      "body": [
        "• Amount 1: dp[1] = dp[1 - 1] + 1 = 1 (one 1¢ coin).",
        "• Amount 2: min(dp[1] + 1, dp[0] + 1) = 1 (one 2¢ coin).",
        "• Amount 3: min(dp[2] + 1, dp[1] + 1) = 2 (2¢ + 1¢)."
      ],
      "pseudoLines": [
        4,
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
              1,
              1,
              2,
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞"
            ]
          ],
          "highlighted": [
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
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "dp[1]",
          "value": "1"
        },
        {
          "label": "dp[2]",
          "value": "1"
        },
        {
          "label": "dp[3]",
          "value": "2"
        }
      ]
    },
    {
      "id": "cc-step-4-5",
      "title": "Compute Amounts 4 and 5",
      "tag": "DP",
      "body": [
        "• Amount 4: min(dp[3]+1, dp[2]+1) = 1 + 1 = 2 (two 2¢ coins).",
        "• Amount 5: coin 5 becomes available! min(dp[4]+1, dp[3]+1, dp[0]+1) = 0 + 1 = 1 (single 5¢ coin!)."
      ],
      "pseudoLines": [
        4,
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
              1,
              1,
              2,
              2,
              1,
              "∞",
              "∞",
              "∞",
              "∞",
              "∞",
              "∞"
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
          "value": "2"
        },
        {
          "label": "dp[5]",
          "value": "1 (5¢)",
          "highlight": true
        }
      ]
    },
    {
      "id": "cc-step-6-8",
      "title": "Compute Amounts 6, 7, 8",
      "tag": "DP",
      "body": [
        "• dp[6] = dp[6 - 5] + 1 = dp[1] + 1 = 2 (5¢ + 1¢).",
        "• dp[7] = dp[7 - 5] + 1 = dp[2] + 1 = 2 (5¢ + 2¢).",
        "• dp[8] = dp[8 - 5] + 1 = dp[3] + 1 = 3 (5¢ + 2¢ + 1¢)."
      ],
      "pseudoLines": [
        6,
        7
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
              2,
              1,
              2,
              2,
              3,
              "∞",
              "∞",
              "∞"
            ]
          ],
          "highlighted": [
            [
              0,
              6
            ],
            [
              0,
              7
            ],
            [
              0,
              8
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "dp[6]",
          "value": "2"
        },
        {
          "label": "dp[7]",
          "value": "2"
        },
        {
          "label": "dp[8]",
          "value": "3"
        }
      ]
    },
    {
      "id": "cc-step-9-11",
      "title": "Compute Amounts 9, 10, 11",
      "tag": "DP",
      "body": [
        "• dp[9] = dp[9 - 5] + 1 = dp[4] + 1 = 3 (5¢ + 2¢ + 2¢).",
        "• dp[10] = dp[10 - 5] + 1 = dp[5] + 1 = 2 (5¢ + 5¢!).",
        "• dp[11] = dp[11 - 5] + 1 = dp[6] + 1 = 2 + 1 = 3 (5¢ + 5¢ + 1¢)."
      ],
      "pseudoLines": [
        6,
        7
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
              2,
              1,
              2,
              2,
              3,
              3,
              2,
              3
            ]
          ],
          "highlighted": [
            [
              0,
              9
            ],
            [
              0,
              10
            ],
            [
              0,
              11
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "dp[10]",
          "value": "2 (5+5)"
        },
        {
          "label": "dp[11]",
          "value": "3 (5+5+1)",
          "highlight": true
        }
      ]
    },
    {
      "id": "cc-solution",
      "title": "Optimal Coins: 3 Coins (5 + 5 + 1)",
      "tag": "FOUND",
      "body": [
        "Minimum coins needed for amount 11 is 3.",
        "Coins chosen: 5¢ + 5¢ + 1¢ = 11¢.",
        "If the coin set were non-canonical (e.g. [1, 6, 7, 9, 11]), DP guarantees the true minimum whereas greedy would often choose suboptimally."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            5,
            5,
            1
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
          "label": "Coins Picked",
          "value": "[5¢, 5¢, 1¢]",
          "highlight": true
        },
        {
          "label": "Count",
          "value": "3 coins"
        }
      ]
    },
    {
      "id": "cc-done",
      "title": "Complexity & Unreachable State Handling",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(amount × num_coins) — two nested loops.",
        "Space Complexity: O(amount) for the 1D dp array.",
        "Pitfall: If amount cannot be formed (e.g. amount = 7 with coins [2, 4]), dp[amount] remains ∞; the algorithm correctly returns -1."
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
              2,
              1,
              2,
              2,
              3,
              3,
              2,
              3
            ]
          ],
          "highlighted": [
            [
              0,
              11
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(A × C)"
        },
        {
          "label": "Space Complexity",
          "value": "O(A)"
        },
        {
          "label": "Unreachable Handling",
          "value": "Returns -1 on inf"
        }
      ]
    }
  ]
};

export default lesson;
