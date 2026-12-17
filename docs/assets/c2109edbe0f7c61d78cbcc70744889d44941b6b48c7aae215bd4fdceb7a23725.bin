"""Use a new in-memory SQLite database each time."""
from pathlib import Path
import sqlite3

db = sqlite3.connect(":memory:")
db.executescript(Path(__file__).with_name("catalog.sql").read_text())
query = "SELECT label, items, cents FROM summary ORDER BY id"
rows = db.execute(query).fetchall()
assert rows == [("Books", 2, 1645), ("Tools", 1, 500), ("Games", 0, 0)]
for row in rows:
    print(*row)
db.execute("INSERT INTO category VALUES (4, 'Books')")
assert db.execute(query).fetchall()[-1] == ("Books", 0, 0)
for values in [(13, 99, 0), (14, 1, -1)]:
    try:
        db.execute("INSERT INTO product VALUES (?, ?, ?)", values)
    except sqlite3.IntegrityError:
        continue
    raise AssertionError("Invalid product accepted")
db.close()
