import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "ternary-search",
  "chapterId": 9,
  "lessonIdx": 8,
  "totalInChapter": 8,
  "title": "Ternary Search",
  "insightLabel": "Trisection & Unimodal Optimization",
  "pseudocode": [
    "function ternarySearch(arr, target, low, high):",
    "    if low > high: return -1",
    "    m1 = low + floor((high - low) / 3)",
    "    m2 = high - floor((high - low) / 3)",
    "    if arr[m1] == target: return m1",
    "    if arr[m2] == target: return m2",
    "    if target < arr[m1]: return ternarySearch(arr, target, low, m1 - 1)",
    "    elif target > arr[m2]: return ternarySearch(arr, target, m2 + 1, high)",
    "    else: return ternarySearch(arr, target, m1 + 1, m2 - 1)"
  ],
  "steps": [
    {
      "id": "ts-goal",
      "title": "Goal & Sample Input: Trisection with Two Midpoints",
      "tag": "SETUP",
      "body": [
        "Ternary Search divides the search interval into three equal parts using two midpoints: m1 = low + (high-low)/3 and m2 = high - (high-low)/3.",
        "Sorted array of 10 elements: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56]. Target = 35."
      ],
      "pseudoLines": [
        1,
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            5,
            9,
            14,
            21,
            28,
            35,
            42,
            49,
            56
          ],
          "highlighted": [
            3,
            6
          ],
          "pointers": [
            {
              "index": 0,
              "label": "low=0"
            },
            {
              "index": 3,
              "label": "m1"
            },
            {
              "index": 6,
              "label": "m2"
            },
            {
              "index": 9,
              "label": "high=9"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Array Size",
          "value": "10"
        },
        {
          "label": "Target",
          "value": "35"
        },
        {
          "label": "Two Midpoints",
          "value": "m1 and m2",
          "highlight": true
        }
      ]
    },
    {
      "id": "ts-calc-mids-1",
      "title": "Calculate m1=3 (Val 14) and m2=6 (Val 35)",
      "tag": "COMPARE",
      "body": [
        "low = 0, high = 9. delta = floor(9 / 3) = 3.",
        "m1 = 0 + 3 = 3 (arr[3] = 14).",
        "m2 = 9 - 3 = 6 (arr[6] = 35).",
        "Check arr[m1]: 14 == 35 is False.",
        "Check arr[m2]: 35 == 35 is True! Target found immediately at m2!"
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            5,
            9,
            14,
            21,
            28,
            35,
            42,
            49,
            56
          ],
          "highlighted": [
            6
          ],
          "pointers": [
            {
              "index": 3,
              "label": "m1=14"
            },
            {
              "index": 6,
              "label": "FOUND (m2=35)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "arr[m1]",
          "value": "14"
        },
        {
          "label": "arr[m2]",
          "value": "35 == target!",
          "highlight": true
        },
        {
          "label": "Result Index",
          "value": "6"
        }
      ]
    },
    {
      "id": "ts-three-way-partition",
      "title": "The 3 Partitions Concept",
      "tag": "VISIT",
      "body": [
        "If target had not been at m1 or m2, the search space would discard 2/3 of the elements:",
        "1. If target < arr[m1]: search left segment [low ... m1-1].",
        "2. If target > arr[m2]: search right segment [m2+1 ... high].",
        "3. Otherwise: search middle segment [m1+1 ... m2-1]."
      ],
      "pseudoLines": [
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            5,
            9,
            14,
            21,
            28,
            35,
            42,
            49,
            56
          ],
          "highlighted": [
            0,
            1,
            2,
            4,
            5,
            7,
            8,
            9
          ],
          "pointers": [
            {
              "index": 1,
              "label": "Left"
            },
            {
              "index": 4,
              "label": "Mid"
            },
            {
              "index": 8,
              "label": "Right"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Segment 1 (Left)",
          "value": "indices 0..2"
        },
        {
          "label": "Segment 2 (Mid)",
          "value": "indices 4..5"
        },
        {
          "label": "Segment 3 (Right)",
          "value": "indices 7..9",
          "highlight": true
        }
      ]
    },
    {
      "id": "ts-binary-vs-ternary",
      "title": "Comparison: Why Binary Search Beats Ternary Search on Arrays",
      "tag": "COMPARE",
      "body": [
        "A common misconception is that dividing into 3 parts is faster than 2 parts.",
        "Binary Search: log2(n) iterations, 1 comparison per step = 1.0 * log2(n) comparisons.",
        "Ternary Search: log3(n) iterations, BUT 2 comparisons per step! Total comparisons = 2 * log3(n) = 2 * (log2(n) / log2(3)) ≈ 1.26 * log2(n).",
        "Binary search requires ~26% FEWER comparisons than ternary search on arrays!"
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            5,
            9,
            14,
            21,
            28,
            35,
            42,
            49,
            56
          ],
          "highlighted": [
            3,
            6
          ]
        }
      },
      "insightValues": [
        {
          "label": "Binary Search Comparisons",
          "value": "1.00 * log2(n)",
          "highlight": true
        },
        {
          "label": "Ternary Search Comparisons",
          "value": "1.26 * log2(n)"
        },
        {
          "label": "Winner on Arrays",
          "value": "Binary Search (~26% faster)"
        }
      ]
    },
    {
      "id": "ts-true-power-unimodal",
      "title": "The Real Power: Unimodal Peak / Valley Optimization",
      "tag": "VISIT",
      "body": [
        "Where does Ternary Search truly shine? In finding the maximum or minimum of a continuous UNIMODAL function f(x) (strictly increasing then strictly decreasing).",
        "Binary search cannot be used on unimodal functions because derivative slope comparisons are unavailable, but Ternary Search finds the peak in O(log3(range)) evaluations!"
      ],
      "pseudoLines": [
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            5,
            9,
            14,
            21,
            28,
            35,
            42,
            49,
            56
          ],
          "highlighted": [
            6
          ],
          "pointers": [
            {
              "index": 6,
              "label": "Peak f(x)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Primary Application",
          "value": "Unimodal Function Optimization",
          "highlight": true
        },
        {
          "label": "Function Type",
          "value": "Parabolas & Convex/Concave Curves"
        }
      ]
    },
    {
      "id": "ts-summary",
      "title": "Complexity & Key Takeaways",
      "tag": "DONE",
      "body": [
        "Time: O(log3 n). Space: O(1) iterative or O(log n) recursive call stack.",
        "Summary Rule: Use Binary Search for monotone / sorted discrete arrays. Use Ternary Search for finding extreme values (peaks/valleys) of unimodal continuous mathematical functions."
      ],
      "pseudoLines": [
        1,
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            5,
            9,
            14,
            21,
            28,
            35,
            42,
            49,
            56
          ],
          "highlighted": [
            6
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(log3 n)"
        },
        {
          "label": "On Arrays",
          "value": "Prefer Binary Search"
        },
        {
          "label": "On Functions",
          "value": "Ternary Search is Gold Standard",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
