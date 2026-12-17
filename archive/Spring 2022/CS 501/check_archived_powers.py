"""Check the six saved Project 1 rows and repeat them without overwriting the archive."""
from pathlib import Path
import re
import subprocess
import tempfile


def check(text):
    rows = [list(map(int, re.findall(r"-?\d+", line)))
            for line in text.splitlines() if line.startswith("||")]
    expected = [[2, i, *([2**i] * 3)] for i in range(6)]
    if rows[:6] != expected or len(rows) != 12:
        raise ValueError("Expected six exact powers of two followed by six timing rows")
    for i, row in enumerate(rows[6:]):
        if len(row) != 5 or row[:2] != [2, i]:
            raise ValueError(f"Invalid timing row for exponent {i}")
    averages = [sum(row[j] for row in rows[6:]) // 6 for j in (2, 3, 4)]
    saved = re.findall(r"^\s*(?:Built-In|myPower[12]):\s*(\d+)\s*$", text, re.M)
    if list(map(int, saved)) != averages:
        raise ValueError(f"Expected integer averages {averages}, got {saved}")


if __name__ == "__main__":
    source = Path(__file__).resolve().parent / "Proj1Final"
    check((source / "ExponentResults.txt").read_text())
    with tempfile.TemporaryDirectory() as work:
        subprocess.run(["javac", "-d", work, source / "ExponentTimings.java"],
                       cwd=work, check=True, timeout=30)
        subprocess.run(["java", "-cp", work, "ExponentTimings"], input="2\n5\n",
                       cwd=work, text=True, stdout=subprocess.PIPE, check=True, timeout=15)
        check((Path(work) / "ExponentResults.txt").read_text())
    print("PASS archived and rebuilt outputs, 18 power values and three timing means each")
