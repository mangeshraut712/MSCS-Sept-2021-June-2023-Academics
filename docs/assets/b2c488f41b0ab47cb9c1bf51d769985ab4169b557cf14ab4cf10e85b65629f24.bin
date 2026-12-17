"""Independent exercises for CS 521 recitation 1. Run with Python 3."""
import unittest


def exchanges(n):
    """Yield one-based server pairs for a gather, exchange and return schedule."""
    if type(n) is not int or n < 4:
        raise ValueError("The protocol requires at least four servers")
    # Enter each smaller problem, run the base case, then unwind in reverse.
    for k in range(n, 4, -1):
        yield k - 1, k
    yield from [(1, 2), (3, 4), (1, 3), (2, 4)]
    for k in range(5, n + 1):
        yield k - 1, k


class Recitation(unittest.TestCase):
    def test_slide_order(self):
        expected = [(1, 2), (3, 4), (1, 3), (2, 4)]
        for n in range(4, 129):
            self.assertEqual(list(exchanges(n)), expected)
            pair = (n, n + 1)
            expected = [pair] + expected + [pair]
        with self.assertRaises(ValueError):
            list(exchanges(3))

    def test_large_stream(self):
        n = 100_000
        stream = exchanges(n)
        self.assertEqual(next(stream), (n - 1, n))
        self.assertEqual(sum(1 for _ in stream), 2 * n - 5)

    def test_exchange(self):
        for n in range(4, 129):
            with self.subTest(n=n):
                data = {i: {i} for i in range(1, n + 1)}
                pairs = list(exchanges(n))
                self.assertEqual(len(pairs), 2 * n - 4)
                for a, b in pairs:
                    self.assertNotEqual(a, b)
                    data[a] = data[b] = data[a] | data[b]
                for contents in data.values():
                    self.assertEqual(contents, set(data))

    def test_halving(self):
        # Compare direct iteration with the sum over internal levels and leaves.
        for branches, cost in [(2, lambda n, k: 8*n),
                               (3, lambda n, k: n*k),
                               (3, lambda n, k: 2*n*n),
                               (4, lambda n, k: 16*n*n + 5*n)]:
            value = 1
            for k in range(1, 21):
                value = branches * value + cost(2**k, k)
                levels = sum(branches**i * cost(2**(k-i), k-i) for i in range(k))
                self.assertEqual(value, levels + branches**k)

    def test_subtraction(self):
        value = 1
        for n in range(2, 129):
            value = 2 * value + 1
            self.assertEqual(value, 2**n - 1)


if __name__ == "__main__":
    unittest.main()
