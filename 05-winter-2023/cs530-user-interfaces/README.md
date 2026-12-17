[All quarters](../../README.md) · [Winter 2023](../README.md) · Lab 15 of 17

# CS 530 · Developing User Interfaces

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Winter%202023/CS530/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Study sequence based on a0, a1, a2 and the evaluation exercise. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Offline preview](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · A0 interaction](weeks/week-01.md) | [a0](coursework/a0) |
| [2 · A0 semantics](weeks/week-02.md) | [a0](coursework/a0) |
| [3 · A1 catalog](weeks/week-03.md) | [a1](coursework/a1) |
| [4 · A1 responsive layout](weeks/week-04.md) | [a1](coursework/a1) |
| [5 · A2 inventory](weeks/week-05.md) | [a2](coursework/a2) |
| [6 · A2 persistence](weeks/week-06.md) | [a2](coursework/a2) |
| [7 · A2 concurrency](weeks/week-07.md) | [a2](coursework/a2) |
| [8 · Evaluation protocol](weeks/week-08.md) | [evaluation.md](coursework/evaluation.md) |
| [9 · Project review](weeks/week-09.md) | [a2](coursework/a2) |
| [10 · Final reflection](weeks/week-10.md) | [evaluation.md](coursework/evaluation.md) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Interface practice](coursework/evaluation.md) |
| Final | [Rental flow practice. No original exam located](coursework/a2) |
| Project | [Reconstructed evaluation and rental application](coursework/evaluation.md) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 05-winter-2023/cs530-user-interfaces
```

## Introductory lab

## What happens to keyboard focus when the last bike is rented?

Open the local HTML file in a browser. Use Tab and Enter to rent all three bikes and return them. The [state transitions](station.js) are separate from the rendered labels. The [Node checks](test.js) exercise the capacity limits.

**Tools** · HTML + JavaScript

**Start with** [index.html](index.html)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 05-winter-2023/cs530-user-interfaces
```

## Worked example

The control stays in the focus order at zero bikes. The aria-disabled attribute communicates its state, and the click handler enforces it. A live output reports the new inventory. Reloading starts a fresh session.

## Try it yourself

Use a narrow window and a keyboard. Try the fourth rental, return one bike and rent it again. Record the spoken status with a screen reader if available.

## Check your reasoning

Why is aria-disabled alone insufficient? What extra check would a shared server need when two people rent the last bike?

---

Previous · [CS 500](../../05-winter-2023/cs500-databases/) &nbsp; / &nbsp; Next · [CS 543](../../05-winter-2023/cs543-operating-systems/)
