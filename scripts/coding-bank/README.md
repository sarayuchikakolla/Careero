# Coding problem bank

The 106 problems live here as Python. Running `emit.py` regenerates two files:

* `src/lib/codingProblems.ts`: statements and example tests shown in the app
* `supabase/functions/_shared/problemTests.ts`: all test cases (incl. hidden ones), used only by the `run-code` function

Every expected output is computed by the problem's reference solution (`solve`), and where a problem has a `brute`
solution the two are compared on every small test, so a wrong answer key cannot slip in.

```
python3 scripts/coding-bank/check.py        # validate everything
python3 scripts/coding-bank/emit.py .       # regenerate the two files (run from the project root)
npx supabase functions deploy run-code --project-ref <ref>   # tests ship with the function
```

## Adding a problem

Add a block like this to any `p_*.py` file (or create a new one and list it in `emit.py` and `check.py`):

```python
add("my-problem", "My Problem", "Easy", "Arrays", ["Arrays", "Hashing"],
    "Statement text. Use `backticks` for inline code.",
    "Line 1: `n`. Line 2: `n` integers.",          # input format
    "Print the answer.",                            # output format
    ["1 <= n <= 10^5"],                             # constraints
    [("3\n1 2 3", "explanation of this example")],  # visible examples (input, explanation)
    lambda s: str(sum(map(int, s.split()[1:]))),    # reference solution: input text -> expected output text
    lambda r, big: "3\n" + " ".join(str(r.randint(1, 9)) for _ in range(3)),  # random test generator
    hand=["1\n5"],                                  # hand-written edge cases (hidden)
    nsmall=6, nbig=1,                               # how many random small / large hidden tests
    brute=lambda s: ...,                            # optional independent slow solution to cross-check
    hints=["A short hint."], tl=2)                  # time limit in seconds
```

Rules that keep judging fair: every input must have exactly one correct output, outputs are compared line by line
ignoring trailing spaces, and inputs are limited to 100,000 characters.
