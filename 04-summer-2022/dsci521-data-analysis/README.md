[All quarters](../../README.md) · [Summer 2022](../README.md) · Lab 13 of 17

# DSCI 521 · Data Analysis and Interpretation

## Can different sentences become the same model input?

Fit a binary vocabulary on the training texts alone. Ignore word order and unseen words when encoding the test set. Compare the resulting feature sets with the training feature sets before interpreting accuracy.

**Tools** · Python

**Start with** [overlap.py](overlap.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 04-summer-2022/dsci521-data-analysis
```

## Worked example

“Sky blue!” becomes identical to “blue sky”. In “cold rain today”, the last word falls outside the training vocabulary. Three of four predictions are correct overall, but only one of the two unseen vectors is correct. This tiny example illustrates a measurement issue, not model quality.

## Try it yourself

Encode word pairs or token counts. Compare the raw text overlap and feature overlap after each change. Keep the test labels out of vocabulary fitting.

## Check your reasoning

Why might removing repeated vectors change the population being measured? Describe a split that avoids related examples crossing groups.

---

Previous · [CS 521](../../04-summer-2022/cs521-algorithms/) &nbsp; / &nbsp; Next · [CS 500](../../05-winter-2023/cs500-databases/)
