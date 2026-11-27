import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "recursion",
  "chapterId": 1,
  "lessonIdx": 3,
  "totalInChapter": 4,
  "title": "Recursion",
  "insightLabel": "Call Stack State",
  "pseudocode": [
    "function factorial(n):",
    "  // 1. Base Case: stop condition",
    "  if n <= 1:",
    "    return 1",
    "  // 2. Recursive Case: self-invocation with smaller input",
    "  subResult = factorial(n - 1)",
    "  // 3. Return combined result",
    "  return n * subResult"
  ],
  "steps": [
    {
      "id": "rec-setup",
      "title": "Goal & Sample Input: factorial(3)",
      "tag": "SETUP",
      "body": [
        "A recursive function solves a problem by calling itself with a strictly smaller sub-problem until it reaches a base case.",
        "We execute factorial(3) on an initially empty call stack. The mathematical goal is 3! = 3 x 2 x 1 = 6."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "callstack",
        "data": {
          "frames": [
            "main()"
          ],
          "activeIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Input n",
          "value": "3"
        },
        {
          "label": "Call Stack Depth",
          "value": "1 (main)"
        },
        {
          "label": "Target Result",
          "value": "3! = 6"
        }
      ]
    },
    {
      "id": "rec-push-3",
      "title": "Pushing Frame: factorial(3)",
      "tag": "PUSH",
      "body": [
        "main calls factorial(3). The CPU pushes a new stack frame containing local variable n = 3 and the return address in main.",
        "Condition n <= 1 is false (3 > 1), so execution proceeds to line 6: call factorial(2)."
      ],
      "pseudoLines": [
        2,
        3,
        5,
        6
      ],
      "diagramState": {
        "type": "callstack",
        "data": {
          "frames": [
            "main()",
            "factorial(3)"
          ],
          "activeIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Active Frame",
          "value": "factorial(3)",
          "highlight": true
        },
        {
          "label": "Local n",
          "value": "3"
        },
        {
          "label": "Waiting for",
          "value": "factorial(2)"
        }
      ]
    },
    {
      "id": "rec-push-2",
      "title": "Pushing Frame: factorial(2)",
      "tag": "PUSH",
      "body": [
        "The call to factorial(2) pushes another stack frame on top of factorial(3). Frame factorial(3) is paused waiting for its sub-result.",
        "In frame factorial(2), n = 2. Condition n <= 1 is still false, so it calls factorial(1)."
      ],
      "pseudoLines": [
        2,
        3,
        5,
        6
      ],
      "diagramState": {
        "type": "callstack",
        "data": {
          "frames": [
            "main()",
            "factorial(3)",
            "factorial(2)"
          ],
          "activeIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Active Frame",
          "value": "factorial(2)",
          "highlight": true
        },
        {
          "label": "Stack Depth",
          "value": "3"
        },
        {
          "label": "Waiting for",
          "value": "factorial(1)"
        }
      ]
    },
    {
      "id": "rec-base-case",
      "title": "Base Case Reached: factorial(1)",
      "tag": "FOUND",
      "body": [
        "The call to factorial(1) pushes the fourth stack frame with n = 1. Condition n <= 1 evaluates to TRUE.",
        "The recursion stops branching. Frame factorial(1) immediately executes return 1 without making any further calls."
      ],
      "pseudoLines": [
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "callstack",
        "data": {
          "frames": [
            "main()",
            "factorial(3)",
            "factorial(2)",
            "factorial(1)"
          ],
          "activeIdx": 3
        }
      },
      "insightValues": [
        {
          "label": "Active Frame",
          "value": "factorial(1)",
          "highlight": true
        },
        {
          "label": "Base Case Hit",
          "value": "n <= 1 is TRUE"
        },
        {
          "label": "Return Value",
          "value": "1"
        }
      ]
    },
    {
      "id": "rec-unwind-2",
      "title": "Unwinding: factorial(2) = 2 * 1 = 2",
      "tag": "POP",
      "body": [
        "Frame factorial(1) returns 1 and is popped from the stack. Execution resumes in factorial(2) with subResult = 1.",
        "Frame factorial(2) computes n * subResult = 2 * 1 = 2, and returns 2 to its caller."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "callstack",
        "data": {
          "frames": [
            "main()",
            "factorial(3)",
            "factorial(2)"
          ],
          "activeIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Popped Frame",
          "value": "factorial(1)"
        },
        {
          "label": "Computation",
          "value": "2 * 1 = 2",
          "highlight": true
        },
        {
          "label": "Returning to",
          "value": "factorial(3)"
        }
      ]
    },
    {
      "id": "rec-unwind-3",
      "title": "Final Return: factorial(3) = 3 * 2 = 6",
      "tag": "RETURN",
      "body": [
        "Frame factorial(2) is popped. Execution resumes in factorial(3) with subResult = 2.",
        "Frame factorial(3) computes 3 * 2 = 6 and returns 6 to main(). The entire recursive stack has unwound."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "callstack",
        "data": {
          "frames": [
            "main()",
            "factorial(3)"
          ],
          "activeIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Computation",
          "value": "3 * 2 = 6",
          "highlight": true
        },
        {
          "label": "Final Result",
          "value": "6"
        },
        {
          "label": "Returned to",
          "value": "main()"
        }
      ]
    },
    {
      "id": "rec-conclusion",
      "title": "Stack Overflow & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Every recursive call consumes stack memory. A recursion without a base case causes a Stack Overflow crash when stack space is exhausted.",
        "Runtime is O(n) because n frames are pushed. Space complexity is O(n) due to stack depth. Tail recursion optimization can reduce space to O(1) in supporting compilers."
      ],
      "pseudoLines": [
        1,
        8
      ],
      "diagramState": {
        "type": "callstack",
        "data": {
          "frames": [
            "main()"
          ],
          "activeIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(n) stack depth"
        },
        {
          "label": "Max Safe Depth",
          "value": "~10,000 frames",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
