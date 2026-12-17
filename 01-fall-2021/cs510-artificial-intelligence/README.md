[All quarters](../../README.md) · [Fall 2021](../README.md) · Lab 1 of 17

# CS 510 · Introduction to Artificial Intelligence

## Why does “not warm” still sound positive?

Start with four short reviews. Count words separately in positive and negative reviews, then add one to every count. Use the same vocabulary and one unknown bucket on both sides so the probabilities have comparable denominators.

**Tools** · Python

**Start with** [sentiment.py](sentiment.py)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 01-fall-2021/cs510-artificial-intelligence
```

## Worked example

Both classes have four tokens. “Warm” occurs twice on the positive side and zero times on the negative side, so its likelihood ratio is 3. The score is ln(3), about 1.099. “Not” contributes zero in this balanced example. A bag of words loses the relationship between the two words.

## Try it yourself

Add two-word features. Train on a few negated examples, then test on a sentence you held out. Keep the vocabulary fixed after training.

## Check your reasoning

Explain why a neutral review is excluded and why an unseen token can have a nonzero score if the class totals differ.

---

Previous · [All labs](../../README.md) &nbsp; / &nbsp; Next · [COOP 500](../../01-fall-2021/coop500-career-development/)
