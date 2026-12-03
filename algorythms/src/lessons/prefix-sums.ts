import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "prefix-sums",
  "chapterId": 2,
  "lessonIdx": 5,
  "totalInChapter": 10,
  "title": "Prefix Sums",
  "insightLabel": "Cumulative Sum Table",
  "pseudocode": [
    "function buildPrefix(arr):",
    "    P = new Array(arr.length)",
    "    P[0] = arr[0]",
    "    for i = 1 to arr.length - 1:",
    "        P[i] = P[i - 1] + arr[i]",
    "    return P",
    "",
    "function rangeSum(P, left, right):",
    "    if left == 0: return P[right]",
    "    return P[right] - P[left - 1]"
  ],
  "steps": [
    {
      "id": "ps-setup",
      "title": "Goal & Sample Input: Range Sum Queries",
      "tag": "SETUP",
      "body": [
        "Answering frequent range sum queries sum(L..R) on an array naively costs O(n) per query. Prefix sums precompute cumulative totals in O(n) once, allowing every future range query to run in instant O(1) time.",
        "We use array A = [3, 1, 4, 1, 5, 9, 2] and will query the range sum of indices 2 through 5."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            1,
            4,
            1,
            5,
            9,
            2
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "A[0]"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array Length (n)",
          "value": "7"
        },
        {
          "label": "Query Goal",
          "value": "sum(A[2..5])"
        },
        {
          "label": "Query Cost",
          "value": "O(1) with Prefix Table"
        }
      ]
    },
    {
      "id": "ps-base",
      "title": "Base Case: P[0] = A[0] = 3",
      "tag": "VISIT",
      "body": [
        "Initialize P[0] = A[0] = 3. The prefix sum of a single element is the element itself."
      ],
      "pseudoLines": [
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "P[0] = 3"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "P[0]",
          "value": "3"
        },
        {
          "label": "Formula",
          "value": "P[0] = A[0]"
        }
      ]
    },
    {
      "id": "ps-build-1-2",
      "title": "Build Indices 1 and 2: P[1]=4, P[2]=8",
      "tag": "VISIT",
      "body": [
        "Compute P[1] = P[0] + A[1] = 3 + 1 = 4.",
        "Compute P[2] = P[1] + A[2] = 4 + 4 = 8. Each entry adds the current array element to the running total."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            4,
            8,
            0,
            0,
            0,
            0
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "P[2] = 8"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "P[1]",
          "value": "3 + 1 = 4"
        },
        {
          "label": "P[2]",
          "value": "4 + 4 = 8"
        }
      ]
    },
    {
      "id": "ps-build-3-4",
      "title": "Build Indices 3 and 4: P[3]=9, P[4]=14",
      "tag": "VISIT",
      "body": [
        "Compute P[3] = P[2] + A[3] = 8 + 1 = 9.",
        "Compute P[4] = P[3] + A[4] = 9 + 5 = 14."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            4,
            8,
            9,
            14,
            0,
            0
          ],
          "highlighted": [
            3,
            4
          ],
          "pointers": [
            {
              "index": 4,
              "label": "P[4] = 14"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "P[3]",
          "value": "8 + 1 = 9"
        },
        {
          "label": "P[4]",
          "value": "9 + 5 = 14"
        }
      ]
    },
    {
      "id": "ps-build-complete",
      "title": "Complete Table: P[5]=23, P[6]=25",
      "tag": "VISIT",
      "body": [
        "Compute P[5] = 14 + 9 = 23, and P[6] = 23 + 2 = 25.",
        "The full prefix sum array P = [3, 4, 8, 9, 14, 23, 25] is now complete."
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
            3,
            4,
            8,
            9,
            14,
            23,
            25
          ],
          "highlighted": [
            5,
            6
          ],
          "pointers": [
            {
              "index": 6,
              "label": "P[6] = 25"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "P[5]",
          "value": "23"
        },
        {
          "label": "P[6] (Total Sum)",
          "value": "25",
          "highlight": true
        }
      ]
    },
    {
      "id": "ps-query-formulate",
      "title": "Formulating Range Query: sum(2..5)",
      "tag": "COMPARE",
      "body": [
        "To find sum of elements A[2..5] ([4, 1, 5, 9]), we observe that P[5] contains sum(A[0..5]), and P[1] contains sum(A[0..1]).",
        "Subtracting the unused prefix yields: rangeSum(2, 5) = P[5] - P[1]."
      ],
      "pseudoLines": [
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            4,
            8,
            9,
            14,
            23,
            25
          ],
          "highlighted": [
            1,
            5
          ],
          "pointers": [
            {
              "index": 1,
              "label": "P[1] = 4 (subtract)"
            },
            {
              "index": 5,
              "label": "P[5] = 23 (total)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Range",
          "value": "A[2..5]"
        },
        {
          "label": "Formula",
          "value": "P[5] - P[1]",
          "highlight": true
        }
      ]
    },
    {
      "id": "ps-query-calc",
      "title": "O(1) Evaluation: 23 - 4 = 19",
      "tag": "FOUND",
      "body": [
        "Calculate P[5] - P[1] = 23 - 4 = 19.",
        "Verification: 4 + 1 + 5 + 9 = 19. The result is computed instantly in a single arithmetic subtraction."
      ],
      "pseudoLines": [
        10
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            4,
            8,
            9,
            14,
            23,
            25
          ],
          "highlighted": [
            1,
            5
          ],
          "pointers": [
            {
              "index": 5,
              "label": "Result = 19"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "P[5]",
          "value": "23"
        },
        {
          "label": "P[1]",
          "value": "4"
        },
        {
          "label": "Range Sum Result",
          "value": "19",
          "highlight": true
        }
      ]
    },
    {
      "id": "ps-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "Prefix sums transform range sum queries from O(n) into O(1), making it ideal for workloads with frequent queries on static data.",
        "Common Pitfall: Subtracting P[left] instead of P[left - 1], which incorrectly excludes A[left] from the computed range sum."
      ],
      "pseudoLines": [
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            4,
            8,
            9,
            14,
            23,
            25
          ],
          "highlighted": [
            2,
            3,
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Preprocessing Time",
          "value": "O(n)"
        },
        {
          "label": "Per Query Time",
          "value": "O(1)",
          "highlight": true
        },
        {
          "label": "Auxiliary Space",
          "value": "O(n)"
        }
      ]
    }
  ]
};

export default lesson;
