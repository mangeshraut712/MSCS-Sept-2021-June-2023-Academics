# CS 503 · Spring 2022

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

From Academics, run `./run-coursework --course "CS 503"`.

[Assignment results and local checks](COURSEWORK.md)

Week 2 uses MIPS assembly and simulator syscalls. Weeks 3 and 4 cover numerical C exercises, including sums of cubes and a series approximation for the exponential function. Weeks 5–8 cover files, processes and shell behavior. Week 9 and the final include threading examples.

## Repeat the MIPS checks

Run `python3 Week2/check_mips.py /path/to/Mars4_5.jar` from this course directory, substituting your local MARS JAR path. Nine MARS cases passed across all four assembly files, including the corrected nsum bounds.

## Read a file twice

From this directory, use a POSIX shell and a C compiler. Build a fresh executable outside the archive. The existing `Week5/file` binary can differ from the current source.

```sh
out=$(mktemp -d)
cc -std=c11 -Wall -Wextra -pedantic Week5/file.c -o "$out/reader"
printf 'data.txt\n' | (cd Week5 && "$out/reader" data.txt)
```

The command-line argument selects the first file. The program then lists local `.txt` entries and prompts for another filename. The example supplies the same filename twice. Directory listing order may vary. For an interactive run omit the pipe and enter a filename on one line, including any spaces.

Compile the later shell exercises individually because they have separate entry points. Use a disposable working directory for shell experiments, since commands run on the host.

## Build and verification notes

The student shells share [shell_args.h](shell_args.h) for parsing. The local `csapp.h` supplies the small set of POSIX wrappers used by Weeks 7 and 8. Add `-I.` when building from this directory. Use `-pthread` for Week 9 and the final.

```sh
out=$(mktemp -d)
cc -std=gnu11 -I. Week7/shellex.c -o "$out/shell"
printf '/bin/echo hello | /usr/bin/tr a-z A-Z\nquit\n' | (cd "$out" && ./shell)
cc -pthread Final/thread0.c -o "$out/sum"
"$out/sum"
```

The ten original C programs and two additional exercises compiled and ran in temporary directories. The Week 7 reference solution has an unused local variable warning.

| Exercise | Check |
| --- | --- |
| Weeks 3–4 | Matched 153, 370, 371 and 407. Checked the exponential series at x = 1 with n = 20. |
| Week 5 | Read bytes 0–255, paths with spaces, missing files and end of input. |
| Week 6 | Exchanged text between two local processes using named pipes chatpipe1 and chatpipe2. |
| Weeks 7–8 | Ran an uppercase conversion pipeline with output and input redirection in all three shells. Background job timing and invalid shell syntax were not exhaustively tested. |
| Week 9 | Repeated the two-file count on 16,384 bytes. Tested project9 with a temporary local TCP peer at 127.0.0.1 on port 2020. The optional second argument selects a server IPv4 address. Omitting it uses the original course endpoint, which was not contacted. |
| Final | Verified 16 threads sum the numbers from 0 through 1023 to 523,776 over ten runs. |
