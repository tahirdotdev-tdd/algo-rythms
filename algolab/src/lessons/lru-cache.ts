import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "lru-cache",
  "chapterId": 3,
  "lessonIdx": 6,
  "totalInChapter": 6,
  "title": "LRU Cache",
  "insightLabel": "Cache State & Evictions",
  "pseudocode": [
    "class LRUCache:",
    "    map = new HashMap()     // key -> Node",
    "    head, tail = new Nodes() // dummy DLL bounds",
    "",
    "    get(key):",
    "        if key not in map: return -1",
    "        node = map.get(key)",
    "        moveToHead(node)     // mark MRU",
    "        return node.val",
    "",
    "    put(key, val):",
    "        if key in map: remove(map[key])",
    "        else if map.size == capacity:",
    "            evictLRU()       // remove tail.prev",
    "        insertAtHead(new Node(key, val))"
  ],
  "steps": [
    {
      "id": "lru-setup",
      "title": "Goal & Architecture: O(1) Get and Put",
      "tag": "SETUP",
      "body": [
        "An LRU (Least Recently Used) cache discards the least recently accessed items first when capacity is exceeded.",
        "To achieve O(1) get and O(1) put, we pair a Hash Map (for O(1) key-to-node lookup) with a Doubly Linked List (for O(1) node detachment and insertion at the MRU head).",
        "We set capacity = 2 and start with an empty cache bounded by dummy head and tail."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            1
          ],
          "pointers": [
            {
              "nodeIdx": 0,
              "label": "dummy head (MRU)"
            },
            {
              "nodeIdx": 1,
              "label": "dummy tail (LRU)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Capacity",
          "value": "2"
        },
        {
          "label": "Size",
          "value": "0"
        },
        {
          "label": "MRU Position",
          "value": "Right after HEAD"
        },
        {
          "label": "LRU Position",
          "value": "Right before TAIL"
        }
      ]
    },
    {
      "id": "lru-put-1",
      "title": "put(1, A): Insert at Head (MRU)",
      "tag": "PUSH",
      "body": [
        "Call put(1, A). Node(1:A) is inserted immediately after dummy HEAD.",
        "The hash map records key 1 -> Node(1:A). Current size = 1, capacity = 2."
      ],
      "pseudoLines": [
        11,
        14
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "1:A",
              "next": 2
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "nodeIdx": 1,
              "label": "MRU (1:A)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cached Keys",
          "value": "[1]"
        },
        {
          "label": "Size / Cap",
          "value": "1 / 2"
        },
        {
          "label": "Most Recent",
          "value": "1:A"
        }
      ]
    },
    {
      "id": "lru-put-2",
      "title": "put(2, B): Insert at Head (MRU)",
      "tag": "PUSH",
      "body": [
        "Call put(2, B). Node(2:B) is inserted at MRU right after HEAD.",
        "Order is now: HEAD <-> 2:B <-> 1:A <-> TAIL. Cache is now full (size = 2)."
      ],
      "pseudoLines": [
        11,
        14
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "2:B",
              "next": 2
            },
            {
              "val": "1:A",
              "next": 3
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "nodeIdx": 1,
              "label": "MRU (2:B)"
            },
            {
              "nodeIdx": 2,
              "label": "LRU (1:A)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cached Keys",
          "value": "[2, 1]"
        },
        {
          "label": "Size / Cap",
          "value": "2 / 2 (Full)",
          "highlight": true
        },
        {
          "label": "LRU Candidate",
          "value": "1:A (near TAIL)"
        }
      ]
    },
    {
      "id": "lru-get-1",
      "title": "get(1): O(1) Lookup & Refresh MRU",
      "tag": "VISIT",
      "body": [
        "Call get(1). The hash map locates Node(1:A) in O(1) time without list traversal.",
        "Because key 1 was accessed, it is no longer the least recently used! It must be moved to the MRU position."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "2:B",
              "next": 2
            },
            {
              "val": "1:A",
              "next": 3
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "nodeIdx": 2,
              "label": "accessed (1:A)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "get(1) Result",
          "value": "'A' (O(1))"
        },
        {
          "label": "Action",
          "value": "Move 1:A to MRU"
        }
      ]
    },
    {
      "id": "lru-move-mru",
      "title": "Promote 1:A to MRU Head",
      "tag": "MOVE",
      "body": [
        "Detach Node(1:A) from before TAIL in O(1) and reinsert right after HEAD.",
        "Order becomes: HEAD <-> 1:A <-> 2:B <-> TAIL. Now Node(2:B) has become the LRU node!"
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "1:A",
              "next": 2
            },
            {
              "val": "2:B",
              "next": 3
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "nodeIdx": 1,
              "label": "new MRU (1:A)"
            },
            {
              "nodeIdx": 2,
              "label": "new LRU (2:B)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "MRU",
          "value": "1:A"
        },
        {
          "label": "LRU",
          "value": "2:B (Next to be evicted)",
          "highlight": true
        }
      ]
    },
    {
      "id": "lru-put-3-evict",
      "title": "put(3, C): Cache Full -> Evict LRU (2:B)",
      "tag": "POP",
      "body": [
        "Call put(3, C). The cache is full (size 2 == capacity 2).",
        "We evict the least recently used node right before TAIL: Node(2:B). Remove key 2 from hash map and delete Node(2:B) from the DLL."
      ],
      "pseudoLines": [
        12,
        13
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "1:A",
              "next": 2
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "nodeIdx": 1,
              "label": "2:B evicted"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Evicted Key",
          "value": "2 (was LRU)",
          "highlight": true
        },
        {
          "label": "Size",
          "value": "1 slot freed"
        }
      ]
    },
    {
      "id": "lru-put-3-insert",
      "title": "Insert 3:C at MRU Head",
      "tag": "PUSH",
      "body": [
        "Insert new Node(3:C) right after HEAD and store key 3 in hash map.",
        "Final cache state: HEAD <-> 3:C <-> 1:A <-> TAIL. Size = 2."
      ],
      "pseudoLines": [
        14
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "3:C",
              "next": 2
            },
            {
              "val": "1:A",
              "next": 3
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "nodeIdx": 1,
              "label": "MRU (3:C)"
            },
            {
              "nodeIdx": 2,
              "label": "LRU (1:A)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Cached Keys",
          "value": "[3, 1]"
        },
        {
          "label": "Size / Cap",
          "value": "2 / 2"
        },
        {
          "label": "MRU",
          "value": "3:C"
        },
        {
          "label": "LRU",
          "value": "1:A"
        }
      ]
    },
    {
      "id": "lru-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "By combining a Hash Map with a Doubly Linked List, both get() and put() execute in strictly O(1) time with O(capacity) space.",
        "Common Pitfall: Forgetting to remove the evicted key from the hash map when removing the node from the linked list, causing memory leaks and phantom key lookups."
      ],
      "pseudoLines": [
        5,
        6,
        8,
        12,
        13,
        14
      ],
      "diagramState": {
        "type": "linkedlist",
        "data": {
          "nodes": [
            {
              "val": "HEAD",
              "next": 1
            },
            {
              "val": "3:C",
              "next": 2
            },
            {
              "val": "1:A",
              "next": 3
            },
            {
              "val": "TAIL",
              "next": null
            }
          ],
          "isDoubly": true,
          "highlighted": [
            0,
            1,
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "get(key) Time",
          "value": "O(1) strictly",
          "highlight": true
        },
        {
          "label": "put(key, val) Time",
          "value": "O(1) strictly",
          "highlight": true
        },
        {
          "label": "Space Complexity",
          "value": "O(capacity)"
        }
      ]
    }
  ]
};

export default lesson;
