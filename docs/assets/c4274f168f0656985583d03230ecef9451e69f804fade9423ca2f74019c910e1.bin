"""Read A3's two-transaction tables directly and compute ordered conflict pairs."""
from itertools import combinations
from pathlib import Path
import xml.etree.ElementTree as ET
from zipfile import ZipFile

with ZipFile(Path(__file__).with_name("A3.docx")) as doc:
    tables = ET.fromstring(doc.read("word/document.xml")).findall(".//{*}tbl")[2:]
assert len(tables) == 8
review = Path(__file__).resolve().parents[1] / "COURSEWORK.md"
published = [line for line in review.read_text().splitlines() if line.startswith("| ") and line[2].isdigit()]
assert len(published) == len(tables)
print("| Q | RW | WR | WW | Serial order |")
print("|---|---|---|---|---|")
answers = [
    "CS 500 | Assignment 3 | Mangesh Raut",
    "Transaction schedules",
    "",
    "Positions follow the worksheet, starting at zero. A(1,2) means operations",
    "1 and 2 conflict on A. R denotes a read and W denotes a write.",
    "Read-write-read triples use the worksheet's unrepeatable read convention.",
    "Commit times and values are unspecified, so conflict pairs alone cannot",
    "establish that a transaction read uncommitted data or lost an update.",
    "",
]
for number, table in enumerate(tables, 1):
    rows = [["".join(c.itertext()).strip() for c in r.findall("{*}tc")]
            for r in table.findall("{*}tr")]
    ops = sorted((int(t), row[0], op[0], op[2]) for row in rows[1:]
                 for t, op in zip(rows[0][1:], row[1:]) if op)
    pairs = {"RW": [], "WR": [], "WW": []}
    directions = set()
    for (i, x, a, key), (j, y, b, other) in combinations(ops, 2):
        if x != y and key == other and a+b in pairs:
            pairs[a+b].append(f"{key}({i},{j})")
            directions.add((x,y))
    order = "Cycle" if len(directions) == 2 else " → ".join(next(iter(directions)))
    assert order == ("T1 → T2" if number in (3, 4, 7) else "Cycle")
    fields = [str(number), *(" ".join(values) or "—" for values in pairs.values()), order]
    result = "| " + " | ".join(fields) + " |"
    assert result == published[number - 1], (result, published[number - 1])
    print(result)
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

answer_file = review.parent / "Assignments" / "a3.txt"
assert answer_file.read_text() == "\n".join(answers)
