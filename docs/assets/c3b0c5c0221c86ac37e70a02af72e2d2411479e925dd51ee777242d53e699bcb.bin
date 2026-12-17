[All quarters](../../README.md) · [Spring 2022](../README.md) · Lab 10 of 17

# CS 503 · Systems Basics

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Spring%202022/CS%20503/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Weeks 2–9 follow the local folders. The remaining pages are preparation and review. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Build environment](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · Representation warm-up](weeks/week-01.md) | [practice](coursework/practice) |
| [2 · MIPS](weeks/week-02.md) | [Week2](coursework/Week2) |
| [3 · Three-digit numbers](weeks/week-03.md) | [Week3](coursework/Week3) |
| [4 · Series approximation](weeks/week-04.md) | [Week4](coursework/Week4) |
| [5 · Binary files](weeks/week-05.md) | [Week5](coursework/Week5) |
| [6 · Process communication](weeks/week-06.md) | [Week6](coursework/Week6) |
| [7 · Pipelines](weeks/week-07.md) | [Week7](coursework/Week7) |
| [8 · Background work](weeks/week-08.md) | [Week8](coursework/Week8) |
| [9 · Threads](weeks/week-09.md) | [Week9](coursework/Week9) |
| [10 · Final review](weeks/week-10.md) | [Final](coursework/Final) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Supplemental midterm exercises](coursework/practice) |
| Final | [Threaded summation and final review](coursework/Final) |
| Project | [Named pipes, shells, local chat and threaded file counting](coursework/Week9) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 03-spring-2022/cs503-systems-basics
```

## Introductory lab

## How do you count bytes in parallel without sharing a counter?

One thread opens each file in binary mode and records a private subtotal. The parent joins both threads before adding the totals. The repository runner creates temporary inputs and checks the missing-file case.

**Tools** · C11 + POSIX threads

**Start with** [Threads.c](Threads.c)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 03-spring-2022/cs503-systems-basics
```

## Worked example

The first input has three letters and 1,000 zero bytes. The second contains every possible byte once. The expected count is 1,259. A string-length function stops early on a zero byte, so the worker adds the count returned by fread.

## Try it yourself

Change the buffer size to one byte and then to 4,096 bytes. Try an empty file and a filename containing spaces. Require the same output for every buffer size.

## Check your reasoning

Why can each worker write its subtotal without a mutex? What would go wrong if the parent returned the sum before joining?

---

Previous · [CS 501](../../03-spring-2022/cs501-programming/) &nbsp; / &nbsp; Next · [INFO 648](../../03-spring-2022/info648-healthcare-informatics/)
