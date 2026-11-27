import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. BIT BASICS ────────────────────────────────────────────────────────────
const bitBasics: LessonDef = {
  id: 'bit-basics',
  chapterId: 13,
  lessonIdx: 1,
  totalInChapter: 3,
  title: 'Bit Basics',
  insightLabel: 'Bitwise Operators',
  pseudocode: [
    'a & b   // AND:  1 if both are 1',
    'a | b   // OR:   1 if either is 1',
    'a ^ b   // XOR:  1 if bits differ',
    '~a      // NOT:  flips all bits',
    'a << 1  // Left shift:  multiply by 2',
    'a >> 1  // Right shift: divide by 2',
  ],
  steps: [
    {
      id: 'bb-goal',
      title: 'Goal: Binary Representation of a = 12',
      tag: 'SETUP',
      body: [
        'At the hardware level, all data in memory consists of binary digits (bits: 0 or 1). Bitwise operations operate directly on these individual bits in a single CPU cycle.',
        'Consider an 8-bit unsigned integer a = 12:',
        '12 in binary = 00001100 (since 8 + 4 = 12). Bits at positions 2 and 3 are set to 1.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 1, 0, 0],
          highlighted: [4, 5],
        },
      },
      insightValues: [
        { label: 'Decimal a', value: '12' },
        { label: 'Binary a', value: '00001100₂', highlight: true },
        { label: 'Set Bits', value: '2 bits (positions 2, 3)' },
      ],
    },
    {
      id: 'bb-and',
      title: 'Bitwise AND: 12 & 10 = 8',
      tag: 'COMPARE',
      body: [
        'Let b = 10 (binary 00001010).',
        'Bitwise AND (&) outputs 1 only where BOTH operands have a 1:',
        '  00001100 (12)',
        '& 00001010 (10)',
        '----------------',
        '= 00001000 (8)',
        'AND is commonly used for bit masking to extract specific bit flags.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 0, 0, 0],
          highlighted: [4],
        },
      },
      insightValues: [
        { label: 'Operation', value: '12 & 10' },
        { label: 'Result', value: '8 (00001000₂)', highlight: true },
        { label: 'Use Case', value: 'Masking' },
      ],
    },
    {
      id: 'bb-or',
      title: 'Bitwise OR: 12 | 10 = 14',
      tag: 'COMPARE',
      body: [
        'Bitwise OR (|) outputs 1 if EITHER operand has a 1:',
        '  00001100 (12)',
        '| 00001010 (10)',
        '----------------',
        '= 00001110 (14)',
        'OR is used to set or enable specific feature flags.',
      ],
      pseudoLines: [2],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 1, 1, 0],
          highlighted: [4, 5, 6],
        },
      },
      insightValues: [
        { label: 'Operation', value: '12 | 10' },
        { label: 'Result', value: '14 (00001110₂)', highlight: true },
        { label: 'Use Case', value: 'Setting flags' },
      ],
    },
    {
      id: 'bb-xor',
      title: 'Bitwise XOR: 12 ^ 10 = 6',
      tag: 'COMPARE',
      body: [
        'Bitwise XOR (^) outputs 1 if the bits are DIFFERENT:',
        '  00001100 (12)',
        '^ 00001010 (10)',
        '----------------',
        '= 00000110 (6)',
        'Bits at position 3 match (both 1 -> 0); bits at positions 2 and 1 differ (output 1).',
      ],
      pseudoLines: [3],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 1, 0],
          highlighted: [5, 6],
        },
      },
      insightValues: [
        { label: 'Operation', value: '12 ^ 10' },
        { label: 'Result', value: '6 (00000110₂)', highlight: true },
        { label: 'Use Case', value: 'Toggling & differences' },
      ],
    },
    {
      id: 'bb-not',
      title: 'Bitwise NOT: ~12 = 243 (unsigned 8-bit)',
      tag: 'COMPARE',
      body: [
        'Bitwise NOT (~) inverts every single bit (0 becomes 1, 1 becomes 0):',
        '~00001100 = 11110011.',
        'In unsigned 8-bit, 11110011 = 243. In signed two\'s complement 32-bit, ~x = -(x + 1) = -13.',
      ],
      pseudoLines: [4],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [1, 1, 1, 1, 0, 0, 1, 1],
          highlighted: [0, 1, 2, 3, 6, 7],
        },
      },
      insightValues: [
        { label: 'Operation', value: '~12' },
        { label: 'Unsigned 8-bit', value: '243', highlight: true },
        { label: 'Signed int', value: '-13' },
      ],
    },
    {
      id: 'bb-shl',
      title: 'Left Shift: 12 << 1 = 24 (Multiply by 2)',
      tag: 'MOVE',
      body: [
        'Left Shift (<< k) slides all bits to the left by k positions, appending k zeros on the right.',
        '00001100 << 1 = 00011000 (24).',
        'Each left shift by 1 multiplies the integer by 2: a << k = a × 2^k.',
      ],
      pseudoLines: [5],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 1, 1, 0, 0, 0],
          highlighted: [3, 4],
        },
      },
      insightValues: [
        { label: 'Operation', value: '12 << 1' },
        { label: 'Result', value: '24 (12 × 2)', highlight: true },
        { label: 'Effect', value: 'Multiply by 2' },
      ],
    },
    {
      id: 'bb-shr',
      title: 'Right Shift: 12 >> 1 = 6 (Divide by 2)',
      tag: 'MOVE',
      body: [
        'Right Shift (>> k) slides all bits to the right by k positions, discarding the rightmost bits.',
        '00001100 >> 1 = 00000110 (6).',
        'Each right shift by 1 performs integer division by 2: a >> k = ⌊a / 2^k⌋.',
      ],
      pseudoLines: [6],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 1, 0],
          highlighted: [5, 6],
        },
      },
      insightValues: [
        { label: 'Operation', value: '12 >> 1' },
        { label: 'Result', value: '6 (12 / 2)', highlight: true },
        { label: 'Effect', value: 'Floor divide by 2' },
      ],
    },
    {
      id: 'bb-done',
      title: 'Complexity & Practical Applications',
      tag: 'DONE',
      body: [
        'All bitwise operations execute in O(1) single-cycle ALU instructions.',
        'Key Real-World Applications:',
        '• Permissions: UNIX permissions (r=4, w=2, x=1 -> chmod 755).',
        '• Compression & Cryptography: AES, SHA-256 rely on bit rotations and XOR cascades.',
        '• Fast arithmetic: x >> 1 is faster than division on embedded devices.',
      ],
      pseudoLines: [1, 2, 3, 4, 5, 6],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 1, 0, 0],
          highlighted: [4, 5],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(1) ALU cycle' },
        { label: 'Space Complexity', value: 'O(1) registers' },
        { label: 'Applications', value: 'Crypto, Permissions, Flags', highlight: true },
      ],
    },
  ],
};

// ── 2. BIT TRICKS ────────────────────────────────────────────────────────────
const bitTricks: LessonDef = {
  id: 'bit-tricks',
  chapterId: 13,
  lessonIdx: 2,
  totalInChapter: 3,
  title: 'Bit Tricks',
  insightLabel: 'Clearing & Isolating Bits',
  pseudocode: [
    'n & (n - 1)         // Clears lowest set bit (Brian Kernighan)',
    'n & (-n)            // Isolates lowest set bit (LSB)',
    '(n & (n - 1)) == 0  // Power-of-two check (for n > 0)',
    'x ^ (1 << k)        // Toggle k-th bit',
    'x | (1 << k)        // Set k-th bit',
    'x & ~(1 << k)       // Clear k-th bit',
  ],
  steps: [
    {
      id: 'btr-goal',
      title: 'Goal: Clear LSB & Count Set Bits on n = 12',
      tag: 'SETUP',
      body: [
        'Bit manipulation tricks exploit two\'s complement arithmetic and binary borrow propagation to perform complex bit inspections in O(1) instructions without looping over all 32/64 bits.',
        'Consider n = 12 (binary 00001100). It has 2 set bits (at positions 2 and 3).',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 1, 0, 0],
          highlighted: [4, 5],
        },
      },
      insightValues: [
        { label: 'Input n', value: '12 (00001100₂)' },
        { label: 'Total Set Bits', value: '2' },
        { label: 'Goal', value: 'Count bits in O(set_bits)' },
      ],
    },
    {
      id: 'btr-borrow',
      title: 'How n - 1 Works: 12 - 1 = 11',
      tag: 'COMPARE',
      body: [
        'When we subtract 1 from an integer, the lowest set bit (and any trailing zeros) borrow from higher places:',
        '  n     = 00001100 (12)',
        '  n - 1 = 00001011 (11)',
        'Notice: the lowest set bit (position 2) becomes 0, and all bits to its right become 1.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 0, 1, 1],
          highlighted: [5, 6, 7],
        },
      },
      insightValues: [
        { label: 'n - 1', value: '11 (00001011₂)' },
        { label: 'LSB Flipped', value: 'Position 2' },
      ],
    },
    {
      id: 'btr-clear-1',
      title: 'Brian Kernighan Step 1: 12 & 11 = 8',
      tag: 'BIT',
      body: [
        'Compute n & (n - 1):',
        '  00001100 (12)',
        '& 00001011 (11)',
        '----------------',
        '= 00001000 (8)',
        'The lowest set bit is cleared! Count = 1. Update n = 8.',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 0, 0, 0],
          highlighted: [4],
        },
      },
      insightValues: [
        { label: 'n after step 1', value: '8 (00001000₂)', highlight: true },
        { label: 'Set Bits Counted', value: '1' },
      ],
    },
    {
      id: 'btr-clear-2',
      title: 'Brian Kernighan Step 2: 8 & 7 = 0',
      tag: 'BIT',
      body: [
        'Now n = 8 (00001000), n - 1 = 7 (00000111):',
        '  00001000 (8)',
        '& 00000111 (7)',
        '----------------',
        '= 00000000 (0)',
        'The second set bit is cleared! Count = 2. n is now 0, loop finishes.',
        'We counted all set bits in exactly 2 steps instead of 32!',
      ],
      pseudoLines: [1],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 0, 0, 0],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'n after step 2', value: '0 (Complete)', highlight: true },
        { label: 'Total Set Bits', value: '2' },
        { label: 'Iterations', value: '2 (not 32)' },
      ],
    },
    {
      id: 'btr-isolate',
      title: 'Isolate Lowest Set Bit: n & (-n)',
      tag: 'BIT',
      body: [
        'In two\'s complement, -n = ~n + 1. For n = 12 (00001100):',
        '~12 = 11110011, so -12 = 11110100.',
        'Compute 12 & (-12):',
        '  00001100',
        '& 11110100',
        '----------',
        '= 00000100 (4)',
        'Isolates the single lowest set bit! This is the core primitive behind Binary Indexed Trees (Fenwick Trees).',
      ],
      pseudoLines: [2],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 0, 0],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'n & (-n)', value: '4 (00000100₂)', highlight: true },
        { label: 'Isolated Bit', value: 'Position 2' },
        { label: 'Fenwick Tree', value: 'Uses this primitive' },
      ],
    },
    {
      id: 'btr-pow2',
      title: 'Power-of-Two Check: (n & (n - 1)) == 0',
      tag: 'COMPARE',
      body: [
        'A positive number is a power of 2 (1, 2, 4, 8, 16...) if and only if it has exactly ONE set bit.',
        'For 16 (00010000): 16 & 15 = 00010000 & 00001111 = 0 (TRUE!).',
        'For 12 (00001100): 12 & 11 = 8 != 0 (FALSE!).',
        'One-line O(1) test: n > 0 && (n & (n - 1)) == 0.',
      ],
      pseudoLines: [3],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 1, 0, 0, 0, 0],
          highlighted: [3],
        },
      },
      insightValues: [
        { label: 'Is 16 Power of 2?', value: 'True (16 & 15 == 0)', highlight: true },
        { label: 'Is 12 Power of 2?', value: 'False (12 & 11 == 8)' },
      ],
    },
    {
      id: 'btr-done',
      title: 'Complexity & Hardware Support',
      tag: 'DONE',
      body: [
        'Time Complexity: Brian Kernighan is O(k) where k is the number of set bits (at most 32 or 64).',
        'Modern CPUs include hardware population count instructions (POPCNT on x86, VCNT on ARM) that count set bits in a single machine cycle.',
      ],
      pseudoLines: [1, 2, 3],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 1, 1, 0, 0],
          highlighted: [4, 5],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(k) set bits' },
        { label: 'Hardware Inst', value: 'POPCNT (1 cycle)', highlight: true },
        { label: 'Space', value: 'O(1)' },
      ],
    },
  ],
};

// ── 3. XOR PROBLEMS ──────────────────────────────────────────────────────────
const xorProblems: LessonDef = {
  id: 'xor-problems',
  chapterId: 13,
  lessonIdx: 3,
  totalInChapter: 3,
  title: 'XOR Problems',
  insightLabel: 'Self-Canceling Bitwise Magic',
  pseudocode: [
    'function findSingleNumber(nums):',
    '    unique = 0',
    '    for num in nums:',
    '        unique ^= num // Pairs cancel out: x ^ x = 0',
    '    return unique     // 0 ^ single = single',
  ],
  steps: [
    {
      id: 'xp-goal',
      title: 'Goal: Find Single Number in [4, 1, 2, 1, 2]',
      tag: 'SETUP',
      body: [
        'Given an array of integers where every element appears twice except for one unique element, find that single number in O(n) time and O(1) extra memory.',
        'Array: [4, 1, 2, 1, 2]. Duplicates: 1 and 2 appear twice. Unique: 4.',
        'A hash set requires O(n) extra space. XOR achieves O(1) space!',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [4, 1, 2, 1, 2],
          highlighted: [0],
          pointers: [{ index: 0, label: 'curr' }],
        },
      },
      insightValues: [
        { label: 'Input Array', value: '[4, 1, 2, 1, 2]' },
        { label: 'Accumulator', value: '0' },
        { label: 'Target', value: 'Find unique element' },
      ],
    },
    {
      id: 'xp-props',
      title: 'Core Algebraic Properties of XOR',
      tag: 'COMPARE',
      body: [
        'XOR exhibits four fundamental properties:',
        '1. Self-inverse: x ^ x = 0 (any number XORed with itself is 0)',
        '2. Identity: x ^ 0 = x (XOR with 0 leaves the number unchanged)',
        '3. Commutative: a ^ b = b ^ a',
        '4. Associative: (a ^ b) ^ c = a ^ (b ^ c)',
        'Therefore: 4 ^ 1 ^ 2 ^ 1 ^ 2 = (1 ^ 1) ^ (2 ^ 2) ^ 4 = 0 ^ 0 ^ 4 = 4!',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 0, 0, 0],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'x ^ x', value: '0 (cancels)' },
        { label: 'x ^ 0', value: 'x (preserves)' },
        { label: 'Property', value: 'Commutative + Associative', highlight: true },
      ],
    },
    {
      id: 'xp-num-4',
      title: 'Step 1: acc = 0 ^ 4 = 4',
      tag: 'BIT',
      body: [
        'Initialize accumulator unique = 0.',
        'Process nums[0] = 4: unique = 0 ^ 4 = 4 (00000100₂).',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 0, 0],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'Element', value: '4' },
        { label: 'unique acc', value: '4 (00000100₂)', highlight: true },
      ],
    },
    {
      id: 'xp-num-1a',
      title: 'Step 2: acc = 4 ^ 1 = 5',
      tag: 'BIT',
      body: [
        'Process nums[1] = 1:',
        'unique = 4 ^ 1 = 00000100 ^ 00000001 = 00000101₂ = 5.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 0, 1],
          highlighted: [5, 7],
        },
      },
      insightValues: [
        { label: 'Element', value: '1' },
        { label: 'unique acc', value: '5 (00000101₂)', highlight: true },
      ],
    },
    {
      id: 'xp-num-2a',
      title: 'Step 3: acc = 5 ^ 2 = 7',
      tag: 'BIT',
      body: [
        'Process nums[2] = 2:',
        'unique = 5 ^ 2 = 00000101 ^ 00000010 = 00000111₂ = 7.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 1, 1],
          highlighted: [5, 6, 7],
        },
      },
      insightValues: [
        { label: 'Element', value: '2' },
        { label: 'unique acc', value: '7 (00000111₂)', highlight: true },
      ],
    },
    {
      id: 'xp-num-1b',
      title: 'Step 4: acc = 7 ^ 1 = 6 (Duplicate 1 Canceled!)',
      tag: 'BIT',
      body: [
        'Process nums[3] = 1 (second occurrence of 1!):',
        'unique = 7 ^ 1 = 00000111 ^ 00000001 = 00000110₂ = 6.',
        'Bit 0 was cleared: the duplicate 1 has completely canceled out!',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 1, 0],
          highlighted: [5, 6],
        },
      },
      insightValues: [
        { label: 'Element', value: '1 (Duplicate)' },
        { label: 'unique acc', value: '6 (00000110₂)', highlight: true },
        { label: 'Cancellation', value: '1 ^ 1 = 0' },
      ],
    },
    {
      id: 'xp-num-2b',
      title: 'Step 5: acc = 6 ^ 2 = 4 (Duplicate 2 Canceled!)',
      tag: 'FOUND',
      body: [
        'Process nums[4] = 2 (second occurrence of 2!):',
        'unique = 6 ^ 2 = 00000110 ^ 00000010 = 00000100₂ = 4.',
        'Bit 1 was cleared: the duplicate 2 has canceled out!',
        'The loop finishes. Only the single number 4 remains in unique.',
      ],
      pseudoLines: [4, 5],
      diagramState: {
        type: 'bitrow',
        data: {
          bits: [0, 0, 0, 0, 0, 1, 0, 0],
          highlighted: [5],
        },
      },
      insightValues: [
        { label: 'Final Result', value: '4', highlight: true },
        { label: 'Duplicates Eliminated', value: 'All' },
      ],
    },
    {
      id: 'xp-done',
      title: 'Complexity & Related Applications',
      tag: 'DONE',
      body: [
        'Time Complexity: O(n) single pass over the array.',
        'Space Complexity: O(1) auxiliary space (a single integer accumulator).',
        'Other Applications of XOR:',
        '• In-place swap without temporary variable: a ^= b; b ^= a; a ^= b;',
        '• RAID 5 Parity: recovering lost disk blocks by XORing remaining disks.',
        '• XOR Linked Lists: bidirectional traversal using only one pointer field per node (prev ^ next).',
      ],
      pseudoLines: [5],
      diagramState: {
        type: 'array',
        data: {
          values: ['Single Number: 4', 'Time: O(n)', 'Space: O(1)'],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n)' },
        { label: 'Space Complexity', value: 'O(1) aux', highlight: true },
        { label: 'RAID 5 Parity', value: 'Uses this exact math' },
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

writeLesson(bitBasics);
writeLesson(bitTricks);
writeLesson(xorProblems);

console.log('Chapter 13 Bit Manipulation successfully generated (all 3 lessons).');
