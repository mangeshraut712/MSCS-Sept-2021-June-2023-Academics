# Project study · Does changing the tokenizer help?

[Coursework](README.md) · [Demo source](reviews/demo.py) · [Scoring](reviews/review_metrics.py)

Run `python3 -B reviews/demo.py WARM`. Both classifiers learn from “warm voice” and “cold voice”. They skip the three-star example. Each class has two tokens. Add-one smoothing covers three vocabulary words and a shared unknown bucket, giving a denominator of six per class.

The baseline keeps case. For “WARM”, both likelihoods are 1/6 and a tie goes to negative. The second tokenizer lowercases words and removes selected punctuation after filtering out short tokens. It sees “warm”, whose positive likelihood is 2/6 and negative likelihood is 1/6. Both models use the fraction of training tokens in each class as the prior.

Of four test examples, “cold voice” exactly duplicates a training review. The remaining three yield baseline accuracy and positive F1 of 2/3. Both scores reach 1 for the second tokenizer. Try “not warm” and explain why neither model learns a negation rule from these examples.

## Compare with the archived experiment

The following numbers come from the local coursework review. The public demo cannot reproduce these measurements without the original data.

| Split | Reviews | Baseline accuracy | Variant accuracy | Baseline positive F1 | Variant positive F1 |
| --- | ---: | ---: | ---: | ---: | ---: |
| Validation | 25,440 | 82.52% | 82.39% | 0.8816 | 0.8816 |
| Test | 12,720 | 83.11% | 82.65% | 0.8851 | 0.8828 |
| Test after exclusions | 12,551 | 83.06% | 82.66% | 0.8853 | 0.8833 |

The original run used 89,040 training files. Hashing raw bytes found 142 test files matching training and 79 matching validation, including 52 matching both. The union removes 142 + 79 − 52 = 169 files. Repeated files within test remain. Reworded reviews can escape this check. All 13,864 files in the separate movie collection occurred in at least one split, so it supplies no independent replication.

For a follow-up, choose validation accuracy before testing. Vary case handling alone, then punctuation, then length filtering. Hold the split and prior fixed. The historical validation scores favor the baseline by 0.13 percentage points. A three-example result gives little evidence about performance on a larger collection.

## Use your own data

Copy the Python files from `reviews/` into a fresh working directory. Create `train/`, `validate/`, `test/` and `movies_reviews/` there. Use UTF-8 files named like `review-5-001.txt`. Ratings above three count as positive and ratings below three count as negative. Include both classes in training and labeled files in each split.

Run `python3 -B check_corpus.py` and `python3 -B check_holdout.py` for fresh fits. The optional `python3 -B evaluate.py bayes "warm voice"` and `best` variant write JSON counts with legacy `.p` names in the working directory. Start in a fresh directory when changing training data because these caches do not track edits. Keep original pickle files separate.
