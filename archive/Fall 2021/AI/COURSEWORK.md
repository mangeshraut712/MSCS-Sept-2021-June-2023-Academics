# CS 510 · Fall 2021 coursework review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

The [run guide](README.md) covers the available projects. No syllabus, week 0 materials, weekly schedule, midterm, final exam or separately identified final project was found in this folder. Only the written page identifies an assignment number. The project order below does not establish a submission timeline.

| Material | Local verification on 17 December 2026 |
| --- | --- |
| [Assignment 1, section 1.A](Assignment%201/A1%20jerin.jpg) | Read the single image and added [separate study notes](Assignment%201/A1-review.md) for the three visible prompts. It includes responses about Watson applications, Jeopardy versus chess, and the XKCD games chart. The rest of Assignment 1, authorship and grading cannot be established from this page. |
| [Pocket cube, part 1](AI%20Rubix%20Cube/Part%201/RubiksCube.py) | All six turns cancel their inverses and return to the start after four repetitions. The shell launcher returned True for a solved cube. |
| [Pocket cube, part 2](AI%20Rubix%20Cube/Part%202/Solutions.py) | Replayed BFS, IDS and A* paths for six starts through three turns. All solved the cube with matching lengths. The [cube suite](AI%20Rubix%20Cube/test_cube.py) passed all seven tests across both parts. BFS now records each state on discovery. For `R U F R`, it generated 5,440 successors instead of 46,655 and returned the same four-turn solution. The regression check also verifies that each state reaches the goal test at most once. IDS now reports the total number of successors generated across all depth limits (12 + 62 = 74 for `R U`). The suite also checks rejection of duplicate or opposite colors on the reference corner. Both launchers reject missing arguments, unrecognized moves, bad color counts and negative shuffle lengths. |
| [Othello](Othello/Othello_Code/) | Eight tests passed, including forced passes and illegal moves. Black won the depth-two console match. A withdrawn Tk canvas completed a game and restarted with four opening moves. Clicks were simulated. The GUI now evaluates the phase of each projected board. Its three alternative move helpers handle passes and terminal boards. |
| [Sentiment analysis](SentimentAnalysis/) | Seven tests passed, including the practice final confusion matrix, neutral ratings and exact matches across differently named files. Both classifiers now skip three-star reviews in training as in evaluation. The cube and sentiment launchers now resolve their scripts from their own directories. |

## Review scores

Both models trained directly from 89,040 training files without the archived caches. The rerun includes the neutral-review fix and uses one shared vocabulary plus an unknown-token bucket for add-one smoothing. Explicit custom training directories bypass default caches. No split contained three-star files. One zero-rated file each in train and test counted as negative under the existing rule.

| Split | Reviews | Bayes accuracy | Bayes positive F1 | Best accuracy | Best positive F1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| validate | 25,440 | 82.52% | 0.8816 | 82.39% | 0.8816 |
| test | 12,720 | 83.11% | 0.8851 | 82.65% | 0.8828 |
| movies_reviews | 13,864 | 90.57% | 0.9434 | 90.57% | 0.9437 |
| test excluding matches in train or validate | 12,551 | 83.06% | 0.8853 | 82.66% | 0.8833 |

The [holdout check](SentimentAnalysis/check_holdout.py) compares SHA-256 hashes of the original review bytes. Of 12,720 test files, 142 match training and 79 match validation. The 52 matching both count once, so 169 are excluded. This preserves repeated files within the test set and cannot detect rewritten reviews. The full test scores change by less than 0.06 percentage points for either classifier. In contrast, 9,720 of 13,864 files in movies_reviews match training data, and all 13,864 match at least one file in train, validate or test by content. No unseen movie reviews remain after excluding these three splits. Treat the movie score as a descriptive result only.

Before the smoothing correction, test accuracy was 82.78% and 82.36%, respectively. Movie-review accuracy was higher under the previous scoring rule at 91.63% and 91.83%.

Run `python3 -B SentimentAnalysis/check_holdout.py` from the AI folder for the filtered scores. No files are moved or modified.

## Repeat the checks from this folder

```sh
python3 -B "AI Rubix Cube/test_cube.py"
sh "AI Rubix Cube/Part 1/run.sh" goal WWWWRRRRGGGGYYYYOOOOBBBB
sh "AI Rubix Cube/Part 2/run.sh" astar "R U F"
python3 -B SentimentAnalysis/test_models.py
python3 -B SentimentAnalysis/check_corpus.py
python3 -B Othello/Othello_Code/test_othello.py
sh Othello/Othello_Code/run.sh minimax alphabeta 2
python3.14 -B Othello/Othello_Code/check_tk.py
```

The last check needs Tk and a graphical session. For full scoring, follow the [fresh training instructions](README.md#sentiment-analysis) with all four data directories and run both models without a sentence.

[Worked midterm and final practice](ASSESSMENTS.md) covers search, game decisions and classifier evaluation.
