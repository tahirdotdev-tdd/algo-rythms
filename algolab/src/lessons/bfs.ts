import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bfs",
  "chapterId": 8,
  "lessonIdx": 2,
  "totalInChapter": 13,
  "title": "Breadth-First Search",
  "insightLabel": "BFS Queue & Frontier Traversal",
  "pseudocode": [
    "function bfs(graph, start):",
    "    queue = [start]",
    "    visited = {start}",
    "    while queue is not empty:",
    "        u = queue.pop(0)",
    "        for v in graph.neighbors(u):",
    "            if v not in visited:",
    "                visited.add(v)",
    "                queue.append(v)"
  ],
  "steps": [
    {
      "id": "bfs-goal",
      "title": "Goal & Sample Input: Shortest Path Unweighted",
      "tag": "SETUP",
      "body": [
        "Breadth-First Search (BFS) explores all vertices at current depth distance k before advancing to distance k+1.",
        "Sample Graph: A connected to {B, C}; B connected to {D}; C connected to {E}; D connected to {E}. Start vertex = A."
      ],
      "pseudoLines": [
        1,
        2,
        3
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
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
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
          "label": "Queue",
          "value": "[\"A\"]"
        },
        {
          "label": "Visited Set",
          "value": "{\"A\"}",
          "highlight": true
        },
        {
          "label": "Current Distance",
          "value": "dist = 0"
        }
      ]
    },
    {
      "id": "bfs-dequeue-a",
      "title": "Dequeue A: Discover Level 1 Neighbors (B & C)",
      "tag": "POP",
      "body": [
        "Pop u = A from queue. Inspect neighbors of A: {B, C}. Neither is visited.",
        "Mark B and C visited; enqueue both: queue = [B, C]. Distance to B and C is 1."
      ],
      "pseudoLines": [
        5,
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
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "Popped Node",
          "value": "A"
        },
        {
          "label": "Queue",
          "value": "[\"B\", \"C\"]",
          "highlight": true
        },
        {
          "label": "Enqueued Level",
          "value": "Level 1 (dist = 1)"
        }
      ]
    },
    {
      "id": "bfs-dequeue-b",
      "title": "Dequeue B: Discover Neighbor D",
      "tag": "POP",
      "body": [
        "Pop u = B from queue front. Inspect neighbors of B: A (already visited), D (unvisited).",
        "Mark D visited and append to queue: queue = [C, D]. Distance to D is dist(B) + 1 = 2."
      ],
      "pseudoLines": [
        5,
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
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D"
          ],
          "current": "B"
        }
      },
      "insightValues": [
        {
          "label": "Current Node",
          "value": "B"
        },
        {
          "label": "Discovered",
          "value": "D",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"C\", \"D\"]"
        }
      ]
    },
    {
      "id": "bfs-dequeue-c",
      "title": "Dequeue C: Discover Neighbor E",
      "tag": "POP",
      "body": [
        "Pop u = C from queue front. Inspect neighbors of C: A (visited), E (unvisited).",
        "Mark E visited and append to queue: queue = [D, E]. Distance to E is dist(C) + 1 = 2."
      ],
      "pseudoLines": [
        5,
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
              "id": "A",
              "x": 80,
              "y": 120
            },
            {
              "id": "B",
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "current": "C"
        }
      },
      "insightValues": [
        {
          "label": "Current Node",
          "value": "C"
        },
        {
          "label": "Discovered",
          "value": "E",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"D\", \"E\"]"
        }
      ]
    },
    {
      "id": "bfs-dequeue-d",
      "title": "Dequeue D: Cross-Edge Inspection",
      "tag": "POP",
      "body": [
        "Pop u = D. Inspect neighbors: B (visited), E (already in visited set!).",
        "Because E is already visited, do NOT re-enqueue it. Edge (D, E) is a cross edge."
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
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "current": "D"
        }
      },
      "insightValues": [
        {
          "label": "Current Node",
          "value": "D"
        },
        {
          "label": "Cross Edge",
          "value": "D - E (E already visited)",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"E\"]"
        }
      ]
    },
    {
      "id": "bfs-dequeue-e",
      "title": "Dequeue E: Exhaustion of Frontier",
      "tag": "POP",
      "body": [
        "Pop u = E. Neighbors: C (visited), D (visited). No unvisited neighbors remain.",
        "Queue becomes completely empty: queue = []."
      ],
      "pseudoLines": [
        4,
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
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "current": "E"
        }
      },
      "insightValues": [
        {
          "label": "Queue Status",
          "value": "Empty []",
          "highlight": true
        },
        {
          "label": "All Vertices Visited",
          "value": "5 / 5"
        }
      ]
    },
    {
      "id": "bfs-shortest-path-tree",
      "title": "BFS Spanning Tree & Shortest Distances",
      "tag": "VISIT",
      "body": [
        "BFS guarantees shortest path in unweighted graphs: dist(A) = 0, dist(B) = 1, dist(C) = 1, dist(D) = 2, dist(E) = 2.",
        "The tree edges traversed form a BFS Spanning Tree of minimum depth."
      ],
      "pseudoLines": [
        8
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
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "Shortest to D",
          "value": "2 edges (A->B->D)",
          "highlight": true
        },
        {
          "label": "Shortest to E",
          "value": "2 edges (A->C->E)"
        },
        {
          "label": "Property",
          "value": "Optimal unweighted"
        }
      ]
    },
    {
      "id": "bfs-summary",
      "title": "Complexity & Pitfalls",
      "tag": "DONE",
      "body": [
        "BFS runs in O(|V| + |E|) time and O(|V|) memory using an adjacency list and FIFO queue.",
        "Common Pitfall: Marking a vertex visited when it is dequeued instead of when it is enqueued, leading to duplicate entries and exponential queue explosion."
      ],
      "pseudoLines": [
        7,
        8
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
              "x": 180,
              "y": 60
            },
            {
              "id": "C",
              "x": 180,
              "y": 180
            },
            {
              "id": "D",
              "x": 280,
              "y": 60
            },
            {
              "id": "E",
              "x": 280,
              "y": 180
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "directed": false
            },
            {
              "from": "C",
              "to": "E",
              "directed": false
            },
            {
              "from": "D",
              "to": "E",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D",
            "E"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(|V| + |E|)"
        },
        {
          "label": "Space Complexity",
          "value": "O(|V|)"
        },
        {
          "label": "Mark Rule",
          "value": "Mark visited upon ENQUEUE",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
