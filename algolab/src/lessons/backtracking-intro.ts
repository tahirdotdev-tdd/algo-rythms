import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "backtracking-intro",
  "chapterId": 11,
  "lessonIdx": 1,
  "totalInChapter": 4,
  "title": "Backtracking Introduction",
  "insightLabel": "State Space Exploration",
  "pseudocode": [
    "function backtrack(path, choices):",
    "    if isComplete(path):",
    "        solutions.add(path.copy())",
    "        return",
    "    for choice in choices:",
    "        if isValid(choice, path):",
    "            path.push(choice)       // 1. Choose",
    "            backtrack(path, choices)// 2. Explore",
    "            path.pop()              // 3. Un-choose (Backtrack)"
  ],
  "steps": [
    {
      "id": "bt-goal",
      "title": "Goal & State Space: Binary Strings Without \"11\"",
      "tag": "SETUP",
      "body": [
        "Backtracking is an algorithmic paradigm that systematically explores a decision tree. When it detects that a partial candidate cannot possibly be extended to a valid solution, it abandons (\"prunes\") the branch and backtracks to try another candidate.",
        "Problem: Find all 3-digit binary sequences that contain no adjacent 1s. Choices at each step: append 0 or 1. If the previous digit was 1, appending 1 violates the constraint and must be pruned."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "?",
            "?",
            "?"
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "pos 0"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Current Path",
          "value": "[]"
        },
        {
          "label": "Target Length",
          "value": "3"
        },
        {
          "label": "Solutions Found",
          "value": "0"
        }
      ]
    },
    {
      "id": "bt-choose-0",
      "title": "Branch Left: Choose \"0\" at pos 0",
      "tag": "RECURSE",
      "body": [
        "At position 0, we choose \"0\". Path becomes [\"0\"].",
        "We recurse to position 1. Since previous digit is \"0\", both \"0\" and \"1\" are valid options."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "0",
            "?",
            "?"
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "pos 1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Current Path",
          "value": "[\"0\"]"
        },
        {
          "label": "Depth",
          "value": "1"
        }
      ]
    },
    {
      "id": "bt-explore-000",
      "title": "First Solution: [\"0\", \"0\", \"0\"]",
      "tag": "FOUND",
      "body": [
        "At position 1, choose \"0\" -> Path [\"0\", \"0\"]. Recurse to position 2.",
        "At position 2, choose \"0\" -> Path [\"0\", \"0\", \"0\"]. Length = 3, solution condition met!",
        "We record Solution 1: \"000\"."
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
            "0",
            "0",
            "0"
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
          "label": "Solution 1",
          "value": "\"000\"",
          "highlight": true
        },
        {
          "label": "Total Solutions",
          "value": "1"
        }
      ]
    },
    {
      "id": "bt-backtrack-001",
      "title": "Backtrack pos 2 & Find \"001\"",
      "tag": "POP",
      "body": [
        "Undo position 2: path.pop() reverts path to [\"0\", \"0\"].",
        "Try alternate choice at position 2: choose \"1\". Previous was \"0\", so no conflict! Path becomes [\"0\", \"0\", \"1\"]. Length = 3.",
        "We record Solution 2: \"001\"."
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
            "0",
            "0",
            "1"
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "alt choice"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Solution 2",
          "value": "\"001\"",
          "highlight": true
        },
        {
          "label": "Total Solutions",
          "value": "2"
        }
      ]
    },
    {
      "id": "bt-prune-011",
      "title": "Explore [\"0\", \"1\"] & Prune \"011\"",
      "tag": "COMPARE",
      "body": [
        "Backtrack to position 1: choose \"1\" -> Path [\"0\", \"1\"]. Recurse to position 2.",
        "At position 2, choice \"0\" gives Solution 3: \"010\".",
        "Next, candidate choice \"1\" violates the constraint (previous digit is \"1\")! isValid(\"1\", [\"0\", \"1\"]) evaluates to false. This branch is PRUNED immediately without recursing deeper."
      ],
      "pseudoLines": [
        6,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "0",
            "1",
            "0"
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "1 pruned!"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Pruned Branch",
          "value": "\"011\" (Conflict)",
          "highlight": true
        },
        {
          "label": "Solution 3",
          "value": "\"010\""
        }
      ]
    },
    {
      "id": "bt-right-branch",
      "title": "Backtrack to Root: Start With \"1\"",
      "tag": "RECURSE",
      "body": [
        "All branches under [\"0\"] are exhausted. Backtrack to root: path is empty.",
        "Now choose \"1\" at position 0: Path [\"1\"].",
        "At position 1: choice \"1\" is pruned! Choice \"0\" gives Path [\"1\", \"0\"].",
        "At position 2: choice \"0\" gives Solution 4: \"100\". Choice \"1\" gives Solution 5: \"101\"."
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
            "1",
            "0",
            "1"
          ],
          "highlighted": [
            0,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Solutions 4 & 5",
          "value": "\"100\", \"101\""
        },
        {
          "label": "Total Solutions",
          "value": "5"
        }
      ]
    },
    {
      "id": "bt-done",
      "title": "Result & Complexity",
      "tag": "DONE",
      "body": [
        "Complete Solution Set: {\"000\", \"001\", \"010\", \"100\", \"101\"} (5 solutions).",
        "Notice that the number of valid sequences of length n follows the Fibonacci recurrence F(n+2): for n = 3, F(5) = 5.",
        "Complexity: O(2^n) search space in the worst case, but pruning avoids evaluating doomed subtrees. Space complexity is O(n) stack memory for the recursion depth."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "000",
            "001",
            "010",
            "100",
            "101"
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Valid Count",
          "value": "5 of 8 strings"
        },
        {
          "label": "Pruned States",
          "value": "3 invalid paths",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(n) recursion stack"
        }
      ]
    }
  ]
};

export default lesson;
