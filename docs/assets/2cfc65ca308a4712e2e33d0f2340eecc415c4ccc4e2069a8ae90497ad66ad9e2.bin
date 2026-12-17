"""HW3 · Corrected notebook excerpts. See README for adaptations."""
import numpy as np

sigma = np.tanh


def tanh_slope(z):
    t = np.exp(-np.abs(z))
    return (2 * t / (1 + t * t)) ** 2


def scalar_a1(w, b, x):
    return sigma(w * x + b)


def scalar_dCdw(w1, b1, x, y):
    z = w1 * x + b1
    dCda = 2 * (scalar_a1(w1, b1, x) - y)
    dadz = tanh_slope(z)
    dzdw = x
    return dCda * dadz * dzdw


def scalar_dCdb(w1, b1, x, y):
    z = w1 * x + b1
    dCda = 2 * (scalar_a1(w1, b1, x) - y)
    dadz = tanh_slope(z)
    dzdb = 1
    return dCda * dadz * dzdb


def vector_a1(w, b, x):
    return sigma(w @ x + b)


def vector_dCdw(w1, b1, x, y):
    dCda = 2 * (vector_a1(w1, b1, x) - y)
    dadz = tanh_slope(w1 @ x + b1)
    J = (dCda * dadz).reshape((-1, 1))
    dzdw = x
    J = J * dzdw
    return J


def vector_dCdb(w1, b1, x, y):
    dCda = 2 * (vector_a1(w1, b1, x) - y)
    dadz = tanh_slope(w1 @ x + b1)
    dzdb = 1
    return dCda * dadz * dzdb
