import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "string-manipulation",
  "chapterId": 2,
  "lessonIdx": 6,
  "totalInChapter": 10,
  "title": "String Manipulation",
  "insightLabel": "Character Array Pointers",
  "pseudocode": [
    "function reverseString(s):",
    "    chars = s.toCharArray()",
    "    left = 0, right = chars.length - 1",
    "    while left < right:",
    "        temp = chars[left]",
    "        chars[left] = chars[right]",
    "        chars[right] = temp",
    "        left++; right--",
    "    return new String(chars)"
  ],
  "steps": [
    {
      "id": "str-setup",
      "title": "Goal & Sample Input: In-Place Reversal",
      "tag": "SETUP",
      "body": [
        "Strings are contiguous character arrays. Reversing a string in-place with two pointers swaps characters from the outside inward until pointers meet.",
        "We reverse character array ['H', 'E', 'L', 'L', 'O'] with pointers left = 0 and right = 4."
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
            "H",
            "E",
            "L",
            "L",
            "O"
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
          "label": "Input String",
          "value": "\"HELLO\""
        },
        {
          "label": "Left Char",
          "value": "'H'"
        },
        {
          "label": "Right Char",
          "value": "'O'"
        }
      ]
    },
    {
      "id": "str-compare-1",
      "title": "Iteration 1: Inspect chars[0] and chars[4]",
      "tag": "COMPARE",
      "body": [
        "left = 0 ('H'), right = 4 ('O'). Since left < right (0 < 4), we prepare to swap outer characters."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "H",
            "E",
            "L",
            "L",
            "O"
          ],
          "highlighted": [
            0,
            4
          ],
          "pointers": [
            {
              "index": 0,
              "label": "swap 'H'"
            },
            {
              "index": 4,
              "label": "swap 'O'"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "left < right",
          "value": "0 < 4 (true)"
        },
        {
          "label": "Temp Value",
          "value": "'H'"
        }
      ]
    },
    {
      "id": "str-swap-1",
      "title": "Swap Outer Pair: ['O', 'E', 'L', 'L', 'H']",
      "tag": "SWAP",
      "body": [
        "Execute swap: chars[0] becomes 'O', and chars[4] becomes 'H'.",
        "Advance pointers: left increments to 1, right decrements to 3."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "O",
            "E",
            "L",
            "L",
            "H"
          ],
          "highlighted": [
            0,
            4
          ],
          "pointers": [
            {
              "index": 1,
              "label": "left (1)"
            },
            {
              "index": 3,
              "label": "right (3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array State",
          "value": "['O', 'E', 'L', 'L', 'H']",
          "highlight": true
        },
        {
          "label": "New Left",
          "value": "1 ('E')"
        },
        {
          "label": "New Right",
          "value": "3 ('L')"
        }
      ]
    },
    {
      "id": "str-compare-2",
      "title": "Iteration 2: Inspect chars[1] and chars[3]",
      "tag": "COMPARE",
      "body": [
        "left = 1 ('E'), right = 3 ('L'). Since 1 < 3, we execute the second swap."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "O",
            "E",
            "L",
            "L",
            "H"
          ],
          "highlighted": [
            1,
            3
          ],
          "pointers": [
            {
              "index": 1,
              "label": "swap 'E'"
            },
            {
              "index": 3,
              "label": "swap 'L'"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "left < right",
          "value": "1 < 3 (true)"
        },
        {
          "label": "Chars to Swap",
          "value": "'E' <-> 'L'"
        }
      ]
    },
    {
      "id": "str-swap-2",
      "title": "Swap Inner Pair: ['O', 'L', 'L', 'E', 'H']",
      "tag": "SWAP",
      "body": [
        "Execute swap: chars[1] becomes 'L', and chars[3] becomes 'E'.",
        "Pointers advance: left increments to 2, right decrements to 2."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "O",
            "L",
            "L",
            "E",
            "H"
          ],
          "highlighted": [
            1,
            3
          ],
          "pointers": [
            {
              "index": 2,
              "label": "left == right (2)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array State",
          "value": "['O', 'L', 'L', 'E', 'H']",
          "highlight": true
        },
        {
          "label": "Left == Right",
          "value": "index 2"
        }
      ]
    },
    {
      "id": "str-terminate",
      "title": "Pointer Meeting: Loop Terminates",
      "tag": "VISIT",
      "body": [
        "left == right == 2. Center character 'L' is already in its final position.",
        "The condition left < right evaluates false, cleanly terminating the loop in exactly 2 swap operations (n / 2)."
      ],
      "pseudoLines": [
        4,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "O",
            "L",
            "L",
            "E",
            "H"
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "center 'L'"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Loop Condition",
          "value": "2 < 2 (false)"
        },
        {
          "label": "Swaps Executed",
          "value": "2"
        }
      ]
    },
    {
      "id": "str-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "The reversed string is \"OLLEH\". In-place two-pointer traversal achieves O(n) runtime and O(1) auxiliary space.",
        "Common Pitfall: In immutable string languages (Java, Python, JS), repeated string concatenation inside a loop creates a new string each iteration, degrading performance to O(n^2). Always use mutable character arrays or StringBuilder."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "O",
            "L",
            "L",
            "E",
            "H"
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
          "label": "Final Output",
          "value": "\"OLLEH\"",
          "highlight": true
        },
        {
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) in-place"
        }
      ]
    }
  ]
};

export default lesson;
