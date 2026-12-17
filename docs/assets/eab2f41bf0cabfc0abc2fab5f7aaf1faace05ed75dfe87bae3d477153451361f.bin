# Rebuilding and checking CS 543

Run the commands below from the CS543 directory. Use a new output path. The build saves a text log and a compressed kernel there. The PC test copies both course images to a temporary directory, replaces only the copied floppy's kernel and starts QEMU with disk snapshots. The source images stay unchanged.

```sh
out=$(mktemp -d)
python3 -B integration/build.py "$out/run" --native &&
python3 -B integration/pc.py "$out/run/ipcdisk.gz"
```

Expect `INFERNO-CHECK PASS` from the build and `PC-CHECK PASS` after the PC tests. Omit `--native` for A1–A3 only. A standalone run of `pc.py` requires a rebuilt kernel with the repaired drivers. The kernel originally embedded in [disk](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/05-cs543-inferno.zip) has different keyboard behavior.

## Dependencies and isolation

The tested host was macOS on Apple Silicon with Python 3, Git, curl, ar, tar with xz support, find, cpio, QEMU 11.1.3 (`qemu-system-x86_64` and `qemu-system-i386`) and GNU mtools 4.0.50 (`mcopy`). Allow several minutes, 1,792 MiB of guest RAM for the build and temporary space for the sources, packages and initramfs.

[build.py](build.py) downloads the [Inferno source](https://github.com/inferno-os/inferno-os/tree/36616fe590c21a8d04981dcce15db66639f7bbd7) at commit `36616fe590c21a8d04981dcce15db66639f7bbd7` and the Debian Bookworm files listed in [debian.sha256](debian.sha256). Each line lists the SHA-256, local filename and path under [the Debian mirror](https://deb.debian.org/debian/). The installer image at the mirror's current path may change. A digest mismatch stops the build. Supply the matching archived file in a cache if that happens.

For an offline build, add `--offline --source /path/to/inferno-os --cache /path/to/cache` with a local Git checkout containing that commit and every listed file under its local filename. With `--offline`, missing dependencies stop the build before any download. Without this flag, missing cache entries trigger downloads. The Linux guest has no network adapter or host filesystem mount. The PC guest has no network adapter and uses the copied files as virtual devices. Neither test requires administrator access.

## Boot and test sequence

1. [guest-init](guest-init) bootstraps mk and the Linux/386 tools inside a RAM filesystem. The guest uses Debian's i386 GCC 12.2, 32-bit glibc 2.36 and a 64-bit kernel with i386 compatibility. The build skips the optional FreeType submodule. It compiles the historical C code with `-O0 -fcommon -fno-pie` and links with `-no-pie`.
2. The build copies A1 into `emu/port`, builds the hosted emulator, checks the owner and timestamp, then replaces the interpreter and program device with A2. [check.b](check.b) writes the process's actual control file. A3 replaces `emu/port/alloc.c` before repeating the same workload. The original A2 counter runs in interpreter mode with a time limit.
3. With `--native`, [native.sh](native.sh) builds the Plan 9 toolchain and a PC kernel based on `os/pc/pcdisk`. It adds the A4 keyboard, A5 mirror driver, text shell and KFS support. The host verifies the kernel's SHA-256 after transfer over the simulated serial console.
4. [pc.py](pc.py) uses the virtual keyboard and VGA console. The guest exposes the disk through `#S`, mounts `/dev/sdC0/data` under `/n/kfs` and binds the guest's writable temporary directory. Two ordinary KFS files act as mirror members. This tests both sides of the actual device interface.

## Evidence and limits

The [build transcript](build.txt) reports the A1 owner as `root`, epoch 1797501810 and UTC time 10:03:30. The rebuilt PC kernel has SHA-256 `747ee55b65ba1ef8a51b196c8145973b50b2fcafe2e8eea45e66278756d74ea1`. Timestamps can change the digest on subsequent builds. The [current PC transcript](extended.txt) covers the updated driver. The [earlier transcript](pc.txt) records a previous kernel.

- A2 and A3 accepted quanta 1, 100, 8999 and 9000. They rejected 0, −1, 9001, `3x` and 4294967297. Four workers each allocated 3,000 arrays and returned a combined 1,494,264 in both runs. The [counter](../A2/test1.b) loops indefinitely. The harness stops it after observing 1. The hosted Linux port uses SIGKILL for process-group shutdown, so the harness checks explicit completion markers. These runs use interpreter mode. The legacy JIT previously faulted during startup.
- A4 mapped lowercase and shifted keys across all three letter rows and switched back to QWERTY on emulated PS/2 hardware.
- A5 followed the [original recording](https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/releases/download/coursework-v1/05-cs543-video.zip) with two relative paths in a writable KFS directory. The test rejected a malformed command, wrote through `/dev/skeldata` and verified both files. It separately checked unbound reads and writes, duplicate paths, failed rebinds, missing files, fallback reads, unequal sizes and recovery by rebinding. Each operation retains one path pair until it finishes. This protects the lifetime of the filenames. Overlapping writes still need external coordination. The device has no journal, alias detection or guarantee of atomic two-file updates after a failure.

## Host checks

Run `python3 -B integration/host_checks.py --sanitize` with a C11 compiler and pthreads for the AddressSanitizer and UndefinedBehaviorSanitizer checks. The [test driver](host_checks.py) extracts the scheduler block, free-tree operations and binding helpers from the course files. The [C harness](host_checks.c) supplies host types, a mutex and sample inputs.

- A2 checks growth and saturation for every legal quantum, a rotated queue, an unchanged slice and a changed queue head.
- A3 checks tree order, duplicate rings, parent links, active membership and all eight cache slots after each of 20,000 deterministic changes.
- A5 runs two writers and two readers for 20,000 rebinds and 40,000 snapshots, holding the initial pair until all threads finish. Concurrent rebinding was tested on the host. The QEMU device test uses sequential shell commands.

## Replay from this Mac’s local cache

From CS543, the following commands rebuild both targets with the pinned source and 40 verified packages, then boot the new kernel and compare console output. The extended course runner uses the cached kernel for a quicker replay. The digest command verifies the listed files on disk.

```sh
tools="$HOME/.local/share/drexel-coursework/tools/cs543"
out=$(mktemp -d)
python3 -B integration/build.py "$out/run" --offline --native --source "$tools/source" --cache "$tools/cache" &&
python3 -B integration/pc.py "$out/run/ipcdisk.gz" > "$out/pc.log" &&
cmp "$out/pc.log" integration/extended.txt &&
shasum -a 256 -c integration/course.sha256
```
