import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "sliding-window",
  "chapterId": 2,
  "lessonIdx": 4,
  "totalInChapter": 10,
  "title": "Sliding Window",
  "insightLabel": "Window Sum & Maximum",
  "pseudocode": [
    "function maxSubarraySum(arr, k):",
    "    window_sum = sum(arr[0..k-1])",
    "    max_sum = window_sum",
    "    for i = k to arr.length - 1:",
    "        window_sum += arr[i] - arr[i - k]",
    "        max_sum = max(max_sum, window_sum)",
    "    return max_sum"
  ],
  "steps": [
    {
      "id": "sw-setup",
      "title": "Goal & Sample Input: Subarray of Size k = 3",
      "tag": "SETUP",
      "body": [
        "Given array [2, 1, 5, 1, 3, 2], find the contiguous subarray of fixed size k = 3 that yields the maximum sum.",
        "Brute force recalculates each 3-element sum from scratch taking O(n * k). The sliding window slides by adding the incoming element and subtracting the outgoing element in O(1) per step."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            0,
            1,
            2
          ],
          "pointers": [
            {
              "index": 0,
              "label": "L"
            },
            {
              "index": 2,
              "label": "R (k=3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Window Size (k)",
          "value": "3"
        },
        {
          "label": "Array Length",
          "value": "6"
        },
        {
          "label": "Algorithm",
          "value": "O(n) Sliding Window"
        }
      ]
    },
    {
      "id": "sw-window-1",
      "title": "Compute Initial Window (0..2)",
      "tag": "SETUP",
      "body": [
        "Sum the first 3 elements: arr[0] + arr[1] + arr[2] = 2 + 1 + 5 = 8.",
        "Initialize max_sum = 8. The window spans indices [0..2]."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            0,
            1,
            2
          ],
          "pointers": [
            {
              "index": 0,
              "label": "L (0)"
            },
            {
              "index": 2,
              "label": "R (2)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Current Window",
          "value": "[2, 1, 5]"
        },
        {
          "label": "Window Sum",
          "value": "8",
          "highlight": true
        },
        {
          "label": "Max Sum So Far",
          "value": "8"
        }
      ]
    },
    {
      "id": "sw-slide-1",
      "title": "Slide Window to (1..3): -2 + 1",
      "tag": "MOVE",
      "body": [
        "Slide window one position right: subtract outgoing element arr[0] (2) and add incoming element arr[3] (1).",
        "New window_sum = 8 - 2 + 1 = 7. Window is now [1, 5, 1]."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            1,
            2,
            3
          ],
          "pointers": [
            {
              "index": 1,
              "label": "L (1)"
            },
            {
              "index": 3,
              "label": "R (3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Outgoing",
          "value": "-2 (arr[0])"
        },
        {
          "label": "Incoming",
          "value": "+1 (arr[3])"
        },
        {
          "label": "New Sum",
          "value": "7"
        }
      ]
    },
    {
      "id": "sw-compare-1",
      "title": "Compare Sum: 7 vs Max 8",
      "tag": "COMPARE",
      "body": [
        "Evaluate max(8, 7) = 8. Current sum 7 is less than max_sum 8.",
        "max_sum remains 8. Window continues forward."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            1,
            2,
            3
          ],
          "pointers": [
            {
              "index": 1,
              "label": "L"
            },
            {
              "index": 3,
              "label": "R"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Window Sum",
          "value": "7"
        },
        {
          "label": "Max Sum",
          "value": "8",
          "highlight": true
        },
        {
          "label": "Updated?",
          "value": "No"
        }
      ]
    },
    {
      "id": "sw-slide-2",
      "title": "Slide Window to (2..4): -1 + 3",
      "tag": "MOVE",
      "body": [
        "Subtract outgoing arr[1] (1) and add incoming arr[4] (3).",
        "New window_sum = 7 - 1 + 3 = 9. Window is now [5, 1, 3]."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 2,
              "label": "L (2)"
            },
            {
              "index": 4,
              "label": "R (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Outgoing",
          "value": "-1 (arr[1])"
        },
        {
          "label": "Incoming",
          "value": "+3 (arr[4])"
        },
        {
          "label": "New Sum",
          "value": "9"
        }
      ]
    },
    {
      "id": "sw-compare-2",
      "title": "New Maximum Found: 9 > 8",
      "tag": "COMPARE",
      "body": [
        "Evaluate max(8, 9) = 9. Current sum 9 exceeds previous max 8!",
        "We update max_sum = 9. The optimal window candidate is [5, 1, 3]."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 2,
              "label": "L (max start)"
            },
            {
              "index": 4,
              "label": "R"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Previous Max",
          "value": "8"
        },
        {
          "label": "New Max Sum",
          "value": "9",
          "highlight": true
        },
        {
          "label": "Optimal Window",
          "value": "[5, 1, 3]"
        }
      ]
    },
    {
      "id": "sw-slide-3",
      "title": "Slide Window to (3..5): -5 + 2",
      "tag": "MOVE",
      "body": [
        "Final shift: subtract outgoing arr[2] (5) and add incoming arr[5] (2).",
        "New window_sum = 9 - 5 + 2 = 6. Comparing 6 with max 9 leaves max_sum = 9."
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
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            3,
            4,
            5
          ],
          "pointers": [
            {
              "index": 3,
              "label": "L (3)"
            },
            {
              "index": 5,
              "label": "R (5)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Final Window Sum",
          "value": "6"
        },
        {
          "label": "Global Max Sum",
          "value": "9"
        }
      ]
    },
    {
      "id": "sw-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Maximum subarray sum of size k = 3 is 9 (subarray [5, 1, 3]). The sliding window processed all n elements in exactly O(n) runtime and O(1) space.",
        "Common Pitfall: Recomputing the sum of all k elements on each iteration, which degrades performance to O(n * k)."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            5,
            1,
            3,
            2
          ],
          "highlighted": [
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 3,
              "label": "max sum = 9"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Max Subarray Sum",
          "value": "9",
          "highlight": true
        },
        {
          "label": "Subarray",
          "value": "[5, 1, 3]"
        },
        {
          "label": "Time Complexity",
          "value": "O(n)"
        }
      ]
    }
  ]
};

export default lesson;
