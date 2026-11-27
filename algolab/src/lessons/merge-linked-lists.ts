import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "merge-linked-lists",
  "chapterId": 3,
  "lessonIdx": 5,
  "totalInChapter": 6,
  "title": "Merge Linked Lists",
  "insightLabel": "Merge Pointer Splice",
  "pseudocode": [
    "function mergeTwoLists(l1, l2):",
    "    dummy = new Node(0)",
    "    tail = dummy",
    "    while l1 != null and l2 != null:",
    "        if l1.val <= l2.val:",
    "            tail.next = l1; l1 = l1.next",
    "        else:",
    "            tail.next = l2; l2 = l2.next",
    "        tail = tail.next",
    "    tail.next = (l1 != null) ? l1 : l2",
    "    return dummy.next"
  ],
  "steps": [
    {
      "id": "mll-setup",
      "title": "Goal & Sample Input: Merge Two Sorted Lists",
      "tag": "SETUP",
      "body": [
        "Merge two sorted singly linked lists into a single sorted list by splicing existing nodes together without creating copies.",
        "We merge L1: 1 -> 3 -> 5 and L2: 2 -> 4. We initialize a dummy sentinel node and tail = dummy."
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
              "val": "D",
              "next": null
            },
            {
              "val": "1",
              "next": 2
            },
            {
              "val": "3",
              "next": 3
            },
            {
              "val": "5",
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
              "label": "tail (dummy)"
            },
            {
              "nodeIdx": 1,
              "label": "L1 (1)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "L1 Head",
          "value": "1"
        },
        {
          "label": "L2 Head",
          "value": "2"
        },
        {
          "label": "Sentinel",
          "value": "dummy Node"
        }
      ]
    },
    {
      "id": "mll-cmp1",
      "title": "Compare L1(1) and L2(2): 1 <= 2",
      "tag": "COMPARE",
      "body": [
        "Compare l1.val (1) and l2.val (2). Since 1 <= 2, splice L1: tail.next = l1.",
        "Advance l1 to Node(3) and advance tail to Node(1)."
      ],
      "pseudoLines": [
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
              "val": "1",
              "next": null
            },
            {
              "val": "3",
              "next": 2
            },
            {
              "val": "5",
              "next": null
            },
            {
              "val": "2",
              "next": 4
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
              "label": "tail (1)"
            },
            {
              "nodeIdx": 1,
              "label": "L1 (3)"
            },
            {
              "nodeIdx": 3,
              "label": "L2 (2)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Selected Node",
          "value": "1 (from L1)"
        },
        {
          "label": "Merged Chain",
          "value": "1"
        }
      ]
    },
    {
      "id": "mll-cmp2",
      "title": "Compare L1(3) and L2(2): 2 < 3",
      "tag": "COMPARE",
      "body": [
        "Compare l1.val (3) and l2.val (2). Since 2 < 3, splice L2: tail.next = l2.",
        "Advance l2 to Node(4) and advance tail to Node(2). Merged: 1 -> 2."
      ],
      "pseudoLines": [
        4,
        7,
        8,
        9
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
              "next": null
            },
            {
              "val": "3",
              "next": 3
            },
            {
              "val": "5",
              "next": null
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
              "nodeIdx": 1,
              "label": "tail (2)"
            },
            {
              "nodeIdx": 2,
              "label": "L1 (3)"
            },
            {
              "nodeIdx": 4,
              "label": "L2 (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Selected Node",
          "value": "2 (from L2)"
        },
        {
          "label": "Merged Chain",
          "value": "1 -> 2"
        }
      ]
    },
    {
      "id": "mll-cmp3",
      "title": "Compare L1(3) and L2(4): 3 <= 4",
      "tag": "COMPARE",
      "body": [
        "Compare l1.val (3) and l2.val (4). Since 3 <= 4, splice L1: tail.next = l1.",
        "Advance l1 to Node(5) and advance tail to Node(3). Merged: 1 -> 2 -> 3."
      ],
      "pseudoLines": [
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
              "val": "1",
              "next": 1
            },
            {
              "val": "2",
              "next": 2
            },
            {
              "val": "3",
              "next": null
            },
            {
              "val": "5",
              "next": null
            },
            {
              "val": "4",
              "next": null
            }
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "nodeIdx": 2,
              "label": "tail (3)"
            },
            {
              "nodeIdx": 3,
              "label": "L1 (5)"
            },
            {
              "nodeIdx": 4,
              "label": "L2 (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Selected Node",
          "value": "3 (from L1)"
        },
        {
          "label": "Merged Chain",
          "value": "1 -> 2 -> 3"
        }
      ]
    },
    {
      "id": "mll-cmp4",
      "title": "Compare L1(5) and L2(4): 4 < 5",
      "tag": "COMPARE",
      "body": [
        "Compare l1.val (5) and l2.val (4). Since 4 < 5, splice L2: tail.next = l2.",
        "Advance l2 to null and advance tail to Node(4). Merged: 1 -> 2 -> 3 -> 4."
      ],
      "pseudoLines": [
        4,
        7,
        8,
        9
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
            },
            {
              "val": "5",
              "next": null
            }
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "nodeIdx": 3,
              "label": "tail (4)"
            },
            {
              "nodeIdx": 4,
              "label": "L1 (5)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Selected Node",
          "value": "4 (from L2)"
        },
        {
          "label": "L2 Exhausted",
          "value": "l2 == null"
        },
        {
          "label": "Merged Chain",
          "value": "1 -> 2 -> 3 -> 4"
        }
      ]
    },
    {
      "id": "mll-attach-rem",
      "title": "Attach Remaining List L1: tail.next = l1",
      "tag": "MOVE",
      "body": [
        "L2 is now null. We break from the while loop and attach the remaining non-null list in a single pointer assignment: tail.next = l1 (Node 5).",
        "No further element comparisons are required."
      ],
      "pseudoLines": [
        10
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
              "next": 4
            },
            {
              "val": "5",
              "next": null
            }
          ],
          "highlighted": [
            4
          ],
          "pointers": [
            {
              "nodeIdx": 4,
              "label": "attached 5"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Attached",
          "value": "Node(5) from L1",
          "highlight": true
        },
        {
          "label": "Full Chain",
          "value": "1 -> 2 -> 3 -> 4 -> 5"
        }
      ]
    },
    {
      "id": "mll-return",
      "title": "Return dummy.next as Head",
      "tag": "FOUND",
      "body": [
        "Return dummy.next, which points directly to Node(1).",
        "The dummy head neatly eliminated special-case logic for initializing the head of the merged list."
      ],
      "pseudoLines": [
        11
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
              "next": 4
            },
            {
              "val": "5",
              "next": null
            }
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "head (1)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Result Head",
          "value": "Node 1",
          "highlight": true
        },
        {
          "label": "Merged Nodes",
          "value": "5 nodes"
        }
      ]
    },
    {
      "id": "mll-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Merging two sorted lists runs in O(n + m) time and O(1) space, since existing pointers are spliced without allocating new nodes.",
        "Common Pitfall: Forgetting to attach the non-null remainder after the while loop, which drops all remaining elements of the longer list."
      ],
      "pseudoLines": [
        4,
        5,
        8,
        10,
        11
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
              "next": 4
            },
            {
              "val": "5",
              "next": null
            }
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n + m)"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) in-place",
          "highlight": true
        },
        {
          "label": "Sentinel Pattern",
          "value": "dummy head"
        }
      ]
    }
  ]
};

export default lesson;
