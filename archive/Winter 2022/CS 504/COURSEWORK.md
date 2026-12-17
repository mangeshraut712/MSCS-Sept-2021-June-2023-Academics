# CS 504 · Assignment checks

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

Run `python3 -B verify.py` here with Python 3 and JDK 17+. The [runner](verify.py) passed all 14 independent builds on JDK 21. Each uses a temporary folder because class names and output filenames repeat.

| Exercise | What the checks establish |
| --- | --- |
| [A1](A1-student-Mangesh-Raut-student-id/) ([diagram](A1-student-Mangesh-Raut-student-id/a1.png)) | File input produces six sorted rotations for three lines, including two identical rotations of `go go`. |
| [A2](A2-student-Mangesh-Raut-student-id/) ([diagram](A2-student-Mangesh-Raut-student-id/a2.png)) | Console input preserves `item-10` and later lines. Only a line equal to `-1` now ends input. |
| [A3](A3-student-Mangesh-Raut-student-id/) ([diagram](A3-student-Mangesh-Raut-student-id/a3.png)) | File and console implementations return the same six rotations. Checked both mixed routes as well. Invalid input and output choices now fail before opening files and identify the offending menu. |
| [A4](A4-student-Mangesh-Raut-student-id/) ([diagram](A4-student-Mangesh-Raut-student-id/a4.png)) | All four factory-selected routes produce the same six rotations. Invalid choices identify the input or output menu. |
| [A5](A5-student-Mangesh-Raut-student-id/) ([diagram](A5-student-Mangesh-Raut-student-id/a5.png)) | Both warrior defaults, independent builds, attack and defense overrides, and rejection of level zero or negative defense. |
| [A6](A6-student-Mangesh-Raut-student-id/) ([diagram](A6-student-Mangesh-Raut-student-id/a6.png)) | The builder checks plus level-two attack, defense and power of 12.5 for each default warrior. |
| [A7](A7-student-Mangesh-Raut-student-id/) ([diagram](A7-student-Mangesh-Raut-student-id/a7.png)) | Armor and strength stack in both orders across the two roles. The wrapper now preserves level and copies the effective stats before doubling one, so the original stays unchanged. |
| [A8](A8-student-Mangesh-Raut-student-id/) ([diagram](A8-student-Mangesh-Raut-student-id/a8.png)) | Same stacking fix. Verified all five state winners for equal-level opponents and both possible duel outcomes. |
| [UML 1](UML/1/) ([diagram](UML/1/wrapper.png)), [2](UML/2/) ([diagram](UML/2/2.png)), [3](UML/3/) ([diagram](UML/3/3.png)) | Ran all three Corporation demos. Each sorting helper passed [seeded comparisons](UML/SortChecks.java) for lengths 0–64. The runner verifies the reconstructed staff totals, ranges and sorted IDs. |
| [Midterm](UML/midterm/) ([diagram](UML/midterm/Midterm-UML-student-Mangesh-Raut-student-id.png)) | Sorting comparisons plus salary and bonus totals for both subclasses. |
| [Revised midterm](UML/midtermfinal/) ([diagram](UML/midtermfinal/midterm.png)) | Sorting comparisons and the three-person report with minimum 10,100 and maximum 101,000. |
| [Final vending machine](UML/Final/CookieChecks.java) ([diagram](UML/Final/final.png)) | Refund, exact payment, fractional-cent rejection, receipts, export and a console purchase with $0.50 change. Incomplete input and an unknown shape each produce the expected error and exit status 1 without dispensing. |

A1–A4 also index a mixed-case line with repeated spaces and a tab followed by two blank lines. Exactly three rotations are expected. In A5–A8, changing a reused builder or attempting an invalid build leaves both previously built warriors unchanged. The final console tests compare a mixed payment of $1.49 with an exact $1.50 payment, checking the refund and zero change.

No separate Week 0 submission, additional project or grading rubric appears here. The checks follow the local designs and the [documented demo choices](README.md). They do not evaluate diagram fidelity, all invalid menu choices or every input format.

## Reconstructed staff examples and midterm demonstrations

The original UML 1–3 methods printed constants and returned empty lists. Each independent implementation now computes count and salary range from the same five fictional records. Their identifiers and amounts were created for this review. The [first](UML/1/SampleStaff.java), [second](UML/2/SampleStaff.java) and [third](UML/3/SampleStaff.java) copies keep the exercises independently compilable. The checks compare the printed IDs and statistics in all three designs.

| Staff | Annual salary examples | Expected range |
| --- | --- | --- |
| E1, E2, E3 | 60,000 · 67,000 · 72,000 | 60,000–72,000 |
| M1, M2 | 84,000 · 93,000 | 84,000–93,000 |

The early midterm’s [new runnable example](UML/midterm/PayReport.java) applies supplied bonuses to E1, E2 and M1. Sorted totals are 61,200, 68,500 and 86,500. The [later midterm checks](UML/midtermfinal/StrategyChecks.java) use the existing role rules and reach 10,100, 51,000 and 101,000 through each factory-selected algorithm. An unknown strategy must fail.

## Reconstructed project exercise · Cookie vending

The [final demo](UML/Final/CookieVendingMachine.java) provides the basis for this integration exercise. No independent course project prompt was found. For every base, filling and shape, pay with a five-dollar bill and compare price and change against the component prices. For example, vegan, chocolate chips and heart cost $1.50 + $0.25 + $0.50 = $2.25 and return $2.75.

The full runner passed all 27 combinations and all 14 isolated builds. [Cookie checks](UML/Final/CookieChecks.java) also confirm that negative, missing, trailing-empty and oversized payment fields leave the sales count unchanged. [Administrator](UML/Final/Administrator.java) now quotes a receipt field when it contains the chosen separator. Sales remain in memory for the life of a machine instance.
