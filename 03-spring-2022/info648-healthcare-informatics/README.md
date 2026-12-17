[All quarters](../../README.md) · [Spring 2022](../README.md) · Lab 11 of 17

# INFO 648 · Healthcare Informatics

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Spring%202022/INFO%20648/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Weeks 1–10 follow the course schedule. Week 0 is a new orientation. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Scope and terminology](weeks/week-00.md) | [README.md](coursework/README.md) |
| [1 · Introduction and DB1](weeks/week-01.md) | [discussions.md](coursework/discussions.md) |
| [2 · Briefing paper](weeks/week-02.md) | [WRITING-SUPPLEMENT.html](coursework/WRITING-SUPPLEMENT.html) |
| [3 · Standards and DB2](weeks/week-03.md) | [discussions.md](coursework/discussions.md) |
| [4 · Standards report](weeks/week-04.md) | [WRITING-SUPPLEMENT.html](coursework/WRITING-SUPPLEMENT.html) |
| [5 · DB3 and proposal](weeks/week-05.md) | [discussions.md](coursework/discussions.md) |
| [6 · Mid-course reflection](weeks/week-06.md) | [reflection.md](coursework/reflection.md) |
| [7 · Dataset review](weeks/week-07.md) | [DATASET-REVIEW.html](coursework/DATASET-REVIEW.html) |
| [8 · DB4 telehealth](weeks/week-08.md) | [discussions.md](coursework/discussions.md) |
| [9 · Team project](weeks/week-09.md) | [project.md](coursework/project.md) |
| [10 · DB5 and reflection](weeks/week-10.md) | [reflection.md](coursework/reflection.md) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Mid-course reflection exercise](coursework/reflection.md) |
| Final | [Project review and reflection. No separate exam listed](coursework/reflection.md) |
| Project | [Team presentation study and weekly allocation analysis](coursework/project.md) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 03-spring-2022/info648-healthcare-informatics
```

## Introductory lab

## Does a weekly drop reflect fewer allocations or a missing report?

The fictional table keeps one row per region and Monday. Check the reporting interval and require the same set of regions each week before summing two allocation columns. Allocations alone cannot tell you how many doses were administered.

**Tools** · Python

**Start with** [allocations.py](allocations.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 03-spring-2022/info648-healthcare-informatics
```

## Worked example

Two regions report 40 units in week one and 32 in week two. That is a 20% decline. Removing a row makes the comparison invalid. The lab rejects the incomplete week and also rejects repeated region-week pairs.

## Try it yourself

Introduce a missing Monday and a region that changes its name. Document what information you would need to repair either case without guessing.

## Check your reasoning

How would you compare two regions with different populations? State the denominator and its reference date.

---

Previous · [CS 503](../../03-spring-2022/cs503-systems-basics/) &nbsp; / &nbsp; Next · [CS 521](../../04-summer-2022/cs521-algorithms/)
