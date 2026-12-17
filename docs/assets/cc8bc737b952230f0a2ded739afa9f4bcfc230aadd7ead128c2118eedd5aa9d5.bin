"""HW1 · Corrected notebook excerpts. See README for adaptations."""
import numpy as np
from fractions import Fraction


def exact_copy(A):
    return np.vectorize(lambda x: Fraction(str(x)), otypes=[object])(np.asarray(A, dtype=object))


def reduce_square(A):
    """Return (singular, RREF) using exact fractions of the displayed decimals."""
    B = exact_copy(A)
    if B.ndim != 2 or B.shape[0] != B.shape[1]:
        raise ValueError('Expected a square matrix')
    n = len(B)
    row = 0
    for col in range(n):
        pivot = next((i for i in range(row, n) if B[i, col]), None)
        if pivot is None:
            continue
        B[[row, pivot]] = B[[pivot, row]]
        B[row] /= B[row, col]
        for i in range(n):
            if i != row and B[i, col]:
                B[i] -= B[i, col] * B[row]
        row += 1
    return (row < n, B)


class ItIsSingular(Exception):
    pass


def alterRowTwo(A):
    A[2] = A[2] - A[2, 0] * A[0]
    A[2] = A[2] - A[2, 1] * A[1]
    if A[2, 2] == 0:
        A[2] = A[2] + A[3]
        A[2] = A[2] - A[2, 0] * A[0]
        A[2] = A[2] - A[2, 1] * A[1]
    if A[2, 2] == 0:
        raise ItIsSingular()
    A[2] = A[2] / A[2, 2]
    return A


def alterRowThree(A):
    A[3] = A[3] - A[3, 0] * A[0]
    A[3] = A[3] - A[3, 1] * A[1]
    A[3] = A[3] - A[3, 2] * A[2]
    if A[3, 3] == 0:
        raise ItIsSingular()
    A[3] = A[3] / A[3, 3]
    return A
