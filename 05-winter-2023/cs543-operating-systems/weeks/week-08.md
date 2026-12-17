[Previous](week-07.md) · [Course guide](../README.md#weekly-guide) · [Next](week-09.md)

# CS 543 · Week 8 · A5 mirrored storage

Independent study exercise. Suggested order for the five Inferno assignments, two problem sets and assessment notes.

## Try it

Trace a successful bind followed by a duplicate-path bind. Decide what the next read should use.

Use [A5](../coursework/A5) alongside the [coursework notes](../coursework/README.md).

<details>
<summary>Worked check</summary>

Reject the second request and keep the last valid pair. Two different names may still refer to one file.

</details>
