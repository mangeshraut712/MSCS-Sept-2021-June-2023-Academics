# CS 543 · Operating systems

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

[Written work](Written%20work/)

From Academics, run `./run-coursework --course "CS543"`.

Run `../../run-coursework --course CS543` from this directory for the offline checks. They verify the four Word files, 21 SHA-256 digests, arithmetic and three saved transcripts. They also run five Python examples and compile the [controller model](exam_controller.c) in a temporary directory using a C11 compiler (`cc`). The [host regression checks](integration/host_checks.py) also compile selected A2, A3 and A5 routines directly from the assignments. Add `--extended` to boot the cached A4–A5 kernel in QEMU. The [offline rebuild](integration/README.md#replay-from-this-macs-local-cache) tests all five from source. See the [worked corrections](COURSEWORK.md) for the questions and optional sanitizer check.

These exercises modify two Inferno targets. A1–A3 run in the Linux/386 hosted emulator. A4–A5 run in a standalone PC kernel. The [integration guide](integration/README.md) explains how to compile and test both targets in isolated QEMU guests. It uses a compatible [upstream source revision](https://github.com/inferno-os/inferno-os/tree/36616fe590c21a8d04981dcce15db66639f7bbd7). The exact course distribution is unknown.

| Assignment | Implementation | Integration check |
| --- | --- | --- |
| [A1](A1/dis.c) | Read the owner from the runtime and format the kernel build timestamp in UTC. | Boot with verbose logging and compare the reported time with the epoch value. |
| [A2](A2/) | Inherit the parent quantum, validate process control writes and grow an exhausted time slice up to 9,000. The [shared header](A2/quantum.h) defines the limits and scheduler flag. | Compile and execute [test1.b](A2/test1.b) and exercise the process control interface from Limbo. |
| [A3](A3/alloc.c) | Index free blocks by size and keep the index synchronized with the allocation tree. | Rebuild the emulator with the allocator and run four allocating workers. |
| [A4](A4/kbd.c) | Toggle between QWERTY and Dvorak with Ctrl+Alt+backslash. | Send virtual PS/2 key presses through QEMU and read the resulting console text. |
| [A5](A5/devskel.c) | Bind two paths through `#K/skelctl` and read or write `#K/skeldata`. | Mount a copy of the supplied KFS image, then check mirror writes, fallback reads and failure cases. |

Use `diff -u A1/dis.c A2/dis.c` to inspect the scheduling changes. The counter in A2 loops indefinitely, so the test runner stops it after observing output. The [original A5 recording](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/05-cs543-video.zip), disk images, feedback screenshots, problem sets and exams remain historical artifacts.

The native tests use virtual hardware. The mirror keeps each operation on its original pair during a rebind. It rejects identical path strings. Different names can still refer to the same file, and the driver has no recovery journal. If the second write fails after the first succeeds, the two copies can diverge.
