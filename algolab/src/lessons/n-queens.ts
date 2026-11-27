import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "n-queens",
  "chapterId": 11,
  "lessonIdx": 2,
  "totalInChapter": 4,
  "title": "N-Queens",
  "insightLabel": "Backtracking Chessboard",
  "pseudocode": [
    "function solveNQueens(row, board, n):",
    "    if row == n:",
    "        solutions.add(board.copy())",
    "        return",
    "    for col from 0 to n - 1:",
    "        if isSafe(row, col, board):",
    "            board[row][col] = \"Q\"",
    "            solveNQueens(row + 1, board, n)",
    "            board[row][col] = \".\" // Backtrack"
  ],
  "steps": [
    {
      "id": "nq-goal",
      "title": "Goal & 4×4 Chessboard Constraints",
      "tag": "SETUP",
      "body": [
        "The N-Queens problem asks: place N chess queens on an N×N board such that no two queens attack each other.",
        "Queens attack along the same row, column, or diagonal. Since each row must contain exactly one queen, we place one queen per row from row 0 to N-1, checking for column and diagonal safety."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              ".",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ]
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "Board Size",
          "value": "4×4"
        },
        {
          "label": "Queens to Place",
          "value": "4"
        },
        {
          "label": "Total States",
          "value": "4^4 = 256"
        }
      ]
    },
    {
      "id": "nq-place-row0",
      "title": "Row 0: Place Queen at Col 1",
      "tag": "VISIT",
      "body": [
        "Placing Queen at (0, 0) leads to an early dead end at row 2 where all columns are attacked.",
        "We now explore placing Queen at row 0, column 1: Q at (0, 1).",
        "Columns 0, 2, 3 in future rows are available, barring diagonal attacks."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              ".",
              "Q",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Row 0 Placed",
          "value": "Col 1"
        },
        {
          "label": "Current Queen",
          "value": "(0, 1)",
          "highlight": true
        }
      ]
    },
    {
      "id": "nq-place-row1",
      "title": "Row 1: Check Safety & Place at Col 3",
      "tag": "VISIT",
      "body": [
        "Check Row 1 positions:",
        "• (1, 0): attacked diagonally by (0, 1). UNSAFE.",
        "• (1, 1): attacked vertically by (0, 1). UNSAFE.",
        "• (1, 2): attacked diagonally by (0, 1). UNSAFE.",
        "• (1, 3): SAFE! No vertical or diagonal clash with (0, 1). Place Q at (1, 3)."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              ".",
              "Q",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "Q"
            ],
            [
              ".",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ],
            [
              1,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Row 1 Placed",
          "value": "Col 3"
        },
        {
          "label": "Active Queens",
          "value": "2"
        }
      ]
    },
    {
      "id": "nq-place-row2",
      "title": "Row 2: Check Safety & Place at Col 0",
      "tag": "VISIT",
      "body": [
        "Check Row 2 positions:",
        "• (2, 0): Col 0 is free; diagonals (2,0)-(0,1) and (2,0)-(1,3) do not clash! SAFE!",
        "Place Queen at (2, 0). Advance recursion to Row 3."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              ".",
              "Q",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "Q"
            ],
            [
              "Q",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "."
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ],
            [
              1,
              3
            ],
            [
              2,
              0
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Row 2 Placed",
          "value": "Col 0"
        },
        {
          "label": "Active Queens",
          "value": "3"
        }
      ]
    },
    {
      "id": "nq-place-row3",
      "title": "Row 3: Find Safe Cell at Col 2",
      "tag": "VISIT",
      "body": [
        "Check Row 3 positions:",
        "• (3, 0): Col 0 clash with (2, 0).",
        "• (3, 1): Col 1 clash with (0, 1), and diagonal with (2, 0).",
        "• (3, 2): Col 2 is free; diagonals with (0,1), (1,3), (2,0) are all clear! SAFE!",
        "Place Queen at (3, 2)."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              ".",
              "Q",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "Q"
            ],
            [
              "Q",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              "Q",
              "."
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ],
            [
              1,
              3
            ],
            [
              2,
              0
            ],
            [
              3,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Row 3 Placed",
          "value": "Col 2",
          "highlight": true
        },
        {
          "label": "Active Queens",
          "value": "4"
        }
      ]
    },
    {
      "id": "nq-solution",
      "title": "Valid Solution Found: [1, 3, 0, 2]",
      "tag": "FOUND",
      "body": [
        "All 4 rows have queens placed with 0 conflicts! We reached row == 4, proving [1, 3, 0, 2] is a globally valid placement.",
        "By symmetry, reflecting across the vertical axis gives the second valid solution for 4×4: [2, 0, 3, 1]."
      ],
      "pseudoLines": [
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              ".",
              "Q",
              ".",
              "."
            ],
            [
              ".",
              ".",
              ".",
              "Q"
            ],
            [
              "Q",
              ".",
              ".",
              "."
            ],
            [
              ".",
              ".",
              "Q",
              "."
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ],
            [
              1,
              3
            ],
            [
              2,
              0
            ],
            [
              3,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Solution 1",
          "value": "[1, 3, 0, 2]",
          "highlight": true
        },
        {
          "label": "Total 4×4 Solutions",
          "value": "2"
        }
      ]
    },
    {
      "id": "nq-done",
      "title": "Complexity & Diagonal Bitmask Optimization",
      "tag": "DONE",
      "body": [
        "Time Complexity: Upper bounded by O(N!), because each row places a queen in a decreasing number of safe columns.",
        "Space Complexity: O(N) auxiliary space for recursion stack and safety arrays.",
        "Optimization: Instead of scanning previous rows in O(N) per check, three bitmasks (cols, diag1, diag2) allow O(1) safety checks using bitwise operations."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "Sol 1: [1,3,0,2]",
            "Sol 2: [2,0,3,1]"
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
          "value": "O(N!)"
        },
        {
          "label": "Safety Check",
          "value": "O(1) with bitmasks"
        },
        {
          "label": "Pruning Factor",
          "value": "> 95% of state tree",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
