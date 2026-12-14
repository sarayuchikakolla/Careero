from core import *
YN = lambda b: "Yes" if b else "No"
L = lambda s: s.split("\n")

def alnum_pal(s):
    t = [c.lower() for c in s if c.isalnum()]
    return t == t[::-1]
add("valid-palindrome", "Valid Palindrome", "Easy", "Strings", ["Strings", "Two Pointers"],
    "Ignoring case and every character that is not a letter or digit, check whether the text reads the same forwards and backwards. Print `Yes` or `No`. (If no letters/digits remain, the answer is `Yes`.)",
    "One line of text.", "Print `Yes` or `No`.", ["1 <= length <= 2 * 10^5", "Printable ASCII characters"],
    [("A man, a plan, a canal: Panama", ""), ("race a car", "")],
    lambda s: YN(alnum_pal(L(s)[0])),
    lambda r, big: (lambda h: h + r.choice(["", "x"]) + h[::-1])(rstr(r, 20000 if big else r.randint(0, 6), "abcAB12 ,.!")).strip() or "a",
    hand=["a", "!!!", "ab", "0P", "Was it a car or a cat I saw?", "No 'x' in Nixon"], nsmall=5, nbig=1,
    brute=lambda s: YN((lambda t: t == t[::-1])("".join(c.lower() for c in L(s)[0] if c.isalnum()))),
    hints=["Use two pointers from both ends, skipping characters that are not letters or digits."])

add("valid-anagram", "Valid Anagram", "Easy", "Strings", ["Strings", "Hash Map"],
    "Two strings are anagrams if one can be rearranged into the other. Print `Yes` if they are anagrams, otherwise `No`.",
    "Line 1: string `s`. Line 2: string `t` (lowercase letters).", "Print `Yes` or `No`.", ["1 <= length <= 10^5"],
    [("listen\nsilent", ""), ("rat\ncar", "")],
    lambda s: YN(sorted(L(s)[0]) == sorted(L(s)[1])),
    lambda r, big: (lambda a: a + "\n" + (lambda b: "".join(r.sample(b, len(b))) if r.random() < .6 else rstr(r, len(a)))(list(a)))(rstr(r, 30000 if big else r.randint(1, 8), "abcd")),
    hand=["a\na", "a\nb", "ab\na", "aacc\nccac", "abc\ncba"], nsmall=6, nbig=1,
    hints=["Count the frequency of each letter in both strings and compare the counts."])

add("reverse-words", "Reverse Words in a Sentence", "Easy", "Strings", ["Strings"],
    "Reverse the order of the words in the line. Words are separated by one or more spaces. Print the words in reverse order separated by a single space, with no leading or trailing spaces.",
    "One line containing at least one word.", "Print the result.", ["1 <= length <= 10^4"],
    [("the sky is blue", ""), ("  hello   world  ", "Extra spaces are removed.")],
    lambda s: " ".join(L(s)[0].split()[::-1]),
    lambda r, big: (" " * r.randint(0, 2)).join([""] + words(r, r.randint(1, 800 if big else 6), lo=1, hi=8)).strip() or "x",
    hand=["word", "a b", "  spaced   out   text "], nsmall=5, nbig=1,
    hints=["Split on whitespace, reverse the list, join with a single space."])

def lsub(s):
    last, l, best = {}, 0, 0
    for i, c in enumerate(s):
        if c in last and last[c] >= l: l = last[c] + 1
        last[c] = i; best = max(best, i - l + 1)
    return best
def lsub_b(s):
    return max(len(set(s[i:j])) == j - i and j - i for i in range(len(s)) for j in range(i + 1, len(s) + 1))
add("longest-substring-no-repeat", "Longest Substring Without Repeating Characters", "Medium", "Strings", ["Strings", "Sliding Window", "Hash Map"],
    "Find the length of the longest substring that contains no repeated character.",
    "One line: the string `s` (no spaces).", "Print the length.", ["1 <= length <= 10^5"],
    [("abcabcbb", "\"abc\" has length 3."), ("bbbbb", "")],
    lambda s: str(lsub(L(s)[0])),
    lambda r, big: rstr(r, 90000 if big else r.randint(1, 12), "abcdefghij" if not big else "abcdefghijklmnopqrstuvwxyz0123456789"),
    hand=["a", "pwwkew", "abba", "tmmzuxt", "dvdf", "abcdef"], nsmall=6, nbig=1, brute=lambda s: str(lsub_b(L(s)[0])),
    hints=["Slide a window: keep each character's last position and move the left edge past a repeat."])

def balanced(s):
    st = []; m = {")": "(", "]": "[", "}": "{"}
    for c in s:
        if c in m:
            if not st or st.pop() != m[c]: return False
        else: st.append(c)
    return not st
def bal_b(s):
    while True:
        t = s.replace("()", "").replace("[]", "").replace("{}", "")
        if t == s: return t == ""
        s = t
add("valid-parentheses", "Valid Parentheses", "Easy", "Stacks & Queues", ["Stack", "Strings"],
    "Given a string made only of `()[]{}`, print `Yes` if every bracket is closed by the same type in the correct order, otherwise `No`.",
    "One line: the bracket string.", "Print `Yes` or `No`.", ["1 <= length <= 10^4"],
    [("()[]{}", ""), ("(]", ""), ("([{}])", "")],
    lambda s: YN(balanced(L(s)[0])),
    lambda r, big: (lambda n: rstr(r, n, "()[]{}") if r.random() < .5 else (lambda h: h + h[::-1].translate(str.maketrans("([{", ")]}")))(rstr(r, n // 2 or 1, "([{")))(r.randint(1, 9000 if big else 10)),
    hand=["(", ")", "((", "()()", "{[()]}", "{[(])}", "(((())))", "}{"], nsmall=8, nbig=1, brute=lambda s: YN(bal_b(L(s)[0])),
    hints=["Push opening brackets on a stack; on a closing bracket the top must be its partner."])

def lcp(w):
    p = w[0]
    for x in w[1:]:
        while not x.startswith(p): p = p[:-1]
    return p or "-1"
add("longest-common-prefix", "Longest Common Prefix", "Easy", "Strings", ["Strings"],
    "Print the longest prefix shared by all the words. If there is none, print `-1`.",
    "Line 1: `n`. Line 2: `n` lowercase words separated by spaces.", "Print the prefix or `-1`.", ["1 <= n <= 200", "1 <= word length <= 100"],
    [("3\nflower flow flight", "Common prefix is \"fl\"."), ("3\ndog racecar car", "")],
    lambda s: lcp(L(s)[1].split()),
    lambda r, big: (lambda p, n: f"{n}\n" + " ".join(p + rstr(r, r.randint(0, 5), "abc") for _ in range(n)))(rstr(r, r.randint(0, 6), "abc"), r.randint(1, 8)),
    hand=["1\nhello", "2\nab ab", "2\na b", "3\nabc ab a"], nsmall=6, nbig=0,
    brute=lambda s: (lambda w: next((w[0][:k] for k in range(min(map(len, w)), 0, -1) if all(x[:k] == w[0][:k] for x in w)), "-1"))(L(s)[1].split()))

def fnr(s):
    from collections import Counter
    c = Counter(s)
    return next((i for i, ch in enumerate(s) if c[ch] == 1), -1)
add("first-non-repeating-char", "First Non-Repeating Character", "Easy", "Strings", ["Strings", "Hash Map"],
    "Print the 0-based index of the first character that appears exactly once in the string, or `-1` if every character repeats.",
    "One line of lowercase letters.", "Print the index or `-1`.", ["1 <= length <= 10^5"],
    [("leetcode", "\"l\" is first unique."), ("aabb", "")],
    lambda s: str(fnr(L(s)[0])),
    lambda r, big: rstr(r, 50000 if big else r.randint(1, 10), "abcd" if not big else "abcdefghijklmnopqrstuvwxyz"),
    hand=["a", "aa", "loveleetcode", "abcabc", "abcabcd"], nsmall=6, nbig=1,
    brute=lambda s: str(next((i for i, c in enumerate(L(s)[0]) if L(s)[0].count(c) == 1), -1)))

def rle(s):
    out = []; i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]: j += 1
        out.append(f"{s[i]}{j - i}"); i = j
    return "".join(out)
add("string-compression", "Run-Length Encoding", "Easy", "Strings", ["Strings"],
    "Compress the string by replacing each run of the same character by the character followed by the run length. A single character is also followed by `1`.",
    "One line of lowercase letters.", "Print the encoded string.", ["1 <= length <= 10^5"],
    [("aaabbc", "a3b2c1"), ("abc", "a1b1c1")],
    lambda s: rle(L(s)[0]),
    lambda r, big: "".join(r.choice("abc") * r.randint(1, 15) for _ in range(r.randint(1, 3000 if big else 6))),
    hand=["a", "zzzzzzzzzzzz", "abab"], nsmall=6, nbig=1,
    brute=lambda s: "".join(k + str(len(list(g))) for k, g in itertools.groupby(L(s)[0])))

def caesar(t, k):
    k %= 26; o = []
    for c in t:
        if "a" <= c <= "z": o.append(chr((ord(c) - 97 + k) % 26 + 97))
        elif "A" <= c <= "Z": o.append(chr((ord(c) - 65 + k) % 26 + 65))
        else: o.append(c)
    return "".join(o)
add("caesar-cipher", "Caesar Cipher", "Easy", "Strings", ["Strings", "Math"],
    "Shift every letter forward by `k` positions in the alphabet, wrapping around from `z` to `a`. Keep upper/lower case. Digits, spaces and punctuation stay unchanged.",
    "Line 1: the text. Line 2: integer `k`.", "Print the encrypted text.", ["1 <= length <= 1000", "0 <= k <= 1000"],
    [("Hello, World!\n3", "Khoor, Zruog!"), ("xyz\n2", "Letters wrap around.")],
    lambda s: caesar(L(s)[0], int(L(s)[1])),
    lambda r, big: " ".join(words(r, r.randint(1, 10), "abcxyzABCXYZ019,!", 1, 8)).strip(", !") + "\n" + str(r.randint(0, 1000)),
    hand=["abc\n0", "Zz\n26", "abc XYZ\n52", "a1b2\n1"], nsmall=5, nbig=0,
    brute=lambda s: "".join((chr((ord(c) - 97 + int(L(s)[1])) % 26 + 97) if c.islower() else chr((ord(c) - 65 + int(L(s)[1])) % 26 + 65) if c.isupper() else c) for c in L(s)[0]))

add("string-rotation", "Check String Rotation", "Easy", "Strings", ["Strings"],
    "Print `Yes` if the second string can be obtained by rotating the first one (moving some characters from the front to the back), otherwise `No`.",
    "Line 1: string `a`. Line 2: string `b`.", "Print `Yes` or `No`.", ["1 <= length <= 10^4"],
    [("waterbottle\nerbottlewat", ""), ("abc\nacb", "")],
    lambda s: YN(len(L(s)[0]) == len(L(s)[1]) and L(s)[1] in L(s)[0] * 2),
    lambda r, big: (lambda a: a + "\n" + (a[(k := r.randint(0, len(a))):] + a[:k] if r.random() < .6 else rstr(r, r.choice([len(a), len(a) + 1]), "abc")))(rstr(r, r.randint(1, 3000 if big else 8), "abc")),
    hand=["a\na", "ab\nba", "ab\nab", "abc\nabcd", "aab\nbaa", "abcd\ncdab"], nsmall=6, nbig=1,
    brute=lambda s: YN(len(L(s)[0]) == len(L(s)[1]) and any(L(s)[0][i:] + L(s)[0][:i] == L(s)[1] for i in range(len(L(s)[0])))))

def lps(s):
    best = 1
    for c in range(len(s)):
        for l, r_ in ((c, c), (c, c + 1)):
            while l >= 0 and r_ < len(s) and s[l] == s[r_]: l -= 1; r_ += 1
            best = max(best, r_ - l - 1)
    return best
add("longest-palindromic-substring", "Longest Palindromic Substring", "Medium", "Strings", ["Strings", "DP", "Two Pointers"],
    "Print the length of the longest contiguous substring that is a palindrome.",
    "One line of lowercase letters.", "Print the length.", ["1 <= length <= 1000"],
    [("babad", "\"bab\" or \"aba\"."), ("cbbd", "\"bb\"")],
    lambda s: str(lps(L(s)[0])),
    lambda r, big: rstr(r, 1000 if big else r.randint(1, 12), "ab" if not big else "abc"),
    hand=["a", "ab", "aaaa", "abacdfgdcaba", "forgeeksskeegfor"], nsmall=6, nbig=1,
    brute=lambda s: str(max(j - i for i in range(len(L(s)[0])) for j in range(i + 1, len(L(s)[0]) + 1) if L(s)[0][i:j] == L(s)[0][i:j][::-1])),
    hints=["Expand around every centre (one for odd length, one for even length)."])
