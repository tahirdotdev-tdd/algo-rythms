import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "dfs",
  "chapterId": 8,
  "lessonIdx": 3,
  "totalInChapter": 13,
  "title": "Depth-First Search",
  "insightLabel": "DFS Call Stack & Backtracking",
  "pseudocode": [
    "function dfs(u, visited):",
    "    visited.add(u)",
    "    for v in graph.neighbors(u):",
    "        if v not in visited:",
    "            dfs(v, visited)",
    "    // Backtrack upon returning"
  ],
  "steps": [
    {
      "id": "dfs-goal",
      "title": "Goal & Sample Input: Deep Recursive Traversal",
      "tag": "SETUP",
      "body": [
        "Depth-First Search (DFS) plunges down a branch as far as possible before backtracking.",
        "Input graph: A connected to {B, C}; B connected to {D}; C connected to {E}; D connected to {E}. Start at A."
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
          "label": "Call Stack",
          "value": "[\"dfs(A)\"]"
        },
        {
          "label": "Visited",
          "value": "{\"A\"}",
          "highlight": true
        },
        {
          "label": "Action",
          "value": "Visit root A"
        }
      ]
    },
    {
      "id": "dfs-recurse-b",
      "title": "Recurse: A -> B",
      "tag": "RECURSE",
      "body": [
        "From A, inspect first neighbor B. Since B is unvisited, call dfs(B).",
        "Mark B visited. Call stack depth increases to 2."
      ],
      "pseudoLines": [
        3,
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
            "B"
          ],
          "current": "B"
        }
      },
      "insightValues": [
        {
          "label": "Call Stack",
          "value": "[\"dfs(A)\", \"dfs(B)\"]",
          "highlight": true
        },
        {
          "label": "Current Vertex",
          "value": "B"
        },
        {
          "label": "Stack Depth",
          "value": "2"
        }
      ]
    },
    {
      "id": "dfs-recurse-d",
      "title": "Recurse: B -> D",
      "tag": "RECURSE",
      "body": [
        "From B, neighbor A is already visited. Unvisited neighbor D is found. Call dfs(D).",
        "Mark D visited. Call stack depth is 3."
      ],
      "pseudoLines": [
        3,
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
            "D"
          ],
          "current": "D"
        }
      },
      "insightValues": [
        {
          "label": "Call Stack",
          "value": "[\"dfs(A)\", \"dfs(B)\", \"dfs(D)\"]",
          "highlight": true
        },
        {
          "label": "Current Vertex",
          "value": "D"
        },
        {
          "label": "Active Branch",
          "value": "A -> B -> D"
        }
      ]
    },
    {
      "id": "dfs-recurse-e",
      "title": "Recurse: D -> E",
      "tag": "RECURSE",
      "body": [
        "From D, neighbor B is visited. Unvisited neighbor E is found. Call dfs(E).",
        "Mark E visited. Stack reaches max depth: 4 frames."
      ],
      "pseudoLines": [
        3,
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
            "D",
            "E"
          ],
          "current": "E"
        }
      },
      "insightValues": [
        {
          "label": "Call Stack",
          "value": "[\"dfs(A)\", \"dfs(B)\", \"dfs(D)\", \"dfs(E)\"]",
          "highlight": true
        },
        {
          "label": "Current Vertex",
          "value": "E"
        },
        {
          "label": "Deepest Depth",
          "value": "4"
        }
      ]
    },
    {
      "id": "dfs-recurse-c",
      "title": "Recurse: E -> C",
      "tag": "RECURSE",
      "body": [
        "From E, neighbor D is visited. Unvisited neighbor C is found! Call dfs(C).",
        "Mark C visited. All 5 vertices are now visited: {A, B, D, E, C}."
      ],
      "pseudoLines": [
        3,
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
          "current": "C"
        }
      },
      "insightValues": [
        {
          "label": "Call Stack Depth",
          "value": "5 frames",
          "highlight": true
        },
        {
          "label": "Current Vertex",
          "value": "C"
        },
        {
          "label": "Total Visited",
          "value": "5 / 5"
        }
      ]
    },
    {
      "id": "dfs-backtrack-c-e-d",
      "title": "Backtrack: C -> E -> D -> B",
      "tag": "RETURN",
      "body": [
        "From C: neighbor A is visited, neighbor E is visited. All neighbors exhausted! Return from dfs(C).",
        "Pop dfs(C), then dfs(E), then dfs(D). Control backtracks to B, then to A."
      ],
      "pseudoLines": [
        6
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
          "label": "Unwinding Stack",
          "value": "Returned to dfs(A)",
          "highlight": true
        },
        {
          "label": "Neighbor C from A",
          "value": "Already visited (Skip)"
        },
        {
          "label": "Backtrack Count",
          "value": "4 pops"
        }
      ]
    },
    {
      "id": "dfs-finish",
      "title": "DFS Completion & Traversal Order",
      "tag": "VISIT",
      "body": [
        "DFS concludes as dfs(A) finishes. Discovery order: A -> B -> D -> E -> C.",
        "Finish time order (topological exit): C -> E -> D -> B -> A."
      ],
      "pseudoLines": [
        1,
        6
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
          "label": "Discovery Order",
          "value": "A, B, D, E, C",
          "highlight": true
        },
        {
          "label": "Finish Order",
          "value": "C, E, D, B, A"
        },
        {
          "label": "Spanning Tree",
          "value": "Hamiltonian Path"
        }
      ]
    },
    {
      "id": "dfs-summary",
      "title": "Complexity & Stack Overflow Pitfall",
      "tag": "DONE",
      "body": [
        "DFS operates in O(|V| + |E|) time and O(|V|) memory (call stack height).",
        "Common Pitfall: On very deep or cyclical graphs, recursive DFS can trigger Python/JavaScript call stack overflow (`Maximum call stack size exceeded`). Use an iterative DFS with an explicit stack array for deep graphs."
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
          "value": "O(|V|) call stack"
        },
        {
          "label": "Recursion Guard",
          "value": "Use iterative stack for deep trees",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
