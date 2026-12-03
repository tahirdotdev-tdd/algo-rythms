import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "permutations",
  "chapterId": 11,
  "lessonIdx": 4,
  "totalInChapter": 4,
  "title": "Permutations & Combinations",
  "insightLabel": "Recursive In-Place Swapping",
  "pseudocode": [
    "function permute(nums, start):",
    "    if start == nums.length:",
    "        result.append(nums.copy())",
    "        return",
    "    for i from start to nums.length - 1:",
    "        swap(nums[start], nums[i])    // 1. Choose prefix",
    "        permute(nums, start + 1)       // 2. Recurse suffix",
    "        swap(nums[start], nums[i])    // 3. Backtrack (restore)"
  ],
  "steps": [
    {
      "id": "perm-goal",
      "title": "Goal & Sample Input: Permute [1, 2, 3]",
      "tag": "SETUP",
      "body": [
        "A permutation is an ordered arrangement of elements. For an array of n distinct elements, there are exactly n! unique permutations.",
        "Sample input: [1, 2, 3] (n = 3, yielding 3! = 6 permutations).",
        "In-place swapping algorithm: fix the element at index start by swapping it with each element from start to n - 1, recurse on start + 1, and swap back to restore the original order."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            3
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "start = 0"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Input",
          "value": "[1, 2, 3]"
        },
        {
          "label": "Total Permutations",
          "value": "3! = 6"
        },
        {
          "label": "Current Start",
          "value": "0"
        }
      ]
    },
    {
      "id": "perm-p1",
      "title": "Permutation 1: [1, 2, 3] (start=0, swap(0,0))",
      "tag": "SWAP",
      "body": [
        "At start = 0: swap(0, 0) keeps 1 at the front. Recurse with start = 1.",
        "At start = 1: swap(1, 1) keeps 2 at index 1. Recurse with start = 2.",
        "At start = 2: swap(2, 2) keeps 3. Recurse with start = 3 == length -> Base Case!",
        "Yield Permutation 1: [1, 2, 3]."
      ],
      "pseudoLines": [
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            2,
            3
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
          "label": "Permutation 1",
          "value": "[1, 2, 3]",
          "highlight": true
        },
        {
          "label": "Count",
          "value": "1 of 6"
        }
      ]
    },
    {
      "id": "perm-p2",
      "title": "Permutation 2: [1, 3, 2] (swap(1,2))",
      "tag": "SWAP",
      "body": [
        "Backtrack to start = 1: loop advances to i = 2.",
        "Swap nums[1] and nums[2]: array becomes [1, 3, 2]. Recurse with start = 2.",
        "Base case reached: Yield Permutation 2: [1, 3, 2].",
        "Backtrack: swap nums[1] and nums[2] back to restore [1, 2, 3]."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            3,
            2
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "index": 1,
              "label": "swap"
            },
            {
              "index": 2,
              "label": "swap"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Permutation 2",
          "value": "[1, 3, 2]",
          "highlight": true
        },
        {
          "label": "Count",
          "value": "2 of 6"
        }
      ]
    },
    {
      "id": "perm-p3",
      "title": "Permutations 3 & 4: Prefix 2 (swap(0,1))",
      "tag": "SWAP",
      "body": [
        "Backtrack to start = 0: advance loop to i = 1.",
        "Swap nums[0] and nums[1]: array becomes [2, 1, 3]. Recurse with start = 1.",
        "Under prefix 2, we generate Permutation 3: [2, 1, 3] and Permutation 4: [2, 3, 1].",
        "Backtrack: swap nums[0] and nums[1] back to restore [1, 2, 3]."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            2,
            1,
            3
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 0,
              "label": "prefix 2"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Permutation 3",
          "value": "[2, 1, 3]"
        },
        {
          "label": "Permutation 4",
          "value": "[2, 3, 1]",
          "highlight": true
        }
      ]
    },
    {
      "id": "perm-p5",
      "title": "Permutations 5 & 6: Prefix 3 (swap(0,2))",
      "tag": "SWAP",
      "body": [
        "Backtrack to start = 0: advance loop to i = 2.",
        "Swap nums[0] and nums[2]: array becomes [3, 2, 1]. Recurse with start = 1.",
        "Generates Permutation 5: [3, 2, 1] and Permutation 6: [3, 1, 2].",
        "Backtrack: swap nums[0] and nums[2] back to restore original array [1, 2, 3]."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            3,
            2,
            1
          ],
          "highlighted": [
            0,
            2
          ],
          "pointers": [
            {
              "index": 0,
              "label": "prefix 3"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Permutation 5",
          "value": "[3, 2, 1]"
        },
        {
          "label": "Permutation 6",
          "value": "[3, 1, 2]",
          "highlight": true
        }
      ]
    },
    {
      "id": "perm-summary",
      "title": "All 6 Permutations Generated",
      "tag": "FOUND",
      "body": [
        "Full set of generated permutations:",
        "1. [1, 2, 3]",
        "2. [1, 3, 2]",
        "3. [2, 1, 3]",
        "4. [2, 3, 1]",
        "5. [3, 2, 1]",
        "6. [3, 1, 2]",
        "In-place swapping modified only one shared array in memory, avoiding allocations at each tree node."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,2,3]",
            "[1,3,2]",
            "[2,1,3]",
            "[2,3,1]",
            "[3,2,1]",
            "[3,1,2]"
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
          "label": "Total Generated",
          "value": "6 / 6",
          "highlight": true
        },
        {
          "label": "Duplicates",
          "value": "0"
        }
      ]
    },
    {
      "id": "perm-done",
      "title": "Complexity & Combinations vs Permutations",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(n × n!) — there are n! leaf states and copying each to the results list takes O(n) time.",
        "Space Complexity: O(n) recursion call stack depth.",
        "Distinction: Permutations care about order (AB != BA). Combinations do not care about order (AB == BA, choosing k items from n has nCk = n! / (k!(n-k)!) possibilities)."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "P(n) = n!",
            "C(n,k) = n!/(k!(n-k)!)"
          ],
          "highlighted": [
            0,
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n × n!)"
        },
        {
          "label": "Space Complexity",
          "value": "O(n) auxiliary"
        }
      ]
    }
  ]
};

export default lesson;
