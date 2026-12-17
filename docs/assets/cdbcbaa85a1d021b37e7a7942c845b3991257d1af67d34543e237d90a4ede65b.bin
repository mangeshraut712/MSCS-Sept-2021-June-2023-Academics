"""Independent numerical check of the two archived page geometries."""
import argparse
from pathlib import Path
import re
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent
TARGET = np.array([[1, 1], [2550, 1], [2550, 3300], [1, 3300]], dtype=float)


def unit_square_map(corners):
    """Find projective scale factors from the parallelogram closure in homogeneous space."""
    a, b, c, d = corners
    g, h = np.linalg.solve(np.column_stack((b-c, d-c)), a-b+c-d)
    return np.array([[*(b*(1+g)-a), g], [*(d*(1+h)-a), h], [*a, 1.]]).T


def verify(number, output=None):
    source = (ROOT / f'finalprojectimage{number}.m').read_text()
    coords = re.search(r'corners\s*=\s*\[([^\]]+)\]', source).group(1)
    corners = np.array([[float(v) for v in row.split(',')] for row in coords.split(';')])
    image = np.asarray(Image.open(ROOT / f'input{number}.png').convert('RGB'))
    if output is not None:
        with Image.open(output / f'page{number}.png') as result:
            assert result.size == (2550, 3300) and result.mode == 'RGB'
            actual = np.asarray(result)
    height, width, _ = image.shape
    edges = np.roll(corners, -1, axis=0) - corners
    turns = edges[:, 0]*np.roll(edges[:, 1], -1) - edges[:, 1]*np.roll(edges[:, 0], -1)
    assert np.all(turns > 0)
    # Reconstruct the direct linear transform used by rectifyPage.m.
    rows = []
    for (x, y), (u, v) in zip(corners, TARGET):
        rows.extend([[-x,-y,-1,0,0,0,x*u,y*u,u], [0,0,0,-x,-y,-1,x*v,y*v,v]])
    H = np.linalg.svd(rows)[2][-1].reshape(3, 3)
    projected = H @ np.column_stack((corners, np.ones(4))).T
    error = np.max(abs(projected[:2] / projected[2] - TARGET.T))
    assert error < 1e-5
    inverse = np.linalg.inv(H)
    reference = unit_square_map(corners)
    assert min(1, 1+reference[2,0], 1+reference[2,1], reference[2].sum()) > 0
    max_delta = 0.
    disagreements = 0
    for start in range(1, 3301, 100):
        y, x = np.mgrid[start:start+100, 1:2551]
        dest = np.stack((x.ravel(), y.ravel(), np.ones(x.size)))
        xy = inverse @ dest
        xy = xy[:2] / xy[2]
        dest[:2] = (dest[:2]-1) / np.array([[2549], [3299]])
        ref = reference @ dest
        ref = ref[:2] / ref[2]
        max_delta = max(max_delta, abs(xy-ref).max())
        u, v = np.floor(xy+.5).astype(int)
        r, s = np.floor(ref+.5).astype(int)
        assert u.min() >= 1 and v.min() >= 1 and u.max() <= width and v.max() <= height
        if output is not None:
            block = actual[start-1:start+99].reshape(-1, 3)
            assert np.array_equal(block, image[s-1, r-1]), f'Page {number}, row block {start}'
        disagreements += np.any(image[v-1,u-1] != image[s-1,r-1], axis=1).sum()
    if output is not None:
        print(f'PASS page {number}: all 8,415,000 output pixels match the source mapping')
    assert max_delta < 1e-5
    print(f'Page {number} ({width}x{height}): corner error {error:.3g}, '
          f'inverse error {max_delta:.3g}, RGB differences {disagreements}/8415000')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, help='Check saved page1.png and page2.png')
    args = parser.parse_args()
    for page in (1, 2):
        verify(page, args.output)
