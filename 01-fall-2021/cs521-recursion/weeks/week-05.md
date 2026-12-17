[Previous](week-04.md) · [Course guide](../README.md#weekly-guide) · [Next](week-06.md)

# CS 521 · Week 5 · Recurrence review

Independent study exercise. Only Week 2 is grounded in a recovered recitation. Other weeks are a study sequence.

## Try it

Expand T(n) = 2T(n/2) + 8n with T(1) = 1 for powers of two.

Use [practice.md](../coursework/practice.md) alongside the [coursework notes](../coursework/README.md).

<details>
<summary>Worked check</summary>

Every internal level costs 8n and the leaves cost n. The result is n + 8n log₂ n.

</details>
