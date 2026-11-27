import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "tree-traversals",
  "chapterId": 6,
  "lessonIdx": 3,
  "totalInChapter": 8,
  "title": "Tree Traversals",
  "insightLabel": "Visited Sequences",
  "pseudocode": [
    "// Pre-order: Root, Left, Right",
    "function preOrder(node):",
    "    if node: visit(node); preOrder(node.left); preOrder(node.right)",
    "",
    "// In-order: Left, Root, Right",
    "function inOrder(node):",
    "    if node: inOrder(node.left); visit(node); inOrder(node.right)",
    "",
    "// Post-order: Left, Right, Root",
    "function postOrder(node):",
    "    if node: postOrder(node.left); postOrder(node.right); visit(node)"
  ],
  "steps": [
    {
      "id": "tt-setup",
      "title": "Goal & Sample Input: 4 Traversal Strategies",
      "tag": "SETUP",
      "body": [
        "Tree traversal systematically visits every node in a tree exactly once. Depth-First Search (DFS) yields 3 orderings: Pre-order, In-order, and Post-order.",
        "We examine a 6-node tree: Root 1, left 2 (children 4, 5), right 3 (child 6)."
      ],
      "pseudoLines": [
        1,
        2,
        3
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
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Tree Nodes",
          "value": "6"
        },
        {
          "label": "Strategy",
          "value": "DFS & BFS"
        }
      ]
    },
    {
      "id": "tt-preorder",
      "title": "Pre-Order Traversal (Root, Left, Right)",
      "tag": "VISIT",
      "body": [
        "Pre-order visits the current node before traversing children.",
        "Sequence: 1 -> 2 -> 4 -> 5 -> 3 -> 6. Pre-order is ideal for serializing and cloning tree structures."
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
              "val": "1",
              "left": 1,
              "right": 2
            },
            {
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
            }
          ],
          "highlighted": [
            0,
            1,
            3,
            4,
            2,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Pre-Order Output",
          "value": "1, 2, 4, 5, 3, 6",
          "highlight": true
        },
        {
          "label": "Discipline",
          "value": "Root -> Left -> Right"
        }
      ]
    },
    {
      "id": "tt-inorder",
      "title": "In-Order Traversal (Left, Root, Right)",
      "tag": "VISIT",
      "body": [
        "In-order traverses the left subtree, visits the node, then traverses the right subtree.",
        "Sequence: 4 -> 2 -> 5 -> 1 -> 6 -> 3. When run on a BST, in-order produces keys in strictly ascending sorted order!"
      ],
      "pseudoLines": [
        6,
        7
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
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
            }
          ],
          "highlighted": [
            3,
            1,
            4,
            0,
            5,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "In-Order Output",
          "value": "4, 2, 5, 1, 6, 3",
          "highlight": true
        },
        {
          "label": "BST Invariant",
          "value": "Sorted ascending"
        }
      ]
    },
    {
      "id": "tt-postorder",
      "title": "Post-Order Traversal (Left, Right, Root)",
      "tag": "VISIT",
      "body": [
        "Post-order visits children before visiting the parent node.",
        "Sequence: 4 -> 5 -> 2 -> 6 -> 3 -> 1. Ideal for bottom-up computation (e.g. tree height, directory size calculation, memory deallocation)."
      ],
      "pseudoLines": [
        10,
        11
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
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
            }
          ],
          "highlighted": [
            3,
            4,
            1,
            5,
            2,
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Post-Order Output",
          "value": "4, 5, 2, 6, 3, 1",
          "highlight": true
        },
        {
          "label": "Use Case",
          "value": "Bottom-up cleanup / math"
        }
      ]
    },
    {
      "id": "tt-bfs-level0-1",
      "title": "Level-Order (BFS): Levels 0 and 1",
      "tag": "MOVE",
      "body": [
        "Level-order traverses horizontally level by level using a FIFO queue.",
        "Level 0: [1]. Dequeue 1, enqueue children 2 and 3. Level 1: [2, 3]."
      ],
      "pseudoLines": [
        2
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
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
            }
          ],
          "highlighted": [
            0,
            1,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Level 0",
          "value": "[1]"
        },
        {
          "label": "Level 1",
          "value": "[2, 3]"
        }
      ]
    },
    {
      "id": "tt-bfs-level2",
      "title": "Level-Order (BFS): Level 2",
      "tag": "MOVE",
      "body": [
        "Dequeue 2: enqueue children 4 and 5. Dequeue 3: enqueue child 6.",
        "Level 2: [4, 5, 6]. Full Level-Order sequence: 1, 2, 3, 4, 5, 6."
      ],
      "pseudoLines": [
        2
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
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
            }
          ],
          "highlighted": [
            3,
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Level-Order Output",
          "value": "1, 2, 3, 4, 5, 6",
          "highlight": true
        }
      ]
    },
    {
      "id": "tt-comparison",
      "title": "Summary of Traversal Sequences",
      "tag": "FOUND",
      "body": [
        "Pre-Order:  1, 2, 4, 5, 3, 6\nIn-Order:   4, 2, 5, 1, 6, 3\nPost-Order: 4, 5, 2, 6, 3, 1\nLevel-Order: 1, 2, 3, 4, 5, 6"
      ],
      "pseudoLines": [
        2,
        6,
        10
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
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
          "label": "Pre-order",
          "value": "Root first"
        },
        {
          "label": "In-order",
          "value": "Root middle"
        },
        {
          "label": "Post-order",
          "value": "Root last"
        }
      ]
    },
    {
      "id": "tt-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "All traversals visit each node exactly once in O(n) time and require O(h) auxiliary memory (for the recursion call stack in DFS, or queue width in BFS).",
        "Common Pitfall: Calling recursion on unbalanced trees with depth > 10,000, causing a call stack overflow. Use an explicit iterative stack for ultra-deep trees."
      ],
      "pseudoLines": [
        2,
        6,
        10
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
              "val": "2",
              "left": 3,
              "right": 4
            },
            {
              "val": "3",
              "left": 5,
              "right": null
            },
            {
              "val": "4",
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
            }
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n) linear",
          "highlight": true
        },
        {
          "label": "DFS Space",
          "value": "O(h) call stack"
        },
        {
          "label": "BFS Space",
          "value": "O(w) queue width"
        }
      ]
    }
  ]
};

export default lesson;
