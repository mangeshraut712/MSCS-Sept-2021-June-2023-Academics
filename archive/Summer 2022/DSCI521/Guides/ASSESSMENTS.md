# DSCI 521 · New practice assessments

These use the course datasets and methods. No matching original exam or grading scheme was found. Run [practice_assessments.py](../practice_assessments.py) from the [course folder](../) with Python 3.

## Midterm · Which ingredients occur together?

**1. Can the files from 2C and 2D be stacked to double the sample?** Index each recipe by its ID and compare the cuisine and sorted set of ingredients. All 39,774 IDs match, and every indexed record agrees. Treating the copies as separate samples would count each recipe twice. Sorting the ingredients removes irrelevant order. Taking a set means this check says nothing about repeated quantities.

**2. Estimate the rule garlic → olive oil.** Garlic appears in 7,380 recipes, olive oil in 7,971 and both in 2,080. The intersection count agrees with a second scan that tests each recipe for both ingredients. Support is 2,080 / 39,774 = 5.23%. Confidence is 2,080 / 7,380 = 28.18%. Dividing confidence by the marginal olive oil frequency gives lift 1.406. In this collection, recipes with garlic contain olive oil about 41% more often than the collection average.

**3. Does the reverse rule have the same strength?** Its support and lift are unchanged because both formulas are symmetric. Its confidence is 2,080 / 7,971 = 26.09%. Neither direction establishes a causal effect. A cuisine represented frequently in this sample could drive both choices.

## Final · Predict the cuisine of an unseen ingredient set

**1. Design a split that prevents leakage.** Use only the 2C file. Hash each canonical ingredient set with SHA-256. Reserve groups with hash modulo five equal to zero for testing. Exclude the ID and cuisine from the hash. The resulting split contains 31,873 training and 7,901 test recipes. A set intersection verifies that no ingredient set appears on both sides.

**2. Build and evaluate a classifier.** Learn a vocabulary of 6,329 ingredients on training rows alone. For each of 20 cuisines, add the log prior to the sum of log ingredient probabilities, using add-one smoothing and ignoring unseen ingredients. Each ingredient contributes at most once per recipe. Break ties alphabetically. Of 7,901 held-out recipes, 5,764 were classified correctly (72.95%). Always predicting Italian, the most frequent training cuisine, scored 19.90%.

**3. Explain the gap between accuracy and macro recall.** Mean recall across cuisines is 55.97%. Accuracy weights every recipe equally, so a large class contributes more to accuracy than a small class. Before recommending this classifier for a balanced menu, inspect the per-class confusion counts and evaluate another independently collected sample. This single split does not quantify uncertainty across sources.
