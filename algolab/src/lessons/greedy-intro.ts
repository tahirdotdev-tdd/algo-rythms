import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "greedy-intro",
  "chapterId": 10,
  "lessonIdx": 1,
  "totalInChapter": 3,
  "title": "Greedy Introduction",
  "insightLabel": "Greedy Choice Property",
  "pseudocode": [
    "function greedyChange(coins, amount):",
    "    coins.sortDescending()",
    "    result = []",
    "    for coin in coins:",
    "        while amount >= coin:",
    "            result.push(coin)",
    "            amount -= coin",
    "    return result"
  ],
  "steps": [
    {
      "id": "gi-goal",
      "title": "Goal & Sample Input: Make Change for 41¢",
      "tag": "SETUP",
      "body": [
        "A greedy algorithm builds a solution piece by piece, always choosing the immediate next option that offers the highest local benefit, without ever backtracking.",
        "Consider making change for 41¢ using canonical US coin denominations: [25¢, 10¢, 5¢, 1¢]. Our goal is to minimize the total count of coins returned."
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
            25,
            10,
            5,
            1
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "coin"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Amount",
          "value": "41¢"
        },
        {
          "label": "Remaining",
          "value": "41¢"
        },
        {
          "label": "Coins Picked",
          "value": "[]"
        }
      ]
    },
    {
      "id": "gi-pick-25",
      "title": "Greedy Pick 1: Quarter (25¢)",
      "tag": "COMPARE",
      "body": [
        "We examine the largest coin denomination: 25¢. Since 41¢ >= 25¢, the locally optimal choice is to select a quarter.",
        "We add 25¢ to our result and deduct 25¢ from the remaining amount: 41 - 25 = 16¢."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            25,
            10,
            5,
            1
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "picked 25¢"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Amount",
          "value": "41¢"
        },
        {
          "label": "Remaining",
          "value": "16¢",
          "highlight": true
        },
        {
          "label": "Coins Picked",
          "value": "[25¢]"
        }
      ]
    },
    {
      "id": "gi-pick-10",
      "title": "Greedy Pick 2: Dime (10¢)",
      "tag": "COMPARE",
      "body": [
        "We check 25¢ again: 16¢ < 25¢, so we advance to the next denomination: 10¢.",
        "Since 16¢ >= 10¢, we take a dime! Deduct 10¢: 16 - 10 = 6¢ remaining."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            25,
            10,
            5,
            1
          ],
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "picked 10¢"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Amount",
          "value": "41¢"
        },
        {
          "label": "Remaining",
          "value": "6¢",
          "highlight": true
        },
        {
          "label": "Coins Picked",
          "value": "[25¢, 10¢]"
        }
      ]
    },
    {
      "id": "gi-pick-5",
      "title": "Greedy Pick 3: Nickel (5¢)",
      "tag": "COMPARE",
      "body": [
        "Checking 10¢ again: 6¢ < 10¢, so we advance to the 5¢ nickel.",
        "Since 6¢ >= 5¢, we greedily pick the 5¢ coin. Remaining amount: 6 - 5 = 1¢."
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            25,
            10,
            5,
            1
          ],
          "highlighted": [
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "picked 5¢"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Amount",
          "value": "41¢"
        },
        {
          "label": "Remaining",
          "value": "1¢",
          "highlight": true
        },
        {
          "label": "Coins Picked",
          "value": "[25¢, 10¢, 5¢]"
        }
      ]
    },
    {
      "id": "gi-pick-1",
      "title": "Greedy Pick 4: Penny (1¢)",
      "tag": "COMPARE",
      "body": [
        "Checking 5¢: 1¢ < 5¢, so we advance to the 1¢ penny.",
        "1¢ >= 1¢, so we take the penny. Remaining amount: 1 - 1 = 0¢. Target is satisfied!"
      ],
      "pseudoLines": [
        4,
        5,
        6,
        7
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            25,
            10,
            5,
            1
          ],
          "highlighted": [
            3
          ],
          "pointers": [
            {
              "index": 3,
              "label": "picked 1¢"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Target Amount",
          "value": "41¢"
        },
        {
          "label": "Remaining",
          "value": "0¢ (Done)",
          "highlight": true
        },
        {
          "label": "Coins Picked",
          "value": "[25¢, 10¢, 5¢, 1¢]"
        }
      ]
    },
    {
      "id": "gi-solution",
      "title": "Optimal Substructure Verified",
      "tag": "FOUND",
      "body": [
        "Total coins used: 4 ([25, 10, 5, 1]). Because canonical denominations exhibit the greedy-choice property, this locally optimal choice guarantees the global optimum.",
        "Optimal substructure means the optimal solution to the original problem contains optimal solutions to its subproblems (e.g. 16¢ subproblem is solved optimally with [10, 5, 1])."
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            25,
            10,
            5,
            1
          ],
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
          "label": "Coin Count",
          "value": "4 coins"
        },
        {
          "label": "Optimality",
          "value": "Guaranteed (Canonical)"
        }
      ]
    },
    {
      "id": "gi-pitfall",
      "title": "Complexity & Crucial Pitfall",
      "tag": "DONE",
      "body": [
        "Time Complexity: O(n log n) if coins need sorting, or O(amount / min_coin) in the worst case with O(1) auxiliary space.",
        "CRUCIAL PITFALL: Greedy fails for non-canonical coin systems! If coins are [25¢, 20¢, 1¢] and amount is 40¢, greedy chooses 25¢ + 15×1¢ = 16 coins, whereas the true global optimum is two 20¢ coins (2 coins). Always verify matroid or matroid-like greedy choice properties before using greedy!"
      ],
      "pseudoLines": [
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            25,
            20,
            1
          ],
          "highlighted": [
            1
          ],
          "pointers": [
            {
              "index": 1,
              "label": "DP optimal: 20+20"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(1)"
        },
        {
          "label": "When to Use DP",
          "value": "When greedy choice fails",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
