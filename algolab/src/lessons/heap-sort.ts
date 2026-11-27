import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "heap-sort",
  "chapterId": 7,
  "lessonIdx": 4,
  "totalInChapter": 6,
  "title": "Heap Sort",
  "insightLabel": "In-Place Heap Sort Progress",
  "pseudocode": [
    "function heapSort(arr):",
    "    // Phase 1: Build Max-Heap",
    "    for i from floor(n/2) - 1 down to 0: siftDown(arr, n, i)",
    "    // Phase 2: Repeatedly extract max",
    "    for end from n - 1 down to 1:",
    "        swap(arr[0], arr[end])",
    "        siftDown(arr, end, 0)"
  ],
  "steps": [
    {
      "id": "hs-goal",
      "title": "Goal & Sample Input: Sort [4, 10, 3, 5, 1]",
      "tag": "SETUP",
      "body": [
        "Heap Sort is an in-place comparison-based sorting algorithm with guaranteed O(n log n) time in all cases (worst, average, and best).",
        "Input unsorted array: [4, 10, 3, 5, 1] (size n = 5). Phase 1 transforms this array into a Max-Heap."
      ],
      "pseudoLines": [
        1,
        3
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "4",
              "left": 1,
              "right": 2
            },
            {
              "val": "10",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": null,
              "right": null
            },
            {
              "val": "5",
              "left": null,
              "right": null
            },
            {
              "val": "1",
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
          "label": "Array",
          "value": "[4, 10, 3, 5, 1]"
        },
        {
          "label": "Phase",
          "value": "Build Max-Heap"
        },
        {
          "label": "Target",
          "value": "Sorted Ascending"
        }
      ]
    },
    {
      "id": "hs-build-heap",
      "title": "Phase 1: Build Max-Heap in O(n) Time",
      "tag": "SWAP",
      "body": [
        "Sift down from the last internal node floor(5/2)-1 = 1 down to 0.",
        "At index 1: children are 5 and 1; 10 >= 5 and 10 >= 1, already valid.",
        "At index 0: 4 is compared with children 10 and 3. Max is 10. Swap 4 and 10.",
        "Max-Heap is built: [10, 5, 3, 4, 1]."
      ],
      "pseudoLines": [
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
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": null,
              "right": null
            },
            {
              "val": "4",
              "left": null,
              "right": null
            },
            {
              "val": "1",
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
          "label": "Max Element at Root",
          "value": "10",
          "highlight": true
        },
        {
          "label": "Heap Array",
          "value": "[10, 5, 3, 4, 1]"
        },
        {
          "label": "Build Heap Cost",
          "value": "O(n) time"
        }
      ]
    },
    {
      "id": "hs-swap-10",
      "title": "Iteration 1: Swap Max (10) to Last Index",
      "tag": "SWAP",
      "body": [
        "Swap root 10 with last element 1 at index 4. Element 10 is now permanently in its sorted position.",
        "Active heap size shrinks to 4. Array: [1, 5, 3, 4 | 10]. Sift down 1 from root."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "1",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": null
            },
            {
              "val": "3",
              "left": null,
              "right": null
            },
            {
              "val": "4",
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
          "label": "Sorted Element",
          "value": "10 (at idx 4)",
          "highlight": true
        },
        {
          "label": "Active Heap Size",
          "value": "4"
        },
        {
          "label": "Sift Needed",
          "value": "1 at root"
        }
      ]
    },
    {
      "id": "hs-sift-down-1",
      "title": "Sift Down 1: Restore Heap with 5 at Root",
      "tag": "SWAP",
      "body": [
        "Root 1 compared with children 5 and 3. Largest is 5. Swap 1 and 5.",
        "Next, 1 compared with child 4 at index 3. Swap 1 and 4.",
        "Active heap restored: [5, 4, 3, 1]."
      ],
      "pseudoLines": [
        7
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
              "val": "4",
              "left": 3,
              "right": null
            },
            {
              "val": "3",
              "left": null,
              "right": null
            },
            {
              "val": "1",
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
          "label": "New Root",
          "value": "5",
          "highlight": true
        },
        {
          "label": "Active Heap",
          "value": "[5, 4, 3, 1]"
        },
        {
          "label": "Sorted Partition",
          "value": "[10]"
        }
      ]
    },
    {
      "id": "hs-swap-5",
      "title": "Iteration 2: Swap Max (5) to Index 3 & Sift",
      "tag": "SWAP",
      "body": [
        "Swap root 5 with end element 1 at index 3. Value 5 is locked in place.",
        "Active heap size shrinks to 3. Sift down 1: swap with 4.",
        "Active heap: [4, 1, 3]. Sorted partition: [5, 10]."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "4",
              "left": 1,
              "right": 2
            },
            {
              "val": "1",
              "left": null,
              "right": null
            },
            {
              "val": "3",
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
          "label": "Sorted Partition",
          "value": "[5, 10]",
          "highlight": true
        },
        {
          "label": "Active Heap Size",
          "value": "3"
        },
        {
          "label": "Root",
          "value": "4"
        }
      ]
    },
    {
      "id": "hs-swap-4-3",
      "title": "Iterations 3 & 4: Place 4, 3 and Finalize",
      "tag": "SWAP",
      "body": [
        "Swap root 4 with 3 at index 2. Sorted partition: [4, 5, 10]. Active heap: [3, 1].",
        "Swap root 3 with 1 at index 1. Sorted partition: [3, 4, 5, 10].",
        "Only 1 element remains at index 0 (val: 1), which is trivially in place."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "1",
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
          "label": "Entire Array Sorted",
          "value": "[1, 3, 4, 5, 10]",
          "highlight": true
        },
        {
          "label": "Remaining Heap",
          "value": "1 node"
        },
        {
          "label": "Final Swaps",
          "value": "Completed"
        }
      ]
    },
    {
      "id": "hs-summary",
      "title": "Complexity, Stability & Pitfalls",
      "tag": "DONE",
      "body": [
        "Heap Sort achieves O(n log n) time complexity in all cases and operates strictly in O(1) auxiliary space.",
        "Common Pitfall: Heap Sort is NOT stable (equal elements can have their relative order swapped during sift operations)."
      ],
      "pseudoLines": [
        1,
        3,
        5
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "1",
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
          "label": "Worst-Case Time",
          "value": "O(n log n)"
        },
        {
          "label": "Best-Case Time",
          "value": "O(n log n)"
        },
        {
          "label": "Auxiliary Space",
          "value": "O(1) in-place",
          "highlight": true
        },
        {
          "label": "Stability",
          "value": "Unstable"
        }
      ]
    }
  ]
};

export default lesson;
