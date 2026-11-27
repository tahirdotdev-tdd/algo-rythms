import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. BIG-O NOTATION ────────────────────────────────────────────────────────
const bigONotation: LessonDef = {
  id: 'big-o-notation',
  chapterId: 1,
  lessonIdx: 1,
  totalInChapter: 4,
  title: 'Big-O Notation',
  insightLabel: 'Complexity Metrics',
  pseudocode: [
    'function measureOperations(arr, target):',
    '  // O(1) Constant Time Access',
    '  first = arr[0]',
    '',
    '  // O(log n) Logarithmic Binary Search',
    '  lo = 0; hi = arr.length - 1',
    '  while lo <= hi:',
    '    mid = (lo + hi) / 2',
    '    if arr[mid] == target: return mid',
    '    if arr[mid] < target:  lo = mid + 1',
    '    else:                  hi = mid - 1',
    '',
    '  // O(n) Linear Scan',
    '  for i = 0 to arr.length - 1:',
    '    if arr[i] == target: return i',
    '',
    '  // O(n^2) Quadratic Nested Loops',
    '  for i = 0 to arr.length - 1:',
    '    for j = 0 to arr.length - 1:',
    '      compare(arr[i], arr[j])',
  ],
  steps: [
    {
      id: 'bigo-goal',
      title: 'Goal & Sample Input: Comparing Growth',
      tag: 'SETUP',
      body: [
        'Big-O notation quantifies how an algorithm\'s runtime or space scales as the input size n grows toward infinity. We measure fundamental operations rather than hardware-dependent clock seconds.',
        'We evaluate four algorithms on a concrete sample array of size n = 4: [10, 20, 30, 40] with search target 30.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'bigo',
        data: { complexity: 'O(1)', n: 4 },
      },
      insightValues: [
        { label: 'Sample Input Size (n)', value: '4' },
        { label: 'Search Target', value: '30' },
      ],
    },
    {
      id: 'bigo-o1',
      title: 'O(1) Constant Time: Direct Array Index',
      tag: 'VISIT',
      body: [
        'An operation is O(1) when its execution time is invariant to input size. Reading arr[0] calculates address base + 0 * sizeof(int) in a single CPU cycle.',
        'Whether n is 4 or 4,000,000, accessing an element by index always executes exactly 1 operation.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'bigo',
        data: { complexity: 'O(1)', n: 4 },
      },
      insightValues: [
        { label: 'Target', value: 'arr[0]' },
        { label: 'Operations Taken', value: '1', highlight: true },
        { label: 'Scaling for n=10^6', value: '1 operation' },
      ],
    },
    {
      id: 'bigo-ologn',
      title: 'O(log n) Logarithmic: Binary Search',
      tag: 'COMPARE',
      body: [
        'An O(log n) algorithm halves the remaining search space at every step. On our sorted 4-element array, checking mid=1 (val 20 < 30) eliminates the lower half in step 1.',
        'In step 2, checking mid=2 (val 30 == 30) finds the target. For n = 4, log2(4) = 2 comparisons maximum.',
      ],
      pseudoLines: [5, 6, 7, 8, 9, 10, 11],
      diagramState: {
        type: 'bigo',
        data: { complexity: 'O(log n)', n: 4 },
      },
      insightValues: [
        { label: 'Halving Steps (log2 4)', value: '2', highlight: true },
        { label: 'Operations Taken', value: '2' },
        { label: 'Scaling for n=10^6', value: '~20 operations' },
      ],
    },
    {
      id: 'bigo-on',
      title: 'O(n) Linear Time: Single Loop Scan',
      tag: 'COMPARE',
      body: [
        'An O(n) algorithm executes work directly proportional to n. Finding an element in an unsorted list inspects elements one by one from index 0 to n - 1.',
        'In the worst case where the target is at the end or absent, all n = 4 elements must be checked. Doubling n doubles the operations.',
      ],
      pseudoLines: [13, 14, 15],
      diagramState: {
        type: 'bigo',
        data: { complexity: 'O(n)', n: 4 },
      },
      insightValues: [
        { label: 'Array Size (n)', value: '4' },
        { label: 'Max Checks', value: '4', highlight: true },
        { label: 'Scaling for n=10^6', value: '1,000,000 operations' },
      ],
    },
    {
      id: 'bigo-on2',
      title: 'O(n^2) Quadratic Time: Nested Comparisons',
      tag: 'COMPARE',
      body: [
        'Quadratic algorithms perform an inner loop of size n for each iteration of an outer loop of size n. For n = 4, this executes 4 x 4 = 16 operations.',
        'If n grows to 1,000, operations jump to 1,000,000. Quadratic algorithms like Bubble Sort become unusable for large datasets.',
      ],
      pseudoLines: [17, 18, 19, 20],
      diagramState: {
        type: 'bigo',
        data: { complexity: 'O(n²)', n: 4 },
      },
      insightValues: [
        { label: 'Outer Loops x Inner', value: '4 x 4' },
        { label: 'Total Operations', value: '16', highlight: true },
        { label: 'Scaling for n=10^3', value: '1,000,000 operations' },
      ],
    },
    {
      id: 'bigo-comparison',
      title: 'Comparing Growth Rates Side-by-Side',
      tag: 'COMPARE',
      body: [
        'Notice how growth rates diverge as n increases: O(1) stays flat at 1; O(log n) rises gently; O(n) grows steadily; and O(n^2) explodes.',
        'Algorithm selection determines feasibility: a task taking 1 millisecond with O(n) could take 11 days with O(n^2) at n = 10^6.',
      ],
      pseudoLines: [2, 5, 13, 17],
      diagramState: {
        type: 'bigo',
        data: { complexity: 'O(n)', n: 4 },
      },
      insightValues: [
        { label: 'O(1) at n=16', value: '1' },
        { label: 'O(log n) at n=16', value: '4' },
        { label: 'O(n) at n=16', value: '16' },
        { label: 'O(n^2) at n=16', value: '256', highlight: true },
      ],
    },
    {
      id: 'bigo-conclusion',
      title: 'Key Rules & Common Pitfalls',
      tag: 'DONE',
      body: [
        'Rule 1: Drop constant coefficients (3n + 5 becomes O(n)). Rule 2: Keep only the dominant term (n^2 + 100n becomes O(n^2)).',
        'Common pitfall: Confusing worst-case O(n) with average-case Theta(n), or ignoring space complexity when optimizing runtime.',
      ],
      pseudoLines: [1, 21],
      diagramState: {
        type: 'bigo',
        data: { complexity: 'O(1)', n: 4 },
      },
      insightValues: [
        { label: 'Dominant Term Rule', value: 'Keep largest power' },
        { label: 'Constant Rule', value: 'Drop multipliers' },
        { label: 'Space vs Time', value: 'Analyze both', highlight: true },
      ],
    },
  ],
};

// ── 2. MEMORY & POINTERS ─────────────────────────────────────────────────────
const memoryPointers: LessonDef = {
  id: 'memory-pointers',
  chapterId: 1,
  lessonIdx: 2,
  totalInChapter: 4,
  title: 'Memory & Pointers',
  insightLabel: 'Register & RAM State',
  pseudocode: [
    '// 1. Allocate 8-byte stack frame at 0x00..0x07',
    'byte memory[8];',
    '// 2. Assign integer value at cell 0x03',
    'int val = 42; // writes 42 to address 0x03',
    '// 3. Declare pointer pointing to address of val',
    'int* ptr = &val; // stores address 0x03 inside cell 0x07',
    '// 4. Dereference pointer to read value',
    'int readVal = *ptr; // loads 42 from 0x03',
    '// 5. Modify memory indirectly through pointer',
    '*ptr = 99; // overwrites cell 0x03 with 99',
    '// 6. Null pointer safety check',
    'ptr = NULL; // clears pointer to 0x00',
  ],
  steps: [
    {
      id: 'mem-setup',
      title: 'Goal & Sample Input: 8-Byte Address Space',
      tag: 'SETUP',
      body: [
        'Computer memory is a linear sequence of indexed byte cells. Every byte has an exact hexadecimal address, from 0x00 up to the limits of virtual memory.',
        'We examine an 8-byte contiguous block from address 0x00 through 0x07, initially cleared.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: '0', highlighted: false },
            { addr: '0x01', val: '0', highlighted: false },
            { addr: '0x02', val: '0', highlighted: false },
            { addr: '0x03', val: '0', highlighted: false },
            { addr: '0x04', val: '0', highlighted: false },
            { addr: '0x05', val: '0', highlighted: false },
            { addr: '0x06', val: '0', highlighted: false },
            { addr: '0x07', val: '0', highlighted: false },
          ],
        },
      },
      insightValues: [
        { label: 'Address Range', value: '0x00 - 0x07' },
        { label: 'Word Width', value: '1 Byte' },
      ],
    },
    {
      id: 'mem-store',
      title: 'Storing a Value: int val = 42',
      tag: 'VISIT',
      body: [
        'When you declare a variable like int val = 42, the compiler assigns it a specific address in memory — here, address 0x03.',
        'The CPU writes the binary value 42 into cell 0x03. The variable name "val" is simply a human-readable alias for memory address 0x03.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: '0', highlighted: false },
            { addr: '0x01', val: '0', highlighted: false },
            { addr: '0x02', val: '0', highlighted: false },
            { addr: '0x03', val: '42', highlighted: true },
            { addr: '0x04', val: '0', highlighted: false },
            { addr: '0x05', val: '0', highlighted: false },
            { addr: '0x06', val: '0', highlighted: false },
            { addr: '0x07', val: '0', highlighted: false },
          ],
        },
      },
      insightValues: [
        { label: 'Variable', value: 'val' },
        { label: 'Address (&val)', value: '0x03', highlight: true },
        { label: 'Stored Value', value: '42' },
      ],
    },
    {
      id: 'mem-pointer-decl',
      title: 'Creating a Pointer: int* ptr = &val',
      tag: 'MOVE',
      body: [
        'A pointer is simply a variable whose stored value is the memory address of another variable.',
        'The address-of operator &val produces 0x03. We store 0x03 inside cell 0x07 as variable ptr. Notice the pointer arrow linking 0x07 directly to 0x03.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: '0', highlighted: false },
            { addr: '0x01', val: '0', highlighted: false },
            { addr: '0x02', val: '0', highlighted: false },
            { addr: '0x03', val: '42', highlighted: true },
            { addr: '0x04', val: '0', highlighted: false },
            { addr: '0x05', val: '0', highlighted: false },
            { addr: '0x06', val: '0', highlighted: false },
            { addr: '0x07', val: '0x03', highlighted: false, hasPointer: true },
          ],
        },
      },
      insightValues: [
        { label: 'Pointer Variable', value: 'ptr at 0x07' },
        { label: 'Pointer Value', value: '0x03', highlight: true },
        { label: 'Points To', value: 'val (0x03)' },
      ],
    },
    {
      id: 'mem-deref',
      title: 'Dereferencing: int readVal = *ptr',
      tag: 'VISIT',
      body: [
        'The dereference operator *ptr tells the CPU: look up the address stored inside ptr (0x03), navigate there, and retrieve the value inside.',
        'The CPU reads address 0x03 and returns 42. Pointers allow functions to access and share data without making expensive copies.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: '0', highlighted: false },
            { addr: '0x01', val: '0', highlighted: false },
            { addr: '0x02', val: '0', highlighted: false },
            { addr: '0x03', val: '42', highlighted: true },
            { addr: '0x04', val: '0', highlighted: false },
            { addr: '0x05', val: '0', highlighted: false },
            { addr: '0x06', val: '0', highlighted: false },
            { addr: '0x07', val: '0x03', highlighted: false, hasPointer: true },
          ],
        },
      },
      insightValues: [
        { label: 'Dereference (*ptr)', value: '42', highlight: true },
        { label: 'Target Cell', value: '0x03' },
        { label: 'Operation', value: 'Indirect Read' },
      ],
    },
    {
      id: 'mem-write',
      title: 'Indirect Mutation: *ptr = 99',
      tag: 'SWAP',
      body: [
        'Assigning to *ptr modifies the target memory location directly. The CPU follows ptr to 0x03 and overwrites 42 with 99.',
        'Notice that val has now changed to 99, even though we wrote to *ptr. This indirect modification is the foundation of data structure manipulation.',
      ],
      pseudoLines: [9, 10],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: '0', highlighted: false },
            { addr: '0x01', val: '0', highlighted: false },
            { addr: '0x02', val: '0', highlighted: false },
            { addr: '0x03', val: '99', highlighted: true },
            { addr: '0x04', val: '0', highlighted: false },
            { addr: '0x05', val: '0', highlighted: false },
            { addr: '0x06', val: '0', highlighted: false },
            { addr: '0x07', val: '0x03', highlighted: false, hasPointer: true },
          ],
        },
      },
      insightValues: [
        { label: 'New Value at 0x03', value: '99', highlight: true },
        { label: 'Original val', value: 'Mutated to 99' },
        { label: 'Pointer Target', value: 'Unchanged (0x03)' },
      ],
    },
    {
      id: 'mem-null',
      title: 'Null Pointer Safety: ptr = NULL',
      tag: 'MOVE',
      body: [
        'A null pointer contains address 0x00 (or all zeros). It explicitly indicates that the pointer does not reference any valid object in memory.',
        'Attempting to dereference a null pointer (*NULL) triggers a segmentation fault or NullPointerException, crashing the process to prevent memory corruption.',
      ],
      pseudoLines: [11, 12],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: 'NULL', highlighted: true },
            { addr: '0x01', val: '0', highlighted: false },
            { addr: '0x02', val: '0', highlighted: false },
            { addr: '0x03', val: '99', highlighted: false },
            { addr: '0x04', val: '0', highlighted: false },
            { addr: '0x05', val: '0', highlighted: false },
            { addr: '0x06', val: '0', highlighted: false },
            { addr: '0x07', val: '0x00', highlighted: false },
          ],
        },
      },
      insightValues: [
        { label: 'ptr Stored Value', value: '0x00 (NULL)', highlight: true },
        { label: 'Target Object', value: 'None' },
        { label: 'Deref Safety', value: 'Guard with if (ptr != NULL)' },
      ],
    },
    {
      id: 'mem-stack-heap',
      title: 'Stack vs Heap Allocation',
      tag: 'COMPARE',
      body: [
        'Stack memory is fast and automatically managed (LIFO); variables are freed as soon as their enclosing function returns.',
        'Heap memory is dynamically allocated with malloc() or new. It persists until explicitly freed with free() or collected by the garbage collector.',
      ],
      pseudoLines: [1, 12],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: 'heap', highlighted: false },
            { addr: '0x01', val: 'heap', highlighted: false },
            { addr: '0x02', val: 'heap', highlighted: false },
            { addr: '0x03', val: '99', highlighted: true },
            { addr: '0x04', val: 'stack', highlighted: false },
            { addr: '0x05', val: 'stack', highlighted: false },
            { addr: '0x06', val: 'stack', highlighted: false },
            { addr: '0x07', val: '0x03', highlighted: false, hasPointer: true },
          ],
        },
      },
      insightValues: [
        { label: 'Stack Speed', value: 'Extremely fast, LIFO' },
        { label: 'Heap Lifetime', value: 'Dynamic / Manual' },
        { label: 'Pointer Role', value: 'Bridges stack to heap' },
      ],
    },
    {
      id: 'mem-conclusion',
      title: 'Common Pitfalls & Summary',
      tag: 'DONE',
      body: [
        'Dangling Pointers occur when memory is freed but a pointer still points to that address. Use-after-free bugs are a leading source of security vulnerabilities.',
        'Memory Leaks happen when heap memory is allocated but never freed, gradually consuming available system RAM.',
      ],
      pseudoLines: [12],
      diagramState: {
        type: 'memory',
        data: {
          cells: [
            { addr: '0x00', val: '0', highlighted: false },
            { addr: '0x01', val: '0', highlighted: false },
            { addr: '0x02', val: '0', highlighted: false },
            { addr: '0x03', val: '42', highlighted: false },
            { addr: '0x04', val: '0', highlighted: false },
            { addr: '0x05', val: '0', highlighted: false },
            { addr: '0x06', val: '0', highlighted: false },
            { addr: '0x07', val: '0x03', highlighted: false },
          ],
        },
      },
      insightValues: [
        { label: 'Pointer Size', value: '64-bit (8 bytes)' },
        { label: 'Dangling Guard', value: 'Set to NULL after free' },
        { label: 'Leak Guard', value: 'Always pair malloc/free', highlight: true },
      ],
    },
  ],
};

// ── 3. RECURSION ─────────────────────────────────────────────────────────────
const recursion: LessonDef = {
  id: 'recursion',
  chapterId: 1,
  lessonIdx: 3,
  totalInChapter: 4,
  title: 'Recursion',
  insightLabel: 'Call Stack State',
  pseudocode: [
    'function factorial(n):',
    '  // 1. Base Case: stop condition',
    '  if n <= 1:',
    '    return 1',
    '  // 2. Recursive Case: self-invocation with smaller input',
    '  subResult = factorial(n - 1)',
    '  // 3. Return combined result',
    '  return n * subResult',
  ],
  steps: [
    {
      id: 'rec-setup',
      title: 'Goal & Sample Input: factorial(3)',
      tag: 'SETUP',
      body: [
        'A recursive function solves a problem by calling itself with a strictly smaller sub-problem until it reaches a base case.',
        'We execute factorial(3) on an initially empty call stack. The mathematical goal is 3! = 3 x 2 x 1 = 6.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'callstack',
        data: {
          frames: ['main()'],
          activeIdx: 0,
        },
      },
      insightValues: [
        { label: 'Input n', value: '3' },
        { label: 'Call Stack Depth', value: '1 (main)' },
        { label: 'Target Result', value: '3! = 6' },
      ],
    },
    {
      id: 'rec-push-3',
      title: 'Pushing Frame: factorial(3)',
      tag: 'PUSH',
      body: [
        'main calls factorial(3). The CPU pushes a new stack frame containing local variable n = 3 and the return address in main.',
        'Condition n <= 1 is false (3 > 1), so execution proceeds to line 6: call factorial(2).',
      ],
      pseudoLines: [2, 3, 5, 6],
      diagramState: {
        type: 'callstack',
        data: {
          frames: ['main()', 'factorial(3)'],
          activeIdx: 1,
        },
      },
      insightValues: [
        { label: 'Active Frame', value: 'factorial(3)', highlight: true },
        { label: 'Local n', value: '3' },
        { label: 'Waiting for', value: 'factorial(2)' },
      ],
    },
    {
      id: 'rec-push-2',
      title: 'Pushing Frame: factorial(2)',
      tag: 'PUSH',
      body: [
        'The call to factorial(2) pushes another stack frame on top of factorial(3). Frame factorial(3) is paused waiting for its sub-result.',
        'In frame factorial(2), n = 2. Condition n <= 1 is still false, so it calls factorial(1).',
      ],
      pseudoLines: [2, 3, 5, 6],
      diagramState: {
        type: 'callstack',
        data: {
          frames: ['main()', 'factorial(3)', 'factorial(2)'],
          activeIdx: 2,
        },
      },
      insightValues: [
        { label: 'Active Frame', value: 'factorial(2)', highlight: true },
        { label: 'Stack Depth', value: '3' },
        { label: 'Waiting for', value: 'factorial(1)' },
      ],
    },
    {
      id: 'rec-base-case',
      title: 'Base Case Reached: factorial(1)',
      tag: 'FOUND',
      body: [
        'The call to factorial(1) pushes the fourth stack frame with n = 1. Condition n <= 1 evaluates to TRUE.',
        'The recursion stops branching. Frame factorial(1) immediately executes return 1 without making any further calls.',
      ],
      pseudoLines: [2, 3, 4],
      diagramState: {
        type: 'callstack',
        data: {
          frames: ['main()', 'factorial(3)', 'factorial(2)', 'factorial(1)'],
          activeIdx: 3,
        },
      },
      insightValues: [
        { label: 'Active Frame', value: 'factorial(1)', highlight: true },
        { label: 'Base Case Hit', value: 'n <= 1 is TRUE' },
        { label: 'Return Value', value: '1' },
      ],
    },
    {
      id: 'rec-unwind-2',
      title: 'Unwinding: factorial(2) = 2 * 1 = 2',
      tag: 'POP',
      body: [
        'Frame factorial(1) returns 1 and is popped from the stack. Execution resumes in factorial(2) with subResult = 1.',
        'Frame factorial(2) computes n * subResult = 2 * 1 = 2, and returns 2 to its caller.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'callstack',
        data: {
          frames: ['main()', 'factorial(3)', 'factorial(2)'],
          activeIdx: 2,
        },
      },
      insightValues: [
        { label: 'Popped Frame', value: 'factorial(1)' },
        { label: 'Computation', value: '2 * 1 = 2', highlight: true },
        { label: 'Returning to', value: 'factorial(3)' },
      ],
    },
    {
      id: 'rec-unwind-3',
      title: 'Final Return: factorial(3) = 3 * 2 = 6',
      tag: 'RETURN',
      body: [
        'Frame factorial(2) is popped. Execution resumes in factorial(3) with subResult = 2.',
        'Frame factorial(3) computes 3 * 2 = 6 and returns 6 to main(). The entire recursive stack has unwound.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'callstack',
        data: {
          frames: ['main()', 'factorial(3)'],
          activeIdx: 1,
        },
      },
      insightValues: [
        { label: 'Computation', value: '3 * 2 = 6', highlight: true },
        { label: 'Final Result', value: '6' },
        { label: 'Returned to', value: 'main()' },
      ],
    },
    {
      id: 'rec-conclusion',
      title: 'Stack Overflow & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Every recursive call consumes stack memory. A recursion without a base case causes a Stack Overflow crash when stack space is exhausted.',
        'Runtime is O(n) because n frames are pushed. Space complexity is O(n) due to stack depth. Tail recursion optimization can reduce space to O(1) in supporting compilers.',
      ],
      pseudoLines: [1, 8],
      diagramState: {
        type: 'callstack',
        data: {
          frames: ['main()'],
          activeIdx: 0,
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(n) stack depth' },
        { label: 'Max Safe Depth', value: '~10,000 frames', highlight: true },
      ],
    },
  ],
};

// ── 4. DIVIDE & CONQUER ──────────────────────────────────────────────────────
const divideConquer: LessonDef = {
  id: 'divide-conquer',
  chapterId: 1,
  lessonIdx: 4,
  totalInChapter: 4,
  title: 'Divide & Conquer',
  insightLabel: 'Subarray States',
  pseudocode: [
    'function mergeSort(arr):',
    '  // 1. Base Case: size 0 or 1 is already sorted',
    '  if arr.length <= 1: return arr',
    '  // 2. Divide: split into two equal halves',
    '  mid = arr.length / 2',
    '  left = mergeSort(arr[0..mid-1])',
    '  right = mergeSort(arr[mid..end])',
    '  // 3. Combine: merge two sorted lists in O(n) time',
    '  return merge(left, right)',
  ],
  steps: [
    {
      id: 'dc-setup',
      title: 'Goal & Sample Input: 8-Element Array',
      tag: 'SETUP',
      body: [
        'Divide and Conquer breaks a problem into smaller independent sub-problems of the same type, solves them recursively, and combines their solutions.',
        'We sort an unsorted 8-element array: [8, 3, 5, 1, 9, 2, 7, 4] using Merge Sort.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'divconq',
        data: {
          level: 0,
          groups: [['8', '3', '5', '1', '9', '2', '7', '4']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Input Array', value: '[8, 3, 5, 1, 9, 2, 7, 4]' },
        { label: 'Length n', value: '8' },
        { label: 'Recursion Depth', value: 'log2(8) = 3 levels' },
      ],
    },
    {
      id: 'dc-split-1',
      title: 'Divide Stage: Halving into 2 Subarrays of 4',
      tag: 'MOVE',
      body: [
        'The algorithm calculates mid = 4 and splits the input into two independent subarrays: left = [8, 3, 5, 1] and right = [9, 2, 7, 4].',
        'Both halves can now be sorted independently.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'divconq',
        data: {
          level: 1,
          groups: [['8', '3', '5', '1'], ['9', '2', '7', '4']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Sub-problems', value: '2 halves of size 4' },
        { label: 'Left Half', value: '[8, 3, 5, 1]' },
        { label: 'Right Half', value: '[9, 2, 7, 4]' },
      ],
    },
    {
      id: 'dc-split-2',
      title: 'Divide Stage: Subarrays of Size 2',
      tag: 'MOVE',
      body: [
        'Dividing continues recursively. Each 4-element subarray is split again into pairs of size 2.',
        'We now have 4 pairs: [8, 3], [5, 1], [9, 2], and [7, 4].',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'divconq',
        data: {
          level: 2,
          groups: [['8', '3'], ['5', '1'], ['9', '2'], ['7', '4']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Sub-problems', value: '4 pairs of size 2' },
        { label: 'Tree Level', value: 'Level 2' },
      ],
    },
    {
      id: 'dc-base-case',
      title: 'Base Case Reached: 8 Single Elements',
      tag: 'FOUND',
      body: [
        'Each pair splits into single-element subarrays of size 1: [8], [3], [5], [1], [9], [2], [7], [4].',
        'Condition arr.length <= 1 is met. An array of 1 element is trivially sorted, so recursion reaches its bottom.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'divconq',
        data: {
          level: 3,
          groups: [['8'], ['3'], ['5'], ['1'], ['9'], ['2'], ['7'], ['4']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Base Cases', value: '8 sorted singletons' },
        { label: 'Divide Complete', value: 'Beginning Combine Phase', highlight: true },
      ],
    },
    {
      id: 'dc-merge-pairs',
      title: 'Combine Stage: Merging into Sorted Pairs',
      tag: 'MOVE',
      body: [
        'Now the combine phase begins. Adjacent pairs of singletons are merged by comparing their smallest elements.',
        '8 and 3 merge to [3, 8]; 5 and 1 merge to [1, 5]; 9 and 2 merge to [2, 9]; 7 and 4 merge to [4, 7].',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'divconq',
        data: {
          level: 2,
          groups: [['3', '8'], ['1', '5'], ['2', '9'], ['4', '7']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Merged Pairs', value: '[3, 8], [1, 5], [2, 9], [4, 7]' },
        { label: 'Merge Cost at Level', value: 'O(n) comparisons' },
      ],
    },
    {
      id: 'dc-merge-halves',
      title: 'Combine Stage: Merging into 4-Element Halves',
      tag: 'MOVE',
      body: [
        'Merging [3, 8] with [1, 5] yields sorted left half [1, 3, 5, 8]. Merging [2, 9] with [4, 7] yields sorted right half [2, 4, 7, 9].',
        'Each merge step takes linear time proportional to the elements being merged.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'divconq',
        data: {
          level: 1,
          groups: [['1', '3', '5', '8'], ['2', '4', '7', '9']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Left Sorted', value: '[1, 3, 5, 8]' },
        { label: 'Right Sorted', value: '[2, 4, 7, 9]' },
      ],
    },
    {
      id: 'dc-merge-final',
      title: 'Final Combine: Fully Sorted Array',
      tag: 'RETURN',
      body: [
        'The final two 4-element halves are merged with two pointers stepping through left and right. The smaller item is placed into the output array.',
        'The result is the completely sorted array: [1, 2, 3, 4, 5, 7, 8, 9].',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'divconq',
        data: {
          level: 0,
          groups: [['1', '2', '3', '4', '5', '7', '8', '9']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Final Result', value: '[1, 2, 3, 4, 5, 7, 8, 9]', highlight: true },
        { label: 'Total Merging Passes', value: 'log2(8) = 3 passes' },
      ],
    },
    {
      id: 'dc-conclusion',
      title: 'Master Theorem & Complexity Analysis',
      tag: 'DONE',
      body: [
        'The recurrence relation is T(n) = 2T(n/2) + O(n). By the Master Theorem (Case 2), log2(2) = 1, giving exact O(n log n) runtime.',
        'Merge Sort is stable and guaranteed O(n log n) worst-case, but requires O(n) auxiliary space to hold the temporary merged arrays.',
      ],
      pseudoLines: [1, 8],
      diagramState: {
        type: 'divconq',
        data: {
          level: 0,
          groups: [['1', '2', '3', '4', '5', '7', '8', '9']],
          active: 0,
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n log n) guaranteed' },
        { label: 'Space Complexity', value: 'O(n) auxiliary' },
        { label: 'Stability', value: 'Stable sort', highlight: true },
      ],
    },
  ],
};

// Write the files
const lessonsDir = path.resolve(process.cwd(), 'src/lessons');

function writeLesson(lesson: LessonDef) {
  const filePath = path.join(lessonsDir, `${lesson.id}.ts`);
  const content = `import type { LessonDef } from '../types';\n\nconst lesson: LessonDef = ${JSON.stringify(lesson, null, 2)};\n\nexport default lesson;\n`;
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Generated and updated ${lesson.id}.ts (${lesson.steps.length} steps)`);
}

writeLesson(bigONotation);
writeLesson(memoryPointers);
writeLesson(recursion);
writeLesson(divideConquer);

console.log('Chapter 1 Foundations successfully generated.');
