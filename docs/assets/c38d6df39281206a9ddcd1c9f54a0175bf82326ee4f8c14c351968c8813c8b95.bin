# DSCI 521 · Worked code and interpretation

[Original course folder](../../../archive/Summer%202022/DSCI521/) · [Large files](../../../archive/DOWNLOADS.md)

Scope notes below refer to this study edition. The separate archive adds original files and downloads.

[Course overview](../README.md) · [Runnable examples](verify.py) · [Exam practice](practice.py) · [Emotion project](emotion.py)

These excerpts come from the Summer 2022 assignment notebooks and their later corrected working copies. Each module identifies its zero-based source cells. Modules 1A and 1B use the assignment copies, 4B uses the training-only vocabulary revision, and the others use the completed copies. Formatting and function boundaries have changed. The examples supply small in-memory inputs and omit the course prompts, original records and team deliverables.

## Run the examples

From this folder, Python 3 can run the text index, frequent sets, conditional probability and both practice exercises without packages.

```sh
python3 verify.py
```

For all modules and the project, use a virtual environment with the [four dependencies](requirements.txt).

```sh
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python verify.py --full
```

Both modes accept an absolute path to the script from any directory. The assertions use synthetic inputs. Full-data figures and scores below come from the archived local review and require the original datasets to reproduce.

## Assignment 1 · Vector comparisons and search

* [1A · Demographic totals](a1a_locations.py) subtracts columns by location and compares rows by cosine. The excerpt resets filtered indices and assigns a score of zero to zero-length vectors. Filling missing counts with zero can change the ranking.
* [1B · Keyword in context](a1b_context.py) indexes pre-tokenized paragraphs by paragraph, sentence and word position. A second query can reuse the index. The archived book search found 27 matches for Frankenstein and 31 for monster.
* [1C · Similar terms](a1c_similarity.py) skips the query while preserving the original row numbers. The test puts the closest word in the final row to catch an index shift. Proportional count vectors can produce a perfect score even for words with different meanings.

## Assignment 2 · Trends, pay and ingredients

* [2A · Daily series](a2a_series.py) standardizes columns, adjusts for weekday averages and smooths before differencing. The centered window uses future observations, so it suits retrospective analysis. The [valence histogram](valence.png) shows the unweighted distribution. Weighting by word frequency gave a mean of 5.369 and median of 5.24.
* [2B · Overtime](a2b_pay.py) divides gross overtime by 1.5 times annual pay divided by 2,087. A zero salary leaves hours undefined. Keep the original frame for separate salary comparisons. The archived correlation between salary and overtime pay was 0.17 across 97,638 retained rows.
* [2C · Recipe graph](a2c_graph.py) connects each distinct ingredient pair once. Rank unconnected pairs by the fraction of their combined neighbors shared by both. Chocolate and coffee scored 0.22460 versus 0.08392 for chocolate and salmon.
* [2D · Basket recommendations](a2d_baskets.py) drops candidates with infrequent subsets. The original threshold is 25 recipes. Butter and flour led to salt with 306 occurrences. Duplicate words in one basket count once.

![Ingredient graph degree frequencies on logarithmic axes](degrees.png)

Both graphics are aggregate Matplotlib outputs from the review gallery, cells 11 of 2A and 26 of 2C. The graph above counts how many ingredients have each number of distinct neighbors. The long right tail shows that relatively few ingredients have very many neighbors.

## Assignment 3 · Margins and probability

* [3A · Separating line](a3a_separator.py) updates a line using observations with signed margin below one. A point can be correctly classified yet still contribute to the update. Baseball separation rose from 70.3125% to 78.125% on the fitting sample. This is a gain of 7.8125 percentage points.
* [3B · Conditional probability](a3b_probability.py) counts each ingredient on the diagonal and pairs off it. Among 270 recipes with romaine lettuce, 12 included feta. Conditioning on feta changes the denominator to 268. Of those, 63 included both olive oil and salt, so those events overlap.

## Assignment 4 · Out-of-sample classification

* [4A · PCA and logistic regression](a4a_projection.py) takes features standardized using training statistics and fits the projection on training rows. The digit experiment retained 98 components at 70% variance and 237 at 90%, reaching 90.61% and 91.46% accuracy respectively. At 95% it reached 91.66% on 14,000 held-out digits. Use a validation set to choose a threshold before reporting final accuracy.
* [4B · Sentiment transfer](a4b_sentiment.py) accepts text directly. It learns word counts from training documents alone. The revised model reached 96.00% on the source holdout and 86.00% on target excerpts. Polarity labels cannot validate deception detection.

## Independent midterm and final practice

[Practice solutions](practice.py) adapt later review exercises. No original exams were identified. Supply a mapping from row keys to pairs of cuisine and ingredients.

**Midterm.** How much does the direction of a rule matter? Of 39,774 recipes, 7,380 contained garlic, 7,971 olive oil and 2,080 both. The returned values are support (5.23%), forward confidence (28.18%), reverse confidence (26.09%) and lift (1.406). Reversing the rule changes only the conditioning population.

**Final.** How does classification change when duplicate baskets stay together? Hash the sorted unique ingredients to assign groups, then train a smoothed multinomial model. The archived split had 31,873 training and 7,901 test rows. Accuracy reached 72.95% against a 19.90% majority baseline. Macro recall was 55.97% because each cuisine receives equal weight. The function returns these five quantities in that order.

## Emotion project · Detecting overlap

[Overlap checks](emotion.py) come from a later independent review of the group project. In the seven-class experiment, 167 of 9,310 held-out rows repeated cleaned training text. Logistic regression accuracy fell from 33.83% to 33.41% when evaluating only the 9,143 remaining rows without refitting. This comparison does not control for repeated authors.

Try the final example in [verify.py](verify.py). A vectorizer trained on “blue sky” and “heavy rain” ignores “today” in “sky blue today”. The sorted token lists differ, but the sparse counts match. Repeating “rain” twice changes its count. Compare this with the [binary vocabulary example](../overlap.py), where repetitions disappear.

## Interactive assignment companions

[Assignment 1 · A–C](Assignment1.ipynb) · [Assignment 2 · A–D](Assignment2.ipynb) · [Assignment 3 · A–B](Assignment3.ipynb) · [Assignment 4 · A–B](Assignment4.ipynb)

Keep these public notebooks beside the Python modules in this directory. Open them in Jupyter using the environment with this folder’s dependencies. Each contains runnable examples on small inputs and links to the corresponding adapted source. Full-dataset measurements in the notes came from separate local runs.
