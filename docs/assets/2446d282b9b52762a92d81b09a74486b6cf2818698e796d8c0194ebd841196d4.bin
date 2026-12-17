"""HW1 · Original notebook excerpts. See README for adaptations."""
import numpy as np


class ItIsSingular(Exception):
    pass


def alterRowTwo(A):

    def alterRowOne(A):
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
