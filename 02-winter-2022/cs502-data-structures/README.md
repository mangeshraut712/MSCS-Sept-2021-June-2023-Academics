[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 5 of 17

# CS 502 · Data Structures and Algorithms

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Winter%202022/CS%20502/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

HW3–10 follow the local numbering. Weeks 0–2 are preparation. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Representation](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · Boundary inputs](weeks/week-01.md) | [practice](coursework/practice) |
| [2 · Tracing loops](weeks/week-02.md) | [practice](coursework/practice) |
| [3 · HW3 arithmetic](weeks/week-03.md) | [hw3](coursework/improved/hw3) |
| [4 · HW4 bit operations](weeks/week-04.md) | [hw4](coursework/improved/hw4) |
| [5 · HW5 powers](weeks/week-05.md) | [hw5](coursework/improved/hw5) |
| [6 · HW6 search](weeks/week-06.md) | [hw6](coursework/improved/hw6) |
| [7 · HW7 sorting](weeks/week-07.md) | [hw7](coursework/improved/hw7) |
| [8 · HW8 queues](weeks/week-08.md) | [hw8](coursework/improved/hw8) |
| [9 · HW9 tree deletion](weeks/week-09.md) | [hw9](coursework/improved/hw9) |
| [10 · HW10 heaps](weeks/week-10.md) | [hw10](coursework/improved/hw10) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Practice on powers and search](coursework/practice) |
| Final | [Tree, queue and heap practice](coursework/practice) |
| Project | [Sorting and Josephus comparison. No standalone project located.](coursework/improved/hw7) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 02-winter-2022/cs502-data-structures
```

## Introductory lab

## Who survives a circular elimination?

Number the players from zero. Pass the first step minus one players to the back of a queue, then remove the front player. For a very large step, reduce the rotations modulo the current queue size.

**Tools** · JDK 17+

**Start with** [Josephus.java](Josephus.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/cs502-data-structures
```

## Worked example

With five players and step two the removal order is 1, 3, 0, 4, 2. The final player can also be found by starting at zero and applying (previous + step) mod size for each size from two to five. The program compares both approaches for 500 inputs.

## Try it yourself

Make the players start at an arbitrary offset. Compare the full sequence with a list-based implementation that uses direct indexing.

## Check your reasoning

Why can the recurrence return the survivor in constant extra space while the full output needs linear space?

---

Previous · [SE 575](../../01-fall-2021/se575-software-design/) &nbsp; / &nbsp; Next · [CS 504](../../02-winter-2022/cs504-design-patterns/)
