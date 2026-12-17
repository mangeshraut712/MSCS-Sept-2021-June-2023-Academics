"""Check the public practice materials offline using only the standard library."""
from pathlib import Path
import re
from urllib.parse import unquote
import subprocess
import sys

HERE = Path(__file__).resolve().parent


def suggestions(titles):
    results = set()
    for title in titles:
        words = title.split()
        for i in range(len(words)):
            results.add(" ".join(words[i:] + words[:i]))
    return sorted(results)


def main():
    for name in ("README.md", "application.md", "resume-template.md",
                 "interview.md", "profile.md"):
        contents = (HERE / name).read_text(encoding="utf-8")
        for target in re.findall(r"\]\(([^)]+)\)", contents):
            if not (HERE / unquote(target)).is_file():
                raise ValueError(f"Broken link in {name}: {target}")

    rows = (HERE / "interview.md").read_text(encoding="utf-8").splitlines()
    cases = [row for row in rows if row.startswith("| red ")]
    if len(cases) != 4:
        raise ValueError("Expected four interview cases")
    for row in cases:
        titles, expected = (cell.strip().split(", ") for cell in row.split("|")[1:3])
        if suggestions(titles) != expected:
            raise ValueError(f"Check suggestions in {row}")

    draft = HERE / "introduction.txt"
    words = draft.read_text(encoding="utf-8").split()
    if not words or len(words) > 70 or not words[-1].endswith("?"):
        raise ValueError("End with a question and stay within 30 seconds at 140 wpm")
    subprocess.run([sys.executable, str(HERE.parent / "pitch.py"), str(draft)], check=True)
    print("COOP 500 links, four interview cases and introduction passed.")


if __name__ == "__main__":
    main()
