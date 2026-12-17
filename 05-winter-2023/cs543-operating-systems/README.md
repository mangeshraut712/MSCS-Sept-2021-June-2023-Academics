[All quarters](../../README.md) · [Winter 2023](../README.md) · Lab 16 of 17

# CS 543 · Operating Systems

## What happens when a read crosses a sector boundary?

The C model holds requests in a queue and writes a simulated command packet. The [Python examples](test_written.py) exercise state changes. No device access or operating system image is needed.

**Tools** · C11 + Python

**Start with** [exam_controller.c](exam_controller.c)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 05-winter-2023/cs543-operating-systems
```

## Worked example

A two-byte read starting at byte 511 spans two 512-byte sectors. A read beginning at byte 512 begins in the second sector. The controller tests 18,441 ranges as well as the order of queue advancement and wakeups.

## Try it yourself

Trace an asynchronous request followed by a waiting reader. Mark the exact step at which the current request can be replaced. Add a test for a zero-byte request.

## Check your reasoning

Which operations need mutual exclusion in a real driver? Explain why passing a single-threaded model cannot settle this question.

---

Previous · [CS 530](../../05-winter-2023/cs530-user-interfaces/) &nbsp; / &nbsp; Next · [CS 583](../../06-spring-2023/cs583-computer-vision/)
