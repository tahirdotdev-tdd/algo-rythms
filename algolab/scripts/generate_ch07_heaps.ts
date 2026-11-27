import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. HEAP INTRODUCTION ─────────────────────────────────────────────────────
const heapIntro: LessonDef = {
  id: 'heap-intro',
  chapterId: 7,
  lessonIdx: 1,
  totalInChapter: 6,
  title: 'Heap Introduction',
  insightLabel: 'Heap & Array Duality',
  pseudocode: [
    '// Heap array indices mapping:',
    'function parent(i):  return floor((i - 1) / 2)',
    'function left(i):    return 2 * i + 1',
    'function right(i):   return 2 * i + 2',
    '',
    '// Complete Binary Tree Property:',
    '// All levels are fully filled except possibly the last,',
    '// which is filled strictly from left to right.',
  ],
  steps: [
    {
      id: 'hi-goal',
      title: 'Goal & Sample Input: Binary Heap Concept',
      tag: 'SETUP',
      body: [
        'A Binary Heap is a complete binary tree stored compactly inside a standard contiguous array without using pointers.',
        'Consider the sample array [50, 30, 40, 10, 20]. The root element is stored at index 0 (val: 50).',
      ],
      pseudoLines: [1, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '50', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Root Index 0', value: '50' },
        { label: 'Tree Level', value: 'Level 0' },
        { label: 'Storage Mode', value: 'Array backing', highlight: true },
      ],
    },
    {
      id: 'hi-children-left-right',
      title: 'Level 1: Left (30) & Right (40) Children',
      tag: 'PUSH',
      body: [
        'For parent index 0: left child is at index 2*0 + 1 = 1 (val: 30), and right child is at 2*0 + 2 = 2 (val: 40).',
        'Both children are populated on Level 1, fulfilling the complete tree layout.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '50', left: 1, right: 2 },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
          ],
          highlighted: [1, 2],
        },
      },
      insightValues: [
        { label: 'Left Child (idx 1)', value: '30' },
        { label: 'Right Child (idx 2)', value: '40' },
        { label: 'Parent Index', value: '0' },
      ],
    },
    {
      id: 'hi-children-level-2',
      title: 'Level 2: Adding Leaves 10 and 20',
      tag: 'PUSH',
      body: [
        'The next elements in array order are index 3 (10) and index 4 (20). Their parent is floor((3-1)/2) = 1 (val: 30).',
        'Elements are inserted left-to-right without leaving gaps on the bottom level.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '50', left: 1, right: 2 },
            { val: '30', left: 3, right: 4 },
            { val: '40', left: null, right: null },
            { val: '10', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [3, 4],
        },
      },
      insightValues: [
        { label: 'Left Leaf (idx 3)', value: '10' },
        { label: 'Right Leaf (idx 4)', value: '20' },
        { label: 'Parent of Leaves', value: 'Node 30 (idx 1)' },
      ],
    },
    {
      id: 'hi-calc-parent',
      title: 'Formula Verification: Child to Parent',
      tag: 'COMPARE',
      body: [
        'We can instantly jump from any child to its parent in O(1) time without back-pointers.',
        'For index 4 (val 20): parent = floor((4 - 1) / 2) = floor(1.5) = 1 (val 30). For index 3 (val 10): floor((3 - 1) / 2) = 1.',
      ],
      pseudoLines: [2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '50', left: 1, right: 2 },
            { val: '30', left: 3, right: 4 },
            { val: '40', left: null, right: null },
            { val: '10', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [1, 4],
        },
      },
      insightValues: [
        { label: 'Child Index', value: '4' },
        { label: 'Computed Parent', value: 'Index 1' },
        { label: 'Arithmetic Cost', value: 'O(1) time', highlight: true },
      ],
    },
    {
      id: 'hi-calc-right-child',
      title: 'Inspecting Subtree for Node 40 (Index 2)',
      tag: 'MOVE',
      body: [
        'For index 2 (val 40): left child would be 2*2 + 1 = 5, right child 2*2 + 2 = 6.',
        'Since total array size is 5 (indices 0..4), indices 5 and 6 exceed size, so Node 40 is a leaf node.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '50', left: 1, right: 2 },
            { val: '30', left: 3, right: 4 },
            { val: '40', left: null, right: null },
            { val: '10', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Node 40 Index', value: '2' },
        { label: '2*i + 1', value: '5 (Out of bounds)' },
        { label: 'Status', value: 'Leaf Node' },
      ],
    },
    {
      id: 'hi-completeness',
      title: 'Complete Tree Height & Bound',
      tag: 'VISIT',
      body: [
        'Because a heap is strictly complete, its height is guaranteed to be floor(log2(n)).',
        'With n = 5, height = floor(log2(5)) = 2. This strict balance ensures all operations execute within O(log n) worst-case time.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '50', left: 1, right: 2 },
            { val: '30', left: 3, right: 4 },
            { val: '40', left: null, right: null },
            { val: '10', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Total Nodes n', value: '5' },
        { label: 'Height floor(log2 n)', value: '2' },
        { label: 'Height Guarantee', value: 'O(log n)', highlight: true },
      ],
    },
    {
      id: 'hi-summary',
      title: 'Summary, Complexity & Best Practices',
      tag: 'DONE',
      body: [
        'The binary heap provides cache-friendly contiguous array storage with zero pointer overhead (0 extra bytes for links).',
        'Common Pitfall: Leaving gaps in the array or attempting to implement an incomplete tree with formula indexing, which breaks parent/child relationships.',
      ],
      pseudoLines: [1, 2, 3, 4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '50', left: 1, right: 2 },
            { val: '30', left: 3, right: 4 },
            { val: '40', left: null, right: null },
            { val: '10', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Indexing Time', value: 'O(1)' },
        { label: 'Space Overhead', value: '0 bytes (in-place)' },
        { label: 'Max Height', value: 'O(log n)', highlight: true },
      ],
    },
  ],
};

// ── 2. MIN HEAP ──────────────────────────────────────────────────────────────
const minHeap: LessonDef = {
  id: 'min-heap',
  chapterId: 7,
  lessonIdx: 2,
  totalInChapter: 6,
  title: 'Min Heap',
  insightLabel: 'Min-Heap Sift Operations',
  pseudocode: [
    'function insert(val):',
    '    heap.append(val)',
    '    siftUp(heap.length - 1)',
    '',
    'function siftUp(i):',
    '    while i > 0 and heap[parent(i)] > heap[i]:',
    '        swap(heap[parent(i)], heap[i])',
    '        i = parent(i)',
  ],
  steps: [
    {
      id: 'min-goal',
      title: 'Goal & Sample Input: Insert 5 into Min-Heap',
      tag: 'SETUP',
      body: [
        'In a Min-Heap, every parent node is less than or equal to its children: heap[parent(i)] <= heap[i]. The smallest element is always at the root.',
        'Initial valid min-heap: [10, 20, 15, 30, 40]. We insert value 5 into the heap.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '15', left: null, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Current Min (Root)', value: '10' },
        { label: 'Value to Insert', value: '5', highlight: true },
        { label: 'Initial Size', value: '5' },
      ],
    },
    {
      id: 'min-append',
      title: 'Step 1: Append 5 to Next Open Position',
      tag: 'PUSH',
      body: [
        'Append 5 at the end of the array (index 5), which corresponds to the left child of node 15 (index 2).',
        'The tree structure remains complete, but the min-heap invariant is currently violated (15 > 5).',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '15', left: 5, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '5', left: null, right: null },
          ],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'Inserted At Index', value: '5' },
        { label: 'Parent Index (floor 4/2)', value: '2 (Val: 15)' },
        { label: 'Violation', value: '15 > 5 (Needs Sift-Up)', highlight: true },
      ],
    },
    {
      id: 'min-compare-parent',
      title: 'Compare 5 with Parent 15',
      tag: 'COMPARE',
      body: [
        'Check siftUp condition: i = 5 > 0 and heap[parent(5)] = 15 > 5.',
        'Since 15 > 5, the child is smaller than its parent, so a swap is required.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '15', left: 5, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '5', left: null, right: null },
          ],
          highlighted: [2, 5],
        },
      },
      insightValues: [
        { label: 'Parent Value', value: '15' },
        { label: 'Child Value', value: '5' },
        { label: 'Condition 15 > 5', value: 'True (Swap)' },
      ],
    },
    {
      id: 'min-swap-15-5',
      title: 'Swap 5 with Parent 15',
      tag: 'SWAP',
      body: [
        'Swap elements at index 5 and index 2. Value 5 moves to index 2, while 15 becomes its child at index 5.',
        'Update current index: i = parent(5) = 2.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '5', left: 5, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '15', left: null, right: null },
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'New Index of 5', value: '2' },
        { label: 'Sift-Up Level', value: 'Level 1' },
        { label: 'Subtree Valid?', value: '5 <= 15 (Valid)' },
      ],
    },
    {
      id: 'min-compare-root',
      title: 'Compare 5 with Root 10',
      tag: 'COMPARE',
      body: [
        'Now at index 2, check its parent at index floor((2-1)/2) = 0 (val: 10).',
        'Compare parent 10 with child 5: 10 > 5 is True! Another swap is needed.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '5', left: 5, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '15', left: null, right: null },
          ],
          highlighted: [0, 2],
        },
      },
      insightValues: [
        { label: 'Root Value', value: '10' },
        { label: 'Child Value', value: '5' },
        { label: 'Condition 10 > 5', value: 'True (Swap)' },
      ],
    },
    {
      id: 'min-swap-root',
      title: 'Swap 5 with Root 10: 5 Becomes New Root',
      tag: 'SWAP',
      body: [
        'Swap index 2 and index 0. Value 5 moves to index 0, and 10 moves to index 2.',
        'Now i = 0. The loop terminates because i == 0 (root has no parent).',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '5', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '10', left: 5, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '15', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'New Min Root', value: '5', highlight: true },
        { label: 'Index', value: '0' },
        { label: 'Loop Status', value: 'Terminated (i == 0)' },
      ],
    },
    {
      id: 'min-verify-all',
      title: 'Verify Min-Heap Property Across All Subtrees',
      tag: 'VISIT',
      body: [
        'Verify root: 5 <= 20 and 5 <= 10. Valid.',
        'Verify left subtree: 20 <= 30 and 20 <= 40. Valid.',
        'Verify right subtree: 10 <= 15. Valid. The min-heap property is completely satisfied across all nodes.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '5', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '10', left: 5, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '15', left: null, right: null },
          ],
          highlighted: [0, 1, 2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'All Invariants', value: 'Satisfied', highlight: true },
        { label: 'Total Swaps Made', value: '2' },
        { label: 'Final Heap Array', value: '[5, 20, 10, 30, 40, 15]' },
      ],
    },
    {
      id: 'min-summary',
      title: 'Complexity & Key Properties',
      tag: 'DONE',
      body: [
        'Insertion into a min-heap takes O(log n) time in the worst case (traversing tree height), and O(1) space.',
        'Common Pitfall: Sifting up in an array without checking boundary condition `i > 0`, causing index underflow or infinite loops.',
      ],
      pseudoLines: [1, 5],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '5', left: 1, right: 2 },
            { val: '20', left: 3, right: 4 },
            { val: '10', left: 5, right: null },
            { val: '30', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '15', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Insert Time', value: 'O(log n)' },
        { label: 'Peek Min Time', value: 'O(1)', highlight: true },
        { label: 'Space Complexity', value: 'O(1) auxiliary' },
      ],
    },
  ],
};

// ── 3. MAX HEAP ──────────────────────────────────────────────────────────────
const maxHeap: LessonDef = {
  id: 'max-heap',
  chapterId: 7,
  lessonIdx: 3,
  totalInChapter: 6,
  title: 'Max Heap',
  insightLabel: 'Extract-Max & Sift-Down',
  pseudocode: [
    'function extractMax():',
    '    maxVal = heap[0]',
    '    heap[0] = heap.pop()',
    '    siftDown(0)',
    '    return maxVal',
    '',
    'function siftDown(i):',
    '    largest = i',
    '    if left < n and heap[left] > heap[largest]: largest = left',
    '    if right < n and heap[right] > heap[largest]: largest = right',
    '    if largest != i: swap(heap[i], heap[largest]); siftDown(largest)',
  ],
  steps: [
    {
      id: 'max-goal',
      title: 'Goal & Sample Input: Extract Max (90)',
      tag: 'SETUP',
      body: [
        'In a Max-Heap, every parent node is greater than or equal to its children: heap[parent(i)] >= heap[i]. The maximum element is always at index 0.',
        'Sample Max-Heap: [90, 70, 80, 40, 50, 60]. We perform extractMax() to remove 90 and restore the heap.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '90', left: 1, right: 2 },
            { val: '70', left: 3, right: 4 },
            { val: '80', left: 5, right: null },
            { val: '40', left: null, right: null },
            { val: '50', left: null, right: null },
            { val: '60', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Root (Max)', value: '90', highlight: true },
        { label: 'Heap Size', value: '6' },
        { label: 'Operation', value: 'extractMax()' },
      ],
    },
    {
      id: 'max-replace-root',
      title: 'Step 1: Replace Root with Last Element (60)',
      tag: 'POP',
      body: [
        'Save maxVal = 90. Pop the last element in the array (60 at index 5) and move it to the root (index 0).',
        'Size decreases to 5. Root is now 60, violating the max-heap property because both children (70, 80) are larger.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '60', left: 1, right: 2 },
            { val: '70', left: 3, right: 4 },
            { val: '80', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '50', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Popped Value', value: '60' },
        { label: 'New Root', value: '60' },
        { label: 'Heap Invariant', value: 'Violated (80 > 60)', highlight: true },
      ],
    },
    {
      id: 'max-find-largest-child',
      title: 'Compare Root (60) with Children (70 & 80)',
      tag: 'COMPARE',
      body: [
        'Identify children of index 0: left = 1 (val: 70), right = 2 (val: 80).',
        'Find the largest among {60, 70, 80}. Node 80 is the largest (largest = 2).',
      ],
      pseudoLines: [8, 9, 10],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '60', left: 1, right: 2 },
            { val: '70', left: 3, right: 4 },
            { val: '80', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '50', left: null, right: null },
          ],
          highlighted: [0, 2],
        },
      },
      insightValues: [
        { label: 'Left Child (idx 1)', value: '70' },
        { label: 'Right Child (idx 2)', value: '80' },
        { label: 'Largest Selected', value: 'Right Child (80)', highlight: true },
      ],
    },
    {
      id: 'max-swap-first',
      title: 'Swap 60 with Largest Child (80)',
      tag: 'SWAP',
      body: [
        'Swap heap[0] and heap[2]. Value 80 moves to root, and 60 moves to index 2.',
        'Now continue sifting down at index 2.',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '80', left: 1, right: 2 },
            { val: '70', left: 3, right: 4 },
            { val: '60', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '50', left: null, right: null },
          ],
          highlighted: [0, 2],
        },
      },
      insightValues: [
        { label: 'New Root', value: '80' },
        { label: 'Element at Idx 2', value: '60' },
        { label: 'Next Sift Index', value: '2' },
      ],
    },
    {
      id: 'max-check-leaves',
      title: 'Inspect Children of Index 2',
      tag: 'COMPARE',
      body: [
        'At index 2: left = 2*2 + 1 = 5, right = 2*2 + 2 = 6. Both indices >= n (size 5).',
        'Node 60 has no children; it is now a leaf node. No further swaps are needed.',
      ],
      pseudoLines: [9, 10, 11],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '80', left: 1, right: 2 },
            { val: '70', left: 3, right: 4 },
            { val: '60', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '50', left: null, right: null },
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Current Idx', value: '2' },
        { label: 'Left/Right Index', value: '>= 5 (Out of range)' },
        { label: 'Sift Condition', value: 'largest == i (Stop)', highlight: true },
      ],
    },
    {
      id: 'max-verify',
      title: 'Final Invariant Verification',
      tag: 'VISIT',
      body: [
        'Check root: 80 >= 70 and 80 >= 60. Valid.',
        'Check left child: 70 >= 40 and 70 >= 50. Valid.',
        'The max-heap property is fully restored with the extracted max 90 safely returned.',
      ],
      pseudoLines: [5],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '80', left: 1, right: 2 },
            { val: '70', left: 3, right: 4 },
            { val: '60', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '50', left: null, right: null },
          ],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Extracted Value', value: '90' },
        { label: 'New Max Root', value: '80' },
        { label: 'Remaining Size', value: '5' },
      ],
    },
    {
      id: 'max-summary',
      title: 'Complexity & Comparison Rules',
      tag: 'DONE',
      body: [
        'Extract-Max executes in O(log n) time because the element moves down at most the height of the tree.',
        'Common Pitfall: Swapping with the smaller child instead of the largest child, which immediately invalidates the other child subtree.',
      ],
      pseudoLines: [1, 4, 11],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '80', left: 1, right: 2 },
            { val: '70', left: 3, right: 4 },
            { val: '60', left: null, right: null },
            { val: '40', left: null, right: null },
            { val: '50', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Extract-Max Time', value: 'O(log n)' },
        { label: 'Space Complexity', value: 'O(1) in-place' },
        { label: 'Selection Rule', value: 'Must pick max(left, right)', highlight: true },
      ],
    },
  ],
};

// ── 4. HEAP SORT ─────────────────────────────────────────────────────────────
const heapSort: LessonDef = {
  id: 'heap-sort',
  chapterId: 7,
  lessonIdx: 4,
  totalInChapter: 6,
  title: 'Heap Sort',
  insightLabel: 'In-Place Heap Sort Progress',
  pseudocode: [
    'function heapSort(arr):',
    '    // Phase 1: Build Max-Heap',
    '    for i from floor(n/2) - 1 down to 0: siftDown(arr, n, i)',
    '    // Phase 2: Repeatedly extract max',
    '    for end from n - 1 down to 1:',
    '        swap(arr[0], arr[end])',
    '        siftDown(arr, end, 0)',
  ],
  steps: [
    {
      id: 'hs-goal',
      title: 'Goal & Sample Input: Sort [4, 10, 3, 5, 1]',
      tag: 'SETUP',
      body: [
        'Heap Sort is an in-place comparison-based sorting algorithm with guaranteed O(n log n) time in all cases (worst, average, and best).',
        'Input unsorted array: [4, 10, 3, 5, 1] (size n = 5). Phase 1 transforms this array into a Max-Heap.',
      ],
      pseudoLines: [1, 3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '4', left: 1, right: 2 },
            { val: '10', left: 3, right: 4 },
            { val: '3', left: null, right: null },
            { val: '5', left: null, right: null },
            { val: '1', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Array', value: '[4, 10, 3, 5, 1]' },
        { label: 'Phase', value: 'Build Max-Heap' },
        { label: 'Target', value: 'Sorted Ascending' },
      ],
    },
    {
      id: 'hs-build-heap',
      title: 'Phase 1: Build Max-Heap in O(n) Time',
      tag: 'SWAP',
      body: [
        'Sift down from the last internal node floor(5/2)-1 = 1 down to 0.',
        'At index 1: children are 5 and 1; 10 >= 5 and 10 >= 1, already valid.',
        'At index 0: 4 is compared with children 10 and 3. Max is 10. Swap 4 and 10.',
        'Max-Heap is built: [10, 5, 3, 4, 1].',
      ],
      pseudoLines: [3],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '5', left: 3, right: 4 },
            { val: '3', left: null, right: null },
            { val: '4', left: null, right: null },
            { val: '1', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Max Element at Root', value: '10', highlight: true },
        { label: 'Heap Array', value: '[10, 5, 3, 4, 1]' },
        { label: 'Build Heap Cost', value: 'O(n) time' },
      ],
    },
    {
      id: 'hs-swap-10',
      title: 'Iteration 1: Swap Max (10) to Last Index',
      tag: 'SWAP',
      body: [
        'Swap root 10 with last element 1 at index 4. Element 10 is now permanently in its sorted position.',
        'Active heap size shrinks to 4. Array: [1, 5, 3, 4 | 10]. Sift down 1 from root.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '1', left: 1, right: 2 },
            { val: '5', left: 3, right: null },
            { val: '3', left: null, right: null },
            { val: '4', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Sorted Element', value: '10 (at idx 4)', highlight: true },
        { label: 'Active Heap Size', value: '4' },
        { label: 'Sift Needed', value: '1 at root' },
      ],
    },
    {
      id: 'hs-sift-down-1',
      title: 'Sift Down 1: Restore Heap with 5 at Root',
      tag: 'SWAP',
      body: [
        'Root 1 compared with children 5 and 3. Largest is 5. Swap 1 and 5.',
        'Next, 1 compared with child 4 at index 3. Swap 1 and 4.',
        'Active heap restored: [5, 4, 3, 1].',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '5', left: 1, right: 2 },
            { val: '4', left: 3, right: null },
            { val: '3', left: null, right: null },
            { val: '1', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'New Root', value: '5', highlight: true },
        { label: 'Active Heap', value: '[5, 4, 3, 1]' },
        { label: 'Sorted Partition', value: '[10]' },
      ],
    },
    {
      id: 'hs-swap-5',
      title: 'Iteration 2: Swap Max (5) to Index 3 & Sift',
      tag: 'SWAP',
      body: [
        'Swap root 5 with end element 1 at index 3. Value 5 is locked in place.',
        'Active heap size shrinks to 3. Sift down 1: swap with 4.',
        'Active heap: [4, 1, 3]. Sorted partition: [5, 10].',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '4', left: 1, right: 2 },
            { val: '1', left: null, right: null },
            { val: '3', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Sorted Partition', value: '[5, 10]', highlight: true },
        { label: 'Active Heap Size', value: '3' },
        { label: 'Root', value: '4' },
      ],
    },
    {
      id: 'hs-swap-4-3',
      title: 'Iterations 3 & 4: Place 4, 3 and Finalize',
      tag: 'SWAP',
      body: [
        'Swap root 4 with 3 at index 2. Sorted partition: [4, 5, 10]. Active heap: [3, 1].',
        'Swap root 3 with 1 at index 1. Sorted partition: [3, 4, 5, 10].',
        'Only 1 element remains at index 0 (val: 1), which is trivially in place.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '1', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Entire Array Sorted', value: '[1, 3, 4, 5, 10]', highlight: true },
        { label: 'Remaining Heap', value: '1 node' },
        { label: 'Final Swaps', value: 'Completed' },
      ],
    },
    {
      id: 'hs-summary',
      title: 'Complexity, Stability & Pitfalls',
      tag: 'DONE',
      body: [
        'Heap Sort achieves O(n log n) time complexity in all cases and operates strictly in O(1) auxiliary space.',
        'Common Pitfall: Heap Sort is NOT stable (equal elements can have their relative order swapped during sift operations).',
      ],
      pseudoLines: [1, 3, 5],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '1', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Worst-Case Time', value: 'O(n log n)' },
        { label: 'Best-Case Time', value: 'O(n log n)' },
        { label: 'Auxiliary Space', value: 'O(1) in-place', highlight: true },
        { label: 'Stability', value: 'Unstable' },
      ],
    },
  ],
};

// ── 5. PRIORITY QUEUE ────────────────────────────────────────────────────────
const priorityQueue: LessonDef = {
  id: 'priority-queue',
  chapterId: 7,
  lessonIdx: 5,
  totalInChapter: 6,
  title: 'Priority Queue',
  insightLabel: 'Task Priority Scheduling',
  pseudocode: [
    'class PriorityQueue:',
    '    function push(item, priority):',
    '        heap.append({item, priority})',
    '        siftUp(heap.length - 1)',
    '',
    '    function pop():',
    '        best = heap[0]',
    '        heap[0] = heap.pop()',
    '        siftDown(0)',
    '        return best',
  ],
  steps: [
    {
      id: 'pq-goal',
      title: 'Goal & Sample Input: Priority Task Dispatcher',
      tag: 'SETUP',
      body: [
        'A Priority Queue serves elements based on priority level rather than insertion order (FIFO).',
        'We model an operating system task scheduler where higher priority values get dispatched first.',
        'Tasks: [Task A (pri 30), Task B (pri 10), Task C (pri 50)].',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: 'C:50', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Scheduler', value: 'Max-Priority Queue' },
        { label: 'Tasks in Queue', value: '1' },
        { label: 'Next Dispatch', value: 'Task C (Pri 50)', highlight: true },
      ],
    },
    {
      id: 'pq-insert-b-a',
      title: 'Enqueue Task A (30) and Task B (10)',
      tag: 'PUSH',
      body: [
        'Insert Task A (priority 30) as left child of Task C (50). Since 50 >= 30, no swap.',
        'Insert Task B (priority 10) as right child of Task C (50). Since 50 >= 10, no swap.',
        'Max priority task remains securely at the root.',
      ],
      pseudoLines: [2, 3, 4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'C:50', left: 1, right: 2 },
            { val: 'A:30', left: null, right: null },
            { val: 'B:10', left: null, right: null },
          ],
          highlighted: [1, 2],
        },
      },
      insightValues: [
        { label: 'Top Priority', value: 'Task C (50)' },
        { label: 'Subordinate 1', value: 'Task A (30)' },
        { label: 'Subordinate 2', value: 'Task B (10)' },
      ],
    },
    {
      id: 'pq-insert-urgent',
      title: 'Enqueue Urgent Task D with Priority 90',
      tag: 'PUSH',
      body: [
        'An urgent system interrupt arrives: Task D with priority 90! Appended at index 3 (left child of Task A).',
        'Invariant violated: Task A (30) < Task D (90). Sift-up triggered.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'C:50', left: 1, right: 2 },
            { val: 'A:30', left: 3, right: null },
            { val: 'B:10', left: null, right: null },
            { val: 'D:90', left: null, right: null },
          ],
          highlighted: [3],
        },
      },
      insightValues: [
        { label: 'New Arrival', value: 'Task D:90', highlight: true },
        { label: 'Parent Priority', value: 'Task A:30' },
        { label: 'Action', value: 'Sift-up 90' },
      ],
    },
    {
      id: 'pq-sift-urgent',
      title: 'Sift-Up: Task D (90) Climbs to Root',
      tag: 'SWAP',
      body: [
        'Swap Task D (90) with Task A (30). Task D moves to index 1.',
        'Compare Task D (90) with root Task C (50): 90 > 50, so swap again!',
        'Task D (90) is now root, guaranteeing immediate next dispatch.',
      ],
      pseudoLines: [4],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'D:90', left: 1, right: 2 },
            { val: 'C:50', left: 3, right: null },
            { val: 'B:10', left: null, right: null },
            { val: 'A:30', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'New Root Task', value: 'Task D (Pri 90)', highlight: true },
        { label: 'Sift Steps', value: '2 swaps' },
        { label: 'Total Tasks', value: '4' },
      ],
    },
    {
      id: 'pq-dispatch-top',
      title: 'Dispatch: Pop Highest Priority Task D',
      tag: 'POP',
      body: [
        'Call pop(): Task D (priority 90) is dequeued and sent to CPU execution.',
        'Last task A:30 replaces root, then sifts down: compared with children C:50 and B:10. Max child is C:50. Swap A and C.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'C:50', left: 1, right: 2 },
            { val: 'A:30', left: null, right: null },
            { val: 'B:10', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Dispatched Task', value: 'Task D (90)', highlight: true },
        { label: 'Restored Root', value: 'Task C (50)' },
        { label: 'Queue Size', value: '3' },
      ],
    },
    {
      id: 'pq-peek',
      title: 'Peek Highest Priority in O(1)',
      tag: 'VISIT',
      body: [
        'Inspection of the next task requires only reading index 0: Task C (priority 50).',
        'Unlike an unsorted list (O(n) search) or sorted array (O(n) insertion), heap priority queues balance both push and pop at O(log n).',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'C:50', left: 1, right: 2 },
            { val: 'A:30', left: null, right: null },
            { val: 'B:10', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Next In Line', value: 'Task C (Pri 50)' },
        { label: 'Peek Cost', value: 'O(1) time', highlight: true },
        { label: 'Push/Pop Cost', value: 'O(log n)' },
      ],
    },
    {
      id: 'pq-summary',
      title: 'Complexity & Real-World Applications',
      tag: 'DONE',
      body: [
        'Priority queues power Dijkstra shortest path, Prim MST, Huffman coding, and OS process scheduling.',
        'Common Pitfall: Forgetting that standard binary heaps do not support arbitrary priority updates in O(log n) without an auxiliary hash map index tracking.',
      ],
      pseudoLines: [1, 2, 6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'C:50', left: 1, right: 2 },
            { val: 'A:30', left: null, right: null },
            { val: 'B:10', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Push Time', value: 'O(log n)' },
        { label: 'Pop Time', value: 'O(log n)' },
        { label: 'Peek Time', value: 'O(1)', highlight: true },
      ],
    },
  ],
};

// ── 6. K LARGEST ELEMENTS ────────────────────────────────────────────────────
const kLargestElements: LessonDef = {
  id: 'k-largest-elements',
  chapterId: 7,
  lessonIdx: 6,
  totalInChapter: 6,
  title: 'K Largest Elements',
  insightLabel: 'Min-Heap Size-K Tracker',
  pseudocode: [
    'function findKLargest(nums, k):',
    '    minHeap = []',
    '    for num in nums:',
    '        if minHeap.size < k:',
    '            minHeap.push(num)',
    '        elif num > minHeap.peek():',
    '            minHeap.pop()',
    '            minHeap.push(num)',
    '    return minHeap',
  ],
  steps: [
    {
      id: 'kl-goal',
      title: 'Goal & Sample Input: Find Top k=3 in Stream',
      tag: 'SETUP',
      body: [
        'Find the k=3 largest numbers in the array [7, 10, 4, 3, 20, 15] using a Min-Heap of size k.',
        'Why Min-Heap? The root of a min-heap stores the smallest of the top k elements. Any incoming number smaller than the root can be discarded immediately!',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [{ val: '7', left: null, right: null }],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Target k', value: '3' },
        { label: 'Stream', value: '[7, 10, 4, 3, 20, 15]' },
        { label: 'Strategy', value: 'Min-Heap of size 3', highlight: true },
      ],
    },
    {
      id: 'kl-fill-k',
      title: 'Fill Heap to Size k=3: [4, 10, 7]',
      tag: 'PUSH',
      body: [
        'Push first 3 numbers: 7, 10, 4. Min-Heap arranges them with 4 at root.',
        'Heap structure: root = 4, left = 10, right = 7. Heap size has reached k=3.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '4', left: 1, right: 2 },
            { val: '10', left: null, right: null },
            { val: '7', left: null, right: null },
          ],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Heap Root (Min of Top 3)', value: '4', highlight: true },
        { label: 'Current Top 3', value: '{4, 7, 10}' },
        { label: 'Heap Capacity', value: '3 / 3 (Full)' },
      ],
    },
    {
      id: 'kl-check-3',
      title: 'Next Stream Number: 3 (Discard)',
      tag: 'COMPARE',
      body: [
        'Inspect next number: 3. Compare with heap root: 3 > 4 is False.',
        'Since 3 is smaller than the current 3rd largest element (4), 3 cannot possibly be in the top 3. Discard 3 in O(1) time!',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '4', left: 1, right: 2 },
            { val: '10', left: null, right: null },
            { val: '7', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Candidate', value: '3' },
        { label: 'Heap Root', value: '4' },
        { label: 'Decision', value: 'Discard 3 (3 < 4)', highlight: true },
      ],
    },
    {
      id: 'kl-process-20',
      title: 'Next Number: 20 > 4 (Replace Root)',
      tag: 'SWAP',
      body: [
        'Inspect next number: 20. Compare with root: 20 > 4 is True!',
        'Pop root 4 and insert 20. Sift down 20: compare with children 10 and 7. Smaller child is 7. Swap 20 with 7.',
        'Updated Min-Heap: [7, 10, 20]. Root is now 7.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '7', left: 1, right: 2 },
            { val: '10', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [0, 2],
        },
      },
      insightValues: [
        { label: 'Candidate', value: '20' },
        { label: 'Evicted Min', value: '4' },
        { label: 'New Root', value: '7', highlight: true },
      ],
    },
    {
      id: 'kl-process-15',
      title: 'Next Number: 15 > 7 (Replace Root)',
      tag: 'SWAP',
      body: [
        'Inspect final number: 15. Compare with root: 15 > 7 is True!',
        'Pop root 7 and insert 15. Sift down 15: compare with children 10 and 20. Smaller child is 10. Swap 15 with 10.',
        'Final Min-Heap: [10, 15, 20].',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '15', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Candidate', value: '15' },
        { label: 'Evicted Min', value: '7' },
        { label: 'New Root', value: '10', highlight: true },
      ],
    },
    {
      id: 'kl-result',
      title: 'Stream Finished: Extract Top 3 Elements',
      tag: 'VISIT',
      body: [
        'The stream is exhausted. The elements residing in our min-heap are strictly the 3 largest: [10, 15, 20].',
        'The k-th largest element is directly available at the root: 10.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '15', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Top 3 Largest', value: '[10, 15, 20]', highlight: true },
        { label: '3rd Largest', value: '10 (at root)' },
        { label: 'Heap Size', value: '3' },
      ],
    },
    {
      id: 'kl-summary',
      title: 'Complexity & Optimal Scaling',
      tag: 'DONE',
      body: [
        'Using a min-heap of size k runs in O(n log k) time and O(k) memory — vastly superior to sorting the entire array which costs O(n log n) time and O(n) space when n >> k.',
        'Common Pitfall: Using a Max-Heap instead of a Min-Heap. A max-heap requires holding all n elements (O(n log n)), whereas a min-heap keeps memory strictly bounded to k.',
      ],
      pseudoLines: [1, 3, 9],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: '10', left: 1, right: 2 },
            { val: '15', left: null, right: null },
            { val: '20', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n log k)' },
        { label: 'Space Complexity', value: 'O(k) memory', highlight: true },
        { label: 'Advantage', value: 'Processes infinite streams' },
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

writeLesson(heapIntro);
writeLesson(minHeap);
writeLesson(maxHeap);
writeLesson(heapSort);
writeLesson(priorityQueue);
writeLesson(kLargestElements);

console.log('Chapter 7 Heaps successfully generated.');
