# CS 521 · Summer 2022 coursework

[Original course folder](../../../archive/Summer%202022/CS521/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

[Course guide](../README.md) · [Worked review](review.md) · [Verification code](verify.py)

A preorder walk visits each node once. Reconstructing a tree from that walk can take quadratic time if each recursive call searches for the next split. Start with the [original argument](hw3.md), then follow the [linear reconstruction](review.md#homework-3) on a decreasing sequence.

| Topic | Surviving 2022 work | Later solutions and practice |
| --- | --- | --- |
| HW1 · Growth and induction | Prompts only | [Six worked answers](review.md#homework-1) |
| HW2 · Partitioning and selection | Prompts only | [Algorithms and bounds](review.md#homework-2) |
| HW3 · Trees and graphs | [BST reasoning](hw3.md) | [Stack invariants, degrees and cycles](review.md#homework-3) |
| HW4 · Weighted graphs | [Tree costs and distance labels](hw4.md) | [Proofs and diagram checks](review.md#homework-4) |
| Final | [Recurrences, comparisons, tree counts and paths](final.md) | [Review of all five parts](review.md#final) |
| Midterm practice | No midterm located | [Four new exercises with solutions](MIDTERM-PRACTICE.md) |

## Sources and omissions

The excerpts come from answer sections in the Summer 2022 TeX files. Source filenames and inclusive line numbers accompany the text. Trailing whitespace is removed. The archive alone cannot establish authorship of every passage. These selections omit instructor questions, cover pages, identifiers, graphics, third-party listings and passages with unclear attribution, including the HW3 degree and cycle discussions and final compilation and majority examples. The original files and compiled PDFs stay private.

The later review adapts COURSEWORK.md. The practice set comes from MIDTERM-PRACTICE.md. The verifier combines the later Python checks with the corrected Java tests from check_listings.py. It reuses [practice.py](../practice.py) and [HeavyHitters.java](../HeavyHitters.java). The historical listings, their replay tools and a matrix helper used only by the omitted C driver are excluded.

## Run the checks

From this directory, run either command. From elsewhere, replace `verify.py` with its path.

```sh
python3 -B verify.py
python3 -B verify.py --java
```

The first command tests the review algorithms with Python's standard library. The second also uses a JDK to compile in a temporary directory and run nine heavy-hitter cases. These finite checks exercise later implementations. They do not validate the historical answers or prove asymptotic bounds.
