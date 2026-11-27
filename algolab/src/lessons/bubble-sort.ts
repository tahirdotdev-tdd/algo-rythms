import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bubble-sort",
  "chapterId": 9,
  "lessonIdx": 1,
  "totalInChapter": 8,
  "title": "Bubble Sort",
  "insightLabel": "Adjacent Swaps & Bubble Up",
  "pseudocode": [
    "function bubbleSort(arr):",
    "    n = arr.length",
    "    for i from 0 to n - 1:",
    "        swapped = false",
    "        for j from 0 to n - i - 2:",
    "            if arr[j] > arr[j + 1]:",
    "                swap(arr[j], arr[j + 1])",
    "                swapped = true",
    "        if not swapped: break // Optimization: early stop"
  ],
  "steps": [
    {
      "id": "bs-goal",
      "title": "Goal & Sample Input: Sort [5, 1, 4, 2, 8]",
      "tag": "SETUP",
      "body": [
        "Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The largest unsorted element \"bubbles up\" to its correct position at the end in each pass.",
        "Initial unsorted array: [5, 1, 4, 2, 8] (length n = 5)."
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
            5,
            1,
            4,
            2,
            8
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 0,
              "label": "j"
            },
            {
              "index": 1,
              "label": "j+1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array",
          "value": "[5, 1, 4, 2, 8]"
        },
        {
          "label": "Pass",
          "value": "i = 0"
        },
        {
          "label": "Comparing",
          "value": "arr[0] (5) > arr[1] (1)",
          "highlight": true
        }
      ]
    },
    {
      "id": "bs-swap-5-1",
      "title": "Pass 1, Step 1: Swap 5 and 1",
      "tag": "SWAP",
      "body": [
        "Because 5 > 1, swap them! Array becomes [1, 5, 4, 2, 8].",
        "Move pointers: j = 1, j+1 = 2. Next compare arr[1] (5) and arr[2] (4)."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            5,
            4,
            2,
            8
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "index": 1,
              "label": "j"
            },
            {
              "index": 2,
              "label": "j+1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Swapped",
          "value": "5 <-> 1"
        },
        {
          "label": "Array",
          "value": "[1, 5, 4, 2, 8]",
          "highlight": true
        },
        {
          "label": "Comparing",
          "value": "5 > 4 (Swap needed)"
        }
      ]
    },
    {
      "id": "bs-swap-5-4",
      "title": "Pass 1, Step 2: Swap 5 and 4",
      "tag": "SWAP",
      "body": [
        "Because 5 > 4, swap them! Array becomes [1, 4, 5, 2, 8].",
        "Move pointers: j = 2, j+1 = 3. Next compare arr[2] (5) and arr[3] (2)."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            4,
            5,
            2,
            8
          ],
          "highlighted": [
            2,
            3
          ],
          "pointers": [
            {
              "index": 2,
              "label": "j"
            },
            {
              "index": 3,
              "label": "j+1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Swapped",
          "value": "5 <-> 4"
        },
        {
          "label": "Array",
          "value": "[1, 4, 5, 2, 8]",
          "highlight": true
        },
        {
          "label": "Comparing",
          "value": "5 > 2 (Swap needed)"
        }
      ]
    },
    {
      "id": "bs-swap-5-2",
      "title": "Pass 1, Step 3: Swap 5 and 2",
      "tag": "SWAP",
      "body": [
        "Because 5 > 2, swap them! Array becomes [1, 4, 2, 5, 8].",
        "Move pointers: j = 3, j+1 = 4. Compare arr[3] (5) and arr[4] (8)."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            4,
            2,
            5,
            8
          ],
          "highlighted": [
            3,
            4
          ],
          "pointers": [
            {
              "index": 3,
              "label": "j"
            },
            {
              "index": 4,
              "label": "j+1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Swapped",
          "value": "5 <-> 2"
        },
        {
          "label": "Comparing",
          "value": "5 > 8 is False (No swap)"
        },
        {
          "label": "Array",
          "value": "[1, 4, 2, 5, 8]",
          "highlight": true
        }
      ]
    },
    {
      "id": "bs-pass-1-done",
      "title": "Pass 1 Complete: 8 Locked at End",
      "tag": "MOVE",
      "body": [
        "Pass 1 completes. The maximum element (8) has successfully bubbled to the final index 4.",
        "Index 4 is now permanently sorted! Next pass only needs to inspect indices 0..3."
      ],
      "pseudoLines": [
        5,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            4,
            2,
            5,
            8
          ],
          "highlighted": [
            4
          ],
          "pointers": [
            {
              "index": 4,
              "label": "locked"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Locked Element",
          "value": "8 (at index 4)",
          "highlight": true
        },
        {
          "label": "Remaining Unsorted",
          "value": "[1, 4, 2, 5]"
        }
      ]
    },
    {
      "id": "bs-pass-2",
      "title": "Pass 2: Bubble 5 to Index 3",
      "tag": "SWAP",
      "body": [
        "Pass 2: Compare 1 and 4 (no swap). Compare 4 and 2: 4 > 2 -> swap! Array: [1, 2, 4, 5, 8].",
        "Compare 4 and 5 (no swap). Element 5 reaches its correct position at index 3."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            4,
            5,
            8
          ],
          "highlighted": [
            3,
            4
          ],
          "pointers": [
            {
              "index": 3,
              "label": "locked"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Swaps in Pass 2",
          "value": "1 (4 <-> 2)"
        },
        {
          "label": "Locked Elements",
          "value": "[5, 8]",
          "highlight": true
        }
      ]
    },
    {
      "id": "bs-pass-3-early-stop",
      "title": "Pass 3: Zero Swaps -> Early Termination!",
      "tag": "COMPARE",
      "body": [
        "Pass 3: Compare 1 and 2 (no swap). Compare 2 and 4 (no swap).",
        "Flag `swapped` remains `false`. No swaps occurred across the entire pass! The array is guaranteed fully sorted.",
        "Early break triggers, saving unnecessary iterations."
      ],
      "pseudoLines": [
        4,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            4,
            5,
            8
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 0,
              "label": "sorted"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "swapped flag",
          "value": "false"
        },
        {
          "label": "Early Stop Triggered",
          "value": "True (O(n) Best Case)",
          "highlight": true
        },
        {
          "label": "Final Sorted Array",
          "value": "[1, 2, 4, 5, 8]"
        }
      ]
    },
    {
      "id": "bs-summary",
      "title": "Complexity & Stability",
      "tag": "DONE",
      "body": [
        "Worst & Average Time: O(n^2). Best Time: O(n) (with early stop flag on already-sorted input). Auxiliary Space: O(1) in-place.",
        "Stability: Bubble Sort is strictly STABLE because it never swaps equal elements (arr[j] > arr[j+1], strict inequality)."
      ],
      "pseudoLines": [
        1,
        6,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            4,
            5,
            8
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Worst-Case Time",
          "value": "O(n^2)"
        },
        {
          "label": "Best-Case Time",
          "value": "O(n)",
          "highlight": true
        },
        {
          "label": "Auxiliary Space",
          "value": "O(1) in-place"
        },
        {
          "label": "Stability",
          "value": "Stable"
        }
      ]
    }
  ]
};

export default lesson;
