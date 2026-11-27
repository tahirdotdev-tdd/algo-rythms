import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "longest-increasing-subsequence",
  "chapterId": 12,
  "lessonIdx": 5,
  "totalInChapter": 8,
  "title": "Longest Increasing Subsequence",
  "insightLabel": "Subsequence Endings",
  "pseudocode": [
    "function lis(nums):",
    "    n = nums.length",
    "    dp = array of size n, filled with 1",
    "    for i from 1 to n - 1:",
    "        for j from 0 to i - 1:",
    "            if nums[j] < nums[i]:",
    "                dp[i] = max(dp[i], dp[j] + 1)",
    "    return max(dp)"
  ],
  "steps": [
    {
      "id": "lis-goal",
      "title": "Goal & Sample Input: [10, 9, 2, 5, 3, 7, 101, 18]",
      "tag": "SETUP",
      "body": [
        "The Longest Increasing Subsequence (LIS) problem finds the length of the longest subsequence in an array such that all elements are strictly increasing.",
        "Sample input: [10, 9, 2, 5, 3, 7, 101, 18] (length n = 8).",
        "dp[i] stores the length of the longest increasing subsequence ending at index i. Initially, every element forms an increasing subsequence of length 1 by itself: dp = [1, 1, 1, 1, 1, 1, 1, 1]."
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
              1,
              1,
              1,
              1,
              1,
              1,
              1,
              1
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
          "label": "Array Length",
          "value": "8"
        },
        {
          "label": "Base dp",
          "value": "All 1s"
        },
        {
          "label": "Target",
          "value": "max(dp)"
        }
      ]
    },
    {
      "id": "lis-idx-3",
      "title": "Index 3 (num 5): dp[3] = max(1, dp[2] + 1) = 2",
      "tag": "DP",
      "body": [
        "Indices 0 (10) and 1 (9) have no smaller preceding elements.",
        "At index 2 (val 2): no smaller element.",
        "At index 3 (val 5): index 2 has val 2 < 5! dp[3] = max(1, dp[2] + 1) = 1 + 1 = 2.",
        "Subsequence ending here: [2, 5]."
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
              1,
              1,
              1,
              2,
              1,
              1,
              1,
              1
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
          "label": "nums[3]",
          "value": "5"
        },
        {
          "label": "dp[3]",
          "value": "2 ([2, 5])",
          "highlight": true
        }
      ]
    },
    {
      "id": "lis-idx-4",
      "title": "Index 4 (num 3): dp[4] = max(1, dp[2] + 1) = 2",
      "tag": "DP",
      "body": [
        "At index 4 (val 3):",
        "Compare with index 2 (val 2): 2 < 3, so dp[4] = dp[2] + 1 = 2.",
        "Subsequence ending here: [2, 3]."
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
              1,
              1,
              1,
              2,
              2,
              1,
              1,
              1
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
          "label": "nums[4]",
          "value": "3"
        },
        {
          "label": "dp[4]",
          "value": "2 ([2, 3])",
          "highlight": true
        }
      ]
    },
    {
      "id": "lis-idx-5",
      "title": "Index 5 (num 7): dp[5] = max(dp[3], dp[4]) + 1 = 3",
      "tag": "DP",
      "body": [
        "At index 5 (val 7):",
        "Both 5 (idx 3) and 3 (idx 4) are < 7. Both have dp = 2.",
        "dp[5] = max(dp[3] + 1, dp[4] + 1) = 2 + 1 = 3.",
        "Subsequence ending here: [2, 5, 7] or [2, 3, 7]."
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
              1,
              1,
              1,
              2,
              2,
              3,
              1,
              1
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
          "label": "nums[5]",
          "value": "7"
        },
        {
          "label": "dp[5]",
          "value": "3 ([2, 3, 7])",
          "highlight": true
        }
      ]
    },
    {
      "id": "lis-idx-6-7",
      "title": "Indices 6 & 7: dp[6] = 4, dp[7] = 4",
      "tag": "DP",
      "body": [
        "At index 6 (val 101): 7 < 101, so dp[6] = dp[5] + 1 = 4 ([2, 3, 7, 101]).",
        "At index 7 (val 18): 7 < 18, so dp[7] = dp[5] + 1 = 4 ([2, 3, 7, 18]).",
        "All dp table values computed: [1, 1, 1, 2, 2, 3, 4, 4]."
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
              1,
              1,
              1,
              2,
              2,
              3,
              4,
              4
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
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "dp[6]",
          "value": "4"
        },
        {
          "label": "dp[7]",
          "value": "4"
        },
        {
          "label": "Max Length",
          "value": "4",
          "highlight": true
        }
      ]
    },
    {
      "id": "lis-solution",
      "title": "Solution: Max LIS Length = 4",
      "tag": "FOUND",
      "body": [
        "Global max in dp is 4. One valid LIS of length 4 is [2, 3, 7, 101] (another is [2, 3, 7, 18]).",
        "Notice that elements do not need to be contiguous, only strictly increasing."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            3,
            7,
            101
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "LIS Length",
          "value": "4",
          "highlight": true
        },
        {
          "label": "Subsequence",
          "value": "[2, 3, 7, 101]"
        }
      ]
    },
    {
      "id": "lis-done",
      "title": "Complexity & O(n log n) Patience Sorting",
      "tag": "DONE",
      "body": [
        "Standard DP Complexity: Time O(n^2), Space O(n).",
        "Optimization (Patience Sorting): By maintaining the smallest tail of all increasing subsequences of various lengths in an array `tails`, we can binary search each incoming element in O(log n) time.",
        "This cuts total runtime down from O(n^2) to O(n log n)."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              1,
              1,
              1,
              2,
              2,
              3,
              4,
              4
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
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "DP Time",
          "value": "O(n²)"
        },
        {
          "label": "Binary Search Time",
          "value": "O(n log n)",
          "highlight": true
        },
        {
          "label": "Space",
          "value": "O(n)"
        }
      ]
    }
  ]
};

export default lesson;
