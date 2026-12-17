"""Run the public CS583 exercises in a fresh tree using generated fixtures."""
import argparse
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent
FINAL = "Final Project CV583"


def prepare(work):
    for folder in ("", "HW1", "HW2", "HW3", "HW4", "HW5", FINAL):
        for source in (ROOT / folder).glob("*.m" if not folder else "*"):
            if source.suffix not in {".m", ".py"} or not source.is_file():
                continue
            target = work / source.relative_to(ROOT)
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(source, target)

    y, x = np.mgrid[:128, :128]
    color = Image.fromarray(np.stack((2*x, 2*y, x+y), axis=-1).astype("uint8"))
    color.save(work / "HW1/input_1.jpg")
    color.save(work / "HW2/input_1_example.jpg")
    color.save(work / "HW4/input_1.png")
    disk = Image.fromarray((255*(np.hypot(x-64, y-64) <= 36)).astype("uint8"))
    disk.putpixel((64, 64), 250)
    disk.save(work / "HW2/circles1.gif")
    disk.save(work / "HW3/circles.gif")
    disk.convert("RGB").save(work / "HW4/input_2.png")

    crops = work / "HW5/CarData/TrainImages"
    crops.mkdir(parents=True)
    for i in range(12):
        for label, pattern in (("pos", x), ("neg", y)):
            pixels = 120 + 90*((pattern[:40, :100] // 5) % 2)
            if label == "neg":
                pixels = pixels // 4
            Image.fromarray(pixels.astype("uint8")).save(crops / f"{label}-{i:02}.pgm")

    pages = [((459, 605), [(140,81), (410,93), (400,473), (24,411)]),
             ((768, 1024), [(34,230), (570,148), (730,858), (136,984)])]
    for i, (size, points) in enumerate(pages, 1):
        page = Image.new("RGB", size, (10, 20, 30))
        draw = ImageDraw.Draw(page)
        draw.polygon([(a-1, b-1) for a, b in points], fill="white")
        for row in range(260, 370, 13):
            draw.line((165, row, 355, row), fill=(row % 256, 55, 75), width=3)
        page.save(work / FINAL / f"input{i}.png")


def verify(work):
    sys.path[:0] = [str(work / folder) for folder in ("HW3", "HW5", FINAL)]
    import check_circles
    import check_inputs
    import evaluate_scenes
    import check_geometry
    import automatic_borders

    _, candidates = check_circles.scan(check_circles.ring(36))
    assert check_circles.select(candidates)[0][:3] == (37, 37, 36)
    table, path = check_inputs.seam(np.array([[5,1,6], [1,9,2], [9,2,7], [6,8,1]]))
    assert table[-1].min() == 5 and path.tolist() == [2,1,2,3]
    check_inputs.spectral()
    models = []
    for label in ("pos", "neg"):
        photos = sorted((work / "HW5/CarData/TrainImages").glob(label+"-*.pgm"))
        images = np.stack([np.asarray(Image.open(p)) for p in photos])
        cells = images.reshape(-1,2,20,5,20).transpose(0,3,1,2,4)
        models.append(evaluate_scenes.features(cells).reshape(-1,80))
    for label, expected in (("pos", [(0,0,100)]), ("neg", [])):
        with Image.open(work / f"HW5/CarData/TrainImages/{label}-00.pgm") as image:
            assert evaluate_scenes.detect(image, [100], models) == expected
    octave = os.environ.get("OCTAVE_COURSE") or shutil.which("octave-course") or shutil.which("octave-cli") or "octave"
    subprocess.run([octave, "-qf", "--eval", "verifySynthetic(pwd)"], cwd=work, check=True)
    for i in (1, 2):
        check_geometry.verify(i, work)
        automatic_borders.audit(i, intersections=True)
    print("CS583 synthetic checks passed")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run Python with assertions enabled.")
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--prepare", type=Path, help="Only create a new example directory")
    args = parser.parse_args()
    if args.prepare:
        args.prepare.mkdir()
        prepare(args.prepare)
    else:
        with tempfile.TemporaryDirectory() as tmp:
            prepare(Path(tmp))
            verify(Path(tmp))
