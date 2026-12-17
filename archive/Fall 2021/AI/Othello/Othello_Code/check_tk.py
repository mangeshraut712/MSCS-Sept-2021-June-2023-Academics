"""Exercise the actual Tk canvas without showing a window or waiting for animations."""

from types import SimpleNamespace
import tkinter as tk

import othello
from rules import State


def check():
    root = tk.Tk()
    root.withdraw()
    try:
        othello.root = root
        othello.ALL = tk.ALL
        othello.screen = tk.Canvas(root, width=500, height=600)
        othello.screen.pack()
        othello.sleep = lambda seconds: None
        othello.runGame()
        othello.clickHandle(SimpleNamespace(x=75, y=315))
        board = othello.board
        assert othello.depth == 1
        assert len(othello.screen.find_withtag("highlight")) == 4
        for _ in range(60):
            if board.won:
                break
            x, y = State(board.array, board.player).generateMoves()[0]
            othello.clickHandle(SimpleNamespace(x=75 + x * 50, y=75 + y * 50))
        assert board.won and State(board.array).game_over()
        assert len(othello.screen.find_withtag("score")) == 4
        print("Completed Tk game:", State(board.array).winner())
        othello.keyHandle(SimpleNamespace(keysym="r"))
        assert len(othello.screen.find_withtag("highlight")) == 4
    finally:
        root.destroy()


if __name__ == "__main__":
    check()
