# CS 504 · Winter 2022

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

From Academics, run `./run-coursework --course "CS 504"`.

## Follow the design changes

- A1–A4 implement keyword-in-context indexing. Trace `MasterControl` from input through circular shifts and alphabetization to output. A2 introduces wrappers, A3 separates file and console implementations, and A4 introduces factories.
- A5–A8 model aggressive and defensive warriors. In A7, inspect the armor and strength decorators. In A8, follow `Combat.duel` into the combat states.
- The [UML folder](UML/) includes design sketches. Build each sketch independently. In the early midterm, the statistics interface is package-private to match the archived wrapper filename.

## Run the A1 indexer

From this folder with a JDK and POSIX shell, compile just A1. Later assignments reuse class names. The program reads and writes fixed filenames in its working directory, so use a temporary directory for both.

```sh
out=$(mktemp -d)
javac -d "$out" A1-*/*.java
printf 'blue sky\n' > "$out/kwic.txt"
(cd "$out" && java MasterControl && cat kwic_output.txt)
```

Expect two lines in order, `blue sky` and `sky blue`. Try a third word to get three rotations. A1–A4 skip blank lines and treat consecutive spaces and tabs as one word separator.

## Run the cookie vending demo

```sh
out=$(mktemp -d)
javac -d "$out" UML/Final/*.java
printf 'regular\nraisins\ncircle\n0,0,0,0,2,0\n' | java -cp "$out" CookieVendingMachine
```

The price comes from the amounts in the existing base, contents and shape classes. The demo takes one of each. I chose comma-separated counts of pennies, nickels, dimes, quarters, one-dollar bills and five-dollar bills for input. This example gives $0.50 change on a $1.50 order. An underpayment returns the deposit. Sales are kept only in memory.

If input ends early or you choose an unknown shape, the program writes an error to standard error and exits with status 1 without dispensing a cookie.

## What was exercised

- Compiled A1–A8 independently. Checked six sorted rotations using file input for A1, console input for A2 and both routes for A3–A4. Checked builder defaults in A5–A8, stacked decorators in A7–A8 and both duel outcomes in A8.
- Compiled each UML folder and ran the four Corporation entry points. The statistics wrappers print to the console. The later midterm demo uses the three sample employees, adding the supplied bonus for the base employee and retaining the subclass calculations.
- Tested exact payment, refund and change in the vending demo. The machine starts each order waiting for payment, then dispenses or returns the deposit. The administrator can export the three receipt fields with a single-character separator. [CookieChecks](UML/Final/CookieChecks.java) tests three consecutive orders, receipt copies and tab-separated output.
- The early midterm uses the supplied salary plus bonus. The later variant keeps its role-specific formulas. The original no-argument sorting strategy returned null and had no data input. Strategies now accept a list of amounts and return an ascending copy. The five independently compiled UML exercises each include their own sorting helper. The first three demos now report on five fictional records per demo. See [the reconstruction notes](COURSEWORK.md) for the test data and expected output.

## Repeat the UML checks

Run this from the course directory with JDK 17 or later. [SortChecks](UML/SortChecks.java) compares each algorithm against Java’s sorted result for 65 seeded input lengths, including repeated and negative values.

```sh
out=$(mktemp -d)
for d in 1 2 3 midterm midtermfinal; do
  javac -d "$out/$d" "UML/$d/"*.java UML/SortChecks.java &&
    java -ea -cp "$out/$d" SortChecks || exit 1
done
javac -d "$out/final" UML/Final/*.java && java -ea -cp "$out/final" CookieChecks
```

For the full assignment suite, see [coursework checks](COURSEWORK.md) and run `python3 -B verify.py`.
