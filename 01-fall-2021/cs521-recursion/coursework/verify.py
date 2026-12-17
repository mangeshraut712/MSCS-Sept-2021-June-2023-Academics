#!/usr/bin/env python3
"""Run the CS 521 lab tests and compare the printed results to the study table."""
from pathlib import Path
import subprocess
import sys

HERE = Path(__file__).resolve().parent


def run(script, *args):
    return subprocess.check_output(
        [sys.executable, "-B", script, *args], cwd=HERE.parent, text=True
    )


def main():
    for suite in ("check_recitation.py", "test_practice.py"):
        run(suite, "-v")
    expected = []
    for row in (HERE / "practice.md").read_text(encoding="utf-8").splitlines():
        if row.startswith("| ") and row.endswith(" |"):
            fields = [cell.strip() for cell in row.strip("|").split("|")]
            if len(fields) == 5 and all(cell.isdecimal() for cell in fields):
                n, rc, rr, dc, dr = fields
                expected.extend([[n, "recursive_rounds", rc, rr],
                                 [n, "doubling_rounds", dc, dr]])
    output = run("practice_project.py")
    print(output, end="")
    if len(expected) != 10 or [line.split() for line in output.splitlines()[2:]] != expected:
        raise SystemExit("Project output differs from the five worked examples.")


if __name__ == "__main__":
    main()
