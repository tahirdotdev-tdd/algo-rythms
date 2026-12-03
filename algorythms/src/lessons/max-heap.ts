import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "max-heap",
  "chapterId": 7,
  "lessonIdx": 3,
  "totalInChapter": 6,
  "title": "Max Heap",
  "insightLabel": "Extract-Max & Sift-Down",
  "pseudocode": [
    "function extractMax():",
    "    maxVal = heap[0]",
    "    heap[0] = heap.pop()",
    "    siftDown(0)",
    "    return maxVal",
    "",
    "function siftDown(i):",
    "    largest = i",
    "    if left < n and heap[left] > heap[largest]: largest = left",
    "    if right < n and heap[right] > heap[largest]: largest = right",
    "    if largest != i: swap(heap[i], heap[largest]); siftDown(largest)"
  ],
  "steps": [
    {
      "id": "max-goal",
      "title": "Goal & Sample Input: Extract Max (90)",
      "tag": "SETUP",
      "body": [
        "In a Max-Heap, every parent node is greater than or equal to its children: heap[parent(i)] >= heap[i]. The maximum element is always at index 0.",
        "Sample Max-Heap: [90, 70, 80, 40, 50, 60]. We perform extractMax() to remove 90 and restore the heap."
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
              "val": "90",
              "left": 1,
              "right": 2
            },
            {
              "val": "70",
              "left": 3,
              "right": 4
            },
            {
              "val": "80",
              "left": 5,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "50",
              "left": null,
              "right": null
            },
            {
              "val": "60",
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
          "label": "Root (Max)",
          "value": "90",
          "highlight": true
        },
        {
          "label": "Heap Size",
          "value": "6"
        },
        {
          "label": "Operation",
          "value": "extractMax()"
        }
      ]
    },
    {
      "id": "max-replace-root",
      "title": "Step 1: Replace Root with Last Element (60)",
      "tag": "POP",
      "body": [
        "Save maxVal = 90. Pop the last element in the array (60 at index 5) and move it to the root (index 0).",
        "Size decreases to 5. Root is now 60, violating the max-heap property because both children (70, 80) are larger."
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
              "val": "60",
              "left": 1,
              "right": 2
            },
            {
              "val": "70",
              "left": 3,
              "right": 4
            },
            {
              "val": "80",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "50",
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
          "label": "Popped Value",
          "value": "60"
        },
        {
          "label": "New Root",
          "value": "60"
        },
        {
          "label": "Heap Invariant",
          "value": "Violated (80 > 60)",
          "highlight": true
        }
      ]
    },
    {
      "id": "max-find-largest-child",
      "title": "Compare Root (60) with Children (70 & 80)",
      "tag": "COMPARE",
      "body": [
        "Identify children of index 0: left = 1 (val: 70), right = 2 (val: 80).",
        "Find the largest among {60, 70, 80}. Node 80 is the largest (largest = 2)."
      ],
      "pseudoLines": [
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "60",
              "left": 1,
              "right": 2
            },
            {
              "val": "70",
              "left": 3,
              "right": 4
            },
            {
              "val": "80",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "50",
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
          "label": "Left Child (idx 1)",
          "value": "70"
        },
        {
          "label": "Right Child (idx 2)",
          "value": "80"
        },
        {
          "label": "Largest Selected",
          "value": "Right Child (80)",
          "highlight": true
        }
      ]
    },
    {
      "id": "max-swap-first",
      "title": "Swap 60 with Largest Child (80)",
      "tag": "SWAP",
      "body": [
        "Swap heap[0] and heap[2]. Value 80 moves to root, and 60 moves to index 2.",
        "Now continue sifting down at index 2."
      ],
      "pseudoLines": [
        11
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "80",
              "left": 1,
              "right": 2
            },
            {
              "val": "70",
              "left": 3,
              "right": 4
            },
            {
              "val": "60",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "50",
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
          "label": "New Root",
          "value": "80"
        },
        {
          "label": "Element at Idx 2",
          "value": "60"
        },
        {
          "label": "Next Sift Index",
          "value": "2"
        }
      ]
    },
    {
      "id": "max-check-leaves",
      "title": "Inspect Children of Index 2",
      "tag": "COMPARE",
      "body": [
        "At index 2: left = 2*2 + 1 = 5, right = 2*2 + 2 = 6. Both indices >= n (size 5).",
        "Node 60 has no children; it is now a leaf node. No further swaps are needed."
      ],
      "pseudoLines": [
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "80",
              "left": 1,
              "right": 2
            },
            {
              "val": "70",
              "left": 3,
              "right": 4
            },
            {
              "val": "60",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "50",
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
          "label": "Current Idx",
          "value": "2"
        },
        {
          "label": "Left/Right Index",
          "value": ">= 5 (Out of range)"
        },
        {
          "label": "Sift Condition",
          "value": "largest == i (Stop)",
          "highlight": true
        }
      ]
    },
    {
      "id": "max-verify",
      "title": "Final Invariant Verification",
      "tag": "VISIT",
      "body": [
        "Check root: 80 >= 70 and 80 >= 60. Valid.",
        "Check left child: 70 >= 40 and 70 >= 50. Valid.",
        "The max-heap property is fully restored with the extracted max 90 safely returned."
      ],
      "pseudoLines": [
        5
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "80",
              "left": 1,
              "right": 2
            },
            {
              "val": "70",
              "left": 3,
              "right": 4
            },
            {
              "val": "60",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "50",
              "left": null,
              "right": null
            }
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
          "label": "Extracted Value",
          "value": "90"
        },
        {
          "label": "New Max Root",
          "value": "80"
        },
        {
          "label": "Remaining Size",
          "value": "5"
        }
      ]
    },
    {
      "id": "max-summary",
      "title": "Complexity & Comparison Rules",
      "tag": "DONE",
      "body": [
        "Extract-Max executes in O(log n) time because the element moves down at most the height of the tree.",
        "Common Pitfall: Swapping with the smaller child instead of the largest child, which immediately invalidates the other child subtree."
      ],
      "pseudoLines": [
        1,
        4,
        11
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "80",
              "left": 1,
              "right": 2
            },
            {
              "val": "70",
              "left": 3,
              "right": 4
            },
            {
              "val": "60",
              "left": null,
              "right": null
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "50",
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
          "label": "Extract-Max Time",
          "value": "O(log n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) in-place"
        },
        {
          "label": "Selection Rule",
          "value": "Must pick max(left, right)",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
