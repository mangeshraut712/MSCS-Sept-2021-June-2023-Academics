"""Build the supplemental HW4 and HW5 worked examples offline."""
from pathlib import Path
import os
import subprocess
import sys
import tempfile

import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates

here = Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / "HW5"))
import check_inputs


def resize(image, width, height, order):
    h, w, _ = image.shape
    x = np.maximum(0, np.arange(1, width+1)*w/width-1)
    y = np.maximum(0, np.arange(1, height+1)*h/height-1)
    coords = np.meshgrid(y, x, indexing="ij")
    result = np.stack([map_coordinates(c, coords, order=order) for c in image.transpose(2,0,1)], -1)
    assert np.array_equal(result[-1,-1], image[-1,-1])
    return result


def build(stage):
    test = np.array([[0,20],[10,30]], dtype=np.uint8)[...,None]
    assert resize(test, 4, 4, 1)[2,2,0] == 15
    assert resize(test, 4, 4, 0)[2,2,0] == 30
    launcher = Path.home()/".local/share/drexel-coursework/bin/octave-course"
    subprocess.run([os.environ.get("OCTAVE", str(launcher)), "--eval", """
        folder = getenv('SAMPLES');
        for i = 1:2
            image = imread(sprintf('input_%d.png', i));
            methods = {'nearest','bilinear'};
            for sizePair = [550 350; 350 300]
                for k = 1:2
                    sample = resizeSamples(image, sizePair(1), sizePair(2), methods{k});
                    file = sprintf('sample%d-%d-%d.png',i,sizePair(1),k-1);
                    imwrite(sample, fullfile(folder, file));
                end
            end
        end
    """], cwd=here.parent/"HW4", env=dict(os.environ, SAMPLES=str(stage)), check=True)
    for i in (1,2):
        with Image.open(here.parent / "HW4" / f"input_{i}.png") as image:
            image.save(stage / f"original{i}.png")
            for width, height in [(550,350),(350,300)]:
                for order in (0,1):
                    out = resize(np.asarray(image), width, height, order)
                    with Image.open(stage / f"sample{i}-{width}-{order}.png") as actual:
                        delta = np.abs(np.asarray(actual, dtype=int) - out)
                        # Allow one level at half-integer interpolation ties.
                        assert delta.max() <= order, (i, width, order, delta.max())
                        print("Resize", i, width, order, "max difference", delta.max())
    check_inputs.images(stage)
    check_inputs.spectral()
    check_inputs.cars(stage)
    assert len(list(stage.glob("*.png"))) == 22
    (stage/"worked.tex").write_bytes((here/"worked.tex").read_bytes())
    subprocess.run(["tectonic","--untrusted","--only-cached","worked.tex"],cwd=stage,check=True)
    destination = Path(sys.argv[1]) if len(sys.argv)>1 else here/"worked.pdf"
    with destination.open("xb") as f:
        f.write((stage/"worked.pdf").read_bytes())
    print(destination)


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as directory:
        build(Path(directory))
