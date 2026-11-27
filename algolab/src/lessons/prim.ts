import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "prim",
  "chapterId": 8,
  "lessonIdx": 10,
  "totalInChapter": 13,
  "title": "Prim's MST",
  "insightLabel": "Cut Property & Growing Tree MST",
  "pseudocode": [
    "function prim(V, graph, start):",
    "    visited = {start}",
    "    pq = PriorityQueue(graph.edges(start)) // (weight, u, v)",
    "    mst = []",
    "    while pq is not empty and mst.length < |V| - 1:",
    "        w, u, v = pq.popMin()",
    "        if v in visited: continue",
    "        visited.add(v)",
    "        mst.append((u, v, w))",
    "        for neighbor, weight in graph.edges(v):",
    "            if neighbor not in visited: pq.push((weight, v, neighbor))"
  ],
  "steps": [
    {
      "id": "prim-goal",
      "title": "Goal & Sample Input: Growing the Tree from Root A",
      "tag": "SETUP",
      "body": [
        "Prim's algorithm grows a single Minimum Spanning Tree by always crossing the cut with the minimum weight edge from the currently visited tree to unvisited vertices.",
        "Graph: (A-B: 2), (A-C: 4), (B-C: 1), (B-D: 7), (C-D: 3). Start at vertex A."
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
              "x": 300,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 2,
              "directed": false
            },
            {
              "from": "A",
              "to": "C",
              "weight": 4,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "D",
              "weight": 7,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 3,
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
          "label": "Tree Vertices",
          "value": "{\"A\"}"
        },
        {
          "label": "Cut Edges in PQ",
          "value": "[(A-B: 2), (A-C: 4)]",
          "highlight": true
        },
        {
          "label": "MST Cost",
          "value": "0"
        }
      ]
    },
    {
      "id": "prim-edge-ab",
      "title": "Step 1: Pick Lightest Cut Edge (A-B, weight 2)",
      "tag": "PUSH",
      "body": [
        "Pop min cut edge (A-B, weight 2). Vertex B is unvisited.",
        "Add B to tree: visited = {A, B}. Add (A-B) to MST.",
        "Push outgoing edges from B into PQ: (B-C, 1) and (B-D, 7)."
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
              "x": 300,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 1,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 3,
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
          "label": "Tree Vertices",
          "value": "{\"A\", \"B\"}"
        },
        {
          "label": "Added Edge",
          "value": "(A-B, 2)",
          "highlight": true
        },
        {
          "label": "Next Min Cut",
          "value": "(B-C, 1)"
        }
      ]
    },
    {
      "id": "prim-edge-bc",
      "title": "Step 2: Pick Lightest Cut Edge (B-C, weight 1)",
      "tag": "PUSH",
      "body": [
        "Pop min cut edge (B-C, weight 1). Vertex C is unvisited.",
        "Add C to tree: visited = {A, B, C}. Add (B-C) to MST.",
        "Push outgoing edges from C: (C-D, 3). Note that (A-C, 4) in PQ is now obsolete."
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
              "x": 300,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 1,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 3,
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C"
          ],
          "current": "C"
        }
      },
      "insightValues": [
        {
          "label": "Tree Vertices",
          "value": "{\"A\", \"B\", \"C\"}"
        },
        {
          "label": "Added Edge",
          "value": "(B-C, 1)",
          "highlight": true
        },
        {
          "label": "Current MST Cost",
          "value": "2 + 1 = 3"
        }
      ]
    },
    {
      "id": "prim-edge-cd",
      "title": "Step 3: Pick Lightest Cut Edge (C-D, weight 3)",
      "tag": "PUSH",
      "body": [
        "Available cut edges to unvisited vertex D: (C-D, 3) vs (B-D, 7).",
        "Pop min (C-D, weight 3). Add D to tree: visited = {A, B, C, D}.",
        "Add (C-D) to MST. All 4 vertices are now included!"
      ],
      "pseudoLines": [
        6,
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
              "x": 300,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 1,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 3,
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D"
          ],
          "current": "D"
        }
      },
      "insightValues": [
        {
          "label": "Added Edge",
          "value": "(C-D, 3)",
          "highlight": true
        },
        {
          "label": "Obsolete Edge Skipped",
          "value": "(B-D, 7)"
        },
        {
          "label": "MST Edges",
          "value": "3 / 3"
        }
      ]
    },
    {
      "id": "prim-mst-result",
      "title": "Final Prim MST Spanning Tree",
      "tag": "VISIT",
      "body": [
        "MST constructed with 3 edges: (A-B, 2), (B-C, 1), (C-D, 3).",
        "Total minimum weight = 2 + 1 + 3 = 6.",
        "Notice that Prim and Kruskal both produce identical total minimum costs for the same graph."
      ],
      "pseudoLines": [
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
              "x": 300,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 1,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 3,
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "Total MST Weight",
          "value": "6",
          "highlight": true
        },
        {
          "label": "Cut Property",
          "value": "Optimal at every step"
        }
      ]
    },
    {
      "id": "prim-vs-kruskal",
      "title": "Comparison: Prim vs. Kruskal",
      "tag": "COMPARE",
      "body": [
        "Prim grows a single connected tree; Kruskal grows a forest of disconnected components until they unite.",
        "Dense Graphs (|E| ≈ |V|^2): Prim with Fibonacci heap O(|E| + |V| log |V|) is faster.",
        "Sparse Graphs (|E| ≈ |V|): Kruskal O(|E| log |E|) is generally simpler and faster to implement."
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
              "x": 300,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 1,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 3,
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
            "D"
          ],
          "current": "A"
        }
      },
      "insightValues": [
        {
          "label": "Prim Best For",
          "value": "Dense Graphs",
          "highlight": true
        },
        {
          "label": "Kruskal Best For",
          "value": "Sparse Graphs"
        }
      ]
    },
    {
      "id": "prim-summary",
      "title": "Complexity & Key Takeaways",
      "tag": "DONE",
      "body": [
        "With a binary heap priority queue, Prim's algorithm runs in O((|V| + |E|) log |V|) time and O(|V|) space.",
        "Common Pitfall: Not skipping edges when the destination vertex has already been incorporated into the tree, causing unnecessary work and potential cycles."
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
              "x": 300,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 1,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 3,
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C",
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
          "label": "Space Complexity",
          "value": "O(|V|)"
        },
        {
          "label": "Key Property",
          "value": "Single growing tree",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
