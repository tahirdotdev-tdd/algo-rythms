import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "insertion-sort",
  "chapterId": 9,
  "lessonIdx": 3,
  "totalInChapter": 8,
  "title": "Insertion Sort",
  "insightLabel": "Sorted Prefix & Element Insertion",
  "pseudocode": [
    "function insertionSort(arr):",
    "    for i from 1 to arr.length - 1:",
    "        key = arr[i]",
    "        j = i - 1",
    "        while j >= 0 and arr[j] > key:",
    "            arr[j + 1] = arr[j] // Shift right",
    "            j -= 1",
    "        arr[j + 1] = key // Insert key"
  ],
  "steps": [
    {
      "id": "is-goal",
      "title": "Goal & Sample Input: Sort [12, 11, 13, 5, 6]",
      "tag": "SETUP",
      "body": [
        "Insertion Sort works the way people sort a hand of playing cards: pick the next element (the \"key\") and shift larger elements right to open a spot for it in the sorted prefix.",
        "Sample input: [12, 11, 13, 5, 6]. Index 0 ([12]) is trivially a sorted prefix of length 1."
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
            12,
            11,
            13,
            5,
            6
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 0,
              "label": "sorted"
            },
            {
              "index": 1,
              "label": "key=11"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array",
          "value": "[12, 11, 13, 5, 6]"
        },
        {
          "label": "Key",
          "value": "11 (at index 1)",
          "highlight": true
        },
        {
          "label": "Sorted Prefix",
          "value": "[12]"
        }
      ]
    },
    {
      "id": "is-insert-11",
      "title": "Insert Key 11: Shift 12 Right",
      "tag": "SWAP",
      "body": [
        "key = 11. Compare with arr[0] (12): 12 > 11.",
        "Shift 12 right to index 1: arr[1] = 12. j decrements to -1.",
        "Insert key at arr[j+1] = arr[0] = 11.",
        "Sorted prefix grows: [11, 12 | 13, 5, 6]."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            11,
            12,
            13,
            5,
            6
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "i=1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Inserted Key",
          "value": "11 at index 0",
          "highlight": true
        },
        {
          "label": "Sorted Prefix",
          "value": "[11, 12]"
        }
      ]
    },
    {
      "id": "is-insert-13",
      "title": "Insert Key 13: Already in Place",
      "tag": "COMPARE",
      "body": [
        "i = 2, key = 13. Compare with arr[1] (12): 12 > 13 is False!",
        "While loop terminates immediately. Zero shifts required.",
        "Insert 13 at arr[2] = 13. Sorted prefix: [11, 12, 13 | 5, 6]."
      ],
      "pseudoLines": [
        3,
        4,
        5,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            11,
            12,
            13,
            5,
            6
          ],
          "highlighted": [
            0,
            1,
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "key=13"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Comparison",
          "value": "12 > 13 (False)"
        },
        {
          "label": "Shifts Needed",
          "value": "0 shifts (Instant placement)",
          "highlight": true
        },
        {
          "label": "Sorted Prefix",
          "value": "[11, 12, 13]"
        }
      ]
    },
    {
      "id": "is-insert-5-shifts",
      "title": "Insert Key 5: Shift 13, 12, 11 Right",
      "tag": "MOVE",
      "body": [
        "i = 3, key = 5. Compare backwards through sorted prefix:",
        "13 > 5 -> shift 13 right to index 3.",
        "12 > 5 -> shift 12 right to index 2.",
        "11 > 5 -> shift 11 right to index 1.",
        "j reaches -1. Place key 5 at index 0."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            5,
            11,
            12,
            13,
            6
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ],
          "pointers": [
            {
              "index": 0,
              "label": "key=5"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Shifts Made",
          "value": "3 elements shifted",
          "highlight": true
        },
        {
          "label": "New Prefix",
          "value": "[5, 11, 12, 13]"
        }
      ]
    },
    {
      "id": "is-insert-6",
      "title": "Insert Key 6: Shift 13, 12, 11 -> Insert at Index 1",
      "tag": "MOVE",
      "body": [
        "i = 4, key = 6. Compare backwards:",
        "13 > 6 -> shift 13 to index 4.",
        "12 > 6 -> shift 12 to index 3.",
        "11 > 6 -> shift 11 to index 2.",
        "5 > 6 is False! Stop shifting. Insert 6 at arr[1]."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            5,
            6,
            11,
            12,
            13
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 1,
              "label": "key=6"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Inserted At",
          "value": "Index 1"
        },
        {
          "label": "Final Array",
          "value": "[5, 6, 11, 12, 13]",
          "highlight": true
        }
      ]
    },
    {
      "id": "is-online-property",
      "title": "Online Property & Near-Sorted Advantage",
      "tag": "VISIT",
      "body": [
        "Insertion Sort is an online algorithm: it can sort a stream of data as it receives it one item at a time.",
        "If an array is already nearly sorted (or each element is at most k positions away from its target), Insertion Sort runs in lightning-fast O(n * k) ≈ O(n) linear time!"
      ],
      "pseudoLines": [
        2,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            5,
            6,
            11,
            12,
            13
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
          "label": "Nearly Sorted Runtime",
          "value": "O(n) Linear Time",
          "highlight": true
        },
        {
          "label": "Online Property",
          "value": "Handles live incoming data"
        }
      ]
    },
    {
      "id": "is-summary",
      "title": "Complexity & Real-World Use (Timsort)",
      "tag": "DONE",
      "body": [
        "Worst & Average Time: O(n^2). Best Time: O(n). Auxiliary Space: O(1) in-place. Stability: Strictly Stable.",
        "Real-world power: Python's standard sorting algorithm (Timsort) and V8 JavaScript Array.prototype.sort use Insertion Sort for small partitions (n <= 32) because of zero function call overhead and exceptional CPU cache locality."
      ],
      "pseudoLines": [
        1,
        5,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            5,
            6,
            11,
            12,
            13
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
          "label": "Worst-Case Time",
          "value": "O(n^2)"
        },
        {
          "label": "Best-Case Time",
          "value": "O(n)",
          "highlight": true
        },
        {
          "label": "Used In",
          "value": "Timsort & V8 Small Partitions"
        },
        {
          "label": "Stability",
          "value": "Stable"
        }
      ]
    }
  ]
};

export default lesson;
