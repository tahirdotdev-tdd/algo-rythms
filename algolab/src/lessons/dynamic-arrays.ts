import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "dynamic-arrays",
  "chapterId": 2,
  "lessonIdx": 2,
  "totalInChapter": 10,
  "title": "Dynamic Arrays",
  "insightLabel": "Capacity vs Size & Amortized Cost",
  "pseudocode": [
    "class DynamicArray:",
    "    capacity = 2, size = 0",
    "    data = allocate(capacity)",
    "",
    "    append(val):",
    "        if size == capacity:",
    "            resize(capacity * 2) // doubling",
    "        data[size] = val",
    "        size++",
    "",
    "    resize(newCapacity):",
    "        newData = allocate(newCapacity)",
    "        copy(data, newData)",
    "        data = newData; capacity = newCapacity"
  ],
  "steps": [
    {
      "id": "dyn-setup",
      "title": "Goal & Sample Input: Initial Capacity 2",
      "tag": "SETUP",
      "body": [
        "Fixed arrays cannot grow once allocated. A Dynamic Array (vector, ArrayList) automatically resizes its backing buffer when capacity is exceeded.",
        "We begin with capacity = 2 containing two elements [10, 20]. Current size = 2."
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
            20
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "size = 2"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Size",
          "value": "2"
        },
        {
          "label": "Capacity",
          "value": "2"
        },
        {
          "label": "Buffer Fullness",
          "value": "100%",
          "highlight": true
        }
      ]
    },
    {
      "id": "dyn-check-full",
      "title": "Append 30: Capacity Limit Reached",
      "tag": "COMPARE",
      "body": [
        "We call append(30). The check if size == capacity evaluates true (2 == 2). The existing contiguous memory block has no room left.",
        "The dynamic array must resize before accepting the new element."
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
            20
          ],
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "overflow!"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Size == Capacity",
          "value": "true (2 == 2)"
        },
        {
          "label": "Action Required",
          "value": "Resize (geometric doubling)"
        }
      ]
    },
    {
      "id": "dyn-resize-4",
      "title": "Geometric Doubling to Capacity 4",
      "tag": "MOVE",
      "body": [
        "The allocator requests a new memory block of double the size: capacity = 2 * 2 = 4. Elements [10, 20] are copied to the new block, and old memory is freed.",
        "Doubling geometrically ensures that costly O(n) reallocations happen exponentially less often."
      ],
      "pseudoLines": [
        11,
        12,
        13,
        14
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            0,
            0
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "copied"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Capacity",
          "value": "4",
          "highlight": true
        },
        {
          "label": "Elements Copied",
          "value": "2"
        },
        {
          "label": "Free Slots",
          "value": "2"
        }
      ]
    },
    {
      "id": "dyn-insert-30",
      "title": "Insert 30 into Vacant Slot",
      "tag": "PUSH",
      "body": [
        "With capacity 4 available, 30 is written directly into data[2]. Size increments to 3.",
        "One free slot remains at index 3 for future insertions."
      ],
      "pseudoLines": [
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            0
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "data[2] = 30"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Size",
          "value": "3"
        },
        {
          "label": "Capacity",
          "value": "4"
        },
        {
          "label": "Available Slots",
          "value": "1"
        }
      ]
    },
    {
      "id": "dyn-insert-40",
      "title": "Append 40: Fast O(1) Path",
      "tag": "PUSH",
      "body": [
        "We call append(40). Since size (3) < capacity (4), no resizing occurs. 40 is written to data[3] in a single memory write.",
        "This represents the fast common path of dynamic arrays."
      ],
      "pseudoLines": [
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            40
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "index": 3,
              "label": "data[3] = 40"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Size",
          "value": "4"
        },
        {
          "label": "Capacity",
          "value": "4"
        },
        {
          "label": "Operation Cost",
          "value": "O(1) time",
          "highlight": true
        }
      ]
    },
    {
      "id": "dyn-check-full-2",
      "title": "Append 50: Buffer Full Again",
      "tag": "COMPARE",
      "body": [
        "Appending 50 triggers size == capacity once more (4 == 4).",
        "Capacity must double again: from 4 to 8."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            40
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "index": 3,
              "label": "capacity reached"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Current Capacity",
          "value": "4"
        },
        {
          "label": "Target Capacity",
          "value": "8"
        }
      ]
    },
    {
      "id": "dyn-resize-8",
      "title": "Doubling to Capacity 8 & Appending 50",
      "tag": "MOVE",
      "body": [
        "A block of 8 slots is allocated. The 4 existing values are copied, and 50 is inserted at index 4.",
        "The array now has size = 5 and capacity = 8, with 3 open slots remaining."
      ],
      "pseudoLines": [
        8,
        9,
        11,
        12,
        13,
        14
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            40,
            50,
            0,
            0,
            0
          ],
          "highlighted": [
            4
          ],
          "pointers": [
            {
              "index": 4,
              "label": "data[4] = 50"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Size",
          "value": "5"
        },
        {
          "label": "Capacity",
          "value": "8",
          "highlight": true
        },
        {
          "label": "Free Capacity",
          "value": "3 slots"
        }
      ]
    },
    {
      "id": "dyn-done",
      "title": "Result & Amortized O(1) Analysis",
      "tag": "DONE",
      "body": [
        "Although resizing takes O(n) time, doubling the capacity means n insertions only trigger log(n) resizes. Averaged over all operations, append costs O(1) amortized time.",
        "Common Pitfall: Growing capacity linearly (e.g. capacity += 10) instead of geometrically degrades total insertion time to disastrous O(n^2)."
      ],
      "pseudoLines": [
        5,
        6,
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            10,
            20,
            30,
            40,
            50,
            0,
            0,
            0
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
          "label": "Amortized Append",
          "value": "O(1) time",
          "highlight": true
        },
        {
          "label": "Worst-Case Append",
          "value": "O(n) time"
        },
        {
          "label": "Lookup Time",
          "value": "O(1) time"
        }
      ]
    }
  ]
};

export default lesson;
