# CS 510 · Coursework

[Original course folder](../../../archive/Fall%202021/AI/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

[Course lab](../README.md) · [Midterm and final practice](practice.md) · [Project study](project.md)

From this directory, run `python3 -B verify.py` with Python 3.10 or newer. An absolute path to the verifier works from any directory. The 19 tests use the standard library, synthetic reviews and a console board.

| Local topic | Public material | What to check |
| --- | --- | --- |
| Assignment 1, section 1.A | [Watson and game AI](watson.md) | How would a question-answering system know when to abstain? |
| Pocket cube, part 1 | [State and moves](cube/Part%201/RubiksCube.py) | A turn followed by its inverse restores every sticker. |
| Pocket cube, part 2 | [Search algorithms](cube/Part%202/Solutions.py) and [replay tests](cube/test_cube.py) | Breadth-first search, iterative deepening and A* agree on solution length for six starts. |
| Othello | [Rules](othello/rules.py), [agents](othello/agent.py), [console](othello/main.py) and [tests](othello/test_othello.py) | Compare minimax and alpha-beta on the same boards. |
| Sentiment analysis | [Baseline](reviews/bayes_template.py), [variant](reviews/best_classifier.py), [overlap audit](reviews/check_holdout.py) and [tests](reviews/test_models.py) | Distinguish improvements in tokenization from repeated review content. |

## Try the programs

```sh
sh "cube/Part 1/run.sh" applyMovesStr "U U'"
sh "cube/Part 2/run.sh" bfs U
sh "cube/Part 2/run.sh" ids "R U"
sh "cube/Part 2/run.sh" astar "R U F"
sh othello/run.sh minimax alphabeta 2
python3 -B reviews/demo.py "WARM"
```

The cube uses four stickers per face in U, R, F, D, L, B order. The solved string is `WWWWRRRRGGGGYYYYOOOOBBBB`. Part 1 checks this exact orientation with `goal`. Searches normalize the reference corner first. Keep scrambles short because the frontier can grow quickly. For `R U`, iterative deepening generates 12 successors at the first limit and 62 at the second, so its total is 74.

White plays first in this Othello variant. Coordinates start at zero and list column before row. Use `human extra 2` to play against the corner-weighted agent. A forced pass changes the player while preserving both the board and the number of placements left in the search.

## Source boundaries

“Unchanged” here refers to the reviewed local files, which include later fixes and tests. Their original submission dates are unknown.

- Both cube parts, their launchers and the shared test suite are unchanged.
- The Othello rules, agents, command-line entry point and launcher are unchanged. A new game loop replaces the local framework. The tests retain the console cases. The graphical interface and Tk checks stay local because the interface’s redistribution rights are unclear.
- The review evaluator, launcher, metrics, corpus check, holdout audit and model tests are unchanged. New implementations replace the template-based classifiers under compatible module names. The original templates, model caches, review collections and editor files stay local.
- The written scan contains prompts and responses of uncertain authorship. Only independent notes appear here. The archive did not identify further sections of Assignment 1, an exam paper or a designated final project. The practice and project pages are study exercises.
