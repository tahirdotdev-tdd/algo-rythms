import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "segment-tree",
  "chapterId": 6,
  "lessonIdx": 6,
  "totalInChapter": 8,
  "title": "Segment Tree",
  "insightLabel": "Segment Range Intervals",
  "pseudocode": [
    "// Build segment tree over arr[0..n-1]",
    "function build(node, l, r):",
    "    if l == r: tree[node] = arr[l]; return",
    "    mid = (l + r) / 2",
    "    build(2*node, l, mid)",
    "    build(2*node+1, mid+1, r)",
    "    tree[node] = tree[2*node] + tree[2*node+1]"
  ],
  "steps": [
    {
      "id": "st-setup",
      "title": "Goal & Sample Input: Dynamic Range Queries",
      "tag": "SETUP",
      "body": [
        "A Segment Tree answers range queries (e.g. range sum) and processes point updates both in O(log n) time.",
        "Prefix sums answer range queries in O(1) but cost O(n) to update. Segment trees balance both operations at O(log n). Sample array: [2, 5, 1, 4]."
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
              "val": "[0..3]",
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
          "value": "[2, 5, 1, 4]"
        },
        {
          "label": "Root Interval",
          "value": "[0..3]"
        }
      ]
    },
    {
      "id": "st-build-leaves",
      "title": "Leaf Nodes: Base Array Elements",
      "tag": "PUSH",
      "body": [
        "Leaf nodes correspond to single-element intervals [i..i]:",
        "arr[0]=2, arr[1]=5, arr[2]=1, arr[3]=4."
      ],
      "pseudoLines": [
        3
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "?",
              "left": 1,
              "right": 2
            },
            {
              "val": "?",
              "left": 3,
              "right": 4
            },
            {
              "val": "?",
              "left": 5,
              "right": 6
            },
            {
              "val": "2",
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
            },
            {
              "val": "4",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            3,
            4,
            5,
            6
          ]
        }
      },
      "insightValues": [
        {
          "label": "Leaves",
          "value": "2, 5, 1, 4"
        },
        {
          "label": "Base Intervals",
          "value": "[0], [1], [2], [3]"
        }
      ]
    },
    {
      "id": "st-build-internals",
      "title": "Internal Nodes: Sum of Left & Right",
      "tag": "PUSH",
      "body": [
        "Compute interval [0..1]: 2 + 5 = 7.",
        "Compute interval [2..3]: 1 + 4 = 5."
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
              "val": "?",
              "left": 1,
              "right": 2
            },
            {
              "val": "7",
              "left": 3,
              "right": 4
            },
            {
              "val": "5",
              "left": 5,
              "right": 6
            },
            {
              "val": "2",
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
            },
            {
              "val": "4",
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
          "label": "Sum[0..1]",
          "value": "7"
        },
        {
          "label": "Sum[2..3]",
          "value": "5"
        }
      ]
    },
    {
      "id": "st-build-root",
      "title": "Root Value: 7 + 5 = 12 (Total Array Sum)",
      "tag": "PUSH",
      "body": [
        "Root interval [0..3] combines both halves: 7 + 5 = 12.",
        "The segment tree is fully built with 7 nodes across 3 levels."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "12",
              "left": 1,
              "right": 2
            },
            {
              "val": "7",
              "left": 3,
              "right": 4
            },
            {
              "val": "5",
              "left": 5,
              "right": 6
            },
            {
              "val": "2",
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
          "label": "Root Sum [0..3]",
          "value": "12",
          "highlight": true
        }
      ]
    },
    {
      "id": "st-query-range",
      "title": "Query rangeSum(1, 3): 5 + 1 + 4 = 10",
      "tag": "COMPARE",
      "body": [
        "Query range [1..3]. Decomposes into node [1] (val 5) and interval node [2..3] (val 5).",
        "Total sum = 5 + 5 = 10. Found in O(log n) time by inspecting only 2 nodes instead of 3."
      ],
      "pseudoLines": [
        4,
        7
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "12",
              "left": 1,
              "right": 2
            },
            {
              "val": "7",
              "left": 3,
              "right": 4
            },
            {
              "val": "5",
              "left": 5,
              "right": 6
            },
            {
              "val": "2",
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
            },
            {
              "val": "4",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            4,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Queried Range",
          "value": "[1..3]"
        },
        {
          "label": "Computed Sum",
          "value": "5 + 5 = 10",
          "highlight": true
        }
      ]
    },
    {
      "id": "st-point-update",
      "title": "Point Update: arr[2] changed from 1 to 6",
      "tag": "SWAP",
      "body": [
        "Update arr[2] = 6. We update leaf node [2] from 1 to 6.",
        "Only ancestors along the path to the root need updating: node [2..3] and root [0..3]."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "17",
              "left": 1,
              "right": 2
            },
            {
              "val": "7",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": 5,
              "right": 6
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "5",
              "left": null,
              "right": null
            },
            {
              "val": "6",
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
            5,
            2,
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Updated Leaf",
          "value": "6"
        },
        {
          "label": "Updated Parent",
          "value": "6 + 4 = 10"
        },
        {
          "label": "Updated Root",
          "value": "7 + 10 = 17",
          "highlight": true
        }
      ]
    },
    {
      "id": "st-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Segment trees execute both range queries and point updates in O(log n) time with O(n) space.",
        "Common Pitfall: Memory allocation. Storing a segment tree in an array requires up to 4n size to avoid index out-of-bounds errors on complete binary representation."
      ],
      "pseudoLines": [
        1,
        2,
        7
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "17",
              "left": 1,
              "right": 2
            },
            {
              "val": "7",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": 5,
              "right": 6
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "5",
              "left": null,
              "right": null
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "4",
              "left": null,
              "right": null
            }
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "Range Query Time",
          "value": "O(log n)",
          "highlight": true
        },
        {
          "label": "Point Update Time",
          "value": "O(log n)",
          "highlight": true
        },
        {
          "label": "Tree Array Size",
          "value": "4n"
        }
      ]
    }
  ]
};

export default lesson;
