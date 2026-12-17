"""Estimate a speaking time without collecting personal details."""
from pathlib import Path
import sys


def seconds(text, rate=140):
    if rate <= 0:
        raise ValueError("Use a positive speaking rate")
    return 60 * len(text.split()) / rate


if __name__ == "__main__":
    assert seconds("one two three", 120) == 1.5
    draft = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("example.txt")
    text = draft.read_text(encoding="utf-8")
    print(f"{len(text.split())} words, about {seconds(text):.1f} seconds at 140 words per minute")
    print("Read aloud once. Leave room for a pause before your question.")
