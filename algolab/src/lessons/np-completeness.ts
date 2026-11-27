import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "np-completeness",
  "chapterId": 14,
  "lessonIdx": 1,
  "totalInChapter": 1,
  "title": "NP-Completeness",
  "insightLabel": "Complexity Classes & Reductions",
  "pseudocode": [
    "// Complexity Hierarchy:",
    "// P: Solvable in polynomial time O(nᵏ)",
    "// NP: Verifiable in polynomial time O(nᵏ)",
    "// NP-Hard: At least as hard as the hardest problems in NP",
    "// NP-Complete: Both in NP and NP-Hard (Cook-Levin Theorem)",
    "// If any NP-Complete problem is in P => P = NP"
  ],
  "steps": [
    {
      "id": "npc-p",
      "title": "Class P: Solvable in Polynomial Time",
      "tag": "SETUP",
      "body": [
        "The complexity class P consists of all decision problems solvable by a deterministic algorithm in polynomial time O(n^k) for some constant k.",
        "Examples of problems in P include Sorting (O(n log n)), Shortest Paths (Dijkstra O(E + V log V)), Minimum Spanning Trees (Kruskal/Prim), and 2-SAT.",
        "Problems in P are generally considered computationally \"tractable\" or efficiently solvable."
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
              "id": "P",
              "x": 120,
              "y": 220
            },
            {
              "id": "NP",
              "x": 250,
              "y": 80
            },
            {
              "id": "NP-C",
              "x": 380,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "P",
              "to": "NP"
            }
          ],
          "visited": [
            "P"
          ],
          "current": "P"
        }
      },
      "insightValues": [
        {
          "label": "Class P",
          "value": "Solvable in O(nᵏ)",
          "highlight": true
        },
        {
          "label": "Examples",
          "value": "Dijkstra, Sorting, MST"
        },
        {
          "label": "Status",
          "value": "Tractable"
        }
      ]
    },
    {
      "id": "npc-np",
      "title": "Class NP: Verifiable in Polynomial Time",
      "tag": "VISIT",
      "body": [
        "NP stands for Nondeterministic Polynomial Time. NP contains all decision problems whose positive solutions can be VERIFIED in polynomial time given a polynomial-sized \"certificate\" (proof).",
        "Example: In the Traveling Salesperson Problem (TSP), finding the shortest tour might take O(n!) brute-force, but if someone hands you a proposed tour, checking whether its total distance is <= L takes only O(n) additions!",
        "Every problem in P is automatically in NP (P ⊆ NP), because if you can solve a problem efficiently, you can verify it efficiently."
      ],
      "pseudoLines": [
        2,
        3
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "P",
              "x": 120,
              "y": 220
            },
            {
              "id": "NP",
              "x": 250,
              "y": 80
            },
            {
              "id": "NP-C",
              "x": 380,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "P",
              "to": "NP"
            }
          ],
          "visited": [
            "P",
            "NP"
          ],
          "current": "NP"
        }
      },
      "insightValues": [
        {
          "label": "Class NP",
          "value": "Verifiable in O(nᵏ)",
          "highlight": true
        },
        {
          "label": "P ⊆ NP",
          "value": "Yes (All P is in NP)"
        },
        {
          "label": "Core Mechanism",
          "value": "Certificate verification"
        }
      ]
    },
    {
      "id": "npc-reduction",
      "title": "Polynomial-Time Reductions (A ≤p B)",
      "tag": "COMPARE",
      "body": [
        "A reduction transforms an instance of Problem A into an instance of Problem B in polynomial time: A ≤p B.",
        "Meaning: Problem B is at least as hard as Problem A. If you had an efficient solver for B, you could use it to solve A in polynomial time.",
        "Reductions are the fundamental tool used to classify problem difficulty and prove lower bounds."
      ],
      "pseudoLines": [
        4
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "P",
              "x": 120,
              "y": 220
            },
            {
              "id": "NP",
              "x": 250,
              "y": 80
            },
            {
              "id": "NP-C",
              "x": 380,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "P",
              "to": "NP"
            },
            {
              "from": "NP-C",
              "to": "NP"
            }
          ],
          "visited": [
            "P",
            "NP"
          ],
          "current": "NP"
        }
      },
      "insightValues": [
        {
          "label": "Reduction",
          "value": "A ≤p B"
        },
        {
          "label": "Implication",
          "value": "B is as hard as A",
          "highlight": true
        },
        {
          "label": "Cost",
          "value": "Polynomial O(nᵏ)"
        }
      ]
    },
    {
      "id": "npc-cook-levin",
      "title": "Cook-Levin Theorem: NP-Completeness Born",
      "tag": "VISIT",
      "body": [
        "In 1971, Stephen Cook (and independently Leonid Levin) proved that Boolean Satisfiability (SAT) is NP-Complete.",
        "Definition: A problem X is NP-Complete (NP-C) if:",
        "1. X ∈ NP (solutions are verifiable in polynomial time).",
        "2. Every problem Y in NP reduces to X in polynomial time (Y ≤p X).",
        "NP-Complete problems are the hardest problems in NP. If ANY single NP-Complete problem can be solved in polynomial time, then EVERY problem in NP can be solved in polynomial time (P = NP)!"
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "P",
              "x": 120,
              "y": 220
            },
            {
              "id": "NP",
              "x": 250,
              "y": 80
            },
            {
              "id": "NP-C",
              "x": 380,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "P",
              "to": "NP"
            },
            {
              "from": "NP-C",
              "to": "NP"
            }
          ],
          "visited": [
            "P",
            "NP",
            "NP-C"
          ],
          "current": "NP-C"
        }
      },
      "insightValues": [
        {
          "label": "Milestone",
          "value": "Cook-Levin (1971)"
        },
        {
          "label": "First NP-C",
          "value": "Boolean SAT",
          "highlight": true
        },
        {
          "label": "Definition",
          "value": "In NP & NP-Hard"
        }
      ]
    },
    {
      "id": "npc-karps-21",
      "title": "Karp's 21 Canonical NP-Complete Problems",
      "tag": "COMPARE",
      "body": [
        "In 1972, Richard Karp used polynomial reductions starting from SAT to prove that 21 foundational computational problems are NP-Complete:",
        "• 3-SAT (satisfying boolean formulas with 3 literals per clause)",
        "• Vertex Cover & Independent Set",
        "• Clique Problem",
        "• Hamiltonian Cycle & TSP",
        "• Knapsack (Decision version) & Subset Sum",
        "• Graph 3-Coloring"
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "3-SAT",
            "Vertex Cover",
            "Clique",
            "TSP",
            "Subset Sum",
            "3-Coloring"
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Karp's Paper",
          "value": "21 Classic Reductions"
        },
        {
          "label": "Examples",
          "value": "3-SAT, TSP, Knapsack",
          "highlight": true
        }
      ]
    },
    {
      "id": "npc-coping",
      "title": "Coping Strategies for NP-Hard Problems",
      "tag": "VISIT",
      "body": [
        "When faced with an NP-Hard problem in production, four practical coping strategies are used:",
        "1. Approximation Algorithms: Find a solution with guaranteed ratio to optimum (e.g., 2-approximation for Vertex Cover).",
        "2. Heuristics & Metaheuristics: Genetic algorithms, Simulated Annealing, and Tabu Search find excellent solutions quickly without theoretical guarantees.",
        "3. Fixed-Parameter Tractability (FPT): Exact algorithms when a specific parameter k is small (e.g., O(2^k × n)).",
        "4. Pseudo-Polynomial DP: Solves problems efficiently when numerical values are moderate (e.g., 0/1 Knapsack in O(NW))."
      ],
      "pseudoLines": [
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "Approximation",
            "Heuristics",
            "FPT / Parametric",
            "Pseudo-Poly DP"
          ],
          "highlighted": [
            0,
            1,
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Approximation",
          "value": "Guaranteed bound"
        },
        {
          "label": "Metaheuristics",
          "value": "Fast & practical",
          "highlight": true
        },
        {
          "label": "FPT",
          "value": "Exponential only in k"
        }
      ]
    },
    {
      "id": "npc-done",
      "title": "The Millennium Prize: Is P = NP?",
      "tag": "DONE",
      "body": [
        "The question \"Does P = NP?\" is one of the seven Clay Mathematics Millennium Prize Problems, carrying a $1,000,000 bounty.",
        "Consensus: Most theoretical computer scientists believe P ≠ NP — checking a proof (like verifying a mathematical theorem) is fundamentally easier than discovering it from scratch.",
        "Consequences if P = NP:",
        "• Catastrophic: RSA, ECC, and modern internet cryptography would immediately break.",
        "• Miraculous: Protein folding, VLSI circuit optimization, scheduling, and mathematical theorem proving would become computationally effortless."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "graph",
        "data": {
          "nodes": [
            {
              "id": "P",
              "x": 120,
              "y": 220
            },
            {
              "id": "NP",
              "x": 250,
              "y": 80
            },
            {
              "id": "NP-C",
              "x": 380,
              "y": 220
            }
          ],
          "edges": [
            {
              "from": "P",
              "to": "NP"
            },
            {
              "from": "NP-C",
              "to": "NP"
            }
          ],
          "visited": [
            "P",
            "NP",
            "NP-C"
          ],
          "current": "NP-C"
        }
      },
      "insightValues": [
        {
          "label": "Millennium Prize",
          "value": "$1,000,000 Clay Prize"
        },
        {
          "label": "Scientific Consensus",
          "value": "P ≠ NP (Expected)",
          "highlight": true
        },
        {
          "label": "Impact on Crypto",
          "value": "If P=NP, RSA breaks"
        }
      ]
    }
  ]
};

export default lesson;
