# DSCI 521 · Emotion detection from tweets

Run the commands below from the [course folder](../).

The [working notebook](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/emotion_review.ipynb) ran in a fresh Python 3.12 kernel with the local CSV. The [submitted notebook](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/DSCI_521_Group_Project_2022.ipynb) and presentations remain unchanged. The separate teammate folder contains a byte-identical CSV. Counting both copies would double the data.

## Results

The CSV has exactly 40,000 tweets and 13 labels. The notebook combines fun with happiness and hate with anger, excludes boredom, enthusiasm, relief and empty, then samples at most 3,000 rows per remaining label with seed 45. The seven classes total 18,620 rows. A stratified split gives 9,310 rows on each side. The training vocabulary contains 12,890 features.

| Predictor | All 9,310 test rows | 9,143 rows with unseen cleaned text |
| --- | ---: | ---: |
| Most frequent training class | 16.11% | 16.05% |
| Multinomial Naive Bayes | 32.02% | 31.73% |
| Logistic regression | 33.83% | 33.41% |

The test split includes 167 rows whose cleaned text also occurs in training after trimming whitespace. The second column of scores excludes those rows without retraining. Logistic regression retains a small lead. These figures describe this sample only. No author-level or time-based split was tested.

## Corrections and verification

The previous working copy passed emotion names to TextBlob. It now scores tweet content, yielding 8,694 positive, 5,992 neutral and 3,934 negative results. These polarity categories are descriptive. The classifiers predict the seven emotion labels. Three unfinished cells now chart total and unique tokens and list the ten most frequent words per class from raw counts.

With [the project dependencies](../emotion-requirements.txt), nbformat, nbclient and ipykernel installed, run from this course directory.

```sh
python -B "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/check_emotion.py"
```

The [test runner](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/check_emotion.py) validates the notebook and executes it in memory with a noninteractive plot backend. It verifies the CSV checksum, unique tweet IDs, polarity totals, rounded scores for both test populations, polarity against sampled tweet content, token totals, column probabilities, class counts, split alignment, training-only vocabulary, prediction arrays and probability sums. It leaves the working notebook’s outputs clear. It does not test the interactive UI or replay presentation media.

## Extension · All labels with duplicate-aware splitting

Run `python3 -B "DSCI_521_Group_Project/Final Group Project Summer 2022 DSXI-521/grouped_emotions.py"` from this directory using the same Python environment. The [standalone experiment](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/grouped_emotions.py) checks its [cleaner](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/emotion_cleaner.py) against the working notebook. It retains all 40,000 rows and all 13 original labels, including 8,638 neutral and only 110 anger examples. This reproduces the imbalance in the archived sample. The proportion of each emotion in future tweets remains unknown.

The first run stratified individual rows into two equal halves. Of 20,000 test rows, 531 had identical trimmed cleaned text in training. Comparing the full token counts instead identified 549 overlapping rows. Word order is invisible to the unigram models.

The second run grouped by sorted tokens, keeping repetitions. The 38,969 distinct groups include one group of 98 rows without usable tokens. Using the first split of two shuffled stratified group folds with seed 45 gave 20,001 training rows and 19,999 test rows. All labels appeared on both sides. Tests verified **zero shared cleaned strings and zero shared full token bags**. Each vectorizer learned only training terms. The grouped model saw 20,631 terms and produced 155 empty test vectors, including rows with entirely unseen vocabulary.

| Predictor | Row accuracy | Row macro F1 | Grouped accuracy | Grouped macro F1 | Grouped macro recall |
| --- | ---: | ---: | ---: | ---: | ---: |
| Training majority | 21.60% | 2.73% | 21.60% | 2.73% | 7.69% |
| Multinomial Naive Bayes | 30.90% | 12.24% | 30.94% | 12.50% | 13.67% |
| Logistic regression | 33.44% | 17.89% | 33.07% | 17.69% | 17.45% |
| Class-weighted logistic regression | 27.29% | 19.18% | 27.15% | 18.89% | 19.88% |

### What the models actually see

A test tweet containing “happy” and a word missing from the training vocabulary has the same features as “happy” alone. Comparing the sparse count vectors found 654 test rows matching training vectors in the row split and **36 in the grouped split**. All 36 grouped matches were nonempty. A second calculation dropped unknown words from each test bag and confirmed every match.

Excluding those 36 rows without refitting left 19,963 grouped test rows. Logistic regression scored 33.05%, Naive Bayes 30.93%, weighted logistic regression 27.14% and the majority baseline 21.57%. The ranking by accuracy was unchanged. An identical vector can arise from different tweets, so these matches do not establish that the same source record was reused.

### Class balance

On the grouped split, weighting training classes inversely by frequency gained 1.20 percentage points of macro F1 while losing 5.92 points of accuracy. Macro F1 averages the 13 per-class F1 values equally. All four predictors missed all 55 anger examples in the grouped test set. The weighted model recognized 41.8% of love examples and 8.9% of boredom examples. The rarest class remains a clear weakness.

The two splits contain different rows, so their score difference alone cannot isolate the effect of duplication. The earlier seven-label figures also use a different prediction task. The run checks split coverage, token multiplicity, vocabulary isolation, label support and convergence. It does not test paraphrases, author identity, future periods or variation across seeds.

## Phase 1 evidence

The [scoping brief](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/project-1.ipynb) asks for team contributions, an audience, exploratory figures, data selection and limitations. This retrospective review draws on the final materials. No separate completed Phase 1 report for this team was identified.

Slide 18 of the [team presentation](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/DSCI-521%20Summer%202022%20Emotion%20Detection%20From%20Text.pptx) credits Mangesh Raut with machine learning models, exploratory analysis and visualization, Will Wu with preprocessing, and both with presentation organization. Josh Clark covered label usefulness, imbalance and statistical modeling. Mobin Rahimi organized the code and wrote the [readme](../DSCI_521_Group_Project/Final%20Group%20Project%20Summer%202022%20DSXI-521/Readme.txt). The slide describes responsibilities. It does not establish individual experience or learning goals.

For an analyst choosing a text classifier, the key question is how well words distinguish specific emotions. The [original distribution](../Matplotlib-figures/Emotion-01-cell-9.png) shows why accuracy alone can mislead. Neutral tweets outnumber anger tweets by nearly 79 to 1. The [seven-class distribution](../Matplotlib-figures/Emotion-02-cell-13.png) shows how merging, exclusions and sampling change the question. Keep the full labeled CSV for studying rare classes. The [polarity chart](../Matplotlib-figures/Emotion-06-cell-26.png) compares three sentiment categories with the emotion labels. A negative polarity score alone cannot distinguish sadness from anger. Present per-class recall alongside accuracy before considering any use for triage.

### Archive distinctions

- The 97-cell group checkpoint still has a placeholder conclusion. The final notebook contains the conclusion. The 99-cell checkpoint includes planning notes. The [separate teammate notebook](../DSCI_521_Group_Project/josh%20separate%20project/DSCI_521_Group_Project.ipynb) credits Josh Clark alone.
- The [Summer 2021 folder](../DSCI_521_Group_Project/Final_Project_Proposal_Summer_2021/) contains other teams’ examples on electricity generation, financial sectors, Spotify, heart disease and stroke. Its own project-1.ipynb covers financial sectors. Both ZIPs contain examples also present in extracted folders. The heart disease report differs at the file level but has identical cell sources.
