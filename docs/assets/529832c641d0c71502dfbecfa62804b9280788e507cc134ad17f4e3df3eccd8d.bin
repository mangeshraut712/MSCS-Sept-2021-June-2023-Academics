# CS 500 · Winter 2023

[Original course folder](../../../archive/Winter%202023/CS500/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

## Run the checks

Run `python3 -B verify.py` here or pass its full path from any directory. Use a non-root account on macOS or Linux with Python 3 and PostgreSQL server tools (`initdb`, `pg_ctl`, `psql`) on PATH. The script starts a private socket-only cluster in a temporary directory and removes it afterwards. Run `python3 -B check_schedules.py` for A3 alone with just Python.

## SQL comparisons

The [synthetic shop](shop.sql) exercises all 40 original and revised queries without the course dataset. The same rows expose three differences in A1 and show why a category can have a count of zero in A2.

| Work | Original student SQL | Later revision | Example |
| --- | --- | --- | --- |
| A1 | [Filtering and joins](a1.sql) | [Revised A1](a1-review.sql) | Q1 adds Unused. Q6 includes Fizz sold by the bottle. Q9 converts single-precision freight to decimal before tax, moving the result from 891.05 to 891.06. |
| A2 | [Grouping and ranking](a2.sql) | [Revised A2](a2-review.sql) | Q1–2 retain Unused with a count of zero. Two accounts called Same with five orders each fail the ten-order threshold individually. Q7 handles a missing customer reference. Q10 returns both leading cities in a tie. |

## A3 · Transaction schedules

Compare the [student response excerpt](a3-original.txt) with the [revised analysis](a3.txt). The original grouped some read–write conflicts under write–read. In schedule 2 the read at position 1 precedes both writes at positions 2 and 5. This correction preserves the cycle. Only schedules 3, 4 and 7 admit a conflict-equivalent serial order, T1 then T2.

The [checker](check_schedules.py) enumerates conflicts and read–write–read triples from [compact traces](traces.txt) transcribed from the student's tables. Each token encodes position, transaction, operation and item. For example, 12WA means that at position 1 transaction 2 writes A.

## A3 · University model and practice project

The [revised model](model.md) allows faculty to hold multiple appointments and students to enroll across departments. The later [PostgreSQL project](university.sql) extends that design with deferred enrollment and appointment constraints. [Fictional records](university_example.sql) illustrate a single term. The [tests](check_university.py) check eight successful cases and sixteen expected failures, including a student attempting to enroll in two sections of one course.

The [practice midterm and final](practice.md) were written later for review. The original exams and a separate course project were unavailable. The verifier runs the two midterm queries and exercises the reassignment described in the final.
