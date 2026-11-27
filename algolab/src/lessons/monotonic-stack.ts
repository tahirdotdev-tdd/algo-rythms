import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "monotonic-stack",
  "chapterId": 4,
  "lessonIdx": 3,
  "totalInChapter": 7,
  "title": "Monotonic Stack",
  "insightLabel": "Stack Monotonicity",
  "pseudocode": [
    "function monotonicIncreasing(arr):",
    "    stack = []",
    "    for val in arr:",
    "        // Pop all elements greater than val",
    "        while stack.length > 0 and stack.top() > val:",
    "            stack.pop()",
    "        stack.push(val)",
    "    return stack"
  ],
  "steps": [
    {
      "id": "ms-setup",
      "title": "Goal & Sample Input: Monotonic Ascending Order",
      "tag": "SETUP",
      "body": [
        "A monotonic increasing stack guarantees elements are kept in strictly ascending order from bottom to top. Whenever an incoming element is smaller than the top, we pop elements until monotonicity is restored.",
        "We process array [3, 1, 4, 2, 5]."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [],
          "topIdx": -1
        }
      },
      "insightValues": [
        {
          "label": "Input Array",
          "value": "[3, 1, 4, 2, 5]"
        },
        {
          "label": "Invariant",
          "value": "bottom < top (increasing)"
        }
      ]
    },
    {
      "id": "ms-push-3",
      "title": "Process 3: Push into Empty Stack",
      "tag": "PUSH",
      "body": [
        "First element is 3. Since the stack is empty, 3 is pushed directly.",
        "Stack: [3]. top = 3."
      ],
      "pseudoLines": [
        3,
        7
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "3"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Current Input",
          "value": "3"
        },
        {
          "label": "Action",
          "value": "push(3)"
        },
        {
          "label": "Stack State",
          "value": "[3]"
        }
      ]
    },
    {
      "id": "ms-pop-3-for-1",
      "title": "Process 1: 1 < top(3) -> Pop 3!",
      "tag": "POP",
      "body": [
        "Next element is 1. We compare 1 with top (3). Since 3 > 1, pushing 1 would violate monotonic increasing order!",
        "We pop 3. Stack becomes empty."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [],
          "topIdx": -1
        }
      },
      "insightValues": [
        {
          "label": "Incoming Value",
          "value": "1"
        },
        {
          "label": "Comparison",
          "value": "3 > 1 (Violates order)"
        },
        {
          "label": "Popped",
          "value": "3",
          "highlight": true
        }
      ]
    },
    {
      "id": "ms-push-1",
      "title": "Push 1: Stack is [1]",
      "tag": "PUSH",
      "body": [
        "With 3 removed, the stack is empty. We push 1.",
        "Monotonic increasing order is preserved. Stack: [1]."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "1"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Stack State",
          "value": "[1]"
        },
        {
          "label": "top",
          "value": "1"
        }
      ]
    },
    {
      "id": "ms-push-4",
      "title": "Process 4: 4 > top(1) -> Push 4",
      "tag": "PUSH",
      "body": [
        "Next element is 4. Compare with top (1): 4 > 1.",
        "Since 4 is greater than 1, pushing it preserves increasing order. Push 4. Stack: [1, 4]."
      ],
      "pseudoLines": [
        5,
        7
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "1",
            "4"
          ],
          "topIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Incoming Value",
          "value": "4"
        },
        {
          "label": "4 > 1",
          "value": "Valid order"
        },
        {
          "label": "Stack State",
          "value": "[1, 4]",
          "highlight": true
        }
      ]
    },
    {
      "id": "ms-pop-4-for-2",
      "title": "Process 2: 2 < top(4) -> Pop 4!",
      "tag": "POP",
      "body": [
        "Next element is 2. Compare with top (4): 4 > 2. Pop 4!",
        "Next compare with top (1): 2 > 1. 1 remains. We push 2. Stack: [1, 2]."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "1",
            "2"
          ],
          "topIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Popped",
          "value": "4"
        },
        {
          "label": "Pushed",
          "value": "2"
        },
        {
          "label": "Stack State",
          "value": "[1, 2]"
        }
      ]
    },
    {
      "id": "ms-push-5",
      "title": "Process 5: 5 > top(2) -> Push 5",
      "tag": "PUSH",
      "body": [
        "Final element is 5. Compare with top (2): 5 > 2.",
        "Push 5 directly. Final monotonic increasing stack: [1, 2, 5]."
      ],
      "pseudoLines": [
        5,
        7
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "1",
            "2",
            "5"
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Incoming Value",
          "value": "5"
        },
        {
          "label": "Final Stack",
          "value": "[1, 2, 5]",
          "highlight": true
        }
      ]
    },
    {
      "id": "ms-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Monotonic stacks find next/previous greater or smaller elements in linear O(n) time. Although there is a nested while loop, each element is pushed once and popped at most once.",
        "Common Pitfall: Using strict > vs >=. Using > allows duplicates to stack, while >= enforces strictly distinct ascending values."
      ],
      "pseudoLines": [
        1,
        3,
        5,
        7
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "1",
            "2",
            "5"
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n) amortized",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(n)"
        },
        {
          "label": "Total Operations",
          "value": "<= 2n pushes/pops"
        }
      ]
    }
  ]
};

export default lesson;
