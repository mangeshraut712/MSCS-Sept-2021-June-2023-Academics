[All quarters](../../README.md) · [Fall 2021](../README.md) · Lab 4 of 17

# SE 575 · Software Design

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Fall%202021/SD/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Suggested order using the eight numbered assignments. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Index contract](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · A1 decomposition](weeks/week-01.md) | [A1](coursework/A1) |
| [2 · A2 observers](weeks/week-02.md) | [A2](coursework/A2) |
| [3 · A3 messages](weeks/week-03.md) | [A3](coursework/A3) |
| [4 · A4 mediator](weeks/week-04.md) | [A4](coursework/A4) |
| [5 · A5 pipe filters](weeks/week-05.md) | [A5](coursework/A5) |
| [6 · A6 replaceable storage](weeks/week-06.md) | [A6](coursework/A6) |
| [7 · A7 expression tree](weeks/week-07.md) | [A7](coursework/A7) |
| [8 · A8 visitor](weeks/week-08.md) | [A8](coursework/A8) |
| [9 · Final protocol](weeks/week-09.md) | [final](coursework/final) |
| [10 · Project review](weeks/week-10.md) | [project](coursework/project) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Observer practice](coursework/practice/MidtermPractice.java) |
| Final | [Final client and server assignment](coursework/final) |
| Project | [Photo handling study alongside the indexing and calculator programs](coursework/project) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 01-fall-2021/se575-software-design
```

## Introductory lab

## When can an observer unsubscribe safely?

The index rotates each line, removes case-insensitive duplicates and delays publication until the finish signal. One listener is interested only in the first rotation. Follow the call from [Subject](Subject.java) to [Alphabetizer](Alphabetizer.java).

**Tools** · JDK 17+

**Start with** [IndexDemo.java](IndexDemo.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 01-fall-2021/se575-software-design
```

## Worked example

The first rotation is “green red blue”. Removing the one-shot listener must leave the other listener in the delivery sequence. Iterating over a snapshot makes the current delivery stable. Sorting occurs once at the finish signal.

## Try it yourself

Attach a listener during delivery. Test that it starts with the next message. Decide what should happen if a consumer sends a second finish signal.

## Check your reasoning

What is the cost of copying the observer list, and when would you move that cost to subscription time?

---

Previous · [CS 521](../../01-fall-2021/cs521-recursion/) &nbsp; / &nbsp; Next · [CS 502](../../02-winter-2022/cs502-data-structures/)
