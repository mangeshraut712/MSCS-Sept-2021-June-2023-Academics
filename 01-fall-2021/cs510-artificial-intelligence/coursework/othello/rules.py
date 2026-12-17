"""Othello rules shared by the terminal and the original white-first GUI.

Coordinates are (column, row), zero based. A pass is represented by None.
"""

PLAYER_NAMES = ("White", "Black")
COLORS = ("w", "b")
DIRECTIONS = tuple((x, y) for x in (-1, 0, 1) for y in (-1, 0, 1) if x or y)


def captures(array, player, x, y):
    if not (0 <= x < 8 and 0 <= y < 8) or array[x][y] is not None:
        return []
    flips = []
    for dx, dy in DIRECTIONS:
        i, j = x + dx, y + dy
        line = []
        while 0 <= i < 8 and 0 <= j < 8 and array[i][j] == COLORS[1 - player]:
            line.append((i, j))
            i, j = i + dx, j + dy
        if line and 0 <= i < 8 and 0 <= j < 8 and array[i][j] == COLORS[player]:
            flips.extend(line)
    return flips


def valid(array, player, x, y):
    return bool(captures(array, player, x, y))


class State:
    def __init__(self, array=None, player=0):
        if array is None:
            array = [[None] * 8 for _ in range(8)]
            array[3][3] = array[4][4] = "w"
            array[3][4] = array[4][3] = "b"
        self.array = array
        self.nextPlayerToMove = player

    def clone(self):
        return State([column[:] for column in self.array], self.nextPlayerToMove)

    def __str__(self):
        return "  0 1 2 3 4 5 6 7\n" + "\n".join(
            f"{y} " + " ".join(col[y] or "." for col in self.array) for y in range(8)
        )

    def moves(self, player):
        for x, column in enumerate(self.array):
            for y, cell in enumerate(column):
                if cell is None and valid(self.array, player, x, y):
                    yield x, y

    def generateMoves(self):
        return list(self.moves(self.nextPlayerToMove))

    def game_over(self):
        return not any(self.moves(0)) and not any(self.moves(1))

    def applyMoveCloning(self, move):
        player = self.nextPlayerToMove
        child = self.clone()
        child.nextPlayerToMove = 1 - player
        if move is None:
            if any(self.moves(player)) or not any(self.moves(1 - player)):
                raise ValueError("Pass only when the opponent alone has a move")
            return child
        flips = captures(self.array, player, *move)
        if not flips:
            raise ValueError(f"Illegal move {move}")
        for x, y in flips + [move]:
            child.array[x][y] = COLORS[player]
        return child

    def margin(self, player):
        return sum(col.count(COLORS[player]) - col.count(COLORS[1 - player])
                   for col in self.array)

    def winner(self):
        score = self.margin(0)
        return "Draw" if score == 0 else PLAYER_NAMES[0 if score > 0 else 1]
