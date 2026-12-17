[All quarters](../../README.md) · [Fall 2021](../README.md) · Lab 3 of 17

# CS 521 · Data Structures and Algorithms I

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Fall%202021/DS/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Only Week 2 is grounded in a recovered recitation. Other weeks are a study sequence. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Set representation](weeks/week-00.md) | [notes.md](coursework/notes.md) |
| [1 · Communication rules](weeks/week-01.md) | [notes.md](coursework/notes.md) |
| [2 · Recitation](weeks/week-02.md) | [notes.md](coursework/notes.md) |
| [3 · Induction](weeks/week-03.md) | [notes.md](coursework/notes.md) |
| [4 · Call counts](weeks/week-04.md) | [notes.md](coursework/notes.md) |
| [5 · Recurrence review](weeks/week-05.md) | [practice.md](coursework/practice.md) |
| [6 · Uneven growth](weeks/week-06.md) | [notes.md](coursework/notes.md) |
| [7 · Parallel rounds](weeks/week-07.md) | [notes.md](coursework/notes.md) |
| [8 · Exact search](weeks/week-08.md) | [practice.md](coursework/practice.md) |
| [9 · Overlapping knowledge](weeks/week-09.md) | [practice.md](coursework/practice.md) |
| [10 · Project comparison](weeks/week-10.md) | [practice.md](coursework/practice.md) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Recurrence practice](coursework/practice.md) |
| Final | [Proof and complexity practice](coursework/practice.md) |
| Project | [Server exchange simulation created for study](coursework/../practice_project.py) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 01-fall-2021/cs521-recursion
```

## Introductory lab

## Is the schedule with fewer calls always faster?

Each server starts with one distinct fact. When two talk, both leave with the union of their knowledge. A server can join only one call per round. Compare a recursive schedule with one that doubles the size of the informed groups.

**Tools** · Python

**Start with** [practice_project.py](practice_project.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 01-fall-2021/cs521-recursion
```

## Worked example

With 16 servers the recursive schedule uses 28 calls in 26 rounds. Doubling uses 32 calls in four rounds. If calls on disjoint pairs run in parallel, four extra calls save 22 rounds. The [exchange generator](check_recitation.py) streams the recursive schedule.

## Try it yourself

Trace eight servers on paper. Use a different color for every fact and compare your trace with the [regression cases](test_practice.py).

## Check your reasoning

Prove that a server can know at most 2^r initial facts after r rounds. What does that imply for 16 servers?

---

Previous · [COOP 500](../../01-fall-2021/coop500-career-development/) &nbsp; / &nbsp; Next · [SE 575](../../01-fall-2021/se575-software-design/)
