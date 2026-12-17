"""Recompute the revised A3 analysis from the student response traces."""
from itertools import combinations
from pathlib import Path

root = Path(__file__).resolve().parent
traces = (root / "traces.txt").read_text().splitlines()
assert len(traces) == 8
answers = [
    "Transaction analysis · A3",
    "Transaction schedules",
    "",
    "Positions follow the worksheet, starting at zero. A(1,2) means operations",
    "1 and 2 conflict on A. R denotes a read and W denotes a write.",
    "Read-write-read triples use the worksheet's unrepeatable read convention.",
    "Commit times and values are unspecified, so conflict pairs alone cannot",
    "establish that a transaction read uncommitted data or lost an update.",
    "",
]
for number, trace in enumerate(traces, 1):
    ops = [(int(i), "T"+tx, a, k) for i, tx, a, k in trace.split()]
    pairs = {"RW": [], "WR": [], "WW": []}
    directions = set()
    for (i, x, a, key), (j, y, b, other) in combinations(ops, 2):
        if x != y and key == other and a+b in pairs:
            pairs[a+b].append(f"{key}({i},{j})")
            directions.add((x,y))
    order = "Cycle" if len(directions) == 2 else " → ".join(next(iter(directions)))
    assert order == ("T1 → T2" if number in (3, 4, 7) else "Cycle")
    triples = [
        f"{key}({i},{j},{k})"
        for (i, x, a, key), (j, y, b, middle), (k, z, c, last) in combinations(ops, 3)
        if x == z != y and key == middle == last and a+b+c == "RWR"
    ]
    answers.extend([
        f"Q{number}",
        *(f"{kind} pairs: {' '.join(items) or 'none'}" for kind, items in pairs.items()),
        f"Read-write-read patterns: {' '.join(triples) or 'none'}",
        "Conflict serializable? " + ("No" if order == "Cycle" else f"Yes, {order}"),
        "",
    ])

assert (root / "a3.txt").read_text() == "\n".join(answers)
print("A3 passed all eight schedules")
