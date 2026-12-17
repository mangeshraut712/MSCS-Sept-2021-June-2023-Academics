# CS 521 · Data Structures and Algorithms 1

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Handouts](Handouts/)

From Academics, run `./run-coursework --course "CS521"`.

[Worked solutions, corrections and verification](COURSEWORK.md)

| Source | Topics |
| --- | --- |
| [Homework 1](Handouts/CS_521_hw1_2022.tex) | Induction and asymptotic bounds |
| [Homework 2](Handouts/CS_521_hw2_2022.tex) | Quicksort and partitioning |
| [Homework 3](Handouts/CS_521_hw3_2022.tex) | Tree traversals, directed graphs and cycle detection |
| [Homework 4](Handouts/CS_521_hw4_2022.tex) | Minimum spanning trees and shortest paths |
| [Final](Handouts/CS_521_Final_2022.tex) | Recurrences, growth rates, arrays and graphs |

## Build the reading copies

With Python 3 and Tectonic on your path, run `python3 build.py` here. Tectonic may fetch missing TeX packages on the first run. The [build helper](build.py) stages temporary copies and writes five PDFs to `build/`. A subsequent run replaces those PDFs.

The helper repairs TeX syntax in exponents, references and code listings. It wraps long lines and renders the university name in the last HW4 citation in English. The original sources retain their exact wording. A successful build checks typesetting only.

## Two points to revisit in the final

- For the recurrence with four subproblems of size n/4 and work 4n + 4, every non-leaf level costs order n. There are order log n levels, so the total is Θ(n log n). The archived linear bound misses this factor.
- The heavy-hitter question includes equality at n/2. For input `[1, 1, 2, 2]`, both values qualify. A strict majority test misses both. After sorting, count each run, including the last, and retain each value whose count doubled is at least n.
