[All quarters](../../README.md) · [Spring 2022](../README.md) · Lab 9 of 17

# CS 501 · Introduction to Programming

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Spring%202022/CS%20501/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Weeks 0–9 follow the archive folders. Week 1 is incomplete. Week 10 is synthesis. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Console setup](weeks/week-00.md) | [Week0](coursework/Week0) |
| [1 · Units and rounding](weeks/week-01.md) | [Week1](coursework/Week1) |
| [2 · Week 2 statistics](weeks/week-02.md) | [Week2](coursework/Week2) |
| [3 · Week 3 conversions](weeks/week-03.md) | [Week3](coursework/Week3) |
| [4 · Week 4 objects](weeks/week-04.md) | [Week4](coursework/Week4) |
| [5 · Week 5 state](weeks/week-05.md) | [Week5](coursework/Week5) |
| [6 · Week 6 histograms](weeks/week-06.md) | [Week6](coursework/Week6) |
| [7 · Week 7 inheritance](weeks/week-07.md) | [Week7](coursework/Week7) |
| [8 · Week 8 sorting](weeks/week-08.md) | [Week8](coursework/Week8) |
| [9 · Week 9 linked structures](weeks/week-09.md) | [Week9](coursework/Week9) |
| [10 · Projects and final](weeks/week-10.md) | [final](coursework/final) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Board game selection](coursework/midterm) |
| Final | [Contact management](coursework/final) |
| Project 1 | [Powers and exponent timing](coursework/project1) |
| Project 2 | [Hotel booking and carwash service](coursework/project2/) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 03-spring-2022/cs501-programming
```

## Introductory lab

## How do you keep invalid data out of a calculation?

Represent each ingredient as a Java record. Normalize its category once when it is created. Keep the calculation of a per-serving total separate from any terminal prompts.

**Tools** · JDK 17+

**Start with** [Recipe.java](Recipe.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 03-spring-2022/cs501-programming
```

## Worked example

In the example, beans and tofu contribute 180 and 120 units. Dividing the sum by two gives 150. The grain entry contributes nothing to this filter. An empty match returns zero, while zero servings is invalid.

## Try it yourself

Add a test for a blank category, a nonfinite amount and mixed-case text. Then print a summary for every category without mutating the input list.

## Check your reasoning

What is the difference between a missing category and an invalid number of servings? Which one deserves an exception?

---

Previous · [INFO 608](../../02-winter-2022/info608-human-computer-interaction/) &nbsp; / &nbsp; Next · [CS 503](../../03-spring-2022/cs503-systems-basics/)
