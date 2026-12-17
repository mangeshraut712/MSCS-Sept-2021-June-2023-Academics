"""Independent implementation of the baseline interface used by the local tests."""

from collections import Counter
import json
import math
from pathlib import Path
import re

from review_metrics import score_reviews


class Bayes_Classifier:
    suffix = ""

    def __init__(self, trainDirectory="train"):
        root = Path(trainDirectory)
        cache = [Path(f"{label}{self.suffix}.p") for label in ("positive", "negative")]
        use_cache = root == Path("train")
        if use_cache and all(path.is_file() for path in cache):
            self.positive, self.negative = map(self.load, cache)
        else:
            self.positive, self.negative = Counter(), Counter()
            for path in root.glob("*.txt"):
                rating = int(path.name.split("-")[1])
                if rating == 3:
                    continue
                counts = self.positive if rating > 3 else self.negative
                counts.update(self.tokenize(self.loadFile(path)))
            if not self.positive or not self.negative:
                raise ValueError("Both classes need training tokens")
            if use_cache:
                for counts, path in zip((self.positive, self.negative), cache):
                    self.save(counts, path)
        self.totals = [sum(counts.values()) for counts in (self.positive, self.negative)]
        self.total_words = sum(self.totals)
        self.vocabulary_size = len(self.positive.keys() | self.negative.keys()) + 1

    @staticmethod
    def tokenize(text):
        return re.findall(r"[a-zA-Z0-9_'-]+|[^\s]", text)

    def classify(self, text):
        frequencies = Counter(self.tokenize(text))
        scores = []
        for counts, size in zip((self.positive, self.negative), self.totals):
            # Preserve the course model's token-mass prior.
            score = math.log(size / self.total_words)
            for token, count in frequencies.items():
                probability = (counts.get(token, 0) + 1) / (size + self.vocabulary_size)
                score += count * math.log(probability)
            scores.append(score)
        return "positive" if scores[0] > scores[1] else "negative"

    def test(self, directory):
        return score_reviews(self, directory)

    @staticmethod
    def loadFile(path):
        return Path(path).read_text(encoding="utf-8")

    @staticmethod
    def save(counts, path):
        Path(path).write_bytes(json.dumps(counts).encode("utf-8"))

    @staticmethod
    def load(path):
        return Counter(json.loads(Path(path).read_bytes()))
