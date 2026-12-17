# Fall 2021

[All quarters](../README.md)

From Academics, run `./run-coursework --quarter "Fall 2021"` to check this quarter.

[Original materials, verified sections and missing records](ORIGINALS.md)

## Assignment reviews

[AI](AI/COURSEWORK.md) · [CO-OP](CO-OP/COURSEWORK.md) · [DS](DS/COURSEWORK.md) · [SD](SD/COURSEWORK.md)

## Course guides

| Course | Where to start |
| --- | --- |
| [AI](AI/README.md) | Solve a pocket cube, evaluate movie reviews or launch Othello. |
| [CO-OP](CO-OP/README.md) | Find the COOP 500 syllabus and deadlines. |
| [DS](DS/README.md) | Study induction and recurrence equations in the recitation slides. |
| [SD](SD/README.md) | Compare six Java indexers and two expression tree designs. |

## Reproduce the checks

Run from this directory with Python 3 and a JDK 11 or later. The [test runner](verify.py) builds Java in temporary directories. The optional second command uses an actual Tk canvas in a graphical session, with the window hidden and animation delays disabled.

```sh
python3 -B verify.py
python3.14 -B AI/Othello/Othello_Code/check_tk.py
```

| Material | Coverage |
| --- | --- |
| [Cube](AI/AI%20Rubix%20Cube/test_cube.py) | Both parts, inverse turns, bounded random walks, three-column output, command-line examples, solution replay and path-length comparisons on six short scrambles. |
| [Othello](AI/Othello/Othello_Code/test_othello.py) | Opening, eight directions, illegal moves, forced pass, draw, human input, minimax and alpha-beta agreement, and complete console games. The [Tk check](AI/Othello/Othello_Code/check_tk.py) plays through the easiest difficulty and restarts the game. |
| [Sentiment](AI/SentimentAnalysis/test_models.py) | Synthetic training and reload, incomplete cache recovery, long reviews, binary round trip, accuracy and positive F1. The quick checks skip full-corpus training. |
| Software design | Recompile all 63 Java sources in A1–A8 and the final assignment. Compare index results for repeated, empty and missing inputs. Check tree structure and calculator evaluation. Exchange several requests across two real client sessions on a temporary loopback port. |
| Course documents and data | Separate archive checks covered both Office packages, image dimensions, class file headers, pickle structure, shell syntax, local links and UTF-8 text and filename ratings for 141,064 reviews. These checks establish readability and format only. |

The nested Crime Investigation System repositories, historical binaries, model caches and IDE settings remain separate from the source builds. The tests do not exhaust every cube position, search depth or desktop configuration.

Both copies of the Crime Investigation System Swing sources compiled separately in temporary directories. The newer copy also passed its network pipeline self-test and a local client/server exchange. Neither checkout was edited. A separate temporary MySQL instance with networking disabled imported the included SQL dump. All five tables passed CHECK TABLE. Only the officer and station tables had seed rows, one each. The [database-backed Swing check](SD/swing-check/README.md) passed on the newer UI and on a temporary copy of the older UI patched for ACT search and officer profiles. Both used the two seed rows and fictional test records. The temporary photo fix passed row and JPEG deletion tests on both versions.
