import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "xor-problems",
  "chapterId": 13,
  "lessonIdx": 3,
  "totalInChapter": 3,
  "title": "XOR Problems",
  "insightLabel": "Self-Canceling Bitwise Magic",
  "pseudocode": [
    "function findSingleNumber(nums):",
    "    unique = 0",
    "    for num in nums:",
    "        unique ^= num // Pairs cancel out: x ^ x = 0",
    "    return unique     // 0 ^ single = single"
  ],
  "steps": [
    {
      "id": "xp-goal",
      "title": "Goal: Find Single Number in [4, 1, 2, 1, 2]",
      "tag": "SETUP",
      "body": [
        "Given an array of integers where every element appears twice except for one unique element, find that single number in O(n) time and O(1) extra memory.",
        "Array: [4, 1, 2, 1, 2]. Duplicates: 1 and 2 appear twice. Unique: 4.",
        "A hash set requires O(n) extra space. XOR achieves O(1) space!"
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            1,
            2,
            1,
            2
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "curr"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Input Array",
          "value": "[4, 1, 2, 1, 2]"
        },
        {
          "label": "Accumulator",
          "value": "0"
        },
        {
          "label": "Target",
          "value": "Find unique element"
        }
      ]
    },
    {
      "id": "xp-props",
      "title": "Core Algebraic Properties of XOR",
      "tag": "COMPARE",
      "body": [
        "XOR exhibits four fundamental properties:",
        "1. Self-inverse: x ^ x = 0 (any number XORed with itself is 0)",
        "2. Identity: x ^ 0 = x (XOR with 0 leaves the number unchanged)",
        "3. Commutative: a ^ b = b ^ a",
        "4. Associative: (a ^ b) ^ c = a ^ (b ^ c)",
        "Therefore: 4 ^ 1 ^ 2 ^ 1 ^ 2 = (1 ^ 1) ^ (2 ^ 2) ^ 4 = 0 ^ 0 ^ 4 = 4!"
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "x ^ x",
          "value": "0 (cancels)"
        },
        {
          "label": "x ^ 0",
          "value": "x (preserves)"
        },
        {
          "label": "Property",
          "value": "Commutative + Associative",
          "highlight": true
        }
      ]
    },
    {
      "id": "xp-num-4",
      "title": "Step 1: acc = 0 ^ 4 = 4",
      "tag": "BIT",
      "body": [
        "Initialize accumulator unique = 0.",
        "Process nums[0] = 4: unique = 0 ^ 4 = 4 (00000100₂)."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            1,
            0,
            0
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Element",
          "value": "4"
        },
        {
          "label": "unique acc",
          "value": "4 (00000100₂)",
          "highlight": true
        }
      ]
    },
    {
      "id": "xp-num-1a",
      "title": "Step 2: acc = 4 ^ 1 = 5",
      "tag": "BIT",
      "body": [
        "Process nums[1] = 1:",
        "unique = 4 ^ 1 = 00000100 ^ 00000001 = 00000101₂ = 5."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            1,
            0,
            1
          ],
          "highlighted": [
            5,
            7
          ]
        }
      },
      "insightValues": [
        {
          "label": "Element",
          "value": "1"
        },
        {
          "label": "unique acc",
          "value": "5 (00000101₂)",
          "highlight": true
        }
      ]
    },
    {
      "id": "xp-num-2a",
      "title": "Step 3: acc = 5 ^ 2 = 7",
      "tag": "BIT",
      "body": [
        "Process nums[2] = 2:",
        "unique = 5 ^ 2 = 00000101 ^ 00000010 = 00000111₂ = 7."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            1,
            1,
            1
          ],
          "highlighted": [
            5,
            6,
            7
          ]
        }
      },
      "insightValues": [
        {
          "label": "Element",
          "value": "2"
        },
        {
          "label": "unique acc",
          "value": "7 (00000111₂)",
          "highlight": true
        }
      ]
    },
    {
      "id": "xp-num-1b",
      "title": "Step 4: acc = 7 ^ 1 = 6 (Duplicate 1 Canceled!)",
      "tag": "BIT",
      "body": [
        "Process nums[3] = 1 (second occurrence of 1!):",
        "unique = 7 ^ 1 = 00000111 ^ 00000001 = 00000110₂ = 6.",
        "Bit 0 was cleared: the duplicate 1 has completely canceled out!"
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            1,
            1,
            0
          ],
          "highlighted": [
            5,
            6
          ]
        }
      },
      "insightValues": [
        {
          "label": "Element",
          "value": "1 (Duplicate)"
        },
        {
          "label": "unique acc",
          "value": "6 (00000110₂)",
          "highlight": true
        },
        {
          "label": "Cancellation",
          "value": "1 ^ 1 = 0"
        }
      ]
    },
    {
      "id": "xp-num-2b",
      "title": "Step 5: acc = 6 ^ 2 = 4 (Duplicate 2 Canceled!)",
      "tag": "FOUND",
      "body": [
        "Process nums[4] = 2 (second occurrence of 2!):",
        "unique = 6 ^ 2 = 00000110 ^ 00000010 = 00000100₂ = 4.",
        "Bit 1 was cleared: the duplicate 2 has canceled out!",
        "The loop finishes. Only the single number 4 remains in unique."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            1,
            0,
            0
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Final Result",
          "value": "4",
          "highlight": true
        },
        {
          "label": "Duplicates Eliminated",
          "value": "All"
        }
      ]
    },
    {
      "id": "xp-done",
      "title": "Complexity & Related Applications",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(n) single pass over the array.",
        "Space Complexity: O(1) auxiliary space (a single integer accumulator).",
        "Other Applications of XOR:",
        "• In-place swap without temporary variable: a ^= b; b ^= a; a ^= b;",
        "• RAID 5 Parity: recovering lost disk blocks by XORing remaining disks.",
        "• XOR Linked Lists: bidirectional traversal using only one pointer field per node (prev ^ next)."
      ],
      "pseudoLines": [
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "single = 4"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Single Number",
          "value": "4",
          "highlight": true
        },
        {
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) aux"
        },
        {
          "label": "RAID 5 Parity",
          "value": "Uses this exact math"
        }
      ]
    }
  ]
};

export default lesson;
