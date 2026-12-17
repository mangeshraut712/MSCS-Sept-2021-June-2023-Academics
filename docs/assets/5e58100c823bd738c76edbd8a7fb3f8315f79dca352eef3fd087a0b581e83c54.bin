"""Reproduce the fictional catalog and workshop calculations offline."""
from pathlib import Path
from runpy import run_path
from statistics import mean

summarize = run_path(str(Path(__file__).resolve().parents[1] / "ratings.py"))["summarize"]

# Model, category, specification, price in dollars, available
CATALOG = [
    ("Ash", "drive", "SATA", 80, True),
    ("Elm", "drive", "SATA", 100, True),
    ("Oak", "drive", "SATA", 115, True),
    ("Yew", "drive", "SATA", 85, False),
    ("Pine", "drive", "NVMe", 90, True),
    ("Birch", "laptop", "i7", 800, True),
    ("Cedar", "laptop", "i7", 750, False),
    ("Maple", "laptop", "i5", 600, True),
]


def matches(category, spec, cap=None, available_only=True):
    return [name for name, kind, feature, price, stock in CATALOG
            if category == kind and feature == spec
            and (cap is None or price <= cap) and (stock or not available_only)]


def check(label, actual, expected):
    if actual != expected:
        raise ValueError(f"{label} expected {expected!r}, got {actual!r}")
    print(label, actual)


def main():
    check("Drive cap 100", matches("drive", "SATA", 100), ["Ash", "Elm"])
    check("Including unavailable", matches("drive", "SATA", 100, False),
          ["Ash", "Elm", "Yew"])
    check("Drive cap 70", matches("drive", "SATA", 70), [])
    check("Remove cap", matches("drive", "SATA"), ["Ash", "Elm", "Oak"])
    check("Laptop", matches("laptop", "i7"), ["Birch"])
    check("All i7", matches("laptop", "i7", available_only=False), ["Birch", "Cedar"])
    check("Prototype means", [mean(pair) for pair in [(4, 2), (3, 4)]], [3, 3.5])
    rows = [
        ("drive", "State lost", [2, 3, None, 3, 2]),
        ("laptop", "State lost", [4, "?", 2, None, 3]),
        ("save", "Silent save", [None] * 5),
    ]
    report = sorted(summarize(rows), key=lambda row: -(row[2] if row[2] is not None else -1))
    check("Issue, mean, review needed", [(key, score, n < 4) for key, _, score, n in report],
          [("laptop", 3, True), ("drive", 2.5, False), ("save", None, True)])


if __name__ == "__main__":
    main()
