# CS 502 · Winter 2022

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Papers](Papers/)

From Academics, run `./run-coursework --course "CS 502"`.

[Coursework checks and corrections](COURSEWORK.md)

| Homework | Where to start |
| --- | --- |
| 3–4 | Assembly programs and written answers |
| 5–6 | Exponentiation timings, linear search and reflections |
| 7 | Bubble, insertion, merge and quicksort with a results workbook |
| 8 | Queue implementation and Josephus elimination |
| 9 | Binary search tree, traversal tests and written analysis |
| 10 | Heap sort and its results workbook |

## Trace a queue

From this directory with a JDK and a POSIX shell, compile the exercise and run its two entry points.

```sh
out=$(mktemp -d)
javac -d "$out" student_homework8/*.java
java -cp "$out" queueTests
printf '5\n2\n' | java -cp "$out" Josephus
```

The queue test prints expected and actual values for manual comparison. Look for 0 through 9 in dequeue order. The second example starts with five people numbered 0 through 4 and eliminates every second person, giving `1 3 0 4 2`. Enter a nonnegative integer for the number of people and a positive integer for the step. Zero people gives an empty order. Missing or invalid inputs produce a diagnostic on standard error before elimination begins.

Compile other homework folders separately. Homework 5 has two timing variants, `exponentTimings` and `exponentTimings1`. Compare their computed powers before interpreting machine-dependent timings.

## Verification scope

Run `python3 -B verify.py` with JDK 21. The runner models seven assembly programs and compiles the Java exercises with their tests in a temporary directory. It compares four power methods with `BigInteger.pow` for bases −3 through 3 and exponents 0–30, and five sorts with `Arrays.sort` for lengths 0–100. It also checks search termination, queue order, Josephus input handling, tree operations and heap behavior. See [supplemental practice](practice/README.md) for additional exercises. The historical timing workbooks and written solutions were preserved.
