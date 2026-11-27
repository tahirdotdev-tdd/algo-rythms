import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "serialize-tree",
  "chapterId": 6,
  "lessonIdx": 8,
  "totalInChapter": 8,
  "title": "Serialize & Deserialize Tree",
  "insightLabel": "Pre-Order Stream Tokens",
  "pseudocode": [
    "// Serialization:",
    "function serialize(root):",
    "    if root == null: return \"#\"",
    "    return root.val + \",\" + serialize(root.left) + \",\" + serialize(root.right)",
    "",
    "// Deserialization:",
    "function deserialize(tokens):",
    "    val = tokens.dequeue()",
    "    if val == \"#\": return null",
    "    node = new TreeNode(val)",
    "    node.left = deserialize(tokens)",
    "    node.right = deserialize(tokens)",
    "    return node"
  ],
  "steps": [
    {
      "id": "ser-setup",
      "title": "Goal & Sample Input: Pointer Persistence",
      "tag": "SETUP",
      "body": [
        "Trees exist in memory as non-contiguous pointer graphs. To save a tree to disk or send it across a network, we must serialize it into a string and reconstruct it.",
        "We serialize a tree with Root 1, left child 2, and right child 3 (having right child 4). We use pre-order traversal with \"#\" for null pointers."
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
              "right": 3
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
          "label": "Null Sentinel",
          "value": "\"#\""
        },
        {
          "label": "Delimiter",
          "value": "\",\""
        }
      ]
    },
    {
      "id": "ser-encode-root-left",
      "title": "Serialize Root 1 and Left Child 2",
      "tag": "PUSH",
      "body": [
        "Visit Root 1 -> string starts \"1,\". Go to left child 2 -> append \"2,\".",
        "Node 2 has two null children -> append \"#,#\". Stream so far: \"1,2,#,#,\"."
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
              "right": 3
            },
            {
              "val": "4",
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
          "label": "Current Stream",
          "value": "\"1,2,#,#,\"",
          "highlight": true
        }
      ]
    },
    {
      "id": "ser-encode-right",
      "title": "Serialize Right Subtree: Node 3 and 4",
      "tag": "PUSH",
      "body": [
        "Visit Node 3 -> append \"3,\". Left child is null -> append \"#,\".",
        "Visit right child 4 -> append \"4,#,#\". Complete serialized string: \"1,2,#,#,3,#,4,#,#\"."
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
              "right": 3
            },
            {
              "val": "4",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Final Serialized String",
          "value": "\"1,2,#,#,3,#,4,#,#\"",
          "highlight": true
        }
      ]
    },
    {
      "id": "deser-dequeue-root",
      "title": "Deserialization: Dequeue \"1\" as Root",
      "tag": "MOVE",
      "body": [
        "To reconstruct, split the string into a queue of tokens.",
        "Dequeue \"1\". Since it is not \"#\", create TreeNode(1). Recursively build left and right subtrees."
      ],
      "pseudoLines": [
        7,
        8,
        9,
        10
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
          "label": "Dequeued",
          "value": "\"1\""
        },
        {
          "label": "Created",
          "value": "Root 1"
        }
      ]
    },
    {
      "id": "deser-build-left",
      "title": "Reconstruct Left Child: Node 2",
      "tag": "PUSH",
      "body": [
        "Dequeue \"2\" -> create Node 2 as left child of 1.",
        "Next two tokens are \"#\" and \"#\" -> set node2.left = null and node2.right = null."
      ],
      "pseudoLines": [
        11
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "1",
              "left": 1,
              "right": null
            },
            {
              "val": "2",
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
          "label": "Built",
          "value": "Node 2 (leaves null)"
        }
      ]
    },
    {
      "id": "deser-build-right",
      "title": "Reconstruct Right Subtree: Node 3 and 4",
      "tag": "PUSH",
      "body": [
        "Dequeue \"3\" -> create Node 3 as right child of 1.",
        "Dequeue \"#\" -> node3.left = null. Dequeue \"4\" -> create Node 4 as right child of 3.",
        "Dequeue \"#\", \"#\" -> node4 leaves null. Tree reconstruction is complete!"
      ],
      "pseudoLines": [
        12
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
              "right": 3
            },
            {
              "val": "4",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Reconstructed",
          "value": "Identical Tree",
          "highlight": true
        }
      ]
    },
    {
      "id": "ser-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Both serialization and deserialization run in strictly O(n) time and O(n) space.",
        "Common Pitfall: Omitting null sentinels. Without explicit null markers (like \"#\"), a single traversal sequence cannot uniquely reconstruct a binary tree."
      ],
      "pseudoLines": [
        2,
        4,
        7,
        13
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
              "right": 3
            },
            {
              "val": "4",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Serialization Time",
          "value": "O(n)"
        },
        {
          "label": "Deserialization Time",
          "value": "O(n)"
        },
        {
          "label": "Null Marker Necessity",
          "value": "Guarantees uniqueness",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
