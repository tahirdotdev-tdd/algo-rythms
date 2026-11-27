import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "huffman-coding",
  "chapterId": 10,
  "lessonIdx": 3,
  "totalInChapter": 3,
  "title": "Huffman Coding",
  "insightLabel": "Optimal Prefix Tree Construction",
  "pseudocode": [
    "function buildHuffmanTree(charFrequencies):",
    "    pq = new MinPriorityQueue(key=frequency)",
    "    for char, freq in charFrequencies: pq.insert(Leaf(char, freq))",
    "    while pq.size() > 1:",
    "        left = pq.extractMin()",
    "        right = pq.extractMin()",
    "        parent = InternalNode(freq = left.freq + right.freq, left, right)",
    "        pq.insert(parent)",
    "    return pq.extractMin() // Root of optimal prefix tree"
  ],
  "steps": [
    {
      "id": "hc-goal",
      "title": "Goal & Frequency Table: 6 Characters",
      "tag": "SETUP",
      "body": [
        "Huffman coding is a greedy lossless data compression algorithm. It assigns variable-length binary codes to characters based on frequency: frequent characters get shorter bit strings, infrequent characters get longer ones.",
        "Initial frequency distribution (sum = 100): A: 5, B: 9, C: 12, D: 13, E: 16, F: 45.",
        "We insert all 6 characters into a min-priority queue keyed by frequency."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "A: 5",
            "B: 9",
            "C: 12",
            "D: 13",
            "E: 16",
            "F: 45"
          ],
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "index": 0,
              "label": "min 1"
            },
            {
              "index": 1,
              "label": "min 2"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Characters",
          "value": "6"
        },
        {
          "label": "Total Weight",
          "value": "100"
        },
        {
          "label": "PQ Size",
          "value": "6 nodes"
        }
      ]
    },
    {
      "id": "hc-merge-1",
      "title": "Merge 1: A(5) + B(9) -> N1(14)",
      "tag": "POP",
      "body": [
        "Greedy step: extract the two smallest frequency nodes from the priority queue: A (weight 5) and B (weight 9).",
        "Create a new parent node N1 with frequency 5 + 9 = 14, with left child A and right child B. Push N1(14) back into the min-priority queue."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "N1: 14",
              "left": 1,
              "right": 2
            },
            {
              "val": "A: 5",
              "left": null,
              "right": null
            },
            {
              "val": "B: 9",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Merged",
          "value": "A(5) + B(9)"
        },
        {
          "label": "New Parent",
          "value": "N1: 14",
          "highlight": true
        },
        {
          "label": "PQ Size",
          "value": "5 nodes"
        }
      ]
    },
    {
      "id": "hc-merge-2",
      "title": "Merge 2: C(12) + D(13) -> N2(25)",
      "tag": "POP",
      "body": [
        "The priority queue now holds: C(12), D(13), N1(14), E(16), F(45).",
        "Extract the two smallest: C (12) and D (13). Create internal node N2 with frequency 12 + 13 = 25, with left child C and right child D. Insert N2(25) back into the queue."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "N2: 25",
              "left": 1,
              "right": 2
            },
            {
              "val": "C: 12",
              "left": null,
              "right": null
            },
            {
              "val": "D: 13",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Merged",
          "value": "C(12) + D(13)"
        },
        {
          "label": "New Parent",
          "value": "N2: 25",
          "highlight": true
        },
        {
          "label": "PQ Size",
          "value": "4 nodes"
        }
      ]
    },
    {
      "id": "hc-merge-3",
      "title": "Merge 3: N1(14) + E(16) -> N3(30)",
      "tag": "POP",
      "body": [
        "The queue holds: N1(14), E(16), N2(25), F(45).",
        "The two smallest are subtree N1 (14) and character E (16). Merge them into node N3 with frequency 14 + 16 = 30.",
        "Left child is N1(14) (containing A and B); right child is E(16)."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "N3: 30",
              "left": 1,
              "right": 4
            },
            {
              "val": "N1: 14",
              "left": 2,
              "right": 3
            },
            {
              "val": "A: 5",
              "left": null,
              "right": null
            },
            {
              "val": "B: 9",
              "left": null,
              "right": null
            },
            {
              "val": "E: 16",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Merged",
          "value": "N1(14) + E(16)"
        },
        {
          "label": "New Parent",
          "value": "N3: 30",
          "highlight": true
        },
        {
          "label": "PQ Size",
          "value": "3 nodes"
        }
      ]
    },
    {
      "id": "hc-merge-4",
      "title": "Merge 4: N2(25) + N3(30) -> N4(55)",
      "tag": "POP",
      "body": [
        "The queue holds: N2(25), N3(30), F(45).",
        "Extract the two smallest: N2(25) and N3(30). Combine them into node N4 with combined frequency 25 + 30 = 55.",
        "Subtree N2 becomes the left child, and subtree N3 becomes the right child."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "N4: 55",
              "left": 1,
              "right": 4
            },
            {
              "val": "N2: 25",
              "left": 2,
              "right": 3
            },
            {
              "val": "C: 12",
              "left": null,
              "right": null
            },
            {
              "val": "D: 13",
              "left": null,
              "right": null
            },
            {
              "val": "N3: 30",
              "left": 5,
              "right": 6
            },
            {
              "val": "N1: 14",
              "left": null,
              "right": null
            },
            {
              "val": "E: 16",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Merged",
          "value": "N2(25) + N3(30)"
        },
        {
          "label": "New Parent",
          "value": "N4: 55",
          "highlight": true
        },
        {
          "label": "PQ Size",
          "value": "2 nodes"
        }
      ]
    },
    {
      "id": "hc-merge-5",
      "title": "Final Merge: F(45) + N4(55) -> Root(100)",
      "tag": "POP",
      "body": [
        "Only two nodes remain in the priority queue: F (45) and N4 (55).",
        "Extract both and create the final tree root with total frequency 45 + 55 = 100. Left child is F(45), right child is N4(55). The Huffman Tree is complete!"
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "Root: 100",
              "left": 1,
              "right": 2
            },
            {
              "val": "F: 45",
              "left": null,
              "right": null
            },
            {
              "val": "N4: 55",
              "left": 3,
              "right": 4
            },
            {
              "val": "N2: 25",
              "left": null,
              "right": null
            },
            {
              "val": "N3: 30",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Final Merge",
          "value": "F(45) + N4(55)"
        },
        {
          "label": "Root Frequency",
          "value": "100 (100%)",
          "highlight": true
        },
        {
          "label": "Tree Status",
          "value": "Complete"
        }
      ]
    },
    {
      "id": "hc-done",
      "title": "Result: Optimal Prefix Codes & Compression",
      "tag": "DONE",
      "body": [
        "Prefix Codes (0 = left branch, 1 = right branch):",
        "• F (45%): \"0\" (1 bit)",
        "• C (12%): \"100\" (3 bits), D (13%): \"101\" (3 bits)",
        "• E (16%): \"111\" (3 bits)",
        "• A (5%): \"1100\" (4 bits), B (9%): \"1101\" (4 bits)",
        "Average code length = 0.45(1) + 0.12(3) + 0.13(3) + 0.16(3) + 0.05(4) + 0.09(4) = 2.24 bits/character (compared to 3 bits fixed-length code, achieving ~25.3% space saving).",
        "Time Complexity: O(n log n) using a binary heap for n distinct characters."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "F: 0 (1b)",
            "C: 100 (3b)",
            "D: 101 (3b)",
            "E: 111 (3b)",
            "A: 1100 (4b)",
            "B: 1101 (4b)"
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ]
        }
      },
      "insightValues": [
        {
          "label": "Avg Bits/Char",
          "value": "2.24 bits (vs 3.0)",
          "highlight": true
        },
        {
          "label": "Compression Ratio",
          "value": "25.3% reduction"
        },
        {
          "label": "Time Complexity",
          "value": "O(n log n)"
        }
      ]
    }
  ]
};

export default lesson;
