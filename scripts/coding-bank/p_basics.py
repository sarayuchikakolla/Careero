from core import *


def is_prime(n):
    if n < 2: return False
    if n % 2 == 0: return n == 2
    i = 3
    while i * i <= n:
        if n % i == 0: return False
        i += 2
    return True

def next_prime(n):
    while not is_prime(n): n += 1
    return n

YN = lambda b: "Yes" if b else "No"

add("even-or-odd", "Even or Odd", "Easy", "Basics", ["Math", "Conditionals"],
    "Given an integer `n`, print `Even` if it is even, otherwise print `Odd`.",
    "A single integer `n`.", "Print `Even` or `Odd`.", ["-10^9 <= n <= 10^9"],
    [("4", ""), ("-7", "Negative numbers can be odd too.")],
    lambda s: "Even" if int(s) % 2 == 0 else "Odd",
    lambda r, big: str(r.randint(-10**9, 10**9)),
    hand=["0", "1", "-1", "1000000000", "-1000000000"], nsmall=3, nbig=0,
    hints=["Use the remainder operator `%`. Careful: in some languages `-7 % 2` is `-1`, not `1`."])

add("factorial", "Factorial", "Easy", "Basics", ["Math", "Loops"],
    "Print the factorial of `n` (`n! = 1 * 2 * ... * n`, and `0! = 1`).",
    "A single integer `n`.", "Print `n!`.", ["0 <= n <= 20"],
    [("5", "5! = 120"), ("0", "0! is defined as 1.")],
    lambda s: str(math.factorial(int(s))),
    lambda r, big: str(r.randint(0, 20)),
    hand=["0", "1", "10", "20", "13"], nsmall=2, nbig=0,
    hints=["20! does not fit in a 32-bit integer. Use `long long` / `long` / 64-bit types."])

def fib(n):
    a, b = 0, 1
    for _ in range(n): a, b = b, a + b
    return a
add("fibonacci-nth", "Nth Fibonacci Number", "Easy", "Basics", ["Math", "Loops", "DP"],
    "The Fibonacci sequence starts `F(0) = 0`, `F(1) = 1`, and `F(n) = F(n-1) + F(n-2)`. Print `F(n)`.",
    "A single integer `n`.", "Print `F(n)`.", ["0 <= n <= 90"],
    [("10", "0 1 1 2 3 5 8 13 21 34 55"), ("1", "")],
    lambda s: str(fib(int(s))),
    lambda r, big: str(r.randint(0, 90)),
    hand=["0", "2", "50", "90"], nsmall=2, nbig=0,
    hints=["A plain recursive solution is far too slow for n = 90. Use a loop with two variables.", "F(90) needs a 64-bit integer."])

add("prime-check", "Prime Number Check", "Easy", "Basics", ["Math", "Number Theory"],
    "Print `Prime` if `n` is a prime number, otherwise print `Not Prime`.",
    "A single integer `n`.", "Print `Prime` or `Not Prime`.", ["1 <= n <= 10^9"],
    [("17", ""), ("1", "1 is not prime.")],
    lambda s: "Prime" if is_prime(int(s)) else "Not Prime",
    lambda r, big: str(r.choice([r.randint(1, 10**9), next_prime(r.randint(10**8, 10**9)), r.randint(1, 100)])),
    hand=["1", "2", "3", "4", "97", "999999937", "1000000000", "999999999"], nsmall=3, nbig=0,
    hints=["You only need to test divisors up to sqrt(n).", "Use `i * i <= n` and 64-bit arithmetic to avoid overflow."])

def rev_num(n):
    s = -1 if n < 0 else 1
    return s * int(str(abs(n))[::-1])
add("reverse-number", "Reverse a Number", "Easy", "Basics", ["Math", "Loops"],
    "Reverse the digits of integer `n`. Keep the sign. Leading zeros of the result are dropped (`1200` becomes `21`).",
    "A single integer `n`.", "Print the reversed number.", ["-10^9 <= n <= 10^9"],
    [("12345", ""), ("-120", "Sign is kept, leading zeros dropped: -21.")],
    lambda s: str(rev_num(int(s))),
    lambda r, big: str(r.randint(-10**9, 10**9)),
    hand=["0", "1200", "-1000000000", "7", "100"], nsmall=3, nbig=0,
    hints=["Repeatedly take `n % 10` and build `rev = rev * 10 + digit`."])

add("palindrome-number", "Palindrome Number", "Easy", "Basics", ["Math"],
    "Print `Yes` if integer `n` reads the same forwards and backwards, otherwise `No`. Negative numbers are never palindromes.",
    "A single integer `n`.", "Print `Yes` or `No`.", ["-10^9 <= n <= 10^9"],
    [("121", ""), ("-121", "Reads 121- backwards, so it is not a palindrome.")],
    lambda s: YN(int(s) >= 0 and str(int(s)) == str(int(s))[::-1]),
    lambda r, big: str(r.choice([r.randint(-10**9, 10**9), int(str(x := r.randint(1, 9999)) + str(x)[::-1])])),
    hand=["0", "10", "12321", "-1", "1000000001", "100"], nsmall=3, nbig=0)

def arm(n):
    d = str(n)
    return sum(int(c) ** len(d) for c in d) == n
add("armstrong-number", "Armstrong Number", "Easy", "Basics", ["Math"],
    "A number is an Armstrong number if it equals the sum of its digits each raised to the power of the number of digits (e.g. `153 = 1^3 + 5^3 + 3^3`). Print `Yes` or `No`.",
    "A single integer `n`.", "Print `Yes` or `No`.", ["0 <= n <= 10^9"],
    [("153", ""), ("123", "")],
    lambda s: YN(arm(int(s))),
    lambda r, big: str(r.choice([r.randint(0, 10**9), r.choice([0, 1, 9, 153, 370, 371, 407, 1634, 8208, 9474, 54748, 92727, 93084, 548834, 1741725, 4210818, 9800817, 9926315, 24678050, 146511208, 472335975])])),
    hand=["0", "1", "10", "9474", "9475", "548834", "999999999"], nsmall=3, nbig=0,
    hints=["Count the digits first, then sum `digit^count`. Do the power with integer math (no floating point)."])

add("sum-of-digits", "Sum of Digits", "Easy", "Basics", ["Math", "Loops"],
    "Print the sum of the digits of `n`.",
    "A single non-negative integer `n`.", "Print the digit sum.", ["0 <= n <= 10^18"],
    [("12345", "1+2+3+4+5 = 15")],
    lambda s: str(sum(map(int, s.strip()))),
    lambda r, big: str(r.randint(0, 10**18)),
    hand=["0", "9", "1000000000000000000", "999999999999999999"], nsmall=3, nbig=0,
    hints=["n can be as large as 10^18, so use a 64-bit integer (or read it as a string)."])

add("gcd-and-lcm", "GCD and LCM", "Easy", "Basics", ["Math", "Number Theory"],
    "Given two positive integers `a` and `b`, print their greatest common divisor and least common multiple.",
    "Two integers `a` and `b` on one line.", "Print `gcd lcm` separated by a space.", ["1 <= a, b <= 10^9"],
    [("12 18", "gcd = 6, lcm = 36")],
    lambda s: f"{math.gcd(*ints(s))} {math.lcm(*ints(s))}",
    lambda r, big: f"{r.randint(1, 10**9)} {r.randint(1, 10**9)}" if r.random() < .5 else f"{(g := r.randint(1, 1000))*r.randint(1, 1000)} {g*r.randint(1, 1000)}",
    hand=["1 1", "1000000000 1000000000", "999999937 1000000000", "7 13", "1000000000 1"], nsmall=3, nbig=0,
    hints=["Euclid: `gcd(a, b) = gcd(b, a % b)`.", "lcm = a / gcd * b. Divide first, and use 64-bit - the result can reach 10^18."])

def vowels(s): return sum(1 for c in s if c.lower() in "aeiou")
add("count-vowels", "Count Vowels", "Easy", "Basics", ["Strings"],
    "Count the vowels (`a e i o u`, upper or lower case) in the given line of text.",
    "One line of text (it may contain spaces and punctuation).", "Print the number of vowels.", ["1 <= length <= 1000"],
    [("Hello World", "e, o, o"), ("rhythm", "No vowels, so the answer is 0.")],
    lambda s: str(vowels(s.split("\n")[0])),
    lambda r, big: " ".join(words(r, r.randint(1, 15), "abcdeEfgAhiIjklmnOoUpqrstuvwxyz,.!", 1, 8)).strip(". ,!") or "a",
    hand=["AEIOU aeiou", "xyz", "Why? Because."], nsmall=4, nbig=0,
    hints=["Read the whole line (not just one word) - use `getline` / `readLine` / `input()`."])

add("leap-year", "Leap Year", "Easy", "Basics", ["Math", "Conditionals"],
    "A year is a leap year if it is divisible by 4, except century years, which must be divisible by 400. Print `Leap Year` or `Not a Leap Year`.",
    "A single integer `year`.", "Print `Leap Year` or `Not a Leap Year`.", ["1 <= year <= 9999"],
    [("2024", ""), ("1900", "Divisible by 100 but not by 400.")],
    lambda s: "Leap Year" if (lambda y: y % 4 == 0 and (y % 100 != 0 or y % 400 == 0))(int(s)) else "Not a Leap Year",
    lambda r, big: str(r.randint(1, 9999)),
    hand=["2000", "1900", "2100", "2024", "2023", "4", "100", "400"], nsmall=2, nbig=0)

add("fizzbuzz", "FizzBuzz", "Easy", "Basics", ["Loops", "Conditionals"],
    "For every number from 1 to `n` print on its own line: `FizzBuzz` if it is divisible by 3 and 5, `Fizz` if divisible by 3, `Buzz` if divisible by 5, otherwise the number itself.",
    "A single integer `n`.", "Print `n` lines.", ["1 <= n <= 1000"],
    [("5", "1, 2, Fizz, 4, Buzz")],
    lambda s: "\n".join("FizzBuzz" if i % 15 == 0 else "Fizz" if i % 3 == 0 else "Buzz" if i % 5 == 0 else str(i) for i in range(1, int(s) + 1)),
    lambda r, big: str(r.randint(1, 1000)),
    hand=["1", "15", "100", "1000"], nsmall=2, nbig=0,
    hints=["Test divisibility by 15 (or by both 3 and 5) first."])

def second_largest(a):
    d = sorted(set(a))
    return str(d[-2]) if len(d) >= 2 else "-1"
add("second-largest", "Second Largest Element", "Easy", "Arrays", ["Arrays"],
    "Print the second largest **distinct** value in the array, or `-1` if there is no such value.",
    "Line 1: `n`. Line 2: `n` integers.", "Print the answer.", ["1 <= n <= 10^5", "-10^9 <= a[i] <= 10^9"],
    [("5\n10 5 8 20 20", "Distinct values are 5, 8, 10, 20, so the answer is 10."), ("3\n7 7 7", "Only one distinct value.")],
    lambda s: second_largest(ints(s)[1:]),
    lambda r, big: (lambda n: f"{n}\n{fa(arr(r, n, -10**9 if big else -5, 10**9 if big else 5))}")(r.randint(1, 8000 if big else 10)),
    hand=["1\n5", "2\n1 2", "2\n3 3", "4\n-5 -1 -1 -9"], nsmall=5, nbig=1,
    brute=lambda s: (lambda a: str(sorted(set(a), reverse=True)[1]) if len(set(a)) > 1 else "-1")(ints(s)[1:]),
    hints=["Track the largest and second largest in one pass, updating only on strictly greater values."])

add("pattern-right-triangle", "Right Triangle Pattern", "Easy", "Basics", ["Patterns", "Loops"],
    "Print a right-angled triangle of `*` with `n` rows. Row `i` has `i` stars.",
    "A single integer `n`.", "Print `n` lines of stars.", ["1 <= n <= 50"],
    [("4", "")],
    lambda s: "\n".join("*" * i for i in range(1, int(s) + 1)),
    lambda r, big: str(r.randint(1, 50)),
    hand=["1", "2", "50"], nsmall=2, nbig=0)

add("pattern-pyramid", "Star Pyramid Pattern", "Easy", "Basics", ["Patterns", "Loops"],
    "Print a centred pyramid of `*` with `n` rows. Row `i` has `n - i` leading spaces followed by `2i - 1` stars. Do not print trailing spaces.",
    "A single integer `n`.", "Print `n` lines.", ["1 <= n <= 30"],
    [("3", "")],
    lambda s: "\n".join(" " * (int(s) - i) + "*" * (2 * i - 1) for i in range(1, int(s) + 1)),
    lambda r, big: str(r.randint(1, 30)),
    hand=["1", "2", "5", "30"], nsmall=2, nbig=0)

add("power-of-two", "Power of Two", "Easy", "Bit Manipulation", ["Math", "Bit Manipulation"],
    "Print `Yes` if `n` is a power of two (1, 2, 4, 8, ...), otherwise `No`.",
    "A single integer `n`.", "Print `Yes` or `No`.", ["-10^18 <= n <= 10^18"],
    [("16", ""), ("18", "")],
    lambda s: YN(int(s) > 0 and int(s) & (int(s) - 1) == 0),
    lambda r, big: str(r.choice([2 ** r.randint(0, 59), r.randint(-10**18, 10**18), 2 ** r.randint(1, 59) + r.choice([-1, 1])])),
    hand=["1", "0", "-8", "1000000000000000000", "576460752303423488"], nsmall=4, nbig=0,
    hints=["A power of two has exactly one set bit: `n > 0 && (n & (n - 1)) == 0`."])

add("binary-representation", "Decimal to Binary", "Easy", "Basics", ["Math", "Bit Manipulation"],
    "Print the binary representation of the non-negative integer `n` (no leading zeros; `0` prints `0`).",
    "A single integer `n`.", "Print the binary string.", ["0 <= n <= 10^18"],
    [("10", "10 = 1010 in binary"), ("0", "")],
    lambda s: bin(int(s))[2:],
    lambda r, big: str(r.randint(0, 10**18)),
    hand=["0", "1", "2", "255", "1000000000000000000"], nsmall=3, nbig=0,
    hints=["Repeatedly divide by 2 and collect remainders, then reverse."])

def sieve_count(n):
    if n < 2: return 0
    s = bytearray([1]) * (n + 1); s[0] = s[1] = 0
    for i in range(2, int(n ** .5) + 1):
        if s[i]: s[i*i::i] = bytearray(len(s[i*i::i]))
    return sum(s)
add("count-primes", "Count Primes (Sieve)", "Medium", "Number Theory", ["Math", "Sieve"],
    "Print how many prime numbers are less than or equal to `n`.",
    "A single integer `n`.", "Print the count.", ["1 <= n <= 10^6"],
    [("10", "2, 3, 5, 7"), ("1", "")],
    lambda s: str(sieve_count(int(s))),
    lambda r, big: str(10**6 if big else r.randint(1, 5000)),
    hand=["2", "100", "999983", "1000000"], nsmall=3, nbig=1,
    brute=lambda s: str(sum(1 for k in range(2, int(s) + 1) if all(k % d for d in range(2, int(k**.5) + 1)))) if int(s) < 3000 else str(sieve_count(int(s))),
    hints=["Checking every number separately is too slow. Use the Sieve of Eratosthenes."], tl=2)

add("trailing-zeros-factorial", "Trailing Zeros in Factorial", "Medium", "Number Theory", ["Math"],
    "Print the number of trailing zeros in `n!` (do not compute the factorial).",
    "A single integer `n`.", "Print the count.", ["0 <= n <= 10^18"],
    [("5", "5! = 120"), ("100", "")],
    lambda s: str(sum(int(s) // 5 ** k for k in range(1, 30))),
    lambda r, big: str(r.randint(0, 10**18 if big else 10**5)),
    hand=["0", "4", "25", "125", "1000000000000000000"], nsmall=3, nbig=1,
    brute=lambda s: (lambda n: str(len(str(math.factorial(n))) - len(str(math.factorial(n)).rstrip("0"))))(int(s)) if int(s) < 3000 else str(sum(int(s) // 5 ** k for k in range(1, 30))),
    hints=["Every trailing zero comes from a factor pair 2 x 5, and 5s are the scarce ones.", "Answer = n/5 + n/25 + n/125 + ..."])
