"""Run both local HW4 notebooks and compare the archived data and classifier fingerprints."""
import ast
import hashlib
import json
import math
import os
from pathlib import Path
import shutil
from tempfile import TemporaryDirectory

from sklearn.metrics import confusion_matrix

ROOT = Path(__file__).resolve().parent / "Homework 4"


def notebook(name):
    return json.loads((ROOT / name).read_text(encoding="utf-8"))["cells"]


def archived_metrics(text):
    # Jupyter stores stream text as either a string or a list of fragments.
    rows = "".join(text).splitlines()
    values = [float(row.split()[-1]) for row in rows if row.strip()]
    if len(values) != 4:
        raise ValueError("Expected four archived HW4 scores")
    return values


def check():
    if not __debug__:
        raise RuntimeError("Run without -O or PYTHONOPTIMIZE to keep verification enabled")
    archived = notebook("Prog HW4.ipynb")
    completed = notebook("Prog HW4-completed.ipynb")

    def saved(index):
        return "".join(archived[index]["outputs"][0]["data"]["text/plain"])

    # The saved defaultdict ends with an ellipsis after 1,000 word entries.
    pairs = ast.literal_eval("{" + saved(19).split("{", 1)[1].split("...})")[0] + "}")
    assert len(pairs) == 1000
    expected = archived_metrics(archived[28]["outputs"][0]["text"])
    csv = ROOT / "spam.csv"
    assert hashlib.sha256(csv.read_bytes()).hexdigest() == (
        "f252443672bb419ac98c2edf6f90898f25d3c907d5ab6c0bffdaf6b841d07cae"
    ), "CSV differs from the documented reconstruction"

    with TemporaryDirectory() as directory:
        previous = Path.cwd()
        try:
            os.chdir(directory)
            try:
                exec("".join(completed[10]["source"]), {})
            except FileNotFoundError as error:
                assert "Missing spam.csv" in str(error) and "Homework 4" in str(error)
            else:
                raise AssertionError("Missing data should not silently create sample messages")
            shutil.copyfile(csv, "spam.csv")
            predictions = []
            for name, cells in [("archived", archived), ("completed", completed)]:
                scope = {}
                for i, cell in enumerate(cells):
                    if cell["cell_type"] == "code":
                        exec(compile("".join(cell["source"]), f"{name} cell {i}", "exec"), scope)
                    if i == 12:
                        assert scope["spam"].shape == ast.literal_eval(saved(12))
                assert (scope["total_spams"], scope["total_non_spams"]) == (581, 3876)
                assert scope["X_train"].iloc[0] == ast.literal_eval(saved(24))
                assert scope["X_test"].iloc[0] == ast.literal_eval(saved(25))
                assert all(scope["counts"].get(word) == pair for word, pair in pairs.items())
                y, pred = scope["y_test"], scope["y_pred"]
                predictions.append(pred)
                actual = [scope["accuracy_score"](y, pred)]
                actual += [scope[metric](y, pred, average="weighted")
                           for metric in ["recall_score", "precision_score", "f1_score"]]
                assert all(math.isclose(a, b, rel_tol=0, abs_tol=1e-12) for a, b in zip(actual, expected))
                matrix = confusion_matrix(y, pred, labels=["ham", "spam"])
                assert matrix.tolist() == [[947, 2], [22, 144]]
                print(name, "ham/spam confusion matrix", matrix)
            assert predictions[0] == predictions[1]
        finally:
            os.chdir(previous)


if __name__ == "__main__":
    check()
