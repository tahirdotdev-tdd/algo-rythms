import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "trie",
  "chapterId": 6,
  "lessonIdx": 5,
  "totalInChapter": 8,
  "title": "Trie",
  "insightLabel": "Trie Prefixes & Nodes",
  "pseudocode": [
    "class TrieNode:",
    "    children = HashMap() // char -> TrieNode",
    "    isEndOfWord = false",
    "",
    "function insert(word):",
    "    curr = root",
    "    for char in word:",
    "        if char not in curr.children: curr.children[char] = new TrieNode()",
    "        curr = curr.children[char]",
    "    curr.isEndOfWord = true"
  ],
  "steps": [
    {
      "id": "trie-setup",
      "title": "Goal & Sample Input: Prefix Tree Structure",
      "tag": "SETUP",
      "body": [
        "A Trie (Prefix Tree) stores strings where nodes along a path share common prefixes. Lookup time depends strictly on key length L, independent of total words n.",
        "We insert words \"CAT\", \"CAR\", and \"DOG\" into an empty Trie."
      ],
      "pseudoLines": [
        1,
        2,
        3
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "ROOT",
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
          "label": "Words to Insert",
          "value": "\"CAT\", \"CAR\", \"DOG\""
        },
        {
          "label": "Root Node",
          "value": "Empty prefix"
        }
      ]
    },
    {
      "id": "trie-insert-cat",
      "title": "insert(\"CAT\"): Create Branch C -> A -> T",
      "tag": "PUSH",
      "body": [
        "Insert \"CAT\": create nodes for 'C', then 'A', then 'T'.",
        "Mark node 'T' as isEndOfWord = true. Path ROOT -> C -> A -> T represents \"CAT\"."
      ],
      "pseudoLines": [
        5,
        6,
        7,
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "ROOT",
              "left": 1,
              "right": null
            },
            {
              "val": "C",
              "left": 2,
              "right": null
            },
            {
              "val": "A",
              "left": 3,
              "right": null
            },
            {
              "val": "T*",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Inserted Word",
          "value": "\"CAT\""
        },
        {
          "label": "End of Word",
          "value": "Node T*"
        }
      ]
    },
    {
      "id": "trie-insert-car",
      "title": "insert(\"CAR\"): Share Prefix \"CA\"",
      "tag": "PUSH",
      "body": [
        "Insert \"CAR\": 'C' and 'A' already exist in the trie!",
        "We reuse existing nodes C and A, branching only at 'R'. Node 'R' is marked as end-of-word."
      ],
      "pseudoLines": [
        7,
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "ROOT",
              "left": 1,
              "right": null
            },
            {
              "val": "C",
              "left": 2,
              "right": null
            },
            {
              "val": "A",
              "left": 3,
              "right": 4
            },
            {
              "val": "T*",
              "left": null,
              "right": null
            },
            {
              "val": "R*",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            4
          ]
        }
      },
      "insightValues": [
        {
          "label": "Shared Prefix",
          "value": "\"CA\"",
          "highlight": true
        },
        {
          "label": "Branches under A",
          "value": "T*, R*"
        }
      ]
    },
    {
      "id": "trie-insert-dog",
      "title": "insert(\"DOG\"): New Branch from Root",
      "tag": "PUSH",
      "body": [
        "Insert \"DOG\": 'D' does not exist under ROOT. Create new branch: D -> O -> G*.",
        "The Trie now stores all 3 words with shared prefix compression."
      ],
      "pseudoLines": [
        7,
        8,
        9,
        10
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "ROOT",
              "left": 1,
              "right": 5
            },
            {
              "val": "C",
              "left": 2,
              "right": null
            },
            {
              "val": "A",
              "left": 3,
              "right": 4
            },
            {
              "val": "T*",
              "left": null,
              "right": null
            },
            {
              "val": "R*",
              "left": null,
              "right": null
            },
            {
              "val": "D",
              "left": 6,
              "right": null
            },
            {
              "val": "O",
              "left": 7,
              "right": null
            },
            {
              "val": "G*",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            7
          ]
        }
      },
      "insightValues": [
        {
          "label": "Total Words",
          "value": "3 (\"CAT\", \"CAR\", \"DOG\")"
        },
        {
          "label": "Trie Branches",
          "value": "2 ('C', 'D')"
        }
      ]
    },
    {
      "id": "trie-search-word",
      "title": "search(\"CAT\"): Walk C -> A -> T (Valid Word)",
      "tag": "VISIT",
      "body": [
        "Search for \"CAT\": follow C -> A -> T. Node T has isEndOfWord = true.",
        "Result: true! Completed in 3 steps (word length L = 3)."
      ],
      "pseudoLines": [
        5,
        6,
        9
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "ROOT",
              "left": 1,
              "right": 5
            },
            {
              "val": "C",
              "left": 2,
              "right": null
            },
            {
              "val": "A",
              "left": 3,
              "right": 4
            },
            {
              "val": "T*",
              "left": null,
              "right": null
            },
            {
              "val": "R*",
              "left": null,
              "right": null
            },
            {
              "val": "D",
              "left": 6,
              "right": null
            },
            {
              "val": "O",
              "left": 7,
              "right": null
            },
            {
              "val": "G*",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            1,
            2,
            3
          ]
        }
      },
      "insightValues": [
        {
          "label": "Query",
          "value": "\"CAT\""
        },
        {
          "label": "Match Found",
          "value": "true",
          "highlight": true
        },
        {
          "label": "Steps",
          "value": "3 hops"
        }
      ]
    },
    {
      "id": "trie-prefix-search",
      "title": "startsWith(\"CA\"): Prefix Found!",
      "tag": "FOUND",
      "body": [
        "Autocomplete query: startsWith(\"CA\"). Follow C -> A.",
        "Node A exists. Therefore, at least one word starts with \"CA\" (both \"CAT\" and \"CAR\")."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "ROOT",
              "left": 1,
              "right": 5
            },
            {
              "val": "C",
              "left": 2,
              "right": null
            },
            {
              "val": "A",
              "left": 3,
              "right": 4
            },
            {
              "val": "T*",
              "left": null,
              "right": null
            },
            {
              "val": "R*",
              "left": null,
              "right": null
            },
            {
              "val": "D",
              "left": 6,
              "right": null
            },
            {
              "val": "O",
              "left": 7,
              "right": null
            },
            {
              "val": "G*",
              "left": null,
              "right": null
            }
          ],
          "highlighted": [
            1,
            2
          ]
        }
      },
      "insightValues": [
        {
          "label": "Prefix",
          "value": "\"CA\""
        },
        {
          "label": "Autocomplete Candidates",
          "value": "[\"CAT\", \"CAR\"]",
          "highlight": true
        }
      ]
    },
    {
      "id": "trie-done",
      "title": "Result & Complexity Analysis",
      "tag": "DONE",
      "body": [
        "Tries achieve O(L) search, insert, and prefix matching time, where L is the length of the string.",
        "Common Pitfall: High memory consumption when each node allocates an array of 26 pointers. Using HashMaps or Radix Trees (compressed edges) drastically reduces memory overhead."
      ],
      "pseudoLines": [
        1,
        5,
        10
      ],
      "diagramState": {
        "type": "tree",
        "data": {
          "nodes": [
            {
              "val": "ROOT",
              "left": 1,
              "right": 5
            },
            {
              "val": "C",
              "left": 2,
              "right": null
            },
            {
              "val": "A",
              "left": 3,
              "right": 4
            },
            {
              "val": "T*",
              "left": null,
              "right": null
            },
            {
              "val": "R*",
              "left": null,
              "right": null
            },
            {
              "val": "D",
              "left": 6,
              "right": null
            },
            {
              "val": "O",
              "left": 7,
              "right": null
            },
            {
              "val": "G*",
              "left": null,
              "right": null
            }
          ],
          "highlighted": []
        }
      },
      "insightValues": [
        {
          "label": "Search Time",
          "value": "O(L) word length",
          "highlight": true
        },
        {
          "label": "Prefix Search",
          "value": "O(P) prefix length",
          "highlight": true
        },
        {
          "label": "Primary Use Case",
          "value": "Autocomplete, IP routing"
        }
      ]
    }
  ]
};

export default lesson;
