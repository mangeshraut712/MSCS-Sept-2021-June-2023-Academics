# CS 530 · User interfaces

[Academics](../../README.md) · [Quarter overview](../README.md) · [Assignments and assessments](COURSEWORK.md)

From Academics, run `./run-coursework --course "CS530"`.

[Coursework results and browser checks](COURSEWORK.md)

The three Flask applications share port 8080. Run one at a time. [a0](a0/) renders a greeting, [a1](a1/) lists bikes at `/bikes`, and [a2](a2/) stores rental availability in SQLite. [Project](Project/) contains a blank CS 338 interface evaluation form.

## Try the rental page

From this directory, use a temporary copy so your clicks leave the archived inventory intact.

```sh
demo=$(mktemp -d)
python3 -m venv "$demo/env"
"$demo/env/bin/python" -m pip install Flask
cp -R a2 "$demo/a2"
"$demo/env/bin/python" "$demo/a2/run.py"
```

Open [Rent a Bike](http://localhost:8080/rent). Decrease one count to zero, reload and check that it stays at zero. Increase it once, then choose **Reset all demo bikes** and confirm to restore all ten counts to three. The controls disable at zero and three. Two local sessions can try the same last unit. Only one should succeed. Keep the classroom debug server on localhost.

Stop with Ctrl+C. In the same shell, run the regression tests with the environment above. Each test uses a fresh database copy.

```sh
"$demo/env/bin/python" -m unittest discover -s a2
```

## Rebuild the demo from the catalog

The original [setup notes](a2/dev/create_db.txt) reference a missing `dev/data.csv`. Use the [SQLite script](a2/dev/rebuild.sql) with the supplied [bikes.csv](a2/dev/bikes.csv) instead. The CSV includes counts of five, seven and eight. The script restores three units per model to match the archived rental demo. From the course directory, run this with the SQLite command-line tool.

```sh
scratch=$(mktemp -d)
(cd a2 && sqlite3 -batch "$scratch/bikes.db" < dev/rebuild.sql)
sqlite3 -readonly "$scratch/bikes.db" 'SELECT count(*), sum(available) FROM bikes;'
```

Expect `10|30`. The script stops if the bikes table already exists.
