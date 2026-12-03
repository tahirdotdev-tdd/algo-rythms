import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. ARRAYS INTRODUCTION ──────────────────────────────────────────────────
const arraysIntro: LessonDef = {
  id: 'arrays-intro',
  chapterId: 2,
  lessonIdx: 1,
  totalInChapter: 10,
  title: 'Arrays Introduction',
  insightLabel: 'Memory Offsets & Addresses',
  pseudocode: [
    'int arr[5] = {10, 20, 30, 40, 50};',
    '// O(1) Index Access: base + (index * 4)',
    'val = arr[2]; // reads 30 directly',
    '',
    '// O(n) Insertion at index 2 (value 99):',
    'for i = size - 1 down to 2:',
    '    arr[i + 1] = arr[i]; // shift right',
    'arr[2] = 99;',
    '',
    '// O(n) Deletion at index 1:',
    'for i = 1 to size - 2:',
    '    arr[i] = arr[i + 1]; // shift left',
  ],
  steps: [
    {
      id: 'arr-setup',
      title: 'Goal & Sample Input: Contiguous Layout',
      tag: 'SETUP',
      body: [
        'An array stores elements in contiguous, sequentially indexed memory blocks. Because addresses are consecutive, the CPU calculates any element location in O(1) time using: address = base + index * sizeof(element).',
        'We examine an integer array of size 5: [10, 20, 30, 40, 50] starting at base memory address 0x1000 with 4 bytes per 32-bit integer.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 40, 50],
          highlighted: [0],
          pointers: [{ index: 0, label: 'base (0x1000)' }],
        },
      },
      insightValues: [
        { label: 'Base Address', value: '0x1000' },
        { label: 'Element Size', value: '4 bytes' },
        { label: 'Array Length', value: '5' },
      ],
    },
    {
      id: 'arr-access',
      title: 'O(1) Direct Index Access',
      tag: 'VISIT',
      body: [
        'To read arr[2], the hardware evaluates 0x1000 + 2 * 4 = 0x1008 directly without traversing preceding elements.',
        'Direct mathematical address computation guarantees O(1) lookup speed regardless of whether the array holds 5 or 50,000,000 elements.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 40, 50],
          highlighted: [2],
          pointers: [{ index: 2, label: 'arr[2] = 30' }],
        },
      },
      insightValues: [
        { label: 'Requested Index', value: '2' },
        { label: 'Offset Computed', value: '+8 bytes (0x1008)', highlight: true },
        { label: 'Value Retrieved', value: '30' },
      ],
    },
    {
      id: 'arr-insert-req',
      title: 'Insertion: Shift Right Requirement',
      tag: 'MOVE',
      body: [
        'Suppose we want to insert value 99 at index 2. Because arrays are contiguous, we cannot overwrite slot 2 without losing value 30.',
        'We must make room by shifting all elements from index 2 onward one position to the right.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 40, 50],
          highlighted: [2, 3, 4],
          pointers: [{ index: 2, label: 'insert 99 here' }],
        },
      },
      insightValues: [
        { label: 'Target Index', value: '2' },
        { label: 'Elements to Shift', value: '3 elements (30, 40, 50)' },
      ],
    },
    {
      id: 'arr-shift-step',
      title: 'Shifting Elements 50, 40, 30 Rightward',
      tag: 'MOVE',
      body: [
        'Iterating from back to front, arr[4] (50) shifts into index 5, arr[3] (40) shifts into index 4, and arr[2] (30) shifts into index 3.',
        'Back-to-front iteration prevents newly shifted values from overwriting unshifted neighbors.',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 0, 30, 40, 50],
          highlighted: [2],
          pointers: [{ index: 2, label: 'vacant slot' }],
        },
      },
      insightValues: [
        { label: 'Shift Operations', value: '3 moves' },
        { label: 'Vacated Index', value: '2' },
      ],
    },
    {
      id: 'arr-write',
      title: 'In-Place Write: Insert 99',
      tag: 'SWAP',
      body: [
        'With slot 2 safely vacated, we write 99 into arr[2]. The array becomes [10, 20, 99, 30, 40, 50].',
        'In the worst case (inserting at index 0), every single element must be shifted, requiring O(n) operations.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 99, 30, 40, 50],
          highlighted: [2],
          pointers: [{ index: 2, label: 'arr[2] = 99' }],
        },
      },
      insightValues: [
        { label: 'Inserted Value', value: '99', highlight: true },
        { label: 'New Size', value: '6' },
        { label: 'Insert Cost', value: 'O(n) time' },
      ],
    },
    {
      id: 'arr-delete-req',
      title: 'Deletion: Removing Element at Index 1',
      tag: 'VISIT',
      body: [
        'Next, we delete element 20 at index 1. Removing an element leaves an illegal gap in contiguous memory.',
        'To maintain contiguous sequencing, all elements to the right of index 1 must shift leftward by one slot.',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 99, 30, 40, 50],
          highlighted: [1],
          pointers: [{ index: 1, label: 'remove 20' }],
        },
      },
      insightValues: [
        { label: 'Delete Index', value: '1' },
        { label: 'Value Removed', value: '20' },
      ],
    },
    {
      id: 'arr-shift-left',
      title: 'Shifting Elements Leftward',
      tag: 'MOVE',
      body: [
        'Values 99, 30, 40, 50 shift into indices 1, 2, 3, 4 respectively. The final array becomes [10, 99, 30, 40, 50].',
        'Just like insertion, deletion from an arbitrary index runs in O(n) time due to element rearrangement.',
      ],
      pseudoLines: [11, 12],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 99, 30, 40, 50],
          highlighted: [1, 2, 3, 4],
          pointers: [{ index: 1, label: 'new arr[1] = 99' }],
        },
      },
      insightValues: [
        { label: 'Elements Shifted', value: '4 moves' },
        { label: 'Updated Size', value: '5' },
      ],
    },
    {
      id: 'arr-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'Arrays provide instant O(1) random access and cache locality, but pay an O(n) penalty for arbitrary insertions and deletions.',
        'Common Pitfall: Off-by-one errors when accessing arr[length] instead of arr[length - 1], leading to dangerous out-of-bounds memory corruption or crashes.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 99, 30, 40, 50],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Read by Index', value: 'O(1) time' },
        { label: 'Insert / Delete', value: 'O(n) time' },
        { label: 'Space Complexity', value: 'O(n) contiguous', highlight: true },
      ],
    },
  ],
};

// ── 2. DYNAMIC ARRAYS ────────────────────────────────────────────────────────
const dynamicArrays: LessonDef = {
  id: 'dynamic-arrays',
  chapterId: 2,
  lessonIdx: 2,
  totalInChapter: 10,
  title: 'Dynamic Arrays',
  insightLabel: 'Capacity vs Size & Amortized Cost',
  pseudocode: [
    'class DynamicArray:',
    '    capacity = 2, size = 0',
    '    data = allocate(capacity)',
    '',
    '    append(val):',
    '        if size == capacity:',
    '            resize(capacity * 2) // doubling',
    '        data[size] = val',
    '        size++',
    '',
    '    resize(newCapacity):',
    '        newData = allocate(newCapacity)',
    '        copy(data, newData)',
    '        data = newData; capacity = newCapacity',
  ],
  steps: [
    {
      id: 'dyn-setup',
      title: 'Goal & Sample Input: Initial Capacity 2',
      tag: 'SETUP',
      body: [
        'Fixed arrays cannot grow once allocated. A Dynamic Array (vector, ArrayList) automatically resizes its backing buffer when capacity is exceeded.',
        'We begin with capacity = 2 containing two elements [10, 20]. Current size = 2.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20],
          highlighted: [0, 1],
          pointers: [{ index: 1, label: 'size = 2' }],
        },
      },
      insightValues: [
        { label: 'Size', value: '2' },
        { label: 'Capacity', value: '2' },
        { label: 'Buffer Fullness', value: '100%', highlight: true },
      ],
    },
    {
      id: 'dyn-check-full',
      title: 'Append 30: Capacity Limit Reached',
      tag: 'COMPARE',
      body: [
        'We call append(30). The check if size == capacity evaluates true (2 == 2). The existing contiguous memory block has no room left.',
        'The dynamic array must resize before accepting the new element.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20],
          highlighted: [1],
          pointers: [{ index: 1, label: 'overflow!' }],
        },
      },
      insightValues: [
        { label: 'Size == Capacity', value: 'true (2 == 2)' },
        { label: 'Action Required', value: 'Resize (geometric doubling)' },
      ],
    },
    {
      id: 'dyn-resize-4',
      title: 'Geometric Doubling to Capacity 4',
      tag: 'MOVE',
      body: [
        'The allocator requests a new memory block of double the size: capacity = 2 * 2 = 4. Elements [10, 20] are copied to the new block, and old memory is freed.',
        'Doubling geometrically ensures that costly O(n) reallocations happen exponentially less often.',
      ],
      pseudoLines: [11, 12, 13, 14],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 0, 0],
          highlighted: [0, 1],
          pointers: [{ index: 1, label: 'copied' }],
        },
      },
      insightValues: [
        { label: 'New Capacity', value: '4', highlight: true },
        { label: 'Elements Copied', value: '2' },
        { label: 'Free Slots', value: '2' },
      ],
    },
    {
      id: 'dyn-insert-30',
      title: 'Insert 30 into Vacant Slot',
      tag: 'PUSH',
      body: [
        'With capacity 4 available, 30 is written directly into data[2]. Size increments to 3.',
        'One free slot remains at index 3 for future insertions.',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 0],
          highlighted: [2],
          pointers: [{ index: 2, label: 'data[2] = 30' }],
        },
      },
      insightValues: [
        { label: 'Size', value: '3' },
        { label: 'Capacity', value: '4' },
        { label: 'Available Slots', value: '1' },
      ],
    },
    {
      id: 'dyn-insert-40',
      title: 'Append 40: Fast O(1) Path',
      tag: 'PUSH',
      body: [
        'We call append(40). Since size (3) < capacity (4), no resizing occurs. 40 is written to data[3] in a single memory write.',
        'This represents the fast common path of dynamic arrays.',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 40],
          highlighted: [3],
          pointers: [{ index: 3, label: 'data[3] = 40' }],
        },
      },
      insightValues: [
        { label: 'Size', value: '4' },
        { label: 'Capacity', value: '4' },
        { label: 'Operation Cost', value: 'O(1) time', highlight: true },
      ],
    },
    {
      id: 'dyn-check-full-2',
      title: 'Append 50: Buffer Full Again',
      tag: 'COMPARE',
      body: [
        'Appending 50 triggers size == capacity once more (4 == 4).',
        'Capacity must double again: from 4 to 8.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 40],
          highlighted: [3],
          pointers: [{ index: 3, label: 'capacity reached' }],
        },
      },
      insightValues: [
        { label: 'Current Capacity', value: '4' },
        { label: 'Target Capacity', value: '8' },
      ],
    },
    {
      id: 'dyn-resize-8',
      title: 'Doubling to Capacity 8 & Appending 50',
      tag: 'MOVE',
      body: [
        'A block of 8 slots is allocated. The 4 existing values are copied, and 50 is inserted at index 4.',
        'The array now has size = 5 and capacity = 8, with 3 open slots remaining.',
      ],
      pseudoLines: [8, 9, 11, 12, 13, 14],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 40, 50, 0, 0, 0],
          highlighted: [4],
          pointers: [{ index: 4, label: 'data[4] = 50' }],
        },
      },
      insightValues: [
        { label: 'Size', value: '5' },
        { label: 'Capacity', value: '8', highlight: true },
        { label: 'Free Capacity', value: '3 slots' },
      ],
    },
    {
      id: 'dyn-done',
      title: 'Result & Amortized O(1) Analysis',
      tag: 'DONE',
      body: [
        'Although resizing takes O(n) time, doubling the capacity means n insertions only trigger log(n) resizes. Averaged over all operations, append costs O(1) amortized time.',
        'Common Pitfall: Growing capacity linearly (e.g. capacity += 10) instead of geometrically degrades total insertion time to disastrous O(n^2).',
      ],
      pseudoLines: [5, 6, 8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [10, 20, 30, 40, 50, 0, 0, 0],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Amortized Append', value: 'O(1) time', highlight: true },
        { label: 'Worst-Case Append', value: 'O(n) time' },
        { label: 'Lookup Time', value: 'O(1) time' },
      ],
    },
  ],
};

// ── 3. TWO POINTERS ──────────────────────────────────────────────────────────
const twoPointers: LessonDef = {
  id: 'two-pointers',
  chapterId: 2,
  lessonIdx: 3,
  totalInChapter: 10,
  title: 'Two Pointers',
  insightLabel: 'Pointer Convergence',
  pseudocode: [
    'function twoSumSorted(arr, target):',
    '    left = 0, right = arr.length - 1',
    '    while left < right:',
    '        current_sum = arr[left] + arr[right]',
    '        if current_sum == target:',
    '            return (left, right)',
    '        else if current_sum < target:',
    '            left++ // need larger sum',
    '        else:',
    '            right-- // need smaller sum',
    '    return null',
  ],
  steps: [
    {
      id: 'tp-setup',
      title: 'Goal & Sample Input: Sorted Two-Sum',
      tag: 'SETUP',
      body: [
        'Given a sorted array of numbers, find two numbers whose sum equals a given target. Brute force nested loops require O(n^2) comparisons.',
        'We run the two-pointer technique on sorted array [2, 7, 11, 15, 19, 28] with target sum = 26.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [0, 5],
          pointers: [
            { index: 0, label: 'left (0)' },
            { index: 5, label: 'right (5)' },
          ],
        },
      },
      insightValues: [
        { label: 'Target Sum', value: '26' },
        { label: 'Left Pointer', value: 'arr[0] = 2' },
        { label: 'Right Pointer', value: 'arr[5] = 28' },
      ],
    },
    {
      id: 'tp-compare-1',
      title: 'Iteration 1: Sum = 2 + 28 = 30',
      tag: 'COMPARE',
      body: [
        'Calculate current_sum = arr[left] + arr[right] = 2 + 28 = 30.',
        'We compare 30 with target 26. Since 30 > 26, the sum is too large.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [0, 5],
          pointers: [
            { index: 0, label: 'left' },
            { index: 5, label: 'right' },
          ],
        },
      },
      insightValues: [
        { label: 'Sum Computed', value: '30' },
        { label: 'Target', value: '26' },
        { label: 'Status', value: '30 > 26 (Too Large)', highlight: true },
      ],
    },
    {
      id: 'tp-move-right',
      title: 'Decrement Right: 30 > 26',
      tag: 'MOVE',
      body: [
        'Because the array is sorted, pairing arr[5] (28) with any other element would produce an even larger sum. Thus, 28 can never be part of the solution.',
        'We safely eliminate index 5 and decrement right to 4 (value 19).',
      ],
      pseudoLines: [9, 10],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [0, 4],
          pointers: [
            { index: 0, label: 'left (0)' },
            { index: 4, label: 'right (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'New Right', value: 'index 4 (val 19)' },
        { label: 'Left', value: 'index 0 (val 2)' },
      ],
    },
    {
      id: 'tp-compare-2',
      title: 'Iteration 2: Sum = 2 + 19 = 21',
      tag: 'COMPARE',
      body: [
        'Calculate current_sum = arr[left] + arr[right] = 2 + 19 = 21.',
        'Comparing 21 with target 26: 21 < 26. The sum is too small.',
      ],
      pseudoLines: [3, 4, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [0, 4],
          pointers: [
            { index: 0, label: 'left' },
            { index: 4, label: 'right' },
          ],
        },
      },
      insightValues: [
        { label: 'Sum Computed', value: '21' },
        { label: 'Target', value: '26' },
        { label: 'Status', value: '21 < 26 (Too Small)', highlight: true },
      ],
    },
    {
      id: 'tp-move-left',
      title: 'Increment Left: 21 < 26',
      tag: 'MOVE',
      body: [
        'Pairing arr[0] (2) with any remaining element cannot reach 26 because arr[4] is the largest candidate remaining.',
        'We eliminate index 0 and advance left to 1 (value 7).',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [1, 4],
          pointers: [
            { index: 1, label: 'left (1)' },
            { index: 4, label: 'right (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'New Left', value: 'index 1 (val 7)' },
        { label: 'Right', value: 'index 4 (val 19)' },
      ],
    },
    {
      id: 'tp-compare-3',
      title: 'Iteration 3: Sum = 7 + 19 = 26',
      tag: 'COMPARE',
      body: [
        'Calculate current_sum = arr[1] + arr[4] = 7 + 19 = 26.',
        '26 == 26! The current sum matches our target exactly.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [1, 4],
          pointers: [
            { index: 1, label: '7' },
            { index: 4, label: '19' },
          ],
        },
      },
      insightValues: [
        { label: 'Sum Computed', value: '26' },
        { label: 'Target', value: '26' },
        { label: 'Match', value: 'Exact Match!', highlight: true },
      ],
    },
    {
      id: 'tp-found',
      title: 'Target Pair Found at Indices (1, 4)',
      tag: 'FOUND',
      body: [
        'We return indices (1, 4) with values 7 and 19. The algorithm terminates without scanning remaining elements.',
        'Every step eliminated one element from consideration, making this solution strictly linear.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [1, 4],
          pointers: [
            { index: 1, label: 'arr[1] = 7' },
            { index: 4, label: 'arr[4] = 19' },
          ],
        },
      },
      insightValues: [
        { label: 'Solution Pair', value: '(7, 19)', highlight: true },
        { label: 'Indices', value: '(1, 4)' },
        { label: 'Total Iterations', value: '3' },
      ],
    },
    {
      id: 'tp-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'The two-pointer technique achieves O(n) time complexity and O(1) auxiliary space, drastically outperforming brute force O(n^2).',
        'Common Pitfall: Attempting to use two pointers converging from both ends on an unsorted array; sorting first (O(n log n)) is strictly required.',
      ],
      pseudoLines: [1, 2, 5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 7, 11, 15, 19, 28],
          highlighted: [1, 4],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)', highlight: true },
        { label: 'Space Complexity', value: 'O(1) auxiliary' },
        { label: 'Precondition', value: 'Array must be sorted' },
      ],
    },
  ],
};

// ── 4. SLIDING WINDOW ────────────────────────────────────────────────────────
const slidingWindow: LessonDef = {
  id: 'sliding-window',
  chapterId: 2,
  lessonIdx: 4,
  totalInChapter: 10,
  title: 'Sliding Window',
  insightLabel: 'Window Sum & Maximum',
  pseudocode: [
    'function maxSubarraySum(arr, k):',
    '    window_sum = sum(arr[0..k-1])',
    '    max_sum = window_sum',
    '    for i = k to arr.length - 1:',
    '        window_sum += arr[i] - arr[i - k]',
    '        max_sum = max(max_sum, window_sum)',
    '    return max_sum',
  ],
  steps: [
    {
      id: 'sw-setup',
      title: 'Goal & Sample Input: Subarray of Size k = 3',
      tag: 'SETUP',
      body: [
        'Given array [2, 1, 5, 1, 3, 2], find the contiguous subarray of fixed size k = 3 that yields the maximum sum.',
        'Brute force recalculates each 3-element sum from scratch taking O(n * k). The sliding window slides by adding the incoming element and subtracting the outgoing element in O(1) per step.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [0, 1, 2],
          pointers: [
            { index: 0, label: 'L' },
            { index: 2, label: 'R (k=3)' },
          ],
        },
      },
      insightValues: [
        { label: 'Window Size (k)', value: '3' },
        { label: 'Array Length', value: '6' },
        { label: 'Algorithm', value: 'O(n) Sliding Window' },
      ],
    },
    {
      id: 'sw-window-1',
      title: 'Compute Initial Window (0..2)',
      tag: 'SETUP',
      body: [
        'Sum the first 3 elements: arr[0] + arr[1] + arr[2] = 2 + 1 + 5 = 8.',
        'Initialize max_sum = 8. The window spans indices [0..2].',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [0, 1, 2],
          pointers: [
            { index: 0, label: 'L (0)' },
            { index: 2, label: 'R (2)' },
          ],
        },
      },
      insightValues: [
        { label: 'Current Window', value: '[2, 1, 5]' },
        { label: 'Window Sum', value: '8', highlight: true },
        { label: 'Max Sum So Far', value: '8' },
      ],
    },
    {
      id: 'sw-slide-1',
      title: 'Slide Window to (1..3): -2 + 1',
      tag: 'MOVE',
      body: [
        'Slide window one position right: subtract outgoing element arr[0] (2) and add incoming element arr[3] (1).',
        'New window_sum = 8 - 2 + 1 = 7. Window is now [1, 5, 1].',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [1, 2, 3],
          pointers: [
            { index: 1, label: 'L (1)' },
            { index: 3, label: 'R (3)' },
          ],
        },
      },
      insightValues: [
        { label: 'Outgoing', value: '-2 (arr[0])' },
        { label: 'Incoming', value: '+1 (arr[3])' },
        { label: 'New Sum', value: '7' },
      ],
    },
    {
      id: 'sw-compare-1',
      title: 'Compare Sum: 7 vs Max 8',
      tag: 'COMPARE',
      body: [
        'Evaluate max(8, 7) = 8. Current sum 7 is less than max_sum 8.',
        'max_sum remains 8. Window continues forward.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [1, 2, 3],
          pointers: [
            { index: 1, label: 'L' },
            { index: 3, label: 'R' },
          ],
        },
      },
      insightValues: [
        { label: 'Window Sum', value: '7' },
        { label: 'Max Sum', value: '8', highlight: true },
        { label: 'Updated?', value: 'No' },
      ],
    },
    {
      id: 'sw-slide-2',
      title: 'Slide Window to (2..4): -1 + 3',
      tag: 'MOVE',
      body: [
        'Subtract outgoing arr[1] (1) and add incoming arr[4] (3).',
        'New window_sum = 7 - 1 + 3 = 9. Window is now [5, 1, 3].',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [2, 3, 4],
          pointers: [
            { index: 2, label: 'L (2)' },
            { index: 4, label: 'R (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Outgoing', value: '-1 (arr[1])' },
        { label: 'Incoming', value: '+3 (arr[4])' },
        { label: 'New Sum', value: '9' },
      ],
    },
    {
      id: 'sw-compare-2',
      title: 'New Maximum Found: 9 > 8',
      tag: 'COMPARE',
      body: [
        'Evaluate max(8, 9) = 9. Current sum 9 exceeds previous max 8!',
        'We update max_sum = 9. The optimal window candidate is [5, 1, 3].',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [2, 3, 4],
          pointers: [
            { index: 2, label: 'L (max start)' },
            { index: 4, label: 'R' },
          ],
        },
      },
      insightValues: [
        { label: 'Previous Max', value: '8' },
        { label: 'New Max Sum', value: '9', highlight: true },
        { label: 'Optimal Window', value: '[5, 1, 3]' },
      ],
    },
    {
      id: 'sw-slide-3',
      title: 'Slide Window to (3..5): -5 + 2',
      tag: 'MOVE',
      body: [
        'Final shift: subtract outgoing arr[2] (5) and add incoming arr[5] (2).',
        'New window_sum = 9 - 5 + 2 = 6. Comparing 6 with max 9 leaves max_sum = 9.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [3, 4, 5],
          pointers: [
            { index: 3, label: 'L (3)' },
            { index: 5, label: 'R (5)' },
          ],
        },
      },
      insightValues: [
        { label: 'Final Window Sum', value: '6' },
        { label: 'Global Max Sum', value: '9' },
      ],
    },
    {
      id: 'sw-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Maximum subarray sum of size k = 3 is 9 (subarray [5, 1, 3]). The sliding window processed all n elements in exactly O(n) runtime and O(1) space.',
        'Common Pitfall: Recomputing the sum of all k elements on each iteration, which degrades performance to O(n * k).',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 5, 1, 3, 2],
          highlighted: [2, 3, 4],
          pointers: [{ index: 3, label: 'max sum = 9' }],
        },
      },
      insightValues: [
        { label: 'Max Subarray Sum', value: '9', highlight: true },
        { label: 'Subarray', value: '[5, 1, 3]' },
        { label: 'Time Complexity', value: 'O(n)' },
      ],
    },
  ],
};

// ── 5. PREFIX SUMS ───────────────────────────────────────────────────────────
const prefixSums: LessonDef = {
  id: 'prefix-sums',
  chapterId: 2,
  lessonIdx: 5,
  totalInChapter: 10,
  title: 'Prefix Sums',
  insightLabel: 'Cumulative Sum Table',
  pseudocode: [
    'function buildPrefix(arr):',
    '    P = new Array(arr.length)',
    '    P[0] = arr[0]',
    '    for i = 1 to arr.length - 1:',
    '        P[i] = P[i - 1] + arr[i]',
    '    return P',
    '',
    'function rangeSum(P, left, right):',
    '    if left == 0: return P[right]',
    '    return P[right] - P[left - 1]',
  ],
  steps: [
    {
      id: 'ps-setup',
      title: 'Goal & Sample Input: Range Sum Queries',
      tag: 'SETUP',
      body: [
        'Answering frequent range sum queries sum(L..R) on an array naively costs O(n) per query. Prefix sums precompute cumulative totals in O(n) once, allowing every future range query to run in instant O(1) time.',
        'We use array A = [3, 1, 4, 1, 5, 9, 2] and will query the range sum of indices 2 through 5.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 1, 4, 1, 5, 9, 2],
          highlighted: [0],
          pointers: [{ index: 0, label: 'A[0]' }],
        },
      },
      insightValues: [
        { label: 'Array Length (n)', value: '7' },
        { label: 'Query Goal', value: 'sum(A[2..5])' },
        { label: 'Query Cost', value: 'O(1) with Prefix Table' },
      ],
    },
    {
      id: 'ps-base',
      title: 'Base Case: P[0] = A[0] = 3',
      tag: 'VISIT',
      body: [
        'Initialize P[0] = A[0] = 3. The prefix sum of a single element is the element itself.',
      ],
      pseudoLines: [3],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 0, 0, 0, 0, 0, 0],
          highlighted: [0],
          pointers: [{ index: 0, label: 'P[0] = 3' }],
        },
      },
      insightValues: [
        { label: 'P[0]', value: '3' },
        { label: 'Formula', value: 'P[0] = A[0]' },
      ],
    },
    {
      id: 'ps-build-1-2',
      title: 'Build Indices 1 and 2: P[1]=4, P[2]=8',
      tag: 'VISIT',
      body: [
        'Compute P[1] = P[0] + A[1] = 3 + 1 = 4.',
        'Compute P[2] = P[1] + A[2] = 4 + 4 = 8. Each entry adds the current array element to the running total.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 4, 8, 0, 0, 0, 0],
          highlighted: [1, 2],
          pointers: [{ index: 2, label: 'P[2] = 8' }],
        },
      },
      insightValues: [
        { label: 'P[1]', value: '3 + 1 = 4' },
        { label: 'P[2]', value: '4 + 4 = 8' },
      ],
    },
    {
      id: 'ps-build-3-4',
      title: 'Build Indices 3 and 4: P[3]=9, P[4]=14',
      tag: 'VISIT',
      body: [
        'Compute P[3] = P[2] + A[3] = 8 + 1 = 9.',
        'Compute P[4] = P[3] + A[4] = 9 + 5 = 14.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 4, 8, 9, 14, 0, 0],
          highlighted: [3, 4],
          pointers: [{ index: 4, label: 'P[4] = 14' }],
        },
      },
      insightValues: [
        { label: 'P[3]', value: '8 + 1 = 9' },
        { label: 'P[4]', value: '9 + 5 = 14' },
      ],
    },
    {
      id: 'ps-build-complete',
      title: 'Complete Table: P[5]=23, P[6]=25',
      tag: 'VISIT',
      body: [
        'Compute P[5] = 14 + 9 = 23, and P[6] = 23 + 2 = 25.',
        'The full prefix sum array P = [3, 4, 8, 9, 14, 23, 25] is now complete.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 4, 8, 9, 14, 23, 25],
          highlighted: [5, 6],
          pointers: [{ index: 6, label: 'P[6] = 25' }],
        },
      },
      insightValues: [
        { label: 'P[5]', value: '23' },
        { label: 'P[6] (Total Sum)', value: '25', highlight: true },
      ],
    },
    {
      id: 'ps-query-formulate',
      title: 'Formulating Range Query: sum(2..5)',
      tag: 'COMPARE',
      body: [
        'To find sum of elements A[2..5] ([4, 1, 5, 9]), we observe that P[5] contains sum(A[0..5]), and P[1] contains sum(A[0..1]).',
        'Subtracting the unused prefix yields: rangeSum(2, 5) = P[5] - P[1].',
      ],
      pseudoLines: [8, 9, 10],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 4, 8, 9, 14, 23, 25],
          highlighted: [1, 5],
          pointers: [
            { index: 1, label: 'P[1] = 4 (subtract)' },
            { index: 5, label: 'P[5] = 23 (total)' },
          ],
        },
      },
      insightValues: [
        { label: 'Range', value: 'A[2..5]' },
        { label: 'Formula', value: 'P[5] - P[1]', highlight: true },
      ],
    },
    {
      id: 'ps-query-calc',
      title: 'O(1) Evaluation: 23 - 4 = 19',
      tag: 'FOUND',
      body: [
        'Calculate P[5] - P[1] = 23 - 4 = 19.',
        'Verification: 4 + 1 + 5 + 9 = 19. The result is computed instantly in a single arithmetic subtraction.',
      ],
      pseudoLines: [10],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 4, 8, 9, 14, 23, 25],
          highlighted: [1, 5],
          pointers: [{ index: 5, label: 'Result = 19' }],
        },
      },
      insightValues: [
        { label: 'P[5]', value: '23' },
        { label: 'P[1]', value: '4' },
        { label: 'Range Sum Result', value: '19', highlight: true },
      ],
    },
    {
      id: 'ps-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'Prefix sums transform range sum queries from O(n) into O(1), making it ideal for workloads with frequent queries on static data.',
        'Common Pitfall: Subtracting P[left] instead of P[left - 1], which incorrectly excludes A[left] from the computed range sum.',
      ],
      pseudoLines: [8, 9, 10],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 4, 8, 9, 14, 23, 25],
          highlighted: [2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Preprocessing Time', value: 'O(n)' },
        { label: 'Per Query Time', value: 'O(1)', highlight: true },
        { label: 'Auxiliary Space', value: 'O(n)' },
      ],
    },
  ],
};

// ── 6. STRING MANIPULATION ───────────────────────────────────────────────────
const stringManipulation: LessonDef = {
  id: 'string-manipulation',
  chapterId: 2,
  lessonIdx: 6,
  totalInChapter: 10,
  title: 'String Manipulation',
  insightLabel: 'Character Array Pointers',
  pseudocode: [
    'function reverseString(s):',
    '    chars = s.toCharArray()',
    '    left = 0, right = chars.length - 1',
    '    while left < right:',
    '        temp = chars[left]',
    '        chars[left] = chars[right]',
    '        chars[right] = temp',
    '        left++; right--',
    '    return new String(chars)',
  ],
  steps: [
    {
      id: 'str-setup',
      title: 'Goal & Sample Input: In-Place Reversal',
      tag: 'SETUP',
      body: [
        'Strings are contiguous character arrays. Reversing a string in-place with two pointers swaps characters from the outside inward until pointers meet.',
        'We reverse character array [\'H\', \'E\', \'L\', \'L\', \'O\'] with pointers left = 0 and right = 4.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: ['H', 'E', 'L', 'L', 'O'],
          highlighted: [0, 4],
          pointers: [
            { index: 0, label: 'left (0)' },
            { index: 4, label: 'right (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Input String', value: '"HELLO"' },
        { label: 'Left Char', value: '\'H\'' },
        { label: 'Right Char', value: '\'O\'' },
      ],
    },
    {
      id: 'str-compare-1',
      title: 'Iteration 1: Inspect chars[0] and chars[4]',
      tag: 'COMPARE',
      body: [
        'left = 0 (\'H\'), right = 4 (\'O\'). Since left < right (0 < 4), we prepare to swap outer characters.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: ['H', 'E', 'L', 'L', 'O'],
          highlighted: [0, 4],
          pointers: [
            { index: 0, label: 'swap \'H\'' },
            { index: 4, label: 'swap \'O\'' },
          ],
        },
      },
      insightValues: [
        { label: 'left < right', value: '0 < 4 (true)' },
        { label: 'Temp Value', value: '\'H\'' },
      ],
    },
    {
      id: 'str-swap-1',
      title: 'Swap Outer Pair: [\'O\', \'E\', \'L\', \'L\', \'H\']',
      tag: 'SWAP',
      body: [
        'Execute swap: chars[0] becomes \'O\', and chars[4] becomes \'H\'.',
        'Advance pointers: left increments to 1, right decrements to 3.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: ['O', 'E', 'L', 'L', 'H'],
          highlighted: [0, 4],
          pointers: [
            { index: 1, label: 'left (1)' },
            { index: 3, label: 'right (3)' },
          ],
        },
      },
      insightValues: [
        { label: 'Array State', value: '[\'O\', \'E\', \'L\', \'L\', \'H\']', highlight: true },
        { label: 'New Left', value: '1 (\'E\')' },
        { label: 'New Right', value: '3 (\'L\')' },
      ],
    },
    {
      id: 'str-compare-2',
      title: 'Iteration 2: Inspect chars[1] and chars[3]',
      tag: 'COMPARE',
      body: [
        'left = 1 (\'E\'), right = 3 (\'L\'). Since 1 < 3, we execute the second swap.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: ['O', 'E', 'L', 'L', 'H'],
          highlighted: [1, 3],
          pointers: [
            { index: 1, label: 'swap \'E\'' },
            { index: 3, label: 'swap \'L\'' },
          ],
        },
      },
      insightValues: [
        { label: 'left < right', value: '1 < 3 (true)' },
        { label: 'Chars to Swap', value: '\'E\' <-> \'L\'' },
      ],
    },
    {
      id: 'str-swap-2',
      title: 'Swap Inner Pair: [\'O\', \'L\', \'L\', \'E\', \'H\']',
      tag: 'SWAP',
      body: [
        'Execute swap: chars[1] becomes \'L\', and chars[3] becomes \'E\'.',
        'Pointers advance: left increments to 2, right decrements to 2.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: ['O', 'L', 'L', 'E', 'H'],
          highlighted: [1, 3],
          pointers: [{ index: 2, label: 'left == right (2)' }],
        },
      },
      insightValues: [
        { label: 'Array State', value: '[\'O\', \'L\', \'L\', \'E\', \'H\']', highlight: true },
        { label: 'Left == Right', value: 'index 2' },
      ],
    },
    {
      id: 'str-terminate',
      title: 'Pointer Meeting: Loop Terminates',
      tag: 'VISIT',
      body: [
        'left == right == 2. Center character \'L\' is already in its final position.',
        'The condition left < right evaluates false, cleanly terminating the loop in exactly 2 swap operations (n / 2).',
      ],
      pseudoLines: [4, 9],
      diagramState: {
        type: 'array',
        data: {
          values: ['O', 'L', 'L', 'E', 'H'],
          highlighted: [2],
          pointers: [{ index: 2, label: 'center \'L\'' }],
        },
      },
      insightValues: [
        { label: 'Loop Condition', value: '2 < 2 (false)' },
        { label: 'Swaps Executed', value: '2' },
      ],
    },
    {
      id: 'str-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'The reversed string is "OLLEH". In-place two-pointer traversal achieves O(n) runtime and O(1) auxiliary space.',
        'Common Pitfall: In immutable string languages (Java, Python, JS), repeated string concatenation inside a loop creates a new string each iteration, degrading performance to O(n^2). Always use mutable character arrays or StringBuilder.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'array',
        data: {
          values: ['O', 'L', 'L', 'E', 'H'],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Final Output', value: '"OLLEH"', highlight: true },
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(1) in-place' },
      ],
    },
  ],
};

// ── 7. ANAGRAMS & HASHING ────────────────────────────────────────────────────
const anagramsHashing: LessonDef = {
  id: 'anagrams-hashing',
  chapterId: 2,
  lessonIdx: 7,
  totalInChapter: 10,
  title: 'Anagrams & Hashing',
  insightLabel: 'Character Frequency Vector',
  pseudocode: [
    'function isAnagram(s, t):',
    '    if s.length != t.length: return false',
    '    counts = new int[26] // frequency vector',
    '    for char in s:',
    '        counts[char - \'a\']++',
    '    for char in t:',
    '        counts[char - \'a\']--',
    '        if counts[char - \'a\'] < 0: return false',
    '    return true',
  ],
  steps: [
    {
      id: 'ana-setup',
      title: 'Goal & Sample Input: Multiset Matching',
      tag: 'SETUP',
      body: [
        'Two strings are anagrams if they contain identical characters with exact matching frequencies in any order.',
        'We determine if s = "LISTEN" and t = "SILENT" are anagrams using a fixed 26-element character frequency array.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: ['L', 'I', 'S', 'T', 'E', 'N'],
          highlighted: [0, 1, 2, 3, 4, 5],
          pointers: [{ index: 0, label: 's = "LISTEN"' }],
        },
      },
      insightValues: [
        { label: 'String s', value: '"LISTEN"' },
        { label: 'String t', value: '"SILENT"' },
        { label: 'Algorithm', value: 'Single Frequency Table' },
      ],
    },
    {
      id: 'ana-len-check',
      title: 'Length Validation: 6 == 6',
      tag: 'COMPARE',
      body: [
        'First validate s.length == t.length. Both strings have length 6.',
        'If lengths differed, we could immediately return false in O(1) time.',
      ],
      pseudoLines: [2],
      diagramState: {
        type: 'array',
        data: {
          values: ['S', 'I', 'L', 'E', 'N', 'T'],
          highlighted: [0, 1, 2, 3, 4, 5],
          pointers: [{ index: 0, label: 't = "SILENT"' }],
        },
      },
      insightValues: [
        { label: 's.length', value: '6' },
        { label: 't.length', value: '6' },
        { label: 'Length Match', value: 'Valid (both 6)', highlight: true },
      ],
    },
    {
      id: 'ana-count-s',
      title: 'Increment Frequencies for String s',
      tag: 'VISIT',
      body: [
        'Iterate through "LISTEN": increment counts for characters E, I, L, N, S, T.',
        'Each of these 6 characters receives frequency count +1 in our frequency vector.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 1, 1, 1, 1, 1],
          highlighted: [0, 1, 2, 3, 4, 5],
          pointers: [{ index: 0, label: 'E:1, I:1, L:1, N:1, S:1, T:1' }],
        },
      },
      insightValues: [
        { label: 'Unique Letters', value: '6' },
        { label: 'Frequencies', value: 'All set to 1' },
      ],
    },
    {
      id: 'ana-decr-part1',
      title: 'Decrement for t: Process \'S\', \'I\', \'L\'',
      tag: 'VISIT',
      body: [
        'Process first 3 characters of "SILENT": \'S\', \'I\', and \'L\'.',
        'Subtract 1 for each: counts for S, I, and L drop from 1 back to 0. None drop below 0.',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 0, 0, 1, 0, 1],
          highlighted: [1, 2, 4],
          pointers: [{ index: 1, label: 'S, I, L back to 0' }],
        },
      },
      insightValues: [
        { label: 'Processed Chars', value: '\'S\', \'I\', \'L\'' },
        { label: 'Zeroed Slots', value: '3' },
      ],
    },
    {
      id: 'ana-decr-part2',
      title: 'Decrement for t: Process \'E\', \'N\', \'T\'',
      tag: 'VISIT',
      body: [
        'Process remaining characters of "SILENT": \'E\', \'N\', and \'T\'.',
        'Subtract 1 for each: counts for E, N, and T drop from 1 back to 0.',
      ],
      pseudoLines: [6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 0, 0, 0, 0],
          highlighted: [0, 3, 5],
          pointers: [{ index: 0, label: 'E, N, T back to 0' }],
        },
      },
      insightValues: [
        { label: 'Processed Chars', value: '\'E\', \'N\', \'T\'' },
        { label: 'All Slots', value: 'Zeroed' },
      ],
    },
    {
      id: 'ana-verify',
      title: 'Frequency Vector Verification: All Zeros',
      tag: 'COMPARE',
      body: [
        'Inspect the frequency table. Every single entry is exactly 0.',
        'Because no bucket became negative and lengths were equal, every letter in s matched an identical letter in t.',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 0, 0, 0, 0],
          highlighted: [0, 1, 2, 3, 4, 5],
          pointers: [{ index: 2, label: 'All counts == 0' }],
        },
      },
      insightValues: [
        { label: 'Non-zero counts', value: '0' },
        { label: 'Anagram Condition', value: 'Satisfied', highlight: true },
      ],
    },
    {
      id: 'ana-found',
      title: 'Anagram Confirmed: Return true',
      tag: 'FOUND',
      body: [
        'Return true. "LISTEN" and "SILENT" are valid anagrams.',
        'The single frequency vector avoids sorting both strings, achieving linear execution.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'array',
        data: {
          values: ['L', 'I', 'S', 'T', 'E', 'N'],
          highlighted: [0, 1, 2, 3, 4, 5],
          pointers: [{ index: 2, label: 'Anagram Match!' }],
        },
      },
      insightValues: [
        { label: 'Result', value: 'true (Valid Anagram)', highlight: true },
        { label: 'Time Complexity', value: 'O(n)' },
      ],
    },
    {
      id: 'ana-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Hashing with a fixed 26-slot integer array yields O(n) runtime and O(1) space (26 ints = 104 bytes). This is faster than sorting both strings (O(n log n)).',
        'Common Pitfall: Assuming input contains only lowercase English ASCII without checking for spaces, punctuation, or multi-byte Unicode characters.',
      ],
      pseudoLines: [1, 2, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 0, 0, 0, 0],
          highlighted: [0, 1, 2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Auxiliary Space', value: 'O(1) (26 buckets)', highlight: true },
        { label: 'Versus Sorting', value: 'O(n) vs O(n log n)' },
      ],
    },
  ],
};

// ── 8. BINARY SEARCH ON ARRAYS ───────────────────────────────────────────────
const binarySearchArrays: LessonDef = {
  id: 'binary-search-arrays',
  chapterId: 2,
  lessonIdx: 8,
  totalInChapter: 10,
  title: 'Binary Search on Arrays',
  insightLabel: 'Search Bounds & Midpoint',
  pseudocode: [
    'function binarySearch(arr, target):',
    '    lo = 0, hi = arr.length - 1',
    '    while lo <= hi:',
    '        mid = lo + (hi - lo) / 2',
    '        if arr[mid] == target:',
    '            return mid',
    '        else if arr[mid] < target:',
    '            lo = mid + 1 // search right',
    '        else:',
    '            hi = mid - 1 // search left',
    '    return -1',
  ],
  steps: [
    {
      id: 'bs-setup',
      title: 'Goal & Sample Input: Find Target 42',
      tag: 'SETUP',
      body: [
        'Binary search locates an element in a sorted array by halving the remaining search space at every step.',
        'We search for target = 42 in sorted 8-element array [4, 9, 15, 21, 34, 42, 57, 68]. Initial bounds: lo = 0, hi = 7.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 9, 15, 21, 34, 42, 57, 68],
          highlighted: [0, 7],
          pointers: [
            { index: 0, label: 'lo (0)' },
            { index: 7, label: 'hi (7)' },
          ],
        },
      },
      insightValues: [
        { label: 'Target', value: '42' },
        { label: 'Initial lo', value: '0' },
        { label: 'Initial hi', value: '7' },
        { label: 'Elements in Range', value: '8' },
      ],
    },
    {
      id: 'bs-iter1-compare',
      title: 'Iteration 1: mid = 3 (val 21) < 42',
      tag: 'COMPARE',
      body: [
        'Calculate midpoint: mid = 0 + (7 - 0) / 2 = 3. arr[3] = 21.',
        'Compare arr[mid] with target: 21 < 42. Target is strictly larger than the midpoint.',
      ],
      pseudoLines: [3, 4, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 9, 15, 21, 34, 42, 57, 68],
          highlighted: [3],
          pointers: [
            { index: 0, label: 'lo' },
            { index: 3, label: 'mid (21)' },
            { index: 7, label: 'hi' },
          ],
        },
      },
      insightValues: [
        { label: 'mid Index', value: '3' },
        { label: 'arr[mid]', value: '21' },
        { label: 'Status', value: '21 < 42 (Search Right)', highlight: true },
      ],
    },
    {
      id: 'bs-iter1-move',
      title: 'Halve Space: lo = mid + 1 = 4',
      tag: 'MOVE',
      body: [
        'Because the array is sorted, no element at index 0..3 can equal 42. We eliminate the entire left half.',
        'Set lo = mid + 1 = 4. Remaining candidates are indices [4..7].',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 9, 15, 21, 34, 42, 57, 68],
          highlighted: [4, 5, 6, 7],
          pointers: [
            { index: 4, label: 'lo (4)' },
            { index: 7, label: 'hi (7)' },
          ],
        },
      },
      insightValues: [
        { label: 'Eliminated', value: 'Indices 0..3 (4 elements)' },
        { label: 'Remaining', value: 'Indices 4..7 (4 elements)', highlight: true },
      ],
    },
    {
      id: 'bs-iter2-compare',
      title: 'Iteration 2: mid = 5 (val 42) == 42',
      tag: 'COMPARE',
      body: [
        'Calculate new midpoint: mid = 4 + (7 - 4) / 2 = 5. arr[5] = 42.',
        'Compare arr[5] with target: 42 == 42! Match found on the second comparison.',
      ],
      pseudoLines: [3, 4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 9, 15, 21, 34, 42, 57, 68],
          highlighted: [5],
          pointers: [
            { index: 4, label: 'lo' },
            { index: 5, label: 'mid (42)' },
            { index: 7, label: 'hi' },
          ],
        },
      },
      insightValues: [
        { label: 'mid Index', value: '5' },
        { label: 'arr[5]', value: '42' },
        { label: 'Status', value: 'Match Found!', highlight: true },
      ],
    },
    {
      id: 'bs-found',
      title: 'Target Found: Return Index 5',
      tag: 'FOUND',
      body: [
        'Target 42 is confirmed at index 5. The function returns 5.',
        'Out of 8 total elements, binary search inspected exactly 2 elements.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 9, 15, 21, 34, 42, 57, 68],
          highlighted: [5],
          pointers: [{ index: 5, label: 'arr[5] = 42' }],
        },
      },
      insightValues: [
        { label: 'Result Index', value: '5', highlight: true },
        { label: 'Total Comparisons', value: '2' },
        { label: 'Max Comparisons for n=8', value: '3 (log2(8))' },
      ],
    },
    {
      id: 'bs-efficiency',
      title: 'Logarithmic Halving Power',
      tag: 'VISIT',
      body: [
        'Each comparison divided the remaining candidate pool by 2: 8 -> 4 -> 2 -> 1.',
        'Even for an array with 1,000,000,000 items, binary search needs at most 30 comparisons.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 9, 15, 21, 34, 42, 57, 68],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'n = 8', value: '3 steps' },
        { label: 'n = 10^6', value: '20 steps' },
        { label: 'n = 10^9', value: '30 steps', highlight: true },
      ],
    },
    {
      id: 'bs-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Binary search guarantees O(log n) time and O(1) space on any randomly accessible sorted structure.',
        'Common Pitfall: Writing mid = (lo + hi) / 2 can result in integer overflow in 32-bit signed integers when lo + hi exceeds 2,147,483,647. Always use mid = lo + (hi - lo) / 2.',
      ],
      pseudoLines: [1, 2, 4],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 9, 15, 21, 34, 42, 57, 68],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(log n)', highlight: true },
        { label: 'Space Complexity', value: 'O(1)' },
        { label: 'Overflow Guard', value: 'lo + (hi - lo) / 2' },
      ],
    },
  ],
};

// ── 9. KADANE'S ALGORITHM ───────────────────────────────────────────────────
const kadaneAlgorithm: LessonDef = {
  id: 'kadane-algorithm',
  chapterId: 2,
  lessonIdx: 9,
  totalInChapter: 10,
  title: "Kadane's Algorithm",
  insightLabel: 'Current Max vs Global Max',
  pseudocode: [
    'function maxSubArray(arr):',
    '    current_max = arr[0]',
    '    global_max = arr[0]',
    '    for i = 1 to arr.length - 1:',
    '        current_max = max(arr[i], current_max + arr[i])',
    '        global_max = max(global_max, current_max)',
    '    return global_max',
  ],
  steps: [
    {
      id: 'kad-setup',
      title: 'Goal & Sample Input: Maximum Subarray Sum',
      tag: 'SETUP',
      body: [
        'The maximum subarray problem asks for the maximum sum of any contiguous subarray within a one-dimensional array containing mixed positive and negative numbers.',
        'We execute Kadane\'s algorithm on [-2, 1, -3, 4, -1, 2, 1, -5, 4].',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [0],
          pointers: [{ index: 0, label: 'i = 0' }],
        },
      },
      insightValues: [
        { label: 'Array Length', value: '9' },
        { label: 'Target', value: 'Max Contiguous Sum' },
        { label: 'Approach', value: 'Single Pass Dynamic Programming' },
      ],
    },
    {
      id: 'kad-base',
      title: 'Base Initialization at Index 0: -2',
      tag: 'VISIT',
      body: [
        'Initialize current_max = arr[0] = -2, and global_max = arr[0] = -2.',
        'current_max tracks the best subarray ending at the current index; global_max tracks the overall best seen anywhere.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [0],
          pointers: [{ index: 0, label: 'current_max = -2' }],
        },
      },
      insightValues: [
        { label: 'current_max', value: '-2' },
        { label: 'global_max', value: '-2' },
      ],
    },
    {
      id: 'kad-step1',
      title: 'Index 1 (val 1): Discard Negative Prefix',
      tag: 'MOVE',
      body: [
        'At i = 1 (val 1): current_max = max(1, -2 + 1) = max(1, -1) = 1.',
        'Since previous current_max was negative, extending it would only hurt. We start a fresh subarray at index 1! global_max becomes max(-2, 1) = 1.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [1],
          pointers: [{ index: 1, label: 'fresh start (1)' }],
        },
      },
      insightValues: [
        { label: 'current_max', value: '1', highlight: true },
        { label: 'global_max', value: '1' },
      ],
    },
    {
      id: 'kad-step2',
      title: 'Index 2 (val -3): current_max = -2',
      tag: 'COMPARE',
      body: [
        'At i = 2 (val -3): current_max = max(-3, 1 + -3) = -2.',
        'global_max = max(1, -2) = 1. global_max retains the best sum so far.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [2],
          pointers: [{ index: 2, label: 'sum drops to -2' }],
        },
      },
      insightValues: [
        { label: 'current_max', value: '-2' },
        { label: 'global_max', value: '1' },
      ],
    },
    {
      id: 'kad-step3',
      title: 'Index 3 (val 4): Fresh Start at 4',
      tag: 'SWAP',
      body: [
        'At i = 3 (val 4): current_max = max(4, -2 + 4) = max(4, 2) = 4.',
        'Starting fresh at 4 is better than extending the previous sum of 2. global_max updates to max(1, 4) = 4!',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [3],
          pointers: [{ index: 3, label: 'fresh start (4)' }],
        },
      },
      insightValues: [
        { label: 'current_max', value: '4' },
        { label: 'global_max', value: '4', highlight: true },
      ],
    },
    {
      id: 'kad-step4-6',
      title: 'Indices 4..6: Accumulate Peak Sum 6',
      tag: 'VISIT',
      body: [
        'i=4 (-1): current_max = max(-1, 4 - 1) = 3. global_max = 4.',
        'i=5 (2): current_max = max(2, 3 + 2) = 5. global_max = 5.',
        'i=6 (1): current_max = max(1, 5 + 1) = 6. global_max = 6! Subarray [4, -1, 2, 1] achieves sum 6.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [3, 4, 5, 6],
          pointers: [{ index: 6, label: 'peak sum = 6' }],
        },
      },
      insightValues: [
        { label: 'Optimal Window', value: '[4, -1, 2, 1]' },
        { label: 'Peak Sum', value: '6', highlight: true },
      ],
    },
    {
      id: 'kad-step7-8',
      title: 'Indices 7..8: Remaining Scans',
      tag: 'COMPARE',
      body: [
        'i=7 (-5): current_max = max(-5, 6 - 5) = 1. global_max = 6.',
        'i=8 (4): current_max = max(4, 1 + 4) = 5. global_max = 6. All elements scanned.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [3, 4, 5, 6],
          pointers: [{ index: 8, label: 'global_max = 6' }],
        },
      },
      insightValues: [
        { label: 'Final current_max', value: '5' },
        { label: 'Final global_max', value: '6' },
      ],
    },
    {
      id: 'kad-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'The maximum subarray sum is 6 (subarray [4, -1, 2, 1]). Kadane\'s algorithm achieves optimal O(n) runtime in a single pass with O(1) space.',
        'Common Pitfall: Initializing global_max to 0 instead of arr[0]. When the array contains all negative numbers (e.g. [-5, -2, -8]), initializing to 0 returns an incorrect answer of 0 instead of -2.',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'array',
        data: {
          values: [-2, 1, -3, 4, -1, 2, 1, -5, 4],
          highlighted: [3, 4, 5, 6],
          pointers: [{ index: 4, label: 'max sum = 6' }],
        },
      },
      insightValues: [
        { label: 'Max Subarray Sum', value: '6', highlight: true },
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(1)' },
      ],
    },
  ],
};

// ── 10. DUTCH NATIONAL FLAG ─────────────────────────────────────────────────
const dutchFlag: LessonDef = {
  id: 'dutch-flag',
  chapterId: 2,
  lessonIdx: 10,
  totalInChapter: 10,
  title: 'Dutch National Flag',
  insightLabel: 'Three-Way Partition State',
  pseudocode: [
    'function sortColors(arr):',
    '    low = 0, mid = 0, high = arr.length - 1',
    '    while mid <= high:',
    '        if arr[mid] == 0:',
    '            swap(arr[low], arr[mid])',
    '            low++; mid++',
    '        else if arr[mid] == 1:',
    '            mid++',
    '        else: // arr[mid] == 2',
    '            swap(arr[mid], arr[high])',
    '            high--',
  ],
  steps: [
    {
      id: 'dnf-setup',
      title: 'Goal & Sample Input: 3-Way Partition',
      tag: 'SETUP',
      body: [
        'Dijkstra\'s Dutch National Flag algorithm partitions an array containing three distinct keys (0, 1, 2) in a single pass with O(1) space.',
        'We sort [2, 0, 2, 1, 1, 0] using three pointers: low = 0 (boundary of 0s), mid = 0 (current unexamined), high = 5 (boundary of 2s).',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 0, 2, 1, 1, 0],
          highlighted: [0, 5],
          pointers: [
            { index: 0, label: 'low & mid (0)' },
            { index: 5, label: 'high (5)' },
          ],
        },
      },
      insightValues: [
        { label: 'low', value: '0' },
        { label: 'mid', value: '0' },
        { label: 'high', value: '5' },
        { label: 'arr[mid]', value: '2' },
      ],
    },
    {
      id: 'dnf-swap-1',
      title: 'Iteration 1: arr[mid]=2 -> Swap with high',
      tag: 'SWAP',
      body: [
        'arr[mid] is 2. Swap arr[mid] with arr[high] (swap 2 with 0), then decrement high to 4.',
        'Do not increment mid yet, because the element swapped from high (0) has not been examined.',
      ],
      pseudoLines: [9, 10, 11],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 2, 1, 1, 2],
          highlighted: [0, 5],
          pointers: [
            { index: 0, label: 'mid (0)' },
            { index: 4, label: 'high (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Swapped', value: 'arr[0] with arr[5]' },
        { label: 'Array', value: '[0, 0, 2, 1, 1, 2]', highlight: true },
        { label: 'high', value: '4' },
      ],
    },
    {
      id: 'dnf-swap-2',
      title: 'Iteration 2: arr[mid]=0 -> Swap with low',
      tag: 'SWAP',
      body: [
        'arr[mid] is 0. Swap arr[low] with arr[mid] (both index 0).',
        'Advance both pointers: low = 1, mid = 1.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 2, 1, 1, 2],
          highlighted: [0],
          pointers: [
            { index: 1, label: 'low & mid (1)' },
            { index: 4, label: 'high (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'low', value: '1' },
        { label: 'mid', value: '1' },
        { label: 'arr[mid]', value: '0' },
      ],
    },
    {
      id: 'dnf-swap-3',
      title: 'Iteration 3: arr[mid]=0 -> Swap with low',
      tag: 'SWAP',
      body: [
        'arr[mid] is 0. Swap arr[low] with arr[mid] (both index 1).',
        'Advance both: low = 2, mid = 2. All elements before low are now confirmed 0s.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 2, 1, 1, 2],
          highlighted: [0, 1],
          pointers: [
            { index: 2, label: 'low & mid (2)' },
            { index: 4, label: 'high (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'low', value: '2' },
        { label: 'mid', value: '2' },
        { label: 'Zero Partition', value: '[0, 0]', highlight: true },
      ],
    },
    {
      id: 'dnf-swap-4',
      title: 'Iteration 4: arr[mid]=2 -> Swap with high',
      tag: 'SWAP',
      body: [
        'arr[mid] is 2. Swap arr[mid] with arr[high] (swap 2 at index 2 with 1 at index 4).',
        'Decrement high to 3. Array becomes [0, 0, 1, 1, 2, 2].',
      ],
      pseudoLines: [9, 10, 11],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 1, 1, 2, 2],
          highlighted: [2, 4],
          pointers: [
            { index: 2, label: 'mid (2)' },
            { index: 3, label: 'high (3)' },
          ],
        },
      },
      insightValues: [
        { label: 'Swapped', value: 'arr[2] (2) <-> arr[4] (1)' },
        { label: 'high', value: '3' },
        { label: 'Array', value: '[0, 0, 1, 1, 2, 2]' },
      ],
    },
    {
      id: 'dnf-move-5',
      title: 'Iteration 5: arr[mid]=1 -> Advance mid',
      tag: 'MOVE',
      body: [
        'arr[mid] is 1. 1s naturally belong in the middle section.',
        'Simply increment mid to 3 without swapping.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 1, 1, 2, 2],
          highlighted: [2],
          pointers: [
            { index: 2, label: 'low (2)' },
            { index: 3, label: 'mid & high (3)' },
          ],
        },
      },
      insightValues: [
        { label: 'arr[mid]', value: '1' },
        { label: 'mid', value: '3' },
        { label: 'Action', value: 'mid++' },
      ],
    },
    {
      id: 'dnf-move-6',
      title: 'Iteration 6: arr[mid]=1 -> mid exceeds high',
      tag: 'MOVE',
      body: [
        'arr[mid] is 1 at index 3. Increment mid to 4.',
        'Now mid > high (4 > 3). The loop while mid <= high terminates. Every single element is partitioned.',
      ],
      pseudoLines: [3, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 1, 1, 2, 2],
          highlighted: [2, 3],
          pointers: [
            { index: 3, label: 'high (3)' },
            { index: 4, label: 'mid (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'mid > high', value: '4 > 3 (Terminates)', highlight: true },
        { label: 'Partition Complete', value: 'true' },
      ],
    },
    {
      id: 'dnf-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'The array is sorted into [0, 0, 1, 1, 2, 2] in a single pass. Dijkstra\'s Dutch National Flag algorithm achieves O(n) runtime and O(1) in-place auxiliary space.',
        'Common Pitfall: Incrementing mid after swapping with high. The element swapped from high is unexamined and could be a 0, 1, or 2; incrementing mid would skip evaluating it.',
      ],
      pseudoLines: [3, 4, 7, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [0, 0, 1, 1, 2, 2],
          highlighted: [0, 1, 2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Final Array', value: '[0, 0, 1, 1, 2, 2]', highlight: true },
        { label: 'Time Complexity', value: 'O(n) single pass' },
        { label: 'Space Complexity', value: 'O(1) in-place' },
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

writeLesson(arraysIntro);
writeLesson(dynamicArrays);
writeLesson(twoPointers);
writeLesson(slidingWindow);
writeLesson(prefixSums);
writeLesson(stringManipulation);
writeLesson(anagramsHashing);
writeLesson(binarySearchArrays);
writeLesson(kadaneAlgorithm);
writeLesson(dutchFlag);

console.log('Chapter 2 Arrays & Strings successfully generated.');
