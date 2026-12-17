"""Independent numerical checks of CS 583 HW4 and HW5 with NumPy, Pillow and SciPy."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.io import loadmat
from scipy.ndimage import convolve1d, minimum_filter1d, sobel
from scipy.spatial.distance import cdist

here = Path(__file__).resolve().parent


def seam(energy):
    costs = energy.copy()
    for r in range(1, len(costs)):
        costs[r] += minimum_filter1d(costs[r-1], 3)
    column = costs[-1].argmin()
    path = [column]
    for row in costs[-2::-1]:
        left = max(0, column-1)
        column = left + row[left:column+2].argmin()
        path.append(column)
    path.reverse()
    assert np.isclose(energy[np.arange(len(costs)), path].sum(), costs[-1].min())
    return costs, np.array(path)+1


def images(output=None):
    table, columns = seam(np.array([[2,3,4,5,1],[1,0,2,2,1],[4,3,5,1,2],
                         [4,4,4,4,6],[4,5,2,0,2],[2,3,3,0,3]]))
    assert columns.tolist() == [5,5,4,3,4,4] and table[-1].min() == 7
    print(table, columns)
    g = np.exp(-np.arange(-2,3)**2/2)
    for i, (first,last,cost) in enumerate([(1036,1104,6546.74),(44,32,12947.28)],1):
        p = here.parent/'HW4'/f'input_{i}.png'
        x = np.asarray(Image.open(p).convert('L'), dtype=float)
        for axis in (0,1):
            x = convolve1d(x, g/g.sum(), axis, mode='constant')
        E = np.hypot(*(sobel(x, axis, mode='constant') for axis in (0,1)))
        costs, path = seam(E)
        assert np.all(abs(np.diff(path)) <= 1)
        assert (path[0], path[-1]) == (first, last)
        assert abs(costs[-1].min() - cost) < .005
        if output is not None:
            # Square-root display scaling makes faint interior edges visible.
            Image.fromarray(np.rint(255*np.sqrt(E/E.max())).astype('uint8')).save(output/f'energy{i}.png')
            overlay = np.array(Image.open(p).convert('RGB'))
            for offset in range(-2,3):
                overlay[np.arange(len(path)), np.clip(path-1+offset,0,E.shape[1]-1)] = [255,0,0]
            Image.fromarray(overlay).save(output/f'path{i}.png')
        print(p.name, E.shape, costs[-1].min(), path[0], path[-1])


def spectral():
    points = [[1,1,1],[0,1,2],[2,2,1],[1,2,2],[0,3,1],[3,3,2]]
    W = np.exp(-cdist(points, points, 'sqeuclidean')) - np.eye(6)
    d = W.sum(1)
    vals, vecs = np.linalg.eigh(np.diag(d)-W)
    print(d, vals[1], vecs[:,1])
    assert abs(vals[1] - .055785) < 5e-7
    assert np.flatnonzero(vecs[:,1]*vecs[-1,1] > 0).tolist() == [2,5]
    cut, mask = min((W[np.ix_(s,~s)].sum(), i) for i in range(1,32)
              for s in [(i & (1 << np.arange(6))) != 0])
    assert mask == 31 and abs(cut - .056696) < 5e-7
    print(cut, mask)


def cars(output=None):
    files = sorted((here/'CarData/TrainImages').glob('*.pgm'))
    data = np.stack([np.asarray(Image.open(p), dtype=float) for p in files])
    assert data.shape == (1050,40,100)
    labels = np.array([p.name.startswith('pos-') for p in files])
    gray = np.array([np.bincount(im.astype(int).ravel(), minlength=256) for im in data])
    ref = loadmat(here/'CarData/grayscale_histograms.mat')
    assert np.array_equal(gray, np.rint(4000*ref['X']))
    assert np.array_equal(labels,ref['Y'].ravel())
    cells = data.reshape(-1,2,20,5,20).transpose(0,3,1,2,4).reshape(-1,20,20)
    dx,dy = [convolve1d(cells,[-1,0,1],axis,mode='constant') for axis in (2,1)]
    bins = np.minimum(7,((np.arctan2(dy,dx)+np.pi)*(4/np.pi)).astype(int))
    hist = np.array([np.bincount(a.ravel(), minlength=8) for a in bins]).reshape(-1,80)
    assert np.all(hist.sum(1)==4000)
    order = np.random.default_rng(0).permutation(len(files))
    train, valid = order[:700], order[700:]
    for method, features in enumerate((gray,hist)):
        counts = []
        # Equal mass implies L1 distance = twice (4000 - histogram intersection).
        dist = cdist(features[valid], features[train], 'cityblock')
        nearest = train[dist.argsort(kind='stable')[:,:5]]
        pred = labels[nearest].sum(1) >= 3
        print((pred==labels[valid]).sum(), np.mean(pred==labels[valid]))
        for actual in (True,False):
            for result in (True,False):
                match = valid[(labels[valid]==actual)&(pred==result)]
                counts.append(len(match))
                if output is not None:
                    with Image.open(files[match[0]]) as example:
                        example.save(output/f'crop{method}-{len(counts)}.png')
                print(actual,result,len(match),files[match[0]].name if len(match) else None)


        assert counts == ([133,56,93,68], [188,1,26,135])[method], counts


if __name__ == '__main__':
    images()
    spectral()
    cars()
