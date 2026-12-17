# DSCI 521 · Worked interpretations

These are new explanations for the [archived assignment prompts](../COURSEWORK.md). Run `python check_answers.py` from the [course folder](../) with pandas and gender-guesser for independent checks of the demographic differences, overtime formula, graph neighborhoods, recipe totals, hotel excerpt counts and reported percentage calculations. The model results come from the separate notebook runs.

## 1 · Comparing vectors and searching text

**1A.** Pennsylvania, Colorado and Georgia each have zero difference between the two adult totals. That does not prove equality across all 52 rows. Age totals minus the household categories give −100 in Alabama and −200 in North Carolina. The latter has the larger absolute discrepancy. Cosine compares proportions independently of total population. The exercise's zero substitution for missing counts can change similarities. For example, Puerto Rico has five missing race-category values.

**1B.** A direct keyword search scans the book for each query. An inverted index pays the scanning cost once and stores positions for subsequent lookups. The extra storage pays off for repeated searches. Tagging distinguishes “cold” as a noun from its descriptive use as an adjective.

**1C.** Two terms with proportional sentence-count vectors have cosine one, even if they occur together only once. A high score therefore indicates shared context and need not mean synonymy. Retaining original row indices when excluding the query prevents each subsequent score from being assigned to the preceding word.

## 2 · Time series, salaries and recipe networks

**2A.** The weighted mean 5.369 exceeds the weighted median 5.24. The two statistics weight common words heavily, but the mean also responds to the magnitude of extreme scores. The June 19 and June 20, 1999 changes have opposite signs. A large fall can create a low reference point for the next day. The dates alone cannot identify a cause.

**2B.** The 2017 count of 125,399 refers to payroll rows, with quarterly repeats possible. The worksheet estimates overtime by dividing gross overtime by 1.5 times annual salary divided by 2,087. Row 256043 yields 5,757.54 hours, which calls the pay-rate assumption into question. Zero annual salary makes this calculation undefined and does not establish volunteer status.

**2B, B13.** In the 97,638 payroll rows retained for the overtime plot, annual salary averaged $55,793.56 for rows with positive year-to-date overtime and $53,820.26 for rows with zero overtime. The difference was $1,973.30. Salary and gross overtime pay had a weak positive correlation (Pearson r = 0.17). The gap compares rows across jobs and quarters. It cannot establish that working overtime raises base salary.

The revised notebook keeps zero-salary rows for the separate salary comparison. For recreation attendants, the worksheet's name-based groups average $4,708.41 and $27,139.21. Restricting to positive annual salaries changes the first mean to $26,681.00 while the second stays the same. Hours, pay basis and actual gender are unavailable. These results cannot establish or rule out unequal treatment.

**2C.** The graph connects distinct ingredients within a recipe. Jaccard similarity divides common neighbors by the union of neighbors. Chocolate and coffee score 0.22460, compared with 0.08392 for chocolate and salmon. Shared neighbors suggest candidate combinations, but substitution also requires matching culinary roles.

**2D.** Every subset of a frequent itemset is at least as frequent. This permits pruning before counting. More ingredients increase the possible combinations, though pruning can shrink subsequent levels. Butter, flour and salt occur in 306 recipes. A repeated ingredient within a single recipe contributes only once.

## 3 · Optimization and probability

**3A.** Separation rose from 70.3125% to 78.125%. The improvement is 7.8125 percentage points, about 8 points. Relative to the starting fraction, it is 11.11%. This comparison uses the same data for fitting and evaluation.

**3B.** Adjacency lists store observed co-occurrences. A dense matrix also allocates space to every absent pairing. Of 270 recipes containing romaine lettuce, 12 include feta cheese, giving a conditional probability of 0.04444. B7 reverses the condition and considers the 268 recipes containing feta cheese. Of those, 63 include both olive oil and salt. Each of those recipes contributes to both probabilities, so the events overlap and the probabilities need not sum to one. The 4,177 recipes with olive oil and salt across the full dataset answer a different question.

## 4 · Classification

**4A.** Retaining 70% of the variance gave 98 components and 90.61% accuracy. Retaining 90% gave 237 components and 91.46%, at a higher fit cost. Choose the smaller model for a time-limited demonstration. A separate validation split would avoid selecting a setting on the final test set.

**4B.** The target positive share is 479,609 / 866,608 = 55.34%. The training-only vocabulary model's 86.00% target accuracy beats this majority baseline. An excerpt's positive or negative label tells us nothing definitive about its authenticity. Assessing deception would require independent labels and evaluation on unseen hotels.
