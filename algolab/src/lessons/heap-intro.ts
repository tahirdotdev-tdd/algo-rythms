import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "heap-intro",
  "chapterId": 7,
  "lessonIdx": 1,
  "totalInChapter": 6,
  "title": "Heap Introduction",
  "insightLabel": "Heap & Array Duality",
  "pseudocode": [
    "// Heap array indices mapping:",
    "function parent(i):  return floor((i - 1) / 2)",
    "function left(i):    return 2 * i + 1",
    "function right(i):   return 2 * i + 2",
    "",
    "// Complete Binary Tree Property:",
    "// All levels are fully filled except possibly the last,",
    "// which is filled strictly from left to right."
  ],
  "steps": [
    {
      "id": "hi-goal",
      "title": "Goal & Sample Input: Binary Heap Concept",
      "tag": "SETUP",
      "body": [
        "A Binary Heap is a complete binary tree stored compactly inside a standard contiguous array without using pointers.",
        "Consider the sample array [50, 30, 40, 10, 20]. The root element is stored at index 0 (val: 50)."
      ],
      "pseudoLines": [
        1,
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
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
          "label": "Root Index 0",
          "value": "50"
        },
        {
          "label": "Tree Level",
          "value": "Level 0"
        },
        {
          "label": "Storage Mode",
          "value": "Array backing",
          "highlight": true
        }
      ]
    },
    {
      "id": "hi-children-left-right",
      "title": "Level 1: Left (30) & Right (40) Children",
      "tag": "PUSH",
      "body": [
        "For parent index 0: left child is at index 2*0 + 1 = 1 (val: 30), and right child is at 2*0 + 2 = 2 (val: 40).",
        "Both children are populated on Level 1, fulfilling the complete tree layout."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "50",
              "left": 1,
              "right": 2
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
            1,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Left Child (idx 1)",
          "value": "30"
        },
        {
          "label": "Right Child (idx 2)",
          "value": "40"
        },
        {
          "label": "Parent Index",
          "value": "0"
        }
      ]
    },
    {
      "id": "hi-children-level-2",
      "title": "Level 2: Adding Leaves 10 and 20",
      "tag": "PUSH",
      "body": [
        "The next elements in array order are index 3 (10) and index 4 (20). Their parent is floor((3-1)/2) = 1 (val: 30).",
        "Elements are inserted left-to-right without leaving gaps on the bottom level."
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
              "val": "50",
              "left": 1,
              "right": 2
            },
            {
              "val": "30",
              "left": 3,
              "right": 4
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "20",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            3,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Left Leaf (idx 3)",
          "value": "10"
        },
        {
          "label": "Right Leaf (idx 4)",
          "value": "20"
        },
        {
          "label": "Parent of Leaves",
          "value": "Node 30 (idx 1)"
        }
      ]
    },
    {
      "id": "hi-calc-parent",
      "title": "Formula Verification: Child to Parent",
      "tag": "COMPARE",
      "body": [
        "We can instantly jump from any child to its parent in O(1) time without back-pointers.",
        "For index 4 (val 20): parent = floor((4 - 1) / 2) = floor(1.5) = 1 (val 30). For index 3 (val 10): floor((3 - 1) / 2) = 1."
      ],
      "pseudoLines": [
        2
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "50",
              "left": 1,
              "right": 2
            },
            {
              "val": "30",
              "left": 3,
              "right": 4
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "20",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            1,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Child Index",
          "value": "4"
        },
        {
          "label": "Computed Parent",
          "value": "Index 1"
        },
        {
          "label": "Arithmetic Cost",
          "value": "O(1) time",
          "highlight": true
        }
      ]
    },
    {
      "id": "hi-calc-right-child",
      "title": "Inspecting Subtree for Node 40 (Index 2)",
      "tag": "MOVE",
      "body": [
        "For index 2 (val 40): left child would be 2*2 + 1 = 5, right child 2*2 + 2 = 6.",
        "Since total array size is 5 (indices 0..4), indices 5 and 6 exceed size, so Node 40 is a leaf node."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "50",
              "left": 1,
              "right": 2
            },
            {
              "val": "30",
              "left": 3,
              "right": 4
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "20",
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
          "label": "Node 40 Index",
          "value": "2"
        },
        {
          "label": "2*i + 1",
          "value": "5 (Out of bounds)"
        },
        {
          "label": "Status",
          "value": "Leaf Node"
        }
      ]
    },
    {
      "id": "hi-completeness",
      "title": "Complete Tree Height & Bound",
      "tag": "VISIT",
      "body": [
        "Because a heap is strictly complete, its height is guaranteed to be floor(log2(n)).",
        "With n = 5, height = floor(log2(5)) = 2. This strict balance ensures all operations execute within O(log n) worst-case time."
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
              "val": "50",
              "left": 1,
              "right": 2
            },
            {
              "val": "30",
              "left": 3,
              "right": 4
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "20",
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
          "label": "Total Nodes n",
          "value": "5"
        },
        {
          "label": "Height floor(log2 n)",
          "value": "2"
        },
        {
          "label": "Height Guarantee",
          "value": "O(log n)",
          "highlight": true
        }
      ]
    },
    {
      "id": "hi-summary",
      "title": "Summary, Complexity & Best Practices",
      "tag": "DONE",
      "body": [
        "The binary heap provides cache-friendly contiguous array storage with zero pointer overhead (0 extra bytes for links).",
        "Common Pitfall: Leaving gaps in the array or attempting to implement an incomplete tree with formula indexing, which breaks parent/child relationships."
      ],
      "pseudoLines": [
        1,
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "50",
              "left": 1,
              "right": 2
            },
            {
              "val": "30",
              "left": 3,
              "right": 4
            },
            {
              "val": "40",
              "left": null,
              "right": null
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "20",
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
          "label": "Indexing Time",
          "value": "O(1)"
        },
        {
          "label": "Space Overhead",
          "value": "0 bytes (in-place)"
        },
        {
          "label": "Max Height",
          "value": "O(log n)",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
