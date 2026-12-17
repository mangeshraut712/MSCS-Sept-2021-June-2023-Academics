import io
import unittest
from contextlib import redirect_stdout
from unittest.mock import patch, Mock

import agent
import game
import othello
from rules import State, DIRECTIONS


class Tests(unittest.TestCase):
    def test_opening_and_illegal_moves(self):
        state = State()
        self.assertEqual(state.generateMoves(), [(2, 4), (3, 5), (4, 2), (5, 3)])
        for move in (None, (0, 0), (3, 3), (-1, 2), (8, 4)):
            with self.assertRaises(ValueError):
                state.applyMoveCloning(move)
        self.assertEqual(state.applyMoveCloning((2, 4)).margin(0), 3)
        self.assertEqual(state.margin(0), 0)

    def test_eight_directions(self):
        board = [[None] * 8 for _ in range(8)]
        for dx, dy in DIRECTIONS:
            board[3 + dx][3 + dy] = "b"
            board[3 + 2 * dx][3 + 2 * dy] = "w"
        end = State(board).applyMoveCloning((3, 3))
        self.assertEqual(end.margin(0), 17)
        self.assertTrue(end.game_over())
        self.assertEqual(end.winner(), "White")

    def test_forced_pass(self):
        board = [["b"] * 8 for _ in range(8)]
        board[0][0], board[0][1] = None, "w"
        state = State(board)
        self.assertFalse(state.game_over())
        for player in [agent.HumanPlayer(), agent.RandomAgent(), agent.MinimaxAgent(1),
                       agent.AlphaBeta(1), agent.ExtraAgent(1)]:
            self.assertIsNone(player.choose_move(state))
        self.assertEqual(agent.AlphaBeta(1).search(state, 1), (-64000, None))
        with redirect_stdout(io.StringIO()):
            history = game.Game(state, agent.HumanPlayer(), agent.RandomAgent()).play()
        self.assertEqual(len(history), 3)
        self.assertEqual(history[-1].winner(), "Black")

    def test_search_and_complete_game(self):
        with redirect_stdout(io.StringIO()):
            history = game.Game(State(), agent.MinimaxAgent(2), agent.AlphaBeta(2)).play()
        self.assertTrue(history[-1].game_over())
        self.assertLessEqual(len(history), 121)
        for state in history[::10]:
            self.assertEqual(agent.MinimaxAgent().search(state, 2),
                             agent.AlphaBeta().search(state, 2))

    def test_gui_helpers_pass_and_finish(self):
        for method in ("dumbMove", "slightlyLessDumbMove", "decentMove"):
            board = othello.Board()
            board.array = [["b"] * 8 for _ in range(8)]
            board.array[0][0], board.array[0][1] = None, "w"
            getattr(board, method)()
            self.assertEqual(board.player, 1)
            board.array[0][0] = "b"
            getattr(board, method)()
            self.assertTrue(board.won)

    def test_gui_evaluates_projected_phase(self):
        board = [["b"] * 8 for _ in range(8)]
        with patch.object(othello, "dumbScore", return_value=99):
            self.assertEqual(othello.finalHeuristic(board, 1), 99)

    def test_input_and_draw(self):
        with patch("builtins.input", side_effect=["oops", "-1", "4", "0"]), redirect_stdout(io.StringIO()):
            self.assertEqual(agent.HumanPlayer().choose_move(State()), (2, 4))
        self.assertEqual(State([["b", "w"] * 4 for _ in range(8)]).winner(), "Draw")

    def test_graphical_turn_with_mock_canvas(self):
        board = othello.Board()
        with patch.object(othello, "screen", Mock(), create=True), patch.object(othello, "depth", 1), patch.object(othello, "sleep"):
            board.boardMove(2, 4)
        self.assertEqual(board.player, 0)
        self.assertEqual(sum(col.count(None) for col in board.array), 58)


if __name__ == "__main__":
    unittest.main()
