# CS 501 programming coursework

[Original course folder](../../../archive/Spring%202022/CS%20501/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

The labs progress from arithmetic to linked structures. Try [Week 6](Week6/lab/) to see how a simulation can be checked even when its output changes on every run. The program rolls two dice 100 times. Each roll adds one star to the row for its sum. The verifier counts each sum independently and checks every row.

## Run the collection

Use Python 3.10+ and a JDK with both java and javac on PATH. Tested with JDK 21. From this directory run the following command, or pass Python the full path to [verify.py](verify.py) from elsewhere.

```sh
python3 verify.py
```

The script compiles in temporary directories and runs 47 Java cases, the Week 0 self-check and the Project 1 output comparison. The midterm and Week 4 each define Driver, so compile them separately. To run just the dice lab or the hotel menu from this directory, use a POSIX shell.

```sh
out=$(mktemp -d)
javac -d "$out" Week6/lab/*.java
java -cp "$out" RandomArrayTester
javac -d "$out" project2/*.java project2/advancedhotelsimulation/*/*.java
printf '1 1 2 6 2 0 1 3 6 3\n' | java -cp "$out" AdvancedHotelSimulation
```

The menu example books a room, adds a meal, visits the wash menu and returns to check out. Look for **Total 1030**. The booking persists across menus within the same process.

## Source guide

| Folder | Exercise and scope |
| --- | --- |
| [Week 0](Week0/) | Later Python warm-up with 1,024 number conversions. No Java file was available. |
| [Week 1](Week1/) | Paint quantities and calorie estimates |
| [Week 2](Week2/) | Initials with a random suffix and three-score statistics |
| [Week 3](Week3/) | Wall area and two-way binary conversion |
| [Week 4](Week4/) | Filter ingredients by type |
| [Week 5](Week5/) | Store inventory and a truck loading exercise with reconstructed Truck and Pallet classes |
| [Midterm](midterm/) | Select board games, including mixed-case and no-match inputs |
| [Week 6](Week6/) | Dice histograms and array practice |
| [Week 7](Week7/) | Instrument and currency subclasses |
| [Week 8](Week8/) | Temperatures with repeated endpoints, sorting and search |
| [Week 9](Week9/) | Sorted doubly linked list, queues and history |
| [Project 1](project1/) | Early and later exponent programs. The verifier checks saved and regenerated powers and arithmetic means. Timing values vary. Run the later program in a scratch directory because it writes ExponentResults.txt. |
| [Project 2](project2/) | Archived combined launcher with two new, smaller service implementations |
| [Final](final/) | Contact, Physical and Digital classes. The verifier constructs fictional objects and checks updated names, contact fields and addresses. |
| [Extra practice](practice/) | Later exercises including recipe validation, dice, temperature ranges and linked lists. Compile alongside the weekly Java files. |

## What was preserved

Of 39 Java files, 32 match the reviewed local archive byte for byte. That archive includes later improvements such as the contact constructor fix and reconstructed meeting exercises in Weeks 6–9. A matching copy does not establish what was submitted in 2022. Four files use fictional names in place of the archived examples (TruckTester, Meeting7, CreateDoublyLinkedList and Game). Three files are new for this edition, the local Fuelable contract and both Project 2 service classes.

The Project 2 service sources had uncertain provenance. This edition keeps the combined menu and demonstrates one room, one meal and one wash card. Ten paid washes earn one free wash. The full room inventory, account system, stored records and original service implementations are omitted. Tests exercise only the included version.

Instructor examples including the word puzzle and café, worksheets, exam prompts, personal records, compiled binaries and editor files are excluded. The verification scripts are adapted from the local course checks.
