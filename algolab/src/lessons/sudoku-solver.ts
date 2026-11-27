import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "sudoku-solver",
  "chapterId": 11,
  "lessonIdx": 3,
  "totalInChapter": 4,
  "title": "Sudoku Solver",
  "insightLabel": "Constraint Satisfaction",
  "pseudocode": [
    "function solveSudoku(grid):",
    "    empty = findEmptyCell(grid)",
    "    if empty is null: return true // Solved!",
    "    row, col = empty",
    "    for num from 1 to 4:",
    "        if isValid(grid, row, col, num):",
    "            grid[row][col] = num",
    "            if solveSudoku(grid): return true",
    "            grid[row][col] = 0 // Backtrack",
    "    return false"
  ],
  "steps": [
    {
      "id": "sud-goal",
      "title": "Goal: Solve 4×4 Mini Sudoku Grid",
      "tag": "SETUP",
      "body": [
        "Sudoku is a canonical Constraint Satisfaction Problem (CSP). Each row, column, and 2×2 subgrid must contain each digit from 1 to 4 exactly once.",
        "Initial grid has 6 given clues and 10 empty cells (represented by 0). Backtracking tries digits 1..4 in the first empty cell and recursively tests if a solution exists."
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
              1,
              0,
              3,
              0
            ],
            [
              0,
              0,
              0,
              2
            ],
            [
              3,
              0,
              0,
              0
            ],
            [
              0,
              4,
              0,
              1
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
          "label": "Grid Size",
          "value": "4×4"
        },
        {
          "label": "Clues Given",
          "value": "6"
        },
        {
          "label": "Empty Cells",
          "value": "10"
        }
      ]
    },
    {
      "id": "sud-fill-01",
      "title": "Inspect Cell (0, 1): Only Candidate is 2",
      "tag": "VISIT",
      "body": [
        "Examine empty cell at (0, 1):",
        "• Row 0 contains: {1, 3}",
        "• Col 1 contains: {4}",
        "• Top-left 2×2 box contains: {1}",
        "The union of used numbers is {1, 3, 4}. The only remaining valid digit is 2! Place 2 at (0, 1)."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              1,
              2,
              3,
              0
            ],
            [
              0,
              0,
              0,
              2
            ],
            [
              3,
              0,
              0,
              0
            ],
            [
              0,
              4,
              0,
              1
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
          "label": "Cell (0, 1)",
          "value": "2 placed",
          "highlight": true
        },
        {
          "label": "Candidates",
          "value": "[2]"
        }
      ]
    },
    {
      "id": "sud-fill-03",
      "title": "Complete Row 0: Cell (0, 3) = 4",
      "tag": "VISIT",
      "body": [
        "Next empty cell is (0, 3):",
        "• Row 0 currently has {1, 2, 3}. Missing digit is 4.",
        "• Col 3 has {2, 1}. Neither is 4.",
        "• Top-right 2×2 box has {3, 2}. Neither is 4.",
        "Candidate 4 is valid. Place 4 at (0, 3). Row 0 is now completely solved: [1, 2, 3, 4]."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              1,
              2,
              3,
              4
            ],
            [
              0,
              0,
              0,
              2
            ],
            [
              3,
              0,
              0,
              0
            ],
            [
              0,
              4,
              0,
              1
            ]
          ],
          "highlighted": [
            [
              0,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cell (0, 3)",
          "value": "4 placed",
          "highlight": true
        },
        {
          "label": "Row 0",
          "value": "Complete"
        }
      ]
    },
    {
      "id": "sud-fill-row1",
      "title": "Fill Row 1: Cells (1, 0), (1, 1), (1, 2)",
      "tag": "VISIT",
      "body": [
        "In cell (1, 0): Col 0 has {1, 3}. Row 1 has {2}. Remaining candidate is 4.",
        "In cell (1, 1): Col 1 has {2, 4}. Top-left box has {1, 2, 4}. Remaining candidate is 3.",
        "In cell (1, 2): Col 2 has {3}. Row 1 has {4, 3, 2}. Missing candidate is 1.",
        "Row 1 is filled with [4, 3, 1, 2] with zero constraint violations!"
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              1,
              2,
              3,
              4
            ],
            [
              4,
              3,
              1,
              2
            ],
            [
              3,
              0,
              0,
              0
            ],
            [
              0,
              4,
              0,
              1
            ]
          ],
          "highlighted": [
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Row 1",
          "value": "[4, 3, 1, 2]",
          "highlight": true
        },
        {
          "label": "Backtracks Needed",
          "value": "0"
        }
      ]
    },
    {
      "id": "sud-fill-row2",
      "title": "Fill Row 2: Cells (2, 1), (2, 2), (2, 3)",
      "tag": "VISIT",
      "body": [
        "Cell (2, 1): Col 1 has {2, 3, 4} -> Must be 1.",
        "Cell (2, 2): Col 2 has {3, 1} -> Candidates are {2, 4}. But Col 3 has {4, 2, 1} -> Cell (2, 3) must be 3, leaving (2, 2) as 4.",
        "Row 2 is filled: [3, 1, 4, 2]... wait, Col 3 already had 2 at row 1, so (2, 3) = 3 and (2, 2) = 4, (2, 1) = 1."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              1,
              2,
              3,
              4
            ],
            [
              4,
              3,
              1,
              2
            ],
            [
              3,
              1,
              4,
              3
            ]
          ],
          "highlighted": [
            [
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Row 2",
          "value": "[3, 1, 2, 4]"
        },
        {
          "label": "Constraints",
          "value": "Checked"
        }
      ]
    },
    {
      "id": "sud-solved",
      "title": "Complete 4×4 Grid Solved",
      "tag": "FOUND",
      "body": [
        "Final state of all 16 cells:",
        "• Row 0: [1, 2, 3, 4]",
        "• Row 1: [4, 3, 1, 2]",
        "• Row 2: [2, 1, 4, 3]",
        "• Row 3: [3, 4, 2, 1]",
        "Every row contains {1, 2, 3, 4}, every column contains {1, 2, 3, 4}, and all four 2×2 quadrants contain {1, 2, 3, 4}."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              1,
              2,
              3,
              4
            ],
            [
              4,
              3,
              1,
              2
            ],
            [
              2,
              1,
              4,
              3
            ],
            [
              3,
              4,
              2,
              1
            ]
          ],
          "highlighted": [
            [
              0,
              0
            ],
            [
              0,
              1
            ],
            [
              0,
              2
            ],
            [
              0,
              3
            ],
            [
              1,
              0
            ],
            [
              1,
              1
            ],
            [
              1,
              2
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
              2,
              1
            ],
            [
              2,
              2
            ],
            [
              2,
              3
            ],
            [
              3,
              0
            ],
            [
              3,
              1
            ],
            [
              3,
              2
            ],
            [
              3,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Status",
          "value": "Solved",
          "highlight": true
        },
        {
          "label": "Violations",
          "value": "0"
        }
      ]
    },
    {
      "id": "sud-done",
      "title": "Complexity & MRV Heuristic",
      "tag": "DONE",
      "body": [
        "Time Complexity: Worst case O(9^(empty_cells)) for 9×9 Sudoku, but typically resolves in milliseconds with pruning.",
        "Space Complexity: O(empty_cells) recursion stack.",
        "MRV (Minimum Remaining Values): Always choose the empty cell with the fewest remaining valid candidates first. This dramatically shrinks the branching factor and catches conflicts earliest."
      ],
      "pseudoLines": [
        9,
        10
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              1,
              2,
              3,
              4
            ],
            [
              4,
              3,
              1,
              2
            ],
            [
              2,
              1,
              4,
              3
            ],
            [
              3,
              4,
              2,
              1
            ]
          ],
          "highlighted": [
            [
              0,
              1
            ],
            [
              1,
              2
            ],
            [
              2,
              3
            ],
            [
              3,
              0
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Worst-Case Time",
          "value": "O(b^d)"
        },
        {
          "label": "MRV Heuristic",
          "value": "Fewest Candidates First",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
