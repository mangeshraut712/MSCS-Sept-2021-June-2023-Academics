# Fall 2021 · Software design

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Patches](Patches/)

From Academics, run `./run-coursework --course "SD"`.

[Assignment results and regression checks](COURSEWORK.md)

Compile each Java assignment separately. Several folders define classes with identical names in the default package.

| Assignments | What to compare |
| --- | --- |
| [A1](A1-student-mangesh-raut/) | MasterControl reads lines, rotates words, sorts the results and writes a keyword-in-context index. |
| [A2](A2-student-mangesh-raut/) and [A3](A3-student-mangesh-raut/) | Trace observer notifications and the Message class added in A3. |
| [A4](A4-student-mangesh-raut/) | Follow each input line through the mediator to the circular shifter and alphabetizer. |
| [A5](A5-student-mangesh-raut/) and [A6](A6-student-mangesh-raut/) | Compare threaded filters using a queue with the interchangeable list and queue pipes in A6. |
| [A7](A7-student-mangesh-raut/) and [A8](A8-student-mangesh-raut/) | Explore arithmetic expression trees and the calculator visitor. These classes have no main method. |

## Run the indexer

From this folder, use a JDK with javac and java. This example builds A4 and keeps all generated files in a temporary directory. Substitute A1 through A6 to compare results.

```sh
work=$(mktemp -d) || exit 1
javac -d "$work" A4-student-mangesh-raut/*.java &&
(
  cd "$work" || exit 1
  printf 'red blue\n' > kwic.txt
  java MasterControl && cat kwic_output.txt
)
```

Expect two lines, `blue red` followed by `red blue`. The program reads kwic.txt and replaces kwic_output.txt in the working directory.

## Final assignment

The [server](final-assignment-student-mangesh-raut/Server/) builds a separate index for each line from the [client](final-assignment-student-mangesh-raut/Client/). A blank line ends the response. Recompile from source with JDK 11 or later. The archived class files predate these fixes.

```sh
work=$(mktemp -d) || exit 1
javac -d "$work" final-assignment-student-mangesh-raut/*/*.java
echo "$work"
java -cp "$work" Server
```

In a second terminal, replace the example directory below with the path printed above.

```sh
java -cp "/path/to/build" Client
```

Enter `red blue`, then `Ada`, then `exit`. Expect two shifts for the first request and only `Ada` for the second. Stop the server with Ctrl+C. Both programs use loopback and port 12345 by default. To use a different port, pass the same number after each class name.

The Crime Investigation System folders have independent Git histories and are outside this build.

Run the [separate Swing integration check](swing-check/README.md) against a temporary MySQL database using the supplied dump.
