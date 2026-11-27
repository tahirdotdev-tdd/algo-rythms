import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "big-o-notation",
  "chapterId": 1,
  "lessonIdx": 1,
  "totalInChapter": 4,
  "title": "Big-O Notation",
  "insightLabel": "Complexity Metrics",
  "pseudocode": [
    "function measureOperations(arr, target):",
    "  // O(1) Constant Time Access",
    "  first = arr[0]",
    "",
    "  // O(log n) Logarithmic Binary Search",
    "  lo = 0; hi = arr.length - 1",
    "  while lo <= hi:",
    "    mid = (lo + hi) / 2",
    "    if arr[mid] == target: return mid",
    "    if arr[mid] < target:  lo = mid + 1",
    "    else:                  hi = mid - 1",
    "",
    "  // O(n) Linear Scan",
    "  for i = 0 to arr.length - 1:",
    "    if arr[i] == target: return i",
    "",
    "  // O(n^2) Quadratic Nested Loops",
    "  for i = 0 to arr.length - 1:",
    "    for j = 0 to arr.length - 1:",
    "      compare(arr[i], arr[j])"
  ],
  "steps": [
    {
      "id": "bigo-goal",
      "title": "Goal & Sample Input: Comparing Growth",
      "tag": "SETUP",
      "body": [
        "Big-O notation quantifies how an algorithm's runtime or space scales as the input size n grows toward infinity. We measure fundamental operations rather than hardware-dependent clock seconds.",
        "We evaluate four algorithms on a concrete sample array of size n = 4: [10, 20, 30, 40] with search target 30."
      ],
      "pseudoLines": [
        1
      ],
      "diagramState": {
        "type": "bigo",
        "data": {
          "complexity": "O(1)",
          "n": 4
        }
      },
      "insightValues": [
        {
          "label": "Sample Input Size (n)",
          "value": "4"
        },
        {
          "label": "Search Target",
          "value": "30"
        }
      ]
    },
    {
      "id": "bigo-o1",
      "title": "O(1) Constant Time: Direct Array Index",
      "tag": "VISIT",
      "body": [
        "An operation is O(1) when its execution time is invariant to input size. Reading arr[0] calculates address base + 0 * sizeof(int) in a single CPU cycle.",
        "Whether n is 4 or 4,000,000, accessing an element by index always executes exactly 1 operation."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "bigo",
        "data": {
          "complexity": "O(1)",
          "n": 4
        }
      },
      "insightValues": [
        {
          "label": "Target",
          "value": "arr[0]"
        },
        {
          "label": "Operations Taken",
          "value": "1",
          "highlight": true
        },
        {
          "label": "Scaling for n=10^6",
          "value": "1 operation"
        }
      ]
    },
    {
      "id": "bigo-ologn",
      "title": "O(log n) Logarithmic: Binary Search",
      "tag": "COMPARE",
      "body": [
        "An O(log n) algorithm halves the remaining search space at every step. On our sorted 4-element array, checking mid=1 (val 20 < 30) eliminates the lower half in step 1.",
        "In step 2, checking mid=2 (val 30 == 30) finds the target. For n = 4, log2(4) = 2 comparisons maximum."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8,
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "bigo",
        "data": {
          "complexity": "O(log n)",
          "n": 4
        }
      },
      "insightValues": [
        {
          "label": "Halving Steps (log2 4)",
          "value": "2",
          "highlight": true
        },
        {
          "label": "Operations Taken",
          "value": "2"
        },
        {
          "label": "Scaling for n=10^6",
          "value": "~20 operations"
        }
      ]
    },
    {
      "id": "bigo-on",
      "title": "O(n) Linear Time: Single Loop Scan",
      "tag": "COMPARE",
      "body": [
        "An O(n) algorithm executes work directly proportional to n. Finding an element in an unsorted list inspects elements one by one from index 0 to n - 1.",
        "In the worst case where the target is at the end or absent, all n = 4 elements must be checked. Doubling n doubles the operations."
      ],
      "pseudoLines": [
        13,
        14,
        15
      ],
      "diagramState": {
        "type": "bigo",
        "data": {
          "complexity": "O(n)",
          "n": 4
        }
      },
      "insightValues": [
        {
          "label": "Array Size (n)",
          "value": "4"
        },
        {
          "label": "Max Checks",
          "value": "4",
          "highlight": true
        },
        {
          "label": "Scaling for n=10^6",
          "value": "1,000,000 operations"
        }
      ]
    },
    {
      "id": "bigo-on2",
      "title": "O(n^2) Quadratic Time: Nested Comparisons",
      "tag": "COMPARE",
      "body": [
        "Quadratic algorithms perform an inner loop of size n for each iteration of an outer loop of size n. For n = 4, this executes 4 x 4 = 16 operations.",
        "If n grows to 1,000, operations jump to 1,000,000. Quadratic algorithms like Bubble Sort become unusable for large datasets."
      ],
      "pseudoLines": [
        17,
        18,
        19,
        20
      ],
      "diagramState": {
        "type": "bigo",
        "data": {
          "complexity": "O(n²)",
          "n": 4
        }
      },
      "insightValues": [
        {
          "label": "Outer Loops x Inner",
          "value": "4 x 4"
        },
        {
          "label": "Total Operations",
          "value": "16",
          "highlight": true
        },
        {
          "label": "Scaling for n=10^3",
          "value": "1,000,000 operations"
        }
      ]
    },
    {
      "id": "bigo-comparison",
      "title": "Comparing Growth Rates Side-by-Side",
      "tag": "COMPARE",
      "body": [
        "Notice how growth rates diverge as n increases: O(1) stays flat at 1; O(log n) rises gently; O(n) grows steadily; and O(n^2) explodes.",
        "Algorithm selection determines feasibility: a task taking 1 millisecond with O(n) could take 11 days with O(n^2) at n = 10^6."
      ],
      "pseudoLines": [
        2,
        5,
        13,
        17
      ],
      "diagramState": {
        "type": "bigo",
        "data": {
          "complexity": "O(n)",
          "n": 4
        }
      },
      "insightValues": [
        {
          "label": "O(1) at n=16",
          "value": "1"
        },
        {
          "label": "O(log n) at n=16",
          "value": "4"
        },
        {
          "label": "O(n) at n=16",
          "value": "16"
        },
        {
          "label": "O(n^2) at n=16",
          "value": "256",
          "highlight": true
        }
      ]
    },
    {
      "id": "bigo-conclusion",
      "title": "Key Rules & Common Pitfalls",
      "tag": "DONE",
      "body": [
        "Rule 1: Drop constant coefficients (3n + 5 becomes O(n)). Rule 2: Keep only the dominant term (n^2 + 100n becomes O(n^2)).",
        "Common pitfall: Confusing worst-case O(n) with average-case Theta(n), or ignoring space complexity when optimizing runtime."
      ],
      "pseudoLines": [
        1,
        21
      ],
      "diagramState": {
        "type": "bigo",
        "data": {
          "complexity": "O(1)",
          "n": 4
        }
      },
      "insightValues": [
        {
          "label": "Dominant Term Rule",
          "value": "Keep largest power"
        },
        {
          "label": "Constant Rule",
          "value": "Drop multipliers"
        },
        {
          "label": "Space vs Time",
          "value": "Analyze both",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
