"""Supplemental sliding-window baseline. Only the Java scoring stage sees annotations."""
from pathlib import Path
from tempfile import TemporaryDirectory
import shutil
import subprocess

import numpy as np
from numpy.lib.stride_tricks import sliding_window_view
from PIL import Image
from scipy.ndimage import convolve1d
from scipy.spatial.distance import cdist

DATA = Path(__file__).resolve().parent / 'CarData'
SETS = [('', 170, [100]), ('_Scale', 108, [80, 100, 125, 156, 195, 244])]


def features(cells):
    cells = cells.astype(float)
    dx, dy = [convolve1d(cells, [-1,0,1], axis, mode='constant') for axis in (-1,-2)]
    bins = np.minimum(7, ((np.arctan2(dy,dx)+np.pi)*(4/np.pi)).astype(int))
    return np.stack([(bins == b).sum(axis=(-1,-2)) for b in range(8)], axis=-1)


def training(folder):
    photos = sorted(folder.glob('*.pgm'))
    data = np.stack([np.asarray(Image.open(p)) for p in photos])
    assert data.shape == (1050, 40, 100)
    cells = data.reshape(-1,2,20,5,20).transpose(0,3,1,2,4)
    vectors = features(cells).reshape(-1,80)
    assert (vectors.sum(axis=1) == 4000).all()
    positive = np.array([p.name.startswith('pos-') for p in photos])
    return vectors[positive], vectors[~positive]


def proposals(image, width, models):
    factor = 100 / width
    size = tuple(round(n*factor) for n in image.size)
    if size[0] < 100 or size[1] < 40:
        return
    pixels = np.asarray(image.resize(size, Image.Resampling.BILINEAR))
    # Cache the 20x20 cells reused by adjacent windows on a five-pixel grid.
    cells = sliding_window_view(pixels, (20,20))[::5,::5]
    grid = features(cells)
    windows = sliding_window_view(grid, (5,17), axis=(0,1))
    vectors = windows[:,:,:,::4,::4].transpose(0,1,4,3,2).reshape(-1,80)
    distances = []
    for model in models:
        d = cdist(vectors, model, 'cityblock')
        distances.append(np.partition(d, 4, axis=1)[:,:5].mean(axis=1))
    score = distances[1] / np.maximum(distances[0], 1)
    for i in np.flatnonzero(score > 1):
        y,x = divmod(int(i), windows.shape[1])
        yield score[i], round(y*5/factor), round(x*5/factor), width


def detect(image, widths, models):
    ranked = sorted((box for w in widths for box in proposals(image, w, models)), reverse=True)
    found = []
    for score,y,x,w in ranked:
        if found and score < 1.5:
            break
        # Suppress candidates whose centers are close relative to car dimensions.
        if any(abs(x+w/2-X-W/2) < .65*max(w,W) and
               abs(y+w/5-Y-W/5) < .26*max(w,W) for Y,X,W in found):
            continue
        found.append((y,x,w))
    return found


def evaluate(work):
    models = training(work/'TrainImages')
    for suffix, n, widths in SETS:
        folder = work/('TestImages'+suffix)
        lines = []
        for i in range(n):
            with Image.open(folder/f'test-{i}.pgm') as photo:
                boxes = detect(photo, widths, models)
            points = ['('+','.join(map(str, box if suffix else box[:2]))+')' for box in boxes]
            lines.append(f'{i}: ' + ' '.join(points))
        (work/f'found{suffix}.txt').write_text('\n'.join(lines)+'\n')
        print('Predictions generated', suffix or 'single', n, flush=True)
    subprocess.run(['javac', 'Evaluator.java', 'Evaluator_Scale.java'], cwd=work, check=True)
    for suffix, n, _ in SETS:
        subprocess.run(['java','Evaluator'+suffix,'trueLocations'+suffix+'.txt',
                        'found'+suffix+'.txt'], cwd=work, check=True)
        rows = [s.split() for s in (work/f'break-up{suffix}.txt').read_text().splitlines()
                if s.strip() and s.strip()[0].isdigit()]
        assert len(rows) == n
        total, correct, false = np.array([r[1:] for r in rows], dtype=int).sum(axis=0)
        assert correct + false == (work/f'found{suffix}.txt').read_text().count('(')
        print('verified rows, objects, hits, false, misses:', n,total,correct,false,total-correct,
              flush=True)


if __name__ == '__main__':
    with TemporaryDirectory() as tmp:
        evaluate(shutil.copytree(DATA, Path(tmp)/'CarData',ignore=shutil.ignore_patterns('*.class')))
