import type { Compare, TestCase } from "@/lib/codeHarness";

export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  topics: string[];
  description: string;
  examples: { input: string; output: string; explanation?: string }[];
  constraints: string[];
  fnName: string; // JavaScript function name
  pyName: string; // Python function name
  starter: { javascript: string; python: string };
  tests: TestCase[]; // tests with hidden: true are not shown to the user
  compare: Compare;
  hints: string[];
}

// Score for a problem = tests passed / total tests (visible + hidden). No AI involved.

export const PROBLEMS: Problem[] = [
  {
    "id": "two-sum",
    "title": "Two Sum",
    "difficulty": "Easy",
    "topics": [
      "Array",
      "Hash Map"
    ],
    "description": "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Exactly one valid answer exists, and you may not use the same element twice. The answer can be in any order.",
    "examples": [
      {
        "input": "nums = [2,7,11,15], target = 9",
        "output": "[0,1]",
        "explanation": "nums[0] + nums[1] == 9"
      },
      {
        "input": "nums = [3,2,4], target = 6",
        "output": "[1,2]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "Exactly one solution exists"
    ],
    "fnName": "twoSum",
    "pyName": "two_sum",
    "starter": {
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nfunction twoSum(nums, target) {\n  // Write your code here\n}\n",
      "python": "def two_sum(nums, target):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          [
            2,
            7,
            11,
            15
          ],
          9
        ],
        "expected": [
          0,
          1
        ]
      },
      {
        "args": [
          [
            3,
            2,
            4
          ],
          6
        ],
        "expected": [
          1,
          2
        ]
      },
      {
        "args": [
          [
            3,
            3
          ],
          6
        ],
        "expected": [
          0,
          1
        ]
      },
      {
        "args": [
          [
            -1,
            -2,
            -3,
            -4,
            -5
          ],
          -8
        ],
        "expected": [
          2,
          4
        ],
        "hidden": true
      },
      {
        "args": [
          [
            0,
            4,
            3,
            0
          ],
          0
        ],
        "expected": [
          0,
          3
        ],
        "hidden": true
      },
      {
        "args": [
          [
            1,
            5,
            9,
            14,
            20
          ],
          34
        ],
        "expected": [
          3,
          4
        ],
        "hidden": true
      },
      {
        "args": [
          [
            5,
            75,
            25
          ],
          100
        ],
        "expected": [
          1,
          2
        ],
        "hidden": true
      }
    ],
    "compare": "unordered",
    "hints": [
      "Brute force checks every pair in O(n²). Can you do it in one pass?",
      "For each number, what other number do you need? Store numbers you have already seen in a hash map."
    ]
  },
  {
    "id": "valid-parentheses",
    "title": "Valid Parentheses",
    "difficulty": "Easy",
    "topics": [
      "String",
      "Stack"
    ],
    "description": "Given a string `s` containing only the characters `()[]{}`, return `true` if the brackets are valid: every opening bracket is closed by the same type of bracket, and in the correct order.",
    "examples": [
      {
        "input": "s = \"()[]{}\"",
        "output": "true"
      },
      {
        "input": "s = \"(]\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length <= 10^4",
      "s consists only of ()[]{}"
    ],
    "fnName": "isValid",
    "pyName": "is_valid",
    "starter": {
      "javascript": "/**\n * @param {string} s\n * @return {boolean}\n */\nfunction isValid(s) {\n  // Write your code here\n}\n",
      "python": "def is_valid(s):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          "()"
        ],
        "expected": true
      },
      {
        "args": [
          "()[]{}"
        ],
        "expected": true
      },
      {
        "args": [
          "(]"
        ],
        "expected": false
      },
      {
        "args": [
          "([)]"
        ],
        "expected": false,
        "hidden": true
      },
      {
        "args": [
          "{[]}"
        ],
        "expected": true,
        "hidden": true
      },
      {
        "args": [
          "((("
        ],
        "expected": false,
        "hidden": true
      },
      {
        "args": [
          "]"
        ],
        "expected": false,
        "hidden": true
      },
      {
        "args": [
          "((()))"
        ],
        "expected": true,
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "The most recent opening bracket must be closed first. Which data structure behaves that way?",
      "Push opening brackets on a stack. On a closing bracket, the top of the stack must be its match. At the end the stack must be empty."
    ]
  },
  {
    "id": "valid-palindrome",
    "title": "Valid Palindrome",
    "difficulty": "Easy",
    "topics": [
      "String",
      "Two Pointers"
    ],
    "description": "A phrase is a palindrome if, after converting all letters to lowercase and removing every character that is not a letter or digit, it reads the same forwards and backwards. Given a string `s`, return `true` if it is a palindrome.",
    "examples": [
      {
        "input": "s = \"A man, a plan, a canal: Panama\"",
        "output": "true",
        "explanation": "\"amanaplanacanalpanama\" is a palindrome"
      },
      {
        "input": "s = \"race a car\"",
        "output": "false"
      }
    ],
    "constraints": [
      "1 <= s.length <= 2 * 10^5",
      "s consists of printable ASCII characters"
    ],
    "fnName": "isPalindrome",
    "pyName": "is_palindrome",
    "starter": {
      "javascript": "/**\n * @param {string} s\n * @return {boolean}\n */\nfunction isPalindrome(s) {\n  // Write your code here\n}\n",
      "python": "def is_palindrome(s):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          "A man, a plan, a canal: Panama"
        ],
        "expected": true
      },
      {
        "args": [
          "race a car"
        ],
        "expected": false
      },
      {
        "args": [
          " "
        ],
        "expected": true
      },
      {
        "args": [
          "0P"
        ],
        "expected": false,
        "hidden": true
      },
      {
        "args": [
          "No 'x' in Nixon"
        ],
        "expected": true,
        "hidden": true
      },
      {
        "args": [
          "ab_a"
        ],
        "expected": true,
        "hidden": true
      },
      {
        "args": [
          "abca"
        ],
        "expected": false,
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "Use two pointers, one from each end, moving inwards.",
      "Skip characters that are not letters or digits before comparing."
    ]
  },
  {
    "id": "maximum-subarray",
    "title": "Maximum Subarray",
    "difficulty": "Medium",
    "topics": [
      "Array",
      "Dynamic Programming"
    ],
    "description": "Given an integer array `nums`, find the contiguous subarray (containing at least one number) with the largest sum, and return that sum.",
    "examples": [
      {
        "input": "nums = [-2,1,-3,4,-1,2,1,-5,4]",
        "output": "6",
        "explanation": "[4,-1,2,1] has the largest sum 6"
      },
      {
        "input": "nums = [1]",
        "output": "1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^5",
      "-10^4 <= nums[i] <= 10^4"
    ],
    "fnName": "maxSubArray",
    "pyName": "max_sub_array",
    "starter": {
      "javascript": "/**\n * @param {number[]} nums\n * @return {number}\n */\nfunction maxSubArray(nums) {\n  // Write your code here\n}\n",
      "python": "def max_sub_array(nums):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          [
            -2,
            1,
            -3,
            4,
            -1,
            2,
            1,
            -5,
            4
          ]
        ],
        "expected": 6
      },
      {
        "args": [
          [
            1
          ]
        ],
        "expected": 1
      },
      {
        "args": [
          [
            5,
            4,
            -1,
            7,
            8
          ]
        ],
        "expected": 23
      },
      {
        "args": [
          [
            -1
          ]
        ],
        "expected": -1,
        "hidden": true
      },
      {
        "args": [
          [
            -3,
            -2,
            -1,
            -4
          ]
        ],
        "expected": -1,
        "hidden": true
      },
      {
        "args": [
          [
            8,
            -19,
            5,
            -4,
            20
          ]
        ],
        "expected": 21,
        "hidden": true
      },
      {
        "args": [
          [
            0,
            0,
            0
          ]
        ],
        "expected": 0,
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "Checking every subarray is O(n²) or worse.",
      "At each index decide: extend the running subarray, or start fresh at this element (Kadane's algorithm).",
      "Watch out for arrays where every number is negative."
    ]
  },
  {
    "id": "merge-intervals",
    "title": "Merge Intervals",
    "difficulty": "Medium",
    "topics": [
      "Array",
      "Sorting"
    ],
    "description": "Given an array of `intervals` where `intervals[i] = [start, end]`, merge all overlapping intervals and return the non-overlapping intervals sorted by start. Intervals that touch (like [1,4] and [4,5]) count as overlapping.",
    "examples": [
      {
        "input": "intervals = [[1,3],[2,6],[8,10],[15,18]]",
        "output": "[[1,6],[8,10],[15,18]]"
      },
      {
        "input": "intervals = [[1,4],[4,5]]",
        "output": "[[1,5]]"
      }
    ],
    "constraints": [
      "1 <= intervals.length <= 10^4",
      "0 <= start <= end <= 10^4"
    ],
    "fnName": "merge",
    "pyName": "merge",
    "starter": {
      "javascript": "/**\n * @param {number[][]} intervals\n * @return {number[][]}\n */\nfunction merge(intervals) {\n  // Write your code here\n}\n",
      "python": "def merge(intervals):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          [
            [
              1,
              3
            ],
            [
              2,
              6
            ],
            [
              8,
              10
            ],
            [
              15,
              18
            ]
          ]
        ],
        "expected": [
          [
            1,
            6
          ],
          [
            8,
            10
          ],
          [
            15,
            18
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              4
            ],
            [
              4,
              5
            ]
          ]
        ],
        "expected": [
          [
            1,
            5
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              4
            ],
            [
              0,
              4
            ]
          ]
        ],
        "expected": [
          [
            0,
            4
          ]
        ]
      },
      {
        "args": [
          [
            [
              1,
              4
            ],
            [
              2,
              3
            ]
          ]
        ],
        "expected": [
          [
            1,
            4
          ]
        ],
        "hidden": true
      },
      {
        "args": [
          [
            [
              2,
              3
            ],
            [
              4,
              5
            ],
            [
              6,
              7
            ],
            [
              8,
              9
            ],
            [
              1,
              10
            ]
          ]
        ],
        "expected": [
          [
            1,
            10
          ]
        ],
        "hidden": true
      },
      {
        "args": [
          [
            [
              1,
              4
            ],
            [
              0,
              0
            ]
          ]
        ],
        "expected": [
          [
            0,
            0
          ],
          [
            1,
            4
          ]
        ],
        "hidden": true
      },
      {
        "args": [
          [
            [
              5,
              6
            ],
            [
              1,
              2
            ]
          ]
        ],
        "expected": [
          [
            1,
            2
          ],
          [
            5,
            6
          ]
        ],
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "Sort the intervals by their start value first.",
      "Walk through them: if the current start is <= the last merged end, extend that end; otherwise begin a new interval."
    ]
  },
  {
    "id": "longest-substring",
    "title": "Longest Substring Without Repeating Characters",
    "difficulty": "Medium",
    "topics": [
      "String",
      "Sliding Window"
    ],
    "description": "Given a string `s`, return the length of the longest substring that contains no repeated characters.",
    "examples": [
      {
        "input": "s = \"abcabcbb\"",
        "output": "3",
        "explanation": "\"abc\" has length 3"
      },
      {
        "input": "s = \"bbbbb\"",
        "output": "1"
      }
    ],
    "constraints": [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces"
    ],
    "fnName": "lengthOfLongestSubstring",
    "pyName": "length_of_longest_substring",
    "starter": {
      "javascript": "/**\n * @param {string} s\n * @return {number}\n */\nfunction lengthOfLongestSubstring(s) {\n  // Write your code here\n}\n",
      "python": "def length_of_longest_substring(s):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          "abcabcbb"
        ],
        "expected": 3
      },
      {
        "args": [
          "bbbbb"
        ],
        "expected": 1
      },
      {
        "args": [
          "pwwkew"
        ],
        "expected": 3
      },
      {
        "args": [
          ""
        ],
        "expected": 0,
        "hidden": true
      },
      {
        "args": [
          "dvdf"
        ],
        "expected": 3,
        "hidden": true
      },
      {
        "args": [
          "abba"
        ],
        "expected": 2,
        "hidden": true
      },
      {
        "args": [
          "tmmzuxt"
        ],
        "expected": 5,
        "hidden": true
      },
      {
        "args": [
          " "
        ],
        "expected": 1,
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "Use a sliding window with a left and right pointer.",
      "Remember the last index where each character was seen. When you meet a repeat inside the window, move the left pointer just past it.",
      "Be careful with cases like \"abba\": the left pointer must never move backwards."
    ]
  },
  {
    "id": "binary-search",
    "title": "Binary Search",
    "difficulty": "Easy",
    "topics": [
      "Array",
      "Binary Search"
    ],
    "description": "Given a sorted array of distinct integers `nums` and an integer `target`, return the index of `target` in `nums`, or `-1` if it is not present. Your solution must run in O(log n) time.",
    "examples": [
      {
        "input": "nums = [-1,0,3,5,9,12], target = 9",
        "output": "4"
      },
      {
        "input": "nums = [-1,0,3,5,9,12], target = 2",
        "output": "-1"
      }
    ],
    "constraints": [
      "1 <= nums.length <= 10^4",
      "All integers in nums are unique and sorted ascending"
    ],
    "fnName": "search",
    "pyName": "search",
    "starter": {
      "javascript": "/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number}\n */\nfunction search(nums, target) {\n  // Write your code here\n}\n",
      "python": "def search(nums, target):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          [
            -1,
            0,
            3,
            5,
            9,
            12
          ],
          9
        ],
        "expected": 4
      },
      {
        "args": [
          [
            -1,
            0,
            3,
            5,
            9,
            12
          ],
          2
        ],
        "expected": -1
      },
      {
        "args": [
          [
            5
          ],
          5
        ],
        "expected": 0,
        "hidden": true
      },
      {
        "args": [
          [
            5
          ],
          -5
        ],
        "expected": -1,
        "hidden": true
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          7
        ],
        "expected": 6,
        "hidden": true
      },
      {
        "args": [
          [
            1,
            2,
            3,
            4,
            5,
            6,
            7
          ],
          1
        ],
        "expected": 0,
        "hidden": true
      },
      {
        "args": [
          [
            2,
            5
          ],
          5
        ],
        "expected": 1,
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "Keep a low and high pointer and check the middle element.",
      "If the middle is too small, search the right half; otherwise search the left half."
    ]
  },
  {
    "id": "group-anagrams",
    "title": "Group Anagrams",
    "difficulty": "Medium",
    "topics": [
      "String",
      "Hash Map",
      "Sorting"
    ],
    "description": "Given an array of strings `strs`, group the anagrams together. You can return the groups in any order, and the words inside a group in any order.",
    "examples": [
      {
        "input": "strs = [\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]",
        "output": "[[\"bat\"],[\"nat\",\"tan\"],[\"ate\",\"eat\",\"tea\"]]"
      },
      {
        "input": "strs = [\"\"]",
        "output": "[[\"\"]]"
      }
    ],
    "constraints": [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] consists of lowercase English letters"
    ],
    "fnName": "groupAnagrams",
    "pyName": "group_anagrams",
    "starter": {
      "javascript": "/**\n * @param {string[]} strs\n * @return {string[][]}\n */\nfunction groupAnagrams(strs) {\n  // Write your code here\n}\n",
      "python": "def group_anagrams(strs):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          [
            "eat",
            "tea",
            "tan",
            "ate",
            "nat",
            "bat"
          ]
        ],
        "expected": [
          [
            "bat"
          ],
          [
            "nat",
            "tan"
          ],
          [
            "ate",
            "eat",
            "tea"
          ]
        ]
      },
      {
        "args": [
          [
            ""
          ]
        ],
        "expected": [
          [
            ""
          ]
        ]
      },
      {
        "args": [
          [
            "a"
          ]
        ],
        "expected": [
          [
            "a"
          ]
        ]
      },
      {
        "args": [
          [
            "abc",
            "bca",
            "cab",
            "xyz"
          ]
        ],
        "expected": [
          [
            "abc",
            "bca",
            "cab"
          ],
          [
            "xyz"
          ]
        ],
        "hidden": true
      },
      {
        "args": [
          [
            "ab",
            "ba",
            "ab"
          ]
        ],
        "expected": [
          [
            "ab",
            "ab",
            "ba"
          ]
        ],
        "hidden": true
      },
      {
        "args": [
          [
            "listen",
            "silent",
            "enlist",
            "google",
            "gogole"
          ]
        ],
        "expected": [
          [
            "listen",
            "silent",
            "enlist"
          ],
          [
            "google",
            "gogole"
          ]
        ],
        "hidden": true
      }
    ],
    "compare": "unordered-nested",
    "hints": [
      "Two words are anagrams if their sorted letters are identical.",
      "Use the sorted word as a key in a hash map, and collect the original words under that key."
    ]
  },
  {
    "id": "climbing-stairs",
    "title": "Climbing Stairs",
    "difficulty": "Easy",
    "topics": [
      "Dynamic Programming",
      "Math"
    ],
    "description": "You are climbing a staircase with `n` steps. Each time you can climb 1 or 2 steps. In how many distinct ways can you reach the top?",
    "examples": [
      {
        "input": "n = 2",
        "output": "2",
        "explanation": "1+1 or 2"
      },
      {
        "input": "n = 3",
        "output": "3",
        "explanation": "1+1+1, 1+2, 2+1"
      }
    ],
    "constraints": [
      "1 <= n <= 45"
    ],
    "fnName": "climbStairs",
    "pyName": "climb_stairs",
    "starter": {
      "javascript": "/**\n * @param {number} n\n * @return {number}\n */\nfunction climbStairs(n) {\n  // Write your code here\n}\n",
      "python": "def climb_stairs(n):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          2
        ],
        "expected": 2
      },
      {
        "args": [
          3
        ],
        "expected": 3
      },
      {
        "args": [
          5
        ],
        "expected": 8
      },
      {
        "args": [
          1
        ],
        "expected": 1,
        "hidden": true
      },
      {
        "args": [
          10
        ],
        "expected": 89,
        "hidden": true
      },
      {
        "args": [
          20
        ],
        "expected": 10946,
        "hidden": true
      },
      {
        "args": [
          38
        ],
        "expected": 63245986,
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "Think about the last step: you came from step n-1 or step n-2.",
      "ways(n) = ways(n-1) + ways(n-2). Plain recursion becomes too slow for n = 38, so remember earlier results or use a loop."
    ]
  },
  {
    "id": "product-except-self",
    "title": "Product of Array Except Self",
    "difficulty": "Medium",
    "topics": [
      "Array",
      "Prefix Sum"
    ],
    "description": "Given an integer array `nums`, return an array `answer` where `answer[i]` is the product of every element of `nums` except `nums[i]`. Do not use division, and aim for O(n) time.",
    "examples": [
      {
        "input": "nums = [1,2,3,4]",
        "output": "[24,12,8,6]"
      },
      {
        "input": "nums = [-1,1,0,-3,3]",
        "output": "[0,0,9,0,0]"
      }
    ],
    "constraints": [
      "2 <= nums.length <= 10^5",
      "-30 <= nums[i] <= 30"
    ],
    "fnName": "productExceptSelf",
    "pyName": "product_except_self",
    "starter": {
      "javascript": "/**\n * @param {number[]} nums\n * @return {number[]}\n */\nfunction productExceptSelf(nums) {\n  // Write your code here\n}\n",
      "python": "def product_except_self(nums):\n    # Write your code here\n    pass\n"
    },
    "tests": [
      {
        "args": [
          [
            1,
            2,
            3,
            4
          ]
        ],
        "expected": [
          24,
          12,
          8,
          6
        ]
      },
      {
        "args": [
          [
            -1,
            1,
            0,
            -3,
            3
          ]
        ],
        "expected": [
          0,
          0,
          9,
          0,
          0
        ]
      },
      {
        "args": [
          [
            2,
            3
          ]
        ],
        "expected": [
          3,
          2
        ]
      },
      {
        "args": [
          [
            1,
            1
          ]
        ],
        "expected": [
          1,
          1
        ],
        "hidden": true
      },
      {
        "args": [
          [
            0,
            0
          ]
        ],
        "expected": [
          0,
          0
        ],
        "hidden": true
      },
      {
        "args": [
          [
            5,
            0,
            2
          ]
        ],
        "expected": [
          0,
          10,
          0
        ],
        "hidden": true
      },
      {
        "args": [
          [
            -1,
            -2,
            -3
          ]
        ],
        "expected": [
          6,
          3,
          2
        ],
        "hidden": true
      }
    ],
    "compare": "exact",
    "hints": [
      "answer[i] = (product of everything to the left) * (product of everything to the right).",
      "Build the left products in one pass, then multiply by the right products in a second pass going backwards."
    ]
  }
];

export const getProblem = (id: string | undefined) => PROBLEMS.find((p) => p.id === id);
