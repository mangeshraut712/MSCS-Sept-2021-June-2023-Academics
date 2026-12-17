# CS 543 · Operating systems coursework

[Original course folder](../../../archive/Winter%202023/CS543/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

[Course overview](../README.md) · [Problem set 1](written.md#problem-set-1) · [Problem set 2](written.md#problem-set-2) · [Midterm](written.md#midterm) · [Final](written.md#final) · [Project notes](#project-notes)

These five Winter 2023 assignments change the Inferno interpreter, allocator and PC kernel. The published versions include later fixes and tests. The [worked solutions](written.md) revisit the calculations and show where simple implementations fail.

## Run the checks

From this directory with Python 3.10+, a C11 compiler named `cc` and POSIX threads, run the following offline checks. The verifier also works by absolute path from another directory. It uses the [controller](../exam_controller.c) and [Python examples](../test_written.py) in the parent lab.

```sh
python3 verify.py
```

The [test runner](integration/host_checks.py) extracts C additions from the patches and compiles them with [host definitions](integration/host_checks.c) in a temporary directory. It translates Inferno unsigned print formats and array initializers to C11. The default A3 test supplies its own block links. To apply all five patch files against a local Git repository containing [Inferno revision 36616fe](https://github.com/inferno-os/inferno-os/tree/36616fe590c21a8d04981dcce15db66639f7bbd7) and also test its real free tree, run the first command below. The second runs the portable C subset with Clang or GCC sanitizers.

```sh
python3 verify.py --source /path/to/inferno-os
python3 integration/host_checks.py --sanitize
```

The source option reads the pinned blobs with Git and works on temporary copies. The exact 2023 course distribution is unknown. The zero-context patches use `git apply --unidiff-zero` against this revision, with whitespace normalized. Each assignment starts from that revision independently. A2 already includes A1's reporting changes. To build A2, place [quantum.h](A2/quantum.h) beside the two patched files in `emu/port`. The mirror excerpt omits device registration and the course skeleton. No disk images, course handouts or private recordings are required for these checks.

## Project notes

### A1 · When was the kernel built?

[Interpreter patch](A1/dis.c.patch) · [Hosted build transcript](integration/build.txt)

The verbose startup path reads the runtime owner and the kernel's build epoch. For 1,797,501,810 elapsed seconds, divide by 3,600 and take the result modulo 24 for hours. The minute and second fields wrap at 60. This gives 10:03:30 UTC. Recompiling a single file at a different time would make a compiler timestamp misleading.

### A2 · What happens to a process that consumes its slice?

[Scheduler](A2/dis.c.patch) · [Process control](A2/devprog.c.patch) · [Limbo counter](A2/test1.b) · [Limbo workload](integration/check.b)

A child inherits the parent's quantum. The control file accepts values from 1 through 9,000. After a full slice, a process still at the head receives half its quantum again, rounded up and capped. The sequence 1 → 2 → 3 → 5 shows why rounding matters. A lone runnable process can grow too. A process that lost the head must leave the new head alone.

The host test exercises every legal starting value, queue rotation and invalid control arguments. The saved interpreter run rejected 0, −1, 9001, 3x and 4294967297. The counter prints after each 100 million iterations and runs indefinitely. The original test stopped it after observing 1.

### A3 · Can the cache keep pointing at a removed block?

[Allocator](A3/alloc.c.patch)

The eight slots index powers of two from 32 through 4,096 bytes after overhead and alignment. A rounded size of 96 has no slot. Removing a cached block promotes another block from its equal-size ring or clears the slot. Coalescing also removes blocks, so invalidation belongs in the shared removal path.

The source-backed test checks parent links, order, ring membership and all cache slots after each of 20,000 changes. In the saved build, four workers returned 4 × Σ(i mod 251) for i from 0 through 2,999, or 1,494,264, both before and after the change. That comparison leaves any speedup unmeasured.

### A4 · Which keys change when the layout switches?

[Keyboard patch](A4/kbd.c.patch) · [PC console](integration/pc.txt)

Ctrl+Alt+backslash swaps both keyboard tables. The host test samples ordinary and shifted codes across all three letter rows. The archived virtual PS/2 test produced `aoeuAOEU fgcrl IDHTN xbm` under Dvorak and `asdfASDF` after switching back. The host check alone cannot exercise the interrupt path or modifier state.

### A5 · What survives a rebind or failed write?

[Mirror implementation](A5/mirror.inc) · [Extended PC console](integration/extended.txt)

The driver accepts `bind file1 file2` through `#K/skelctl`. A read from `#K/skeldata` tries the first file and falls back on error. A write opens both members and checks equal lengths before touching either one. The saved QEMU run tested missing members, duplicates, unequal lengths, successful writes and recovery through rebinding.

Each operation acquires a reference to one pair before releasing the spin lock. A rebind can publish another pair while the old one remains alive. The host test performs 20,000 rebinds and 40,000 snapshots while retaining the first pair. It checks lifetime, leaving overlapping writes to external coordination. Two names may alias one file. A failure after the first write can still leave the files different because there is no recovery journal.

## Evidence and limits

The saved runs come from a December 2026 rebuild using a Linux/386 hosted interpreter for A1–A3 and a standalone PC kernel in QEMU for A4–A5. Guest process numbers were removed from the hosted transcript. [Checksums](integration/results.sha256) cover the published logs. The verifier checks those logs, the arithmetic, five written models and 18,441 controller byte ranges. It does not rebuild the OS, boot a guest or access physical devices.
