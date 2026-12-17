"""Make reading copies of the five homework reports and final project without editing submissions."""
import argparse
from pathlib import Path
import shutil
import subprocess
import tempfile


def prepare(source):
    text = source.read_text(encoding="utf-8")
    if source.stem == "HW1":
        # Green is the maximum channel. Convert the exact RGB inputs to hue.
        hue = 120 + 60 * (10 - 100) / (200 - 10)
        text = text.replace("193°", f"{hue:.2f}°").replace("°", r"\ensuremath{^{\circ}}")
        text = text.replace(r"\maketitle", r"""\maketitle
\noindent\emph{Reading copy. The hue in Question 1 was corrected from
193 degrees using the original RGB values.}""", 1)
    if source.stem == "finalproject":
        # Fit the portrait inputs within the page and remove paragraph indentation.
        text = text.replace(r"\includegraphics[width=\textwidth]",
                            r"\par\noindent\includegraphics[width=\linewidth,height=.88\textheight,keepaspectratio]")
    return text


def build(output, *, offline=False):
    root = Path(__file__).resolve().parent
    output.mkdir(exist_ok=True)
    sources = [root / f"HW{i}" / f"HW{i}.tex" for i in range(1, 6)]
    sources.append(root / "Final Project CV583" / "finalproject.latex")
    for source in sources:
        name = source.with_suffix(".tex").name
        with tempfile.TemporaryDirectory() as temp:
            stage = Path(temp)
            for image in source.parent.iterdir():
                if image.suffix.lower() in {".jpg", ".png", ".gif", ".jpeg"}:
                    shutil.copyfile(image, stage / image.name)
            (stage / name).write_text(prepare(source), encoding="utf-8")
            subprocess.run(["tectonic", "--untrusted", *(["--only-cached"] if offline else []), "--outdir", str(output.resolve()),
                            name], check=True, cwd=stage)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--offline", action="store_true", help="Use only locally cached TeX resources")
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parent / "build")
    args = parser.parse_args()
    build(args.output, offline=args.offline)
