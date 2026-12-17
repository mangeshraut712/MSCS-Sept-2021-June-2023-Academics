# DSCI 501 · Winter 2022

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Homework 1](Homework%201/) · [Homework 2](Homework%202/) · [Homework 3](Homework%203/) · [Homework 4](Homework%204/)

From Academics, run `./run-coursework --course "DSCI 501"`.

Use the [week-by-week review and corrected notebooks](COURSEWORK.md) for reruns. The table below links to the archived versions. Run `python3 check_hw1_3.py` to verify the first three corrected notebooks.

Open these notebooks in Jupyter with a Python 3 kernel. Work on copies to preserve the archived outputs. Restart the kernel between assignments and run cells in order, especially in HW3, which redefines functions as the exercise progresses.

| Notebook | Topic | Check |
| --- | --- | --- |
| [HW1](Homework%201/Prog%20HW1.ipynb) | Singularity and row operations | Compare the identity matrix with a matrix containing duplicate rows. |
| [HW2](Homework%202/Prog%20HW2.ipynb) | Orthogonal bases and PageRank | Check dot products between distinct basis vectors against zero within floating-point tolerance. |
| [HW3](Homework%203/Prog%20HW3.ipynb) | Activation functions, cost and derivatives | Compare a derivative with the change in cost from a small weight perturbation. |
| [HW4](Homework%204/Prog%20HW4.ipynb) | Naive Bayes text classification | Compare spam precision and recall with overall accuracy. |

All four use NumPy. The archived HW2 basis functions use `np.float_`, which is unavailable in NumPy 2. The corrected copy uses `np.float64`. HW4 also uses pandas and scikit-learn.

## HW4 data provenance

Run `python3 check_hw4.py` with assertions enabled. It reads all four saved scores whether Jupyter stores the output as a single string or a list of text fragments.

[spam.csv](Homework%204/spam.csv) reconstructs the two-column input from the [Kaggle SMS Spam Collection](https://www.kaggle.com/datasets/uciml/sms-spam-collection-dataset). The original course CSV and its checksum were unavailable. Matching the archived results establishes reproducibility but cannot prove that the reconstructed file is byte-identical.

The underlying collection is Almeida, T. and Hidalgo, J. (2011), [SMS Spam Collection](https://doi.org/10.24432/C5CC84), UCI Machine Learning Repository, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). A comparison using the [direct UCI download](https://archive.ics.uci.edu/dataset/228/sms%2Bspam%2Bcollection) parsed as a tab-separated file produced 587 training spam messages and disagreed on 728 of the 1,000 archived token counts. The Kaggle variant matched all 1,000.

To reconstruct the input, download the Kaggle ZIP into a separate temporary directory as `kaggle.zip`. Run this Python snippet there and copy the resulting CSV into [Homework 4](Homework%204/) only if the file is missing. It retains row order and duplicates. It drops the three unnamed columns, which contain 50, 12 and 6 populated cells respectively.

```python
from hashlib import sha256
from io import BytesIO
from zipfile import ZipFile
import pandas as pd

with ZipFile("kaggle.zip") as archive:
    raw = archive.read("spam.csv")
assert sha256(raw).hexdigest() == "440e6ea9fa825578abfdd7b7932ef8393d72ef86c0c33f64676705ce40b1dfc2"
messages = pd.read_csv(BytesIO(raw), encoding="ISO-8859-1", usecols=["v1", "v2"])
messages.columns = ["label", "text"]
messages.to_csv("spam.csv", encoding="ISO-8859-1", index=False, lineterminator="\n", mode="x")
```

## Reproduce the checks

Run `python3 check_hw4.py` here with NumPy, pandas and scikit-learn installed. The [check](check_hw4.py) runs the archived and [completed notebooks](Homework%204/Prog%20HW4-completed.ipynb) as Python code in temporary storage. It checks the CSV hash, dimensions, saved training and test examples, class counts, 1,000 token count pairs and four saved scores. The completed version also tests numerical stability with 3,000 equal-evidence terms and raises an error if the CSV is missing.

Both runs produced identical predictions using Python 3.12.16, NumPy 2.5.5, pandas 3.1.2 and scikit-learn 1.10.0. The 5,572 messages split into 4,457 training examples (581 spam, 3,876 ham) and 1,115 test examples. Of these, 1,091 were classified correctly (97.85% accuracy). The classifier missed 22 spam messages and marked two legitimate messages as spam. Weighted F1 was 0.977898. These results describe this particular split, including any repeated messages.
