import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "two-pointers",
  "chapterId": 2,
  "lessonIdx": 3,
  "totalInChapter": 10,
  "title": "Two Pointers",
  "insightLabel": "Pointer Convergence",
  "pseudocode": [
    "function twoSumSorted(arr, target):",
    "    left = 0, right = arr.length - 1",
    "    while left < right:",
    "        current_sum = arr[left] + arr[right]",
    "        if current_sum == target:",
    "            return (left, right)",
    "        else if current_sum < target:",
    "            left++ // need larger sum",
    "        else:",
    "            right-- // need smaller sum",
    "    return null"
  ],
  "steps": [
    {
      "id": "tp-setup",
      "title": "Goal & Sample Input: Sorted Two-Sum",
      "tag": "SETUP",
      "body": [
        "Given a sorted array of numbers, find two numbers whose sum equals a given target. Brute force nested loops require O(n^2) comparisons.",
        "We run the two-pointer technique on sorted array [2, 7, 11, 15, 19, 28] with target sum = 26."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            0,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "left (0)"
            },
            {
              "index": 5,
              "label": "right (5)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Sum",
          "value": "26"
        },
        {
          "label": "Left Pointer",
          "value": "arr[0] = 2"
        },
        {
          "label": "Right Pointer",
          "value": "arr[5] = 28"
        }
      ]
    },
    {
      "id": "tp-compare-1",
      "title": "Iteration 1: Sum = 2 + 28 = 30",
      "tag": "COMPARE",
      "body": [
        "Calculate current_sum = arr[left] + arr[right] = 2 + 28 = 30.",
        "We compare 30 with target 26. Since 30 > 26, the sum is too large."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            0,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "left"
            },
            {
              "index": 5,
              "label": "right"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Sum Computed",
          "value": "30"
        },
        {
          "label": "Target",
          "value": "26"
        },
        {
          "label": "Status",
          "value": "30 > 26 (Too Large)",
          "highlight": true
        }
      ]
    },
    {
      "id": "tp-move-right",
      "title": "Decrement Right: 30 > 26",
      "tag": "MOVE",
      "body": [
        "Because the array is sorted, pairing arr[5] (28) with any other element would produce an even larger sum. Thus, 28 can never be part of the solution.",
        "We safely eliminate index 5 and decrement right to 4 (value 19)."
      ],
      "pseudoLines": [
        9,
        10
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            0,
            4
          ],
          "pointers": [
            {
              "index": 0,
              "label": "left (0)"
            },
            {
              "index": 4,
              "label": "right (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Right",
          "value": "index 4 (val 19)"
        },
        {
          "label": "Left",
          "value": "index 0 (val 2)"
        }
      ]
    },
    {
      "id": "tp-compare-2",
      "title": "Iteration 2: Sum = 2 + 19 = 21",
      "tag": "COMPARE",
      "body": [
        "Calculate current_sum = arr[left] + arr[right] = 2 + 19 = 21.",
        "Comparing 21 with target 26: 21 < 26. The sum is too small."
      ],
      "pseudoLines": [
        3,
        4,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            0,
            4
          ],
          "pointers": [
            {
              "index": 0,
              "label": "left"
            },
            {
              "index": 4,
              "label": "right"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Sum Computed",
          "value": "21"
        },
        {
          "label": "Target",
          "value": "26"
        },
        {
          "label": "Status",
          "value": "21 < 26 (Too Small)",
          "highlight": true
        }
      ]
    },
    {
      "id": "tp-move-left",
      "title": "Increment Left: 21 < 26",
      "tag": "MOVE",
      "body": [
        "Pairing arr[0] (2) with any remaining element cannot reach 26 because arr[4] is the largest candidate remaining.",
        "We eliminate index 0 and advance left to 1 (value 7)."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            1,
            4
          ],
          "pointers": [
            {
              "index": 1,
              "label": "left (1)"
            },
            {
              "index": 4,
              "label": "right (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Left",
          "value": "index 1 (val 7)"
        },
        {
          "label": "Right",
          "value": "index 4 (val 19)"
        }
      ]
    },
    {
      "id": "tp-compare-3",
      "title": "Iteration 3: Sum = 7 + 19 = 26",
      "tag": "COMPARE",
      "body": [
        "Calculate current_sum = arr[1] + arr[4] = 7 + 19 = 26.",
        "26 == 26! The current sum matches our target exactly."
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
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            1,
            4
          ],
          "pointers": [
            {
              "index": 1,
              "label": "7"
            },
            {
              "index": 4,
              "label": "19"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Sum Computed",
          "value": "26"
        },
        {
          "label": "Target",
          "value": "26"
        },
        {
          "label": "Match",
          "value": "Exact Match!",
          "highlight": true
        }
      ]
    },
    {
      "id": "tp-found",
      "title": "Target Pair Found at Indices (1, 4)",
      "tag": "FOUND",
      "body": [
        "We return indices (1, 4) with values 7 and 19. The algorithm terminates without scanning remaining elements.",
        "Every step eliminated one element from consideration, making this solution strictly linear."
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
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            1,
            4
          ],
          "pointers": [
            {
              "index": 1,
              "label": "arr[1] = 7"
            },
            {
              "index": 4,
              "label": "arr[4] = 19"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Solution Pair",
          "value": "(7, 19)",
          "highlight": true
        },
        {
          "label": "Indices",
          "value": "(1, 4)"
        },
        {
          "label": "Total Iterations",
          "value": "3"
        }
      ]
    },
    {
      "id": "tp-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "The two-pointer technique achieves O(n) time complexity and O(1) auxiliary space, drastically outperforming brute force O(n^2).",
        "Common Pitfall: Attempting to use two pointers converging from both ends on an unsorted array; sorting first (O(n log n)) is strictly required."
      ],
      "pseudoLines": [
        1,
        2,
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            7,
            11,
            15,
            19,
            28
          ],
          "highlighted": [
            1,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n)",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(1) auxiliary"
        },
        {
          "label": "Precondition",
          "value": "Array must be sorted"
        }
      ]
    }
  ]
};

export default lesson;
