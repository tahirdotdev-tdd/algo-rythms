import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "graph-intro",
  "chapterId": 8,
  "lessonIdx": 1,
  "totalInChapter": 13,
  "title": "Graph Introduction",
  "insightLabel": "Graph Structure & Representation",
  "pseudocode": [
    "// Graph G = (V, E)",
    "// V = set of vertices (nodes)",
    "// E = set of edges (connections)",
    "",
    "// Adjacency List Representation:",
    "adjList = {",
    "    \"A\": [\"B\", \"C\"],",
    "    \"B\": [\"A\", \"D\"],",
    "    \"C\": [\"A\", \"D\"],",
    "    \"D\": [\"B\", \"C\", \"E\"],",
    "    \"E\": [\"D\"]",
    "}"
  ],
  "steps": [
    {
      "id": "gi-goal",
      "title": "Goal & Sample Input: The Graph Concept",
      "tag": "SETUP",
      "body": [
        "A Graph G = (V, E) is a non-linear data structure comprising a set of vertices (V) and edges (E) connecting pairs of vertices.",
        "We define a 5-node graph with vertices {A, B, C, D, E}. Node A connects to B and C."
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
          "label": "Vertices |V|",
          "value": "3 initialized"
        },
        {
          "label": "Edges |E|",
          "value": "2 undirected"
        },
        {
          "label": "Source Node",
          "value": "A",
          "highlight": true
        }
      ]
    },
    {
      "id": "gi-expand-d",
      "title": "Adding Vertex D and Connecting Edges",
      "tag": "PUSH",
      "body": [
        "Add vertex D to the network. Vertex D forms connections with both B and C, creating an alternate path between A and D.",
        "The degree of vertex B and C increases to 2 (each has 2 incident edges)."
      ],
      "pseudoLines": [
        8,
        9,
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
              "y": 120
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
              "to": "D",
              "directed": false
            }
          ],
          "visited": [
            "A",
            "B",
            "C"
          ],
          "current": "D"
        }
      },
      "insightValues": [
        {
          "label": "New Vertex",
          "value": "D",
          "highlight": true
        },
        {
          "label": "Degree of B",
          "value": "2"
        },
        {
          "label": "Degree of C",
          "value": "2"
        },
        {
          "label": "Cycle Present?",
          "value": "Yes (A-B-D-C-A)"
        }
      ]
    },
    {
      "id": "gi-add-e",
      "title": "Adding Leaf Vertex E: Degree 1",
      "tag": "PUSH",
      "body": [
        "Add vertex E connected solely to D. Vertex E has degree 1 (a pendant vertex).",
        "Total graph now contains 5 vertices and 5 edges."
      ],
      "pseudoLines": [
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
              "x": 280,
              "y": 120
            },
            {
              "id": "E",
              "x": 380,
              "y": 120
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
              "to": "D",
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
          "current": "E"
        }
      },
      "insightValues": [
        {
          "label": "Total Vertices |V|",
          "value": "5"
        },
        {
          "label": "Total Edges |E|",
          "value": "5"
        },
        {
          "label": "Degree of D",
          "value": "3 (Hub node)",
          "highlight": true
        },
        {
          "label": "Degree of E",
          "value": "1"
        }
      ]
    },
    {
      "id": "gi-directed-vs-undirected",
      "title": "Directed vs. Undirected Edges",
      "tag": "COMPARE",
      "body": [
        "In an undirected graph, an edge (u, v) is symmetric: traversal is allowed in both directions (u <-> v).",
        "In a directed graph (digraph), an arrow u -> v permits movement only from source u to destination v. In-degree and out-degree are counted separately."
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
              "y": 120
            },
            {
              "id": "E",
              "x": 380,
              "y": 120
            }
          ],
          "edges": [
            {
              "from": "A",
              "to": "B",
              "directed": true
            },
            {
              "from": "A",
              "to": "C",
              "directed": true
            },
            {
              "from": "B",
              "to": "D",
              "directed": true
            },
            {
              "from": "C",
              "to": "D",
              "directed": true
            },
            {
              "from": "D",
              "to": "E",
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
          "label": "Graph Type",
          "value": "Directed (DAG)",
          "highlight": true
        },
        {
          "label": "Node A Out-Degree",
          "value": "2"
        },
        {
          "label": "Node D In-Degree",
          "value": "2"
        }
      ]
    },
    {
      "id": "gi-adj-list-inspection",
      "title": "Storage: Adjacency List vs. Adjacency Matrix",
      "tag": "VISIT",
      "body": [
        "Adjacency List stores an array/hash map of neighbor lists. Space complexity: O(|V| + |E|), ideal for sparse graphs.",
        "Adjacency Matrix uses a |V| x |V| 2D grid. Space complexity: O(|V|^2), ideal for dense graphs requiring O(1) edge existence queries."
      ],
      "pseudoLines": [
        5,
        6,
        7,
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
              "x": 280,
              "y": 120
            },
            {
              "id": "E",
              "x": 380,
              "y": 120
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
              "to": "D",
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
          "label": "Adj List Space",
          "value": "O(|V| + |E|)",
          "highlight": true
        },
        {
          "label": "Adj Matrix Space",
          "value": "O(|V|^2)"
        },
        {
          "label": "Preferred For",
          "value": "Sparse real-world graphs"
        }
      ]
    },
    {
      "id": "gi-handshaking",
      "title": "The Handshaking Lemma",
      "tag": "COMPARE",
      "body": [
        "The Handshaking Lemma states: sum of degrees of all vertices equals exactly 2 * |E|.",
        "For our graph: deg(A)=2, deg(B)=2, deg(C)=2, deg(D)=3, deg(E)=1. Sum = 2 + 2 + 2 + 3 + 1 = 10 = 2 * 5. Corroborated."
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
              "y": 120
            },
            {
              "id": "E",
              "x": 380,
              "y": 120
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
              "to": "D",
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
          "label": "Sum of Degrees",
          "value": "10"
        },
        {
          "label": "2 * |E|",
          "value": "2 * 5 = 10",
          "highlight": true
        },
        {
          "label": "Odd Degree Vertices",
          "value": "Must be even count (D, E)"
        }
      ]
    },
    {
      "id": "gi-summary",
      "title": "Complexity & Graph Classes",
      "tag": "DONE",
      "body": [
        "Graphs model social networks, road maps, web link graphs, compiler dependency trees, and electronic circuits.",
        "Common Pitfall: Using an Adjacency Matrix on large sparse graphs (e.g. 1M vertices), which causes Out-Of-Memory errors (1M x 1M = 1TB RAM)."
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
              "y": 120
            },
            {
              "id": "E",
              "x": 380,
              "y": 120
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
              "to": "D",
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
          "label": "Time to Iterate Neighbors",
          "value": "O(deg(v))"
        },
        {
          "label": "Edge Query Time",
          "value": "O(deg(v)) or O(1) hash"
        },
        {
          "label": "Space Recommended",
          "value": "O(|V| + |E|)",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
