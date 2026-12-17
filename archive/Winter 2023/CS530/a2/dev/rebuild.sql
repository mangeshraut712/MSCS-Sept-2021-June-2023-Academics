-- Run from a2 with sqlite3 on a new database. Stop before changing an existing table.
.bail on
BEGIN;
CREATE TABLE bikes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    wheels INTEGER,
    size INTEGER,
    motor INTEGER,
    folding INTEGER,
    image TEXT,
    available INTEGER
);
.mode csv
.import dev/bikes.csv bikes
-- The historical catalog includes quantities above the rental UI's maximum.
UPDATE bikes SET available = 3;
COMMIT;
