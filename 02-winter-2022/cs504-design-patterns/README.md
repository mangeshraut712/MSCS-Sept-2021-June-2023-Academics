[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 6 of 17

# CS 504 · Introduction to Software Design

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Winter%202022/CS%20504/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Study sequence based on A1–A8 and the UML exercises. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Build boundaries](weeks/week-00.md) | [PROVENANCE.md](coursework/PROVENANCE.md) |
| [1 · A1 file input](weeks/week-01.md) | [A1](coursework/A1) |
| [2 · A2 console input](weeks/week-02.md) | [A2](coursework/A2) |
| [3 · A3 input and output](weeks/week-03.md) | [A3](coursework/A3) |
| [4 · A4 factories](weeks/week-04.md) | [A4](coursework/A4) |
| [5 · Design review](weeks/week-05.md) | [midterm](coursework/UML/midterm) |
| [6 · A5 construction](weeks/week-06.md) | [A5](coursework/A5) |
| [7 · A6 builders](weeks/week-07.md) | [A6](coursework/A6) |
| [8 · A7 decorators](weeks/week-08.md) | [A7](coursework/A7) |
| [9 · A8 strategies](weeks/week-09.md) | [A8](coursework/A8) |
| [10 · Vending final](weeks/week-10.md) | [Final](coursework/UML/Final) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Midterm source and revision](coursework/UML/midtermfinal) |
| Final | [Reconstructed vending exercise](coursework/UML/Final) |
| Project | [Vending implementation and payment tests](coursework/UML/Final) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 02-winter-2022/cs504-design-patterns
```

## Introductory lab

## Can a power-up change a character without changing the original?

Build two warriors, add capabilities with decorators and select combat rules through a context. Begin with [Warrior](Warrior.java), then compare the [decorator](WarriorDecorator.java) with the [strategy interface](CombatState.java).

**Tools** · JDK 17+

**Start with** [DesignDemo.java](DesignDemo.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/cs504-design-patterns
```

## Worked example

The level-two base characters each have power 12.5. Two stacked decorators raise power to 19 while the original objects retain 12.5. The demo also checks the outcome of each of five rules before deciding the duel.

## Try it yourself

Implement a new rule that favors defense on a tie. Test it directly before adding it to the context. Revisit the majority threshold when changing the number of rules.

## Check your reasoning

Which object owns validation, and how can two builds from one builder prove that the first object is independent?

---

Previous · [CS 502](../../02-winter-2022/cs502-data-structures/) &nbsp; / &nbsp; Next · [DSCI 501](../../02-winter-2022/dsci501-quantitative-foundations/)
