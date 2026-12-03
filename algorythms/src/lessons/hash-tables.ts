import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "hash-tables",
  "chapterId": 5,
  "lessonIdx": 1,
  "totalInChapter": 5,
  "title": "Hash Tables",
  "insightLabel": "Hash Modulo & Buckets",
  "pseudocode": [
    "class HashTable:",
    "    buckets = Array(capacity)",
    "",
    "    hash(key):",
    "        return hashCode(key) % capacity",
    "",
    "    put(key, val):",
    "        idx = hash(key)",
    "        buckets[idx] = (key, val)",
    "",
    "    get(key):",
    "        idx = hash(key)",
    "        return buckets[idx].val"
  ],
  "steps": [
    {
      "id": "ht-setup",
      "title": "Goal & Sample Input: O(1) Key-Value Mapping",
      "tag": "SETUP",
      "body": [
        "A Hash Table maps arbitrary keys to bucket indices using a hash function: index = hash(key) % capacity. This enables average O(1) lookups, insertions, and deletions.",
        "We operate on a 4-bucket table (capacity = 4) and insert \"cat\": 5, \"dog\": 9, and \"bird\": 3."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [],
            [],
            []
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "Capacity",
          "value": "4 buckets"
        },
        {
          "label": "Hash Formula",
          "value": "hash(key) % 4"
        },
        {
          "label": "Initial State",
          "value": "Empty table"
        }
      ]
    },
    {
      "id": "ht-insert-cat",
      "title": "put(\"cat\", 5): hash(\"cat\") % 4 = 0",
      "tag": "PUSH",
      "body": [
        "Call put(\"cat\", 5). Hash function evaluates hash(\"cat\") = 248.",
        "Bucket index = 248 % 4 = 0. Store (\"cat\", \"5\") in Bucket 0."
      ],
      "pseudoLines": [
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "cat",
                "value": "5"
              }
            ],
            [],
            [],
            []
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Key",
          "value": "\"cat\""
        },
        {
          "label": "Bucket Index",
          "value": "0",
          "highlight": true
        },
        {
          "label": "Load Factor",
          "value": "1 / 4 = 0.25"
        }
      ]
    },
    {
      "id": "ht-insert-dog",
      "title": "put(\"dog\", 9): hash(\"dog\") % 4 = 2",
      "tag": "PUSH",
      "body": [
        "Call put(\"dog\", 9). Hash function evaluates hash(\"dog\") = 174.",
        "Bucket index = 174 % 4 = 2. Store (\"dog\", \"9\") in Bucket 2."
      ],
      "pseudoLines": [
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "cat",
                "value": "5"
              }
            ],
            [],
            [
              {
                "key": "dog",
                "value": "9"
              }
            ],
            []
          ],
          "highlighted": [
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Key",
          "value": "\"dog\""
        },
        {
          "label": "Bucket Index",
          "value": "2",
          "highlight": true
        },
        {
          "label": "Load Factor",
          "value": "2 / 4 = 0.50"
        }
      ]
    },
    {
      "id": "ht-insert-bird",
      "title": "put(\"bird\", 3): hash(\"bird\") % 4 = 3",
      "tag": "PUSH",
      "body": [
        "Call put(\"bird\", 3). Hash function evaluates hash(\"bird\") = 311.",
        "Bucket index = 311 % 4 = 3. Store (\"bird\", \"3\") in Bucket 3."
      ],
      "pseudoLines": [
        7,
        8,
        9
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "cat",
                "value": "5"
              }
            ],
            [],
            [
              {
                "key": "dog",
                "value": "9"
              }
            ],
            [
              {
                "key": "bird",
                "value": "3"
              }
            ]
          ],
          "highlighted": [
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Key",
          "value": "\"bird\""
        },
        {
          "label": "Bucket Index",
          "value": "3",
          "highlight": true
        },
        {
          "label": "Load Factor",
          "value": "3 / 4 = 0.75"
        }
      ]
    },
    {
      "id": "ht-get-dog-hash",
      "title": "get(\"dog\"): Compute Hash Index in O(1)",
      "tag": "VISIT",
      "body": [
        "Call get(\"dog\"). Evaluate hash(\"dog\") % 4 = 2 in O(1) time.",
        "Jump directly to Bucket 2 without scanning Bucket 0, 1, or 3."
      ],
      "pseudoLines": [
        11,
        12
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "cat",
                "value": "5"
              }
            ],
            [],
            [
              {
                "key": "dog",
                "value": "9"
              }
            ],
            [
              {
                "key": "bird",
                "value": "3"
              }
            ]
          ],
          "highlighted": [
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Key",
          "value": "\"dog\""
        },
        {
          "label": "Direct Probe",
          "value": "Bucket 2"
        }
      ]
    },
    {
      "id": "ht-get-dog-match",
      "title": "Value Retrieved: Return 9",
      "tag": "FOUND",
      "body": [
        "Inspect Bucket 2: key matches \"dog\". Return value 9.",
        "Lookup completed in exactly 1 direct memory access (O(1))."
      ],
      "pseudoLines": [
        13
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "cat",
                "value": "5"
              }
            ],
            [],
            [
              {
                "key": "dog",
                "value": "9"
              }
            ],
            [
              {
                "key": "bird",
                "value": "3"
              }
            ]
          ],
          "highlighted": [
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Result",
          "value": "9",
          "highlight": true
        },
        {
          "label": "Comparisons",
          "value": "1"
        }
      ]
    },
    {
      "id": "ht-delete-cat",
      "title": "delete(\"cat\"): Clear Bucket 0",
      "tag": "POP",
      "body": [
        "Delete key \"cat\". Compute hash(\"cat\") % 4 = 0.",
        "Bucket 0 is cleared in O(1) time. Table size drops to 2."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [],
            [
              {
                "key": "dog",
                "value": "9"
              }
            ],
            [
              {
                "key": "bird",
                "value": "3"
              }
            ]
          ],
          "highlighted": [
            0
          ]
        }
      },
      "insightValues": [
        {
          "label": "Deleted",
          "value": "\"cat\""
        },
        {
          "label": "Bucket 0",
          "value": "Empty"
        },
        {
          "label": "New Load Factor",
          "value": "2 / 4 = 0.50"
        }
      ]
    },
    {
      "id": "ht-done",
      "title": "Result & Asymptotic Complexities",
      "tag": "DONE",
      "body": [
        "Hash tables achieve average O(1) insert, delete, and lookup times with O(n) space.",
        "Common Pitfall: Using a poorly distributed hash function that maps all keys to the same bucket index, degrading performance to O(n) linear search."
      ],
      "pseudoLines": [
        4,
        7,
        11
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [],
            [
              {
                "key": "dog",
                "value": "9"
              }
            ],
            [
              {
                "key": "bird",
                "value": "3"
              }
            ]
          ],
          "highlighted": [
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Average Lookup",
          "value": "O(1) time",
          "highlight": true
        },
        {
          "label": "Worst-case Lookup",
          "value": "O(n) time"
        },
        {
          "label": "Optimal Load Factor",
          "value": "0.70 to 0.75"
        }
      ]
    }
  ]
};

export default lesson;
