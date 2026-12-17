"""Compare consecutive weekly allocations in a fictional two-region dataset."""
from datetime import date, timedelta


def weekly(rows, regions):
    weeks = {}
    for day, region, first, second in rows:
        week = date.fromisoformat(day)
        if week.weekday() != 0 or region not in regions:
            raise ValueError("Unexpected week or region")
        if any(type(n) is not int or n < 0 for n in (first, second)):
            raise ValueError("Expected nonnegative whole amounts")
        entries = weeks.setdefault(week, {})
        if region in entries:
            raise ValueError("Duplicate region and week")
        entries[region] = first + second
    previous = None
    for week, entries in sorted(weeks.items()):
        if entries.keys() != regions:
            raise ValueError("Incomplete coverage")
        if previous and week - previous != timedelta(days=7):
            raise ValueError("Missing week")
        yield week, sum(entries.values())
        previous = week


if __name__ == "__main__":
    data = [("2022-04-04", "A", 12, 10), ("2022-04-04", "B", 8, 10),
            ("2022-04-11", "A", 9, 6), ("2022-04-11", "B", 8, 9)]
    totals = list(weekly(data, {"A", "B"}))
    assert [n for _, n in totals] == [40, 32]
    for invalid in [data[:-1], data + data[:1]]:
        try:
            list(weekly(invalid, {"A", "B"}))
        except ValueError:
            continue
        raise AssertionError("Bad coverage accepted")
    print(f"Weekly allocation change {totals[1][1] / totals[0][1] - 1:.0%}")
