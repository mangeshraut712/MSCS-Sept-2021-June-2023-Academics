"""Supplemental CS 521 implementations and finite cross-checks."""
from collections import deque
from itertools import combinations, permutations, product
from random import Random


def select(items, i):
    """Zero-based deterministic selection by medians of groups of five."""
    if len(items) <= 5:
        return sorted(items)[i]
    groups = [items[j:j+5] for j in range(0, len(items), 5)]
    pivot = select([sorted(g)[len(g)//2] for g in groups], len(groups)//2)
    low = [x for x in items if x < pivot]
    high = [x for x in items if x > pivot]
    if i < len(low):
        return select(low, i)
    if i >= len(items)-len(high):
        return select(high, i-len(items)+len(high))
    return pivot


def ranks(a):
    assert a and len(a) & (len(a)-1) == 0
    pool = [(v, i) for i, v in enumerate(a)]
    answers = [max(a)]
    while len(pool) > 1:
        cut = select(pool, len(pool)//2-1)
        pool = [v for v in pool if v <= cut]
        answers.append(cut[0])
    return answers[::-1]


def top(a, k):
    assert 1 <= k <= len(a)
    tagged = [(v, i) for i, v in enumerate(a)]
    cutoff = select(tagged, len(a)-k)
    return sorted(v for v, i in tagged if (v, i) >= cutoff)


def partition(a, lo, hi, counts=None):
    """Partition inclusive bounds using HW2 Q2, correcting the largest pivot case."""
    pivot = a[hi]
    i = lo
    while i < hi and a[i] <= pivot:
        i += 1
    if i == hi:
        return hi
    for j in range(i+1, hi+1):
        if a[j] <= pivot:
            if counts is not None:
                counts.update([a[i], a[j]])
            a[i], a[j] = a[j], a[i]
            i += 1
    return i-1


def almost(a, k):
    if k < 0:
        raise ValueError("Negative error bound")
    result = list(a)
    pending = [(0, len(result)-1)]
    while pending:
        lo, hi = pending.pop()
        if hi-lo <= k:
            continue
        q = partition(result, lo, hi)
        pending.extend([(lo, q-1), (q+1, hi)])
    return result


def balanced(a, lo, hi):
    if lo == hi:
        return None
    m = (lo+hi)//2
    return a[m], balanced(a, lo, m), balanced(a, m+1, hi)


def inspect(tree):
    if not tree:
        return [], 0
    root, left, right = tree
    a, h = inspect(left)
    b, j = inspect(right)
    assert abs(h-j) <= 1
    return a+[root]+b, max(h,j)+1


def cycle(graph):
    if graph and sum(map(len, graph)) >= 2*len(graph):
        return True
    seen = [False]*len(graph)
    for root in range(len(graph)):
        if seen[root]:
            continue
        seen[root] = True
        pending = [(root, None)]
        while pending:
            u, parent = pending.pop()
            for v in graph[u]:
                if v == parent:
                    continue
                if seen[v]:
                    return True
                seen[v] = True
                pending.append((v, u))
    return False


def degrees(graph):
    incoming = [0]*len(graph)
    for edges in graph:
        for v in edges:
            incoming[v] += 1
    return incoming, list(map(len, graph))


def schedule(graph):
    degree, _ = degrees(graph)
    ready = deque(i for i, count in enumerate(degree) if not count)
    order = []
    while ready:
        u = ready.popleft()
        order.append(u)
        for v in graph[u]:
            degree[v] -= 1
            if degree[v] == 0:
                ready.append(v)
    return order if len(order) == len(graph) else None


def path_maxima(n, edges):
    graph = [[] for _ in range(n)]
    for e in edges:
        u,v,_ = e
        graph[u].append((v,e))
        graph[v].append((u,e))
    result = []
    for start in range(n):
        row = [None]*n
        stack = [(start, None)]
        while stack:
            u, parent = stack.pop()
            for v, e in graph[u]:
                if v != parent:
                    row[v] = e if row[u] is None or e[2] > row[u][2] else row[u]
                    stack.append((v,u))
        result.append(row)
    return result


def checks():
    n = 2048
    ascending = list(range(n))
    assert almost(ascending, 0) == ascending
    assert almost(ascending[::-1], 0) == ascending
    chain = [ascending[max(i-1, 0):i] + ascending[i+1:i+2] for i in ascending]
    chain.append([])  # Keep E < V even after closing the cycle.
    assert not cycle(chain)
    chain[0].append(n-1)
    chain[n-1].append(0)
    assert cycle(chain)
    assert degrees([[0, 1, 1], []]) == ([1, 2], [3, 0])
    rng = Random(521)
    assert ranks([8,3,5,3,2,9,1,6]) == [1,2,3,9]
    for i in range(11):
        a = [rng.randrange(30) for _ in range(2**i)]
        expected = sorted(a)
        assert ranks(a) == [expected[2**j-1] for j in range(i+1)]
        for k in {1,len(a),max(1,len(a)//3)}:
            assert top(a,k) == expected[-k:]
    for a in product(range(3), repeat=6):
        for k in range(6):
            b = almost(list(a), k)
            assert sorted(a) == sorted(b)
            assert all(b[i] <= b[j] for i in range(6) for j in range(i+k+1,6))
    for n in range(256):
        a = list(range(n))
        assert inspect(balanced(a,0,n)) == (a, n.bit_length())
    for flags in product((0,1), repeat=12):
        edges = [e for e, enabled in zip(permutations(range(4),2), flags) if enabled]
        graph = [[v for u,v in edges if u == i] for i in range(4)]
        assert degrees(graph) == ([sum(v == i for _, v in edges) for i in range(4)],
                                  [sum(u == i for u, _ in edges) for i in range(4)])
        valid = [p for p in permutations(range(4))
                 if all(p.index(u)<p.index(v) for u,v in edges)]
        order = schedule(graph)
        assert (order is None and not valid) or (order is not None and tuple(order) in valid)
    # Compare DFS with component merging on every five-vertex simple graph.
    for flags in product((0,1), repeat=10):
        graph = [[] for _ in range(5)]
        component = list(range(5))
        found = False
        for (u,v), enabled in zip(combinations(range(5),2),flags):
            if enabled:
                graph[u].append(v)
                graph[v].append(u)
                x,y = component[u],component[v]
                found |= x == y
                component = [x if z == y else z for z in component]
        assert cycle(graph) == found
    # On four vertices, three acyclic edges form a spanning tree.
    pairs = list(combinations(range(4),2))
    trees = []
    for ids in combinations(range(6),3):
        graph = [[] for _ in range(4)]
        for i in ids:
            u,v = pairs[i]
            graph[u].append(v)
            graph[v].append(u)
        if not cycle(graph):
            trees.append(ids)
    assert len(trees) == 16
    for weights in product((-2,1),repeat=6):
        costs = [sum(weights[i] for i in t) for t in trees]
        chosen = trees[costs.index(min(costs))]
        for idx in chosen:
            assert min(costs)-3 == min(c-3*(idx in t) for c,t in zip(costs,trees))
        tree = [(*pairs[i],weights[i]) for i in chosen]
        maxima = path_maxima(4, tree)
        for u,v in pairs:
            # A tree edge lies on u–v exactly when removing it separates u and v.
            path = []
            for removed in tree:
                reached = {u}
                for _ in range(3):
                    for e in tree:
                        if e != removed and reached.intersection(e[:2]):
                            reached.update(e[:2])
                if v not in reached:
                    path.append(removed)
            for edge in (maxima[u][v], maxima[v][u]):
                assert edge in path and edge[2] == max(e[2] for e in path)
    print("Practice and additional HW2–4 and final checks passed")


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError("Run with assertions enabled")
    checks()
