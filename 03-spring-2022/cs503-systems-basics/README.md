[All quarters](../../README.md) · [Spring 2022](../README.md) · Lab 10 of 17

# CS 503 · Systems Basics

## How do you count bytes in parallel without sharing a counter?

One thread opens each file in binary mode and records a private subtotal. The parent joins both threads before adding the totals. The repository runner creates temporary inputs and checks the missing-file case.

**Tools** · C11 + POSIX threads

**Start with** [Threads.c](Threads.c)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 03-spring-2022/cs503-systems-basics
```

## Worked example

The first input has three letters and 1,000 zero bytes. The second contains every possible byte once. The expected count is 1,259. A string-length function stops early on a zero byte, so the worker adds the count returned by fread.

## Try it yourself

Change the buffer size to one byte and then to 4,096 bytes. Try an empty file and a filename containing spaces. Require the same output for every buffer size.

## Check your reasoning

Why can each worker write its subtotal without a mutex? What would go wrong if the parent returned the sum before joining?

---

Previous · [CS 501](../../03-spring-2022/cs501-programming/) &nbsp; / &nbsp; Next · [INFO 648](../../03-spring-2022/info648-healthcare-informatics/)
