import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "activity-selection",
  "chapterId": 10,
  "lessonIdx": 2,
  "totalInChapter": 3,
  "title": "Activity Selection",
  "insightLabel": "Earliest Finish Time Heuristic",
  "pseudocode": [
    "function selectActivities(activities):",
    "    activities.sort((a, b) => a.finish - b.finish)",
    "    selected = [activities[0]]",
    "    lastFinish = activities[0].finish",
    "    for i from 1 to activities.length - 1:",
    "        if activities[i].start >= lastFinish:",
    "            selected.push(activities[i])",
    "            lastFinish = activities[i].finish",
    "    return selected"
  ],
  "steps": [
    {
      "id": "as-goal",
      "title": "Goal & Sample Input: 8 Competing Activities",
      "tag": "SETUP",
      "body": [
        "Given a set of activities with start and finish times, select the maximum number of mutually compatible activities that can be performed by a single person or resource.",
        "Activities sorted by finish time: [1,4], [3,5], [0,6], [5,7], [3,9], [5,9], [6,10], [8,11].",
        "Greedy strategy: always pick the activity that finishes earliest! This leaves the maximum remaining time available for subsequent activities."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,4]",
            "[3,5]",
            "[0,6]",
            "[5,7]",
            "[3,9]",
            "[5,9]",
            "[6,10]",
            "[8,11]"
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "earliest finish"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Total Activities",
          "value": "8"
        },
        {
          "label": "Sorted By",
          "value": "Finish Time"
        },
        {
          "label": "Selected",
          "value": "0"
        }
      ]
    },
    {
      "id": "as-select-1",
      "title": "Select Activity 0: [1, 4]",
      "tag": "VISIT",
      "body": [
        "Activity 0 [1, 4] finishes at time 4 — earliest of all activities. We greedily select it!",
        "We set lastFinish = 4. Any subsequent activity starting before time 4 will conflict and must be rejected."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,4]",
            "[3,5]",
            "[0,6]",
            "[5,7]",
            "[3,9]",
            "[5,9]",
            "[6,10]",
            "[8,11]"
          ],
          "highlighted": [
            0
          ],
          "pointers": [
            {
              "index": 0,
              "label": "selected (end: 4)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Last Finish Time",
          "value": "4",
          "highlight": true
        },
        {
          "label": "Selected",
          "value": "1: [1,4]"
        }
      ]
    },
    {
      "id": "as-reject-overlaps",
      "title": "Inspect & Reject Overlapping Activities",
      "tag": "COMPARE",
      "body": [
        "Inspect Activity 1 [3, 5]: start time 3 < lastFinish 4. CONFLICT! Rejected.",
        "Inspect Activity 2 [0, 6]: start time 0 < lastFinish 4. CONFLICT! Rejected.",
        "Both activities overlap with the scheduled interval [1, 4]."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,4]",
            "[3,5]",
            "[0,6]",
            "[5,7]",
            "[3,9]",
            "[5,9]",
            "[6,10]",
            "[8,11]"
          ],
          "highlighted": [
            1,
            2
          ],
          "pointers": [
            {
              "index": 2,
              "label": "start < 4: skip"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Last Finish Time",
          "value": "4"
        },
        {
          "label": "Rejected",
          "value": "[3,5], [0,6]"
        }
      ]
    },
    {
      "id": "as-select-2",
      "title": "Select Activity 3: [5, 7]",
      "tag": "VISIT",
      "body": [
        "Inspect Activity 3 [5, 7]: start time 5 >= lastFinish 4. Compatible! We greedily schedule Activity 3.",
        "Update lastFinish = 7. All future activities must start at or after time 7."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,4]",
            "[3,5]",
            "[0,6]",
            "[5,7]",
            "[3,9]",
            "[5,9]",
            "[6,10]",
            "[8,11]"
          ],
          "highlighted": [
            0,
            3
          ],
          "pointers": [
            {
              "index": 3,
              "label": "selected (end: 7)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Last Finish Time",
          "value": "7",
          "highlight": true
        },
        {
          "label": "Selected",
          "value": "2: [1,4], [5,7]"
        }
      ]
    },
    {
      "id": "as-reject-middle",
      "title": "Inspect Activities 4, 5, 6",
      "tag": "COMPARE",
      "body": [
        "Inspect Activity 4 [3, 9]: start 3 < 7 -> Conflict!",
        "Inspect Activity 5 [5, 9]: start 5 < 7 -> Conflict!",
        "Inspect Activity 6 [6, 10]: start 6 < 7 -> Conflict!",
        "All three overlap with [5, 7] and are skipped."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,4]",
            "[3,5]",
            "[0,6]",
            "[5,7]",
            "[3,9]",
            "[5,9]",
            "[6,10]",
            "[8,11]"
          ],
          "highlighted": [
            4,
            5,
            6
          ],
          "pointers": [
            {
              "index": 6,
              "label": "start < 7: skip"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Last Finish Time",
          "value": "7"
        },
        {
          "label": "Rejected",
          "value": "3, 4, 5, 6"
        }
      ]
    },
    {
      "id": "as-select-3",
      "title": "Select Activity 7: [8, 11]",
      "tag": "VISIT",
      "body": [
        "Inspect Activity 7 [8, 11]: start time 8 >= lastFinish 7. Compatible!",
        "We select Activity 7 and update lastFinish = 11. We have processed all activities in the list."
      ],
      "pseudoLines": [
        6,
        7,
        8
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,4]",
            "[3,5]",
            "[0,6]",
            "[5,7]",
            "[3,9]",
            "[5,9]",
            "[6,10]",
            "[8,11]"
          ],
          "highlighted": [
            0,
            3,
            7
          ],
          "pointers": [
            {
              "index": 7,
              "label": "selected (end: 11)"
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Last Finish Time",
          "value": "11"
        },
        {
          "label": "Selected Count",
          "value": "3 activities",
          "highlight": true
        }
      ]
    },
    {
      "id": "as-done",
      "title": "Result & Proof of Optimality",
      "tag": "DONE",
      "body": [
        "Final Schedule: 3 compatible activities: [1, 4], [5, 7], [8, 11].",
        "Proof sketch (Exchange Argument): Suppose another schedule S* has more activities. Let its first activity finish at f*. Since our greedy activity g finishes earliest (f_g <= f*), replacing the first activity of S* with g cannot introduce conflicts with the rest of S*. By induction, greedy is optimal.",
        "Complexity: O(n log n) time to sort by finish time, followed by O(n) scan. Space is O(1) auxiliary."
      ],
      "pseudoLines": [
        9
      ],
      "diagramState": {
        "type": "array",
        "data": {
          "values": [
            "[1,4]",
            "[3,5]",
            "[0,6]",
            "[5,7]",
            "[3,9]",
            "[5,9]",
            "[6,10]",
            "[8,11]"
          ],
          "highlighted": [
            0,
            3,
            7
          ]
        }
      },
      "insightValues": [
        {
          "label": "Time Complexity",
          "value": "O(n log n)"
        },
        {
          "label": "Space Complexity",
          "value": "O(1) aux"
        },
        {
          "label": "Optimality",
          "value": "Proven by exchange argument",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
