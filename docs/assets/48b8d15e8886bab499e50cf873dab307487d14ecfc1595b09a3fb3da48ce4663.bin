import sqlite3
from contextlib import closing


def initialize(path):
    with closing(sqlite3.connect(path)) as conn, conn:
        conn.execute("""CREATE TABLE bikes (
            id TEXT PRIMARY KEY, name TEXT, wheels INTEGER, size INTEGER,
            motor TEXT, folding TEXT, available INTEGER CHECK(available BETWEEN 0 AND 3)
        )""")
        conn.executemany("INSERT INTO bikes VALUES (?, ?, ?, ?, ?, ?, 3)", [
            (f'b{i}', f'City {i}', 2, 26, 'No', 'No') for i in range(1, 11)
        ])



class Database:

    def __init__(self, path):
        self.conn = sqlite3.connect(path)

    def select(self, sql, parameters=()):
        c = self.conn.cursor()
        c.execute(sql, parameters)
        return c.fetchall()

    def execute(self, sql, parameters=()):
        c = self.conn.cursor()
        c.execute(sql, parameters)
        self.conn.commit()
        return c.rowcount

    def get_bikes(self):
        data = self.select(
            'SELECT * FROM bikes ORDER BY id ASC')
        return [{
            'id': d[0],
            'name': d[1],
            'wheels': d[2],
            'size': d[3],
            'motor': d[4],
            'folding': d[5],
            'available': d[6],

        } for d in data]

    def get_num_bikes(self):
        data = self.select('SELECT COUNT(*) FROM bikes')
        return data[0][0]

    def update_bikes(self, id, available, expected):
        # Compare and write in one statement so competing checkouts cannot both win.
        return self.execute(
            'UPDATE bikes SET available=? WHERE id=? AND available=?',
            [available, id, expected])

    def reset_bikes(self, available):
        self.execute('UPDATE bikes SET available=?', [available])

    def close(self):
        self.conn.close()
