import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bit-tricks",
  "chapterId": 13,
  "lessonIdx": 2,
  "totalInChapter": 3,
  "title": "Bit Tricks",
  "insightLabel": "Clearing & Isolating Bits",
  "pseudocode": [
    "n & (n - 1)         // Clears lowest set bit (Brian Kernighan)",
    "n & (-n)            // Isolates lowest set bit (LSB)",
    "(n & (n - 1)) == 0  // Power-of-two check (for n > 0)",
    "x ^ (1 << k)        // Toggle k-th bit",
    "x | (1 << k)        // Set k-th bit",
    "x & ~(1 << k)       // Clear k-th bit"
  ],
  "steps": [
    {
      "id": "btr-goal",
      "title": "Goal: Clear LSB & Count Set Bits on n = 12",
      "tag": "SETUP",
      "body": [
        "Bit manipulation tricks exploit two's complement arithmetic and binary borrow propagation to perform complex bit inspections in O(1) instructions without looping over all 32/64 bits.",
        "Consider n = 12 (binary 00001100). It has 2 set bits (at positions 2 and 3)."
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
          "label": "Input n",
          "value": "12 (00001100₂)"
        },
        {
          "label": "Total Set Bits",
          "value": "2"
        },
        {
          "label": "Goal",
          "value": "Count bits in O(set_bits)"
        }
      ]
    },
    {
      "id": "btr-borrow",
      "title": "How n - 1 Works: 12 - 1 = 11",
      "tag": "COMPARE",
      "body": [
        "When we subtract 1 from an integer, the lowest set bit (and any trailing zeros) borrow from higher places:",
        "  n     = 00001100 (12)",
        "  n - 1 = 00001011 (11)",
        "Notice: the lowest set bit (position 2) becomes 0, and all bits to its right become 1."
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
          "label": "n - 1",
          "value": "11 (00001011₂)"
        },
        {
          "label": "LSB Flipped",
          "value": "Position 2"
        }
      ]
    },
    {
      "id": "btr-clear-1",
      "title": "Brian Kernighan Step 1: 12 & 11 = 8",
      "tag": "BIT",
      "body": [
        "Compute n & (n - 1):",
        "  00001100 (12)",
        "& 00001011 (11)",
        "----------------",
        "= 00001000 (8)",
        "The lowest set bit is cleared! Count = 1. Update n = 8."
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
          "label": "n after step 1",
          "value": "8 (00001000₂)",
          "highlight": true
        },
        {
          "label": "Set Bits Counted",
          "value": "1"
        }
      ]
    },
    {
      "id": "btr-clear-2",
      "title": "Brian Kernighan Step 2: 8 & 7 = 0",
      "tag": "BIT",
      "body": [
        "Now n = 8 (00001000), n - 1 = 7 (00000111):",
        "  00001000 (8)",
        "& 00000111 (7)",
        "----------------",
        "= 00000000 (0)",
        "The second set bit is cleared! Count = 2. n is now 0, loop finishes.",
        "We counted all set bits in exactly 2 steps instead of 32!"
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
          "label": "n after step 2",
          "value": "0 (Complete)",
          "highlight": true
        },
        {
          "label": "Total Set Bits",
          "value": "2"
        },
        {
          "label": "Iterations",
          "value": "2 (not 32)"
        }
      ]
    },
    {
      "id": "btr-isolate",
      "title": "Isolate Lowest Set Bit: n & (-n)",
      "tag": "BIT",
      "body": [
        "In two's complement, -n = ~n + 1. For n = 12 (00001100):",
        "~12 = 11110011, so -12 = 11110100.",
        "Compute 12 & (-12):",
        "  00001100",
        "& 11110100",
        "----------",
        "= 00000100 (4)",
        "Isolates the single lowest set bit! This is the core primitive behind Binary Indexed Trees (Fenwick Trees)."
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
          "label": "n & (-n)",
          "value": "4 (00000100₂)",
          "highlight": true
        },
        {
          "label": "Isolated Bit",
          "value": "Position 2"
        },
        {
          "label": "Fenwick Tree",
          "value": "Uses this primitive"
        }
      ]
    },
    {
      "id": "btr-pow2",
      "title": "Power-of-Two Check: (n & (n - 1)) == 0",
      "tag": "COMPARE",
      "body": [
        "A positive number is a power of 2 (1, 2, 4, 8, 16...) if and only if it has exactly ONE set bit.",
        "For 16 (00010000): 16 & 15 = 00010000 & 00001111 = 0 (TRUE!).",
        "For 12 (00001100): 12 & 11 = 8 != 0 (FALSE!).",
        "One-line O(1) test: n > 0 && (n & (n - 1)) == 0."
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
            1,
            0,
            0,
            0,
            0
          ],
          "highlighted": [
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Is 16 Power of 2?",
          "value": "True (16 & 15 == 0)",
          "highlight": true
        },
        {
          "label": "Is 12 Power of 2?",
          "value": "False (12 & 11 == 8)"
        }
      ]
    },
    {
      "id": "btr-done",
      "title": "Complexity & Hardware Support",
      "tag": "DONE",
      "body": [
        "Time Complexity: Brian Kernighan is O(k) where k is the number of set bits (at most 32 or 64).",
        "Modern CPUs include hardware population count instructions (POPCNT on x86, VCNT on ARM) that count set bits in a single machine cycle."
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
          "label": "Time Complexity",
          "value": "O(k) set bits"
        },
        {
          "label": "Hardware Inst",
          "value": "POPCNT (1 cycle)",
          "highlight": true
        },
        {
          "label": "Space",
          "value": "O(1)"
        }
      ]
    }
  ]
};

export default lesson;
