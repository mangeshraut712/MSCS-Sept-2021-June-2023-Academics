"""HW2 · Corrected notebook excerpts. See README for adaptations."""
import numpy as np
import numpy.linalg as la

tol = 1e-14


def orthoBasis(A):
    B = np.array(A, dtype=np.float64)
    for i in range(B.shape[1]):
        for j in range(i):
            B[:, i] = B[:, i] - B[:, i] @ B[:, j] * B[:, j]
        if la.norm(B[:, i]) > tol:
            B[:, i] = B[:, i] / la.norm(B[:, i])
        else:
            B[:, i] = np.zeros_like(B[:, i])
    return B


def pageRank(L, d):
    L = np.asarray(L, dtype=float)
    if L.ndim != 2 or not L.size or L.shape[0] != L.shape[1]:
        raise ValueError('Expected a nonempty square link matrix')
    if not 0 <= d <= 1:
        raise ValueError('Damping must be between zero and one')
    if np.any(L < 0) or not np.allclose(L.sum(axis=0), 1, atol=1e-12, rtol=0):
        raise ValueError('Each column must be a probability distribution')
    n = L.shape[0]
    M = d * L + (1 - d) / n * np.ones([n, n])
    r = 100 * np.ones(n) / n
    for _ in range(10000):
        next_r = M @ r
        if la.norm(next_r - r) <= 0.01:
            return next_r
        r = next_r
    raise RuntimeError('PageRank failed to converge. Try damping below 1.')
