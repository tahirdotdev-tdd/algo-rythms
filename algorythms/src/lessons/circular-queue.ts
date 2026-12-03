import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "circular-queue",
  "chapterId": 4,
  "lessonIdx": 7,
  "totalInChapter": 7,
  "title": "Circular Queue",
  "insightLabel": "Ring Buffer Pointers",
  "pseudocode": [
    "class CircularQueue:",
    "    data = new Array(capacity)",
    "    front = 0, rear = -1, size = 0",
    "",
    "    enqueue(val):",
    "        if size == capacity: return false",
    "        rear = (rear + 1) % capacity",
    "        data[rear] = val; size++",
    "",
    "    dequeue():",
    "        if size == 0: return false",
    "        front = (front + 1) % capacity",
    "        size--"
  ],
  "steps": [
    {
      "id": "cq-setup",
      "title": "Goal & Sample Input: Ring Buffer Reuse",
      "tag": "SETUP",
      "body": [
        "Standard array queues waste vacant slots at the front after dequeuing. A Circular Queue connects the end back to the beginning using modulo arithmetic: (index + 1) % capacity.",
        "We set capacity = 4 and enqueue 10, 20, 30."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "10",
            "20",
            "30"
          ],
          "frontIdx": 0,
          "backIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Capacity",
          "value": "4"
        },
        {
          "label": "front",
          "value": "0"
        },
        {
          "label": "rear",
          "value": "2"
        },
        {
          "label": "Size",
          "value": "3"
        }
      ]
    },
    {
      "id": "cq-deq-10",
      "title": "dequeue(): Free Slot 0 at Front",
      "tag": "POP",
      "body": [
        "Call dequeue(). Element 10 is removed.",
        "front advances: front = (0 + 1) % 4 = 1. Slot 0 is now vacant and eligible for reuse."
      ],
      "pseudoLines": [
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "_",
            "20",
            "30"
          ],
          "frontIdx": 1,
          "backIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Dequeued",
          "value": "10"
        },
        {
          "label": "front",
          "value": "1"
        },
        {
          "label": "Vacant Slot",
          "value": "Index 0 is free",
          "highlight": true
        }
      ]
    },
    {
      "id": "cq-enq-40",
      "title": "enqueue(40): Place at Rear (Index 3)",
      "tag": "PUSH",
      "body": [
        "Call enqueue(40). rear = (2 + 1) % 4 = 3.",
        "Element 40 occupies the last slot in the linear array. Queue: [_, 20, 30, 40]."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "_",
            "20",
            "30",
            "40"
          ],
          "frontIdx": 1,
          "backIdx": 3
        }
      },
      "insightValues": [
        {
          "label": "Enqueued",
          "value": "40"
        },
        {
          "label": "rear",
          "value": "3"
        },
        {
          "label": "Next rear index",
          "value": "(3 + 1) % 4 = 0 (wraps!)"
        }
      ]
    },
    {
      "id": "cq-wrap-around",
      "title": "enqueue(50): Wrap Around to Index 0!",
      "tag": "PUSH",
      "body": [
        "Call enqueue(50). rear = (3 + 1) % 4 = 0.",
        "Instead of failing due to buffer overflow, 50 wraps around and reuses vacant slot 0! Queue: [50, 20, 30, 40]."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "50",
            "20",
            "30",
            "40"
          ],
          "frontIdx": 1,
          "backIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Enqueued Value",
          "value": "50"
        },
        {
          "label": "rear Wrapped To",
          "value": "Index 0",
          "highlight": true
        },
        {
          "label": "front",
          "value": "Index 1"
        }
      ]
    },
    {
      "id": "cq-check-full",
      "title": "Full Buffer Detection: Size == Capacity",
      "tag": "COMPARE",
      "body": [
        "Queue now holds 4 elements: size (4) == capacity (4).",
        "Any subsequent enqueue() attempt will return false without memory reallocation."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "50",
            "20",
            "30",
            "40"
          ],
          "frontIdx": 1,
          "backIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Current Size",
          "value": "4"
        },
        {
          "label": "Capacity",
          "value": "4"
        },
        {
          "label": "Buffer Status",
          "value": "Full",
          "highlight": true
        }
      ]
    },
    {
      "id": "cq-deq-20",
      "title": "dequeue(): Remove 20 from Index 1",
      "tag": "POP",
      "body": [
        "Call dequeue(). Item 20 at index 1 is removed.",
        "front advances: front = (1 + 1) % 4 = 2. Slot 1 is now vacant."
      ],
      "pseudoLines": [
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "50",
            "_",
            "30",
            "40"
          ],
          "frontIdx": 2,
          "backIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Dequeued",
          "value": "20"
        },
        {
          "label": "New front",
          "value": "2 (val 30)"
        },
        {
          "label": "Size",
          "value": "3"
        }
      ]
    },
    {
      "id": "cq-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Circular queues provide optimal O(1) enqueue and dequeue operations within a static, preallocated memory buffer. They are widely used in OS scheduler run-queues, network packet buffers, and audio streams.",
        "Common Pitfall: Ambiguity between full and empty queue states when only tracking front and rear pointers (since both states have front == rear). Always track an explicit size counter or leave one sentinel slot empty."
      ],
      "pseudoLines": [
        1,
        6,
        7,
        11
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "50",
            "_",
            "30",
            "40"
          ],
          "frontIdx": 2,
          "backIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Enqueue Time",
          "value": "O(1) constant",
          "highlight": true
        },
        {
          "label": "Dequeue Time",
          "value": "O(1) constant",
          "highlight": true
        },
        {
          "label": "Memory Efficiency",
          "value": "100% buffer reuse"
        }
      ]
    }
  ]
};

export default lesson;
