[All quarters](../../README.md) · [Winter 2023](../README.md) · Lab 14 of 17

# CS 500 · Fundamentals of Databases

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Winter%202023/CS500/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Study sequence based on the three local assignments. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Schema setup](weeks/week-00.md) | [shop.sql](coursework/shop.sql) |
| [1 · A1 selection](weeks/week-01.md) | [a1.sql](coursework/a1.sql) |
| [2 · A1 joins](weeks/week-02.md) | [a1-review.sql](coursework/a1-review.sql) |
| [3 · A1 arithmetic](weeks/week-03.md) | [a1-review.sql](coursework/a1-review.sql) |
| [4 · A2 grouping](weeks/week-04.md) | [a2.sql](coursework/a2.sql) |
| [5 · A2 missing values](weeks/week-05.md) | [a2-review.sql](coursework/a2-review.sql) |
| [6 · A2 ranking](weeks/week-06.md) | [a2-review.sql](coursework/a2-review.sql) |
| [7 · A3 conflicts](weeks/week-07.md) | [a3-original.txt](coursework/a3-original.txt) |
| [8 · A3 serial orders](weeks/week-08.md) | [a3.txt](coursework/a3.txt) |
| [9 · University model](weeks/week-09.md) | [model.md](coursework/model.md) |
| [10 · Constraint review](weeks/week-10.md) | [university.sql](coursework/university.sql) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Query practice](coursework/practice.md) |
| Final | [Transaction schedule practice. No original exam located](coursework/practice.md) |
| Project | [University database extension for practice](coursework/university_example.sql) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 05-winter-2023/cs500-databases
```

## Introductory lab

## Where did the empty category go?

Read the left join in the SQL file. Each category should have one summary row, even if no products refer to it. The [database checks](check.py) create a fresh in-memory database and exercise foreign keys and price constraints.

**Tools** · Python + SQLite

**Start with** [catalog.sql](catalog.sql)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 05-winter-2023/cs500-databases
```

## Worked example

Games has zero products. COUNT(*) would count its placeholder row, but COUNT(p.id) ignores the missing ID. COALESCE supplies zero for the sum. Grouping by category ID keeps two identically named categories separate.

## Try it yourself

Move a minimum-price condition between the join and the WHERE clause. Compare which categories survive. Add a price exactly on the threshold.

## Check your reasoning

Why are prices stored as integer cents? What happens if the key is omitted from the grouping columns?

---

Previous · [DSCI 521](../../04-summer-2022/dsci521-data-analysis/) &nbsp; / &nbsp; Next · [CS 530](../../05-winter-2023/cs530-user-interfaces/)
