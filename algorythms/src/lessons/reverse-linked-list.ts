import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "reverse-linked-list",
  "chapterId": 3,
  "lessonIdx": 4,
  "totalInChapter": 6,
  "title": "Reverse a Linked List",
  "insightLabel": "Pointer Reversal States",
  "pseudocode": [
    "function reverseList(head):",
    "    prev = null",
    "    curr = head",
    "    while curr != null:",
    "        nextTemp = curr.next // cache next node",
    "        curr.next = prev     // reverse pointer",
    "        prev = curr          // advance prev",
    "        curr = nextTemp      // advance curr",
    "    return prev              // new head"
  ],
  "steps": [
    {
      "id": "rev-setup",
      "title": "Goal & Sample Input: In-Place Reversal",
      "tag": "SETUP",
      "body": [
        "Reverse a singly linked list in-place so that arrows point backwards, making the former tail the new head.",
        "We reverse 1 -> 2 -> 3 -> 4 -> null. We maintain three pointers: prev = null, curr = head (1), and nextTemp."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "1",
              "next": 1
            },
            {
              "val": "2",
              "next": 2
            },
            {
              "val": "3",
              "next": 3
            },
            {
              "val": "4",
              "next": null
            }
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "curr (1)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Original Head",
          "value": "Node 1"
        },
        {
          "label": "prev",
          "value": "null"
        },
        {
          "label": "curr",
          "value": "Node 1"
        }
      ]
    },
    {
      "id": "rev-step1",
      "title": "Step 1: Reverse Node 1 to null",
      "tag": "MOVE",
      "body": [
        "Cache nextTemp = curr.next (Node 2).",
        "Reverse link: curr.next = prev (null). Node 1 now points to null.",
        "Advance: prev = Node 1, curr = Node 2."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "1",
              "next": null
            },
            {
              "val": "2",
              "next": 2
            },
            {
              "val": "3",
              "next": 3
            },
            {
              "val": "4",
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
              "label": "prev (1)"
            },
            {
              "nodeIdx": 1,
              "label": "curr (2)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Reversed Chain",
          "value": "1 -> null"
        },
        {
          "label": "prev",
          "value": "Node 1"
        },
        {
          "label": "curr",
          "value": "Node 2"
        }
      ]
    },
    {
      "id": "rev-step2",
      "title": "Step 2: Reverse Node 2 -> 1",
      "tag": "MOVE",
      "body": [
        "Cache nextTemp = curr.next (Node 3).",
        "Reverse link: curr.next = prev (Node 1). Node 2 now points back to Node 1.",
        "Advance: prev = Node 2, curr = Node 3."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "2",
              "next": 1
            },
            {
              "val": "1",
              "next": null
            },
            {
              "val": "3",
              "next": 3
            },
            {
              "val": "4",
              "next": null
            }
          ],
          "highlighted": [
            0,
            2
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "prev (2)"
            },
            {
              "nodeIdx": 2,
              "label": "curr (3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Reversed Chain",
          "value": "2 -> 1 -> null"
        },
        {
          "label": "prev",
          "value": "Node 2"
        },
        {
          "label": "curr",
          "value": "Node 3"
        }
      ]
    },
    {
      "id": "rev-step3",
      "title": "Step 3: Reverse Node 3 -> 2",
      "tag": "MOVE",
      "body": [
        "Cache nextTemp = curr.next (Node 4).",
        "Reverse link: curr.next = prev (Node 2). Node 3 now points back to Node 2.",
        "Advance: prev = Node 3, curr = Node 4."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "3",
              "next": 1
            },
            {
              "val": "2",
              "next": 2
            },
            {
              "val": "1",
              "next": null
            },
            {
              "val": "4",
              "next": null
            }
          ],
          "highlighted": [
            0,
            3
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "prev (3)"
            },
            {
              "nodeIdx": 3,
              "label": "curr (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Reversed Chain",
          "value": "3 -> 2 -> 1 -> null"
        },
        {
          "label": "prev",
          "value": "Node 3"
        },
        {
          "label": "curr",
          "value": "Node 4"
        }
      ]
    },
    {
      "id": "rev-step4",
      "title": "Step 4: Reverse Node 4 -> 3",
      "tag": "MOVE",
      "body": [
        "Cache nextTemp = curr.next (null).",
        "Reverse link: curr.next = prev (Node 3). Node 4 now points back to Node 3.",
        "Advance: prev = Node 4, curr = null. The loop terminates."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "4",
              "next": 1
            },
            {
              "val": "3",
              "next": 2
            },
            {
              "val": "2",
              "next": 3
            },
            {
              "val": "1",
              "next": null
            }
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "prev (new head = 4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Reversed Chain",
          "value": "4 -> 3 -> 2 -> 1 -> null"
        },
        {
          "label": "curr",
          "value": "null (Terminated)"
        },
        {
          "label": "prev",
          "value": "Node 4",
          "highlight": true
        }
      ]
    },
    {
      "id": "rev-return",
      "title": "Return prev as New Head",
      "tag": "FOUND",
      "body": [
        "Return prev (Node 4). The reversed linked list is 4 -> 3 -> 2 -> 1 -> null.",
        "All arrows have been reversed in place without creating any new node objects."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "4",
              "next": 1
            },
            {
              "val": "3",
              "next": 2
            },
            {
              "val": "2",
              "next": 3
            },
            {
              "val": "1",
              "next": null
            }
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "head = 4"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Head",
          "value": "Node 4",
          "highlight": true
        },
        {
          "label": "Swaps Made",
          "value": "4 pointer reversals"
        }
      ]
    },
    {
      "id": "rev-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "Iterative linked list reversal runs in O(n) time and strictly O(1) auxiliary space.",
        "Common Pitfall: Overwriting curr.next before storing it in nextTemp. This severs the link to remaining nodes, losing the rest of the list forever."
      ],
      "pseudoLines": [
        1,
        4,
        5,
        6,
        9
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "4",
              "next": 1
            },
            {
              "val": "3",
              "next": 2
            },
            {
              "val": "2",
              "next": 3
            },
            {
              "val": "1",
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
          "label": "Time Complexity",
          "value": "O(n) single pass"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) in-place",
          "highlight": true
        },
        {
          "label": "Memory Allocation",
          "value": "0 bytes extra"
        }
      ]
    }
  ]
};

export default lesson;
