"""Independent circle checks using convolution instead of edge-to-center voting."""
from itertools import combinations
from math import hypot
from pathlib import Path
import re

import numpy as np
from PIL import Image
from scipy import ndimage, signal

root = Path(__file__).resolve().parent


def ring(radius):
    angles = np.deg2rad(np.arange(360))
    raw = radius * np.array([np.sin(angles), np.cos(angles)])
    # Round exact half-pixel offsets away from zero despite trig roundoff.
    offsets = (np.sign(raw) * np.floor(np.abs(raw) + 0.5 + 1e-11)).astype(int)
    mask = np.zeros((2 * radius + 1,) * 2)
    mask[tuple(offsets + radius)] = 1
    return mask


def scan(edges, legacy=False):
    peak, candidates = 0, []
    for radius in range(20, 101):
        mask = ring(radius)
        votes = np.rint(signal.fftconvolve(edges, mask, "same")).astype(int)
        peak = max(peak, int(votes.max()))
        # Traverse tied candidates in MATLAB column-major order.
        threshold = .6 * (peak if legacy else mask.sum())
        keep = (votes >= threshold) & (votes == ndimage.maximum_filter(votes, 3, mode="wrap"))
        for x, y in zip(*np.where(keep.T)):
            score = int(votes[y, x])
            if any(score <= votes[(y-dy) % edges.shape[0], (x-dx) % edges.shape[1]]
                   for dy, dx in [(0, 1), (1, 0), (1, 1), (1, -1)]):
                continue
            candidates.append((int(x+1), int(y+1), radius, score))
    return peak, [c for c in candidates if not legacy or c[3] >= .6 * peak]


def select(candidates):
    accepted = []
    for x, y, radius, score in sorted(candidates, key=lambda c: (-c[2], -c[3])):
        if all(hypot(x-a, y-b) >= radius+r for a, b, r, _ in accepted):
            accepted.append((x, y, radius, score))
    return accepted


if __name__ == "__main__":
    with Image.open(root / "circles.gif") as source:
        gray = np.asarray(source.convert("L"), dtype=float)
    gradient = np.hypot(*(ndimage.sobel(gray, axis=i, mode="constant") for i in (0, 1)))
    edges = gradient > .3 * gradient.max()
    assert edges.sum() == 9662
    old_peak, old = scan(edges, legacy=True)
    assert old_peak == 268 and len(select(old)) == 5
    edges = gradient > .25 * gradient.max()
    assert edges.sum() == 12137
    peak, candidates = scan(edges)
    major = select(candidates)
    print("Peak, candidates, selected", peak, len(candidates), len(major))
    print(major)
    report = (root / "HW3.tex").read_text()
    archived = [tuple(map(float, row.split(","))) for row in
                re.findall(r"Circle \d+: \(x0,y0,r\) = \(([0-9.,]+)\)", report)]
    assert len(archived) == 7
    assert len(major) == 8
    assert all(hypot(x-u, y-v) >= r+s for (x,y,r,_), (u,v,s,_) in combinations(major, 2))
    for x, y, r, score in major:
        # Count supported pixels directly, with one-based output converted back to array indices.
        dy, dx = np.nonzero(ring(r))
        yy, xx = dy+y-1-r, dx+x-1-r
        visible = (yy >= 0) & (yy < edges.shape[0]) & (xx >= 0) & (xx < edges.shape[1])
        assert edges[yy[visible],xx[visible]].sum() == score >= .6 * len(dx)
    assert any(hypot(x-483, y-340) <= 4 and abs(r-55) <= 3 for x,y,r,_ in major)
    assert select([(1,1,2,99), (1,1,4,50), (5,1,3,75), (9,1,4,55)]) == [(9,1,4,55),(1,1,4,50)]
    for a, b, r in archived:
        error, radius_error = min((hypot(a-x, b-y), abs(r-radius)) for x,y,radius,_ in major)
        assert error < 4 and radius_error < 11
    print("All perimeter, non-overlap and archived-center checks passed")
