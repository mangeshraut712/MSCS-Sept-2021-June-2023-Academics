"""HW3 · Original notebook excerpts. See README for adaptations."""
import numpy as np

sigma = np.tanh


def scalar_a1(w, b, x):
    return sigma(w * x + b)


def scalar_dCdw(w1, b1, x, y):
    z = w1 * x + b1
    dCda = 2 * (scalar_a1(w1, b1, x) - y)
    dadz = 1 / np.cosh(z) ** 2
    dzdw = x
    return dCda * dadz * dzdb


def scalar_dCdb(w1, b1, x, y):
    z = w1 * x + b1
    dCda = 2 * (scalar_a1(w1, b1, x) - y)
    dadz = 1 / np.cosh(z) ** 2
    dzdb = 1
    return dCda * dadz * dzdb


def vector_a1(w, b, x):
    return sigma(w @ x + b)


def vector_dCdw(w1, b1, x, y):
    dCda = 2 * (vector_a1(w1, b1, x) - y)
    dadz = 1 / np.square(np.cosh(np.matmul(w1, x) + b1))
    J = (dCda * dadz).reshape((2, 1))
    dzdw = x
    J = J * dzdw
    return J


def vector_dCdb(w1, b1, x, y):
    dCda = 2 * (vector_a1(w1, b1, x) - y)
    dadz = 1 / np.cosh(w1 @ x + b1) ** 2
    dzdb = 1
    return dCda * dadz * dzdb
