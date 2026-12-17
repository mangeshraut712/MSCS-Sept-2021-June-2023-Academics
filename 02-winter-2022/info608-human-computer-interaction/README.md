[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 8 of 17

# INFO 608 · Human-Computer Interaction

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Winter%202022/INFO%20608/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Study sequence from the design exercises and group study. The available syllabus is for a different term. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Study boundaries](weeks/week-00.md) | [design-notes.md](coursework/design-notes.md) |
| [1 · Discoverability](weeks/week-01.md) | [individual.md](coursework/individual.md) |
| [2 · Mental models](weeks/week-02.md) | [individual.md](coursework/individual.md) |
| [3 · Slips and mistakes](weeks/week-03.md) | [individual.md](coursework/individual.md) |
| [4 · Persona and flow](weeks/week-04.md) | [individual.md](coursework/individual.md) |
| [5 · Accessibility](weeks/week-05.md) | [design-notes.md](coursework/design-notes.md) |
| [6 · Competitive review](weeks/week-06.md) | [individual.md](coursework/individual.md) |
| [7 · Survey and interview](weeks/week-07.md) | [study.md](coursework/study.md) |
| [8 · Heuristic analysis](weeks/week-08.md) | [study.md](coursework/study.md) |
| [9 · Study synthesis](weeks/week-09.md) | [study.md](coursework/study.md) |
| [10 · Presentation and reflection](weeks/week-10.md) | [final.md](coursework/final.md) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Study design checkpoint](coursework/individual.md) |
| Final | [Reconstructed presentation and reflection](coursework/final.md) |
| Project | [Usability evaluation using fictional observations](coursework/study.md) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 02-winter-2022/info608-human-computer-interaction
```

## Introductory lab

## What can a rounded usability score hide?

Five evaluators rate a fictional interface. Two observations have the same wording and different identifiers. One score is malformed. Preserve the observations separately and count how many people actually scored each one.

**Tools** · Python

**Start with** [ratings.py](ratings.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/info608-human-computer-interaction
```

## Worked example

For F1, four values sum to seven. The mean is 1.75. Treating the malformed value as zero would produce 1.4. Rounding the valid result to 2 also hides useful detail. F3 has no valid ratings and therefore no mean.

## Try it yourself

Create a report that sorts by severity but flags any finding with fewer than four ratings. Add an example in which two rows have the same label and different users.

## Check your reasoning

Which conclusions require the original session notes? Describe a neutral follow-up question that tests your interpretation.

---

Previous · [DSCI 501](../../02-winter-2022/dsci501-quantitative-foundations/) &nbsp; / &nbsp; Next · [CS 501](../../03-spring-2022/cs501-programming/)
