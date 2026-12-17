# Induction and recurrence equations

[Practice collection](README.md) · [Exercises and solutions](practice.md)

## Server synchronization

Each server begins with a set of facts. One call replaces both callers’ sets with their union. Can n ≥ 4 servers share every fact in at most 2n − 4 calls?

Prove the stronger statement that every participant ends with the **union of all starting data**, even when the starting sets overlap. This matters because a server can carry another server’s data into the recursive call.

For four servers, exchange (1, 2) and (3, 4). Each pair now holds its combined data. Exchanging (1, 3) and (2, 4) gives all four servers the full union.

For n > 4, exchange (n − 1, n). The first n − 1 servers now collectively hold the full union. By induction, running the protocol on them gives each the full union. Repeat (n − 1, n) to complete the last server. This step uses only the hypothesis for size n − 1.

The count starts at Q(4) = 4. For k ≥ 4, the two exchanges surrounding the recursive call give Q(k + 1) = 1 + Q(k) + 1. Substituting the induction hypothesis Q(k) = 2k − 4 gives Q(k + 1) = 2(k + 1) − 4. This meets the requested bound. A lower bound for all possible protocols would require a separate argument.

## Recurrences

Assume T(1) = 1, log base two and powers of two for the halving examples. Write T(n) = aT(n/b) + f(n) and compare f(n) with nᵖ, where p = log₂ a because b = 2 in all four examples.

| Branches and cost | a | f(n) | nᵖ | Master theorem comparison | Growth |
| --- | --- | --- | --- | --- | --- |
| 2T(n/2) + 8n | 2 | 8n | n | Case 2. Each internal level costs 8n. | Θ(n log n) |
| 3T(n/2) + n log n | 3 | n log n | n^(log₂ 3) | Case 1. Since log n = O(√n), f(n) = O(n^(p − ε)) for ε = log₂ 3 − 3/2 > 0. | Θ(n^(log₂ 3)) |
| 3T(n/2) + 2n² | 3 | 2n² | n^(log₂ 3) | Case 3. Take ε = 2 − log₂ 3 > 0, so f(n) = 2n^(p + ε). Regularity holds because 3f(n/2) = (3/4)f(n), giving c = 3/4 < 1. | Θ(n²) |
| 4T(n/2) + 16n² + 5n | 4 | 16n² + 5n | n² | Case 2. The quadratic part costs 16n² per level and the linear terms sum to 5n(n − 1). | Θ(n² log n) |

The recurrence T(n) = 2T(n − 1) + 1 decreases the argument by one, so no fixed divisor b > 1 fits the master theorem. Adding one to both sides gives T(n) + 1 = 2(T(n − 1) + 1), hence T(n) = 2ⁿ − 1 = Θ(2ⁿ).

## What the checks establish

The [exchange generator](../check_recitation.py) visits adjacent pairs from (n − 1, n) down to (4, 5), performs the four base exchanges, then retraces those adjacent pairs in reverse. At n = 4 only the base exchanges run. Streaming these pairs needs constant auxiliary space. Saving every simulated state takes additional space.

For sizes 4 through 128 the checks compare the order with the inductive construction, count exchanges and examine every server’s final data. The large streaming case counts 199,996 exchanges at 100,000 servers without simulating their sets.

For each halving recurrence the checks compare direct evaluation with the sum over internal levels and leaves at powers of two from 2¹ through 2²⁰. They also test the subtraction recurrence from 2 through 128. The [practice solutions](practice.md#practice-final) explain the exact formulas, and the [project tests](../test_practice.py) check the four halving formulas through k = 30.
