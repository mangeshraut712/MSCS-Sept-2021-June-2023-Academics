"""Classify a sentence or evaluate the archived review splits."""

import argparse

from bayes_template import Bayes_Classifier
from best_classifier import Best_Classifier


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("model", choices=("bayes", "best"))
    parser.add_argument("sentence", nargs="?")
    args = parser.parse_args()
    model = Bayes_Classifier() if args.model == "bayes" else Best_Classifier()
    if args.sentence is not None:
        print(model.classify(args.sentence))
        return
    for split in ("validate", "test", "movies_reviews"):
        accuracy, f1 = model.test(split)
        print(f"{split}  accuracy={accuracy:.4f}  positive F1={f1:.4f}")


if __name__ == "__main__":
    main()
