"""Evaluate original test files unseen by content in training and validation."""
from hashlib import sha256
from pathlib import Path

from bayes_template import Bayes_Classifier
from best_classifier import Best_Classifier
from review_metrics import score_paths


def labeled(directory):
    for path in directory.glob("*.txt"):
        if int(path.name.split("-")[1]) != 3:
            yield path, sha256(path.read_bytes()).digest()


def partition(root, *, audit_movies=False):
    train = {digest for _, digest in labeled(root / "train")}
    validation = {digest for _, digest in labeled(root / "validate")}
    test = list(labeled(root / "test"))
    counts = (len(test), sum(h in train for _, h in test),
              sum(h in validation for _, h in test))
    retained = [path for path, h in test if h not in train and h not in validation]
    if audit_movies:
        seen = train | validation | {h for _, h in test}
        movies = list(labeled(root / "movies_reviews"))
        return counts, retained, (len(movies), sum(h not in seen for _, h in movies))
    return counts, retained


if __name__ == "__main__":
    root = Path(__file__).resolve().parent
    counts, files, (total, unseen) = partition(root, audit_movies=True)
    print("movies, unseen across train/validate/test:", total, unseen, flush=True)
    print("test, matching train, matching validation:", counts, "retained:", len(files), flush=True)
    for classifier in (Bayes_Classifier, Best_Classifier):
        model = classifier(root / "train")
        accuracy, f1 = score_paths(model, files)
        print(classifier.__name__, f"accuracy={accuracy:.6f} positive_F1={f1:.6f}", flush=True)
