[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 7 of 17

# DSCI 501 · Quantitative Foundations of Data Science

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Winter%202022/DSCI%20501/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

The available syllabus says Winter 2021. Use its topics as a study plan for the Winter 2022 files. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Reproducible notebooks](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · Vectors and bases](weeks/week-01.md) | [HW1.ipynb](coursework/HW1.ipynb) |
| [2 · Programming HW1](weeks/week-02.md) | [HW1.ipynb](coursework/HW1.ipynb) |
| [3 · Programming HW2](weeks/week-03.md) | [HW2.ipynb](coursework/HW2.ipynb) |
| [4 · Calculus](weeks/week-04.md) | [HW2.ipynb](coursework/HW2.ipynb) |
| [5 · Programming HW3](weeks/week-05.md) | [HW3.ipynb](coursework/HW3.ipynb) |
| [6 · Exam practice](weeks/week-06.md) | [PRACTICE.md](coursework/PRACTICE.md) |
| [7 · Probability](weeks/week-07.md) | [HW3.ipynb](coursework/HW3.ipynb) |
| [8 · Programming HW4](weeks/week-08.md) | [HW4.ipynb](coursework/HW4.ipynb) |
| [9 · Inference](weeks/week-09.md) | [HW4.ipynb](coursework/HW4.ipynb) |
| [10 · Final practice](weeks/week-10.md) | [PRACTICE.md](coursework/PRACTICE.md) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Exam 1 practice](coursework/PRACTICE.md) |
| Final | [Statistics practice](coursework/PRACTICE.md) |
| Project | [HW4 classifier. No separate course project identified.](coursework/HW4.ipynb) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 02-winter-2022/dsci501-quantitative-foundations
```

## Introductory lab

## How close is a derivative to the change you actually observe?

Use centered differences to approximate each column of a Jacobian. The function maps (x, y) to (xy, x² + y²). Its first output mixes the two inputs, so changing both coordinates tests the cross term.

**Tools** · Python + NumPy

**Start with** [numerical_checks.py](numerical_checks.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/dsci501-quantitative-foundations
```

## Worked example

At (1, 2) the rows of the Jacobian are (2, 1) and (2, 4). For a displacement of (0.1, −0.1) the linear estimate is (2.1, 4.8). The actual result differs by (−0.01, 0.02). The lab also checks rank, probability and confidence intervals.

## Try it yourself

Halve the displacement three times and record the two errors. Separately vary the finite-difference step to see the effect of floating-point rounding.

## Check your reasoning

Why does halving the displacement divide the quadratic remainder by four? Identify a term responsible for each error.

---

Previous · [CS 504](../../02-winter-2022/cs504-design-patterns/) &nbsp; / &nbsp; Next · [INFO 608](../../02-winter-2022/info608-human-computer-interaction/)
