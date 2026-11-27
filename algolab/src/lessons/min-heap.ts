import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "min-heap",
  "chapterId": 7,
  "lessonIdx": 2,
  "totalInChapter": 6,
  "title": "Min Heap",
  "insightLabel": "Min-Heap Sift Operations",
  "pseudocode": [
    "function insert(val):",
    "    heap.append(val)",
    "    siftUp(heap.length - 1)",
    "",
    "function siftUp(i):",
    "    while i > 0 and heap[parent(i)] > heap[i]:",
    "        swap(heap[parent(i)], heap[i])",
    "        i = parent(i)"
  ],
  "steps": [
    {
      "id": "min-goal",
      "title": "Goal & Sample Input: Insert 5 into Min-Heap",
      "tag": "SETUP",
      "body": [
        "In a Min-Heap, every parent node is less than or equal to its children: heap[parent(i)] <= heap[i]. The smallest element is always at the root.",
        "Initial valid min-heap: [10, 20, 15, 30, 40]. We insert value 5 into the heap."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "15",
              "left": null,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Current Min (Root)",
          "value": "10"
        },
        {
          "label": "Value to Insert",
          "value": "5",
          "highlight": true
        },
        {
          "label": "Initial Size",
          "value": "5"
        }
      ]
    },
    {
      "id": "min-append",
      "title": "Step 1: Append 5 to Next Open Position",
      "tag": "PUSH",
      "body": [
        "Append 5 at the end of the array (index 5), which corresponds to the left child of node 15 (index 2).",
        "The tree structure remains complete, but the min-heap invariant is currently violated (15 > 5)."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "15",
              "left": 5,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "5",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Inserted At Index",
          "value": "5"
        },
        {
          "label": "Parent Index (floor 4/2)",
          "value": "2 (Val: 15)"
        },
        {
          "label": "Violation",
          "value": "15 > 5 (Needs Sift-Up)",
          "highlight": true
        }
      ]
    },
    {
      "id": "min-compare-parent",
      "title": "Compare 5 with Parent 15",
      "tag": "COMPARE",
      "body": [
        "Check siftUp condition: i = 5 > 0 and heap[parent(5)] = 15 > 5.",
        "Since 15 > 5, the child is smaller than its parent, so a swap is required."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "15",
              "left": 5,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "5",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            2,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Parent Value",
          "value": "15"
        },
        {
          "label": "Child Value",
          "value": "5"
        },
        {
          "label": "Condition 15 > 5",
          "value": "True (Swap)"
        }
      ]
    },
    {
      "id": "min-swap-15-5",
      "title": "Swap 5 with Parent 15",
      "tag": "SWAP",
      "body": [
        "Swap elements at index 5 and index 2. Value 5 moves to index 2, while 15 becomes its child at index 5.",
        "Update current index: i = parent(5) = 2."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "5",
              "left": 5,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "15",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Index of 5",
          "value": "2"
        },
        {
          "label": "Sift-Up Level",
          "value": "Level 1"
        },
        {
          "label": "Subtree Valid?",
          "value": "5 <= 15 (Valid)"
        }
      ]
    },
    {
      "id": "min-compare-root",
      "title": "Compare 5 with Root 10",
      "tag": "COMPARE",
      "body": [
        "Now at index 2, check its parent at index floor((2-1)/2) = 0 (val: 10).",
        "Compare parent 10 with child 5: 10 > 5 is True! Another swap is needed."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "5",
              "left": 5,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "15",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Root Value",
          "value": "10"
        },
        {
          "label": "Child Value",
          "value": "5"
        },
        {
          "label": "Condition 10 > 5",
          "value": "True (Swap)"
        }
      ]
    },
    {
      "id": "min-swap-root",
      "title": "Swap 5 with Root 10: 5 Becomes New Root",
      "tag": "SWAP",
      "body": [
        "Swap index 2 and index 0. Value 5 moves to index 0, and 10 moves to index 2.",
        "Now i = 0. The loop terminates because i == 0 (root has no parent)."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "5",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": 5,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "15",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Min Root",
          "value": "5",
          "highlight": true
        },
        {
          "label": "Index",
          "value": "0"
        },
        {
          "label": "Loop Status",
          "value": "Terminated (i == 0)"
        }
      ]
    },
    {
      "id": "min-verify-all",
      "title": "Verify Min-Heap Property Across All Subtrees",
      "tag": "VISIT",
      "body": [
        "Verify root: 5 <= 20 and 5 <= 10. Valid.",
        "Verify left subtree: 20 <= 30 and 20 <= 40. Valid.",
        "Verify right subtree: 10 <= 15. Valid. The min-heap property is completely satisfied across all nodes."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "5",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": 5,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "15",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "All Invariants",
          "value": "Satisfied",
          "highlight": true
        },
        {
          "label": "Total Swaps Made",
          "value": "2"
        },
        {
          "label": "Final Heap Array",
          "value": "[5, 20, 10, 30, 40, 15]"
        }
      ]
    },
    {
      "id": "min-summary",
      "title": "Complexity & Key Properties",
      "tag": "DONE",
      "body": [
        "Insertion into a min-heap takes O(log n) time in the worst case (traversing tree height), and O(1) space.",
        "Common Pitfall: Sifting up in an array without checking boundary condition `i > 0`, causing index underflow or infinite loops."
      ],
      "pseudoLines": [
        1,
        5
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "5",
              "left": 1,
              "right": 2
            },
            {
              "val": "20",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": 5,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "15",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Insert Time",
          "value": "O(log n)"
        },
        {
          "label": "Peek Min Time",
          "value": "O(1)",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(1) auxiliary"
        }
      ]
    }
  ]
};

export default lesson;
