# CS 503 local review

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

Run `python3 -B verify.py` with a POSIX C compiler and loopback port 2020 available. The [C checks](verify.py) build in a temporary directory. Run `python3 Week2/check_mips.py /path/to/Mars.jar` separately. Both passed. No Week 0, Week 1 or separately named midterm was present.

| Assignment | Fresh results |
| --- | --- |
| [Week 2](Week2/) | Nine MARS cases across four files passed, including countdown, arithmetic and sum boundaries. |
| [Week 3](Week3/) | Included 999 in the three-digit search. Results were 153, 370, 371 and 407. |
| [Week 4](Week4/) | The series at x = 1 with n = 20 returned 2.7182818285. Negative n failed as expected. |
| [Week 5](Week5/) | Read the full byte range twice through a spaced filename. A missing file produced a failure. |
| [Week 6](Week6/) | Two chat instances exchanged messages over named pipes. The corrected chat processes each line separately. One batch verified a local command, redirected command output and a 256-byte message. |
| [Week 7](Week7/) | Both the submitted and reference shells ran a pipeline with file redirection. Fixed tab parsing and final commands without a newline in the student version. |
| [Week 8](Week8/) | Passed the same pipeline and corrected tab and end-of-input cases. A FIFO handshake verified that both Week 7 and 8 shells start the next command while a background reader or pipeline waits for its writer. Output redirection uses O_WRONLY so a FIFO writer waits for its reader. Opening both ends in the writer could lose the payload if it exited first. The test checks ordering without a timing threshold. |
| [Week 9](Week9/) | Threads counted 16,384 bytes and detected a missing file. The chat client now flushes received text. A loopback TCP peer verified both directions. The original remote endpoint was unused. |
| [Final](Final/) | Ten runs of the 16-thread sum returned 523,776. |

The Week 2, 4, 6 and final Word documents opened for text extraction. Embedded examples and written answers were not individually graded. Shell checks cover the course examples, with no claim of full POSIX syntax support.

## Notes on the archived answers

- Week 2. MIPS `.data` can contain writable variables. The directive `.asciiz` emits a string and a terminating zero byte. Reserve a buffer with `.space` if the program will read longer input. In Q2(b), service 4 prints the prompt addressed by `$a0`. Service 5 reads an integer into `$v0`. Save that value before loading the next service code.
- Week 4. Open the manual with `man ls`. Use `ls -lh` to display readable sizes. To create both unusual filenames in the example, use `touch ./-bigfile- 'chili&beans'`. The path prefix keeps the leading dash out of option parsing and the quotes preserve the ampersand.
- Week 6. For 8.13 the two lines attributed to the parent retain their order, so the archived claim that any sequence is possible is too broad. Under the stated grouping, the child’s line can appear before, between or after the two parent lines if there is no synchronization and each line is written separately. The original Part 1 program listings are missing, so the exact schedules and counts cannot be verified.
- Weeks 7–8. Use whitespace around `<`, `>` and `|`. The [shared parser](shell_args.h) handles one pipe and one input and output filename each. For a pipeline, place input redirection on the left and output redirection on the right. Both student shells reject redirection on the opposite stage before opening any files. The regression test checks that an existing output file survives and the next valid pipeline succeeds. Both student shells rejected incomplete pipelines, missing filenames and duplicate output redirects, then wrote successfully to a 150-character filename. A missing executable now reports its own path on standard error and exits the child with status 127. Six checks across both shells confirmed that a failed standalone command or either failed pipeline stage leaves redirected data free of prompts and diagnostics. The [source diff](practice/shell-review.patch) can be reversed with `patch -R -p0 < practice/shell-review.patch` in a copy of this directory to recover both pre-review sources.

## Evidence in the original submissions

The four Word packages contain no embedded review comments. The six screenshots are all in Weeks 2 and 4.

- [Week 2](Week2/student_HW2_Project_1%20%20.docx). The QtSpim screenshots show the simulator state, two zero results for the addition and subtraction example, the countdown from 10 through 0, and a final result of 45. The screenshot does not establish the operands for the two zeros.
- [Week 4](Week4/HW-4-Assignment-3-UNIX%20%20.docx). The screenshots show filesystem capacity and the GDB documentation page. The 22% figure from `df -H ~/` describes the filesystem containing the home directory. It cannot establish personal quota usage. The Part 1-c permission table requires exact modes. In order from pp1 through pp9 these are `777 775 755 500 440 644 444 666 700`. For example, `chmod u+rwx pp9` on a file starting at 644 leaves 744. Use `chmod 700 pp9` to revoke group and other access. In Part 1-d each `>` truncates output.2 before the next command writes. Using `>>` after the first command preserves earlier output in output.3.
- [Week 6](Week6/student-HW-6-Project-5-Basic-Processes.docx). Part 1 records four, eight and three greetings for 8.11, 8.12 and 8.14 respectively, plus a counter of two for 8.16. These are reported answers only. There are no images, attached files or linked source listings in this document. Part 2 contains the chat source and a transcript from both peers. The Week 4 directory listing mentions a third-edition systems textbook, but the PDF is absent from this course folder.

## Supplemental practice created during review

These exercises use the archive as a starting point. The labels describe a possible study sequence. No early-week handouts, standalone midterm or separate capstone brief were found. Run `python3 -B verify.py` from this directory to repeat all exercises in the temporary build.

- **Week 0.** Compile [early.c](practice/early.c) and predict its output for 9. The loop adds 1 through 9, summing to 45. Compare [the MIPS loop](Week2/student_HW2_Project_1%20%20/a.asm), which includes 0 and stops before 10. Both produce the same sum. The C check also rejects nonnumeric input.
- **Week 1.** Find the last safe positive input for the signed 32-bit sum in [nsum.asm](Week2/nsum.asm). Pairing opposite ends gives n(n+1)/2. At 65,535 this is 2,147,450,880. At 65,536 it reaches 2,147,516,416 and exceeds 2,147,483,647. The practice program uses a wider input type and rejects the larger value before adding. Negative counts give an empty sum.
- **Midterm.** The [worked checks](practice/midterm.py) independently enumerate three-digit values using their decimal strings. For example 1³ + 5³ + 3³ = 153. They also compare 25 Taylor polynomials with explicit factorial sums, including x = −2 and n = 2 where 1 − 2 + 2 = 1. A two-file test checks that NUL and byte 255 survive before a second spaced filename is read. EOF at the second prompt must fail.
- **Integration project.** Combine the Week 7 or 8 shell with the Week 9 threaded byte counter. The runner creates a 1,024-byte file and a five-byte file, then runs `./Threads left right | /usr/bin/tr a-z A-Z > counted` in both shells. Each produced `COUNT=1029`. Both student shells now stop a command when opening its redirected input fails. The next command still runs. The course reference shell was preserved.

## Final review

The [archived document](Final/Raut%20Mangesh.docx) includes two problems. The following checks are supplemental and preserve its text.

1. **Signal delivery.** A positive parent PID targets that process alone. The installed handlers let the parent handle these signals and continue. A separate call to `kill(parent, 0)` checks existence and permission without delivering a signal. Installing two handlers does not determine the delivery count. Standard signals of the same type can coalesce while pending. The [controlled experiment](Final/signal_review.c) blocks both user signals in its own process, raises each twice and consumes them with sigwait. On this host the burst produced two deliveries. Waiting after each raise produced four. This illustrates two schedules without relying on the timing of the document's fork and sleep. An ordinary shared integer increment in asynchronous handlers is also unreliable.
2. **Parallel sum.** The document initializes only 100 entries and indexes five thread IDs in an array of four. The [working program](Final/thread0.c) allocates one argument and ID per worker. Worker i sums the half-open interval from floor(iL/T) to floor((i+1)L/T). Each upper bound is the next lower bound, so all L indices are covered exactly once. The main thread joins before combining partial sums. With 16 workers, lengths 100, 1,024 and 1,025 produced 4,950, 523,776 and 524,800. The runner also verified three entries across eight workers and eleven entries with one worker.
