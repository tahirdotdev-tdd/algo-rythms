import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "quick-sort",
  "chapterId": 9,
  "lessonIdx": 5,
  "totalInChapter": 8,
  "title": "Quick Sort",
  "insightLabel": "Lomuto Partitioning & Pivot Placement",
  "pseudocode": [
    "function quickSort(arr, low, high):",
    "    if low < high:",
    "        p = partition(arr, low, high)",
    "        quickSort(arr, low, p - 1)",
    "        quickSort(arr, p + 1, high)",
    "",
    "function partition(arr, low, high):",
    "    pivot = arr[high]",
    "    i = low - 1",
    "    for j from low to high - 1:",
    "        if arr[j] <= pivot: i += 1; swap(arr[i], arr[j])",
    "    swap(arr[i + 1], arr[high])",
    "    return i + 1"
  ],
  "steps": [
    {
      "id": "qs-goal",
      "title": "Goal & Sample Input: Sort [10, 80, 30, 90, 40, 50, 70]",
      "tag": "SETUP",
      "body": [
        "Quick Sort is an in-place divide-and-conquer algorithm. It selects a \"pivot\" element, partitions the array so elements <= pivot are on the left and elements > pivot are on the right, then recurses on both partitions.",
        "Sample input: [10, 80, 30, 90, 40, 50, 70]. Lomuto partition chooses last element (70) as pivot."
      ],
      "pseudoLines": [
        1,
        2,
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            80,
            30,
            90,
            40,
            50,
            70
          ],
          "highlighted": [
            6
          ],
          "pointers": [
            {
              "index": 0,
              "label": "j"
            },
            {
              "index": 6,
              "label": "pivot=70"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array",
          "value": "[10, 80, 30, 90, 40, 50, 70]"
        },
        {
          "label": "Pivot",
          "value": "70 (at index 6)",
          "highlight": true
        },
        {
          "label": "i pointer",
          "value": "-1 (Border of <= pivot)"
        }
      ]
    },
    {
      "id": "qs-step-10",
      "title": "j=0: 10 <= 70 -> Increment i to 0 & Swap",
      "tag": "SWAP",
      "body": [
        "arr[j] = 10 <= 70. Increment i to 0. Swap arr[0] with arr[0] (self swap).",
        "Partition of elements <= pivot contains [10]. Advance j to 1."
      ],
      "pseudoLines": [
        10,
        11
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            80,
            30,
            90,
            40,
            50,
            70
          ],
          "highlighted": [
            0,
            6
          ],
          "pointers": [
            {
              "index": 0,
              "label": "i=0"
            },
            {
              "index": 1,
              "label": "j=1"
            },
            {
              "index": 6,
              "label": "pivot"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "i index",
          "value": "0"
        },
        {
          "label": "j index",
          "value": "1"
        },
        {
          "label": "Left partition",
          "value": "[10]"
        }
      ]
    },
    {
      "id": "qs-step-80-30",
      "title": "j=1 (80 > 70) & j=2 (30 <= 70) -> Swap 80 and 30",
      "tag": "SWAP",
      "body": [
        "j=1: arr[1] = 80 > 70. Skip. i stays 0.",
        "j=2: arr[2] = 30 <= 70. Increment i to 1. Swap arr[i=1] (80) with arr[j=2] (30)!",
        "Array becomes [10, 30, 80, 90, 40, 50, 70]."
      ],
      "pseudoLines": [
        10,
        11
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            30,
            80,
            90,
            40,
            50,
            70
          ],
          "highlighted": [
            1,
            2,
            6
          ],
          "pointers": [
            {
              "index": 1,
              "label": "i=1"
            },
            {
              "index": 3,
              "label": "j=3"
            },
            {
              "index": 6,
              "label": "pivot"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Swapped",
          "value": "80 <-> 30",
          "highlight": true
        },
        {
          "label": "Array",
          "value": "[10, 30, 80, 90, 40, 50, 70]"
        },
        {
          "label": "i index",
          "value": "1"
        }
      ]
    },
    {
      "id": "qs-step-40-50",
      "title": "Process 90, 40, 50: Swaps to Left Partition",
      "tag": "SWAP",
      "body": [
        "j=3: 90 > 70 -> skip.",
        "j=4: 40 <= 70 -> i becomes 2. Swap arr[2] (80) with arr[4] (40). Array: [10, 30, 40, 90, 80, 50, 70].",
        "j=5: 50 <= 70 -> i becomes 3. Swap arr[3] (90) with arr[5] (50). Array: [10, 30, 40, 50, 80, 90, 70]."
      ],
      "pseudoLines": [
        10,
        11
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            30,
            40,
            50,
            80,
            90,
            70
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            6
          ],
          "pointers": [
            {
              "index": 3,
              "label": "i=3"
            },
            {
              "index": 6,
              "label": "pivot"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "i index",
          "value": "3"
        },
        {
          "label": "<= 70 Elements",
          "value": "[10, 30, 40, 50]"
        },
        {
          "label": "> 70 Elements",
          "value": "[80, 90]",
          "highlight": true
        }
      ]
    },
    {
      "id": "qs-place-pivot",
      "title": "Final Step: Swap Pivot (70) into Position i+1",
      "tag": "SWAP",
      "body": [
        "j loop finishes. Swap arr[i+1] (arr[4] = 80) with pivot arr[high] (arr[6] = 70).",
        "Array becomes [10, 30, 40, 50, 70, 90, 80].",
        "Pivot 70 is now at index 4 — permanently in its final sorted position!"
      ],
      "pseudoLines": [
        12,
        13
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            30,
            40,
            50,
            70,
            90,
            80
          ],
          "highlighted": [
            4
          ],
          "pointers": [
            {
              "index": 4,
              "label": "PIVOT LOCKED"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Pivot Position",
          "value": "Index 4 (val: 70)",
          "highlight": true
        },
        {
          "label": "Left Subarray",
          "value": "[10, 30, 40, 50]"
        },
        {
          "label": "Right Subarray",
          "value": "[90, 80]"
        }
      ]
    },
    {
      "id": "qs-recurse-partitions",
      "title": "Recurse on Left and Right Subarrays",
      "tag": "RECURSE",
      "body": [
        "Recurse on Left: quickSort(arr, 0, 3) on [10, 30, 40, 50]. Already sorted!",
        "Recurse on Right: quickSort(arr, 5, 6) on [90, 80]. Pivot 80 swaps with 90 -> [80, 90].",
        "Array is fully sorted: [10, 30, 40, 50, 70, 80, 90]."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            30,
            40,
            50,
            70,
            80,
            90
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ]
        }
      },
      "insightValues": [
        {
          "label": "Entire Array Sorted",
          "value": "[10, 30, 40, 50, 70, 80, 90]",
          "highlight": true
        },
        {
          "label": "Subarrays Combined",
          "value": "In-place (0 extra buffers)"
        }
      ]
    },
    {
      "id": "qs-worst-case-warning",
      "title": "Worst Case O(n^2) & Randomized Pivot Mitigation",
      "tag": "COMPARE",
      "body": [
        "If the array is already sorted and we pick the last element as pivot, partitions are unbalanced: sizes 0 and n-1 at each step.",
        "This degrades performance to O(n^2) worst case!",
        "Mitigation: Pick a RANDOM pivot or use Median-of-Three (median of first, middle, last), which restores expected O(n log n) runtime with high probability."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            30,
            40,
            50,
            70,
            80,
            90
          ],
          "highlighted": [
            0,
            3,
            6
          ],
          "pointers": [
            {
              "index": 3,
              "label": "Median-of-3"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Worst Case",
          "value": "O(n^2) on bad pivot",
          "highlight": true
        },
        {
          "label": "Solution",
          "value": "Randomized / Median-of-Three"
        },
        {
          "label": "Average Runtime",
          "value": "1.386 * n * log n"
        }
      ]
    },
    {
      "id": "qs-summary",
      "title": "Complexity & In-Place Performance",
      "tag": "DONE",
      "body": [
        "Average Time: O(n log n). Worst Time: O(n^2). Auxiliary Space: O(log n) call stack space.",
        "Quick Sort is typically 2x to 3x faster than Merge Sort and Heap Sort in practice due to tight inner loop cache locality and minimal memory movement."
      ],
      "pseudoLines": [
        1,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            30,
            40,
            50,
            70,
            80,
            90
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ]
        }
      },
      "insightValues": [
        {
          "label": "Average Time",
          "value": "O(n log n)",
          "highlight": true
        },
        {
          "label": "Worst Time",
          "value": "O(n^2)"
        },
        {
          "label": "Auxiliary Space",
          "value": "O(log n) call stack"
        },
        {
          "label": "Speed Advantage",
          "value": "Fastest in-memory sorting"
        }
      ]
    }
  ]
};

export default lesson;
