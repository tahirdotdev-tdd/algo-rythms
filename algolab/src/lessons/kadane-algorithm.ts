import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "kadane-algorithm",
  "chapterId": 2,
  "lessonIdx": 9,
  "totalInChapter": 10,
  "title": "Kadane's Algorithm",
  "insightLabel": "Current Max vs Global Max",
  "pseudocode": [
    "function maxSubArray(arr):",
    "    current_max = arr[0]",
    "    global_max = arr[0]",
    "    for i = 1 to arr.length - 1:",
    "        current_max = max(arr[i], current_max + arr[i])",
    "        global_max = max(global_max, current_max)",
    "    return global_max"
  ],
  "steps": [
    {
      "id": "kad-setup",
      "title": "Goal & Sample Input: Maximum Subarray Sum",
      "tag": "SETUP",
      "body": [
        "The maximum subarray problem asks for the maximum sum of any contiguous subarray within a one-dimensional array containing mixed positive and negative numbers.",
        "We execute Kadane's algorithm on [-2, 1, -3, 4, -1, 2, 1, -5, 4]."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "i = 0"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array Length",
          "value": "9"
        },
        {
          "label": "Target",
          "value": "Max Contiguous Sum"
        },
        {
          "label": "Approach",
          "value": "Single Pass Dynamic Programming"
        }
      ]
    },
    {
      "id": "kad-base",
      "title": "Base Initialization at Index 0: -2",
      "tag": "VISIT",
      "body": [
        "Initialize current_max = arr[0] = -2, and global_max = arr[0] = -2.",
        "current_max tracks the best subarray ending at the current index; global_max tracks the overall best seen anywhere."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "current_max = -2"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "current_max",
          "value": "-2"
        },
        {
          "label": "global_max",
          "value": "-2"
        }
      ]
    },
    {
      "id": "kad-step1",
      "title": "Index 1 (val 1): Discard Negative Prefix",
      "tag": "MOVE",
      "body": [
        "At i = 1 (val 1): current_max = max(1, -2 + 1) = max(1, -1) = 1.",
        "Since previous current_max was negative, extending it would only hurt. We start a fresh subarray at index 1! global_max becomes max(-2, 1) = 1."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "fresh start (1)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "current_max",
          "value": "1",
          "highlight": true
        },
        {
          "label": "global_max",
          "value": "1"
        }
      ]
    },
    {
      "id": "kad-step2",
      "title": "Index 2 (val -3): current_max = -2",
      "tag": "COMPARE",
      "body": [
        "At i = 2 (val -3): current_max = max(-3, 1 + -3) = -2.",
        "global_max = max(1, -2) = 1. global_max retains the best sum so far."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "sum drops to -2"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "current_max",
          "value": "-2"
        },
        {
          "label": "global_max",
          "value": "1"
        }
      ]
    },
    {
      "id": "kad-step3",
      "title": "Index 3 (val 4): Fresh Start at 4",
      "tag": "SWAP",
      "body": [
        "At i = 3 (val 4): current_max = max(4, -2 + 4) = max(4, 2) = 4.",
        "Starting fresh at 4 is better than extending the previous sum of 2. global_max updates to max(1, 4) = 4!"
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "index": 3,
              "label": "fresh start (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "current_max",
          "value": "4"
        },
        {
          "label": "global_max",
          "value": "4",
          "highlight": true
        }
      ]
    },
    {
      "id": "kad-step4-6",
      "title": "Indices 4..6: Accumulate Peak Sum 6",
      "tag": "VISIT",
      "body": [
        "i=4 (-1): current_max = max(-1, 4 - 1) = 3. global_max = 4.",
        "i=5 (2): current_max = max(2, 3 + 2) = 5. global_max = 5.",
        "i=6 (1): current_max = max(1, 5 + 1) = 6. global_max = 6! Subarray [4, -1, 2, 1] achieves sum 6."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            3,
            4,
            5,
            6
          ],
          "pointers": [
            {
              "index": 6,
              "label": "peak sum = 6"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Optimal Window",
          "value": "[4, -1, 2, 1]"
        },
        {
          "label": "Peak Sum",
          "value": "6",
          "highlight": true
        }
      ]
    },
    {
      "id": "kad-step7-8",
      "title": "Indices 7..8: Remaining Scans",
      "tag": "COMPARE",
      "body": [
        "i=7 (-5): current_max = max(-5, 6 - 5) = 1. global_max = 6.",
        "i=8 (4): current_max = max(4, 1 + 4) = 5. global_max = 6. All elements scanned."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            3,
            4,
            5,
            6
          ],
          "pointers": [
            {
              "index": 8,
              "label": "global_max = 6"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Final current_max",
          "value": "5"
        },
        {
          "label": "Final global_max",
          "value": "6"
        }
      ]
    },
    {
      "id": "kad-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "The maximum subarray sum is 6 (subarray [4, -1, 2, 1]). Kadane's algorithm achieves optimal O(n) runtime in a single pass with O(1) space.",
        "Common Pitfall: Initializing global_max to 0 instead of arr[0]. When the array contains all negative numbers (e.g. [-5, -2, -8]), initializing to 0 returns an incorrect answer of 0 instead of -2."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ],
          "highlighted": [
            3,
            4,
            5,
            6
          ],
          "pointers": [
            {
              "index": 4,
              "label": "max sum = 6"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Max Subarray Sum",
          "value": "6",
          "highlight": true
        },
        {
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(1)"
        }
      ]
    }
  ]
};

export default lesson;
