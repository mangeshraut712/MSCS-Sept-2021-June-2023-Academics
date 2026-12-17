# DSCI 501 · Worked practice

These five sets were written on 17 December 2026 using the [tentative syllabus](DSCI501-900_Shetty.docx) and the surviving programming exercises. The original written homework and exam questions, solutions and grades remain unavailable. All examples are new except the explicitly identified HW4 results. The exam scope below is a study choice.

Try each numbered question before reading its corresponding solution. Run [check_practice.py](check_practice.py) with Python 3 and NumPy to check the calculations.

## Written HW1 practice

Week 1 · Vectors, dot products and bases

1. For u = (1, 1, 0) and v = (1, −1, 2), compute the angle between the vectors.
2. Find the coordinates of w = (5, 1, 4) in the ordered basis (u, v) of their span.
3. Does adding w give a basis for three-dimensional space? If not, propose a replacement and prove independence.

### Worked solutions

1. The dot product is 1 − 1 + 0 = 0. Both norms are nonzero, so their angle is 90°.
2. Orthogonality lets us project separately. The first coefficient is (w·u)/(u·u) = 6/2 = 3. The second is (w·v)/(v·v) = 12/6 = 2. Substitution gives 3u + 2v = w.
3. The same equation gives a dependence. Replace w with (0, 0, 1). The determinant of the matrix with those three columns is −2, so they span three dimensions. Compare the singular case with [Programming HW1](Homework%201/Prog%20HW1-completed.ipynb).

## Written HW2 practice

Week 4 · Derivatives and multivariate calculus

1. Let f(x, y) = x²y + 3y². Compute both partial derivatives at (2, 1).
2. Along x(t) = 2 + t and y(t) = 1 − 2t, how fast does f change at zero?
3. For the [HW3 neuron](Homework%203/Prog%20HW3-completed.ipynb), take a = tanh(wx + b) and loss L = (a − y)². Find both parameter derivatives at w = b = 0, x = 3, y = 1. What if x = 0?

### Worked solutions

1. Holding the other variable fixed gives 2xy and x² + 6y, respectively. At the point these equal 4 and 10.
2. The chain rule gives 4(1) + 10(−2) = −16. The path velocity has length √5, so a rate per unit distance would instead be −16/√5.
3. Differentiate through the activation. The common factor is 2(a − y)(1 − a²) = −2. Multiplying by x gives the weight derivative −6. Multiplying by 1 gives the bias derivative −2. When x = 0, only the weight derivative vanishes.

## Exam 1 practice

Week 6 · Cumulative practice for weeks 1–5

1. Factor A = [[2, 1], [4, 3]] into unit lower and upper triangular matrices. Solve Az = (5, 11).
2. Orthogonalize its columns in order. Give the two unit vectors.
3. In the column convention of [Programming HW2](Homework%202/Prog%20HW2-completed.ipynb), find the stationary rank totaling 100 for L = [[0.8, 0.4], [0.2, 0.6]] without damping.
4. For F(x, y) = (xy, x² + y²), compute the Jacobian at (1, 2). Approximate F(1.1, 1.9) using a linearization. Explain the exact second component's error with its Hessian.

### Worked solutions

1. Subtract twice row one from row two. L = [[1, 0], [2, 1]] and U = [[2, 1], [0, 1]]. Forward substitution gives (5, 1). Back substitution gives z = (2, 1).
2. Normalize the first column to (1, 2)/√5. Subtract (7/5)(1, 2) from (1, 3), leaving (−2, 1)/5. Its unit vector is (−2, 1)/√5.
3. The equation Lr = r implies 0.2r₁ = 0.4r₂. Hence r₁ = 2r₂ and the ranks are (200/3, 100/3).
4. The Jacobian rows are (y, x) and (2x, 2y), hence (2, 1) and (2, 4). Multiplying by h = (0.1, −0.1) and adding (2, 5) gives (2.1, 4.8). The exact value is (2.09, 4.82). The second Hessian is 2I, so the quadratic correction hᵀ(2I)h/2 = 0.02 accounts for the entire second error.

## Written HW3 practice

Week 7 · Counting and probability

A toy inbox holds six legitimate messages and four spam messages. Choose three uniformly without replacement.

1. How many unordered samples are possible?
2. What is the probability of exactly one spam message? Of at least one?
3. Given that the first draw was legitimate, what is the chance that the next two are spam? Explain why a fixed spam rate would give the wrong result.

### Worked solutions

1. There are 10 × 9 × 8 ordered draws. Divide by 3! for **120** unordered samples.
2. Exactly one spam message gives 4 × C(6, 2) = 60 samples, hence 1/2. The complement of at least one is all legitimate, giving 1 − C(6, 3)/120 = 5/6.
3. After the first draw there are four spam messages among nine remaining. After one spam draw there are three among eight. Multiply 4/9 by 3/8 to get 1/6. Sampling without replacement changes the available counts.

## Final exam practice

Week 10 · Conditional probability, classification and inference

1. For a toy binary-feature Naive Bayes model, suppose 20% of messages are spam. The probabilities of seeing two particular words are 0.6 and 0.5 given spam, and 0.1 and 0.05 given legitimate mail. Given both words, find the spam probability.
2. The [HW4 check](check_hw4.py) produced 947 correct legitimate predictions, two false positives, 22 false negatives and 144 correct spam predictions. Compute accuracy, spam precision and spam recall. Which mistake is more frequent?
3. For a fair six-sided die, find the expected value and variance. Approximate the distribution of the mean of 100 independent rolls using the central limit theorem.
4. An independent sample of 100 normally distributed measurements has mean 50.8 and known population standard deviation 4. Test the null mean 50 against a two-sided alternative at 5%. Give a 95% confidence interval.

### Worked solutions

1. Conditional independence gives unnormalized masses 0.2 × 0.6 × 0.5 = 0.06 and 0.8 × 0.1 × 0.05 = 0.004. Divide by their sum to obtain 15/16 or 93.75%.
2. Accuracy = 1,091/1,115 = 97.85%. Precision = 144/146 = 98.63%. Recall = 144/166 = 86.75%. Missed spam is eleven times as common as legitimate mail incorrectly flagged. These figures describe the reconstructed split.
3. E[X] = 21/6 = 3.5 and E[X²] = 91/6. Subtract 3.5² to get variance 35/12. The sample mean is approximately normal with mean 3.5 and variance 35/1,200.
4. The standard error is 4/√100 = 0.4. The z statistic is 2. The two-sided tail probability is about 0.0455, below 0.05, so reject the null. The interval 50.8 ± 1.96 × 0.4 is [50.016, 51.584], which excludes 50.
