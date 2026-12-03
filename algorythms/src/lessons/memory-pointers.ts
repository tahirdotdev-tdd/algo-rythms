import type { LessonDef } from '../types';

const lesson: LessonDef = {
  "id": "memory-pointers",
  "chapterId": 1,
  "lessonIdx": 2,
  "totalInChapter": 4,
  "title": "Memory & Pointers",
  "insightLabel": "Register & RAM State",
  "pseudocode": [
    "// 1. Allocate 8-byte stack frame at 0x00..0x07",
    "byte memory[8];",
    "// 2. Assign integer value at cell 0x03",
    "int val = 42; // writes 42 to address 0x03",
    "// 3. Declare pointer pointing to address of val",
    "int* ptr = &val; // stores address 0x03 inside cell 0x07",
    "// 4. Dereference pointer to read value",
    "int readVal = *ptr; // loads 42 from 0x03",
    "// 5. Modify memory indirectly through pointer",
    "*ptr = 99; // overwrites cell 0x03 with 99",
    "// 6. Null pointer safety check",
    "ptr = NULL; // clears pointer to 0x00"
  ],
  "steps": [
    {
      "id": "mem-setup",
      "title": "Goal & Sample Input: 8-Byte Address Space",
      "tag": "SETUP",
      "body": [
        "Computer memory is a linear sequence of indexed byte cells. Every byte has an exact hexadecimal address, from 0x00 up to the limits of virtual memory.",
        "We examine an 8-byte contiguous block from address 0x00 through 0x07, initially cleared."
      ],
      "pseudoLines": [
        1,
        2
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x01",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x04",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0",
              "highlighted": false
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Address Range",
          "value": "0x00 - 0x07"
        },
        {
          "label": "Word Width",
          "value": "1 Byte"
        }
      ]
    },
    {
      "id": "mem-store",
      "title": "Storing a Value: int val = 42",
      "tag": "VISIT",
      "body": [
        "When you declare a variable like int val = 42, the compiler assigns it a specific address in memory — here, address 0x03.",
        "The CPU writes the binary value 42 into cell 0x03. The variable name \"val\" is simply a human-readable alias for memory address 0x03."
      ],
      "pseudoLines": [
        3,
        4
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x01",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "42",
              "highlighted": true
            },
            {
              "addr": "0x04",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0",
              "highlighted": false
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Variable",
          "value": "val"
        },
        {
          "label": "Address (&val)",
          "value": "0x03",
          "highlight": true
        },
        {
          "label": "Stored Value",
          "value": "42"
        }
      ]
    },
    {
      "id": "mem-pointer-decl",
      "title": "Creating a Pointer: int* ptr = &val",
      "tag": "MOVE",
      "body": [
        "A pointer is simply a variable whose stored value is the memory address of another variable.",
        "The address-of operator &val produces 0x03. We store 0x03 inside cell 0x07 as variable ptr. Notice the pointer arrow linking 0x07 directly to 0x03."
      ],
      "pseudoLines": [
        5,
        6
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x01",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "42",
              "highlighted": true
            },
            {
              "addr": "0x04",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0x03",
              "highlighted": false,
              "hasPointer": true
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Pointer Variable",
          "value": "ptr at 0x07"
        },
        {
          "label": "Pointer Value",
          "value": "0x03",
          "highlight": true
        },
        {
          "label": "Points To",
          "value": "val (0x03)"
        }
      ]
    },
    {
      "id": "mem-deref",
      "title": "Dereferencing: int readVal = *ptr",
      "tag": "VISIT",
      "body": [
        "The dereference operator *ptr tells the CPU: look up the address stored inside ptr (0x03), navigate there, and retrieve the value inside.",
        "The CPU reads address 0x03 and returns 42. Pointers allow functions to access and share data without making expensive copies."
      ],
      "pseudoLines": [
        7,
        8
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x01",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "42",
              "highlighted": true
            },
            {
              "addr": "0x04",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0x03",
              "highlighted": false,
              "hasPointer": true
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Dereference (*ptr)",
          "value": "42",
          "highlight": true
        },
        {
          "label": "Target Cell",
          "value": "0x03"
        },
        {
          "label": "Operation",
          "value": "Indirect Read"
        }
      ]
    },
    {
      "id": "mem-write",
      "title": "Indirect Mutation: *ptr = 99",
      "tag": "SWAP",
      "body": [
        "Assigning to *ptr modifies the target memory location directly. The CPU follows ptr to 0x03 and overwrites 42 with 99.",
        "Notice that val has now changed to 99, even though we wrote to *ptr. This indirect modification is the foundation of data structure manipulation."
      ],
      "pseudoLines": [
        9,
        10
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x01",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "99",
              "highlighted": true
            },
            {
              "addr": "0x04",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0x03",
              "highlighted": false,
              "hasPointer": true
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "New Value at 0x03",
          "value": "99",
          "highlight": true
        },
        {
          "label": "Original val",
          "value": "Mutated to 99"
        },
        {
          "label": "Pointer Target",
          "value": "Unchanged (0x03)"
        }
      ]
    },
    {
      "id": "mem-null",
      "title": "Null Pointer Safety: ptr = NULL",
      "tag": "MOVE",
      "body": [
        "A null pointer contains address 0x00 (or all zeros). It explicitly indicates that the pointer does not reference any valid object in memory.",
        "Attempting to dereference a null pointer (*NULL) triggers a segmentation fault or NullPointerException, crashing the process to prevent memory corruption."
      ],
      "pseudoLines": [
        11,
        12
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "NULL",
              "highlighted": true
            },
            {
              "addr": "0x01",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "99",
              "highlighted": false
            },
            {
              "addr": "0x04",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0x00",
              "highlighted": false
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "ptr Stored Value",
          "value": "0x00 (NULL)",
          "highlight": true
        },
        {
          "label": "Target Object",
          "value": "None"
        },
        {
          "label": "Deref Safety",
          "value": "Guard with if (ptr != NULL)"
        }
      ]
    },
    {
      "id": "mem-stack-heap",
      "title": "Stack vs Heap Allocation",
      "tag": "COMPARE",
      "body": [
        "Stack memory is fast and automatically managed (LIFO); variables are freed as soon as their enclosing function returns.",
        "Heap memory is dynamically allocated with malloc() or new. It persists until explicitly freed with free() or collected by the garbage collector."
      ],
      "pseudoLines": [
        1,
        12
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "heap",
              "highlighted": false
            },
            {
              "addr": "0x01",
              "val": "heap",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "heap",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "99",
              "highlighted": true
            },
            {
              "addr": "0x04",
              "val": "stack",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "stack",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "stack",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0x03",
              "highlighted": false,
              "hasPointer": true
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Stack Speed",
          "value": "Extremely fast, LIFO"
        },
        {
          "label": "Heap Lifetime",
          "value": "Dynamic / Manual"
        },
        {
          "label": "Pointer Role",
          "value": "Bridges stack to heap"
        }
      ]
    },
    {
      "id": "mem-conclusion",
      "title": "Common Pitfalls & Summary",
      "tag": "DONE",
      "body": [
        "Dangling Pointers occur when memory is freed but a pointer still points to that address. Use-after-free bugs are a leading source of security vulnerabilities.",
        "Memory Leaks happen when heap memory is allocated but never freed, gradually consuming available system RAM."
      ],
      "pseudoLines": [
        12
      ],
      "diagramState": {
        "type": "memory",
        "data": {
          "cells": [
            {
              "addr": "0x00",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x01",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x02",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x03",
              "val": "42",
              "highlighted": false
            },
            {
              "addr": "0x04",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x05",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x06",
              "val": "0",
              "highlighted": false
            },
            {
              "addr": "0x07",
              "val": "0x03",
              "highlighted": false
            }
          ]
        }
      },
      "insightValues": [
        {
          "label": "Pointer Size",
          "value": "64-bit (8 bytes)"
        },
        {
          "label": "Dangling Guard",
          "value": "Set to NULL after free"
        },
        {
          "label": "Leak Guard",
          "value": "Always pair malloc/free",
          "highlight": true
        }
      ]
    }
  ]
};

export default lesson;
