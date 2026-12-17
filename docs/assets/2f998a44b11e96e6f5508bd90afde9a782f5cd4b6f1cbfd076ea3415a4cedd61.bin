# CS 500 · SQL coursework

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

From Academics, run `./run-coursework --course "CS500"`.

See the [assignment review](COURSEWORK.md) for isolated PostgreSQL tests, corrected transaction pairs and the revised university design.

Start in [Assignments](Assignments/). A1 covers filtering, joins and line totals. A2 covers grouping, subqueries and ranking. Each query file has ten numbered SELECT statements. The similarly named `a1answers.sql` and `a2answers.sql` mix prompts, SQL and output for reading. Compare [revised A1](Assignments/a1-review.sql) and [revised A2](Assignments/a2-review.sql) with the originals. The review explains the two deliberate A1 result changes. A3 includes Word prompts, corrected schedules and a practice database.

## Verify the course

From the Academics directory, run `./run-coursework --course CS500` with PostgreSQL tools on PATH. The checks create and remove a temporary local cluster, compare the original and revised SQL with archived results, exercise university constraints and verify the eight transaction schedules against the review.

## Replay the queries manually

Use PostgreSQL with a running local server and permission to create a database. **The setup script drops five tables.** Run these commands from this course directory. The chain stops if the scratch database already exists.

```sh
createdb cs500_practice &&
  psql -X -v ON_ERROR_STOP=1 -d cs500_practice \
    -f Assignments/set_a1.sql -f Assignments/a1.sql -f Assignments/a2.sql
```

With the supplied data, A1 Q1 lists eight categories and A2 Q10 returns six companies. Compare the rows with the answer files. Queries without a complete ordering can return rows in a different sequence.
