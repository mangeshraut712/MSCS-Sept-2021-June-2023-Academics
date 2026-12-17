"""Run all exercises offline, independent of the calling directory."""

from pathlib import Path
import subprocess
import sys


if __name__ == "__main__":
    root = Path(__file__).resolve().parent
    for folder, suite in (("cube", "test_cube"), ("othello", "test_othello"),
                          ("reviews", "test_models")):
        subprocess.run([sys.executable, "-B", "-m", "unittest", "-v", suite],
                       cwd=root / folder, check=True)
