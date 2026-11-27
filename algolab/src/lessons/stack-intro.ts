import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "stack-intro",
  "chapterId": 4,
  "lessonIdx": 1,
  "totalInChapter": 7,
  "title": "Stack Introduction",
  "insightLabel": "Stack Pointer & State",
  "pseudocode": [
    "class Stack:",
    "    data = []",
    "    top = -1",
    "",
    "    push(val):",
    "        top++",
    "        data[top] = val",
    "",
    "    pop():",
    "        if isEmpty(): throw Underflow",
    "        val = data[top]",
    "        top--",
    "        return val",
    "",
    "    peek(): return data[top]"
  ],
  "steps": [
    {
      "id": "stk-setup",
      "title": "Goal & Sample Input: LIFO Discipline",
      "tag": "SETUP",
      "body": [
        "A Stack is a linear data structure adhering strictly to the Last-In, First-Out (LIFO) principle: the last element added is always the first element removed.",
        "We examine push operations for values 10, 20, 30, inspect top with peek(), and then execute pop() operations."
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
          "label": "Stack State",
          "value": "Empty"
        },
        {
          "label": "top pointer",
          "value": "-1"
        },
        {
          "label": "Discipline",
          "value": "LIFO (Last-In, First-Out)"
        }
      ]
    },
    {
      "id": "stk-push-10",
      "title": "push(10): First Element on Base",
      "tag": "PUSH",
      "body": [
        "Call push(10). top increments from -1 to 0. Value 10 is placed onto the base slab.",
        "top pointer now points directly to index 0 (Node 10)."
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
            "10"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Pushed Value",
          "value": "10"
        },
        {
          "label": "top pointer",
          "value": "0"
        },
        {
          "label": "Stack Size",
          "value": "1"
        }
      ]
    },
    {
      "id": "stk-push-20",
      "title": "push(20): Stacking on Top of 10",
      "tag": "PUSH",
      "body": [
        "Call push(20). top increments to 1. Element 20 is stacked vertically above element 10.",
        "Element 10 is now inaccessible until element 20 is removed."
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
            "10",
            "20"
          ],
          "topIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Pushed Value",
          "value": "20"
        },
        {
          "label": "top pointer",
          "value": "1"
        },
        {
          "label": "Stack Size",
          "value": "2"
        }
      ]
    },
    {
      "id": "stk-push-30",
      "title": "push(30): Stacking on Top of 20",
      "tag": "PUSH",
      "body": [
        "Call push(30). top increments to 2. Element 30 is placed at the top of the stack.",
        "top pointer now references Node 30 at index 2."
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
            "10",
            "20",
            "30"
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Pushed Value",
          "value": "30"
        },
        {
          "label": "top pointer",
          "value": "2"
        },
        {
          "label": "Stack Size",
          "value": "3"
        }
      ]
    },
    {
      "id": "stk-peek",
      "title": "peek(): Read Top Without Removal",
      "tag": "VISIT",
      "body": [
        "Call peek(). We inspect data[top] (30) in O(1) time.",
        "Unlike pop(), peek() leaves the stack completely unmodified; size remains 3 and top remains 2."
      ],
      "pseudoLines": [
        15
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "10",
            "20",
            "30"
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "peek() Result",
          "value": "30",
          "highlight": true
        },
        {
          "label": "Operation Time",
          "value": "O(1) instant"
        },
        {
          "label": "State Modified?",
          "value": "No"
        }
      ]
    },
    {
      "id": "stk-pop-30",
      "title": "pop(): Remove and Return Top (30)",
      "tag": "POP",
      "body": [
        "Call pop(). The top element 30 is removed and returned.",
        "top pointer decrements from 2 to 1. The new top of stack is element 20."
      ],
      "pseudoLines": [
        9,
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "10",
            "20"
          ],
          "topIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Popped Value",
          "value": "30",
          "highlight": true
        },
        {
          "label": "New top",
          "value": "1 (val 20)"
        },
        {
          "label": "New Size",
          "value": "2"
        }
      ]
    },
    {
      "id": "stk-pop-20",
      "title": "pop(): Remove and Return Top (20)",
      "tag": "POP",
      "body": [
        "Call pop() again. Element 20 is removed and returned.",
        "top decrements to 0. Only element 10 remains in the stack."
      ],
      "pseudoLines": [
        9,
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "10"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Popped Value",
          "value": "20"
        },
        {
          "label": "New top",
          "value": "0 (val 10)"
        },
        {
          "label": "New Size",
          "value": "1"
        }
      ]
    },
    {
      "id": "stk-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "All primary stack operations (push, pop, peek) operate strictly in O(1) constant time, making it the bedrock data structure for call stacks, undo buffers, and syntax parsers.",
        "Common Pitfall: Calling pop() or peek() on an empty stack without checking isEmpty(), causing fatal stack underflow crashes."
      ],
      "pseudoLines": [
        5,
        9,
        10,
        15
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "10"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Push Time",
          "value": "O(1) constant",
          "highlight": true
        },
        {
          "label": "Pop Time",
          "value": "O(1) constant",
          "highlight": true
        },
        {
          "label": "Peek Time",
          "value": "O(1) constant"
        }
      ]
    }
  ]
};

export default lesson;
