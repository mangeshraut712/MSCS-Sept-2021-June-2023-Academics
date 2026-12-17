"""Verify the public INFO 648 edition offline from any working directory."""
from pathlib import Path
import re
from urllib.parse import unquote
import subprocess
import sys

root = Path(__file__).resolve().parent
if not __debug__:
    raise SystemExit("Run with assertions enabled.")
subprocess.run([sys.executable, "-B", str(root / "check_allocations.py")],
               check=True, stdout=subprocess.DEVNULL)

project = (root / "project.md").read_text(encoding="utf-8")
for label, sensitivity, specificity in [
    ("Higher specificity", .903, .981),
    ("Higher sensitivity", .975, .934),
]:
    hits = 100 * sensitivity
    alarms = 900 * (1 - specificity)
    expected = [hits, 100 - hits, alarms, hits + alarms]
    row = " | ".join(f"{number:.1f}" for number in expected)
    assert f"| {label} | {row} |" in project, label

for page in [*root.glob("*.md"), *root.glob("*.html")]:
    content = page.read_text(encoding="utf-8")
    for link in re.findall(r'(?:\]\(|href=")([^")]+)', content):
        if link.startswith("https://"):
            continue
        path, _, anchor = link.partition("#")
        target = root / unquote(path)
        assert target.is_file(), (page.name, link)
        if anchor:
            assert f'id="{anchor}"' in target.read_text(encoding="utf-8"), link
print("INFO 648 passed for 28 weeks, two screening thresholds and local links.")
