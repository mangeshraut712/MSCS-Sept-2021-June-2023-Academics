"""Independent numerical checks for the new questions in PRACTICE.md."""
from itertools import combinations, permutations
from math import sqrt, erfc
import numpy as np

check = np.testing.assert_allclose


def derivative(f, x=0, h=1e-5):
    return (f(x + h) - f(x - h)) / (2 * h)


u, v, w = np.array([[1, 1, 0], [1, -1, 2], [5, 1, 4]])
check(u @ v, 0)
check(np.linalg.lstsq(np.column_stack([u, v]), w, rcond=None)[0], [3, 2])
check(np.linalg.matrix_rank([u, v, w]), 2)
check(np.linalg.det([u, v, [0, 0, 1]]), -2)
print("Practice only — Written HW1 passed")


def f(x, y):
    return x*x*y + 3*y*y


check(derivative(lambda t: f(2 + t, 1)), 4)
check(derivative(lambda t: f(2, 1 + t)), 10)
check(derivative(lambda t: f(2 + t, 1 - 2*t)), -16)
for x, expected in [(3, -6), (0, 0)]:
    check(derivative(lambda t: (np.tanh(t*x) - 1)**2), expected)
    check(derivative(lambda t: (np.tanh(t) - 1)**2), -2)
print("Practice only — Written HW2 passed")

a = np.array([[2, 1], [4, 3]])
check(np.array([[1, 0], [2, 1]]) @ [[2, 1], [0, 1]], a)
check(np.linalg.solve(a, [5, 11]), [2, 1])
q = np.array([[1, -2], [2, 1]]) / sqrt(5)
check(q.T @ q, np.eye(2), atol=1e-12)
check(q.T @ a, [[2*sqrt(5), 7/sqrt(5)], [0, 1/sqrt(5)]], atol=1e-12)
check(np.linalg.matrix_power([[0.8, 0.4], [0.2, 0.6]], 100) @ [50, 50], [200/3, 100/3])


def mapping(x, y):
    return np.array([x*y, x*x + y*y])


jac = np.column_stack([derivative(lambda t: mapping(1+t, 2)),
                       derivative(lambda t: mapping(1, 2+t))])
check(jac, [[2, 1], [2, 4]])
linear = mapping(1, 2) + jac @ [0.1, -0.1]
check(linear, [2.1, 4.8])
check(mapping(1.1, 1.9) - linear, [-0.01, 0.02])
print("Practice only — Exam 1 passed")

counts = [sum(i < 4 for i in draw) for draw in combinations(range(10), 3)]
check([len(counts), counts.count(1)/len(counts), 1-counts.count(0)/len(counts)],
      [120, 1/2, 5/6])
check(np.mean([b < 4 and c < 4 for a, b, c in permutations(range(10), 3) if a >= 4]), 1/6)
print("Practice only — Written HW3 passed")

check(1/(1 + (0.8/0.2)*(0.1/0.6)*(0.05/0.5)), 15/16)
tn, fp, fn, tp = 947, 2, 22, 144
check(np.round(100*np.array([(tn+tp)/(tn+fp+fn+tp), tp/(tp+fp), tp/(tp+fn)]), 2),
      [97.85, 98.63, 86.75])
die = np.arange(1, 7)
check([die.mean(), die.var(), die.var()/100], [3.5, 35/12, 35/1200])
se = 4/sqrt(100)
check(erfc(abs(50.8-50)/se/sqrt(2)), 0.0455, atol=1e-6)
check(50.8 + np.array([-1, 1])*1.96*se, [50.016, 51.584])
print("Practice only — Final exam passed")
