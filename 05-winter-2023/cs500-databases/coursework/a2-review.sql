--Q1
SELECT c.categoryid, count(p.productid)
FROM categories c LEFT JOIN products p USING (categoryid)
GROUP BY c.categoryid
ORDER BY c.categoryid;

--Q2
SELECT c.categoryname, count(p.productid)
FROM categories c LEFT JOIN products p USING (categoryid)
GROUP BY c.categoryname
ORDER BY c.categoryname;

--Q3
SELECT COUNT(DISTINCT SupplierID) AS "Number of distinct suppliers"
FROM products;

--Q4
SELECT COUNT(DISTINCT CustomerID) as "Number of distinct customers"
FROM customers;

--Q5
SELECT c.companyname
FROM customers c JOIN orders o USING (customerid)
WHERE o.orderdate >= DATE '1997-01-01' AND o.orderdate < DATE '1998-01-01'
GROUP BY c.customerid, c.companyname
HAVING count(*) >= 10
ORDER BY count(*), c.companyname;

--Q6
SELECT COUNT(DISTINCT order_details.ProductID) AS unique_products_count
FROM order_details
WHERE discount = 0.25;

--Q7
SELECT COUNT(CustomerID) as total_customers_not_placed_order_in_1996
FROM customers S
WHERE NOT EXISTS (
    SELECT 1 FROM orders o
    WHERE o.customerid = s.customerid
      AND o.orderdate BETWEEN DATE '1996-01-01' AND DATE '1996-12-31'
);

--Q8
SELECT City, COUNT(DISTINCT CompanyName) as companycount
FROM customers
WHERE city IS NOT NULL
GROUP BY City
HAVING COUNT(DISTINCT CompanyName) >= 2
ORDER BY companycount DESC, City ASC;

--Q9
SELECT sum(round(unitprice::numeric * quantity * (1 - discount::numeric), 2))
FROM order_details
WHERE orderid = 10332;

--Q10
WITH counts AS (
    SELECT city, COUNT(DISTINCT companyname) AS companies
    FROM customers WHERE city IS NOT NULL GROUP BY city
)
SELECT DISTINCT city, companyname FROM customers
WHERE city IN (SELECT city FROM counts WHERE companies = (SELECT MAX(companies) FROM counts))
ORDER BY city, companyname;
