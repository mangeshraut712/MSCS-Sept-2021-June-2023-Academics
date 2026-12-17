# CS 521 · Week 2 recitation review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

The [September 27 slide deck](Induction%20and%20Recurrence%20Equations%281%29.pptx) contains 27 slides. The solutions and [Python checks](Practice/check_recitation.py) below are new study aids. This directory contains no separate Week 0 or Week 1 work, later weekly assignments, midterm, final, project or submitted source files. Finder metadata in the CS521 Edmond folder lists PDFs for A1–A4 and a midterm under another student’s identifier, plus a final exam with no identified author. Only the filenames remain. The [quarter inventory](../ORIGINALS.md) records these gaps. Their completion cannot be assessed here.

## Server synchronization · slides 4–16

Prove the stronger statement that every participant ends with the **union of all starting data**, even when the starting sets overlap. This matters because a server can carry another server’s data into the recursive call.

For four servers, exchange (1, 2) and (3, 4). Each pair now holds its combined data. Exchanging (1, 3) and (2, 4) gives all four servers the full union.

For n > 4, exchange (n − 1, n). The first n − 1 servers now collectively hold the full union. By induction, running the protocol on them gives each the full union. Repeat (n − 1, n) to complete the last server. The induction hypothesis on slide 16 needs only sizes 4 through k.

The count starts at Q(4) = 4. For k ≥ 4, the two exchanges surrounding the recursive call give Q(k + 1) = 1 + Q(k) + 1. Substituting the induction hypothesis Q(k) = 2k − 4 gives Q(k + 1) = 2(k + 1) − 4. This meets the requested bound. A lower bound for all possible protocols would require a separate argument.

## Recurrences · slides 17–27

Assume T(1) = 1, log base two and powers of two for the halving examples. For slide 17, write T(n) = aT(n/b) + f(n) and compare f(n) with nᵖ, where p = log₂ a because b = 2 in all four examples.

| Slides | a | f(n) | nᵖ | Master theorem comparison | Growth |
| --- | --- | --- | --- | --- | --- |
| 18–19 | 2 | 8n | n | Case 2. Each internal level costs 8n. | Θ(n log n) |
| 20–21 | 3 | n log n | n^(log₂ 3) | Case 1. Since log n = O(√n), f(n) = O(n^(p − ε)) for ε = log₂ 3 − 3/2 > 0. | Θ(n^(log₂ 3)) |
| 22–23 | 3 | 2n² | n^(log₂ 3) | Case 3. Take ε = 2 − log₂ 3 > 0, so f(n) = 2n^(p + ε). Regularity holds because 3f(n/2) = (3/4)f(n), giving c = 3/4 < 1. | Θ(n²) |
| 24–25 | 4 | 16n² + 5n | n² | Case 2. The quadratic part costs 16n² per level and the linear terms sum to 5n(n − 1). | Θ(n² log n) |

On slides 26–27, T(n) = 2T(n − 1) + 1 decreases the argument by one, so no fixed divisor b > 1 fits the master theorem. Adding one to both sides gives T(n) + 1 = 2(T(n − 1) + 1), hence T(n) = 2ⁿ − 1 = Θ(2ⁿ).

## Reproduce the finite checks

Run `python3 -B Practice/check_recitation.py -v` from this directory. The generator streams the slide sequence in constant auxiliary space. It visits adjacent pairs from (n − 1, n) down to (4, 5), performs the four base exchanges, then retraces the adjacent pairs in reverse. For n = 4 only the base exchanges run. Tests compare the exact order with the inductive construction for sizes 4–128 and count all 199,996 exchanges for 100,000 servers.

The simulator checks each server’s final data and the exchange count for sizes 4–128. For the four halving recurrences it compares direct evaluation with the sum of all levels for n = 2¹ through 2²⁰. It checks the last closed form for n = 2–128. These examples check arithmetic and implementation. The arguments above establish the general results.

## Additional practice for gaps in the archive

A second inventory of this folder, including the CS521 Edmond subfolder, slide text, speaker notes and embedded-file listings, found no separate assessment prompts. The [practice sequence](Practice/PRACTICE.md) supplies a new warm-up, assignment, midterm, final and [programming project](Practice/practice_project.py) with worked answers. These are independent exercises derived from the recitation. Historical completion remains unknown.

All thirteen checks passed with `python3 -B Practice/check_recitation.py -v` and `python3 -B Practice/test_practice.py -v`. The [project tests](Practice/test_practice.py) also check exact minimum calls for one through five servers and a round-efficient alternative for power-of-two sizes.
