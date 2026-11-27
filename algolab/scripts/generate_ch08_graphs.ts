import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. GRAPH INTRODUCTION ────────────────────────────────────────────────────
const graphIntro: LessonDef = {
  id: 'graph-intro',
  chapterId: 8,
  lessonIdx: 1,
  totalInChapter: 13,
  title: 'Graph Introduction',
  insightLabel: 'Graph Structure & Representation',
  pseudocode: [
    '// Graph G = (V, E)',
    '// V = set of vertices (nodes)',
    '// E = set of edges (connections)',
    '',
    '// Adjacency List Representation:',
    'adjList = {',
    '    "A": ["B", "C"],',
    '    "B": ["A", "D"],',
    '    "C": ["A", "D"],',
    '    "D": ["B", "C", "E"],',
    '    "E": ["D"]',
    '}',
  ],
  steps: [
    {
      id: 'gi-goal',
      title: 'Goal & Sample Input: The Graph Concept',
      tag: 'SETUP',
      body: [
        'A Graph G = (V, E) is a non-linear data structure comprising a set of vertices (V) and edges (E) connecting pairs of vertices.',
        'We define a 5-node graph with vertices {A, B, C, D, E}. Node A connects to B and C.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
          ],
          visited: ['A'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Vertices |V|', value: '3 initialized' },
        { label: 'Edges |E|', value: '2 undirected' },
        { label: 'Source Node', value: 'A', highlight: true },
      ],
    },
    {
      id: 'gi-expand-d',
      title: 'Adding Vertex D and Connecting Edges',
      tag: 'PUSH',
      body: [
        'Add vertex D to the network. Vertex D forms connections with both B and C, creating an alternate path between A and D.',
        'The degree of vertex B and C increases to 2 (each has 2 incident edges).',
      ],
      pseudoLines: [8, 9, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'D', directed: false },
          ],
          visited: ['A', 'B', 'C'],
          current: 'D',
        },
      },
      insightValues: [
        { label: 'New Vertex', value: 'D', highlight: true },
        { label: 'Degree of B', value: '2' },
        { label: 'Degree of C', value: '2' },
        { label: 'Cycle Present?', value: 'Yes (A-B-D-C-A)' },
      ],
    },
    {
      id: 'gi-add-e',
      title: 'Adding Leaf Vertex E: Degree 1',
      tag: 'PUSH',
      body: [
        'Add vertex E connected solely to D. Vertex E has degree 1 (a pendant vertex).',
        'Total graph now contains 5 vertices and 5 edges.',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 120 },
            { id: 'E', x: 380, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'D', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'E',
        },
      },
      insightValues: [
        { label: 'Total Vertices |V|', value: '5' },
        { label: 'Total Edges |E|', value: '5' },
        { label: 'Degree of D', value: '3 (Hub node)', highlight: true },
        { label: 'Degree of E', value: '1' },
      ],
    },
    {
      id: 'gi-directed-vs-undirected',
      title: 'Directed vs. Undirected Edges',
      tag: 'COMPARE',
      body: [
        'In an undirected graph, an edge (u, v) is symmetric: traversal is allowed in both directions (u <-> v).',
        'In a directed graph (digraph), an arrow u -> v permits movement only from source u to destination v. In-degree and out-degree are counted separately.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 120 },
            { id: 'E', x: 380, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: true },
            { from: 'A', to: 'C', directed: true },
            { from: 'B', to: 'D', directed: true },
            { from: 'C', to: 'D', directed: true },
            { from: 'D', to: 'E', directed: true },
          ],
          visited: ['A'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Graph Type', value: 'Directed (DAG)', highlight: true },
        { label: 'Node A Out-Degree', value: '2' },
        { label: 'Node D In-Degree', value: '2' },
      ],
    },
    {
      id: 'gi-adj-list-inspection',
      title: 'Storage: Adjacency List vs. Adjacency Matrix',
      tag: 'VISIT',
      body: [
        'Adjacency List stores an array/hash map of neighbor lists. Space complexity: O(|V| + |E|), ideal for sparse graphs.',
        'Adjacency Matrix uses a |V| x |V| 2D grid. Space complexity: O(|V|^2), ideal for dense graphs requiring O(1) edge existence queries.',
      ],
      pseudoLines: [5, 6, 7, 8, 9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 120 },
            { id: 'E', x: 380, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'D', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Adj List Space', value: 'O(|V| + |E|)', highlight: true },
        { label: 'Adj Matrix Space', value: 'O(|V|^2)' },
        { label: 'Preferred For', value: 'Sparse real-world graphs' },
      ],
    },
    {
      id: 'gi-handshaking',
      title: 'The Handshaking Lemma',
      tag: 'COMPARE',
      body: [
        'The Handshaking Lemma states: sum of degrees of all vertices equals exactly 2 * |E|.',
        'For our graph: deg(A)=2, deg(B)=2, deg(C)=2, deg(D)=3, deg(E)=1. Sum = 2 + 2 + 2 + 3 + 1 = 10 = 2 * 5. Corroborated.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 120 },
            { id: 'E', x: 380, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'D', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'D',
        },
      },
      insightValues: [
        { label: 'Sum of Degrees', value: '10' },
        { label: '2 * |E|', value: '2 * 5 = 10', highlight: true },
        { label: 'Odd Degree Vertices', value: 'Must be even count (D, E)' },
      ],
    },
    {
      id: 'gi-summary',
      title: 'Complexity & Graph Classes',
      tag: 'DONE',
      body: [
        'Graphs model social networks, road maps, web link graphs, compiler dependency trees, and electronic circuits.',
        'Common Pitfall: Using an Adjacency Matrix on large sparse graphs (e.g. 1M vertices), which causes Out-Of-Memory errors (1M x 1M = 1TB RAM).',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 120 },
            { id: 'E', x: 380, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'D', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Time to Iterate Neighbors', value: 'O(deg(v))' },
        { label: 'Edge Query Time', value: 'O(deg(v)) or O(1) hash' },
        { label: 'Space Recommended', value: 'O(|V| + |E|)', highlight: true },
      ],
    },
  ],
};

// ── 2. BREADTH-FIRST SEARCH ──────────────────────────────────────────────────
const bfs: LessonDef = {
  id: 'bfs',
  chapterId: 8,
  lessonIdx: 2,
  totalInChapter: 13,
  title: 'Breadth-First Search',
  insightLabel: 'BFS Queue & Frontier Traversal',
  pseudocode: [
    'function bfs(graph, start):',
    '    queue = [start]',
    '    visited = {start}',
    '    while queue is not empty:',
    '        u = queue.pop(0)',
    '        for v in graph.neighbors(u):',
    '            if v not in visited:',
    '                visited.add(v)',
    '                queue.append(v)',
  ],
  steps: [
    {
      id: 'bfs-goal',
      title: 'Goal & Sample Input: Shortest Path Unweighted',
      tag: 'SETUP',
      body: [
        'Breadth-First Search (BFS) explores all vertices at current depth distance k before advancing to distance k+1.',
        'Sample Graph: A connected to {B, C}; B connected to {D}; C connected to {E}; D connected to {E}. Start vertex = A.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Queue', value: '["A"]' },
        { label: 'Visited Set', value: '{"A"}', highlight: true },
        { label: 'Current Distance', value: 'dist = 0' },
      ],
    },
    {
      id: 'bfs-dequeue-a',
      title: 'Dequeue A: Discover Level 1 Neighbors (B & C)',
      tag: 'POP',
      body: [
        'Pop u = A from queue. Inspect neighbors of A: {B, C}. Neither is visited.',
        'Mark B and C visited; enqueue both: queue = [B, C]. Distance to B and C is 1.',
      ],
      pseudoLines: [5, 6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Popped Node', value: 'A' },
        { label: 'Queue', value: '["B", "C"]', highlight: true },
        { label: 'Enqueued Level', value: 'Level 1 (dist = 1)' },
      ],
    },
    {
      id: 'bfs-dequeue-b',
      title: 'Dequeue B: Discover Neighbor D',
      tag: 'POP',
      body: [
        'Pop u = B from queue front. Inspect neighbors of B: A (already visited), D (unvisited).',
        'Mark D visited and append to queue: queue = [C, D]. Distance to D is dist(B) + 1 = 2.',
      ],
      pseudoLines: [5, 6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'B',
        },
      },
      insightValues: [
        { label: 'Current Node', value: 'B' },
        { label: 'Discovered', value: 'D', highlight: true },
        { label: 'Queue', value: '["C", "D"]' },
      ],
    },
    {
      id: 'bfs-dequeue-c',
      title: 'Dequeue C: Discover Neighbor E',
      tag: 'POP',
      body: [
        'Pop u = C from queue front. Inspect neighbors of C: A (visited), E (unvisited).',
        'Mark E visited and append to queue: queue = [D, E]. Distance to E is dist(C) + 1 = 2.',
      ],
      pseudoLines: [5, 6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'C',
        },
      },
      insightValues: [
        { label: 'Current Node', value: 'C' },
        { label: 'Discovered', value: 'E', highlight: true },
        { label: 'Queue', value: '["D", "E"]' },
      ],
    },
    {
      id: 'bfs-dequeue-d',
      title: 'Dequeue D: Cross-Edge Inspection',
      tag: 'POP',
      body: [
        'Pop u = D. Inspect neighbors: B (visited), E (already in visited set!).',
        'Because E is already visited, do NOT re-enqueue it. Edge (D, E) is a cross edge.',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'D',
        },
      },
      insightValues: [
        { label: 'Current Node', value: 'D' },
        { label: 'Cross Edge', value: 'D - E (E already visited)', highlight: true },
        { label: 'Queue', value: '["E"]' },
      ],
    },
    {
      id: 'bfs-dequeue-e',
      title: 'Dequeue E: Exhaustion of Frontier',
      tag: 'POP',
      body: [
        'Pop u = E. Neighbors: C (visited), D (visited). No unvisited neighbors remain.',
        'Queue becomes completely empty: queue = [].',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'E',
        },
      },
      insightValues: [
        { label: 'Queue Status', value: 'Empty []', highlight: true },
        { label: 'All Vertices Visited', value: '5 / 5' },
      ],
    },
    {
      id: 'bfs-shortest-path-tree',
      title: 'BFS Spanning Tree & Shortest Distances',
      tag: 'VISIT',
      body: [
        'BFS guarantees shortest path in unweighted graphs: dist(A) = 0, dist(B) = 1, dist(C) = 1, dist(D) = 2, dist(E) = 2.',
        'The tree edges traversed form a BFS Spanning Tree of minimum depth.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Shortest to D', value: '2 edges (A->B->D)', highlight: true },
        { label: 'Shortest to E', value: '2 edges (A->C->E)' },
        { label: 'Property', value: 'Optimal unweighted' },
      ],
    },
    {
      id: 'bfs-summary',
      title: 'Complexity & Pitfalls',
      tag: 'DONE',
      body: [
        'BFS runs in O(|V| + |E|) time and O(|V|) memory using an adjacency list and FIFO queue.',
        'Common Pitfall: Marking a vertex visited when it is dequeued instead of when it is enqueued, leading to duplicate entries and exponential queue explosion.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V| + |E|)' },
        { label: 'Space Complexity', value: 'O(|V|)' },
        { label: 'Mark Rule', value: 'Mark visited upon ENQUEUE', highlight: true },
      ],
    },
  ],
};

// ── 3. DEPTH-FIRST SEARCH ────────────────────────────────────────────────────
const dfs: LessonDef = {
  id: 'dfs',
  chapterId: 8,
  lessonIdx: 3,
  totalInChapter: 13,
  title: 'Depth-First Search',
  insightLabel: 'DFS Call Stack & Backtracking',
  pseudocode: [
    'function dfs(u, visited):',
    '    visited.add(u)',
    '    for v in graph.neighbors(u):',
    '        if v not in visited:',
    '            dfs(v, visited)',
    '    // Backtrack upon returning',
  ],
  steps: [
    {
      id: 'dfs-goal',
      title: 'Goal & Sample Input: Deep Recursive Traversal',
      tag: 'SETUP',
      body: [
        'Depth-First Search (DFS) plunges down a branch as far as possible before backtracking.',
        'Input graph: A connected to {B, C}; B connected to {D}; C connected to {E}; D connected to {E}. Start at A.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Call Stack', value: '["dfs(A)"]' },
        { label: 'Visited', value: '{"A"}', highlight: true },
        { label: 'Action', value: 'Visit root A' },
      ],
    },
    {
      id: 'dfs-recurse-b',
      title: 'Recurse: A -> B',
      tag: 'RECURSE',
      body: [
        'From A, inspect first neighbor B. Since B is unvisited, call dfs(B).',
        'Mark B visited. Call stack depth increases to 2.',
      ],
      pseudoLines: [3, 4, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B'],
          current: 'B',
        },
      },
      insightValues: [
        { label: 'Call Stack', value: '["dfs(A)", "dfs(B)"]', highlight: true },
        { label: 'Current Vertex', value: 'B' },
        { label: 'Stack Depth', value: '2' },
      ],
    },
    {
      id: 'dfs-recurse-d',
      title: 'Recurse: B -> D',
      tag: 'RECURSE',
      body: [
        'From B, neighbor A is already visited. Unvisited neighbor D is found. Call dfs(D).',
        'Mark D visited. Call stack depth is 3.',
      ],
      pseudoLines: [3, 4, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'D'],
          current: 'D',
        },
      },
      insightValues: [
        { label: 'Call Stack', value: '["dfs(A)", "dfs(B)", "dfs(D)"]', highlight: true },
        { label: 'Current Vertex', value: 'D' },
        { label: 'Active Branch', value: 'A -> B -> D' },
      ],
    },
    {
      id: 'dfs-recurse-e',
      title: 'Recurse: D -> E',
      tag: 'RECURSE',
      body: [
        'From D, neighbor B is visited. Unvisited neighbor E is found. Call dfs(E).',
        'Mark E visited. Stack reaches max depth: 4 frames.',
      ],
      pseudoLines: [3, 4, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'D', 'E'],
          current: 'E',
        },
      },
      insightValues: [
        { label: 'Call Stack', value: '["dfs(A)", "dfs(B)", "dfs(D)", "dfs(E)"]', highlight: true },
        { label: 'Current Vertex', value: 'E' },
        { label: 'Deepest Depth', value: '4' },
      ],
    },
    {
      id: 'dfs-recurse-c',
      title: 'Recurse: E -> C',
      tag: 'RECURSE',
      body: [
        'From E, neighbor D is visited. Unvisited neighbor C is found! Call dfs(C).',
        'Mark C visited. All 5 vertices are now visited: {A, B, D, E, C}.',
      ],
      pseudoLines: [3, 4, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'C',
        },
      },
      insightValues: [
        { label: 'Call Stack Depth', value: '5 frames', highlight: true },
        { label: 'Current Vertex', value: 'C' },
        { label: 'Total Visited', value: '5 / 5' },
      ],
    },
    {
      id: 'dfs-backtrack-c-e-d',
      title: 'Backtrack: C -> E -> D -> B',
      tag: 'RETURN',
      body: [
        'From C: neighbor A is visited, neighbor E is visited. All neighbors exhausted! Return from dfs(C).',
        'Pop dfs(C), then dfs(E), then dfs(D). Control backtracks to B, then to A.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Unwinding Stack', value: 'Returned to dfs(A)', highlight: true },
        { label: 'Neighbor C from A', value: 'Already visited (Skip)' },
        { label: 'Backtrack Count', value: '4 pops' },
      ],
    },
    {
      id: 'dfs-finish',
      title: 'DFS Completion & Traversal Order',
      tag: 'VISIT',
      body: [
        'DFS concludes as dfs(A) finishes. Discovery order: A -> B -> D -> E -> C.',
        'Finish time order (topological exit): C -> E -> D -> B -> A.',
      ],
      pseudoLines: [1, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Discovery Order', value: 'A, B, D, E, C', highlight: true },
        { label: 'Finish Order', value: 'C, E, D, B, A' },
        { label: 'Spanning Tree', value: 'Hamiltonian Path' },
      ],
    },
    {
      id: 'dfs-summary',
      title: 'Complexity & Stack Overflow Pitfall',
      tag: 'DONE',
      body: [
        'DFS operates in O(|V| + |E|) time and O(|V|) memory (call stack height).',
        'Common Pitfall: On very deep or cyclical graphs, recursive DFS can trigger Python/JavaScript call stack overflow (`Maximum call stack size exceeded`). Use an iterative DFS with an explicit stack array for deep graphs.',
      ],
      pseudoLines: [1, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 280, y: 60 },
            { id: 'E', x: 280, y: 180 },
          ],
          edges: [
            { from: 'A', to: 'B', directed: false },
            { from: 'A', to: 'C', directed: false },
            { from: 'B', to: 'D', directed: false },
            { from: 'C', to: 'E', directed: false },
            { from: 'D', to: 'E', directed: false },
          ],
          visited: ['A', 'B', 'C', 'D', 'E'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V| + |E|)' },
        { label: 'Space Complexity', value: 'O(|V|) call stack' },
        { label: 'Recursion Guard', value: 'Use iterative stack for deep trees', highlight: true },
      ],
    },
  ],
};

// ── 4. TOPOLOGICAL SORT ──────────────────────────────────────────────────────
const topologicalSort: LessonDef = {
  id: 'topological-sort',
  chapterId: 8,
  lessonIdx: 4,
  totalInChapter: 13,
  title: 'Topological Sort',
  insightLabel: "Kahn's Algorithm (In-Degree Elimination)",
  pseudocode: [
    'function kahnTopologicalSort(DAG):',
    '    inDegree = computeInDegrees(DAG)',
    '    queue = [v for v in DAG if inDegree[v] == 0]',
    '    topoOrder = []',
    '    while queue is not empty:',
    '        u = queue.pop(0)',
    '        topoOrder.append(u)',
    '        for v in DAG.neighbors(u):',
    '            inDegree[v] -= 1',
    '            if inDegree[v] == 0: queue.append(v)',
    '    return topoOrder',
  ],
  steps: [
    {
      id: 'topo-goal',
      title: 'Goal & Sample DAG: Build Order Dependencies',
      tag: 'SETUP',
      body: [
        'A Topological Sort of a Directed Acyclic Graph (DAG) is a linear ordering of vertices such that for every directed edge u -> v, u comes before v.',
        'Sample DAG: 0 -> 1, 0 -> 2, 1 -> 3, 2 -> 3, 3 -> 4.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Initial In-Degrees', value: '{0:0, 1:1, 2:1, 3:2, 4:1}', highlight: true },
        { label: 'Zero In-Degree Queue', value: '["0"]' },
        { label: 'Ordering', value: '[]' },
      ],
    },
    {
      id: 'topo-process-0',
      title: 'Process Node 0: In-Degree 0',
      tag: 'POP',
      body: [
        'Pop 0 from queue. Append to topoOrder: [0].',
        'Decrement in-degrees of neighbors: inDegree[1] becomes 1 - 1 = 0; inDegree[2] becomes 1 - 1 = 0.',
        'Both 1 and 2 now have in-degree 0; push both to queue: queue = [1, 2].',
      ],
      pseudoLines: [5, 6, 7, 8, 9, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Removed Node', value: '0' },
        { label: 'Topo Order', value: '[0]', highlight: true },
        { label: 'Queue', value: '["1", "2"]' },
      ],
    },
    {
      id: 'topo-process-1',
      title: 'Process Node 1: Decrement Node 3 In-Degree',
      tag: 'POP',
      body: [
        'Pop 1 from queue. Append to topoOrder: [0, 1].',
        'Inspect neighbor 3: inDegree[3] decrements from 2 to 1. Since 1 != 0, node 3 is NOT ready yet.',
      ],
      pseudoLines: [6, 7, 8, 9, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2'],
          current: '1',
        },
      },
      insightValues: [
        { label: 'Processed Node', value: '1' },
        { label: 'Node 3 In-Degree', value: '1 (Awaiting Node 2)', highlight: true },
        { label: 'Topo Order', value: '[0, 1]' },
      ],
    },
    {
      id: 'topo-process-2',
      title: 'Process Node 2: Unlock Node 3',
      tag: 'POP',
      body: [
        'Pop 2 from queue. Append to topoOrder: [0, 1, 2].',
        'Decrement neighbor 3: inDegree[3] decrements from 1 to 0! All prerequisites for 3 are fulfilled. Push 3 to queue: queue = [3].',
      ],
      pseudoLines: [6, 7, 8, 9, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '2',
        },
      },
      insightValues: [
        { label: 'Processed Node', value: '2' },
        { label: 'Node 3 In-Degree', value: '0 (Unlocked!)', highlight: true },
        { label: 'Queue', value: '["3"]' },
      ],
    },
    {
      id: 'topo-process-3',
      title: 'Process Node 3: Unlock Node 4',
      tag: 'POP',
      body: [
        'Pop 3 from queue. Append to topoOrder: [0, 1, 2, 3].',
        'Neighbor 4: inDegree[4] decrements from 1 to 0! Push 4 to queue: queue = [4].',
      ],
      pseudoLines: [6, 7, 8, 9, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '3',
        },
      },
      insightValues: [
        { label: 'Processed Node', value: '3' },
        { label: 'Node 4 In-Degree', value: '0 (Ready)', highlight: true },
        { label: 'Topo Order', value: '[0, 1, 2, 3]' },
      ],
    },
    {
      id: 'topo-process-4',
      title: 'Process Node 4: Final Task Elimination',
      tag: 'POP',
      body: [
        'Pop 4 from queue. Append to topoOrder: [0, 1, 2, 3, 4].',
        'Node 4 has no outgoing edges. Queue is now empty. Algorithm completes.',
      ],
      pseudoLines: [5, 6, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '4',
        },
      },
      insightValues: [
        { label: 'Final Topo Order', value: '[0, 1, 2, 3, 4]', highlight: true },
        { label: 'Processed Count', value: '5 == |V| (Valid DAG)' },
      ],
    },
    {
      id: 'topo-cycle-check',
      title: 'Cycle Detection with Kahn Algorithm',
      tag: 'COMPARE',
      body: [
        'If the final topoOrder length is strictly less than |V|, the graph contains a cycle! A cycle prevents in-degrees from reaching 0.',
        'Because our ordering length 5 equals |V| = 5, the graph is confirmed to be a valid DAG with zero cyclic dependencies.',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Processed Length', value: '5' },
        { label: '|V|', value: '5' },
        { label: 'Cycle Present?', value: 'No (Valid DAG)', highlight: true },
      ],
    },
    {
      id: 'topo-summary',
      title: 'Complexity & Build Systems',
      tag: 'DONE',
      body: [
        'Kahn\'s algorithm runs in O(|V| + |E|) time and O(|V|) memory.',
        'Real-world uses: Package managers (npm/pip resolving dependency trees), Makefiles, compilation units, spreadsheet cell evaluation.',
      ],
      pseudoLines: [1, 5, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
            { id: '4', x: 380, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '1', to: '3', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V| + |E|)' },
        { label: 'Space Complexity', value: 'O(|V|)' },
        { label: 'Application', value: 'Build Systems & Task Schedulers', highlight: true },
      ],
    },
  ],
};

// ── 5. DIJKSTRA'S ALGORITHM ──────────────────────────────────────────────────
const dijkstra: LessonDef = {
  id: 'dijkstra',
  chapterId: 8,
  lessonIdx: 5,
  totalInChapter: 13,
  title: "Dijkstra's Algorithm",
  insightLabel: 'Priority Queue Shortest Path Tree',
  pseudocode: [
    'function dijkstra(graph, source):',
    '    dist = {v: INF for v in graph}',
    '    dist[source] = 0',
    '    pq = PriorityQueue([(0, source)])',
    '    while pq is not empty:',
    '        d, u = pq.popMin()',
    '        if d > dist[u]: continue',
    '        for v, weight in graph.edges(u):',
    '            if dist[u] + weight < dist[v]:',
    '                dist[v] = dist[u] + weight',
    '                pq.push((dist[v], v))',
  ],
  steps: [
    {
      id: 'dijk-goal',
      title: 'Goal & Sample Input: Shortest Path from Source A',
      tag: 'SETUP',
      body: [
        'Dijkstra\'s algorithm computes the shortest paths from a single source vertex to all other vertices in a weighted graph with non-negative edge weights.',
        'Graph with weights: A->B (4), A->C (2), C->B (1), B->D (5), C->D (8). Source is A.',
      ],
      pseudoLines: [1, 2, 3, 4],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true },
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
            { from: 'C', to: 'D', weight: 8, directed: true },
          ],
          visited: ['A'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Source', value: 'A' },
        { label: 'dist[A]', value: '0', highlight: true },
        { label: 'Initial PQ', value: '[(0, A)]' },
      ],
    },
    {
      id: 'dijk-relax-a',
      title: 'Pop A: Relax Edges to B and C',
      tag: 'POP',
      body: [
        'Pop min (0, A). Inspect outgoing edges: (A, B) weight 4, (A, C) weight 2.',
        'Relax B: dist[B] = min(INF, 0 + 4) = 4. Push (4, B).',
        'Relax C: dist[C] = min(INF, 0 + 2) = 2. Push (2, C). PQ contains: [(2, C), (4, B)].',
      ],
      pseudoLines: [6, 8, 9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true },
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
            { from: 'C', to: 'D', weight: 8, directed: true },
          ],
          visited: ['A', 'C'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'dist[C]', value: '2', highlight: true },
        { label: 'dist[B]', value: '4' },
        { label: 'Min in PQ', value: '(2, C)' },
      ],
    },
    {
      id: 'dijk-pop-c',
      title: 'Pop Min (2, C): Discover Shorter Path to B',
      tag: 'POP',
      body: [
        'Pop min (2, C). Inspect outgoing edges from C: (C, B) weight 1, (C, D) weight 8.',
        'Relax B: dist[C] + 1 = 2 + 1 = 3 < dist[B] (4)! Path A->C->B (3) is shorter than direct edge A->B (4).',
        'Update dist[B] = 3. Push (3, B).',
        'Relax D: dist[C] + 8 = 2 + 8 = 10. Update dist[D] = 10. Push (10, D).',
      ],
      pseudoLines: [8, 9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true },
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
            { from: 'C', to: 'D', weight: 8, directed: true },
          ],
          visited: ['A', 'C', 'B'],
          current: 'C',
        },
      },
      insightValues: [
        { label: 'Shorter Path to B', value: '3 (via C)', highlight: true },
        { label: 'dist[D]', value: '10' },
        { label: 'Next Min PQ', value: '(3, B)' },
      ],
    },
    {
      id: 'dijk-pop-b',
      title: 'Pop Min (3, B): Relax Edge to D',
      tag: 'POP',
      body: [
        'Pop min (3, B). Inspect outgoing edge: (B, D) weight 5.',
        'Relax D: dist[B] + 5 = 3 + 5 = 8 < dist[D] (10)! Path A->C->B->D costs only 8, beating 10.',
        'Update dist[D] = 8. Push (8, D).',
      ],
      pseudoLines: [8, 9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true },
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
            { from: 'C', to: 'D', weight: 8, directed: true },
          ],
          visited: ['A', 'C', 'B', 'D'],
          current: 'B',
        },
      },
      insightValues: [
        { label: 'Shorter Path to D', value: '8 (via B)', highlight: true },
        { label: 'Optimal Path to D', value: 'A -> C -> B -> D' },
      ],
    },
    {
      id: 'dijk-pop-stale-b',
      title: 'Stale Distance Skipping: (4, B)',
      tag: 'COMPARE',
      body: [
        'Next in PQ is the older entry (4, B). Check: d = 4 > dist[B] (3).',
        'Condition `d > dist[u]` evaluates to True! This is a stale lazy-deletion entry. Discard in O(1) time without relaxing.',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true },
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
            { from: 'C', to: 'D', weight: 8, directed: true },
          ],
          visited: ['A', 'C', 'B', 'D'],
          current: 'B',
        },
      },
      insightValues: [
        { label: 'Stale Entry', value: '(4, B)' },
        { label: 'Action', value: 'Skipped (4 > 3)', highlight: true },
      ],
    },
    {
      id: 'dijk-pop-d',
      title: 'Pop Min (8, D): Shortest Path Confirmed',
      tag: 'POP',
      body: [
        'Pop min (8, D). Node D has no outgoing edges.',
        'Next in PQ is stale (10, D), which is skipped (10 > 8). Priority queue becomes empty.',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 4, directed: true },
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
            { from: 'C', to: 'D', weight: 8, directed: true },
          ],
          visited: ['A', 'C', 'B', 'D'],
          current: 'D',
        },
      },
      insightValues: [
        { label: 'Final dist[D]', value: '8', highlight: true },
        { label: 'PQ Empty', value: 'True' },
      ],
    },
    {
      id: 'dijk-result',
      title: 'Final Shortest Path Distance Table',
      tag: 'VISIT',
      body: [
        'All shortest paths from source A are finalized:',
        'dist[A] = 0 (Path: [A])',
        'dist[B] = 3 (Path: A -> C -> B)',
        'dist[C] = 2 (Path: A -> C)',
        'dist[D] = 8 (Path: A -> C -> B -> D)',
      ],
      pseudoLines: [2, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
          ],
          visited: ['A', 'C', 'B', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'dist[A]', value: '0' },
        { label: 'dist[B]', value: '3' },
        { label: 'dist[C]', value: '2' },
        { label: 'dist[D]', value: '8', highlight: true },
      ],
    },
    {
      id: 'dijk-summary',
      title: 'Complexity & Negative Weight Warning',
      tag: 'DONE',
      body: [
        'Using a binary heap, Dijkstra runs in O((|V| + |E|) log |V|) time and O(|V|) memory.',
        'CRITICAL PITFALL: Dijkstra fails on negative edge weights! Once a vertex is marked settled, Dijkstra assumes its shortest path is final. Negative edges violate this greedy invariant. Use Bellman-Ford for negative weights.',
      ],
      pseudoLines: [1, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 200, y: 60 },
            { id: 'C', x: 200, y: 180 },
            { id: 'D', x: 320, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'C', weight: 2, directed: true },
            { from: 'C', to: 'B', weight: 1, directed: true },
            { from: 'B', to: 'D', weight: 5, directed: true },
          ],
          visited: ['A', 'C', 'B', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O((|V| + |E|) log |V|)' },
        { label: 'Negative Edges', value: 'UNSUPPORTED (Fatal error)', highlight: true },
        { label: 'Space Complexity', value: 'O(|V|)' },
      ],
    },
  ],
};

// ── 6. BELLMAN-FORD ──────────────────────────────────────────────────────────
const bellmanFord: LessonDef = {
  id: 'bellman-ford',
  chapterId: 8,
  lessonIdx: 6,
  totalInChapter: 13,
  title: 'Bellman-Ford',
  insightLabel: 'Negative Edge Relaxation & Cycle Detection',
  pseudocode: [
    'function bellmanFord(edges, V, source):',
    '    dist = {v: INF for v in V}; dist[source] = 0',
    '    // Relax all edges |V| - 1 times:',
    '    for i from 1 to |V| - 1:',
    '        for (u, v, w) in edges:',
    '            if dist[u] + w < dist[v]: dist[v] = dist[u] + w',
    '    // Check for negative weight cycles:',
    '    for (u, v, w) in edges:',
    '        if dist[u] + w < dist[v]: return "Negative Cycle Detected"',
  ],
  steps: [
    {
      id: 'bf-goal',
      title: 'Goal & Sample Input: Graph with Negative Weights',
      tag: 'SETUP',
      body: [
        'Bellman-Ford finds shortest paths from a single source even when edges carry negative weights, and detects negative-weight cycles.',
        'Graph with 4 vertices {0, 1, 2, 3}: (0->1, 4), (0->2, 5), (1->2, -3), (2->3, 3). Source = 0.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', weight: 4, directed: true },
            { from: '0', to: '2', weight: 5, directed: true },
            { from: '1', to: '2', weight: -3, directed: true },
            { from: '2', to: '3', weight: 3, directed: true },
          ],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Source', value: '0' },
        { label: 'Negative Edge', value: '(1 -> 2, -3)', highlight: true },
        { label: '|V|', value: '4' },
        { label: 'Max Iterations (|V|-1)', value: '3' },
      ],
    },
    {
      id: 'bf-pass-1',
      title: 'Iteration 1: Relax Direct Neighbors of Source',
      tag: 'MOVE',
      body: [
        'Pass 1 across all 4 edges:',
        'Relax (0->1, 4): dist[1] = min(INF, 0 + 4) = 4.',
        'Relax (0->2, 5): dist[2] = min(INF, 0 + 5) = 5.',
        'Relax (1->2, -3): dist[2] = min(5, 4 + (-3)) = 1! Shorter path found via negative edge.',
        'Relax (2->3, 3): dist[3] = min(INF, 1 + 3) = 4.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', weight: 4, directed: true },
            { from: '0', to: '2', weight: 5, directed: true },
            { from: '1', to: '2', weight: -3, directed: true },
            { from: '2', to: '3', weight: 3, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '2',
        },
      },
      insightValues: [
        { label: 'dist[1]', value: '4' },
        { label: 'dist[2]', value: '1 (via negative edge)', highlight: true },
        { label: 'dist[3]', value: '4' },
      ],
    },
    {
      id: 'bf-pass-2',
      title: 'Iteration 2: Convergence Check',
      tag: 'MOVE',
      body: [
        'Pass 2 across all edges: no distances decrease further. All dist values remain stable.',
        'Because no changes occurred, the algorithm has already converged before iteration |V|-1.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', weight: 4, directed: true },
            { from: '0', to: '2', weight: 5, directed: true },
            { from: '1', to: '2', weight: -3, directed: true },
            { from: '2', to: '3', weight: 3, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Changes in Pass 2', value: '0 (Converged early)', highlight: true },
        { label: 'Distances Stable', value: 'True' },
      ],
    },
    {
      id: 'bf-pass-3',
      title: 'Iteration 3 (|V|-1): Theoretical Bound',
      tag: 'COMPARE',
      body: [
        'A simple shortest path in a graph of |V| vertices contains at most |V| - 1 edges.',
        'Therefore, after |V| - 1 relaxation sweeps, every shortest path must have reached its optimal value.',
      ],
      pseudoLines: [4],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', weight: 4, directed: true },
            { from: '1', to: '2', weight: -3, directed: true },
            { from: '2', to: '3', weight: 3, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '3',
        },
      },
      insightValues: [
        { label: 'Max Edge Count', value: '|V| - 1 = 3 edges', highlight: true },
        { label: 'Guaranteed Minimal', value: 'True' },
      ],
    },
    {
      id: 'bf-cycle-check',
      title: 'Iteration |V|: Negative Cycle Detection',
      tag: 'COMPARE',
      body: [
        'Run a final check across all edges: does any edge satisfy dist[u] + w < dist[v]?',
        'If yes, an infinite decreasing loop exists (negative cycle). In our graph, no distance improves, proving no negative cycles exist.',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', weight: 4, directed: true },
            { from: '1', to: '2', weight: -3, directed: true },
            { from: '2', to: '3', weight: 3, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Negative Cycle Check', value: 'Clean (None detected)', highlight: true },
        { label: 'Distances Valid', value: 'Certified' },
      ],
    },
    {
      id: 'bf-result',
      title: 'Final Shortest Path Results',
      tag: 'VISIT',
      body: [
        'dist[0] = 0 (Source)',
        'dist[1] = 4 (via 0->1)',
        'dist[2] = 1 (via 0->1->2, taking advantage of -3)',
        'dist[3] = 4 (via 0->1->2->3)',
      ],
      pseudoLines: [2, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', weight: 4, directed: true },
            { from: '1', to: '2', weight: -3, directed: true },
            { from: '2', to: '3', weight: 3, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'dist[0]', value: '0' },
        { label: 'dist[1]', value: '4' },
        { label: 'dist[2]', value: '1', highlight: true },
        { label: 'dist[3]', value: '4' },
      ],
    },
    {
      id: 'bf-summary',
      title: 'Complexity & Arbitrage Applications',
      tag: 'DONE',
      body: [
        'Bellman-Ford runs in O(|V| * |E|) time and O(|V|) memory.',
        'Real-world financial application: Currency arbitrage detection. By converting exchange rates via -log(rate), negative cycles reveal risk-free profit loops.',
      ],
      pseudoLines: [1, 4, 8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', weight: 4, directed: true },
            { from: '1', to: '2', weight: -3, directed: true },
            { from: '2', to: '3', weight: 3, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V| * |E|)' },
        { label: 'Space Complexity', value: 'O(|V|)' },
        { label: 'Arbitrage Detection', value: 'Via -log(exchange rates)', highlight: true },
      ],
    },
  ],
};

// ── 7. FLOYD-WARSHALL ────────────────────────────────────────────────────────
const floydWarshall: LessonDef = {
  id: 'floyd-warshall',
  chapterId: 8,
  lessonIdx: 7,
  totalInChapter: 13,
  title: 'Floyd-Warshall',
  insightLabel: 'All-Pairs Shortest Path Matrix DP',
  pseudocode: [
    'function floydWarshall(V, edges):',
    '    dist = matrix(V, V, INF)',
    '    for v in V: dist[v][v] = 0',
    '    for (u, v, w) in edges: dist[u][v] = w',
    '    // Dynamic Programming 3 nested loops:',
    '    for k from 0 to |V| - 1:       // Intermediate vertex',
    '        for i from 0 to |V| - 1:   // Source',
    '            for j from 0 to |V| - 1: // Destination',
    '                dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])',
  ],
  steps: [
    {
      id: 'fw-goal',
      title: 'Goal & Sample Input: All-Pairs Shortest Path',
      tag: 'SETUP',
      body: [
        'Floyd-Warshall finds shortest paths between EVERY pair of vertices (i, j) in a single dynamic programming execution.',
        'Graph of 4 vertices: (0->1, 3), (0->3, 7), (1->0, 8), (1->2, 2), (2->0, 5), (2->3, 1), (3->0, 2).',
      ],
      pseudoLines: [1, 2, 3, 4],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 240, y: 80 },
            { id: '2', x: 240, y: 220 },
            { id: '3', x: 80, y: 220 },
          ],
          edges: [
            { from: '0', to: '1', weight: 3, directed: true },
            { from: '0', to: '3', weight: 7, directed: true },
            { from: '1', to: '2', weight: 2, directed: true },
            { from: '2', to: '3', weight: 1, directed: true },
            { from: '3', to: '0', weight: 2, directed: true },
          ],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Problem Type', value: 'All-Pairs Shortest Path' },
        { label: '|V|', value: '4' },
        { label: 'Matrix Size', value: '4 x 4 = 16 pairs', highlight: true },
      ],
    },
    {
      id: 'fw-k0',
      title: 'Intermediate k = 0: Routing through Vertex 0',
      tag: 'DP',
      body: [
        'Allow vertex 0 as an intermediate hop.',
        'Consider (3 -> 1): currently INF. Using 0: dist[3][0] + dist[0][1] = 2 + 3 = 5 < INF.',
        'Consider (3 -> 3): dist[3][0] + dist[0][3] = 2 + 7 = 9 > 0 (diagonal stays 0).',
        'Update dist[3][1] = 5.',
      ],
      pseudoLines: [6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 240, y: 80 },
            { id: '2', x: 240, y: 220 },
            { id: '3', x: 80, y: 220 },
          ],
          edges: [
            { from: '0', to: '1', weight: 3, directed: true },
            { from: '0', to: '3', weight: 7, directed: true },
            { from: '1', to: '2', weight: 2, directed: true },
            { from: '2', to: '3', weight: 1, directed: true },
            { from: '3', to: '0', weight: 2, directed: true },
          ],
          visited: ['0', '3', '1'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Intermediate k', value: '0', highlight: true },
        { label: 'New Shortcut', value: 'dist[3][1] = 5 (3->0->1)' },
      ],
    },
    {
      id: 'fw-k1',
      title: 'Intermediate k = 1: Routing through Vertex 1',
      tag: 'DP',
      body: [
        'Allow vertex 1 as intermediate hop.',
        'Consider (0 -> 2): currently INF. Through 1: dist[0][1] + dist[1][2] = 3 + 2 = 5.',
        'Update dist[0][2] = 5.',
        'Consider (3 -> 2): dist[3][1] + dist[1][2] = 5 + 2 = 7. Update dist[3][2] = 7.',
      ],
      pseudoLines: [6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 240, y: 80 },
            { id: '2', x: 240, y: 220 },
            { id: '3', x: 80, y: 220 },
          ],
          edges: [
            { from: '0', to: '1', weight: 3, directed: true },
            { from: '0', to: '3', weight: 7, directed: true },
            { from: '1', to: '2', weight: 2, directed: true },
            { from: '2', to: '3', weight: 1, directed: true },
            { from: '3', to: '0', weight: 2, directed: true },
          ],
          visited: ['0', '1', '2'],
          current: '1',
        },
      },
      insightValues: [
        { label: 'Intermediate k', value: '1', highlight: true },
        { label: 'dist[0][2]', value: '5 (0->1->2)' },
        { label: 'dist[3][2]', value: '7 (3->0->1->2)' },
      ],
    },
    {
      id: 'fw-k2',
      title: 'Intermediate k = 2: Routing through Vertex 2',
      tag: 'DP',
      body: [
        'Allow vertex 2 as intermediate hop.',
        'Consider (0 -> 3): direct edge is 7. Through 2: dist[0][2] + dist[2][3] = 5 + 1 = 6 < 7! Shortcut discovered.',
        'Update dist[0][3] = 6.',
        'Consider (1 -> 3): dist[1][2] + dist[2][3] = 2 + 1 = 3 < INF. Update dist[1][3] = 3.',
      ],
      pseudoLines: [6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 240, y: 80 },
            { id: '2', x: 240, y: 220 },
            { id: '3', x: 80, y: 220 },
          ],
          edges: [
            { from: '0', to: '1', weight: 3, directed: true },
            { from: '1', to: '2', weight: 2, directed: true },
            { from: '2', to: '3', weight: 1, directed: true },
            { from: '3', to: '0', weight: 2, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '2',
        },
      },
      insightValues: [
        { label: 'Intermediate k', value: '2', highlight: true },
        { label: 'dist[0][3]', value: '6 (Beats direct 7!)' },
        { label: 'dist[1][3]', value: '3 (1->2->3)' },
      ],
    },
    {
      id: 'fw-k3',
      title: 'Intermediate k = 3: Final Matrix Harmonization',
      tag: 'DP',
      body: [
        'Allow vertex 3 as intermediate hop.',
        'Consider (1 -> 0): dist[1][3] + dist[3][0] = 3 + 2 = 5.',
        'Consider (2 -> 0): dist[2][3] + dist[3][0] = 1 + 2 = 3.',
        'Consider (2 -> 1): dist[2][3] + dist[3][1] = 1 + 5 = 6.',
      ],
      pseudoLines: [6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 240, y: 80 },
            { id: '2', x: 240, y: 220 },
            { id: '3', x: 80, y: 220 },
          ],
          edges: [
            { from: '0', to: '1', weight: 3, directed: true },
            { from: '1', to: '2', weight: 2, directed: true },
            { from: '2', to: '3', weight: 1, directed: true },
            { from: '3', to: '0', weight: 2, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '3',
        },
      },
      insightValues: [
        { label: 'Intermediate k', value: '3', highlight: true },
        { label: 'dist[1][0]', value: '5' },
        { label: 'dist[2][0]', value: '3' },
        { label: 'Final Table', value: 'Complete' },
      ],
    },
    {
      id: 'fw-matrix-result',
      title: 'The Complete 4x4 Distance Matrix',
      tag: 'VISIT',
      body: [
        'All-Pairs shortest distances finalized:',
        'Row 0: [0, 3, 5, 6]',
        'Row 1: [5, 0, 2, 3]',
        'Row 2: [3, 6, 0, 1]',
        'Row 3: [2, 5, 7, 0]',
        'Diagonal values remain 0, confirming no negative cycles.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 240, y: 80 },
            { id: '2', x: 240, y: 220 },
            { id: '3', x: 80, y: 220 },
          ],
          edges: [
            { from: '0', to: '1', weight: 3, directed: true },
            { from: '1', to: '2', weight: 2, directed: true },
            { from: '2', to: '3', weight: 1, directed: true },
            { from: '3', to: '0', weight: 2, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Shortest (0 -> 3)', value: '6' },
        { label: 'Shortest (2 -> 1)', value: '6' },
        { label: 'Dense Matrix', value: 'Instant O(1) query lookup', highlight: true },
      ],
    },
    {
      id: 'fw-summary',
      title: 'Complexity & Triple Loop Pitfall',
      tag: 'DONE',
      body: [
        'Floyd-Warshall runs in O(|V|^3) time and O(|V|^2) memory.',
        'CRITICAL IMPLEMENTATION PITFALL: The intermediate vertex `k` loop MUST be the OUTERMOST loop! Placing `k` inside `i` and `j` breaks the dynamic programming state recurrence and produces incorrect results.',
      ],
      pseudoLines: [6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 240, y: 80 },
            { id: '2', x: 240, y: 220 },
            { id: '3', x: 80, y: 220 },
          ],
          edges: [
            { from: '0', to: '1', weight: 3, directed: true },
            { from: '1', to: '2', weight: 2, directed: true },
            { from: '2', to: '3', weight: 1, directed: true },
            { from: '3', to: '0', weight: 2, directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V|^3)' },
        { label: 'Space Complexity', value: 'O(|V|^2)' },
        { label: 'Loop Invariant', value: 'k loop MUST be OUTERMOST', highlight: true },
      ],
    },
  ],
};

// ── 8. UNION-FIND ────────────────────────────────────────────────────────────
const unionFind: LessonDef = {
  id: 'union-find',
  chapterId: 8,
  lessonIdx: 8,
  totalInChapter: 13,
  title: 'Union Find',
  insightLabel: 'Disjoint Set Union & Path Compression',
  pseudocode: [
    'class UnionFind:',
    '    function find(i):',
    '        if parent[i] == i: return i',
    '        parent[i] = find(parent[i]) // Path Compression',
    '        return parent[i]',
    '',
    '    function union(i, j):',
    '        rootI = find(i); rootJ = find(j)',
    '        if rootI == rootJ: return false // Cycle detected!',
    '        if rank[rootI] < rank[rootJ]: parent[rootI] = rootJ',
    '        else if rank[rootI] > rank[rootJ]: parent[rootJ] = rootI',
    '        else: parent[rootJ] = rootI; rank[rootI] += 1',
    '        return true',
  ],
  steps: [
    {
      id: 'uf-goal',
      title: 'Goal & Sample Input: 5 Disjoint Sets',
      tag: 'SETUP',
      body: [
        'Disjoint Set Union (DSU / Union-Find) maintains partitions of elements and answers connectivity queries in near-constant amortized time: O(alpha(n)).',
        'Initial state: 5 elements {0, 1, 2, 3, 4}. Every element is its own parent: parent = [0, 1, 2, 3, 4], rank = [0, 0, 0, 0, 0].',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Set Count', value: '5 components' },
        { label: 'parent', value: '[0, 1, 2, 3, 4]', highlight: true },
        { label: 'rank', value: '[0, 0, 0, 0, 0]' },
      ],
    },
    {
      id: 'uf-union-0-1',
      title: 'Union(0, 1): Merge Components',
      tag: 'SWAP',
      body: [
        'Call union(0, 1). find(0) = 0, find(1) = 1. Roots differ.',
        'Both have rank 0. Attach 1 under 0: parent[1] = 0. Increment rank[0] to 1.',
        'Component count drops from 5 to 4.',
      ],
      pseudoLines: [7, 8, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [{ from: '0', to: '1', directed: false }],
          visited: ['0', '1'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Merged', value: '0 and 1' },
        { label: 'Root', value: '0', highlight: true },
        { label: 'rank[0]', value: '1' },
      ],
    },
    {
      id: 'uf-union-2-3',
      title: 'Union(2, 3): Merge Components',
      tag: 'SWAP',
      body: [
        'Call union(2, 3). find(2) = 2, find(3) = 3.',
        'Attach 3 under 2: parent[3] = 2. rank[2] becomes 1.',
        'Components: {0, 1}, {2, 3}, {4}. Total components = 3.',
      ],
      pseudoLines: [7, 8, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '2', to: '3', directed: false },
          ],
          visited: ['2', '3'],
          current: '2',
        },
      },
      insightValues: [
        { label: 'Merged', value: '2 and 3' },
        { label: 'Component Count', value: '3', highlight: true },
      ],
    },
    {
      id: 'uf-union-1-3',
      title: 'Union(1, 3): Find Roots & Union by Rank',
      tag: 'SWAP',
      body: [
        'Call union(1, 3). find(1) traces parent[1] = 0 (root 0).',
        'find(3) traces parent[3] = 2 (root 2).',
        'Both root 0 and root 2 have rank 1. Attach 2 under 0: parent[2] = 0. rank[0] increments to 2.',
      ],
      pseudoLines: [7, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '0', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Unified Tree Root', value: '0', highlight: true },
        { label: 'Subtree Nodes', value: '{0, 1, 2, 3}' },
        { label: 'rank[0]', value: '2' },
      ],
    },
    {
      id: 'uf-path-compression',
      title: 'Path Compression in Action: find(3)',
      tag: 'MOVE',
      body: [
        'Query find(3): 3 -> parent 2 -> parent 0 (root).',
        'Path Compression flattens the tree: assigns parent[3] = 0 directly!',
        'Future queries for 3 now take strictly O(1) time instead of walking up the ancestor chain.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '0', to: '2', directed: false },
            { from: '0', to: '3', directed: false },
          ],
          visited: ['0', '3'],
          current: '3',
        },
      },
      insightValues: [
        { label: 'Direct Parent of 3', value: '0 (Compressed!)', highlight: true },
        { label: 'Tree Depth', value: 'Flattened to 1' },
      ],
    },
    {
      id: 'uf-cycle-detection',
      title: 'Cycle Detection: Query union(1, 2)',
      tag: 'COMPARE',
      body: [
        'Attempt to add edge (1, 2): call union(1, 2).',
        'find(1) = 0. find(2) = 0. Both elements share the exact same root (0)!',
        'Since rootI == rootJ, adding edge (1, 2) would create a cycle! Edge rejected.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '0', to: '2', directed: false },
            { from: '0', to: '3', directed: false },
          ],
          visited: ['0', '1', '2'],
          current: '1',
        },
      },
      insightValues: [
        { label: 'find(1)', value: '0' },
        { label: 'find(2)', value: '0' },
        { label: 'Cycle Detected?', value: 'YES (Edge Rejected)', highlight: true },
      ],
    },
    {
      id: 'uf-connected-check',
      title: 'Query Connectivity: connected(1, 4)',
      tag: 'COMPARE',
      body: [
        'Query whether node 1 and 4 are in the same connected component.',
        'find(1) = 0; find(4) = 4. Roots differ (0 != 4). Nodes 1 and 4 are NOT connected.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '0', to: '2', directed: false },
            { from: '0', to: '3', directed: false },
          ],
          visited: ['1', '4'],
          current: '4',
        },
      },
      insightValues: [
        { label: 'connected(1, 4)', value: 'False (Disjoint)', highlight: true },
        { label: 'Component 1', value: '{0, 1, 2, 3}' },
        { label: 'Component 2', value: '{4}' },
      ],
    },
    {
      id: 'uf-summary',
      title: 'Complexity & Inverse Ackermann Bound',
      tag: 'DONE',
      body: [
        'Combining Path Compression and Union by Rank yields an amortized time per operation of O(alpha(n)), where alpha is the Inverse Ackermann function.',
        'alpha(n) <= 4 for all practical values of n (even greater than the number of atoms in the observable universe: 10^80). It is effectively O(1).',
      ],
      pseudoLines: [1, 4, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 240, y: 60 },
            { id: '1', x: 100, y: 120 },
            { id: '2', x: 140, y: 240 },
            { id: '3', x: 340, y: 140 },
            { id: '4', x: 380, y: 260 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '0', to: '2', directed: false },
            { from: '0', to: '3', directed: false },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Time per Op', value: 'O(alpha(n)) ≈ O(1)', highlight: true },
        { label: 'Space Complexity', value: 'O(n) for parent/rank arrays' },
        { label: 'Essential In', value: "Kruskal's MST Algorithm" },
      ],
    },
  ],
};

// ── 9. KRUSKAL'S MST ─────────────────────────────────────────────────────────
const kruskal: LessonDef = {
  id: 'kruskal',
  chapterId: 8,
  lessonIdx: 9,
  totalInChapter: 13,
  title: "Kruskal's MST",
  insightLabel: 'Greedy Edge Selection with Union-Find',
  pseudocode: [
    'function kruskal(V, edges):',
    '    sort edges by weight ascending',
    '    dsu = UnionFind(V)',
    '    mst = []',
    '    for (u, v, w) in edges:',
    '        if dsu.union(u, v):',
    '            mst.append((u, v, w))',
    '            if mst.length == |V| - 1: break',
    '    return mst',
  ],
  steps: [
    {
      id: 'kru-goal',
      title: 'Goal & Sample Input: Minimum Spanning Tree',
      tag: 'SETUP',
      body: [
        'A Minimum Spanning Tree (MST) connects all |V| vertices with exactly |V| - 1 edges while minimizing the total sum of edge weights without forming cycles.',
        'Sample weighted graph: (A-B: 1), (B-C: 2), (A-C: 4), (B-D: 3), (C-D: 5). Total 4 vertices, 5 edges.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 80 },
            { id: 'B', x: 220, y: 80 },
            { id: 'C', x: 80, y: 200 },
            { id: 'D', x: 220, y: 200 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, directed: false },
            { from: 'B', to: 'C', weight: 2, directed: false },
            { from: 'A', to: 'C', weight: 4, directed: false },
            { from: 'B', to: 'D', weight: 3, directed: false },
            { from: 'C', to: 'D', weight: 5, directed: false },
          ],
          visited: ['A'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Edges Sorted', value: '[(A,B:1), (B,C:2), (B,D:3), (A,C:4), (C,D:5)]', highlight: true },
        { label: 'Target MST Edges', value: '|V| - 1 = 3 edges' },
        { label: 'MST Weight', value: '0' },
      ],
    },
    {
      id: 'kru-edge-1',
      title: 'Step 1: Pick Lightest Edge (A-B, weight 1)',
      tag: 'SWAP',
      body: [
        'Inspect first edge: (A-B, 1).',
        'find(A) != find(B). Union succeeds! Add (A-B) to MST. Total weight = 1.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 80 },
            { id: 'B', x: 220, y: 80 },
            { id: 'C', x: 80, y: 200 },
            { id: 'D', x: 220, y: 200 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, directed: false },
            { from: 'B', to: 'C', weight: 2, directed: false },
            { from: 'B', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B'],
          current: 'B',
        },
      },
      insightValues: [
        { label: 'Accepted Edge', value: '(A-B, 1)', highlight: true },
        { label: 'MST Edges Count', value: '1 / 3' },
        { label: 'Current Total Weight', value: '1' },
      ],
    },
    {
      id: 'kru-edge-2',
      title: 'Step 2: Pick Edge (B-C, weight 2)',
      tag: 'SWAP',
      body: [
        'Inspect next edge: (B-C, 2).',
        'find(B) = A, find(C) = C. Disjoint sets! Union succeeds. Add (B-C) to MST. Total weight = 1 + 2 = 3.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 80 },
            { id: 'B', x: 220, y: 80 },
            { id: 'C', x: 80, y: 200 },
            { id: 'D', x: 220, y: 200 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, directed: false },
            { from: 'B', to: 'C', weight: 2, directed: false },
            { from: 'B', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C'],
          current: 'C',
        },
      },
      insightValues: [
        { label: 'Accepted Edge', value: '(B-C, 2)', highlight: true },
        { label: 'MST Edges Count', value: '2 / 3' },
        { label: 'Current Total Weight', value: '3' },
      ],
    },
    {
      id: 'kru-edge-3',
      title: 'Step 3: Pick Edge (B-D, weight 3)',
      tag: 'SWAP',
      body: [
        'Inspect next edge: (B-D, 3).',
        'find(B) = A, find(D) = D. Disjoint sets! Union succeeds. Add (B-D) to MST. Total weight = 3 + 3 = 6.',
        'MST now has |V| - 1 = 3 edges! All vertices are connected.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 80 },
            { id: 'B', x: 220, y: 80 },
            { id: 'C', x: 80, y: 200 },
            { id: 'D', x: 220, y: 200 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, directed: false },
            { from: 'B', to: 'C', weight: 2, directed: false },
            { from: 'B', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'D',
        },
      },
      insightValues: [
        { label: 'Accepted Edge', value: '(B-D, 3)', highlight: true },
        { label: 'MST Edges Count', value: '3 / 3 (Target Reached)' },
        { label: 'Total Weight', value: '6' },
      ],
    },
    {
      id: 'kru-edge-skip',
      title: 'Evaluating Remaining Edges: Cycle Rejection',
      tag: 'COMPARE',
      body: [
        'If we inspect edge (A-C, 4): find(A) == find(C). Both already belong to the same component! Adding (A-C) would form a cycle (A-B-C-A).',
        'Similarly, edge (C-D, 5) would form cycle (B-C-D-B). Both are discarded by Union-Find.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 80 },
            { id: 'B', x: 220, y: 80 },
            { id: 'C', x: 80, y: 200 },
            { id: 'D', x: 220, y: 200 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, directed: false },
            { from: 'B', to: 'C', weight: 2, directed: false },
            { from: 'B', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Edge (A-C, 4)', value: 'Rejected (Cycle)' },
        { label: 'Edge (C-D, 5)', value: 'Rejected (Cycle)' },
        { label: 'DSU Cycle Filter', value: 'Guarantees tree structure', highlight: true },
      ],
    },
    {
      id: 'kru-mst-result',
      title: 'Final Minimum Spanning Tree',
      tag: 'VISIT',
      body: [
        'Kruskal\'s MST is complete with edges: (A-B, 1), (B-C, 2), (B-D, 3).',
        'Minimum possible connection cost across all 4 nodes = 1 + 2 + 3 = 6.',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 80 },
            { id: 'B', x: 220, y: 80 },
            { id: 'C', x: 80, y: 200 },
            { id: 'D', x: 220, y: 200 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, directed: false },
            { from: 'B', to: 'C', weight: 2, directed: false },
            { from: 'B', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Total MST Cost', value: '6', highlight: true },
        { label: 'Edges Selected', value: '3 / 5 edges' },
        { label: 'Connectivity', value: '100% connected' },
      ],
    },
    {
      id: 'kru-summary',
      title: 'Complexity & Network Design',
      tag: 'DONE',
      body: [
        'Kruskal\'s algorithm runs in O(|E| log |E|) time (dominated by edge sorting) and O(|V|) memory.',
        'Applications: Telecommunication wiring, pipeline networks, power grid design, and hierarchical clustering.',
      ],
      pseudoLines: [1, 2, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 80 },
            { id: 'B', x: 220, y: 80 },
            { id: 'C', x: 80, y: 200 },
            { id: 'D', x: 220, y: 200 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 1, directed: false },
            { from: 'B', to: 'C', weight: 2, directed: false },
            { from: 'B', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|E| log |E|)' },
        { label: 'Space Complexity', value: 'O(|V|)' },
        { label: 'Greedy Criterion', value: 'Always pick lightest non-cycle edge', highlight: true },
      ],
    },
  ],
};

// ── 10. PRIM'S MST ───────────────────────────────────────────────────────────
const prim: LessonDef = {
  id: 'prim',
  chapterId: 8,
  lessonIdx: 10,
  totalInChapter: 13,
  title: "Prim's MST",
  insightLabel: 'Cut Property & Growing Tree MST',
  pseudocode: [
    'function prim(V, graph, start):',
    '    visited = {start}',
    '    pq = PriorityQueue(graph.edges(start)) // (weight, u, v)',
    '    mst = []',
    '    while pq is not empty and mst.length < |V| - 1:',
    '        w, u, v = pq.popMin()',
    '        if v in visited: continue',
    '        visited.add(v)',
    '        mst.append((u, v, w))',
    '        for neighbor, weight in graph.edges(v):',
    '            if neighbor not in visited: pq.push((weight, v, neighbor))',
  ],
  steps: [
    {
      id: 'prim-goal',
      title: 'Goal & Sample Input: Growing the Tree from Root A',
      tag: 'SETUP',
      body: [
        'Prim\'s algorithm grows a single Minimum Spanning Tree by always crossing the cut with the minimum weight edge from the currently visited tree to unvisited vertices.',
        'Graph: (A-B: 2), (A-C: 4), (B-C: 1), (B-D: 7), (C-D: 3). Start at vertex A.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 300, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 2, directed: false },
            { from: 'A', to: 'C', weight: 4, directed: false },
            { from: 'B', to: 'C', weight: 1, directed: false },
            { from: 'B', to: 'D', weight: 7, directed: false },
            { from: 'C', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Tree Vertices', value: '{"A"}' },
        { label: 'Cut Edges in PQ', value: '[(A-B: 2), (A-C: 4)]', highlight: true },
        { label: 'MST Cost', value: '0' },
      ],
    },
    {
      id: 'prim-edge-ab',
      title: 'Step 1: Pick Lightest Cut Edge (A-B, weight 2)',
      tag: 'PUSH',
      body: [
        'Pop min cut edge (A-B, weight 2). Vertex B is unvisited.',
        'Add B to tree: visited = {A, B}. Add (A-B) to MST.',
        'Push outgoing edges from B into PQ: (B-C, 1) and (B-D, 7).',
      ],
      pseudoLines: [6, 8, 9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 300, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 2, directed: false },
            { from: 'B', to: 'C', weight: 1, directed: false },
            { from: 'C', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B'],
          current: 'B',
        },
      },
      insightValues: [
        { label: 'Tree Vertices', value: '{"A", "B"}' },
        { label: 'Added Edge', value: '(A-B, 2)', highlight: true },
        { label: 'Next Min Cut', value: '(B-C, 1)' },
      ],
    },
    {
      id: 'prim-edge-bc',
      title: 'Step 2: Pick Lightest Cut Edge (B-C, weight 1)',
      tag: 'PUSH',
      body: [
        'Pop min cut edge (B-C, weight 1). Vertex C is unvisited.',
        'Add C to tree: visited = {A, B, C}. Add (B-C) to MST.',
        'Push outgoing edges from C: (C-D, 3). Note that (A-C, 4) in PQ is now obsolete.',
      ],
      pseudoLines: [6, 8, 9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 300, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 2, directed: false },
            { from: 'B', to: 'C', weight: 1, directed: false },
            { from: 'C', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C'],
          current: 'C',
        },
      },
      insightValues: [
        { label: 'Tree Vertices', value: '{"A", "B", "C"}' },
        { label: 'Added Edge', value: '(B-C, 1)', highlight: true },
        { label: 'Current MST Cost', value: '2 + 1 = 3' },
      ],
    },
    {
      id: 'prim-edge-cd',
      title: 'Step 3: Pick Lightest Cut Edge (C-D, weight 3)',
      tag: 'PUSH',
      body: [
        'Available cut edges to unvisited vertex D: (C-D, 3) vs (B-D, 7).',
        'Pop min (C-D, weight 3). Add D to tree: visited = {A, B, C, D}.',
        'Add (C-D) to MST. All 4 vertices are now included!',
      ],
      pseudoLines: [6, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 300, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 2, directed: false },
            { from: 'B', to: 'C', weight: 1, directed: false },
            { from: 'C', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'D',
        },
      },
      insightValues: [
        { label: 'Added Edge', value: '(C-D, 3)', highlight: true },
        { label: 'Obsolete Edge Skipped', value: '(B-D, 7)' },
        { label: 'MST Edges', value: '3 / 3' },
      ],
    },
    {
      id: 'prim-mst-result',
      title: 'Final Prim MST Spanning Tree',
      tag: 'VISIT',
      body: [
        'MST constructed with 3 edges: (A-B, 2), (B-C, 1), (C-D, 3).',
        'Total minimum weight = 2 + 1 + 3 = 6.',
        'Notice that Prim and Kruskal both produce identical total minimum costs for the same graph.',
      ],
      pseudoLines: [5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 300, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 2, directed: false },
            { from: 'B', to: 'C', weight: 1, directed: false },
            { from: 'C', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Total MST Weight', value: '6', highlight: true },
        { label: 'Cut Property', value: 'Optimal at every step' },
      ],
    },
    {
      id: 'prim-vs-kruskal',
      title: 'Comparison: Prim vs. Kruskal',
      tag: 'COMPARE',
      body: [
        'Prim grows a single connected tree; Kruskal grows a forest of disconnected components until they unite.',
        'Dense Graphs (|E| ≈ |V|^2): Prim with Fibonacci heap O(|E| + |V| log |V|) is faster.',
        'Sparse Graphs (|E| ≈ |V|): Kruskal O(|E| log |E|) is generally simpler and faster to implement.',
      ],
      pseudoLines: [1, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 300, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 2, directed: false },
            { from: 'B', to: 'C', weight: 1, directed: false },
            { from: 'C', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Prim Best For', value: 'Dense Graphs', highlight: true },
        { label: 'Kruskal Best For', value: 'Sparse Graphs' },
      ],
    },
    {
      id: 'prim-summary',
      title: 'Complexity & Key Takeaways',
      tag: 'DONE',
      body: [
        'With a binary heap priority queue, Prim\'s algorithm runs in O((|V| + |E|) log |V|) time and O(|V|) space.',
        'Common Pitfall: Not skipping edges when the destination vertex has already been incorporated into the tree, causing unnecessary work and potential cycles.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: 'A', x: 80, y: 120 },
            { id: 'B', x: 180, y: 60 },
            { id: 'C', x: 180, y: 180 },
            { id: 'D', x: 300, y: 120 },
          ],
          edges: [
            { from: 'A', to: 'B', weight: 2, directed: false },
            { from: 'B', to: 'C', weight: 1, directed: false },
            { from: 'C', to: 'D', weight: 3, directed: false },
          ],
          visited: ['A', 'B', 'C', 'D'],
          current: 'A',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O((|V| + |E|) log |V|)' },
        { label: 'Space Complexity', value: 'O(|V|)' },
        { label: 'Key Property', value: 'Single growing tree', highlight: true },
      ],
    },
  ],
};

// ── 11. STRONGLY CONNECTED COMPONENTS ────────────────────────────────────────
const stronglyConnected: LessonDef = {
  id: 'strongly-connected',
  chapterId: 8,
  lessonIdx: 11,
  totalInChapter: 13,
  title: 'Strongly Connected Components',
  insightLabel: "Kosaraju's Two-Pass DFS Algorithm",
  pseudocode: [
    'function kosaraju(graph):',
    '    // Pass 1: DFS on original graph, push to stack by finish time',
    '    stack = []',
    '    for v in graph: if v not visited: dfs1(v, stack)',
    '    // Pass 2: Transpose graph (reverse all directed edges)',
    '    revGraph = transpose(graph)',
    '    // Pass 3: DFS on reversed graph in stack order',
    '    sccList = []',
    '    while stack is not empty:',
    '        u = stack.pop()',
    '        if u not visitedRev: sccList.append(dfs2(u))',
  ],
  steps: [
    {
      id: 'scc-goal',
      title: 'Goal & Sample Digraph: Finding Mutual Reachability',
      tag: 'SETUP',
      body: [
        'A Strongly Connected Component (SCC) of a directed graph is a maximal subgraph where every vertex is reachable from every other vertex within that subgraph.',
        'Sample 5-vertex digraph: 0->1, 1->2, 2->0 (Cycle SCC 1), 2->3 (Bridge), 3->4 (SCC 2 and 3).',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Graph Type', value: 'Directed Graph' },
        { label: 'Expected SCCs', value: '3 components: {0,1,2}, {3}, {4}', highlight: true },
        { label: 'Method', value: "Kosaraju's Algorithm" },
      ],
    },
    {
      id: 'scc-pass-1',
      title: 'Pass 1: DFS Ordering by Finish Time',
      tag: 'RECURSE',
      body: [
        'Execute DFS on original graph. Push vertices onto stack when their search finishes:',
        'dfs(0) -> dfs(1) -> dfs(2) -> dfs(3) -> dfs(4).',
        'Node 4 finishes first (push 4), then 3 (push 3), then 2 (push 2), then 1 (push 1), finally 0 (push 0).',
        'Stack from top to bottom: [0, 1, 2, 3, 4].',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Finish Stack (Top)', value: '[0, 1, 2, 3, 4]', highlight: true },
        { label: 'Last to Finish', value: 'Node 0' },
      ],
    },
    {
      id: 'scc-transpose',
      title: 'Pass 2: Transpose Graph (Reverse Edges)',
      tag: 'MOVE',
      body: [
        'Reverse the direction of every directed edge:',
        'Edges become: 1->0, 2->1, 0->2, 3->2, 4->3.',
        'Why transpose? Reversing edges traps the second DFS strictly inside its own SCC without leaking into descendant components!',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '1', to: '0', directed: true },
            { from: '2', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
            { from: '3', to: '2', directed: true },
            { from: '4', to: '3', directed: true },
          ],
          visited: [],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Graph State', value: 'Transposed (Reversed Edges)', highlight: true },
        { label: 'Bridge 2->3 became', value: '3->2 (Cannot leak into 3)' },
      ],
    },
    {
      id: 'scc-extract-1',
      title: 'Pass 3 (Step 1): Pop 0 -> Extracts SCC {0, 1, 2}',
      tag: 'POP',
      body: [
        'Pop top of stack: node 0. Start DFS on transposed graph from 0.',
        '0 reaches 2; 2 reaches 1; 1 reaches 0. Edge 3->2 points inward, so search cannot escape to 3.',
        'SCC 1 discovered: {0, 1, 2}.',
      ],
      pseudoLines: [9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '1', to: '0', directed: true },
            { from: '2', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
          ],
          visited: ['0', '1', '2'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'First SCC', value: '{0, 1, 2}', highlight: true },
        { label: 'Remaining Stack', value: '[3, 4] (1 and 2 skipped)' },
      ],
    },
    {
      id: 'scc-extract-2',
      title: 'Pass 3 (Step 2): Pop 3 -> Extracts SCC {3}',
      tag: 'POP',
      body: [
        'Skip already-visited nodes 1 and 2 on stack.',
        'Next unvisited on stack: node 3. Run DFS on transposed graph from 3.',
        'Neighbor in transposed graph is 2 (already visited!). No other neighbors.',
        'SCC 2 discovered: {3}.',
      ],
      pseudoLines: [9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '1', to: '0', directed: true },
            { from: '2', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
          ],
          visited: ['0', '1', '2', '3'],
          current: '3',
        },
      },
      insightValues: [
        { label: 'Second SCC', value: '{3}', highlight: true },
        { label: 'Remaining Stack', value: '[4]' },
      ],
    },
    {
      id: 'scc-extract-3',
      title: 'Pass 3 (Step 3): Pop 4 -> Extracts SCC {4}',
      tag: 'POP',
      body: [
        'Pop last node 4 from stack. Run DFS from 4.',
        'Transposed neighbor is 3 (already visited).',
        'SCC 3 discovered: {4}. Stack is now empty.',
      ],
      pseudoLines: [9, 10, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '1', to: '0', directed: true },
            { from: '2', to: '1', directed: true },
            { from: '0', to: '2', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '4',
        },
      },
      insightValues: [
        { label: 'Third SCC', value: '{4}', highlight: true },
        { label: 'Total SCCs Discovered', value: '3' },
      ],
    },
    {
      id: 'scc-condensation',
      title: 'Condensation Graph: DAG of Components',
      tag: 'VISIT',
      body: [
        'Contracting each SCC into a single super-node creates the Condensation Graph.',
        'Theorem: The condensation graph of ANY directed graph is guaranteed to be a Directed Acyclic Graph (DAG): SCC1 -> SCC2 -> SCC3.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'SCC 1', value: '{0, 1, 2}' },
        { label: 'SCC 2', value: '{3}' },
        { label: 'SCC 3', value: '{4}' },
        { label: 'Condensation Graph', value: 'Guaranteed DAG', highlight: true },
      ],
    },
    {
      id: 'scc-summary',
      title: 'Complexity & Tarjan vs. Kosaraju',
      tag: 'DONE',
      body: [
        'Kosaraju\'s algorithm executes in strictly linear O(|V| + |E|) time (two simple DFS passes) and O(|V|) memory.',
        'Alternative: Tarjan\'s algorithm finds SCCs in a single DFS pass using `low-link` values and a stack, saving one edge-reversal pass.',
      ],
      pseudoLines: [1, 2, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 180, y: 80 },
            { id: '2', x: 130, y: 180 },
            { id: '3', x: 260, y: 140 },
            { id: '4', x: 360, y: 140 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
            { from: '3', to: '4', directed: true },
          ],
          visited: ['0', '1', '2', '3', '4'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V| + |E|)', highlight: true },
        { label: 'Pass Count', value: '2 DFS passes' },
        { label: 'Space Complexity', value: 'O(|V|)' },
      ],
    },
  ],
};

// ── 12. CYCLE DETECTION ──────────────────────────────────────────────────────
const cycleDetection: LessonDef = {
  id: 'cycle-detection',
  chapterId: 8,
  lessonIdx: 12,
  totalInChapter: 13,
  title: 'Cycle Detection',
  insightLabel: '3-Color State DFS (Back-Edge Detection)',
  pseudocode: [
    '// 3-Coloring States for Directed Graph:',
    '// 0: WHITE (Unvisited)',
    '// 1: GRAY  (Visiting / On active recursion call stack)',
    '// 2: BLACK (Finished / Fully explored)',
    '',
    'function hasCycle(u):',
    '    color[u] = GRAY',
    '    for v in graph.neighbors(u):',
    '        if color[v] == GRAY: return True // Back-Edge! Cycle detected',
    '        if color[v] == WHITE and hasCycle(v): return True',
    '    color[u] = BLACK',
    '    return False',
  ],
  steps: [
    {
      id: 'cd-goal',
      title: 'Goal & Sample Graph: Directed Cycle Identification',
      tag: 'SETUP',
      body: [
        'A cycle in a directed graph occurs when a vertex can reach itself via a directed path.',
        'We use 3-coloring: WHITE (unvisited), GRAY (active on call stack), BLACK (finished).',
        'Sample graph: 0 -> 1 -> 2 -> 0 (Cycle) and 2 -> 3.',
      ],
      pseudoLines: [1, 2, 3, 4],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
          ],
          visited: [],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Colors', value: 'All WHITE (0)' },
        { label: 'Call Stack', value: '[]' },
        { label: 'Target', value: 'Detect Back-Edge (GRAY -> GRAY)', highlight: true },
      ],
    },
    {
      id: 'cd-visit-0',
      title: 'Visit Node 0: Color GRAY',
      tag: 'VISIT',
      body: [
        'Begin at node 0. Set color[0] = GRAY (currently in recursion call stack).',
        'Inspect neighbor 1 (WHITE). Recurse into node 1.',
      ],
      pseudoLines: [6, 7, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
          ],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'color[0]', value: 'GRAY', highlight: true },
        { label: 'Active Stack', value: '[0]' },
      ],
    },
    {
      id: 'cd-visit-1',
      title: 'Visit Node 1: Color GRAY',
      tag: 'VISIT',
      body: [
        'At node 1: set color[1] = GRAY. Stack is [0, 1].',
        'Inspect neighbor 2 (WHITE). Recurse into node 2.',
      ],
      pseudoLines: [6, 7, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
          ],
          visited: ['0', '1'],
          current: '1',
        },
      },
      insightValues: [
        { label: 'color[1]', value: 'GRAY', highlight: true },
        { label: 'Active Stack', value: '[0, 1]' },
      ],
    },
    {
      id: 'cd-visit-2',
      title: 'Visit Node 2: Color GRAY & Encounter Node 0',
      tag: 'VISIT',
      body: [
        'At node 2: set color[2] = GRAY. Stack is [0, 1, 2].',
        'Inspect first neighbor: node 0. Check color[0]... It is GRAY!',
        'Because node 0 is currently GRAY (still on call stack), edge 2 -> 0 is a BACK-EDGE!',
      ],
      pseudoLines: [6, 7, 8, 9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
            { from: '2', to: '3', directed: true },
          ],
          visited: ['0', '1', '2'],
          current: '2',
        },
      },
      insightValues: [
        { label: 'Neighbor 0 Color', value: 'GRAY (Active on Stack)', highlight: true },
        { label: 'Edge Type', value: 'BACK-EDGE (2 -> 0)' },
        { label: 'Cycle Status', value: 'FOUND!' },
      ],
    },
    {
      id: 'cd-back-edge-confirmed',
      title: 'Cycle Traversal Confirmation',
      tag: 'FOUND',
      body: [
        'A back-edge directly proves that an active ancestor is reachable from its own descendant.',
        'Cycle path: 0 -> 1 -> 2 -> 0.',
        'The function immediately returns True up the recursive chain.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
          ],
          visited: ['0', '1', '2'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Cycle Length', value: '3 nodes' },
        { label: 'Vertices in Cycle', value: '{0, 1, 2}', highlight: true },
        { label: 'Return Value', value: 'True' },
      ],
    },
    {
      id: 'cd-undirected-distinction',
      title: 'Cycle Detection in Undirected Graphs',
      tag: 'COMPARE',
      body: [
        'In an undirected graph, 3-coloring is unnecessary: a simple 2-state visited set suffices, provided we pass `parent` in the DFS call.',
        'If neighbor v is visited AND v != parent, an undirected cycle is confirmed. Or alternatively, use Union-Find!',
      ],
      pseudoLines: [9, 10],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '0', directed: false },
          ],
          visited: ['0', '1', '2'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Undirected Rule', value: 'visited and v != parent', highlight: true },
        { label: 'Alternative Tool', value: 'Union-Find' },
      ],
    },
    {
      id: 'cd-summary',
      title: 'Complexity & Deadlock Prevention',
      tag: 'DONE',
      body: [
        'Cycle detection runs in O(|V| + |E|) time and O(|V|) memory.',
        'Applications: Operating system deadlock detection (Wait-For Graph), compiler circular import detection, build graph verification.',
      ],
      pseudoLines: [1, 9, 11],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 120 },
            { id: '1', x: 180, y: 60 },
            { id: '2', x: 180, y: 180 },
            { id: '3', x: 280, y: 120 },
          ],
          edges: [
            { from: '0', to: '1', directed: true },
            { from: '1', to: '2', directed: true },
            { from: '2', to: '0', directed: true },
          ],
          visited: ['0', '1', '2'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V| + |E|)' },
        { label: 'Space Complexity', value: 'O(|V|)' },
        { label: 'Deadlock Detection', value: 'Wait-For Graphs', highlight: true },
      ],
    },
  ],
};

// ── 13. BIPARTITE GRAPH CHECK ────────────────────────────────────────────────
const bipartite: LessonDef = {
  id: 'bipartite',
  chapterId: 8,
  lessonIdx: 13,
  totalInChapter: 13,
  title: 'Bipartite Check',
  insightLabel: '2-Coloring Conflict Detection',
  pseudocode: [
    'function isBipartite(graph):',
    '    color = {v: -1 for v in graph} // -1: uncolored, 0: RED, 1: BLUE',
    '    for start in graph:',
    '        if color[start] != -1: continue',
    '        color[start] = 0 // Assign RED',
    '        queue = [start]',
    '        while queue is not empty:',
    '            u = queue.pop(0)',
    '            for v in graph.neighbors(u):',
    '                if color[v] == -1:',
    '                    color[v] = 1 - color[u] // Alternate color',
    '                    queue.append(v)',
    '                elif color[v] == color[u]:',
    '                    return False // Same color conflict! Odd cycle.',
    '    return True',
  ],
  steps: [
    {
      id: 'bip-goal',
      title: 'Goal & Sample Graph: 2-Coloring Problem',
      tag: 'SETUP',
      body: [
        'A graph is Bipartite if its vertices can be partitioned into two disjoint sets U and V such that every edge connects a vertex in U to a vertex in V (no edges within the same set).',
        'Theorem: A graph is bipartite if and only if it contains NO odd-length cycles.',
        'Sample graph: 4 vertices in a 4-cycle: 0-1, 1-2, 2-3, 3-0.',
      ],
      pseudoLines: [1, 2, 5],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 220, y: 80 },
            { id: '2', x: 220, y: 200 },
            { id: '3', x: 80, y: 200 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
            { from: '3', to: '0', directed: false },
          ],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Colors Allowed', value: '2 colors (RED: 0, BLUE: 1)' },
        { label: 'Cycle Length', value: '4 (Even cycle)' },
        { label: 'Hypothesis', value: 'Should be Bipartite', highlight: true },
      ],
    },
    {
      id: 'bip-color-0',
      title: 'Color Node 0 = RED (0)',
      tag: 'VISIT',
      body: [
        'Start BFS at node 0. Assign color[0] = 0 (RED).',
        'Inspect neighbors {1, 3}. Both are uncolored (-1).',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 220, y: 80 },
            { id: '2', x: 220, y: 200 },
            { id: '3', x: 80, y: 200 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
            { from: '3', to: '0', directed: false },
          ],
          visited: ['0'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'color[0]', value: 'RED (0)', highlight: true },
        { label: 'Queue', value: '["0"]' },
      ],
    },
    {
      id: 'bip-color-1-3',
      title: 'Color Neighbors 1 & 3 = BLUE (1)',
      tag: 'PUSH',
      body: [
        'Pop 0. For neighbors 1 and 3: assign alternate color 1 - 0 = 1 (BLUE).',
        'color[1] = 1, color[3] = 1. Push 1 and 3 to queue.',
        'Neither neighbor causes a conflict.',
      ],
      pseudoLines: [10, 11, 12],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 220, y: 80 },
            { id: '2', x: 220, y: 200 },
            { id: '3', x: 80, y: 200 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
            { from: '3', to: '0', directed: false },
          ],
          visited: ['0', '1', '3'],
          current: '1',
        },
      },
      insightValues: [
        { label: 'color[1]', value: 'BLUE (1)', highlight: true },
        { label: 'color[3]', value: 'BLUE (1)', highlight: true },
        { label: 'Queue', value: '["1", "3"]' },
      ],
    },
    {
      id: 'bip-color-2',
      title: 'Pop 1: Color Node 2 = RED (0)',
      tag: 'PUSH',
      body: [
        'Pop 1 (BLUE). Inspect neighbor 2: uncolored (-1).',
        'Assign alternate color 1 - 1 = 0 (RED). color[2] = 0.',
        'Push 2 to queue: queue = [3, 2].',
      ],
      pseudoLines: [10, 11, 12],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 220, y: 80 },
            { id: '2', x: 220, y: 200 },
            { id: '3', x: 80, y: 200 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
            { from: '3', to: '0', directed: false },
          ],
          visited: ['0', '1', '2', '3'],
          current: '2',
        },
      },
      insightValues: [
        { label: 'color[2]', value: 'RED (0)', highlight: true },
        { label: 'Queue', value: '["3", "2"]' },
      ],
    },
    {
      id: 'bip-inspect-3-2',
      title: 'Check Edge 3-2: No Color Conflict',
      tag: 'COMPARE',
      body: [
        'Pop 3 (BLUE). Inspect neighbor 2 (RED).',
        'color[3] = 1 (BLUE) != color[2] = 0 (RED). Valid! Edge connects two distinct color partitions.',
        'Pop 2 (RED). All neighbors inspected. Queue is empty.',
      ],
      pseudoLines: [13, 14],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 220, y: 80 },
            { id: '2', x: 220, y: 200 },
            { id: '3', x: 80, y: 200 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
            { from: '3', to: '0', directed: false },
          ],
          visited: ['0', '1', '2', '3'],
          current: '3',
        },
      },
      insightValues: [
        { label: 'Edge 3-2 Colors', value: 'BLUE -> RED (Valid)', highlight: true },
        { label: 'Conflicts Found', value: '0' },
      ],
    },
    {
      id: 'bip-result',
      title: 'Bipartition Established: Sets U and V',
      tag: 'VISIT',
      body: [
        'The 2-coloring succeeded with zero edge conflicts.',
        'Partition U (RED): {0, 2}',
        'Partition V (BLUE): {1, 3}',
        'Every edge runs strictly between U and V.',
      ],
      pseudoLines: [15],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 220, y: 80 },
            { id: '2', x: 220, y: 200 },
            { id: '3', x: 80, y: 200 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
            { from: '3', to: '0', directed: false },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Is Bipartite?', value: 'TRUE', highlight: true },
        { label: 'Set RED (U)', value: '{0, 2}' },
        { label: 'Set BLUE (V)', value: '{1, 3}' },
      ],
    },
    {
      id: 'bip-summary',
      title: 'Complexity & Matching Problems',
      tag: 'DONE',
      body: [
        'Bipartite check via 2-coloring runs in O(|V| + |E|) time and O(|V|) memory.',
        'Real-world applications: Stable Marriage Problem, maximum flow / maximum bipartite matching (Hopcroft-Karp, Hungarian algorithm), job allocation and medical residency assignments.',
      ],
      pseudoLines: [1, 13, 15],
      diagramState: {
        type: 'graph',
        data: {
          nodes: [
            { id: '0', x: 80, y: 80 },
            { id: '1', x: 220, y: 80 },
            { id: '2', x: 220, y: 200 },
            { id: '3', x: 80, y: 200 },
          ],
          edges: [
            { from: '0', to: '1', directed: false },
            { from: '1', to: '2', directed: false },
            { from: '2', to: '3', directed: false },
            { from: '3', to: '0', directed: false },
          ],
          visited: ['0', '1', '2', '3'],
          current: '0',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(|V| + |E|)' },
        { label: 'Odd Cycle Condition', value: 'Bipartite iff NO odd cycle', highlight: true },
        { label: 'Applications', value: 'Max Bipartite Matching' },
      ],
    },
  ],
};

// ── EXECUTE FILE GENERATION ──────────────────────────────────────────────────
const lessonsDir = path.resolve(process.cwd(), 'src/lessons');

function writeLesson(lesson: LessonDef) {
  const filePath = path.join(lessonsDir, `${lesson.id}.ts`);
  const content = `import type { LessonDef } from '../types';\n\nconst lesson: LessonDef = ${JSON.stringify(lesson, null, 2)};\n\nexport default lesson;\n`;
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Generated and updated ${lesson.id}.ts (${lesson.steps.length} steps)`);
}

writeLesson(graphIntro);
writeLesson(bfs);
writeLesson(dfs);
writeLesson(topologicalSort);
writeLesson(dijkstra);
writeLesson(bellmanFord);
writeLesson(floydWarshall);
writeLesson(unionFind);
writeLesson(kruskal);
writeLesson(prim);
writeLesson(stronglyConnected);
writeLesson(cycleDetection);
writeLesson(bipartite);

console.log('Chapter 8 Graphs successfully generated (all 13 lessons).');
