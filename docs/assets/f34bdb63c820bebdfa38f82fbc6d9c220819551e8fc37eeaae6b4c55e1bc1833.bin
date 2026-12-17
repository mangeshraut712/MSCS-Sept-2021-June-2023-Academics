"""Save only newly rendered Matplotlib images, without publishing notebook output."""
import argparse
from base64 import b64decode
from io import BytesIO
import os
from pathlib import Path
import sys

from PIL import Image
from check_notebooks import MODULES, SUMMER, execute

SOURCES = {name: MODULES[name] for name in ("2A", "2B", "2C", "3A", "4A")}
SOURCES["Emotion"] = (SUMMER / "DSCI_521_Group_Project" /
                      "Final Group Project Summer 2022 DSXI-521" / "emotion_review.ipynb")


def render(name, folder):
    images = []
    def record(cell, encoded):
        data = b64decode(encoded)
        with Image.open(BytesIO(data)) as im:
            im.load()
            if min(im.size) < 80 or im.convert("L").getextrema()[0] == im.convert("L").getextrema()[1]:
                raise ValueError(f"{name} cell {cell} produced an empty or tiny plot")
        filename = f"{name}-{len(images)+1:02d}-cell-{cell}.png"
        with (folder / filename).open("xb") as stream:
            stream.write(data)
        images.append(filename)
    count = execute(SOURCES[name], figures=record)
    if not images:
        raise ValueError(f"{name} did not produce any plots")
    print(f"PASS {name}: {len(images)} plots, {count} code cells", flush=True)


def gallery(folder):
    groups = {
        '2A': ('Language in the news', 9),
        '2B': ('Philadelphia payroll', 6),
        '2C': ('Recipe network', 1),
        '3A': ('Baseball player classification', 5),
        '4A': ('Digit reconstruction with PCA', 4),
        'Emotion': ('Emotion detection in tweets', 14),
    }
    nav, sections = [], []
    for key, (title, count) in groups.items():
        paths = sorted(folder.glob(f"{key}-*-cell-*.png"))
        if not paths:
            continue
        if len(paths) != count:
            raise ValueError(f"Expected {count} plots for {key}, found {len(paths)}")
        nav.append(f'<a href="#g{key}">{key}</a>')
        items = []
        for i, path in enumerate(paths, 1):
            cell = int(path.stem.split('-')[-1])
            label = f"{key} · Figure {i} · Notebook cell {cell}"
            items.append(f'<figure><a href="{path.name}"><img src="{path.name}" alt="{title}, {label}"></a><figcaption>{label}</figcaption></figure>')
        sections.append(f'<section id="g{key}"><h2>{title}</h2><div>{"".join(items)}</div></section>')
    if not sections:
        raise ValueError("No exported figures")
    html = """<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>DSCI 521 · Summer 2022 figures</title>
<style>
body{max-width:1140px;margin:auto;background:#f3f5f7;color:#142c42;font:16px/1.5 system-ui;padding:4vw}
h1{font:normal clamp(2rem,6vw,4rem) Georgia;margin:.3em 0}
nav{display:flex;gap:1.3em;flex-wrap:wrap}a{color:#075c72}
section{margin-top:3em;border-top:2px solid #173c59}
div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,430px),1fr));gap:18px}
figure{background:white;margin:0;padding:14px;display:flex;flex-direction:column;justify-content:space-between}
img{object-fit:contain;width:100%;max-height:390px}
figcaption{border-top:1px solid #dae1e8;padding-top:.6em;font-size:.9rem}
</style><main><b>DSCI 521 · Summer 2022</b><h1>Course figures</h1>
<p>Matplotlib figures from fresh notebook runs. Select an image to see it at full size. Cell numbers start at one and include Markdown cells.</p>"""
    with (folder / "index.html").open("x") as stream:
        stream.write(html + '<nav>' + ''.join(nav) + '</nav>' + ''.join(sections) + '</main></html>')


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path, help="New directory for the exported figures")
    parser.add_argument("--module", choices=SOURCES, action="append")
    args = parser.parse_args()
    os.environ.update(OPENBLAS_NUM_THREADS="2", OMP_NUM_THREADS="2")
    os.environ["PATH"] = str(Path(sys.executable).parent) + os.pathsep + os.environ["PATH"]
    args.directory.mkdir()
    for key in args.module or SOURCES:
        render(key, args.directory)
    gallery(args.directory)
