import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "cycle-detection",
  "chapterId": 8,
  "lessonIdx": 12,
  "totalInChapter": 13,
  "title": "Cycle Detection",
  "insightLabel": "3-Color State DFS (Back-Edge Detection)",
  "pseudocode": [
    "// 3-Coloring States for Directed Graph:",
    "// 0: WHITE (Unvisited)",
    "// 1: GRAY  (Visiting / On active recursion call stack)",
    "// 2: BLACK (Finished / Fully explored)",
    "",
    "function hasCycle(u):",
    "    color[u] = GRAY",
    "    for v in graph.neighbors(u):",
    "        if color[v] == GRAY: return True // Back-Edge! Cycle detected",
    "        if color[v] == WHITE and hasCycle(v): return True",
    "    color[u] = BLACK",
    "    return False"
  ],
  "steps": [
    {
      "id": "cd-goal",
      "title": "Goal & Sample Graph: Directed Cycle Identification",
      "tag": "SETUP",
      "body": [
        "A cycle in a directed graph occurs when a vertex can reach itself via a directed path.",
        "We use 3-coloring: WHITE (unvisited), GRAY (active on call stack), BLACK (finished).",
        "Sample graph: 0 -> 1 -> 2 -> 0 (Cycle) and 2 -> 3."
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
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "directed": true
            },
            {
              "from": "2",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "directed": true
            }
          ],
          "visited": [],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Colors",
          "value": "All WHITE (0)"
        },
        {
          "label": "Call Stack",
          "value": "[]"
        },
        {
          "label": "Target",
          "value": "Detect Back-Edge (GRAY -> GRAY)",
          "highlight": true
        }
      ]
    },
    {
      "id": "cd-visit-0",
      "title": "Visit Node 0: Color GRAY",
      "tag": "VISIT",
      "body": [
        "Begin at node 0. Set color[0] = GRAY (currently in recursion call stack).",
        "Inspect neighbor 1 (WHITE). Recurse into node 1."
      ],
      "pseudoLines": [
        6,
        7,
        10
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
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "directed": true
            },
            {
              "from": "2",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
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
          "label": "color[0]",
          "value": "GRAY",
          "highlight": true
        },
        {
          "label": "Active Stack",
          "value": "[0]"
        }
      ]
    },
    {
      "id": "cd-visit-1",
      "title": "Visit Node 1: Color GRAY",
      "tag": "VISIT",
      "body": [
        "At node 1: set color[1] = GRAY. Stack is [0, 1].",
        "Inspect neighbor 2 (WHITE). Recurse into node 2."
      ],
      "pseudoLines": [
        6,
        7,
        10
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
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "directed": true
            },
            {
              "from": "2",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1"
          ],
          "current": "1"
        }
      },
      "insightValues": [
        {
          "label": "color[1]",
          "value": "GRAY",
          "highlight": true
        },
        {
          "label": "Active Stack",
          "value": "[0, 1]"
        }
      ]
    },
    {
      "id": "cd-visit-2",
      "title": "Visit Node 2: Color GRAY & Encounter Node 0",
      "tag": "VISIT",
      "body": [
        "At node 2: set color[2] = GRAY. Stack is [0, 1, 2].",
        "Inspect first neighbor: node 0. Check color[0]... It is GRAY!",
        "Because node 0 is currently GRAY (still on call stack), edge 2 -> 0 is a BACK-EDGE!"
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
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "directed": true
            },
            {
              "from": "2",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "3",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2"
          ],
          "current": "2"
        }
      },
      "insightValues": [
        {
          "label": "Neighbor 0 Color",
          "value": "GRAY (Active on Stack)",
          "highlight": true
        },
        {
          "label": "Edge Type",
          "value": "BACK-EDGE (2 -> 0)"
        },
        {
          "label": "Cycle Status",
          "value": "FOUND!"
        }
      ]
    },
    {
      "id": "cd-back-edge-confirmed",
      "title": "Cycle Traversal Confirmation",
      "tag": "FOUND",
      "body": [
        "A back-edge directly proves that an active ancestor is reachable from its own descendant.",
        "Cycle path: 0 -> 1 -> 2 -> 0.",
        "The function immediately returns True up the recursive chain."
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
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "directed": true
            },
            {
              "from": "2",
              "to": "0",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Cycle Length",
          "value": "3 nodes"
        },
        {
          "label": "Vertices in Cycle",
          "value": "{0, 1, 2}",
          "highlight": true
        },
        {
          "label": "Return Value",
          "value": "True"
        }
      ]
    },
    {
      "id": "cd-undirected-distinction",
      "title": "Cycle Detection in Undirected Graphs",
      "tag": "COMPARE",
      "body": [
        "In an undirected graph, 3-coloring is unnecessary: a simple 2-state visited set suffices, provided we pass `parent` in the DFS call.",
        "If neighbor v is visited AND v != parent, an undirected cycle is confirmed. Or alternatively, use Union-Find!"
      ],
      "pseudoLines": [
        9,
        10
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
              "directed": false
            },
            {
              "from": "1",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "0",
              "directed": false
            }
          ],
          "visited": [
            "0",
            "1",
            "2"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Undirected Rule",
          "value": "visited and v != parent",
          "highlight": true
        },
        {
          "label": "Alternative Tool",
          "value": "Union-Find"
        }
      ]
    },
    {
      "id": "cd-summary",
      "title": "Complexity & Deadlock Prevention",
      "tag": "DONE",
      "body": [
        "Cycle detection runs in O(|V| + |E|) time and O(|V|) memory.",
        "Applications: Operating system deadlock detection (Wait-For Graph), compiler circular import detection, build graph verification."
      ],
      "pseudoLines": [
        1,
        9,
        11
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
              "directed": true
            },
            {
              "from": "1",
              "to": "2",
              "directed": true
            },
            {
              "from": "2",
              "to": "0",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2"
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
          "label": "Space Complexity",
          "value": "O(|V|)"
        },
        {
          "label": "Deadlock Detection",
          "value": "Wait-For Graphs",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
