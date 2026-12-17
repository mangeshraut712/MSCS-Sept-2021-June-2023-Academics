[Previous](week-06.md) · [Course guide](../README.md#weekly-guide) · [Next](week-08.md)

# CS 530 · Week 7 · A2 concurrency

Independent study exercise. Study sequence based on a0, a1, a2 and the evaluation exercise.

## Try it

Two clients see one bike left. Sketch how the server can guarantee only one success.

Use [a2](../coursework/a2) alongside the [coursework notes](../coursework/README.md).

<details>
<summary>Worked check</summary>

Use an atomic conditional decrement where stock is positive. The affected-row count distinguishes the winner from the stale request.

</details>
