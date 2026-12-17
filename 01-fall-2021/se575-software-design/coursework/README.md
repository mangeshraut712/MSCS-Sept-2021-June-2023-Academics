# Software design coursework

[Original course folder](../../../archive/Fall%202021/SD/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

The 68 Java files in A1–A8, final and practice and five class diagrams match the local archive byte for byte. Folder names omit personal identifiers. The archive includes later fixes and review exercises, so these copies may differ from the original submissions.

## Run the checks

Use Python 3.8+ and a JDK 11+ with both `java` and `javac` on your path. From this folder run `python3 verify.py`, or pass the path to [verify.py](verify.py) from anywhere. The runner compiles each assignment separately because several use the same class names. Temporary directories hold all inputs and build products. The final tests need local loopback sockets and choose ports automatically.

## Compare the designs

A1–A6 build a keyword-in-context index. For example, two copies of `Zoo apple` produce two lines, `apple Zoo` followed by `Zoo apple`. Compare how each version moves data and signals completion.

| Code | Design and checks |
| --- | --- |
| [A1](A1/) | Direct calls from MasterControl. [Class diagram](A1/A1-UML.png) |
| [A2](A2/) | Observers receive shifts even if another listener detaches. [Class diagram](A2/A2-uml.png) |
| [A3](A3/) | A finish message releases the sorted index. [Practice exercise](practice/MidtermPractice.java) |
| [A4](A4/) | A mediator coordinates input, shifting, sorting and output. |
| [A5](A5/) | Concurrent filters exchange lines through queues. |
| [A6](A6/) | Three interchangeable pipes give [eight combinations](practice/PipeCheck.java). |
| [A7](A7/) | A [recursive walk](practice/TreeCheck.java) checks operand order in 21 expression trees. |
| [A8](A8/) | The calculator visitor must agree with the same walk. [Class diagram](A8/a8.png) |
| [Final](final/) | The [client](final/Client/client.png) reads a blank line to end each [server](final/Server/server.png) response. Tests exercise two simultaneous sessions, early disconnect, occupied port, keyboard EOF and exit. |
| [Practice](practice/) | Additional review fixtures for A2, A3, A6, A7, A8 and the final. The midterm exercise was created for review. |
| [Project exercise](project/PhotoCheck.java) | A new standalone adaptation of the Crime Investigation System photo check uses a generated JPEG. It verifies image dimensions, deletion, a repeated deletion and an untouched neighboring file. |

To try A3 from this folder, predict which spelling survives when the second line repeats the rotations in uppercase.

```sh
work=$(mktemp -d)
javac --release 11 -d "$work" A3/*.java practice/MidtermPractice.java
java -ea -cp "$work" MidtermPractice
```

## Local-only materials

The Swing application and its database remain in separate nested repositories with bundled dependencies and private material. The project exercise tests only the filesystem behavior. It does not run the original UI, database or printing. The integration harness, local patches and archive-specific scripts and notes stay local because they depend on those repositories, private paths or compiled artifacts. Compiled classes are omitted. No separate exam paper was available.
