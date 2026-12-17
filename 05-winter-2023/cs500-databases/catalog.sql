PRAGMA foreign_keys = ON;
CREATE TABLE category (id INTEGER PRIMARY KEY, label TEXT NOT NULL);
CREATE TABLE product (
    id INTEGER PRIMARY KEY,
    category_id INTEGER NOT NULL REFERENCES category(id),
    price_cents INTEGER NOT NULL CHECK (price_cents >= 0)
);
INSERT INTO category VALUES (1,'Books'), (2,'Tools'), (3,'Games');
INSERT INTO product VALUES (10,1,995), (11,1,650), (12,2,500);

CREATE VIEW summary AS
SELECT c.id, c.label, COUNT(p.id) AS items, COALESCE(SUM(p.price_cents), 0) AS cents
FROM category AS c
LEFT JOIN product AS p ON p.category_id = c.id
GROUP BY c.id, c.label;
