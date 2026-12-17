"""Train and evaluate both variants in a fresh temporary directory."""

from pathlib import Path
import sys
from tempfile import TemporaryDirectory

from bayes_template import Bayes_Classifier
from best_classifier import Best_Classifier
from check_holdout import partition
from review_metrics import score_paths


def demo(sentence):
    with TemporaryDirectory() as workspace:
        root = Path(workspace)
        for name, samples in {
            "train": [(5, "warm voice"), (1, "cold voice"), (3, "no opinion")],
            "validate": [(5, "warm voice!"), (1, "cold")],
            "test": [(1, "cold voice"), (5, "WARM"), (1, "COLD"), (5, "warm")],
        }.items():
            (root / name).mkdir()
            for i, (stars, text) in enumerate(samples):
                (root / name / f"review-{stars}-{i}.txt").write_text(text)
        counts, held_out = partition(root)
        print("Test, train matches, validation matches:", counts)
        for cls in (Bayes_Classifier, Best_Classifier):
            model = cls(root / "train")
            accuracy, f1 = score_paths(model, held_out)
            print(cls.__name__, model.classify(sentence),
                  f"held-out accuracy={accuracy:.3f} F1={f1:.3f}")


if __name__ == "__main__":
    demo(" ".join(sys.argv[1:]) or "WARM")
