"""Binary accuracy and positive-class F1 for the movie review files."""

from pathlib import Path


def score_reviews(model, directory):
    return score_paths(model, Path(directory).glob("*.txt"), directory)


def score_paths(model, paths, source="selected files"):
    tp = tn = fp = fn = 0
    for path in paths:
        rating = int(path.name.split("-")[1])
        if rating == 3:
            continue
        positive = model.classify(model.loadFile(str(path))) == "positive"
        if rating >= 4:
            tp += positive
            fn += not positive
        else:
            fp += positive
            tn += not positive
    total = tp + tn + fp + fn
    if not total:
        raise ValueError(f"No labeled reviews in {source}")
    denominator = 2 * tp + fp + fn
    return (tp + tn) / total, 2 * tp / denominator if denominator else 0.0
