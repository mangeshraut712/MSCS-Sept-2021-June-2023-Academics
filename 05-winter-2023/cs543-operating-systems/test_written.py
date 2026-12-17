"""Executable examples for the written CS 543 questions. No hardware or guest."""
from itertools import product
import unittest


def cswap(memory, prediction, replacement):
    # Return the new memory, prediction register and X register.
    if memory == prediction:
        return replacement, prediction, 1
    return memory, memory, 0


class WrittenExamples(unittest.TestCase):
    def test_cswap_retry(self):
        lock, prediction, x = cswap(1, 0, 1)
        self.assertEqual((lock, prediction, x), (1, 1, 0))
        self.assertEqual(cswap(lock, prediction, 1)[2], 1)  # erroneous retry succeeds
        self.assertEqual(cswap(lock, 0, 1)[2], 0)
        self.assertEqual(cswap(0, 0, 1), (1, 0, 1))

    def test_exchange_jump(self):
        cpu = ('A', 1024, 42)
        saved = {'B': ('B', 8192, 7)}
        for target in ('B', 'A'):
            outgoing = cpu[0]
            cpu, saved[outgoing] = saved.pop(target), cpu
            self.assertEqual(cpu[0], target)
            self.assertEqual(set(saved), {outgoing})
        self.assertEqual(cpu, ('A', 1024, 42))

    def test_pool_guard(self):
        for left, right in product(('free','allocated','edge'), repeat=2):
            # The free neighbor rule only accepts a free block. Edges delimit arenas.
            layout = [left, 'released', right]
            start = 0 if left == 'free' else 1
            end = 3 if right == 'free' else 2
            self.assertNotIn('edge', layout[start:end])
            self.assertEqual(end-start, 1+layout.count('free'))

    def test_chs_exhaustive(self):
        for sector in range(1024*8*34):
            track, index = divmod(sector, 34)
            cyl, head = divmod(track, 8)
            self.assertLess(cyl, 1024)
            self.assertEqual((cyl*8+head)*34+(index+1)-1, sector)

    def test_commit_prefixes(self):
        # A complete root commits its preceding index and data. Whole blocks are atomic.
        log = [('data','old'), ('index',0), ('root',1),
               ('data','new'), ('index',3), ('root',4)]
        for cut in range(3, 7):
            disk = log[:cut]
            index = next(addr for kind, addr in reversed(disk) if kind == 'root')
            self.assertEqual(disk[disk[index][1]], ('data', 'new' if cut == 6 else 'old'))


if __name__ == '__main__':
    unittest.main()
