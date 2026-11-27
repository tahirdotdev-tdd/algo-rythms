import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. STACK INTRODUCTION ───────────────────────────────────────────────────
const stackIntro: LessonDef = {
  id: 'stack-intro',
  chapterId: 4,
  lessonIdx: 1,
  totalInChapter: 7,
  title: 'Stack Introduction',
  insightLabel: 'Stack Pointer & State',
  pseudocode: [
    'class Stack:',
    '    data = []',
    '    top = -1',
    '',
    '    push(val):',
    '        top++',
    '        data[top] = val',
    '',
    '    pop():',
    '        if isEmpty(): throw Underflow',
    '        val = data[top]',
    '        top--',
    '        return val',
    '',
    '    peek(): return data[top]',
  ],
  steps: [
    {
      id: 'stk-setup',
      title: 'Goal & Sample Input: LIFO Discipline',
      tag: 'SETUP',
      body: [
        'A Stack is a linear data structure adhering strictly to the Last-In, First-Out (LIFO) principle: the last element added is always the first element removed.',
        'We examine push operations for values 10, 20, 30, inspect top with peek(), and then execute pop() operations.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'stack',
        data: {
          items: [],
          topIdx: -1,
        },
      },
      insightValues: [
        { label: 'Stack State', value: 'Empty' },
        { label: 'top pointer', value: '-1' },
        { label: 'Discipline', value: 'LIFO (Last-In, First-Out)' },
      ],
    },
    {
      id: 'stk-push-10',
      title: 'push(10): First Element on Base',
      tag: 'PUSH',
      body: [
        'Call push(10). top increments from -1 to 0. Value 10 is placed onto the base slab.',
        'top pointer now points directly to index 0 (Node 10).',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['10'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Pushed Value', value: '10' },
        { label: 'top pointer', value: '0' },
        { label: 'Stack Size', value: '1' },
      ],
    },
    {
      id: 'stk-push-20',
      title: 'push(20): Stacking on Top of 10',
      tag: 'PUSH',
      body: [
        'Call push(20). top increments to 1. Element 20 is stacked vertically above element 10.',
        'Element 10 is now inaccessible until element 20 is removed.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['10', '20'],
          topIdx: 1,
        },
      },
      insightValues: [
        { label: 'Pushed Value', value: '20' },
        { label: 'top pointer', value: '1' },
        { label: 'Stack Size', value: '2' },
      ],
    },
    {
      id: 'stk-push-30',
      title: 'push(30): Stacking on Top of 20',
      tag: 'PUSH',
      body: [
        'Call push(30). top increments to 2. Element 30 is placed at the top of the stack.',
        'top pointer now references Node 30 at index 2.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['10', '20', '30'],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'Pushed Value', value: '30' },
        { label: 'top pointer', value: '2' },
        { label: 'Stack Size', value: '3' },
      ],
    },
    {
      id: 'stk-peek',
      title: 'peek(): Read Top Without Removal',
      tag: 'VISIT',
      body: [
        'Call peek(). We inspect data[top] (30) in O(1) time.',
        'Unlike pop(), peek() leaves the stack completely unmodified; size remains 3 and top remains 2.',
      ],
      pseudoLines: [15],
      diagramState: {
        type: 'stack',
        data: {
          items: ['10', '20', '30'],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'peek() Result', value: '30', highlight: true },
        { label: 'Operation Time', value: 'O(1) instant' },
        { label: 'State Modified?', value: 'No' },
      ],
    },
    {
      id: 'stk-pop-30',
      title: 'pop(): Remove and Return Top (30)',
      tag: 'POP',
      body: [
        'Call pop(). The top element 30 is removed and returned.',
        'top pointer decrements from 2 to 1. The new top of stack is element 20.',
      ],
      pseudoLines: [9, 10, 11, 12, 13],
      diagramState: {
        type: 'stack',
        data: {
          items: ['10', '20'],
          topIdx: 1,
        },
      },
      insightValues: [
        { label: 'Popped Value', value: '30', highlight: true },
        { label: 'New top', value: '1 (val 20)' },
        { label: 'New Size', value: '2' },
      ],
    },
    {
      id: 'stk-pop-20',
      title: 'pop(): Remove and Return Top (20)',
      tag: 'POP',
      body: [
        'Call pop() again. Element 20 is removed and returned.',
        'top decrements to 0. Only element 10 remains in the stack.',
      ],
      pseudoLines: [9, 10, 11, 12, 13],
      diagramState: {
        type: 'stack',
        data: {
          items: ['10'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Popped Value', value: '20' },
        { label: 'New top', value: '0 (val 10)' },
        { label: 'New Size', value: '1' },
      ],
    },
    {
      id: 'stk-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'All primary stack operations (push, pop, peek) operate strictly in O(1) constant time, making it the bedrock data structure for call stacks, undo buffers, and syntax parsers.',
        'Common Pitfall: Calling pop() or peek() on an empty stack without checking isEmpty(), causing fatal stack underflow crashes.',
      ],
      pseudoLines: [5, 9, 10, 15],
      diagramState: {
        type: 'stack',
        data: {
          items: ['10'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Push Time', value: 'O(1) constant', highlight: true },
        { label: 'Pop Time', value: 'O(1) constant', highlight: true },
        { label: 'Peek Time', value: 'O(1) constant' },
      ],
    },
  ],
};

// ── 2. QUEUE INTRODUCTION ───────────────────────────────────────────────────
const queueIntro: LessonDef = {
  id: 'queue-intro',
  chapterId: 4,
  lessonIdx: 2,
  totalInChapter: 7,
  title: 'Queue Introduction',
  insightLabel: 'Front & Rear Pointers',
  pseudocode: [
    'class Queue:',
    '    data = []',
    '    front = 0, rear = -1',
    '',
    '    enqueue(val):',
    '        rear++',
    '        data[rear] = val',
    '',
    '    dequeue():',
    '        if isEmpty(): throw Underflow',
    '        val = data[front]',
    '        front++',
    '        return val',
  ],
  steps: [
    {
      id: 'q-setup',
      title: 'Goal & Sample Input: FIFO Discipline',
      tag: 'SETUP',
      body: [
        'A Queue is a linear data structure following the First-In, First-Out (FIFO) discipline: the first element enqueued is always the first element dequeued.',
        'We examine enqueueing 10, 20, 30, dequeueing the front element, and enqueueing 40.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'queue',
        data: {
          items: ['10'],
          frontIdx: 0,
          backIdx: 0,
        },
      },
      insightValues: [
        { label: 'Discipline', value: 'FIFO (First-In, First-Out)' },
        { label: 'front pointer', value: '0' },
        { label: 'rear pointer', value: '0' },
      ],
    },
    {
      id: 'q-enq-10',
      title: 'enqueue(10): First Item Enters',
      tag: 'PUSH',
      body: [
        'enqueue(10) places 10 at the rear of the queue.',
        'Both front and rear reference index 0. Queue contains: [10].',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'queue',
        data: {
          items: ['10'],
          frontIdx: 0,
          backIdx: 0,
        },
      },
      insightValues: [
        { label: 'Enqueued', value: '10' },
        { label: 'front', value: '0' },
        { label: 'rear', value: '0' },
      ],
    },
    {
      id: 'q-enq-20',
      title: 'enqueue(20): Rear Advances to Index 1',
      tag: 'PUSH',
      body: [
        'enqueue(20) inserts 20 behind 10. rear advances to index 1.',
        'front remains at index 0 because 10 is still the oldest item.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'queue',
        data: {
          items: ['10', '20'],
          frontIdx: 0,
          backIdx: 1,
        },
      },
      insightValues: [
        { label: 'Enqueued', value: '20' },
        { label: 'front', value: '0 (val 10)' },
        { label: 'rear', value: '1 (val 20)' },
      ],
    },
    {
      id: 'q-enq-30',
      title: 'enqueue(30): Rear Advances to Index 2',
      tag: 'PUSH',
      body: [
        'enqueue(30) inserts 30 behind 20. rear advances to index 2.',
        'The queue holds [10, 20, 30]. front points to 10; rear points to 30.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'queue',
        data: {
          items: ['10', '20', '30'],
          frontIdx: 0,
          backIdx: 2,
        },
      },
      insightValues: [
        { label: 'Enqueued', value: '30' },
        { label: 'front', value: '0' },
        { label: 'rear', value: '2' },
        { label: 'Queue Size', value: '3' },
      ],
    },
    {
      id: 'q-deq-10',
      title: 'dequeue(): Remove Front Item (10)',
      tag: 'POP',
      body: [
        'dequeue() removes and returns data[front] (10).',
        'front advances from 0 to 1. Element 20 is now the new front of the queue.',
      ],
      pseudoLines: [9, 10, 11, 12, 13],
      diagramState: {
        type: 'queue',
        data: {
          items: ['20', '30'],
          frontIdx: 0,
          backIdx: 1,
        },
      },
      insightValues: [
        { label: 'Dequeued Item', value: '10', highlight: true },
        { label: 'New front', value: 'Node 20' },
        { label: 'Remaining Size', value: '2' },
      ],
    },
    {
      id: 'q-enq-40',
      title: 'enqueue(40): Add 40 to Rear',
      tag: 'PUSH',
      body: [
        'enqueue(40) appends 40 to the rear. rear advances to index 2.',
        'Queue now holds [20, 30, 40]. FIFO order is strictly preserved.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'queue',
        data: {
          items: ['20', '30', '40'],
          frontIdx: 0,
          backIdx: 2,
        },
      },
      insightValues: [
        { label: 'Enqueued', value: '40' },
        { label: 'front', value: '20' },
        { label: 'rear', value: '40', highlight: true },
      ],
    },
    {
      id: 'q-peek',
      title: 'peek(): Inspect Front Item (20)',
      tag: 'VISIT',
      body: [
        'Calling peek() reads the front item (20) in O(1) time without modifying queue contents.',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'queue',
        data: {
          items: ['20', '30', '40'],
          frontIdx: 0,
          backIdx: 2,
        },
      },
      insightValues: [
        { label: 'peek() Value', value: '20', highlight: true },
        { label: 'Modified?', value: 'No' },
      ],
    },
    {
      id: 'q-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'Queues achieve O(1) enqueue and dequeue operations when implemented with a linked list or circular buffer.',
        'Common Pitfall: Implementing a queue using a simple array without pointer shifts, where dequeue() calls arr.shift(), triggering an expensive O(n) element relocation every time.',
      ],
      pseudoLines: [5, 9, 11],
      diagramState: {
        type: 'queue',
        data: {
          items: ['20', '30', '40'],
          frontIdx: 0,
          backIdx: 2,
        },
      },
      insightValues: [
        { label: 'Enqueue Time', value: 'O(1) constant', highlight: true },
        { label: 'Dequeue Time', value: 'O(1) constant', highlight: true },
        { label: 'Optimal Buffer', value: 'Circular Array or DLL' },
      ],
    },
  ],
};

// ── 3. MONOTONIC STACK ──────────────────────────────────────────────────────
const monotonicStack: LessonDef = {
  id: 'monotonic-stack',
  chapterId: 4,
  lessonIdx: 3,
  totalInChapter: 7,
  title: 'Monotonic Stack',
  insightLabel: 'Stack Monotonicity',
  pseudocode: [
    'function monotonicIncreasing(arr):',
    '    stack = []',
    '    for val in arr:',
    '        // Pop all elements greater than val',
    '        while stack.length > 0 and stack.top() > val:',
    '            stack.pop()',
    '        stack.push(val)',
    '    return stack',
  ],
  steps: [
    {
      id: 'ms-setup',
      title: 'Goal & Sample Input: Monotonic Ascending Order',
      tag: 'SETUP',
      body: [
        'A monotonic increasing stack guarantees elements are kept in strictly ascending order from bottom to top. Whenever an incoming element is smaller than the top, we pop elements until monotonicity is restored.',
        'We process array [3, 1, 4, 2, 5].',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'stack',
        data: {
          items: [],
          topIdx: -1,
        },
      },
      insightValues: [
        { label: 'Input Array', value: '[3, 1, 4, 2, 5]' },
        { label: 'Invariant', value: 'bottom < top (increasing)' },
      ],
    },
    {
      id: 'ms-push-3',
      title: 'Process 3: Push into Empty Stack',
      tag: 'PUSH',
      body: [
        'First element is 3. Since the stack is empty, 3 is pushed directly.',
        'Stack: [3]. top = 3.',
      ],
      pseudoLines: [3, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['3'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Current Input', value: '3' },
        { label: 'Action', value: 'push(3)' },
        { label: 'Stack State', value: '[3]' },
      ],
    },
    {
      id: 'ms-pop-3-for-1',
      title: 'Process 1: 1 < top(3) -> Pop 3!',
      tag: 'POP',
      body: [
        'Next element is 1. We compare 1 with top (3). Since 3 > 1, pushing 1 would violate monotonic increasing order!',
        'We pop 3. Stack becomes empty.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'stack',
        data: {
          items: [],
          topIdx: -1,
        },
      },
      insightValues: [
        { label: 'Incoming Value', value: '1' },
        { label: 'Comparison', value: '3 > 1 (Violates order)' },
        { label: 'Popped', value: '3', highlight: true },
      ],
    },
    {
      id: 'ms-push-1',
      title: 'Push 1: Stack is [1]',
      tag: 'PUSH',
      body: [
        'With 3 removed, the stack is empty. We push 1.',
        'Monotonic increasing order is preserved. Stack: [1].',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['1'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Stack State', value: '[1]' },
        { label: 'top', value: '1' },
      ],
    },
    {
      id: 'ms-push-4',
      title: 'Process 4: 4 > top(1) -> Push 4',
      tag: 'PUSH',
      body: [
        'Next element is 4. Compare with top (1): 4 > 1.',
        'Since 4 is greater than 1, pushing it preserves increasing order. Push 4. Stack: [1, 4].',
      ],
      pseudoLines: [5, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['1', '4'],
          topIdx: 1,
        },
      },
      insightValues: [
        { label: 'Incoming Value', value: '4' },
        { label: '4 > 1', value: 'Valid order' },
        { label: 'Stack State', value: '[1, 4]', highlight: true },
      ],
    },
    {
      id: 'ms-pop-4-for-2',
      title: 'Process 2: 2 < top(4) -> Pop 4!',
      tag: 'POP',
      body: [
        'Next element is 2. Compare with top (4): 4 > 2. Pop 4!',
        'Next compare with top (1): 2 > 1. 1 remains. We push 2. Stack: [1, 2].',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['1', '2'],
          topIdx: 1,
        },
      },
      insightValues: [
        { label: 'Popped', value: '4' },
        { label: 'Pushed', value: '2' },
        { label: 'Stack State', value: '[1, 2]' },
      ],
    },
    {
      id: 'ms-push-5',
      title: 'Process 5: 5 > top(2) -> Push 5',
      tag: 'PUSH',
      body: [
        'Final element is 5. Compare with top (2): 5 > 2.',
        'Push 5 directly. Final monotonic increasing stack: [1, 2, 5].',
      ],
      pseudoLines: [5, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['1', '2', '5'],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'Incoming Value', value: '5' },
        { label: 'Final Stack', value: '[1, 2, 5]', highlight: true },
      ],
    },
    {
      id: 'ms-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Monotonic stacks find next/previous greater or smaller elements in linear O(n) time. Although there is a nested while loop, each element is pushed once and popped at most once.',
        'Common Pitfall: Using strict > vs >=. Using > allows duplicates to stack, while >= enforces strictly distinct ascending values.',
      ],
      pseudoLines: [1, 3, 5, 7],
      diagramState: {
        type: 'stack',
        data: {
          items: ['1', '2', '5'],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n) amortized', highlight: true },
        { label: 'Space Complexity', value: 'O(n)' },
        { label: 'Total Operations', value: '<= 2n pushes/pops' },
      ],
    },
  ],
};

// ── 4. NEXT GREATER ELEMENT ─────────────────────────────────────────────────
const nextGreaterElement: LessonDef = {
  id: 'next-greater-element',
  chapterId: 4,
  lessonIdx: 4,
  totalInChapter: 7,
  title: 'Next Greater Element',
  insightLabel: 'Resolved Next Greater Mapping',
  pseudocode: [
    'function nextGreater(arr):',
    '    res = array of size n, filled with -1',
    '    stack = [] // stores indices',
    '    for i = 0 to n - 1:',
    '        while stack.length > 0 and arr[i] > arr[stack.top()]:',
    '            idx = stack.pop()',
    '            res[idx] = arr[i]',
    '        stack.push(i)',
    '    return res',
  ],
  steps: [
    {
      id: 'nge-setup',
      title: 'Goal & Sample Input: Find First Greater Right',
      tag: 'SETUP',
      body: [
        'For each element in an array, find the first element to its right that is strictly greater. If none exists, output -1.',
        'Input: [2, 1, 2, 4, 3]. We maintain a monotonic stack of indices waiting for their next greater element.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 2, 4, 3],
          highlighted: [0],
          pointers: [{ index: 0, label: 'i = 0' }],
        },
      },
      insightValues: [
        { label: 'Input Array', value: '[2, 1, 2, 4, 3]' },
        { label: 'Result So Far', value: '[-1, -1, -1, -1, -1]' },
      ],
    },
    {
      id: 'nge-idx-0-1',
      title: 'Push Index 0 (val 2) and Index 1 (val 1)',
      tag: 'PUSH',
      body: [
        'At i=0 (val 2): stack empty, push index 0.',
        'At i=1 (val 1): arr[1] (1) < arr[0] (2). Push index 1. Stack: [idx 0 (2), idx 1 (1)].',
      ],
      pseudoLines: [4, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 2, 4, 3],
          highlighted: [0, 1],
          pointers: [{ index: 1, label: 'i = 1' }],
        },
      },
      insightValues: [
        { label: 'Stack Indices', value: '[0, 1]' },
        { label: 'Stack Values', value: '[2, 1]' },
      ],
    },
    {
      id: 'nge-idx-2-resolve',
      title: 'At i=2 (val 2): Resolve Next Greater for val 1',
      tag: 'POP',
      body: [
        'At i=2 (val 2): arr[2] (2) > arr[stack.top()] (1).',
        'Pop index 1! The next greater element for index 1 (val 1) is 2! Set res[1] = 2.',
        'Next compare: arr[2] (2) is not > arr[0] (2). Stop popping. Push index 2. Stack: [idx 0, idx 2].',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 2, 4, 3],
          highlighted: [1, 2],
          pointers: [
            { index: 1, label: 'res[1] = 2' },
            { index: 2, label: 'i = 2' },
          ],
        },
      },
      insightValues: [
        { label: 'Resolved Index 1', value: 'res[1] = 2', highlight: true },
        { label: 'Stack', value: '[0, 2]' },
      ],
    },
    {
      id: 'nge-idx-3-resolve-all',
      title: 'At i=3 (val 4): Resolve Both 2s',
      tag: 'POP',
      body: [
        'At i=3 (val 4): arr[3] (4) > arr[2] (2). Pop index 2 -> res[2] = 4!',
        'Next: arr[3] (4) > arr[0] (2). Pop index 0 -> res[0] = 4!',
        'Stack is empty. Push index 3. Stack: [idx 3 (4)].',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 2, 4, 3],
          highlighted: [0, 2, 3],
          pointers: [
            { index: 0, label: 'res[0] = 4' },
            { index: 3, label: 'i = 3 (val 4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Resolved Index 2', value: 'res[2] = 4', highlight: true },
        { label: 'Resolved Index 0', value: 'res[0] = 4', highlight: true },
        { label: 'Stack', value: '[3]' },
      ],
    },
    {
      id: 'nge-idx-4',
      title: 'At i=4 (val 3): 3 < 4 -> Push Index 4',
      tag: 'PUSH',
      body: [
        'At i=4 (val 3): arr[4] (3) < arr[3] (4). No pop triggered.',
        'Push index 4. Stack: [idx 3 (4), idx 4 (3)].',
      ],
      pseudoLines: [4, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 2, 4, 3],
          highlighted: [3, 4],
          pointers: [{ index: 4, label: 'i = 4 (val 3)' }],
        },
      },
      insightValues: [
        { label: 'Stack Indices', value: '[3, 4]' },
        { label: 'Stack Values', value: '[4, 3]' },
      ],
    },
    {
      id: 'nge-unresolved',
      title: 'Loop Ends: Remaining Indices Have No Greater Element',
      tag: 'VISIT',
      body: [
        'The loop terminates. Indices remaining in the stack (3 and 4) have no elements to their right that exceed them.',
        'Their entries retain the default initial value of -1: res[3] = -1, res[4] = -1.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 2, 4, -1, -1],
          highlighted: [3, 4],
          pointers: [{ index: 3, label: 'no greater right (-1)' }],
        },
      },
      insightValues: [
        { label: 'res[3]', value: '-1' },
        { label: 'res[4]', value: '-1' },
        { label: 'Final Output', value: '[4, 2, 4, -1, -1]', highlight: true },
      ],
    },
    {
      id: 'nge-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Next Greater Element completes in O(n) linear time and O(n) space. Brute force would require O(n^2) time.',
        'Common Pitfall: Storing values in the stack instead of indices. When duplicate values appear, indices are required to correctly assign answers in the output array.',
      ],
      pseudoLines: [1, 4, 5, 6, 9],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 2, 4, -1, -1],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(n)' },
        { label: 'Stack Type', value: 'Monotonic decreasing indices', highlight: true },
      ],
    },
  ],
};

// ── 5. VALID PARENTHESES ────────────────────────────────────────────────────
const validParentheses: LessonDef = {
  id: 'valid-parentheses',
  chapterId: 4,
  lessonIdx: 5,
  totalInChapter: 7,
  title: 'Valid Parentheses',
  insightLabel: 'Bracket Stack Matching',
  pseudocode: [
    'function isValid(s):',
    '    stack = []',
    '    map = {\')\': \'(\', \'}\': \'{\', \']\': \'[\'}',
    '    for char in s:',
    '        if char in map.values(): // opener',
    '            stack.push(char)',
    '        else: // closer',
    '            if stack.isEmpty() or stack.pop() != map[char]:',
    '                return false',
    '    return stack.isEmpty()',
  ],
  steps: [
    {
      id: 'vp-setup',
      title: 'Goal & Sample Input: Balanced Bracket Matching',
      tag: 'SETUP',
      body: [
        'Determine if a bracket string is valid. Open brackets must be closed by the same type of bracket in the correct reverse (LIFO) order.',
        'Sample input: "{ [ ( ) ] }". We initialize an empty stack.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'stack',
        data: {
          items: [],
          topIdx: -1,
        },
      },
      insightValues: [
        { label: 'Input String', value: '"{ [ ( ) ] }"' },
        { label: 'Stack State', value: 'Empty' },
      ],
    },
    {
      id: 'vp-push-curly',
      title: 'Process \'{\': Push Opener',
      tag: 'PUSH',
      body: [
        'First character is \'{\'. Since it is an opening bracket, push to stack.',
        'Stack: [\'{\'].',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'stack',
        data: {
          items: ['{'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Processed', value: '\'{\'' },
        { label: 'Action', value: 'push(\'{\')' },
      ],
    },
    {
      id: 'vp-push-square',
      title: 'Process \'[\': Push Opener',
      tag: 'PUSH',
      body: [
        'Next character is \'[\'. Push to stack.',
        'Stack: [\'{\', \'[\']. top is now \'[\'.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'stack',
        data: {
          items: ['{', '['],
          topIdx: 1,
        },
      },
      insightValues: [
        { label: 'Processed', value: '\'[\'' },
        { label: 'Stack Depth', value: '2' },
      ],
    },
    {
      id: 'vp-push-round',
      title: 'Process \'(\': Push Opener',
      tag: 'PUSH',
      body: [
        'Next character is \'(\'. Push to stack.',
        'Stack: [\'{\', \'[\', \'(\']. Deepest nested opener is now \'(\'.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'stack',
        data: {
          items: ['{', '[', '('],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'Processed', value: '\'(\'' },
        { label: 'Top Opener', value: '\'(\'' },
      ],
    },
    {
      id: 'vp-pop-round',
      title: 'Process \')\': Match and Pop \'(\'',
      tag: 'POP',
      body: [
        'Next character is \')\'. This is a closing bracket.',
        'Pop top of stack: \'(\'. Since \')\' matches \'(\', this pair is valid! Stack: [\'{\', \'[\'].',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'stack',
        data: {
          items: ['{', '['],
          topIdx: 1,
        },
      },
      insightValues: [
        { label: 'Closer', value: '\')\'' },
        { label: 'Matched With', value: '\'(\'', highlight: true },
        { label: 'Valid Pair', value: 'Yes' },
      ],
    },
    {
      id: 'vp-pop-square',
      title: 'Process \']\': Match and Pop \'[\'',
      tag: 'POP',
      body: [
        'Next character is \']\'. Pop top of stack: \'[\'.',
        'Bracket types match! Stack: [\'{\'].',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'stack',
        data: {
          items: ['{'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Closer', value: '\']\'' },
        { label: 'Matched With', value: '\'[\'' },
      ],
    },
    {
      id: 'vp-pop-curly',
      title: 'Process \'}\': Match and Pop \'{\'',
      tag: 'POP',
      body: [
        'Final character is \'}\'. Pop top of stack: \'{\'.',
        'Matches! Stack is now completely empty.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'stack',
        data: {
          items: [],
          topIdx: -1,
        },
      },
      insightValues: [
        { label: 'Closer', value: '\'}\'' },
        { label: 'Stack State', value: 'Empty (All Matched)', highlight: true },
      ],
    },
    {
      id: 'vp-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'All brackets matched and stack.isEmpty() is true. The string is VALID. Runs in O(n) time and O(n) auxiliary space.',
        'Common Pitfall: Forgetting to check if stack.isEmpty() at the end. Strings like "(((" will pop nothing and leave unmatched openers in the stack.',
      ],
      pseudoLines: [10],
      diagramState: {
        type: 'stack',
        data: {
          items: [],
          topIdx: -1,
        },
      },
      insightValues: [
        { label: 'Result', value: 'true (Valid)', highlight: true },
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(n)' },
      ],
    },
  ],
};

// ── 6. MIN STACK ────────────────────────────────────────────────────────────
const minStack: LessonDef = {
  id: 'min-stack',
  chapterId: 4,
  lessonIdx: 6,
  totalInChapter: 7,
  title: 'Min Stack',
  insightLabel: 'Parallel Minimum Stack',
  pseudocode: [
    'class MinStack:',
    '    stack = []',
    '    minStack = []',
    '',
    '    push(val):',
    '        stack.push(val)',
    '        newMin = minStack.isEmpty() ? val : min(val, minStack.top())',
    '        minStack.push(newMin)',
    '',
    '    pop():',
    '        stack.pop()',
    '        minStack.pop()',
    '',
    '    getMin(): return minStack.top()',
  ],
  steps: [
    {
      id: 'mstk-setup',
      title: 'Goal & Architecture: O(1) Minimum Retrieval',
      tag: 'SETUP',
      body: [
        'Design a stack that retrieves the minimum element in O(1) time without iterating through elements.',
        'We pair the primary stack with a parallel minStack that stores the running minimum at every height.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'stack',
        data: {
          items: [],
          topIdx: -1,
        },
      },
      insightValues: [
        { label: 'Architecture', value: 'Dual Stacks (data + min)' },
        { label: 'getMin() Complexity', value: 'O(1) instant' },
      ],
    },
    {
      id: 'mstk-push-5',
      title: 'push(5): First Item Becomes Min',
      tag: 'PUSH',
      body: [
        'Call push(5). Data stack receives 5.',
        'Since minStack is empty, minStack receives 5. Current min = 5.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'stack',
        data: {
          items: ['5 (min: 5)'],
          topIdx: 0,
        },
      },
      insightValues: [
        { label: 'Pushed', value: '5' },
        { label: 'Current Min', value: '5' },
      ],
    },
    {
      id: 'mstk-push-3',
      title: 'push(3): 3 < 5 -> New Min 3',
      tag: 'PUSH',
      body: [
        'Call push(3). Data stack gets 3.',
        'Compute min(3, minStack.top()) = min(3, 5) = 3. minStack receives 3. Current min = 3.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'stack',
        data: {
          items: ['5 (min: 5)', '3 (min: 3)'],
          topIdx: 1,
        },
      },
      insightValues: [
        { label: 'Pushed', value: '3' },
        { label: 'New Minimum', value: '3', highlight: true },
      ],
    },
    {
      id: 'mstk-push-7',
      title: 'push(7): 7 > 3 -> Min Remains 3',
      tag: 'PUSH',
      body: [
        'Call push(7). Data stack gets 7.',
        'Compute min(7, 3) = 3. minStack receives 3. Current min remains 3.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'stack',
        data: {
          items: ['5 (min: 5)', '3 (min: 3)', '7 (min: 3)'],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'Pushed', value: '7' },
        { label: 'Current Min', value: '3' },
      ],
    },
    {
      id: 'mstk-push-2',
      title: 'push(2): 2 < 3 -> New Min 2',
      tag: 'PUSH',
      body: [
        'Call push(2). Data stack gets 2.',
        'Compute min(2, 3) = 2. minStack receives 2. Current min becomes 2.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'stack',
        data: {
          items: ['5 (min: 5)', '3 (min: 3)', '7 (min: 3)', '2 (min: 2)'],
          topIdx: 3,
        },
      },
      insightValues: [
        { label: 'Pushed', value: '2' },
        { label: 'New Minimum', value: '2', highlight: true },
      ],
    },
    {
      id: 'mstk-getmin',
      title: 'getMin(): Read Min in O(1)',
      tag: 'VISIT',
      body: [
        'Call getMin(). Read minStack.top() directly: 2.',
        'No scan across elements is needed. The minimum is retrieved in exactly 1 operation.',
      ],
      pseudoLines: [14],
      diagramState: {
        type: 'stack',
        data: {
          items: ['5 (min: 5)', '3 (min: 3)', '7 (min: 3)', '2 (min: 2)'],
          topIdx: 3,
        },
      },
      insightValues: [
        { label: 'getMin() Result', value: '2', highlight: true },
        { label: 'Lookup Speed', value: 'O(1) instant' },
      ],
    },
    {
      id: 'mstk-pop',
      title: 'pop(): Restore Previous Min (3)',
      tag: 'POP',
      body: [
        'Call pop(). Pop 2 from data stack AND pop 2 from minStack.',
        'minStack.top() is now 3. The previous minimum of 3 is automatically restored without any searching!',
      ],
      pseudoLines: [10, 11, 12],
      diagramState: {
        type: 'stack',
        data: {
          items: ['5 (min: 5)', '3 (min: 3)', '7 (min: 3)'],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'Popped Value', value: '2' },
        { label: 'Restored Min', value: '3', highlight: true },
      ],
    },
    {
      id: 'mstk-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'All operations (push, pop, top, getMin) run in strictly O(1) time with O(n) auxiliary space.',
        'Common Pitfall: Using a single min integer variable instead of a stack. When the minimum element is popped, a single variable cannot remember what the previous minimum was.',
      ],
      pseudoLines: [5, 10, 14],
      diagramState: {
        type: 'stack',
        data: {
          items: ['5 (min: 5)', '3 (min: 3)', '7 (min: 3)'],
          topIdx: 2,
        },
      },
      insightValues: [
        { label: 'getMin() Time', value: 'O(1) strictly', highlight: true },
        { label: 'push() / pop() Time', value: 'O(1) strictly' },
        { label: 'Space Overhead', value: 'O(n) auxiliary stack' },
      ],
    },
  ],
};

// ── 7. CIRCULAR QUEUE ───────────────────────────────────────────────────────
const circularQueue: LessonDef = {
  id: 'circular-queue',
  chapterId: 4,
  lessonIdx: 7,
  totalInChapter: 7,
  title: 'Circular Queue',
  insightLabel: 'Ring Buffer Pointers',
  pseudocode: [
    'class CircularQueue:',
    '    data = new Array(capacity)',
    '    front = 0, rear = -1, size = 0',
    '',
    '    enqueue(val):',
    '        if size == capacity: return false',
    '        rear = (rear + 1) % capacity',
    '        data[rear] = val; size++',
    '',
    '    dequeue():',
    '        if size == 0: return false',
    '        front = (front + 1) % capacity',
    '        size--',
  ],
  steps: [
    {
      id: 'cq-setup',
      title: 'Goal & Sample Input: Ring Buffer Reuse',
      tag: 'SETUP',
      body: [
        'Standard array queues waste vacant slots at the front after dequeuing. A Circular Queue connects the end back to the beginning using modulo arithmetic: (index + 1) % capacity.',
        'We set capacity = 4 and enqueue 10, 20, 30.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'queue',
        data: {
          items: ['10', '20', '30'],
          frontIdx: 0,
          backIdx: 2,
        },
      },
      insightValues: [
        { label: 'Capacity', value: '4' },
        { label: 'front', value: '0' },
        { label: 'rear', value: '2' },
        { label: 'Size', value: '3' },
      ],
    },
    {
      id: 'cq-deq-10',
      title: 'dequeue(): Free Slot 0 at Front',
      tag: 'POP',
      body: [
        'Call dequeue(). Element 10 is removed.',
        'front advances: front = (0 + 1) % 4 = 1. Slot 0 is now vacant and eligible for reuse.',
      ],
      pseudoLines: [10, 11, 12, 13],
      diagramState: {
        type: 'queue',
        data: {
          items: ['_', '20', '30'],
          frontIdx: 1,
          backIdx: 2,
        },
      },
      insightValues: [
        { label: 'Dequeued', value: '10' },
        { label: 'front', value: '1' },
        { label: 'Vacant Slot', value: 'Index 0 is free', highlight: true },
      ],
    },
    {
      id: 'cq-enq-40',
      title: 'enqueue(40): Place at Rear (Index 3)',
      tag: 'PUSH',
      body: [
        'Call enqueue(40). rear = (2 + 1) % 4 = 3.',
        'Element 40 occupies the last slot in the linear array. Queue: [_, 20, 30, 40].',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'queue',
        data: {
          items: ['_', '20', '30', '40'],
          frontIdx: 1,
          backIdx: 3,
        },
      },
      insightValues: [
        { label: 'Enqueued', value: '40' },
        { label: 'rear', value: '3' },
        { label: 'Next rear index', value: '(3 + 1) % 4 = 0 (wraps!)' },
      ],
    },
    {
      id: 'cq-wrap-around',
      title: 'enqueue(50): Wrap Around to Index 0!',
      tag: 'PUSH',
      body: [
        'Call enqueue(50). rear = (3 + 1) % 4 = 0.',
        'Instead of failing due to buffer overflow, 50 wraps around and reuses vacant slot 0! Queue: [50, 20, 30, 40].',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'queue',
        data: {
          items: ['50', '20', '30', '40'],
          frontIdx: 1,
          backIdx: 0,
        },
      },
      insightValues: [
        { label: 'Enqueued Value', value: '50' },
        { label: 'rear Wrapped To', value: 'Index 0', highlight: true },
        { label: 'front', value: 'Index 1' },
      ],
    },
    {
      id: 'cq-check-full',
      title: 'Full Buffer Detection: Size == Capacity',
      tag: 'COMPARE',
      body: [
        'Queue now holds 4 elements: size (4) == capacity (4).',
        'Any subsequent enqueue() attempt will return false without memory reallocation.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'queue',
        data: {
          items: ['50', '20', '30', '40'],
          frontIdx: 1,
          backIdx: 0,
        },
      },
      insightValues: [
        { label: 'Current Size', value: '4' },
        { label: 'Capacity', value: '4' },
        { label: 'Buffer Status', value: 'Full', highlight: true },
      ],
    },
    {
      id: 'cq-deq-20',
      title: 'dequeue(): Remove 20 from Index 1',
      tag: 'POP',
      body: [
        'Call dequeue(). Item 20 at index 1 is removed.',
        'front advances: front = (1 + 1) % 4 = 2. Slot 1 is now vacant.',
      ],
      pseudoLines: [10, 11, 12, 13],
      diagramState: {
        type: 'queue',
        data: {
          items: ['50', '_', '30', '40'],
          frontIdx: 2,
          backIdx: 0,
        },
      },
      insightValues: [
        { label: 'Dequeued', value: '20' },
        { label: 'New front', value: '2 (val 30)' },
        { label: 'Size', value: '3' },
      ],
    },
    {
      id: 'cq-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Circular queues provide optimal O(1) enqueue and dequeue operations within a static, preallocated memory buffer. They are widely used in OS scheduler run-queues, network packet buffers, and audio streams.',
        'Common Pitfall: Ambiguity between full and empty queue states when only tracking front and rear pointers (since both states have front == rear). Always track an explicit size counter or leave one sentinel slot empty.',
      ],
      pseudoLines: [1, 6, 7, 11],
      diagramState: {
        type: 'queue',
        data: {
          items: ['50', '_', '30', '40'],
          frontIdx: 2,
          backIdx: 0,
        },
      },
      insightValues: [
        { label: 'Enqueue Time', value: 'O(1) constant', highlight: true },
        { label: 'Dequeue Time', value: 'O(1) constant', highlight: true },
        { label: 'Memory Efficiency', value: '100% buffer reuse' },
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

writeLesson(stackIntro);
writeLesson(queueIntro);
writeLesson(monotonicStack);
writeLesson(nextGreaterElement);
writeLesson(validParentheses);
writeLesson(minStack);
writeLesson(circularQueue);

console.log('Chapter 4 Stacks & Queues successfully generated.');
