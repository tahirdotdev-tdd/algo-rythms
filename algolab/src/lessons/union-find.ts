import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "union-find",
  "chapterId": 8,
  "lessonIdx": 8,
  "totalInChapter": 13,
  "title": "Union Find",
  "insightLabel": "Disjoint Set Union & Path Compression",
  "pseudocode": [
    "class UnionFind:",
    "    function find(i):",
    "        if parent[i] == i: return i",
    "        parent[i] = find(parent[i]) // Path Compression",
    "        return parent[i]",
    "",
    "    function union(i, j):",
    "        rootI = find(i); rootJ = find(j)",
    "        if rootI == rootJ: return false // Cycle detected!",
    "        if rank[rootI] < rank[rootJ]: parent[rootI] = rootJ",
    "        else if rank[rootI] > rank[rootJ]: parent[rootJ] = rootI",
    "        else: parent[rootJ] = rootI; rank[rootI] += 1",
    "        return true"
  ],
  "steps": [
    {
      "id": "uf-goal",
      "title": "Goal & Sample Input: 5 Disjoint Sets",
      "tag": "SETUP",
      "body": [
        "Disjoint Set Union (DSU / Union-Find) maintains partitions of elements and answers connectivity queries in near-constant amortized time: O(alpha(n)).",
        "Initial state: 5 elements {0, 1, 2, 3, 4}. Every element is its own parent: parent = [0, 1, 2, 3, 4], rank = [0, 0, 0, 0, 0]."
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
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [],
          "visited": [
            "0"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Set Count",
          "value": "5 components"
        },
        {
          "label": "parent",
          "value": "[0, 1, 2, 3, 4]",
          "highlight": true
        },
        {
          "label": "rank",
          "value": "[0, 0, 0, 0, 0]"
        }
      ]
    },
    {
      "id": "uf-union-0-1",
      "title": "Union(0, 1): Merge Components",
      "tag": "SWAP",
      "body": [
        "Call union(0, 1). find(0) = 0, find(1) = 1. Roots differ.",
        "Both have rank 0. Attach 1 under 0: parent[1] = 0. Increment rank[0] to 1.",
        "Component count drops from 5 to 4."
      ],
      "pseudoLines": [
        7,
        8,
        11
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            }
          ],
          "visited": [
            "0",
            "1"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Merged",
          "value": "0 and 1"
        },
        {
          "label": "Root",
          "value": "0",
          "highlight": true
        },
        {
          "label": "rank[0]",
          "value": "1"
        }
      ]
    },
    {
      "id": "uf-union-2-3",
      "title": "Union(2, 3): Merge Components",
      "tag": "SWAP",
      "body": [
        "Call union(2, 3). find(2) = 2, find(3) = 3.",
        "Attach 3 under 2: parent[3] = 2. rank[2] becomes 1.",
        "Components: {0, 1}, {2, 3}, {4}. Total components = 3."
      ],
      "pseudoLines": [
        7,
        8,
        11
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
              "directed": false
            }
          ],
          "visited": [
            "2",
            "3"
          ],
          "current": "2"
        }
      },
      "insightValues": [
        {
          "label": "Merged",
          "value": "2 and 3"
        },
        {
          "label": "Component Count",
          "value": "3",
          "highlight": true
        }
      ]
    },
    {
      "id": "uf-union-1-3",
      "title": "Union(1, 3): Find Roots & Union by Rank",
      "tag": "SWAP",
      "body": [
        "Call union(1, 3). find(1) traces parent[1] = 0 (root 0).",
        "find(3) traces parent[3] = 2 (root 2).",
        "Both root 0 and root 2 have rank 1. Attach 2 under 0: parent[2] = 0. rank[0] increments to 2."
      ],
      "pseudoLines": [
        7,
        11
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "0",
              "to": "2",
              "directed": false
            },
            {
              "from": "2",
              "to": "3",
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
          "label": "Unified Tree Root",
          "value": "0",
          "highlight": true
        },
        {
          "label": "Subtree Nodes",
          "value": "{0, 1, 2, 3}"
        },
        {
          "label": "rank[0]",
          "value": "2"
        }
      ]
    },
    {
      "id": "uf-path-compression",
      "title": "Path Compression in Action: find(3)",
      "tag": "MOVE",
      "body": [
        "Query find(3): 3 -> parent 2 -> parent 0 (root).",
        "Path Compression flattens the tree: assigns parent[3] = 0 directly!",
        "Future queries for 3 now take strictly O(1) time instead of walking up the ancestor chain."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "0",
              "to": "2",
              "directed": false
            },
            {
              "from": "0",
              "to": "3",
              "directed": false
            }
          ],
          "visited": [
            "0",
            "3"
          ],
          "current": "3"
        }
      },
      "insightValues": [
        {
          "label": "Direct Parent of 3",
          "value": "0 (Compressed!)",
          "highlight": true
        },
        {
          "label": "Tree Depth",
          "value": "Flattened to 1"
        }
      ]
    },
    {
      "id": "uf-cycle-detection",
      "title": "Cycle Detection: Query union(1, 2)",
      "tag": "COMPARE",
      "body": [
        "Attempt to add edge (1, 2): call union(1, 2).",
        "find(1) = 0. find(2) = 0. Both elements share the exact same root (0)!",
        "Since rootI == rootJ, adding edge (1, 2) would create a cycle! Edge rejected."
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
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "0",
              "to": "2",
              "directed": false
            },
            {
              "from": "0",
              "to": "3",
              "directed": false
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
          "label": "find(1)",
          "value": "0"
        },
        {
          "label": "find(2)",
          "value": "0"
        },
        {
          "label": "Cycle Detected?",
          "value": "YES (Edge Rejected)",
          "highlight": true
        }
      ]
    },
    {
      "id": "uf-connected-check",
      "title": "Query Connectivity: connected(1, 4)",
      "tag": "COMPARE",
      "body": [
        "Query whether node 1 and 4 are in the same connected component.",
        "find(1) = 0; find(4) = 4. Roots differ (0 != 4). Nodes 1 and 4 are NOT connected."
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
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "0",
              "to": "2",
              "directed": false
            },
            {
              "from": "0",
              "to": "3",
              "directed": false
            }
          ],
          "visited": [
            "1",
            "4"
          ],
          "current": "4"
        }
      },
      "insightValues": [
        {
          "label": "connected(1, 4)",
          "value": "False (Disjoint)",
          "highlight": true
        },
        {
          "label": "Component 1",
          "value": "{0, 1, 2, 3}"
        },
        {
          "label": "Component 2",
          "value": "{4}"
        }
      ]
    },
    {
      "id": "uf-summary",
      "title": "Complexity & Inverse Ackermann Bound",
      "tag": "DONE",
      "body": [
        "Combining Path Compression and Union by Rank yields an amortized time per operation of O(alpha(n)), where alpha is the Inverse Ackermann function.",
        "alpha(n) <= 4 for all practical values of n (even greater than the number of atoms in the observable universe: 10^80). It is effectively O(1)."
      ],
      "pseudoLines": [
        1,
        4,
        11
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "0",
              "x": 240,
              "y": 60
            },
            {
              "id": "1",
              "x": 100,
              "y": 120
            },
            {
              "id": "2",
              "x": 140,
              "y": 240
            },
            {
              "id": "3",
              "x": 340,
              "y": 140
            },
            {
              "id": "4",
              "x": 380,
              "y": 260
            }
          ],
          "edges": [
            {
              "from": "0",
              "to": "1",
              "directed": false
            },
            {
              "from": "0",
              "to": "2",
              "directed": false
            },
            {
              "from": "0",
              "to": "3",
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
          "label": "Time per Op",
          "value": "O(alpha(n)) ≈ O(1)",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(n) for parent/rank arrays"
        },
        {
          "label": "Essential In",
          "value": "Kruskal's MST Algorithm"
        }
      ]
    }
  ]
};

export default lesson;
