import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "edit-distance",
  "chapterId": 12,
  "lessonIdx": 7,
  "totalInChapter": 8,
  "title": "Edit Distance",
  "insightLabel": "Levenshtein Matrix",
  "pseudocode": [
    "function minDistance(word1, word2):",
    "    m = word1.length; n = word2.length",
    "    dp = table of size (m + 1) × (n + 1)",
    "    for i from 0 to m: dp[i][0] = i // deletions",
    "    for j from 0 to n: dp[0][j] = j // insertions",
    "    for i from 1 to m:",
    "        for j from 1 to n:",
    "            if word1[i - 1] == word2[j - 1]:",
    "                dp[i][j] = dp[i - 1][j - 1] // No-op",
    "            else:",
    "                dp[i][j] = 1 + min(dp[i - 1][j],    // Delete",
    "                                   dp[i][j - 1],    // Insert",
    "                                   dp[i - 1][j - 1])// Replace",
    "    return dp[m][n]"
  ],
  "steps": [
    {
      "id": "ed-goal",
      "title": "Goal & Sample Input: \"HORSE\" -> \"ROS\"",
      "tag": "SETUP",
      "body": [
        "Edit Distance (Levenshtein Distance) measures the minimum number of single-character operations (insert, delete, replace) required to convert word1 into word2.",
        "word1 = \"HORSE\" (m = 5), word2 = \"ROS\" (n = 3).",
        "Base cases: converting empty string to word2 requires j insertions (row 0 = [0, 1, 2, 3]); converting word1 to empty requires i deletions (col 0 = [0, 1, 2, 3, 4, 5])."
      ],
      "pseudoLines": [
        1,
        2,
        3,
        4,
        5
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              "?",
              "?",
              "?"
            ],
            [
              2,
              "?",
              "?",
              "?"
            ],
            [
              3,
              "?",
              "?",
              "?"
            ],
            [
              4,
              "?",
              "?",
              "?"
            ],
            [
              5,
              "?",
              "?",
              "?"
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
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "word1",
          "value": "\"HORSE\""
        },
        {
          "label": "word2",
          "value": "\"ROS\""
        },
        {
          "label": "Grid Size",
          "value": "6×4"
        }
      ]
    },
    {
      "id": "ed-row1",
      "title": "Row 1 ('H'): Replace & Mismatches",
      "tag": "DP",
      "body": [
        "• dp[1][1] ('H' vs 'R'): 1 + min(insert 2, delete 1, replace 0) = 1 (Replace 'H' with 'R').",
        "• dp[1][2] ('H' vs 'O'): 1 + min(1, 1, 1) = 2.",
        "• dp[1][3] ('H' vs 'S'): 1 + min(2, 2, 2) = 3.",
        "Row 1 becomes: [1, 1, 2, 3]."
      ],
      "pseudoLines": [
        8,
        9,
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              1,
              2,
              3
            ],
            [
              2,
              "?",
              "?",
              "?"
            ],
            [
              3,
              "?",
              "?",
              "?"
            ],
            [
              4,
              "?",
              "?",
              "?"
            ],
            [
              5,
              "?",
              "?",
              "?"
            ]
          ],
          "highlighted": [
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
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Row 1",
          "value": "'H'"
        },
        {
          "label": "dp[1][1]",
          "value": "1 (Replace)",
          "highlight": true
        }
      ]
    },
    {
      "id": "ed-row2",
      "title": "Row 2 ('O'): Match at dp[2][2]",
      "tag": "DP",
      "body": [
        "At i=2 ('O') and j=2 ('O'): characters match!",
        "dp[2][2] = dp[1][1] = 1 (0 additional cost because characters match!).",
        "Row 2 becomes: [2, 2, 1, 2]."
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
              1,
              2,
              3
            ],
            [
              1,
              1,
              2,
              3
            ],
            [
              2,
              2,
              1,
              2
            ],
            [
              3,
              "?",
              "?",
              "?"
            ],
            [
              4,
              "?",
              "?",
              "?"
            ],
            [
              5,
              "?",
              "?",
              "?"
            ]
          ],
          "highlighted": [
            [
              2,
              2
            ]
          ]
        }
      },
      "insightValues": [
        {
          "label": "Matched",
          "value": "'O' == 'O'"
        },
        {
          "label": "dp[2][2]",
          "value": "1 (Copy diag)",
          "highlight": true
        }
      ]
    },
    {
      "id": "ed-row3",
      "title": "Row 3 ('R'): Match at dp[3][1]",
      "tag": "DP",
      "body": [
        "At i=3 ('R') and j=1 ('R'): characters match! dp[3][1] = dp[2][0] = 2.",
        "dp[3][2] = 1 + min(2, 2, 1) = 2.",
        "dp[3][3] = 1 + min(2, 3, 1) = 2.",
        "Row 3 becomes: [3, 2, 2, 2]."
      ],
      "pseudoLines": [
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              1,
              2,
              3
            ],
            [
              2,
              2,
              1,
              2
            ],
            [
              3,
              2,
              2,
              2
            ],
            [
              4,
              "?",
              "?",
              "?"
            ],
            [
              5,
              "?",
              "?",
              "?"
            ]
          ],
          "highlighted": [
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
          "label": "Row 3",
          "value": "'R'"
        },
        {
          "label": "dp[3][3]",
          "value": "2"
        }
      ]
    },
    {
      "id": "ed-row4-5",
      "title": "Rows 4 & 5: Complete Grid and dp[5][3] = 3",
      "tag": "DP",
      "body": [
        "Row 4 ('S'): matches 'S' at j=3! dp[4][3] = dp[3][2] = 2.",
        "Row 5 ('E'): final cell dp[5][3] = 1 + min(dp[4][3]=2, dp[5][2]=3, dp[4][2]=3) = 1 + 2 = 3.",
        "Target cell reached: dp[5][3] = 3."
      ],
      "pseudoLines": [
        8,
        9,
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              1,
              2,
              3
            ],
            [
              2,
              2,
              1,
              2
            ],
            [
              3,
              2,
              2,
              2
            ],
            [
              4,
              3,
              3,
              2
            ],
            [
              5,
              4,
              4,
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
          "label": "dp[5][3]",
          "value": "3 edits",
          "highlight": true
        },
        {
          "label": "Table Status",
          "value": "Complete"
        }
      ]
    },
    {
      "id": "ed-traceback",
      "title": "Traceback: 3 Operations Identified",
      "tag": "FOUND",
      "body": [
        "Traceback path from (5, 3) to (0, 0):",
        "1. (5, 3) -> (4, 3): Delete 'E' from \"HORSE\" -> \"HORS\" (cost +1).",
        "2. (4, 3) -> (3, 2): Delete 'R' from \"HORS\" -> \"HOS\" (cost +1).",
        "3. (3, 2) -> (2, 2): Match 'O' (cost 0).",
        "4. (2, 2) -> (1, 1): Replace 'H' with 'R' -> \"ROS\" (cost +1).",
        "Total operations = 3."
      ],
      "pseudoLines": [
        14
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "\"HORSE\"",
            "replace H->R (\"RORSE\")",
            "delete R (\"ROSE\")",
            "delete E (\"ROS\")"
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Total Operations",
          "value": "3 edits",
          "highlight": true
        },
        {
          "label": "Steps",
          "value": "Replace H->R, Del R, Del E"
        }
      ]
    },
    {
      "id": "ed-done",
      "title": "Complexity & Applications",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(m × n). Space Complexity: O(m × n) full matrix, or O(n) space using single previous row.",
        "Applications: Autocorrect, spellcheck fuzzy search, voice recognition phonetic string matching."
      ],
      "pseudoLines": [
        14
      ],
      "diagramState": {
        "type": "dptable",
        "data": {
          "cells": [
            [
              0,
              1,
              2,
              3
            ],
            [
              1,
              1,
              2,
              3
            ],
            [
              2,
              2,
              1,
              2
            ],
            [
              3,
              2,
              2,
              2
            ],
            [
              4,
              3,
              3,
              2
            ],
            [
              5,
              4,
              4,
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
          "label": "Applications",
          "value": "NLP & Spell Checking"
        }
      ]
    }
  ]
};

export default lesson;
