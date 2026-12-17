[All quarters](../../README.md) · [Summer 2022](../README.md) · Lab 12 of 17

# CS 521 · Data Structures and Algorithms I

## Can two different values each occur at least half the time?

A strict majority and an inclusive half-frequency threshold are different problems. The [Java implementation](HeavyHitters.java) sorts a copy and counts each run. The Python lab explores deterministic selection, graph cycles, compilation order and maximum edges on tree paths.

**Tools** · Python + JDK 17+

**Start with** [practice.py](practice.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 04-summer-2022/cs521-algorithms
```

## Worked example

For [2, 1, 2, 1], each run has length two. The integer comparison 2 × count ≥ length accepts both values. Three qualifying values cannot fit in a nonempty input. The runner checks an empty list, a no-winner case, a tie and a strict winner.

## Try it yourself

Build a frequency-map version and compare both algorithms on every short array over three symbols. Then create a dependency cycle and check how the scheduler reports it.

## Check your reasoning

What changes for an odd-length array? Compare worst-case time and auxiliary storage for sorting and counting.

---

Previous · [INFO 648](../../03-spring-2022/info648-healthcare-informatics/) &nbsp; / &nbsp; Next · [DSCI 521](../../04-summer-2022/dsci521-data-analysis/)
