"""Run the student queries on a disposable PostgreSQL database."""
import sys
if not __debug__:
    raise SystemExit("Use Python without -O to enable validation.")
sys.dont_write_bytecode = True
import check_schedules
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



expected = {
    "a1": [
        ["Produce", "Soda"], ["Buyer|Lead"], ["Buyer|Depot|North|Canada"],
        ["1997-07-25|1997-07-26|a|810.05"], ["Cola|3", "Corn|2"],
        ["Cola|3|6 bottles"], ["Corn|Produce"], ["10866|Two|Clerk"],
        ["10248|810.05|891.05"], ["10248|Corn|3|2|0.25|4.50", "10866|Cola|2|3|0|6.00"]
    ],
    "a2": [
        ["1|1", "2|2"], ["Produce|1", "Soda|2"], ["2"], ["2"], [], ["1"], ["1"],
        ["North|2"], ["1.02"], ["North|One", "North|Two"]
    ]
}
revisions = {
    ("a1", 1): ["Produce", "Soda", "Unused"],
    ("a1", 6): ["Cola|3|6 bottles", "Fizz|4|1 Bottle"],
    ("a1", 9): ["10248|810.05|891.06"],
    ("a2", 1): ["1|1", "2|2", "3|0"],
    ("a2", 2): ["Produce|1", "Soda|2", "Unused|0"]
}

with TemporaryDirectory(dir="/tmp") as scratch:
    data = Path(scratch) / "db"
    run("initdb", "-D", data, "-U", "review", "--no-locale", "-E", "UTF8", "-A", "trust")
    run("pg_ctl", "-D", data, "-l", Path(scratch) / "server.log", "-o",
        f"-k {scratch} -p 55211 -c listen_addresses=''", "-w", "start")
    try:
        run("psql", "-X", "-q", "-h", scratch, "-p", "55211", "-U", "review",
            "-d", "postgres", "-v", "ON_ERROR_STOP=1", "-f", "shop.sql")
        statements = {}
        for name in ("a1", "a2"):
            for suffix in ("", "-review"):
                file = root / (name + suffix + ".sql")
                sql = re.split(r"^--Q\d+\s*", file.read_text(), flags=re.M)[1:]
                assert len(sql) == 10
                statements[file.name] = sql
                for i, statement in enumerate(sql, 1):
                    rows = query(statement)
                    want = expected[name][i-1]
                    if suffix:
                        want = revisions.get((name, i), want)
                    if name == "a2" and i == 10 and not suffix:
                        rows.sort()
                    assert rows == want, (file.name, i, rows, want)
                print(file.name, "passed 10 result comparisons")
        sql = statements["a2-review.sql"]
        accounts = """BEGIN;
            INSERT INTO customers(customerid,companyname) VALUES
                ('Z1','Same'), ('Z2','Same'), ('Z3','Ten');
            INSERT INTO orders(orderid,customerid,orderdate)
            SELECT i, CASE WHEN i <= 5 THEN 'Z1' WHEN i <= 10 THEN 'Z2' ELSE 'Z3' END,
                   CASE WHEN i = 20 THEN DATE '1997-12-31'
                        WHEN i = 21 THEN DATE '1998-01-01' ELSE DATE '1997-01-01' END
            FROM generate_series(1,21) i;"""
        assert sorted(query(accounts + sql[4])) == sorted(query(sql[4]) + ["Ten"])
        unknown = """BEGIN; INSERT INTO customers(customerid,companyname)
                     VALUES ('ZZ1','Unknown 1'), ('ZZ2','Unknown 2');"""
        assert query(unknown + sql[7]) == query(sql[7])
        assert query("BEGIN; INSERT INTO orders(orderid,orderdate) VALUES (1,'1996-02-01');" + sql[6]) == ["1"]
        tied = query("BEGIN; INSERT INTO customers(customerid,companyname,city) SELECT 'Z'||i,'Demo'||i,'Demo City' FROM generate_series(1,2) i;" + sql[9])
        assert tied == [f"Demo City|Demo{i}" for i in range(1, 3)] + query(sql[9])
        print("Account grouping, NULL customer, unknown city and tied-city cases passed")
        check_university(["psql", "-X", "-q", "-h", scratch, "-p", "55211", "-U", "review",
                          "-d", "postgres", "-v", "ON_ERROR_STOP=1"])
    finally:
        run("pg_ctl", "-D", data, "-m", "fast", "-w", "stop")
