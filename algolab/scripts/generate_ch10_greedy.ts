import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. GREEDY INTRO ──────────────────────────────────────────────────────────
const greedyIntro: LessonDef = {
  id: 'greedy-intro',
  chapterId: 10,
  lessonIdx: 1,
  totalInChapter: 3,
  title: 'Greedy Introduction',
  insightLabel: 'Greedy Choice Property',
  pseudocode: [
    'function greedyChange(coins, amount):',
    '    coins.sortDescending()',
    '    result = []',
    '    for coin in coins:',
    '        while amount >= coin:',
    '            result.push(coin)',
    '            amount -= coin',
    '    return result',
  ],
  steps: [
    {
      id: 'gi-goal',
      title: 'Goal & Sample Input: Make Change for 41¢',
      tag: 'SETUP',
      body: [
        'A greedy algorithm builds a solution piece by piece, always choosing the immediate next option that offers the highest local benefit, without ever backtracking.',
        'Consider making change for 41¢ using canonical US coin denominations: [25¢, 10¢, 5¢, 1¢]. Our goal is to minimize the total count of coins returned.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: [25, 10, 5, 1],
          highlighted: [0],
          pointers: [{ index: 0, label: 'coin' }],
        },
      },
      insightValues: [
        { label: 'Target Amount', value: '41¢' },
        { label: 'Remaining', value: '41¢' },
        { label: 'Coins Picked', value: '[]' },
      ],
    },
    {
      id: 'gi-pick-25',
      title: 'Greedy Pick 1: Quarter (25¢)',
      tag: 'COMPARE',
      body: [
        'We examine the largest coin denomination: 25¢. Since 41¢ >= 25¢, the locally optimal choice is to select a quarter.',
        'We add 25¢ to our result and deduct 25¢ from the remaining amount: 41 - 25 = 16¢.',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [25, 10, 5, 1],
          highlighted: [0],
          pointers: [{ index: 0, label: 'picked 25¢' }],
        },
      },
      insightValues: [
        { label: 'Target Amount', value: '41¢' },
        { label: 'Remaining', value: '16¢', highlight: true },
        { label: 'Coins Picked', value: '[25¢]' },
      ],
    },
    {
      id: 'gi-pick-10',
      title: 'Greedy Pick 2: Dime (10¢)',
      tag: 'COMPARE',
      body: [
        'We check 25¢ again: 16¢ < 25¢, so we advance to the next denomination: 10¢.',
        'Since 16¢ >= 10¢, we take a dime! Deduct 10¢: 16 - 10 = 6¢ remaining.',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [25, 10, 5, 1],
          highlighted: [1],
          pointers: [{ index: 1, label: 'picked 10¢' }],
        },
      },
      insightValues: [
        { label: 'Target Amount', value: '41¢' },
        { label: 'Remaining', value: '6¢', highlight: true },
        { label: 'Coins Picked', value: '[25¢, 10¢]' },
      ],
    },
    {
      id: 'gi-pick-5',
      title: 'Greedy Pick 3: Nickel (5¢)',
      tag: 'COMPARE',
      body: [
        'Checking 10¢ again: 6¢ < 10¢, so we advance to the 5¢ nickel.',
        'Since 6¢ >= 5¢, we greedily pick the 5¢ coin. Remaining amount: 6 - 5 = 1¢.',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [25, 10, 5, 1],
          highlighted: [2],
          pointers: [{ index: 2, label: 'picked 5¢' }],
        },
      },
      insightValues: [
        { label: 'Target Amount', value: '41¢' },
        { label: 'Remaining', value: '1¢', highlight: true },
        { label: 'Coins Picked', value: '[25¢, 10¢, 5¢]' },
      ],
    },
    {
      id: 'gi-pick-1',
      title: 'Greedy Pick 4: Penny (1¢)',
      tag: 'COMPARE',
      body: [
        'Checking 5¢: 1¢ < 5¢, so we advance to the 1¢ penny.',
        '1¢ >= 1¢, so we take the penny. Remaining amount: 1 - 1 = 0¢. Target is satisfied!',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: [25, 10, 5, 1],
          highlighted: [3],
          pointers: [{ index: 3, label: 'picked 1¢' }],
        },
      },
      insightValues: [
        { label: 'Target Amount', value: '41¢' },
        { label: 'Remaining', value: '0¢ (Done)', highlight: true },
        { label: 'Coins Picked', value: '[25¢, 10¢, 5¢, 1¢]' },
      ],
    },
    {
      id: 'gi-solution',
      title: 'Optimal Substructure Verified',
      tag: 'FOUND',
      body: [
        'Total coins used: 4 ([25, 10, 5, 1]). Because canonical denominations exhibit the greedy-choice property, this locally optimal choice guarantees the global optimum.',
        'Optimal substructure means the optimal solution to the original problem contains optimal solutions to its subproblems (e.g. 16¢ subproblem is solved optimally with [10, 5, 1]).',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'array',
        data: {
          values: [25, 10, 5, 1],
          highlighted: [0, 1, 2, 3],
        },
      },
      insightValues: [
        { label: 'Coin Count', value: '4 coins' },
        { label: 'Optimality', value: 'Guaranteed (Canonical)' },
      ],
    },
    {
      id: 'gi-pitfall',
      title: 'Complexity & Crucial Pitfall',
      tag: 'DONE',
      body: [
        'Time Complexity: O(n log n) if coins need sorting, or O(amount / min_coin) in the worst case with O(1) auxiliary space.',
        'CRUCIAL PITFALL: Greedy fails for non-canonical coin systems! If coins are [25¢, 20¢, 1¢] and amount is 40¢, greedy chooses 25¢ + 15×1¢ = 16 coins, whereas the true global optimum is two 20¢ coins (2 coins). Always verify matroid or matroid-like greedy choice properties before using greedy!',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'array',
        data: {
          values: [25, 20, 1],
          highlighted: [1],
          pointers: [{ index: 1, label: 'DP optimal: 20+20' }],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(1)' },
        { label: 'When to Use DP', value: 'When greedy choice fails', highlight: true },
      ],
    },
  ],
};

// ── 2. ACTIVITY SELECTION ────────────────────────────────────────────────────
const activitySelection: LessonDef = {
  id: 'activity-selection',
  chapterId: 10,
  lessonIdx: 2,
  totalInChapter: 3,
  title: 'Activity Selection',
  insightLabel: 'Earliest Finish Time Heuristic',
  pseudocode: [
    'function selectActivities(activities):',
    '    activities.sort((a, b) => a.finish - b.finish)',
    '    selected = [activities[0]]',
    '    lastFinish = activities[0].finish',
    '    for i from 1 to activities.length - 1:',
    '        if activities[i].start >= lastFinish:',
    '            selected.push(activities[i])',
    '            lastFinish = activities[i].finish',
    '    return selected',
  ],
  steps: [
    {
      id: 'as-goal',
      title: 'Goal & Sample Input: 8 Competing Activities',
      tag: 'SETUP',
      body: [
        'Given a set of activities with start and finish times, select the maximum number of mutually compatible activities that can be performed by a single person or resource.',
        'Activities sorted by finish time: [1,4], [3,5], [0,6], [5,7], [3,9], [5,9], [6,10], [8,11].',
        'Greedy strategy: always pick the activity that finishes earliest! This leaves the maximum remaining time available for subsequent activities.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,4]', '[3,5]', '[0,6]', '[5,7]', '[3,9]', '[5,9]', '[6,10]', '[8,11]'],
          highlighted: [0],
          pointers: [{ index: 0, label: 'earliest finish' }],
        },
      },
      insightValues: [
        { label: 'Total Activities', value: '8' },
        { label: 'Sorted By', value: 'Finish Time' },
        { label: 'Selected', value: '0' },
      ],
    },
    {
      id: 'as-select-1',
      title: 'Select Activity 0: [1, 4]',
      tag: 'VISIT',
      body: [
        'Activity 0 [1, 4] finishes at time 4 — earliest of all activities. We greedily select it!',
        'We set lastFinish = 4. Any subsequent activity starting before time 4 will conflict and must be rejected.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,4]', '[3,5]', '[0,6]', '[5,7]', '[3,9]', '[5,9]', '[6,10]', '[8,11]'],
          highlighted: [0],
          pointers: [{ index: 0, label: 'selected (end: 4)' }],
        },
      },
      insightValues: [
        { label: 'Last Finish Time', value: '4', highlight: true },
        { label: 'Selected', value: '1: [1,4]' },
      ],
    },
    {
      id: 'as-reject-overlaps',
      title: 'Inspect & Reject Overlapping Activities',
      tag: 'COMPARE',
      body: [
        'Inspect Activity 1 [3, 5]: start time 3 < lastFinish 4. CONFLICT! Rejected.',
        'Inspect Activity 2 [0, 6]: start time 0 < lastFinish 4. CONFLICT! Rejected.',
        'Both activities overlap with the scheduled interval [1, 4].',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,4]', '[3,5]', '[0,6]', '[5,7]', '[3,9]', '[5,9]', '[6,10]', '[8,11]'],
          highlighted: [1, 2],
          pointers: [{ index: 2, label: 'start < 4: skip' }],
        },
      },
      insightValues: [
        { label: 'Last Finish Time', value: '4' },
        { label: 'Rejected', value: '[3,5], [0,6]' },
      ],
    },
    {
      id: 'as-select-2',
      title: 'Select Activity 3: [5, 7]',
      tag: 'VISIT',
      body: [
        'Inspect Activity 3 [5, 7]: start time 5 >= lastFinish 4. Compatible! We greedily schedule Activity 3.',
        'Update lastFinish = 7. All future activities must start at or after time 7.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,4]', '[3,5]', '[0,6]', '[5,7]', '[3,9]', '[5,9]', '[6,10]', '[8,11]'],
          highlighted: [0, 3],
          pointers: [{ index: 3, label: 'selected (end: 7)' }],
        },
      },
      insightValues: [
        { label: 'Last Finish Time', value: '7', highlight: true },
        { label: 'Selected', value: '2: [1,4], [5,7]' },
      ],
    },
    {
      id: 'as-reject-middle',
      title: 'Inspect Activities 4, 5, 6',
      tag: 'COMPARE',
      body: [
        'Inspect Activity 4 [3, 9]: start 3 < 7 -> Conflict!',
        'Inspect Activity 5 [5, 9]: start 5 < 7 -> Conflict!',
        'Inspect Activity 6 [6, 10]: start 6 < 7 -> Conflict!',
        'All three overlap with [5, 7] and are skipped.',
      ],
      pseudoLines: [5, 6],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,4]', '[3,5]', '[0,6]', '[5,7]', '[3,9]', '[5,9]', '[6,10]', '[8,11]'],
          highlighted: [4, 5, 6],
          pointers: [{ index: 6, label: 'start < 7: skip' }],
        },
      },
      insightValues: [
        { label: 'Last Finish Time', value: '7' },
        { label: 'Rejected', value: '3, 4, 5, 6' },
      ],
    },
    {
      id: 'as-select-3',
      title: 'Select Activity 7: [8, 11]',
      tag: 'VISIT',
      body: [
        'Inspect Activity 7 [8, 11]: start time 8 >= lastFinish 7. Compatible!',
        'We select Activity 7 and update lastFinish = 11. We have processed all activities in the list.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,4]', '[3,5]', '[0,6]', '[5,7]', '[3,9]', '[5,9]', '[6,10]', '[8,11]'],
          highlighted: [0, 3, 7],
          pointers: [{ index: 7, label: 'selected (end: 11)' }],
        },
      },
      insightValues: [
        { label: 'Last Finish Time', value: '11' },
        { label: 'Selected Count', value: '3 activities', highlight: true },
      ],
    },
    {
      id: 'as-done',
      title: 'Result & Proof of Optimality',
      tag: 'DONE',
      body: [
        'Final Schedule: 3 compatible activities: [1, 4], [5, 7], [8, 11].',
        'Proof sketch (Exchange Argument): Suppose another schedule S* has more activities. Let its first activity finish at f*. Since our greedy activity g finishes earliest (f_g <= f*), replacing the first activity of S* with g cannot introduce conflicts with the rest of S*. By induction, greedy is optimal.',
        'Complexity: O(n log n) time to sort by finish time, followed by O(n) scan. Space is O(1) auxiliary.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,4]', '[3,5]', '[0,6]', '[5,7]', '[3,9]', '[5,9]', '[6,10]', '[8,11]'],
          highlighted: [0, 3, 7],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n log n)' },
        { label: 'Space Complexity', value: 'O(1) aux' },
        { label: 'Optimality', value: 'Proven by exchange argument', highlight: true },
      ],
    },
  ],
};

// ── 3. HUFFMAN CODING ────────────────────────────────────────────────────────
const huffmanCoding: LessonDef = {
  id: 'huffman-coding',
  chapterId: 10,
  lessonIdx: 3,
  totalInChapter: 3,
  title: 'Huffman Coding',
  insightLabel: 'Optimal Prefix Tree Construction',
  pseudocode: [
    'function buildHuffmanTree(charFrequencies):',
    '    pq = new MinPriorityQueue(key=frequency)',
    '    for char, freq in charFrequencies: pq.insert(Leaf(char, freq))',
    '    while pq.size() > 1:',
    '        left = pq.extractMin()',
    '        right = pq.extractMin()',
    '        parent = InternalNode(freq = left.freq + right.freq, left, right)',
    '        pq.insert(parent)',
    '    return pq.extractMin() // Root of optimal prefix tree',
  ],
  steps: [
    {
      id: 'hc-goal',
      title: 'Goal & Frequency Table: 6 Characters',
      tag: 'SETUP',
      body: [
        'Huffman coding is a greedy lossless data compression algorithm. It assigns variable-length binary codes to characters based on frequency: frequent characters get shorter bit strings, infrequent characters get longer ones.',
        'Initial frequency distribution (sum = 100): A: 5, B: 9, C: 12, D: 13, E: 16, F: 45.',
        'We insert all 6 characters into a min-priority queue keyed by frequency.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: ['A: 5', 'B: 9', 'C: 12', 'D: 13', 'E: 16', 'F: 45'],
          highlighted: [0, 1],
          pointers: [{ index: 0, label: 'min 1' }, { index: 1, label: 'min 2' }],
        },
      },
      insightValues: [
        { label: 'Characters', value: '6' },
        { label: 'Total Weight', value: '100' },
        { label: 'PQ Size', value: '6 nodes' },
      ],
    },
    {
      id: 'hc-merge-1',
      title: 'Merge 1: A(5) + B(9) -> N1(14)',
      tag: 'POP',
      body: [
        'Greedy step: extract the two smallest frequency nodes from the priority queue: A (weight 5) and B (weight 9).',
        'Create a new parent node N1 with frequency 5 + 9 = 14, with left child A and right child B. Push N1(14) back into the min-priority queue.',
      ],
      pseudoLines: [4, 5, 6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'N1: 14', left: 1, right: 2 },
            { val: 'A: 5', left: null, right: null },
            { val: 'B: 9', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Merged', value: 'A(5) + B(9)' },
        { label: 'New Parent', value: 'N1: 14', highlight: true },
        { label: 'PQ Size', value: '5 nodes' },
      ],
    },
    {
      id: 'hc-merge-2',
      title: 'Merge 2: C(12) + D(13) -> N2(25)',
      tag: 'POP',
      body: [
        'The priority queue now holds: C(12), D(13), N1(14), E(16), F(45).',
        'Extract the two smallest: C (12) and D (13). Create internal node N2 with frequency 12 + 13 = 25, with left child C and right child D. Insert N2(25) back into the queue.',
      ],
      pseudoLines: [4, 5, 6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'N2: 25', left: 1, right: 2 },
            { val: 'C: 12', left: null, right: null },
            { val: 'D: 13', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Merged', value: 'C(12) + D(13)' },
        { label: 'New Parent', value: 'N2: 25', highlight: true },
        { label: 'PQ Size', value: '4 nodes' },
      ],
    },
    {
      id: 'hc-merge-3',
      title: 'Merge 3: N1(14) + E(16) -> N3(30)',
      tag: 'POP',
      body: [
        'The queue holds: N1(14), E(16), N2(25), F(45).',
        'The two smallest are subtree N1 (14) and character E (16). Merge them into node N3 with frequency 14 + 16 = 30.',
        'Left child is N1(14) (containing A and B); right child is E(16).',
      ],
      pseudoLines: [4, 5, 6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'N3: 30', left: 1, right: 4 },
            { val: 'N1: 14', left: 2, right: 3 },
            { val: 'A: 5', left: null, right: null },
            { val: 'B: 9', left: null, right: null },
            { val: 'E: 16', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Merged', value: 'N1(14) + E(16)' },
        { label: 'New Parent', value: 'N3: 30', highlight: true },
        { label: 'PQ Size', value: '3 nodes' },
      ],
    },
    {
      id: 'hc-merge-4',
      title: 'Merge 4: N2(25) + N3(30) -> N4(55)',
      tag: 'POP',
      body: [
        'The queue holds: N2(25), N3(30), F(45).',
        'Extract the two smallest: N2(25) and N3(30). Combine them into node N4 with combined frequency 25 + 30 = 55.',
        'Subtree N2 becomes the left child, and subtree N3 becomes the right child.',
      ],
      pseudoLines: [4, 5, 6, 7, 8],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'N4: 55', left: 1, right: 4 },
            { val: 'N2: 25', left: 2, right: 3 },
            { val: 'C: 12', left: null, right: null },
            { val: 'D: 13', left: null, right: null },
            { val: 'N3: 30', left: 5, right: 6 },
            { val: 'N1: 14', left: null, right: null },
            { val: 'E: 16', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Merged', value: 'N2(25) + N3(30)' },
        { label: 'New Parent', value: 'N4: 55', highlight: true },
        { label: 'PQ Size', value: '2 nodes' },
      ],
    },
    {
      id: 'hc-merge-5',
      title: 'Final Merge: F(45) + N4(55) -> Root(100)',
      tag: 'POP',
      body: [
        'Only two nodes remain in the priority queue: F (45) and N4 (55).',
        'Extract both and create the final tree root with total frequency 45 + 55 = 100. Left child is F(45), right child is N4(55). The Huffman Tree is complete!',
      ],
      pseudoLines: [4, 5, 6, 7, 8, 9],
      diagramState: {
        type: 'tree',
        data: {
          nodes: [
            { val: 'Root: 100', left: 1, right: 2 },
            { val: 'F: 45', left: null, right: null },
            { val: 'N4: 55', left: 3, right: 4 },
            { val: 'N2: 25', left: null, right: null },
            { val: 'N3: 30', left: null, right: null },
          ],
          highlighted: [0],
        },
      },
      insightValues: [
        { label: 'Final Merge', value: 'F(45) + N4(55)' },
        { label: 'Root Frequency', value: '100 (100%)', highlight: true },
        { label: 'Tree Status', value: 'Complete' },
      ],
    },
    {
      id: 'hc-done',
      title: 'Result: Optimal Prefix Codes & Compression',
      tag: 'DONE',
      body: [
        'Prefix Codes (0 = left branch, 1 = right branch):',
        '• F (45%): "0" (1 bit)',
        '• C (12%): "100" (3 bits), D (13%): "101" (3 bits)',
        '• E (16%): "111" (3 bits)',
        '• A (5%): "1100" (4 bits), B (9%): "1101" (4 bits)',
        'Average code length = 0.45(1) + 0.12(3) + 0.13(3) + 0.16(3) + 0.05(4) + 0.09(4) = 2.24 bits/character (compared to 3 bits fixed-length code, achieving ~25.3% space saving).',
        'Time Complexity: O(n log n) using a binary heap for n distinct characters.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'array',
        data: {
          values: ['F: 0 (1b)', 'C: 100 (3b)', 'D: 101 (3b)', 'E: 111 (3b)', 'A: 1100 (4b)', 'B: 1101 (4b)'],
          highlighted: [0, 1, 2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Avg Bits/Char', value: '2.24 bits (vs 3.0)', highlight: true },
        { label: 'Compression Ratio', value: '25.3% reduction' },
        { label: 'Time Complexity', value: 'O(n log n)' },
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

writeLesson(greedyIntro);
writeLesson(activitySelection);
writeLesson(huffmanCoding);

console.log('Chapter 10 Greedy Algorithms successfully generated (all 3 lessons).');
