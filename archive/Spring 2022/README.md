# Spring 2022

[All quarters](../README.md)

## Assignment reviews

[CS 501](CS%20501/COURSEWORK.md) · [CS 503](CS%20503/COURSEWORK.md) · [INFO 648](INFO%20648/COURSEWORK.md)

## Course guides

| Course | Where to start |
| --- | --- |
| [CS 501](CS%20501/README.md) | Run Java labs, dice simulations and the hotel application. |
| [CS 503](CS%20503/README.md) | Trace MIPS, C file operations, processes and threads. |
| [INFO 648](INFO%20648/README.md) | Find the healthcare dataset review, briefing paper and team presentation. |

## Checks with archived inputs

- CS 501 reproduced all 18 power values from the six archived rows of `Proj1Final/ExponentResults.txt`. Both the saved and freshly computed timing averages agree with the integer means of their respective runs. Execution times depend on the machine.
- CS 503’s Week 9 threaded reader counted 166,487,803 bytes across the recovered Winter and Summer CSV files. This agrees with the independent byte counts of 478,065 and 166,009,738.

## Repeat the local checks

From Academics, run `./run-coursework --quarter "Spring 2022"`. This includes the [archived power comparison](CS%20501/check_archived_powers.py), which compiles in a temporary directory. A run from the original assignment directory would overwrite the saved timings.

The separate MIPS check uses the local simulator on this Mac. Run from Academics with Java available.

```sh
python3 -B "Spring 2022/CS 503/Week2/check_mips.py" "$HOME/.local/share/drexel-coursework/tools/Mars.jar"
```
