import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "linked-list-intro",
  "chapterId": 3,
  "lessonIdx": 1,
  "totalInChapter": 6,
  "title": "Linked List Intro",
  "insightLabel": "List Pointers & Offsets",
  "pseudocode": [
    "class Node:",
    "    val, next = null",
    "",
    "// O(n) Traversal to find value 30:",
    "curr = head",
    "while curr != null and curr.val != target:",
    "    curr = curr.next",
    "",
    "// O(1) Prepend new node (value 5):",
    "newNode = new Node(5)",
    "newNode.next = head",
    "head = newNode"
  ],
  "steps": [
    {
      "id": "ll-setup",
      "title": "Goal & Sample Input: Singly Linked Chain",
      "tag": "SETUP",
      "body": [
        "A singly linked list is a linear data structure where elements (nodes) are stored arbitrarily in memory rather than contiguously. Each node stores a data value and a next pointer to the subsequent node.",
        "We examine a 3-node list: Node(10) -> Node(20) -> Node(30) -> null. Head pointer references Node(10)."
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
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "head"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "List Length",
          "value": "3 nodes"
        },
        {
          "label": "Head Value",
          "value": "10"
        },
        {
          "label": "Memory Allocation",
          "value": "Non-contiguous heap"
        }
      ]
    },
    {
      "id": "ll-traverse-start",
      "title": "Sequential Traversal: Search for 30",
      "tag": "VISIT",
      "body": [
        "We search for value 30. Because linked lists lack index-based address arithmetic, we cannot jump to node 2 directly.",
        "Initialize curr = head (Node 10). Inspect value: 10 != 30. We must follow the next pointer."
      ],
      "pseudoLines": [
        4,
        5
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
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "head"
            },
            {
              "nodeIdx": 0,
              "label": "curr (10)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Current Node",
          "value": "10"
        },
        {
          "label": "Target",
          "value": "30"
        },
        {
          "label": "Match?",
          "value": "10 != 30 (false)"
        }
      ]
    },
    {
      "id": "ll-traverse-step2",
      "title": "Dereference Pointer: curr = curr.next",
      "tag": "MOVE",
      "body": [
        "Advance pointer: curr = curr.next. curr now references Node(20).",
        "Inspect value: 20 != 30. We follow the next pointer again."
      ],
      "pseudoLines": [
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
              "label": "curr (20)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Current Node",
          "value": "20"
        },
        {
          "label": "Pointers Traversed",
          "value": "1 hop"
        },
        {
          "label": "Match?",
          "value": "20 != 30 (false)"
        }
      ]
    },
    {
      "id": "ll-traverse-found",
      "title": "Target Matched: Node(30) Found",
      "tag": "FOUND",
      "body": [
        "Advance curr = curr.next to Node(30). Inspect value: 30 == 30!",
        "Search completes in O(n) time after traversing 3 nodes. In the worst case, searching a linked list requires inspecting all n nodes."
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
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "head"
            },
            {
              "nodeIdx": 2,
              "label": "curr (30)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Value",
          "value": "30"
        },
        {
          "label": "Hops Required",
          "value": "2 dereferences"
        },
        {
          "label": "Search Result",
          "value": "Found at Node 30",
          "highlight": true
        }
      ]
    },
    {
      "id": "ll-prepend-alloc",
      "title": "Prepend: Allocate New Node(5)",
      "tag": "SETUP",
      "body": [
        "We now insert a new value 5 at the front of the list. In an array, prepending requires shifting all existing items rightward in O(n) time.",
        "In a linked list, we allocate newNode = Node(5) with next = null."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "5",
              "next": null
            },
            {
              "val": "10",
              "next": 2
            },
            {
              "val": "20",
              "next": 3
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "newNode (5)"
            },
            {
              "nodeIdx": 1,
              "label": "old head (10)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Node",
          "value": "5"
        },
        {
          "label": "Next Pointer",
          "value": "null (unlinked)"
        }
      ]
    },
    {
      "id": "ll-prepend-link",
      "title": "Link New Node to Head: newNode.next = head",
      "tag": "SWAP",
      "body": [
        "Set newNode.next = head. Node(5) now points directly to Node(10).",
        "Crucially, we must link newNode to the existing head before moving the head pointer; otherwise, the rest of the list becomes unreachable."
      ],
      "pseudoLines": [
        10
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "5",
              "next": 1
            },
            {
              "val": "10",
              "next": 2
            },
            {
              "val": "20",
              "next": 3
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "newNode"
            },
            {
              "nodeIdx": 1,
              "label": "head"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "newNode.next",
          "value": "Node(10)",
          "highlight": true
        },
        {
          "label": "Link State",
          "value": "Connected"
        }
      ]
    },
    {
      "id": "ll-prepend-head",
      "title": "Update Head: head = newNode",
      "tag": "MOVE",
      "body": [
        "Update head = newNode. The list is now 5 -> 10 -> 20 -> 30 -> null.",
        "Prepending required zero element shifts, completing in strictly O(1) constant time."
      ],
      "pseudoLines": [
        11
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "5",
              "next": 1
            },
            {
              "val": "10",
              "next": 2
            },
            {
              "val": "20",
              "next": 3
            },
            {
              "val": "30",
              "next": null
            }
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "new head (5)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Head",
          "value": "Node(5)",
          "highlight": true
        },
        {
          "label": "New Length",
          "value": "4 nodes"
        },
        {
          "label": "Operation Time",
          "value": "O(1) constant"
        }
      ]
    },
    {
      "id": "ll-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "Linked lists excel at dynamic O(1) insertions and deletions at known positions, but pay an O(n) penalty for random lookups and search.",
        "Common Pitfall: Updating head before setting newNode.next, permanently severing access to all following nodes and causing a critical memory leak."
      ],
      "pseudoLines": [
        1,
        2,
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "5",
              "next": 1
            },
            {
              "val": "10",
              "next": 2
            },
            {
              "val": "20",
              "next": 3
            },
            {
              "val": "30",
              "next": null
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
          "label": "Prepend Time",
          "value": "O(1) constant",
          "highlight": true
        },
        {
          "label": "Search Time",
          "value": "O(n) linear"
        },
        {
          "label": "Memory Overhead",
          "value": "1 pointer per node"
        }
      ]
    }
  ]
};

export default lesson;
