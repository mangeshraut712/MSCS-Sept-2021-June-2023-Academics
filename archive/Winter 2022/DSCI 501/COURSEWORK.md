# DSCI 501 · Winter 2022 review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

The [syllabus](DSCI501-900_Shetty.docx) is labeled Winter 2021 inside the Winter 2022 folder. Its tentative schedule is a reference only. Written homework and programming homework are separate. No standalone project appears on this schedule or in the folder. Missing files leave the corresponding work unverified.

| Week | Scheduled work | Evidence from 17 December 2026 |
| --- | --- | --- |
| 0 | Python and Jupyter setup | No deliverable listed. All four completed notebooks ran in fresh Jupyter kernels using nbclient. Jupyter UI was not exercised. |
| 1 | Written HW1, vectors and bases | No written assignment file found. [New worked practice](PRACTICE.md#written-hw1-practice) passed numerical checks. |
| 2 | [Programming HW1](Homework%201/Prog%20HW1-completed.ipynb) | Restored the third row elimination that an unused nested function had skipped. The completed 4×4 routine uses exact fractions during elimination and rounds only for display. Tests include a dependent row that previously left a false nonzero pivot and a one-entry change restoring full rank. The bonus now computes singularity and reduced row echelon form for square matrices using exact fractions of the supplied decimal values. Tests cover sizes 1, 2, 3, 4 and 7, skipped pivot columns and rejection of rectangular inputs. |
| 3 | [Programming HW2](Homework%202/Prog%20HW2-completed.ipynb) | Replaced the obsolete NumPy type, handled a zero first column, bounded PageRank iteration and seeded the comparison graph. The two missing diagrams are described using the archived transition matrices. Both supplied basis examples now run as assertions. Both basis routines passed projection and orthogonality checks on three matrices. The completed copy explains the six-page ranking and compares damped PageRank with the stationary eigenvector on 3-, 8- and 20-page graphs. PageRank rejects invalid damping and matrices with negative or unnormalized columns. Damped ranks summed to 100 with residual below 0.01. |
| 4 | Written HW2, calculus | No written assignment file found. [New worked practice](PRACTICE.md#written-hw2-practice) passed numerical checks. |
| 5 | [Programming HW3](Homework%203/Prog%20HW3-completed.ipynb) | Corrected the scalar weight derivative and generalized the output dimension. The bias gradient displays as a column to match the example and retains the shape of the bias vector in calculations. Central differences verified both scalar derivatives and all six weights and two biases of the example network. A three-output test also passed with biases of ±1000 using a derivative formula that avoids hyperbolic cosine overflow. |
| 6 | Exam 1 | No exam file found. [New worked practice](PRACTICE.md#exam-1-practice) passed numerical checks. |
| 7 | Written HW3, probability | No written assignment file found. [New worked practice](PRACTICE.md#written-hw3-practice) passed numerical checks. |
| 8 | [Programming HW4](Homework%204/Prog%20HW4-completed.ipynb) | Both notebooks classified 1,091 of 1,115 test messages correctly using the [reconstructed CSV](Homework%204/spam.csv). They missed 22 spam messages and flagged two legitimate messages. See [data provenance](README.md#hw4-data-provenance). |
| 9 | Random variables and inference | No task listed. |
| 10 | Final exam | No exam file found. [New worked practice](PRACTICE.md#final-exam-practice) passed numerical checks. |

The [five practice sets](PRACTICE.md) are new exercises based on the syllabus. The original written homework and exams remain missing. The [practice checker](check_practice.py) verifies the numerical solutions, including exhaustive sampling and finite differences.

Run the checks from this directory with NumPy, pandas and scikit-learn installed. The homework checks execute the code cells in order as Python without saving any outputs. They do not require Jupyter. For interactive runs, install Jupyter and ipykernel separately and open each completed copy inside its numbered Homework folder so HW4 can find `spam.csv`.

```sh
python3 check_hw1_3.py
python3 check_hw4.py
python3 check_practice.py
```

[HW1–3 tests](check_hw1_3.py) use the completed copies. [HW4 tests](check_hw4.py) compare both versions. The [original notebooks](README.md) remain available for comparison.

The optional [kernel check](../../Tools/check_notebooks.py) uses nbformat, nbclient and a Python 3 Jupyter kernel. From Academics, run `./run-coursework --extended --course "DSCI 501"` to execute the four working notebooks in separate temporary folders. The run executed 59 nonempty code cells (5, 21, 8 and 25) without saving notebook changes.
