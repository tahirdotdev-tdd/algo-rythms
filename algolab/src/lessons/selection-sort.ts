import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "selection-sort",
  "chapterId": 9,
  "lessonIdx": 2,
  "totalInChapter": 8,
  "title": "Selection Sort",
  "insightLabel": "Minimum Element Selection & Swap",
  "pseudocode": [
    "function selectionSort(arr):",
    "    n = arr.length",
    "    for i from 0 to n - 2:",
    "        minIdx = i",
    "        for j from i + 1 to n - 1:",
    "            if arr[j] < arr[minIdx]: minIdx = j",
    "        if minIdx != i: swap(arr[i], arr[minIdx])"
  ],
  "steps": [
    {
      "id": "ss-goal",
      "title": "Goal & Sample Input: Sort [29, 10, 14, 37, 13]",
      "tag": "SETUP",
      "body": [
        "Selection Sort divides the array into a sorted prefix and an unsorted suffix. In each pass, it finds the minimum element in the unsorted suffix and swaps it into the beginning of the suffix.",
        "Input array: [29, 10, 14, 37, 13]."
      ],
      "pseudoLines": [
        1,
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            29,
            10,
            14,
            37,
            13
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "i (minIdx)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Initial Array",
          "value": "[29, 10, 14, 37, 13]"
        },
        {
          "label": "i",
          "value": "0"
        },
        {
          "label": "Current minIdx",
          "value": "0 (Val: 29)",
          "highlight": true
        }
      ]
    },
    {
      "id": "ss-find-min-1",
      "title": "Pass 0: Scanning for Minimum -> Found 10 at Index 1",
      "tag": "COMPARE",
      "body": [
        "Scan j = 1..4:",
        "j=1: arr[1] (10) < arr[minIdx] (29) -> minIdx becomes 1.",
        "j=2: 14 > 10. j=3: 37 > 10. j=4: 13 > 10.",
        "Minimum element in suffix is 10 at index 1."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            29,
            10,
            14,
            37,
            13
          ],
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "index": 0,
              "label": "i"
            },
            {
              "index": 1,
              "label": "minIdx"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Found Minimum",
          "value": "10 (at index 1)",
          "highlight": true
        },
        {
          "label": "Target Swap Index",
          "value": "i = 0"
        }
      ]
    },
    {
      "id": "ss-swap-1",
      "title": "Pass 0: Swap arr[0] (29) with arr[1] (10)",
      "tag": "SWAP",
      "body": [
        "Swap elements at i=0 and minIdx=1. 10 moves to index 0, and 29 moves to index 1.",
        "Array becomes [10 | 29, 14, 37, 13]. Index 0 is permanently sorted."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            29,
            14,
            37,
            13
          ],
          "highlighted": [
            0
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
          "label": "Sorted Partition",
          "value": "[10]",
          "highlight": true
        },
        {
          "label": "Array",
          "value": "[10, 29, 14, 37, 13]"
        }
      ]
    },
    {
      "id": "ss-pass-1",
      "title": "Pass 1: Find Min in [29, 14, 37, 13] -> Swap 13",
      "tag": "SWAP",
      "body": [
        "At i=1 (val: 29): scan indices 2..4 for minimum.",
        "minIdx is index 4 (val: 13).",
        "Swap arr[1] and arr[4]: 13 and 29 swap.",
        "Array becomes [10, 13 | 14, 37, 29]."
      ],
      "pseudoLines": [
        4,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            13,
            14,
            37,
            29
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "sorted"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Min Found",
          "value": "13 (at idx 4)"
        },
        {
          "label": "Sorted Partition",
          "value": "[10, 13]",
          "highlight": true
        }
      ]
    },
    {
      "id": "ss-pass-2",
      "title": "Pass 2: Min in [14, 37, 29] is 14 -> No Swap",
      "tag": "COMPARE",
      "body": [
        "At i=2 (val: 14): scan indices 3..4. Values 37 and 29 are both > 14.",
        "minIdx remains 2 (minIdx == i). No swap needed!",
        "Array: [10, 13, 14 | 37, 29]."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            13,
            14,
            37,
            29
          ],
          "highlighted": [
            0,
            1,
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "sorted"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "minIdx == i",
          "value": "True (No swap needed)"
        },
        {
          "label": "Sorted Partition",
          "value": "[10, 13, 14]",
          "highlight": true
        }
      ]
    },
    {
      "id": "ss-pass-3",
      "title": "Pass 3: Min in [37, 29] is 29 -> Swap 29 and 37",
      "tag": "SWAP",
      "body": [
        "At i=3 (val: 37): scan index 4 (val: 29). 29 < 37, so minIdx = 4.",
        "Swap arr[3] and arr[4]: array becomes [10, 13, 14, 29, 37].",
        "Only 1 element remains (37), which is trivially in place."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            13,
            14,
            29,
            37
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
              "index": 3,
              "label": "sorted"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Last Swap",
          "value": "37 <-> 29"
        },
        {
          "label": "Final Sorted Array",
          "value": "[10, 13, 14, 29, 37]",
          "highlight": true
        }
      ]
    },
    {
      "id": "ss-swap-count",
      "title": "The Advantage: Minimum Memory Writes (O(n) Swaps)",
      "tag": "VISIT",
      "body": [
        "While Selection Sort makes O(n^2) comparisons, it performs at most O(n) memory write swaps (at most n-1 swaps total).",
        "This makes Selection Sort valuable when memory write cycles are expensive (such as writing to EEPROM or Flash memory)."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            13,
            14,
            29,
            37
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
          "label": "Total Swaps Made",
          "value": "3 swaps (Strictly <= n - 1)",
          "highlight": true
        },
        {
          "label": "Comparisons",
          "value": "n*(n-1)/2 = 10"
        },
        {
          "label": "Memory Writes",
          "value": "Minimal O(n)"
        }
      ]
    },
    {
      "id": "ss-summary",
      "title": "Complexity & Instability",
      "tag": "DONE",
      "body": [
        "Time: O(n^2) in all cases (worst, average, and best). Space: O(1) in-place.",
        "Instability: Selection Sort is NOT stable because long-range swaps can displace equal elements (e.g. [4a, 4b, 2] swaps 4a with 2, placing 4a after 4b)."
      ],
      "pseudoLines": [
        1,
        3,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            13,
            14,
            29,
            37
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
          "label": "Time Complexity",
          "value": "O(n^2) all cases"
        },
        {
          "label": "Total Swaps",
          "value": "O(n) writes",
          "highlight": true
        },
        {
          "label": "Stability",
          "value": "Unstable"
        }
      ]
    }
  ]
};

export default lesson;
