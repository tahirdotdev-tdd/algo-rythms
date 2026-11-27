import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "strongly-connected",
  "chapterId": 8,
  "lessonIdx": 11,
  "totalInChapter": 13,
  "title": "Strongly Connected Components",
  "insightLabel": "Kosaraju's Two-Pass DFS Algorithm",
  "pseudocode": [
    "function kosaraju(graph):",
    "    // Pass 1: DFS on original graph, push to stack by finish time",
    "    stack = []",
    "    for v in graph: if v not visited: dfs1(v, stack)",
    "    // Pass 2: Transpose graph (reverse all directed edges)",
    "    revGraph = transpose(graph)",
    "    // Pass 3: DFS on reversed graph in stack order",
    "    sccList = []",
    "    while stack is not empty:",
    "        u = stack.pop()",
    "        if u not visitedRev: sccList.append(dfs2(u))"
  ],
  "steps": [
    {
      "id": "scc-goal",
      "title": "Goal & Sample Digraph: Finding Mutual Reachability",
      "tag": "SETUP",
      "body": [
        "A Strongly Connected Component (SCC) of a directed graph is a maximal subgraph where every vertex is reachable from every other vertex within that subgraph.",
        "Sample 5-vertex digraph: 0->1, 1->2, 2->0 (Cycle SCC 1), 2->3 (Bridge), 3->4 (SCC 2 and 3)."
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
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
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
            },
            {
              "from": "3",
              "to": "4",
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
          "label": "Graph Type",
          "value": "Directed Graph"
        },
        {
          "label": "Expected SCCs",
          "value": "3 components: {0,1,2}, {3}, {4}",
          "highlight": true
        },
        {
          "label": "Method",
          "value": "Kosaraju's Algorithm"
        }
      ]
    },
    {
      "id": "scc-pass-1",
      "title": "Pass 1: DFS Ordering by Finish Time",
      "tag": "RECURSE",
      "body": [
        "Execute DFS on original graph. Push vertices onto stack when their search finishes:",
        "dfs(0) -> dfs(1) -> dfs(2) -> dfs(3) -> dfs(4).",
        "Node 4 finishes first (push 4), then 3 (push 3), then 2 (push 2), then 1 (push 1), finally 0 (push 0).",
        "Stack from top to bottom: [0, 1, 2, 3, 4]."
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
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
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
            },
            {
              "from": "3",
              "to": "4",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3",
            "4"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Finish Stack (Top)",
          "value": "[0, 1, 2, 3, 4]",
          "highlight": true
        },
        {
          "label": "Last to Finish",
          "value": "Node 0"
        }
      ]
    },
    {
      "id": "scc-transpose",
      "title": "Pass 2: Transpose Graph (Reverse Edges)",
      "tag": "MOVE",
      "body": [
        "Reverse the direction of every directed edge:",
        "Edges become: 1->0, 2->1, 0->2, 3->2, 4->3.",
        "Why transpose? Reversing edges traps the second DFS strictly inside its own SCC without leaking into descendant components!"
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
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
            }
          ],
          "edges": [
            {
              "from": "1",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "1",
              "directed": true
            },
            {
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "3",
              "to": "2",
              "directed": true
            },
            {
              "from": "4",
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
          "label": "Graph State",
          "value": "Transposed (Reversed Edges)",
          "highlight": true
        },
        {
          "label": "Bridge 2->3 became",
          "value": "3->2 (Cannot leak into 3)"
        }
      ]
    },
    {
      "id": "scc-extract-1",
      "title": "Pass 3 (Step 1): Pop 0 -> Extracts SCC {0, 1, 2}",
      "tag": "POP",
      "body": [
        "Pop top of stack: node 0. Start DFS on transposed graph from 0.",
        "0 reaches 2; 2 reaches 1; 1 reaches 0. Edge 3->2 points inward, so search cannot escape to 3.",
        "SCC 1 discovered: {0, 1, 2}."
      ],
      "pseudoLines": [
        9,
        10,
        11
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
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
            }
          ],
          "edges": [
            {
              "from": "1",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "1",
              "directed": true
            },
            {
              "from": "0",
              "to": "2",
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
          "label": "First SCC",
          "value": "{0, 1, 2}",
          "highlight": true
        },
        {
          "label": "Remaining Stack",
          "value": "[3, 4] (1 and 2 skipped)"
        }
      ]
    },
    {
      "id": "scc-extract-2",
      "title": "Pass 3 (Step 2): Pop 3 -> Extracts SCC {3}",
      "tag": "POP",
      "body": [
        "Skip already-visited nodes 1 and 2 on stack.",
        "Next unvisited on stack: node 3. Run DFS on transposed graph from 3.",
        "Neighbor in transposed graph is 2 (already visited!). No other neighbors.",
        "SCC 2 discovered: {3}."
      ],
      "pseudoLines": [
        9,
        10,
        11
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
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
            }
          ],
          "edges": [
            {
              "from": "1",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "1",
              "directed": true
            },
            {
              "from": "0",
              "to": "2",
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
          "label": "Second SCC",
          "value": "{3}",
          "highlight": true
        },
        {
          "label": "Remaining Stack",
          "value": "[4]"
        }
      ]
    },
    {
      "id": "scc-extract-3",
      "title": "Pass 3 (Step 3): Pop 4 -> Extracts SCC {4}",
      "tag": "POP",
      "body": [
        "Pop last node 4 from stack. Run DFS from 4.",
        "Transposed neighbor is 3 (already visited).",
        "SCC 3 discovered: {4}. Stack is now empty."
      ],
      "pseudoLines": [
        9,
        10,
        11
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
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
            }
          ],
          "edges": [
            {
              "from": "1",
              "to": "0",
              "directed": true
            },
            {
              "from": "2",
              "to": "1",
              "directed": true
            },
            {
              "from": "0",
              "to": "2",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3",
            "4"
          ],
          "current": "4"
        }
      },
      "insightValues": [
        {
          "label": "Third SCC",
          "value": "{4}",
          "highlight": true
        },
        {
          "label": "Total SCCs Discovered",
          "value": "3"
        }
      ]
    },
    {
      "id": "scc-condensation",
      "title": "Condensation Graph: DAG of Components",
      "tag": "VISIT",
      "body": [
        "Contracting each SCC into a single super-node creates the Condensation Graph.",
        "Theorem: The condensation graph of ANY directed graph is guaranteed to be a Directed Acyclic Graph (DAG): SCC1 -> SCC2 -> SCC3."
      ],
      "pseudoLines": [
        8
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
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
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
            },
            {
              "from": "3",
              "to": "4",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3",
            "4"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "SCC 1",
          "value": "{0, 1, 2}"
        },
        {
          "label": "SCC 2",
          "value": "{3}"
        },
        {
          "label": "SCC 3",
          "value": "{4}"
        },
        {
          "label": "Condensation Graph",
          "value": "Guaranteed DAG",
          "highlight": true
        }
      ]
    },
    {
      "id": "scc-summary",
      "title": "Complexity & Tarjan vs. Kosaraju",
      "tag": "DONE",
      "body": [
        "Kosaraju's algorithm executes in strictly linear O(|V| + |E|) time (two simple DFS passes) and O(|V|) memory.",
        "Alternative: Tarjan's algorithm finds SCCs in a single DFS pass using `low-link` values and a stack, saving one edge-reversal pass."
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
              "id": "0",
              "x": 80,
              "y": 80
            },
            {
              "id": "1",
              "x": 180,
              "y": 80
            },
            {
              "id": "2",
              "x": 130,
              "y": 180
            },
            {
              "id": "3",
              "x": 260,
              "y": 140
            },
            {
              "id": "4",
              "x": 360,
              "y": 140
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
            },
            {
              "from": "3",
              "to": "4",
              "directed": true
            }
          ],
          "visited": [
            "0",
            "1",
            "2",
            "3",
            "4"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(|V| + |E|)",
          "highlight": true
        },
        {
          "label": "Pass Count",
          "value": "2 DFS passes"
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
