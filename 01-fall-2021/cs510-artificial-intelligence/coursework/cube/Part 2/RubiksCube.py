#!/usr/bin/env python
import random
import sys
import time

# different moves
# https://ruwix.com/online-puzzle-simulators/2x2x2-pocket-cube-simulator.php
from Cube import Cube
from Solutions import Solutions

c = Cube()
sol = Solutions()
if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("Usage: python3 RubiksCube.py COMMAND [arguments]")
    arity = {"print": (0, 1), "goal": (1,), "applyMovesStr": (1, 2),
             "norm": (1,), "shuffle": (1,), "random": (2,)}
    arity.update({"bfs": (1,), "ids": (1,), "astar": (1,)})
    command, *args = sys.argv[1:]
    if len(args) not in arity.get(command, ()):
        sys.exit("Invalid command or number of arguments")
    if command in {"applyMovesStr", "random", "bfs", "ids", "astar"}:
        if any(move not in c.moves for move in args[0].split()):
            sys.exit("Invalid move. Use U, R, F, D, L, B or their inverses.")
    if command in {"shuffle", "random"} and not args[-1].isdecimal():
        sys.exit("Move count must be a nonnegative integer")
    if command in {"print", "norm", "goal"} or command == "applyMovesStr" and len(args) == 2:
        if args and sorted(args[-1].replace(" ", "")) != sorted("WRGYOB" * 4):
            sys.exit("Expected four stickers of each color W R G Y O B")
    if sys.argv[1] == 'print':
        if len(sys.argv) <= 2:
            print()
            print(c.print())
        else:
            print()
            print(c.print(sys.argv[2]))

    elif sys.argv[1] == 'goal':
        print(c.isSolved(sys.argv[2]))

    elif sys.argv[1] == 'applyMovesStr':
        if len(sys.argv) <= 3:
            string = c.applyMovesStr(sys.argv[2])
        else:
            string = c.applyMovesStr(sys.argv[2], sys.argv[3])
        print()
        print(c.print(string))
    elif sys.argv[1] == 'norm':
        print()
        try:
            string = c.norm(sys.argv[2])
        except ValueError as error:
            sys.exit(str(error))
        print(c.print(string))
    elif sys.argv[1] == 'shuffle':
        string = c.shuffle(int(sys.argv[2]))
        print(string[0])
        print()
        print(c.print(string[1]))
    elif sys.argv[1] == 'random':
        startTime = time.time()
        try:
            result = c.random_walk(sys.argv[2], int(sys.argv[3]))
        except (RuntimeError, ValueError) as error:
            sys.exit(str(error))
        print(" ".join(result[1]))
        divided_array = c.divide_in_three(result[0])
        for i in range(0, len(divided_array)):
            print(c.print_multiple_strings(divided_array[i]))
        executionTime = (time.time() - startTime)
        print(result[2])
        print(round(executionTime, 3))
    elif sys.argv[1] == 'bfs':
        startTime = time.time()
        string = c.applyMovesStr(sys.argv[2])
        r = sol.bfs(string)
        print(" ".join(r[1]))
        divided_array = c.divide_in_three(r[0])
        for i in range(0, len(divided_array)):
            print(c.print_multiple_strings(divided_array[i]))
        executionTime = (time.time() - startTime)
        print(r[2])
        print(round(executionTime, 3))
    elif sys.argv[1] == 'ids':
        startTime = time.time()
        string = c.applyMovesStr(sys.argv[2])
        r = sol.ids(string)
        print(" ".join(r[1]))
        divided_array = c.divide_in_three(r[0])
        for i in range(0, len(divided_array)):
            print(c.print_multiple_strings(divided_array[i]))
        executionTime = (time.time() - startTime)
        print(r[2])
        print(round(executionTime, 3))
    elif sys.argv[1] == 'astar':
        start = time.time()
        string = c.applyMovesStr(sys.argv[2])
        r = sol.astar(string)
        print(" ".join(r[1]))
        divided_array = c.divide_in_three(r[0])
        for i in range(0, len(divided_array)):
            print(c.print_multiple_strings(divided_array[i]))
        executionTime = (time.time() - start)
        print(r[2])
        print(round(executionTime, 3))
    else:
        print("Invalid command! Try again.")
