import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. BUBBLE SORT ───────────────────────────────────────────────────────────
const bubbleSort: LessonDef = {
  id: 'bubble-sort',
  chapterId: 9,
  lessonIdx: 1,
  totalInChapter: 8,
  title: 'Bubble Sort',
  insightLabel: 'Adjacent Swaps & Bubble Up',
  pseudocode: [
    'function bubbleSort(arr):',
    '    n = arr.length',
    '    for i from 0 to n - 1:',
    '        swapped = false',
    '        for j from 0 to n - i - 2:',
    '            if arr[j] > arr[j + 1]:',
    '                swap(arr[j], arr[j + 1])',
    '                swapped = true',
    '        if not swapped: break // Optimization: early stop',
  ],
  steps: [
    {
      id: 'bs-goal',
      title: 'Goal & Sample Input: Sort [5, 1, 4, 2, 8]',
      tag: 'SETUP',
      body: [
        'Bubble Sort repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The largest unsorted element "bubbles up" to its correct position at the end in each pass.',
        'Initial unsorted array: [5, 1, 4, 2, 8] (length n = 5).',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [5, 1, 4, 2, 8],
          highlighted: [0, 1],
          pointers: [
            { index: 0, label: 'j' },
            { index: 1, label: 'j+1' },
          ],
        },
      },
      insightValues: [
        { label: 'Array', value: '[5, 1, 4, 2, 8]' },
        { label: 'Pass', value: 'i = 0' },
        { label: 'Comparing', value: 'arr[0] (5) > arr[1] (1)', highlight: true },
      ],
    },
    {
      id: 'bs-swap-5-1',
      title: 'Pass 1, Step 1: Swap 5 and 1',
      tag: 'SWAP',
      body: [
        'Because 5 > 1, swap them! Array becomes [1, 5, 4, 2, 8].',
        'Move pointers: j = 1, j+1 = 2. Next compare arr[1] (5) and arr[2] (4).',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 5, 4, 2, 8],
          highlighted: [1, 2],
          pointers: [
            { index: 1, label: 'j' },
            { index: 2, label: 'j+1' },
          ],
        },
      },
      insightValues: [
        { label: 'Swapped', value: '5 <-> 1' },
        { label: 'Array', value: '[1, 5, 4, 2, 8]', highlight: true },
        { label: 'Comparing', value: '5 > 4 (Swap needed)' },
      ],
    },
    {
      id: 'bs-swap-5-4',
      title: 'Pass 1, Step 2: Swap 5 and 4',
      tag: 'SWAP',
      body: [
        'Because 5 > 4, swap them! Array becomes [1, 4, 5, 2, 8].',
        'Move pointers: j = 2, j+1 = 3. Next compare arr[2] (5) and arr[3] (2).',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 4, 5, 2, 8],
          highlighted: [2, 3],
          pointers: [
            { index: 2, label: 'j' },
            { index: 3, label: 'j+1' },
          ],
        },
      },
      insightValues: [
        { label: 'Swapped', value: '5 <-> 4' },
        { label: 'Array', value: '[1, 4, 5, 2, 8]', highlight: true },
        { label: 'Comparing', value: '5 > 2 (Swap needed)' },
      ],
    },
    {
      id: 'bs-swap-5-2',
      title: 'Pass 1, Step 3: Swap 5 and 2',
      tag: 'SWAP',
      body: [
        'Because 5 > 2, swap them! Array becomes [1, 4, 2, 5, 8].',
        'Move pointers: j = 3, j+1 = 4. Compare arr[3] (5) and arr[4] (8).',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 4, 2, 5, 8],
          highlighted: [3, 4],
          pointers: [
            { index: 3, label: 'j' },
            { index: 4, label: 'j+1' },
          ],
        },
      },
      insightValues: [
        { label: 'Swapped', value: '5 <-> 2' },
        { label: 'Comparing', value: '5 > 8 is False (No swap)' },
        { label: 'Array', value: '[1, 4, 2, 5, 8]', highlight: true },
      ],
    },
    {
      id: 'bs-pass-1-done',
      title: 'Pass 1 Complete: 8 Locked at End',
      tag: 'MOVE',
      body: [
        'Pass 1 completes. The maximum element (8) has successfully bubbled to the final index 4.',
        'Index 4 is now permanently sorted! Next pass only needs to inspect indices 0..3.',
      ],
      pseudoLines: [5, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 4, 2, 5, 8],
          highlighted: [4],
          pointers: [{ index: 4, label: 'locked' }],
        },
      },
      insightValues: [
        { label: 'Locked Element', value: '8 (at index 4)', highlight: true },
        { label: 'Remaining Unsorted', value: '[1, 4, 2, 5]' },
      ],
    },
    {
      id: 'bs-pass-2',
      title: 'Pass 2: Bubble 5 to Index 3',
      tag: 'SWAP',
      body: [
        'Pass 2: Compare 1 and 4 (no swap). Compare 4 and 2: 4 > 2 -> swap! Array: [1, 2, 4, 5, 8].',
        'Compare 4 and 5 (no swap). Element 5 reaches its correct position at index 3.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 4, 5, 8],
          highlighted: [3, 4],
          pointers: [{ index: 3, label: 'locked' }],
        },
      },
      insightValues: [
        { label: 'Swaps in Pass 2', value: '1 (4 <-> 2)' },
        { label: 'Locked Elements', value: '[5, 8]', highlight: true },
      ],
    },
    {
      id: 'bs-pass-3-early-stop',
      title: 'Pass 3: Zero Swaps -> Early Termination!',
      tag: 'COMPARE',
      body: [
        'Pass 3: Compare 1 and 2 (no swap). Compare 2 and 4 (no swap).',
        'Flag `swapped` remains `false`. No swaps occurred across the entire pass! The array is guaranteed fully sorted.',
        'Early break triggers, saving unnecessary iterations.',
      ],
      pseudoLines: [4, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 4, 5, 8],
          highlighted: [0, 1, 2, 3, 4],
          pointers: [{ index: 0, label: 'sorted' }],
        },
      },
      insightValues: [
        { label: 'swapped flag', value: 'false' },
        { label: 'Early Stop Triggered', value: 'True (O(n) Best Case)', highlight: true },
        { label: 'Final Sorted Array', value: '[1, 2, 4, 5, 8]' },
      ],
    },
    {
      id: 'bs-summary',
      title: 'Complexity & Stability',
      tag: 'DONE',
      body: [
        'Worst & Average Time: O(n^2). Best Time: O(n) (with early stop flag on already-sorted input). Auxiliary Space: O(1) in-place.',
        'Stability: Bubble Sort is strictly STABLE because it never swaps equal elements (arr[j] > arr[j+1], strict inequality).',
      ],
      pseudoLines: [1, 6, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 4, 5, 8],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Worst-Case Time', value: 'O(n^2)' },
        { label: 'Best-Case Time', value: 'O(n)', highlight: true },
        { label: 'Auxiliary Space', value: 'O(1) in-place' },
        { label: 'Stability', value: 'Stable' },
      ],
    },
  ],
};

// ── 2. SELECTION SORT ────────────────────────────────────────────────────────
const selectionSort: LessonDef = {
  id: 'selection-sort',
  chapterId: 9,
  lessonIdx: 2,
  totalInChapter: 8,
  title: 'Selection Sort',
  insightLabel: 'Minimum Element Selection & Swap',
  pseudocode: [
    'function selectionSort(arr):',
    '    n = arr.length',
    '    for i from 0 to n - 2:',
    '        minIdx = i',
    '        for j from i + 1 to n - 1:',
    '            if arr[j] < arr[minIdx]: minIdx = j',
    '        if minIdx != i: swap(arr[i], arr[minIdx])',
  ],
  steps: [
    {
      id: 'ss-goal',
      title: 'Goal & Sample Input: Sort [29, 10, 14, 37, 13]',
      tag: 'SETUP',
      body: [
        'Selection Sort divides the array into a sorted prefix and an unsorted suffix. In each pass, it finds the minimum element in the unsorted suffix and swaps it into the beginning of the suffix.',
        'Input array: [29, 10, 14, 37, 13].',
      ],
      pseudoLines: [1, 2, 3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: [29, 10, 14, 37, 13],
          highlighted: [0],
          pointers: [
            { index: 0, label: 'i (minIdx)' },
          ],
        },
      },
      insightValues: [
        { label: 'Initial Array', value: '[29, 10, 14, 37, 13]' },
        { label: 'i', value: '0' },
        { label: 'Current minIdx', value: '0 (Val: 29)', highlight: true },
      ],
    },
    {
      id: 'ss-find-min-1',
      title: 'Pass 0: Scanning for Minimum -> Found 10 at Index 1',
      tag: 'COMPARE',
      body: [
        'Scan j = 1..4:',
        'j=1: arr[1] (10) < arr[minIdx] (29) -> minIdx becomes 1.',
        'j=2: 14 > 10. j=3: 37 > 10. j=4: 13 > 10.',
        'Minimum element in suffix is 10 at index 1.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [29, 10, 14, 37, 13],
          highlighted: [1],
          pointers: [
            { index: 0, label: 'i' },
            { index: 1, label: 'minIdx' },
          ],
        },
      },
      insightValues: [
        { label: 'Found Minimum', value: '10 (at index 1)', highlight: true },
        { label: 'Target Swap Index', value: 'i = 0' },
      ],
    },
    {
      id: 'ss-swap-1',
      title: 'Pass 0: Swap arr[0] (29) with arr[1] (10)',
      tag: 'SWAP',
      body: [
        'Swap elements at i=0 and minIdx=1. 10 moves to index 0, and 29 moves to index 1.',
        'Array becomes [10 | 29, 14, 37, 13]. Index 0 is permanently sorted.',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 29, 14, 37, 13],
          highlighted: [0],
          pointers: [{ index: 0, label: 'sorted' }],
        },
      },
      insightValues: [
        { label: 'Sorted Partition', value: '[10]', highlight: true },
        { label: 'Array', value: '[10, 29, 14, 37, 13]' },
      ],
    },
    {
      id: 'ss-pass-1',
      title: 'Pass 1: Find Min in [29, 14, 37, 13] -> Swap 13',
      tag: 'SWAP',
      body: [
        'At i=1 (val: 29): scan indices 2..4 for minimum.',
        'minIdx is index 4 (val: 13).',
        'Swap arr[1] and arr[4]: 13 and 29 swap.',
        'Array becomes [10, 13 | 14, 37, 29].',
      ],
      pseudoLines: [4, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 13, 14, 37, 29],
          highlighted: [0, 1],
          pointers: [{ index: 1, label: 'sorted' }],
        },
      },
      insightValues: [
        { label: 'Min Found', value: '13 (at idx 4)' },
        { label: 'Sorted Partition', value: '[10, 13]', highlight: true },
      ],
    },
    {
      id: 'ss-pass-2',
      title: 'Pass 2: Min in [14, 37, 29] is 14 -> No Swap',
      tag: 'COMPARE',
      body: [
        'At i=2 (val: 14): scan indices 3..4. Values 37 and 29 are both > 14.',
        'minIdx remains 2 (minIdx == i). No swap needed!',
        'Array: [10, 13, 14 | 37, 29].',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 13, 14, 37, 29],
          highlighted: [0, 1, 2],
          pointers: [{ index: 2, label: 'sorted' }],
        },
      },
      insightValues: [
        { label: 'minIdx == i', value: 'True (No swap needed)' },
        { label: 'Sorted Partition', value: '[10, 13, 14]', highlight: true },
      ],
    },
    {
      id: 'ss-pass-3',
      title: 'Pass 3: Min in [37, 29] is 29 -> Swap 29 and 37',
      tag: 'SWAP',
      body: [
        'At i=3 (val: 37): scan index 4 (val: 29). 29 < 37, so minIdx = 4.',
        'Swap arr[3] and arr[4]: array becomes [10, 13, 14, 29, 37].',
        'Only 1 element remains (37), which is trivially in place.',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 13, 14, 29, 37],
          highlighted: [0, 1, 2, 3, 4],
          pointers: [{ index: 3, label: 'sorted' }],
        },
      },
      insightValues: [
        { label: 'Last Swap', value: '37 <-> 29' },
        { label: 'Final Sorted Array', value: '[10, 13, 14, 29, 37]', highlight: true },
      ],
    },
    {
      id: 'ss-swap-count',
      title: 'The Advantage: Minimum Memory Writes (O(n) Swaps)',
      tag: 'VISIT',
      body: [
        'While Selection Sort makes O(n^2) comparisons, it performs at most O(n) memory write swaps (at most n-1 swaps total).',
        'This makes Selection Sort valuable when memory write cycles are expensive (such as writing to EEPROM or Flash memory).',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 13, 14, 29, 37],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Total Swaps Made', value: '3 swaps (Strictly <= n - 1)', highlight: true },
        { label: 'Comparisons', value: 'n*(n-1)/2 = 10' },
        { label: 'Memory Writes', value: 'Minimal O(n)' },
      ],
    },
    {
      id: 'ss-summary',
      title: 'Complexity & Instability',
      tag: 'DONE',
      body: [
        'Time: O(n^2) in all cases (worst, average, and best). Space: O(1) in-place.',
        'Instability: Selection Sort is NOT stable because long-range swaps can displace equal elements (e.g. [4a, 4b, 2] swaps 4a with 2, placing 4a after 4b).',
      ],
      pseudoLines: [1, 3, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 13, 14, 29, 37],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n^2) all cases' },
        { label: 'Total Swaps', value: 'O(n) writes', highlight: true },
        { label: 'Stability', value: 'Unstable' },
      ],
    },
  ],
};

// ── 3. INSERTION SORT ────────────────────────────────────────────────────────
const insertionSort: LessonDef = {
  id: 'insertion-sort',
  chapterId: 9,
  lessonIdx: 3,
  totalInChapter: 8,
  title: 'Insertion Sort',
  insightLabel: 'Sorted Prefix & Element Insertion',
  pseudocode: [
    'function insertionSort(arr):',
    '    for i from 1 to arr.length - 1:',
    '        key = arr[i]',
    '        j = i - 1',
    '        while j >= 0 and arr[j] > key:',
    '            arr[j + 1] = arr[j] // Shift right',
    '            j -= 1',
    '        arr[j + 1] = key // Insert key',
  ],
  steps: [
    {
      id: 'is-goal',
      title: 'Goal & Sample Input: Sort [12, 11, 13, 5, 6]',
      tag: 'SETUP',
      body: [
        'Insertion Sort works the way people sort a hand of playing cards: pick the next element (the "key") and shift larger elements right to open a spot for it in the sorted prefix.',
        'Sample input: [12, 11, 13, 5, 6]. Index 0 ([12]) is trivially a sorted prefix of length 1.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [12, 11, 13, 5, 6],
          highlighted: [0, 1],
          pointers: [
            { index: 0, label: 'sorted' },
            { index: 1, label: 'key=11' },
          ],
        },
      },
      insightValues: [
        { label: 'Array', value: '[12, 11, 13, 5, 6]' },
        { label: 'Key', value: '11 (at index 1)', highlight: true },
        { label: 'Sorted Prefix', value: '[12]' },
      ],
    },
    {
      id: 'is-insert-11',
      title: 'Insert Key 11: Shift 12 Right',
      tag: 'SWAP',
      body: [
        'key = 11. Compare with arr[0] (12): 12 > 11.',
        'Shift 12 right to index 1: arr[1] = 12. j decrements to -1.',
        'Insert key at arr[j+1] = arr[0] = 11.',
        'Sorted prefix grows: [11, 12 | 13, 5, 6].',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [11, 12, 13, 5, 6],
          highlighted: [0, 1],
          pointers: [{ index: 1, label: 'i=1' }],
        },
      },
      insightValues: [
        { label: 'Inserted Key', value: '11 at index 0', highlight: true },
        { label: 'Sorted Prefix', value: '[11, 12]' },
      ],
    },
    {
      id: 'is-insert-13',
      title: 'Insert Key 13: Already in Place',
      tag: 'COMPARE',
      body: [
        'i = 2, key = 13. Compare with arr[1] (12): 12 > 13 is False!',
        'While loop terminates immediately. Zero shifts required.',
        'Insert 13 at arr[2] = 13. Sorted prefix: [11, 12, 13 | 5, 6].',
      ],
      pseudoLines: [3, 4, 5, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [11, 12, 13, 5, 6],
          highlighted: [0, 1, 2],
          pointers: [{ index: 2, label: 'key=13' }],
        },
      },
      insightValues: [
        { label: 'Comparison', value: '12 > 13 (False)' },
        { label: 'Shifts Needed', value: '0 shifts (Instant placement)', highlight: true },
        { label: 'Sorted Prefix', value: '[11, 12, 13]' },
      ],
    },
    {
      id: 'is-insert-5-shifts',
      title: 'Insert Key 5: Shift 13, 12, 11 Right',
      tag: 'MOVE',
      body: [
        'i = 3, key = 5. Compare backwards through sorted prefix:',
        '13 > 5 -> shift 13 right to index 3.',
        '12 > 5 -> shift 12 right to index 2.',
        '11 > 5 -> shift 11 right to index 1.',
        'j reaches -1. Place key 5 at index 0.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [5, 11, 12, 13, 6],
          highlighted: [0, 1, 2, 3],
          pointers: [{ index: 0, label: 'key=5' }],
        },
      },
      insightValues: [
        { label: 'Shifts Made', value: '3 elements shifted', highlight: true },
        { label: 'New Prefix', value: '[5, 11, 12, 13]' },
      ],
    },
    {
      id: 'is-insert-6',
      title: 'Insert Key 6: Shift 13, 12, 11 -> Insert at Index 1',
      tag: 'MOVE',
      body: [
        'i = 4, key = 6. Compare backwards:',
        '13 > 6 -> shift 13 to index 4.',
        '12 > 6 -> shift 12 to index 3.',
        '11 > 6 -> shift 11 to index 2.',
        '5 > 6 is False! Stop shifting. Insert 6 at arr[1].',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [5, 6, 11, 12, 13],
          highlighted: [0, 1, 2, 3, 4],
          pointers: [{ index: 1, label: 'key=6' }],
        },
      },
      insightValues: [
        { label: 'Inserted At', value: 'Index 1' },
        { label: 'Final Array', value: '[5, 6, 11, 12, 13]', highlight: true },
      ],
    },
    {
      id: 'is-online-property',
      title: 'Online Property & Near-Sorted Advantage',
      tag: 'VISIT',
      body: [
        'Insertion Sort is an online algorithm: it can sort a stream of data as it receives it one item at a time.',
        'If an array is already nearly sorted (or each element is at most k positions away from its target), Insertion Sort runs in lightning-fast O(n * k) ≈ O(n) linear time!',
      ],
      pseudoLines: [2, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [5, 6, 11, 12, 13],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Nearly Sorted Runtime', value: 'O(n) Linear Time', highlight: true },
        { label: 'Online Property', value: 'Handles live incoming data' },
      ],
    },
    {
      id: 'is-summary',
      title: 'Complexity & Real-World Use (Timsort)',
      tag: 'DONE',
      body: [
        'Worst & Average Time: O(n^2). Best Time: O(n). Auxiliary Space: O(1) in-place. Stability: Strictly Stable.',
        'Real-world power: Python\'s standard sorting algorithm (Timsort) and V8 JavaScript Array.prototype.sort use Insertion Sort for small partitions (n <= 32) because of zero function call overhead and exceptional CPU cache locality.',
      ],
      pseudoLines: [1, 5, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [5, 6, 11, 12, 13],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Worst-Case Time', value: 'O(n^2)' },
        { label: 'Best-Case Time', value: 'O(n)', highlight: true },
        { label: 'Used In', value: 'Timsort & V8 Small Partitions' },
        { label: 'Stability', value: 'Stable' },
      ],
    },
  ],
};

// ── 4. MERGE SORT ────────────────────────────────────────────────────────────
const mergeSort: LessonDef = {
  id: 'merge-sort',
  chapterId: 9,
  lessonIdx: 4,
  totalInChapter: 8,
  title: 'Merge Sort',
  insightLabel: 'Divide & Conquer Recursion Tree',
  pseudocode: [
    'function mergeSort(arr):',
    '    if arr.length <= 1: return arr',
    '    mid = floor(arr.length / 2)',
    '    left = mergeSort(arr[0 ... mid - 1])',
    '    right = mergeSort(arr[mid ... end])',
    '    return merge(left, right)',
    '',
    'function merge(left, right):',
    '    // Two-pointer merge into sorted output in O(n) time',
  ],
  steps: [
    {
      id: 'ms-goal',
      title: 'Goal & Sample Input: Divide & Conquer Recursion',
      tag: 'SETUP',
      body: [
        'Merge Sort is a stable divide-and-conquer algorithm with guaranteed O(n log n) time across all inputs. It divides the array into halves until subarrays have size 1, then merges sorted subarrays.',
        'Sample input: [38, 27, 43, 3, 9, 82, 10] (length n = 7).',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [38, 27, 43, 3, 9, 82, 10],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
          pointers: [{ index: 3, label: 'mid' }],
        },
      },
      insightValues: [
        { label: 'Original Array', value: '[38, 27, 43, 3, 9, 82, 10]' },
        { label: 'Recursion Depth', value: 'Level 0' },
        { label: 'Target', value: 'O(n log n) Guaranteed', highlight: true },
      ],
    },
    {
      id: 'ms-divide-level-1',
      title: 'Division Level 1: Split into Halves',
      tag: 'RECURSE',
      body: [
        'mid = 4. Split into two halves:',
        'Left: [38, 27, 43, 3] (size 4).',
        'Right: [9, 82, 10] (size 3).',
      ],
      pseudoLines: [3, 4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [38, 27, 43, 3, 9, 82, 10],
          highlighted: [0, 1, 2, 3],
          pointers: [
            { index: 0, label: 'Left' },
            { index: 4, label: 'Right' },
          ],
        },
      },
      insightValues: [
        { label: 'Left Half', value: '[38, 27, 43, 3]' },
        { label: 'Right Half', value: '[9, 82, 10]' },
        { label: 'Tree Level', value: 'Level 1', highlight: true },
      ],
    },
    {
      id: 'ms-divide-to-base',
      title: 'Division Level 2 & 3: Atomic Base Cases (Size 1)',
      tag: 'RECURSE',
      body: [
        'Divide down to single elements: [38], [27], [43], [3], [9], [82], [10].',
        'A single element is trivially sorted (base case `arr.length <= 1`). The division phase completes.',
      ],
      pseudoLines: [2],
      diagramState: {
        type: 'array',
        data: {
          values: [38, 27, 43, 3, 9, 82, 10],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Subarray Size', value: '1 element each' },
        { label: 'Max Tree Depth', value: 'ceil(log2(7)) = 3', highlight: true },
      ],
    },
    {
      id: 'ms-merge-pairs',
      title: 'Merge Level 1: Merge Pairs into Sorted Subarrays',
      tag: 'MOVE',
      body: [
        'merge([38], [27]) -> [27, 38].',
        'merge([43], [3]) -> [3, 43].',
        'merge([9], [82]) -> [9, 82].',
        '[10] carries forward.',
      ],
      pseudoLines: [6, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [27, 38, 3, 43, 9, 82, 10],
          highlighted: [0, 1, 2, 3],
          pointers: [
            { index: 0, label: '[27,38]' },
            { index: 2, label: '[3,43]' },
          ],
        },
      },
      insightValues: [
        { label: 'Merged Pairs', value: '[27,38], [3,43], [9,82], [10]', highlight: true },
        { label: 'Merge Work', value: 'O(n) comparisons' },
      ],
    },
    {
      id: 'ms-merge-left-half',
      title: 'Merge: merge([27, 38], [3, 43]) -> [3, 27, 38, 43]',
      tag: 'MOVE',
      body: [
        'Two-pointer merge on left halves:',
        'Compare 27 and 3 -> pick 3.',
        'Compare 27 and 43 -> pick 27.',
        'Compare 38 and 43 -> pick 38.',
        'Exhaust left -> take 43.',
        'Resulting sorted left half: [3, 27, 38, 43].',
      ],
      pseudoLines: [6, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 27, 38, 43, 9, 82, 10],
          highlighted: [0, 1, 2, 3],
          pointers: [{ index: 0, label: 'Sorted Left' }],
        },
      },
      insightValues: [
        { label: 'Left Half Sorted', value: '[3, 27, 38, 43]', highlight: true },
        { label: 'Right Half Pending', value: 'merge([9, 82], [10])' },
      ],
    },
    {
      id: 'ms-merge-right-half',
      title: 'Merge Right Half: merge([9, 82], [10]) -> [9, 10, 82]',
      tag: 'MOVE',
      body: [
        'Compare 9 and 10 -> pick 9.',
        'Compare 82 and 10 -> pick 10.',
        'Take remaining 82.',
        'Resulting sorted right half: [9, 10, 82]. Both halves are now completely sorted!',
      ],
      pseudoLines: [6, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 27, 38, 43, 9, 10, 82],
          highlighted: [4, 5, 6],
          pointers: [
            { index: 0, label: 'L: [3,27,38,43]' },
            { index: 4, label: 'R: [9,10,82]' },
          ],
        },
      },
      insightValues: [
        { label: 'Sorted Left Half', value: '[3, 27, 38, 43]' },
        { label: 'Sorted Right Half', value: '[9, 10, 82]', highlight: true },
      ],
    },
    {
      id: 'ms-final-merge',
      title: 'Final Merge: Two-Pointer Unification in O(n)',
      tag: 'MOVE',
      body: [
        'Merge [3, 27, 38, 43] and [9, 10, 82]:',
        'Pick 3 -> pick 9 -> pick 10 -> pick 27 -> pick 38 -> pick 43 -> pick 82.',
        'Final merged array: [3, 9, 10, 27, 38, 43, 82].',
      ],
      pseudoLines: [6, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 9, 10, 27, 38, 43, 82],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Final Sorted Array', value: '[3, 9, 10, 27, 38, 43, 82]', highlight: true },
        { label: 'Total Merges', value: '3 levels of O(n)' },
      ],
    },
    {
      id: 'ms-summary',
      title: 'Complexity & External Sorting',
      tag: 'DONE',
      body: [
        'Time Complexity: T(n) = 2*T(n/2) + O(n) = O(n log n) in ALL cases (worst, average, and best).',
        'Space Complexity: O(n) auxiliary memory for buffer merging.',
        'Stability: Strictly Stable. Application: External Sorting (sorting petabytes of data that exceed RAM by streaming chunks from disk).',
      ],
      pseudoLines: [1, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 9, 10, 27, 38, 43, 82],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n log n) Guaranteed', highlight: true },
        { label: 'Auxiliary Memory', value: 'O(n)' },
        { label: 'Stability', value: 'Stable' },
        { label: 'Ideal For', value: 'Linked Lists & External Disk Sort' },
      ],
    },
  ],
};

// ── 5. QUICK SORT ────────────────────────────────────────────────────────────
const quickSort: LessonDef = {
  id: 'quick-sort',
  chapterId: 9,
  lessonIdx: 5,
  totalInChapter: 8,
  title: 'Quick Sort',
  insightLabel: 'Lomuto Partitioning & Pivot Placement',
  pseudocode: [
    'function quickSort(arr, low, high):',
    '    if low < high:',
    '        p = partition(arr, low, high)',
    '        quickSort(arr, low, p - 1)',
    '        quickSort(arr, p + 1, high)',
    '',
    'function partition(arr, low, high):',
    '    pivot = arr[high]',
    '    i = low - 1',
    '    for j from low to high - 1:',
    '        if arr[j] <= pivot: i += 1; swap(arr[i], arr[j])',
    '    swap(arr[i + 1], arr[high])',
    '    return i + 1',
  ],
  steps: [
    {
      id: 'qs-goal',
      title: 'Goal & Sample Input: Sort [10, 80, 30, 90, 40, 50, 70]',
      tag: 'SETUP',
      body: [
        'Quick Sort is an in-place divide-and-conquer algorithm. It selects a "pivot" element, partitions the array so elements <= pivot are on the left and elements > pivot are on the right, then recurses on both partitions.',
        'Sample input: [10, 80, 30, 90, 40, 50, 70]. Lomuto partition chooses last element (70) as pivot.',
      ],
      pseudoLines: [1, 2, 8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 80, 30, 90, 40, 50, 70],
          highlighted: [6],
          pointers: [
            { index: 0, label: 'j' },
            { index: 6, label: 'pivot=70' },
          ],
        },
      },
      insightValues: [
        { label: 'Array', value: '[10, 80, 30, 90, 40, 50, 70]' },
        { label: 'Pivot', value: '70 (at index 6)', highlight: true },
        { label: 'i pointer', value: '-1 (Border of <= pivot)' },
      ],
    },
    {
      id: 'qs-step-10',
      title: 'j=0: 10 <= 70 -> Increment i to 0 & Swap',
      tag: 'SWAP',
      body: [
        'arr[j] = 10 <= 70. Increment i to 0. Swap arr[0] with arr[0] (self swap).',
        'Partition of elements <= pivot contains [10]. Advance j to 1.',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 80, 30, 90, 40, 50, 70],
          highlighted: [0, 6],
          pointers: [
            { index: 0, label: 'i=0' },
            { index: 1, label: 'j=1' },
            { index: 6, label: 'pivot' },
          ],
        },
      },
      insightValues: [
        { label: 'i index', value: '0' },
        { label: 'j index', value: '1' },
        { label: 'Left partition', value: '[10]' },
      ],
    },
    {
      id: 'qs-step-80-30',
      title: 'j=1 (80 > 70) & j=2 (30 <= 70) -> Swap 80 and 30',
      tag: 'SWAP',
      body: [
        'j=1: arr[1] = 80 > 70. Skip. i stays 0.',
        'j=2: arr[2] = 30 <= 70. Increment i to 1. Swap arr[i=1] (80) with arr[j=2] (30)!',
        'Array becomes [10, 30, 80, 90, 40, 50, 70].',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 30, 80, 90, 40, 50, 70],
          highlighted: [1, 2, 6],
          pointers: [
            { index: 1, label: 'i=1' },
            { index: 3, label: 'j=3' },
            { index: 6, label: 'pivot' },
          ],
        },
      },
      insightValues: [
        { label: 'Swapped', value: '80 <-> 30', highlight: true },
        { label: 'Array', value: '[10, 30, 80, 90, 40, 50, 70]' },
        { label: 'i index', value: '1' },
      ],
    },
    {
      id: 'qs-step-40-50',
      title: 'Process 90, 40, 50: Swaps to Left Partition',
      tag: 'SWAP',
      body: [
        'j=3: 90 > 70 -> skip.',
        'j=4: 40 <= 70 -> i becomes 2. Swap arr[2] (80) with arr[4] (40). Array: [10, 30, 40, 90, 80, 50, 70].',
        'j=5: 50 <= 70 -> i becomes 3. Swap arr[3] (90) with arr[5] (50). Array: [10, 30, 40, 50, 80, 90, 70].',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 30, 40, 50, 80, 90, 70],
          highlighted: [0, 1, 2, 3, 6],
          pointers: [
            { index: 3, label: 'i=3' },
            { index: 6, label: 'pivot' },
          ],
        },
      },
      insightValues: [
        { label: 'i index', value: '3' },
        { label: '<= 70 Elements', value: '[10, 30, 40, 50]' },
        { label: '> 70 Elements', value: '[80, 90]', highlight: true },
      ],
    },
    {
      id: 'qs-place-pivot',
      title: 'Final Step: Swap Pivot (70) into Position i+1',
      tag: 'SWAP',
      body: [
        'j loop finishes. Swap arr[i+1] (arr[4] = 80) with pivot arr[high] (arr[6] = 70).',
        'Array becomes [10, 30, 40, 50, 70, 90, 80].',
        'Pivot 70 is now at index 4 — permanently in its final sorted position!',
      ],
      pseudoLines: [12, 13],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 30, 40, 50, 70, 90, 80],
          highlighted: [4],
          pointers: [{ index: 4, label: 'PIVOT LOCKED' }],
        },
      },
      insightValues: [
        { label: 'Pivot Position', value: 'Index 4 (val: 70)', highlight: true },
        { label: 'Left Subarray', value: '[10, 30, 40, 50]' },
        { label: 'Right Subarray', value: '[90, 80]' },
      ],
    },
    {
      id: 'qs-recurse-partitions',
      title: 'Recurse on Left and Right Subarrays',
      tag: 'RECURSE',
      body: [
        'Recurse on Left: quickSort(arr, 0, 3) on [10, 30, 40, 50]. Already sorted!',
        'Recurse on Right: quickSort(arr, 5, 6) on [90, 80]. Pivot 80 swaps with 90 -> [80, 90].',
        'Array is fully sorted: [10, 30, 40, 50, 70, 80, 90].',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 30, 40, 50, 70, 80, 90],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Entire Array Sorted', value: '[10, 30, 40, 50, 70, 80, 90]', highlight: true },
        { label: 'Subarrays Combined', value: 'In-place (0 extra buffers)' },
      ],
    },
    {
      id: 'qs-worst-case-warning',
      title: 'Worst Case O(n^2) & Randomized Pivot Mitigation',
      tag: 'COMPARE',
      body: [
        'If the array is already sorted and we pick the last element as pivot, partitions are unbalanced: sizes 0 and n-1 at each step.',
        'This degrades performance to O(n^2) worst case!',
        'Mitigation: Pick a RANDOM pivot or use Median-of-Three (median of first, middle, last), which restores expected O(n log n) runtime with high probability.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 30, 40, 50, 70, 80, 90],
          highlighted: [0, 3, 6],
          pointers: [{ index: 3, label: 'Median-of-3' }],
        },
      },
      insightValues: [
        { label: 'Worst Case', value: 'O(n^2) on bad pivot', highlight: true },
        { label: 'Solution', value: 'Randomized / Median-of-Three' },
        { label: 'Average Runtime', value: '1.386 * n * log n' },
      ],
    },
    {
      id: 'qs-summary',
      title: 'Complexity & In-Place Performance',
      tag: 'DONE',
      body: [
        'Average Time: O(n log n). Worst Time: O(n^2). Auxiliary Space: O(log n) call stack space.',
        'Quick Sort is typically 2x to 3x faster than Merge Sort and Heap Sort in practice due to tight inner loop cache locality and minimal memory movement.',
      ],
      pseudoLines: [1, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 30, 40, 50, 70, 80, 90],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Average Time', value: 'O(n log n)', highlight: true },
        { label: 'Worst Time', value: 'O(n^2)' },
        { label: 'Auxiliary Space', value: 'O(log n) call stack' },
        { label: 'Speed Advantage', value: 'Fastest in-memory sorting' },
      ],
    },
  ],
};

// ── 6. COUNTING SORT ─────────────────────────────────────────────────────────
const countingSort: LessonDef = {
  id: 'counting-sort',
  chapterId: 9,
  lessonIdx: 6,
  totalInChapter: 8,
  title: 'Counting Sort',
  insightLabel: 'Non-Comparison Integer Frequency Counting',
  pseudocode: [
    'function countingSort(arr, k):',
    '    count = array of zeros of size k + 1',
    '    for num in arr: count[num] += 1',
    '    // Prefix sums to find exact positions:',
    '    for i from 1 to k: count[i] += count[i - 1]',
    '    output = array of size arr.length',
    '    for num in reversed(arr):',
    '        output[count[num] - 1] = num; count[num] -= 1',
    '    return output',
  ],
  steps: [
    {
      id: 'cs-goal',
      title: 'Goal & Sample Input: Non-Comparison O(n + k) Sort',
      tag: 'SETUP',
      body: [
        'Counting Sort is a non-comparison integer sorting algorithm that breaks the O(n log n) comparison barrier, operating in linear O(n + k) time where k is the range of key values.',
        'Sample input: [4, 2, 2, 8, 3, 3, 1] (size n = 7, values in range 0..8).',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 2, 2, 8, 3, 3, 1],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Array Size n', value: '7' },
        { label: 'Max Value k', value: '8' },
        { label: 'Time Complexity', value: 'O(n + k) Linear!', highlight: true },
      ],
    },
    {
      id: 'cs-count-frequencies',
      title: 'Step 1: Compute Frequency Count Array',
      tag: 'MOVE',
      body: [
        'Iterate through the array and tally occurrences of each number:',
        'count[1] = 1, count[2] = 2, count[3] = 2, count[4] = 1, count[8] = 1.',
        'All other counts are 0.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 1, 2, 2, 1, 0, 0, 0, 1],
          highlighted: [1, 2, 3, 4, 8],
          pointers: [{ index: 0, label: 'val 0..8' }],
        },
      },
      insightValues: [
        { label: 'Count Array', value: '[0, 1, 2, 2, 1, 0, 0, 0, 1]', highlight: true },
        { label: 'Counts of 2', value: '2 occurrences' },
        { label: 'Counts of 3', value: '2 occurrences' },
      ],
    },
    {
      id: 'cs-prefix-sums',
      title: 'Step 2: Accumulate Prefix Sums for Target Indices',
      tag: 'MOVE',
      body: [
        'Calculate prefix sums: count[i] += count[i-1].',
        'Prefix array: [0, 1, 3, 5, 6, 6, 6, 6, 7].',
        'Each count[v] now represents the number of elements <= v, giving the exact 1-based ending index for value v!',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 1, 3, 5, 6, 6, 6, 6, 7],
          highlighted: [1, 2, 3, 4, 8],
        },
      },
      insightValues: [
        { label: 'Prefix Sums', value: '[0, 1, 3, 5, 6, 6, 6, 6, 7]', highlight: true },
        { label: 'Elements <= 2', value: '3 (places 2 at index 2)' },
        { label: 'Elements <= 3', value: '5 (places 3 at index 4)' },
      ],
    },
    {
      id: 'cs-place-backwards',
      title: 'Step 3: Build Output Array Backwards (Stability)',
      tag: 'SWAP',
      body: [
        'Iterate backwards through original array: [4, 2, 2, 8, 3, 3, 1].',
        'Num 1: count[1] = 1 -> place at index 0. count[1] becomes 0.',
        'Num 3: count[3] = 5 -> place at index 4. count[3] becomes 4.',
        'Num 3: count[3] = 4 -> place at index 3. count[3] becomes 3.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 0, 0, 3, 3, 0, 0],
          highlighted: [0, 3, 4],
          pointers: [{ index: 4, label: 'placed 3' }],
        },
      },
      insightValues: [
        { label: 'Iterating Backwards', value: 'Preserves Stability', highlight: true },
        { label: 'Placed 1', value: 'index 0' },
        { label: 'Placed 3s', value: 'indices 3 and 4' },
      ],
    },
    {
      id: 'cs-place-remaining',
      title: 'Step 4: Place 8, 2, 2, 4',
      tag: 'SWAP',
      body: [
        'Num 8: count[8] = 7 -> place at index 6.',
        'Num 2: count[2] = 3 -> place at index 2. count[2] becomes 2.',
        'Num 2: count[2] = 2 -> place at index 1. count[2] becomes 1.',
        'Num 4: count[4] = 6 -> place at index 5.',
        'Output array is populated!',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 2, 3, 3, 4, 8],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Final Output', value: '[1, 2, 2, 3, 3, 4, 8]', highlight: true },
        { label: 'Comparisons Made', value: '0 (Zero comparisons!)' },
      ],
    },
    {
      id: 'cs-when-to-use',
      title: 'When to Use: Range k vs Size n',
      tag: 'COMPARE',
      body: [
        'Counting Sort is phenomenal when range k is small: if k = O(n), running time is strictly O(n) linear.',
        'However, if k >> n (e.g. sorting 10 numbers whose values are up to 1,000,000,000), allocating a count array of 1 billion integers wastes 4GB RAM and O(k) time.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 2, 3, 3, 4, 8],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Condition for O(n)', value: 'k = O(n)', highlight: true },
        { label: 'If k >> n', value: 'Memory explosion (Use Quick/Merge)' },
      ],
    },
    {
      id: 'cs-summary',
      title: 'Complexity & Radix Sort Subroutine',
      tag: 'DONE',
      body: [
        'Time: O(n + k). Space: O(n + k). Stability: Strictly Stable.',
        'Because Counting Sort is stable, it serves as the core subroutine inside Radix Sort to sort multi-digit numbers or strings digit-by-digit.',
      ],
      pseudoLines: [1, 8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 2, 3, 3, 4, 8],
          highlighted: [0, 1, 2, 3, 4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n + k)', highlight: true },
        { label: 'Space Complexity', value: 'O(n + k)' },
        { label: 'Stability', value: 'Stable' },
        { label: 'Subroutine for', value: 'Radix Sort' },
      ],
    },
  ],
};

// ── 7. BINARY SEARCH ─────────────────────────────────────────────────────────
const binarySearch: LessonDef = {
  id: 'binary-search',
  chapterId: 9,
  lessonIdx: 7,
  totalInChapter: 8,
  title: 'Binary Search',
  insightLabel: 'Logarithmic Interval Halving',
  pseudocode: [
    'function binarySearch(arr, target):',
    '    low = 0',
    '    high = arr.length - 1',
    '    while low <= high:',
    '        mid = low + floor((high - low) / 2) // Prevents overflow',
    '        if arr[mid] == target: return mid',
    '        elif arr[mid] < target: low = mid + 1',
    '        else: high = mid - 1',
    '    return -1 // Target not found',
  ],
  steps: [
    {
      id: 'bin-goal',
      title: 'Goal & Sample Input: Find target 23 in Sorted Array',
      tag: 'SETUP',
      body: [
        'Binary Search operates on a pre-sorted array by repeatedly halving the search interval: compare target with middle element, then discard the half where the target cannot reside.',
        'Sorted array of 10 elements: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91]. Target = 23.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
          highlighted: [0, 9],
          pointers: [
            { index: 0, label: 'low=0' },
            { index: 9, label: 'high=9' },
          ],
        },
      },
      insightValues: [
        { label: 'Target', value: '23' },
        { label: 'Search Range', value: '[0 ... 9] (10 elements)', highlight: true },
        { label: 'Initial mid', value: 'Calculating...' },
      ],
    },
    {
      id: 'bin-mid-1',
      title: 'Iteration 1: mid = 4 (Val: 16) < 23 -> Discard Left Half',
      tag: 'COMPARE',
      body: [
        'Calculate mid = 0 + floor((9 - 0) / 2) = 4. arr[4] = 16.',
        'Compare arr[mid] (16) with target (23): 16 < 23 is True.',
        'Because the array is sorted, target CANNOT exist at or to the left of index 4.',
        'Set low = mid + 1 = 5. Search interval shrinks from 10 elements to 5 elements: [5 ... 9].',
      ],
      pseudoLines: [5, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
          highlighted: [4, 5, 6, 7, 8, 9],
          pointers: [
            { index: 4, label: 'mid=4 (16)' },
            { index: 5, label: 'new low' },
            { index: 9, label: 'high=9' },
          ],
        },
      },
      insightValues: [
        { label: 'arr[mid]', value: '16' },
        { label: 'Comparison', value: '16 < 23 (Search Right)', highlight: true },
        { label: 'New low', value: '5' },
        { label: 'Remaining Elements', value: '5' },
      ],
    },
    {
      id: 'bin-mid-2',
      title: 'Iteration 2: mid = 7 (Val: 56) > 23 -> Discard Right Half',
      tag: 'COMPARE',
      body: [
        'low = 5, high = 9. mid = 5 + floor((9 - 5) / 2) = 7. arr[7] = 56.',
        'Compare arr[mid] (56) with target (23): 56 > 23 is True.',
        'Target cannot exist at or to the right of index 7.',
        'Set high = mid - 1 = 6. Search interval shrinks to 2 elements: [5 ... 6].',
      ],
      pseudoLines: [5, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
          highlighted: [5, 6, 7],
          pointers: [
            { index: 5, label: 'low=5' },
            { index: 6, label: 'new high' },
            { index: 7, label: 'mid=7 (56)' },
          ],
        },
      },
      insightValues: [
        { label: 'arr[mid]', value: '56' },
        { label: 'Comparison', value: '56 > 23 (Search Left)', highlight: true },
        { label: 'New high', value: '6' },
        { label: 'Remaining Elements', value: '2' },
      ],
    },
    {
      id: 'bin-mid-3',
      title: 'Iteration 3: mid = 5 (Val: 23) == Target -> FOUND!',
      tag: 'FOUND',
      body: [
        'low = 5, high = 6. mid = 5 + floor((6 - 5) / 2) = 5. arr[5] = 23.',
        'Compare arr[5] with target: 23 == 23 is True! Target found at index 5.',
        'Return index 5 immediately in only 3 comparisons.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
          highlighted: [5],
          pointers: [{ index: 5, label: 'FOUND (mid=5)' }],
        },
      },
      insightValues: [
        { label: 'Condition Met', value: 'arr[5] == 23', highlight: true },
        { label: 'Target Index', value: '5' },
        { label: 'Comparisons Made', value: '3 comparisons (out of 10)' },
      ],
    },
    {
      id: 'bin-overflow-prevention',
      title: 'Integer Overflow Prevention Formula',
      tag: 'COMPARE',
      body: [
        'CRITICAL CODING INTERVIEW BUG: Writing `mid = (low + high) / 2`.',
        'In C, C++, and Java, if `low + high` exceeds 2^31 - 1, integer overflow occurs, producing a negative index and crashing the program.',
        'Always write: `mid = low + (high - low) / 2` to guarantee overflow safety.',
      ],
      pseudoLines: [5],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'Dangerous Formula', value: '(low + high) / 2 (Overflows!)' },
        { label: 'Safe Formula', value: 'low + (high - low) / 2', highlight: true },
      ],
    },
    {
      id: 'bin-log-scaling',
      title: 'Logarithmic Scaling: The Power of O(log n)',
      tag: 'VISIT',
      body: [
        'Binary search halves the problem size at each step:',
        'n = 1,000 -> <= 10 comparisons.',
        'n = 1,000,000 -> <= 20 comparisons.',
        'n = 1,000,000,000 -> <= 30 comparisons!',
        'Even searching the entire world population (8 billion) takes at most 33 checks.',
      ],
      pseudoLines: [4],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'log2(10)', value: '3.32 comparisons' },
        { label: 'log2(1 Billion)', value: '30 comparisons', highlight: true },
        { label: 'Linear Search Cost', value: 'Up to 1,000,000,000 checks' },
      ],
    },
    {
      id: 'bin-summary',
      title: 'Complexity & Binary Search on Answer',
      tag: 'DONE',
      body: [
        'Time: O(log n). Space: O(1) iterative (or O(log n) recursive call stack).',
        'Advanced paradigm: Binary Search on Answer / Monotonic Predicate. When a problem satisfies a monotonic condition f(x) (False...False, True...True), binary search finds the optimal boundary value in O(log(range)).',
      ],
      pseudoLines: [1, 4, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(log n)', highlight: true },
        { label: 'Space Complexity', value: 'O(1) iterative' },
        { label: 'Precondition', value: 'Array MUST be sorted' },
      ],
    },
  ],
};

// ── 8. TERNARY SEARCH ────────────────────────────────────────────────────────
const ternarySearch: LessonDef = {
  id: 'ternary-search',
  chapterId: 9,
  lessonIdx: 8,
  totalInChapter: 8,
  title: 'Ternary Search',
  insightLabel: 'Trisection & Unimodal Optimization',
  pseudocode: [
    'function ternarySearch(arr, target, low, high):',
    '    if low > high: return -1',
    '    m1 = low + floor((high - low) / 3)',
    '    m2 = high - floor((high - low) / 3)',
    '    if arr[m1] == target: return m1',
    '    if arr[m2] == target: return m2',
    '    if target < arr[m1]: return ternarySearch(arr, target, low, m1 - 1)',
    '    elif target > arr[m2]: return ternarySearch(arr, target, m2 + 1, high)',
    '    else: return ternarySearch(arr, target, m1 + 1, m2 - 1)',
  ],
  steps: [
    {
      id: 'ts-goal',
      title: 'Goal & Sample Input: Trisection with Two Midpoints',
      tag: 'SETUP',
      body: [
        'Ternary Search divides the search interval into three equal parts using two midpoints: m1 = low + (high-low)/3 and m2 = high - (high-low)/3.',
        'Sorted array of 10 elements: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56]. Target = 35.',
      ],
      pseudoLines: [1, 3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56],
          highlighted: [3, 6],
          pointers: [
            { index: 0, label: 'low=0' },
            { index: 3, label: 'm1' },
            { index: 6, label: 'm2' },
            { index: 9, label: 'high=9' },
          ],
        },
      },
      insightValues: [
        { label: 'Array Size', value: '10' },
        { label: 'Target', value: '35' },
        { label: 'Two Midpoints', value: 'm1 and m2', highlight: true },
      ],
    },
    {
      id: 'ts-calc-mids-1',
      title: 'Calculate m1=3 (Val 14) and m2=6 (Val 35)',
      tag: 'COMPARE',
      body: [
        'low = 0, high = 9. delta = floor(9 / 3) = 3.',
        'm1 = 0 + 3 = 3 (arr[3] = 14).',
        'm2 = 9 - 3 = 6 (arr[6] = 35).',
        'Check arr[m1]: 14 == 35 is False.',
        'Check arr[m2]: 35 == 35 is True! Target found immediately at m2!',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56],
          highlighted: [6],
          pointers: [
            { index: 3, label: 'm1=14' },
            { index: 6, label: 'FOUND (m2=35)' },
          ],
        },
      },
      insightValues: [
        { label: 'arr[m1]', value: '14' },
        { label: 'arr[m2]', value: '35 == target!', highlight: true },
        { label: 'Result Index', value: '6' },
      ],
    },
    {
      id: 'ts-three-way-partition',
      title: 'The 3 Partitions Concept',
      tag: 'VISIT',
      body: [
        'If target had not been at m1 or m2, the search space would discard 2/3 of the elements:',
        '1. If target < arr[m1]: search left segment [low ... m1-1].',
        '2. If target > arr[m2]: search right segment [m2+1 ... high].',
        '3. Otherwise: search middle segment [m1+1 ... m2-1].',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56],
          highlighted: [0, 1, 2, 4, 5, 7, 8, 9],
          pointers: [
            { index: 1, label: 'Left' },
            { index: 4, label: 'Mid' },
            { index: 8, label: 'Right' },
          ],
        },
      },
      insightValues: [
        { label: 'Segment 1 (Left)', value: 'indices 0..2' },
        { label: 'Segment 2 (Mid)', value: 'indices 4..5' },
        { label: 'Segment 3 (Right)', value: 'indices 7..9', highlight: true },
      ],
    },
    {
      id: 'ts-binary-vs-ternary',
      title: 'Comparison: Why Binary Search Beats Ternary Search on Arrays',
      tag: 'COMPARE',
      body: [
        'A common misconception is that dividing into 3 parts is faster than 2 parts.',
        'Binary Search: log2(n) iterations, 1 comparison per step = 1.0 * log2(n) comparisons.',
        'Ternary Search: log3(n) iterations, BUT 2 comparisons per step! Total comparisons = 2 * log3(n) = 2 * (log2(n) / log2(3)) ≈ 1.26 * log2(n).',
        'Binary search requires ~26% FEWER comparisons than ternary search on arrays!',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56],
          highlighted: [3, 6],
        },
      },
      insightValues: [
        { label: 'Binary Search Comparisons', value: '1.00 * log2(n)', highlight: true },
        { label: 'Ternary Search Comparisons', value: '1.26 * log2(n)' },
        { label: 'Winner on Arrays', value: 'Binary Search (~26% faster)' },
      ],
    },
    {
      id: 'ts-true-power-unimodal',
      title: 'The Real Power: Unimodal Peak / Valley Optimization',
      tag: 'VISIT',
      body: [
        'Where does Ternary Search truly shine? In finding the maximum or minimum of a continuous UNIMODAL function f(x) (strictly increasing then strictly decreasing).',
        'Binary search cannot be used on unimodal functions because derivative slope comparisons are unavailable, but Ternary Search finds the peak in O(log3(range)) evaluations!',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56],
          highlighted: [6],
          pointers: [{ index: 6, label: 'Peak f(x)' }],
        },
      },
      insightValues: [
        { label: 'Primary Application', value: 'Unimodal Function Optimization', highlight: true },
        { label: 'Function Type', value: 'Parabolas & Convex/Concave Curves' },
      ],
    },
    {
      id: 'ts-summary',
      title: 'Complexity & Key Takeaways',
      tag: 'DONE',
      body: [
        'Time: O(log3 n). Space: O(1) iterative or O(log n) recursive call stack.',
        'Summary Rule: Use Binary Search for monotone / sorted discrete arrays. Use Ternary Search for finding extreme values (peaks/valleys) of unimodal continuous mathematical functions.',
      ],
      pseudoLines: [1, 5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 5, 9, 14, 21, 28, 35, 42, 49, 56],
          highlighted: [6],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(log3 n)' },
        { label: 'On Arrays', value: 'Prefer Binary Search' },
        { label: 'On Functions', value: 'Ternary Search is Gold Standard', highlight: true },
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

writeLesson(bubbleSort);
writeLesson(selectionSort);
writeLesson(insertionSort);
writeLesson(mergeSort);
writeLesson(quickSort);
writeLesson(countingSort);
writeLesson(binarySearch);
writeLesson(ternarySearch);

console.log('Chapter 9 Sorting & Searching successfully generated (all 8 lessons).');
