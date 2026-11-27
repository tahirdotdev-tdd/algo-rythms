import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. LINKED LIST INTRO ────────────────────────────────────────────────────
const linkedListIntro: LessonDef = {
  id: 'linked-list-intro',
  chapterId: 3,
  lessonIdx: 1,
  totalInChapter: 6,
  title: 'Linked List Intro',
  insightLabel: 'List Pointers & Offsets',
  pseudocode: [
    'class Node:',
    '    val, next = null',
    '',
    '// O(n) Traversal to find value 30:',
    'curr = head',
    'while curr != null and curr.val != target:',
    '    curr = curr.next',
    '',
    '// O(1) Prepend new node (value 5):',
    'newNode = new Node(5)',
    'newNode.next = head',
    'head = newNode',
  ],
  steps: [
    {
      id: 'll-setup',
      title: 'Goal & Sample Input: Singly Linked Chain',
      tag: 'SETUP',
      body: [
        'A singly linked list is a linear data structure where elements (nodes) are stored arbitrarily in memory rather than contiguously. Each node stores a data value and a next pointer to the subsequent node.',
        'We examine a 3-node list: Node(10) -> Node(20) -> Node(30) -> null. Head pointer references Node(10).',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '20', next: 2 },
            { val: '30', next: null },
          ],
          highlighted: [0],
          pointers: [{ nodeIdx: 0, label: 'head' }],
        },
      },
      insightValues: [
        { label: 'List Length', value: '3 nodes' },
        { label: 'Head Value', value: '10' },
        { label: 'Memory Allocation', value: 'Non-contiguous heap' },
      ],
    },
    {
      id: 'll-traverse-start',
      title: 'Sequential Traversal: Search for 30',
      tag: 'VISIT',
      body: [
        'We search for value 30. Because linked lists lack index-based address arithmetic, we cannot jump to node 2 directly.',
        'Initialize curr = head (Node 10). Inspect value: 10 != 30. We must follow the next pointer.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '20', next: 2 },
            { val: '30', next: null },
          ],
          highlighted: [0],
          pointers: [
            { nodeIdx: 0, label: 'head' },
            { nodeIdx: 0, label: 'curr (10)' },
          ],
        },
      },
      insightValues: [
        { label: 'Current Node', value: '10' },
        { label: 'Target', value: '30' },
        { label: 'Match?', value: '10 != 30 (false)' },
      ],
    },
    {
      id: 'll-traverse-step2',
      title: 'Dereference Pointer: curr = curr.next',
      tag: 'MOVE',
      body: [
        'Advance pointer: curr = curr.next. curr now references Node(20).',
        'Inspect value: 20 != 30. We follow the next pointer again.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '20', next: 2 },
            { val: '30', next: null },
          ],
          highlighted: [1],
          pointers: [
            { nodeIdx: 0, label: 'head' },
            { nodeIdx: 1, label: 'curr (20)' },
          ],
        },
      },
      insightValues: [
        { label: 'Current Node', value: '20' },
        { label: 'Pointers Traversed', value: '1 hop' },
        { label: 'Match?', value: '20 != 30 (false)' },
      ],
    },
    {
      id: 'll-traverse-found',
      title: 'Target Matched: Node(30) Found',
      tag: 'FOUND',
      body: [
        'Advance curr = curr.next to Node(30). Inspect value: 30 == 30!',
        'Search completes in O(n) time after traversing 3 nodes. In the worst case, searching a linked list requires inspecting all n nodes.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '20', next: 2 },
            { val: '30', next: null },
          ],
          highlighted: [2],
          pointers: [
            { nodeIdx: 0, label: 'head' },
            { nodeIdx: 2, label: 'curr (30)' },
          ],
        },
      },
      insightValues: [
        { label: 'Target Value', value: '30' },
        { label: 'Hops Required', value: '2 dereferences' },
        { label: 'Search Result', value: 'Found at Node 30', highlight: true },
      ],
    },
    {
      id: 'll-prepend-alloc',
      title: 'Prepend: Allocate New Node(5)',
      tag: 'SETUP',
      body: [
        'We now insert a new value 5 at the front of the list. In an array, prepending requires shifting all existing items rightward in O(n) time.',
        'In a linked list, we allocate newNode = Node(5) with next = null.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '5', next: null },
            { val: '10', next: 2 },
            { val: '20', next: 3 },
            { val: '30', next: null },
          ],
          highlighted: [0],
          pointers: [
            { nodeIdx: 0, label: 'newNode (5)' },
            { nodeIdx: 1, label: 'old head (10)' },
          ],
        },
      },
      insightValues: [
        { label: 'New Node', value: '5' },
        { label: 'Next Pointer', value: 'null (unlinked)' },
      ],
    },
    {
      id: 'll-prepend-link',
      title: 'Link New Node to Head: newNode.next = head',
      tag: 'SWAP',
      body: [
        'Set newNode.next = head. Node(5) now points directly to Node(10).',
        'Crucially, we must link newNode to the existing head before moving the head pointer; otherwise, the rest of the list becomes unreachable.',
      ],
      pseudoLines: [10],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '5', next: 1 },
            { val: '10', next: 2 },
            { val: '20', next: 3 },
            { val: '30', next: null },
          ],
          highlighted: [0, 1],
          pointers: [
            { nodeIdx: 0, label: 'newNode' },
            { nodeIdx: 1, label: 'head' },
          ],
        },
      },
      insightValues: [
        { label: 'newNode.next', value: 'Node(10)', highlight: true },
        { label: 'Link State', value: 'Connected' },
      ],
    },
    {
      id: 'll-prepend-head',
      title: 'Update Head: head = newNode',
      tag: 'MOVE',
      body: [
        'Update head = newNode. The list is now 5 -> 10 -> 20 -> 30 -> null.',
        'Prepending required zero element shifts, completing in strictly O(1) constant time.',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '5', next: 1 },
            { val: '10', next: 2 },
            { val: '20', next: 3 },
            { val: '30', next: null },
          ],
          highlighted: [0],
          pointers: [{ nodeIdx: 0, label: 'new head (5)' }],
        },
      },
      insightValues: [
        { label: 'New Head', value: 'Node(5)', highlight: true },
        { label: 'New Length', value: '4 nodes' },
        { label: 'Operation Time', value: 'O(1) constant' },
      ],
    },
    {
      id: 'll-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'Linked lists excel at dynamic O(1) insertions and deletions at known positions, but pay an O(n) penalty for random lookups and search.',
        'Common Pitfall: Updating head before setting newNode.next, permanently severing access to all following nodes and causing a critical memory leak.',
      ],
      pseudoLines: [1, 2, 9, 10, 11],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '5', next: 1 },
            { val: '10', next: 2 },
            { val: '20', next: 3 },
            { val: '30', next: null },
          ],
          highlighted: [0, 1, 2, 3],
        },
      },
      insightValues: [
        { label: 'Prepend Time', value: 'O(1) constant', highlight: true },
        { label: 'Search Time', value: 'O(n) linear' },
        { label: 'Memory Overhead', value: '1 pointer per node' },
      ],
    },
  ],
};

// ── 2. DOUBLY LINKED LIST ───────────────────────────────────────────────────
const doublyLinkedList: LessonDef = {
  id: 'doubly-linked-list',
  chapterId: 3,
  lessonIdx: 2,
  totalInChapter: 6,
  title: 'Doubly Linked List',
  insightLabel: 'Bidirectional Pointers',
  pseudocode: [
    'class Node:',
    '    val, prev = null, next = null',
    '',
    '// O(1) Deletion given target node reference:',
    'function deleteNode(target):',
    '    prevNode = target.prev',
    '    nextNode = target.next',
    '    if prevNode != null: prevNode.next = nextNode',
    '    if nextNode != null: nextNode.prev = prevNode',
    '    target.prev = null; target.next = null',
  ],
  steps: [
    {
      id: 'dll-setup',
      title: 'Goal & Sample Input: Bidirectional Links',
      tag: 'SETUP',
      body: [
        'A Doubly Linked List (DLL) equips every node with both next and prev pointers. This enables bidirectional traversal and O(1) node deletion given a direct pointer to the target node.',
        'We examine 10 <-> 20 <-> 30 and will delete target Node(20).',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '20', next: 2 },
            { val: '30', next: null },
          ],
          isDoubly: true,
          highlighted: [1],
          pointers: [
            { nodeIdx: 0, label: 'head' },
            { nodeIdx: 1, label: 'target (20)' },
            { nodeIdx: 2, label: 'tail' },
          ],
        },
      },
      insightValues: [
        { label: 'List Type', value: 'Doubly Linked' },
        { label: 'Target to Delete', value: 'Node(20)' },
        { label: 'Pointers per Node', value: '2 (prev, next)' },
      ],
    },
    {
      id: 'dll-inspect-neighbors',
      title: 'Inspect Target Neighbors in O(1)',
      tag: 'VISIT',
      body: [
        'In a singly linked list, deleting Node(20) requires an O(n) scan to find its predecessor. In a DLL, target.prev gives Node(10) instantly.',
        'We identify prevNode = target.prev (10) and nextNode = target.next (30).',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '20', next: 2 },
            { val: '30', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 1, 2],
          pointers: [
            { nodeIdx: 0, label: 'prevNode (10)' },
            { nodeIdx: 1, label: 'target (20)' },
            { nodeIdx: 2, label: 'nextNode (30)' },
          ],
        },
      },
      insightValues: [
        { label: 'prevNode', value: 'Node(10)' },
        { label: 'nextNode', value: 'Node(30)' },
        { label: 'Lookup Time', value: 'O(1) direct', highlight: true },
      ],
    },
    {
      id: 'dll-link-forward',
      title: 'Bypass Forward: prevNode.next = nextNode',
      tag: 'MOVE',
      body: [
        'Set prevNode.next = nextNode. Node(10)\'s next pointer now points directly to Node(30), bypassing Node(20).',
        'Forward traversal will now cleanly skip over Node(20).',
      ],
      pseudoLines: [7],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 2 },
            { val: '20', next: 2 },
            { val: '30', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 2],
          pointers: [
            { nodeIdx: 0, label: 'prevNode' },
            { nodeIdx: 2, label: 'nextNode' },
          ],
        },
      },
      insightValues: [
        { label: 'prevNode.next', value: 'Node(30)', highlight: true },
        { label: 'Forward Bypass', value: 'Complete' },
      ],
    },
    {
      id: 'dll-link-backward',
      title: 'Bypass Backward: nextNode.prev = prevNode',
      tag: 'MOVE',
      body: [
        'Set nextNode.prev = prevNode. Node(30)\'s prev pointer now points directly to Node(10).',
        'Backward traversal from the tail will now cleanly skip over Node(20) as well.',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 2 },
            { val: '20', next: null },
            { val: '30', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 2],
          pointers: [
            { nodeIdx: 0, label: 'Node 10' },
            { nodeIdx: 2, label: 'Node 30' },
          ],
        },
      },
      insightValues: [
        { label: 'nextNode.prev', value: 'Node(10)', highlight: true },
        { label: 'Backward Bypass', value: 'Complete' },
      ],
    },
    {
      id: 'dll-isolate-target',
      title: 'Sever Target Links: target.prev & next = null',
      tag: 'SWAP',
      body: [
        'Clear target.prev = null and target.next = null to prevent memory leaks and dangling pointers.',
        'Node(20) is now completely isolated from the list and reclaimed by memory management.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '30', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 1],
          pointers: [
            { nodeIdx: 0, label: 'head (10)' },
            { nodeIdx: 1, label: 'tail (30)' },
          ],
        },
      },
      insightValues: [
        { label: 'Isolated Node', value: 'Node(20)' },
        { label: 'Remaining Nodes', value: '2' },
      ],
    },
    {
      id: 'dll-verify-chain',
      title: 'Verify Bidirectional Continuity',
      tag: 'VISIT',
      body: [
        'Forward scan: head (10) -> next (30) -> next (null).',
        'Backward scan: tail (30) -> prev (10) -> prev (null). Both directions are fully intact and consistent.',
      ],
      pseudoLines: [7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '30', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 1],
          pointers: [{ nodeIdx: 0, label: '10 <-> 30' }],
        },
      },
      insightValues: [
        { label: 'Forward Integrity', value: 'Valid' },
        { label: 'Backward Integrity', value: 'Valid', highlight: true },
      ],
    },
    {
      id: 'dll-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Doubly linked lists achieve true O(1) node deletion and bidirectional navigation at the expense of an extra pointer per node (8 bytes on 64-bit systems).',
        'Common Pitfall: NullPointerExceptions when deleting head or tail nodes. Always check if target.prev != null and target.next != null before dereferencing, or use dummy sentinel head/tail nodes.',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '10', next: 1 },
            { val: '30', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Deletion Time', value: 'O(1) given node pointer', highlight: true },
        { label: 'Space Complexity', value: 'O(1) auxiliary' },
        { label: 'Sentinel Pattern', value: 'Eliminates null checks' },
      ],
    },
  ],
};

// ── 3. FAST & SLOW POINTERS ─────────────────────────────────────────────────
const fastSlowPointers: LessonDef = {
  id: 'fast-slow-pointers',
  chapterId: 3,
  lessonIdx: 3,
  totalInChapter: 6,
  title: 'Fast & Slow Pointers',
  insightLabel: 'Cycle Detection Metrics',
  pseudocode: [
    'function hasCycle(head):',
    '    if head == null or head.next == null: return false',
    '    slow = head',
    '    fast = head',
    '    while fast != null and fast.next != null:',
    '        slow = slow.next          // 1 step',
    '        fast = fast.next.next     // 2 steps',
    '        if slow == fast:          // cycle detected!',
    '            return true',
    '    return false',
  ],
  steps: [
    {
      id: 'fsp-setup',
      title: 'Goal & Sample Input: Floyd\'s Cycle Detection',
      tag: 'SETUP',
      body: [
        'Determine if a linked list contains a cycle without storing visited nodes in a hash set (which would cost O(n) space).',
        'We run Floyd\'s Tortoise and Hare algorithm on a 4-node list with a loop: 1 -> 2 -> 3 -> 4 -> 2. Both slow and fast pointers begin at head (Node 1).',
      ],
      pseudoLines: [1, 2, 3, 4],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 1 }, // cycle back to node 1 (val 2)
          ],
          highlighted: [0],
          pointers: [
            { nodeIdx: 0, label: 'slow & fast (1)' },
          ],
        },
      },
      insightValues: [
        { label: 'Cycle Target', value: 'Node 4 -> Node 2' },
        { label: 'slow speed', value: '1 step / iter' },
        { label: 'fast speed', value: '2 steps / iter' },
      ],
    },
    {
      id: 'fsp-step1',
      title: 'Iteration 1: slow -> 2, fast -> 3',
      tag: 'MOVE',
      body: [
        'Advance slow by 1 step: slow moves from Node 1 to Node 2.',
        'Advance fast by 2 steps: fast moves 1 -> 2 -> 3, landing on Node 3.',
        'Compare pointers: slow (2) != fast (3). No collision yet.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 1 },
          ],
          highlighted: [1, 2],
          pointers: [
            { nodeIdx: 1, label: 'slow (2)' },
            { nodeIdx: 2, label: 'fast (3)' },
          ],
        },
      },
      insightValues: [
        { label: 'slow Node', value: '2' },
        { label: 'fast Node', value: '3' },
        { label: 'Collision?', value: 'false (2 != 3)' },
      ],
    },
    {
      id: 'fsp-step2',
      title: 'Iteration 2: slow -> 3, fast loops to 2',
      tag: 'MOVE',
      body: [
        'Advance slow by 1 step: slow moves from Node 2 to Node 3.',
        'Advance fast by 2 steps: fast moves from Node 3 -> Node 4 -> Node 2 (following the cycle back to 2).',
        'Compare pointers: slow (3) != fast (2). Fast has lapped into the loop behind slow.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 1 },
          ],
          highlighted: [1, 2],
          pointers: [
            { nodeIdx: 2, label: 'slow (3)' },
            { nodeIdx: 1, label: 'fast (2)' },
          ],
        },
      },
      insightValues: [
        { label: 'slow Node', value: '3' },
        { label: 'fast Node', value: '2 (cycled)' },
        { label: 'Gap in Cycle', value: '1 node remaining', highlight: true },
      ],
    },
    {
      id: 'fsp-step3',
      title: 'Iteration 3: fast Catches slow at Node 4',
      tag: 'MOVE',
      body: [
        'Advance slow by 1 step: slow moves from Node 3 to Node 4.',
        'Advance fast by 2 steps: fast moves from Node 2 -> Node 3 -> Node 4.',
        'Compare pointers: slow == fast at Node 4!',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 1 },
          ],
          highlighted: [3],
          pointers: [
            { nodeIdx: 3, label: 'slow == fast (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'slow Node', value: '4' },
        { label: 'fast Node', value: '4' },
        { label: 'Meeting Point', value: 'Node 4', highlight: true },
      ],
    },
    {
      id: 'fsp-collision',
      title: 'Collision Confirmed: slow == fast',
      tag: 'FOUND',
      body: [
        'The condition slow == fast evaluates true. Fast has caught slow within the cycle.',
        'In any closed loop of length C, fast gains 1 step on slow per iteration, guaranteeing a collision within C steps.',
      ],
      pseudoLines: [8, 9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 1 },
          ],
          highlighted: [1, 2, 3],
          pointers: [
            { nodeIdx: 3, label: 'CYCLE DETECTED' },
          ],
        },
      },
      insightValues: [
        { label: 'Cycle Status', value: 'Detected', highlight: true },
        { label: 'Return Value', value: 'true' },
        { label: 'Loop Length C', value: '3 nodes (2-3-4)' },
      ],
    },
    {
      id: 'fsp-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'Floyd\'s algorithm detects cycles in O(n) time with strictly O(1) auxiliary space, avoiding the O(n) memory overhead of a visited hash set.',
        'Common Pitfall: Forgetting to check both fast != null and fast.next != null before advancing fast.next.next, causing a fatal NullPointerException in acyclic lists.',
      ],
      pseudoLines: [5, 8, 9, 10],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 1 },
          ],
          highlighted: [1, 2, 3],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n) linear' },
        { label: 'Space Complexity', value: 'O(1) optimal', highlight: true },
        { label: 'Null Guard', value: 'fast && fast.next' },
      ],
    },
  ],
};

// ── 4. REVERSE A LINKED LIST ────────────────────────────────────────────────
const reverseLinkedList: LessonDef = {
  id: 'reverse-linked-list',
  chapterId: 3,
  lessonIdx: 4,
  totalInChapter: 6,
  title: 'Reverse a Linked List',
  insightLabel: 'Pointer Reversal States',
  pseudocode: [
    'function reverseList(head):',
    '    prev = null',
    '    curr = head',
    '    while curr != null:',
    '        nextTemp = curr.next // cache next node',
    '        curr.next = prev     // reverse pointer',
    '        prev = curr          // advance prev',
    '        curr = nextTemp      // advance curr',
    '    return prev              // new head',
  ],
  steps: [
    {
      id: 'rev-setup',
      title: 'Goal & Sample Input: In-Place Reversal',
      tag: 'SETUP',
      body: [
        'Reverse a singly linked list in-place so that arrows point backwards, making the former tail the new head.',
        'We reverse 1 -> 2 -> 3 -> 4 -> null. We maintain three pointers: prev = null, curr = head (1), and nextTemp.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: null },
          ],
          highlighted: [0],
          pointers: [
            { nodeIdx: 0, label: 'curr (1)' },
          ],
        },
      },
      insightValues: [
        { label: 'Original Head', value: 'Node 1' },
        { label: 'prev', value: 'null' },
        { label: 'curr', value: 'Node 1' },
      ],
    },
    {
      id: 'rev-step1',
      title: 'Step 1: Reverse Node 1 to null',
      tag: 'MOVE',
      body: [
        'Cache nextTemp = curr.next (Node 2).',
        'Reverse link: curr.next = prev (null). Node 1 now points to null.',
        'Advance: prev = Node 1, curr = Node 2.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: null },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: null },
          ],
          highlighted: [0, 1],
          pointers: [
            { nodeIdx: 0, label: 'prev (1)' },
            { nodeIdx: 1, label: 'curr (2)' },
          ],
        },
      },
      insightValues: [
        { label: 'Reversed Chain', value: '1 -> null' },
        { label: 'prev', value: 'Node 1' },
        { label: 'curr', value: 'Node 2' },
      ],
    },
    {
      id: 'rev-step2',
      title: 'Step 2: Reverse Node 2 -> 1',
      tag: 'MOVE',
      body: [
        'Cache nextTemp = curr.next (Node 3).',
        'Reverse link: curr.next = prev (Node 1). Node 2 now points back to Node 1.',
        'Advance: prev = Node 2, curr = Node 3.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '2', next: 1 },
            { val: '1', next: null },
            { val: '3', next: 3 },
            { val: '4', next: null },
          ],
          highlighted: [0, 2],
          pointers: [
            { nodeIdx: 0, label: 'prev (2)' },
            { nodeIdx: 2, label: 'curr (3)' },
          ],
        },
      },
      insightValues: [
        { label: 'Reversed Chain', value: '2 -> 1 -> null' },
        { label: 'prev', value: 'Node 2' },
        { label: 'curr', value: 'Node 3' },
      ],
    },
    {
      id: 'rev-step3',
      title: 'Step 3: Reverse Node 3 -> 2',
      tag: 'MOVE',
      body: [
        'Cache nextTemp = curr.next (Node 4).',
        'Reverse link: curr.next = prev (Node 2). Node 3 now points back to Node 2.',
        'Advance: prev = Node 3, curr = Node 4.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '3', next: 1 },
            { val: '2', next: 2 },
            { val: '1', next: null },
            { val: '4', next: null },
          ],
          highlighted: [0, 3],
          pointers: [
            { nodeIdx: 0, label: 'prev (3)' },
            { nodeIdx: 3, label: 'curr (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Reversed Chain', value: '3 -> 2 -> 1 -> null' },
        { label: 'prev', value: 'Node 3' },
        { label: 'curr', value: 'Node 4' },
      ],
    },
    {
      id: 'rev-step4',
      title: 'Step 4: Reverse Node 4 -> 3',
      tag: 'MOVE',
      body: [
        'Cache nextTemp = curr.next (null).',
        'Reverse link: curr.next = prev (Node 3). Node 4 now points back to Node 3.',
        'Advance: prev = Node 4, curr = null. The loop terminates.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '4', next: 1 },
            { val: '3', next: 2 },
            { val: '2', next: 3 },
            { val: '1', next: null },
          ],
          highlighted: [0],
          pointers: [
            { nodeIdx: 0, label: 'prev (new head = 4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Reversed Chain', value: '4 -> 3 -> 2 -> 1 -> null' },
        { label: 'curr', value: 'null (Terminated)' },
        { label: 'prev', value: 'Node 4', highlight: true },
      ],
    },
    {
      id: 'rev-return',
      title: 'Return prev as New Head',
      tag: 'FOUND',
      body: [
        'Return prev (Node 4). The reversed linked list is 4 -> 3 -> 2 -> 1 -> null.',
        'All arrows have been reversed in place without creating any new node objects.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '4', next: 1 },
            { val: '3', next: 2 },
            { val: '2', next: 3 },
            { val: '1', next: null },
          ],
          highlighted: [0, 1, 2, 3],
          pointers: [{ nodeIdx: 0, label: 'head = 4' }],
        },
      },
      insightValues: [
        { label: 'New Head', value: 'Node 4', highlight: true },
        { label: 'Swaps Made', value: '4 pointer reversals' },
      ],
    },
    {
      id: 'rev-done',
      title: 'Result & Asymptotic Complexities',
      tag: 'DONE',
      body: [
        'Iterative linked list reversal runs in O(n) time and strictly O(1) auxiliary space.',
        'Common Pitfall: Overwriting curr.next before storing it in nextTemp. This severs the link to remaining nodes, losing the rest of the list forever.',
      ],
      pseudoLines: [1, 4, 5, 6, 9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '4', next: 1 },
            { val: '3', next: 2 },
            { val: '2', next: 3 },
            { val: '1', next: null },
          ],
          highlighted: [0, 1, 2, 3],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n) single pass' },
        { label: 'Space Complexity', value: 'O(1) in-place', highlight: true },
        { label: 'Memory Allocation', value: '0 bytes extra' },
      ],
    },
  ],
};

// ── 5. MERGE LINKED LISTS ───────────────────────────────────────────────────
const mergeLinkedLists: LessonDef = {
  id: 'merge-linked-lists',
  chapterId: 3,
  lessonIdx: 5,
  totalInChapter: 6,
  title: 'Merge Linked Lists',
  insightLabel: 'Merge Pointer Splice',
  pseudocode: [
    'function mergeTwoLists(l1, l2):',
    '    dummy = new Node(0)',
    '    tail = dummy',
    '    while l1 != null and l2 != null:',
    '        if l1.val <= l2.val:',
    '            tail.next = l1; l1 = l1.next',
    '        else:',
    '            tail.next = l2; l2 = l2.next',
    '        tail = tail.next',
    '    tail.next = (l1 != null) ? l1 : l2',
    '    return dummy.next',
  ],
  steps: [
    {
      id: 'mll-setup',
      title: 'Goal & Sample Input: Merge Two Sorted Lists',
      tag: 'SETUP',
      body: [
        'Merge two sorted singly linked lists into a single sorted list by splicing existing nodes together without creating copies.',
        'We merge L1: 1 -> 3 -> 5 and L2: 2 -> 4. We initialize a dummy sentinel node and tail = dummy.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'D', next: null },
            { val: '1', next: 2 },
            { val: '3', next: 3 },
            { val: '5', next: null },
          ],
          highlighted: [0, 1],
          pointers: [
            { nodeIdx: 0, label: 'tail (dummy)' },
            { nodeIdx: 1, label: 'L1 (1)' },
          ],
        },
      },
      insightValues: [
        { label: 'L1 Head', value: '1' },
        { label: 'L2 Head', value: '2' },
        { label: 'Sentinel', value: 'dummy Node' },
      ],
    },
    {
      id: 'mll-cmp1',
      title: 'Compare L1(1) and L2(2): 1 <= 2',
      tag: 'COMPARE',
      body: [
        'Compare l1.val (1) and l2.val (2). Since 1 <= 2, splice L1: tail.next = l1.',
        'Advance l1 to Node(3) and advance tail to Node(1).',
      ],
      pseudoLines: [4, 5, 6, 9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: null },
            { val: '3', next: 2 },
            { val: '5', next: null },
            { val: '2', next: 4 },
            { val: '4', next: null },
          ],
          highlighted: [0],
          pointers: [
            { nodeIdx: 0, label: 'tail (1)' },
            { nodeIdx: 1, label: 'L1 (3)' },
            { nodeIdx: 3, label: 'L2 (2)' },
          ],
        },
      },
      insightValues: [
        { label: 'Selected Node', value: '1 (from L1)' },
        { label: 'Merged Chain', value: '1' },
      ],
    },
    {
      id: 'mll-cmp2',
      title: 'Compare L1(3) and L2(2): 2 < 3',
      tag: 'COMPARE',
      body: [
        'Compare l1.val (3) and l2.val (2). Since 2 < 3, splice L2: tail.next = l2.',
        'Advance l2 to Node(4) and advance tail to Node(2). Merged: 1 -> 2.',
      ],
      pseudoLines: [4, 7, 8, 9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: null },
            { val: '3', next: 3 },
            { val: '5', next: null },
            { val: '4', next: null },
          ],
          highlighted: [0, 1],
          pointers: [
            { nodeIdx: 1, label: 'tail (2)' },
            { nodeIdx: 2, label: 'L1 (3)' },
            { nodeIdx: 4, label: 'L2 (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Selected Node', value: '2 (from L2)' },
        { label: 'Merged Chain', value: '1 -> 2' },
      ],
    },
    {
      id: 'mll-cmp3',
      title: 'Compare L1(3) and L2(4): 3 <= 4',
      tag: 'COMPARE',
      body: [
        'Compare l1.val (3) and l2.val (4). Since 3 <= 4, splice L1: tail.next = l1.',
        'Advance l1 to Node(5) and advance tail to Node(3). Merged: 1 -> 2 -> 3.',
      ],
      pseudoLines: [4, 5, 6, 9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: null },
            { val: '5', next: null },
            { val: '4', next: null },
          ],
          highlighted: [2],
          pointers: [
            { nodeIdx: 2, label: 'tail (3)' },
            { nodeIdx: 3, label: 'L1 (5)' },
            { nodeIdx: 4, label: 'L2 (4)' },
          ],
        },
      },
      insightValues: [
        { label: 'Selected Node', value: '3 (from L1)' },
        { label: 'Merged Chain', value: '1 -> 2 -> 3' },
      ],
    },
    {
      id: 'mll-cmp4',
      title: 'Compare L1(5) and L2(4): 4 < 5',
      tag: 'COMPARE',
      body: [
        'Compare l1.val (5) and l2.val (4). Since 4 < 5, splice L2: tail.next = l2.',
        'Advance l2 to null and advance tail to Node(4). Merged: 1 -> 2 -> 3 -> 4.',
      ],
      pseudoLines: [4, 7, 8, 9],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: null },
            { val: '5', next: null },
          ],
          highlighted: [3],
          pointers: [
            { nodeIdx: 3, label: 'tail (4)' },
            { nodeIdx: 4, label: 'L1 (5)' },
          ],
        },
      },
      insightValues: [
        { label: 'Selected Node', value: '4 (from L2)' },
        { label: 'L2 Exhausted', value: 'l2 == null' },
        { label: 'Merged Chain', value: '1 -> 2 -> 3 -> 4' },
      ],
    },
    {
      id: 'mll-attach-rem',
      title: 'Attach Remaining List L1: tail.next = l1',
      tag: 'MOVE',
      body: [
        'L2 is now null. We break from the while loop and attach the remaining non-null list in a single pointer assignment: tail.next = l1 (Node 5).',
        'No further element comparisons are required.',
      ],
      pseudoLines: [10],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 4 },
            { val: '5', next: null },
          ],
          highlighted: [4],
          pointers: [
            { nodeIdx: 4, label: 'attached 5' },
          ],
        },
      },
      insightValues: [
        { label: 'Attached', value: 'Node(5) from L1', highlight: true },
        { label: 'Full Chain', value: '1 -> 2 -> 3 -> 4 -> 5' },
      ],
    },
    {
      id: 'mll-return',
      title: 'Return dummy.next as Head',
      tag: 'FOUND',
      body: [
        'Return dummy.next, which points directly to Node(1).',
        'The dummy head neatly eliminated special-case logic for initializing the head of the merged list.',
      ],
      pseudoLines: [11],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 4 },
            { val: '5', next: null },
          ],
          highlighted: [0, 1, 2, 3, 4],
          pointers: [{ nodeIdx: 0, label: 'head (1)' }],
        },
      },
      insightValues: [
        { label: 'Result Head', value: 'Node 1', highlight: true },
        { label: 'Merged Nodes', value: '5 nodes' },
      ],
    },
    {
      id: 'mll-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'Merging two sorted lists runs in O(n + m) time and O(1) space, since existing pointers are spliced without allocating new nodes.',
        'Common Pitfall: Forgetting to attach the non-null remainder after the while loop, which drops all remaining elements of the longer list.',
      ],
      pseudoLines: [4, 5, 8, 10, 11],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: '1', next: 1 },
            { val: '2', next: 2 },
            { val: '3', next: 3 },
            { val: '4', next: 4 },
            { val: '5', next: null },
          ],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n + m)' },
        { label: 'Space Complexity', value: 'O(1) in-place', highlight: true },
        { label: 'Sentinel Pattern', value: 'dummy head' },
      ],
    },
  ],
};

// ── 6. LRU CACHE ────────────────────────────────────────────────────────────
const lruCache: LessonDef = {
  id: 'lru-cache',
  chapterId: 3,
  lessonIdx: 6,
  totalInChapter: 6,
  title: 'LRU Cache',
  insightLabel: 'Cache State & Evictions',
  pseudocode: [
    'class LRUCache:',
    '    map = new HashMap()     // key -> Node',
    '    head, tail = new Nodes() // dummy DLL bounds',
    '',
    '    get(key):',
    '        if key not in map: return -1',
    '        node = map.get(key)',
    '        moveToHead(node)     // mark MRU',
    '        return node.val',
    '',
    '    put(key, val):',
    '        if key in map: remove(map[key])',
    '        else if map.size == capacity:',
    '            evictLRU()       // remove tail.prev',
    '        insertAtHead(new Node(key, val))',
  ],
  steps: [
    {
      id: 'lru-setup',
      title: 'Goal & Architecture: O(1) Get and Put',
      tag: 'SETUP',
      body: [
        'An LRU (Least Recently Used) cache discards the least recently accessed items first when capacity is exceeded.',
        'To achieve O(1) get and O(1) put, we pair a Hash Map (for O(1) key-to-node lookup) with a Doubly Linked List (for O(1) node detachment and insertion at the MRU head).',
        'We set capacity = 2 and start with an empty cache bounded by dummy head and tail.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 1],
          pointers: [
            { nodeIdx: 0, label: 'dummy head (MRU)' },
            { nodeIdx: 1, label: 'dummy tail (LRU)' },
          ],
        },
      },
      insightValues: [
        { label: 'Capacity', value: '2' },
        { label: 'Size', value: '0' },
        { label: 'MRU Position', value: 'Right after HEAD' },
        { label: 'LRU Position', value: 'Right before TAIL' },
      ],
    },
    {
      id: 'lru-put-1',
      title: 'put(1, A): Insert at Head (MRU)',
      tag: 'PUSH',
      body: [
        'Call put(1, A). Node(1:A) is inserted immediately after dummy HEAD.',
        'The hash map records key 1 -> Node(1:A). Current size = 1, capacity = 2.',
      ],
      pseudoLines: [11, 14],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: '1:A', next: 2 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [1],
          pointers: [
            { nodeIdx: 1, label: 'MRU (1:A)' },
          ],
        },
      },
      insightValues: [
        { label: 'Cached Keys', value: '[1]' },
        { label: 'Size / Cap', value: '1 / 2' },
        { label: 'Most Recent', value: '1:A' },
      ],
    },
    {
      id: 'lru-put-2',
      title: 'put(2, B): Insert at Head (MRU)',
      tag: 'PUSH',
      body: [
        'Call put(2, B). Node(2:B) is inserted at MRU right after HEAD.',
        'Order is now: HEAD <-> 2:B <-> 1:A <-> TAIL. Cache is now full (size = 2).',
      ],
      pseudoLines: [11, 14],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: '2:B', next: 2 },
            { val: '1:A', next: 3 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [1],
          pointers: [
            { nodeIdx: 1, label: 'MRU (2:B)' },
            { nodeIdx: 2, label: 'LRU (1:A)' },
          ],
        },
      },
      insightValues: [
        { label: 'Cached Keys', value: '[2, 1]' },
        { label: 'Size / Cap', value: '2 / 2 (Full)', highlight: true },
        { label: 'LRU Candidate', value: '1:A (near TAIL)' },
      ],
    },
    {
      id: 'lru-get-1',
      title: 'get(1): O(1) Lookup & Refresh MRU',
      tag: 'VISIT',
      body: [
        'Call get(1). The hash map locates Node(1:A) in O(1) time without list traversal.',
        'Because key 1 was accessed, it is no longer the least recently used! It must be moved to the MRU position.',
      ],
      pseudoLines: [5, 6, 7, 8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: '2:B', next: 2 },
            { val: '1:A', next: 3 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [2],
          pointers: [
            { nodeIdx: 2, label: 'accessed (1:A)' },
          ],
        },
      },
      insightValues: [
        { label: 'get(1) Result', value: '\'A\' (O(1))' },
        { label: 'Action', value: 'Move 1:A to MRU' },
      ],
    },
    {
      id: 'lru-move-mru',
      title: 'Promote 1:A to MRU Head',
      tag: 'MOVE',
      body: [
        'Detach Node(1:A) from before TAIL in O(1) and reinsert right after HEAD.',
        'Order becomes: HEAD <-> 1:A <-> 2:B <-> TAIL. Now Node(2:B) has become the LRU node!',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: '1:A', next: 2 },
            { val: '2:B', next: 3 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [1],
          pointers: [
            { nodeIdx: 1, label: 'new MRU (1:A)' },
            { nodeIdx: 2, label: 'new LRU (2:B)' },
          ],
        },
      },
      insightValues: [
        { label: 'MRU', value: '1:A' },
        { label: 'LRU', value: '2:B (Next to be evicted)', highlight: true },
      ],
    },
    {
      id: 'lru-put-3-evict',
      title: 'put(3, C): Cache Full -> Evict LRU (2:B)',
      tag: 'POP',
      body: [
        'Call put(3, C). The cache is full (size 2 == capacity 2).',
        'We evict the least recently used node right before TAIL: Node(2:B). Remove key 2 from hash map and delete Node(2:B) from the DLL.',
      ],
      pseudoLines: [12, 13],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: '1:A', next: 2 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [1],
          pointers: [
            { nodeIdx: 1, label: '2:B evicted' },
          ],
        },
      },
      insightValues: [
        { label: 'Evicted Key', value: '2 (was LRU)', highlight: true },
        { label: 'Size', value: '1 slot freed' },
      ],
    },
    {
      id: 'lru-put-3-insert',
      title: 'Insert 3:C at MRU Head',
      tag: 'PUSH',
      body: [
        'Insert new Node(3:C) right after HEAD and store key 3 in hash map.',
        'Final cache state: HEAD <-> 3:C <-> 1:A <-> TAIL. Size = 2.',
      ],
      pseudoLines: [14],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: '3:C', next: 2 },
            { val: '1:A', next: 3 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [1],
          pointers: [
            { nodeIdx: 1, label: 'MRU (3:C)' },
            { nodeIdx: 2, label: 'LRU (1:A)' },
          ],
        },
      },
      insightValues: [
        { label: 'Cached Keys', value: '[3, 1]' },
        { label: 'Size / Cap', value: '2 / 2' },
        { label: 'MRU', value: '3:C' },
        { label: 'LRU', value: '1:A' },
      ],
    },
    {
      id: 'lru-done',
      title: 'Result & Complexity Analysis',
      tag: 'DONE',
      body: [
        'By combining a Hash Map with a Doubly Linked List, both get() and put() execute in strictly O(1) time with O(capacity) space.',
        'Common Pitfall: Forgetting to remove the evicted key from the hash map when removing the node from the linked list, causing memory leaks and phantom key lookups.',
      ],
      pseudoLines: [5, 6, 8, 12, 13, 14],
      diagramState: {
        type: 'linkedlist',
        data: {
          nodes: [
            { val: 'HEAD', next: 1 },
            { val: '3:C', next: 2 },
            { val: '1:A', next: 3 },
            { val: 'TAIL', next: null },
          ],
          isDoubly: true,
          highlighted: [0, 1, 2, 3],
        },
      },
      insightValues: [
        { label: 'get(key) Time', value: 'O(1) strictly', highlight: true },
        { label: 'put(key, val) Time', value: 'O(1) strictly', highlight: true },
        { label: 'Space Complexity', value: 'O(capacity)' },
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

writeLesson(linkedListIntro);
writeLesson(doublyLinkedList);
writeLesson(fastSlowPointers);
writeLesson(reverseLinkedList);
writeLesson(mergeLinkedLists);
writeLesson(lruCache);

console.log('Chapter 3 Linked Lists successfully generated.');
