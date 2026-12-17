"""Module 3A · Adapted from working notebook cells [19, 28, 33, 37] (zero-based)."""
import numpy as np


def separated(data, y, w, b):
    y_hat = data @ w + b
    is_separated = y * y_hat >= 0
    return is_separated


def bad_points(data, y, w, b):
    y_hat = data @ w + b
    is_bad = y * y_hat < 1
    return is_bad


def gradient(data, y, w, b):
    points = bad_points(data, y, w, b)
    norm = np.linalg.norm(w)
    if norm == 0:
        raise ValueError('The separating line needs a nonzero normal.')
    return ((data[points] * y[points, None]).sum(axis=0) / norm, y[points].sum() / norm)


def GD(data, y, w, b, eta=0.001, iter_num=1000, threshold=0.001):
    ws, bs = ([], [])
    for i in range(iter_num):
        g_w, g_b = gradient(data, y, w, b)
        gd_w = eta * g_w
        gd_b = float(eta * g_b)
        w = w + gd_w
        ws.append(w)
        b = b + gd_b
        bs.append(b)
        if np.sqrt(gd_w.dot(gd_w) + gd_b ** 2) < threshold:
            break
    return (ws, bs)
