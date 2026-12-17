"""Check the archived CDC extract and emit weekly totals to stdout."""
from pathlib import Path
from datetime import date, timedelta
import csv
import hashlib
import itertools
import sys

path = Path(__file__).with_name("allocations.csv")
assert hashlib.sha256(path.read_bytes()).hexdigest() == "20104646fe183441fe45c0ff574131147e1b57f60889229b18c85277c929d795"
with path.open(newline="") as f:
    reader = csv.reader(f)
    assert next(reader) == ["jurisdiction", "week_of_allocations", "_1st_dose_allocations", "_2nd_dose_allocations"]
    rows = {}
    for name, timestamp, first, second in reader:
        key = name, date.fromisoformat(timestamp.split("T")[0])
        assert name.strip() and key not in rows
        rows[key] = int(first), int(second)
        assert min(rows[key]) >= 0
areas = {name for name, _ in rows}
weeks = [date(2020,12,14) + timedelta(weeks=w) for w in range(28)]
assert len(areas) == 63 and set(rows) == set(itertools.product(areas, weeks))
assert tuple(map(sum, zip(*rows.values()))) == (109476720, 109232970)
table = [["week", "first_allocations", "second_allocations", "difference"]]
for week in weeks:
    first, second = map(sum, zip(*(rows[name, week] for name in areas)))
    table.append([week.isoformat(), str(first), str(second), str(first-second)])
with path.with_name("weekly.csv").open(newline="") as saved:
    assert list(csv.reader(saved)) == table, "weekly.csv differs from the archived allocations"
# Reconcile the interpretation in the printable review with the archived rows.
review = path.with_name("DATASET-REVIEW.html").read_text()
first_counts = [int(row[1]) for row in table[1:]]
peak = first_counts.index(max(first_counts))
peak_week = weeks[peak]
drop = first_counts[peak] - first_counts[peak + 1]
first_total, second_total = map(sum, zip(*rows.values()))
for claim in (
    f"{len(rows):,} rows covering {len(areas)} jurisdictions",
    f"from {first_counts[0]:,} to {first_counts[-1]:,}",
    f"peak of {first_counts[peak]:,} on {peak_week:%B} {peak_week.day}",
    f"drop of {drop:,} the next week",
    f"{first_total:,} first doses and {second_total:,} second doses",
    f"difference of {first_total - second_total:,}",
):
    assert claim in review, f"Dataset review should report {claim}"
csv.writer(sys.stdout).writerows(table)
