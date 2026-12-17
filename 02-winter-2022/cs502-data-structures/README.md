[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 5 of 17

# CS 502 · Data Structures and Algorithms

## Who survives a circular elimination?

Number the players from zero. Pass the first step minus one players to the back of a queue, then remove the front player. For a very large step, reduce the rotations modulo the current queue size.

**Tools** · JDK 17+

**Start with** [Josephus.java](Josephus.java)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/cs502-data-structures
```

## Worked example

With five players and step two the removal order is 1, 3, 0, 4, 2. The final player can also be found by starting at zero and applying (previous + step) mod size for each size from two to five. The program compares both approaches for 500 inputs.

## Try it yourself

Make the players start at an arbitrary offset. Compare the full sequence with a list-based implementation that uses direct indexing.

## Check your reasoning

Why can the recurrence return the survivor in constant extra space while the full output needs linear space?

---

Previous · [SE 575](../../01-fall-2021/se575-software-design/) &nbsp; / &nbsp; Next · [CS 504](../../02-winter-2022/cs504-design-patterns/)
