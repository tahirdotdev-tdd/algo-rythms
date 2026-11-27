import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "consistent-hashing",
  "chapterId": 5,
  "lessonIdx": 5,
  "totalInChapter": 5,
  "title": "Consistent Hashing",
  "insightLabel": "Hash Ring Node Mapping",
  "pseudocode": [
    "class ConsistentHashRing:",
    "    nodes = sorted map of ring positions",
    "",
    "    addServer(server):",
    "        pos = hash(server.id) % RING_SIZE",
    "        nodes[pos] = server",
    "",
    "    getServer(key):",
    "        pos = hash(key) % RING_SIZE",
    "        // Clockwise walk to next server",
    "        idx = binarySearchNext(nodes.keys, pos)",
    "        return nodes[idx]"
  ],
  "steps": [
    {
      "id": "ch-setup",
      "title": "Goal & Sample Input: Distributed Sharding",
      "tag": "SETUP",
      "body": [
        "In distributed systems, naive modulo hashing key % N causes nearly 100% of keys to remap when a server joins or leaves. Consistent Hashing maps both keys and servers to a circular ring.",
        "We use a hash ring of 8 positions (0..7). Two servers: Server A (pos 2) and Server B (pos 6). Keys route clockwise to the first server encountered."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "Node A",
                "value": "pos 2"
              }
            ],
            [
              {
                "key": "Node B",
                "value": "pos 6"
              }
            ]
          ],
          "highlighted": [
            0,
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "Ring Positions",
          "value": "0 to 7"
        },
        {
          "label": "Server A",
          "value": "Position 2"
        },
        {
          "label": "Server B",
          "value": "Position 6"
        }
      ]
    },
    {
      "id": "ch-route-keys",
      "title": "Route Key 1 and Key 5 Clockwise",
      "tag": "VISIT",
      "body": [
        "Key 1 (pos 1): Walks clockwise to next server: Server A (pos 2). Key 1 is stored on Server A.",
        "Key 5 (pos 5): Walks clockwise to Server B (pos 6). Key 5 is stored on Server B."
      ],
      "pseudoLines": [
        8,
        9,
        10,
        11
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "Node A",
                "value": "pos 2"
              },
              {
                "key": "Key 1",
                "value": "pos 1"
              }
            ],
            [
              {
                "key": "Node B",
                "value": "pos 6"
              },
              {
                "key": "Key 5",
                "value": "pos 5"
              }
            ]
          ],
          "highlighted": [
            0,
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "Key 1 ->",
          "value": "Server A (pos 2)"
        },
        {
          "label": "Key 5 ->",
          "value": "Server B (pos 6)"
        }
      ]
    },
    {
      "id": "ch-wrap-around",
      "title": "Route Key 7: Clockwise Wrap Around",
      "tag": "PUSH",
      "body": [
        "Key 7 (pos 7): Walks clockwise past 7, wraps around past 0, and lands on Server A (pos 2).",
        "Server A now owns Key 1 and Key 7; Server B owns Key 5."
      ],
      "pseudoLines": [
        10,
        11
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "Node A",
                "value": "pos 2"
              },
              {
                "key": "Key 1",
                "value": "pos 1"
              },
              {
                "key": "Key 7",
                "value": "pos 7"
              }
            ],
            [
              {
                "key": "Node B",
                "value": "pos 6"
              },
              {
                "key": "Key 5",
                "value": "pos 5"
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
          "label": "Key 7 ->",
          "value": "Server A (pos 2 - wrapped)",
          "highlight": true
        },
        {
          "label": "Server A Keys",
          "value": "[Key 1, Key 7]"
        },
        {
          "label": "Server B Keys",
          "value": "[Key 5]"
        }
      ]
    },
    {
      "id": "ch-add-server-c",
      "title": "Scale Out: Add Server C at Position 4",
      "tag": "MOVE",
      "body": [
        "A new machine joins the cluster: Server C is placed at position 4.",
        "In naive hashing, all keys would remap. In Consistent Hashing, only keys in the interval (2..4] are affected."
      ],
      "pseudoLines": [
        4,
        5,
        6
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "Node A",
                "value": "pos 2"
              },
              {
                "key": "Key 1",
                "value": "pos 1"
              },
              {
                "key": "Key 7",
                "value": "pos 7"
              }
            ],
            [
              {
                "key": "Node C",
                "value": "pos 4"
              }
            ],
            [
              {
                "key": "Node B",
                "value": "pos 6"
              },
              {
                "key": "Key 5",
                "value": "pos 5"
              }
            ]
          ],
          "highlighted": [
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Server",
          "value": "Server C (pos 4)",
          "highlight": true
        },
        {
          "label": "Affected Range",
          "value": "Positions (2..4]"
        }
      ]
    },
    {
      "id": "ch-route-key-3",
      "title": "Route Key 3 to New Server C",
      "tag": "PUSH",
      "body": [
        "Suppose Key 3 (pos 3) exists. Previously it would have walked clockwise to Server B (pos 6).",
        "Now it encounters Server C (pos 4) first! Key 3 is assigned to Server C."
      ],
      "pseudoLines": [
        8,
        10,
        11
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "Node A",
                "value": "pos 2"
              },
              {
                "key": "Key 1",
                "value": "pos 1"
              },
              {
                "key": "Key 7",
                "value": "pos 7"
              }
            ],
            [
              {
                "key": "Node C",
                "value": "pos 4"
              },
              {
                "key": "Key 3",
                "value": "pos 3"
              }
            ],
            [
              {
                "key": "Node B",
                "value": "pos 6"
              },
              {
                "key": "Key 5",
                "value": "pos 5"
              }
            ]
          ],
          "highlighted": [
            1
          ]
        }
      },
      "insightValues": [
        {
          "label": "Key 3 ->",
          "value": "Server C (pos 4)",
          "highlight": true
        },
        {
          "label": "Migrated Keys",
          "value": "Only Key 3"
        }
      ]
    },
    {
      "id": "ch-zero-churn",
      "title": "Zero Churn on Unaffected Keys",
      "tag": "FOUND",
      "body": [
        "Crucial Observation: Key 1 and Key 7 stay on Server A. Key 5 stays on Server B.",
        "Exactly K/N keys remap on average (where K is total keys and N is number of servers), preventing network saturation."
      ],
      "pseudoLines": [
        10,
        11
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "Node A",
                "value": "pos 2"
              },
              {
                "key": "Key 1",
                "value": "pos 1"
              },
              {
                "key": "Key 7",
                "value": "pos 7"
              }
            ],
            [
              {
                "key": "Node C",
                "value": "pos 4"
              },
              {
                "key": "Key 3",
                "value": "pos 3"
              }
            ],
            [
              {
                "key": "Node B",
                "value": "pos 6"
              },
              {
                "key": "Key 5",
                "value": "pos 5"
              }
            ]
          ],
          "highlighted": [
            0,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Server A Unchanged",
          "value": "Key 1, Key 7"
        },
        {
          "label": "Server B Unchanged",
          "value": "Key 5"
        },
        {
          "label": "Key Migration Ratio",
          "value": "1 / 4 (25%)",
          "highlight": true
        }
      ]
    },
    {
      "id": "ch-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Consistent Hashing routes requests in O(log N) time using binary search on the ring positions, remeasuring only K/N keys when cluster topology changes.",
        "Common Pitfall: Non-uniform server distribution causes hotspots where one node gets overloaded. Virtual Nodes (replicating each server across 100-200 virtual positions) ensure balanced load distribution."
      ],
      "pseudoLines": [
        1,
        4,
        8,
        10
      ],
      "diagramState": {
        "type": "hashtable",
        "data": {
          "buckets": [
            [
              {
                "key": "Node A",
                "value": "pos 2"
              },
              {
                "key": "Key 1",
                "value": "pos 1"
              },
              {
                "key": "Key 7",
                "value": "pos 7"
              }
            ],
            [
              {
                "key": "Node C",
                "value": "pos 4"
              },
              {
                "key": "Key 3",
                "value": "pos 3"
              }
            ],
            [
              {
                "key": "Node B",
                "value": "pos 6"
              },
              {
                "key": "Key 5",
                "value": "pos 5"
              }
            ]
          ],
          "highlighted": [
            0,
            1,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Lookup Time",
          "value": "O(log N) binary search",
          "highlight": true
        },
        {
          "label": "Remapped Keys",
          "value": "K / N optimal"
        },
        {
          "label": "Hotspot Solution",
          "value": "Virtual Nodes (vnodes)"
        }
      ]
    }
  ]
};

export default lesson;
