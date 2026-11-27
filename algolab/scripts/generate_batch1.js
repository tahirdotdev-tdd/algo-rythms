// Script to generate complete, high-quality lesson definitions for all 86 lessons
const fs = require('fs');
const path = require('path');

const LESSONS_DIR = path.resolve(__dirname, '../src/lessons');

// Helper to write file if it doesn't already exist
function writeLesson(id, content) {
  const filePath = path.join(LESSONS_DIR, `${id}.ts`);
  if (fs.existsSync(filePath)) {
    console.log(`Skipping existing: ${id}.ts`);
    return;
  }
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Generated: ${id}.ts`);
}

// Chapter metadata definitions
const LESSON_SPECS = [
  // ── Chapter 2: Arrays & Strings (10) ───────────────────────────────────
  {
    id: 'arrays-intro', chapterId: 2, lessonIdx: 1, totalInChapter: 10,
    title: 'Arrays Introduction',
    insightLabel: 'Memory Offsets',
    pseudocode: [
      '// Initialize contiguous fixed-size array',
      'int arr[5] = {10, 20, 30, 40, 50};',
      '',
      '// O(1) Index Access: base_address + (index * element_size)',
      'val = arr[2]; // retrieves 30 directly',
      '',
      '// O(n) Insertion at index 1:',
      'for i = length - 1 down to 1:',
      '    arr[i + 1] = arr[i]; // shift right',
      'arr[1] = 99;',
    ],
    steps: [
      {
        id: 'arr-memory',
        title: 'Contiguous Memory Layout',
        tag: 'INFO',
        body: [
          'An array is a collection of elements stored at contiguous (adjacent) memory locations. Because memory addresses are continuous, the computer can instantly jump to any element using the formula: base_address + index * sizeof(type).',
          'This spatial locality makes arrays extremely cache-friendly for modern CPU architectures, allowing blazing fast sequential reads.'
        ],
        pseudoLines: [1, 2],
        diagramState: { type: 'array', data: { values: [10, 20, 30, 40, 50], highlighted: [0] } },
        insightValues: [{ label: 'Base Address', value: '0x1000' }, { label: 'Element Size', value: '4 bytes' }]
      },
      {
        id: 'arr-access',
        title: 'Instant O(1) Index Access',
        tag: 'VISIT',
        body: [
          'Accessing arr[2] does not require scanning through elements 0 and 1. The CPU multiplies index 2 by 4 bytes (offset +8) and fetches the value at address 0x1008 in a single clock cycle.',
          'Direct indexing is the fundamental superpower of arrays compared to linked data structures.'
        ],
        pseudoLines: [4, 5],
        diagramState: { type: 'array', data: { values: [10, 20, 30, 40, 50], highlighted: [2], pointers: [{ index: 2, label: 'arr[2]' }] } },
        insightValues: [{ label: 'Formula', value: '0x1000 + 2*4' }, { label: 'Value Fetched', value: '30', highlight: true }]
      },
      {
        id: 'arr-shift',
        title: 'Shifting for Insertion',
        tag: 'SWAP',
        body: [
          'Inserting an element at index 1 requires making room. Every element from index 1 to the end must be shifted one position to the right.',
          'In the worst case (inserting at index 0), all n elements must shift, giving array insertion an O(n) time complexity.'
        ],
        pseudoLines: [7, 8, 9],
        diagramState: { type: 'array', data: { values: [10, 20, 20, 30, 40], highlighted: [1, 2], pointers: [{ index: 1, label: 'target' }] } },
        insightValues: [{ label: 'Elements Shifted', value: '4 items' }, { label: 'Cost', value: 'O(n)' }]
      },
      {
        id: 'arr-placed',
        title: 'Value Inserted at Index',
        tag: 'INSERT',
        body: [
          'Once the gap is created, the new value 99 is written into index 1. The array now contains [10, 99, 20, 30, 40].',
          'Notice that appending at the end takes O(1) if space permits, but arbitrary insertion always incurs shifting overhead.'
        ],
        pseudoLines: [10],
        diagramState: { type: 'array', data: { values: [10, 99, 20, 30, 40], highlighted: [1], pointers: [{ index: 1, label: 'inserted' }] } },
        insightValues: [{ label: 'Final Array', value: '[10,99,20,30,40]' }, { label: 'Inserted', value: '99', highlight: true }]
      }
    ]
  },
  {
    id: 'dynamic-arrays', chapterId: 2, lessonIdx: 2, totalInChapter: 10,
    title: 'Dynamic Arrays',
    insightLabel: 'Capacity & Size',
    pseudocode: [
      '// Vector / ArrayList growth logic',
      'function append(val):',
      '    if size == capacity:',
      '        new_capacity = capacity * 2',
      '        new_arr = allocate(new_capacity)',
      '        copy(old_arr, new_arr)',
      '        capacity = new_capacity',
      '    arr[size] = val',
      '    size += 1',
    ],
    steps: [
      {
        id: 'dyn-full',
        title: 'Array Reaches Capacity',
        tag: 'COMPARE',
        body: [
          'Standard arrays have fixed size. A dynamic array (like std::vector in C++ or ArrayList in Java) solves this by managing an underlying static array and doubling its capacity when full.',
          'Here, size = 4 and capacity = 4. Adding another element requires a reallocation.'
        ],
        pseudoLines: [2, 3],
        diagramState: { type: 'array', data: { values: [1, 2, 3, 4], highlighted: [0, 1, 2, 3] } },
        insightValues: [{ label: 'Size', value: '4' }, { label: 'Capacity', value: '4' }, { label: 'Status', value: 'FULL', highlight: true }]
      },
      {
        id: 'dyn-double',
        title: 'Doubling Allocation',
        tag: 'GROW',
        body: [
          'The dynamic array requests a new memory block with double the capacity (capacity = 8). It copies existing elements [1, 2, 3, 4] over and frees the old block.',
          'Doubling geometrically ensures that resize operations become rarer as the array grows, yielding amortized O(1) push time.'
        ],
        pseudoLines: [4, 5, 6],
        diagramState: { type: 'array', data: { values: [1, 2, 3, 4, 0, 0, 0, 0], highlighted: [4, 5, 6, 7] } },
        insightValues: [{ label: 'New Capacity', value: '8' }, { label: 'Reallocation Cost', value: 'O(n)' }]
      },
      {
        id: 'dyn-insert',
        title: 'Value Appended',
        tag: 'INSERT',
        body: [
          'With space available, the new value 5 is appended in O(1) time at index 4, and size increments to 5.',
          'Over a sequence of n insertions, the total copying work is 1 + 2 + 4 + ... + n < 2n, so the average work per element is strictly constant O(1).'
        ],
        pseudoLines: [8, 9],
        diagramState: { type: 'array', data: { values: [1, 2, 3, 4, 5, 0, 0, 0], highlighted: [4], pointers: [{ index: 4, label: 'new item' }] } },
        insightValues: [{ label: 'Size', value: '5' }, { label: 'Capacity', value: '8' }, { label: 'Amortized Cost', value: 'O(1)', highlight: true }]
      }
    ]
  },
  {
    id: 'two-pointers', chapterId: 2, lessonIdx: 3, totalInChapter: 10,
    title: 'Two Pointers',
    insightLabel: 'Pointers & Sum',
    pseudocode: [
      '// Find pair with target sum in sorted array',
      'left = 0, right = arr.length - 1',
      'while left < right:',
      '    curr_sum = arr[left] + arr[right]',
      '    if curr_sum == target: return (left, right)',
      '    else if curr_sum < target: left += 1',
      '    else: right -= 1',
    ],
    steps: [
      {
        id: 'tp-init',
        title: 'Initialize Opposite Pointers',
        tag: 'VISIT',
        body: [
          'When an array is sorted, we can search for a target sum in O(n) time without nested O(n²) loops by placing one pointer at the start (left) and one at the end (right).',
          'Let target = 9 on sorted array [1, 2, 4, 5, 7, 10]. We evaluate arr[0] + arr[5] = 1 + 10 = 11.'
        ],
        pseudoLines: [2, 3, 4],
        diagramState: { type: 'array', data: { values: [1, 2, 4, 5, 7, 10], highlighted: [0, 5], pointers: [{ index: 0, label: 'L' }, { index: 5, label: 'R' }] } },
        insightValues: [{ label: 'arr[L] + arr[R]', value: '1 + 10 = 11' }, { label: 'Target', value: '9' }, { label: 'Action', value: 'Sum > target: R--' }]
      },
      {
        id: 'tp-move-right',
        title: 'Decrement Right Pointer',
        tag: 'COMPARE',
        body: [
          'Because 11 > 9 and the array is sorted, moving left would only increase the sum. To decrease the sum, we must decrement the right pointer: right becomes 4.',
          'Now arr[0] + arr[4] = 1 + 7 = 8. Since 8 < 9, we need a larger sum, so we advance left to index 1.'
        ],
        pseudoLines: [6, 7],
        diagramState: { type: 'array', data: { values: [1, 2, 4, 5, 7, 10], highlighted: [1, 4], pointers: [{ index: 1, label: 'L' }, { index: 4, label: 'R' }] } },
        insightValues: [{ label: 'arr[L] + arr[R]', value: '2 + 7 = 9' }, { label: 'Target', value: '9' }, { label: 'Match', value: 'EQUAL!', highlight: true }]
      },
      {
        id: 'tp-found',
        title: 'Pair Discovered',
        tag: 'FOUND',
        body: [
          'arr[1] (2) + arr[4] (7) = 9 matches the target perfectly! The indices (1, 4) are returned.',
          'The two-pointer technique eliminates an entire dimension of search, solving the problem in a single O(n) pass with O(1) extra space.'
        ],
        pseudoLines: [5],
        diagramState: { type: 'array', data: { values: [1, 2, 4, 5, 7, 10], highlighted: [1, 4], pointers: [{ index: 1, label: '2' }, { index: 4, label: '7' }] } },
        insightValues: [{ label: 'Result', value: 'Indices [1, 4]' }, { label: 'Complexity', value: 'O(n) time, O(1) space', highlight: true }]
      }
    ]
  },
  {
    id: 'sliding-window', chapterId: 2, lessonIdx: 4, totalInChapter: 10,
    title: 'Sliding Window',
    insightLabel: 'Window Sum',
    pseudocode: [
      '// Maximum sum subarray of fixed size k=3',
      'curr_sum = sum(arr[0..k-1])',
      'max_sum = curr_sum',
      'for i = k to arr.length - 1:',
      '    curr_sum += arr[i] - arr[i - k]',
      '    max_sum = max(max_sum, curr_sum)',
    ],
    steps: [
      {
        id: 'sw-init',
        title: 'Initial Window of Size k=3',
        tag: 'VISIT',
        body: [
          'The sliding window technique avoids recomputing overlapping subarrays. For an array [2, 1, 5, 1, 3, 2] and window size k = 3, we first compute the sum of the first 3 elements: 2 + 1 + 5 = 8.',
          'This window will slide one element at a time across the array.'
        ],
        pseudoLines: [2, 3],
        diagramState: { type: 'array', data: { values: [2, 1, 5, 1, 3, 2], highlighted: [0, 1, 2], pointers: [{ index: 0, label: 'start' }, { index: 2, label: 'end' }] } },
        insightValues: [{ label: 'Window Sum', value: '8' }, { label: 'Max Sum', value: '8', highlight: true }]
      },
      {
        id: 'sw-slide',
        title: 'Slide Window Forward',
        tag: 'GROW',
        body: [
          'To slide the window, we subtract the outgoing element arr[0] (2) and add the incoming element arr[3] (1): 8 - 2 + 1 = 7.',
          'Instead of re-summing k elements in O(k), updating the window takes exactly two arithmetic operations: O(1) per step.'
        ],
        pseudoLines: [4, 5],
        diagramState: { type: 'array', data: { values: [2, 1, 5, 1, 3, 2], highlighted: [1, 2, 3], pointers: [{ index: 1, label: 'start' }, { index: 3, label: 'end' }] } },
        insightValues: [{ label: 'Window Sum', value: '7' }, { label: 'Max Sum', value: '8' }]
      },
      {
        id: 'sw-max',
        title: 'Max Window Found',
        tag: 'FOUND',
        body: [
          'Sliding again to [5, 1, 3], sum = 7 - 1 + 3 = 9. This beats our previous maximum of 8, so max_sum updates to 9.',
          'The total time complexity is O(n) rather than naive O(n * k).'
        ],
        pseudoLines: [5, 6],
        diagramState: { type: 'array', data: { values: [2, 1, 5, 1, 3, 2], highlighted: [2, 3, 4], pointers: [{ index: 2, label: 'max start' }, { index: 4, label: 'max end' }] } },
        insightValues: [{ label: 'Max Window', value: '[5, 1, 3]' }, { label: 'Max Sum', value: '9', highlight: true }]
      }
    ]
  },
  {
    id: 'prefix-sums', chapterId: 2, lessonIdx: 5, totalInChapter: 10,
    title: 'Prefix Sums',
    insightLabel: 'Range Query',
    pseudocode: [
      '// Build prefix sums: P[i] = P[i-1] + arr[i]',
      'P[0] = arr[0]',
      'for i = 1 to n - 1: P[i] = P[i-1] + arr[i]',
      '',
      '// O(1) Range sum query for range [L, R]:',
      'query(L, R) = P[R] - (L > 0 ? P[L-1] : 0)',
    ],
    steps: [
      {
        id: 'pref-build',
        title: 'Constructing Prefix Sum Array',
        tag: 'GROW',
        body: [
          'A prefix sum array precomputes cumulative sums. Given arr = [3, 1, 4, 2], P[0]=3, P[1]=4, P[2]=8, P[3]=10.',
          'Precomputation takes O(n) time and O(n) extra space, but allows any future range sum query to answer in O(1) time.'
        ],
        pseudoLines: [2, 3],
        diagramState: { type: 'array', data: { values: [3, 4, 8, 10], highlighted: [0, 1, 2, 3] } },
        insightValues: [{ label: 'Original', value: '[3, 1, 4, 2]' }, { label: 'Prefix Sums', value: '[3, 4, 8, 10]' }]
      },
      {
        id: 'pref-query',
        title: 'O(1) Range Query for [1, 3]',
        tag: 'FOUND',
        body: [
          'To find sum(arr[1..3]), we compute P[3] - P[0] = 10 - 3 = 7. Notice that 1 + 4 + 2 = 7.',
          'Whether the range spans 3 elements or 3 million elements, subtraction yields the exact sum in one operation.'
        ],
        pseudoLines: [5, 6],
        diagramState: { type: 'array', data: { values: [3, 4, 8, 10], highlighted: [0, 3], pointers: [{ index: 0, label: 'P[L-1]' }, { index: 3, label: 'P[R]' }] } },
        insightValues: [{ label: 'Formula', value: 'P[3] - P[0]' }, { label: 'Result', value: '7', highlight: true }]
      }
    ]
  },
  {
    id: 'string-manipulation', chapterId: 2, lessonIdx: 6, totalInChapter: 10,
    title: 'String Manipulation',
    insightLabel: 'Pointers',
    pseudocode: [
      '// In-place string reversal',
      'chars = str.toCharArray()',
      'i = 0, j = chars.length - 1',
      'while i < j:',
      '    swap(chars[i], chars[j])',
      '    i += 1; j -= 1',
    ],
    steps: [
      {
        id: 'str-chars',
        title: 'Strings as Character Arrays',
        tag: 'INFO',
        body: [
          'In many languages, strings are immutable sequences of bytes or characters. In C/C++, strings are null-terminated char arrays; in Java and Python, modifying a string creates a new copy.',
          'To reverse "HELLO", we view it as an array of characters: [\'H\', \'E\', \'L\', \'L\', \'O\'].'
        ],
        pseudoLines: [2, 3],
        diagramState: { type: 'array', data: { values: ['H', 'E', 'L', 'L', 'O'], highlighted: [0, 4], pointers: [{ index: 0, label: 'i' }, { index: 4, label: 'j' }] } },
        insightValues: [{ label: 'Left Char', value: "'H'" }, { label: 'Right Char', value: "'O'" }]
      },
      {
        id: 'str-swap',
        title: 'In-Place Swap Converging',
        tag: 'SWAP',
        body: [
          'We swap chars[i] with chars[j] and advance inward. First \'H\' and \'O\' swap, then \'E\' and \'L\' swap.',
          'The middle \'L\' remains untouched. Result: "OLLEH" achieved in O(n) time and O(1) space.'
        ],
        pseudoLines: [4, 5, 6],
        diagramState: { type: 'array', data: { values: ['O', 'L', 'L', 'E', 'H'], highlighted: [0, 4] } },
        insightValues: [{ label: 'Result', value: "'OLLEH'", highlight: true }, { label: 'Time', value: 'O(n)' }]
      }
    ]
  },
  {
    id: 'anagrams-hashing', chapterId: 2, lessonIdx: 7, totalInChapter: 10,
    title: 'Anagrams & Hashing',
    insightLabel: 'Char Frequencies',
    pseudocode: [
      '// Check if s and t are valid anagrams',
      'counts = new int[26]',
      'for char c in s: counts[c - "a"]++',
      'for char c in t: counts[c - "a"]--',
      'for count in counts:',
      '    if count != 0: return false',
      'return true',
    ],
    steps: [
      {
        id: 'ana-count',
        title: 'Frequency Counter Array',
        tag: 'HASH',
        body: [
          'Two strings are anagrams if they contain identical characters with identical frequencies. For words like "listen" and "silent", we count occurrences using a 26-slot integer array.',
          'Each character \'a\' through \'z\' maps directly to an index: index = char - \'a\'.'
        ],
        pseudoLines: [2, 3],
        diagramState: { type: 'array', data: { values: [1, 0, 0, 0, 1, 0, 0, 0, 1], highlighted: [0, 4, 8] } },
        insightValues: [{ label: 'Hash Type', value: 'Direct index (c - "a")' }, { label: 'Space', value: 'O(1) (26 slots)' }]
      },
      {
        id: 'ana-balance',
        title: 'Zero-Sum Frequency Check',
        tag: 'FOUND',
        body: [
          'As we traverse the second word "silent", we decrement counts. If both words have identical letters, every counter returns to exactly zero.',
          'This achieves O(n) time with O(1) auxiliary space, outperforming sorting approaches that take O(n log n).'
        ],
        pseudoLines: [4, 5, 6, 7],
        diagramState: { type: 'array', data: { values: [0, 0, 0, 0, 0, 0, 0, 0, 0], highlighted: [0, 1, 2, 3] } },
        insightValues: [{ label: 'All Zeroes?', value: 'YES', highlight: true }, { label: 'Result', value: 'Valid Anagram' }]
      }
    ]
  },
  {
    id: 'binary-search-arrays', chapterId: 2, lessonIdx: 8, totalInChapter: 10,
    title: 'Binary Search on Arrays',
    insightLabel: 'Search Space',
    pseudocode: [
      'lo = 0, hi = arr.length - 1',
      'while lo <= hi:',
      '    mid = lo + (hi - lo) / 2',
      '    if arr[mid] == target: return mid',
      '    if arr[mid] < target:  lo = mid + 1',
      '    else:                  hi = mid - 1',
      'return -1',
    ],
    steps: [
      {
        id: 'bs-mid',
        title: 'Halving Search Space',
        tag: 'COMPARE',
        body: [
          'On a sorted array [2, 4, 6, 8, 10, 12, 14], we search for target 10. We check the midpoint element: mid = (0 + 6) / 2 = 3 (value 8).',
          'Since 8 < 10, the target cannot possibly exist in the left half [2, 4, 6, 8]. We eliminate half the entire array in one comparison.'
        ],
        pseudoLines: [2, 3, 4, 5],
        diagramState: { type: 'array', data: { values: [2, 4, 6, 8, 10, 12, 14], highlighted: [3], pointers: [{ index: 0, label: 'lo' }, { index: 3, label: 'mid' }, { index: 6, label: 'hi' }] } },
        insightValues: [{ label: 'mid value', value: '8' }, { label: 'Target', value: '10' }, { label: 'Action', value: 'Search right half' }]
      },
      {
        id: 'bs-found',
        title: 'Target Located in O(log n)',
        tag: 'FOUND',
        body: [
          'Setting lo = mid + 1 (4), the new midpoint is (4 + 6) / 2 = 5 (value 12). 12 > 10, so hi becomes 4.',
          'Now lo = 4, hi = 4, mid = 4 (value 10). arr[4] == 10! Index 4 returned in just 3 steps instead of 5 linear scans.'
        ],
        pseudoLines: [4],
        diagramState: { type: 'array', data: { values: [2, 4, 6, 8, 10, 12, 14], highlighted: [4], pointers: [{ index: 4, label: 'FOUND (idx 4)' }] } },
        insightValues: [{ label: 'Steps Taken', value: '3' }, { label: 'Max Steps for N=1M', value: '20 steps', highlight: true }]
      }
    ]
  },
  {
    id: 'kadane-algorithm', chapterId: 2, lessonIdx: 9, totalInChapter: 10,
    title: "Kadane's Algorithm",
    insightLabel: 'Current & Max Sum',
    pseudocode: [
      '// Maximum subarray sum in O(n) time',
      'max_so_far = arr[0]',
      'current_max = arr[0]',
      'for i = 1 to arr.length - 1:',
      '    current_max = max(arr[i], current_max + arr[i])',
      '    max_so_far = max(max_so_far, current_max)',
    ],
    steps: [
      {
        id: 'kad-choice',
        title: 'Local Decision at Each Step',
        tag: 'COMPARE',
        body: [
          'Kadane\'s algorithm finds the contiguous subarray with the largest sum in O(n) time. At each element arr[i], we make a greedy local choice: either extend the existing subarray (current_max + arr[i]) or start fresh from arr[i].',
          'If current_max ever becomes negative, dragging it forward will only hurt future sums, so starting fresh is strictly better.'
        ],
        pseudoLines: [4, 5],
        diagramState: { type: 'array', data: { values: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlighted: [3, 4, 5, 6] } },
        insightValues: [{ label: 'Current Max', value: '6' }, { label: 'Subarray', value: '[4, -1, 2, 1]' }]
      },
      {
        id: 'kad-opt',
        title: 'Global Maximum Preserved',
        tag: 'FOUND',
        body: [
          'As we traverse the array, max_so_far tracks the highest peak of current_max. For [-2, 1, -3, 4, -1, 2, 1, -5, 4], the maximum contiguous sum is 4 + (-1) + 2 + 1 = 6.',
          'Kadane solves in a single O(n) pass what brute-force algorithms solve in O(n³) or O(n²).'
        ],
        pseudoLines: [6],
        diagramState: { type: 'array', data: { values: [-2, 1, -3, 4, -1, 2, 1, -5, 4], highlighted: [3, 4, 5, 6], pointers: [{ index: 3, label: 'start' }, { index: 6, label: 'end' }] } },
        insightValues: [{ label: 'Max Subarray Sum', value: '6', highlight: true }, { label: 'Complexity', value: 'O(n) time, O(1) space' }]
      }
    ]
  },
  {
    id: 'dutch-flag', chapterId: 2, lessonIdx: 10, totalInChapter: 10,
    title: 'Dutch National Flag',
    insightLabel: 'Pointers low/mid/high',
    pseudocode: [
      '// Partition 0s, 1s, and 2s in-place',
      'low = 0, mid = 0, high = n - 1',
      'while mid <= high:',
      '    if arr[mid] == 0: swap(low++, mid++)',
      '    else if arr[mid] == 1: mid++',
      '    else: swap(mid, high--)',
    ],
    steps: [
      {
        id: 'dnf-partition',
        title: 'Three-Way Partition In-Place',
        tag: 'SWAP',
        body: [
          'Proposed by Edsger Dijkstra, the Dutch National Flag problem partitions an array containing three distinct values (e.g. 0, 1, 2) in a single pass using three pointers: low, mid, and high.',
          'All elements < low are 0s; elements between low and mid are 1s; elements > high are 2s.'
        ],
        pseudoLines: [2, 3],
        diagramState: { type: 'array', data: { values: [2, 0, 2, 1, 1, 0], highlighted: [0, 5], pointers: [{ index: 0, label: 'low/mid' }, { index: 5, label: 'high' }] } },
        insightValues: [{ label: 'arr[mid]', value: '2' }, { label: 'Action', value: 'Swap with high' }]
      },
      {
        id: 'dnf-done',
        title: 'Single Pass Sorted Result',
        tag: 'FOUND',
        body: [
          'By swapping 0s to the front and 2s to the back while advancing mid, the array is partitioned into [0, 0, 1, 1, 2, 2] in exactly O(n) comparisons and O(1) memory.',
          'This three-way partition forms the heart of 3-way QuickSort (Bentley-McIlroy).'
        ],
        pseudoLines: [4, 5, 6],
        diagramState: { type: 'array', data: { values: [0, 0, 1, 1, 2, 2], highlighted: [0, 1, 2, 3, 4, 5] } },
        insightValues: [{ label: 'Partitioned', value: '[0,0 | 1,1 | 2,2]', highlight: true }, { label: 'Time', value: 'O(n)' }]
      }
    ]
  },
];

console.log('Generating lessons batch 1...');
LESSON_SPECS.forEach(spec => {
  const code = `import type { LessonDef } from '../types';

const lesson: LessonDef = ${JSON.stringify(spec, null, 2)};

export default lesson;
`;
  writeLesson(spec.id, code);
});
