# Systems Basics coursework

[Original course folder](../../../archive/Spring%202022/CS%20503/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

Run `python3 -B verify.py` here or pass the full path to [verify.py](verify.py) from another directory. Use Python 3.9+, a POSIX system with `cc`, pthreads, named pipes and IPv4 loopback. The runner creates temporary files, builds fresh programs and uses a local server on an automatically assigned port. The Week 6 chat can execute commands from standard input. Use trusted input only. The test supplies fixed echo commands.

## From the reviewed Spring 2022 archive

These files match the local CS 503 sources byte for byte. Folder names have been shortened. The archive includes later corrections, so these copies do not establish what was submitted in 2022.

| Week | Source | Check |
| --- | --- | --- |
| 2 | [MIPS loop](Week2/a.asm) | Add 0 through 9 and print 45. A small interpreter checks this instruction subset with delayed branching disabled. It does not assemble machine code. |
| 3 | [Digit cubes](Week3/hw3.c) | Search through 999 inclusive. The matches are 153, 370, 371 and 407. |
| 4 | [Exponential series](Week4/etox.c) | Build each term from the prior term to avoid integer factorial overflow. Reject a negative degree. |
| 5 | [File reader](Week5/file.c) | Read all 256 byte values twice and handle filenames containing spaces. |
| 6 | [Two-process chat](Week6/chat.c) | Exchange lines over two named pipes and distinguish local output from forwarded output. |
| 7 | [Shared parser](Week7/shell_args.h) | Split a pipeline and reject output redirection on the wrong stage. |
| 9 | [Threaded counter](Week9/Threads.c) | Combine 1,024 and 5 bytes and detect a missing input. |
| Final | [Parallel sum](Final/thread0.c) | Partition by consecutive integer boundaries. Check uneven slices and more workers than entries. |

## Adapted projects and practice

- [Week 8](Week8/collect.c) preserves the child notification and collection functions from the reviewed shell. A new driver exercises the Week 7 parser and waits for a child that exits with status 7. Full shell scaffolding, the reference solution and assembly examples of uncertain ownership are omitted.
- [Week 9 chat client](Week9/project9.c) uses loopback exclusively. The course server address and address argument were removed. The verifier sets the port at compile time and checks traffic in both directions.
- [Early practice](practice/early.c), [midterm practice](practice/midterm.py) and [final signal experiment](Final/signal_review.c) are unchanged review supplements. The midterm exercises independently check digit cubes, 25 polynomial evaluations and binary file handling. They were created for study. No original midterm was identified.
- The signal experiment compares a blocked burst with four individually consumed signals. On the tested system, duplicate pending signals of the same type coalesced, yielding two deliveries in the burst.
