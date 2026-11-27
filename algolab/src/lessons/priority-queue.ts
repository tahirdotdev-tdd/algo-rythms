import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "priority-queue",
  "chapterId": 7,
  "lessonIdx": 5,
  "totalInChapter": 6,
  "title": "Priority Queue",
  "insightLabel": "Task Priority Scheduling",
  "pseudocode": [
    "class PriorityQueue:",
    "    function push(item, priority):",
    "        heap.append({item, priority})",
    "        siftUp(heap.length - 1)",
    "",
    "    function pop():",
    "        best = heap[0]",
    "        heap[0] = heap.pop()",
    "        siftDown(0)",
    "        return best"
  ],
  "steps": [
    {
      "id": "pq-goal",
      "title": "Goal & Sample Input: Priority Task Dispatcher",
      "tag": "SETUP",
      "body": [
        "A Priority Queue serves elements based on priority level rather than insertion order (FIFO).",
        "We model an operating system task scheduler where higher priority values get dispatched first.",
        "Tasks: [Task A (pri 30), Task B (pri 10), Task C (pri 50)]."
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
              "val": "C:50",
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
          "label": "Scheduler",
          "value": "Max-Priority Queue"
        },
        {
          "label": "Tasks in Queue",
          "value": "1"
        },
        {
          "label": "Next Dispatch",
          "value": "Task C (Pri 50)",
          "highlight": true
        }
      ]
    },
    {
      "id": "pq-insert-b-a",
      "title": "Enqueue Task A (30) and Task B (10)",
      "tag": "PUSH",
      "body": [
        "Insert Task A (priority 30) as left child of Task C (50). Since 50 >= 30, no swap.",
        "Insert Task B (priority 10) as right child of Task C (50). Since 50 >= 10, no swap.",
        "Max priority task remains securely at the root."
      ],
      "pseudoLines": [
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "C:50",
              "left": 1,
              "right": 2
            },
            {
              "val": "A:30",
              "left": null,
              "right": null
            },
            {
              "val": "B:10",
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
          "label": "Top Priority",
          "value": "Task C (50)"
        },
        {
          "label": "Subordinate 1",
          "value": "Task A (30)"
        },
        {
          "label": "Subordinate 2",
          "value": "Task B (10)"
        }
      ]
    },
    {
      "id": "pq-insert-urgent",
      "title": "Enqueue Urgent Task D with Priority 90",
      "tag": "PUSH",
      "body": [
        "An urgent system interrupt arrives: Task D with priority 90! Appended at index 3 (left child of Task A).",
        "Invariant violated: Task A (30) < Task D (90). Sift-up triggered."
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
              "val": "C:50",
              "left": 1,
              "right": 2
            },
            {
              "val": "A:30",
              "left": 3,
              "right": null
            },
            {
              "val": "B:10",
              "left": null,
              "right": null
            },
            {
              "val": "D:90",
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
          "label": "New Arrival",
          "value": "Task D:90",
          "highlight": true
        },
        {
          "label": "Parent Priority",
          "value": "Task A:30"
        },
        {
          "label": "Action",
          "value": "Sift-up 90"
        }
      ]
    },
    {
      "id": "pq-sift-urgent",
      "title": "Sift-Up: Task D (90) Climbs to Root",
      "tag": "SWAP",
      "body": [
        "Swap Task D (90) with Task A (30). Task D moves to index 1.",
        "Compare Task D (90) with root Task C (50): 90 > 50, so swap again!",
        "Task D (90) is now root, guaranteeing immediate next dispatch."
      ],
      "pseudoLines": [
        4
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "D:90",
              "left": 1,
              "right": 2
            },
            {
              "val": "C:50",
              "left": 3,
              "right": null
            },
            {
              "val": "B:10",
              "left": null,
              "right": null
            },
            {
              "val": "A:30",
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
          "label": "New Root Task",
          "value": "Task D (Pri 90)",
          "highlight": true
        },
        {
          "label": "Sift Steps",
          "value": "2 swaps"
        },
        {
          "label": "Total Tasks",
          "value": "4"
        }
      ]
    },
    {
      "id": "pq-dispatch-top",
      "title": "Dispatch: Pop Highest Priority Task D",
      "tag": "POP",
      "body": [
        "Call pop(): Task D (priority 90) is dequeued and sent to CPU execution.",
        "Last task A:30 replaces root, then sifts down: compared with children C:50 and B:10. Max child is C:50. Swap A and C."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "C:50",
              "left": 1,
              "right": 2
            },
            {
              "val": "A:30",
              "left": null,
              "right": null
            },
            {
              "val": "B:10",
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
          "label": "Dispatched Task",
          "value": "Task D (90)",
          "highlight": true
        },
        {
          "label": "Restored Root",
          "value": "Task C (50)"
        },
        {
          "label": "Queue Size",
          "value": "3"
        }
      ]
    },
    {
      "id": "pq-peek",
      "title": "Peek Highest Priority in O(1)",
      "tag": "VISIT",
      "body": [
        "Inspection of the next task requires only reading index 0: Task C (priority 50).",
        "Unlike an unsorted list (O(n) search) or sorted array (O(n) insertion), heap priority queues balance both push and pop at O(log n)."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "C:50",
              "left": 1,
              "right": 2
            },
            {
              "val": "A:30",
              "left": null,
              "right": null
            },
            {
              "val": "B:10",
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
          "label": "Next In Line",
          "value": "Task C (Pri 50)"
        },
        {
          "label": "Peek Cost",
          "value": "O(1) time",
          "highlight": true
        },
        {
          "label": "Push/Pop Cost",
          "value": "O(log n)"
        }
      ]
    },
    {
      "id": "pq-summary",
      "title": "Complexity & Real-World Applications",
      "tag": "DONE",
      "body": [
        "Priority queues power Dijkstra shortest path, Prim MST, Huffman coding, and OS process scheduling.",
        "Common Pitfall: Forgetting that standard binary heaps do not support arbitrary priority updates in O(log n) without an auxiliary hash map index tracking."
      ],
      "pseudoLines": [
        1,
        2,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "C:50",
              "left": 1,
              "right": 2
            },
            {
              "val": "A:30",
              "left": null,
              "right": null
            },
            {
              "val": "B:10",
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
          "label": "Push Time",
          "value": "O(log n)"
        },
        {
          "label": "Pop Time",
          "value": "O(log n)"
        },
        {
          "label": "Peek Time",
          "value": "O(1)",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
