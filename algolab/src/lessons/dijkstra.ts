import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "dijkstra",
  "chapterId": 8,
  "lessonIdx": 5,
  "totalInChapter": 13,
  "title": "Dijkstra's Algorithm",
  "insightLabel": "Priority Queue Shortest Path Tree",
  "pseudocode": [
    "function dijkstra(graph, source):",
    "    dist = {v: INF for v in graph}",
    "    dist[source] = 0",
    "    pq = PriorityQueue([(0, source)])",
    "    while pq is not empty:",
    "        d, u = pq.popMin()",
    "        if d > dist[u]: continue",
    "        for v, weight in graph.edges(u):",
    "            if dist[u] + weight < dist[v]:",
    "                dist[v] = dist[u] + weight",
    "                pq.push((dist[v], v))"
  ],
  "steps": [
    {
      "id": "dijk-goal",
      "title": "Goal & Sample Input: Shortest Path from Source A",
      "tag": "SETUP",
      "body": [
        "Dijkstra's algorithm computes the shortest paths from a single source vertex to all other vertices in a weighted graph with non-negative edge weights.",
        "Graph with weights: A->B (4), A->C (2), C->B (1), B->D (5), C->D (8). Source is A."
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
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 4,
              "directed": true
            },
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            },
            {
              "from": "C",
              "to": "D",
              "weight": 8,
              "directed": true
            }
          ],
          "visited": [
            "A"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "Source",
          "value": "A"
        },
        {
          "label": "dist[A]",
          "value": "0",
          "highlight": true
        },
        {
          "label": "Initial PQ",
          "value": "[(0, A)]"
        }
      ]
    },
    {
      "id": "dijk-relax-a",
      "title": "Pop A: Relax Edges to B and C",
      "tag": "POP",
      "body": [
        "Pop min (0, A). Inspect outgoing edges: (A, B) weight 4, (A, C) weight 2.",
        "Relax B: dist[B] = min(INF, 0 + 4) = 4. Push (4, B).",
        "Relax C: dist[C] = min(INF, 0 + 2) = 2. Push (2, C). PQ contains: [(2, C), (4, B)]."
      ],
      "pseudoLines": [
        6,
        8,
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 4,
              "directed": true
            },
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            },
            {
              "from": "C",
              "to": "D",
              "weight": 8,
              "directed": true
            }
          ],
          "visited": [
            "A",
            "C"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "dist[C]",
          "value": "2",
          "highlight": true
        },
        {
          "label": "dist[B]",
          "value": "4"
        },
        {
          "label": "Min in PQ",
          "value": "(2, C)"
        }
      ]
    },
    {
      "id": "dijk-pop-c",
      "title": "Pop Min (2, C): Discover Shorter Path to B",
      "tag": "POP",
      "body": [
        "Pop min (2, C). Inspect outgoing edges from C: (C, B) weight 1, (C, D) weight 8.",
        "Relax B: dist[C] + 1 = 2 + 1 = 3 < dist[B] (4)! Path A->C->B (3) is shorter than direct edge A->B (4).",
        "Update dist[B] = 3. Push (3, B).",
        "Relax D: dist[C] + 8 = 2 + 8 = 10. Update dist[D] = 10. Push (10, D)."
      ],
      "pseudoLines": [
        8,
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 4,
              "directed": true
            },
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            },
            {
              "from": "C",
              "to": "D",
              "weight": 8,
              "directed": true
            }
          ],
          "visited": [
            "A",
            "C",
            "B"
          ],
          "current": "C"
        }
      },
      "insightValues": [
        {
          "label": "Shorter Path to B",
          "value": "3 (via C)",
          "highlight": true
        },
        {
          "label": "dist[D]",
          "value": "10"
        },
        {
          "label": "Next Min PQ",
          "value": "(3, B)"
        }
      ]
    },
    {
      "id": "dijk-pop-b",
      "title": "Pop Min (3, B): Relax Edge to D",
      "tag": "POP",
      "body": [
        "Pop min (3, B). Inspect outgoing edge: (B, D) weight 5.",
        "Relax D: dist[B] + 5 = 3 + 5 = 8 < dist[D] (10)! Path A->C->B->D costs only 8, beating 10.",
        "Update dist[D] = 8. Push (8, D)."
      ],
      "pseudoLines": [
        8,
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 4,
              "directed": true
            },
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            },
            {
              "from": "C",
              "to": "D",
              "weight": 8,
              "directed": true
            }
          ],
          "visited": [
            "A",
            "C",
            "B",
            "D"
          ],
          "current": "B"
        }
      },
      "insightValues": [
        {
          "label": "Shorter Path to D",
          "value": "8 (via B)",
          "highlight": true
        },
        {
          "label": "Optimal Path to D",
          "value": "A -> C -> B -> D"
        }
      ]
    },
    {
      "id": "dijk-pop-stale-b",
      "title": "Stale Distance Skipping: (4, B)",
      "tag": "COMPARE",
      "body": [
        "Next in PQ is the older entry (4, B). Check: d = 4 > dist[B] (3).",
        "Condition `d > dist[u]` evaluates to True! This is a stale lazy-deletion entry. Discard in O(1) time without relaxing."
      ],
      "pseudoLines": [
        7
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 4,
              "directed": true
            },
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            },
            {
              "from": "C",
              "to": "D",
              "weight": 8,
              "directed": true
            }
          ],
          "visited": [
            "A",
            "C",
            "B",
            "D"
          ],
          "current": "B"
        }
      },
      "insightValues": [
        {
          "label": "Stale Entry",
          "value": "(4, B)"
        },
        {
          "label": "Action",
          "value": "Skipped (4 > 3)",
          "highlight": true
        }
      ]
    },
    {
      "id": "dijk-pop-d",
      "title": "Pop Min (8, D): Shortest Path Confirmed",
      "tag": "POP",
      "body": [
        "Pop min (8, D). Node D has no outgoing edges.",
        "Next in PQ is stale (10, D), which is skipped (10 > 8). Priority queue becomes empty."
      ],
      "pseudoLines": [
        6,
        7
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 4,
              "directed": true
            },
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            },
            {
              "from": "C",
              "to": "D",
              "weight": 8,
              "directed": true
            }
          ],
          "visited": [
            "A",
            "C",
            "B",
            "D"
          ],
          "current": "D"
        }
      },
      "insightValues": [
        {
          "label": "Final dist[D]",
          "value": "8",
          "highlight": true
        },
        {
          "label": "PQ Empty",
          "value": "True"
        }
      ]
    },
    {
      "id": "dijk-result",
      "title": "Final Shortest Path Distance Table",
      "tag": "VISIT",
      "body": [
        "All shortest paths from source A are finalized:",
        "dist[A] = 0 (Path: [A])",
        "dist[B] = 3 (Path: A -> C -> B)",
        "dist[C] = 2 (Path: A -> C)",
        "dist[D] = 8 (Path: A -> C -> B -> D)"
      ],
      "pseudoLines": [
        2,
        10
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            }
          ],
          "visited": [
            "A",
            "C",
            "B",
            "D"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "dist[A]",
          "value": "0"
        },
        {
          "label": "dist[B]",
          "value": "3"
        },
        {
          "label": "dist[C]",
          "value": "2"
        },
        {
          "label": "dist[D]",
          "value": "8",
          "highlight": true
        }
      ]
    },
    {
      "id": "dijk-summary",
      "title": "Complexity & Negative Weight Warning",
      "tag": "DONE",
      "body": [
        "Using a binary heap, Dijkstra runs in O((|V| + |E|) log |V|) time and O(|V|) memory.",
        "CRITICAL PITFALL: Dijkstra fails on negative edge weights! Once a vertex is marked settled, Dijkstra assumes its shortest path is final. Negative edges violate this greedy invariant. Use Bellman-Ford for negative weights."
      ],
      "pseudoLines": [
        1,
        5
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 200,
              "y": 60
            },
            {
              "id": "C",
              "x": 200,
              "y": 180
            },
            {
              "id": "D",
              "x": 320,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "C",
              "weight": 2,
              "directed": true
            },
            {
              "from": "C",
              "to": "B",
              "weight": 1,
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "weight": 5,
              "directed": true
            }
          ],
          "visited": [
            "A",
            "C",
            "B",
            "D"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O((|V| + |E|) log |V|)"
        },
        {
          "label": "Negative Edges",
          "value": "UNSUPPORTED (Fatal error)",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(|V|)"
        }
      ]
    }
  ]
};

export default lesson;
