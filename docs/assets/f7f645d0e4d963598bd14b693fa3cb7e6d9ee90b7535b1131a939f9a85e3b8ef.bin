# Fall 2021 · Artificial intelligence

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Assignment 1](Assignment%201/)

From Academics, run `./run-coursework --course "AI"`.

See the [coursework inventory and test results](COURSEWORK.md) for coverage and missing materials.

Run the examples with Python 3 from this folder. Each exercise resolves imports and data relative to its own directory.

## Pocket cube

- [Part 1](AI%20Rubix%20Cube/Part%201/) models a 2×2×2 cube. The first command below checks a solved state. The second applies a move and its inverse.
- [Part 2](AI%20Rubix%20Cube/Part%202/) adds breadth-first search, iterative deepening and A*. Start with one turn. Search time and memory grow with the scramble.

```sh
(
  cd "AI Rubix Cube/Part 1" || exit 1
  python3 RubiksCube.py goal "WWWW RRRR GGGG YYYY OOOO BBBB"
  python3 RubiksCube.py applyMovesStr "U U'"
)
(
  cd "AI Rubix Cube/Part 2" || exit 1
  python3 RubiksCube.py bfs U
)
```

Expect `True`, a solved cube and then a solution beginning with `U'`. In Part 2, replace `bfs U` with `ids "R U"` or `astar "R U F"`. All three searches accept a solved cube in any orientation. The A* heuristic counts minority stickers on each face and divides the total by eight, rounded up. One turn can remove at most eight such stickers.

Both parts also accept `random U 3`. A walk stops when solved, with at most three moves per attempt in this example. After 10,000 unsuccessful attempts the command exits with an error. This limit keeps impossible walks from hanging indefinitely.

## Sentiment analysis

[SentimentAnalysis](SentimentAnalysis/) includes two tokenizers and Naive Bayes models. Choose `bayes` or `best` to train or load one model. A missing cache file triggers training and writes a pair of pickle files. Use only trusted pickles. To train from source while preserving the archive, copy the Python scripts and training reviews to a temporary directory.

```sh
work=$(mktemp -d) || exit 1
cp SentimentAnalysis/*.py "$work/"
cp -R SentimentAnalysis/train "$work/"
(cd "$work" && python3 evaluate.py bayes "I loved this movie")
```

To evaluate whole datasets, also copy `validate`, `test` and `movies_reviews` into the working directory and omit the sentence. The evaluator reports accuracy and positive-class F1. With fresh training, the test split gave 83.11% accuracy for `bayes` and 82.65% for `best`. Run [the corpus check](SentimentAnalysis/check_corpus.py) with `python3 -B SentimentAnalysis/check_corpus.py` to train both models and score all splits without touching the archived caches. Run `python3 -B SentimentAnalysis/test_models.py` for a small synthetic regression check.

## Othello

The [console game](Othello/Othello_Code/main.py) and [Tkinter game](Othello/Othello_Code/othello.py) share the same rules. White moves first to match the course GUI. A forced pass leaves the board unchanged. The game ends when neither player has a move.

```sh
sh Othello/Othello_Code/run.sh minimax alphabeta 2
sh Othello/Othello_Code/run.sh human extra 3
```

Arguments select White, Black and the search depth in moves. The defaults are `random random 3`. The `extra` agent uses alpha-beta pruning with a bonus for occupied corners. For `human`, enter the number next to a legal move. Coordinates are zero-based (column, row).

For the GUI, use a Python build with Tk and a graphical session. On the machine used for verification, `python3.14 -B Othello/Othello_Code/othello.py` has Tk support. Choose a star rating, then click a highlighted square. Press R to restart or Q to quit. The three-star search can take longer between turns.
