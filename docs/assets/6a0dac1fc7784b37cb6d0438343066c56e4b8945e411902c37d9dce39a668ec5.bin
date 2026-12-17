-- Tiny fictional shop, keyed to the filters in the student queries.
CREATE TABLE categories(categoryid int PRIMARY KEY, categoryname text);
CREATE TABLE products(productid int PRIMARY KEY, productname text, categoryid int,
                      supplierid int, unitprice numeric, quantityperunit text);
CREATE TABLE customers(customerid text PRIMARY KEY, companyname text, customername text,
                       customertitle text, address text, city text, country text);
CREATE TABLE orders(orderid int PRIMARY KEY, customerid text, orderdate date,
                    shippeddate date, requireddate date, freight real);
CREATE TABLE order_details(orderid int, productid int, unitprice numeric,
                           quantity int, discount numeric);
INSERT INTO categories VALUES (1,'Produce'), (2,'Soda'), (3,'Unused');
INSERT INTO products VALUES (1,'Corn',1,1,2,'box'), (2,'Cola',2,2,3,'6 bottles'),
                            (3,'Fizz',2,2,4,'1 Bottle');
INSERT INTO customers VALUES
 ('a','One','Buyer','Lead','Depot','North','Canada'),
 ('b','Two','Clerk','Sales','Store','North','USA');
INSERT INTO orders VALUES
 (10248,'a','1997-07-25','1997-07-26','1997-07-27',810.05),
 (10866,'b','1998-02-01','1998-02-07','1998-02-06',10),
 (10332,'a','1996-10-01',NULL,NULL,20);
INSERT INTO order_details VALUES
 (10248,1,2,3,0.25), (10866,2,3,2,0), (10332,1,1.01,1,0.5), (10332,2,1.01,1,0.5);
