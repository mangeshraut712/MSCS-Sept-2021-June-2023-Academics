# DSCI 511 reference project · independent check

The [original README](../DSCI511%20-%20Term%20Project/README.txt) credits another team. This example is separate from the DSCI 521 emotion project. The notebook, presentation and data have been preserved. No new reviews were collected.

The original multiclass evaluation uses consecutive if statements with an else attached only to the second. A correctly predicted positive can also count as a neutral misclassified as positive. Strict comparisons can omit ties. The [independent checker](../check_reference.py) increments exactly one confusion-matrix cell per eligible review. Run `python3 -B check_reference.py` here.

The three extracted JSON files matched the ZIP contents after parsing. The original product split has 4,585 training records and 1,226 test records with no shared review IDs. This implementation uses the same alphabetic tokenization for both sets, retains common words, ignores unseen terms, uses add-one smoothing and breaks ties in label order. It uses the body of each review. These choices differ from the archived notebook.

| Labels | Correct | Accuracy | Training-majority baseline |
| --- | ---: | ---: | ---: |
| Negative, neutral, positive | 1,086 / 1,226 | 88.58% | 81.08% |
| Negative, positive | 1,089 / 1,185 | 91.90% | 83.88% |

The three-class model missed all 41 neutral reviews. Overall accuracy masks that failure. The binary run omits three-star reviews from both sets and answers a different question. Neither result establishes generalization to a different product category.
