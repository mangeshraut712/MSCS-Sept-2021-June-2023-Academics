"""Play white-first Othello in the terminal."""

import argparse

import agent
from game import Game
from rules import State

PLAYERS = {"human": agent.HumanPlayer, "random": agent.RandomAgent,
           "minimax": agent.MinimaxAgent, "alphabeta": agent.AlphaBeta,
           "extra": agent.ExtraAgent}


def create_player(name, depth):
    cls = PLAYERS[name]
    return cls(depth) if issubclass(cls, agent.MinimaxAgent) else cls()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for color in ("white", "black"):
        parser.add_argument(color, choices=PLAYERS, nargs="?", default="random")
    parser.add_argument("depth", type=int, nargs="?", default=3)
    args = parser.parse_args()
    if args.depth < 1:
        parser.error("depth must be positive")
    Game(State(), create_player(args.white, args.depth),
         create_player(args.black, args.depth)).play()


if __name__ == "__main__":
    main()
