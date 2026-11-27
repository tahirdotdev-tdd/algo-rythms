import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "binary-search",
  "chapterId": 9,
  "lessonIdx": 7,
  "totalInChapter": 8,
  "title": "Binary Search",
  "insightLabel": "Logarithmic Interval Halving",
  "pseudocode": [
    "function binarySearch(arr, target):",
    "    low = 0",
    "    high = arr.length - 1",
    "    while low <= high:",
    "        mid = low + floor((high - low) / 2) // Prevents overflow",
    "        if arr[mid] == target: return mid",
    "        elif arr[mid] < target: low = mid + 1",
    "        else: high = mid - 1",
    "    return -1 // Target not found"
  ],
  "steps": [
    {
      "id": "bin-goal",
      "title": "Goal & Sample Input: Find target 23 in Sorted Array",
      "tag": "SETUP",
      "body": [
        "Binary Search operates on a pre-sorted array by repeatedly halving the search interval: compare target with middle element, then discard the half where the target cannot reside.",
        "Sorted array of 10 elements: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. Target = 23."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            5,
            8,
            12,
            16,
            23,
            38,
            56,
            72,
            91
          ],
          "highlighted": [
            0,
            9
          ],
          "pointers": [
            {
              "index": 0,
              "label": "low=0"
            },
            {
              "index": 9,
              "label": "high=9"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target",
          "value": "23"
        },
        {
          "label": "Search Range",
          "value": "[0 ... 9] (10 elements)",
          "highlight": true
        },
        {
          "label": "Initial mid",
          "value": "Calculating..."
        }
      ]
    },
    {
      "id": "bin-mid-1",
      "title": "Iteration 1: mid = 4 (Val: 16) < 23 -> Discard Left Half",
      "tag": "COMPARE",
      "body": [
        "Calculate mid = 0 + floor((9 - 0) / 2) = 4. arr[4] = 16.",
        "Compare arr[mid] (16) with target (23): 16 < 23 is True.",
        "Because the array is sorted, target CANNOT exist at or to the left of index 4.",
        "Set low = mid + 1 = 5. Search interval shrinks from 10 elements to 5 elements: [5 ... 9]."
      ],
      "pseudoLines": [
        5,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            5,
            8,
            12,
            16,
            23,
            38,
            56,
            72,
            91
          ],
          "highlighted": [
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "pointers": [
            {
              "index": 4,
              "label": "mid=4 (16)"
            },
            {
              "index": 5,
              "label": "new low"
            },
            {
              "index": 9,
              "label": "high=9"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "arr[mid]",
          "value": "16"
        },
        {
          "label": "Comparison",
          "value": "16 < 23 (Search Right)",
          "highlight": true
        },
        {
          "label": "New low",
          "value": "5"
        },
        {
          "label": "Remaining Elements",
          "value": "5"
        }
      ]
    },
    {
      "id": "bin-mid-2",
      "title": "Iteration 2: mid = 7 (Val: 56) > 23 -> Discard Right Half",
      "tag": "COMPARE",
      "body": [
        "low = 5, high = 9. mid = 5 + floor((9 - 5) / 2) = 7. arr[7] = 56.",
        "Compare arr[mid] (56) with target (23): 56 > 23 is True.",
        "Target cannot exist at or to the right of index 7.",
        "Set high = mid - 1 = 6. Search interval shrinks to 2 elements: [5 ... 6]."
      ],
      "pseudoLines": [
        5,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            5,
            8,
            12,
            16,
            23,
            38,
            56,
            72,
            91
          ],
          "highlighted": [
            5,
            6,
            7
          ],
          "pointers": [
            {
              "index": 5,
              "label": "low=5"
            },
            {
              "index": 6,
              "label": "new high"
            },
            {
              "index": 7,
              "label": "mid=7 (56)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "arr[mid]",
          "value": "56"
        },
        {
          "label": "Comparison",
          "value": "56 > 23 (Search Left)",
          "highlight": true
        },
        {
          "label": "New high",
          "value": "6"
        },
        {
          "label": "Remaining Elements",
          "value": "2"
        }
      ]
    },
    {
      "id": "bin-mid-3",
      "title": "Iteration 3: mid = 5 (Val: 23) == Target -> FOUND!",
      "tag": "FOUND",
      "body": [
        "low = 5, high = 6. mid = 5 + floor((6 - 5) / 2) = 5. arr[5] = 23.",
        "Compare arr[5] with target: 23 == 23 is True! Target found at index 5.",
        "Return index 5 immediately in only 3 comparisons."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            5,
            8,
            12,
            16,
            23,
            38,
            56,
            72,
            91
          ],
          "highlighted": [
            5
          ],
          "pointers": [
            {
              "index": 5,
              "label": "FOUND (mid=5)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Condition Met",
          "value": "arr[5] == 23",
          "highlight": true
        },
        {
          "label": "Target Index",
          "value": "5"
        },
        {
          "label": "Comparisons Made",
          "value": "3 comparisons (out of 10)"
        }
      ]
    },
    {
      "id": "bin-overflow-prevention",
      "title": "Integer Overflow Prevention Formula",
      "tag": "COMPARE",
      "body": [
        "CRITICAL CODING INTERVIEW BUG: Writing `mid = (low + high) / 2`.",
        "In C, C++, and Java, if `low + high` exceeds 2^31 - 1, integer overflow occurs, producing a negative index and crashing the program.",
        "Always write: `mid = low + (high - low) / 2` to guarantee overflow safety."
      ],
      "pseudoLines": [
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            5,
            8,
            12,
            16,
            23,
            38,
            56,
            72,
            91
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Dangerous Formula",
          "value": "(low + high) / 2 (Overflows!)"
        },
        {
          "label": "Safe Formula",
          "value": "low + (high - low) / 2",
          "highlight": true
        }
      ]
    },
    {
      "id": "bin-log-scaling",
      "title": "Logarithmic Scaling: The Power of O(log n)",
      "tag": "VISIT",
      "body": [
        "Binary search halves the problem size at each step:",
        "n = 1,000 -> <= 10 comparisons.",
        "n = 1,000,000 -> <= 20 comparisons.",
        "n = 1,000,000,000 -> <= 30 comparisons!",
        "Even searching the entire world population (8 billion) takes at most 33 checks."
      ],
      "pseudoLines": [
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            5,
            8,
            12,
            16,
            23,
            38,
            56,
            72,
            91
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "log2(10)",
          "value": "3.32 comparisons"
        },
        {
          "label": "log2(1 Billion)",
          "value": "30 comparisons",
          "highlight": true
        },
        {
          "label": "Linear Search Cost",
          "value": "Up to 1,000,000,000 checks"
        }
      ]
    },
    {
      "id": "bin-summary",
      "title": "Complexity & Binary Search on Answer",
      "tag": "DONE",
      "body": [
        "Time: O(log n). Space: O(1) iterative (or O(log n) recursive call stack).",
        "Advanced paradigm: Binary Search on Answer / Monotonic Predicate. When a problem satisfies a monotonic condition f(x) (False...False, True...True), binary search finds the optimal boundary value in O(log(range))."
      ],
      "pseudoLines": [
        1,
        4,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            5,
            8,
            12,
            16,
            23,
            38,
            56,
            72,
            91
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(log n)",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(1) iterative"
        },
        {
          "label": "Precondition",
          "value": "Array MUST be sorted"
        }
      ]
    }
  ]
};

export default lesson;
