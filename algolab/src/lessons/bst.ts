import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bst",
  "chapterId": 6,
  "lessonIdx": 2,
  "totalInChapter": 8,
  "title": "Binary Search Trees",
  "insightLabel": "BST Invariant & Search Paths",
  "pseudocode": [
    "function search(root, target):",
    "    if root == null or root.val == target:",
    "        return root",
    "    if target < root.val:",
    "        return search(root.left, target)",
    "    else:",
    "        return search(root.right, target)"
  ],
  "steps": [
    {
      "id": "bst-setup",
      "title": "Goal & Sample Input: The BST Invariant",
      "tag": "SETUP",
      "body": [
        "A Binary Search Tree (BST) enforces the ordering invariant: for every node X, all keys in left(X) are < X.val, and all keys in right(X) are > X.val.",
        "We construct a BST with keys: 8, 3, 10, 1, 6, 14, and then search for target 6."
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
          "label": "Root Key",
          "value": "8"
        },
        {
          "label": "Target Search",
          "value": "6"
        },
        {
          "label": "Invariant",
          "value": "left < root < right"
        }
      ]
    },
    {
      "id": "bst-insert-3-10",
      "title": "Insert 3 and 10: First Level Branches",
      "tag": "PUSH",
      "body": [
        "3 < 8: inserted as left child of 8.",
        "10 > 8: inserted as right child of 8."
      ],
      "pseudoLines": [
        4,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "8",
              "left": 1,
              "right": 2
            },
            {
              "val": "3",
              "left": null,
              "right": null
            },
            {
              "val": "10",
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
          "label": "3 < 8",
          "value": "Left child"
        },
        {
          "label": "10 > 8",
          "value": "Right child"
        }
      ]
    },
    {
      "id": "bst-insert-1-6",
      "title": "Insert 1 and 6 under Node 3",
      "tag": "PUSH",
      "body": [
        "1 < 8, 1 < 3: inserted as left child of 3.",
        "6 < 8, 6 > 3: inserted as right child of 3."
      ],
      "pseudoLines": [
        4,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "8",
              "left": 1,
              "right": 2
            },
            {
              "val": "3",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "1",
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
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "1 < 3",
          "value": "Left of 3"
        },
        {
          "label": "6 > 3",
          "value": "Right of 3",
          "highlight": true
        }
      ]
    },
    {
      "id": "bst-insert-14",
      "title": "Insert 14: BST Construction Complete",
      "tag": "PUSH",
      "body": [
        "14 > 8, 14 > 10: inserted as right child of 10.",
        "The BST is complete with 6 nodes. In-order traversal visits: 1, 3, 6, 8, 10, 14 (strictly sorted!)."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "8",
              "left": 1,
              "right": 2
            },
            {
              "val": "3",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": null,
              "right": 5
            },
            {
              "val": "1",
              "left": null,
              "right": null
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "14",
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
          "label": "In-order Traversal",
          "value": "[1, 3, 6, 8, 10, 14]",
          "highlight": true
        }
      ]
    },
    {
      "id": "bst-search-root",
      "title": "Search for 6: Compare with Root 8",
      "tag": "COMPARE",
      "body": [
        "Call search(root, 6). Compare target 6 with root 8.",
        "6 < 8. The invariant guarantees 6 cannot be in the right subtree. Prune right subtree and go left!"
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "8",
              "left": 1,
              "right": 2
            },
            {
              "val": "3",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": null,
              "right": 5
            },
            {
              "val": "1",
              "left": null,
              "right": null
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "14",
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
          "label": "Compare",
          "value": "6 < 8"
        },
        {
          "label": "Action",
          "value": "Go Left to Node 3"
        },
        {
          "label": "Pruned",
          "value": "Right subtree {10, 14}"
        }
      ]
    },
    {
      "id": "bst-search-node3",
      "title": "Compare with Node 3: 6 > 3 -> Go Right",
      "tag": "COMPARE",
      "body": [
        "Inspect Node 3. Compare target 6 with 3.",
        "6 > 3. Prune left child (1) and go right to Node 6!"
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
              "val": "8",
              "left": 1,
              "right": 2
            },
            {
              "val": "3",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": null,
              "right": 5
            },
            {
              "val": "1",
              "left": null,
              "right": null
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "14",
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
          "label": "Compare",
          "value": "6 > 3"
        },
        {
          "label": "Action",
          "value": "Go Right to Node 6"
        }
      ]
    },
    {
      "id": "bst-found-6",
      "title": "Target Matched: Node 6 Found!",
      "tag": "FOUND",
      "body": [
        "Inspect Node 6. target == node.val (6 == 6)!",
        "Target found in 2 comparisons instead of scanning 6 nodes."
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
              "val": "8",
              "left": 1,
              "right": 2
            },
            {
              "val": "3",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": null,
              "right": 5
            },
            {
              "val": "1",
              "left": null,
              "right": null
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "14",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Result",
          "value": "Node 6 Found",
          "highlight": true
        },
        {
          "label": "Comparisons",
          "value": "2"
        }
      ]
    },
    {
      "id": "bst-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "A balanced BST achieves average O(log n) search, insertion, and deletion.",
        "Common Pitfall: Inserting already sorted data without rebalancing (e.g., 1, 2, 3, 4, 5) creates a degenerate linear chain with O(n) search time. Self-balancing trees (AVL, Red-Black) prevent this."
      ],
      "pseudoLines": [
        1,
        2,
        4,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "8",
              "left": 1,
              "right": 2
            },
            {
              "val": "3",
              "left": 3,
              "right": 4
            },
            {
              "val": "10",
              "left": null,
              "right": 5
            },
            {
              "val": "1",
              "left": null,
              "right": null
            },
            {
              "val": "6",
              "left": null,
              "right": null
            },
            {
              "val": "14",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0,
            1,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Average Search",
          "value": "O(log n)",
          "highlight": true
        },
        {
          "label": "Worst-case Search",
          "value": "O(n) if unbalanced"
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
