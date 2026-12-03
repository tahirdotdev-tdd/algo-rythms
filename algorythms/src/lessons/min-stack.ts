import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "min-stack",
  "chapterId": 4,
  "lessonIdx": 6,
  "totalInChapter": 7,
  "title": "Min Stack",
  "insightLabel": "Parallel Minimum Stack",
  "pseudocode": [
    "class MinStack:",
    "    stack = []",
    "    minStack = []",
    "",
    "    push(val):",
    "        stack.push(val)",
    "        newMin = minStack.isEmpty() ? val : min(val, minStack.top())",
    "        minStack.push(newMin)",
    "",
    "    pop():",
    "        stack.pop()",
    "        minStack.pop()",
    "",
    "    getMin(): return minStack.top()"
  ],
  "steps": [
    {
      "id": "mstk-setup",
      "title": "Goal & Architecture: O(1) Minimum Retrieval",
      "tag": "SETUP",
      "body": [
        "Design a stack that retrieves the minimum element in O(1) time without iterating through elements.",
        "We pair the primary stack with a parallel minStack that stores the running minimum at every height."
      ],
      "pseudoLines": [
        1,
        2,
        3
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
          "label": "Architecture",
          "value": "Dual Stacks (data + min)"
        },
        {
          "label": "getMin() Complexity",
          "value": "O(1) instant"
        }
      ]
    },
    {
      "id": "mstk-push-5",
      "title": "push(5): First Item Becomes Min",
      "tag": "PUSH",
      "body": [
        "Call push(5). Data stack receives 5.",
        "Since minStack is empty, minStack receives 5. Current min = 5."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "5 (min: 5)"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Pushed",
          "value": "5"
        },
        {
          "label": "Current Min",
          "value": "5"
        }
      ]
    },
    {
      "id": "mstk-push-3",
      "title": "push(3): 3 < 5 -> New Min 3",
      "tag": "PUSH",
      "body": [
        "Call push(3). Data stack gets 3.",
        "Compute min(3, minStack.top()) = min(3, 5) = 3. minStack receives 3. Current min = 3."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "5 (min: 5)",
            "3 (min: 3)"
          ],
          "topIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Pushed",
          "value": "3"
        },
        {
          "label": "New Minimum",
          "value": "3",
          "highlight": true
        }
      ]
    },
    {
      "id": "mstk-push-7",
      "title": "push(7): 7 > 3 -> Min Remains 3",
      "tag": "PUSH",
      "body": [
        "Call push(7). Data stack gets 7.",
        "Compute min(7, 3) = 3. minStack receives 3. Current min remains 3."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "5 (min: 5)",
            "3 (min: 3)",
            "7 (min: 3)"
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Pushed",
          "value": "7"
        },
        {
          "label": "Current Min",
          "value": "3"
        }
      ]
    },
    {
      "id": "mstk-push-2",
      "title": "push(2): 2 < 3 -> New Min 2",
      "tag": "PUSH",
      "body": [
        "Call push(2). Data stack gets 2.",
        "Compute min(2, 3) = 2. minStack receives 2. Current min becomes 2."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "5 (min: 5)",
            "3 (min: 3)",
            "7 (min: 3)",
            "2 (min: 2)"
          ],
          "topIdx": 3
        }
      },
      "insightValues": [
        {
          "label": "Pushed",
          "value": "2"
        },
        {
          "label": "New Minimum",
          "value": "2",
          "highlight": true
        }
      ]
    },
    {
      "id": "mstk-getmin",
      "title": "getMin(): Read Min in O(1)",
      "tag": "VISIT",
      "body": [
        "Call getMin(). Read minStack.top() directly: 2.",
        "No scan across elements is needed. The minimum is retrieved in exactly 1 operation."
      ],
      "pseudoLines": [
        14
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "5 (min: 5)",
            "3 (min: 3)",
            "7 (min: 3)",
            "2 (min: 2)"
          ],
          "topIdx": 3
        }
      },
      "insightValues": [
        {
          "label": "getMin() Result",
          "value": "2",
          "highlight": true
        },
        {
          "label": "Lookup Speed",
          "value": "O(1) instant"
        }
      ]
    },
    {
      "id": "mstk-pop",
      "title": "pop(): Restore Previous Min (3)",
      "tag": "POP",
      "body": [
        "Call pop(). Pop 2 from data stack AND pop 2 from minStack.",
        "minStack.top() is now 3. The previous minimum of 3 is automatically restored without any searching!"
      ],
      "pseudoLines": [
        10,
        11,
        12
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "5 (min: 5)",
            "3 (min: 3)",
            "7 (min: 3)"
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Popped Value",
          "value": "2"
        },
        {
          "label": "Restored Min",
          "value": "3",
          "highlight": true
        }
      ]
    },
    {
      "id": "mstk-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "All operations (push, pop, top, getMin) run in strictly O(1) time with O(n) auxiliary space.",
        "Common Pitfall: Using a single min integer variable instead of a stack. When the minimum element is popped, a single variable cannot remember what the previous minimum was."
      ],
      "pseudoLines": [
        5,
        10,
        14
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "5 (min: 5)",
            "3 (min: 3)",
            "7 (min: 3)"
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "getMin() Time",
          "value": "O(1) strictly",
          "highlight": true
        },
        {
          "label": "push() / pop() Time",
          "value": "O(1) strictly"
        },
        {
          "label": "Space Overhead",
          "value": "O(n) auxiliary stack"
        }
      ]
    }
  ]
};

export default lesson;
