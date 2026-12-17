# CS 543 · Winter 2023

[Course guide](README.md) · [Quarter overview](../README.md) · [Academics](../../README.md)

These worked corrections accompany the four original Word files. No separate Week 0 or additional term project appears here. The [local checker](check_coursework.py) parses all four named documents, checks arithmetic and recorded SHA-256 digests, inspects saved logs and runs the C controller model. It does not boot Inferno or grade written answers.

## Programming assignments

On 17 December 2026 the [offline build](integration/README.md) compiled A1–A3 in a Linux/386 environment and built a standalone PC kernel with A4 and A5. The PC tests ran in QEMU on temporary copies of the supplied disks.

| Assignment | Recorded evidence |
| --- | --- |
| [A1](A1/dis.c) | [Hosted build](integration/build.txt) reports root. Epoch 1797501810 converts to 10:03:30 UTC. All recorded time pairs agree. |
| [A2](A2/) | Quanta 1, 100, 8999 and 9000 passed. Zero, −1, 9001, 3x and 4294967297 were rejected. The original counter completed its first 100 million iterations. Tests used interpreter mode. |
| [A3](A3/alloc.c) | The four-worker workload returned 1,494,264 both before and after the allocator change. This checks the result, leaving scheduling fairness and cache efficiency unmeasured. |
| [A4](A4/kbd.c) | The [PC transcript](integration/extended.txt) shows aoeuAOEU fgcrl IDHTN xbm under Dvorak and asdfASDF after switching back. |
| [A5](A5/devskel.c) | The [extended replay](integration/extended.txt) follows the recorded relative-path demo, then checks absolute paths. A duplicate-path bind left the previous pair active. Both files held match. A missing second member left the first unchanged, and reading with both missing failed. The second supported fallback reads when the first was missing. Missing and unequal members produced write errors. A failure between the two writes can still leave divergent copies. |

### Reading the assignment feedback

The [A1 comments](A1/Screenshot%202023-03-30%20at%207.22.40%20AM.png) ask for the kernel build date. [dis.c](A1/dis.c#L1098-L1100) uses the externally declared `kerndate` epoch for both the timestamp and UTC time of day. A compiler date could instead reflect when this one source file was compiled.

The [A2 comments](A2/Screenshot%202023-03-30%20at%207.23.07%20AM.png) raise two policy choices. [The control handler](A2/devprog.c#L1080-L1085) rejects out-of-range writes so the caller learns that the requested value was invalid. The bounds and flag live in [quantum.h](A2/quantum.h). [The scheduler](A2/dis.c#L1067-L1076) grows an exhausted slice even for a sole runnable process. Rounding the increment up gives 1 → 2 → 3 → 5 instead of leaving 1 stuck at 1. The recorded acceptance of 1 does not measure its scheduling overhead.

## [Problem set 1](Written%20work/Problem%20Set%201%20CS543.docx)

1. A trap enters a controlled privileged entry point and saves return state. A normal call keeps the caller’s privilege.
2. If setup fails before descriptor 2 is usable, a diagnostic sent there can itself fail.
3. For a counting semaphore, protect a count and FIFO of waiters with a test-and-set lock. Down decrements a positive count or enqueues and atomically releases the lock while parking. Up hands a permit directly to one queued waiter or increments the count. Simply storing 1 loses repeated signals.
4. Refusing the last request of a cycle can leave the requester holding resources needed by the other blocked tasks. Avoidance needs earlier safe-state decisions or rollback.
5. The axes count progress through fixed instruction sequences. A pause holds one coordinate constant. Neither count decreases. In the embedded Figure 5-10, A already holds P and B has reached the lock for C. If B acquires C, A cannot pass L(C) and B cannot pass L(P). The unshaded region U is reachable but leads to deadlock under these fixed lock orders.
6. After advancing the program counter, dispatch the saved current opcode. Reading the advanced pointer dispatches the next instruction.
7. [Scheduler code](A2/dis.c) appends active waiters at the tail for FIFO service. Idle workers are pushed and popped at the head.
8. Eight segments use the high three bits. Splitting 0x605f at bit 13 gives segment 3 and offset 0x5f, below 0x200. Base = 3 × 2¹⁰ + 0x100 = 0xd00. Physical address **0xd5f**, no fault.
9. A 1 KiB page leaves 22 virtual page bits. The 4,194,304 entries occupy 16 MiB or **16,384 pages**. A 256 MiB physical space needs an **18-bit PFN**.
10. With a 12 ms added fault cost, 70 + 12,000,000p ≤ 100 ns gives **p ≤ 1/400,000**. If 12 ms includes the access itself, the denominator in the fraction 30/12,000,000 decreases by 70 ns.

## [Problem set 2](Written%20work/Problem%20Set%202%20CS543.docx)

The [feedback image](Written%20work/p2.png) flags coalescing and arithmetic. The calculations below use the units in the prompts.

1. [A3](A3/alloc.c) puts MAGIC_E markers at arena edges. A forward or backward merge requires MAGIC_F, so it stops at the marker under valid allocator metadata.
2. One start bit, seven data bits, parity and one stop bit give 10 bits per character. At 19,200 bits/s that is 1,920 polls/s minimum for one character per poll, at most **520.83 µs** apart. At 200 µs per poll the cost is **38.4%**, before any safety margin.
3. Average rotational delay is half a revolution, 30,000/RPM ms. At 3,600 and 10,000 RPM respectively, adding 50 ms seek gives **58.33 and 53 ms**. Adding 9 ms gives **17.33 and 12 ms**. Saving 5.33 ms cuts the total by about 9.1% or 30.8% respectively.
4. At 10 Mbit/s, 1.25 million byte interrupts per second require 12.5 CPU-seconds per second. One core can sustain at most **0.8 Mbit/s** at 10 µs per byte.
5. Four two-sided platters give eight heads. 1,024 × 8 × 34 = **278,528 sectors**. LBA 100,000 = (367 × 8 + 5) × 34 + 6, so zero-based cylinders and heads with one-based sectors give **(367, 5, 7)**.
6. One bit per 1,024-byte block costs 100/8,192 = **0.012207%** before rounding bitmap storage to whole blocks.
7. With a four-byte embedded pointer in a 512-byte block, overhead is **0.78125%**. A separate four-byte entry per 512 payload bytes costs 4/516 of combined space. The cited figure is unavailable here.
8. Three index levels with 256 pointers each address 256³ × 1,024 = **16 GiB** of data.
9. The directory generator must eventually report exhaustion or a match. A faulty generator could keep returning nonmatching entries indefinitely.
10. The KFS result below gives **65,812,416 bytes** for 1,024-byte blocks.

## [Midterm](Written%20work/Midterm%20OS.docx)

1. The single FRD bit covers the entire floating-point register bank. If set, save the whole outgoing bank, since the bit cannot identify individual modified registers. Restore the incoming bank and clear the flag after installing the incoming context. A clean flag alone cannot establish that the incoming registers are already resident.
2. With one OS core, at most 255 runnable single-core tasks fit without time slicing. Oversubscription requires admission control or scheduling.
3. The OS core reserves a free core, initializes memory and register state, publishes the context and signals that core. Queue or reject creation if full.
4. Publish arguments in a per-core mailbox, signal the OS core, then wait for a response carrying the matching sequence number. Use release/acquire ordering for both handoffs.
5. For MMIX CSWAP, reload rP = 0 and X = 1 before **every** attempt. Failure overwrites both. Reusing rP = 1 can falsely acquire a held lock. Release with an ordered store of zero.
6. A destructive read returns the previous bit. Restore a one unconditionally in the same indivisible cycle to implement test-and-set.
7. Put the incoming context in the exchange block and point PPU A there. One EXN installs it and deposits the outgoing registers in that block. Reassign the block to the outgoing task.

## [Final](Written%20work/CS543%20Final.docx)

1. For alignment a = 2ᵏ and x = request + header, adding a − 1 and clearing the low k bits yields a × ceil(x/a). Check for overflow before addition. The mask 31 means 32-byte alignment. Write x = qa + r, where 0 ≤ r < a. If r = 0, adding a − 1 leaves the quotient q. Otherwise r + a − 1 lies between a and 2a − 2, so the quotient becomes q + 1. Clearing the low bits discards exactly the remainder. In [dopoolalloc](A3/alloc.c#L304-L308) the 1 GiB cutoff leaves room for the small header and mask. A total of 65 rounds to 96, which is aligned but has no power-of-two slab slot.
2. For positive integers, n & (n − 1) removes the lowest set bit. It leaves zero exactly for a single set bit. Exclude zero explicitly. In binary, subtracting one changes the rightmost one to zero and all lower zeros to ones. AND discards those lower ones and preserves every higher bit. For example, 12 & 11 is 8, while 8 & 7 is 0.
3. The [pinned KFS implementation](https://github.com/inferno-os/inferno-os/blob/36616fe590c21a8d04981dcce15db66639f7bbd7/appl/cmd/disk/kfs.b#L2192-L2230) uses six direct, one single-indirect and one double-indirect reference. With payload P = B − 8 and fanout f = floor(P/4), the addressing limit is **P × (6 + f + f²)**. For B = 1,024, P = 1,016 and f = 254. Larger geometries may encounter other field limits.
4. When idle, move the entire pending list to curq, clear both pending pointers and write the list’s device-visible address to the fixed controller register. Keep the register address separate from its value.
5. On interrupt, acknowledge status, detach the completed list, start the next pending batch, then mark each synchronous request complete and wake its waiter. Preserve asynchronous resources until their own completion.
6. For a synchronous write to device 0x100000000, encode opcode 0x31, three zero bytes, big-endian 32-bit n/512 and big-endian 64-bit off/512. For 1,024 bytes at offset 1,536 the packet is `31000000 00000002 0000000000000003`. Append at the tail, start if idle and wait on a completion predicate. Keep buffers alive through completion.
7. For a nonempty unaligned write, cover sectors floor(off/512) through floor((off+n−1)/512). Read partial boundary sectors, overlay requested bytes, write the covered range. Handle a shared first and last sector once.
8. Protect queue transitions with an interrupt-safe lock. Release it before sleeping. Acquire a sleepable lock covering the affected sectors before any boundary read and hold it through write completion, including for aligned writers touching those sectors. Otherwise a partial writer can restore stale bytes over a concurrent full-sector write. Within that interval take the interrupt-safe lock only for enqueue and start. The interrupt handler takes the same short lock to detach and restart. Publish completion before waking a waiter, and use a predicate-based wait so an early interrupt cannot be lost. The handler never takes the range lock.
9. Append updated data, then revised index blocks and finally a committed root checkpoint. Recover from the latest valid checkpoint after interruption. Reclaim old segments only if the device permits reuse. Strictly write-once media eventually fill.

The controller and filesystem answers are design sketches. The original exam code was not compiled or run on this hypothetical hardware.

## Worked extensions from the archived prompts

These independent examples supplement the written answers. They leave the submissions and Inferno source untouched.

### Problem set 1 · Console setup, counting and deadlock

**Q2.** The [pinned emulator source](https://github.com/inferno-os/inferno-os/blob/36616fe590c21a8d04981dcce15db66639f7bbd7/emu/port/main.c#L295-L302) checks the first console open against 0. It ignores both write-open results. If the read open returns 0 and the two writes fail, the process lacks the full set of three descriptors and the diagnostic is never attempted. If literally all three calls fail, the first result triggers fprint. That message might still be invisible when host standard error is unavailable or redirected. The host descriptor and the new Inferno descriptor group are distinct. The exact historical distribution is unavailable.

**Q3.** A counting semaphore initially at zero must allow two downs after two ups. A flag set to one twice only permits one. For a test-and-set implementation, initialize the guard to false. Here is a busy-wait version that assumes atomic acquire and release semantics and does not guarantee fairness.

```text
up:
    while test_and_set(guard): pause
    count = count + 1
    release(guard)
down:
    repeat:
        while test_and_set(guard): pause
        if count > 0:
            count = count - 1
            release(guard)
            return
        release(guard)
        pause
```

**Q4.** A holds the printer, B holds the scanner. A waits for the scanner. If B now requests the printer, blocking B leaves both resources held and neither task able to finish. Requiring both tasks to acquire the printer first breaks this cycle earlier.

### Problem set 2 · Boundary cases

**Q1 and Q5.** At an arena boundary the neighboring marker has MAGIC_E even if the next arena begins with a free block. Only MAGIC_F permits a merge. For CHS, LBAs 33 and 34 map to (0,0,34) and (0,1,1). LBA 272 starts cylinder 1. The last valid LBA is 278,527, which maps to (1023,7,34). The new test round-trips every address.

### Midterm · Worked traces

**Q1.** Suppose A’s floating-point registers were saved at 7 and have stayed clean. The OS can skip saving A. If B’s saved value is 12, it must restore 12 before B reads that register. Clear the dirty flag after restore. A write by B to 13 sets it again, requiring a save on the next switch.

**Q4.** A worker publishes arguments and sequence 43 before ringing the OS core. A delayed response for 42 cannot complete request 43. A matching response must be visible before the worker consumes the result. With one outstanding request per worker, this only needs a mailbox per application core.

**Q5 and Q7.** With the lock held at 1, a failed CSWAP leaves rP = 1 and X = 0. Set Y to the lock address and Z to zero so that Y + Z always addresses the same word. Enter only when the returned X equals 1. Reloading only X = 1 then compares against 1 and succeeds while the other owner still holds the lock. Reset both registers. For EXN, exchanging A’s live state with B’s saved block leaves A’s state in that block. The reverse exchange restores A, including its original program counter.

### Final · Executable controller and recovery examples

[exam_controller.c](exam_controller.c) models Q4–8 with an ordinary in-memory register. Request A starts immediately. B, C and D queue while A runs. The first interrupt wakes A and starts B–D together. The next wakes B and D, leaving asynchronous C to separate completion. A third interrupt produces no duplicate wakeup. Real kernel use requires the locking described in Q8.

For a two-byte write at offset 511, the first byte replaces the last byte of sector 0 and the second replaces the first byte of sector 1. Both sectors require read-modify-write. The C model compares all 2,049 offsets and nine lengths against direct byte copies, including rejected ranges that must preserve the disk.

**Q9.** The append-only model writes data, an index pointing to the data, then a root pointing to the index. A crash after the new index leaves the old root visible. A new complete root selects the new value. This assumes ordered, atomic whole-block writes. Torn writes would need integrity checks and fallback to an earlier valid root. To find that root without overwriting a fixed superblock, scan backward from the last written block for a tagged, valid checkpoint. Resume appending after the physical end of the log, even if a crash left unreferenced blocks beyond the checkpoint.

### Reproduce these checks

From CS543, run `../../run-coursework --course CS543`. The standard run requires a C11 compiler. For an additional sanitizer run and an independent digest check, use the following commands.

```sh
out=$(mktemp -d)
python3 -B integration/host_checks.py --sanitize
cc -std=c11 -Wall -Wextra -Werror -pedantic -fsanitize=undefined,address exam_controller.c -o "$out/check" && "$out/check"
shasum -a 256 -c integration/course.sha256
```

All five [written models](test_written.py), 18,441 C byte-range cases, queue and packet checks, arithmetic checks and saved file digests passed. These host-side tests model individual transitions. They do not execute actual interrupts, thread interleavings, crash recovery on physical storage or another guest boot.
