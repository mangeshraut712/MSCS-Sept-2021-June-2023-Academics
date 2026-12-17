# DSCI 501 · Programming work and worked practice

[Original course folder](../../../archive/Winter%202022/DSCI%20501/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

These paired Python modules extract selected answer functions from four Winter 2022 notebook pairs. The [original excerpts](original/) preserve mistakes for comparison. The [corrected excerpts](corrected/) follow the later completed copies. Formatting was normalized, scalar and vector functions were given separate names, and small supporting functions were written for standalone use. Course prompts, supplied examples, notebook metadata, outputs and the message dataset are omitted.

## Run all nine checks

Use Python 3.10+ and NumPy. From this folder, in a virtual environment, run

```sh
python3 -m pip install numpy
python3 verify.py
python3 corrected/hw4.py
```

[verify.py](verify.py) loads modules relative to its own location. It supplies all inputs and checks expected failures in the historical code. No notebook server, downloads or external data are needed after setup.

| Work | Original | Corrected | What the tests demonstrate |
| --- | --- | --- | --- |
| 1 · Elimination | [Rows](original/hw1.py) | [Rows and RREF](corrected/hw1.py) | A nested helper never ran. The third row now loses its first two entries before scaling. The general reduction also handles skipped pivots using exact fractions of decimal strings. |
| 2 · Gram–Schmidt and PageRank | [Basis and ranks](original/hw2.py) | [Basis and ranks](corrected/hw2.py) | NumPy 2 removed the original float alias. The repaired basis preserves zero placeholders for dependent columns. The original rank loop can run forever on periodic graphs. Only the bounded version receives that test. |
| 3 · Neural gradients | [Chain rule](original/hw3.py) | [Stable derivatives](corrected/hw3.py) | The original weight derivative references an undefined bias term. Central differences check every parameter of a three-output layer. The repaired slope avoids overflow for saturated neurons. |
| 4 · Bernoulli Naive Bayes | [Likelihoods](original/hw4.py) | [Stable scoring and toy training](corrected/hw4.py) | A 2,000-word vocabulary makes both original likelihoods round to zero. Shifting the logs preserves the equal-probability result. |

HW4 uses equal prior probabilities. The original scoring signature retains unused class counts and smoothing arguments. The new fit helper smooths word frequencies during training. Its four invented messages illustrate scoring only. For example, the word “prize” alone gives odds of 25 to 1 because the word “team” is also absent.

## Written work and exams

[Worked practice](PRACTICE.md) includes three written sets, a midterm and a final, each with solutions. These are later study materials. The original written work and exam files were unavailable. [Numerical checks](check_practice.py) verify the calculations, including metrics from given aggregate counts. They do not reproduce the private dataset split.

## Run the four comparisons in Jupyter

[HW1 · Elimination](HW1.ipynb) · [HW2 · Rankings](HW2.ipynb) · [HW3 · Gradients](HW3.ipynb) · [HW4 · Classification](HW4.ipynb)

Each notebook is a public reconstruction from the earlier and corrected answer excerpts in this folder. It contains its own inputs and comparison cells. Open it with a Python 3 kernel and NumPy, then run all cells from the top. The original notebooks with instructor cells and saved outputs stay local.
