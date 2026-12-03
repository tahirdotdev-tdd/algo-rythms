import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bellman-ford",
  "chapterId": 8,
  "lessonIdx": 6,
  "totalInChapter": 13,
  "title": "Bellman-Ford",
  "insightLabel": "Negative Edge Relaxation & Cycle Detection",
  "pseudocode": [
    "function bellmanFord(edges, V, source):",
    "    dist = {v: INF for v in V}; dist[source] = 0",
    "    // Relax all edges |V| - 1 times:",
    "    for i from 1 to |V| - 1:",
    "        for (u, v, w) in edges:",
    "            if dist[u] + w < dist[v]: dist[v] = dist[u] + w",
    "    // Check for negative weight cycles:",
    "    for (u, v, w) in edges:",
    "        if dist[u] + w < dist[v]: return \"Negative Cycle Detected\""
  ],
  "steps": [
    {
      "id": "bf-goal",
      "title": "Goal & Sample Input: Graph with Negative Weights",
      "tag": "SETUP",
      "body": [
        "Bellman-Ford finds shortest paths from a single source even when edges carry negative weights, and detects negative-weight cycles.",
        "Graph with 4 vertices {0, 1, 2, 3}: (0->1, 4), (0->2, 5), (1->2, -3), (2->3, 3). Source = 0."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 120
            },
            {
              "id": "1",
              "x": 180,
              "y": 60
            },
            {
              "id": "2",
              "x": 180,
              "y": 180
            },
            {
              "id": "3",
              "x": 280,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 4,
              "directed": true
            },
            {
              "from": "0",
              "to": "2",
              "weight": 5,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": -3,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 3,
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
          "label": "Source",
          "value": "0"
        },
        {
          "label": "Negative Edge",
          "value": "(1 -> 2, -3)",
          "highlight": true
        },
        {
          "label": "|V|",
          "value": "4"
        },
        {
          "label": "Max Iterations (|V|-1)",
          "value": "3"
        }
      ]
    },
    {
      "id": "bf-pass-1",
      "title": "Iteration 1: Relax Direct Neighbors of Source",
      "tag": "MOVE",
      "body": [
        "Pass 1 across all 4 edges:",
        "Relax (0->1, 4): dist[1] = min(INF, 0 + 4) = 4.",
        "Relax (0->2, 5): dist[2] = min(INF, 0 + 5) = 5.",
        "Relax (1->2, -3): dist[2] = min(5, 4 + (-3)) = 1! Shorter path found via negative edge.",
        "Relax (2->3, 3): dist[3] = min(INF, 1 + 3) = 4."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 120
            },
            {
              "id": "1",
              "x": 180,
              "y": 60
            },
            {
              "id": "2",
              "x": 180,
              "y": 180
            },
            {
              "id": "3",
              "x": 280,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 4,
              "directed": true
            },
            {
              "from": "0",
              "to": "2",
              "weight": 5,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": -3,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 3,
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
          "label": "dist[1]",
          "value": "4"
        },
        {
          "label": "dist[2]",
          "value": "1 (via negative edge)",
          "highlight": true
        },
        {
          "label": "dist[3]",
          "value": "4"
        }
      ]
    },
    {
      "id": "bf-pass-2",
      "title": "Iteration 2: Convergence Check",
      "tag": "MOVE",
      "body": [
        "Pass 2 across all edges: no distances decrease further. All dist values remain stable.",
        "Because no changes occurred, the algorithm has already converged before iteration |V|-1."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 120
            },
            {
              "id": "1",
              "x": 180,
              "y": 60
            },
            {
              "id": "2",
              "x": 180,
              "y": 180
            },
            {
              "id": "3",
              "x": 280,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 4,
              "directed": true
            },
            {
              "from": "0",
              "to": "2",
              "weight": 5,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": -3,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 3,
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
          "label": "Changes in Pass 2",
          "value": "0 (Converged early)",
          "highlight": true
        },
        {
          "label": "Distances Stable",
          "value": "True"
        }
      ]
    },
    {
      "id": "bf-pass-3",
      "title": "Iteration 3 (|V|-1): Theoretical Bound",
      "tag": "COMPARE",
      "body": [
        "A simple shortest path in a graph of |V| vertices contains at most |V| - 1 edges.",
        "Therefore, after |V| - 1 relaxation sweeps, every shortest path must have reached its optimal value."
      ],
      "pseudoLines": [
        4
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 120
            },
            {
              "id": "1",
              "x": 180,
              "y": 60
            },
            {
              "id": "2",
              "x": 180,
              "y": 180
            },
            {
              "id": "3",
              "x": 280,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 4,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": -3,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 3,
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
          "label": "Max Edge Count",
          "value": "|V| - 1 = 3 edges",
          "highlight": true
        },
        {
          "label": "Guaranteed Minimal",
          "value": "True"
        }
      ]
    },
    {
      "id": "bf-cycle-check",
      "title": "Iteration |V|: Negative Cycle Detection",
      "tag": "COMPARE",
      "body": [
        "Run a final check across all edges: does any edge satisfy dist[u] + w < dist[v]?",
        "If yes, an infinite decreasing loop exists (negative cycle). In our graph, no distance improves, proving no negative cycles exist."
      ],
      "pseudoLines": [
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
              "y": 120
            },
            {
              "id": "1",
              "x": 180,
              "y": 60
            },
            {
              "id": "2",
              "x": 180,
              "y": 180
            },
            {
              "id": "3",
              "x": 280,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 4,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": -3,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 3,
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
          "label": "Negative Cycle Check",
          "value": "Clean (None detected)",
          "highlight": true
        },
        {
          "label": "Distances Valid",
          "value": "Certified"
        }
      ]
    },
    {
      "id": "bf-result",
      "title": "Final Shortest Path Results",
      "tag": "VISIT",
      "body": [
        "dist[0] = 0 (Source)",
        "dist[1] = 4 (via 0->1)",
        "dist[2] = 1 (via 0->1->2, taking advantage of -3)",
        "dist[3] = 4 (via 0->1->2->3)"
      ],
      "pseudoLines": [
        2,
        6
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 120
            },
            {
              "id": "1",
              "x": 180,
              "y": 60
            },
            {
              "id": "2",
              "x": 180,
              "y": 180
            },
            {
              "id": "3",
              "x": 280,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 4,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": -3,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 3,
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
          "label": "dist[0]",
          "value": "0"
        },
        {
          "label": "dist[1]",
          "value": "4"
        },
        {
          "label": "dist[2]",
          "value": "1",
          "highlight": true
        },
        {
          "label": "dist[3]",
          "value": "4"
        }
      ]
    },
    {
      "id": "bf-summary",
      "title": "Complexity & Arbitrage Applications",
      "tag": "DONE",
      "body": [
        "Bellman-Ford runs in O(|V| * |E|) time and O(|V|) memory.",
        "Real-world financial application: Currency arbitrage detection. By converting exchange rates via -log(rate), negative cycles reveal risk-free profit loops."
      ],
      "pseudoLines": [
        1,
        4,
        8
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 80,
              "y": 120
            },
            {
              "id": "1",
              "x": 180,
              "y": 60
            },
            {
              "id": "2",
              "x": 180,
              "y": 180
            },
            {
              "id": "3",
              "x": 280,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "weight": 4,
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "weight": -3,
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "weight": 3,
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
          "value": "O(|V| * |E|)"
        },
        {
          "label": "Space Complexity",
          "value": "O(|V|)"
        },
        {
          "label": "Arbitrage Detection",
          "value": "Via -log(exchange rates)",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
