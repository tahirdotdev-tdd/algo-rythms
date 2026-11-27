import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "hash-collisions",
  "chapterId": 5,
  "lessonIdx": 2,
  "totalInChapter": 5,
  "title": "Hash Collisions",
  "insightLabel": "Separate Chaining State",
  "pseudocode": [
    "function insertChaining(key, val):",
    "    idx = hash(key) % capacity",
    "    chain = buckets[idx]",
    "    for node in chain:",
    "        if node.key == key: node.val = val; return",
    "    chain.append(new Node(key, val)) // collision resolution"
  ],
  "steps": [
    {
      "id": "hc-setup",
      "title": "Goal & Sample Input: Pigeonhole Collisions",
      "tag": "SETUP",
      "body": [
        "A collision occurs when two distinct keys yield the exact same bucket index: hash(k1) % m == hash(k2) % m.",
        "Separate Chaining resolves collisions by storing colliding elements in a linked list attached to each bucket slot."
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
          "label": "Table Buckets",
          "value": "4"
        },
        {
          "label": "Collision Technique",
          "value": "Separate Chaining"
        }
      ]
    },
    {
      "id": "hc-insert-apple",
      "title": "put(\"apple\", 4): Bucket 1",
      "tag": "PUSH",
      "body": [
        "Insert (\"apple\", 4). hash(\"apple\") % 4 = 1. Placed in Bucket 1."
      ],
      "pseudoLines": [
        2,
        6
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [
              {
                "key": "apple",
                "value": "4"
              }
            ],
            [],
            []
          ],
          "highlighted": [
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "Key",
          "value": "\"apple\""
        },
        {
          "label": "Bucket",
          "value": "1"
        }
      ]
    },
    {
      "id": "hc-insert-banana",
      "title": "put(\"banana\", 7): Bucket 2",
      "tag": "PUSH",
      "body": [
        "Insert (\"banana\", 7). hash(\"banana\") % 4 = 2. Placed in Bucket 2."
      ],
      "pseudoLines": [
        2,
        6
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [
              {
                "key": "apple",
                "value": "4"
              }
            ],
            [
              {
                "key": "banana",
                "value": "7"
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
          "value": "\"banana\""
        },
        {
          "label": "Bucket",
          "value": "2"
        }
      ]
    },
    {
      "id": "hc-collision-berry",
      "title": "put(\"berry\", 2): Collision at Bucket 2!",
      "tag": "COMPARE",
      "body": [
        "We insert (\"berry\", 2). The hash function evaluates hash(\"berry\") % 4 = 2.",
        "Bucket 2 is already occupied by \"banana\"! A collision occurs."
      ],
      "pseudoLines": [
        2,
        3,
        4
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [
              {
                "key": "apple",
                "value": "4"
              }
            ],
            [
              {
                "key": "banana",
                "value": "7"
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
          "label": "Incoming Key",
          "value": "\"berry\""
        },
        {
          "label": "Target Bucket",
          "value": "2 (Occupied!)",
          "highlight": true
        },
        {
          "label": "Collision Event",
          "value": "True"
        }
      ]
    },
    {
      "id": "hc-chain-append",
      "title": "Append to Chain: banana -> berry",
      "tag": "SWAP",
      "body": [
        "Instead of overwriting \"banana\", we append (\"berry\", 2) to the linked list in Bucket 2.",
        "Bucket 2 now holds chain: banana:7 -> berry:2."
      ],
      "pseudoLines": [
        6
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [
              {
                "key": "apple",
                "value": "4"
              }
            ],
            [
              {
                "key": "banana",
                "value": "7"
              },
              {
                "key": "berry",
                "value": "2"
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
          "label": "Bucket 2 Chain Length",
          "value": "2 nodes",
          "highlight": true
        },
        {
          "label": "Chain Order",
          "value": "banana -> berry"
        }
      ]
    },
    {
      "id": "hc-search-berry",
      "title": "Search \"berry\": Jump to Bucket 2 & Scan Chain",
      "tag": "VISIT",
      "body": [
        "Search for \"berry\". hash(\"berry\") % 4 = 2. Jump to Bucket 2.",
        "First node is \"banana\" (no match). Traverse to next node: \"berry\" (match!)."
      ],
      "pseudoLines": [
        3,
        4,
        5
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [
              {
                "key": "apple",
                "value": "4"
              }
            ],
            [
              {
                "key": "banana",
                "value": "7"
              },
              {
                "key": "berry",
                "value": "2"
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
          "label": "Probed Node 1",
          "value": "banana (skip)"
        },
        {
          "label": "Probed Node 2",
          "value": "berry (match)",
          "highlight": true
        }
      ]
    },
    {
      "id": "hc-found-berry",
      "title": "Match Confirmed: Return 2",
      "tag": "FOUND",
      "body": [
        "Return value 2. Even with a collision, the element was retrieved in O(1 + chain_length) time."
      ],
      "pseudoLines": [
        5
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [
              {
                "key": "apple",
                "value": "4"
              }
            ],
            [
              {
                "key": "banana",
                "value": "7"
              },
              {
                "key": "berry",
                "value": "2"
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
          "label": "Result",
          "value": "2",
          "highlight": true
        },
        {
          "label": "Hops",
          "value": "2 nodes"
        }
      ]
    },
    {
      "id": "hc-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Separate chaining gracefully absorbs collisions with average O(1 + α) time, where α = n/m is the load factor.",
        "Common Pitfall: Allowing the load factor α to grow well beyond 1.0 without rehashing into a larger table, which lengthens chains and turns O(1) lookups into slow O(n) scans."
      ],
      "pseudoLines": [
        1,
        2,
        6
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [],
            [
              {
                "key": "apple",
                "value": "4"
              }
            ],
            [
              {
                "key": "banana",
                "value": "7"
              },
              {
                "key": "berry",
                "value": "2"
              }
            ],
            []
          ],
          "highlighted": [
            1,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Average Lookup",
          "value": "O(1 + α) time",
          "highlight": true
        },
        {
          "label": "Worst-case",
          "value": "O(n) if all collide"
        },
        {
          "label": "Rehash Trigger",
          "value": "α > 0.75"
        }
      ]
    }
  ]
};

export default lesson;
