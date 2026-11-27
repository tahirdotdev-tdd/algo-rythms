import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "longest-common-subsequence",
  "chapterId": 12,
  "lessonIdx": 4,
  "totalInChapter": 8,
  "title": "Longest Common Subsequence",
  "insightLabel": "2D Match Grid",
  "pseudocode": [
    "function lcs(s1, s2):",
    "    m = s1.length; n = s2.length",
    "    dp = table of size (m + 1) × (n + 1), initialized to 0",
    "    for i from 1 to m:",
    "        for j from 1 to n:",
    "            if s1[i - 1] == s2[j - 1]:",
    "                dp[i][j] = 1 + dp[i - 1][j - 1] // Match: diagonal + 1",
    "            else:",
    "                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]) // Mismatch: max(top, left)",
    "    return dp[m][n]"
  ],
  "steps": [
    {
      "id": "lcs-goal",
      "title": "Goal & Sample Input: \"ABCDE\" vs \"ACE\"",
      "tag": "SETUP",
      "body": [
        "A subsequence is derived by deleting zero or more characters without changing the relative order of remaining characters.",
        "Sample strings: s1 = \"ABCDE\" (m = 5) and s2 = \"ACE\" (n = 3).",
        "We construct an (m+1) × (n+1) = 6×4 grid with row 0 and col 0 initialized to 0."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              0,
              0
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "s1",
          "value": "\"ABCDE\""
        },
        {
          "label": "s2",
          "value": "\"ACE\""
        },
        {
          "label": "Grid Size",
          "value": "6×4"
        }
      ]
    },
    {
      "id": "lcs-match-a",
      "title": "Match 'A': dp[1][1] = 1 + dp[0][0] = 1",
      "tag": "DP",
      "body": [
        "At i=1 ('A') and j=1 ('A'): characters match!",
        "dp[1][1] = 1 + dp[0][0] = 1 + 0 = 1. Characters propagating to the right in row 1 carry this value.",
        "Row 1 becomes [0, 1, 1, 1]."
      ],
      "pseudoLines": [
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              1,
              1
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Matched",
          "value": "'A'"
        },
        {
          "label": "Current LCS",
          "value": "1 (\"A\")",
          "highlight": true
        }
      ]
    },
    {
      "id": "lcs-skip-b",
      "title": "Mismatch 'B' at Row 2",
      "tag": "DP",
      "body": [
        "At i=2 ('B'): 'B' does not match any character in \"ACE\".",
        "At each cell, dp[2][j] = max(dp[1][j], dp[2][j-1]). Values from row 1 copy down.",
        "Row 2 becomes [0, 1, 1, 1]."
      ],
      "pseudoLines": [
        8,
        9
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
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
          "label": "Row 2 ('B')",
          "value": "No match"
        },
        {
          "label": "Carried Value",
          "value": "1"
        }
      ]
    },
    {
      "id": "lcs-match-c",
      "title": "Match 'C': dp[3][2] = 1 + dp[2][1] = 2",
      "tag": "DP",
      "body": [
        "At i=3 ('C') and j=2 ('C'): characters match!",
        "dp[3][2] = 1 + dp[2][1] = 1 + 1 = 2! Subsequence \"AC\" has length 2.",
        "Row 3 becomes [0, 1, 2, 2]."
      ],
      "pseudoLines": [
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              2,
              2
            ],
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              0,
              0,
              0
            ]
          ],
          "highlighted": [
            [
              3,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Matched",
          "value": "'C'"
        },
        {
          "label": "Current LCS",
          "value": "2 (\"AC\")",
          "highlight": true
        }
      ]
    },
    {
      "id": "lcs-match-e",
      "title": "Row 4 ('D') & Match 'E' at Row 5",
      "tag": "DP",
      "body": [
        "Row 4 ('D') mismatches and copies values: [0, 1, 2, 2].",
        "At i=5 ('E') and j=3 ('E'): characters match!",
        "dp[5][3] = 1 + dp[4][2] = 1 + 2 = 3! Subsequence \"ACE\" has length 3."
      ],
      "pseudoLines": [
        6,
        7
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              2,
              2
            ],
            [
              0,
              1,
              2,
              2
            ],
            [
              0,
              1,
              2,
              3
            ]
          ],
          "highlighted": [
            [
              5,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Matched",
          "value": "'E'"
        },
        {
          "label": "Final LCS Length",
          "value": "3",
          "highlight": true
        }
      ]
    },
    {
      "id": "lcs-traceback",
      "title": "Traceback: Reconstruct \"ACE\"",
      "tag": "FOUND",
      "body": [
        "Traceback starting from dp[5][3] = 3:",
        "• (5, 3): s1[4] == s2[2] == 'E' -> Append 'E', move to (4, 2).",
        "• (4, 2): s1[3] ('D') != s2[1] ('C'), dp[4][2] == dp[3][2] -> Move up to (3, 2).",
        "• (3, 2): s1[2] == s2[1] == 'C' -> Append 'C', move to (2, 1).",
        "• (2, 1): Move up to (1, 1).",
        "• (1, 1): s1[0] == s2[0] == 'A' -> Append 'A', move to (0, 0).",
        "Reversed sequence = \"ACE\"."
      ],
      "pseudoLines": [
        10
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              2,
              2
            ],
            [
              0,
              1,
              2,
              2
            ],
            [
              0,
              1,
              2,
              3
            ]
          ],
          "highlighted": [
            [
              1,
              1
            ],
            [
              3,
              2
            ],
            [
              5,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "LCS String",
          "value": "\"ACE\"",
          "highlight": true
        },
        {
          "label": "Length",
          "value": "3"
        }
      ]
    },
    {
      "id": "lcs-done",
      "title": "Complexity & Practical Applications",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(m × n). Space Complexity: O(m × n) full table, or O(min(m, n)) space using two alternating rows if only the length is needed.",
        "Real-World Applications:",
        "• git diff: finds minimum line edits between revisions.",
        "• DNA sequencing: compares genetic alignment across genomes."
      ],
      "pseudoLines": [
        10
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              0,
              0,
              0
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              1,
              1
            ],
            [
              0,
              1,
              2,
              2
            ],
            [
              0,
              1,
              2,
              2
            ],
            [
              0,
              1,
              2,
              3
            ]
          ],
          "highlighted": [
            [
              5,
              3
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(m × n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(m × n)"
        },
        {
          "label": "Core Use Case",
          "value": "Diffing & DNA Alignment",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
