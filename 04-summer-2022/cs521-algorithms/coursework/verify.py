"""Independent CS 521 checks. Run with Python 3, assertions enabled."""
from collections import Counter
from itertools import groupby, permutations, product
from math import inf
from pathlib import Path
from subprocess import run
from tempfile import TemporaryDirectory
import sys

LAB = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(LAB))
import practice


def check_corrected():
    with TemporaryDirectory() as work:
        source = LAB / "HeavyHitters.java"
        run(["javac", "-proc:none", "-d", work, str(source)], cwd=work, check=True, timeout=30)
        cases = [
            ([], []),
            ([1], [1]),
            ([2, 1], [1, 2]),
            ([2, 1, 2, 1], [1, 2]),
            ([1, 1, 2, 3], [1]),
            ([16, 2, 1, 16], [16]),
            ([1, 2, 3, 2, 1], []),
            ([1, 2, 2, 3, 2], [2]),
            ([3, 3, 3], [3]),
        ]
        for values, expected in cases:
            output = run(["java", "-cp", ".", "HeavyHitters", *map(str, values)],
                         cwd=work, check=True, capture_output=True, text=True, timeout=10).stdout
            if output.strip() != str(expected):
                raise AssertionError((values, expected, output))
        print(f"Corrected Java heavy hitters passed {len(cases)} cases")


def distances_ok(graph, d):
    """Source 0. All edge weights are nonnegative and finite."""
    if not graph or len(d) != len(graph) or d[0] != 0 or any(x < 0 for x in d):
        return False
    tight = [[] for _ in graph]
    for u, edges in enumerate(graph):
        for v, w in edges:
            if d[v] > d[u] + w:
                return False
            if d[v] == d[u] + w:
                tight[u].append(v)
    stack, seen = [0], {0}
    while stack:
        for v in tight[stack.pop()]:
            if v not in seen:
                stack.append(v)
                seen.add(v)
    return all(x == inf or v in seen for v, x in enumerate(d))


def reconstruct(values):
    i = 0
    # A marker combines finished left and right subtrees into an immutable node.
    pending = [(-inf, inf)]
    built = []
    while pending:
        lo, hi = pending.pop()
        if lo is None:
            right = built.pop()
            left = built.pop()
            built.append((hi, left, right))
        elif i == len(values) or not lo < values[i] < hi:
            built.append(None)
        else:
            x = values[i]
            i += 1
            pending.extend([(None, x), (x, hi), (lo, x)])
    if i != len(values):
        raise ValueError("Invalid preorder")
    return built.pop()


def insert(tree, x):
    if tree is None:
        return x, None, None
    key, left, right = tree
    if x < key:
        return key, insert(left, x), right
    return key, left, insert(right, x)


def preorder(tree):
    keys = []
    pending = [tree]
    while pending:
        node = pending.pop()
        if node is not None:
            key, left, right = node
            keys.append(key)
            pending.extend([right, left])
    return keys


def heavy(values):
    return {x for x, group in groupby(sorted(values)) if 2*len(list(group)) >= len(values)}


def check_archived_diagrams():
    # Homework 4 Q2, treating the unarrowed links as bidirectional.
    graph = [[] for _ in "ABCDEFGH"]
    for pair, weight in zip("AB BC AG BD DE DF GH CH EG FH EF".split(),
                            (4, 3, 5, 2, 1, 1, 1, 4, 2, 2, 1)):
        u, v = map("ABCDEFGH".index, pair)
        graph[u].append((v, weight))
        graph[v].append((u, weight))
    assert distances_ok(graph, [0, 4, 7, 6, 7, 7, 5, 6])

    # Final Q5, row and column order A, B, D, E.
    ab, bd, ae = (0, 1, 1), (1, 2, 2), (0, 3, 4)
    assert practice.path_maxima(4, [ab, bd, ae]) == [
        [None, ab, bd, ae], [ab, None, bd, ae],
        [bd, bd, None, ae], [ae, ae, ae, None],
    ]


def checks():
    check_archived_diagrams()
    assert not distances_ok([], [])
    assert not distances_ok([[]], [0, inf])
    assert not distances_ok([[(1, 1)], []], [0])
    for seq in (range(4096), range(4095, -1, -1)):
        assert preorder(reconstruct(seq)) == list(seq)
    assert reconstruct([]) is None
    for n in range(101):
        assert 3*sum(i*(i+1) for i in range(n+1)) == n*(n+1)*(n+2)
        assert sum(i*2**i for i in range(n+1)) == (n-1)*2**(n+1)+2
    for n in range(1, 8):
        most = 0
        for perm in permutations(range(n)):
            a = list(perm)
            counts = Counter()
            q = practice.partition(a, 0, n-1, counts)
            assert a[q] == perm[-1]
            assert all(x <= a[q] for x in a[:q])
            assert all(x > a[q] for x in a[q+1:])
            most = max(most, max(counts.values(), default=0))
            assert sum(counts.values()) <= 2*(n-1)
            tree = None
            for x in perm:
                tree = insert(tree, x)
            assert reconstruct(preorder(tree)) == tree
        assert most == n-1
        for a in product(range(3), repeat=n):
            assert heavy(a) == {x for x in set(a) if 2*a.count(x) >= n}
    for weights in product((0, 1, inf), repeat=6):
        graph = [[], [], []]
        for (u,v), w in zip(permutations(range(3), 2), weights):
            if w != inf:
                graph[u].append((v,w))
        # Every shortest simple path has at most two edges.
        a,b,_,c,_,d = weights
        exact = (0, min(a,b+d), min(b,a+c))
        for pair in product((0,1,2,inf), repeat=2):
            candidate = (0, *pair)
            assert distances_ok(graph, candidate) == (candidate == exact)
    # Midterm Q1. For epsilon = 1/m the strict threshold starts at m+1.
    for m in range(1, 101):
        for side in (m, m+1, 2*m):
            assert (m*side**5 < (side**2)**3) == (side > m)
    tree = reconstruct([6,3,1,4,9,8])
    assert tree == (6, (3, (1,None,None), (4,None,None)), (9, (8,None,None), None))
    assert practice.inspect(tree)[0] == [1,3,4,6,8,9]
    try:
        reconstruct([6,3,9,4])
    except ValueError:
        pass
    else:
        raise AssertionError("Accepted a preorder violating the root bound")
    graph = [[(1,5)],[(2,0)],[(1,0)]]
    assert not distances_ok(graph,[0,1,1]) and distances_ok(graph,[0,5,5])
    assert practice.top([8,3,5,3,2,9,1,6],3) == [6,8,9]
    practice.checks()
    print("HW1–4 and final checks passed")


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O")
    checks()
    if "--java" in sys.argv:
        check_corrected()
