"""New CS 521 practice project. Run with Python 3, no extra packages."""
from collections import deque
from itertools import combinations
from check_recitation import exchanges


def recursive_rounds(n):
    """Bundle disjoint base-case calls while retaining the recitation order."""
    calls = exchanges(n)
    # Only the four base calls are paired. Stream all other calls singly.
    for index, pair in enumerate(calls):
        if index == n - 4:
            yield [pair, next(calls)]
            yield [next(calls), next(calls)]
            break
        yield [pair]
    for pair in calls:
        yield [pair]


def doubling_rounds(n):
    """One-based server numbers, paired by flipping a zero-based index bit."""
    if type(n) is not int or n < 1 or n & (n - 1):
        raise ValueError("Doubling requires a positive power of two")
    for bit in range(n.bit_length() - 1):
        mask = 1 << bit
        yield [(i+1, (i ^ mask)+1) for i in range(n) if not i & mask]


def replay(initial, rounds):
    """Return immutable snapshots including round zero. Reject conflicting calls."""
    state = tuple(map(frozenset, initial))
    yield state
    for calls in rounds:
        busy = set()
        updated = list(state)
        for a, b in calls:
            if type(a) is not int or type(b) is not int:
                raise ValueError("Server identifiers must be integers")
            if not (1 <= a <= len(state) and 1 <= b <= len(state)):
                raise ValueError("Server out of range")
            if a == b or a in busy or b in busy:
                raise ValueError("A server can participate only once per round")
            busy.update((a, b))
            updated[a-1] = updated[b-1] = state[a-1] | state[b-1]
        state = tuple(updated)
        yield state


def minimum_calls(n):
    """Exhaustive breadth-first search for small instances with distinct data."""
    if type(n) is not int or not 1 <= n <= 5:
        raise ValueError("This exhaustive experiment is limited to 1–5 servers")
    start = tuple(1 << i for i in range(n))
    goal = ((1 << n)-1,) * n
    todo = deque([(start, 0)])
    visited = {start}
    while todo:
        state, depth = todo.popleft()
        if state == goal:
            return depth
        for i, j in combinations(range(n), 2):
            after = list(state)
            after[i] = after[j] = state[i] | state[j]
            successor = tuple(after)
            if successor not in visited:
                visited.add(successor)
                todo.append((successor, depth+1))
    raise RuntimeError("No schedule found")


if __name__ == '__main__':
    print("Exact minima for n=1..5:", [minimum_calls(n) for n in range(1, 6)])
    print("servers  protocol           calls  rounds")
    for n in (4, 8, 16, 32, 64):
        for schedule in (recursive_rounds, doubling_rounds):
            rounds = list(schedule(n))
            final = list(replay([{i} for i in range(n)], rounds))[-1]
            assert all(values == set(range(n)) for values in final)
            print(f"{n:7}  {schedule.__name__:17} {sum(map(len, rounds)):5} {len(rounds):7}")
