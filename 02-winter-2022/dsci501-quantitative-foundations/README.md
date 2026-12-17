[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 7 of 17

# DSCI 501 · Quantitative Foundations of Data Science

## How close is a derivative to the change you actually observe?

Use centered differences to approximate each column of a Jacobian. The function maps (x, y) to (xy, x² + y²). Its first output mixes the two inputs, so changing both coordinates tests the cross term.

**Tools** · Python + NumPy

**Start with** [numerical_checks.py](numerical_checks.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/dsci501-quantitative-foundations
```

## Worked example

At (1, 2) the rows of the Jacobian are (2, 1) and (2, 4). For a displacement of (0.1, −0.1) the linear estimate is (2.1, 4.8). The actual result differs by (−0.01, 0.02). The lab also checks rank, probability and confidence intervals.

## Try it yourself

Halve the displacement three times and record the two errors. Separately vary the finite-difference step to see the effect of floating-point rounding.

## Check your reasoning

Why does halving the displacement divide the quadratic remainder by four? Identify a term responsible for each error.

---

Previous · [CS 504](../../02-winter-2022/cs504-design-patterns/) &nbsp; / &nbsp; Next · [INFO 608](../../02-winter-2022/info608-human-computer-interaction/)
