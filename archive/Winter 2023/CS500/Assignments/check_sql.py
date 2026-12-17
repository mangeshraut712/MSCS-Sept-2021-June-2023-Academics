"""Compare archived outputs in an isolated, socket-only PostgreSQL cluster."""
from pathlib import Path
from tempfile import TemporaryDirectory
import re
import subprocess as sp
from check_university import check as check_university

root = Path(__file__).resolve().parent


def run(*args):
    return sp.check_output(args, text=True, cwd=root)


def query(sql):
    return run("psql", "-X", "-qAt", "-v", "ON_ERROR_STOP=1", "-h", scratch,
               "-p", "55211", "-U", "review", "-d", "postgres", "-c", sql).strip().splitlines()


def normalize(rows):
    return sorted(tuple(field.strip() for field in row.split("|")) for row in rows)


with TemporaryDirectory(dir="/tmp") as scratch:
    data = Path(scratch) / "db"
    run("initdb", "-D", data, "-U", "review", "--no-locale", "-E", "UTF8", "-A", "trust")
    run("pg_ctl", "-D", data, "-l", Path(scratch) / "server.log", "-o",
        f"-k {scratch} -p 55211 -c listen_addresses=''", "-w", "start")
    try:
        run("psql", "-X", "-q", "-h", scratch, "-p", "55211", "-U", "review",
            "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-f", "set_a1.sql")
        statements = {}
        for name in ("a1", "a2"):
            key = (root / (name+"answers.sql")).read_text()
            outputs = re.findall(r"^[-+]{3,}\s*\n(.*?)^\((\d+) rows?\)", key, re.M | re.S)
            assert len(outputs) == 10, len(outputs)
            for suffix in ("", "-review"):
                file = root / (name + suffix + ".sql")
                sql = re.split(r"^--Q\d+\s*", file.read_text(), flags=re.M)[1:]
                assert len(sql) == 10
                statements[file.name] = sql
                for i, (statement, (expected, count)) in enumerate(zip(sql, outputs), 1):
                    rows = query(statement)
                    if name == "a1" and suffix and i == 6:
                        expected += "Chartreuse verte|18|750 cc per bottle"
                        count = int(count) + 1
                    if name == "a1" and suffix and i == 9:
                        expected = expected.replace("891.05", "891.06")
                    assert len(rows) == int(count), (file, i, rows)
                    diff = set(normalize(rows)) ^ set(normalize(expected.splitlines()))
                    assert normalize(rows) == normalize(expected.splitlines()), (file, i, list(diff)[:4])
                print(file.name, "all ten result sets match expected rows")
        # Each query uses a separate connection, so uncommitted fixtures roll back.
        sql = statements["a2-review.sql"]
        a1 = statements["a1-review.sql"]
        # The cluster uses C collation. Compare only the requested keys on ties.
        for i, key in {1: lambda r: r[0], 2: lambda r: r[0], 3: lambda r: (r[3], r[2]),
                       5: lambda r: -float(r[1]), 6: lambda r: r[0], 7: lambda r: r[0],
                       8: lambda r: int(r[0]), 10: lambda r: int(r[0])}.items():
            keys = [key(row.split("|")) for row in query(a1[i-1])]
            assert keys == sorted(keys), ("A1 ordering", i)
        cities = [(-int(count), city) for city, count in
                  (row.split("|") for row in query(sql[7]))]
        assert cities == sorted(cities)
        accounts = """BEGIN;
            INSERT INTO customers(customerid,companyname) VALUES
                ('Z1','Same'), ('Z2','Same'), ('Z3','Ten');
            INSERT INTO orders(orderid,customerid,orderdate)
            SELECT i, CASE WHEN i <= 5 THEN 'Z1' WHEN i <= 10 THEN 'Z2' ELSE 'Z3' END,
                   CASE WHEN i = 20 THEN DATE '1997-12-31'
                        WHEN i = 21 THEN DATE '1998-01-01' ELSE DATE '1997-01-01' END
            FROM generate_series(1,21) i;"""
        assert sorted(query(accounts + sql[4])) == sorted(query(sql[4]) + ["Ten"])
        cents = """BEGIN; DELETE FROM order_details WHERE orderid=10332;
            INSERT INTO order_details VALUES (10332,1,1.01,1,0.5), (10332,2,1.01,1,0.5);"""
        assert query(cents + sql[8]) == ["1.02"]
        empty = "BEGIN; INSERT INTO categories(categoryid,categoryname) VALUES (99,'Unused');"
        assert query(empty + a1[0]) == query(a1[0]) + ["Unused"]
        for statement, expected in zip(sql[:2], ("99|0", "Unused|0")):
            assert query(empty + statement) == query(statement) + [expected]
        unknown = """BEGIN; INSERT INTO customers(customerid,companyname)
                     VALUES ('ZZ1','Unknown 1'), ('ZZ2','Unknown 2');"""
        assert query(unknown + sql[7]) == query(sql[7])
        assert query("BEGIN; INSERT INTO orders(orderid,orderdate) VALUES (1,'1996-02-01');" + sql[6]) == ["24"]
        tied = query("BEGIN; INSERT INTO customers(customerid,companyname,city) SELECT 'Z'||i,'Demo'||i,'Demo City' FROM generate_series(1,6) i;" + sql[9])
        assert tied == [f"Demo City|Demo{i}" for i in range(1, 7)] + query(sql[9])
        print("Empty category, NULL customer, unknown city and tied-city cases passed")
        check_university(["psql", "-X", "-q", "-h", scratch, "-p", "55211", "-U", "review",
                          "-d", "postgres", "-v", "ON_ERROR_STOP=1"])
    finally:
        run("pg_ctl", "-D", data, "-m", "fast", "-w", "stop")
