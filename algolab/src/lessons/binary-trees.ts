import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "binary-trees",
  "chapterId": 6,
  "lessonIdx": 1,
  "totalInChapter": 8,
  "title": "Binary Trees",
  "insightLabel": "Tree Structure & Hierarchy",
  "pseudocode": [
    "class TreeNode:",
    "    val, left = null, right = null",
    "",
    "// Height calculation:",
    "function height(node):",
    "    if node == null: return -1",
    "    return 1 + max(height(node.left), height(node.right))"
  ],
  "steps": [
    {
      "id": "bt-setup",
      "title": "Goal & Sample Input: Hierarchical Tree",
      "tag": "SETUP",
      "body": [
        "A Binary Tree is a hierarchical data structure where each node has at most two children, referred to as the left child and right child.",
        "We construct a binary tree starting from Root Node 1."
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
          "label": "Root Node",
          "value": "Node 1"
        },
        {
          "label": "Node Count",
          "value": "1"
        },
        {
          "label": "Tree Height",
          "value": "0"
        }
      ]
    },
    {
      "id": "bt-add-children",
      "title": "Add Children 2 and 3: Left & Right",
      "tag": "PUSH",
      "body": [
        "Node 1 gains a left child (Node 2) and a right child (Node 3). Node 1 is now a parent node.",
        "Nodes 2 and 3 are sibling nodes on level 1."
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
              "val": "1",
              "left": 1,
              "right": 2
            },
            {
              "val": "2",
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
            1,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Left Child",
          "value": "Node 2"
        },
        {
          "label": "Right Child",
          "value": "Node 3"
        },
        {
          "label": "Tree Height",
          "value": "1"
        }
      ]
    },
    {
      "id": "bt-add-leaf-4",
      "title": "Add Leaf Node 4 to Node 2",
      "tag": "PUSH",
      "body": [
        "Add Node 4 as the left child of Node 2. A node with no children is called a leaf node.",
        "Node 4 is currently a leaf at depth 2."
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
              "val": "1",
              "left": 1,
              "right": 2
            },
            {
              "val": "2",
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
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Leaf",
          "value": "Node 4",
          "highlight": true
        },
        {
          "label": "Node 4 Depth",
          "value": "2"
        }
      ]
    },
    {
      "id": "bt-add-nodes-5-6",
      "title": "Add Nodes 5 and 6: Full Tree Growth",
      "tag": "PUSH",
      "body": [
        "Node 5 is added as right child of Node 2, and Node 6 as left child of Node 3.",
        "The tree now has 6 nodes fanning out level by level."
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
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Total Nodes",
          "value": "6"
        },
        {
          "label": "Leaves",
          "value": "Nodes 4, 5, 6"
        }
      ]
    },
    {
      "id": "bt-subtrees",
      "title": "Subtrees and Levels",
      "tag": "VISIT",
      "body": [
        "Every node defines a subtree. The left subtree of Root 1 contains {2, 4, 5}. The right subtree contains {3, 6}.",
        "Levels: Level 0 = {1}, Level 1 = {2, 3}, Level 2 = {4, 5, 6}."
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
            1,
            3,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Left Subtree Size",
          "value": "3 nodes"
        },
        {
          "label": "Right Subtree Size",
          "value": "2 nodes"
        }
      ]
    },
    {
      "id": "bt-height",
      "title": "Height Computation: h = 2",
      "tag": "COMPARE",
      "body": [
        "Tree height is the number of edges on the longest root-to-leaf path.",
        "h(1) = 1 + max(h(2), h(3)) = 1 + max(1, 1) = 2. Longest path: 1 -> 2 -> 4."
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
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Longest Path",
          "value": "1 -> 2 -> 4"
        },
        {
          "label": "Tree Height",
          "value": "2",
          "highlight": true
        }
      ]
    },
    {
      "id": "bt-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "A balanced binary tree with n nodes has height O(log n), allowing operations from root to leaf to run in O(log n) time.",
        "Common Pitfall: Unbalanced insertions degenerating a tree into a linked list with height O(n), destroying logarithmic performance."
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
          "label": "Balanced Height",
          "value": "O(log n)",
          "highlight": true
        },
        {
          "label": "Skewed Height",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(n)"
        }
      ]
    }
  ]
};

export default lesson;
