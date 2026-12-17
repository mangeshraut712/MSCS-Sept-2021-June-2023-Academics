[All quarters](../../README.md) · [Fall 2021](../README.md) · Lab 3 of 17

# CS 521 · Data Structures and Algorithms I

## Is the schedule with fewer calls always faster?

Each server starts with one distinct fact. When two talk, both leave with the union of their knowledge. A server can join only one call per round. Compare a recursive schedule with one that doubles the size of the informed groups.

**Tools** · Python

**Start with** [practice_project.py](practice_project.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 01-fall-2021/cs521-recursion
```

## Worked example

With 16 servers the recursive schedule uses 28 calls in 26 rounds. Doubling uses 32 calls in four rounds. If calls on disjoint pairs run in parallel, four extra calls save 22 rounds. The [exchange generator](check_recitation.py) streams the recursive schedule.

## Try it yourself

Trace eight servers on paper. Use a different color for every fact and compare your trace with the [regression cases](test_practice.py).

## Check your reasoning

Prove that a server can know at most 2^r initial facts after r rounds. What does that imply for 16 servers?

---

Previous · [COOP 500](../../01-fall-2021/coop500-career-development/) &nbsp; / &nbsp; Next · [SE 575](../../01-fall-2021/se575-software-design/)
