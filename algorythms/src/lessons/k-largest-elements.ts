import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "k-largest-elements",
  "chapterId": 7,
  "lessonIdx": 6,
  "totalInChapter": 6,
  "title": "K Largest Elements",
  "insightLabel": "Min-Heap Size-K Tracker",
  "pseudocode": [
    "function findKLargest(nums, k):",
    "    minHeap = []",
    "    for num in nums:",
    "        if minHeap.size < k:",
    "            minHeap.push(num)",
    "        elif num > minHeap.peek():",
    "            minHeap.pop()",
    "            minHeap.push(num)",
    "    return minHeap"
  ],
  "steps": [
    {
      "id": "kl-goal",
      "title": "Goal & Sample Input: Find Top k=3 in Stream",
      "tag": "SETUP",
      "body": [
        "Find the k=3 largest numbers in the array [7, 10, 4, 3, 20, 15] using a Min-Heap of size k.",
        "Why Min-Heap? The root of a min-heap stores the smallest of the top k elements. Any incoming number smaller than the root can be discarded immediately!"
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
              "val": "7",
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
          "label": "Target k",
          "value": "3"
        },
        {
          "label": "Stream",
          "value": "[7, 10, 4, 3, 20, 15]"
        },
        {
          "label": "Strategy",
          "value": "Min-Heap of size 3",
          "highlight": true
        }
      ]
    },
    {
      "id": "kl-fill-k",
      "title": "Fill Heap to Size k=3: [4, 10, 7]",
      "tag": "PUSH",
      "body": [
        "Push first 3 numbers: 7, 10, 4. Min-Heap arranges them with 4 at root.",
        "Heap structure: root = 4, left = 10, right = 7. Heap size has reached k=3."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "4",
              "left": 1,
              "right": 2
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "7",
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
          "label": "Heap Root (Min of Top 3)",
          "value": "4",
          "highlight": true
        },
        {
          "label": "Current Top 3",
          "value": "{4, 7, 10}"
        },
        {
          "label": "Heap Capacity",
          "value": "3 / 3 (Full)"
        }
      ]
    },
    {
      "id": "kl-check-3",
      "title": "Next Stream Number: 3 (Discard)",
      "tag": "COMPARE",
      "body": [
        "Inspect next number: 3. Compare with heap root: 3 > 4 is False.",
        "Since 3 is smaller than the current 3rd largest element (4), 3 cannot possibly be in the top 3. Discard 3 in O(1) time!"
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "4",
              "left": 1,
              "right": 2
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "7",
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
          "label": "Candidate",
          "value": "3"
        },
        {
          "label": "Heap Root",
          "value": "4"
        },
        {
          "label": "Decision",
          "value": "Discard 3 (3 < 4)",
          "highlight": true
        }
      ]
    },
    {
      "id": "kl-process-20",
      "title": "Next Number: 20 > 4 (Replace Root)",
      "tag": "SWAP",
      "body": [
        "Inspect next number: 20. Compare with root: 20 > 4 is True!",
        "Pop root 4 and insert 20. Sift down 20: compare with children 10 and 7. Smaller child is 7. Swap 20 with 7.",
        "Updated Min-Heap: [7, 10, 20]. Root is now 7."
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
              "val": "7",
              "left": 1,
              "right": 2
            },
            {
              "val": "10",
              "left": null,
              "right": null
            },
            {
              "val": "20",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Candidate",
          "value": "20"
        },
        {
          "label": "Evicted Min",
          "value": "4"
        },
        {
          "label": "New Root",
          "value": "7",
          "highlight": true
        }
      ]
    },
    {
      "id": "kl-process-15",
      "title": "Next Number: 15 > 7 (Replace Root)",
      "tag": "SWAP",
      "body": [
        "Inspect final number: 15. Compare with root: 15 > 7 is True!",
        "Pop root 7 and insert 15. Sift down 15: compare with children 10 and 20. Smaller child is 10. Swap 15 with 10.",
        "Final Min-Heap: [10, 15, 20]."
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
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "15",
              "left": null,
              "right": null
            },
            {
              "val": "20",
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
          "label": "Candidate",
          "value": "15"
        },
        {
          "label": "Evicted Min",
          "value": "7"
        },
        {
          "label": "New Root",
          "value": "10",
          "highlight": true
        }
      ]
    },
    {
      "id": "kl-result",
      "title": "Stream Finished: Extract Top 3 Elements",
      "tag": "VISIT",
      "body": [
        "The stream is exhausted. The elements residing in our min-heap are strictly the 3 largest: [10, 15, 20].",
        "The k-th largest element is directly available at the root: 10."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "15",
              "left": null,
              "right": null
            },
            {
              "val": "20",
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
          "label": "Top 3 Largest",
          "value": "[10, 15, 20]",
          "highlight": true
        },
        {
          "label": "3rd Largest",
          "value": "10 (at root)"
        },
        {
          "label": "Heap Size",
          "value": "3"
        }
      ]
    },
    {
      "id": "kl-summary",
      "title": "Complexity & Optimal Scaling",
      "tag": "DONE",
      "body": [
        "Using a min-heap of size k runs in O(n log k) time and O(k) memory — vastly superior to sorting the entire array which costs O(n log n) time and O(n) space when n >> k.",
        "Common Pitfall: Using a Max-Heap instead of a Min-Heap. A max-heap requires holding all n elements (O(n log n)), whereas a min-heap keeps memory strictly bounded to k."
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
              "val": "10",
              "left": 1,
              "right": 2
            },
            {
              "val": "15",
              "left": null,
              "right": null
            },
            {
              "val": "20",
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
          "label": "Time Complexity",
          "value": "O(n log k)"
        },
        {
          "label": "Space Complexity",
          "value": "O(k) memory",
          "highlight": true
        },
        {
          "label": "Advantage",
          "value": "Processes infinite streams"
        }
      ]
    }
  ]
};

export default lesson;
