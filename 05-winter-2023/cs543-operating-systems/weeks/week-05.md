[Previous](week-04.md) · [Course guide](../README.md#weekly-guide) · [Next](week-06.md)

# CS 543 · Week 5 · Midterm review

Independent study exercise. Suggested order for the five Inferno assignments, two problem sets and assessment notes.

## Try it

Represent a compare-and-swap that observes 3, expects 2 and proposes 7.

Use [written.md](../coursework/written.md) alongside the [coursework notes](../coursework/README.md).

<details>
<summary>Worked check</summary>

The memory stays 3 on failure. Keep the observed value available so the caller can decide whether to retry.

</details>
