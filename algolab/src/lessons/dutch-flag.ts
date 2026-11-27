import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "dutch-flag",
  "chapterId": 2,
  "lessonIdx": 10,
  "totalInChapter": 10,
  "title": "Dutch National Flag",
  "insightLabel": "Three-Way Partition State",
  "pseudocode": [
    "function sortColors(arr):",
    "    low = 0, mid = 0, high = arr.length - 1",
    "    while mid <= high:",
    "        if arr[mid] == 0:",
    "            swap(arr[low], arr[mid])",
    "            low++; mid++",
    "        else if arr[mid] == 1:",
    "            mid++",
    "        else: // arr[mid] == 2",
    "            swap(arr[mid], arr[high])",
    "            high--"
  ],
  "steps": [
    {
      "id": "dnf-setup",
      "title": "Goal & Sample Input: 3-Way Partition",
      "tag": "SETUP",
      "body": [
        "Dijkstra's Dutch National Flag algorithm partitions an array containing three distinct keys (0, 1, 2) in a single pass with O(1) space.",
        "We sort [2, 0, 2, 1, 1, 0] using three pointers: low = 0 (boundary of 0s), mid = 0 (current unexamined), high = 5 (boundary of 2s)."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            0,
            2,
            1,
            1,
            0
          ],
          "highlighted": [
            0,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "low & mid (0)"
            },
            {
              "index": 5,
              "label": "high (5)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "low",
          "value": "0"
        },
        {
          "label": "mid",
          "value": "0"
        },
        {
          "label": "high",
          "value": "5"
        },
        {
          "label": "arr[mid]",
          "value": "2"
        }
      ]
    },
    {
      "id": "dnf-swap-1",
      "title": "Iteration 1: arr[mid]=2 -> Swap with high",
      "tag": "SWAP",
      "body": [
        "arr[mid] is 2. Swap arr[mid] with arr[high] (swap 2 with 0), then decrement high to 4.",
        "Do not increment mid yet, because the element swapped from high (0) has not been examined."
      ],
      "pseudoLines": [
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            2,
            1,
            1,
            2
          ],
          "highlighted": [
            0,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "mid (0)"
            },
            {
              "index": 4,
              "label": "high (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Swapped",
          "value": "arr[0] with arr[5]"
        },
        {
          "label": "Array",
          "value": "[0, 0, 2, 1, 1, 2]",
          "highlight": true
        },
        {
          "label": "high",
          "value": "4"
        }
      ]
    },
    {
      "id": "dnf-swap-2",
      "title": "Iteration 2: arr[mid]=0 -> Swap with low",
      "tag": "SWAP",
      "body": [
        "arr[mid] is 0. Swap arr[low] with arr[mid] (both index 0).",
        "Advance both pointers: low = 1, mid = 1."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            2,
            1,
            1,
            2
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 1,
              "label": "low & mid (1)"
            },
            {
              "index": 4,
              "label": "high (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "low",
          "value": "1"
        },
        {
          "label": "mid",
          "value": "1"
        },
        {
          "label": "arr[mid]",
          "value": "0"
        }
      ]
    },
    {
      "id": "dnf-swap-3",
      "title": "Iteration 3: arr[mid]=0 -> Swap with low",
      "tag": "SWAP",
      "body": [
        "arr[mid] is 0. Swap arr[low] with arr[mid] (both index 1).",
        "Advance both: low = 2, mid = 2. All elements before low are now confirmed 0s."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            2,
            1,
            1,
            2
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 2,
              "label": "low & mid (2)"
            },
            {
              "index": 4,
              "label": "high (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "low",
          "value": "2"
        },
        {
          "label": "mid",
          "value": "2"
        },
        {
          "label": "Zero Partition",
          "value": "[0, 0]",
          "highlight": true
        }
      ]
    },
    {
      "id": "dnf-swap-4",
      "title": "Iteration 4: arr[mid]=2 -> Swap with high",
      "tag": "SWAP",
      "body": [
        "arr[mid] is 2. Swap arr[mid] with arr[high] (swap 2 at index 2 with 1 at index 4).",
        "Decrement high to 3. Array becomes [0, 0, 1, 1, 2, 2]."
      ],
      "pseudoLines": [
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            1,
            1,
            2,
            2
          ],
          "highlighted": [
            2,
            4
          ],
          "pointers": [
            {
              "index": 2,
              "label": "mid (2)"
            },
            {
              "index": 3,
              "label": "high (3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Swapped",
          "value": "arr[2] (2) <-> arr[4] (1)"
        },
        {
          "label": "high",
          "value": "3"
        },
        {
          "label": "Array",
          "value": "[0, 0, 1, 1, 2, 2]"
        }
      ]
    },
    {
      "id": "dnf-move-5",
      "title": "Iteration 5: arr[mid]=1 -> Advance mid",
      "tag": "MOVE",
      "body": [
        "arr[mid] is 1. 1s naturally belong in the middle section.",
        "Simply increment mid to 3 without swapping."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            1,
            1,
            2,
            2
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "low (2)"
            },
            {
              "index": 3,
              "label": "mid & high (3)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "arr[mid]",
          "value": "1"
        },
        {
          "label": "mid",
          "value": "3"
        },
        {
          "label": "Action",
          "value": "mid++"
        }
      ]
    },
    {
      "id": "dnf-move-6",
      "title": "Iteration 6: arr[mid]=1 -> mid exceeds high",
      "tag": "MOVE",
      "body": [
        "arr[mid] is 1 at index 3. Increment mid to 4.",
        "Now mid > high (4 > 3). The loop while mid <= high terminates. Every single element is partitioned."
      ],
      "pseudoLines": [
        3,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            1,
            1,
            2,
            2
          ],
          "highlighted": [
            2,
            3
          ],
          "pointers": [
            {
              "index": 3,
              "label": "high (3)"
            },
            {
              "index": 4,
              "label": "mid (4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "mid > high",
          "value": "4 > 3 (Terminates)",
          "highlight": true
        },
        {
          "label": "Partition Complete",
          "value": "true"
        }
      ]
    },
    {
      "id": "dnf-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "The array is sorted into [0, 0, 1, 1, 2, 2] in a single pass. Dijkstra's Dutch National Flag algorithm achieves O(n) runtime and O(1) in-place auxiliary space.",
        "Common Pitfall: Incrementing mid after swapping with high. The element swapped from high is unexamined and could be a 0, 1, or 2; incrementing mid would skip evaluating it."
      ],
      "pseudoLines": [
        3,
        4,
        7,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            1,
            1,
            2,
            2
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Final Array",
          "value": "[0, 0, 1, 1, 2, 2]",
          "highlight": true
        },
        {
          "label": "Time Complexity",
          "value": "O(n) single pass"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) in-place"
        }
      ]
    }
  ]
};

export default lesson;
