# CS 521 · Induction and recurrence equations

[Original course folder](../../../archive/Fall%202021/DS/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

[Return to the lab](../README.md)

The available Fall 2021 material covers one recitation. These worked notes and practice problems were written for independent study. No original assignments, exams or submitted project were available to verify.

1. [Warm-up](practice.md#warm-up) — Trace three servers and test the smallest possible input for the call bound.
2. [Worked notes](notes.md) — Prove that every server learns every fact. Compare five recurrence equations.
3. [Practice assignment](practice.md#practice-assignment) — Remove the last exchange and identify the missing facts.
4. [Practice midterm](practice.md#practice-midterm) — Prove correctness for overlapping data and disprove a proposed round lower bound.
5. [Practice final](practice.md#practice-final) — Derive four closed forms and check them at eight.
6. [Practice project](practice.md#practice-project) — Compare two schedules and find exact call minima for up to five servers using [breadth-first search](../practice_project.py).

## Check your work

Run `python3 -B verify.py` here. The [runner](verify.py) executes both lab test suites and checks the project comparison against the worked table. Finite checks exercise the implementation. The induction arguments explain why the results extend beyond the tested inputs.

## Source coverage

The 27-slide teaching deck *Induction and Recurrence Equations* (September 27, 2021) stays local because permission to redistribute the instructor's material has not been established. The public notes preserve the independent worked solutions. Local file references and personal metadata are omitted.

| Recitation material | Independent study resource |
| --- | --- |
| Slides 2–3, base case and induction | [Four-server base case and induction step](notes.md#server-synchronization) |
| Slides 4–16, exchange sequence and query count | [Five-server trace](practice.md#practice-assignment) and [streaming generator](../check_recitation.py) |
| Slides 17–25, master theorem | [Growth comparisons](notes.md#recurrences) and [four exact solutions](practice.md#practice-final) |
| Slides 26–27, decreasing the input by one | [Exponential recurrence](notes.md#recurrences) |

The [simulation](../practice_project.py) and [project tests](../test_practice.py) reproduce the local practice files unchanged. The [recitation checks](../check_recitation.py) differ only in the generator's description, which explains the schedule without requiring the slides.
