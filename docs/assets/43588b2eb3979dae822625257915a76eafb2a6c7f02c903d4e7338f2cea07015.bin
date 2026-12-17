"""Keep a replayable history, including forced passes."""

from abc import ABC, abstractmethod
from rules import PLAYER_NAMES


class Player(ABC):
    @abstractmethod
    def choose_move(self, state):
        """Return a legal move, or None for a forced pass."""


class Game:
    def __init__(self, initial_state, white, black):
        self.start = initial_state
        self.players = (white, black)

    def play(self):
        history = [self.start.clone()]
        while not history[-1].game_over():
            position = history[-1]
            turn = position.nextPlayerToMove
            print(position)
            move = self.players[turn].choose_move(position)
            print(PLAYER_NAMES[turn], move if move is not None else "passes")
            history.append(position.applyMoveCloning(move))
        print(history[-1])
        print("Result:", history[-1].winner())
        return history
