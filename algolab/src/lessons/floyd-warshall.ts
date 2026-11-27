import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "floyd-warshall",
  "chapterId": 8,
  "lessonIdx": 7,
  "totalInChapter": 13,
  "title": "Floyd-Warshall",
  "insightLabel": "All-Pairs Shortest Path Matrix DP",
  "pseudocode": [
    "function floydWarshall(V, edges):",
    "    dist = matrix(V, V, INF)",
    "    for v in V: dist[v][v] = 0",
    "    for (u, v, w) in edges: dist[u][v] = w",
    "    // Dynamic Programming 3 nested loops:",
    "    for k from 0 to |V| - 1:       // Intermediate vertex",
    "        for i from 0 to |V| - 1:   // Source",
    "            for j from 0 to |V| - 1: // Destination",
    "                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])"
  ],
  "steps": [
    {
      "id": "fw-goal",
      "title": "Goal & Sample Input: All-Pairs Shortest Path",
      "tag": "SETUP",
      "body": [
        "Floyd-Warshall finds shortest paths between EVERY pair of vertices (i, j) in a single dynamic programming execution.",
        "Graph of 4 vertices: (0->1, 3), (0->3, 7), (1->0, 8), (1->2, 2), (2->0, 5), (2->3, 1), (3->0, 2)."
      ],
      "pseudoLines": [
        1,
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 240,
              "y": 80
            },
            {
              "id": "2",
              "x": 240,
              "y": 220
            },
            {
              "id": "3",
              "x": 80,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 3,
              "directed": true
            },
            {
              "from": "0",
              "to": "3",
              "weight": 7,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": 2,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 1,
              "directed": true
            },
            {
              "from": "3",
              "to": "0",
              "weight": 2,
              "directed": true
            }
          ],
          "visited": [
            "0"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Problem Type",
          "value": "All-Pairs Shortest Path"
        },
        {
          "label": "|V|",
          "value": "4"
        },
        {
          "label": "Matrix Size",
          "value": "4 x 4 = 16 pairs",
          "highlight": true
        }
      ]
    },
    {
      "id": "fw-k0",
      "title": "Intermediate k = 0: Routing through Vertex 0",
      "tag": "DP",
      "body": [
        "Allow vertex 0 as an intermediate hop.",
        "Consider (3 -> 1): currently INF. Using 0: dist[3][0] + dist[0][1] = 2 + 3 = 5 < INF.",
        "Consider (3 -> 3): dist[3][0] + dist[0][3] = 2 + 7 = 9 > 0 (diagonal stays 0).",
        "Update dist[3][1] = 5."
      ],
      "pseudoLines": [
        6,
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 240,
              "y": 80
            },
            {
              "id": "2",
              "x": 240,
              "y": 220
            },
            {
              "id": "3",
              "x": 80,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 3,
              "directed": true
            },
            {
              "from": "0",
              "to": "3",
              "weight": 7,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": 2,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 1,
              "directed": true
            },
            {
              "from": "3",
              "to": "0",
              "weight": 2,
              "directed": true
            }
          ],
          "visited": [
            "0",
            "3",
            "1"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Intermediate k",
          "value": "0",
          "highlight": true
        },
        {
          "label": "New Shortcut",
          "value": "dist[3][1] = 5 (3->0->1)"
        }
      ]
    },
    {
      "id": "fw-k1",
      "title": "Intermediate k = 1: Routing through Vertex 1",
      "tag": "DP",
      "body": [
        "Allow vertex 1 as intermediate hop.",
        "Consider (0 -> 2): currently INF. Through 1: dist[0][1] + dist[1][2] = 3 + 2 = 5.",
        "Update dist[0][2] = 5.",
        "Consider (3 -> 2): dist[3][1] + dist[1][2] = 5 + 2 = 7. Update dist[3][2] = 7."
      ],
      "pseudoLines": [
        6,
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 240,
              "y": 80
            },
            {
              "id": "2",
              "x": 240,
              "y": 220
            },
            {
              "id": "3",
              "x": 80,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 3,
              "directed": true
            },
            {
              "from": "0",
              "to": "3",
              "weight": 7,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": 2,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 1,
              "directed": true
            },
            {
              "from": "3",
              "to": "0",
              "weight": 2,
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2"
          ],
          "current": "1"
        }
      },
      "insightValues": [
        {
          "label": "Intermediate k",
          "value": "1",
          "highlight": true
        },
        {
          "label": "dist[0][2]",
          "value": "5 (0->1->2)"
        },
        {
          "label": "dist[3][2]",
          "value": "7 (3->0->1->2)"
        }
      ]
    },
    {
      "id": "fw-k2",
      "title": "Intermediate k = 2: Routing through Vertex 2",
      "tag": "DP",
      "body": [
        "Allow vertex 2 as intermediate hop.",
        "Consider (0 -> 3): direct edge is 7. Through 2: dist[0][2] + dist[2][3] = 5 + 1 = 6 < 7! Shortcut discovered.",
        "Update dist[0][3] = 6.",
        "Consider (1 -> 3): dist[1][2] + dist[2][3] = 2 + 1 = 3 < INF. Update dist[1][3] = 3."
      ],
      "pseudoLines": [
        6,
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 240,
              "y": 80
            },
            {
              "id": "2",
              "x": 240,
              "y": 220
            },
            {
              "id": "3",
              "x": 80,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 3,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": 2,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 1,
              "directed": true
            },
            {
              "from": "3",
              "to": "0",
              "weight": 2,
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3"
          ],
          "current": "2"
        }
      },
      "insightValues": [
        {
          "label": "Intermediate k",
          "value": "2",
          "highlight": true
        },
        {
          "label": "dist[0][3]",
          "value": "6 (Beats direct 7!)"
        },
        {
          "label": "dist[1][3]",
          "value": "3 (1->2->3)"
        }
      ]
    },
    {
      "id": "fw-k3",
      "title": "Intermediate k = 3: Final Matrix Harmonization",
      "tag": "DP",
      "body": [
        "Allow vertex 3 as intermediate hop.",
        "Consider (1 -> 0): dist[1][3] + dist[3][0] = 3 + 2 = 5.",
        "Consider (2 -> 0): dist[2][3] + dist[3][0] = 1 + 2 = 3.",
        "Consider (2 -> 1): dist[2][3] + dist[3][1] = 1 + 5 = 6."
      ],
      "pseudoLines": [
        6,
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 240,
              "y": 80
            },
            {
              "id": "2",
              "x": 240,
              "y": 220
            },
            {
              "id": "3",
              "x": 80,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 3,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": 2,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 1,
              "directed": true
            },
            {
              "from": "3",
              "to": "0",
              "weight": 2,
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3"
          ],
          "current": "3"
        }
      },
      "insightValues": [
        {
          "label": "Intermediate k",
          "value": "3",
          "highlight": true
        },
        {
          "label": "dist[1][0]",
          "value": "5"
        },
        {
          "label": "dist[2][0]",
          "value": "3"
        },
        {
          "label": "Final Table",
          "value": "Complete"
        }
      ]
    },
    {
      "id": "fw-matrix-result",
      "title": "The Complete 4x4 Distance Matrix",
      "tag": "VISIT",
      "body": [
        "All-Pairs shortest distances finalized:",
        "Row 0: [0, 3, 5, 6]",
        "Row 1: [5, 0, 2, 3]",
        "Row 2: [3, 6, 0, 1]",
        "Row 3: [2, 5, 7, 0]",
        "Diagonal values remain 0, confirming no negative cycles."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 240,
              "y": 80
            },
            {
              "id": "2",
              "x": 240,
              "y": 220
            },
            {
              "id": "3",
              "x": 80,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 3,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": 2,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 1,
              "directed": true
            },
            {
              "from": "3",
              "to": "0",
              "weight": 2,
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Shortest (0 -> 3)",
          "value": "6"
        },
        {
          "label": "Shortest (2 -> 1)",
          "value": "6"
        },
        {
          "label": "Dense Matrix",
          "value": "Instant O(1) query lookup",
          "highlight": true
        }
      ]
    },
    {
      "id": "fw-summary",
      "title": "Complexity & Triple Loop Pitfall",
      "tag": "DONE",
      "body": [
        "Floyd-Warshall runs in O(|V|^3) time and O(|V|^2) memory.",
        "CRITICAL IMPLEMENTATION PITFALL: The intermediate vertex `k` loop MUST be the OUTERMOST loop! Placing `k` inside `i` and `j` breaks the dynamic programming state recurrence and produces incorrect results."
      ],
      "pseudoLines": [
        6,
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 240,
              "y": 80
            },
            {
              "id": "2",
              "x": 240,
              "y": 220
            },
            {
              "id": "3",
              "x": 80,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 3,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": 2,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 1,
              "directed": true
            },
            {
              "from": "3",
              "to": "0",
              "weight": 2,
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(|V|^3)"
        },
        {
          "label": "Space Complexity",
          "value": "O(|V|^2)"
        },
        {
          "label": "Loop Invariant",
          "value": "k loop MUST be OUTERMOST",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
