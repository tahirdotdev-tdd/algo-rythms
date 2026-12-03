import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "divide-conquer",
  "chapterId": 1,
  "lessonIdx": 4,
  "totalInChapter": 4,
  "title": "Divide & Conquer",
  "insightLabel": "Subarray States",
  "pseudocode": [
    "function mergeSort(arr):",
    "  // 1. Base Case: size 0 or 1 is already sorted",
    "  if arr.length <= 1: return arr",
    "  // 2. Divide: split into two equal halves",
    "  mid = arr.length / 2",
    "  left = mergeSort(arr[0..mid-1])",
    "  right = mergeSort(arr[mid..end])",
    "  // 3. Combine: merge two sorted lists in O(n) time",
    "  return merge(left, right)"
  ],
  "steps": [
    {
      "id": "dc-setup",
      "title": "Goal & Sample Input: 8-Element Array",
      "tag": "SETUP",
      "body": [
        "Divide and Conquer breaks a problem into smaller independent sub-problems of the same type, solves them recursively, and combines their solutions.",
        "We sort an unsorted 8-element array: [8, 3, 5, 1, 9, 2, 7, 4] using Merge Sort."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 0,
          "groups": [
            [
              "8",
              "3",
              "5",
              "1",
              "9",
              "2",
              "7",
              "4"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Input Array",
          "value": "[8, 3, 5, 1, 9, 2, 7, 4]"
        },
        {
          "label": "Length n",
          "value": "8"
        },
        {
          "label": "Recursion Depth",
          "value": "log2(8) = 3 levels"
        }
      ]
    },
    {
      "id": "dc-split-1",
      "title": "Divide Stage: Halving into 2 Subarrays of 4",
      "tag": "MOVE",
      "body": [
        "The algorithm calculates mid = 4 and splits the input into two independent subarrays: left = [8, 3, 5, 1] and right = [9, 2, 7, 4].",
        "Both halves can now be sorted independently."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 1,
          "groups": [
            [
              "8",
              "3",
              "5",
              "1"
            ],
            [
              "9",
              "2",
              "7",
              "4"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Sub-problems",
          "value": "2 halves of size 4"
        },
        {
          "label": "Left Half",
          "value": "[8, 3, 5, 1]"
        },
        {
          "label": "Right Half",
          "value": "[9, 2, 7, 4]"
        }
      ]
    },
    {
      "id": "dc-split-2",
      "title": "Divide Stage: Subarrays of Size 2",
      "tag": "MOVE",
      "body": [
        "Dividing continues recursively. Each 4-element subarray is split again into pairs of size 2.",
        "We now have 4 pairs: [8, 3], [5, 1], [9, 2], and [7, 4]."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 2,
          "groups": [
            [
              "8",
              "3"
            ],
            [
              "5",
              "1"
            ],
            [
              "9",
              "2"
            ],
            [
              "7",
              "4"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Sub-problems",
          "value": "4 pairs of size 2"
        },
        {
          "label": "Tree Level",
          "value": "Level 2"
        }
      ]
    },
    {
      "id": "dc-base-case",
      "title": "Base Case Reached: 8 Single Elements",
      "tag": "FOUND",
      "body": [
        "Each pair splits into single-element subarrays of size 1: [8], [3], [5], [1], [9], [2], [7], [4].",
        "Condition arr.length <= 1 is met. An array of 1 element is trivially sorted, so recursion reaches its bottom."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 3,
          "groups": [
            [
              "8"
            ],
            [
              "3"
            ],
            [
              "5"
            ],
            [
              "1"
            ],
            [
              "9"
            ],
            [
              "2"
            ],
            [
              "7"
            ],
            [
              "4"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Base Cases",
          "value": "8 sorted singletons"
        },
        {
          "label": "Divide Complete",
          "value": "Beginning Combine Phase",
          "highlight": true
        }
      ]
    },
    {
      "id": "dc-merge-pairs",
      "title": "Combine Stage: Merging into Sorted Pairs",
      "tag": "MOVE",
      "body": [
        "Now the combine phase begins. Adjacent pairs of singletons are merged by comparing their smallest elements.",
        "8 and 3 merge to [3, 8]; 5 and 1 merge to [1, 5]; 9 and 2 merge to [2, 9]; 7 and 4 merge to [4, 7]."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 2,
          "groups": [
            [
              "3",
              "8"
            ],
            [
              "1",
              "5"
            ],
            [
              "2",
              "9"
            ],
            [
              "4",
              "7"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Merged Pairs",
          "value": "[3, 8], [1, 5], [2, 9], [4, 7]"
        },
        {
          "label": "Merge Cost at Level",
          "value": "O(n) comparisons"
        }
      ]
    },
    {
      "id": "dc-merge-halves",
      "title": "Combine Stage: Merging into 4-Element Halves",
      "tag": "MOVE",
      "body": [
        "Merging [3, 8] with [1, 5] yields sorted left half [1, 3, 5, 8]. Merging [2, 9] with [4, 7] yields sorted right half [2, 4, 7, 9].",
        "Each merge step takes linear time proportional to the elements being merged."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 1,
          "groups": [
            [
              "1",
              "3",
              "5",
              "8"
            ],
            [
              "2",
              "4",
              "7",
              "9"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Left Sorted",
          "value": "[1, 3, 5, 8]"
        },
        {
          "label": "Right Sorted",
          "value": "[2, 4, 7, 9]"
        }
      ]
    },
    {
      "id": "dc-merge-final",
      "title": "Final Combine: Fully Sorted Array",
      "tag": "RETURN",
      "body": [
        "The final two 4-element halves are merged with two pointers stepping through left and right. The smaller item is placed into the output array.",
        "The result is the completely sorted array: [1, 2, 3, 4, 5, 7, 8, 9]."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 0,
          "groups": [
            [
              "1",
              "2",
              "3",
              "4",
              "5",
              "7",
              "8",
              "9"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Final Result",
          "value": "[1, 2, 3, 4, 5, 7, 8, 9]",
          "highlight": true
        },
        {
          "label": "Total Merging Passes",
          "value": "log2(8) = 3 passes"
        }
      ]
    },
    {
      "id": "dc-conclusion",
      "title": "Master Theorem & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "The recurrence relation is T(n) = 2T(n/2) + O(n). By the Master Theorem (Case 2), log2(2) = 1, giving exact O(n log n) runtime.",
        "Merge Sort is stable and guaranteed O(n log n) worst-case, but requires O(n) auxiliary space to hold the temporary merged arrays."
      ],
      "pseudoLines": [
        1,
        8
      ],
      "diagramState": {
        "type": "divconq",
        "data": {
          "level": 0,
          "groups": [
            [
              "1",
              "2",
              "3",
              "4",
              "5",
              "7",
              "8",
              "9"
            ]
          ],
          "active": 0
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n log n) guaranteed"
        },
        {
          "label": "Space Complexity",
          "value": "O(n) auxiliary"
        },
        {
          "label": "Stability",
          "value": "Stable sort",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
