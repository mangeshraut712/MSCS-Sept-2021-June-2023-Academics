"""Detect a bright, roughly upright document and audit the original line search."""
import argparse
from pathlib import Path
import re

import numpy as np
from PIL import Image
from scipy import ndimage

from check_geometry import unit_square_map

ROOT = Path(__file__).resolve().parent


def detect(gray, threshold=180):
    """Infer clockwise one-based (x, y) corners without consulting annotations."""
    labels, count = ndimage.label(gray > threshold)
    if not count:
        raise ValueError("No bright component")
    areas = np.bincount(labels.ravel())[1:]
    biggest = int(areas.argmax()) + 1
    if not 0.10 <= areas.max()/gray.size <= 0.95:
        raise ValueError("Implausible page area")
    y, x = np.nonzero(labels == biggest)
    idx = [(x+y).argmin(), (x-y).argmax(), (x+y).argmax(), (y-x).argmax()]
    corners = np.column_stack((x[idx]+1, y[idx]+1))
    edges = np.roll(corners, -1, axis=0) - corners
    if np.any(edges[:, 0]*np.roll(edges[:, 1], -1) <= edges[:, 1]*np.roll(edges[:, 0], -1)):
        raise ValueError("Ambiguous page orientation")
    return corners


def line_candidates(gray, *, with_votes=False):
    # Reproduce the smoothing, Sobel threshold and signed-rho vote in rectifyPage.m.
    g = np.exp(-np.arange(-3, 4, dtype=float)**2/2)
    smooth = ndimage.convolve(gray.astype(float), np.outer(g,g)/g.sum()**2, mode='constant')
    edge = np.hypot(ndimage.sobel(smooth, 0, mode='constant'),
                    ndimage.sobel(smooth, 1, mode='constant')) > 290
    y, x = np.nonzero(edge)
    radius = round(np.hypot(*gray.shape))
    votes = np.zeros((181, 2*radius+1), dtype=int)
    for theta in range(181):
        angle = np.deg2rad(theta)
        rho = (x+1)*np.cos(angle) + (y+1)*np.sin(angle)
        bins = np.copysign(np.floor(abs(rho)+0.5), rho).astype(int)
        votes[theta] = np.bincount(bins+radius, minlength=votes.shape[1])
    assert np.all(votes.sum(axis=1) == len(x))
    full = votes.copy() if with_votes else None
    cutoff = votes.max()/2
    peaks = []
    for _ in range(6):
        t, r = np.unravel_index(votes.argmax(), votes.shape)
        if not votes[t,r] or votes[t,r] < cutoff:
            break
        peaks.append((int(t), int(r-radius), int(votes[t,r])))
        votes[max(t-1,0):t+2, max(r-1,0):r+2] = 0
    return (edge, peaks, full) if with_votes else (edge, peaks)


def intersect_borders(votes, guide, tolerance=8):
    """Select one Hough line near each bright side and intersect adjacent pairs."""
    theta, column = np.nonzero(votes)
    normals = np.column_stack((np.cos(np.deg2rad(theta)), np.sin(np.deg2rad(theta))))
    rho = column - votes.shape[1] // 2
    support = votes[theta, column]
    residual = abs(guide @ normals.T - rho)
    selected = []
    for first, second in zip(residual, np.roll(residual, -1, axis=0)):
        candidates = np.flatnonzero(np.maximum(first, second) <= tolerance)
        if not candidates.size:
            raise ValueError("No supported Hough line near page side")
        selected.append(candidates[support[candidates].argmax()])
    corners = []
    for i in range(4):
        pair = [selected[i-1], selected[i]]
        if abs(np.linalg.det(normals[pair])) < 1e-6:
            raise ValueError("Parallel adjacent borders")
        corners.append(np.linalg.solve(normals[pair], rho[pair]))
    return np.array(corners), np.column_stack((theta, rho, support))[selected]


def rectify(rgb, corners):
    """Return a 300 dpi Letter array in memory, preserving the source files."""
    inverse = unit_square_map(corners)
    out = np.empty((3300, 2550, 3), dtype=np.uint8)
    for start in range(0, 3300, 100):
        y, x = np.mgrid[start:start+100, 0:2550]
        source = inverse @ np.stack((x.ravel()/2549, y.ravel()/3299, np.ones(x.size)))
        if (source[2] <= 0).any():
            raise ValueError("Singular page mapping")
        u, v = np.floor(source[:2]/source[2]+0.5).astype(int)-1
        if u.min()<0 or v.min()<0 or u.max()>=rgb.shape[1] or v.max()>=rgb.shape[0]:
            raise ValueError("Mapped pixel outside the input")
        out[start:start+100] = rgb[v,u].reshape(100,2550,3)
    return out


def audit(number, *, intersections=False):
    gray = np.asarray(Image.open(ROOT/f'input{number}.png').convert('L'))
    edge, peaks, votes = line_candidates(gray, with_votes=True)
    detected = detect(gray)
    crossed, lines = intersect_borders(votes, detected)
    # Load reference points only after both detection paths have finished.
    source = (ROOT/f'finalprojectimage{number}.m').read_text()
    coords = re.search(r'corners\s*=\s*\[([^\]]+)\]', source).group(1)
    manual = np.array([[float(v) for v in row.split(',')] for row in coords.split(';')])
    errors = np.linalg.norm(detected-manual, axis=1)
    assert errors.max() <= 6
    for threshold in (165, 180, 195, 210):
        assert np.linalg.norm(detect(gray, threshold)-manual, axis=1).max() <= 6
    inverse = unit_square_map(detected)
    square = np.array([[0,1,1,0], [0,0,1,1], [1,1,1,1]])
    source_pts = inverse @ square
    assert (source_pts[2] > 0).all()
    assert np.allclose((source_pts[:2]/source_pts[2]).T, detected)

    rgb = np.asarray(Image.open(ROOT/f'input{number}.png').convert('RGB'))
    page = rectify(rgb, detected)
    assert page.shape == (3300,2550,3)
    assert np.array_equal(page[[0,0,-1,-1], [0,-1,-1,0]],
                          rgb[detected[:,1]-1, detected[:,0]-1])
    line_errors = np.linalg.norm(crossed-manual, axis=1)
    assert line_errors.max() < 8, line_errors
    line_page = rectify(rgb, crossed)
    indices = np.floor(crossed + 0.5).astype(int) - 1
    assert np.array_equal(line_page[[0,0,-1,-1], [0,-1,-1,0]],
                          rgb[indices[:,1], indices[:,0]])
    print('Guided lines', lines.tolist(), 'intersections', crossed.round(2).tolist(),
          'mean/max errors', line_errors.mean(), line_errors.max())
    assert peaks
    angles = np.deg2rad([p[0] for p in peaks])
    rho = np.array([p[1] for p in peaks])
    distances = abs(manual @ np.array([np.cos(angles), np.sin(angles)]) - rho)
    best = np.minimum.reduce(np.maximum(distances, np.roll(distances,-1,axis=0)), axis=1)
    print('Page', number, 'edges', edge.sum(), 'peaks (degrees, rho, votes)', peaks)
    print('Best max endpoint distance for top/right/bottom/left:', best.round(2))
    print('Automatic corners', detected.tolist(), 'mean/max errors', errors.mean(), errors.max())

    return (line_page, crossed) if intersections else (page, detected)


def save_results(results, output):
    """Create a new directory without replacing an earlier run or original photos."""
    output.mkdir(exist_ok=False)
    for index, (page, corners) in enumerate(results, 1):
        file = output / f'auto-page{index}.png'
        Image.fromarray(page).save(file, dpi=(300, 300))
        with Image.open(file) as saved:
            assert np.array_equal(np.asarray(saved), page)
            assert all(abs(value - 300) < 0.1 for value in saved.info['dpi'])
        np.savetxt(output / f'corners{index}.csv', corners, delimiter=',',
                   fmt='%d' if corners.dtype.kind in 'iu' else '%.17g', header='x,y', comments='')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, help='New directory for PNGs and one-based corners')
    parser.add_argument('--intersections', action='store_true',
                        help='Export Hough intersections instead of bright-region extremes')
    args = parser.parse_args()
    if args.output and (args.output.exists() or args.output.is_symlink()):
        parser.error('Choose a new output directory')
    for uniform in (0, 255):
        try:
            detect(np.full((50, 50), uniform))
        except ValueError:
            pass
        else:
            raise AssertionError("Blank image accepted")
    results = [audit(index, intersections=args.intersections) for index in (1, 2)]
    if args.output:
        save_results(results, args.output)
