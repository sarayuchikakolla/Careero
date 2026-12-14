// GENERATED FILE - do not edit by hand. Source: scripts/coding-bank (python3 scripts/coding-bank/emit.py).
export type Difficulty = "Easy" | "Medium" | "Hard";

export interface ProblemExample { input: string; output: string; explanation?: string }

/** What the browser needs to show a problem. Hidden test cases are NOT here - they live on the server. */
export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  category: string;
  topics: string[];
  description: string;
  inputFormat: string;
  outputFormat: string;
  constraints: string[];
  examples: ProblemExample[]; // the visible sample tests
  totalTests: number; // samples + hidden tests (used for the score)
  timeLimit: number; // seconds, for a C++-speed solution (slower languages get a multiplier)
  hints: string[];
}

export const PROBLEMS: Problem[] = [
 {
  "id": "even-or-odd",
  "title": "Even or Odd",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Conditionals"
  ],
  "description": "Given an integer `n`, print `Even` if it is even, otherwise print `Odd`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `Even` or `Odd`.",
  "constraints": [
   "-10^9 <= n <= 10^9"
  ],
  "examples": [
   {
    "input": "4",
    "output": "Even"
   },
   {
    "input": "-7",
    "output": "Odd",
    "explanation": "Negative numbers can be odd too."
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": [
   "Use the remainder operator `%`. Careful: in some languages `-7 % 2` is `-1`, not `1`."
  ]
 },
 {
  "id": "factorial",
  "title": "Factorial",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Loops"
  ],
  "description": "Print the factorial of `n` (`n! = 1 * 2 * ... * n`, and `0! = 1`).",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `n!`.",
  "constraints": [
   "0 <= n <= 20"
  ],
  "examples": [
   {
    "input": "5",
    "output": "120",
    "explanation": "5! = 120"
   },
   {
    "input": "0",
    "output": "1",
    "explanation": "0! is defined as 1."
   }
  ],
  "totalTests": 7,
  "timeLimit": 2,
  "hints": [
   "20! does not fit in a 32-bit integer. Use `long long` / `long` / 64-bit types."
  ]
 },
 {
  "id": "fibonacci-nth",
  "title": "Nth Fibonacci Number",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Loops",
   "DP"
  ],
  "description": "The Fibonacci sequence starts `F(0) = 0`, `F(1) = 1`, and `F(n) = F(n-1) + F(n-2)`. Print `F(n)`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `F(n)`.",
  "constraints": [
   "0 <= n <= 90"
  ],
  "examples": [
   {
    "input": "10",
    "output": "55",
    "explanation": "0 1 1 2 3 5 8 13 21 34 55"
   },
   {
    "input": "1",
    "output": "1"
   }
  ],
  "totalTests": 8,
  "timeLimit": 2,
  "hints": [
   "A plain recursive solution is far too slow for n = 90. Use a loop with two variables.",
   "F(90) needs a 64-bit integer."
  ]
 },
 {
  "id": "prime-check",
  "title": "Prime Number Check",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Number Theory"
  ],
  "description": "Print `Prime` if `n` is a prime number, otherwise print `Not Prime`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `Prime` or `Not Prime`.",
  "constraints": [
   "1 <= n <= 10^9"
  ],
  "examples": [
   {
    "input": "17",
    "output": "Prime"
   },
   {
    "input": "1",
    "output": "Not Prime",
    "explanation": "1 is not prime."
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "You only need to test divisors up to sqrt(n).",
   "Use `i * i <= n` and 64-bit arithmetic to avoid overflow."
  ]
 },
 {
  "id": "reverse-number",
  "title": "Reverse a Number",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Loops"
  ],
  "description": "Reverse the digits of integer `n`. Keep the sign. Leading zeros of the result are dropped (`1200` becomes `21`).",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the reversed number.",
  "constraints": [
   "-10^9 <= n <= 10^9"
  ],
  "examples": [
   {
    "input": "12345",
    "output": "54321"
   },
   {
    "input": "-120",
    "output": "-21",
    "explanation": "Sign is kept, leading zeros dropped: -21."
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": [
   "Repeatedly take `n % 10` and build `rev = rev * 10 + digit`."
  ]
 },
 {
  "id": "palindrome-number",
  "title": "Palindrome Number",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math"
  ],
  "description": "Print `Yes` if integer `n` reads the same forwards and backwards, otherwise `No`. Negative numbers are never palindromes.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "-10^9 <= n <= 10^9"
  ],
  "examples": [
   {
    "input": "121",
    "output": "Yes"
   },
   {
    "input": "-121",
    "output": "No",
    "explanation": "Reads 121- backwards, so it is not a palindrome."
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "armstrong-number",
  "title": "Armstrong Number",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math"
  ],
  "description": "A number is an Armstrong number if it equals the sum of its digits each raised to the power of the number of digits (e.g. `153 = 1^3 + 5^3 + 3^3`). Print `Yes` or `No`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "0 <= n <= 10^9"
  ],
  "examples": [
   {
    "input": "153",
    "output": "Yes"
   },
   {
    "input": "123",
    "output": "No"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "Count the digits first, then sum `digit^count`. Do the power with integer math (no floating point)."
  ]
 },
 {
  "id": "sum-of-digits",
  "title": "Sum of Digits",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Loops"
  ],
  "description": "Print the sum of the digits of `n`.",
  "inputFormat": "A single non-negative integer `n`.",
  "outputFormat": "Print the digit sum.",
  "constraints": [
   "0 <= n <= 10^18"
  ],
  "examples": [
   {
    "input": "12345",
    "output": "15",
    "explanation": "1+2+3+4+5 = 15"
   }
  ],
  "totalTests": 8,
  "timeLimit": 2,
  "hints": [
   "n can be as large as 10^18, so use a 64-bit integer (or read it as a string)."
  ]
 },
 {
  "id": "gcd-and-lcm",
  "title": "GCD and LCM",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Number Theory"
  ],
  "description": "Given two positive integers `a` and `b`, print their greatest common divisor and least common multiple.",
  "inputFormat": "Two integers `a` and `b` on one line.",
  "outputFormat": "Print `gcd lcm` separated by a space.",
  "constraints": [
   "1 <= a, b <= 10^9"
  ],
  "examples": [
   {
    "input": "12 18",
    "output": "6 36",
    "explanation": "gcd = 6, lcm = 36"
   }
  ],
  "totalTests": 9,
  "timeLimit": 2,
  "hints": [
   "Euclid: `gcd(a, b) = gcd(b, a % b)`.",
   "lcm = a / gcd * b. Divide first, and use 64-bit - the result can reach 10^18."
  ]
 },
 {
  "id": "count-vowels",
  "title": "Count Vowels",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Strings"
  ],
  "description": "Count the vowels (`a e i o u`, upper or lower case) in the given line of text.",
  "inputFormat": "One line of text (it may contain spaces and punctuation).",
  "outputFormat": "Print the number of vowels.",
  "constraints": [
   "1 <= length <= 1000"
  ],
  "examples": [
   {
    "input": "Hello World",
    "output": "3",
    "explanation": "e, o, o"
   },
   {
    "input": "rhythm",
    "output": "0",
    "explanation": "No vowels, so the answer is 0."
   }
  ],
  "totalTests": 9,
  "timeLimit": 2,
  "hints": [
   "Read the whole line (not just one word) - use `getline` / `readLine` / `input()`."
  ]
 },
 {
  "id": "leap-year",
  "title": "Leap Year",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Conditionals"
  ],
  "description": "A year is a leap year if it is divisible by 4, except century years, which must be divisible by 400. Print `Leap Year` or `Not a Leap Year`.",
  "inputFormat": "A single integer `year`.",
  "outputFormat": "Print `Leap Year` or `Not a Leap Year`.",
  "constraints": [
   "1 <= year <= 9999"
  ],
  "examples": [
   {
    "input": "2024",
    "output": "Leap Year"
   },
   {
    "input": "1900",
    "output": "Not a Leap Year",
    "explanation": "Divisible by 100 but not by 400."
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "fizzbuzz",
  "title": "FizzBuzz",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Loops",
   "Conditionals"
  ],
  "description": "For every number from 1 to `n` print on its own line: `FizzBuzz` if it is divisible by 3 and 5, `Fizz` if divisible by 3, `Buzz` if divisible by 5, otherwise the number itself.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `n` lines.",
  "constraints": [
   "1 <= n <= 1000"
  ],
  "examples": [
   {
    "input": "5",
    "output": "1\n2\nFizz\n4\nBuzz",
    "explanation": "1, 2, Fizz, 4, Buzz"
   }
  ],
  "totalTests": 7,
  "timeLimit": 2,
  "hints": [
   "Test divisibility by 15 (or by both 3 and 5) first."
  ]
 },
 {
  "id": "second-largest",
  "title": "Second Largest Element",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays"
  ],
  "description": "Print the second largest **distinct** value in the array, or `-1` if there is no such value.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the answer.",
  "constraints": [
   "1 <= n <= 10^5",
   "-10^9 <= a[i] <= 10^9"
  ],
  "examples": [
   {
    "input": "5\n10 5 8 20 20",
    "output": "10",
    "explanation": "Distinct values are 5, 8, 10, 20, so the answer is 10."
   },
   {
    "input": "3\n7 7 7",
    "output": "-1",
    "explanation": "Only one distinct value."
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "Track the largest and second largest in one pass, updating only on strictly greater values."
  ]
 },
 {
  "id": "pattern-right-triangle",
  "title": "Right Triangle Pattern",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Patterns",
   "Loops"
  ],
  "description": "Print a right-angled triangle of `*` with `n` rows. Row `i` has `i` stars.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `n` lines of stars.",
  "constraints": [
   "1 <= n <= 50"
  ],
  "examples": [
   {
    "input": "4",
    "output": "*\n**\n***\n****"
   }
  ],
  "totalTests": 6,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "pattern-pyramid",
  "title": "Star Pyramid Pattern",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Patterns",
   "Loops"
  ],
  "description": "Print a centred pyramid of `*` with `n` rows. Row `i` has `n - i` leading spaces followed by `2i - 1` stars. Do not print trailing spaces.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `n` lines.",
  "constraints": [
   "1 <= n <= 30"
  ],
  "examples": [
   {
    "input": "3",
    "output": "  *\n ***\n*****"
   }
  ],
  "totalTests": 7,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "power-of-two",
  "title": "Power of Two",
  "difficulty": "Easy",
  "category": "Bit Manipulation",
  "topics": [
   "Math",
   "Bit Manipulation"
  ],
  "description": "Print `Yes` if `n` is a power of two (1, 2, 4, 8, ...), otherwise `No`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "-10^18 <= n <= 10^18"
  ],
  "examples": [
   {
    "input": "16",
    "output": "Yes"
   },
   {
    "input": "18",
    "output": "No"
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": [
   "A power of two has exactly one set bit: `n > 0 && (n & (n - 1)) == 0`."
  ]
 },
 {
  "id": "binary-representation",
  "title": "Decimal to Binary",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math",
   "Bit Manipulation"
  ],
  "description": "Print the binary representation of the non-negative integer `n` (no leading zeros; `0` prints `0`).",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the binary string.",
  "constraints": [
   "0 <= n <= 10^18"
  ],
  "examples": [
   {
    "input": "10",
    "output": "1010",
    "explanation": "10 = 1010 in binary"
   },
   {
    "input": "0",
    "output": "0"
   }
  ],
  "totalTests": 9,
  "timeLimit": 2,
  "hints": [
   "Repeatedly divide by 2 and collect remainders, then reverse."
  ]
 },
 {
  "id": "count-primes",
  "title": "Count Primes (Sieve)",
  "difficulty": "Medium",
  "category": "Number Theory",
  "topics": [
   "Math",
   "Sieve"
  ],
  "description": "Print how many prime numbers are less than or equal to `n`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the count.",
  "constraints": [
   "1 <= n <= 10^6"
  ],
  "examples": [
   {
    "input": "10",
    "output": "4",
    "explanation": "2, 3, 5, 7"
   },
   {
    "input": "1",
    "output": "0"
   }
  ],
  "totalTests": 9,
  "timeLimit": 2,
  "hints": [
   "Checking every number separately is too slow. Use the Sieve of Eratosthenes."
  ]
 },
 {
  "id": "trailing-zeros-factorial",
  "title": "Trailing Zeros in Factorial",
  "difficulty": "Medium",
  "category": "Number Theory",
  "topics": [
   "Math"
  ],
  "description": "Print the number of trailing zeros in `n!` (do not compute the factorial).",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the count.",
  "constraints": [
   "0 <= n <= 10^18"
  ],
  "examples": [
   {
    "input": "5",
    "output": "1",
    "explanation": "5! = 120"
   },
   {
    "input": "100",
    "output": "24"
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": [
   "Every trailing zero comes from a factor pair 2 x 5, and 5s are the scarce ones.",
   "Answer = n/5 + n/25 + n/125 + ..."
  ]
 },
 {
  "id": "valid-palindrome",
  "title": "Valid Palindrome",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings",
   "Two Pointers"
  ],
  "description": "Ignoring case and every character that is not a letter or digit, check whether the text reads the same forwards and backwards. Print `Yes` or `No`. (If no letters/digits remain, the answer is `Yes`.)",
  "inputFormat": "One line of text.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= length <= 2 * 10^5",
   "Printable ASCII characters"
  ],
  "examples": [
   {
    "input": "A man, a plan, a canal: Panama",
    "output": "Yes"
   },
   {
    "input": "race a car",
    "output": "No"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Use two pointers from both ends, skipping characters that are not letters or digits."
  ]
 },
 {
  "id": "valid-anagram",
  "title": "Valid Anagram",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings",
   "Hash Map"
  ],
  "description": "Two strings are anagrams if one can be rearranged into the other. Print `Yes` if they are anagrams, otherwise `No`.",
  "inputFormat": "Line 1: string `s`. Line 2: string `t` (lowercase letters).",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= length <= 10^5"
  ],
  "examples": [
   {
    "input": "listen\nsilent",
    "output": "Yes"
   },
   {
    "input": "rat\ncar",
    "output": "No"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Count the frequency of each letter in both strings and compare the counts."
  ]
 },
 {
  "id": "reverse-words",
  "title": "Reverse Words in a Sentence",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings"
  ],
  "description": "Reverse the order of the words in the line. Words are separated by one or more spaces. Print the words in reverse order separated by a single space, with no leading or trailing spaces.",
  "inputFormat": "One line containing at least one word.",
  "outputFormat": "Print the result.",
  "constraints": [
   "1 <= length <= 10^4"
  ],
  "examples": [
   {
    "input": "the sky is blue",
    "output": "blue is sky the"
   },
   {
    "input": "  hello   world  ",
    "output": "world hello",
    "explanation": "Extra spaces are removed."
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": [
   "Split on whitespace, reverse the list, join with a single space."
  ]
 },
 {
  "id": "longest-substring-no-repeat",
  "title": "Longest Substring Without Repeating Characters",
  "difficulty": "Medium",
  "category": "Strings",
  "topics": [
   "Strings",
   "Sliding Window",
   "Hash Map"
  ],
  "description": "Find the length of the longest substring that contains no repeated character.",
  "inputFormat": "One line: the string `s` (no spaces).",
  "outputFormat": "Print the length.",
  "constraints": [
   "1 <= length <= 10^5"
  ],
  "examples": [
   {
    "input": "abcabcbb",
    "output": "3",
    "explanation": "\"abc\" has length 3."
   },
   {
    "input": "bbbbb",
    "output": "1"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Slide a window: keep each character's last position and move the left edge past a repeat."
  ]
 },
 {
  "id": "valid-parentheses",
  "title": "Valid Parentheses",
  "difficulty": "Easy",
  "category": "Stacks & Queues",
  "topics": [
   "Stack",
   "Strings"
  ],
  "description": "Given a string made only of `()[]{}`, print `Yes` if every bracket is closed by the same type in the correct order, otherwise `No`.",
  "inputFormat": "One line: the bracket string.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= length <= 10^4"
  ],
  "examples": [
   {
    "input": "()[]{}",
    "output": "Yes"
   },
   {
    "input": "(]",
    "output": "No"
   },
   {
    "input": "([{}])",
    "output": "Yes"
   }
  ],
  "totalTests": 20,
  "timeLimit": 2,
  "hints": [
   "Push opening brackets on a stack; on a closing bracket the top must be its partner."
  ]
 },
 {
  "id": "longest-common-prefix",
  "title": "Longest Common Prefix",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings"
  ],
  "description": "Print the longest prefix shared by all the words. If there is none, print `-1`.",
  "inputFormat": "Line 1: `n`. Line 2: `n` lowercase words separated by spaces.",
  "outputFormat": "Print the prefix or `-1`.",
  "constraints": [
   "1 <= n <= 200",
   "1 <= word length <= 100"
  ],
  "examples": [
   {
    "input": "3\nflower flow flight",
    "output": "fl",
    "explanation": "Common prefix is \"fl\"."
   },
   {
    "input": "3\ndog racecar car",
    "output": "-1"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "first-non-repeating-char",
  "title": "First Non-Repeating Character",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings",
   "Hash Map"
  ],
  "description": "Print the 0-based index of the first character that appears exactly once in the string, or `-1` if every character repeats.",
  "inputFormat": "One line of lowercase letters.",
  "outputFormat": "Print the index or `-1`.",
  "constraints": [
   "1 <= length <= 10^5"
  ],
  "examples": [
   {
    "input": "leetcode",
    "output": "0",
    "explanation": "\"l\" is first unique."
   },
   {
    "input": "aabb",
    "output": "-1"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "string-compression",
  "title": "Run-Length Encoding",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings"
  ],
  "description": "Compress the string by replacing each run of the same character by the character followed by the run length. A single character is also followed by `1`.",
  "inputFormat": "One line of lowercase letters.",
  "outputFormat": "Print the encoded string.",
  "constraints": [
   "1 <= length <= 10^5"
  ],
  "examples": [
   {
    "input": "aaabbc",
    "output": "a3b2c1",
    "explanation": "a3b2c1"
   },
   {
    "input": "abc",
    "output": "a1b1c1",
    "explanation": "a1b1c1"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "caesar-cipher",
  "title": "Caesar Cipher",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings",
   "Math"
  ],
  "description": "Shift every letter forward by `k` positions in the alphabet, wrapping around from `z` to `a`. Keep upper/lower case. Digits, spaces and punctuation stay unchanged.",
  "inputFormat": "Line 1: the text. Line 2: integer `k`.",
  "outputFormat": "Print the encrypted text.",
  "constraints": [
   "1 <= length <= 1000",
   "0 <= k <= 1000"
  ],
  "examples": [
   {
    "input": "Hello, World!\n3",
    "output": "Khoor, Zruog!",
    "explanation": "Khoor, Zruog!"
   },
   {
    "input": "xyz\n2",
    "output": "zab",
    "explanation": "Letters wrap around."
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "string-rotation",
  "title": "Check String Rotation",
  "difficulty": "Easy",
  "category": "Strings",
  "topics": [
   "Strings"
  ],
  "description": "Print `Yes` if the second string can be obtained by rotating the first one (moving some characters from the front to the back), otherwise `No`.",
  "inputFormat": "Line 1: string `a`. Line 2: string `b`.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= length <= 10^4"
  ],
  "examples": [
   {
    "input": "waterbottle\nerbottlewat",
    "output": "Yes"
   },
   {
    "input": "abc\nacb",
    "output": "No"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "longest-palindromic-substring",
  "title": "Longest Palindromic Substring",
  "difficulty": "Medium",
  "category": "Strings",
  "topics": [
   "Strings",
   "DP",
   "Two Pointers"
  ],
  "description": "Print the length of the longest contiguous substring that is a palindrome.",
  "inputFormat": "One line of lowercase letters.",
  "outputFormat": "Print the length.",
  "constraints": [
   "1 <= length <= 1000"
  ],
  "examples": [
   {
    "input": "babad",
    "output": "3",
    "explanation": "\"bab\" or \"aba\"."
   },
   {
    "input": "cbbd",
    "output": "2",
    "explanation": "\"bb\""
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Expand around every centre (one for odd length, one for even length)."
  ]
 },
 {
  "id": "two-sum",
  "title": "Two Sum",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Hash Map"
  ],
  "description": "Given an array and a target, find the two different positions `i < j` whose values add up to the target. Exactly one such pair exists. Print the indices (0-based).",
  "inputFormat": "Line 1: `n` and `target`. Line 2: `n` integers.",
  "outputFormat": "Print `i j` with `i < j`.",
  "constraints": [
   "2 <= n <= 10^4",
   "-10^9 <= a[i], target <= 10^9",
   "Exactly one valid pair exists"
  ],
  "examples": [
   {
    "input": "4 9\n2 7 11 15",
    "output": "0 1",
    "explanation": "a[0] + a[1] = 9"
   },
   {
    "input": "3 6\n3 2 4",
    "output": "1 2",
    "explanation": "a[1] + a[2] = 6"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "For each number, check whether `target - number` was seen before. A hash map makes this O(n)."
  ]
 },
 {
  "id": "maximum-subarray",
  "title": "Maximum Subarray Sum",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "DP",
   "Kadane"
  ],
  "description": "Find the contiguous, non-empty subarray with the largest sum and print that sum.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the maximum sum.",
  "constraints": [
   "1 <= n <= 10^5",
   "-10^4 <= a[i] <= 10^4"
  ],
  "examples": [
   {
    "input": "9\n-2 1 -3 4 -1 2 1 -5 4",
    "output": "6",
    "explanation": "[4, -1, 2, 1] = 6"
   },
   {
    "input": "3\n-3 -1 -2",
    "output": "-1",
    "explanation": "All negative: the best is -1."
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Kadane: `cur = max(x, cur + x)`, and keep the best `cur` seen. Start from the first element, not 0 (all numbers may be negative)."
  ]
 },
 {
  "id": "move-zeroes",
  "title": "Move Zeroes to End",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers"
  ],
  "description": "Move all `0`s to the end of the array while keeping the relative order of the non-zero elements. Print the resulting array.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the array, space separated.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "5\n0 1 0 3 12",
    "output": "1 3 12 0 0"
   },
   {
    "input": "1\n0",
    "output": "0"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "rotate-array",
  "title": "Rotate Array Right",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays"
  ],
  "description": "Rotate the array to the right by `k` steps and print it.",
  "inputFormat": "Line 1: `n` and `k`. Line 2: `n` integers.",
  "outputFormat": "Print the rotated array.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= k <= 10^9"
  ],
  "examples": [
   {
    "input": "7 3\n1 2 3 4 5 6 7",
    "output": "5 6 7 1 2 3 4",
    "explanation": "[5,6,7,1,2,3,4]"
   },
   {
    "input": "2 5\n-1 -100",
    "output": "-100 -1"
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Only `k % n` matters.",
   "The result is `a[-k:] + a[:-k]`."
  ]
 },
 {
  "id": "missing-number",
  "title": "Missing Number",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Math",
   "Bit Manipulation"
  ],
  "description": "An array holds `n` distinct numbers taken from `0..n`, so exactly one number is missing. Print it.",
  "inputFormat": "Line 1: `n`. Line 2: `n` distinct integers.",
  "outputFormat": "Print the missing number.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "3\n3 0 1",
    "output": "2",
    "explanation": "2 is missing."
   },
   {
    "input": "2\n0 1",
    "output": "2"
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": [
   "Expected sum of 0..n is `n(n+1)/2`; subtract the actual sum."
  ]
 },
 {
  "id": "majority-element",
  "title": "Majority Element",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Hash Map"
  ],
  "description": "An element that appears **more than n/2 times** always exists in the array. Print it.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the majority element.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "3\n3 2 3",
    "output": "3"
   },
   {
    "input": "7\n2 2 1 1 1 2 2",
    "output": "2"
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Boyer-Moore voting uses O(1) memory: keep a candidate and a counter."
  ]
 },
 {
  "id": "product-except-self",
  "title": "Product of Array Except Self",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Prefix Sum"
  ],
  "description": "For every index `i` print the product of all elements except `a[i]`. Try to solve it without division.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print `n` integers.",
  "constraints": [
   "2 <= n <= 30",
   "-3 <= a[i] <= 3"
  ],
  "examples": [
   {
    "input": "4\n1 2 3 4",
    "output": "24 12 8 6",
    "explanation": "24 12 8 6"
   },
   {
    "input": "5\n-1 1 0 -3 3",
    "output": "0 0 9 0 0",
    "explanation": "0 0 9 0 0"
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Build prefix products going right, then multiply by suffix products going left.",
   "Products can reach 3^29 - use 64-bit integers."
  ]
 },
 {
  "id": "remove-duplicates-sorted",
  "title": "Remove Duplicates from Sorted Array",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers"
  ],
  "description": "The array is sorted in non-decreasing order. Remove the duplicates and print how many distinct values remain, then the distinct values.",
  "inputFormat": "Line 1: `n`. Line 2: `n` sorted integers.",
  "outputFormat": "Line 1: the count `k`. Line 2: the `k` distinct values.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "6\n1 1 2 2 2 3",
    "output": "3\n1 2 3",
    "explanation": "Distinct: 1 2 3"
   },
   {
    "input": "1\n4",
    "output": "1\n4"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "merge-sorted-arrays",
  "title": "Merge Two Sorted Arrays",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers"
  ],
  "description": "Merge two sorted arrays into one sorted array and print it.",
  "inputFormat": "Line 1: `n` and `m`. Line 2: `n` sorted integers. Line 3: `m` sorted integers.",
  "outputFormat": "Print the merged array.",
  "constraints": [
   "1 <= n, m <= 10^5"
  ],
  "examples": [
   {
    "input": "3 3\n1 3 5\n2 4 6",
    "output": "1 2 3 4 5 6"
   },
   {
    "input": "2 1\n1 1\n1",
    "output": "1 1 1"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "leaders-in-array",
  "title": "Leaders in an Array",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays"
  ],
  "description": "An element is a *leader* if it is strictly greater than every element to its right (the last element is always a leader). Print all leaders in their original order.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the leaders, space separated.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "6\n16 17 4 3 5 2",
    "output": "17 5 2",
    "explanation": "17, 5 and 2 are leaders."
   },
   {
    "input": "3\n5 4 3",
    "output": "5 4 3"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "equilibrium-index",
  "title": "Equilibrium Index",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Prefix Sum"
  ],
  "description": "Find the smallest index where the sum of the elements to its left equals the sum of the elements to its right (an empty side counts as 0). Print `-1` if none exists.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the index or `-1`.",
  "constraints": [
   "1 <= n <= 10^5",
   "-10^4 <= a[i] <= 10^4"
  ],
  "examples": [
   {
    "input": "6\n1 7 3 6 5 6",
    "output": "3",
    "explanation": "left = 11, right = 11 at index 3"
   },
   {
    "input": "3\n1 2 3",
    "output": "-1"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "subarray-sum-equals-k",
  "title": "Subarray Sum Equals K",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Hash Map",
   "Prefix Sum"
  ],
  "description": "Count the contiguous subarrays whose sum is exactly `k`. The array may contain negative numbers.",
  "inputFormat": "Line 1: `n` and `k`. Line 2: `n` integers.",
  "outputFormat": "Print the count.",
  "constraints": [
   "1 <= n <= 2 * 10^4",
   "-1000 <= a[i] <= 1000",
   "-10^7 <= k <= 10^7"
  ],
  "examples": [
   {
    "input": "3 2\n1 1 1",
    "output": "2",
    "explanation": "Two subarrays: [1,1] at positions 0-1 and 1-2."
   },
   {
    "input": "3 3\n1 2 3",
    "output": "2",
    "explanation": "[1,2] and [3]."
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Prefix sums: a subarray ending here has sum k if an earlier prefix equals `current - k`. Count prefixes in a hash map (start with prefix 0 seen once)."
  ]
 },
 {
  "id": "longest-consecutive-sequence",
  "title": "Longest Consecutive Sequence",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Hash Set"
  ],
  "description": "Find the length of the longest run of consecutive integers (like 4, 5, 6, 7) that can be formed from the array's values. Duplicates are ignored; the order in the array does not matter. Aim for O(n).",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the length.",
  "constraints": [
   "1 <= n <= 10^5",
   "-10^9 <= a[i] <= 10^9"
  ],
  "examples": [
   {
    "input": "6\n100 4 200 1 3 2",
    "output": "4",
    "explanation": "1,2,3,4 has length 4."
   },
   {
    "input": "5\n5 5 5 5 5",
    "output": "1"
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Put everything in a set. Only start counting from numbers whose predecessor `x - 1` is absent."
  ]
 },
 {
  "id": "best-time-to-buy-sell-stock",
  "title": "Best Time to Buy and Sell Stock",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Greedy"
  ],
  "description": "Prices of a stock on `n` days are given. Buy on one day and sell on a **later** day to maximise profit. Print the maximum profit (`0` if no profit is possible).",
  "inputFormat": "Line 1: `n`. Line 2: `n` prices.",
  "outputFormat": "Print the maximum profit.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= price <= 10^4"
  ],
  "examples": [
   {
    "input": "6\n7 1 5 3 6 4",
    "output": "5",
    "explanation": "Buy at 1, sell at 6."
   },
   {
    "input": "5\n7 6 4 3 1",
    "output": "0",
    "explanation": "Prices only fall."
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "container-with-most-water",
  "title": "Container With Most Water",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers"
  ],
  "description": "Vertical lines stand at positions `0..n-1` with the given heights. Pick two lines that, together with the x-axis, hold the most water. Print the maximum area (width x the shorter height).",
  "inputFormat": "Line 1: `n`. Line 2: `n` heights.",
  "outputFormat": "Print the maximum area.",
  "constraints": [
   "2 <= n <= 10^5",
   "0 <= h[i] <= 10^4"
  ],
  "examples": [
   {
    "input": "9\n1 8 6 2 5 4 8 3 7",
    "output": "49",
    "explanation": "Lines of height 8 and 7 give 7 x 7 = 49."
   },
   {
    "input": "2\n1 1",
    "output": "1"
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Two pointers from both ends; always move the pointer at the shorter line."
  ]
 },
 {
  "id": "trapping-rain-water",
  "title": "Trapping Rain Water",
  "difficulty": "Hard",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers",
   "Stack"
  ],
  "description": "Bars of the given heights (each of width 1) stand side by side. After rain, how many units of water are trapped between them?",
  "inputFormat": "Line 1: `n`. Line 2: `n` heights.",
  "outputFormat": "Print the trapped water.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= h[i] <= 10^4"
  ],
  "examples": [
   {
    "input": "12\n0 1 0 2 1 0 1 3 2 1 2 1",
    "output": "6",
    "explanation": "6 units"
   },
   {
    "input": "6\n4 2 0 3 2 5",
    "output": "9",
    "explanation": "9 units"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Water above bar `i` = min(tallest bar to the left, tallest bar to the right) - h[i].",
   "Two pointers with running maxima solves it in O(n) time and O(1) memory."
  ]
 },
 {
  "id": "kth-largest-element",
  "title": "Kth Largest Element",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Heap",
   "Sorting"
  ],
  "description": "Print the `k`-th largest element of the array (duplicates count separately, so in `[5,5,4]` the 2nd largest is `5`).",
  "inputFormat": "Line 1: `n` and `k`. Line 2: `n` integers.",
  "outputFormat": "Print the k-th largest value.",
  "constraints": [
   "1 <= k <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "6 2\n3 2 1 5 6 4",
    "output": "5"
   },
   {
    "input": "9 4\n3 2 3 1 2 4 5 5 6",
    "output": "4"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "count-inversions",
  "title": "Count Inversions",
  "difficulty": "Hard",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Merge Sort",
   "Divide and Conquer"
  ],
  "description": "An inversion is a pair of positions `i < j` with `a[i] > a[j]`. Count all inversions in the array.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the number of inversions (it may exceed 32 bits).",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= a[i] <= 10^6"
  ],
  "examples": [
   {
    "input": "5\n2 4 1 3 5",
    "output": "3",
    "explanation": "(2,1), (4,1), (4,3)"
   },
   {
    "input": "3\n3 2 1",
    "output": "3"
   }
  ],
  "totalTests": 13,
  "timeLimit": 3,
  "hints": [
   "Counting pairs one by one is O(n^2). Piggy-back on merge sort: when you take an element from the right half, it jumps over every remaining left element.",
   "Use a 64-bit counter."
  ]
 },
 {
  "id": "sort-0-1-2",
  "title": "Sort an Array of 0s, 1s and 2s",
  "difficulty": "Easy",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers",
   "Sorting"
  ],
  "description": "The array only contains `0`, `1` and `2`. Sort it in ascending order without using a library sort (one pass is possible).",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the sorted array.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "6\n2 0 2 1 1 0",
    "output": "0 0 1 1 2 2"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "Dutch national flag: keep `low`, `mid`, `high` pointers and swap into place."
  ]
 },
 {
  "id": "three-sum-count",
  "title": "3Sum - Count Unique Triplets",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers",
   "Sorting"
  ],
  "description": "Count the **unique** triplets of values `(a, b, c)` taken from different positions with `a + b + c = 0`. Triplets with the same values in any order count once.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the number of unique triplets.",
  "constraints": [
   "1 <= n <= 1000",
   "-10^5 <= a[i] <= 10^5"
  ],
  "examples": [
   {
    "input": "6\n-1 0 1 2 -1 -4",
    "output": "2",
    "explanation": "(-1,-1,2) and (-1,0,1)"
   },
   {
    "input": "3\n0 0 0",
    "output": "1"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Sort, fix the first number, then use two pointers; skip duplicate values."
  ]
 },
 {
  "id": "next-permutation",
  "title": "Next Permutation",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Two Pointers"
  ],
  "description": "Print the next lexicographically greater arrangement of the array. If the array is already the greatest arrangement, print it sorted in ascending order.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the resulting array.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= a[i] <= 100"
  ],
  "examples": [
   {
    "input": "3\n1 2 3",
    "output": "1 3 2",
    "explanation": "[1,3,2]"
   },
   {
    "input": "3\n3 2 1",
    "output": "1 2 3",
    "explanation": "Already largest: ascending order."
   },
   {
    "input": "3\n1 1 5",
    "output": "1 5 1"
   }
  ],
  "totalTests": 17,
  "timeLimit": 2,
  "hints": [
   "Find the last position `i` with `a[i] < a[i+1]`, swap it with the smallest larger value to its right, then reverse the tail."
  ]
 },
 {
  "id": "find-the-duplicate",
  "title": "Find the Duplicate Number",
  "difficulty": "Medium",
  "category": "Arrays",
  "topics": [
   "Arrays",
   "Hash Set",
   "Math"
  ],
  "description": "An array has `n + 1` integers, each between `1` and `n`. Exactly one value is repeated (possibly more than twice). Print it.",
  "inputFormat": "Line 1: `n`. Line 2: `n + 1` integers.",
  "outputFormat": "Print the repeated value.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "4\n1 3 4 2 2",
    "output": "2"
   },
   {
    "input": "3\n3 1 3 3",
    "output": "3",
    "explanation": "3 appears three times."
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "A hash set finds it in O(n) time. For O(1) memory think about Floyd's cycle detection."
  ]
 },
 {
  "id": "binary-search",
  "title": "Binary Search",
  "difficulty": "Easy",
  "category": "Searching",
  "topics": [
   "Binary Search",
   "Arrays"
  ],
  "description": "The array is sorted in ascending order and has distinct values. Print the index (0-based) of `target`, or `-1` if it is not present. Aim for O(log n).",
  "inputFormat": "Line 1: `n` and `target`. Line 2: `n` sorted integers.",
  "outputFormat": "Print the index or `-1`.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "6 9\n-1 0 3 5 9 12",
    "output": "4"
   },
   {
    "input": "6 2\n-1 0 3 5 9 12",
    "output": "-1"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Keep `lo` and `hi`; compare with the middle and discard half. Use `mid = lo + (hi - lo) / 2`."
  ]
 },
 {
  "id": "first-and-last-position",
  "title": "First and Last Position of Target",
  "difficulty": "Medium",
  "category": "Searching",
  "topics": [
   "Binary Search",
   "Arrays"
  ],
  "description": "The array is sorted and may contain duplicates. Print the first and last index of `target`, or `-1 -1` if it does not occur.",
  "inputFormat": "Line 1: `n` and `target`. Line 2: `n` sorted integers.",
  "outputFormat": "Print `first last`.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "6 8\n5 7 7 8 8 10",
    "output": "3 4",
    "explanation": "8 occupies indices 3 and 4."
   },
   {
    "input": "6 6\n5 7 7 8 8 10",
    "output": "-1 -1"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Run binary search twice: once for the leftmost match and once for the rightmost."
  ]
 },
 {
  "id": "integer-square-root",
  "title": "Integer Square Root",
  "difficulty": "Easy",
  "category": "Searching",
  "topics": [
   "Binary Search",
   "Math"
  ],
  "description": "Print the largest integer `x` such that `x * x <= n` (the square root rounded down). Do not use floating point.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `floor(sqrt(n))`.",
  "constraints": [
   "0 <= n <= 10^18"
  ],
  "examples": [
   {
    "input": "16",
    "output": "4"
   },
   {
    "input": "8",
    "output": "2",
    "explanation": "sqrt(8) = 2.82..., rounded down is 2."
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Binary search on the answer in `[0, 10^9]`. Compare using `mid * mid <= n` with 64-bit integers (or `mid <= n / mid`)."
  ]
 },
 {
  "id": "search-rotated-sorted-array",
  "title": "Search in Rotated Sorted Array",
  "difficulty": "Medium",
  "category": "Searching",
  "topics": [
   "Binary Search",
   "Arrays"
  ],
  "description": "A sorted array of distinct values was rotated at an unknown pivot (e.g. `4 5 6 7 0 1 2`). Print the index of `target`, or `-1`. Aim for O(log n).",
  "inputFormat": "Line 1: `n` and `target`. Line 2: the rotated array.",
  "outputFormat": "Print the index or `-1`.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "7 0\n4 5 6 7 0 1 2",
    "output": "4"
   },
   {
    "input": "7 3\n4 5 6 7 0 1 2",
    "output": "-1"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "At every step one half of `[lo, hi]` is sorted. Check whether the target lies inside that sorted half."
  ]
 },
 {
  "id": "koko-eating-bananas",
  "title": "Minimum Eating Speed",
  "difficulty": "Medium",
  "category": "Searching",
  "topics": [
   "Binary Search on Answer"
  ],
  "description": "There are `n` piles of bananas. Each hour you choose one pile and eat up to `k` bananas from it (if the pile has fewer, you finish it and waste the rest of the hour). Find the smallest `k` so that all piles are eaten within `h` hours.",
  "inputFormat": "Line 1: `n` and `h`. Line 2: the pile sizes.",
  "outputFormat": "Print the minimum `k`.",
  "constraints": [
   "1 <= n <= 10^4",
   "n <= h <= 10^9",
   "1 <= pile <= 10^9"
  ],
  "examples": [
   {
    "input": "4 8\n3 6 7 11",
    "output": "4"
   },
   {
    "input": "5 5\n30 11 23 4 20",
    "output": "30",
    "explanation": "h = n: speed must finish the biggest pile in 1 hour."
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "If speed `k` works, any larger speed works too. Binary search `k` in `[1, max pile]`.",
   "Hours needed for pile `p` is `ceil(p / k)`."
  ]
 },
 {
  "id": "power-modulo",
  "title": "Modular Exponentiation",
  "difficulty": "Medium",
  "category": "Number Theory",
  "topics": [
   "Math",
   "Number Theory",
   "Recursion"
  ],
  "description": "Compute `(a ^ b) mod m`.",
  "inputFormat": "Three integers `a`, `b`, `m` on one line.",
  "outputFormat": "Print the result.",
  "constraints": [
   "0 <= a <= 10^9",
   "0 <= b <= 10^18",
   "1 <= m <= 10^9"
  ],
  "examples": [
   {
    "input": "2 10 1000",
    "output": "24",
    "explanation": "1024 mod 1000 = 24"
   },
   {
    "input": "5 0 7",
    "output": "1",
    "explanation": "Anything^0 is 1."
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "Square-and-multiply: if `b` is odd multiply the result by `a`, then square `a` and halve `b`. Reduce `mod m` after every multiplication - products can reach 10^18 so use 64-bit."
  ]
 },
 {
  "id": "prime-factorization",
  "title": "Prime Factorization",
  "difficulty": "Medium",
  "category": "Number Theory",
  "topics": [
   "Math",
   "Number Theory"
  ],
  "description": "Print the prime factorization of `n`: one line per distinct prime factor in increasing order, in the form `prime exponent`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "One line `p e` per prime factor.",
  "constraints": [
   "2 <= n <= 10^12"
  ],
  "examples": [
   {
    "input": "360",
    "output": "2 3\n3 2\n5 1",
    "explanation": "360 = 2^3 * 3^2 * 5"
   },
   {
    "input": "97",
    "output": "97 1"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "Trial division up to sqrt(n) = 10^6 is fast enough. Divide out each prime fully, and if something > 1 remains at the end it is itself prime."
  ]
 },
 {
  "id": "ncr-modulo",
  "title": "nCr Modulo 1e9+7",
  "difficulty": "Hard",
  "category": "Number Theory",
  "topics": [
   "Math",
   "Combinatorics",
   "Modular Arithmetic"
  ],
  "description": "Print `C(n, r)` (the number of ways to choose `r` items out of `n`) modulo `1000000007`.",
  "inputFormat": "Two integers `n` and `r`.",
  "outputFormat": "Print `C(n, r) mod 1000000007`.",
  "constraints": [
   "0 <= r <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "5 2",
    "output": "10",
    "explanation": "10"
   },
   {
    "input": "10 0",
    "output": "1"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Precompute factorials mod p, then `C = n! * inverse(r!) * inverse((n-r)!)`. The inverse of x is `x^(p-2) mod p` (p is prime)."
  ]
 },
 {
  "id": "count-divisors",
  "title": "Count Divisors",
  "difficulty": "Medium",
  "category": "Number Theory",
  "topics": [
   "Math",
   "Number Theory"
  ],
  "description": "Print how many positive integers divide `n` exactly.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the number of divisors.",
  "constraints": [
   "1 <= n <= 10^12"
  ],
  "examples": [
   {
    "input": "36",
    "output": "9",
    "explanation": "1 2 3 4 6 9 12 18 36"
   },
   {
    "input": "13",
    "output": "2"
   }
  ],
  "totalTests": 13,
  "timeLimit": 3,
  "hints": [
   "Divisors come in pairs `(d, n/d)`, so loop `d` only up to sqrt(n). Count a square root once."
  ]
 },
 {
  "id": "decimal-to-base",
  "title": "Convert to Another Base",
  "difficulty": "Easy",
  "category": "Basics",
  "topics": [
   "Math"
  ],
  "description": "Convert the non-negative integer `n` to base `b`. Use digits `0-9` and uppercase `A-F` for 10-15.",
  "inputFormat": "Two integers `n` and `b`.",
  "outputFormat": "Print the representation of `n` in base `b`.",
  "constraints": [
   "0 <= n <= 10^18",
   "2 <= b <= 16"
  ],
  "examples": [
   {
    "input": "255 16",
    "output": "FF",
    "explanation": "FF"
   },
   {
    "input": "10 2",
    "output": "1010",
    "explanation": "1010"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": [
   "Repeatedly take `n % b` as the next digit (from the right) and divide `n` by `b`."
  ]
 },
 {
  "id": "climbing-stairs",
  "title": "Climbing Stairs",
  "difficulty": "Easy",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Math"
  ],
  "description": "You climb a staircase with `n` steps, taking 1 or 2 steps at a time. In how many distinct ways can you reach the top?",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the number of ways.",
  "constraints": [
   "1 <= n <= 80"
  ],
  "examples": [
   {
    "input": "2",
    "output": "2",
    "explanation": "1+1 or 2"
   },
   {
    "input": "5",
    "output": "8"
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": [
   "ways(n) = ways(n-1) + ways(n-2): you arrive from one step below or two steps below.",
   "ways(80) needs a 64-bit integer."
  ]
 },
 {
  "id": "house-robber",
  "title": "House Robber",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP"
  ],
  "description": "Houses are in a row and house `i` holds `a[i]` money. You cannot rob two adjacent houses. Print the maximum amount you can rob.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the maximum money.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= a[i] <= 10^4"
  ],
  "examples": [
   {
    "input": "4\n1 2 3 1",
    "output": "4",
    "explanation": "Rob houses 0 and 2."
   },
   {
    "input": "5\n2 7 9 3 1",
    "output": "12",
    "explanation": "2 + 9 + 1 = 12"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "best[i] = max(best[i-1], best[i-2] + a[i]). Only the last two values are needed."
  ]
 },
 {
  "id": "coin-change-min-coins",
  "title": "Coin Change - Minimum Coins",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Unbounded Knapsack"
  ],
  "description": "Given coin denominations (unlimited supply of each) and an amount, print the fewest coins needed to make that amount, or `-1` if it is impossible.",
  "inputFormat": "Line 1: `n` and `amount`. Line 2: the `n` coin values.",
  "outputFormat": "Print the minimum number of coins or `-1`.",
  "constraints": [
   "1 <= n <= 12",
   "1 <= coin <= 10^4",
   "0 <= amount <= 10^4"
  ],
  "examples": [
   {
    "input": "3 11\n1 2 5",
    "output": "3",
    "explanation": "5 + 5 + 1"
   },
   {
    "input": "1 3\n2",
    "output": "-1",
    "explanation": "Cannot make 3 with only 2s."
   }
  ],
  "totalTests": 17,
  "timeLimit": 2,
  "hints": [
   "dp[x] = 1 + min(dp[x - c]) over every coin `c <= x`. Use a big sentinel for unreachable amounts."
  ]
 },
 {
  "id": "coin-change-ways",
  "title": "Coin Change - Number of Ways",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Unbounded Knapsack"
  ],
  "description": "Count how many different **combinations** of coins (order does not matter, unlimited supply) add up to `amount`. Print the count modulo `1000000007`.",
  "inputFormat": "Line 1: `n` and `amount`. Line 2: the `n` distinct coin values.",
  "outputFormat": "Print the number of combinations mod 1000000007.",
  "constraints": [
   "1 <= n <= 50",
   "1 <= coin <= 5000",
   "0 <= amount <= 5000"
  ],
  "examples": [
   {
    "input": "3 5\n1 2 5",
    "output": "4",
    "explanation": "4 ways: 5, 2+2+1, 2+1+1+1, 1x5"
   },
   {
    "input": "1 3\n2",
    "output": "0"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Loop over coins in the OUTER loop and amounts in the inner loop: `dp[x] += dp[x - c]`. That counts combinations, not permutations."
  ]
 },
 {
  "id": "longest-increasing-subsequence",
  "title": "Longest Increasing Subsequence",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Binary Search"
  ],
  "description": "Print the length of the longest strictly increasing subsequence (elements need not be adjacent).",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the length.",
  "constraints": [
   "1 <= n <= 2000",
   "-10^4 <= a[i] <= 10^4"
  ],
  "examples": [
   {
    "input": "8\n10 9 2 5 3 7 101 18",
    "output": "4",
    "explanation": "2 3 7 18 -> length 4"
   },
   {
    "input": "4\n7 7 7 7",
    "output": "1",
    "explanation": "Strictly increasing: equal values do not count."
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "O(n^2): `dp[i] = 1 + max(dp[j])` for `j < i` with `a[j] < a[i]`.",
   "O(n log n): keep the smallest tail for every length and binary search it."
  ]
 },
 {
  "id": "longest-common-subsequence",
  "title": "Longest Common Subsequence",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Strings"
  ],
  "description": "Print the length of the longest subsequence that appears in both strings (characters keep their order but need not be adjacent).",
  "inputFormat": "Line 1: string `a`. Line 2: string `b` (lowercase).",
  "outputFormat": "Print the length.",
  "constraints": [
   "1 <= length <= 1000"
  ],
  "examples": [
   {
    "input": "abcde\nace",
    "output": "3",
    "explanation": "\"ace\""
   },
   {
    "input": "abc\ndef",
    "output": "0"
   }
  ],
  "totalTests": 15,
  "timeLimit": 3,
  "hints": [
   "dp[i][j] = dp[i-1][j-1] + 1 if the characters match, else max(dp[i-1][j], dp[i][j-1])."
  ]
 },
 {
  "id": "knapsack-01",
  "title": "0/1 Knapsack",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Knapsack"
  ],
  "description": "Each item can be taken at most once. Choose items with total weight at most `W` to maximise the total value. Print that maximum value.",
  "inputFormat": "Line 1: `n` and `W`. Line 2: the `n` weights. Line 3: the `n` values.",
  "outputFormat": "Print the maximum value.",
  "constraints": [
   "1 <= n <= 100",
   "1 <= W <= 1000",
   "1 <= weight, value <= 1000"
  ],
  "examples": [
   {
    "input": "3 50\n10 20 30\n60 100 120",
    "output": "220",
    "explanation": "Take items 2 and 3 = 220."
   },
   {
    "input": "2 1\n2 3\n10 20",
    "output": "0",
    "explanation": "Nothing fits."
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "dp[c] = best value with capacity c. For each item loop capacity from high to low so the item is used once."
  ]
 },
 {
  "id": "edit-distance",
  "title": "Edit Distance",
  "difficulty": "Hard",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Strings"
  ],
  "description": "Find the minimum number of operations (insert a character, delete a character, replace a character) needed to turn string `a` into string `b`.",
  "inputFormat": "Line 1: string `a`. Line 2: string `b` (lowercase).",
  "outputFormat": "Print the minimum number of operations.",
  "constraints": [
   "1 <= length <= 500"
  ],
  "examples": [
   {
    "input": "horse\nros",
    "output": "3",
    "explanation": "horse -> rorse -> rose -> ros"
   },
   {
    "input": "intention\nexecution",
    "output": "5"
   }
  ],
  "totalTests": 16,
  "timeLimit": 3,
  "hints": [
   "dp[i][j] = edit distance between the first i chars of `a` and first j chars of `b`.",
   "If the characters match, copy dp[i-1][j-1]; otherwise 1 + min(insert, delete, replace)."
  ]
 },
 {
  "id": "unique-paths",
  "title": "Unique Paths in a Grid",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Combinatorics"
  ],
  "description": "A robot starts at the top-left of an `m x n` grid and can only move right or down. How many different paths lead to the bottom-right corner?",
  "inputFormat": "Two integers `m` and `n`.",
  "outputFormat": "Print the number of paths.",
  "constraints": [
   "1 <= m, n <= 17"
  ],
  "examples": [
   {
    "input": "3 7",
    "output": "28",
    "explanation": "28"
   },
   {
    "input": "3 2",
    "output": "3"
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "partition-equal-subset-sum",
  "title": "Partition Equal Subset Sum",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Subset Sum"
  ],
  "description": "Can the array be split into two groups with exactly the same sum? Print `Yes` or `No`.",
  "inputFormat": "Line 1: `n`. Line 2: `n` positive integers.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= n <= 100",
   "1 <= a[i] <= 100"
  ],
  "examples": [
   {
    "input": "4\n1 5 11 5",
    "output": "Yes",
    "explanation": "11 = 1 + 5 + 5"
   },
   {
    "input": "4\n1 2 3 5",
    "output": "No"
   }
  ],
  "totalTests": 16,
  "timeLimit": 2,
  "hints": [
   "Total must be even. Then it is a subset-sum question: can some subset reach `total / 2`?"
  ]
 },
 {
  "id": "minimum-path-sum",
  "title": "Minimum Path Sum",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Matrix"
  ],
  "description": "Starting at the top-left of a grid of non-negative numbers, move only right or down to reach the bottom-right. Print the smallest possible sum of the numbers along the path.",
  "inputFormat": "Line 1: `r` and `c`. Then `r` lines with `c` numbers each.",
  "outputFormat": "Print the minimum path sum.",
  "constraints": [
   "1 <= r, c <= 100",
   "0 <= cell <= 100"
  ],
  "examples": [
   {
    "input": "3 3\n1 3 1\n1 5 1\n4 2 1",
    "output": "7",
    "explanation": "1 -> 3 -> 1 -> 1 -> 1 = 7"
   },
   {
    "input": "1 3\n1 2 3",
    "output": "6"
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "word-break",
  "title": "Word Break",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Strings"
  ],
  "description": "Given a string and a dictionary of words, can the string be split into a sequence of dictionary words (words may be reused)? Print `Yes` or `No`.",
  "inputFormat": "Line 1: string `s`. Line 2: number of words `k`. Line 3: the `k` dictionary words.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= length of s <= 300",
   "1 <= k <= 100",
   "1 <= word length <= 20"
  ],
  "examples": [
   {
    "input": "leetcode\n2\nleet code",
    "output": "Yes"
   },
   {
    "input": "catsandog\n5\ncats dog sand and cat",
    "output": "No"
   }
  ],
  "totalTests": 16,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "minimum-jumps",
  "title": "Minimum Jumps to Reach the End",
  "difficulty": "Medium",
  "category": "Greedy",
  "topics": [
   "Greedy",
   "DP",
   "Arrays"
  ],
  "description": "You start at index 0. From index `i` you may jump forward up to `a[i]` positions. Print the minimum number of jumps to reach the last index, or `-1` if it is impossible.",
  "inputFormat": "Line 1: `n`. Line 2: `n` non-negative integers.",
  "outputFormat": "Print the minimum jumps or `-1`.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= a[i] <= 1000"
  ],
  "examples": [
   {
    "input": "5\n2 3 1 1 4",
    "output": "2",
    "explanation": "0 -> 1 -> 4"
   },
   {
    "input": "4\n3 2 1 0",
    "output": "1",
    "explanation": "Stuck at the 0."
   }
  ],
  "totalTests": 17,
  "timeLimit": 2,
  "hints": [
   "Greedy BFS by levels: track the farthest index reachable with the current number of jumps."
  ]
 },
 {
  "id": "maximum-product-subarray",
  "title": "Maximum Product Subarray",
  "difficulty": "Medium",
  "category": "Dynamic Programming",
  "topics": [
   "DP",
   "Arrays"
  ],
  "description": "Find the contiguous non-empty subarray with the largest product and print that product.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print the maximum product.",
  "constraints": [
   "1 <= n <= 18",
   "-10 <= a[i] <= 10"
  ],
  "examples": [
   {
    "input": "4\n2 3 -2 4",
    "output": "6",
    "explanation": "[2,3] = 6"
   },
   {
    "input": "3\n-2 0 -1",
    "output": "0"
   }
  ],
  "totalTests": 17,
  "timeLimit": 2,
  "hints": [
   "A negative number can flip the smallest product into the largest. Track both the running max and running min."
  ]
 },
 {
  "id": "merge-intervals",
  "title": "Merge Intervals",
  "difficulty": "Medium",
  "category": "Greedy",
  "topics": [
   "Intervals",
   "Sorting"
  ],
  "description": "Merge all overlapping intervals (intervals that touch, like `[1,4]` and `[4,5]`, also merge). Print the merged intervals sorted by start.",
  "inputFormat": "Line 1: `n`. Then `n` lines `start end`.",
  "outputFormat": "One merged interval `start end` per line.",
  "constraints": [
   "1 <= n <= 10^4",
   "0 <= start <= end <= 10^6"
  ],
  "examples": [
   {
    "input": "4\n1 3\n2 6\n8 10\n15 18",
    "output": "1 6\n8 10\n15 18"
   },
   {
    "input": "2\n1 4\n4 5",
    "output": "1 5",
    "explanation": "Touching intervals merge."
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Sort by start. Extend the last merged interval if the next start is <= its end, otherwise begin a new one."
  ]
 },
 {
  "id": "activity-selection",
  "title": "Activity Selection",
  "difficulty": "Medium",
  "category": "Greedy",
  "topics": [
   "Greedy",
   "Intervals",
   "Sorting"
  ],
  "description": "Each activity has a start and end time. You can attend an activity only if it starts at or after the end of the previously chosen one. Print the maximum number of activities you can attend.",
  "inputFormat": "Line 1: `n`. Then `n` lines `start end`.",
  "outputFormat": "Print the maximum count.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= start < end <= 10^9"
  ],
  "examples": [
   {
    "input": "6\n1 2\n3 4\n0 6\n5 7\n8 9\n5 9",
    "output": "4",
    "explanation": "(1,2) (3,4) (5,7) (8,9)"
   },
   {
    "input": "3\n1 5\n2 3\n3 4",
    "output": "2",
    "explanation": "(2,3) then (3,4)."
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Sort by finish time and always take the next activity that starts after the last chosen one ends."
  ]
 },
 {
  "id": "minimum-platforms",
  "title": "Minimum Platforms",
  "difficulty": "Medium",
  "category": "Greedy",
  "topics": [
   "Greedy",
   "Sorting",
   "Two Pointers"
  ],
  "description": "Trains arrive and depart at the given times. A platform is busy from a train's arrival to its departure **inclusive**, so a train arriving exactly when another departs needs a different platform. Print the minimum number of platforms needed.",
  "inputFormat": "Line 1: `n`. Line 2: arrival times. Line 3: departure times (`dep[i] >= arr[i]`).",
  "outputFormat": "Print the minimum platforms.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= time <= 10^6"
  ],
  "examples": [
   {
    "input": "6\n900 940 950 1100 1500 1800\n910 1200 1120 1130 1900 2000",
    "output": "3",
    "explanation": "At 11:00 three trains are present."
   },
   {
    "input": "3\n100 100 100\n200 200 200",
    "output": "3"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Sort arrivals and departures separately, then sweep with two pointers keeping a running count."
  ]
 },
 {
  "id": "jump-game",
  "title": "Jump Game",
  "difficulty": "Medium",
  "category": "Greedy",
  "topics": [
   "Greedy",
   "Arrays"
  ],
  "description": "You start at index 0 and can jump forward up to `a[i]` steps from index `i`. Print `Yes` if you can reach the last index, otherwise `No`.",
  "inputFormat": "Line 1: `n`. Line 2: `n` non-negative integers.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= a[i] <= 10^5"
  ],
  "examples": [
   {
    "input": "5\n2 3 1 1 4",
    "output": "Yes"
   },
   {
    "input": "5\n3 2 1 0 4",
    "output": "No",
    "explanation": "Always stuck at index 3."
   }
  ],
  "totalTests": 16,
  "timeLimit": 2,
  "hints": [
   "Track the farthest index reachable so far. If the current index is beyond it, you are stuck."
  ]
 },
 {
  "id": "next-greater-element",
  "title": "Next Greater Element",
  "difficulty": "Medium",
  "category": "Stacks & Queues",
  "topics": [
   "Stack",
   "Arrays"
  ],
  "description": "For every element print the first element to its right that is strictly greater, or `-1` if none exists.",
  "inputFormat": "Line 1: `n`. Line 2: `n` integers.",
  "outputFormat": "Print `n` integers.",
  "constraints": [
   "1 <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "4\n4 5 2 25",
    "output": "5 25 25 -1",
    "explanation": "5 25 25 -1"
   },
   {
    "input": "3\n13 7 6",
    "output": "-1 -1 -1"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Scan from left to right with a stack of indices still waiting for a greater element."
  ]
 },
 {
  "id": "daily-temperatures",
  "title": "Daily Temperatures",
  "difficulty": "Medium",
  "category": "Stacks & Queues",
  "topics": [
   "Stack",
   "Arrays"
  ],
  "description": "For each day print how many days you must wait for a warmer temperature, or `0` if there will not be one.",
  "inputFormat": "Line 1: `n`. Line 2: `n` temperatures.",
  "outputFormat": "Print `n` integers.",
  "constraints": [
   "1 <= n <= 10^5",
   "30 <= t <= 100"
  ],
  "examples": [
   {
    "input": "8\n73 74 75 71 69 72 76 73",
    "output": "1 1 4 2 1 1 0 0",
    "explanation": "1 1 4 2 1 1 0 0"
   },
   {
    "input": "3\n30 40 50",
    "output": "1 1 0"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "evaluate-postfix",
  "title": "Evaluate Postfix Expression",
  "difficulty": "Medium",
  "category": "Stacks & Queues",
  "topics": [
   "Stack",
   "Math"
  ],
  "description": "Evaluate an expression written in postfix (reverse Polish) notation. Operators are `+ - * /`. Division is integer division that **truncates toward zero** (so `7 / -2 = -3`).",
  "inputFormat": "One line of tokens separated by spaces.",
  "outputFormat": "Print the result.",
  "constraints": [
   "1 <= tokens <= 1000",
   "Operands are integers; no division by zero"
  ],
  "examples": [
   {
    "input": "2 3 +",
    "output": "5"
   },
   {
    "input": "4 13 5 / +",
    "output": "6",
    "explanation": "13 / 5 = 2, then 4 + 2"
   },
   {
    "input": "3 4 - 2 /",
    "output": "0",
    "explanation": "(3-4) / 2 = -1/2 truncates to 0"
   }
  ],
  "totalTests": 21,
  "timeLimit": 2,
  "hints": [
   "Push numbers; on an operator pop the right operand first (`b`) then the left (`a`) and push `a op b`.",
   "Careful: in Python `//` floors toward negative infinity. Truncate toward zero instead."
  ]
 },
 {
  "id": "largest-rectangle-histogram",
  "title": "Largest Rectangle in Histogram",
  "difficulty": "Hard",
  "category": "Stacks & Queues",
  "topics": [
   "Stack",
   "Arrays"
  ],
  "description": "A histogram has `n` bars of width 1 and the given heights. Print the area of the largest rectangle that fits inside it.",
  "inputFormat": "Line 1: `n`. Line 2: `n` heights.",
  "outputFormat": "Print the largest area.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= h[i] <= 10^4"
  ],
  "examples": [
   {
    "input": "6\n2 1 5 6 2 3",
    "output": "10",
    "explanation": "Bars of height 5 and 6 give 10."
   },
   {
    "input": "2\n2 4",
    "output": "4"
   }
  ],
  "totalTests": 16,
  "timeLimit": 2,
  "hints": [
   "Keep a stack of bars with increasing heights. A shorter bar closes rectangles for every taller bar on the stack."
  ]
 },
 {
  "id": "sliding-window-maximum",
  "title": "Sliding Window Maximum",
  "difficulty": "Hard",
  "category": "Stacks & Queues",
  "topics": [
   "Deque",
   "Sliding Window"
  ],
  "description": "A window of size `k` slides from the left to the right of the array. Print the maximum value inside the window at each position.",
  "inputFormat": "Line 1: `n` and `k`. Line 2: `n` integers.",
  "outputFormat": "Print the `n - k + 1` maximums.",
  "constraints": [
   "1 <= k <= n <= 10^5"
  ],
  "examples": [
   {
    "input": "8 3\n1 3 -1 -3 5 3 6 7",
    "output": "3 3 5 5 6 7",
    "explanation": "3 3 5 5 6 7"
   },
   {
    "input": "1 1\n1",
    "output": "1"
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Keep a deque of indices whose values are in decreasing order; the front is always the window maximum."
  ]
 },
 {
  "id": "spiral-matrix",
  "title": "Spiral Matrix",
  "difficulty": "Medium",
  "category": "Matrix",
  "topics": [
   "Matrix",
   "Simulation"
  ],
  "description": "Print the elements of the matrix in clockwise spiral order, starting from the top-left.",
  "inputFormat": "Line 1: `r` and `c`. Then `r` lines with `c` integers.",
  "outputFormat": "Print all `r*c` values in one line.",
  "constraints": [
   "1 <= r, c <= 100"
  ],
  "examples": [
   {
    "input": "3 3\n1 2 3\n4 5 6\n7 8 9",
    "output": "1 2 3 6 9 8 7 4 5",
    "explanation": "1 2 3 6 9 8 7 4 5"
   },
   {
    "input": "3 4\n1 2 3 4\n5 6 7 8\n9 10 11 12",
    "output": "1 2 3 4 8 12 11 10 9 5 6 7"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Maintain four borders (top, bottom, left, right) and shrink them after walking each side."
  ]
 },
 {
  "id": "rotate-matrix",
  "title": "Rotate Matrix 90 Degrees",
  "difficulty": "Medium",
  "category": "Matrix",
  "topics": [
   "Matrix"
  ],
  "description": "Rotate the `n x n` matrix 90 degrees **clockwise** and print it.",
  "inputFormat": "Line 1: `n`. Then `n` lines with `n` integers.",
  "outputFormat": "Print the rotated matrix, `n` lines.",
  "constraints": [
   "1 <= n <= 100"
  ],
  "examples": [
   {
    "input": "3\n1 2 3\n4 5 6\n7 8 9",
    "output": "7 4 1\n8 5 2\n9 6 3"
   },
   {
    "input": "2\n1 2\n3 4",
    "output": "3 1\n4 2"
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": [
   "Clockwise rotation: new[i][j] = old[n-1-j][i]. Equivalent to transpose, then reverse every row."
  ]
 },
 {
  "id": "diagonal-sum",
  "title": "Matrix Diagonal Sum",
  "difficulty": "Easy",
  "category": "Matrix",
  "topics": [
   "Matrix"
  ],
  "description": "Print the sum of the main diagonal plus the secondary diagonal of a square matrix. If the matrix has a centre cell, count it only once.",
  "inputFormat": "Line 1: `n`. Then `n` lines with `n` integers.",
  "outputFormat": "Print the sum.",
  "constraints": [
   "1 <= n <= 100",
   "-100 <= cell <= 100"
  ],
  "examples": [
   {
    "input": "3\n1 2 3\n4 5 6\n7 8 9",
    "output": "25",
    "explanation": "1+5+9 + 3+7 = 25"
   },
   {
    "input": "2\n1 2\n3 4",
    "output": "10"
   }
  ],
  "totalTests": 12,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "search-sorted-matrix",
  "title": "Search in a Row-Column Sorted Matrix",
  "difficulty": "Medium",
  "category": "Matrix",
  "topics": [
   "Matrix",
   "Searching"
  ],
  "description": "Every row is sorted left to right and every column is sorted top to bottom. Print `Yes` if `target` is in the matrix, otherwise `No`.",
  "inputFormat": "Line 1: `r`, `c` and `target`. Then `r` lines with `c` integers.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= r, c <= 300"
  ],
  "examples": [
   {
    "input": "3 3 5\n1 4 7\n2 5 8\n3 6 9",
    "output": "Yes"
   },
   {
    "input": "3 3 10\n1 4 7\n2 5 8\n3 6 9",
    "output": "No"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "Start at the top-right corner: if the value is too big move left, if too small move down. O(r + c)."
  ]
 },
 {
  "id": "pascals-triangle",
  "title": "Pascal's Triangle",
  "difficulty": "Easy",
  "category": "Matrix",
  "topics": [
   "Math",
   "Patterns"
  ],
  "description": "Print the first `n` rows of Pascal's triangle. Each number is the sum of the two numbers above it; the edges are `1`. Separate numbers in a row with a single space.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `n` lines.",
  "constraints": [
   "1 <= n <= 20"
  ],
  "examples": [
   {
    "input": "5",
    "output": "1\n1 1\n1 2 1\n1 3 3 1\n1 4 6 4 1"
   }
  ],
  "totalTests": 7,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "number-of-islands",
  "title": "Number of Islands",
  "difficulty": "Medium",
  "category": "Graphs",
  "topics": [
   "Graph",
   "BFS",
   "DFS",
   "Matrix"
  ],
  "description": "A grid contains `1` (land) and `0` (water). An island is a group of land cells connected **up, down, left or right**. Count the islands.",
  "inputFormat": "Line 1: `r` and `c`. Then `r` lines, each a string of `c` characters (`0` or `1`, no spaces).",
  "outputFormat": "Print the number of islands.",
  "constraints": [
   "1 <= r, c <= 300"
  ],
  "examples": [
   {
    "input": "4 5\n11000\n11000\n00100\n00011",
    "output": "3",
    "explanation": "3 islands"
   },
   {
    "input": "2 2\n10\n01",
    "output": "2",
    "explanation": "Diagonal cells are not connected."
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "Scan the grid. At each unvisited land cell start a DFS/BFS that marks the whole island, and count one island."
  ]
 },
 {
  "id": "shortest-path-in-maze",
  "title": "Shortest Path in a Maze",
  "difficulty": "Medium",
  "category": "Graphs",
  "topics": [
   "Graph",
   "BFS",
   "Matrix"
  ],
  "description": "The maze has open cells `.`, walls `#`, one start `S` and one exit `E`. You move up, down, left or right through open cells (`S` and `E` are open). Print the fewest steps from `S` to `E`, or `-1` if the exit cannot be reached.",
  "inputFormat": "Line 1: `r` and `c`. Then `r` lines of `c` characters.",
  "outputFormat": "Print the minimum number of steps or `-1`.",
  "constraints": [
   "2 <= r * c",
   "1 <= r, c <= 300"
  ],
  "examples": [
   {
    "input": "3 4\nS..#\n.#..\n...E",
    "output": "5",
    "explanation": "5 steps"
   },
   {
    "input": "2 3\nS#E\n.#.",
    "output": "-1",
    "explanation": "Blocked by the wall column."
   }
  ],
  "totalTests": 16,
  "timeLimit": 2,
  "hints": [
   "Breadth-first search from S visits cells in order of distance, so the first time you reach E is the shortest path."
  ]
 },
 {
  "id": "rotting-oranges",
  "title": "Rotting Oranges",
  "difficulty": "Medium",
  "category": "Graphs",
  "topics": [
   "Graph",
   "BFS",
   "Matrix"
  ],
  "description": "In a grid, `0` is empty, `1` is a fresh orange and `2` is a rotten orange. Every minute each fresh orange next to (up/down/left/right) a rotten one becomes rotten. Print the minutes until no fresh orange is left, or `-1` if that never happens. If there are no fresh oranges at the start the answer is `0`.",
  "inputFormat": "Line 1: `r` and `c`. Then `r` lines with `c` integers (`0`, `1` or `2`).",
  "outputFormat": "Print the minutes or `-1`.",
  "constraints": [
   "1 <= r, c <= 100"
  ],
  "examples": [
   {
    "input": "3 3\n2 1 1\n1 1 0\n0 1 1",
    "output": "4",
    "explanation": "4"
   },
   {
    "input": "3 3\n2 1 1\n0 1 1\n1 0 1",
    "output": "-1",
    "explanation": "The bottom-left orange is isolated."
   }
  ],
  "totalTests": 18,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "connected-components",
  "title": "Number of Connected Components",
  "difficulty": "Easy",
  "category": "Graphs",
  "topics": [
   "Graph",
   "DFS",
   "Union Find"
  ],
  "description": "An undirected graph has `n` vertices (numbered `1..n`) and `m` edges. Print the number of connected components.",
  "inputFormat": "Line 1: `n` and `m`. Then `m` lines `u v`.",
  "outputFormat": "Print the number of components.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= m <= 2 * 10^5"
  ],
  "examples": [
   {
    "input": "5 3\n1 2\n2 3\n4 5",
    "output": "2"
   },
   {
    "input": "4 0",
    "output": "4",
    "explanation": "Every vertex is alone."
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": []
 },
 {
  "id": "cycle-in-undirected-graph",
  "title": "Cycle in an Undirected Graph",
  "difficulty": "Medium",
  "category": "Graphs",
  "topics": [
   "Graph",
   "DFS",
   "Union Find"
  ],
  "description": "Given a simple undirected graph (no self loops, no repeated edges), print `Yes` if it contains a cycle, otherwise `No`.",
  "inputFormat": "Line 1: `n` and `m`. Then `m` lines `u v`.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= m <= 2 * 10^5"
  ],
  "examples": [
   {
    "input": "4 4\n1 2\n2 3\n3 4\n4 2",
    "output": "Yes"
   },
   {
    "input": "3 2\n1 2\n2 3",
    "output": "No",
    "explanation": "A path has no cycle."
   }
  ],
  "totalTests": 13,
  "timeLimit": 2,
  "hints": [
   "Union-Find: if an edge joins two vertices that are already connected, that edge closes a cycle."
  ]
 },
 {
  "id": "course-schedule",
  "title": "Course Schedule (Detect Cycle in Directed Graph)",
  "difficulty": "Medium",
  "category": "Graphs",
  "topics": [
   "Graph",
   "Topological Sort"
  ],
  "description": "There are `n` courses. Each line `a b` means you must finish course `a` before course `b`. Print `Yes` if all courses can be completed (no circular dependency), otherwise `No`.",
  "inputFormat": "Line 1: `n` and `m`. Then `m` lines `a b`.",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= m <= 2 * 10^5"
  ],
  "examples": [
   {
    "input": "2 1\n1 2",
    "output": "Yes"
   },
   {
    "input": "2 2\n1 2\n2 1",
    "output": "No",
    "explanation": "Each needs the other first."
   }
  ],
  "totalTests": 16,
  "timeLimit": 2,
  "hints": [
   "Kahn's algorithm: repeatedly remove vertices with in-degree 0. If you remove all of them there is no cycle."
  ]
 },
 {
  "id": "bipartite-graph",
  "title": "Bipartite Graph Check",
  "difficulty": "Medium",
  "category": "Graphs",
  "topics": [
   "Graph",
   "BFS",
   "Coloring"
  ],
  "description": "A graph is bipartite if its vertices can be coloured with two colours so that no edge joins two vertices of the same colour. Print `Yes` or `No`.",
  "inputFormat": "Line 1: `n` and `m`. Then `m` lines `u v` (undirected, no self loops).",
  "outputFormat": "Print `Yes` or `No`.",
  "constraints": [
   "1 <= n <= 10^5",
   "0 <= m <= 2 * 10^5"
  ],
  "examples": [
   {
    "input": "4 4\n1 2\n2 3\n3 4\n4 1",
    "output": "Yes",
    "explanation": "Even cycle."
   },
   {
    "input": "3 3\n1 2\n2 3\n3 1",
    "output": "No",
    "explanation": "Odd cycle (triangle)."
   }
  ],
  "totalTests": 15,
  "timeLimit": 2,
  "hints": [
   "BFS and colour each newly found vertex with the opposite colour of its parent. A conflict means an odd cycle."
  ]
 },
 {
  "id": "shortest-path-dijkstra",
  "title": "Shortest Path (Dijkstra)",
  "difficulty": "Hard",
  "category": "Graphs",
  "topics": [
   "Graph",
   "Dijkstra",
   "Heap"
  ],
  "description": "An undirected weighted graph has `n` vertices and `m` edges. Print the length of the shortest path from `s` to `t`, or `-1` if `t` cannot be reached.",
  "inputFormat": "Line 1: `n`, `m`, `s`, `t`. Then `m` lines `u v w` (weight `w`).",
  "outputFormat": "Print the shortest distance or `-1`.",
  "constraints": [
   "2 <= n <= 2000",
   "0 <= m <= 10^4",
   "1 <= w <= 10^4"
  ],
  "examples": [
   {
    "input": "5 6 1 5\n1 2 2\n1 3 4\n2 3 1\n2 4 7\n3 5 3\n4 5 1",
    "output": "6",
    "explanation": "1-2-3-5 = 2+1+3 = 6"
   },
   {
    "input": "3 1 1 3\n1 2 5",
    "output": "-1",
    "explanation": "Vertex 3 is unreachable."
   }
  ],
  "totalTests": 16,
  "timeLimit": 3,
  "hints": [
   "Dijkstra with a min-heap: pop the closest unfinished vertex and relax its edges. Weights are positive, so this is correct."
  ]
 },
 {
  "id": "single-number",
  "title": "Single Number",
  "difficulty": "Easy",
  "category": "Bit Manipulation",
  "topics": [
   "Bit Manipulation",
   "Arrays"
  ],
  "description": "Every value appears exactly twice except one value that appears once. Print that value. Aim for O(n) time and O(1) extra memory.",
  "inputFormat": "Line 1: `n` (odd). Line 2: `n` integers.",
  "outputFormat": "Print the single value.",
  "constraints": [
   "1 <= n <= 10^5",
   "n is odd"
  ],
  "examples": [
   {
    "input": "3\n2 2 1",
    "output": "1"
   },
   {
    "input": "5\n4 1 2 1 2",
    "output": "4"
   }
  ],
  "totalTests": 14,
  "timeLimit": 2,
  "hints": [
   "XOR cancels equal pairs: `a ^ a = 0` and `a ^ 0 = a`."
  ]
 },
 {
  "id": "count-set-bits",
  "title": "Count Set Bits",
  "difficulty": "Easy",
  "category": "Bit Manipulation",
  "topics": [
   "Bit Manipulation"
  ],
  "description": "Print the number of `1` bits in the binary representation of `n`.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the number of set bits.",
  "constraints": [
   "0 <= n <= 10^18"
  ],
  "examples": [
   {
    "input": "11",
    "output": "3",
    "explanation": "1011 has three 1s."
   },
   {
    "input": "0",
    "output": "0"
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": [
   "Loop `n &= n - 1` - it clears the lowest set bit each time - and count the iterations."
  ]
 },
 {
  "id": "reverse-bits",
  "title": "Reverse Bits (32-bit)",
  "difficulty": "Medium",
  "category": "Bit Manipulation",
  "topics": [
   "Bit Manipulation"
  ],
  "description": "Treat `n` as an unsigned 32-bit number, reverse the order of its 32 bits and print the resulting unsigned number.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the reversed value.",
  "constraints": [
   "0 <= n < 2^32"
  ],
  "examples": [
   {
    "input": "43261596",
    "output": "964176192",
    "explanation": "00000010100101000001111010011100 reversed is 00111001011110000010100101000000 = 964176192"
   },
   {
    "input": "1",
    "output": "2147483648"
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": [
   "Use a 64-bit or unsigned type. Build the answer with `res = (res << 1) | (n & 1); n >>= 1` repeated 32 times."
  ]
 },
 {
  "id": "xor-from-1-to-n",
  "title": "XOR of 1 to N",
  "difficulty": "Medium",
  "category": "Bit Manipulation",
  "topics": [
   "Bit Manipulation",
   "Math"
  ],
  "description": "Print `1 ^ 2 ^ 3 ^ ... ^ n` (bitwise XOR).",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the XOR.",
  "constraints": [
   "1 <= n <= 10^18"
  ],
  "examples": [
   {
    "input": "5",
    "output": "1",
    "explanation": "1^2^3^4^5 = 1"
   },
   {
    "input": "4",
    "output": "4"
   }
  ],
  "totalTests": 11,
  "timeLimit": 2,
  "hints": [
   "The XOR of 1..n repeats with period 4 depending on `n % 4`: n, 1, n+1, 0."
  ]
 },
 {
  "id": "generate-parentheses",
  "title": "Generate Parentheses",
  "difficulty": "Medium",
  "category": "Backtracking",
  "topics": [
   "Backtracking",
   "Recursion"
  ],
  "description": "Print every valid combination of `n` pairs of parentheses, one per line, in lexicographically increasing order (`(` comes before `)`).",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print all valid strings, one per line.",
  "constraints": [
   "1 <= n <= 8"
  ],
  "examples": [
   {
    "input": "3",
    "output": "((()))\n(()())\n(())()\n()(())\n()()()",
    "explanation": "5 combinations"
   },
   {
    "input": "1",
    "output": "()"
   }
  ],
  "totalTests": 6,
  "timeLimit": 2,
  "hints": [
   "Recurse while tracking the number of `(` and `)` used: add `(` if fewer than n used, add `)` if it would not exceed the `(` count. Building in this order already gives sorted output."
  ]
 },
 {
  "id": "permutations",
  "title": "All Permutations",
  "difficulty": "Medium",
  "category": "Backtracking",
  "topics": [
   "Backtracking",
   "Recursion"
  ],
  "description": "Print all permutations of the numbers `1..n`, one per line (numbers separated by spaces), in lexicographically increasing order.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print `n!` lines.",
  "constraints": [
   "1 <= n <= 6"
  ],
  "examples": [
   {
    "input": "3",
    "output": "1 2 3\n1 3 2\n2 1 3\n2 3 1\n3 1 2\n3 2 1"
   },
   {
    "input": "1",
    "output": "1"
   }
  ],
  "totalTests": 6,
  "timeLimit": 2,
  "hints": [
   "Pick an unused number for each position in increasing order. This naturally generates lexicographic order."
  ]
 },
 {
  "id": "subset-sum-count",
  "title": "Count Subsets With Given Sum",
  "difficulty": "Medium",
  "category": "Backtracking",
  "topics": [
   "Backtracking",
   "DP",
   "Bit Manipulation"
  ],
  "description": "Count the subsets (choosing by position, so equal values at different positions count as different) whose elements add up to exactly `k`.",
  "inputFormat": "Line 1: `n` and `k`. Line 2: `n` positive integers.",
  "outputFormat": "Print the number of subsets.",
  "constraints": [
   "1 <= n <= 18",
   "1 <= a[i] <= 50",
   "1 <= k <= 900"
  ],
  "examples": [
   {
    "input": "4 6\n2 3 3 1",
    "output": "3",
    "explanation": "{2,3,1} twice, {3,3}"
   },
   {
    "input": "3 10\n1 2 3",
    "output": "0",
    "explanation": "No subset reaches 10."
   }
  ],
  "totalTests": 15,
  "timeLimit": 3,
  "hints": [
   "For each element choose to take it or skip it (2^n possibilities), or use a counting DP over sums."
  ]
 },
 {
  "id": "n-queens-count",
  "title": "N-Queens (Count Solutions)",
  "difficulty": "Hard",
  "category": "Backtracking",
  "topics": [
   "Backtracking",
   "Recursion"
  ],
  "description": "Place `n` queens on an `n x n` chessboard so that no two attack each other (same row, column or diagonal). Print how many distinct placements exist.",
  "inputFormat": "A single integer `n`.",
  "outputFormat": "Print the number of solutions.",
  "constraints": [
   "1 <= n <= 10"
  ],
  "examples": [
   {
    "input": "4",
    "output": "2",
    "explanation": "2 solutions"
   },
   {
    "input": "1",
    "output": "1"
   }
  ],
  "totalTests": 8,
  "timeLimit": 3,
  "hints": [
   "Place one queen per row. Track used columns and both diagonals (`row - col`, `row + col`) in sets or boolean arrays."
  ]
 }
];

export const CATEGORIES: string[] = Array.from(new Set(PROBLEMS.map((p) => p.category)));

export const getProblem = (id: string | undefined): Problem | undefined => PROBLEMS.find((p) => p.id === id);
