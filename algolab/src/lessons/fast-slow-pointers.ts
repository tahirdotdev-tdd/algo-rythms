import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "fast-slow-pointers",
  "chapterId": 3,
  "lessonIdx": 3,
  "totalInChapter": 6,
  "title": "Fast & Slow Pointers",
  "insightLabel": "Cycle Detection Metrics",
  "pseudocode": [
    "function hasCycle(head):",
    "    if head == null or head.next == null: return false",
    "    slow = head",
    "    fast = head",
    "    while fast != null and fast.next != null:",
    "        slow = slow.next          // 1 step",
    "        fast = fast.next.next     // 2 steps",
    "        if slow == fast:          // cycle detected!",
    "            return true",
    "    return false"
  ],
  "steps": [
    {
      "id": "fsp-setup",
      "title": "Goal & Sample Input: Floyd's Cycle Detection",
      "tag": "SETUP",
      "body": [
        "Determine if a linked list contains a cycle without storing visited nodes in a hash set (which would cost O(n) space).",
        "We run Floyd's Tortoise and Hare algorithm on a 4-node list with a loop: 1 -> 2 -> 3 -> 4 -> 2. Both slow and fast pointers begin at head (Node 1)."
      ],
      "pseudoLines": [
        1,
        2,
        3,
        4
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
              "next": 1
            }
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "slow & fast (1)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cycle Target",
          "value": "Node 4 -> Node 2"
        },
        {
          "label": "slow speed",
          "value": "1 step / iter"
        },
        {
          "label": "fast speed",
          "value": "2 steps / iter"
        }
      ]
    },
    {
      "id": "fsp-step1",
      "title": "Iteration 1: slow -> 2, fast -> 3",
      "tag": "MOVE",
      "body": [
        "Advance slow by 1 step: slow moves from Node 1 to Node 2.",
        "Advance fast by 2 steps: fast moves 1 -> 2 -> 3, landing on Node 3.",
        "Compare pointers: slow (2) != fast (3). No collision yet."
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
              "next": 1
            }
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "nodeIdx": 1,
              "label": "slow (2)"
            },
            {
              "nodeIdx": 2,
              "label": "fast (3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "slow Node",
          "value": "2"
        },
        {
          "label": "fast Node",
          "value": "3"
        },
        {
          "label": "Collision?",
          "value": "false (2 != 3)"
        }
      ]
    },
    {
      "id": "fsp-step2",
      "title": "Iteration 2: slow -> 3, fast loops to 2",
      "tag": "MOVE",
      "body": [
        "Advance slow by 1 step: slow moves from Node 2 to Node 3.",
        "Advance fast by 2 steps: fast moves from Node 3 -> Node 4 -> Node 2 (following the cycle back to 2).",
        "Compare pointers: slow (3) != fast (2). Fast has lapped into the loop behind slow."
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
              "next": 1
            }
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "nodeIdx": 2,
              "label": "slow (3)"
            },
            {
              "nodeIdx": 1,
              "label": "fast (2)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "slow Node",
          "value": "3"
        },
        {
          "label": "fast Node",
          "value": "2 (cycled)"
        },
        {
          "label": "Gap in Cycle",
          "value": "1 node remaining",
          "highlight": true
        }
      ]
    },
    {
      "id": "fsp-step3",
      "title": "Iteration 3: fast Catches slow at Node 4",
      "tag": "MOVE",
      "body": [
        "Advance slow by 1 step: slow moves from Node 3 to Node 4.",
        "Advance fast by 2 steps: fast moves from Node 2 -> Node 3 -> Node 4.",
        "Compare pointers: slow == fast at Node 4!"
      ],
      "pseudoLines": [
        5,
        6,
        7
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
              "next": 1
            }
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "nodeIdx": 3,
              "label": "slow == fast (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "slow Node",
          "value": "4"
        },
        {
          "label": "fast Node",
          "value": "4"
        },
        {
          "label": "Meeting Point",
          "value": "Node 4",
          "highlight": true
        }
      ]
    },
    {
      "id": "fsp-collision",
      "title": "Collision Confirmed: slow == fast",
      "tag": "FOUND",
      "body": [
        "The condition slow == fast evaluates true. Fast has caught slow within the cycle.",
        "In any closed loop of length C, fast gains 1 step on slow per iteration, guaranteeing a collision within C steps."
      ],
      "pseudoLines": [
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
              "next": 1
            }
          ],
          "highlighted": [
            1,
            2,
            3
          ],
          "pointers": [
            {
              "nodeIdx": 3,
              "label": "CYCLE DETECTED"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cycle Status",
          "value": "Detected",
          "highlight": true
        },
        {
          "label": "Return Value",
          "value": "true"
        },
        {
          "label": "Loop Length C",
          "value": "3 nodes (2-3-4)"
        }
      ]
    },
    {
      "id": "fsp-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "Floyd's algorithm detects cycles in O(n) time with strictly O(1) auxiliary space, avoiding the O(n) memory overhead of a visited hash set.",
        "Common Pitfall: Forgetting to check both fast != null and fast.next != null before advancing fast.next.next, causing a fatal NullPointerException in acyclic lists."
      ],
      "pseudoLines": [
        5,
        8,
        9,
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
              "next": 1
            }
          ],
          "highlighted": [
            1,
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n) linear"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) optimal",
          "highlight": true
        },
        {
          "label": "Null Guard",
          "value": "fast && fast.next"
        }
      ]
    }
  ]
};

export default lesson;
