import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "avl-trees",
  "chapterId": 6,
  "lessonIdx": 4,
  "totalInChapter": 8,
  "title": "AVL Trees",
  "insightLabel": "Balance Factors & Rotations",
  "pseudocode": [
    "// Balance Factor: BF(node) = height(left) - height(right)",
    "// Right Rotation (fixes Left-Left imbalance):",
    "function rightRotate(y):",
    "    x = y.left",
    "    T2 = x.right",
    "    x.right = y",
    "    y.left = T2",
    "    updateHeight(y); updateHeight(x)",
    "    return x // new root"
  ],
  "steps": [
    {
      "id": "avl-setup",
      "title": "Goal & Invariant: Strict Balance Factor",
      "tag": "SETUP",
      "body": [
        "An AVL tree is a self-balancing BST where the heights of the two child subtrees of any node differ by at most one: Balance Factor = height(left) - height(right) in {-1, 0, 1}.",
        "We insert keys 30, 20, 10 in descending order. Without balancing, this would create an unbalanced chain."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "30",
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
          "label": "Node 30 BF",
          "value": "0 (balanced)"
        },
        {
          "label": "Allowed BF",
          "value": "{-1, 0, +1}"
        }
      ]
    },
    {
      "id": "avl-insert-20",
      "title": "Insert 20: BF(30) = +1",
      "tag": "PUSH",
      "body": [
        "Insert 20: 20 < 30, inserted as left child of 30.",
        "BF(30) = h(20) - (-1) = 0 - (-1) = +1. Still balanced."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "30",
              "left": 1,
              "right": null
            },
            {
              "val": "20",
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
          "label": "BF(30)",
          "value": "+1"
        },
        {
          "label": "BF(20)",
          "value": "0"
        },
        {
          "label": "Balanced?",
          "value": "Yes"
        }
      ]
    },
    {
      "id": "avl-insert-10-imbalance",
      "title": "Insert 10: Imbalance at Root! BF(30) = +2",
      "tag": "COMPARE",
      "body": [
        "Insert 10: 10 < 20, inserted as left child of 20.",
        "Now compute balance factors: BF(20) = 0 - (-1) = +1. BF(30) = h(20) - (-1) = 1 - (-1) = +2! Node 30 violates the AVL invariant!"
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
              "val": "30",
              "left": 1,
              "right": null
            },
            {
              "val": "20",
              "left": 2,
              "right": null
            },
            {
              "val": "10",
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
          "label": "BF(30)",
          "value": "+2 (IMBALANCE)",
          "highlight": true
        },
        {
          "label": "Case Detected",
          "value": "Left-Left (LL)"
        }
      ]
    },
    {
      "id": "avl-diagnose-ll",
      "title": "Diagnose Left-Left (LL) Case",
      "tag": "COMPARE",
      "body": [
        "The imbalance at Node 30 is caused by an insertion in the left child of its left subtree (Node 10 is left of 20, which is left of 30).",
        "Left-Left imbalance is resolved with a single Right Rotation around Node 30."
      ],
      "pseudoLines": [
        3
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "30",
              "left": 1,
              "right": null
            },
            {
              "val": "20",
              "left": 2,
              "right": null
            },
            {
              "val": "10",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0,
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "Imbalance Node",
          "value": "30"
        },
        {
          "label": "Pivot Node",
          "value": "20"
        },
        {
          "label": "Fix Operation",
          "value": "rightRotate(30)",
          "highlight": true
        }
      ]
    },
    {
      "id": "avl-rotate-right",
      "title": "Execute Right Rotation around 30",
      "tag": "SWAP",
      "body": [
        "Node 20 pivots upward to become the new root.",
        "Node 30 rotates down to become the right child of 20. Node 10 remains the left child of 20."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "20",
              "left": 1,
              "right": 2
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "30",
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
          "value": "Node 20",
          "highlight": true
        },
        {
          "label": "Left Child",
          "value": "Node 10"
        },
        {
          "label": "Right Child",
          "value": "Node 30"
        }
      ]
    },
    {
      "id": "avl-verify-balance",
      "title": "Verify Balance: All BFs = 0",
      "tag": "FOUND",
      "body": [
        "BF(10) = 0, BF(30) = 0, BF(20) = 0 - 0 = 0.",
        "Tree height reduced from 2 to 1! The tree is now perfectly balanced and preserves the BST invariant (10 < 20 < 30)."
      ],
      "pseudoLines": [
        8,
        9
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "20",
              "left": 1,
              "right": 2
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "30",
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
          "label": "BF(20)",
          "value": "0"
        },
        {
          "label": "BF(10)",
          "value": "0"
        },
        {
          "label": "BF(30)",
          "value": "0"
        },
        {
          "label": "New Height",
          "value": "1",
          "highlight": true
        }
      ]
    },
    {
      "id": "avl-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "By performing O(1) rotations whenever balance factors exceed +/-1, AVL trees guarantee strict O(log n) height in the worst case.",
        "Common Pitfall: Double rotations (Left-Right or Right-Left) are required when the child has an opposite-sign balance factor. A single rotation in those cases fails to restore balance."
      ],
      "pseudoLines": [
        1,
        3,
        9
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "20",
              "left": 1,
              "right": 2
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "30",
              "left": null,
              "right": null
            }
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "Max Height",
          "value": "<= 1.44 log2(n)",
          "highlight": true
        },
        {
          "label": "Search Time",
          "value": "O(log n) guaranteed"
        },
        {
          "label": "Rotation Cost",
          "value": "O(1) pointer updates"
        }
      ]
    }
  ]
};

export default lesson;
