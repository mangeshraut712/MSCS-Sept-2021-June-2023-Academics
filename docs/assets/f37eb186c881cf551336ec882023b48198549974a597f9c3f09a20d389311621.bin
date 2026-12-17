"""Tests for the new study material, separate from historical submissions."""
import unittest
from practice_project import doubling_rounds, minimum_calls, recursive_rounds, replay


class Practice(unittest.TestCase):
    def test_warm_up(self):
        rounds = [[(1, 2)], [(2, 3)], [(1, 3)]]
        full = frozenset({1, 2, 3})
        self.assertEqual(list(replay([{1}, {2}, {3}], rounds)), [
            ({1}, {2}, {3}),
            ({1, 2}, {1, 2}, {3}),
            ({1, 2}, full, full),
            (full, full, full),
        ])

    def test_server_counts(self):
        for protocol in (recursive_rounds, doubling_rounds, minimum_calls):
            for count in (True, 4.0, "4", None):
                with self.subTest(protocol=protocol.__name__, count=count):
                    with self.assertRaises(ValueError):
                        if protocol is minimum_calls:
                            protocol(count)
                        else:
                            list(protocol(count))
        for count in (0, 6):
            with self.assertRaises(ValueError):
                minimum_calls(count)

    def test_trace_and_missing_last_exchange(self):
        data = [{i} for i in range(1, 6)]
        trace = list(replay(data, recursive_rounds(5)))
        self.assertEqual(trace[1], ({1}, {2}, {3}, {4, 5}, {4, 5}))
        self.assertEqual(trace[2], tuple(map(frozenset, [{1,2}, {1,2}, {3,4,5}, {3,4,5}, {4,5}])))
        self.assertEqual(trace[-2], (set(range(1, 6)),) * 4 + ({4, 5},))
        self.assertEqual(trace[-1], (set(range(1, 6)),) * 5)

    def test_duplicate_and_empty_inputs(self):
        for n in range(4, 33):
            initial = [set() if i % 3 == 0 else {i, 2} for i in range(n)]
            rounds = list(recursive_rounds(n))
            self.assertEqual(len(rounds), 2*n-6)
            self.assertEqual(sum(map(len, rounds)), 2*n-4)
            self.assertEqual(list(replay(initial, rounds))[-1], (set.union(*initial),)*n)

    def test_protocol_boundaries(self):
        for n in (-1, 0, 3, 6):
            with self.assertRaises(ValueError):
                list(doubling_rounds(n))
        for calls in ([(1, 2), (2, 3)], [(2, 2)], [(0, 2)], [(1, 4)],
                      [(True, 2)], [(1, 2.0)], [("1", 2)]):
            with self.assertRaises(ValueError):
                list(replay([{1}, {2}, {3}], [calls]))

    def test_doubling_invariant(self):
        for k in range(9):
            n = 2**k
            rounds = list(doubling_rounds(n))
            self.assertEqual(len(rounds), k)
            self.assertEqual(sum(map(len, rounds)), n*k//2)
            for r, state in enumerate(replay([{i} for i in range(n)], rounds)):
                for i, contents in enumerate(state):
                    start = (i >> r) << r
                    self.assertEqual(contents, set(range(start, start + 2**r)))

    def test_exhaustive_minima(self):
        self.assertEqual([minimum_calls(n) for n in range(1, 6)], [0,1,3,4,6])

    def test_exact_recurrences(self):
        a = b = c = d = 1
        for k in range(1, 31):
            n = 2**k
            a, b = 2*a + 8*n, 3*b + n*k
            c, d = 3*c + 2*n*n, 4*d + 16*n*n + 5*n
            if k == 3:
                self.assertEqual((a, b, c, d), (200, 93, 323, 3416))
            self.assertEqual(a, n*(1+8*k))
            self.assertEqual(b, 7*3**k - (2*k+6)*n)
            self.assertEqual(c, 8*n*n - 7*3**k)
            self.assertEqual(d, n*n*(1+16*k) + 5*n*(n-1))


if __name__ == '__main__':
    unittest.main()
