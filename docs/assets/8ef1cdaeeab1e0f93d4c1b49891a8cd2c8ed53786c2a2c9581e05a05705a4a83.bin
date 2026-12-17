# DSCI 521 · Summer 2022

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Guides](Guides/)

From Academics, run `./run-coursework --course "DSCI521"`.

## Reproduce the emotion analysis

Open [the revised notebook](DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/emotion_review.ipynb) beside [the original submission](DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/DSCI_521_Group_Project_2022.ipynb). The original retains its historical outputs. See the [project review](Guides/PROJECT-REVIEW.md) for all 13 labels and the check for identical model inputs.

From this course directory, use Python 3.12 and a fresh environment.

```sh
work=$(mktemp -d)
python3.12 -m venv "$work/env"
"$work/env/bin/python" -m pip install jupyterlab -r emotion-requirements.txt
cd "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521"
"$work/env/bin/jupyter" lab emotion_review.ipynb
```

Run in order with the kernel working directory beside `tweet_emotions.csv`. The revised analysis scores tweet content with TextBlob, aligns chart labels with counts and keeps vocabulary from every emotion in the exploratory tables. For prediction it learns the vocabulary only from training rows. Logistic regression now reports predictions against the matching test labels.

After merging labels, dropping four classes and capping each remaining class at 3,000, the seeded split used 9,310 training and 9,310 test rows. A local run gave **32.02%** accuracy for multinomial Naive Bayes and **33.83%** for logistic regression. These results apply to this sampled split. They do not measure performance on the original class distribution.

## Assignment map

| Folder | Modules | Focus |
| --- | --- | --- |
| [Assignment 1](Assignment%201/) | A–C | Text features and numerical comparisons |
| [Assignment 2](Assignment%202/) | A–D | Network analysis and exploration. Use the module-A copy beside its data and images. |
| [Assignment 3](Assignment%203/) | A–B | Probability models and prediction |
| [Assignment 4](Assignment%204/) | A–B | Machine learning and regression. The top-level notebooks are answer keys. |

The [DSCI 511 Nintendo Switch study](DSCI511%20-%20Term%20Project/README.txt) credits a separate team. The proposal directory under DSCI_521_Group_Project also contains earlier material. Keep those sources separate from the Summer 2022 results.

## Working copies and tests

Run each notebook from its own module directory in a fresh Python 3.12 kernel. The [assignment dependencies](assignment-requirements.txt) cover the four assignment groups. Install them with `python -m pip install -r assignment-requirements.txt` and then install the English model with `python -m spacy download en_core_web_sm`. The test used model 3.8.0. OpenML access is needed for the first full MNIST run.

| Exercise | What ran |
| --- | --- |
| Assignment 1 | All three original modules ran with the demographics table and local book files. |
| [2A · NYT time series](Assignment%202/module-A/A2-module-A-completed.ipynb) | The recovered [daily counts](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/04-dsci521-data.zip) match the course benchmarks. Both the archived and revised notebooks ran in fresh kernels. The revised copy requires real data. |
| 2B · Salaries | The original module ran with employee_salaries.csv. |
| [2C · Recipe graph](Assignment%202/module-C/A2-module-C-completed.ipynb) | Uses direct adjacency lookup and excludes self-pairs. The full ingredient graph ran without a dense adjacency matrix. |
| [2D · Recommendations](Assignment%202/module-D/A2-module-D-completed.ipynb) | Ran itemsets up to size four and checked missing size handling and recommendation ordering. Butter and flour returned salt first with 306 occurrences. |
| [3A · Baseball](Assignment%203/module%20A/A3_module_A-completed.ipynb) | The scalar bias gradient is compatible with NumPy 2. The fraction separated increased from 70.31% to 78.13%. |
| 3B · Recipe prediction | Ran the supplied module on train.json. |
| [4A · MNIST](Assignment%204/module-A/module-A-completed.ipynb) | All 70,000 records. The 95% PCA fit gave 91.66% accuracy on 14,000 held-out digits. The nine timing comparisons reuse the training projection. |
| [4B · Reviews](Assignment%204/module-B/module-B-completed.ipynb) | Read the local ZIP directly. Tested 1,600 source documents and 866,608 target excerpts. Source accuracy was 95.50% and target accuracy was 86.07%. The source vectorizer saw all documents before splitting, following the exercise. The target data have no deception labels. |

The two Assignment 4 templates and instructor keys are preserved. Tests used fresh kernels with a noninteractive backend. They do not verify the notebook interface or establish that every written answer is correct.

## Assignment 2A data and checks

The [versioned course archive](https://github.com/Shidehsh/DSCI521/blob/4162c1808ae03f565a2258fb15d1b41999a3b532/assignments/assignment-2/module-A/data/nyt.csv.zip) contains the daily word counts. Its accompanying rating table matches this folder’s Data_Set_S1.txt byte for byte. The recovered CSV matches the archived notebook’s results. There is no checksum from the original local copy for a byte comparison.

Use the notebook inside `Assignment 2/module-A` so the data paths resolve. Run `python3 check_counts.py` from that folder with Python 3.12, NumPy and pandas. The [independent check](Assignment%202/module-A/check_counts.py) verifies both SHA-256 digests, the complete date range, sample and population standardization, and the ten extreme changes in the exercise.

| Quantity | Verified result |
| --- | --- |
| Coverage | 7,475 consecutive dates from 1987-01-01 through 2007-06-19 |
| Vocabulary | 10,222 terms, including 228 with zero occurrences |
| Total occurrences | 868,729,965 |
| Weighted mean and median | 5.368698927129 and 5.24 |

The archived notebook used sample standard deviation. The exercise’s reference numbers use population standard deviation. The working copy uses the latter and assigns zero standardized deviation to constant terms. It computes the weighted median after sorting scores, ranks daily changes before smoothing, and derives the short answers from the data. Event names are taken from the assignment. Timing alone does not establish cause.

The CSV is 166,009,738 bytes. Keep it local. To reproduce it elsewhere, download the linked archive, extract `nyt.csv` beside `Data_Set_S1.txt`, then run the independent check.

[Independent checks on the separate DSCI 511 reference example](Guides/REFERENCE.md)
