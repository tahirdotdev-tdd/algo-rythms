import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bipartite",
  "chapterId": 8,
  "lessonIdx": 13,
  "totalInChapter": 13,
  "title": "Bipartite Check",
  "insightLabel": "2-Coloring Conflict Detection",
  "pseudocode": [
    "function isBipartite(graph):",
    "    color = {v: -1 for v in graph} // -1: uncolored, 0: RED, 1: BLUE",
    "    for start in graph:",
    "        if color[start] != -1: continue",
    "        color[start] = 0 // Assign RED",
    "        queue = [start]",
    "        while queue is not empty:",
    "            u = queue.pop(0)",
    "            for v in graph.neighbors(u):",
    "                if color[v] == -1:",
    "                    color[v] = 1 - color[u] // Alternate color",
    "                    queue.append(v)",
    "                elif color[v] == color[u]:",
    "                    return False // Same color conflict! Odd cycle.",
    "    return True"
  ],
  "steps": [
    {
      "id": "bip-goal",
      "title": "Goal & Sample Graph: 2-Coloring Problem",
      "tag": "SETUP",
      "body": [
        "A graph is Bipartite if its vertices can be partitioned into two disjoint sets U and V such that every edge connects a vertex in U to a vertex in V (no edges within the same set).",
        "Theorem: A graph is bipartite if and only if it contains NO odd-length cycles.",
        "Sample graph: 4 vertices in a 4-cycle: 0-1, 1-2, 2-3, 3-0."
      ],
      "pseudoLines": [
        1,
        2,
        5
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
              "x": 220,
              "y": 80
            },
            {
              "id": "2",
              "x": 220,
              "y": 200
            },
            {
              "id": "3",
              "x": 80,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            },
            {
              "from": "3",
              "to": "0",
              "directed": false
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
          "label": "Colors Allowed",
          "value": "2 colors (RED: 0, BLUE: 1)"
        },
        {
          "label": "Cycle Length",
          "value": "4 (Even cycle)"
        },
        {
          "label": "Hypothesis",
          "value": "Should be Bipartite",
          "highlight": true
        }
      ]
    },
    {
      "id": "bip-color-0",
      "title": "Color Node 0 = RED (0)",
      "tag": "VISIT",
      "body": [
        "Start BFS at node 0. Assign color[0] = 0 (RED).",
        "Inspect neighbors {1, 3}. Both are uncolored (-1)."
      ],
      "pseudoLines": [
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
              "y": 80
            },
            {
              "id": "1",
              "x": 220,
              "y": 80
            },
            {
              "id": "2",
              "x": 220,
              "y": 200
            },
            {
              "id": "3",
              "x": 80,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            },
            {
              "from": "3",
              "to": "0",
              "directed": false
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
          "label": "color[0]",
          "value": "RED (0)",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"0\"]"
        }
      ]
    },
    {
      "id": "bip-color-1-3",
      "title": "Color Neighbors 1 & 3 = BLUE (1)",
      "tag": "PUSH",
      "body": [
        "Pop 0. For neighbors 1 and 3: assign alternate color 1 - 0 = 1 (BLUE).",
        "color[1] = 1, color[3] = 1. Push 1 and 3 to queue.",
        "Neither neighbor causes a conflict."
      ],
      "pseudoLines": [
        10,
        11,
        12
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
              "x": 220,
              "y": 80
            },
            {
              "id": "2",
              "x": 220,
              "y": 200
            },
            {
              "id": "3",
              "x": 80,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            },
            {
              "from": "3",
              "to": "0",
              "directed": false
            }
          ],
          "visited": [
            "0",
            "1",
            "3"
          ],
          "current": "1"
        }
      },
      "insightValues": [
        {
          "label": "color[1]",
          "value": "BLUE (1)",
          "highlight": true
        },
        {
          "label": "color[3]",
          "value": "BLUE (1)",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"1\", \"3\"]"
        }
      ]
    },
    {
      "id": "bip-color-2",
      "title": "Pop 1: Color Node 2 = RED (0)",
      "tag": "PUSH",
      "body": [
        "Pop 1 (BLUE). Inspect neighbor 2: uncolored (-1).",
        "Assign alternate color 1 - 1 = 0 (RED). color[2] = 0.",
        "Push 2 to queue: queue = [3, 2]."
      ],
      "pseudoLines": [
        10,
        11,
        12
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
              "x": 220,
              "y": 80
            },
            {
              "id": "2",
              "x": 220,
              "y": 200
            },
            {
              "id": "3",
              "x": 80,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            },
            {
              "from": "3",
              "to": "0",
              "directed": false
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
          "label": "color[2]",
          "value": "RED (0)",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"3\", \"2\"]"
        }
      ]
    },
    {
      "id": "bip-inspect-3-2",
      "title": "Check Edge 3-2: No Color Conflict",
      "tag": "COMPARE",
      "body": [
        "Pop 3 (BLUE). Inspect neighbor 2 (RED).",
        "color[3] = 1 (BLUE) != color[2] = 0 (RED). Valid! Edge connects two distinct color partitions.",
        "Pop 2 (RED). All neighbors inspected. Queue is empty."
      ],
      "pseudoLines": [
        13,
        14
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
              "x": 220,
              "y": 80
            },
            {
              "id": "2",
              "x": 220,
              "y": 200
            },
            {
              "id": "3",
              "x": 80,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            },
            {
              "from": "3",
              "to": "0",
              "directed": false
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
          "label": "Edge 3-2 Colors",
          "value": "BLUE -> RED (Valid)",
          "highlight": true
        },
        {
          "label": "Conflicts Found",
          "value": "0"
        }
      ]
    },
    {
      "id": "bip-result",
      "title": "Bipartition Established: Sets U and V",
      "tag": "VISIT",
      "body": [
        "The 2-coloring succeeded with zero edge conflicts.",
        "Partition U (RED): {0, 2}",
        "Partition V (BLUE): {1, 3}",
        "Every edge runs strictly between U and V."
      ],
      "pseudoLines": [
        15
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
              "x": 220,
              "y": 80
            },
            {
              "id": "2",
              "x": 220,
              "y": 200
            },
            {
              "id": "3",
              "x": 80,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            },
            {
              "from": "3",
              "to": "0",
              "directed": false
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
          "label": "Is Bipartite?",
          "value": "TRUE",
          "highlight": true
        },
        {
          "label": "Set RED (U)",
          "value": "{0, 2}"
        },
        {
          "label": "Set BLUE (V)",
          "value": "{1, 3}"
        }
      ]
    },
    {
      "id": "bip-summary",
      "title": "Complexity & Matching Problems",
      "tag": "DONE",
      "body": [
        "Bipartite check via 2-coloring runs in O(|V| + |E|) time and O(|V|) memory.",
        "Real-world applications: Stable Marriage Problem, maximum flow / maximum bipartite matching (Hopcroft-Karp, Hungarian algorithm), job allocation and medical residency assignments."
      ],
      "pseudoLines": [
        1,
        13,
        15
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
              "x": 220,
              "y": 80
            },
            {
              "id": "2",
              "x": 220,
              "y": 200
            },
            {
              "id": "3",
              "x": 80,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            },
            {
              "from": "3",
              "to": "0",
              "directed": false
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
          "value": "O(|V| + |E|)"
        },
        {
          "label": "Odd Cycle Condition",
          "value": "Bipartite iff NO odd cycle",
          "highlight": true
        },
        {
          "label": "Applications",
          "value": "Max Bipartite Matching"
        }
      ]
    }
  ]
};

export default lesson;
