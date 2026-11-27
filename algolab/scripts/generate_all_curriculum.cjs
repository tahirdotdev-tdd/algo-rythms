const fs = require('fs');
const path = require('path');

const LESSONS_DIR = path.resolve(__dirname, '../src/lessons');

function writeLesson(id, content) {
  const filePath = path.join(LESSONS_DIR, `${id}.ts`);
  if (fs.existsSync(filePath)) {
    console.log(`Skipping existing: ${id}.ts`);
    return;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Generated: ${id}.ts`);
}

// ─────────────────────────────────────────────────────────────────────────────
// Chapter definitions with full steps, pseudocode, diagrams, and insights
// ─────────────────────────────────────────────────────────────────────────────
const CURRICULUM = [
  // ── CHAPTER 2: Arrays & Strings (10) ──────────────────────────────────────
  {
    id: 'arrays-intro', chapterId: 2, lessonIdx: 1, totalInChapter: 10,
    title: 'Arrays Introduction', insightLabel: 'Memory Offsets',
    pseudocode: [
      'int arr[5] = {10, 20, 30, 40, 50};',
      '// O(1) Index Access: base + (index * size)',
      'val = arr[2]; // returns 30 directly',
      '// O(n) Insertion at index 1:',
      'for i = length - 1 down to 1:',
      '    arr[i + 1] = arr[i]; // shift right',
      'arr[1] = 99;',
    ],
    steps: [
      { id: 'arr-mem', title: 'Contiguous Memory Layout', tag: 'INFO',
        body: ['An array stores elements in contiguous memory blocks. Because memory addresses are strictly sequential, the CPU computes element locations in O(1) time using: address = base + index * sizeof(type).',
              'This layout maximizes CPU cache line utilization, making arrays the fastest structure for sequential reads.'],
        pseudoLines: [1, 2], diagramState: { type: 'array', data: { values: [10, 20, 30, 40, 50], highlighted: [0] } },
        insightValues: [{ label: 'Base Address', value: '0x1000' }, { label: 'Element Size', value: '4 bytes' }] },
      { id: 'arr-acc', title: 'O(1) Direct Element Access', tag: 'VISIT',
        body: ['Fetching arr[2] calculates address 0x1008 directly without scanning prior elements.',
              'No pointer following is needed; access time is invariant to array length.'],
        pseudoLines: [2, 3], diagramState: { type: 'array', data: { values: [10, 20, 30, 40, 50], highlighted: [2], pointers: [{ index: 2, label: 'arr[2]' }] } },
        insightValues: [{ label: 'Offset', value: '+8 bytes' }, { label: 'Value', value: '30', highlight: true }] },
      { id: 'arr-ins', title: 'Shifting Elements for Insertion', tag: 'SWAP',
        body: ['Inserting at index 1 requires shifting elements at index 1..4 rightward by one slot to avoid overwriting data.',
              'In the worst case (inserting at index 0), shifting all n elements takes O(n) operations.'],
        pseudoLines: [4, 5, 6, 7], diagramState: { type: 'array', data: { values: [10, 99, 20, 30, 40], highlighted: [1], pointers: [{ index: 1, label: '99' }] } },
        insightValues: [{ label: 'Shift Cost', value: 'O(n)' }, { label: 'New Size', value: '5' }] }
    ]
  },
  {
    id: 'dynamic-arrays', chapterId: 2, lessonIdx: 2, totalInChapter: 10,
    title: 'Dynamic Arrays', insightLabel: 'Capacity & Resizing',
    pseudocode: [
      'function append(val):',
      '    if size == capacity:',
      '        new_capacity = capacity * 2',
      '        new_buf = allocate(new_capacity)',
      '        copy(old_buf, new_buf)',
      '        capacity = new_capacity',
      '    arr[size++] = val',
    ],
    steps: [
      { id: 'dyn-cap', title: 'Capacity Threshold Reached', tag: 'COMPARE',
        body: ['When a dynamic array (like std::vector or ArrayList) runs out of preallocated capacity, it must reallocate.',
              'Here size = 4 and capacity = 4. Appending a 5th element triggers a geometric resizing.'],
        pseudoLines: [2, 3], diagramState: { type: 'array', data: { values: [1, 2, 3, 4], highlighted: [0, 1, 2, 3] } },
        insightValues: [{ label: 'Size', value: '4' }, { label: 'Capacity', value: '4' }, { label: 'Status', value: 'FULL', highlight: true }] },
      { id: 'dyn-grow', title: 'Doubling Memory Buffer', tag: 'GROW',
        body: ['The array allocates a new buffer of capacity 8 (doubling the prior capacity) and copies existing elements over.',
              'Geometric doubling ensures that resizing work amortizes to O(1) per append over time.'],
        pseudoLines: [4, 5, 6, 7], diagramState: { type: 'array', data: { values: [1, 2, 3, 4, 5, 0, 0, 0], highlighted: [4] } },
        insightValues: [{ label: 'New Capacity', value: '8' }, { label: 'Amortized Cost', value: 'O(1)', highlight: true }] }
    ]
  },
  {
    id: 'two-pointers', chapterId: 2, lessonIdx: 3, totalInChapter: 10,
    title: 'Two Pointers', insightLabel: 'Left & Right Pointers',
    pseudocode: [
      'left = 0, right = arr.length - 1',
      'while left < right:',
      '    sum = arr[left] + arr[right]',
      '    if sum == target: return (left, right)',
      '    else if sum < target: left++',
      '    else: right--',
    ],
    steps: [
      { id: 'tp-init', title: 'Initialize Inward Pointers', tag: 'VISIT',
        body: ['In a sorted array, placing one pointer at the start and one at the end allows us to find a pair matching target 9 in O(n) time.',
              'arr[0] + arr[5] = 1 + 10 = 11. Since 11 > 9, we decrement the right pointer.'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'array', data: { values: [1, 2, 4, 5, 7, 10], highlighted: [0, 5], pointers: [{ index: 0, label: 'L' }, { index: 5, label: 'R' }] } },
        insightValues: [{ label: 'arr[L] + arr[R]', value: '1 + 10 = 11' }, { label: 'Target', value: '9' }] },
      { id: 'tp-match', title: 'Converging to Target Pair', tag: 'FOUND',
        body: ['With right at index 4 (value 7) and left moved to index 1 (value 2), arr[1] + arr[4] = 2 + 7 = 9.',
              'Match found in a single pass without extra memory allocations!'],
        pseudoLines: [4], diagramState: { type: 'array', data: { values: [1, 2, 4, 5, 7, 10], highlighted: [1, 4], pointers: [{ index: 1, label: '2' }, { index: 4, label: '7' }] } },
        insightValues: [{ label: 'Result', value: 'Indices [1, 4]', highlight: true }, { label: 'Time', value: 'O(n)' }] }
    ]
  },
  {
    id: 'sliding-window', chapterId: 2, lessonIdx: 4, totalInChapter: 10,
    title: 'Sliding Window', insightLabel: 'Window Sum',
    pseudocode: [
      '// Find maximum sum subarray of size k=3',
      'sum = sum(arr[0..k-1]); max_sum = sum',
      'for i = k to arr.length - 1:',
      '    sum += arr[i] - arr[i - k] // add new, remove old',
      '    max_sum = max(max_sum, sum)',
    ],
    steps: [
      { id: 'sw-win', title: 'Fixed Size Subarray Window', tag: 'VISIT',
        body: ['Given arr = [2, 1, 5, 1, 3, 2] and k = 3, initial window sum is 2 + 1 + 5 = 8.',
              'To slide the window, we subtract the leaving element arr[0] and add the entering element arr[3].'],
        pseudoLines: [2, 3], diagramState: { type: 'array', data: { values: [2, 1, 5, 1, 3, 2], highlighted: [0, 1, 2], pointers: [{ index: 0, label: 'start' }, { index: 2, label: 'end' }] } },
        insightValues: [{ label: 'Initial Sum', value: '8' }, { label: 'Window k', value: '3' }] },
      { id: 'sw-opt', title: 'O(1) Window Slide Update', tag: 'FOUND',
        body: ['Sliding to [5, 1, 3] gives sum = 7 - 1 + 3 = 9. This is the global maximum subarray sum of size 3.',
              'Sliding window achieves linear O(n) performance by reusing overlapping computations.'],
        pseudoLines: [4, 5], diagramState: { type: 'array', data: { values: [2, 1, 5, 1, 3, 2], highlighted: [2, 3, 4], pointers: [{ index: 2, label: 'max' }] } },
        insightValues: [{ label: 'Max Sum', value: '9', highlight: true }, { label: 'Window', value: '[5, 1, 3]' }] }
    ]
  },
  {
    id: 'prefix-sums', chapterId: 2, lessonIdx: 5, totalInChapter: 10,
    title: 'Prefix Sums', insightLabel: 'Cumulative Sums',
    pseudocode: [
      'P[0] = arr[0]',
      'for i = 1 to n - 1: P[i] = P[i-1] + arr[i]',
      '// Range sum [L, R] in O(1):',
      'range_sum = P[R] - (L > 0 ? P[L-1] : 0)',
    ],
    steps: [
      { id: 'pref-init', title: 'Precomputing Cumulative Sums', tag: 'GROW',
        body: ['Prefix sums precompute running totals: P[i] holds the sum of all elements from arr[0] through arr[i].',
              'Given [3, 1, 4, 2], prefix sum array P is [3, 4, 8, 10].'],
        pseudoLines: [1, 2], diagramState: { type: 'array', data: { values: [3, 4, 8, 10], highlighted: [0, 1, 2, 3] } },
        insightValues: [{ label: 'Array', value: '[3, 1, 4, 2]' }, { label: 'Prefix', value: '[3, 4, 8, 10]' }] },
      { id: 'pref-calc', title: 'Constant Time Range Sum Query', tag: 'FOUND',
        body: ['Querying sum(arr[1..3]) is answered immediately by P[3] - P[0] = 10 - 3 = 7.',
              'Any range sum answers in O(1) time regardless of range size.'],
        pseudoLines: [4], diagramState: { type: 'array', data: { values: [3, 4, 8, 10], highlighted: [0, 3] } },
        insightValues: [{ label: 'Range [1, 3]', value: '7', highlight: true }, { label: 'Query Time', value: 'O(1)' }] }
    ]
  },
  {
    id: 'string-manipulation', chapterId: 2, lessonIdx: 6, totalInChapter: 10,
    title: 'String Manipulation', insightLabel: 'Pointers',
    pseudocode: [
      'chars = str.toCharArray()',
      'i = 0, j = chars.length - 1',
      'while i < j:',
      '    swap(chars[i], chars[j])',
      '    i++; j--',
    ],
    steps: [
      { id: 'str-swap', title: 'Two-Pointer In-Place Reversal', tag: 'SWAP',
        body: ['Strings are sequences of characters. Reversing "HELLO" in-place swaps chars[i] and chars[j] while incrementing i and decrementing j.',
              'This achieves O(n) runtime with zero heap allocations.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'array', data: { values: ['O', 'L', 'L', 'E', 'H'], highlighted: [0, 4] } },
        insightValues: [{ label: 'Output', value: '"OLLEH"', highlight: true }, { label: 'Space', value: 'O(1)' }] }
    ]
  },
  {
    id: 'anagrams-hashing', chapterId: 2, lessonIdx: 7, totalInChapter: 10,
    title: 'Anagrams & Hashing', insightLabel: 'Bucket Counters',
    pseudocode: [
      'counts = new int[26]',
      'for c in s: counts[c - "a"]++',
      'for c in t: counts[c - "a"]--',
      'for cnt in counts: if cnt != 0: return false',
      'return true',
    ],
    steps: [
      { id: 'ana-h', title: 'Frequency Array as Hash Map', tag: 'HASH',
        body: ['To check if "listen" and "silent" are anagrams, we count letter frequencies in a 26-slot array.',
              'Incrementing for word 1 and decrementing for word 2 leaves all slots at zero for valid anagrams in O(n) time.'],
        pseudoLines: [1, 2, 3, 4], diagramState: { type: 'array', data: { values: [0, 0, 0, 0, 0, 0, 0], highlighted: [0, 1, 2] } },
        insightValues: [{ label: 'Memory', value: '26 ints (O(1))' }, { label: 'Result', value: 'Valid Anagram', highlight: true }] }
    ]
  },
  {
    id: 'binary-search-arrays', chapterId: 2, lessonIdx: 8, totalInChapter: 10,
    title: 'Binary Search on Arrays', insightLabel: 'Search Bounds',
    pseudocode: [
      'lo = 0, hi = n - 1',
      'while lo <= hi:',
      '    mid = (lo + hi) / 2',
      '    if arr[mid] == target: return mid',
      '    if arr[mid] < target: lo = mid + 1',
      '    else: hi = mid - 1',
    ],
    steps: [
      { id: 'bs-a', title: 'Halving Sorted Search Space', tag: 'COMPARE',
        body: ['Binary search eliminates half the remaining elements with every single comparison.',
              'Searching for 10 in [2, 4, 6, 8, 10, 12, 14] tests mid=8, rejects the left half, and locates 10 in 3 steps.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'array', data: { values: [2, 4, 6, 8, 10, 12, 14], highlighted: [4], pointers: [{ index: 4, label: '10' }] } },
        insightValues: [{ label: 'Target', value: '10' }, { label: 'Complexity', value: 'O(log n)', highlight: true }] }
    ]
  },
  {
    id: 'kadane-algorithm', chapterId: 2, lessonIdx: 9, totalInChapter: 10,
    title: "Kadane's Algorithm", insightLabel: 'Max Subarray',
    pseudocode: [
      'max_sum = current = arr[0]',
      'for x in arr[1..]:',
      '    current = max(x, current + x)',
      '    max_sum = max(max_sum, current)',
    ],
    steps: [
      { id: 'kad-run', title: 'Local Greedy Choice', tag: 'COMPARE',
        body: ['At each element, Kadane asks: is it better to extend the existing sum or start a new subarray here? Negative sums are dropped immediately.',
              'Maximum subarray sum of [-2, 1, -3, 4, -1, 2, 1, -5, 4] is 6 ([4, -1, 2, 1]).'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'array', data: { values: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlighted: [3, 4, 5, 6] } },
        insightValues: [{ label: 'Max Subarray', value: '6', highlight: true }, { label: 'Time', value: 'O(n)' }] }
    ]
  },
  {
    id: 'dutch-flag', chapterId: 2, lessonIdx: 10, totalInChapter: 10,
    title: 'Dutch National Flag', insightLabel: '3-Way Partition',
    pseudocode: [
      'low = 0, mid = 0, high = n - 1',
      'while mid <= high:',
      '    if arr[mid] == 0: swap(low++, mid++)',
      '    else if arr[mid] == 1: mid++',
      '    else: swap(mid, high--)',
    ],
    steps: [
      { id: 'dnf-run', title: 'Three-Way In-Place Partition', tag: 'SWAP',
        body: ['Partitions an array of 0s, 1s, and 2s in a single pass with O(1) space using three converging pointers.',
              'Result [0, 0, 1, 1, 2, 2] is fully sorted in O(n) time.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'array', data: { values: [0, 0, 1, 1, 2, 2], highlighted: [0, 1, 2, 3, 4, 5] } },
        insightValues: [{ label: 'Sorted', value: '0s | 1s | 2s', highlight: true }, { label: 'Passes', value: '1 (O(n))' }] }
    ]
  },

  // ── CHAPTER 3: Linked Lists (6) ──────────────────────────────────────────
  {
    id: 'linked-list-intro', chapterId: 3, lessonIdx: 1, totalInChapter: 6,
    title: 'Linked List Intro', insightLabel: 'Pointers',
    pseudocode: [
      'class Node: val, next',
      '// Insert at head: O(1)',
      'new_node.next = head',
      'head = new_node',
      '// Traversal: O(n)',
      'curr = head',
      'while curr != null: curr = curr.next',
    ],
    steps: [
      { id: 'll-nodes', title: 'Nodes and Dynamic Pointer Chains', tag: 'INFO',
        body: ['Unlike arrays, linked list nodes live scattered across heap memory, chained together by pointer references.',
              'Inserting at the head takes O(1) time with no shifting required.'],
        pseudoLines: [1, 2, 3, 4], diagramState: { type: 'linkedlist', data: { nodes: [{ val: '10', next: 1 }, { val: '20', next: 2 }, { val: '30', next: null }], highlighted: [0] } },
        insightValues: [{ label: 'Head Insert', value: 'O(1)', highlight: true }, { label: 'Random Access', value: 'O(n)' }] }
    ]
  },
  {
    id: 'doubly-linked-list', chapterId: 3, lessonIdx: 2, totalInChapter: 6,
    title: 'Doubly Linked List', insightLabel: 'Prev / Next',
    pseudocode: [
      'class Node: val, prev, next',
      '// Bidirectional removal in O(1):',
      'node.prev.next = node.next',
      'node.next.prev = node.prev',
    ],
    steps: [
      { id: 'dll-nav', title: 'Bidirectional Traversal and Deletion', tag: 'SWAP',
        body: ['Doubly linked lists store both next and prev pointers. Given a pointer to any node, it can be spliced out in O(1) without scanning the list.',
              'This forms the backbone of LRU Caches and browser history navigation.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'linkedlist', data: { nodes: [{ val: 'A', next: 1 }, { val: 'B', next: 2 }, { val: 'C', next: null }], highlighted: [1] } },
        insightValues: [{ label: 'Node Deletion', value: 'O(1) given pointer', highlight: true }, { label: 'Pointers per Node', value: '2' }] }
    ]
  },
  {
    id: 'fast-slow-pointers', chapterId: 3, lessonIdx: 3, totalInChapter: 6,
    title: 'Fast & Slow Pointers', insightLabel: 'Cycle Detection',
    pseudocode: [
      'slow = fast = head',
      'while fast and fast.next:',
      '    slow = slow.next',
      '    fast = fast.next.next',
      '    if slow == fast: return true // Cycle detected!',
      'return false',
    ],
    steps: [
      { id: 'fsp-detect', title: "Floyd's Tortoise and Hare", tag: 'VISIT',
        body: ['Floyd\'s cycle detection moves a slow pointer 1 step and a fast pointer 2 steps per iteration.',
              'If a cycle exists, the fast pointer will inevitably lap and meet the slow pointer inside the loop in O(n) time and O(1) space.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'linkedlist', data: { nodes: [{ val: '1', next: 1 }, { val: '2', next: 2 }, { val: '3', next: 3 }, { val: '4', next: 1 }], highlighted: [1, 3] } },
        insightValues: [{ label: 'Cycle Status', value: 'LOOP DETECTED', highlight: true }, { label: 'Extra Memory', value: 'O(1)' }] }
    ]
  },
  {
    id: 'reverse-linked-list', chapterId: 3, lessonIdx: 4, totalInChapter: 6,
    title: 'Reverse a Linked List', insightLabel: 'Pointers',
    pseudocode: [
      'prev = null; curr = head',
      'while curr != null:',
      '    next_temp = curr.next',
      '    curr.next = prev',
      '    prev = curr; curr = next_temp',
      'return prev // new head',
    ],
    steps: [
      { id: 'rev-ll', title: 'Iterative Pointer Reversal', tag: 'SWAP',
        body: ['By reversing each node\'s next pointer to point to the preceding node, the list reverses in a single O(n) pass with O(1) space.',
              'The former tail becomes the new head.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'linkedlist', data: { nodes: [{ val: '3', next: 1 }, { val: '2', next: 2 }, { val: '1', next: null }], highlighted: [0] } },
        insightValues: [{ label: 'New Head', value: 'Node 3', highlight: true }, { label: 'Time', value: 'O(n)' }] }
    ]
  },
  {
    id: 'merge-linked-lists', chapterId: 3, lessonIdx: 5, totalInChapter: 6,
    title: 'Merge Linked Lists', insightLabel: 'Merged List',
    pseudocode: [
      'dummy = new Node(0); tail = dummy',
      'while l1 and l2:',
      '    if l1.val <= l2.val: tail.next = l1; l1 = l1.next',
      '    else: tail.next = l2; l2 = l2.next',
      '    tail = tail.next',
    ],
    steps: [
      { id: 'merge-ll', title: 'Merging Two Sorted Lists', tag: 'MERGE',
        body: ['Comparing the head nodes of two sorted lists allows stitching their pointers into a single sorted chain in O(n + m) time.',
              'No new nodes need to be allocated; pointers are simply re-linked.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'linkedlist', data: { nodes: [{ val: '1', next: 1 }, { val: '2', next: 2 }, { val: '3', next: 3 }, { val: '4', next: null }], highlighted: [0, 1] } },
        insightValues: [{ label: 'Merged Size', value: 'n + m' }, { label: 'Aux Space', value: 'O(1)' }] }
    ]
  },
  {
    id: 'lru-cache', chapterId: 3, lessonIdx: 6, totalInChapter: 6,
    title: 'LRU Cache', insightLabel: 'Hash + DLL',
    pseudocode: [
      '// Hash Map: key -> Node pointer in O(1)',
      '// Doubly Linked List: tracks recency in O(1)',
      'function get(key):',
      '    node = map.get(key)',
      '    move_to_head(node)',
      '    return node.val',
    ],
    steps: [
      { id: 'lru-arch', title: 'Hash Map + Doubly Linked List', tag: 'INSERT',
        body: ['An LRU cache combines a Hash Map for O(1) key lookups with a Doubly Linked List for O(1) eviction of the least recently used element.',
              'When capacity overflows, the node at the tail is purged.'],
        pseudoLines: [3, 4, 5, 6], diagramState: { type: 'linkedlist', data: { nodes: [{ val: 'K3:V3 (MRU)', next: 1 }, { val: 'K2:V2', next: 2 }, { val: 'K1:V1 (LRU)', next: null }], highlighted: [0] } },
        insightValues: [{ label: 'Get / Put', value: 'O(1) strictly', highlight: true }, { label: 'Eviction Target', value: 'Tail (LRU)' }] }
    ]
  },

  // ── CHAPTER 4: Stacks & Queues (7) ───────────────────────────────────────
  {
    id: 'stack-intro', chapterId: 4, lessonIdx: 1, totalInChapter: 7,
    title: 'Stack Introduction', insightLabel: 'Stack Top',
    pseudocode: [
      'stack = []',
      'stack.push(10) // O(1)',
      'stack.push(20) // O(1)',
      'top_val = stack.pop() // returns 20 in O(1)',
    ],
    steps: [
      { id: 'stk-lifo', title: 'Last-In, First-Out (LIFO)', tag: 'PUSH',
        body: ['A stack is a container where elements are pushed and popped from the same end (the top).',
              'Both push and pop run in constant O(1) time.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'stack', data: { items: ['10', '20', '30'], topIdx: 2 } },
        insightValues: [{ label: 'Top Item', value: '30', highlight: true }, { label: 'Policy', value: 'LIFO' }] }
    ]
  },
  {
    id: 'queue-intro', chapterId: 4, lessonIdx: 2, totalInChapter: 7,
    title: 'Queue Introduction', insightLabel: 'Front & Back',
    pseudocode: [
      'queue.enqueue(10) // add to rear',
      'queue.enqueue(20)',
      'val = queue.dequeue() // removes 10 from front',
    ],
    steps: [
      { id: 'que-fifo', title: 'First-In, First-Out (FIFO)', tag: 'ENQUEUE',
        body: ['Queues process elements in the order they arrived. Items enter at the back (enqueue) and leave from the front (dequeue).',
              'Essential for breadth-first search and task schedulers.'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'queue', data: { items: ['10', '20', '30'], frontIdx: 0, backIdx: 2 } },
        insightValues: [{ label: 'Front Element', value: '10', highlight: true }, { label: 'Policy', value: 'FIFO' }] }
    ]
  },
  {
    id: 'monotonic-stack', chapterId: 4, lessonIdx: 3, totalInChapter: 7,
    title: 'Monotonic Stack', insightLabel: 'Stack Order',
    pseudocode: [
      'for num in arr:',
      '    while stack and stack.top < num:',
      '        stack.pop()',
      '    stack.push(num)',
    ],
    steps: [
      { id: 'mono-stk', title: 'Enforcing Monotonicity', tag: 'PUSH',
        body: ['A monotonic stack maintains elements in strictly increasing or decreasing order by popping elements that violate the invariant.',
              'Solves range queries and nearest smaller/greater problems in O(n) total time.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'stack', data: { items: ['8', '5', '3'], topIdx: 2 } },
        insightValues: [{ label: 'Invariant', value: 'Decreasing', highlight: true }, { label: 'Total Operations', value: '2n' }] }
    ]
  },
  {
    id: 'next-greater-element', chapterId: 4, lessonIdx: 4, totalInChapter: 7,
    title: 'Next Greater Element', insightLabel: 'Result Array',
    pseudocode: [
      '// Find first larger element to the right',
      'for i = n - 1 down to 0:',
      '    while stack and stack.top <= arr[i]: stack.pop()',
      '    res[i] = stack ? stack.top : -1',
      '    stack.push(arr[i])',
    ],
    steps: [
      { id: 'nge-sol', title: 'O(n) Traversal with Monotonic Stack', tag: 'POP',
        body: ['Iterating from right to left while maintaining a decreasing stack solves Next Greater Element in linear time.',
              'For [4, 5, 2, 25], answers are [5, 25, 25, -1].'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'stack', data: { items: ['25', '5'], topIdx: 1 } },
        insightValues: [{ label: 'NGE of 4', value: '5', highlight: true }, { label: 'Complexity', value: 'O(n)' }] }
    ]
  },
  {
    id: 'valid-parentheses', chapterId: 4, lessonIdx: 5, totalInChapter: 7,
    title: 'Valid Parentheses', insightLabel: 'Matching Pairs',
    pseudocode: [
      'for c in s:',
      '    if c in "({[": stack.push(c)',
      '    else if stack and matches(stack.top, c): stack.pop()',
      '    else: return false',
      'return stack.isEmpty()',
    ],
    steps: [
      { id: 'vp-match', title: 'Balancing Opening and Closing Brackets', tag: 'COMPARE',
        body: ['Each closing bracket must match the most recently seen opening bracket.',
              'A stack perfectly mirrors nested structure: push on open, pop on close.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'stack', data: { items: ['(', '{'], topIdx: 1 } },
        insightValues: [{ label: 'Top Bracket', value: "'{'", highlight: true }, { label: 'Status', value: 'Valid so far' }] }
    ]
  },
  {
    id: 'min-stack', chapterId: 4, lessonIdx: 6, totalInChapter: 7,
    title: 'Min Stack', insightLabel: 'Current Min',
    pseudocode: [
      '// Auxiliary stack tracks minimums',
      'push(x): main.push(x); min_stk.push(min(x, min_stk.top))',
      'pop(): main.pop(); min_stk.pop()',
      'getMin(): return min_stk.top // O(1) always!',
    ],
    steps: [
      { id: 'min-stk', title: 'O(1) Minimum Value Query', tag: 'INFO',
        body: ['A parallel min-stack records the minimum value at each depth level.',
              'This provides push, pop, and getMin all in guaranteed O(1) time.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'stack', data: { items: ['min: 2', 'min: 2', 'min: 5'], topIdx: 0 } },
        insightValues: [{ label: 'getMin()', value: '2', highlight: true }, { label: 'Time', value: 'O(1)' }] }
    ]
  },
  {
    id: 'circular-queue', chapterId: 4, lessonIdx: 7, totalInChapter: 7,
    title: 'Circular Queue', insightLabel: 'Head & Tail Wrap',
    pseudocode: [
      'head = (head + 1) % capacity // dequeue',
      'tail = (tail + 1) % capacity // enqueue',
    ],
    steps: [
      { id: 'circ-q', title: 'Ring Buffer Wrapping', tag: 'ENQUEUE',
        body: ['A fixed-size circular queue wraps pointers modulo capacity: (idx + 1) % N.',
              'This avoids shifting elements when dequeueing, achieving O(1) operations with bounded memory.'],
        pseudoLines: [1, 2], diagramState: { type: 'queue', data: { items: ['3', '7', '9'], frontIdx: 1, backIdx: 0 } },
        insightValues: [{ label: 'Wrapped Index', value: '(tail + 1) % N', highlight: true }, { label: 'Memory', value: 'Zero reallocation' }] }
    ]
  },

  // ── CHAPTER 5: Hashing (5) ───────────────────────────────────────────────
  {
    id: 'hash-tables', chapterId: 5, lessonIdx: 1, totalInChapter: 5,
    title: 'Hash Tables', insightLabel: 'Hash Mapping',
    pseudocode: [
      'index = hash(key) % table_size',
      'table[index].insert(key, value)',
    ],
    steps: [
      { id: 'ht-map', title: 'Key to Array Index Mapping', tag: 'HASH',
        body: ['A hash table computes an integer hash code from an arbitrary key (like a string) and maps it to a bucket index in O(1) expected time.',
              'Provides blazing fast key-value lookups.'],
        pseudoLines: [1, 2], diagramState: { type: 'hashtable', data: { buckets: [[{ key: 'usr', value: '42' }], [], [{ key: 'auth', value: 'ok' }]], highlighted: [0] } },
        insightValues: [{ label: 'Lookup Time', value: 'O(1) average', highlight: true }, { label: 'Load Factor', value: 'α = n/k' }] }
    ]
  },
  {
    id: 'hash-collisions', chapterId: 5, lessonIdx: 2, totalInChapter: 5,
    title: 'Hash Collisions', insightLabel: 'Collision Chain',
    pseudocode: [
      '// Separate Chaining: linked list at bucket',
      'bucket = table[hash(key) % size]',
      'bucket.append({key, value})',
    ],
    steps: [
      { id: 'hc-chain', title: 'Collision Resolution via Chaining', tag: 'HASH',
        body: ['When two distinct keys produce the same hash index, separate chaining resolves the collision by appending to a linked list at that slot.',
              'Average chain length remains small when load factor < 0.75.'],
        pseudoLines: [2, 3], diagramState: { type: 'hashtable', data: { buckets: [[], [{ key: 'k1', value: '1' }, { key: 'k2', value: '2' }]], highlighted: [1] } },
        insightValues: [{ label: 'Bucket 1 Items', value: '2 (chained)', highlight: true }, { label: 'Degenerate Case', value: 'O(n)' }] }
    ]
  },
  {
    id: 'open-addressing', chapterId: 5, lessonIdx: 3, totalInChapter: 5,
    title: 'Open Addressing', insightLabel: 'Probe Sequence',
    pseudocode: [
      '// Linear probing: (hash + i) % size',
      'while table[idx] is occupied and table[idx].key != key:',
      '    idx = (idx + 1) % size',
    ],
    steps: [
      { id: 'oa-probe', title: 'Linear and Quadratic Probing', tag: 'VISIT',
        body: ['Open addressing stores all entries directly inside the table without linked lists. If slot h is occupied, it probes h+1, h+2, etc.',
              'Extremely cache-friendly due to spatial locality in memory.'],
        pseudoLines: [2, 3], diagramState: { type: 'hashtable', data: { buckets: [[{ key: 'A', value: '1' }], [{ key: 'B', value: '2' }], []], highlighted: [1] } },
        insightValues: [{ label: 'Probing Method', value: 'Linear (step=1)' }, { label: 'Cache Locality', value: 'High', highlight: true }] }
    ]
  },
  {
    id: 'bloom-filters', chapterId: 5, lessonIdx: 4, totalInChapter: 5,
    title: 'Bloom Filters', insightLabel: 'Bit Array',
    pseudocode: [
      '// Probabilistic set membership',
      'for h in hash_functions: bit_array[h(key)] = 1',
      'check(key): return all(bit_array[h(key)] == 1)',
    ],
    steps: [
      { id: 'bf-bits', title: 'Space-Efficient Probabilistic Filter', tag: 'BIT',
        body: ['A Bloom filter uses a bit array and k hash functions. It guarantees NO false negatives: if it says an item is missing, it is definitely missing.',
              'Used by databases like Cassandra and Bigtable to avoid expensive disk lookups.'],
        pseudoLines: [2, 3], diagramState: { type: 'bitrow', data: { bits: [1, 0, 1, 1, 0, 1, 0, 1], highlighted: [0, 2, 5], value: 181 } },
        insightValues: [{ label: 'False Negatives', value: '0% (Impossible)', highlight: true }, { label: 'Space', value: 'Bits per item' }] }
    ]
  },
  {
    id: 'consistent-hashing', chapterId: 5, lessonIdx: 5, totalInChapter: 5,
    title: 'Consistent Hashing', insightLabel: 'Hash Ring',
    pseudocode: [
      '// Hash ring maps keys and servers to 0..2^32-1',
      'server = ring.find_next_clockwise(hash(key))',
    ],
    steps: [
      { id: 'ch-ring', title: 'Distributed Hash Ring', tag: 'HASH',
        body: ['In distributed systems, consistent hashing maps both keys and servers to a circular ring.',
              'When a server node is added or removed, only k/N keys need to migrate, preventing massive cache stampedes.'],
        pseudoLines: [2], diagramState: { type: 'hashtable', data: { buckets: [[{ key: 'Server A', value: 'keys' }], [{ key: 'Server B', value: 'keys' }]], highlighted: [0] } },
        insightValues: [{ label: 'Keys Re-mapped', value: 'k / N only', highlight: true }, { label: 'Topology', value: 'Ring' }] }
    ]
  },

  // ── CHAPTER 6: Trees (8) ─────────────────────────────────────────────────
  // Note: binary-trees already exists!
  {
    id: 'bst', chapterId: 6, lessonIdx: 2, totalInChapter: 8,
    title: 'Binary Search Trees', insightLabel: 'BST Ordering',
    pseudocode: [
      '// Left < Root < Right',
      'insert(root, val):',
      '    if root == null: return new Node(val)',
      '    if val < root.val: root.left = insert(root.left, val)',
      '    else: root.right = insert(root.right, val)',
    ],
    steps: [
      { id: 'bst-rule', title: 'BST Invariant: Left < Root < Right', tag: 'INSERT',
        body: ['In a Binary Search Tree, every node in the left subtree is strictly smaller than the root, and every node in the right subtree is larger.',
              'Enables O(log n) search, insertion, and deletion when balanced.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'tree', data: { nodes: [{ val: '5', left: 1, right: 2 }, { val: '3', left: null, right: null }, { val: '7', left: null, right: null }], highlighted: [0] } },
        insightValues: [{ label: 'Search Time', value: 'O(h) = O(log n)', highlight: true }, { label: 'Inorder Output', value: 'Sorted order' }] }
    ]
  },
  {
    id: 'tree-traversals', chapterId: 6, lessonIdx: 3, totalInChapter: 8,
    title: 'Tree Traversals', insightLabel: 'Visit Order',
    pseudocode: [
      'inorder(node):   inorder(left); visit(node); inorder(right)',
      'preorder(node):  visit(node); preorder(left); preorder(right)',
      'postorder(node): postorder(left); postorder(right); visit(node)',
    ],
    steps: [
      { id: 'tt-orders', title: 'Depth-First Traversal Orders', tag: 'VISIT',
        body: ['Inorder traversal on a BST yields elements in strictly sorted ascending order.',
              'Preorder is used to clone trees; postorder is used for bottom-up evaluations and memory cleanups.'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'tree', data: { nodes: [{ val: '4', left: 1, right: 2 }, { val: '2', left: null, right: null }, { val: '6', left: null, right: null }], highlighted: [1, 0, 2] } },
        insightValues: [{ label: 'Inorder Result', value: '2, 4, 6 (Sorted)', highlight: true }, { label: 'Time', value: 'O(n)' }] }
    ]
  },
  {
    id: 'avl-trees', chapterId: 6, lessonIdx: 4, totalInChapter: 8,
    title: 'AVL Trees', insightLabel: 'Balance Factor',
    pseudocode: [
      'balance_factor = height(left) - height(right)',
      'if bf > 1 and key < left.key: return rotate_right(node)',
      'if bf < -1 and key > right.key: return rotate_left(node)',
    ],
    steps: [
      { id: 'avl-rot', title: 'Self-Balancing Rotations', tag: 'SWAP',
        body: ['An AVL tree guarantees balance factor in {-1, 0, +1} at every node.',
              'Rotations restore balance in O(1) time after insertion or deletion, guaranteeing strictly O(log n) worst-case height.'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'tree', data: { nodes: [{ val: '4', left: 1, right: 2 }, { val: '2', left: null, right: null }, { val: '5', left: null, right: null }], highlighted: [0] } },
        insightValues: [{ label: 'Balance Factor', value: '0', highlight: true }, { label: 'Max Height', value: '1.44 log n' }] }
    ]
  },
  {
    id: 'trie', chapterId: 6, lessonIdx: 5, totalInChapter: 8,
    title: 'Trie', insightLabel: 'Prefix Match',
    pseudocode: [
      'class TrieNode: children = {}, is_end = false',
      'insert(word):',
      '    curr = root',
      '    for char in word: curr = curr.children.setdefault(char, TrieNode())',
      '    curr.is_end = true',
    ],
    steps: [
      { id: 'trie-pfx', title: 'Prefix Tree for Autocomplete', tag: 'INSERT',
        body: ['A Trie stores strings character by character down a tree of edges.',
              'Prefix searches run in O(L) time proportional only to word length L, independent of dictionary size.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'trie', data: { nodes: [{ val: 'root', left: 1, right: 2 }, { val: 'a', left: null, right: null }, { val: 'b', left: null, right: null }], highlighted: [1] } },
        insightValues: [{ label: 'Prefix Search', value: 'O(length)', highlight: true }, { label: 'Common Use', value: 'Autocomplete' }] }
    ]
  },
  {
    id: 'segment-tree', chapterId: 6, lessonIdx: 6, totalInChapter: 8,
    title: 'Segment Tree', insightLabel: 'Range Aggr',
    pseudocode: [
      '// Range queries and updates in O(log n)',
      'query(node, l, r, ql, qr):',
      '    if ql <= l and r <= qr: return tree[node]',
      '    mid = (l + r) / 2',
      '    return query(left, l, mid, ql, qr) + query(right, mid+1, r, ql, qr)',
    ],
    steps: [
      { id: 'seg-tree', title: 'Binary Tree of Intervals', tag: 'COMPARE',
        body: ['Segment trees store aggregated answers (sum, min, max) for intervals in a binary tree.',
              'Allows arbitrary range queries and point updates in O(log n) time.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'tree', data: { nodes: [{ val: '[0..3]: 10', left: 1, right: 2 }, { val: '[0..1]: 4', left: null, right: null }, { val: '[2..3]: 6', left: null, right: null }], highlighted: [0] } },
        insightValues: [{ label: 'Query Time', value: 'O(log n)', highlight: true }, { label: 'Build Time', value: 'O(n)' }] }
    ]
  },
  {
    id: 'lowest-common-ancestor', chapterId: 6, lessonIdx: 7, totalInChapter: 8,
    title: 'Lowest Common Ancestor', insightLabel: 'LCA Node',
    pseudocode: [
      'lca(root, p, q):',
      '    if not root or root == p or root == q: return root',
      '    left = lca(root.left, p, q)',
      '    right = lca(root.right, p, q)',
      '    return root if left and right else (left or right)',
    ],
    steps: [
      { id: 'lca-find', title: 'Recursive Ancestor Splitting', tag: 'FOUND',
        body: ['The LCA of nodes p and q is the deepest node that has both as descendants.',
              'When left and right subtrees each return one of the targets, the current node is the LCA.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'tree', data: { nodes: [{ val: 'LCA: 1', left: 1, right: 2 }, { val: 'p: 2', left: null, right: null }, { val: 'q: 3', left: null, right: null }], highlighted: [0] } },
        insightValues: [{ label: 'Found LCA', value: 'Node 1', highlight: true }, { label: 'Time', value: 'O(n)' }] }
    ]
  },
  {
    id: 'serialize-tree', chapterId: 6, lessonIdx: 8, totalInChapter: 8,
    title: 'Serialize & Deserialize Tree', insightLabel: 'Encoded String',
    pseudocode: [
      'serialize(node):',
      '    if not node: return "#"',
      '    return str(node.val) + "," + serialize(left) + "," + serialize(right)',
    ],
    steps: [
      { id: 'ser-tree', title: 'Linear String Representation', tag: 'INFO',
        body: ['Preorder traversal with sentinel symbols (e.g. # for null) uniquely encodes binary tree topologies into flat strings.',
              'Deserialization reconstructs the exact tree in O(n) time.'],
        pseudoLines: [2, 3], diagramState: { type: 'tree', data: { nodes: [{ val: '1', left: 1, right: null }, { val: '2', left: null, right: null }], highlighted: [0, 1] } },
        insightValues: [{ label: 'Encoded String', value: '"1,2,#,#,#"', highlight: true }, { label: 'Space', value: 'O(n)' }] }
    ]
  },

  // ── CHAPTER 7: Heaps (6) ─────────────────────────────────────────────────
  {
    id: 'heap-intro', chapterId: 7, lessonIdx: 1, totalInChapter: 6,
    title: 'Heap Introduction', insightLabel: 'Array Indexes',
    pseudocode: [
      '// Complete binary tree stored in 1D array',
      'parent(i) = (i - 1) / 2',
      'left(i)   = 2 * i + 1',
      'right(i)  = 2 * i + 2',
    ],
    steps: [
      { id: 'heap-arr', title: 'Complete Binary Tree as an Array', tag: 'INFO',
        body: ['A binary heap is a complete binary tree packed compactly into an array without pointers.',
              'Parent and child locations are computed with simple index arithmetic in O(1).'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'heap', data: { items: ['10', '15', '20', '30', '40'], highlighted: [0] } },
        insightValues: [{ label: 'Root Index', value: '0' }, { label: 'Min Access', value: 'O(1)', highlight: true }] }
    ]
  },
  {
    id: 'min-heap', chapterId: 7, lessonIdx: 2, totalInChapter: 6,
    title: 'Min Heap', insightLabel: 'Sift Up / Down',
    pseudocode: [
      'insert(x):',
      '    heap.append(x); sift_up(heap.length - 1)',
      'extract_min():',
      '    min_val = heap[0]',
      '    heap[0] = heap.pop()',
      '    sift_down(0); return min_val',
    ],
    steps: [
      { id: 'min-heap-sift', title: 'Sift-Up and Sift-Down Invariants', tag: 'HEAPIFY',
        body: ['In a min-heap, every parent is <= its children. Inserting appends to the end and sifts up.',
              'Extract-min moves the last leaf to root and sifts down, maintaining O(log n) operation bounds.'],
        pseudoLines: [2, 4, 5, 6], diagramState: { type: 'heap', data: { items: ['2', '4', '8', '12', '16'], highlighted: [0] } },
        insightValues: [{ label: 'Root (Min)', value: '2', highlight: true }, { label: 'Extract Time', value: 'O(log n)' }] }
    ]
  },
  {
    id: 'max-heap', chapterId: 7, lessonIdx: 3, totalInChapter: 6,
    title: 'Max Heap', insightLabel: 'Max Element',
    pseudocode: [
      '// Parent >= Children',
      'extract_max():',
      '    max_val = heap[0]',
      '    heap[0] = heap.pop(); sift_down(0)',
    ],
    steps: [
      { id: 'max-h', title: 'Max-Heap Ordering', tag: 'HEAPIFY',
        body: ['Every parent in a max-heap is >= both children. The largest element always rests at index 0.',
              'Extract-max takes O(log n) time.'],
        pseudoLines: [3, 4], diagramState: { type: 'heap', data: { items: ['99', '50', '80', '10', '20'], highlighted: [0] } },
        insightValues: [{ label: 'Root (Max)', value: '99', highlight: true }, { label: 'Property', value: 'Parent >= Child' }] }
    ]
  },
  {
    id: 'heap-sort', chapterId: 7, lessonIdx: 4, totalInChapter: 6,
    title: 'Heap Sort', insightLabel: 'Sorted Prefix',
    pseudocode: [
      'build_max_heap(arr) // O(n)',
      'for i = n - 1 down to 1:',
      '    swap(arr[0], arr[i])',
      '    sift_down(0, size=i)',
    ],
    steps: [
      { id: 'hs-sort', title: 'In-Place O(n log n) Sort', tag: 'SWAP',
        body: ['Heap sort builds a max heap in O(n) time, then repeatedly swaps the max element arr[0] to the back and sifts down.',
              'Achieves guaranteed O(n log n) worst-case time with O(1) auxiliary memory.'],
        pseudoLines: [1, 2, 3, 4], diagramState: { type: 'array', data: { values: [1, 3, 5, 8, 9, 12], highlighted: [4, 5] } },
        insightValues: [{ label: 'Worst Case', value: 'O(n log n)', highlight: true }, { label: 'Aux Space', value: 'O(1) in-place' }] }
    ]
  },
  {
    id: 'priority-queue', chapterId: 7, lessonIdx: 5, totalInChapter: 6,
    title: 'Priority Queue', insightLabel: 'Priorities',
    pseudocode: [
      'pq.push(task, priority)',
      'next_task = pq.pop() // highest priority task',
    ],
    steps: [
      { id: 'pq-usage', title: 'Dynamic Task Prioritization', tag: 'INFO',
        body: ['A priority queue serves elements ordered by priority rather than arrival time.',
              'Underpinned by heaps, it powers Dijkstra\'s shortest path and event-driven simulations.'],
        pseudoLines: [1, 2], diagramState: { type: 'heap', data: { items: ['P1: Critical', 'P2: High', 'P3: Low'], highlighted: [0] } },
        insightValues: [{ label: 'Top Priority', value: 'Critical', highlight: true }, { label: 'Complexity', value: 'O(log n)' }] }
    ]
  },
  {
    id: 'k-largest-elements', chapterId: 7, lessonIdx: 6, totalInChapter: 6,
    title: 'K Largest Elements', insightLabel: 'Min-Heap of Size k',
    pseudocode: [
      'min_heap = []',
      'for x in arr:',
      '    min_heap.push(x)',
      '    if min_heap.size > k: min_heap.pop()',
      'return min_heap',
    ],
    steps: [
      { id: 'k-lg', title: 'Bounded Min-Heap Filtering', tag: 'COMPARE',
        body: ['To find the k largest elements from an array of size n, maintain a min-heap of size k.',
              'Runs in O(n log k) time and uses only O(k) memory — vastly superior to sorting the whole array.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'heap', data: { items: ['15', '20', '35'], highlighted: [0] } },
        insightValues: [{ label: 'Heap Size', value: 'k = 3', highlight: true }, { label: 'Complexity', value: 'O(n log k)' }] }
    ]
  },

  // ── CHAPTER 8: Graphs (13) ───────────────────────────────────────────────
  {
    id: 'graph-intro', chapterId: 8, lessonIdx: 1, totalInChapter: 13,
    title: 'Graph Introduction', insightLabel: 'V and E',
    pseudocode: [
      '// Adjacency List representation:',
      'graph = {',
      '    "A": ["B", "C"],',
      '    "B": ["A", "D"],',
      '}',
    ],
    steps: [
      { id: 'gr-basics', title: 'Vertices and Edges', tag: 'INFO',
        body: ['A graph G = (V, E) models pairwise relationships. Graphs can be directed or undirected, weighted or unweighted.',
              'Adjacency lists use O(V + E) space, ideal for sparse graphs.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'graph', data: { nodes: [{ id: 'A', x: 2, y: 1 }, { id: 'B', x: 1, y: 3 }, { id: 'C', x: 3, y: 3 }], edges: [{ from: 'A', to: 'B' }, { from: 'A', to: 'C' }], visited: ['A'], current: 'A' } },
        insightValues: [{ label: '|V|', value: '3 nodes' }, { label: '|E|', value: '2 edges' }] }
    ]
  },
  {
    id: 'bfs', chapterId: 8, lessonIdx: 2, totalInChapter: 13,
    title: 'Breadth-First Search', insightLabel: 'BFS Queue',
    pseudocode: [
      'queue = [start]; visited = {start}',
      'while queue:',
      '    node = queue.pop(0)',
      '    for neighbor in graph[node]:',
      '        if neighbor not in visited:',
      '            visited.add(neighbor); queue.append(neighbor)',
    ],
    steps: [
      { id: 'bfs-level', title: 'Layer-by-Layer Traversal', tag: 'VISIT',
        body: ['BFS explores the graph in concentric radial ripples using a FIFO queue.',
              'Guarantees the shortest unweighted path from the starting node in O(V + E) time.'],
        pseudoLines: [2, 3, 4, 5, 6], diagramState: { type: 'graph', data: { nodes: [{ id: 'A', x: 2, y: 1 }, { id: 'B', x: 1, y: 3 }, { id: 'C', x: 3, y: 3 }, { id: 'D', x: 2, y: 4 }], edges: [{ from: 'A', to: 'B' }, { from: 'A', to: 'C' }, { from: 'B', to: 'D' }], visited: ['A', 'B', 'C'], current: 'B' } },
        insightValues: [{ label: 'Current Level', value: '1', highlight: true }, { label: 'Path Quality', value: 'Shortest unweighted' }] }
    ]
  },
  {
    id: 'dfs', chapterId: 8, lessonIdx: 3, totalInChapter: 13,
    title: 'Depth-First Search', insightLabel: 'Call Stack',
    pseudocode: [
      'dfs(node, visited):',
      '    visited.add(node)',
      '    for nxt in graph[node]:',
      '        if nxt not in visited: dfs(nxt, visited)',
    ],
    steps: [
      { id: 'dfs-deep', title: 'Recursive Branch Exploration', tag: 'RECURSE',
        body: ['DFS plunges as deeply as possible along each branch before backtracking.',
              'Forms the basis for topological sorting, cycle detection, and connected components.'],
        pseudoLines: [1, 2, 3, 4], diagramState: { type: 'graph', data: { nodes: [{ id: 'A', x: 2, y: 1 }, { id: 'B', x: 1, y: 2 }, { id: 'C', x: 1, y: 4 }], edges: [{ from: 'A', to: 'B' }, { from: 'B', to: 'C' }], visited: ['A', 'B', 'C'], current: 'C' } },
        insightValues: [{ label: 'Stack Depth', value: '3', highlight: true }, { label: 'Complexity', value: 'O(V + E)' }] }
    ]
  },
  {
    id: 'topological-sort', chapterId: 8, lessonIdx: 4, totalInChapter: 13,
    title: 'Topological Sort', insightLabel: 'In-Degrees',
    pseudocode: [
      '// Kahn\'s Algorithm using in-degrees',
      'queue = [u for u in V if in_degree[u] == 0]',
      'while queue:',
      '    u = queue.pop(0); order.append(u)',
      '    for v in graph[u]: in_degree[v]--; if in_degree[v] == 0: queue.append(v)',
    ],
    steps: [
      { id: 'topo-dag', title: 'Dependency Ordering on DAGs', tag: 'VISIT',
        body: ['Topological sort orders nodes of a Directed Acyclic Graph such that every directed edge u -> v has u before v.',
              'Essential for build systems, compiler task scheduling, and package managers.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'graph', data: { nodes: [{ id: 'Build', x: 1, y: 2 }, { id: 'Test', x: 2, y: 2 }, { id: 'Deploy', x: 3, y: 2 }], edges: [{ from: 'Build', to: 'Test', directed: true }, { from: 'Test', to: 'Deploy', directed: true }], visited: ['Build', 'Test'], current: 'Test' } },
        insightValues: [{ label: 'Order', value: 'Build -> Test -> Deploy', highlight: true }, { label: 'Cycle Check', value: 'DAG only' }] }
    ]
  },
  {
    id: 'dijkstra', chapterId: 8, lessonIdx: 5, totalInChapter: 13,
    title: "Dijkstra's Algorithm", insightLabel: 'Distances',
    pseudocode: [
      'pq = [(0, start)]; dist = {start: 0}',
      'while pq:',
      '    d, u = pq.pop()',
      '    if d > dist[u]: continue',
      '    for v, weight in graph[u]:',
      '        if dist[u] + weight < dist[v]:',
      '            dist[v] = dist[u] + weight; pq.push((dist[v], v))',
    ],
    steps: [
      { id: 'dijk-relax', title: 'Shortest Path via Edge Relaxation', tag: 'RELAX',
        body: ['Dijkstra greedily expands the frontier with a min-priority queue, relaxing edge distances.',
              'Computes single-source shortest paths on non-negative weighted graphs in O((V + E) log V).'],
        pseudoLines: [4, 5, 6, 7], diagramState: { type: 'graph', data: { nodes: [{ id: 'A', x: 1, y: 2 }, { id: 'B', x: 2, y: 1 }, { id: 'C', x: 3, y: 2 }], edges: [{ from: 'A', to: 'B', weight: 4 }, { from: 'A', to: 'C', weight: 2 }, { from: 'C', to: 'B', weight: 1 }], visited: ['A', 'C'], current: 'C' } },
        insightValues: [{ label: 'dist[B]', value: '3 (via C)', highlight: true }, { label: 'Non-negative', value: 'Required' }] }
    ]
  },
  {
    id: 'bellman-ford', chapterId: 8, lessonIdx: 6, totalInChapter: 13,
    title: 'Bellman-Ford', insightLabel: 'V-1 Iterations',
    pseudocode: [
      'for i = 1 to |V| - 1:',
      '    for u, v, w in edges:',
      '        dist[v] = min(dist[v], dist[u] + w)',
      '// Detect negative cycles in |V|-th pass',
    ],
    steps: [
      { id: 'bf-cycle', title: 'Handling Negative Edge Weights', tag: 'RELAX',
        body: ['Bellman-Ford relaxes all edges V-1 times. It correctly handles negative weights and flags negative-weight cycles in O(V * E) time.'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'graph', data: { nodes: [{ id: 'S', x: 1, y: 2 }, { id: 'T', x: 3, y: 2 }], edges: [{ from: 'S', to: 'T', weight: -2 }], visited: ['S', 'T'], current: 'T' } },
        insightValues: [{ label: 'Negative Edges', value: 'Supported', highlight: true }, { label: 'Time', value: 'O(V * E)' }] }
    ]
  },
  {
    id: 'floyd-warshall', chapterId: 8, lessonIdx: 7, totalInChapter: 13,
    title: 'Floyd-Warshall', insightLabel: 'All-Pairs Matrix',
    pseudocode: [
      '// All-pairs shortest path in O(V^3)',
      'for k in V:',
      '    for i in V:',
      '        for j in V:',
      '            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])',
    ],
    steps: [
      { id: 'fw-dp', title: 'Dynamic Programming on Intermediate Nodes', tag: 'DP',
        body: ['Considers each node k as an intermediate stepping stone, building an all-pairs distance matrix in O(V³) time with O(V²) memory.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'dptable', data: { cells: [[0, 3, 7], [3, 0, 2], [7, 2, 0]], highlighted: [[0, 2]] } },
        insightValues: [{ label: 'All Pairs', value: 'Computed', highlight: true }, { label: 'Complexity', value: 'O(V³)' }] }
    ]
  },
  {
    id: 'union-find', chapterId: 8, lessonIdx: 8, totalInChapter: 13,
    title: 'Union Find', insightLabel: 'Disjoint Sets',
    pseudocode: [
      'find(i): if parent[i] != i: parent[i] = find(parent[i]); return parent[i]',
      'union(i, j): root_i = find(i); root_j = find(j); parent[root_i] = root_j',
    ],
    steps: [
      { id: 'uf-rank', title: 'Disjoint Set Union with Path Compression', tag: 'MERGE',
        body: ['Tracks partitioned elements across disjoint sets. Path compression flattens trees, delivering nearly constant O(α(n)) amortized operations.'],
        pseudoLines: [1, 2], diagramState: { type: 'graph', data: { nodes: [{ id: '1', x: 1, y: 2 }, { id: '2', x: 2, y: 2 }, { id: '3', x: 3, y: 2 }], edges: [{ from: '1', to: '2' }, { from: '2', to: '3' }], visited: ['1', '2', '3'], current: '2' } },
        insightValues: [{ label: 'Amortized Time', value: 'O(α(n)) ≈ O(1)', highlight: true }, { label: 'Path Compression', value: 'Active' }] }
    ]
  },
  {
    id: 'kruskal', chapterId: 8, lessonIdx: 9, totalInChapter: 13,
    title: "Kruskal's MST", insightLabel: 'MST Weight',
    pseudocode: [
      'edges.sort_by_weight()',
      'for u, v, w in edges:',
      '    if find(u) != find(v): union(u, v); mst.append((u, v))',
    ],
    steps: [
      { id: 'krusk-mst', title: 'Greedy Minimum Spanning Tree', tag: 'MERGE',
        body: ['Sorts all edges by weight, adding the smallest non-cycle-forming edge to the MST using Union-Find in O(E log E) time.'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'graph', data: { nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 3, y: 1 }, { id: 'C', x: 2, y: 3 }], edges: [{ from: 'A', to: 'B', weight: 1 }, { from: 'A', to: 'C', weight: 2 }], visited: ['A', 'B', 'C'], current: 'A' } },
        insightValues: [{ label: 'MST Weight', value: '3', highlight: true }, { label: 'Edges Added', value: 'V - 1' }] }
    ]
  },
  {
    id: 'prim', chapterId: 8, lessonIdx: 10, totalInChapter: 13,
    title: "Prim's MST", insightLabel: 'Growing Cut',
    pseudocode: [
      '// Grow spanning tree from single vertex',
      'pq = [(0, start)]',
      'while pq and len(visited) < V:',
      '    w, u = pq.pop()',
      '    if u not in visited: visited.add(u); add_edges(u)',
    ],
    steps: [
      { id: 'prim-grow', title: 'Vertex-Growing Minimum Spanning Tree', tag: 'GROW',
        body: ['Prim\'s algorithm grows a single tree outward from a seed vertex by always picking the minimum weight edge spanning across the cut.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'graph', data: { nodes: [{ id: 'A', x: 1, y: 2 }, { id: 'B', x: 2, y: 1 }, { id: 'C', x: 3, y: 2 }], edges: [{ from: 'A', to: 'B', weight: 2 }, { from: 'B', to: 'C', weight: 3 }], visited: ['A', 'B'], current: 'B' } },
        insightValues: [{ label: 'Algorithm', value: "Prim's", highlight: true }, { label: 'Time', value: 'O(E log V)' }] }
    ]
  },
  {
    id: 'strongly-connected', chapterId: 8, lessonIdx: 11, totalInChapter: 13,
    title: 'Strongly Connected Components', insightLabel: 'SCCs',
    pseudocode: [
      '// Kosaraju\'s two-pass DFS algorithm:',
      '1. Order vertices by finishing times in DFS',
      '2. Transpose graph (reverse all edges)',
      '3. Run DFS in reverse finish order to extract SCCs',
    ],
    steps: [
      { id: 'scc-kos', title: "Kosaraju's Algorithm", tag: 'VISIT',
        body: ['A strongly connected component is a maximal subgraph where every vertex is reachable from every other vertex.',
              'Kosaraju solves this in two linear DFS passes: O(V + E).'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'graph', data: { nodes: [{ id: '1', x: 1, y: 2 }, { id: '2', x: 2, y: 1 }, { id: '3', x: 2, y: 3 }], edges: [{ from: '1', to: '2', directed: true }, { from: '2', to: '3', directed: true }, { from: '3', to: '1', directed: true }], visited: ['1', '2', '3'], current: '1' } },
        insightValues: [{ label: 'SCC Count', value: '1 Component', highlight: true }, { label: 'Passes', value: '2' }] }
    ]
  },
  {
    id: 'cycle-detection', chapterId: 8, lessonIdx: 12, totalInChapter: 13,
    title: 'Cycle Detection', insightLabel: 'Node Colors',
    pseudocode: [
      '// 3-color DFS: 0=White (unvisited), 1=Gray (active), 2=Black (done)',
      'dfs(u):',
      '    color[u] = GRAY',
      '    for v in graph[u]:',
      '        if color[v] == GRAY: return true // Back-edge = cycle!',
      '    color[u] = BLACK',
    ],
    steps: [
      { id: 'cycle-back', title: 'Back-Edge Detection via 3-Color DFS', tag: 'COMPARE',
        body: ['If DFS encounters a node colored Gray (currently in the recursion call stack), a back-edge exists, proving a cycle.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'graph', data: { nodes: [{ id: 'A', x: 1, y: 1 }, { id: 'B', x: 3, y: 1 }, { id: 'C', x: 2, y: 3 }], edges: [{ from: 'A', to: 'B', directed: true }, { from: 'B', to: 'C', directed: true }, { from: 'C', to: 'A', directed: true }], visited: ['A', 'B', 'C'], current: 'C' } },
        insightValues: [{ label: 'Has Cycle?', value: 'YES (Back-edge)', highlight: true }, { label: 'Color', value: 'Gray -> Gray' }] }
    ]
  },
  {
    id: 'bipartite', chapterId: 8, lessonIdx: 13, totalInChapter: 13,
    title: 'Bipartite Check', insightLabel: '2-Coloring',
    pseudocode: [
      '// 2-coloring via BFS',
      'color[start] = 0; queue = [start]',
      'while queue:',
      '    u = queue.pop(0)',
      '    for v in graph[u]:',
      '        if color[v] == color[u]: return false // Conflict!',
      '        if color[v] == -1: color[v] = 1 - color[u]; queue.append(v)',
    ],
    steps: [
      { id: 'bipart-check', title: '2-Colorability and Odd Cycles', tag: 'VISIT',
        body: ['A graph is bipartite if its vertices can be partitioned into two independent sets with no intra-set edges. A graph is bipartite if and only if it contains no odd-length cycles.'],
        pseudoLines: [5, 6, 7], diagramState: { type: 'graph', data: { nodes: [{ id: 'L1', x: 1, y: 1 }, { id: 'L2', x: 1, y: 3 }, { id: 'R1', x: 3, y: 1 }, { id: 'R2', x: 3, y: 3 }], edges: [{ from: 'L1', to: 'R1' }, { from: 'L2', to: 'R2' }], visited: ['L1', 'R1'], current: 'R1' } },
        insightValues: [{ label: 'Is Bipartite?', value: 'YES (2-colorable)', highlight: true }, { label: 'Odd Cycle', value: 'None' }] }
    ]
  },

  // ── CHAPTER 9: Sorting & Searching (8) ───────────────────────────────────
  {
    id: 'bubble-sort', chapterId: 9, lessonIdx: 1, totalInChapter: 8,
    title: 'Bubble Sort', insightLabel: 'Passes',
    pseudocode: [
      'for i = 0 to n - 1:',
      '    for j = 0 to n - i - 2:',
      '        if arr[j] > arr[j + 1]:',
      '            swap(arr[j], arr[j + 1])',
    ],
    steps: [
      { id: 'bub-pass', title: 'Bubbling Largest Values Rightward', tag: 'SWAP',
        body: ['Bubble sort repeatedly compares adjacent pairs and swaps them if out of order.',
              'With each outer loop pass, the next largest element bubbles into its final sorted position at the right.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'array', data: { values: [3, 1, 4, 2, 5], highlighted: [2, 3] } },
        insightValues: [{ label: 'Worst Case', value: 'O(n²)' }, { label: 'In-Place', value: 'Yes (O(1))' }] }
    ]
  },
  {
    id: 'selection-sort', chapterId: 9, lessonIdx: 2, totalInChapter: 8,
    title: 'Selection Sort', insightLabel: 'Sorted Prefix',
    pseudocode: [
      'for i = 0 to n - 1:',
      '    min_idx = find_min(arr, i, n)',
      '    swap(arr[i], arr[min_idx])',
    ],
    steps: [
      { id: 'sel-min', title: 'Greedy Minimum Selection', tag: 'SWAP',
        body: ['Scans the unsorted suffix to locate the minimum element, then performs a single swap placing it at index i.',
              'Always makes at most n swaps, but requires O(n²) comparisons.'],
        pseudoLines: [2, 3], diagramState: { type: 'array', data: { values: [1, 2, 4, 3, 5], highlighted: [0, 1] } },
        insightValues: [{ label: 'Swaps', value: 'At most n' }, { label: 'Comparisons', value: 'O(n²)' }] }
    ]
  },
  {
    id: 'insertion-sort', chapterId: 9, lessonIdx: 3, totalInChapter: 8,
    title: 'Insertion Sort', insightLabel: 'Current Key',
    pseudocode: [
      'for i = 1 to n - 1:',
      '    key = arr[i]; j = i - 1',
      '    while j >= 0 and arr[j] > key: arr[j+1] = arr[j]; j--',
      '    arr[j+1] = key',
    ],
    steps: [
      { id: 'ins-sort', title: 'Inserting into Sorted Prefix', tag: 'INSERT',
        body: ['Inserts each element into its correct location within the sorted prefix.',
              'Runs in O(n) linear time on nearly sorted arrays, making it ideal for small subarrays (e.g. in Timsort).'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'array', data: { values: [1, 3, 4, 2, 5], highlighted: [3] } },
        insightValues: [{ label: 'Best Case', value: 'O(n) if sorted', highlight: true }, { label: 'Adaptive', value: 'Yes' }] }
    ]
  },
  {
    id: 'merge-sort', chapterId: 9, lessonIdx: 4, totalInChapter: 8,
    title: 'Merge Sort', insightLabel: 'Subarray Halves',
    pseudocode: [
      'merge_sort(arr):',
      '    if len(arr) <= 1: return arr',
      '    mid = len(arr) / 2',
      '    left = merge_sort(arr[:mid])',
      '    right = merge_sort(arr[mid:])',
      '    return merge(left, right)',
    ],
    steps: [
      { id: 'ms-div', title: 'Divide, Conquer, and Merge', tag: 'MERGE',
        body: ['Recursively divides the array in half until base cases of size 1 are reached, then merges sorted halves.',
              'Guarantees O(n log n) time across all inputs with stable ordering.'],
        pseudoLines: [3, 4, 5, 6], diagramState: { type: 'divconq', data: { level: 2, groups: [['1', '3'], ['2', '4']], active: 0 } },
        insightValues: [{ label: 'Time', value: 'O(n log n) guaranteed', highlight: true }, { label: 'Stable', value: 'Yes' }] }
    ]
  },
  {
    id: 'quick-sort', chapterId: 9, lessonIdx: 5, totalInChapter: 8,
    title: 'Quick Sort', insightLabel: 'Pivot Index',
    pseudocode: [
      'quick_sort(arr, lo, hi):',
      '    if lo < hi:',
      '        p = partition(arr, lo, hi)',
      '        quick_sort(arr, lo, p - 1)',
      '        quick_sort(arr, p + 1, hi)',
    ],
    steps: [
      { id: 'qs-part', title: 'In-Place Pivot Partitioning', tag: 'SWAP',
        body: ['Selects a pivot, moves all smaller elements left of the pivot and larger elements right, then recurses.',
              'Fastest in-memory sort in practice with average O(n log n) time and O(log n) stack space.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'array', data: { values: [2, 1, 4, 8, 9], highlighted: [2], pointers: [{ index: 2, label: 'pivot (4)' }] } },
        insightValues: [{ label: 'Average Time', value: 'O(n log n)', highlight: true }, { label: 'Worst Case', value: 'O(n²)' }] }
    ]
  },
  {
    id: 'counting-sort', chapterId: 9, lessonIdx: 6, totalInChapter: 8,
    title: 'Counting Sort', insightLabel: 'Count Frequencies',
    pseudocode: [
      '// Non-comparison sort for bounded integers',
      'for x in arr: count[x]++',
      'for i = 1 to max: count[i] += count[i-1]',
      'for x in reversed(arr): output[--count[x]] = x',
    ],
    steps: [
      { id: 'cs-linear', title: 'O(n + k) Linear Non-Comparison Sort', tag: 'HASH',
        body: ['Bypasses the O(n log n) comparison barrier by counting key frequencies directly into an index array.',
              'Runs in O(n + k) time where k is the maximum element magnitude.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'array', data: { values: [1, 2, 2, 3, 4, 4], highlighted: [0, 1, 2, 3, 4, 5] } },
        insightValues: [{ label: 'Time', value: 'O(n + k)', highlight: true }, { label: 'Comparisons', value: 'Zero' }] }
    ]
  },
  {
    id: 'binary-search', chapterId: 9, lessonIdx: 7, totalInChapter: 8,
    title: 'Binary Search', insightLabel: 'Halved Range',
    pseudocode: [
      'lo = 0; hi = n - 1',
      'while lo <= hi:',
      '    mid = lo + (hi - lo) / 2',
      '    if arr[mid] == target: return mid',
      '    if arr[mid] < target: lo = mid + 1',
      '    else: hi = mid - 1',
    ],
    steps: [
      { id: 'bs-gen', title: 'The Power of O(log n) Halving', tag: 'FOUND',
        body: ['By discarding half the elements with each comparison, binary search finds any target in an array of 1 billion elements in just 30 steps!'],
        pseudoLines: [3, 4, 5, 6], diagramState: { type: 'array', data: { values: [10, 20, 30, 40, 50], highlighted: [2], pointers: [{ index: 2, label: 'mid' }] } },
        insightValues: [{ label: '30 steps', value: 'For 1 Billion items', highlight: true }, { label: 'Time', value: 'O(log n)' }] }
    ]
  },
  {
    id: 'ternary-search', chapterId: 9, lessonIdx: 8, totalInChapter: 8,
    title: 'Ternary Search', insightLabel: 'm1 and m2',
    pseudocode: [
      '// Unimodal function peak finding',
      'm1 = lo + (hi - lo) / 3',
      'm2 = hi - (hi - lo) / 3',
      'if f(m1) < f(m2): lo = m1',
      'else: hi = m2',
    ],
    steps: [
      { id: 'ts-unimodal', title: 'Trisection for Extremum Finding', tag: 'COMPARE',
        body: ['Ternary search divides the search space into three parts using two midpoints m1 and m2.',
              'Finds the maximum or minimum of a unimodal function in O(log₃ n) time.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'array', data: { values: [1, 4, 9, 8, 3], highlighted: [2], pointers: [{ index: 1, label: 'm1' }, { index: 3, label: 'm2' }] } },
        insightValues: [{ label: 'Base', value: 'Log 3', highlight: true }, { label: 'Target', value: 'Peak / Valley' }] }
    ]
  },

  // ── CHAPTER 10: Greedy Algorithms (3) ────────────────────────────────────
  {
    id: 'greedy-intro', chapterId: 10, lessonIdx: 1, totalInChapter: 3,
    title: 'Greedy Introduction', insightLabel: 'Greedy Choice',
    pseudocode: [
      '// Coin change with canonical denominations (25, 10, 5, 1)',
      'for coin in coins:',
      '    count += amount / coin',
      '    amount %= coin',
    ],
    steps: [
      { id: 'gr-choice', title: 'Locally Optimal Choices', tag: 'VISIT',
        body: ['A greedy algorithm makes the locally optimal choice at each step without backtracking, hoping to find a global optimum.',
              'Works when the problem exhibits the greedy-choice property and optimal substructure.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'array', data: { values: [25, 10, 5, 1], highlighted: [0] } },
        insightValues: [{ label: 'Choice', value: 'Largest coin first', highlight: true }, { label: 'Backtracking', value: 'None' }] }
    ]
  },
  {
    id: 'activity-selection', chapterId: 10, lessonIdx: 2, totalInChapter: 3,
    title: 'Activity Selection', insightLabel: 'Scheduled Count',
    pseudocode: [
      'intervals.sort(key=end_time)',
      'for int in intervals:',
      '    if int.start >= last_end: count++; last_end = int.end',
    ],
    steps: [
      { id: 'act-sel', title: 'Earliest Finish Time Scheduling', tag: 'COMPARE',
        body: ['Sorting activities by finish time and greedily picking non-overlapping intervals provably maximizes the total number of scheduled tasks in O(n log n) time.'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'array', data: { values: ['[1,3]', '[2,5]', '[3,6]', '[7,9]'], highlighted: [0, 2, 3] } },
        insightValues: [{ label: 'Max Tasks', value: '3 scheduled', highlight: true }, { label: 'Sort Key', value: 'Finish Time' }] }
    ]
  },
  {
    id: 'huffman-coding', chapterId: 10, lessonIdx: 3, totalInChapter: 3,
    title: 'Huffman Coding', insightLabel: 'Bit Codes',
    pseudocode: [
      '// Build optimal prefix tree using priority queue',
      'while pq.size > 1:',
      '    left = pq.pop(); right = pq.pop()',
      '    parent = Node(freq = left.freq + right.freq)',
      '    pq.push(parent)',
    ],
    steps: [
      { id: 'huff-tree', title: 'Lossless Data Compression', tag: 'TREE',
        body: ['Assigns variable-length bit codes to characters based on frequency: frequent characters receive shorter bit sequences.',
              'Builds an optimal prefix-free tree in O(n log n) time.'],
        pseudoLines: [2, 3, 4, 5], diagramState: { type: 'tree', data: { nodes: [{ val: 'Root: 100', left: 1, right: 2 }, { val: 'e: 45 (code 0)', left: null, right: null }, { val: 't: 20 (code 10)', left: null, right: null }], highlighted: [1] } },
        insightValues: [{ label: "'e' Code", value: '0 (1 bit)', highlight: true }, { label: 'Compression', value: 'Lossless' }] }
    ]
  },

  // ── CHAPTER 11: Backtracking (4) ─────────────────────────────────────────
  {
    id: 'backtracking-intro', chapterId: 11, lessonIdx: 1, totalInChapter: 4,
    title: 'Backtracking Introduction', insightLabel: 'Decision Path',
    pseudocode: [
      'solve(state):',
      '    if is_solution(state): report(state); return',
      '    for choice in choices:',
      '        if is_valid(choice):',
      '            make(choice)',
      '            solve(state)',
      '            undo(choice) // BACKTRACK',
    ],
    steps: [
      { id: 'bt-undo', title: 'Choose, Explore, Undo', tag: 'RECURSE',
        body: ['Backtracking systematically explores the decision space. If a choice leads to a dead end, it undoes the choice and backtracks to try another candidate.'],
        pseudoLines: [4, 5, 6, 7], diagramState: { type: 'tree', data: { nodes: [{ val: 'State', left: 1, right: 2 }, { val: 'Option A (Dead)', left: null, right: null }, { val: 'Option B (Valid)', left: null, right: null }], highlighted: [2] } },
        insightValues: [{ label: 'Action', value: 'Undo on Dead End', highlight: true }, { label: 'Strategy', value: 'Prune branches' }] }
    ]
  },
  {
    id: 'n-queens', chapterId: 11, lessonIdx: 2, totalInChapter: 4,
    title: 'N-Queens', insightLabel: 'Board State',
    pseudocode: [
      'place_queen(row):',
      '    if row == N: return count++',
      '    for col in 0..N-1:',
      '        if not under_attack(row, col):',
      '            place(row, col)',
      '            place_queen(row + 1)',
      '            remove(row, col)',
    ],
    steps: [
      { id: 'nq-place', title: 'Placing Non-Attacking Queens', tag: 'VISIT',
        body: ['Place N queens on an N×N board such that no two attack each other along any row, column, or diagonal.',
              'Prunes invalid column placements early, dramatically reducing the search space from N^N.'],
        pseudoLines: [4, 5, 6, 7], diagramState: { type: 'array', data: { values: ['Q', '.', '.', '.', '.', 'Q', '.', '.'], highlighted: [0, 5] } },
        insightValues: [{ label: 'Board 4x4', value: '2 solutions', highlight: true }, { label: 'Pruning', value: 'Active' }] }
    ]
  },
  {
    id: 'sudoku-solver', chapterId: 11, lessonIdx: 3, totalInChapter: 4,
    title: 'Sudoku Solver', insightLabel: 'Candidate Digits',
    pseudocode: [
      'solve_sudoku(grid):',
      '    r, c = find_empty()',
      '    for num in 1..9:',
      '        if valid(r, c, num):',
      '            grid[r][c] = num',
      '            if solve_sudoku(grid): return true',
      '            grid[r][c] = 0 // backtrack',
    ],
    steps: [
      { id: 'sud-back', title: 'Constraint Satisfaction Backtracking', tag: 'INSERT',
        body: ['Fills empty cells by trying digits 1-9. If a digit violates row, column, or 3×3 box constraints, it is wiped back to 0.'],
        pseudoLines: [4, 5, 6, 7], diagramState: { type: 'dptable', data: { cells: [[5, 3, 4], [6, 7, 2], [1, 9, 8]], highlighted: [[0, 0]] } },
        insightValues: [{ label: 'Candidates', value: '1..9', highlight: true }, { label: 'Constraint', value: 'Row/Col/Box' }] }
    ]
  },
  {
    id: 'permutations', chapterId: 11, lessonIdx: 4, totalInChapter: 4,
    title: 'Permutations & Combinations', insightLabel: 'Permutations Count',
    pseudocode: [
      'permute(nums, start):',
      '    if start == len(nums): result.append(nums.copy())',
      '    for i in start..n-1:',
      '        swap(nums[start], nums[i])',
      '        permute(nums, start + 1)',
      '        swap(nums[start], nums[i]) // restore',
    ],
    steps: [
      { id: 'perm-gen', title: 'All N! Arrangements', tag: 'SWAP',
        body: ['Generates all n! permutations by recursively swapping each element into position and restoring array state on return.',
              'For [1, 2, 3], there are exactly 3! = 6 unique permutations.'],
        pseudoLines: [3, 4, 5, 6], diagramState: { type: 'array', data: { values: [1, 2, 3], highlighted: [0, 1, 2] } },
        insightValues: [{ label: 'Total Permutations', value: 'n! = 6', highlight: true }, { label: 'Time', value: 'O(n * n!)' }] }
    ]
  },

  // ── CHAPTER 12: Dynamic Programming (8) ──────────────────────────────────
  {
    id: 'dp-intro', chapterId: 12, lessonIdx: 1, totalInChapter: 8,
    title: 'DP Introduction', insightLabel: 'Memo Table',
    pseudocode: [
      '// Overlapping Subproblems + Optimal Substructure',
      'memo = {}',
      'f(n):',
      '    if n in memo: return memo[n]',
      '    memo[n] = f(n-1) + f(n-2)',
      '    return memo[n]',
    ],
    steps: [
      { id: 'dp-core', title: 'Memoization vs Tabulation', tag: 'DP',
        body: ['Dynamic Programming solves complex problems by breaking them into overlapping subproblems and caching intermediate answers to avoid redundant work.',
              'Turns exponential O(2ⁿ) recursion trees into clean O(n) polynomial time.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'dptable', data: { cells: [[0, 1, 1, 2, 3, 5]], highlighted: [[0, 5]] } },
        insightValues: [{ label: 'Subproblems', value: 'Overlapping', highlight: true }, { label: 'Complexity Drop', value: 'O(2ⁿ) -> O(n)' }] }
    ]
  },
  {
    id: 'fibonacci-dp', chapterId: 12, lessonIdx: 2, totalInChapter: 8,
    title: 'Fibonacci with DP', insightLabel: 'DP Array',
    pseudocode: [
      'dp = new int[n + 1]',
      'dp[0] = 0; dp[1] = 1',
      'for i = 2 to n: dp[i] = dp[i - 1] + dp[i - 2]',
      'return dp[n]',
    ],
    steps: [
      { id: 'fib-tab', title: 'Bottom-Up Tabulation', tag: 'DP',
        body: ['Calculates Fibonacci values iteratively from base cases up to n.',
              'Reduces runtime from 2ⁿ steps to exactly n operations.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'dptable', data: { cells: [[0, 1, 1, 2, 3, 5, 8]], highlighted: [[0, 6]] } },
        insightValues: [{ label: 'Fib(6)', value: '8', highlight: true }, { label: 'Space Optimization', value: 'O(1) with 2 vars' }] }
    ]
  },
  {
    id: 'knapsack', chapterId: 12, lessonIdx: 3, totalInChapter: 8,
    title: '0/1 Knapsack', insightLabel: 'Max Value',
    pseudocode: [
      '// dp[i][w]: max value considering first i items with weight limit w',
      'if weight[i] <= w:',
      '    dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - weight[i]])',
      'else: dp[i][w] = dp[i-1][w]',
    ],
    steps: [
      { id: 'knap-tab', title: '2D DP State Table', tag: 'DP',
        body: ['For each item, either leave it (dp[i-1][w]) or take it (val[i] + dp[i-1][w - weight[i]]).',
              'Fills a table in O(N * W) pseudo-polynomial time.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'dptable', data: { cells: [[0, 0, 0], [0, 6, 6], [0, 6, 10]], highlighted: [[2, 2]] } },
        insightValues: [{ label: 'Max Knapsack Value', value: '10', highlight: true }, { label: 'Time', value: 'O(N * W)' }] }
    ]
  },
  {
    id: 'longest-common-subsequence', chapterId: 12, lessonIdx: 4, totalInChapter: 8,
    title: 'Longest Common Subsequence', insightLabel: 'LCS Length',
    pseudocode: [
      'if s1[i-1] == s2[j-1]: dp[i][j] = 1 + dp[i-1][j-1]',
      'else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])',
    ],
    steps: [
      { id: 'lcs-fill', title: '2D Grid Match Transition', tag: 'DP',
        body: ['Matches characters between two strings (e.g. "ABCDE" and "ACE"). If characters match, take 1 + diagonal; otherwise take max(left, up).',
              'LCS length is 3 ("ACE").'],
        pseudoLines: [1, 2], diagramState: { type: 'dptable', data: { cells: [[0, 0, 0], [0, 1, 1], [0, 1, 2]], highlighted: [[2, 2]] } },
        insightValues: [{ label: 'LCS("ABCDE", "ACE")', value: '3 ("ACE")', highlight: true }, { label: 'Time', value: 'O(m * n)' }] }
    ]
  },
  {
    id: 'longest-increasing-subsequence', chapterId: 12, lessonIdx: 5, totalInChapter: 8,
    title: 'Longest Increasing Subsequence', insightLabel: 'LIS Values',
    pseudocode: [
      'for i = 0 to n - 1:',
      '    for j = 0 to i - 1:',
      '        if arr[j] < arr[i]: dp[i] = max(dp[i], dp[j] + 1)',
    ],
    steps: [
      { id: 'lis-opt', title: 'DP Formulation for LIS', tag: 'DP',
        body: ['dp[i] represents the length of the longest increasing subsequence ending at index i.',
              'For [10, 9, 2, 5, 3, 7, 101, 18], the LIS is [2, 3, 7, 101] of length 4.'],
        pseudoLines: [2, 3], diagramState: { type: 'dptable', data: { cells: [[1, 1, 1, 2, 2, 3, 4, 4]], highlighted: [[0, 6]] } },
        insightValues: [{ label: 'LIS Length', value: '4', highlight: true }, { label: 'Binary Search Opt', value: 'O(n log n)' }] }
    ]
  },
  {
    id: 'coin-change', chapterId: 12, lessonIdx: 6, totalInChapter: 8,
    title: 'Coin Change', insightLabel: 'Min Coins',
    pseudocode: [
      'dp = [inf] * (amount + 1); dp[0] = 0',
      'for i = 1 to amount:',
      '    for c in coins:',
      '        if i >= c: dp[i] = min(dp[i], dp[i - c] + 1)',
    ],
    steps: [
      { id: 'cc-min', title: 'Minimum Coins for Target Amount', tag: 'DP',
        body: ['Finds the fewest coins needed to make change. Subproblem dp[i] looks back at dp[i - c] + 1 for each coin c.'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'dptable', data: { cells: [[0, 1, 2, 1, 2, 1]], highlighted: [[0, 5]] } },
        insightValues: [{ label: 'Fewest Coins', value: '1 (coin of 5)', highlight: true }, { label: 'Time', value: 'O(amount * coins)' }] }
    ]
  },
  {
    id: 'edit-distance', chapterId: 12, lessonIdx: 7, totalInChapter: 8,
    title: 'Edit Distance', insightLabel: 'Levenshtein Dist',
    pseudocode: [
      '// Insert, Delete, Replace costs',
      'if s1[i-1] == s2[j-1]: dp[i][j] = dp[i-1][j-1]',
      'else: dp[i][j] = 1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])',
    ],
    steps: [
      { id: 'ed-lev', title: 'Levenshtein Distance', tag: 'DP',
        body: ['Calculates the minimum single-character edits (insert, delete, substitute) to convert word1 into word2 (e.g. "horse" -> "ros" in 3 steps).'],
        pseudoLines: [2, 3], diagramState: { type: 'dptable', data: { cells: [[0, 1, 2], [1, 1, 2], [2, 2, 3]], highlighted: [[2, 2]] } },
        insightValues: [{ label: 'Edit Distance', value: '3 edits', highlight: true }, { label: 'Time', value: 'O(m * n)' }] }
    ]
  },
  {
    id: 'matrix-chain', chapterId: 12, lessonIdx: 8, totalInChapter: 8,
    title: 'Matrix Chain Multiplication', insightLabel: 'Min Mults',
    pseudocode: [
      '// Find optimal parenthesization of matrix product A1*A2*...*An',
      'for len = 2 to n:',
      '    for i = 1 to n - len + 1:',
      '        for k = i to j - 1:',
      '            dp[i][j] = min(dp[i][j], dp[i][k] + dp[k+1][j] + cost)',
    ],
    steps: [
      { id: 'mcm-opt', title: 'Optimal Parenthesization', tag: 'DP',
        body: ['Matrix multiplication is associative. Parenthesizing (A*B)*C vs A*(B*C) can save orders of magnitude in scalar multiplication operations.'],
        pseudoLines: [3, 4, 5], diagramState: { type: 'dptable', data: { cells: [[0, 1500, 4500], [0, 0, 3000], [0, 0, 0]], highlighted: [[0, 2]] } },
        insightValues: [{ label: 'Min Operations', value: '4500', highlight: true }, { label: 'Complexity', value: 'O(n³)' }] }
    ]
  },

  // ── CHAPTER 13: Bit Manipulation (3) ─────────────────────────────────────
  {
    id: 'bit-basics', chapterId: 13, lessonIdx: 1, totalInChapter: 3,
    title: 'Bit Basics', insightLabel: 'Bitwise Result',
    pseudocode: [
      'a & b  // AND: 1 if both 1',
      'a | b  // OR:  1 if either 1',
      'a ^ b  // XOR: 1 if different',
      '~a     // NOT: flip all bits',
      'a << 1 // Left shift: multiply by 2',
      'a >> 1 // Right shift: divide by 2',
    ],
    steps: [
      { id: 'bit-ops', title: 'Fundamental Binary Operations', tag: 'BIT',
        body: ['Computers represent all data as electrical high/low voltages (bits 1 and 0). Bitwise operations execute directly in the ALU in a single clock cycle.'],
        pseudoLines: [1, 2, 3, 5, 6], diagramState: { type: 'bitrow', data: { bits: [1, 1, 0, 0, 1, 0, 1, 0], highlighted: [0, 1, 4, 6], value: 202 } },
        insightValues: [{ label: 'Speed', value: '1 clock cycle', highlight: true }, { label: 'Left Shift << 1', value: 'x * 2' }] }
    ]
  },
  {
    id: 'bit-tricks', chapterId: 13, lessonIdx: 2, totalInChapter: 3,
    title: 'Bit Tricks', insightLabel: 'LSB Cleared',
    pseudocode: [
      'n & (n - 1)  // Clears lowest set bit (Brian Kernighan)',
      'n & (-n)     // Isolates lowest set bit',
      '(n & (n - 1)) == 0 // Power of two test',
    ],
    steps: [
      { id: 'bt-kern', title: "Brian Kernighan's Algorithm", tag: 'BIT',
        body: ['n & (n - 1) strips the lowest set bit in one instruction. Counting set bits runs in O(set bits) instead of 32 or 64 steps.',
              'Testing (n & (n - 1)) == 0 determines if n is a power of 2 in O(1).'],
        pseudoLines: [1, 2, 3], diagramState: { type: 'bitrow', data: { bits: [0, 0, 0, 0, 1, 0, 0, 0], highlighted: [4], value: 8 } },
        insightValues: [{ label: 'Power of 2?', value: 'YES', highlight: true }, { label: 'Time', value: 'O(1)' }] }
    ]
  },
  {
    id: 'xor-problems', chapterId: 13, lessonIdx: 3, totalInChapter: 3,
    title: 'XOR Problems', insightLabel: 'XOR Accumulator',
    pseudocode: [
      '// Find unique element in array where every other repeats twice',
      'unique = 0',
      'for x in arr: unique ^= x',
      'return unique // x ^ x = 0, x ^ 0 = x',
    ],
    steps: [
      { id: 'xor-uniq', title: 'Self-Canceling Bitwise Magic', tag: 'BIT',
        body: ['Because x ^ x = 0 and x ^ 0 = x, XORing all elements together cancels every duplicate pair, leaving behind only the single unique number in O(n) time and O(1) space!'],
        pseudoLines: [2, 3, 4], diagramState: { type: 'bitrow', data: { bits: [0, 0, 0, 0, 0, 1, 1, 1], highlighted: [5, 6, 7], value: 7 } },
        insightValues: [{ label: 'Unique Element', value: '7', highlight: true }, { label: 'Extra Memory', value: 'O(1)' }] }
    ]
  },

  // ── CHAPTER 14: Hard Problems (1) ────────────────────────────────────────
  {
    id: 'np-completeness', chapterId: 14, lessonIdx: 1, totalInChapter: 1,
    title: 'NP-Completeness', insightLabel: 'Complexity Class',
    pseudocode: [
      '// P: Solvable in polynomial time (e.g. Sorting, Shortest Path)',
      '// NP: Verifiable in polynomial time (e.g. Traveling Salesman)',
      '// NP-Complete: Hardest problems in NP (Cook-Levin Theorem)',
      '// If any NP-Complete problem has P-time solution => P = NP',
    ],
    steps: [
      { id: 'np-core', title: 'The P vs NP Millennium Frontier', tag: 'INFO',
        body: ['P contains problems solvable in polynomial time O(nᵏ). NP contains decision problems whose proposed solutions can be checked in polynomial time.',
              'NP-Complete problems (like Traveling Salesperson, Boolean SAT, and Knapsack) are the hardest problems in NP: a polynomial algorithm for one solves them all.'],
        pseudoLines: [1, 2, 3, 4], diagramState: { type: 'graph', data: { nodes: [{ id: 'P', x: 1, y: 2 }, { id: 'NP', x: 2, y: 1 }, { id: 'NP-C', x: 3, y: 2 }], edges: [{ from: 'P', to: 'NP' }, { from: 'NP-C', to: 'NP' }], visited: ['P', 'NP-C'], current: 'NP-C' } },
        insightValues: [{ label: 'P vs NP', value: 'Open Question ($1M Prize)', highlight: true }, { label: 'Practical Solution', value: 'Approximation / Heuristics' }] }
    ]
  }
];

console.log(`Writing all curriculum lessons (${CURRICULUM.length} definitions)...`);
CURRICULUM.forEach(spec => {
  const code = `import type { LessonDef } from '../types';

const lesson: LessonDef = ${JSON.stringify(spec, null, 2)};

export default lesson;
`;
  writeLesson(spec.id, code);
});
console.log('Curriculum generation finished successfully.');
