"""Cross-check both assignments and replay search results."""

from pathlib import Path
import subprocess
import sys
import unittest
from unittest.mock import patch

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "Part 1"))
sys.path.insert(1, str(ROOT / "Part 2"))
from Cube import Cube
from Solutions import Solutions
from RubiksCube import cube as FirstCube


class CubeTests(unittest.TestCase):
    def test_turns_and_walks(self):
        for c in [FirstCube(), Cube()]:
            goal = c.applyMovesStr("")
            self.assertEqual(len(c.reference_corner), 3)
            for face in "URFDLB":
                self.assertEqual(c.applyMovesStr(f"{face} {face}'"), goal)
                self.assertEqual(c.applyMovesStr(" ".join([face] * 4)), goal)
            with patch("random.choice", return_value="U'"):
                states, moves, count = c.random_walk("U", 3)
            self.assertEqual((states[-1], moves, count), (goal, ["U'"], 1))
            with self.assertRaises(ValueError):
                c.random_walk("U", 0)
            with self.assertRaises(RuntimeError):
                c.random_walk("U F", 1, attempts=2)
            states = [c.applyMovesStr(m) for m in ("U", "R", "F")]
            rows = zip(*(c.print(s).split("\n") for s in states))
            self.assertEqual(c.print_multiple_strings(states),
                             "".join("  ".join(row) + "\n" for row in rows))

    def test_search(self):
        c, solver = Cube(), Solutions()
        for scramble in ["", "U", "F F", "R U", "R U F", "L B D"]:
            start = c.applyMovesStr(scramble)
            lengths = []
            for solve in (solver.bfs, solver.ids, solver.astar):
                states, moves, _ = solve(start)
                self.assertEqual(states[0], start)
                self.assertEqual(len(states), len(moves) + 1)
                for old, turn, new in zip(states, moves, states[1:]):
                    self.assertEqual(c.applyMove(turn, old), new)
                self.assertIs(c.isSolved(c.norm(states[-1])), True)
                lengths.append(len(moves))
            self.assertEqual(len(set(lengths)), 1)
            if scramble == "U":
                self.assertEqual(lengths, [1, 1, 1])

    def test_bfs_checks_each_state_once(self):
        from Solutions import c
        start = c.applyMovesStr("R U F R")
        with patch.object(c, "norm", wraps=c.norm) as checked:
            states, moves, _ = Solutions().bfs(start)
        inputs = [call.args[0] for call in checked.call_args_list]
        self.assertEqual(len(inputs), len(set(inputs)))
        self.assertEqual(len(moves), 4)
        self.assertEqual(c.applyMovesStr(" ".join(moves), start), states[-1])
        self.assertTrue(c.isSolved(c.norm(states[-1])))

    def test_ids_counts_all_iterations(self):
        solver = Solutions()
        start = Cube().applyMovesStr("R U")
        _, moves, generated = solver.ids(start)
        self.assertEqual(len(moves), 2)
        self.assertEqual(generated, sum(solver.dfs(start, depth)[2] for depth in (1, 2)))

    def test_norm_rejects_impossible_reference_corner(self):
        # Swap a green sticker at index 10 with yellow or white. The corner
        # then contains two yellows or opposite colors despite valid counts.
        for folder, cube in (("Part 1", FirstCube()), ("Part 2", Cube())):
            for index in (13, 0):
                stickers = list(cube.applyMovesStr(""))
                stickers[10], stickers[index] = stickers[index], stickers[10]
                state = "".join(stickers)
                with self.subTest(folder=folder, index=index):
                    with self.assertRaisesRegex(ValueError, "corner"):
                        cube.norm(state)
                    result = subprocess.run(
                        [sys.executable, "-B", "RubiksCube.py", "norm", state],
                        cwd=ROOT / folder, capture_output=True, timeout=5)
                    self.assertNotEqual(result.returncode, 0)
                    self.assertIn(b"corner", result.stderr)
                    self.assertNotIn(b"Traceback", result.stderr)

    def test_cli_rejects_invalid_input(self):
        for folder in ("Part 1", "Part 2"):
            for args in [("goal",), ("norm", "W" * 24), ("applyMovesStr", "R X"),
                         ("random", "U"), ("shuffle", "-5"), ("unknown",)]:
                result = subprocess.run([sys.executable, "-B", "RubiksCube.py", *args],
                                        cwd=ROOT / folder, capture_output=True, timeout=5)
                self.assertNotEqual(result.returncode, 0)
                self.assertNotIn(b"Traceback", result.stderr)

    def test_cli(self):
        for folder in ("Part 1", "Part 2"):
            for args in [("print",), ("goal", "WWWWRRRRGGGGYYYYOOOOBBBB"),
                         ("norm", "WWWWRRRRGGGGYYYYOOOOBBBB"),
                         ("applyMovesStr", "U U'"), ("shuffle", "3"), ("random", "U", "1")]:
                result = subprocess.check_output([sys.executable, "-B", "RubiksCube.py", *args],
                                                 cwd=ROOT / folder, timeout=5)
                self.assertNotIn(b"Invalid", result)


if __name__ == "__main__":
    unittest.main()
