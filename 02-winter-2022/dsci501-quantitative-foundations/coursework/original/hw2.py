"""HW2 · Original notebook excerpts. See README for adaptations."""
import numpy as np
import numpy.linalg as la

tol = 1e-14


def orthoBasis(A):
    B = np.array(A, dtype=np.float_)
    for i in range(B.shape[1]):
        for j in range(i):
            B[:, i] = B[:, i] - B[:, i] @ B[:, j] * B[:, j]
        if la.norm(B[:, i]) > tol:
            B[:, i] = B[:, i] / la.norm(B[:, i])
        else:
            B[:, i] = np.zeros_like(B[:, i])
    return B


def pageRank(L, d):
    n = L.shape[0]
    M = d * L + (1 - d) / n * np.ones([n, n])
    r = 100 * np.ones(n) / n
    lastR = r
    r = M @ r
    while la.norm(lastR - r) > 0.01:
        lastR = r
        r = M @ r
    return r
