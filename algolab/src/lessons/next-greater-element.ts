import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "next-greater-element",
  "chapterId": 4,
  "lessonIdx": 4,
  "totalInChapter": 7,
  "title": "Next Greater Element",
  "insightLabel": "Resolved Next Greater Mapping",
  "pseudocode": [
    "function nextGreater(arr):",
    "    res = array of size n, filled with -1",
    "    stack = [] // stores indices",
    "    for i = 0 to n - 1:",
    "        while stack.length > 0 and arr[i] > arr[stack.top()]:",
    "            idx = stack.pop()",
    "            res[idx] = arr[i]",
    "        stack.push(i)",
    "    return res"
  ],
  "steps": [
    {
      "id": "nge-setup",
      "title": "Goal & Sample Input: Find First Greater Right",
      "tag": "SETUP",
      "body": [
        "For each element in an array, find the first element to its right that is strictly greater. If none exists, output -1.",
        "Input: [2, 1, 2, 4, 3]. We maintain a monotonic stack of indices waiting for their next greater element."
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
            1,
            2,
            4,
            3
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "i = 0"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Input Array",
          "value": "[2, 1, 2, 4, 3]"
        },
        {
          "label": "Result So Far",
          "value": "[-1, -1, -1, -1, -1]"
        }
      ]
    },
    {
      "id": "nge-idx-0-1",
      "title": "Push Index 0 (val 2) and Index 1 (val 1)",
      "tag": "PUSH",
      "body": [
        "At i=0 (val 2): stack empty, push index 0.",
        "At i=1 (val 1): arr[1] (1) < arr[0] (2). Push index 1. Stack: [idx 0 (2), idx 1 (1)]."
      ],
      "pseudoLines": [
        4,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            2,
            4,
            3
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "i = 1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Stack Indices",
          "value": "[0, 1]"
        },
        {
          "label": "Stack Values",
          "value": "[2, 1]"
        }
      ]
    },
    {
      "id": "nge-idx-2-resolve",
      "title": "At i=2 (val 2): Resolve Next Greater for val 1",
      "tag": "POP",
      "body": [
        "At i=2 (val 2): arr[2] (2) > arr[stack.top()] (1).",
        "Pop index 1! The next greater element for index 1 (val 1) is 2! Set res[1] = 2.",
        "Next compare: arr[2] (2) is not > arr[0] (2). Stop popping. Push index 2. Stack: [idx 0, idx 2]."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            2,
            4,
            3
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "index": 1,
              "label": "res[1] = 2"
            },
            {
              "index": 2,
              "label": "i = 2"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Resolved Index 1",
          "value": "res[1] = 2",
          "highlight": true
        },
        {
          "label": "Stack",
          "value": "[0, 2]"
        }
      ]
    },
    {
      "id": "nge-idx-3-resolve-all",
      "title": "At i=3 (val 4): Resolve Both 2s",
      "tag": "POP",
      "body": [
        "At i=3 (val 4): arr[3] (4) > arr[2] (2). Pop index 2 -> res[2] = 4!",
        "Next: arr[3] (4) > arr[0] (2). Pop index 0 -> res[0] = 4!",
        "Stack is empty. Push index 3. Stack: [idx 3 (4)]."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            2,
            4,
            3
          ],
          "highlighted": [
            0,
            2,
            3
          ],
          "pointers": [
            {
              "index": 0,
              "label": "res[0] = 4"
            },
            {
              "index": 3,
              "label": "i = 3 (val 4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Resolved Index 2",
          "value": "res[2] = 4",
          "highlight": true
        },
        {
          "label": "Resolved Index 0",
          "value": "res[0] = 4",
          "highlight": true
        },
        {
          "label": "Stack",
          "value": "[3]"
        }
      ]
    },
    {
      "id": "nge-idx-4",
      "title": "At i=4 (val 3): 3 < 4 -> Push Index 4",
      "tag": "PUSH",
      "body": [
        "At i=4 (val 3): arr[4] (3) < arr[3] (4). No pop triggered.",
        "Push index 4. Stack: [idx 3 (4), idx 4 (3)]."
      ],
      "pseudoLines": [
        4,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            2,
            4,
            3
          ],
          "highlighted": [
            3,
            4
          ],
          "pointers": [
            {
              "index": 4,
              "label": "i = 4 (val 3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Stack Indices",
          "value": "[3, 4]"
        },
        {
          "label": "Stack Values",
          "value": "[4, 3]"
        }
      ]
    },
    {
      "id": "nge-unresolved",
      "title": "Loop Ends: Remaining Indices Have No Greater Element",
      "tag": "VISIT",
      "body": [
        "The loop terminates. Indices remaining in the stack (3 and 4) have no elements to their right that exceed them.",
        "Their entries retain the default initial value of -1: res[3] = -1, res[4] = -1."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            2,
            4,
            -1,
            -1
          ],
          "highlighted": [
            3,
            4
          ],
          "pointers": [
            {
              "index": 3,
              "label": "no greater right (-1)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "res[3]",
          "value": "-1"
        },
        {
          "label": "res[4]",
          "value": "-1"
        },
        {
          "label": "Final Output",
          "value": "[4, 2, 4, -1, -1]",
          "highlight": true
        }
      ]
    },
    {
      "id": "nge-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Next Greater Element completes in O(n) linear time and O(n) space. Brute force would require O(n^2) time.",
        "Common Pitfall: Storing values in the stack instead of indices. When duplicate values appear, indices are required to correctly assign answers in the output array."
      ],
      "pseudoLines": [
        1,
        4,
        5,
        6,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            2,
            4,
            -1,
            -1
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
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(n)"
        },
        {
          "label": "Stack Type",
          "value": "Monotonic decreasing indices",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
