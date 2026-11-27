# Algorythms 🚀

> **Production-quality, mobile-first, fully responsive interactive learning platform for Data Structures and Algorithms with animated isometric diagrams.**

Algorythms is an educational masterclass platform built with **React 19, TypeScript, Vite, React Router, Tailwind CSS**, and a custom **zero-dependency isometric SVG projection engine**. It teaches 86 algorithms across 14 chapters through step-by-step interactive walkthroughs.

---

## ✨ Features

- **86 Interactive Lessons Across 14 Chapters**:
  1. **Foundations** (4 lessons: Big-O, Memory & Pointers, Recursion, Divide & Conquer)
  2. **Arrays & Strings** (10 lessons: Dynamic Arrays, Two Pointers, Sliding Window, Prefix Sums, Kadane's, Dutch National Flag, etc.)
  3. **Linked Lists** (6 lessons: Singly, Doubly, Fast & Slow Pointers, Reversal, Merge, LRU Cache)
  4. **Stacks & Queues** (7 lessons: Monotonic Stack, Next Greater Element, Valid Parentheses, Min Stack, Circular Queue, etc.)
  5. **Hashing** (5 lessons: Separate Chaining, Open Addressing, Bloom Filters, Consistent Hashing)
  6. **Trees** (8 lessons: BST, Traversals, AVL Trees, Trie, Segment Tree, LCA, Serialization)
  7. **Heaps** (6 lessons: Min/Max Heaps, Heap Sort, Priority Queues, K-Largest)
  8. **Graphs** (13 lessons: BFS, DFS, Topological Sort, Dijkstra, Bellman-Ford, Floyd-Warshall, Union-Find, Kruskal, Prim, Kosaraju SCC, Cycle Detection, Bipartite)
  9. **Sorting & Searching** (8 lessons: Bubble, Selection, Insertion, Merge, Quick, Counting, Binary Search, Ternary Search)
  10. **Greedy Algorithms** (3 lessons: Activity Selection, Huffman Coding, Coin Change)
  11. **Backtracking** (4 lessons: N-Queens, Sudoku Solver, Permutations)
  12. **Dynamic Programming** (8 lessons: Fibonacci, 0/1 Knapsack, LCS, LIS, Coin Change, Edit Distance, Matrix Chain)
  13. **Bit Manipulation** (3 lessons: Bit Tricks, XOR Problems)
  14. **Hard Problems** (1 lesson: NP-Completeness)

- **Hand-Crafted Animated Isometric Projection Engine**:
  - Convert 3D grid coordinates `(col, row, level)` to 2D screen coordinates with consistent tile geometry.
  - Cream/off-white isometric blocks with red-orange diagonal hatched side faces (`#ef6f55`).
  - Dark grey slabs, platforms, and faint floor grid.
  - Dark pill labels with thin light borders and dotted leader lines (e.g. `"16 steps"`).
  - Coral callout badges for key runtime values (e.g. `"n = 4"`).

- **Dark-First Theme & Visual Identity**:
  - Near-black `#0d0e10` base background with elevated `#161719` cards and 1px subtle borders.
  - Warm light theme (`#f7f4ee`) adhering to system settings with manual Sun/Moon toggle.
  - Coral-orange accent (`#ef6f55`) on buttons, active stepper nodes, and progress indicators.

- **Desktop & Mobile-First Responsive Layout**:
  - **Desktop**: Two-column layout with SVG diagram canvas + step stepper on the left, and stacked Step Card, Pseudocode Card, and Insight Card on the right.
  - **Mobile**: Vertical stacking with a sticky bottom navigation bar above the safe area.
  - Sliding collapsible drawer sidebar with chapter progress counts.

- **Command Palette & Keyboard Shortcuts**:
  - `←` / `→` : Step navigation
  - `J` / `K` : Next / Previous lesson
  - `⌘K` or `/` : Fuzzy search across all 86 lessons
  - `T` : Toggle dark/light theme
  - Touch swipe gestures on mobile devices

- **PWA & Production Ready**:
  - Offline-capable installable PWA with web manifest and mobile icons.
  - 100% SEO optimized with dynamic canonical links, Open Graph 1200x630 card tags, Twitter cards, sitemap.xml, and robots.txt.
  - `localStorage` progress tracking with resilience against quota limits.

---

## 🛠️ Quick Start

```bash
# Clone and enter directory
cd algolab

# Install dependencies
npm install

# Start local development server
npm run dev

# Run unit tests (23 tests across math, progress, and curriculum)
npm test

# Build production bundle with code-splitting
npm run build
```

---

## 📖 How to Add a New Lesson

Every lesson is defined purely as **typed data**, making it straightforward to add or customize lessons without touching UI components:

1. Create a new TypeScript file in `src/lessons/[your-lesson-slug].ts`:

```typescript
import type { LessonDef } from '../types';

const lesson: LessonDef = {
  id: 'your-lesson-slug',
  chapterId: 1, // Chapter 1-14
  lessonIdx: 5,
  totalInChapter: 5,
  title: 'Your Algorithm Title',
  insightLabel: 'Live Variables',
  pseudocode: [
    'function solve(arr):',
    '    // Step 1: do something',
    '    x = arr[0]',
  ],
  steps: [
    {
      id: 'step-1',
      title: 'Initial State',
      tag: 'INFO',
      body: [
        'Detailed plain-English explanation for beginners.',
        'Second paragraph explaining time and space complexity tradeoffs.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Current Pointer', value: 'index 0', highlight: true },
        { label: 'Time Complexity', value: 'O(1)' },
      ],
    },
  ],
};

export default lesson;
```

2. Register the lesson in `src/data/chapters.ts` under the appropriate chapter `lessons` array:
```typescript
{ id: 'your-lesson-slug', title: 'Your Algorithm Title' }
```

3. Run `npm test` and `npm run build` to verify the new lesson passes all type checks.

---

## 🌐 How to Add a New Language (i18n)

The application uses an extensible i18n architecture with typed JSON dictionaries:

1. Create a new translation file, for example `src/i18n/es.json` (Spanish):
```json
{
  "nav.learn": "Aprender",
  "nav.code": "Implementaciones",
  "nav.cheatsheet": "Hoja de referencia",
  "nav.achievements": "Logros",
  "nav.complexity": "Gráficos de complejidad",
  "search.placeholder": "Buscar temas, algoritmos…",
  "sidebar.title": "Curso",
  "sidebar.lessons": "lecciones",
  "sidebar.progress": "Progreso",
  "lesson.stepOf": "Paso",
  "lesson.back": "Atrás",
  "lesson.next": "Siguiente",
  "lesson.finish": "Terminar lección"
}
```

2. Register the dictionary in `src/context/I18nContext.tsx`:
```typescript
import es from '../i18n/es.json';

const dictionaries = { en, es };
```

3. Add `'es'` to the language dropdown options in `src/components/layout/Header.tsx`.

---

## 🚀 Deploying to Vercel (Zero Config)

The project includes `vercel.json` preconfigured with client-side SPA routing rewrites:

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### Deploy via Vercel CLI:
```bash
npx vercel
```

### Deploy via GitHub:
1. Push this repository to GitHub.
2. In the Vercel dashboard, click **Add New Project** and import the repository.
3. Keep default settings (Framework: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
4. Click **Deploy**. Zero configuration required!

---

## 🧪 Unit Tests

Run the test suite powered by Vitest:
```bash
npm test
```
- Isometric 3D math & projection tests (`src/__tests__/iso.test.ts`)
- Curriculum integrity and chapter navigation tests (`src/__tests__/chapters.test.ts`)
- Progress engine and `localStorage` resilience tests (`src/__tests__/progress.test.ts`)
