# Summer 2022 · DSCI 521 coursework review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

The archive groups work by assignment. No syllabus, week 0 exercise, week-by-week schedule, separate midterm or final exam was identified here. The [group project](DSCI_521_Group_Project/) has a separate [emotion analysis and reproduction guide](README.md#reproduce-the-emotion-analysis). The [DSCI 511 project](DSCI511%20-%20Term%20Project/README.txt) belongs to a different course.

See the [worked interpretations](Guides/ANSWERS.md) and [independent calculations](check_answers.py) for all four groups. The revised recipe modules now count each ingredient once per recipe and exclude self-loops from the undirected graph.

## Matplotlib figures

Open the [39-figure gallery](Matplotlib-figures/index.html) to review the plots from 2A, 2B, 2C, 3A, 4A and the emotion project. The gallery links to full-size images. The renderer clears saved outputs, runs each working notebook in a fresh kernel and collects its new PNG displays. From Academics, choose a new destination and run

```sh
~/.local/share/drexel-coursework/bin/python -B Tools/render_course_figures.py "Summer 2022/DSCI521/plots-replay"
```

The [renderer](../../Tools/render_course_figures.py) accepts repeated `--module` options, such as `--module 2A --module Emotion`. The local data cache is required for 4A.

## Assignment checks on 17 December 2026

Each link opens the version used for review. Original submissions and instructor keys remain separate. The reruns executed Python cells in order in fresh processes from the module folders, with inline plotting disabled. Plot appearance, notebook UI and grading were outside these checks.

| Module | Evidence |
| --- | --- |
| [1A](Assignment%201/module%20A/A1_module_A.ipynb) | By age, Maine and Utah were least similar and Nebraska and Oklahoma most similar. By race, West Virginia and Puerto Rico were least similar and Maine and Vermont most similar after replacing missing counts with zero. |
| [1B](Assignment%201/module%20B/A1_module_B.ipynb) | Ran book indexing and context lookup for book 84. The search reported 27 Frankenstein and 31 monster matches. |
| [1C](Assignment%201/module%20C/A1_module_C-completed.ipynb) | Fixed a row offset after excluding the query from cosine comparisons. Tested a last-row best match, a zero vector and two 25-result queries on book 84. Reused parsed sentences to avoid repeated processing. |
| [2A](Assignment%202/module-A/A2-module-A-completed.ipynb) | Ran the NYT daily word-count analysis using the [recovered data](README.md#assignment-2a-data-and-checks). Dates alone do not establish what caused an extreme change. |
| [2B](Assignment%202/module-B/A2-module-B-completed.ipynb) | Separated overtime filtering from salary comparisons and matched the worksheet’s recreation attendant means. |
| [2C](Assignment%202/module-C/A2-module-C-completed.ipynb) | Built the ingredient graph and ran adjacency queries and pairing rankings on train.json. |
| [2D](Assignment%202/module-D/A2-module-D-completed.ipynb) | Ran frequent-itemset counting through size four and the basket recommendation examples. Butter and flour ranked salt first with 306 occurrences. |
| [3A](Assignment%203/module%20A/A3_module_A-completed.ipynb) | Baseball separation reached 78.125%. |
| [3B](Assignment%203/module%20B/A3_module_B-completed.ipynb) | Checked mutual exclusivity within the 268 feta cheese recipes. Of these, 63 contained both olive oil and salt. |
| [4A](Assignment%204/module-A/module-A-completed.ipynb) | The full cached MNIST run gave 91.66% accuracy on 14,000 held-out digits after retaining 95% of the variance. All nine additional timing fits completed. |
| [4B](Assignment%204/module-B/module-B-completed.ipynb) | Source polarity accuracy was 95.50% and target accuracy was 86.07%. The source vocabulary used the full corpus before splitting. Target labels describe sentiment, not deception. |

For reproduction, follow the [environment instructions](README.md#working-copies-and-tests) and run each linked notebook from its own directory. The English spaCy model and MNIST cache are separate from the pinned Python packages.

## Projects

See the [emotion project checks](Guides/PROJECT-REVIEW.md) and the [independent audit of the separate reference project](Guides/REFERENCE.md).

[4B holdout comparison](Assignment%204/module-B/module-B-holdout.ipynb) fits the polarity vocabulary only on the training split. All cells ran on the same data. The 8,260-term model scored 96.00% on the source holdout and 86.00% on target excerpts. The full matrix is kept for the separate deception exercise.

[New practice midterm and final](Guides/ASSESSMENTS.md) use the same 39,774 recipes in modules 2C and 2D. [Executable solutions](practice_assessments.py) verify the overlap and keep duplicate ingredient sets together for evaluation.
