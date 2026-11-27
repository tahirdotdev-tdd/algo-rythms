import { ChapterDef } from '../types';

export const CHAPTERS: ChapterDef[] = [
  {
    id: 1,
    title: 'Foundations',
    lessons: [
      { id: 'big-o-notation',    title: 'Big-O Notation' },
      { id: 'memory-pointers',   title: 'Memory & Pointers' },
      { id: 'recursion',         title: 'Recursion' },
      { id: 'divide-conquer',    title: 'Divide & Conquer' },
    ],
  },
  {
    id: 2,
    title: 'Arrays & Strings',
    lessons: [
      { id: 'arrays-intro',          title: 'Arrays Introduction' },
      { id: 'dynamic-arrays',        title: 'Dynamic Arrays' },
      { id: 'two-pointers',          title: 'Two Pointers' },
      { id: 'sliding-window',        title: 'Sliding Window' },
      { id: 'prefix-sums',           title: 'Prefix Sums' },
      { id: 'string-manipulation',   title: 'String Manipulation' },
      { id: 'anagrams-hashing',      title: 'Anagrams & Hashing' },
      { id: 'binary-search-arrays',  title: 'Binary Search on Arrays' },
      { id: 'kadane-algorithm',      title: "Kadane's Algorithm" },
      { id: 'dutch-flag',            title: 'Dutch National Flag' },
    ],
  },
  {
    id: 3,
    title: 'Linked Lists',
    lessons: [
      { id: 'linked-list-intro',    title: 'Linked List Intro' },
      { id: 'doubly-linked-list',   title: 'Doubly Linked List' },
      { id: 'fast-slow-pointers',   title: 'Fast & Slow Pointers' },
      { id: 'reverse-linked-list',  title: 'Reverse a Linked List' },
      { id: 'merge-linked-lists',   title: 'Merge Linked Lists' },
      { id: 'lru-cache',            title: 'LRU Cache' },
    ],
  },
  {
    id: 4,
    title: 'Stacks & Queues',
    lessons: [
      { id: 'stack-intro',          title: 'Stack Introduction' },
      { id: 'queue-intro',          title: 'Queue Introduction' },
      { id: 'monotonic-stack',      title: 'Monotonic Stack' },
      { id: 'next-greater-element', title: 'Next Greater Element' },
      { id: 'valid-parentheses',    title: 'Valid Parentheses' },
      { id: 'min-stack',            title: 'Min Stack' },
      { id: 'circular-queue',       title: 'Circular Queue' },
    ],
  },
  {
    id: 5,
    title: 'Hashing',
    lessons: [
      { id: 'hash-tables',         title: 'Hash Tables' },
      { id: 'hash-collisions',     title: 'Hash Collisions' },
      { id: 'open-addressing',     title: 'Open Addressing' },
      { id: 'bloom-filters',       title: 'Bloom Filters' },
      { id: 'consistent-hashing',  title: 'Consistent Hashing' },
    ],
  },
  {
    id: 6,
    title: 'Trees',
    lessons: [
      { id: 'binary-trees',         title: 'Binary Trees' },
      { id: 'bst',                  title: 'Binary Search Trees' },
      { id: 'tree-traversals',      title: 'Tree Traversals' },
      { id: 'avl-trees',            title: 'AVL Trees' },
      { id: 'trie',                 title: 'Trie' },
      { id: 'segment-tree',         title: 'Segment Tree' },
      { id: 'lowest-common-ancestor', title: 'Lowest Common Ancestor' },
      { id: 'serialize-tree',       title: 'Serialize & Deserialize Tree' },
    ],
  },
  {
    id: 7,
    title: 'Heaps',
    lessons: [
      { id: 'heap-intro',         title: 'Heap Introduction' },
      { id: 'min-heap',           title: 'Min Heap' },
      { id: 'max-heap',           title: 'Max Heap' },
      { id: 'heap-sort',          title: 'Heap Sort' },
      { id: 'priority-queue',     title: 'Priority Queue' },
      { id: 'k-largest-elements', title: 'K Largest Elements' },
    ],
  },
  {
    id: 8,
    title: 'Graphs',
    lessons: [
      { id: 'graph-intro',          title: 'Graph Introduction' },
      { id: 'bfs',                  title: 'Breadth-First Search' },
      { id: 'dfs',                  title: 'Depth-First Search' },
      { id: 'topological-sort',     title: 'Topological Sort' },
      { id: 'dijkstra',             title: "Dijkstra's Algorithm" },
      { id: 'bellman-ford',         title: 'Bellman-Ford' },
      { id: 'floyd-warshall',       title: 'Floyd-Warshall' },
      { id: 'union-find',           title: 'Union Find' },
      { id: 'kruskal',              title: "Kruskal's MST" },
      { id: 'prim',                 title: "Prim's MST" },
      { id: 'strongly-connected',   title: 'Strongly Connected Components' },
      { id: 'cycle-detection',      title: 'Cycle Detection' },
      { id: 'bipartite',            title: 'Bipartite Check' },
    ],
  },
  {
    id: 9,
    title: 'Sorting & Searching',
    lessons: [
      { id: 'bubble-sort',     title: 'Bubble Sort' },
      { id: 'selection-sort',  title: 'Selection Sort' },
      { id: 'insertion-sort',  title: 'Insertion Sort' },
      { id: 'merge-sort',      title: 'Merge Sort' },
      { id: 'quick-sort',      title: 'Quick Sort' },
      { id: 'counting-sort',   title: 'Counting Sort' },
      { id: 'binary-search',   title: 'Binary Search' },
      { id: 'ternary-search',  title: 'Ternary Search' },
    ],
  },
  {
    id: 10,
    title: 'Greedy Algorithms',
    lessons: [
      { id: 'greedy-intro',       title: 'Greedy Introduction' },
      { id: 'activity-selection', title: 'Activity Selection' },
      { id: 'huffman-coding',     title: 'Huffman Coding' },
    ],
  },
  {
    id: 11,
    title: 'Backtracking',
    lessons: [
      { id: 'backtracking-intro', title: 'Backtracking Introduction' },
      { id: 'n-queens',           title: 'N-Queens' },
      { id: 'sudoku-solver',      title: 'Sudoku Solver' },
      { id: 'permutations',       title: 'Permutations & Combinations' },
    ],
  },
  {
    id: 12,
    title: 'Dynamic Programming',
    lessons: [
      { id: 'dp-intro',          title: 'DP Introduction' },
      { id: 'fibonacci-dp',      title: 'Fibonacci with DP' },
      { id: 'knapsack',          title: '0/1 Knapsack' },
      { id: 'longest-common-subsequence', title: 'Longest Common Subsequence' },
      { id: 'longest-increasing-subsequence', title: 'Longest Increasing Subsequence' },
      { id: 'coin-change',       title: 'Coin Change' },
      { id: 'edit-distance',     title: 'Edit Distance' },
      { id: 'matrix-chain',      title: 'Matrix Chain Multiplication' },
    ],
  },
  {
    id: 13,
    title: 'Bit Manipulation',
    lessons: [
      { id: 'bit-basics',    title: 'Bit Basics' },
      { id: 'bit-tricks',    title: 'Bit Tricks' },
      { id: 'xor-problems',  title: 'XOR Problems' },
    ],
  },
  {
    id: 14,
    title: 'Hard Problems',
    lessons: [
      { id: 'np-completeness', title: 'NP-Completeness' },
    ],
  },
];

export const TOTAL_LESSONS = CHAPTERS.reduce((sum, ch) => sum + ch.lessons.length, 0);

export function getChapter(id: number): ChapterDef | undefined {
  return CHAPTERS.find(c => c.id === id);
}

export function getLessonMeta(lessonId: string): {
  chapter: ChapterDef;
  lessonIdx: number;
  totalInChapter: number;
} | undefined {
  for (const ch of CHAPTERS) {
    const idx = ch.lessons.findIndex(l => l.id === lessonId);
    if (idx !== -1) {
      return { chapter: ch, lessonIdx: idx + 1, totalInChapter: ch.lessons.length };
    }
  }
  return undefined;
}

export function getNextLesson(lessonId: string): { id: string; title: string } | null {
  for (let ci = 0; ci < CHAPTERS.length; ci++) {
    const ch = CHAPTERS[ci];
    const idx = ch.lessons.findIndex(l => l.id === lessonId);
    if (idx !== -1) {
      if (idx + 1 < ch.lessons.length) return ch.lessons[idx + 1];
      if (ci + 1 < CHAPTERS.length) return CHAPTERS[ci + 1].lessons[0];
    }
  }
  return null;
}

export function getPrevLesson(lessonId: string): { id: string; title: string } | null {
  for (let ci = 0; ci < CHAPTERS.length; ci++) {
    const ch = CHAPTERS[ci];
    const idx = ch.lessons.findIndex(l => l.id === lessonId);
    if (idx !== -1) {
      if (idx - 1 >= 0) return ch.lessons[idx - 1];
      if (ci - 1 >= 0) {
        const prev = CHAPTERS[ci - 1].lessons;
        return prev[prev.length - 1];
      }
    }
  }
  return null;
}

/** All lesson IDs in order */
export const ALL_LESSON_IDS: string[] = CHAPTERS.flatMap(ch => ch.lessons.map(l => l.id));
