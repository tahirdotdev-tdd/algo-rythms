import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "bloom-filters",
  "chapterId": 5,
  "lessonIdx": 4,
  "totalInChapter": 5,
  "title": "Bloom Filters",
  "insightLabel": "Bit Array & Hashes",
  "pseudocode": [
    "class BloomFilter:",
    "    bits = Array of m zeros",
    "    k = number of hash functions",
    "",
    "    add(item):",
    "        for i = 1 to k:",
    "            idx = hash_i(item) % m",
    "            bits[idx] = 1",
    "",
    "    contains(item):",
    "        for i = 1 to k:",
    "            if bits[hash_i(item) % m] == 0: return false // 100% NO",
    "        return true // POSSIBLY YES"
  ],
  "steps": [
    {
      "id": "bf-setup",
      "title": "Goal & Sample Input: Probabilistic Membership",
      "tag": "SETUP",
      "body": [
        "A Bloom Filter is an extremely space-efficient probabilistic data structure that tests if an element is a member of a set. It uses zero raw element storage.",
        "Crucial Property: False positives are possible (\"possibly in set\"), but false negatives are impossible (\"definitely not in set\")."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "highlighted": [],
          "label": "Initial 8-bit array"
        }
      },
      "insightValues": [
        {
          "label": "Bit Array Size (m)",
          "value": "8 bits"
        },
        {
          "label": "Hash Functions (k)",
          "value": "2 functions"
        },
        {
          "label": "False Negatives",
          "value": "Impossible (0%)",
          "highlight": true
        }
      ]
    },
    {
      "id": "bf-add-cat-hash",
      "title": "add(\"cat\"): Compute Hashes h1 and h2",
      "tag": "VISIT",
      "body": [
        "We add \"cat\" to the filter. Compute both hash functions:",
        "h1(\"cat\") % 8 = 1. h2(\"cat\") % 8 = 4."
      ],
      "pseudoLines": [
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
          ],
          "highlighted": [
            1,
            4
          ],
          "label": "h1=1, h2=4"
        }
      },
      "insightValues": [
        {
          "label": "Item",
          "value": "\"cat\""
        },
        {
          "label": "h1 index",
          "value": "1"
        },
        {
          "label": "h2 index",
          "value": "4"
        }
      ]
    },
    {
      "id": "bf-add-cat-flip",
      "title": "Flip Bits 1 and 4 to 1",
      "tag": "PUSH",
      "body": [
        "Set bits at index 1 and index 4 to 1.",
        "Bit array is now: [0, 1, 0, 0, 1, 0, 0, 0]. \"cat\" is recorded."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            1,
            4
          ],
          "label": "bits[1]=1, bits[4]=1"
        }
      },
      "insightValues": [
        {
          "label": "Bit 1",
          "value": "1",
          "highlight": true
        },
        {
          "label": "Bit 4",
          "value": "1",
          "highlight": true
        },
        {
          "label": "Bits Set",
          "value": "2 / 8"
        }
      ]
    },
    {
      "id": "bf-query-cat",
      "title": "contains(\"cat\"): Both Bits are 1",
      "tag": "VISIT",
      "body": [
        "Query contains(\"cat\"). Inspect bits[1] and bits[4].",
        "Both bits are 1! Output: true (\"cat\" is POSSIBLY in set)."
      ],
      "pseudoLines": [
        10,
        11,
        12,
        13
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            1,
            4
          ],
          "label": "both bits == 1 -> POSSIBLY YES"
        }
      },
      "insightValues": [
        {
          "label": "Bit 1",
          "value": "1 (match)"
        },
        {
          "label": "Bit 4",
          "value": "1 (match)"
        },
        {
          "label": "Verdict",
          "value": "POSSIBLY IN SET",
          "highlight": true
        }
      ]
    },
    {
      "id": "bf-query-dog-hash",
      "title": "contains(\"dog\"): Compute Hashes",
      "tag": "VISIT",
      "body": [
        "Query contains(\"dog\"). Compute hashes:",
        "h1(\"dog\") % 8 = 1. h2(\"dog\") % 8 = 3."
      ],
      "pseudoLines": [
        10,
        11
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            1,
            3
          ],
          "label": "check index 1 and 3"
        }
      },
      "insightValues": [
        {
          "label": "Query Item",
          "value": "\"dog\""
        },
        {
          "label": "h1 index",
          "value": "1"
        },
        {
          "label": "h2 index",
          "value": "3"
        }
      ]
    },
    {
      "id": "bf-query-dog-check",
      "title": "Inspect Bits: Bit 3 is 0!",
      "tag": "COMPARE",
      "body": [
        "Check bit 1: value is 1.",
        "Check bit 3: value is 0! Because bit 3 is 0, \"dog\" could NEVER have been added to this filter."
      ],
      "pseudoLines": [
        12
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            3
          ],
          "label": "bit 3 is 0 -> DEFINITELY NO"
        }
      },
      "insightValues": [
        {
          "label": "Bit 3 Value",
          "value": "0",
          "highlight": true
        },
        {
          "label": "Contradiction",
          "value": "If present, bit 3 would be 1"
        }
      ]
    },
    {
      "id": "bf-dog-verdict",
      "title": "Verdict: 100% Definitely NOT in Set",
      "tag": "FOUND",
      "body": [
        "Return false. We are 100% mathematically certain that \"dog\" is NOT in the set.",
        "This allows databases (e.g. Cassandra, RocksDB) to bypass expensive disk reads when a key is absent."
      ],
      "pseudoLines": [
        12
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            3
          ],
          "label": "Result: false"
        }
      },
      "insightValues": [
        {
          "label": "Return Value",
          "value": "false",
          "highlight": true
        },
        {
          "label": "Certainty",
          "value": "100% Guaranteed Absent"
        }
      ]
    },
    {
      "id": "bf-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Bloom filters execute lookups and inserts in O(k) time and require only ~10 bits per item for a 1% false positive rate.",
        "Common Pitfall: Attempting to delete items. Clearing a bit from 1 to 0 could erase bits shared by other items, creating false negatives. Counting Bloom filters use counters instead of bits to support deletion."
      ],
      "pseudoLines": [
        5,
        10,
        12,
        13
      ],
      "diagramState": {
        "type": "bitrow",
        "data": {
          "bits": [
            0,
            1,
            0,
            0,
            1,
            0,
            0,
            0
          ],
          "highlighted": [
            1,
            4
          ],
          "label": "Final Bloom Filter"
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(k) constant",
          "highlight": true
        },
        {
          "label": "Space per item",
          "value": "~10 bits (for 1% FPR)"
        },
        {
          "label": "Deletion Supported?",
          "value": "No (use Counting Filter)"
        }
      ]
    }
  ]
};

export default lesson;
