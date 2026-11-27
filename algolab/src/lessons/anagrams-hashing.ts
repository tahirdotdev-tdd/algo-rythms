import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "anagrams-hashing",
  "chapterId": 2,
  "lessonIdx": 7,
  "totalInChapter": 10,
  "title": "Anagrams & Hashing",
  "insightLabel": "Character Frequency Vector",
  "pseudocode": [
    "function isAnagram(s, t):",
    "    if s.length != t.length: return false",
    "    counts = new int[26] // frequency vector",
    "    for char in s:",
    "        counts[char - 'a']++",
    "    for char in t:",
    "        counts[char - 'a']--",
    "        if counts[char - 'a'] < 0: return false",
    "    return true"
  ],
  "steps": [
    {
      "id": "ana-setup",
      "title": "Goal & Sample Input: Multiset Matching",
      "tag": "SETUP",
      "body": [
        "Two strings are anagrams if they contain identical characters with exact matching frequencies in any order.",
        "We determine if s = \"LISTEN\" and t = \"SILENT\" are anagrams using a fixed 26-element character frequency array."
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
            "L",
            "I",
            "S",
            "T",
            "E",
            "N"
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "s = \"LISTEN\""
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "String s",
          "value": "\"LISTEN\""
        },
        {
          "label": "String t",
          "value": "\"SILENT\""
        },
        {
          "label": "Algorithm",
          "value": "Single Frequency Table"
        }
      ]
    },
    {
      "id": "ana-len-check",
      "title": "Length Validation: 6 == 6",
      "tag": "COMPARE",
      "body": [
        "First validate s.length == t.length. Both strings have length 6.",
        "If lengths differed, we could immediately return false in O(1) time."
      ],
      "pseudoLines": [
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "S",
            "I",
            "L",
            "E",
            "N",
            "T"
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "t = \"SILENT\""
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "s.length",
          "value": "6"
        },
        {
          "label": "t.length",
          "value": "6"
        },
        {
          "label": "Length Match",
          "value": "Valid (both 6)",
          "highlight": true
        }
      ]
    },
    {
      "id": "ana-count-s",
      "title": "Increment Frequencies for String s",
      "tag": "VISIT",
      "body": [
        "Iterate through \"LISTEN\": increment counts for characters E, I, L, N, S, T.",
        "Each of these 6 characters receives frequency count +1 in our frequency vector."
      ],
      "pseudoLines": [
        4,
        5
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            1,
            1,
            1,
            1,
            1
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "E:1, I:1, L:1, N:1, S:1, T:1"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Unique Letters",
          "value": "6"
        },
        {
          "label": "Frequencies",
          "value": "All set to 1"
        }
      ]
    },
    {
      "id": "ana-decr-part1",
      "title": "Decrement for t: Process 'S', 'I', 'L'",
      "tag": "VISIT",
      "body": [
        "Process first 3 characters of \"SILENT\": 'S', 'I', and 'L'.",
        "Subtract 1 for each: counts for S, I, and L drop from 1 back to 0. None drop below 0."
      ],
      "pseudoLines": [
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            1,
            0,
            0,
            1,
            0,
            1
          ],
          "highlighted": [
            1,
            2,
            4
          ],
          "pointers": [
            {
              "index": 1,
              "label": "S, I, L back to 0"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Processed Chars",
          "value": "'S', 'I', 'L'"
        },
        {
          "label": "Zeroed Slots",
          "value": "3"
        }
      ]
    },
    {
      "id": "ana-decr-part2",
      "title": "Decrement for t: Process 'E', 'N', 'T'",
      "tag": "VISIT",
      "body": [
        "Process remaining characters of \"SILENT\": 'E', 'N', and 'T'.",
        "Subtract 1 for each: counts for E, N, and T drop from 1 back to 0."
      ],
      "pseudoLines": [
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "highlighted": [
            0,
            3,
            5
          ],
          "pointers": [
            {
              "index": 0,
              "label": "E, N, T back to 0"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Processed Chars",
          "value": "'E', 'N', 'T'"
        },
        {
          "label": "All Slots",
          "value": "Zeroed"
        }
      ]
    },
    {
      "id": "ana-verify",
      "title": "Frequency Vector Verification: All Zeros",
      "tag": "COMPARE",
      "body": [
        "Inspect the frequency table. Every single entry is exactly 0.",
        "Because no bucket became negative and lengths were equal, every letter in s matched an identical letter in t."
      ],
      "pseudoLines": [
        8,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ],
          "pointers": [
            {
              "index": 2,
              "label": "All counts == 0"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Non-zero counts",
          "value": "0"
        },
        {
          "label": "Anagram Condition",
          "value": "Satisfied",
          "highlight": true
        }
      ]
    },
    {
      "id": "ana-found",
      "title": "Anagram Confirmed: Return true",
      "tag": "FOUND",
      "body": [
        "Return true. \"LISTEN\" and \"SILENT\" are valid anagrams.",
        "The single frequency vector avoids sorting both strings, achieving linear execution."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "L",
            "I",
            "S",
            "T",
            "E",
            "N"
          ],
          "highlighted": [
            0,
            1,
            2,
            3,
            4,
            5
          ],
          "pointers": [
            {
              "index": 2,
              "label": "Anagram Match!"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Result",
          "value": "true (Valid Anagram)",
          "highlight": true
        },
        {
          "label": "Time Complexity",
          "value": "O(n)"
        }
      ]
    },
    {
      "id": "ana-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Hashing with a fixed 26-slot integer array yields O(n) runtime and O(1) space (26 ints = 104 bytes). This is faster than sorting both strings (O(n log n)).",
        "Common Pitfall: Assuming input contains only lowercase English ASCII without checking for spaces, punctuation, or multi-byte Unicode characters."
      ],
      "pseudoLines": [
        1,
        2,
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            0,
            0,
            0,
            0,
            0,
            0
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
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Auxiliary Space",
          "value": "O(1) (26 buckets)",
          "highlight": true
        },
        {
          "label": "Versus Sorting",
          "value": "O(n) vs O(n log n)"
        }
      ]
    }
  ]
};

export default lesson;
