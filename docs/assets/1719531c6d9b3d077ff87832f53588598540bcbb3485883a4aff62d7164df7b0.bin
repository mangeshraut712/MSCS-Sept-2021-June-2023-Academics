[All quarters](../../README.md) · [Fall 2021](../README.md) · Lab 1 of 17

# CS 510 · Introduction to Artificial Intelligence

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Fall%202021/AI/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Study sequence. The scan covers only part of A1. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Agent setup](weeks/week-00.md) | [watson.md](coursework/watson.md) |
| [1 · A1 reasoning](weeks/week-01.md) | [watson.md](coursework/watson.md) |
| [2 · Cube notation](weeks/week-02.md) | [cube](coursework/cube) |
| [3 · Move invariants](weeks/week-03.md) | [cube](coursework/cube) |
| [4 · Breadth-first search](weeks/week-04.md) | [cube](coursework/cube) |
| [5 · Search review](weeks/week-05.md) | [practice.md](coursework/practice.md) |
| [6 · Legal moves](weeks/week-06.md) | [othello](coursework/othello) |
| [7 · Adversarial choice](weeks/week-07.md) | [othello](coursework/othello) |
| [8 · Text classification](weeks/week-08.md) | [reviews](coursework/reviews) |
| [9 · Holdout hygiene](weeks/week-09.md) | [reviews](coursework/reviews) |
| [10 · Evaluation](weeks/week-10.md) | [practice.md](coursework/practice.md) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Practice questions on search and classification](coursework/practice.md) |
| Final | [Practice review of model evaluation](coursework/practice.md) |
| Project | [Cube search, board evaluation and sentiment programs. No distinct final project identified.](coursework/project.md) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 01-fall-2021/cs510-artificial-intelligence
```

## Introductory lab

## Why does “not warm” still sound positive?

Start with four short reviews. Count words separately in positive and negative reviews, then add one to every count. Use the same vocabulary and one unknown bucket on both sides so the probabilities have comparable denominators.

**Tools** · Python

**Start with** [sentiment.py](sentiment.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 01-fall-2021/cs510-artificial-intelligence
```

## Worked example

Both classes have four tokens. “Warm” occurs twice on the positive side and zero times on the negative side, so its likelihood ratio is 3. The score is ln(3), about 1.099. “Not” contributes zero in this balanced example. A bag of words loses the relationship between the two words.

## Try it yourself

Add two-word features. Train on a few negated examples, then test on a sentence you held out. Keep the vocabulary fixed after training.

## Check your reasoning

Explain why a neutral review is excluded and why an unseen token can have a nonzero score if the class totals differ.

---

Previous · [All labs](../../README.md) &nbsp; / &nbsp; Next · [COOP 500](../../01-fall-2021/coop500-career-development/)
