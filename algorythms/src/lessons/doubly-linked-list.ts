import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "doubly-linked-list",
  "chapterId": 3,
  "lessonIdx": 2,
  "totalInChapter": 6,
  "title": "Doubly Linked List",
  "insightLabel": "Bidirectional Pointers",
  "pseudocode": [
    "class Node:",
    "    val, prev = null, next = null",
    "",
    "// O(1) Deletion given target node reference:",
    "function deleteNode(target):",
    "    prevNode = target.prev",
    "    nextNode = target.next",
    "    if prevNode != null: prevNode.next = nextNode",
    "    if nextNode != null: nextNode.prev = prevNode",
    "    target.prev = null; target.next = null"
  ],
  "steps": [
    {
      "id": "dll-setup",
      "title": "Goal & Sample Input: Bidirectional Links",
      "tag": "SETUP",
      "body": [
        "A Doubly Linked List (DLL) equips every node with both next and prev pointers. This enables bidirectional traversal and O(1) node deletion given a direct pointer to the target node.",
        "We examine 10 <-> 20 <-> 30 and will delete target Node(20)."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "10",
              "next": 1
            },
            {
              "val": "20",
              "next": 2
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "head"
            },
            {
              "nodeIdx": 1,
              "label": "target (20)"
            },
            {
              "nodeIdx": 2,
              "label": "tail"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "List Type",
          "value": "Doubly Linked"
        },
        {
          "label": "Target to Delete",
          "value": "Node(20)"
        },
        {
          "label": "Pointers per Node",
          "value": "2 (prev, next)"
        }
      ]
    },
    {
      "id": "dll-inspect-neighbors",
      "title": "Inspect Target Neighbors in O(1)",
      "tag": "VISIT",
      "body": [
        "In a singly linked list, deleting Node(20) requires an O(n) scan to find its predecessor. In a DLL, target.prev gives Node(10) instantly.",
        "We identify prevNode = target.prev (10) and nextNode = target.next (30)."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "10",
              "next": 1
            },
            {
              "val": "20",
              "next": 2
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            1,
            2
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "prevNode (10)"
            },
            {
              "nodeIdx": 1,
              "label": "target (20)"
            },
            {
              "nodeIdx": 2,
              "label": "nextNode (30)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "prevNode",
          "value": "Node(10)"
        },
        {
          "label": "nextNode",
          "value": "Node(30)"
        },
        {
          "label": "Lookup Time",
          "value": "O(1) direct",
          "highlight": true
        }
      ]
    },
    {
      "id": "dll-link-forward",
      "title": "Bypass Forward: prevNode.next = nextNode",
      "tag": "MOVE",
      "body": [
        "Set prevNode.next = nextNode. Node(10)'s next pointer now points directly to Node(30), bypassing Node(20).",
        "Forward traversal will now cleanly skip over Node(20)."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "10",
              "next": 2
            },
            {
              "val": "20",
              "next": 2
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            2
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "prevNode"
            },
            {
              "nodeIdx": 2,
              "label": "nextNode"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "prevNode.next",
          "value": "Node(30)",
          "highlight": true
        },
        {
          "label": "Forward Bypass",
          "value": "Complete"
        }
      ]
    },
    {
      "id": "dll-link-backward",
      "title": "Bypass Backward: nextNode.prev = prevNode",
      "tag": "MOVE",
      "body": [
        "Set nextNode.prev = prevNode. Node(30)'s prev pointer now points directly to Node(10).",
        "Backward traversal from the tail will now cleanly skip over Node(20) as well."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "10",
              "next": 2
            },
            {
              "val": "20",
              "next": null
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            2
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "Node 10"
            },
            {
              "nodeIdx": 2,
              "label": "Node 30"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "nextNode.prev",
          "value": "Node(10)",
          "highlight": true
        },
        {
          "label": "Backward Bypass",
          "value": "Complete"
        }
      ]
    },
    {
      "id": "dll-isolate-target",
      "title": "Sever Target Links: target.prev & next = null",
      "tag": "SWAP",
      "body": [
        "Clear target.prev = null and target.next = null to prevent memory leaks and dangling pointers.",
        "Node(20) is now completely isolated from the list and reclaimed by memory management."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "10",
              "next": 1
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "head (10)"
            },
            {
              "nodeIdx": 1,
              "label": "tail (30)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Isolated Node",
          "value": "Node(20)"
        },
        {
          "label": "Remaining Nodes",
          "value": "2"
        }
      ]
    },
    {
      "id": "dll-verify-chain",
      "title": "Verify Bidirectional Continuity",
      "tag": "VISIT",
      "body": [
        "Forward scan: head (10) -> next (30) -> next (null).",
        "Backward scan: tail (30) -> prev (10) -> prev (null). Both directions are fully intact and consistent."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "10",
              "next": 1
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "10 <-> 30"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Forward Integrity",
          "value": "Valid"
        },
        {
          "label": "Backward Integrity",
          "value": "Valid",
          "highlight": true
        }
      ]
    },
    {
      "id": "dll-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Doubly linked lists achieve true O(1) node deletion and bidirectional navigation at the expense of an extra pointer per node (8 bytes on 64-bit systems).",
        "Common Pitfall: NullPointerExceptions when deleting head or tail nodes. Always check if target.prev != null and target.next != null before dereferencing, or use dummy sentinel head/tail nodes."
      ],
      "pseudoLines": [
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "10",
              "next": 1
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "Deletion Time",
          "value": "O(1) given node pointer",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(1) auxiliary"
        },
        {
          "label": "Sentinel Pattern",
          "value": "Eliminates null checks"
        }
      ]
    }
  ]
};

export default lesson;
