# Software design coursework

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

Run `python3 -B check_coursework.py` from SD with Python 3 and a JDK 11 or newer. The [runner](check_coursework.py) reuses the [quarter tests](../verify.py), builds each assignment separately and keeps generated classes and test data in temporary directories. The local run used Temurin 21.0.6.

No week 0, midterm, separate final exam or assignment calendar was present here. The identifiers below follow the folder names. The checks establish observed behavior, not grading compliance.

| Submission | Local result |
| --- | --- |
| [A1](A1-student-mangesh-raut/) | Passed direct index construction and file checks. |
| [A2](A2-student-mangesh-raut/) | Observer pipeline produced the expected sorted shifts. |
| [A3](A3-student-mangesh-raut/) | Message pipeline passed, including empty input and blocked output after repair. |
| [A4](A4-student-mangesh-raut/) | Mediator generated the same index and passed file checks. |
| [A5](A5-student-mangesh-raut/) | Queue filters completed and correctly failed on blocked output after repair. |
| [A6](A6-student-mangesh-raut/) | Default list–queue–list pipeline passed the same checks after repair. |
| [A7](A7-student-mangesh-raut/) | Verified the subtraction root, addition child and numeric right operand of (6 + 4) − 2. |
| [A8](A8-student-mangesh-raut/) | Calculator visitor evaluated that tree to 8. |
| [Final](final-assignment-student-mangesh-raut/) | Real loopback server and two client sessions passed with rotations, blank input, repeated words, exit and EOF. |
| [Crime Investigation System](swing-check/README.md) | Earlier database-backed checks passed for the newer checkout and a patched temporary legacy copy. Both originally retained orphan images. Temporary builds with the photo patch now remove the matching JPEG, preserve a neighboring file and reject a stale deletion. Printing was untested. |

A1–A6 compare exact output for mixed-case sorting, duplicate lines, repeated words and empty input. Missing input and a directory named `kwic_output.txt` must both fail. Previously A3 hid the open error and dereferenced a null writer. A5 and A6 crashed in a worker but returned success. The corrected constructors report failure before any processing. The [source diff](Patches/output-errors.patch) preserves the original lines and can be reversed on a copy with `patch -R -p1 < output-errors.patch`.

See the [run instructions](README.md) for interactive examples. The Swing tests run separately and neither nested repository was edited.

## Archived class diagrams

Five class diagrams accompany the Java sources. [A1](A1-student-mangesh-raut/A1-UML.png) shows the calls coordinated by MasterControl. [A2](A2-student-mangesh-raut/A2-uml.png) adds Subject and Observer. [A8](A8-student-mangesh-raut/a8.png) shows the expression tree and visitor. The final has separate [client](final-assignment-student-mangesh-raut/Client/client.png) and [server](final-assignment-student-mangesh-raut/Server/server.png) diagrams. No corresponding diagrams were found here for A3–A7. The diagrams describe implementations and do not establish the assignment requirements.

The final folder contains three compiled clients. Inspection with `javap -c` shows the same four fixed titles in `Client.class` and `Client/Client.class`, while `bin/Client.class` prompts for interactive input. The [archived input check](check_archived_inputs.py) takes the four titles from the first file and checks 22 sorted rotations using the current server's line protocol. It does not execute the old object-stream client.

## Midterm practice created for this review

This is a new exercise based on A3. No archived midterm was found. Before running [MidtermPractice.java](practice/MidtermPractice.java), predict the first rotation of `red blue green`, when the alphabetizer publishes its output and which capitalization survives the second input `BLUE GREEN RED`. Explain whether a listener that detaches itself should affect the delivery already in progress.

```sh
work=$(mktemp -d) || exit 1
javac -d "$work" A3-student-mangesh-raut/*.java practice/MidtermPractice.java &&
java -ea -cp "$work" MidtermPractice
```

The one-shot listener receives `green red blue`. The alphabetizer waits for the finish message, then emits `blue green red`, `green red blue`, `red blue green` and one end marker. The case-insensitive set retains the first spelling. Previously the listener removed itself from the live list, so the alphabetizer missed the first shift and later emitted `GREEN RED BLUE`. A2 and A3 now dispatch to a snapshot of the listeners present when each event starts.

## Additional regression coverage

The [runner](check_coursework.py) also runs the practice exercise and these checks.

- A1–A6 compare 754 unique shifts against a separate Python rotation algorithm. With no rubric for whitespace, the chosen rule treats runs of Java whitespace as one separator and ignores blank lines. Before the change, a single blank line produced a blank index entry and a tab could join two words. The [A2 observer test](practice/ObserverCheck.java) covers self-removal. The [A6 pipe exercise](practice/PipeCheck.java) runs all eight list/queue combinations in separate JVMs.
- [A7 and A8](practice/TreeCheck.java) construct 21 nested trees for n from −10 to 10. A recursive walk computes n − (−4 + (3 − n)) = 2n + 1. A8 also compares the calculator visitor with the walk.
- The [final session test](practice/SessionCheck.java) keeps two loopback clients connected and interleaves messages, including a repeated phrase, a blank request and the next nonblank request. The final shifter now keeps rotations local to each line and stops at the first repeated rotation.

The [indexing changes](Patches/indexing.patch) preserve the affected source lines. No archived class files were rebuilt in place.

## Final assignment observer regression

The [session check](practice/SessionCheck.java) now attaches a listener while the first input line is being delivered. This previously threw `ConcurrentModificationException` in the server's Subject. As in A2 and A3, each event now goes to a snapshot of its listeners. The newly attached listener receives only the second line. The [reversible diff](Patches/final-observer.patch) preserves the previous implementation. This is an additional robustness check. The original assignment prompts and any separate exam papers remain unavailable.

## Incomplete final responses

The [client](final-assignment-student-mangesh-raut/Client/Client.java) now exits with an error if the server disconnects before sending the blank line that ends a response. Previously it printed any partial results and returned success. The [regression test](check_coursework.py) runs the real client against a temporary loopback listener that sends only one of two rotations and closes its output. The normal server checks also cover a blank response and clean EOF at the keyboard. See the [source diff](Patches/final-disconnect.patch).
