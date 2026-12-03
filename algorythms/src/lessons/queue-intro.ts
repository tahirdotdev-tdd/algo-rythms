import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "queue-intro",
  "chapterId": 4,
  "lessonIdx": 2,
  "totalInChapter": 7,
  "title": "Queue Introduction",
  "insightLabel": "Front & Rear Pointers",
  "pseudocode": [
    "class Queue:",
    "    data = []",
    "    front = 0, rear = -1",
    "",
    "    enqueue(val):",
    "        rear++",
    "        data[rear] = val",
    "",
    "    dequeue():",
    "        if isEmpty(): throw Underflow",
    "        val = data[front]",
    "        front++",
    "        return val"
  ],
  "steps": [
    {
      "id": "q-setup",
      "title": "Goal & Sample Input: FIFO Discipline",
      "tag": "SETUP",
      "body": [
        "A Queue is a linear data structure following the First-In, First-Out (FIFO) discipline: the first element enqueued is always the first element dequeued.",
        "We examine enqueueing 10, 20, 30, dequeueing the front element, and enqueueing 40."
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
            "10"
          ],
          "frontIdx": 0,
          "backIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Discipline",
          "value": "FIFO (First-In, First-Out)"
        },
        {
          "label": "front pointer",
          "value": "0"
        },
        {
          "label": "rear pointer",
          "value": "0"
        }
      ]
    },
    {
      "id": "q-enq-10",
      "title": "enqueue(10): First Item Enters",
      "tag": "PUSH",
      "body": [
        "enqueue(10) places 10 at the rear of the queue.",
        "Both front and rear reference index 0. Queue contains: [10]."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "10"
          ],
          "frontIdx": 0,
          "backIdx": 0
        }
      },
      "insightValues": [
        {
          "label": "Enqueued",
          "value": "10"
        },
        {
          "label": "front",
          "value": "0"
        },
        {
          "label": "rear",
          "value": "0"
        }
      ]
    },
    {
      "id": "q-enq-20",
      "title": "enqueue(20): Rear Advances to Index 1",
      "tag": "PUSH",
      "body": [
        "enqueue(20) inserts 20 behind 10. rear advances to index 1.",
        "front remains at index 0 because 10 is still the oldest item."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "10",
            "20"
          ],
          "frontIdx": 0,
          "backIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Enqueued",
          "value": "20"
        },
        {
          "label": "front",
          "value": "0 (val 10)"
        },
        {
          "label": "rear",
          "value": "1 (val 20)"
        }
      ]
    },
    {
      "id": "q-enq-30",
      "title": "enqueue(30): Rear Advances to Index 2",
      "tag": "PUSH",
      "body": [
        "enqueue(30) inserts 30 behind 20. rear advances to index 2.",
        "The queue holds [10, 20, 30]. front points to 10; rear points to 30."
      ],
      "pseudoLines": [
        5,
        6,
        7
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
          "label": "Enqueued",
          "value": "30"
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
          "label": "Queue Size",
          "value": "3"
        }
      ]
    },
    {
      "id": "q-deq-10",
      "title": "dequeue(): Remove Front Item (10)",
      "tag": "POP",
      "body": [
        "dequeue() removes and returns data[front] (10).",
        "front advances from 0 to 1. Element 20 is now the new front of the queue."
      ],
      "pseudoLines": [
        9,
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "20",
            "30"
          ],
          "frontIdx": 0,
          "backIdx": 1
        }
      },
      "insightValues": [
        {
          "label": "Dequeued Item",
          "value": "10",
          "highlight": true
        },
        {
          "label": "New front",
          "value": "Node 20"
        },
        {
          "label": "Remaining Size",
          "value": "2"
        }
      ]
    },
    {
      "id": "q-enq-40",
      "title": "enqueue(40): Add 40 to Rear",
      "tag": "PUSH",
      "body": [
        "enqueue(40) appends 40 to the rear. rear advances to index 2.",
        "Queue now holds [20, 30, 40]. FIFO order is strictly preserved."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "20",
            "30",
            "40"
          ],
          "frontIdx": 0,
          "backIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "Enqueued",
          "value": "40"
        },
        {
          "label": "front",
          "value": "20"
        },
        {
          "label": "rear",
          "value": "40",
          "highlight": true
        }
      ]
    },
    {
      "id": "q-peek",
      "title": "peek(): Inspect Front Item (20)",
      "tag": "VISIT",
      "body": [
        "Calling peek() reads the front item (20) in O(1) time without modifying queue contents."
      ],
      "pseudoLines": [
        11
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "20",
            "30",
            "40"
          ],
          "frontIdx": 0,
          "backIdx": 2
        }
      },
      "insightValues": [
        {
          "label": "peek() Value",
          "value": "20",
          "highlight": true
        },
        {
          "label": "Modified?",
          "value": "No"
        }
      ]
    },
    {
      "id": "q-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "Queues achieve O(1) enqueue and dequeue operations when implemented with a linked list or circular buffer.",
        "Common Pitfall: Implementing a queue using a simple array without pointer shifts, where dequeue() calls arr.shift(), triggering an expensive O(n) element relocation every time."
      ],
      "pseudoLines": [
        5,
        9,
        11
      ],
      "diagramState": {
        "type": "queue",
        "data": {
          "items": [
            "20",
            "30",
            "40"
          ],
          "frontIdx": 0,
          "backIdx": 2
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
          "label": "Optimal Buffer",
          "value": "Circular Array or DLL"
        }
      ]
    }
  ]
};

export default lesson;
