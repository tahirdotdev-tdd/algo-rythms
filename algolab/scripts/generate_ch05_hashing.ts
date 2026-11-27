import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. HASH TABLES ──────────────────────────────────────────────────────────
const hashTables: LessonDef = {
  id: 'hash-tables',
  chapterId: 5,
  lessonIdx: 1,
  totalInChapter: 5,
  title: 'Hash Tables',
  insightLabel: 'Hash Modulo & Buckets',
  pseudocode: [
    'class HashTable:',
    '    buckets = Array(capacity)',
    '',
    '    hash(key):',
    '        return hashCode(key) % capacity',
    '',
    '    put(key, val):',
    '        idx = hash(key)',
    '        buckets[idx] = (key, val)',
    '',
    '    get(key):',
    '        idx = hash(key)',
    '        return buckets[idx].val',
  ],
  steps: [
    {
      id: 'ht-setup',
      title: 'Goal & Sample Input: O(1) Key-Value Mapping',
      tag: 'SETUP',
      body: [
        'A Hash Table maps arbitrary keys to bucket indices using a hash function: index = hash(key) % capacity. This enables average O(1) lookups, insertions, and deletions.',
        'We operate on a 4-bucket table (capacity = 4) and insert "cat": 5, "dog": 9, and "bird": 3.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [[], [], [], []],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Capacity', value: '4 buckets' },
        { label: 'Hash Formula', value: 'hash(key) % 4' },
        { label: 'Initial State', value: 'Empty table' },
      ],
    },
    {
      id: 'ht-insert-cat',
      title: 'put("cat", 5): hash("cat") % 4 = 0',
      tag: 'PUSH',
      body: [
        'Call put("cat", 5). Hash function evaluates hash("cat") = 248.',
        'Bucket index = 248 % 4 = 0. Store ("cat", "5") in Bucket 0.',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [[{ key: 'cat', value: '5' }], [], [], []],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Key', value: '"cat"' },
        { label: 'Bucket Index', value: '0', highlight: true },
        { label: 'Load Factor', value: '1 / 4 = 0.25' },
      ],
    },
    {
      id: 'ht-insert-dog',
      title: 'put("dog", 9): hash("dog") % 4 = 2',
      tag: 'PUSH',
      body: [
        'Call put("dog", 9). Hash function evaluates hash("dog") = 174.',
        'Bucket index = 174 % 4 = 2. Store ("dog", "9") in Bucket 2.',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [[{ key: 'cat', value: '5' }], [], [{ key: 'dog', value: '9' }], []],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Key', value: '"dog"' },
        { label: 'Bucket Index', value: '2', highlight: true },
        { label: 'Load Factor', value: '2 / 4 = 0.50' },
      ],
    },
    {
      id: 'ht-insert-bird',
      title: 'put("bird", 3): hash("bird") % 4 = 3',
      tag: 'PUSH',
      body: [
        'Call put("bird", 3). Hash function evaluates hash("bird") = 311.',
        'Bucket index = 311 % 4 = 3. Store ("bird", "3") in Bucket 3.',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'cat', value: '5' }],
            [],
            [{ key: 'dog', value: '9' }],
            [{ key: 'bird', value: '3' }],
          ],
          highlighted: [3],
        },
      },
      insightValues: [
        { label: 'Key', value: '"bird"' },
        { label: 'Bucket Index', value: '3', highlight: true },
        { label: 'Load Factor', value: '3 / 4 = 0.75' },
      ],
    },
    {
      id: 'ht-get-dog-hash',
      title: 'get("dog"): Compute Hash Index in O(1)',
      tag: 'VISIT',
      body: [
        'Call get("dog"). Evaluate hash("dog") % 4 = 2 in O(1) time.',
        'Jump directly to Bucket 2 without scanning Bucket 0, 1, or 3.',
      ],
      pseudoLines: [11, 12],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'cat', value: '5' }],
            [],
            [{ key: 'dog', value: '9' }],
            [{ key: 'bird', value: '3' }],
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Target Key', value: '"dog"' },
        { label: 'Direct Probe', value: 'Bucket 2' },
      ],
    },
    {
      id: 'ht-get-dog-match',
      title: 'Value Retrieved: Return 9',
      tag: 'FOUND',
      body: [
        'Inspect Bucket 2: key matches "dog". Return value 9.',
        'Lookup completed in exactly 1 direct memory access (O(1)).',
      ],
      pseudoLines: [13],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'cat', value: '5' }],
            [],
            [{ key: 'dog', value: '9' }],
            [{ key: 'bird', value: '3' }],
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Result', value: '9', highlight: true },
        { label: 'Comparisons', value: '1' },
      ],
    },
    {
      id: 'ht-delete-cat',
      title: 'delete("cat"): Clear Bucket 0',
      tag: 'POP',
      body: [
        'Delete key "cat". Compute hash("cat") % 4 = 0.',
        'Bucket 0 is cleared in O(1) time. Table size drops to 2.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [],
            [{ key: 'dog', value: '9' }],
            [{ key: 'bird', value: '3' }],
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Deleted', value: '"cat"' },
        { label: 'Bucket 0', value: 'Empty' },
        { label: 'New Load Factor', value: '2 / 4 = 0.50' },
      ],
    },
    {
      id: 'ht-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'Hash tables achieve average O(1) insert, delete, and lookup times with O(n) space.',
        'Common Pitfall: Using a poorly distributed hash function that maps all keys to the same bucket index, degrading performance to O(n) linear search.',
      ],
      pseudoLines: [4, 7, 11],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [],
            [{ key: 'dog', value: '9' }],
            [{ key: 'bird', value: '3' }],
          ],
          highlighted: [2, 3],
        },
      },
      insightValues: [
        { label: 'Average Lookup', value: 'O(1) time', highlight: true },
        { label: 'Worst-case Lookup', value: 'O(n) time' },
        { label: 'Optimal Load Factor', value: '0.70 to 0.75' },
      ],
    },
  ],
};

// ── 2. HASH COLLISIONS ──────────────────────────────────────────────────────
const hashCollisions: LessonDef = {
  id: 'hash-collisions',
  chapterId: 5,
  lessonIdx: 2,
  totalInChapter: 5,
  title: 'Hash Collisions',
  insightLabel: 'Separate Chaining State',
  pseudocode: [
    'function insertChaining(key, val):',
    '    idx = hash(key) % capacity',
    '    chain = buckets[idx]',
    '    for node in chain:',
    '        if node.key == key: node.val = val; return',
    '    chain.append(new Node(key, val)) // collision resolution',
  ],
  steps: [
    {
      id: 'hc-setup',
      title: 'Goal & Sample Input: Pigeonhole Collisions',
      tag: 'SETUP',
      body: [
        'A collision occurs when two distinct keys yield the exact same bucket index: hash(k1) % m == hash(k2) % m.',
        'Separate Chaining resolves collisions by storing colliding elements in a linked list attached to each bucket slot.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [[], [], [], []],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Table Buckets', value: '4' },
        { label: 'Collision Technique', value: 'Separate Chaining' },
      ],
    },
    {
      id: 'hc-insert-apple',
      title: 'put("apple", 4): Bucket 1',
      tag: 'PUSH',
      body: [
        'Insert ("apple", 4). hash("apple") % 4 = 1. Placed in Bucket 1.',
      ],
      pseudoLines: [2, 6],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [[], [{ key: 'apple', value: '4' }], [], []],
          highlighted: [1],
        },
      },
      insightValues: [
        { label: 'Key', value: '"apple"' },
        { label: 'Bucket', value: '1' },
      ],
    },
    {
      id: 'hc-insert-banana',
      title: 'put("banana", 7): Bucket 2',
      tag: 'PUSH',
      body: [
        'Insert ("banana", 7). hash("banana") % 4 = 2. Placed in Bucket 2.',
      ],
      pseudoLines: [2, 6],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [{ key: 'apple', value: '4' }],
            [{ key: 'banana', value: '7' }],
            [],
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Key', value: '"banana"' },
        { label: 'Bucket', value: '2' },
      ],
    },
    {
      id: 'hc-collision-berry',
      title: 'put("berry", 2): Collision at Bucket 2!',
      tag: 'COMPARE',
      body: [
        'We insert ("berry", 2). The hash function evaluates hash("berry") % 4 = 2.',
        'Bucket 2 is already occupied by "banana"! A collision occurs.',
      ],
      pseudoLines: [2, 3, 4],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [{ key: 'apple', value: '4' }],
            [{ key: 'banana', value: '7' }],
            [],
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Incoming Key', value: '"berry"' },
        { label: 'Target Bucket', value: '2 (Occupied!)', highlight: true },
        { label: 'Collision Event', value: 'True' },
      ],
    },
    {
      id: 'hc-chain-append',
      title: 'Append to Chain: banana -> berry',
      tag: 'SWAP',
      body: [
        'Instead of overwriting "banana", we append ("berry", 2) to the linked list in Bucket 2.',
        'Bucket 2 now holds chain: banana:7 -> berry:2.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [{ key: 'apple', value: '4' }],
            [{ key: 'banana', value: '7' }, { key: 'berry', value: '2' }],
            [],
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Bucket 2 Chain Length', value: '2 nodes', highlight: true },
        { label: 'Chain Order', value: 'banana -> berry' },
      ],
    },
    {
      id: 'hc-search-berry',
      title: 'Search "berry": Jump to Bucket 2 & Scan Chain',
      tag: 'VISIT',
      body: [
        'Search for "berry". hash("berry") % 4 = 2. Jump to Bucket 2.',
        'First node is "banana" (no match). Traverse to next node: "berry" (match!).',
      ],
      pseudoLines: [3, 4, 5],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [{ key: 'apple', value: '4' }],
            [{ key: 'banana', value: '7' }, { key: 'berry', value: '2' }],
            [],
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Probed Node 1', value: 'banana (skip)' },
        { label: 'Probed Node 2', value: 'berry (match)', highlight: true },
      ],
    },
    {
      id: 'hc-found-berry',
      title: 'Match Confirmed: Return 2',
      tag: 'FOUND',
      body: [
        'Return value 2. Even with a collision, the element was retrieved in O(1 + chain_length) time.',
      ],
      pseudoLines: [5],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [{ key: 'apple', value: '4' }],
            [{ key: 'banana', value: '7' }, { key: 'berry', value: '2' }],
            [],
          ],
          highlighted: [2],
        },
      },
      insightValues: [
        { label: 'Result', value: '2', highlight: true },
        { label: 'Hops', value: '2 nodes' },
      ],
    },
    {
      id: 'hc-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Separate chaining gracefully absorbs collisions with average O(1 + α) time, where α = n/m is the load factor.',
        'Common Pitfall: Allowing the load factor α to grow well beyond 1.0 without rehashing into a larger table, which lengthens chains and turns O(1) lookups into slow O(n) scans.',
      ],
      pseudoLines: [1, 2, 6],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [],
            [{ key: 'apple', value: '4' }],
            [{ key: 'banana', value: '7' }, { key: 'berry', value: '2' }],
            [],
          ],
          highlighted: [1, 2],
        },
      },
      insightValues: [
        { label: 'Average Lookup', value: 'O(1 + α) time', highlight: true },
        { label: 'Worst-case', value: 'O(n) if all collide' },
        { label: 'Rehash Trigger', value: 'α > 0.75' },
      ],
    },
  ],
};

// ── 3. OPEN ADDRESSING ──────────────────────────────────────────────────────
const openAddressing: LessonDef = {
  id: 'open-addressing',
  chapterId: 5,
  lessonIdx: 3,
  totalInChapter: 5,
  title: 'Open Addressing',
  insightLabel: 'Linear Probing Steps',
  pseudocode: [
    'function insertLinearProbing(val):',
    '    idx = val % capacity',
    '    while table[idx] is occupied:',
    '        idx = (idx + 1) % capacity // probe next slot',
    '    table[idx] = val',
  ],
  steps: [
    {
      id: 'oa-setup',
      title: 'Goal & Sample Input: Zero-Chain Array Storage',
      tag: 'SETUP',
      body: [
        'Open Addressing stores all elements directly within the array itself. When a collision occurs, we probe subsequent slots according to a sequence until an empty slot is found.',
        'We use Linear Probing on an array of capacity 5: slot = (val + i) % 5. We insert 12, 22, and 32 (all have 12 % 5 = 2).',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', '_', '_', '_'],
          highlighted: [],
          pointers: [],
        },
      },
      insightValues: [
        { label: 'Capacity', value: '5 slots' },
        { label: 'Probing Sequence', value: '(hash + i) % 5' },
      ],
    },
    {
      id: 'oa-insert-12',
      title: 'Insert 12: 12 % 5 = Slot 2',
      tag: 'PUSH',
      body: [
        'Calculate index: 12 % 5 = 2. Slot 2 is currently empty.',
        '12 is placed directly into slot 2. Array: [_, _, 12, _, _].',
      ],
      pseudoLines: [2, 5],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', 12, '_', '_'],
          highlighted: [2],
          pointers: [{ index: 2, label: '12 % 5 = 2' }],
        },
      },
      insightValues: [
        { label: 'Inserted', value: '12' },
        { label: 'Slot', value: '2' },
        { label: 'Probes Required', value: '0' },
      ],
    },
    {
      id: 'oa-collision-22',
      title: 'Insert 22: Collision at Slot 2 (22 % 5 = 2)',
      tag: 'COMPARE',
      body: [
        'Calculate index: 22 % 5 = 2. Slot 2 is already occupied by 12!',
        'A collision occurs. Linear probing advances to the next slot: (2 + 1) % 5 = 3.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', 12, '_', '_'],
          highlighted: [2],
          pointers: [{ index: 2, label: 'occupied! (12)' }],
        },
      },
      insightValues: [
        { label: 'Target Slot', value: '2' },
        { label: 'Status', value: 'Occupied by 12', highlight: true },
      ],
    },
    {
      id: 'oa-probe-22',
      title: 'Probe Slot 3: Empty -> Store 22',
      tag: 'PUSH',
      body: [
        'Slot 3 is empty. Store 22 at index 3.',
        'Array: [_, _, 12, 22, _]. 22 required 1 probe step.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', 12, 22, '_'],
          highlighted: [3],
          pointers: [{ index: 3, label: 'probe 1 -> store 22' }],
        },
      },
      insightValues: [
        { label: 'Placed Slot', value: '3' },
        { label: 'Probes Taken', value: '1 step', highlight: true },
      ],
    },
    {
      id: 'oa-collision-32',
      title: 'Insert 32: Collides at Slot 2 and Slot 3',
      tag: 'COMPARE',
      body: [
        'Calculate index: 32 % 5 = 2. Slot 2 is occupied (12).',
        'Probe 1: slot (2 + 1) % 5 = 3 is also occupied (22)!',
        'Probe 2: slot (2 + 2) % 5 = 4 is inspected.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', 12, 22, '_'],
          highlighted: [2, 3],
          pointers: [
            { index: 2, label: 'occupied (12)' },
            { index: 3, label: 'occupied (22)' },
          ],
        },
      },
      insightValues: [
        { label: 'Slot 2', value: 'Occupied' },
        { label: 'Slot 3', value: 'Occupied' },
        { label: 'Next Probe', value: 'Slot 4' },
      ],
    },
    {
      id: 'oa-store-32',
      title: 'Probe Slot 4: Empty -> Store 32',
      tag: 'PUSH',
      body: [
        'Slot 4 is empty. Store 32 at index 4.',
        'Array: [_, _, 12, 22, 32]. Slots 2, 3, 4 now form a continuous cluster.',
      ],
      pseudoLines: [5],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', 12, 22, 32],
          highlighted: [4],
          pointers: [{ index: 4, label: 'probe 2 -> store 32' }],
        },
      },
      insightValues: [
        { label: 'Placed Slot', value: '4' },
        { label: 'Probes Taken', value: '2 steps', highlight: true },
      ],
    },
    {
      id: 'oa-cluster',
      title: 'Primary Clustering Analysis',
      tag: 'VISIT',
      body: [
        'Notice how elements 12, 22, 32 formed a cluster across slots 2..4.',
        'Any future key hashing to 2, 3, or 4 must probe past this entire cluster, worsening average search times as load factor increases.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', 12, 22, 32],
          highlighted: [2, 3, 4],
          pointers: [{ index: 3, label: 'Cluster [2..4]' }],
        },
      },
      insightValues: [
        { label: 'Cluster Span', value: 'Slots 2, 3, 4', highlight: true },
        { label: 'Phenomenon', value: 'Primary Clustering' },
      ],
    },
    {
      id: 'oa-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Open addressing offers exceptional CPU cache locality and zero pointer overhead. However, it requires capacity > n at all times.',
        'Common Pitfall: Deleting an element by simply clearing its slot to empty. Subsequent searches for elements probed past that slot will stop prematurely! Deletion requires a special TOMBSTONE marker.',
      ],
      pseudoLines: [1, 3, 5],
      diagramState: {
        type: 'array',
        data: {
          values: ['_', '_', 12, 22, 32],
          highlighted: [2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Cache Locality', value: 'Superior (contiguous array)', highlight: true },
        { label: 'Max Load Factor', value: 'Must be < 1.0 (ideally < 0.7)' },
        { label: 'Deletion Requirement', value: 'Tombstone markers' },
      ],
    },
  ],
};

// ── 4. BLOOM FILTERS ────────────────────────────────────────────────────────
const bloomFilters: LessonDef = {
  id: 'bloom-filters',
  chapterId: 5,
  lessonIdx: 4,
  totalInChapter: 5,
  title: 'Bloom Filters',
  insightLabel: 'Bit Array & Hashes',
  pseudocode: [
    'class BloomFilter:',
    '    bits = Array of m zeros',
    '    k = number of hash functions',
    '',
    '    add(item):',
    '        for i = 1 to k:',
    '            idx = hash_i(item) % m',
    '            bits[idx] = 1',
    '',
    '    contains(item):',
    '        for i = 1 to k:',
    '            if bits[hash_i(item) % m] == 0: return false // 100% NO',
    '        return true // POSSIBLY YES',
  ],
  steps: [
    {
      id: 'bf-setup',
      title: 'Goal & Sample Input: Probabilistic Membership',
      tag: 'SETUP',
      body: [
        'A Bloom Filter is an extremely space-efficient probabilistic data structure that tests if an element is a member of a set. It uses zero raw element storage.',
        'Crucial Property: False positives are possible ("possibly in set"), but false negatives are impossible ("definitely not in set").',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 0, 0, 0],
          highlighted: [],
          label: 'Initial 8-bit array',
        },
      },
      insightValues: [
        { label: 'Bit Array Size (m)', value: '8 bits' },
        { label: 'Hash Functions (k)', value: '2 functions' },
        { label: 'False Negatives', value: 'Impossible (0%)', highlight: true },
      ],
    },
    {
      id: 'bf-add-cat-hash',
      title: 'add("cat"): Compute Hashes h1 and h2',
      tag: 'VISIT',
      body: [
        'We add "cat" to the filter. Compute both hash functions:',
        'h1("cat") % 8 = 1. h2("cat") % 8 = 4.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 0, 0, 0],
          highlighted: [1, 4],
          label: 'h1=1, h2=4',
        },
      },
      insightValues: [
        { label: 'Item', value: '"cat"' },
        { label: 'h1 index', value: '1' },
        { label: 'h2 index', value: '4' },
      ],
    },
    {
      id: 'bf-add-cat-flip',
      title: 'Flip Bits 1 and 4 to 1',
      tag: 'PUSH',
      body: [
        'Set bits at index 1 and index 4 to 1.',
        'Bit array is now: [0, 1, 0, 0, 1, 0, 0, 0]. "cat" is recorded.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 1, 0, 0, 1, 0, 0, 0],
          highlighted: [1, 4],
          label: 'bits[1]=1, bits[4]=1',
        },
      },
      insightValues: [
        { label: 'Bit 1', value: '1', highlight: true },
        { label: 'Bit 4', value: '1', highlight: true },
        { label: 'Bits Set', value: '2 / 8' },
      ],
    },
    {
      id: 'bf-query-cat',
      title: 'contains("cat"): Both Bits are 1',
      tag: 'VISIT',
      body: [
        'Query contains("cat"). Inspect bits[1] and bits[4].',
        'Both bits are 1! Output: true ("cat" is POSSIBLY in set).',
      ],
      pseudoLines: [10, 11, 12, 13],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 1, 0, 0, 1, 0, 0, 0],
          highlighted: [1, 4],
          label: 'both bits == 1 -> POSSIBLY YES',
        },
      },
      insightValues: [
        { label: 'Bit 1', value: '1 (match)' },
        { label: 'Bit 4', value: '1 (match)' },
        { label: 'Verdict', value: 'POSSIBLY IN SET', highlight: true },
      ],
    },
    {
      id: 'bf-query-dog-hash',
      title: 'contains("dog"): Compute Hashes',
      tag: 'VISIT',
      body: [
        'Query contains("dog"). Compute hashes:',
        'h1("dog") % 8 = 1. h2("dog") % 8 = 3.',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 1, 0, 0, 1, 0, 0, 0],
          highlighted: [1, 3],
          label: 'check index 1 and 3',
        },
      },
      insightValues: [
        { label: 'Query Item', value: '"dog"' },
        { label: 'h1 index', value: '1' },
        { label: 'h2 index', value: '3' },
      ],
    },
    {
      id: 'bf-query-dog-check',
      title: 'Inspect Bits: Bit 3 is 0!',
      tag: 'COMPARE',
      body: [
        'Check bit 1: value is 1.',
        'Check bit 3: value is 0! Because bit 3 is 0, "dog" could NEVER have been added to this filter.',
      ],
      pseudoLines: [12],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 1, 0, 0, 1, 0, 0, 0],
          highlighted: [3],
          label: 'bit 3 is 0 -> DEFINITELY NO',
        },
      },
      insightValues: [
        { label: 'Bit 3 Value', value: '0', highlight: true },
        { label: 'Contradiction', value: 'If present, bit 3 would be 1' },
      ],
    },
    {
      id: 'bf-dog-verdict',
      title: 'Verdict: 100% Definitely NOT in Set',
      tag: 'FOUND',
      body: [
        'Return false. We are 100% mathematically certain that "dog" is NOT in the set.',
        'This allows databases (e.g. Cassandra, RocksDB) to bypass expensive disk reads when a key is absent.',
      ],
      pseudoLines: [12],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 1, 0, 0, 1, 0, 0, 0],
          highlighted: [3],
          label: 'Result: false',
        },
      },
      insightValues: [
        { label: 'Return Value', value: 'false', highlight: true },
        { label: 'Certainty', value: '100% Guaranteed Absent' },
      ],
    },
    {
      id: 'bf-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Bloom filters execute lookups and inserts in O(k) time and require only ~10 bits per item for a 1% false positive rate.',
        'Common Pitfall: Attempting to delete items. Clearing a bit from 1 to 0 could erase bits shared by other items, creating false negatives. Counting Bloom filters use counters instead of bits to support deletion.',
      ],
      pseudoLines: [5, 10, 12, 13],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 1, 0, 0, 1, 0, 0, 0],
          highlighted: [1, 4],
          label: 'Final Bloom Filter',
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(k) constant', highlight: true },
        { label: 'Space per item', value: '~10 bits (for 1% FPR)' },
        { label: 'Deletion Supported?', value: 'No (use Counting Filter)' },
      ],
    },
  ],
};

// ── 5. CONSISTENT HASHING ───────────────────────────────────────────────────
const consistentHashing: LessonDef = {
  id: 'consistent-hashing',
  chapterId: 5,
  lessonIdx: 5,
  totalInChapter: 5,
  title: 'Consistent Hashing',
  insightLabel: 'Hash Ring Node Mapping',
  pseudocode: [
    'class ConsistentHashRing:',
    '    nodes = sorted map of ring positions',
    '',
    '    addServer(server):',
    '        pos = hash(server.id) % RING_SIZE',
    '        nodes[pos] = server',
    '',
    '    getServer(key):',
    '        pos = hash(key) % RING_SIZE',
    '        // Clockwise walk to next server',
    '        idx = binarySearchNext(nodes.keys, pos)',
    '        return nodes[idx]',
  ],
  steps: [
    {
      id: 'ch-setup',
      title: 'Goal & Sample Input: Distributed Sharding',
      tag: 'SETUP',
      body: [
        'In distributed systems, naive modulo hashing key % N causes nearly 100% of keys to remap when a server joins or leaves. Consistent Hashing maps both keys and servers to a circular ring.',
        'We use a hash ring of 8 positions (0..7). Two servers: Server A (pos 2) and Server B (pos 6). Keys route clockwise to the first server encountered.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'Node A', value: 'pos 2' }],
            [{ key: 'Node B', value: 'pos 6' }],
          ],
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Ring Positions', value: '0 to 7' },
        { label: 'Server A', value: 'Position 2' },
        { label: 'Server B', value: 'Position 6' },
      ],
    },
    {
      id: 'ch-route-keys',
      title: 'Route Key 1 and Key 5 Clockwise',
      tag: 'VISIT',
      body: [
        'Key 1 (pos 1): Walks clockwise to next server: Server A (pos 2). Key 1 is stored on Server A.',
        'Key 5 (pos 5): Walks clockwise to Server B (pos 6). Key 5 is stored on Server B.',
      ],
      pseudoLines: [8, 9, 10, 11],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'Node A', value: 'pos 2' }, { key: 'Key 1', value: 'pos 1' }],
            [{ key: 'Node B', value: 'pos 6' }, { key: 'Key 5', value: 'pos 5' }],
          ],
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Key 1 ->', value: 'Server A (pos 2)' },
        { label: 'Key 5 ->', value: 'Server B (pos 6)' },
      ],
    },
    {
      id: 'ch-wrap-around',
      title: 'Route Key 7: Clockwise Wrap Around',
      tag: 'PUSH',
      body: [
        'Key 7 (pos 7): Walks clockwise past 7, wraps around past 0, and lands on Server A (pos 2).',
        'Server A now owns Key 1 and Key 7; Server B owns Key 5.',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'Node A', value: 'pos 2' }, { key: 'Key 1', value: 'pos 1' }, { key: 'Key 7', value: 'pos 7' }],
            [{ key: 'Node B', value: 'pos 6' }, { key: 'Key 5', value: 'pos 5' }],
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Key 7 ->', value: 'Server A (pos 2 - wrapped)', highlight: true },
        { label: 'Server A Keys', value: '[Key 1, Key 7]' },
        { label: 'Server B Keys', value: '[Key 5]' },
      ],
    },
    {
      id: 'ch-add-server-c',
      title: 'Scale Out: Add Server C at Position 4',
      tag: 'MOVE',
      body: [
        'A new machine joins the cluster: Server C is placed at position 4.',
        'In naive hashing, all keys would remap. In Consistent Hashing, only keys in the interval (2..4] are affected.',
      ],
      pseudoLines: [4, 5, 6],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'Node A', value: 'pos 2' }, { key: 'Key 1', value: 'pos 1' }, { key: 'Key 7', value: 'pos 7' }],
            [{ key: 'Node C', value: 'pos 4' }],
            [{ key: 'Node B', value: 'pos 6' }, { key: 'Key 5', value: 'pos 5' }],
          ],
          highlighted: [1],
        },
      },
      insightValues: [
        { label: 'New Server', value: 'Server C (pos 4)', highlight: true },
        { label: 'Affected Range', value: 'Positions (2..4]' },
      ],
    },
    {
      id: 'ch-route-key-3',
      title: 'Route Key 3 to New Server C',
      tag: 'PUSH',
      body: [
        'Suppose Key 3 (pos 3) exists. Previously it would have walked clockwise to Server B (pos 6).',
        'Now it encounters Server C (pos 4) first! Key 3 is assigned to Server C.',
      ],
      pseudoLines: [8, 10, 11],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'Node A', value: 'pos 2' }, { key: 'Key 1', value: 'pos 1' }, { key: 'Key 7', value: 'pos 7' }],
            [{ key: 'Node C', value: 'pos 4' }, { key: 'Key 3', value: 'pos 3' }],
            [{ key: 'Node B', value: 'pos 6' }, { key: 'Key 5', value: 'pos 5' }],
          ],
          highlighted: [1],
        },
      },
      insightValues: [
        { label: 'Key 3 ->', value: 'Server C (pos 4)', highlight: true },
        { label: 'Migrated Keys', value: 'Only Key 3' },
      ],
    },
    {
      id: 'ch-zero-churn',
      title: 'Zero Churn on Unaffected Keys',
      tag: 'FOUND',
      body: [
        'Crucial Observation: Key 1 and Key 7 stay on Server A. Key 5 stays on Server B.',
        'Exactly K/N keys remap on average (where K is total keys and N is number of servers), preventing network saturation.',
      ],
      pseudoLines: [10, 11],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'Node A', value: 'pos 2' }, { key: 'Key 1', value: 'pos 1' }, { key: 'Key 7', value: 'pos 7' }],
            [{ key: 'Node C', value: 'pos 4' }, { key: 'Key 3', value: 'pos 3' }],
            [{ key: 'Node B', value: 'pos 6' }, { key: 'Key 5', value: 'pos 5' }],
          ],
          highlighted: [0, 2],
        },
      },
      insightValues: [
        { label: 'Server A Unchanged', value: 'Key 1, Key 7' },
        { label: 'Server B Unchanged', value: 'Key 5' },
        { label: 'Key Migration Ratio', value: '1 / 4 (25%)', highlight: true },
      ],
    },
    {
      id: 'ch-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Consistent Hashing routes requests in O(log N) time using binary search on the ring positions, remeasuring only K/N keys when cluster topology changes.',
        'Common Pitfall: Non-uniform server distribution causes hotspots where one node gets overloaded. Virtual Nodes (replicating each server across 100-200 virtual positions) ensure balanced load distribution.',
      ],
      pseudoLines: [1, 4, 8, 10],
      diagramState: {
        type: 'hashtable',
        data: {
          buckets: [
            [{ key: 'Node A', value: 'pos 2' }, { key: 'Key 1', value: 'pos 1' }, { key: 'Key 7', value: 'pos 7' }],
            [{ key: 'Node C', value: 'pos 4' }, { key: 'Key 3', value: 'pos 3' }],
            [{ key: 'Node B', value: 'pos 6' }, { key: 'Key 5', value: 'pos 5' }],
          ],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Lookup Time', value: 'O(log N) binary search', highlight: true },
        { label: 'Remapped Keys', value: 'K / N optimal' },
        { label: 'Hotspot Solution', value: 'Virtual Nodes (vnodes)' },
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

writeLesson(hashTables);
writeLesson(hashCollisions);
writeLesson(openAddressing);
writeLesson(bloomFilters);
writeLesson(consistentHashing);

console.log('Chapter 5 Hashing successfully generated.');
