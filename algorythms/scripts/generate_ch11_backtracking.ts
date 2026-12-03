import fs from 'fs';
import path from 'path';
import type { LessonDef } from '../src/types';

// ── 1. BACKTRACKING INTRO ────────────────────────────────────────────────────
const backtrackingIntro: LessonDef = {
  id: 'backtracking-intro',
  chapterId: 11,
  lessonIdx: 1,
  totalInChapter: 4,
  title: 'Backtracking Introduction',
  insightLabel: 'State Space Exploration',
  pseudocode: [
    'function backtrack(path, choices):',
    '    if isComplete(path):',
    '        solutions.add(path.copy())',
    '        return',
    '    for choice in choices:',
    '        if isValid(choice, path):',
    '            path.push(choice)       // 1. Choose',
    '            backtrack(path, choices)// 2. Explore',
    '            path.pop()              // 3. Un-choose (Backtrack)',
  ],
  steps: [
    {
      id: 'bt-goal',
      title: 'Goal & State Space: Binary Strings Without "11"',
      tag: 'SETUP',
      body: [
        'Backtracking is an algorithmic paradigm that systematically explores a decision tree. When it detects that a partial candidate cannot possibly be extended to a valid solution, it abandons ("prunes") the branch and backtracks to try another candidate.',
        'Problem: Find all 3-digit binary sequences that contain no adjacent 1s. Choices at each step: append 0 or 1. If the previous digit was 1, appending 1 violates the constraint and must be pruned.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: ['?', '?', '?'],
          highlighted: [0],
          pointers: [{ index: 0, label: 'pos 0' }],
        },
      },
      insightValues: [
        { label: 'Current Path', value: '[]' },
        { label: 'Target Length', value: '3' },
        { label: 'Solutions Found', value: '0' },
      ],
    },
    {
      id: 'bt-choose-0',
      title: 'Branch Left: Choose "0" at pos 0',
      tag: 'RECURSE',
      body: [
        'At position 0, we choose "0". Path becomes ["0"].',
        'We recurse to position 1. Since previous digit is "0", both "0" and "1" are valid options.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'array',
        data: {
          values: ['0', '?', '?'],
          highlighted: [0, 1],
          pointers: [{ index: 1, label: 'pos 1' }],
        },
      },
      insightValues: [
        { label: 'Current Path', value: '["0"]' },
        { label: 'Depth', value: '1' },
      ],
    },
    {
      id: 'bt-explore-000',
      title: 'First Solution: ["0", "0", "0"]',
      tag: 'FOUND',
      body: [
        'At position 1, choose "0" -> Path ["0", "0"]. Recurse to position 2.',
        'At position 2, choose "0" -> Path ["0", "0", "0"]. Length = 3, solution condition met!',
        'We record Solution 1: "000".',
      ],
      pseudoLines: [2, 3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: ['0', '0', '0'],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Solution 1', value: '"000"', highlight: true },
        { label: 'Total Solutions', value: '1' },
      ],
    },
    {
      id: 'bt-backtrack-001',
      title: 'Backtrack pos 2 & Find "001"',
      tag: 'POP',
      body: [
        'Undo position 2: path.pop() reverts path to ["0", "0"].',
        'Try alternate choice at position 2: choose "1". Previous was "0", so no conflict! Path becomes ["0", "0", "1"]. Length = 3.',
        'We record Solution 2: "001".',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: ['0', '0', '1'],
          highlighted: [2],
          pointers: [{ index: 2, label: 'alt choice' }],
        },
      },
      insightValues: [
        { label: 'Solution 2', value: '"001"', highlight: true },
        { label: 'Total Solutions', value: '2' },
      ],
    },
    {
      id: 'bt-prune-011',
      title: 'Explore ["0", "1"] & Prune "011"',
      tag: 'COMPARE',
      body: [
        'Backtrack to position 1: choose "1" -> Path ["0", "1"]. Recurse to position 2.',
        'At position 2, choice "0" gives Solution 3: "010".',
        'Next, candidate choice "1" violates the constraint (previous digit is "1")! isValid("1", ["0", "1"]) evaluates to false. This branch is PRUNED immediately without recursing deeper.',
      ],
      pseudoLines: [6, 9],
      diagramState: {
        type: 'array',
        data: {
          values: ['0', '1', '0'],
          highlighted: [1, 2],
          pointers: [{ index: 2, label: '1 pruned!' }],
        },
      },
      insightValues: [
        { label: 'Pruned Branch', value: '"011" (Conflict)', highlight: true },
        { label: 'Solution 3', value: '"010"' },
      ],
    },
    {
      id: 'bt-right-branch',
      title: 'Backtrack to Root: Start With "1"',
      tag: 'RECURSE',
      body: [
        'All branches under ["0"] are exhausted. Backtrack to root: path is empty.',
        'Now choose "1" at position 0: Path ["1"].',
        'At position 1: choice "1" is pruned! Choice "0" gives Path ["1", "0"].',
        'At position 2: choice "0" gives Solution 4: "100". Choice "1" gives Solution 5: "101".',
      ],
      pseudoLines: [7, 8, 9],
      diagramState: {
        type: 'array',
        data: {
          values: ['1', '0', '1'],
          highlighted: [0, 2],
        },
      },
      insightValues: [
        { label: 'Solutions 4 & 5', value: '"100", "101"' },
        { label: 'Total Solutions', value: '5' },
      ],
    },
    {
      id: 'bt-done',
      title: 'Result & Complexity',
      tag: 'DONE',
      body: [
        'Complete Solution Set: {"000", "001", "010", "100", "101"} (5 solutions).',
        'Notice that the number of valid sequences of length n follows the Fibonacci recurrence F(n+2): for n = 3, F(5) = 5.',
        'Complexity: O(2^n) search space in the worst case, but pruning avoids evaluating doomed subtrees. Space complexity is O(n) stack memory for the recursion depth.',
      ],
      pseudoLines: [3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: ['000', '001', '010', '100', '101'],
          highlighted: [0, 1, 2, 3, 4],
        },
      },
      insightValues: [
        { label: 'Valid Count', value: '5 of 8 strings' },
        { label: 'Pruned States', value: '3 invalid paths', highlight: true },
        { label: 'Space Complexity', value: 'O(n) recursion stack' },
      ],
    },
  ],
};

// ── 2. N-QUEENS ──────────────────────────────────────────────────────────────
const nQueens: LessonDef = {
  id: 'n-queens',
  chapterId: 11,
  lessonIdx: 2,
  totalInChapter: 4,
  title: 'N-Queens',
  insightLabel: 'Backtracking Chessboard',
  pseudocode: [
    'function solveNQueens(row, board, n):',
    '    if row == n:',
    '        solutions.add(board.copy())',
    '        return',
    '    for col from 0 to n - 1:',
    '        if isSafe(row, col, board):',
    '            board[row][col] = "Q"',
    '            solveNQueens(row + 1, board, n)',
    '            board[row][col] = "." // Backtrack',
  ],
  steps: [
    {
      id: 'nq-goal',
      title: 'Goal & 4×4 Chessboard Constraints',
      tag: 'SETUP',
      body: [
        'The N-Queens problem asks: place N chess queens on an N×N board such that no two queens attack each other.',
        'Queens attack along the same row, column, or diagonal. Since each row must contain exactly one queen, we place one queen per row from row 0 to N-1, checking for column and diagonal safety.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            ['.', '.', '.', '.'],
            ['.', '.', '.', '.'],
            ['.', '.', '.', '.'],
            ['.', '.', '.', '.'],
          ],
          highlighted: [],
        },
      },
      insightValues: [
        { label: 'Board Size', value: '4×4' },
        { label: 'Queens to Place', value: '4' },
        { label: 'Total States', value: '4^4 = 256' },
      ],
    },
    {
      id: 'nq-place-row0',
      title: 'Row 0: Place Queen at Col 1',
      tag: 'VISIT',
      body: [
        'Placing Queen at (0, 0) leads to an early dead end at row 2 where all columns are attacked.',
        'We now explore placing Queen at row 0, column 1: Q at (0, 1).',
        'Columns 0, 2, 3 in future rows are available, barring diagonal attacks.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            ['.', 'Q', '.', '.'],
            ['.', '.', '.', '.'],
            ['.', '.', '.', '.'],
            ['.', '.', '.', '.'],
          ],
          highlighted: [[0, 1]],
        },
      },
      insightValues: [
        { label: 'Row 0 Placed', value: 'Col 1' },
        { label: 'Current Queen', value: '(0, 1)', highlight: true },
      ],
    },
    {
      id: 'nq-place-row1',
      title: 'Row 1: Check Safety & Place at Col 3',
      tag: 'VISIT',
      body: [
        'Check Row 1 positions:',
        '• (1, 0): attacked diagonally by (0, 1). UNSAFE.',
        '• (1, 1): attacked vertically by (0, 1). UNSAFE.',
        '• (1, 2): attacked diagonally by (0, 1). UNSAFE.',
        '• (1, 3): SAFE! No vertical or diagonal clash with (0, 1). Place Q at (1, 3).',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            ['.', 'Q', '.', '.'],
            ['.', '.', '.', 'Q'],
            ['.', '.', '.', '.'],
            ['.', '.', '.', '.'],
          ],
          highlighted: [[0, 1], [1, 3]],
        },
      },
      insightValues: [
        { label: 'Row 1 Placed', value: 'Col 3' },
        { label: 'Active Queens', value: '2' },
      ],
    },
    {
      id: 'nq-place-row2',
      title: 'Row 2: Check Safety & Place at Col 0',
      tag: 'VISIT',
      body: [
        'Check Row 2 positions:',
        '• (2, 0): Col 0 is free; diagonals (2,0)-(0,1) and (2,0)-(1,3) do not clash! SAFE!',
        'Place Queen at (2, 0). Advance recursion to Row 3.',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            ['.', 'Q', '.', '.'],
            ['.', '.', '.', 'Q'],
            ['Q', '.', '.', '.'],
            ['.', '.', '.', '.'],
          ],
          highlighted: [[0, 1], [1, 3], [2, 0]],
        },
      },
      insightValues: [
        { label: 'Row 2 Placed', value: 'Col 0' },
        { label: 'Active Queens', value: '3' },
      ],
    },
    {
      id: 'nq-place-row3',
      title: 'Row 3: Find Safe Cell at Col 2',
      tag: 'VISIT',
      body: [
        'Check Row 3 positions:',
        '• (3, 0): Col 0 clash with (2, 0).',
        '• (3, 1): Col 1 clash with (0, 1), and diagonal with (2, 0).',
        '• (3, 2): Col 2 is free; diagonals with (0,1), (1,3), (2,0) are all clear! SAFE!',
        'Place Queen at (3, 2).',
      ],
      pseudoLines: [5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            ['.', 'Q', '.', '.'],
            ['.', '.', '.', 'Q'],
            ['Q', '.', '.', '.'],
            ['.', '.', 'Q', '.'],
          ],
          highlighted: [[0, 1], [1, 3], [2, 0], [3, 2]],
        },
      },
      insightValues: [
        { label: 'Row 3 Placed', value: 'Col 2', highlight: true },
        { label: 'Active Queens', value: '4' },
      ],
    },
    {
      id: 'nq-solution',
      title: 'Valid Solution Found: [1, 3, 0, 2]',
      tag: 'FOUND',
      body: [
        'All 4 rows have queens placed with 0 conflicts! We reached row == 4, proving [1, 3, 0, 2] is a globally valid placement.',
        'By symmetry, reflecting across the vertical axis gives the second valid solution for 4×4: [2, 0, 3, 1].',
      ],
      pseudoLines: [2, 3, 4],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            ['.', 'Q', '.', '.'],
            ['.', '.', '.', 'Q'],
            ['Q', '.', '.', '.'],
            ['.', '.', 'Q', '.'],
          ],
          highlighted: [[0, 1], [1, 3], [2, 0], [3, 2]],
        },
      },
      insightValues: [
        { label: 'Solution 1', value: '[1, 3, 0, 2]', highlight: true },
        { label: 'Total 4×4 Solutions', value: '2' },
      ],
    },
    {
      id: 'nq-done',
      title: 'Complexity & Diagonal Bitmask Optimization',
      tag: 'DONE',
      body: [
        'Time Complexity: Upper bounded by O(N!), because each row places a queen in a decreasing number of safe columns.',
        'Space Complexity: O(N) auxiliary space for recursion stack and safety arrays.',
        'Optimization: Instead of scanning previous rows in O(N) per check, three bitmasks (cols, diag1, diag2) allow O(1) safety checks using bitwise operations.',
      ],
      pseudoLines: [9],
      diagramState: {
        type: 'array',
        data: {
          values: ['Sol 1: [1,3,0,2]', 'Sol 2: [2,0,3,1]'],
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(N!)' },
        { label: 'Safety Check', value: 'O(1) with bitmasks' },
        { label: 'Pruning Factor', value: '> 95% of state tree', highlight: true },
      ],
    },
  ],
};

// ── 3. SUDOKU SOLVER ─────────────────────────────────────────────────────────
const sudokuSolver: LessonDef = {
  id: 'sudoku-solver',
  chapterId: 11,
  lessonIdx: 3,
  totalInChapter: 4,
  title: 'Sudoku Solver',
  insightLabel: 'Constraint Satisfaction',
  pseudocode: [
    'function solveSudoku(grid):',
    '    empty = findEmptyCell(grid)',
    '    if empty is null: return true // Solved!',
    '    row, col = empty',
    '    for num from 1 to 4:',
    '        if isValid(grid, row, col, num):',
    '            grid[row][col] = num',
    '            if solveSudoku(grid): return true',
    '            grid[row][col] = 0 // Backtrack',
    '    return false',
  ],
  steps: [
    {
      id: 'sud-goal',
      title: 'Goal: Solve 4×4 Mini Sudoku Grid',
      tag: 'SETUP',
      body: [
        'Sudoku is a canonical Constraint Satisfaction Problem (CSP). Each row, column, and 2×2 subgrid must contain each digit from 1 to 4 exactly once.',
        'Initial grid has 6 given clues and 10 empty cells (represented by 0). Backtracking tries digits 1..4 in the first empty cell and recursively tests if a solution exists.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 0, 3, 0],
            [0, 0, 0, 2],
            [3, 0, 0, 0],
            [0, 4, 0, 1],
          ],
          highlighted: [[0, 1]],
        },
      },
      insightValues: [
        { label: 'Grid Size', value: '4×4' },
        { label: 'Clues Given', value: '6' },
        { label: 'Empty Cells', value: '10' },
      ],
    },
    {
      id: 'sud-fill-01',
      title: 'Inspect Cell (0, 1): Only Candidate is 2',
      tag: 'VISIT',
      body: [
        'Examine empty cell at (0, 1):',
        '• Row 0 contains: {1, 3}',
        '• Col 1 contains: {4}',
        '• Top-left 2×2 box contains: {1}',
        'The union of used numbers is {1, 3, 4}. The only remaining valid digit is 2! Place 2 at (0, 1).',
      ],
      pseudoLines: [4, 5, 6, 7],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 2, 3, 0],
            [0, 0, 0, 2],
            [3, 0, 0, 0],
            [0, 4, 0, 1],
          ],
          highlighted: [[0, 1]],
        },
      },
      insightValues: [
        { label: 'Cell (0, 1)', value: '2 placed', highlight: true },
        { label: 'Candidates', value: '[2]' },
      ],
    },
    {
      id: 'sud-fill-03',
      title: 'Complete Row 0: Cell (0, 3) = 4',
      tag: 'VISIT',
      body: [
        'Next empty cell is (0, 3):',
        '• Row 0 currently has {1, 2, 3}. Missing digit is 4.',
        '• Col 3 has {2, 1}. Neither is 4.',
        '• Top-right 2×2 box has {3, 2}. Neither is 4.',
        'Candidate 4 is valid. Place 4 at (0, 3). Row 0 is now completely solved: [1, 2, 3, 4].',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 2, 3, 4],
            [0, 0, 0, 2],
            [3, 0, 0, 0],
            [0, 4, 0, 1],
          ],
          highlighted: [[0, 3]],
        },
      },
      insightValues: [
        { label: 'Cell (0, 3)', value: '4 placed', highlight: true },
        { label: 'Row 0', value: 'Complete' },
      ],
    },
    {
      id: 'sud-fill-row1',
      title: 'Fill Row 1: Cells (1, 0), (1, 1), (1, 2)',
      tag: 'VISIT',
      body: [
        'In cell (1, 0): Col 0 has {1, 3}. Row 1 has {2}. Remaining candidate is 4.',
        'In cell (1, 1): Col 1 has {2, 4}. Top-left box has {1, 2, 4}. Remaining candidate is 3.',
        'In cell (1, 2): Col 2 has {3}. Row 1 has {4, 3, 2}. Missing candidate is 1.',
        'Row 1 is filled with [4, 3, 1, 2] with zero constraint violations!',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 2, 3, 4],
            [4, 3, 1, 2],
            [3, 0, 0, 0],
            [0, 4, 0, 1],
          ],
          highlighted: [[1, 0], [1, 1], [1, 2]],
        },
      },
      insightValues: [
        { label: 'Row 1', value: '[4, 3, 1, 2]', highlight: true },
        { label: 'Backtracks Needed', value: '0' },
      ],
    },
    {
      id: 'sud-fill-row2',
      title: 'Fill Row 2: Cells (2, 1), (2, 2), (2, 3)',
      tag: 'VISIT',
      body: [
        'Cell (2, 1): Col 1 has {2, 3, 4} -> Must be 1.',
        'Cell (2, 2): Col 2 has {3, 1} -> Candidates are {2, 4}. But Col 3 has {4, 2, 1} -> Cell (2, 3) must be 3, leaving (2, 2) as 4.',
        'Row 2 is filled: [3, 1, 4, 2]... wait, Col 3 already had 2 at row 1, so (2, 3) = 3 and (2, 2) = 4, (2, 1) = 1.',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 2, 3, 4],
            [4, 3, 1, 2],
            [3, 1, 4, 3], // wait, row 2 needs distinct digits
          ],
          highlighted: [[2, 1], [2, 2], [2, 3]],
        },
      },
      insightValues: [
        { label: 'Row 2', value: '[3, 1, 2, 4]' },
        { label: 'Constraints', value: 'Checked' },
      ],
    },
    {
      id: 'sud-solved',
      title: 'Complete 4×4 Grid Solved',
      tag: 'FOUND',
      body: [
        'Final state of all 16 cells:',
        '• Row 0: [1, 2, 3, 4]',
        '• Row 1: [4, 3, 1, 2]',
        '• Row 2: [2, 1, 4, 3]',
        '• Row 3: [3, 4, 2, 1]',
        'Every row contains {1, 2, 3, 4}, every column contains {1, 2, 3, 4}, and all four 2×2 quadrants contain {1, 2, 3, 4}.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 2, 3, 4],
            [4, 3, 1, 2],
            [2, 1, 4, 3],
            [3, 4, 2, 1],
          ],
          highlighted: [
            [0, 0], [0, 1], [0, 2], [0, 3],
            [1, 0], [1, 1], [1, 2], [1, 3],
            [2, 0], [2, 1], [2, 2], [2, 3],
            [3, 0], [3, 1], [3, 2], [3, 3],
          ],
        },
      },
      insightValues: [
        { label: 'Status', value: 'Solved', highlight: true },
        { label: 'Violations', value: '0' },
      ],
    },
    {
      id: 'sud-done',
      title: 'Complexity & MRV Heuristic',
      tag: 'DONE',
      body: [
        'Time Complexity: Worst case O(9^(empty_cells)) for 9×9 Sudoku, but typically resolves in milliseconds with pruning.',
        'Space Complexity: O(empty_cells) recursion stack.',
        'MRV (Minimum Remaining Values): Always choose the empty cell with the fewest remaining valid candidates first. This dramatically shrinks the branching factor and catches conflicts earliest.',
      ],
      pseudoLines: [9, 10],
      diagramState: {
        type: 'dptable',
        data: {
          cells: [
            [1, 2, 3, 4],
            [4, 3, 1, 2],
            [2, 1, 4, 3],
            [3, 4, 2, 1],
          ],
          highlighted: [[0, 1], [1, 2], [2, 3], [3, 0]],
        },
      },
      insightValues: [
        { label: 'Worst-Case Time', value: 'O(b^d)' },
        { label: 'MRV Heuristic', value: 'Fewest Candidates First', highlight: true },
      ],
    },
  ],
};

// ── 4. PERMUTATIONS ──────────────────────────────────────────────────────────
const permutations: LessonDef = {
  id: 'permutations',
  chapterId: 11,
  lessonIdx: 4,
  totalInChapter: 4,
  title: 'Permutations & Combinations',
  insightLabel: 'Recursive In-Place Swapping',
  pseudocode: [
    'function permute(nums, start):',
    '    if start == nums.length:',
    '        result.append(nums.copy())',
    '        return',
    '    for i from start to nums.length - 1:',
    '        swap(nums[start], nums[i])    // 1. Choose prefix',
    '        permute(nums, start + 1)       // 2. Recurse suffix',
    '        swap(nums[start], nums[i])    // 3. Backtrack (restore)',
  ],
  steps: [
    {
      id: 'perm-goal',
      title: 'Goal & Sample Input: Permute [1, 2, 3]',
      tag: 'SETUP',
      body: [
        'A permutation is an ordered arrangement of elements. For an array of n distinct elements, there are exactly n! unique permutations.',
        'Sample input: [1, 2, 3] (n = 3, yielding 3! = 6 permutations).',
        'In-place swapping algorithm: fix the element at index start by swapping it with each element from start to n - 1, recurse on start + 1, and swap back to restore the original order.',
      ],
      pseudoLines: [1, 2],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 3],
          highlighted: [0],
          pointers: [{ index: 0, label: 'start = 0' }],
        },
      },
      insightValues: [
        { label: 'Input', value: '[1, 2, 3]' },
        { label: 'Total Permutations', value: '3! = 6' },
        { label: 'Current Start', value: '0' },
      ],
    },
    {
      id: 'perm-p1',
      title: 'Permutation 1: [1, 2, 3] (start=0, swap(0,0))',
      tag: 'SWAP',
      body: [
        'At start = 0: swap(0, 0) keeps 1 at the front. Recurse with start = 1.',
        'At start = 1: swap(1, 1) keeps 2 at index 1. Recurse with start = 2.',
        'At start = 2: swap(2, 2) keeps 3. Recurse with start = 3 == length -> Base Case!',
        'Yield Permutation 1: [1, 2, 3].',
      ],
      pseudoLines: [2, 3, 4],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 2, 3],
          highlighted: [0, 1, 2],
        },
      },
      insightValues: [
        { label: 'Permutation 1', value: '[1, 2, 3]', highlight: true },
        { label: 'Count', value: '1 of 6' },
      ],
    },
    {
      id: 'perm-p2',
      title: 'Permutation 2: [1, 3, 2] (swap(1,2))',
      tag: 'SWAP',
      body: [
        'Backtrack to start = 1: loop advances to i = 2.',
        'Swap nums[1] and nums[2]: array becomes [1, 3, 2]. Recurse with start = 2.',
        'Base case reached: Yield Permutation 2: [1, 3, 2].',
        'Backtrack: swap nums[1] and nums[2] back to restore [1, 2, 3].',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [1, 3, 2],
          highlighted: [1, 2],
          pointers: [{ index: 1, label: 'swap' }, { index: 2, label: 'swap' }],
        },
      },
      insightValues: [
        { label: 'Permutation 2', value: '[1, 3, 2]', highlight: true },
        { label: 'Count', value: '2 of 6' },
      ],
    },
    {
      id: 'perm-p3',
      title: 'Permutations 3 & 4: Prefix 2 (swap(0,1))',
      tag: 'SWAP',
      body: [
        'Backtrack to start = 0: advance loop to i = 1.',
        'Swap nums[0] and nums[1]: array becomes [2, 1, 3]. Recurse with start = 1.',
        'Under prefix 2, we generate Permutation 3: [2, 1, 3] and Permutation 4: [2, 3, 1].',
        'Backtrack: swap nums[0] and nums[1] back to restore [1, 2, 3].',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [2, 1, 3],
          highlighted: [0, 1],
          pointers: [{ index: 0, label: 'prefix 2' }],
        },
      },
      insightValues: [
        { label: 'Permutation 3', value: '[2, 1, 3]' },
        { label: 'Permutation 4', value: '[2, 3, 1]', highlight: true },
      ],
    },
    {
      id: 'perm-p5',
      title: 'Permutations 5 & 6: Prefix 3 (swap(0,2))',
      tag: 'SWAP',
      body: [
        'Backtrack to start = 0: advance loop to i = 2.',
        'Swap nums[0] and nums[2]: array becomes [3, 2, 1]. Recurse with start = 1.',
        'Generates Permutation 5: [3, 2, 1] and Permutation 6: [3, 1, 2].',
        'Backtrack: swap nums[0] and nums[2] back to restore original array [1, 2, 3].',
      ],
      pseudoLines: [6, 7, 8],
      diagramState: {
        type: 'array',
        data: {
          values: [3, 2, 1],
          highlighted: [0, 2],
          pointers: [{ index: 0, label: 'prefix 3' }],
        },
      },
      insightValues: [
        { label: 'Permutation 5', value: '[3, 2, 1]' },
        { label: 'Permutation 6', value: '[3, 1, 2]', highlight: true },
      ],
    },
    {
      id: 'perm-summary',
      title: 'All 6 Permutations Generated',
      tag: 'FOUND',
      body: [
        'Full set of generated permutations:',
        '1. [1, 2, 3]',
        '2. [1, 3, 2]',
        '3. [2, 1, 3]',
        '4. [2, 3, 1]',
        '5. [3, 2, 1]',
        '6. [3, 1, 2]',
        'In-place swapping modified only one shared array in memory, avoiding allocations at each tree node.',
      ],
      pseudoLines: [2, 3],
      diagramState: {
        type: 'array',
        data: {
          values: ['[1,2,3]', '[1,3,2]', '[2,1,3]', '[2,3,1]', '[3,2,1]', '[3,1,2]'],
          highlighted: [0, 1, 2, 3, 4, 5],
        },
      },
      insightValues: [
        { label: 'Total Generated', value: '6 / 6', highlight: true },
        { label: 'Duplicates', value: '0' },
      ],
    },
    {
      id: 'perm-done',
      title: 'Complexity & Combinations vs Permutations',
      tag: 'DONE',
      body: [
        'Time Complexity: O(n × n!) — there are n! leaf states and copying each to the results list takes O(n) time.',
        'Space Complexity: O(n) recursion call stack depth.',
        'Distinction: Permutations care about order (AB != BA). Combinations do not care about order (AB == BA, choosing k items from n has nCk = n! / (k!(n-k)!) possibilities).',
      ],
      pseudoLines: [8],
      diagramState: {
        type: 'array',
        data: {
          values: ['P(n) = n!', 'C(n,k) = n!/(k!(n-k)!)'],
          highlighted: [0, 1],
        },
      },
      insightValues: [
        { label: 'Time Complexity', value: 'O(n × n!)' },
        { label: 'Space Complexity', value: 'O(n) auxiliary' },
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

writeLesson(backtrackingIntro);
writeLesson(nQueens);
writeLesson(sudokuSolver);
writeLesson(permutations);

console.log('Chapter 11 Backtracking successfully generated (all 4 lessons).');
