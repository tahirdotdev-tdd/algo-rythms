import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "valid-parentheses",
  "chapterId": 4,
  "lessonIdx": 5,
  "totalInChapter": 7,
  "title": "Valid Parentheses",
  "insightLabel": "Bracket Stack Matching",
  "pseudocode": [
    "function isValid(s):",
    "    stack = []",
    "    map = {')': '(', '}': '{', ']': '['}",
    "    for char in s:",
    "        if char in map.values(): // opener",
    "            stack.push(char)",
    "        else: // closer",
    "            if stack.isEmpty() or stack.pop() != map[char]:",
    "                return false",
    "    return stack.isEmpty()"
  ],
  "steps": [
    {
      "id": "vp-setup",
      "title": "Goal & Sample Input: Balanced Bracket Matching",
      "tag": "SETUP",
      "body": [
        "Determine if a bracket string is valid. Open brackets must be closed by the same type of bracket in the correct reverse (LIFO) order.",
        "Sample input: \"{ [ ( ) ] }\". We initialize an empty stack."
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
          "label": "Input String",
          "value": "\"{ [ ( ) ] }\""
        },
        {
          "label": "Stack State",
          "value": "Empty"
        }
      ]
    },
    {
      "id": "vp-push-curly",
      "title": "Process '{': Push Opener",
      "tag": "PUSH",
      "body": [
        "First character is '{'. Since it is an opening bracket, push to stack.",
        "Stack: ['{']."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "{"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Processed",
          "value": "'{'"
        },
        {
          "label": "Action",
          "value": "push('{')"
        }
      ]
    },
    {
      "id": "vp-push-square",
      "title": "Process '[': Push Opener",
      "tag": "PUSH",
      "body": [
        "Next character is '['. Push to stack.",
        "Stack: ['{', '[']. top is now '['."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "{",
            "["
          ],
          "topIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Processed",
          "value": "'['"
        },
        {
          "label": "Stack Depth",
          "value": "2"
        }
      ]
    },
    {
      "id": "vp-push-round",
      "title": "Process '(': Push Opener",
      "tag": "PUSH",
      "body": [
        "Next character is '('. Push to stack.",
        "Stack: ['{', '[', '(']. Deepest nested opener is now '('."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "{",
            "[",
            "("
          ],
          "topIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Processed",
          "value": "'('"
        },
        {
          "label": "Top Opener",
          "value": "'('"
        }
      ]
    },
    {
      "id": "vp-pop-round",
      "title": "Process ')': Match and Pop '('",
      "tag": "POP",
      "body": [
        "Next character is ')'. This is a closing bracket.",
        "Pop top of stack: '('. Since ')' matches '(', this pair is valid! Stack: ['{', '[']."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "{",
            "["
          ],
          "topIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Closer",
          "value": "')'"
        },
        {
          "label": "Matched With",
          "value": "'('",
          "highlight": true
        },
        {
          "label": "Valid Pair",
          "value": "Yes"
        }
      ]
    },
    {
      "id": "vp-pop-square",
      "title": "Process ']': Match and Pop '['",
      "tag": "POP",
      "body": [
        "Next character is ']'. Pop top of stack: '['.",
        "Bracket types match! Stack: ['{']."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "stack",
        "data": {
          "items": [
            "{"
          ],
          "topIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Closer",
          "value": "']'"
        },
        {
          "label": "Matched With",
          "value": "'['"
        }
      ]
    },
    {
      "id": "vp-pop-curly",
      "title": "Process '}': Match and Pop '{'",
      "tag": "POP",
      "body": [
        "Final character is '}'. Pop top of stack: '{'.",
        "Matches! Stack is now completely empty."
      ],
      "pseudoLines": [
        7,
        8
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
          "label": "Closer",
          "value": "'}'"
        },
        {
          "label": "Stack State",
          "value": "Empty (All Matched)",
          "highlight": true
        }
      ]
    },
    {
      "id": "vp-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "All brackets matched and stack.isEmpty() is true. The string is VALID. Runs in O(n) time and O(n) auxiliary space.",
        "Common Pitfall: Forgetting to check if stack.isEmpty() at the end. Strings like \"(((\" will pop nothing and leave unmatched openers in the stack."
      ],
      "pseudoLines": [
        10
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
          "label": "Result",
          "value": "true (Valid)",
          "highlight": true
        },
        {
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(n)"
        }
      ]
    }
  ]
};

export default lesson;
