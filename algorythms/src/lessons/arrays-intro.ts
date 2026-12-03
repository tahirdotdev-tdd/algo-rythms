import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "arrays-intro",
  "chapterId": 2,
  "lessonIdx": 1,
  "totalInChapter": 10,
  "title": "Arrays Introduction",
  "insightLabel": "Memory Offsets & Addresses",
  "pseudocode": [
    "int arr[5] = {10, 20, 30, 40, 50};",
    "// O(1) Index Access: base + (index * 4)",
    "val = arr[2]; // reads 30 directly",
    "",
    "// O(n) Insertion at index 2 (value 99):",
    "for i = size - 1 down to 2:",
    "    arr[i + 1] = arr[i]; // shift right",
    "arr[2] = 99;",
    "",
    "// O(n) Deletion at index 1:",
    "for i = 1 to size - 2:",
    "    arr[i] = arr[i + 1]; // shift left"
  ],
  "steps": [
    {
      "id": "arr-setup",
      "title": "Goal & Sample Input: Contiguous Layout",
      "tag": "SETUP",
      "body": [
        "An array stores elements in contiguous, sequentially indexed memory blocks. Because addresses are consecutive, the CPU calculates any element location in O(1) time using: address = base + index * sizeof(element).",
        "We examine an integer array of size 5: [10, 20, 30, 40, 50] starting at base memory address 0x1000 with 4 bytes per 32-bit integer."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            40,
            50
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "base (0x1000)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Base Address",
          "value": "0x1000"
        },
        {
          "label": "Element Size",
          "value": "4 bytes"
        },
        {
          "label": "Array Length",
          "value": "5"
        }
      ]
    },
    {
      "id": "arr-access",
      "title": "O(1) Direct Index Access",
      "tag": "VISIT",
      "body": [
        "To read arr[2], the hardware evaluates 0x1000 + 2 * 4 = 0x1008 directly without traversing preceding elements.",
        "Direct mathematical address computation guarantees O(1) lookup speed regardless of whether the array holds 5 or 50,000,000 elements."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            40,
            50
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "arr[2] = 30"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Requested Index",
          "value": "2"
        },
        {
          "label": "Offset Computed",
          "value": "+8 bytes (0x1008)",
          "highlight": true
        },
        {
          "label": "Value Retrieved",
          "value": "30"
        }
      ]
    },
    {
      "id": "arr-insert-req",
      "title": "Insertion: Shift Right Requirement",
      "tag": "MOVE",
      "body": [
        "Suppose we want to insert value 99 at index 2. Because arrays are contiguous, we cannot overwrite slot 2 without losing value 30.",
        "We must make room by shifting all elements from index 2 onward one position to the right."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            40,
            50
          ],
          "highlighted": [
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 2,
              "label": "insert 99 here"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Index",
          "value": "2"
        },
        {
          "label": "Elements to Shift",
          "value": "3 elements (30, 40, 50)"
        }
      ]
    },
    {
      "id": "arr-shift-step",
      "title": "Shifting Elements 50, 40, 30 Rightward",
      "tag": "MOVE",
      "body": [
        "Iterating from back to front, arr[4] (50) shifts into index 5, arr[3] (40) shifts into index 4, and arr[2] (30) shifts into index 3.",
        "Back-to-front iteration prevents newly shifted values from overwriting unshifted neighbors."
      ],
      "pseudoLines": [
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            0,
            30,
            40,
            50
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "vacant slot"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Shift Operations",
          "value": "3 moves"
        },
        {
          "label": "Vacated Index",
          "value": "2"
        }
      ]
    },
    {
      "id": "arr-write",
      "title": "In-Place Write: Insert 99",
      "tag": "SWAP",
      "body": [
        "With slot 2 safely vacated, we write 99 into arr[2]. The array becomes [10, 20, 99, 30, 40, 50].",
        "In the worst case (inserting at index 0), every single element must be shifted, requiring O(n) operations."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            99,
            30,
            40,
            50
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "arr[2] = 99"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Inserted Value",
          "value": "99",
          "highlight": true
        },
        {
          "label": "New Size",
          "value": "6"
        },
        {
          "label": "Insert Cost",
          "value": "O(n) time"
        }
      ]
    },
    {
      "id": "arr-delete-req",
      "title": "Deletion: Removing Element at Index 1",
      "tag": "VISIT",
      "body": [
        "Next, we delete element 20 at index 1. Removing an element leaves an illegal gap in contiguous memory.",
        "To maintain contiguous sequencing, all elements to the right of index 1 must shift leftward by one slot."
      ],
      "pseudoLines": [
        10,
        11
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            99,
            30,
            40,
            50
          ],
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "remove 20"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Delete Index",
          "value": "1"
        },
        {
          "label": "Value Removed",
          "value": "20"
        }
      ]
    },
    {
      "id": "arr-shift-left",
      "title": "Shifting Elements Leftward",
      "tag": "MOVE",
      "body": [
        "Values 99, 30, 40, 50 shift into indices 1, 2, 3, 4 respectively. The final array becomes [10, 99, 30, 40, 50].",
        "Just like insertion, deletion from an arbitrary index runs in O(n) time due to element rearrangement."
      ],
      "pseudoLines": [
        11,
        12
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            99,
            30,
            40,
            50
          ],
          "highlighted": [
            1,
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 1,
              "label": "new arr[1] = 99"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Elements Shifted",
          "value": "4 moves"
        },
        {
          "label": "Updated Size",
          "value": "5"
        }
      ]
    },
    {
      "id": "arr-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "Arrays provide instant O(1) random access and cache locality, but pay an O(n) penalty for arbitrary insertions and deletions.",
        "Common Pitfall: Off-by-one errors when accessing arr[length] instead of arr[length - 1], leading to dangerous out-of-bounds memory corruption or crashes."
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
            10,
            99,
            30,
            40,
            50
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
          "label": "Read by Index",
          "value": "O(1) time"
        },
        {
          "label": "Insert / Delete",
          "value": "O(n) time"
        },
        {
          "label": "Space Complexity",
          "value": "O(n) contiguous",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
