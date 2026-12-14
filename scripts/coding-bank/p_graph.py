from core import *
from collections import deque
YN = lambda b: "Yes" if b else "No"
def parse(s): return [list(map(int, ln.split())) for ln in s.strip().split("\n")]
def L(s): return s.split("\n")
def R0(s): return int(s.split("\n")[0].split()[0])
def one(n, a): return f"{n}\n{fa(a)}"

def rand_edges(r, n, m, directed=False):
    es = set()
    tries = 0
    while len(es) < m and tries < m * 20:
        tries += 1
        a, b = r.randint(1, n), r.randint(1, n)
        if a == b: continue
        if not directed and a > b: a, b = b, a
        es.add((a, b))
    return sorted(es)
def graph_in(n, es): return f"{n} {len(es)}\n" + "\n".join(f"{a} {b}" for a, b in es) if es else f"{n} 0"

# ---------- Grid problems ----------
def islands(g):
    R, C = len(g), len(g[0]); seen = set(); cnt = 0
    for i in range(R):
        for j in range(C):
            if g[i][j] == "1" and (i, j) not in seen:
                cnt += 1; st = [(i, j)]; seen.add((i, j))
                while st:
                    x, y = st.pop()
                    for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        a, b = x + dx, y + dy
                        if 0 <= a < R and 0 <= b < C and g[a][b] == "1" and (a, b) not in seen: seen.add((a, b)); st.append((a, b))
    return cnt
def islands_b(g):
    R, C = len(g), len(g[0]); p = list(range(R * C))
    def f(x):
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    for i in range(R):
        for j in range(C):
            if g[i][j] == "1":
                for a, b in ((i + 1, j), (i, j + 1)):
                    if a < R and b < C and g[a][b] == "1": p[f(i * C + j)] = f(a * C + b)
    return len({f(i * C + j) for i in range(R) for j in range(C) if g[i][j] == "1"})
add("number-of-islands", "Number of Islands", "Medium", "Graphs", ["Graph", "BFS", "DFS", "Matrix"],
    "A grid contains `1` (land) and `0` (water). An island is a group of land cells connected **up, down, left or right**. Count the islands.",
    "Line 1: `r` and `c`. Then `r` lines, each a string of `c` characters (`0` or `1`, no spaces).", "Print the number of islands.", ["1 <= r, c <= 300"],
    [("4 5\n11000\n11000\n00100\n00011", "3 islands"), ("2 2\n10\n01", "Diagonal cells are not connected.")],
    lambda s: str(islands(L(s)[1:1 + R0(s)])),
    lambda r, big: (lambda R, C, p: f"{R} {C}\n" + "\n".join("".join("1" if r.random() < p else "0" for _ in range(C)) for _ in range(R)))(r.randint(1, 250 if big else 6), r.randint(1, 250 if big else 6), r.choice([.3, .5, .7])),
    hand=["1 1\n0", "1 1\n1", "2 2\n11\n11", "3 3\n101\n010\n101"], nsmall=8, nbig=1,
    brute=lambda s: str(islands_b(L(s)[1:1 + R0(s)])),
    hints=["Scan the grid. At each unvisited land cell start a DFS/BFS that marks the whole island, and count one island."])

def grid_sp(g):
    R, C = len(g), len(g[0])
    for i in range(R):
        for j in range(C):
            if g[i][j] == "S": s = (i, j)
            if g[i][j] == "E": e = (i, j)
    d = {s: 0}; q = deque([s])
    while q:
        x, y = q.popleft()
        if (x, y) == e: return d[e]
        for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            a, b = x + dx, y + dy
            if 0 <= a < R and 0 <= b < C and g[a][b] != "#" and (a, b) not in d: d[(a, b)] = d[(x, y)] + 1; q.append((a, b))
    return -1
def gen_maze(r, big):
    R, C = r.randint(2, 150 if big else 6), r.randint(2, 150 if big else 6)
    g = [["#" if r.random() < .28 else "." for _ in range(C)] for _ in range(R)]
    cells = r.sample([(i, j) for i in range(R) for j in range(C)], 2)
    g[cells[0][0]][cells[0][1]] = "S"; g[cells[1][0]][cells[1][1]] = "E"
    return f"{R} {C}\n" + "\n".join("".join(x) for x in g)
add("shortest-path-in-maze", "Shortest Path in a Maze", "Medium", "Graphs", ["Graph", "BFS", "Matrix"],
    "The maze has open cells `.`, walls `#`, one start `S` and one exit `E`. You move up, down, left or right through open cells (`S` and `E` are open). Print the fewest steps from `S` to `E`, or `-1` if the exit cannot be reached.",
    "Line 1: `r` and `c`. Then `r` lines of `c` characters.", "Print the minimum number of steps or `-1`.", ["2 <= r * c", "1 <= r, c <= 300"],
    [("3 4\nS..#\n.#..\n...E", "5 steps"), ("2 3\nS#E\n.#.", "Blocked by the wall column.")],
    lambda s: str(grid_sp(L(s)[1:1 + R0(s)])),
    gen_maze, hand=["1 2\nSE", "1 3\nS#E", "2 2\nS.\n.E"], nsmall=10, nbig=1,
    hints=["Breadth-first search from S visits cells in order of distance, so the first time you reach E is the shortest path."])

def rotten(g):
    R, C = len(g), len(g[0]); q = deque((i, j) for i in range(R) for j in range(C) if g[i][j] == 2)
    fresh = sum(row.count(1) for row in g); t = 0
    while q and fresh:
        for _ in range(len(q)):
            x, y = q.popleft()
            for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                a, b = x + dx, y + dy
                if 0 <= a < R and 0 <= b < C and g[a][b] == 1: g[a][b] = 2; fresh -= 1; q.append((a, b))
        t += 1
    return t if fresh == 0 else -1
def rotten_b(g):
    R, C = len(g), len(g[0]); g = [r[:] for r in g]; t = 0
    while any(1 in r for r in g):
        new = [r[:] for r in g]; ch = False
        for i in range(R):
            for j in range(C):
                if g[i][j] == 1 and any(0 <= i + dx < R and 0 <= j + dy < C and g[i + dx][j + dy] == 2 for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))): new[i][j] = 2; ch = True
        if not ch: return -1
        g = new; t += 1
    return t
add("rotting-oranges", "Rotting Oranges", "Medium", "Graphs", ["Graph", "BFS", "Matrix"],
    "In a grid, `0` is empty, `1` is a fresh orange and `2` is a rotten orange. Every minute each fresh orange next to (up/down/left/right) a rotten one becomes rotten. Print the minutes until no fresh orange is left, or `-1` if that never happens. If there are no fresh oranges at the start the answer is `0`.",
    "Line 1: `r` and `c`. Then `r` lines with `c` integers (`0`, `1` or `2`).", "Print the minutes or `-1`.", ["1 <= r, c <= 100"],
    [("3 3\n2 1 1\n1 1 0\n0 1 1", "4"), ("3 3\n2 1 1\n0 1 1\n1 0 1", "The bottom-left orange is isolated.")],
    lambda s: str(rotten([r[:] for r in parse(s)[1:]])),
    lambda r, big: (lambda R, C: f"{R} {C}\n" + "\n".join(fa(r.choices([0, 1, 2], [2, 6, 1], k=C)) for _ in range(R)))(r.randint(1, 100 if big else 5), r.randint(1, 100 if big else 5)),
    hand=["1 1\n0", "1 1\n1", "1 1\n2", "1 2\n2 1", "2 2\n0 0\n0 0"], nsmall=10, nbig=1,
    brute=lambda s: str(rotten_b(parse(s)[1:])))

# ---------- Graph problems ----------
def components(n, es):
    p = list(range(n + 1))
    def f(x):
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    for a, b in es: p[f(a)] = f(b)
    return len({f(i) for i in range(1, n + 1)})
def comp_b(n, es):
    adj = {i: set() for i in range(1, n + 1)}
    for a, b in es: adj[a].add(b); adj[b].add(a)
    seen, c = set(), 0
    for i in range(1, n + 1):
        if i not in seen:
            c += 1; st = [i]
            while st:
                x = st.pop()
                if x in seen: continue
                seen.add(x); st += list(adj[x])
    return c
add("connected-components", "Number of Connected Components", "Easy", "Graphs", ["Graph", "DFS", "Union Find"],
    "An undirected graph has `n` vertices (numbered `1..n`) and `m` edges. Print the number of connected components.",
    "Line 1: `n` and `m`. Then `m` lines `u v`.", "Print the number of components.", ["1 <= n <= 10^5", "0 <= m <= 2 * 10^5"],
    [("5 3\n1 2\n2 3\n4 5", ""), ("4 0", "Every vertex is alone.")],
    lambda s: str(components(parse(s)[0][0], parse(s)[1:])),
    lambda r, big: (lambda n: graph_in(n, rand_edges(r, n, r.randint(0, n if not big else n // 2))))(r.randint(1, 20000 if big else 9)),
    hand=["1 0", "2 1\n1 2", "3 3\n1 2\n2 3\n1 3"], nsmall=9, nbig=1,
    brute=lambda s: str(comp_b(parse(s)[0][0], parse(s)[1:])))

def has_cycle_und(n, es):
    p = list(range(n + 1))
    def f(x):
        while p[x] != x: p[x] = p[p[x]]; x = p[x]
        return x
    for a, b in es:
        if f(a) == f(b): return True
        p[f(a)] = f(b)
    return False
def cyc_b(n, es):
    adj = {i: [] for i in range(1, n + 1)}
    for a, b in es: adj[a].append(b); adj[b].append(a)
    seen = set()
    def dfs(u, par):
        seen.add(u)
        for v in adj[u]:
            if v == par: continue
            if v in seen or dfs(v, u): return True
        return False
    return any(i not in seen and dfs(i, 0) for i in range(1, n + 1))
add("cycle-in-undirected-graph", "Cycle in an Undirected Graph", "Medium", "Graphs", ["Graph", "DFS", "Union Find"],
    "Given a simple undirected graph (no self loops, no repeated edges), print `Yes` if it contains a cycle, otherwise `No`.",
    "Line 1: `n` and `m`. Then `m` lines `u v`.", "Print `Yes` or `No`.", ["1 <= n <= 10^5", "0 <= m <= 2 * 10^5"],
    [("4 4\n1 2\n2 3\n3 4\n4 2", ""), ("3 2\n1 2\n2 3", "A path has no cycle.")],
    lambda s: YN(has_cycle_und(parse(s)[0][0], parse(s)[1:])),
    lambda r, big: (lambda n: graph_in(n, rand_edges(r, n, r.randint(0, int(n * r.choice([.6, 1.1]))))))(r.randint(1, 15000 if big else 8)),
    hand=["1 0", "2 1\n1 2", "3 3\n1 2\n2 3\n3 1", "4 2\n1 2\n3 4"], nsmall=10, nbig=1,
    brute=lambda s: YN(cyc_b(parse(s)[0][0], parse(s)[1:])),
    hints=["Union-Find: if an edge joins two vertices that are already connected, that edge closes a cycle."])

def is_dag(n, es):
    ind = [0] * (n + 1); adj = [[] for _ in range(n + 1)]
    for a, b in es: adj[a].append(b); ind[b] += 1
    q = [i for i in range(1, n + 1) if ind[i] == 0]; c = 0
    while q:
        u = q.pop(); c += 1
        for v in adj[u]:
            ind[v] -= 1
            if ind[v] == 0: q.append(v)
    return c == n
def dag_b(n, es):
    reach = [[False] * (n + 1) for _ in range(n + 1)]
    for a, b in es: reach[a][b] = True
    for k in range(1, n + 1):
        for i in range(1, n + 1):
            for j in range(1, n + 1): reach[i][j] = reach[i][j] or (reach[i][k] and reach[k][j])
    return not any(reach[i][i] for i in range(1, n + 1))
add("course-schedule", "Course Schedule (Detect Cycle in Directed Graph)", "Medium", "Graphs", ["Graph", "Topological Sort"],
    "There are `n` courses. Each line `a b` means you must finish course `a` before course `b`. Print `Yes` if all courses can be completed (no circular dependency), otherwise `No`.",
    "Line 1: `n` and `m`. Then `m` lines `a b`.", "Print `Yes` or `No`.", ["1 <= n <= 10^5", "0 <= m <= 2 * 10^5"],
    [("2 1\n1 2", ""), ("2 2\n1 2\n2 1", "Each needs the other first.")],
    lambda s: YN(is_dag(parse(s)[0][0], parse(s)[1:])),
    lambda r, big: (lambda n: (lambda es: graph_in(n, es))(rand_edges(r, n, r.randint(0, int(n * 1.2)), True)))(r.randint(1, 15000 if big else 8)),
    hand=["1 0", "3 3\n1 2\n2 3\n3 1", "3 3\n1 2\n2 3\n1 3", "4 0"], nsmall=10, nbig=1,
    brute=lambda s: YN(dag_b(parse(s)[0][0], parse(s)[1:])),
    hints=["Kahn's algorithm: repeatedly remove vertices with in-degree 0. If you remove all of them there is no cycle."])

def bip(n, es):
    adj = [[] for _ in range(n + 1)]
    for a, b in es: adj[a].append(b); adj[b].append(a)
    col = [0] * (n + 1)
    for s in range(1, n + 1):
        if col[s]: continue
        col[s] = 1; q = deque([s])
        while q:
            u = q.popleft()
            for v in adj[u]:
                if not col[v]: col[v] = 3 - col[u]; q.append(v)
                elif col[v] == col[u]: return False
    return True
def bip_b(n, es):
    return any(all((c >> (a - 1) & 1) != (c >> (b - 1) & 1) for a, b in es) for c in range(1 << n))
add("bipartite-graph", "Bipartite Graph Check", "Medium", "Graphs", ["Graph", "BFS", "Coloring"],
    "A graph is bipartite if its vertices can be coloured with two colours so that no edge joins two vertices of the same colour. Print `Yes` or `No`.",
    "Line 1: `n` and `m`. Then `m` lines `u v` (undirected, no self loops).", "Print `Yes` or `No`.", ["1 <= n <= 10^5", "0 <= m <= 2 * 10^5"],
    [("4 4\n1 2\n2 3\n3 4\n4 1", "Even cycle."), ("3 3\n1 2\n2 3\n3 1", "Odd cycle (triangle).")],
    lambda s: YN(bip(parse(s)[0][0], parse(s)[1:])),
    lambda r, big: (lambda n: graph_in(n, rand_edges(r, n, r.randint(0, int(n * r.choice([.7, 1.2]))))))(r.randint(1, 15000 if big else 9)),
    hand=["1 0", "2 1\n1 2", "5 4\n1 2\n2 3\n3 4\n4 5", "5 5\n1 2\n2 3\n3 4\n4 5\n5 1"], nsmall=10, nbig=1,
    brute=lambda s: YN(bip_b(parse(s)[0][0], parse(s)[1:])),
    hints=["BFS and colour each newly found vertex with the opposite colour of its parent. A conflict means an odd cycle."])

def dijk(n, es, s, t):
    adj = [[] for _ in range(n + 1)]
    for a, b, w in es: adj[a].append((b, w)); adj[b].append((a, w))
    INF = float("inf"); d = [INF] * (n + 1); d[s] = 0; h = [(0, s)]
    while h:
        du, u = heapq.heappop(h)
        if du > d[u]: continue
        for v, w in adj[u]:
            if du + w < d[v]: d[v] = du + w; heapq.heappush(h, (d[v], v))
    return -1 if d[t] == INF else d[t]
def bellman(n, es, s, t):
    INF = float("inf"); d = [INF] * (n + 1); d[s] = 0
    for _ in range(n):
        for a, b, w in es:
            if d[a] + w < d[b]: d[b] = d[a] + w
            if d[b] + w < d[a]: d[a] = d[b] + w
    return -1 if d[t] == INF else d[t]
def gen_dij(r, big):
    n = r.randint(2, 1500 if big else 8); m = r.randint(0, n * 3)
    es = sorted({(min(a, b), max(a, b)) for a, b in ((r.randint(1, n), r.randint(1, n)) for _ in range(m)) if a != b})
    s, t = r.randint(1, n), r.randint(1, n)
    return f"{n} {len(es)} {s} {t}\n" + "\n".join(f"{a} {b} {r.randint(1, 10**4 if big else 20)}" for a, b in es) if es else f"{n} 0 {s} {t}"
add("shortest-path-dijkstra", "Shortest Path (Dijkstra)", "Hard", "Graphs", ["Graph", "Dijkstra", "Heap"],
    "An undirected weighted graph has `n` vertices and `m` edges. Print the length of the shortest path from `s` to `t`, or `-1` if `t` cannot be reached.",
    "Line 1: `n`, `m`, `s`, `t`. Then `m` lines `u v w` (weight `w`).", "Print the shortest distance or `-1`.", ["2 <= n <= 2000", "0 <= m <= 10^4", "1 <= w <= 10^4"],
    [("5 6 1 5\n1 2 2\n1 3 4\n2 3 1\n2 4 7\n3 5 3\n4 5 1", "1-2-3-5 = 2+1+3 = 6"), ("3 1 1 3\n1 2 5", "Vertex 3 is unreachable.")],
    lambda s: (lambda h, es: str(dijk(h[0], es, h[2], h[3])))(parse(s)[0], parse(s)[1:]),
    gen_dij, hand=["2 0 1 2", "2 1 1 1\n1 2 9", "3 3 1 3\n1 2 1\n2 3 1\n1 3 5"], nsmall=10, nbig=1,
    brute=lambda s: (lambda h, es: str(bellman(h[0], es, h[2], h[3])))(parse(s)[0], parse(s)[1:]),
    hints=["Dijkstra with a min-heap: pop the closest unfinished vertex and relax its edges. Weights are positive, so this is correct."], tl=3)

# ---------- Bit manipulation ----------
add("single-number", "Single Number", "Easy", "Bit Manipulation", ["Bit Manipulation", "Arrays"],
    "Every value appears exactly twice except one value that appears once. Print that value. Aim for O(n) time and O(1) extra memory.",
    "Line 1: `n` (odd). Line 2: `n` integers.", "Print the single value.", ["1 <= n <= 10^5", "n is odd"],
    [("3\n2 2 1", ""), ("5\n4 1 2 1 2", "")],
    lambda s: str(__import__("functools").reduce(lambda a, b: a ^ b, parse(s)[1])),
    lambda r, big: (lambda k: (lambda vals, x: (lambda a: (r.shuffle(a), one(len(a), a))[1])(vals * 2 + [x]))(r.sample(range(-10**5, 10**5), k), r.randint(10**6, 2 * 10**6)))(r.randint(0, 9000 if big else 5)),
    hand=["1\n7", "1\n-7", "3\n-1 5 -1"], nsmall=8, nbig=1,
    brute=lambda s: str(next(x for x in parse(s)[1] if parse(s)[1].count(x) == 1)),
    hints=["XOR cancels equal pairs: `a ^ a = 0` and `a ^ 0 = a`."])

add("count-set-bits", "Count Set Bits", "Easy", "Bit Manipulation", ["Bit Manipulation"],
    "Print the number of `1` bits in the binary representation of `n`.",
    "A single integer `n`.", "Print the number of set bits.", ["0 <= n <= 10^18"],
    [("11", "1011 has three 1s."), ("0", "")],
    lambda s: str(bin(int(s)).count("1")),
    lambda r, big: str(r.randint(0, 10**18)),
    hand=["0", "1", "255", "1000000000000000000", "576460752303423487"], nsmall=4, nbig=0,
    hints=["Loop `n &= n - 1` - it clears the lowest set bit each time - and count the iterations."])

def rev32(n): return int(format(n, "032b")[::-1], 2)
add("reverse-bits", "Reverse Bits (32-bit)", "Medium", "Bit Manipulation", ["Bit Manipulation"],
    "Treat `n` as an unsigned 32-bit number, reverse the order of its 32 bits and print the resulting unsigned number.",
    "A single integer `n`.", "Print the reversed value.", ["0 <= n < 2^32"],
    [("43261596", "00000010100101000001111010011100 reversed is 00111001011110000010100101000000 = 964176192"), ("1", "")],
    lambda s: str(rev32(int(s))),
    lambda r, big: str(r.randint(0, 2**32 - 1)),
    hand=["0", "1", "4294967295", "2147483648", "255"], nsmall=4, nbig=0,
    hints=["Use a 64-bit or unsigned type. Build the answer with `res = (res << 1) | (n & 1); n >>= 1` repeated 32 times."])

def xor_to(n): return [n, 1, n + 1, 0][n % 4]
add("xor-from-1-to-n", "XOR of 1 to N", "Medium", "Bit Manipulation", ["Bit Manipulation", "Math"],
    "Print `1 ^ 2 ^ 3 ^ ... ^ n` (bitwise XOR).",
    "A single integer `n`.", "Print the XOR.", ["1 <= n <= 10^18"],
    [("5", "1^2^3^4^5 = 1"), ("4", "")],
    lambda s: str(xor_to(int(s))),
    lambda r, big: str(r.randint(1, 10**18)),
    hand=["1", "2", "3", "4", "1000000000000000000", "999999999999999999"], nsmall=4, nbig=0,
    brute=lambda s: str(__import__("functools").reduce(lambda a, b: a ^ b, range(1, int(s) + 1))) if int(s) < 10**5 else str(xor_to(int(s))),
    hints=["The XOR of 1..n repeats with period 4 depending on `n % 4`: n, 1, n+1, 0."])

# ---------- Backtracking / recursion ----------
def gen_paren(n):
    out = []
    def go(s, o, c):
        if len(s) == 2 * n: out.append(s); return
        if o < n: go(s + "(", o + 1, c)
        if c < o: go(s + ")", o, c + 1)
    go("", 0, 0); return sorted(out)
add("generate-parentheses", "Generate Parentheses", "Medium", "Backtracking", ["Backtracking", "Recursion"],
    "Print every valid combination of `n` pairs of parentheses, one per line, in lexicographically increasing order (`(` comes before `)`).",
    "A single integer `n`.", "Print all valid strings, one per line.", ["1 <= n <= 8"],
    [("3", "5 combinations"), ("1", "")],
    lambda s: "\n".join(gen_paren(int(s))),
    lambda r, big: str(r.randint(1, 8)),
    hand=["1", "2", "4", "8"], nsmall=2, nbig=0,
    brute=lambda s: "\n".join(sorted("".join(c) for c in set(itertools.permutations("(" * int(s) + ")" * int(s))) if all(sum(1 if ch == "(" else -1 for ch in c[:i]) >= 0 for i in range(len(c) + 1)))) if int(s) <= 4 else "\n".join(gen_paren(int(s))),
    hints=["Recurse while tracking the number of `(` and `)` used: add `(` if fewer than n used, add `)` if it would not exceed the `(` count. Building in this order already gives sorted output."])

add("permutations", "All Permutations", "Medium", "Backtracking", ["Backtracking", "Recursion"],
    "Print all permutations of the numbers `1..n`, one per line (numbers separated by spaces), in lexicographically increasing order.",
    "A single integer `n`.", "Print `n!` lines.", ["1 <= n <= 6"],
    [("3", ""), ("1", "")],
    lambda s: "\n".join(fa(p) for p in itertools.permutations(range(1, int(s) + 1))),
    lambda r, big: str(r.randint(1, 6)),
    hand=["1", "2", "4", "5", "6"], nsmall=2, nbig=0,
    hints=["Pick an unused number for each position in increasing order. This naturally generates lexicographic order."])

def subset_count(a, k):
    c = 0
    for m in range(1 << len(a)):
        if sum(a[i] for i in range(len(a)) if m >> i & 1) == k: c += 1
    return c
def subset_dp(a, k):
    d = [1] + [0] * k
    for x in a:
        for t in range(k, x - 1, -1): d[t] += d[t - x]
    return d[k]
add("subset-sum-count", "Count Subsets With Given Sum", "Medium", "Backtracking", ["Backtracking", "DP", "Bit Manipulation"],
    "Count the subsets (choosing by position, so equal values at different positions count as different) whose elements add up to exactly `k`.",
    "Line 1: `n` and `k`. Line 2: `n` positive integers.", "Print the number of subsets.", ["1 <= n <= 18", "1 <= a[i] <= 50", "1 <= k <= 900"],
    [("4 6\n2 3 3 1", "{2,3,1} twice, {3,3}"), ("3 10\n1 2 3", "No subset reaches 10.")],
    lambda s: str(subset_dp(parse(s)[1], parse(s)[0][1])),
    lambda r, big: (lambda n: f"{n} {r.randint(1, 60 if not big else 400)}\n{fa(arr(r, n, 1, 8 if not big else 50))}")(r.randint(1, 18 if big else 9)),
    hand=["1 5\n5", "1 5\n6", "4 4\n1 1 1 1", "5 15\n1 2 3 4 5"], nsmall=8, nbig=1,
    brute=lambda s: str(subset_count(parse(s)[1], parse(s)[0][1])) if parse(s)[0][0] <= 14 else str(subset_dp(parse(s)[1], parse(s)[0][1])),
    hints=["For each element choose to take it or skip it (2^n possibilities), or use a counting DP over sums."], tl=3)

def queens(n):
    cols, d1, d2 = set(), set(), set(); c = 0
    def go(r):
        nonlocal c
        if r == n: c += 1; return
        for j in range(n):
            if j in cols or r - j in d1 or r + j in d2: continue
            cols.add(j); d1.add(r - j); d2.add(r + j); go(r + 1); cols.remove(j); d1.remove(r - j); d2.remove(r + j)
    go(0); return c
add("n-queens-count", "N-Queens (Count Solutions)", "Hard", "Backtracking", ["Backtracking", "Recursion"],
    "Place `n` queens on an `n x n` chessboard so that no two attack each other (same row, column or diagonal). Print how many distinct placements exist.",
    "A single integer `n`.", "Print the number of solutions.", ["1 <= n <= 10"],
    [("4", "2 solutions"), ("1", "")],
    lambda s: str(queens(int(s))),
    lambda r, big: str(r.randint(1, 10)),
    hand=["1", "2", "3", "5", "6", "8", "10"], nsmall=1, nbig=0,
    brute=lambda s: str(sum(1 for p in itertools.permutations(range(int(s))) if all(abs(p[i] - p[j]) != j - i for i in range(int(s)) for j in range(i + 1, int(s))))) if int(s) <= 7 else str(queens(int(s))),
    hints=["Place one queen per row. Track used columns and both diagonals (`row - col`, `row + col`) in sets or boolean arrays."], tl=3)
