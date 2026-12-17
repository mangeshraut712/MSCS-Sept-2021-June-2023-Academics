"""Compare selected notebook answers with the repaired versions on synthetic data."""
from pathlib import Path
from runpy import run_path
from types import SimpleNamespace

import numpy as np

HERE = Path(__file__).resolve().parent
check = np.testing.assert_allclose


def pair(n):
    return tuple(SimpleNamespace(**run_path(str(HERE / folder / f"hw{n}.py")))
                 for folder in ("original", "corrected"))


def elimination():
    old, new = pair(1)
    a = np.array([[1., 0, 0, 0], [0, 1, 0, 0], [2, 4, 2, 0], [3, 2, 1, 4]])
    check(old.alterRowTwo(a.copy())[2], [1, 2, 1, 0])
    check(new.alterRowThree(new.alterRowTwo(a.copy())), np.eye(4))
    singular, reduced = new.reduce_square([[0, .1, .2], [0, .3, .6], [0, 0, 4]])
    check(singular, True)
    check(reduced.astype(float), [[0, 1, 0], [0, 0, 1], [0, 0, 0]])
    check(new.reduce_square(a)[1].astype(float), np.eye(4))
    print("HW1 passed · elimination and exact decimal pivots")


def rankings():
    old, new = pair(2)
    a = np.array([[0, 1, 2, 0], [0, 1, 2, 1], [0, 0, 0, 1]])
    q = new.orthoBasis(a)
    check(q.T @ q, np.diag([0, 1, 0, 1]), atol=1e-12)
    check(q @ q.T @ a, a, atol=1e-12)
    links = np.array([[.8, .4], [.2, .6]])
    check(old.pageRank(links, 1), new.pageRank(links, 1))
    check(new.pageRank(links, 1), [200/3, 100/3], atol=.01)
    with np.testing.assert_raises(ValueError):
        new.pageRank(links * 2, .85)
    cycle = [[0, 1, 1], [.5, 0, 0], [.5, 0, 0]]
    with np.testing.assert_raises(RuntimeError):
        new.pageRank(cycle, 1)
    r = new.pageRank(cycle, .85)
    check(r.sum(), 100)
    check((.85 * np.array(cycle) + .15/3) @ r, r, atol=.01)
    print("HW2 passed · basis, convergence and periodic graph")


def gradients():
    old, new = pair(3)
    with np.testing.assert_raises(NameError):
        old.scalar_dCdw(0., 0., 3., 1.)
    check(new.scalar_dCdw(0., 0., 3., 1.), -6)
    check(new.scalar_dCdb(0., 0., 3., 1.), -2)
    w = np.arange(6).reshape(3, 2) / 10
    b = np.array([.2, -.3, .4])
    x = np.array([1., -2.])
    y = np.array([.4, .2, -.1])

    def loss():
        return np.sum((np.tanh(w @ x + b) - y)**2)

    for param, gradient in [(w, new.vector_dCdw), (b, new.vector_dCdb)]:
        actual = gradient(w, b, x, y)
        for idx in np.ndindex(param.shape):
            start = param[idx]
            param[idx] = start + 1e-5
            plus = loss()
            param[idx] = start - 1e-5
            minus = loss()
            param[idx] = start
            check(actual[idx], (plus - minus) / 2e-5, atol=1e-8)
    with np.errstate(over="raise"):
        check(new.tanh_slope(np.array([-1000., 1000.])), [0, 0])
    print("HW3 passed · scalar and three-output derivatives")


def classify():
    old, new = pair(4)
    model = new.fit(["collect prize", "prize today"], ["team lunch", "team meeting"])
    check(new.spam_probability(model, "PRIZE prize", 2, 2), 25/26)
    check(new.spam_probability(model, "team", 2, 2), 1/26)
    terms = [(str(i), .5, .5) for i in range(2000)]
    with np.testing.assert_raises(ZeroDivisionError):
        old.spam_probability(terms, "", 2, 2)
    check(new.spam_probability(terms, "", 2, 2), .5)
    print("HW4 passed · word presence, absence and underflow")


if __name__ == "__main__":
    elimination()
    rankings()
    gradients()
    classify()
    run_path(str(HERE / "check_practice.py"))
