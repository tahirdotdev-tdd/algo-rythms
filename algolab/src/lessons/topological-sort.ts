import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "topological-sort",
  "chapterId": 8,
  "lessonIdx": 4,
  "totalInChapter": 13,
  "title": "Topological Sort",
  "insightLabel": "Kahn's Algorithm (In-Degree Elimination)",
  "pseudocode": [
    "function kahnTopologicalSort(DAG):",
    "    inDegree = computeInDegrees(DAG)",
    "    queue = [v for v in DAG if inDegree[v] == 0]",
    "    topoOrder = []",
    "    while queue is not empty:",
    "        u = queue.pop(0)",
    "        topoOrder.append(u)",
    "        for v in DAG.neighbors(u):",
    "            inDegree[v] -= 1",
    "            if inDegree[v] == 0: queue.append(v)",
    "    return topoOrder"
  ],
  "steps": [
    {
      "id": "topo-goal",
      "title": "Goal & Sample DAG: Build Order Dependencies",
      "tag": "SETUP",
      "body": [
        "A Topological Sort of a Directed Acyclic Graph (DAG) is a linear ordering of vertices such that for every directed edge u -> v, u comes before v.",
        "Sample DAG: 0 -> 1, 0 -> 2, 1 -> 3, 2 -> 3, 3 -> 4."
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
          "label": "Initial In-Degrees",
          "value": "{0:0, 1:1, 2:1, 3:2, 4:1}",
          "highlight": true
        },
        {
          "label": "Zero In-Degree Queue",
          "value": "[\"0\"]"
        },
        {
          "label": "Ordering",
          "value": "[]"
        }
      ]
    },
    {
      "id": "topo-process-0",
      "title": "Process Node 0: In-Degree 0",
      "tag": "POP",
      "body": [
        "Pop 0 from queue. Append to topoOrder: [0].",
        "Decrement in-degrees of neighbors: inDegree[1] becomes 1 - 1 = 0; inDegree[2] becomes 1 - 1 = 0.",
        "Both 1 and 2 now have in-degree 0; push both to queue: queue = [1, 2]."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8,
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
            "2"
          ],
          "current": "0"
        }
      },
      "insightValues": [
        {
          "label": "Removed Node",
          "value": "0"
        },
        {
          "label": "Topo Order",
          "value": "[0]",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"1\", \"2\"]"
        }
      ]
    },
    {
      "id": "topo-process-1",
      "title": "Process Node 1: Decrement Node 3 In-Degree",
      "tag": "POP",
      "body": [
        "Pop 1 from queue. Append to topoOrder: [0, 1].",
        "Inspect neighbor 3: inDegree[3] decrements from 2 to 1. Since 1 != 0, node 3 is NOT ready yet."
      ],
      "pseudoLines": [
        6,
        7,
        8,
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
            "2"
          ],
          "current": "1"
        }
      },
      "insightValues": [
        {
          "label": "Processed Node",
          "value": "1"
        },
        {
          "label": "Node 3 In-Degree",
          "value": "1 (Awaiting Node 2)",
          "highlight": true
        },
        {
          "label": "Topo Order",
          "value": "[0, 1]"
        }
      ]
    },
    {
      "id": "topo-process-2",
      "title": "Process Node 2: Unlock Node 3",
      "tag": "POP",
      "body": [
        "Pop 2 from queue. Append to topoOrder: [0, 1, 2].",
        "Decrement neighbor 3: inDegree[3] decrements from 1 to 0! All prerequisites for 3 are fulfilled. Push 3 to queue: queue = [3]."
      ],
      "pseudoLines": [
        6,
        7,
        8,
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
            "3"
          ],
          "current": "2"
        }
      },
      "insightValues": [
        {
          "label": "Processed Node",
          "value": "2"
        },
        {
          "label": "Node 3 In-Degree",
          "value": "0 (Unlocked!)",
          "highlight": true
        },
        {
          "label": "Queue",
          "value": "[\"3\"]"
        }
      ]
    },
    {
      "id": "topo-process-3",
      "title": "Process Node 3: Unlock Node 4",
      "tag": "POP",
      "body": [
        "Pop 3 from queue. Append to topoOrder: [0, 1, 2, 3].",
        "Neighbor 4: inDegree[4] decrements from 1 to 0! Push 4 to queue: queue = [4]."
      ],
      "pseudoLines": [
        6,
        7,
        8,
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
          "current": "3"
        }
      },
      "insightValues": [
        {
          "label": "Processed Node",
          "value": "3"
        },
        {
          "label": "Node 4 In-Degree",
          "value": "0 (Ready)",
          "highlight": true
        },
        {
          "label": "Topo Order",
          "value": "[0, 1, 2, 3]"
        }
      ]
    },
    {
      "id": "topo-process-4",
      "title": "Process Node 4: Final Task Elimination",
      "tag": "POP",
      "body": [
        "Pop 4 from queue. Append to topoOrder: [0, 1, 2, 3, 4].",
        "Node 4 has no outgoing edges. Queue is now empty. Algorithm completes."
      ],
      "pseudoLines": [
        5,
        6,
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
          "current": "4"
        }
      },
      "insightValues": [
        {
          "label": "Final Topo Order",
          "value": "[0, 1, 2, 3, 4]",
          "highlight": true
        },
        {
          "label": "Processed Count",
          "value": "5 == |V| (Valid DAG)"
        }
      ]
    },
    {
      "id": "topo-cycle-check",
      "title": "Cycle Detection with Kahn Algorithm",
      "tag": "COMPARE",
      "body": [
        "If the final topoOrder length is strictly less than |V|, the graph contains a cycle! A cycle prevents in-degrees from reaching 0.",
        "Because our ordering length 5 equals |V| = 5, the graph is confirmed to be a valid DAG with zero cyclic dependencies."
      ],
      "pseudoLines": [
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
          "label": "Processed Length",
          "value": "5"
        },
        {
          "label": "|V|",
          "value": "5"
        },
        {
          "label": "Cycle Present?",
          "value": "No (Valid DAG)",
          "highlight": true
        }
      ]
    },
    {
      "id": "topo-summary",
      "title": "Complexity & Build Systems",
      "tag": "DONE",
      "body": [
        "Kahn's algorithm runs in O(|V| + |E|) time and O(|V|) memory.",
        "Real-world uses: Package managers (npm/pip resolving dependency trees), Makefiles, compilation units, spreadsheet cell evaluation."
      ],
      "pseudoLines": [
        1,
        5,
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
            },
            {
              "id": "4",
              "x": 380,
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
              "from": "0",
              "to": "2",
              "directed": true
            },
            {
              "from": "1",
              "to": "3",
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
          "value": "O(|V| + |E|)"
        },
        {
          "label": "Space Complexity",
          "value": "O(|V|)"
        },
        {
          "label": "Application",
          "value": "Build Systems & Task Schedulers",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
