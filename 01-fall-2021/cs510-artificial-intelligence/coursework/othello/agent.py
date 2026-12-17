"""Console players and depth-limited game tree search."""

import math
import random

import game
from rules import COLORS


class HumanPlayer(game.Player):
    def choose_move(self, state):
        moves = state.generateMoves()
        if not moves:
            return None
        for i, action in enumerate(moves):
            print(f"{i}: {action}")
        while True:
            try:
                index = int(input("Choose a move number: "))
                if 0 <= index < len(moves):
                    return moves[index]
            except ValueError:
                pass
            print(f"Enter a number from 0 to {len(moves) - 1}.")


class RandomAgent(game.Player):
    def choose_move(self, state):
        moves = state.generateMoves()
        return random.choice(moves) if moves else None


class MinimaxAgent(game.Player):
    prune = False

    def __init__(self, depth=3):
        if depth < 1:
            raise ValueError("Depth must be positive")
        self.depth = depth

    def evaluate(self, state):
        return state.margin(state.nextPlayerToMove)

    def search(self, state, depth, alpha=-math.inf, beta=math.inf):
        """Negamax expresses each score from the player to move's perspective."""
        moves = state.generateMoves()
        if not moves:
            if state.game_over():
                return 1000 * state.margin(state.nextPlayerToMove), None
            score, _ = self.search(state.applyMoveCloning(None), depth, -beta, -alpha)
            return -score, None
        if depth == 0:
            return self.evaluate(state), None
        best, choice = -math.inf, None
        for move in moves:
            score, _ = self.search(state.applyMoveCloning(move), depth - 1, -beta, -alpha)
            if -score > best:
                best, choice = -score, move
            if self.prune:
                alpha = max(alpha, best)
                if alpha >= beta:
                    break
        return best, choice

    def choose_move(self, state):
        return self.search(state, self.depth)[1]


class AlphaBeta(MinimaxAgent):
    prune = True


class ExtraAgent(AlphaBeta):
    """Favor corners, which cannot subsequently be flipped."""

    def evaluate(self, state):
        own = COLORS[state.nextPlayerToMove]
        corners = [state.array[x][y] for x in (0, 7) for y in (0, 7)]
        return super().evaluate(state) + 12 * sum(
            1 if tile == own else -1 for tile in corners if tile is not None
        )
