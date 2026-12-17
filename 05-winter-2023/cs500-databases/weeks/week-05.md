[Previous](week-04.md) · [Course guide](../README.md#weekly-guide) · [Next](week-06.md)

# CS 500 · Week 5 · A2 missing values

Independent study exercise. Study sequence based on the three local assignments.

## Try it

Compare COUNT(*) and COUNT(product.id) for a category with no products after a left join.

Use [a2-review.sql](../coursework/a2-review.sql) alongside the [coursework notes](../coursework/README.md).

<details>
<summary>Worked check</summary>

The first gives one placeholder row. The second gives zero products. SUM of the missing column needs an explicit default.

</details>
