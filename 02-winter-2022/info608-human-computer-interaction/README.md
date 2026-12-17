[All quarters](../../README.md) · [Winter 2022](../README.md) · Lab 8 of 17

# INFO 608 · Human-Computer Interaction

## What can a rounded usability score hide?

Five evaluators rate a fictional interface. Two observations have the same wording and different identifiers. One score is malformed. Preserve the observations separately and count how many people actually scored each one.

**Tools** · Python

**Start with** [ratings.py](ratings.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 02-winter-2022/info608-human-computer-interaction
```

## Worked example

For F1, four values sum to seven. The mean is 1.75. Treating the malformed value as zero would produce 1.4. Rounding the valid result to 2 also hides useful detail. F3 has no valid ratings and therefore no mean.

## Try it yourself

Create a report that sorts by severity but flags any finding with fewer than four ratings. Add an example in which two rows have the same label and different users.

## Check your reasoning

Which conclusions require the original session notes? Describe a neutral follow-up question that tests your interpretation.

---

Previous · [DSCI 501](../../02-winter-2022/dsci501-quantitative-foundations/) &nbsp; / &nbsp; Next · [CS 501](../../03-spring-2022/cs501-programming/)
