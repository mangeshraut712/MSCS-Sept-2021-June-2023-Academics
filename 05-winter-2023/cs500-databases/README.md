[All quarters](../../README.md) · [Winter 2023](../README.md) · Lab 14 of 17

# CS 500 · Fundamentals of Databases

## Where did the empty category go?

Read the left join in the SQL file. Each category should have one summary row, even if no products refer to it. The [database checks](check.py) create a fresh in-memory database and exercise foreign keys and price constraints.

**Tools** · Python + SQLite

**Start with** [catalog.sql](catalog.sql)

Run from the [repository root](../../README.md#setup).

```sh
python3 check.py 05-winter-2023/cs500-databases
```

## Worked example

Games has zero products. COUNT(*) would count its placeholder row, but COUNT(p.id) ignores the missing ID. COALESCE supplies zero for the sum. Grouping by category ID keeps two identically named categories separate.

## Try it yourself

Move a minimum-price condition between the join and the WHERE clause. Compare which categories survive. Add a price exactly on the threshold.

## Check your reasoning

Why are prices stored as integer cents? What happens if the key is omitted from the grouping columns?

---

Previous · [DSCI 521](../../04-summer-2022/dsci521-data-analysis/) &nbsp; / &nbsp; Next · [CS 530](../../05-winter-2023/cs530-user-interfaces/)
