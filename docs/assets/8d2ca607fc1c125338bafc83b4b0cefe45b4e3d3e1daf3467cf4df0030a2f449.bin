"""Fit directly from the real corpus without opening or writing saved models."""
from pathlib import Path
from bayes_template import Bayes_Classifier
from best_classifier import Best_Classifier

root = Path(__file__).resolve().parent
for classifier in (Bayes_Classifier, Best_Classifier):
    model = classifier(root / "train")
    for split in ("validate", "test", "movies_reviews"):
        accuracy, f1 = model.test(root / split)
        print(classifier.__name__, split, f"{accuracy:.6f}", f"{f1:.6f}", flush=True)
        assert 0 <= f1 <= 1 and 0 <= accuracy <= 1
