"""Run each completed notebook from scratch and exercise its functions."""
from contextlib import redirect_stdout
from io import StringIO
import json
from pathlib import Path

import numpy as np


def run(hw):
    namespace = {}
    path = Path(__file__).resolve().parent / f"Homework {hw}" / f"Prog HW{hw}-completed.ipynb"
    for i, cell in enumerate(json.loads(path.read_text())["cells"]):
        if cell["cell_type"] == "code":
            exec(compile("".join(cell["source"]), f"{path.name} cell {i}", "exec"), namespace)
            if hw == 3 and i == 11:
                gradients(namespace, np.array(1.2), np.array(-0.4), 0.7, 0.2)
    return namespace


def gradients(ns, w, b, x, y):
    def cost():
        return np.sum((ns["a1"](w, b, x) - y) ** 2)

    h = 1e-6
    for parameter, key in [(w, "dCdw"), (b, "dCdb")]:
        expected = np.zeros_like(parameter)
        for index in np.ndindex(parameter.shape):
            original = parameter[index]
            parameter[index] = original + h
            high = cost()
            parameter[index] = original - h
            low = cost()
            parameter[index] = original
            expected[index] = (high - low) / (2 * h)
        np.testing.assert_allclose(ns[key](w, b, x, y), expected, atol=1e-8)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("Run without -O or PYTHONOPTIMIZE to keep verification enabled")
    with redirect_stdout(StringIO()):
        ns = run(1)
        singular = ns["isSingular"]
        for a in [np.eye(4), np.eye(4)[::-1], np.eye(4)[[0, 1, 0, 3]],
                  np.eye(4)[[0, 1, 2, 2]], np.eye(4)[[0, 1, 0, 2]]]:
            assert singular(a) == (np.linalg.matrix_rank(a) < 4)
        a = np.eye(4)
        a[0, 2] = 1
        a[2] = a[0]
        assert singular(a)
        # Row four equals the sum of the first two. A float pivot used to survive.
        dependent = np.array([[3, 2, 3, 0], [-1, 3, 1, -3], [-2, 4, 4, -3], [2, 5, 4, -3]])
        assert singular(dependent)
        dependent[3, 3] += 1
        assert not singular(dependent)
        with np.testing.assert_raises(ValueError):
            singular(np.eye(5))
    reduce_square = ns["reduce_square"]
    for n in (1, 2, 3, 4, 7):
        a = np.eye(n, dtype=int)[::-1]
        original = a.copy()
        flag, reduced = reduce_square(a)
        assert not flag
        np.testing.assert_array_equal(reduced, np.eye(n))
        np.testing.assert_array_equal(a, original)
        a[0] = 0
        assert reduce_square(a)[0]
    flag, reduced = reduce_square([[0, 2, 1], [0, 4, 2], [0, 0, 3]])
    assert flag
    np.testing.assert_array_equal(reduced, [[0, 1, 0], [0, 0, 1], [0, 0, 0]])
    with np.testing.assert_raises(ValueError):
        reduce_square(np.ones((2, 3)))
    print("HW1 passed")
    ns = run(2)
    for key in ("orthoBasis4", "orthoBasis"):
        for a in [np.eye(4), np.arange(16).reshape(4, 4), np.diag([0, 1, 1, 1])]:
            q = ns[key](a)
            np.testing.assert_allclose(q @ q.T @ a, a, atol=1e-10)
            np.testing.assert_allclose(q.T @ q, np.diag(np.linalg.norm(q, axis=0)), atol=1e-10)
    link = ns["L"]
    rank = ns["pageRank"](link, 0.85)
    np.testing.assert_allclose(rank.sum(), 100)
    assert np.linalg.norm((0.85 * link + 0.15 / len(link)) @ rank - rank) < 0.01
    pagerank = ns["pageRank"]
    np.testing.assert_allclose(pagerank([[1, 1], [0, 0]], 0), [50, 50])
    for matrix, damping in [(np.eye(2), 1.1), (np.zeros((2, 2)), 0.85),
                            ([[2, 0], [-1, 1]], 0.85), (np.ones((1, 2)), 0.85)]:
        with np.testing.assert_raises(ValueError):
            pagerank(matrix, damping)
    print("HW2 passed")
    ns = run(3)
    gradients(ns, ns["W"], ns["b"], ns["x"], ns["y"])
    with np.errstate(over="raise"):
        gradients(ns, np.ones((3, 2)), np.array([1000., -1000., 0.]),
                  np.array([0.5, -0.7]), np.array([0., 0., 0.4]))
    print("HW3 passed")
