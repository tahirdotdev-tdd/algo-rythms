import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "open-addressing",
  "chapterId": 5,
  "lessonIdx": 3,
  "totalInChapter": 5,
  "title": "Open Addressing",
  "insightLabel": "Linear Probing Steps",
  "pseudocode": [
    "function insertLinearProbing(val):",
    "    idx = val % capacity",
    "    while table[idx] is occupied:",
    "        idx = (idx + 1) % capacity // probe next slot",
    "    table[idx] = val"
  ],
  "steps": [
    {
      "id": "oa-setup",
      "title": "Goal & Sample Input: Zero-Chain Array Storage",
      "tag": "SETUP",
      "body": [
        "Open Addressing stores all elements directly within the array itself. When a collision occurs, we probe subsequent slots according to a sequence until an empty slot is found.",
        "We use Linear Probing on an array of capacity 5: slot = (val + i) % 5. We insert 12, 22, and 32 (all have 12 % 5 = 2)."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            "_",
            "_",
            "_"
          ],
          "highlighted": [],
          "pointers": []
        }
      },
      "insightValues": [
        {
          "label": "Capacity",
          "value": "5 slots"
        },
        {
          "label": "Probing Sequence",
          "value": "(hash + i) % 5"
        }
      ]
    },
    {
      "id": "oa-insert-12",
      "title": "Insert 12: 12 % 5 = Slot 2",
      "tag": "PUSH",
      "body": [
        "Calculate index: 12 % 5 = 2. Slot 2 is currently empty.",
        "12 is placed directly into slot 2. Array: [_, _, 12, _, _]."
      ],
      "pseudoLines": [
        2,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            12,
            "_",
            "_"
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "12 % 5 = 2"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Inserted",
          "value": "12"
        },
        {
          "label": "Slot",
          "value": "2"
        },
        {
          "label": "Probes Required",
          "value": "0"
        }
      ]
    },
    {
      "id": "oa-collision-22",
      "title": "Insert 22: Collision at Slot 2 (22 % 5 = 2)",
      "tag": "COMPARE",
      "body": [
        "Calculate index: 22 % 5 = 2. Slot 2 is already occupied by 12!",
        "A collision occurs. Linear probing advances to the next slot: (2 + 1) % 5 = 3."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            12,
            "_",
            "_"
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "occupied! (12)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Slot",
          "value": "2"
        },
        {
          "label": "Status",
          "value": "Occupied by 12",
          "highlight": true
        }
      ]
    },
    {
      "id": "oa-probe-22",
      "title": "Probe Slot 3: Empty -> Store 22",
      "tag": "PUSH",
      "body": [
        "Slot 3 is empty. Store 22 at index 3.",
        "Array: [_, _, 12, 22, _]. 22 required 1 probe step."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            12,
            22,
            "_"
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "index": 3,
              "label": "probe 1 -> store 22"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Placed Slot",
          "value": "3"
        },
        {
          "label": "Probes Taken",
          "value": "1 step",
          "highlight": true
        }
      ]
    },
    {
      "id": "oa-collision-32",
      "title": "Insert 32: Collides at Slot 2 and Slot 3",
      "tag": "COMPARE",
      "body": [
        "Calculate index: 32 % 5 = 2. Slot 2 is occupied (12).",
        "Probe 1: slot (2 + 1) % 5 = 3 is also occupied (22)!",
        "Probe 2: slot (2 + 2) % 5 = 4 is inspected."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            12,
            22,
            "_"
          ],
          "highlighted": [
            2,
            3
          ],
          "pointers": [
            {
              "index": 2,
              "label": "occupied (12)"
            },
            {
              "index": 3,
              "label": "occupied (22)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Slot 2",
          "value": "Occupied"
        },
        {
          "label": "Slot 3",
          "value": "Occupied"
        },
        {
          "label": "Next Probe",
          "value": "Slot 4"
        }
      ]
    },
    {
      "id": "oa-store-32",
      "title": "Probe Slot 4: Empty -> Store 32",
      "tag": "PUSH",
      "body": [
        "Slot 4 is empty. Store 32 at index 4.",
        "Array: [_, _, 12, 22, 32]. Slots 2, 3, 4 now form a continuous cluster."
      ],
      "pseudoLines": [
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            12,
            22,
            32
          ],
          "highlighted": [
            4
          ],
          "pointers": [
            {
              "index": 4,
              "label": "probe 2 -> store 32"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Placed Slot",
          "value": "4"
        },
        {
          "label": "Probes Taken",
          "value": "2 steps",
          "highlight": true
        }
      ]
    },
    {
      "id": "oa-cluster",
      "title": "Primary Clustering Analysis",
      "tag": "VISIT",
      "body": [
        "Notice how elements 12, 22, 32 formed a cluster across slots 2..4.",
        "Any future key hashing to 2, 3, or 4 must probe past this entire cluster, worsening average search times as load factor increases."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            12,
            22,
            32
          ],
          "highlighted": [
            2,
            3,
            4
          ],
          "pointers": [
            {
              "index": 3,
              "label": "Cluster [2..4]"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cluster Span",
          "value": "Slots 2, 3, 4",
          "highlight": true
        },
        {
          "label": "Phenomenon",
          "value": "Primary Clustering"
        }
      ]
    },
    {
      "id": "oa-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Open addressing offers exceptional CPU cache locality and zero pointer overhead. However, it requires capacity > n at all times.",
        "Common Pitfall: Deleting an element by simply clearing its slot to empty. Subsequent searches for elements probed past that slot will stop prematurely! Deletion requires a special TOMBSTONE marker."
      ],
      "pseudoLines": [
        1,
        3,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "_",
            "_",
            12,
            22,
            32
          ],
          "highlighted": [
            2,
            3,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cache Locality",
          "value": "Superior (contiguous array)",
          "highlight": true
        },
        {
          "label": "Max Load Factor",
          "value": "Must be < 1.0 (ideally < 0.7)"
        },
        {
          "label": "Deletion Requirement",
          "value": "Tombstone markers"
        }
      ]
    }
  ]
};

export default lesson;
