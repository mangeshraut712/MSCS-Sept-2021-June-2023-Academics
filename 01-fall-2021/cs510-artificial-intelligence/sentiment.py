"""Multinomial naive Bayes with a shared vocabulary and one unknown bucket."""
from collections import Counter
from math import log
import re


def tokens(text):
    return re.findall(r"[a-z']+", text.lower())


def train(reviews):
    words = {1: Counter(), -1: Counter()}
    docs = Counter()
    for stars, text in reviews:
        if stars not in range(1, 6):
            raise ValueError("Expected a rating from 1 to 5")
        if stars == 3:
            continue
        label = 1 if stars > 3 else -1
        docs[label] += 1
        words[label].update(tokens(text))
    if len(docs) != 2:
        raise ValueError("Both classes need examples")
    vocab = set(words[1]) | set(words[-1])
    totals = {k: sum(v.values()) + len(vocab) + 1 for k, v in words.items()}

    def score(text):
        result = log(docs[1] / docs[-1])
        for token in tokens(text):
            for label in words:
                result += label * log((words[label][token] + 1) / totals[label])
        return result

    return score


if __name__ == "__main__":
    data = [(5, "warm bright"), (4, "warm story"), (1, "dull cold"), (2, "dull story")]
    model = train(data)
    assert model("warm") > 0 > model("DULL!")
    assert abs(model("unseen")) < 1e-12
    assert train(data + [(3, "dull dull")])("dull") == model("dull")
    for text in ("warm story", "dull story", "unseen", "not warm"):
        print(f"{text:14} {model(text):+.3f} log odds")
