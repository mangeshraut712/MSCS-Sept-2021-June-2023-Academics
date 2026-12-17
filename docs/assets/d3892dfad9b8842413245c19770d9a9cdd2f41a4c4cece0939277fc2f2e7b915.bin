[All quarters](../../README.md) · [Summer 2022](../README.md) · Lab 13 of 17

# DSCI 521 · Data Analysis and Interpretation

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Summer%202022/DSCI521/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Suggested sequence using the eleven assignment modules. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Reproducibility](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · Module 1A](weeks/week-01.md) | [Assignment1.ipynb](coursework/Assignment1.ipynb) |
| [2 · Module 1B](weeks/week-02.md) | [Assignment1.ipynb](coursework/Assignment1.ipynb) |
| [3 · Module 1C](weeks/week-03.md) | [Assignment1.ipynb](coursework/Assignment1.ipynb) |
| [4 · Module 2A](weeks/week-04.md) | [Assignment2.ipynb](coursework/Assignment2.ipynb) |
| [5 · Module 2B](weeks/week-05.md) | [Assignment2.ipynb](coursework/Assignment2.ipynb) |
| [6 · Modules 2C and 2D](weeks/week-06.md) | [Assignment2.ipynb](coursework/Assignment2.ipynb) |
| [7 · Modules 3A and 3B](weeks/week-07.md) | [Assignment3.ipynb](coursework/Assignment3.ipynb) |
| [8 · Module 4A](weeks/week-08.md) | [Assignment4.ipynb](coursework/Assignment4.ipynb) |
| [9 · Module 4B](weeks/week-09.md) | [Assignment4.ipynb](coursework/Assignment4.ipynb) |
| [10 · Emotion project](weeks/week-10.md) | [emotion.py](coursework/emotion.py) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Recipe analysis practice](coursework/practice.py) |
| Final | [Feature evaluation practice](coursework/practice.py) |
| Project | [Emotion classification and grouped holdout study](coursework/emotion.py) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 04-summer-2022/dsci521-data-analysis
```

## Introductory lab

## Can different sentences become the same model input?

Fit a binary vocabulary on the training texts alone. Ignore word order and unseen words when encoding the test set. Compare the resulting feature sets with the training feature sets before interpreting accuracy.

**Tools** · Python

**Start with** [overlap.py](overlap.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 04-summer-2022/dsci521-data-analysis
```

## Worked example

“Sky blue!” becomes identical to “blue sky”. In “cold rain today”, the last word falls outside the training vocabulary. Three of four predictions are correct overall, but only one of the two unseen vectors is correct. This tiny example illustrates a measurement issue, not model quality.

## Try it yourself

Encode word pairs or token counts. Compare the raw text overlap and feature overlap after each change. Keep the test labels out of vocabulary fitting.

## Check your reasoning

Why might removing repeated vectors change the population being measured? Describe a split that avoids related examples crossing groups.

---

Previous · [CS 521](../../04-summer-2022/cs521-algorithms/) &nbsp; / &nbsp; Next · [CS 500](../../05-winter-2023/cs500-databases/)
