"""Run the working data science notebooks in temporary directories, with no downloads."""
import argparse
import os
from pathlib import Path
import shutil
import sys
import tempfile

import nbformat
from nbclient import NotebookClient

ROOT = Path(__file__).resolve().parents[1]
WINTER = ROOT / "Winter 2022/DSCI 501"
SUMMER = ROOT / "Summer 2022/DSCI521"
MODULES = {f"HW{i}": WINTER / f"Homework {i}" / f"Prog HW{i}-completed.ipynb" for i in range(1, 5)}
for number, letters in enumerate(("ABC", "ABCD", "AB", "AB"), start=1):
    for letter in letters:
        sep = " " if number in (1, 3) else "-"
        base = f"A{number}_module_{letter}" if number in (1, 3) else f"module-{letter}"
        if number == 2:
            base = "A2-" + base
        suffix = "" if number == 1 and letter in "AB" else "-completed"
        MODULES[f"{number}{letter}"] = (SUMMER / f"Assignment {number}" /
                                        f"module{sep}{letter}" / f"{base}{suffix}.ipynb")

# Avoid a scikit-learn download if the MNIST cache is absent.
OFFLINE = """
import sys
def require_local_data(event, args):
    if event == "socket.connect" and isinstance(args[1], tuple):
        if args[1][0] not in ("127.0.0.1", "::1", "localhost"):
            raise RuntimeError("Use the local data cache for this notebook")
sys.addaudithook(require_local_data)
"""


def execute(path, *, figures=None):
    notebook = nbformat.read(path, as_version=4)
    nbformat.validate(notebook)
    expected = [i for i, cell in enumerate(notebook.cells, 1)
                if cell.cell_type == "code" and cell.source.strip()]
    if not expected:
        raise ValueError(f"{path.name} has no executable cells")
    for i in expected:
        notebook.cells[i - 1].outputs = []
        notebook.cells[i - 1].execution_count = None
    setup = OFFLINE
    if figures is not None:
        setup += "\n%matplotlib inline\n"
    notebook.cells.insert(0, nbformat.v4.new_code_cell(setup))
    with tempfile.TemporaryDirectory() as tmp:
        work = Path(tmp) / "module"
        shutil.copytree(path.parent, work, ignore=shutil.ignore_patterns(
            "Projects", ".git", "__pycache__", ".ipynb_checkpoints"), symlinks=True)
        NotebookClient(notebook, kernel_name="python3", timeout=600).execute(cwd=str(work))
    skipped = [i for i in expected if notebook.cells[i].execution_count is None]
    if skipped:
        raise RuntimeError(f"{path.name} skipped nonempty cells {skipped}")
    if figures is not None:
        for i in expected:
            for output in notebook.cells[i].outputs:
                png = output.get("data", {}).get("image/png")
                if png:
                    figures(i, png)
    return len(expected)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--module", choices=MODULES, action="append")
    args = parser.parse_args()
    os.environ.update(MPLBACKEND="Agg", OPENBLAS_NUM_THREADS="2", OMP_NUM_THREADS="2")
    os.environ["PATH"] = str(Path(sys.executable).parent) + os.pathsep + os.environ["PATH"]
    for name in args.module or MODULES:
        path = MODULES[name]
        print("Running", path.relative_to(ROOT), flush=True)
        print(f"PASS {name} ({execute(path)} executed cells)", flush=True)
