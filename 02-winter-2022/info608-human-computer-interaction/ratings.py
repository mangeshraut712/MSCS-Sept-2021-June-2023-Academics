"""Audit a fictional five-rater usability review without imputing missing scores."""
from statistics import mean


def summarize(rows):
    seen = set()
    for key, description, scores in rows:
        if key in seen:
            raise ValueError(f"Duplicate finding ID {key}")
        seen.add(key)
        if len(scores) != 5:
            raise ValueError("Expected five rating slots")
        valid = [s for s in scores if type(s) is int and 0 <= s <= 4]
        yield key, description, mean(valid) if valid else None, len(valid)


if __name__ == "__main__":
    rows = [
        ("F1", "Filter resets", [1, 2, "0-", 2, 2]),
        ("F2", "Filter resets", [1, 1, 1, 1, 1]),
        ("F3", "No confirmation", [None] * 5),
    ]
    result = list(summarize(rows))
    assert [r[2:] for r in result] == [(1.75, 4), (1, 5), (None, 0)]
    for key, label, score, count in result:
        print(key, label, score, f"{count}/5 ratings")
