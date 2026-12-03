import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "kruskal",
  "chapterId": 8,
  "lessonIdx": 9,
  "totalInChapter": 13,
  "title": "Kruskal's MST",
  "insightLabel": "Greedy Edge Selection with Union-Find",
  "pseudocode": [
    "function kruskal(V, edges):",
    "    sort edges by weight ascending",
    "    dsu = UnionFind(V)",
    "    mst = []",
    "    for (u, v, w) in edges:",
    "        if dsu.union(u, v):",
    "            mst.append((u, v, w))",
    "            if mst.length == |V| - 1: break",
    "    return mst"
  ],
  "steps": [
    {
      "id": "kru-goal",
      "title": "Goal & Sample Input: Minimum Spanning Tree",
      "tag": "SETUP",
      "body": [
        "A Minimum Spanning Tree (MST) connects all |V| vertices with exactly |V| - 1 edges while minimizing the total sum of edge weights without forming cycles.",
        "Sample weighted graph: (A-B: 1), (B-C: 2), (A-C: 4), (B-D: 3), (C-D: 5). Total 4 vertices, 5 edges."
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
              "y": 80
            },
            {
              "id": "B",
              "x": 220,
              "y": 80
            },
            {
              "id": "C",
              "x": 80,
              "y": 200
            },
            {
              "id": "D",
              "x": 220,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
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
              "to": "D",
              "weight": 3,
              "directed": false
            },
            {
              "from": "C",
              "to": "D",
              "weight": 5,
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
          "label": "Edges Sorted",
          "value": "[(A,B:1), (B,C:2), (B,D:3), (A,C:4), (C,D:5)]",
          "highlight": true
        },
        {
          "label": "Target MST Edges",
          "value": "|V| - 1 = 3 edges"
        },
        {
          "label": "MST Weight",
          "value": "0"
        }
      ]
    },
    {
      "id": "kru-edge-1",
      "title": "Step 1: Pick Lightest Edge (A-B, weight 1)",
      "tag": "SWAP",
      "body": [
        "Inspect first edge: (A-B, 1).",
        "find(A) != find(B). Union succeeds! Add (A-B) to MST. Total weight = 1."
      ],
      "pseudoLines": [
        5,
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
              "y": 80
            },
            {
              "id": "B",
              "x": 220,
              "y": 80
            },
            {
              "id": "C",
              "x": 80,
              "y": 200
            },
            {
              "id": "D",
              "x": 220,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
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
          "label": "Accepted Edge",
          "value": "(A-B, 1)",
          "highlight": true
        },
        {
          "label": "MST Edges Count",
          "value": "1 / 3"
        },
        {
          "label": "Current Total Weight",
          "value": "1"
        }
      ]
    },
    {
      "id": "kru-edge-2",
      "title": "Step 2: Pick Edge (B-C, weight 2)",
      "tag": "SWAP",
      "body": [
        "Inspect next edge: (B-C, 2).",
        "find(B) = A, find(C) = C. Disjoint sets! Union succeeds. Add (B-C) to MST. Total weight = 1 + 2 = 3."
      ],
      "pseudoLines": [
        5,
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
              "y": 80
            },
            {
              "id": "B",
              "x": 220,
              "y": 80
            },
            {
              "id": "C",
              "x": 80,
              "y": 200
            },
            {
              "id": "D",
              "x": 220,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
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
          "label": "Accepted Edge",
          "value": "(B-C, 2)",
          "highlight": true
        },
        {
          "label": "MST Edges Count",
          "value": "2 / 3"
        },
        {
          "label": "Current Total Weight",
          "value": "3"
        }
      ]
    },
    {
      "id": "kru-edge-3",
      "title": "Step 3: Pick Edge (B-D, weight 3)",
      "tag": "SWAP",
      "body": [
        "Inspect next edge: (B-D, 3).",
        "find(B) = A, find(D) = D. Disjoint sets! Union succeeds. Add (B-D) to MST. Total weight = 3 + 3 = 6.",
        "MST now has |V| - 1 = 3 edges! All vertices are connected."
      ],
      "pseudoLines": [
        5,
        6,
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
              "y": 80
            },
            {
              "id": "B",
              "x": 220,
              "y": 80
            },
            {
              "id": "C",
              "x": 80,
              "y": 200
            },
            {
              "id": "D",
              "x": 220,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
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
          "label": "Accepted Edge",
          "value": "(B-D, 3)",
          "highlight": true
        },
        {
          "label": "MST Edges Count",
          "value": "3 / 3 (Target Reached)"
        },
        {
          "label": "Total Weight",
          "value": "6"
        }
      ]
    },
    {
      "id": "kru-edge-skip",
      "title": "Evaluating Remaining Edges: Cycle Rejection",
      "tag": "COMPARE",
      "body": [
        "If we inspect edge (A-C, 4): find(A) == find(C). Both already belong to the same component! Adding (A-C) would form a cycle (A-B-C-A).",
        "Similarly, edge (C-D, 5) would form cycle (B-C-D-B). Both are discarded by Union-Find."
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
              "id": "A",
              "x": 80,
              "y": 80
            },
            {
              "id": "B",
              "x": 220,
              "y": 80
            },
            {
              "id": "C",
              "x": 80,
              "y": 200
            },
            {
              "id": "D",
              "x": 220,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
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
          "label": "Edge (A-C, 4)",
          "value": "Rejected (Cycle)"
        },
        {
          "label": "Edge (C-D, 5)",
          "value": "Rejected (Cycle)"
        },
        {
          "label": "DSU Cycle Filter",
          "value": "Guarantees tree structure",
          "highlight": true
        }
      ]
    },
    {
      "id": "kru-mst-result",
      "title": "Final Minimum Spanning Tree",
      "tag": "VISIT",
      "body": [
        "Kruskal's MST is complete with edges: (A-B, 1), (B-C, 2), (B-D, 3).",
        "Minimum possible connection cost across all 4 nodes = 1 + 2 + 3 = 6."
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
              "id": "A",
              "x": 80,
              "y": 80
            },
            {
              "id": "B",
              "x": 220,
              "y": 80
            },
            {
              "id": "C",
              "x": 80,
              "y": 200
            },
            {
              "id": "D",
              "x": 220,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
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
          "label": "Total MST Cost",
          "value": "6",
          "highlight": true
        },
        {
          "label": "Edges Selected",
          "value": "3 / 5 edges"
        },
        {
          "label": "Connectivity",
          "value": "100% connected"
        }
      ]
    },
    {
      "id": "kru-summary",
      "title": "Complexity & Network Design",
      "tag": "DONE",
      "body": [
        "Kruskal's algorithm runs in O(|E| log |E|) time (dominated by edge sorting) and O(|V|) memory.",
        "Applications: Telecommunication wiring, pipeline networks, power grid design, and hierarchical clustering."
      ],
      "pseudoLines": [
        1,
        2,
        6
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "A",
              "x": 80,
              "y": 80
            },
            {
              "id": "B",
              "x": 220,
              "y": 80
            },
            {
              "id": "C",
              "x": 80,
              "y": 200
            },
            {
              "id": "D",
              "x": 220,
              "y": 200
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "weight": 1,
              "directed": false
            },
            {
              "from": "B",
              "to": "C",
              "weight": 2,
              "directed": false
            },
            {
              "from": "B",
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
          "value": "O(|E| log |E|)"
        },
        {
          "label": "Space Complexity",
          "value": "O(|V|)"
        },
        {
          "label": "Greedy Criterion",
          "value": "Always pick lightest non-cycle edge",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
