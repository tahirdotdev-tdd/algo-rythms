import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bit-basics",
  "chapterId": 13,
  "lessonIdx": 1,
  "totalInChapter": 3,
  "title": "Bit Basics",
  "insightLabel": "Bitwise Operators",
  "pseudocode": [
    "a & b   // AND:  1 if both are 1",
    "a | b   // OR:   1 if either is 1",
    "a ^ b   // XOR:  1 if bits differ",
    "~a      // NOT:  flips all bits",
    "a << 1  // Left shift:  multiply by 2",
    "a >> 1  // Right shift: divide by 2"
  ],
  "steps": [
    {
      "id": "bb-goal",
      "title": "Goal: Binary Representation of a = 12",
      "tag": "SETUP",
      "body": [
        "At the hardware level, all data in memory consists of binary digits (bits: 0 or 1). Bitwise operations operate directly on these individual bits in a single CPU cycle.",
        "Consider an 8-bit unsigned integer a = 12:",
        "12 in binary = 00001100 (since 8 + 4 = 12). Bits at positions 2 and 3 are set to 1."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            1,
            1,
            0,
            0
          ],
          "highlighted": [
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Decimal a",
          "value": "12"
        },
        {
          "label": "Binary a",
          "value": "00001100₂",
          "highlight": true
        },
        {
          "label": "Set Bits",
          "value": "2 bits (positions 2, 3)"
        }
      ]
    },
    {
      "id": "bb-and",
      "title": "Bitwise AND: 12 & 10 = 8",
      "tag": "COMPARE",
      "body": [
        "Let b = 10 (binary 00001010).",
        "Bitwise AND (&) outputs 1 only where BOTH operands have a 1:",
        "  00001100 (12)",
        "& 00001010 (10)",
        "----------------",
        "= 00001000 (8)",
        "AND is commonly used for bit masking to extract specific bit flags."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Operation",
          "value": "12 & 10"
        },
        {
          "label": "Result",
          "value": "8 (00001000₂)",
          "highlight": true
        },
        {
          "label": "Use Case",
          "value": "Masking"
        }
      ]
    },
    {
      "id": "bb-or",
      "title": "Bitwise OR: 12 | 10 = 14",
      "tag": "COMPARE",
      "body": [
        "Bitwise OR (|) outputs 1 if EITHER operand has a 1:",
        "  00001100 (12)",
        "| 00001010 (10)",
        "----------------",
        "= 00001110 (14)",
        "OR is used to set or enable specific feature flags."
      ],
      "pseudoLines": [
        2
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            1,
            1,
            1,
            0
          ],
          "highlighted": [
            4,
            5,
            6
          ]
        }
      },
      "insightValues": [
        {
          "label": "Operation",
          "value": "12 | 10"
        },
        {
          "label": "Result",
          "value": "14 (00001110₂)",
          "highlight": true
        },
        {
          "label": "Use Case",
          "value": "Setting flags"
        }
      ]
    },
    {
      "id": "bb-xor",
      "title": "Bitwise XOR: 12 ^ 10 = 6",
      "tag": "COMPARE",
      "body": [
        "Bitwise XOR (^) outputs 1 if the bits are DIFFERENT:",
        "  00001100 (12)",
        "^ 00001010 (10)",
        "----------------",
        "= 00000110 (6)",
        "Bits at position 3 match (both 1 -> 0); bits at positions 2 and 1 differ (output 1)."
      ],
      "pseudoLines": [
        3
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
          "label": "Operation",
          "value": "12 ^ 10"
        },
        {
          "label": "Result",
          "value": "6 (00000110₂)",
          "highlight": true
        },
        {
          "label": "Use Case",
          "value": "Toggling & differences"
        }
      ]
    },
    {
      "id": "bb-not",
      "title": "Bitwise NOT: ~12 = 243 (unsigned 8-bit)",
      "tag": "COMPARE",
      "body": [
        "Bitwise NOT (~) inverts every single bit (0 becomes 1, 1 becomes 0):",
        "~00001100 = 11110011.",
        "In unsigned 8-bit, 11110011 = 243. In signed two's complement 32-bit, ~x = -(x + 1) = -13."
      ],
      "pseudoLines": [
        4
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            1,
            1,
            1,
            1,
            0,
            0,
            1,
            1
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            6,
            7
          ]
        }
      },
      "insightValues": [
        {
          "label": "Operation",
          "value": "~12"
        },
        {
          "label": "Unsigned 8-bit",
          "value": "243",
          "highlight": true
        },
        {
          "label": "Signed int",
          "value": "-13"
        }
      ]
    },
    {
      "id": "bb-shl",
      "title": "Left Shift: 12 << 1 = 24 (Multiply by 2)",
      "tag": "MOVE",
      "body": [
        "Left Shift (<< k) slides all bits to the left by k positions, appending k zeros on the right.",
        "00001100 << 1 = 00011000 (24).",
        "Each left shift by 1 multiplies the integer by 2: a << k = a × 2^k."
      ],
      "pseudoLines": [
        5
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            1,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            3,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Operation",
          "value": "12 << 1"
        },
        {
          "label": "Result",
          "value": "24 (12 × 2)",
          "highlight": true
        },
        {
          "label": "Effect",
          "value": "Multiply by 2"
        }
      ]
    },
    {
      "id": "bb-shr",
      "title": "Right Shift: 12 >> 1 = 6 (Divide by 2)",
      "tag": "MOVE",
      "body": [
        "Right Shift (>> k) slides all bits to the right by k positions, discarding the rightmost bits.",
        "00001100 >> 1 = 00000110 (6).",
        "Each right shift by 1 performs integer division by 2: a >> k = ⌊a / 2^k⌋."
      ],
      "pseudoLines": [
        6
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
          "label": "Operation",
          "value": "12 >> 1"
        },
        {
          "label": "Result",
          "value": "6 (12 / 2)",
          "highlight": true
        },
        {
          "label": "Effect",
          "value": "Floor divide by 2"
        }
      ]
    },
    {
      "id": "bb-done",
      "title": "Complexity & Practical Applications",
      "tag": "DONE",
      "body": [
        "All bitwise operations execute in O(1) single-cycle ALU instructions.",
        "Key Real-World Applications:",
        "• Permissions: UNIX permissions (r=4, w=2, x=1 -> chmod 755).",
        "• Compression & Cryptography: AES, SHA-256 rely on bit rotations and XOR cascades.",
        "• Fast arithmetic: x >> 1 is faster than division on embedded devices."
      ],
      "pseudoLines": [
        1,
        2,
        3,
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            1,
            1,
            0,
            0
          ],
          "highlighted": [
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(1) ALU cycle"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) registers"
        },
        {
          "label": "Applications",
          "value": "Crypto, Permissions, Flags",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
