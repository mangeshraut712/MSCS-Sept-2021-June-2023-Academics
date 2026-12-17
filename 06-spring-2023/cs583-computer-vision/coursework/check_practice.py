"""Check ASSESSMENTS.md and the HW1 and HW2 image examples independently."""
from pathlib import Path
from itertools import product
from math import hypot, ceil, log2
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parent
rgb = np.asarray(Image.open(root / "HW1/input_1.jpg").convert("RGB"), dtype=np.int64)
gray = (rgb @ [2989, 5870, 1140] + 5000) // 10000
hist = np.bincount(gray.ravel(), minlength=256)
assert len(hist) == 256 and hist.sum() == gray.size
assert hist[192:].sum() == (gray > .75*255).sum()
print("Pixels, above threshold", gray.size, hist[192:].sum())
assert (2*ceil(hypot(200,100))+1)*180 == 80820
strong = {(0,0)}
weak = {(1,1),(2,2),(0,3)}
while True:
    adjacent = {(x,y) for x,y in weak if any(max(abs(x-i),abs(y-j))<=1 for i,j in strong)}
    if not adjacent:
        break
    strong.update(adjacent)
    weak -= adjacent
assert weak == {(0,3)}

energy = [[5,1,6],[1,9,2],[9,2,7],[6,8,1]]
paths = [(sum(row[j] for row,j in zip(energy,path)), path)
         for path in product(range(3),repeat=4)
         if all(abs(a-b)<=1 for a,b in zip(path,path[1:]))]
assert min(paths) == (5,(1,0,1,2))
assert sum(cost==5 for cost,_ in paths)==1
v = np.array([1,2,0,0,1,3])
loss = {cut:sum(((g-g.mean())**2).sum() for g in [v[v<=cut],v[v>cut]]) for cut in range(3)}
assert min(loss,key=loss.get)==1 and loss[1]==1.5
assert ceil(log2(256))==8 and 2550*3300*3==25245000
print("Connectivity, accumulator, seam, clustering and page size passed")

# Check the archived examples in HW1-3.md as well as the practice problems.
counts = tuple(hist[start:].sum() for start in (64, 128, 192))
assert counts == (997264, 558224, 315257), counts


def edge_count(gray):
    """Independent HW2 calculation using convolution and connected components."""
    from scipy.ndimage import label
    from scipy.signal import convolve2d

    g = np.exp(-np.arange(-1, 2)**2 / 2)
    kernel = np.outer(g, g) / g.sum()**2
    smooth = np.pad(convolve2d(gray, kernel, mode="valid"), 1)
    dy, dx = np.gradient(smooth)
    magnitude = np.hypot(dx, dy)
    direction = np.rint(np.arctan2(dy, dx) * (4 / np.pi)).astype(int) % 4
    suppressed = np.zeros_like(magnitude)
    for i, shift in enumerate(((0, 1), (1, 1), (1, 0), (1, -1))):
        before = np.roll(magnitude, shift, axis=(0, 1))
        after = np.roll(magnitude, tuple(-d for d in shift), axis=(0, 1))
        keep = (direction == i) & (magnitude > before) & (magnitude >= after)
        suppressed[keep] = magnitude[keep]
    suppressed[:2] = suppressed[-2:] = 0
    suppressed[:, :2] = suppressed[:, -2:] = 0
    high = .3 * suppressed.max()
    regions, _ = label(suppressed > high / 2, np.ones((3, 3)))
    seeds = np.unique(regions[suppressed > high])
    return np.count_nonzero(np.isin(regions, seeds))


assert edge_count(np.ones((32, 32))) == 0
for name, expected in (("circles1.gif", 7932), ("input_1_example.jpg", 123042)):
    with Image.open(root / "HW2" / name) as image:
        count = edge_count(np.asarray(image.convert("L"), dtype=float) / 255)
    # Allow small numerical variations at ties in nonmaximum suppression.
    assert abs(count - expected) <= .001 * expected, (name, count)
    print(name, count, "edge pixels")
