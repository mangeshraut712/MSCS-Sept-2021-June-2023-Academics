[All quarters](../../README.md) · [Winter 2023](../README.md) · Lab 16 of 17

# CS 543 · Operating Systems

[Coursework and setup](coursework/README.md) · [File inventory](FILES.md) · [All courses](../../COURSES.md)

[Original course folder](../../archive/Winter%202023/CS543/) · [Datasets and recordings](../../archive/DOWNLOADS.md) · [Comparison](../../archive/COMPARISON.md)

## Weekly guide

Suggested order for the five Inferno assignments, two problem sets and assessment notes. The questions and worked checks are independent study material.

| Week and exercise | Related resource |
| --- | --- |
| [0 · Build targets](weeks/week-00.md) | [integration](coursework/integration) |
| [1 · A1 build time](weeks/week-01.md) | [A1](coursework/A1) |
| [2 · A2 scheduling](weeks/week-02.md) | [A2](coursework/A2) |
| [3 · Problem set 1](weeks/week-03.md) | [written.md](coursework/written.md) |
| [4 · A3 allocation](weeks/week-04.md) | [A3](coursework/A3) |
| [5 · Midterm review](weeks/week-05.md) | [written.md](coursework/written.md) |
| [6 · Problem set 2](weeks/week-06.md) | [written.md](coursework/written.md) |
| [7 · A4 keyboard](weeks/week-07.md) | [A4](coursework/A4) |
| [8 · A5 mirrored storage](weeks/week-08.md) | [A5](coursework/A5) |
| [9 · A5 project](weeks/week-09.md) | [integration](coursework/integration) |
| [10 · Final controller](weeks/week-10.md) | [written.md](coursework/written.md) |

## Assessments and projects

| Milestone | Available material |
| --- | --- |
| Midterm | [Worked operating systems topics](coursework/written.md) |
| Final | [Controller model and worked final topics](coursework/../exam_controller.c) |
| Project | [A5 mirrored storage. No distinct capstone located.](coursework/A5) |

The table describes the study edition. See the original course folder above for archived documents and additional files.

Run the extended checks from the repository root after [setup](../../README.md#run-the-coursework).

```sh
python3 -B check.py --coursework 05-winter-2023/cs543-operating-systems
```

## Introductory lab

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
