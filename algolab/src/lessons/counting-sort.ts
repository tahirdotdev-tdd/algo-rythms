import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "counting-sort",
  "chapterId": 9,
  "lessonIdx": 6,
  "totalInChapter": 8,
  "title": "Counting Sort",
  "insightLabel": "Non-Comparison Integer Frequency Counting",
  "pseudocode": [
    "function countingSort(arr, k):",
    "    count = array of zeros of size k + 1",
    "    for num in arr: count[num] += 1",
    "    // Prefix sums to find exact positions:",
    "    for i from 1 to k: count[i] += count[i - 1]",
    "    output = array of size arr.length",
    "    for num in reversed(arr):",
    "        output[count[num] - 1] = num; count[num] -= 1",
    "    return output"
  ],
  "steps": [
    {
      "id": "cs-goal",
      "title": "Goal & Sample Input: Non-Comparison O(n + k) Sort",
      "tag": "SETUP",
      "body": [
        "Counting Sort is a non-comparison integer sorting algorithm that breaks the O(n log n) comparison barrier, operating in linear O(n + k) time where k is the range of key values.",
        "Sample input: [4, 2, 2, 8, 3, 3, 1] (size n = 7, values in range 0..8)."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            2,
            2,
            8,
            3,
            3,
            1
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
          "label": "Array Size n",
          "value": "7"
        },
        {
          "label": "Max Value k",
          "value": "8"
        },
        {
          "label": "Time Complexity",
          "value": "O(n + k) Linear!",
          "highlight": true
        }
      ]
    },
    {
      "id": "cs-count-frequencies",
      "title": "Step 1: Compute Frequency Count Array",
      "tag": "MOVE",
      "body": [
        "Iterate through the array and tally occurrences of each number:",
        "count[1] = 1, count[2] = 2, count[3] = 2, count[4] = 1, count[8] = 1.",
        "All other counts are 0."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            1,
            2,
            2,
            1,
            0,
            0,
            0,
            1
          ],
          "highlighted": [
            1,
            2,
            3,
            4,
            8
          ],
          "pointers": [
            {
              "index": 0,
              "label": "val 0..8"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Count Array",
          "value": "[0, 1, 2, 2, 1, 0, 0, 0, 1]",
          "highlight": true
        },
        {
          "label": "Counts of 2",
          "value": "2 occurrences"
        },
        {
          "label": "Counts of 3",
          "value": "2 occurrences"
        }
      ]
    },
    {
      "id": "cs-prefix-sums",
      "title": "Step 2: Accumulate Prefix Sums for Target Indices",
      "tag": "MOVE",
      "body": [
        "Calculate prefix sums: count[i] += count[i-1].",
        "Prefix array: [0, 1, 3, 5, 6, 6, 6, 6, 7].",
        "Each count[v] now represents the number of elements <= v, giving the exact 1-based ending index for value v!"
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            1,
            3,
            5,
            6,
            6,
            6,
            6,
            7
          ],
          "highlighted": [
            1,
            2,
            3,
            4,
            8
          ]
        }
      },
      "insightValues": [
        {
          "label": "Prefix Sums",
          "value": "[0, 1, 3, 5, 6, 6, 6, 6, 7]",
          "highlight": true
        },
        {
          "label": "Elements <= 2",
          "value": "3 (places 2 at index 2)"
        },
        {
          "label": "Elements <= 3",
          "value": "5 (places 3 at index 4)"
        }
      ]
    },
    {
      "id": "cs-place-backwards",
      "title": "Step 3: Build Output Array Backwards (Stability)",
      "tag": "SWAP",
      "body": [
        "Iterate backwards through original array: [4, 2, 2, 8, 3, 3, 1].",
        "Num 1: count[1] = 1 -> place at index 0. count[1] becomes 0.",
        "Num 3: count[3] = 5 -> place at index 4. count[3] becomes 4.",
        "Num 3: count[3] = 4 -> place at index 3. count[3] becomes 3."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            0,
            0,
            3,
            3,
            0,
            0
          ],
          "highlighted": [
            0,
            3,
            4
          ],
          "pointers": [
            {
              "index": 4,
              "label": "placed 3"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Iterating Backwards",
          "value": "Preserves Stability",
          "highlight": true
        },
        {
          "label": "Placed 1",
          "value": "index 0"
        },
        {
          "label": "Placed 3s",
          "value": "indices 3 and 4"
        }
      ]
    },
    {
      "id": "cs-place-remaining",
      "title": "Step 4: Place 8, 2, 2, 4",
      "tag": "SWAP",
      "body": [
        "Num 8: count[8] = 7 -> place at index 6.",
        "Num 2: count[2] = 3 -> place at index 2. count[2] becomes 2.",
        "Num 2: count[2] = 2 -> place at index 1. count[2] becomes 1.",
        "Num 4: count[4] = 6 -> place at index 5.",
        "Output array is populated!"
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            2,
            3,
            3,
            4,
            8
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
          "label": "Final Output",
          "value": "[1, 2, 2, 3, 3, 4, 8]",
          "highlight": true
        },
        {
          "label": "Comparisons Made",
          "value": "0 (Zero comparisons!)"
        }
      ]
    },
    {
      "id": "cs-when-to-use",
      "title": "When to Use: Range k vs Size n",
      "tag": "COMPARE",
      "body": [
        "Counting Sort is phenomenal when range k is small: if k = O(n), running time is strictly O(n) linear.",
        "However, if k >> n (e.g. sorting 10 numbers whose values are up to 1,000,000,000), allocating a count array of 1 billion integers wastes 4GB RAM and O(k) time."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            2,
            3,
            3,
            4,
            8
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
          "label": "Condition for O(n)",
          "value": "k = O(n)",
          "highlight": true
        },
        {
          "label": "If k >> n",
          "value": "Memory explosion (Use Quick/Merge)"
        }
      ]
    },
    {
      "id": "cs-summary",
      "title": "Complexity & Radix Sort Subroutine",
      "tag": "DONE",
      "body": [
        "Time: O(n + k). Space: O(n + k). Stability: Strictly Stable.",
        "Because Counting Sort is stable, it serves as the core subroutine inside Radix Sort to sort multi-digit numbers or strings digit-by-digit."
      ],
      "pseudoLines": [
        1,
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            2,
            3,
            3,
            4,
            8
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
          "label": "Time Complexity",
          "value": "O(n + k)",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(n + k)"
        },
        {
          "label": "Stability",
          "value": "Stable"
        },
        {
          "label": "Subroutine for",
          "value": "Radix Sort"
        }
      ]
    }
  ]
};

export default lesson;
