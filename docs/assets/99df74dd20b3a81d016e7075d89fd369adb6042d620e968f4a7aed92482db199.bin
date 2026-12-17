# CS 510 · New practice assessments

No exam paper is available. These exercises draw on the [tested programs](COURSEWORK.md). They are independent study examples.

## Midterm · Search and decisions

**1. The cube starts one clockwise U turn from solved. What does a shortest solution cost?** With inverse turns allowed and every turn costing one, U′ restores the start in one move. The initial state differs from the goal, so zero cannot suffice. A breadth-first search with a visited set reaches a minimum-depth solution. Iterative deepening reaches it as soon as the bound is one. A* with zero heuristic also finds it under positive unit costs.

**2. Can the number of misplaced stickers serve directly as an admissible heuristic?** One face turn can displace several stickers, so the count can exceed the true cost of one. If a move can correct at most m stickers, a lower bound is the misplaced count divided by m, rounded up. This requires comparison against the same goal convention used by the solver.

**3. A maximizing root has two minimizing children with leaves (4, 7) and (3, 9), visited left to right. Which evaluations are needed?** The left child returns 4. The right starts with 3, so its minimum cannot improve the root's best score of 4. Alpha-beta can skip 9. Minimax evaluates all four leaves and selects the same child.

**4. What if an Othello player has no moves?** Pass to the opponent if they can move. Stop when neither player can move. A search that treats every pass as terminal can evaluate an unfinished game. The [game tests](Othello/Othello_Code/test_othello.py) exercise this distinction.

## Final · Classifier evaluation

**1. Estimate a token probability.** In a class with six tokens and four vocabulary entries, a word seen twice has add-one probability (2+1)/(6+4) = 0.3. A known vocabulary word unseen in that class gets 0.1. If a token is outside the model vocabulary, either ignore it consistently or reserve a separate unknown bucket during training. Assigning probability 0.1 independently to arbitrarily many new words violates normalization.

**2. Evaluate a small confusion matrix.** With 8 true positives, 2 false positives, 5 true negatives and 1 false negative, accuracy is 13/16, precision 8/10, recall 8/9 and positive F1 16/19. Excluding neutral three-star reviews changes the population being evaluated. Apply the same labeling rule before fitting and scoring.

**3. How should a model be selected?** Compare candidates on the validation set using a metric chosen before looking at test results. Freeze preprocessing, labels and vocabulary before the held-out evaluation. Report the movie subset separately. All 13,864 reviews match content in the training, validation or test splits, so this subset provides no independent replication. In the course rerun the in-domain test and the movie corpus moved in different directions, so neither alone establishes general improvement.

## Reproduce selected answers

From this course directory, run the following checks for midterm question 1 and final question 2. The first replays the search paths. The second builds the 16 examples above and checks accuracy and F1 for both classifiers.

```sh
python3 -B "AI Rubix Cube/test_cube.py" CubeTests.test_search
python3 -B SentimentAnalysis/test_models.py ModelTests.test_practice_final_confusion_matrix
```
