"""Find text samples that become identical after binary vectorization."""
import re


def vector(text, vocabulary):
    words = set(re.findall("[a-z]+", text.lower()))
    return frozenset(words & vocabulary)


def audit(training, test):
    vocabulary = set(re.findall("[a-z]+", " ".join(training).lower()))
    known = {vector(t, vocabulary) for t in training}
    for text, actual, predicted in test:
        features = vector(text, vocabulary)
        yield text, features in known, actual == predicted


if __name__ == "__main__":
    train = ["blue sky", "warm tea", "cold rain"]
    cases = [("sky blue!", 1, 1), ("warm sky", 1, 1),
             ("cold rain today", 0, 0), ("cold tea", 0, 1)]
    rows = list(audit(train, cases))
    clean = [ok for _, overlap, ok in rows if not overlap]
    assert [text for text, seen, _ in rows if seen] == ["sky blue!", "cold rain today"]
    assert clean == [True, False]
    print(f"All rows {sum(r[2] for r in rows)}/{len(rows)}")
    print(f"Unseen vectors {sum(clean)}/{len(clean)}")
