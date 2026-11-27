import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "binary-search-arrays",
  "chapterId": 2,
  "lessonIdx": 8,
  "totalInChapter": 10,
  "title": "Binary Search on Arrays",
  "insightLabel": "Search Bounds & Midpoint",
  "pseudocode": [
    "function binarySearch(arr, target):",
    "    lo = 0, hi = arr.length - 1",
    "    while lo <= hi:",
    "        mid = lo + (hi - lo) / 2",
    "        if arr[mid] == target:",
    "            return mid",
    "        else if arr[mid] < target:",
    "            lo = mid + 1 // search right",
    "        else:",
    "            hi = mid - 1 // search left",
    "    return -1"
  ],
  "steps": [
    {
      "id": "bs-setup",
      "title": "Goal & Sample Input: Find Target 42",
      "tag": "SETUP",
      "body": [
        "Binary search locates an element in a sorted array by halving the remaining search space at every step.",
        "We search for target = 42 in sorted 8-element array [4, 9, 15, 21, 34, 42, 57, 68]. Initial bounds: lo = 0, hi = 7."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            9,
            15,
            21,
            34,
            42,
            57,
            68
          ],
          "highlighted": [
            0,
            7
          ],
          "pointers": [
            {
              "index": 0,
              "label": "lo (0)"
            },
            {
              "index": 7,
              "label": "hi (7)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target",
          "value": "42"
        },
        {
          "label": "Initial lo",
          "value": "0"
        },
        {
          "label": "Initial hi",
          "value": "7"
        },
        {
          "label": "Elements in Range",
          "value": "8"
        }
      ]
    },
    {
      "id": "bs-iter1-compare",
      "title": "Iteration 1: mid = 3 (val 21) < 42",
      "tag": "COMPARE",
      "body": [
        "Calculate midpoint: mid = 0 + (7 - 0) / 2 = 3. arr[3] = 21.",
        "Compare arr[mid] with target: 21 < 42. Target is strictly larger than the midpoint."
      ],
      "pseudoLines": [
        3,
        4,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            9,
            15,
            21,
            34,
            42,
            57,
            68
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "index": 0,
              "label": "lo"
            },
            {
              "index": 3,
              "label": "mid (21)"
            },
            {
              "index": 7,
              "label": "hi"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "mid Index",
          "value": "3"
        },
        {
          "label": "arr[mid]",
          "value": "21"
        },
        {
          "label": "Status",
          "value": "21 < 42 (Search Right)",
          "highlight": true
        }
      ]
    },
    {
      "id": "bs-iter1-move",
      "title": "Halve Space: lo = mid + 1 = 4",
      "tag": "MOVE",
      "body": [
        "Because the array is sorted, no element at index 0..3 can equal 42. We eliminate the entire left half.",
        "Set lo = mid + 1 = 4. Remaining candidates are indices [4..7]."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            9,
            15,
            21,
            34,
            42,
            57,
            68
          ],
          "highlighted": [
            4,
            5,
            6,
            7
          ],
          "pointers": [
            {
              "index": 4,
              "label": "lo (4)"
            },
            {
              "index": 7,
              "label": "hi (7)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Eliminated",
          "value": "Indices 0..3 (4 elements)"
        },
        {
          "label": "Remaining",
          "value": "Indices 4..7 (4 elements)",
          "highlight": true
        }
      ]
    },
    {
      "id": "bs-iter2-compare",
      "title": "Iteration 2: mid = 5 (val 42) == 42",
      "tag": "COMPARE",
      "body": [
        "Calculate new midpoint: mid = 4 + (7 - 4) / 2 = 5. arr[5] = 42.",
        "Compare arr[5] with target: 42 == 42! Match found on the second comparison."
      ],
      "pseudoLines": [
        3,
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            9,
            15,
            21,
            34,
            42,
            57,
            68
          ],
          "highlighted": [
            5
          ],
          "pointers": [
            {
              "index": 4,
              "label": "lo"
            },
            {
              "index": 5,
              "label": "mid (42)"
            },
            {
              "index": 7,
              "label": "hi"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "mid Index",
          "value": "5"
        },
        {
          "label": "arr[5]",
          "value": "42"
        },
        {
          "label": "Status",
          "value": "Match Found!",
          "highlight": true
        }
      ]
    },
    {
      "id": "bs-found",
      "title": "Target Found: Return Index 5",
      "tag": "FOUND",
      "body": [
        "Target 42 is confirmed at index 5. The function returns 5.",
        "Out of 8 total elements, binary search inspected exactly 2 elements."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            9,
            15,
            21,
            34,
            42,
            57,
            68
          ],
          "highlighted": [
            5
          ],
          "pointers": [
            {
              "index": 5,
              "label": "arr[5] = 42"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Result Index",
          "value": "5",
          "highlight": true
        },
        {
          "label": "Total Comparisons",
          "value": "2"
        },
        {
          "label": "Max Comparisons for n=8",
          "value": "3 (log2(8))"
        }
      ]
    },
    {
      "id": "bs-efficiency",
      "title": "Logarithmic Halving Power",
      "tag": "VISIT",
      "body": [
        "Each comparison divided the remaining candidate pool by 2: 8 -> 4 -> 2 -> 1.",
        "Even for an array with 1,000,000,000 items, binary search needs at most 30 comparisons."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            9,
            15,
            21,
            34,
            42,
            57,
            68
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "n = 8",
          "value": "3 steps"
        },
        {
          "label": "n = 10^6",
          "value": "20 steps"
        },
        {
          "label": "n = 10^9",
          "value": "30 steps",
          "highlight": true
        }
      ]
    },
    {
      "id": "bs-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Binary search guarantees O(log n) time and O(1) space on any randomly accessible sorted structure.",
        "Common Pitfall: Writing mid = (lo + hi) / 2 can result in integer overflow in 32-bit signed integers when lo + hi exceeds 2,147,483,647. Always use mid = lo + (hi - lo) / 2."
      ],
      "pseudoLines": [
        1,
        2,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            4,
            9,
            15,
            21,
            34,
            42,
            57,
            68
          ],
          "highlighted": [
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(log n)",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(1)"
        },
        {
          "label": "Overflow Guard",
          "value": "lo + (hi - lo) / 2"
        }
      ]
    }
  ]
};

export default lesson;
