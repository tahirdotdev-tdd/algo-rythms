import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "merge-sort",
  "chapterId": 9,
  "lessonIdx": 4,
  "totalInChapter": 8,
  "title": "Merge Sort",
  "insightLabel": "Divide & Conquer Recursion Tree",
  "pseudocode": [
    "function mergeSort(arr):",
    "    if arr.length <= 1: return arr",
    "    mid = floor(arr.length / 2)",
    "    left = mergeSort(arr[0 ... mid - 1])",
    "    right = mergeSort(arr[mid ... end])",
    "    return merge(left, right)",
    "",
    "function merge(left, right):",
    "    // Two-pointer merge into sorted output in O(n) time"
  ],
  "steps": [
    {
      "id": "ms-goal",
      "title": "Goal & Sample Input: Divide & Conquer Recursion",
      "tag": "SETUP",
      "body": [
        "Merge Sort is a stable divide-and-conquer algorithm with guaranteed O(n log n) time across all inputs. It divides the array into halves until subarrays have size 1, then merges sorted subarrays.",
        "Sample input: [38, 27, 43, 3, 9, 82, 10] (length n = 7)."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            38,
            27,
            43,
            3,
            9,
            82,
            10
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5,
            6
          ],
          "pointers": [
            {
              "index": 3,
              "label": "mid"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Original Array",
          "value": "[38, 27, 43, 3, 9, 82, 10]"
        },
        {
          "label": "Recursion Depth",
          "value": "Level 0"
        },
        {
          "label": "Target",
          "value": "O(n log n) Guaranteed",
          "highlight": true
        }
      ]
    },
    {
      "id": "ms-divide-level-1",
      "title": "Division Level 1: Split into Halves",
      "tag": "RECURSE",
      "body": [
        "mid = 4. Split into two halves:",
        "Left: [38, 27, 43, 3] (size 4).",
        "Right: [9, 82, 10] (size 3)."
      ],
      "pseudoLines": [
        3,
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            38,
            27,
            43,
            3,
            9,
            82,
            10
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ],
          "pointers": [
            {
              "index": 0,
              "label": "Left"
            },
            {
              "index": 4,
              "label": "Right"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Left Half",
          "value": "[38, 27, 43, 3]"
        },
        {
          "label": "Right Half",
          "value": "[9, 82, 10]"
        },
        {
          "label": "Tree Level",
          "value": "Level 1",
          "highlight": true
        }
      ]
    },
    {
      "id": "ms-divide-to-base",
      "title": "Division Level 2 & 3: Atomic Base Cases (Size 1)",
      "tag": "RECURSE",
      "body": [
        "Divide down to single elements: [38], [27], [43], [3], [9], [82], [10].",
        "A single element is trivially sorted (base case `arr.length <= 1`). The division phase completes."
      ],
      "pseudoLines": [
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            38,
            27,
            43,
            3,
            9,
            82,
            10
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
          "label": "Subarray Size",
          "value": "1 element each"
        },
        {
          "label": "Max Tree Depth",
          "value": "ceil(log2(7)) = 3",
          "highlight": true
        }
      ]
    },
    {
      "id": "ms-merge-pairs",
      "title": "Merge Level 1: Merge Pairs into Sorted Subarrays",
      "tag": "MOVE",
      "body": [
        "merge([38], [27]) -> [27, 38].",
        "merge([43], [3]) -> [3, 43].",
        "merge([9], [82]) -> [9, 82].",
        "[10] carries forward."
      ],
      "pseudoLines": [
        6,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            27,
            38,
            3,
            43,
            9,
            82,
            10
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ],
          "pointers": [
            {
              "index": 0,
              "label": "[27,38]"
            },
            {
              "index": 2,
              "label": "[3,43]"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Merged Pairs",
          "value": "[27,38], [3,43], [9,82], [10]",
          "highlight": true
        },
        {
          "label": "Merge Work",
          "value": "O(n) comparisons"
        }
      ]
    },
    {
      "id": "ms-merge-left-half",
      "title": "Merge: merge([27, 38], [3, 43]) -> [3, 27, 38, 43]",
      "tag": "MOVE",
      "body": [
        "Two-pointer merge on left halves:",
        "Compare 27 and 3 -> pick 3.",
        "Compare 27 and 43 -> pick 27.",
        "Compare 38 and 43 -> pick 38.",
        "Exhaust left -> take 43.",
        "Resulting sorted left half: [3, 27, 38, 43]."
      ],
      "pseudoLines": [
        6,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            27,
            38,
            43,
            9,
            82,
            10
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ],
          "pointers": [
            {
              "index": 0,
              "label": "Sorted Left"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Left Half Sorted",
          "value": "[3, 27, 38, 43]",
          "highlight": true
        },
        {
          "label": "Right Half Pending",
          "value": "merge([9, 82], [10])"
        }
      ]
    },
    {
      "id": "ms-merge-right-half",
      "title": "Merge Right Half: merge([9, 82], [10]) -> [9, 10, 82]",
      "tag": "MOVE",
      "body": [
        "Compare 9 and 10 -> pick 9.",
        "Compare 82 and 10 -> pick 10.",
        "Take remaining 82.",
        "Resulting sorted right half: [9, 10, 82]. Both halves are now completely sorted!"
      ],
      "pseudoLines": [
        6,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            27,
            38,
            43,
            9,
            10,
            82
          ],
          "highlighted": [
            4,
            5,
            6
          ],
          "pointers": [
            {
              "index": 0,
              "label": "L: [3,27,38,43]"
            },
            {
              "index": 4,
              "label": "R: [9,10,82]"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Sorted Left Half",
          "value": "[3, 27, 38, 43]"
        },
        {
          "label": "Sorted Right Half",
          "value": "[9, 10, 82]",
          "highlight": true
        }
      ]
    },
    {
      "id": "ms-final-merge",
      "title": "Final Merge: Two-Pointer Unification in O(n)",
      "tag": "MOVE",
      "body": [
        "Merge [3, 27, 38, 43] and [9, 10, 82]:",
        "Pick 3 -> pick 9 -> pick 10 -> pick 27 -> pick 38 -> pick 43 -> pick 82.",
        "Final merged array: [3, 9, 10, 27, 38, 43, 82]."
      ],
      "pseudoLines": [
        6,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            9,
            10,
            27,
            38,
            43,
            82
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
          "label": "Final Sorted Array",
          "value": "[3, 9, 10, 27, 38, 43, 82]",
          "highlight": true
        },
        {
          "label": "Total Merges",
          "value": "3 levels of O(n)"
        }
      ]
    },
    {
      "id": "ms-summary",
      "title": "Complexity & External Sorting",
      "tag": "DONE",
      "body": [
        "Time Complexity: T(n) = 2*T(n/2) + O(n) = O(n log n) in ALL cases (worst, average, and best).",
        "Space Complexity: O(n) auxiliary memory for buffer merging.",
        "Stability: Strictly Stable. Application: External Sorting (sorting petabytes of data that exceed RAM by streaming chunks from disk)."
      ],
      "pseudoLines": [
        1,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            9,
            10,
            27,
            38,
            43,
            82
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
          "value": "O(n log n) Guaranteed",
          "highlight": true
        },
        {
          "label": "Auxiliary Memory",
          "value": "O(n)"
        },
        {
          "label": "Stability",
          "value": "Stable"
        },
        {
          "label": "Ideal For",
          "value": "Linked Lists & External Disk Sort"
        }
      ]
    }
  ]
};

export default lesson;
