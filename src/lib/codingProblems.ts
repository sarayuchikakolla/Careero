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
    "explanation": "2 + 7 = 9"
   },
   {
    "input": "3 6\n3 2 4",
    "output": "1 2",
    "explanation": "2 + 4 = 6"
   }
  ],
  "totalTests": 10,
  "timeLimit": 2,
  "hints": [
   "Use a hash map to store seen values and their indices."
  ]
 }
];  

export function getProblem(id: string) {
  return PROBLEMS.find((problem) => problem.id === id);
}

export const CATEGORIES = [
  ...new Set(PROBLEMS.map((problem) => problem.category)),
].sort();