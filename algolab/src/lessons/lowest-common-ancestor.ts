import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "lowest-common-ancestor",
  "chapterId": 6,
  "lessonIdx": 7,
  "totalInChapter": 8,
  "title": "Lowest Common Ancestor",
  "insightLabel": "LCA Subtree Split",
  "pseudocode": [
    "function lowestCommonAncestor(root, p, q):",
    "    if root == null or root == p or root == q:",
    "        return root",
    "    left = lowestCommonAncestor(root.left, p, q)",
    "    right = lowestCommonAncestor(root.right, p, q)",
    "    if left != null and right != null:",
    "        return root // split point = LCA!",
    "    return left != null ? left : right"
  ],
  "steps": [
    {
      "id": "lca-setup",
      "title": "Goal & Sample Input: Deepest Shared Ancestor",
      "tag": "SETUP",
      "body": [
        "The Lowest Common Ancestor (LCA) of two nodes p and q is the deepest node in the tree that has both p and q as descendants.",
        "We find LCA(6, 2) and LCA(6, 1) in a binary tree rooted at Node 3."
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
              "val": "3",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "1",
              "left": 5,
              "right": 6
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "0",
              "left": null,
              "right": null
            },
            {
              "val": "8",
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
          "label": "Root",
          "value": "Node 3"
        },
        {
          "label": "Query 1",
          "value": "LCA(6, 2)"
        },
        {
          "label": "Query 2",
          "value": "LCA(6, 1)"
        }
      ]
    },
    {
      "id": "lca-target-highlight",
      "title": "Target Nodes p=6 and q=2",
      "tag": "VISIT",
      "body": [
        "Highlight p = Node 6 and q = Node 2. Both nodes reside within the left subtree of root 3, underneath Node 5."
      ],
      "pseudoLines": [
        4
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "3",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "1",
              "left": 5,
              "right": 6
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "0",
              "left": null,
              "right": null
            },
            {
              "val": "8",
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
          "label": "Target p",
          "value": "Node 6"
        },
        {
          "label": "Target q",
          "value": "Node 2"
        }
      ]
    },
    {
      "id": "lca-search-left-right",
      "title": "Recursion at Node 5: Left returns 6, Right returns 2",
      "tag": "COMPARE",
      "body": [
        "At Node 5: left recursive call finds Node 6. Right recursive call finds Node 2.",
        "Both left != null and right != null evaluate true at Node 5!"
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "3",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "1",
              "left": 5,
              "right": 6
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "0",
              "left": null,
              "right": null
            },
            {
              "val": "8",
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
          "label": "left search",
          "value": "Node 6"
        },
        {
          "label": "right search",
          "value": "Node 2"
        },
        {
          "label": "Split Condition",
          "value": "Met at Node 5",
          "highlight": true
        }
      ]
    },
    {
      "id": "lca-found-5",
      "title": "LCA(6, 2) = Node 5",
      "tag": "FOUND",
      "body": [
        "Since both subtrees returned non-null, Node 5 is the split point and the Lowest Common Ancestor of 6 and 2!"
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
              "val": "3",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "1",
              "left": 5,
              "right": 6
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "0",
              "left": null,
              "right": null
            },
            {
              "val": "8",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "LCA(6, 2)",
          "value": "Node 5",
          "highlight": true
        }
      ]
    },
    {
      "id": "lca-query-6-1",
      "title": "Query 2: LCA(6, 1) Across Subtrees",
      "tag": "COMPARE",
      "body": [
        "Now consider p = 6 and q = 1. Node 6 is in the left subtree of root 3. Node 1 is the right child of root 3.",
        "At root 3: left recursive call returns 6. Right recursive call returns 1."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "3",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "1",
              "left": 5,
              "right": 6
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "0",
              "left": null,
              "right": null
            },
            {
              "val": "8",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            3,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Left return",
          "value": "Node 6"
        },
        {
          "label": "Right return",
          "value": "Node 1"
        }
      ]
    },
    {
      "id": "lca-found-3",
      "title": "LCA(6, 1) = Root Node 3",
      "tag": "FOUND",
      "body": [
        "Because left != null and right != null at Root 3, Root 3 is the Lowest Common Ancestor of 6 and 1."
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
              "val": "3",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "1",
              "left": 5,
              "right": 6
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "0",
              "left": null,
              "right": null
            },
            {
              "val": "8",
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
          "label": "LCA(6, 1)",
          "value": "Node 3",
          "highlight": true
        }
      ]
    },
    {
      "id": "lca-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "LCA runs in a single O(n) post-order pass with O(h) recursion stack space.",
        "Common Pitfall: Assuming both p and q exist in the tree. The standard algorithm returns a single found node even if the second node does not exist; verify presence if not guaranteed."
      ],
      "pseudoLines": [
        1,
        2,
        6,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "3",
              "left": 1,
              "right": 2
            },
            {
              "val": "5",
              "left": 3,
              "right": 4
            },
            {
              "val": "1",
              "left": 5,
              "right": 6
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "2",
              "left": null,
              "right": null
            },
            {
              "val": "0",
              "left": null,
              "right": null
            },
            {
              "val": "8",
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
          "value": "O(n) single pass",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(h) call stack"
        },
        {
          "label": "BST Shortcut",
          "value": "O(h) without DFS"
        }
      ]
    }
  ]
};

export default lesson;
